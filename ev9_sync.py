#!/usr/bin/env python3
"""
Kia EV Dashboard GitHub Sync for Home Assistant (Docker / HAOS / Core).

Supports:
- Modular manifest-driven branches (`sync_manifest.json`, `main` v3.0+)
- Legacy monolithic branches (`Reimagined-2.5.1`, `Original-v1.14.3`)
- Optional per-user `/config/kia_ev_config.yaml` templating for any Kia EV
  using `kia_uvo` (EV9, EV6, EV3, EV5, Niro EV, etc.) and optional home EVSE.

Usage:
  python3 /config/ev9_sync.py --branch main --config-dir /config
"""

import argparse
import base64
import json
import os
import re
import sys
import tempfile
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

try:
    import yaml  # Pre-installed in Home Assistant Docker images
except ImportError:
    yaml = None

SYNC_SCHEMA_VERSION = 7
REPO = "bcgaynor82/EV9-Dashboard-for-HA"
BRANCH_RE = re.compile(r"^[A-Za-z0-9._/-]{1,80}$")
PREFIX_RE = re.compile(r"^[a-z0-9_]{1,40}$")
ENTITY_RE = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"
JPEG_MAGIC = b"\xff\xd8\xff"

# Fallback manifest for older branches that do not ship `sync_manifest.json`
LEGACY_MANIFEST = [
    ("ev9_package.yaml", "packages/ev9.yaml", "yaml"),
    ("scripts.yaml", "packages/ev9_scripts.yaml", "ha_scripts_package"),
    ("ev9-phone.yaml", "dashboards/ev9-phone.yaml", "yaml"),
    ("ev9-tablet.yaml", "dashboards/ev9-tablet.yaml", "yaml"),
    ("dashboards/ev9-phone-dashboard.yaml", "dashboards/ev9-phone-dashboard.yaml", "yaml"),
    ("dashboards/ev9-tablet-dashboard.yaml", "dashboards/ev9-tablet-dashboard.yaml", "yaml"),
    ("ev9-marker.png", "www/ev9/ev9-marker.png", "image"),
    ("hero.png", "www/ev9/hero.png", "image"),
    ("ev9_sync.py", "ev9_sync.py", "python"),
]

# Built-in Home EVSE brand presets (`{p}` expands to `evse.prefix`).
# Every sensor is optional; missing cost/status/range sensors gracefully fall back
# to vehicle telemetry & `ev9_electricity_rate`.
EVSE_PRESETS: dict[str, dict[str, str]] = {
    "chargepoint": {
        "name": "ChargePoint Home",
        "badge": "EVSE",
        "status_entity": "sensor.{p}_charging_status",
        "power_entity": "sensor.{p}_power_output",
        "energy_entity": "sensor.{p}_energy_output",
        "cost_entity": "sensor.{p}_charge_cost",
        "range_entity": "sensor.{p}_miles_added",
    },
    "wallbox": {
        "name": "Wallbox",
        "badge": "WALLBOX",
        "status_entity": "sensor.{p}_status_description",
        "power_entity": "sensor.{p}_charging_power",
        "energy_entity": "sensor.{p}_added_energy",
        "cost_entity": "",
        "range_entity": "sensor.{p}_added_range",
    },
    "ocpp": {
        "name": "OCPP Charger",
        "badge": "OCPP",
        "status_entity": "sensor.{p}_status_connector",
        "power_entity": "sensor.{p}_power_active_import",
        "energy_entity": "sensor.{p}_energy_session",
        "cost_entity": "",
        "range_entity": "",
    },
    "openevse": {
        "name": "OpenEVSE",
        "badge": "EVSE",
        "status_entity": "sensor.{p}_status",
        "power_entity": "sensor.{p}_power",
        "energy_entity": "sensor.{p}_energy_session",
        "cost_entity": "",
        "range_entity": "",
    },
    "tesla": {
        "name": "Wall Connector",
        "badge": "TWC",
        "status_entity": "binary_sensor.{p}_charging",
        "power_entity": "sensor.{p}_power",
        "energy_entity": "sensor.{p}_session_energy",
        "cost_entity": "",
        "range_entity": "",
    },
    "emporia": {
        "name": "Emporia EV",
        "badge": "EVSE",
        "status_entity": "",
        "power_entity": "sensor.{p}_power",
        "energy_entity": "sensor.{p}_energy",
        "cost_entity": "",
        "range_entity": "",
    },
    "easee": {
        "name": "Easee Charger",
        "badge": "EVSE",
        "status_entity": "sensor.{p}_status",
        "power_entity": "sensor.{p}_power",
        "energy_entity": "sensor.{p}_session_energy",
        "cost_entity": "",
        "range_entity": "",
    },
    "zaptec": {
        "name": "Zaptec Charger",
        "badge": "EVSE",
        "status_entity": "sensor.{p}_charger_mode",
        "power_entity": "sensor.{p}_charge_power",
        "energy_entity": "sensor.{p}_energy_meter",
        "cost_entity": "",
        "range_entity": "",
    },
    "custom": {
        "name": "Home Charger",
        "badge": "EVSE",
        "status_entity": "",
        "power_entity": "",
        "energy_entity": "",
        "cost_entity": "",
        "range_entity": "",
    },
}

EVSE_SLOTS = (
    ("status_entity", "sensor.ev9_evse_status", "sensor.ev9_evse_unused_status"),
    ("power_entity", "sensor.ev9_evse_power", "sensor.ev9_evse_unused_power"),
    ("energy_entity", "sensor.ev9_evse_energy", "sensor.ev9_evse_unused_energy"),
    ("cost_entity", "sensor.ev9_evse_cost", "sensor.ev9_evse_unused_cost"),
    ("range_entity", "sensor.ev9_evse_range", "sensor.ev9_evse_unused_range"),
)

# Exact `kia_uvo` entity IDs parameterized when `kia_uvo_prefix` != "ev9"
KIA_UVO_ENTITIES = [
    "sensor.ev9_ev_battery_level",
    "sensor.ev9_ev_range",
    "sensor.ev9_ev_charging_power",
    "sensor.ev9_ev_battery_charge_remaining_time",
    "sensor.ev9_charging_time_left",
    "sensor.ev9_ev_time_to_full_charge",
    "sensor.ev9_car_battery_level",
    "sensor.ev9_ev_state_of_health_battery",
    "sensor.ev9_odometer",
    "sensor.ev9_next_service",
    "sensor.ev9_dtc_count",
    "sensor.ev9_last_updated_at",
    "sensor.ev9_data_last_updated_at",
    "sensor.ev9_geocoded_location",
    "binary_sensor.ev9_ev_battery_charge",
    "binary_sensor.ev9_ev_battery_plug",
    "binary_sensor.ev9_front_left_door",
    "binary_sensor.ev9_front_right_door",
    "binary_sensor.ev9_back_left_door",
    "binary_sensor.ev9_back_right_door",
    "binary_sensor.ev9_hood",
    "binary_sensor.ev9_trunk",
    "binary_sensor.ev9_sunroof",
    "binary_sensor.ev9_tire_pressure_all",
    "binary_sensor.ev9_air_conditioner",
    "binary_sensor.ev9_defrost",
    "binary_sensor.ev9_steering_wheel_heater",
    "binary_sensor.ev9_side_mirror_heater",
    "binary_sensor.ev9_back_window_heater",
    "binary_sensor.ev9_ev_battery_precondition",
    "binary_sensor.ev9_engine",
    "binary_sensor.ev9_locked",
    "number.ev9_ac_charging_limit",
    "number.ev9_dc_charging_limit",
    "switch.ev9_ev_charging",
    "switch.ev9_climate",
    "switch.ev9_defrost",
    "switch.ev9_battery_conditioning",
    "switch.ev9_ev_battery_precondition",
    "climate.ev9_climate_control",
    "lock.ev9_door_lock",
    "device_tracker.ev9_location",
    "button.ev9_force_refresh",
    "button.ev9_start_hazard_lights",
    "button.ev9_start_horn_and_lights",
    "button.ev9_start_climate",
    "button.ev9_stop_climate",
    # Optional Hybrid Comfort (`ha_kia_hyundai`) side-by-side entities
    "select.ev9_seat_driver_with_climate",
    "select.ev9_seat_passenger_with_climate",
    "select.ev9_seat_left_rear_with_climate",
    "select.ev9_seat_right_rear_with_climate",
    "select.ev9_steering_wheel_heat_with_climate",
    "switch.ev9_front_defrost_with_climate",
    "switch.ev9_rear_defrost_with_climate",
    "sensor.ev9_seat_driver",
    "sensor.ev9_seat_passenger",
    "sensor.ev9_seat_left_rear",
    "sensor.ev9_seat_right_rear",
    "binary_sensor.ev9_hvac",
    "binary_sensor.ev9_defroster",
    "binary_sensor.ev9_rear_window_heater",
    "binary_sensor.ev9_tire_pressure_front_left",
    "binary_sensor.ev9_tire_pressure_front_right",
    "binary_sensor.ev9_tire_pressure_rear_left",
    "binary_sensor.ev9_tire_pressure_rear_right",
    "sensor.ev9_12v_battery_voltage_est",
    "sensor.ev9_api_action_in_progress",
    "climate.ev9_climate",
    "button.ev9_remote_start",
    "button.ev9_remote_stop",
]


def _sanitize_label(val: str, fallback: str, max_len: int = 24) -> str:
    clean = re.sub(r"[\r\n\t<>\"'`\\]", "", str(val or "")).strip()
    return clean[:max_len] if clean else fallback


def _parse_simple_yaml(raw: str) -> dict:
    """Minimal fallback parser when PyYAML is unavailable (supports 1-level nested dicts)."""
    root: dict = {}
    cur_section: str | None = None
    for line in raw.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        no_cmt = re.sub(r"\s+#.*$", "", line)
        indent = len(line) - len(line.lstrip(" "))
        m = re.match(r"^\s*([a-z0-9_]+)\s*:\s*(.*?)\s*$", no_cmt)
        if not m:
            continue
        k, v = m.group(1), m.group(2).strip().strip('"').strip("'")
        if indent == 0:
            if v == "":
                root[k] = {}
                cur_section = k
            else:
                cur_section = None
                root[k] = (v.lower() == "true") if v.lower() in ("true", "false") else v
        elif cur_section and isinstance(root.get(cur_section), dict):
            root[cur_section][k] = (v.lower() == "true") if v.lower() in ("true", "false") else v
    return root


def load_local_config(config_dir: Path) -> dict:
    """Load optional `/config/kia_ev_config.yaml` (never overwritten by sync)."""
    cfg_path = config_dir / "kia_ev_config.yaml"
    parsed: dict = {}
    if cfg_path.exists():
        raw = cfg_path.read_text(encoding="utf-8")
        if yaml is not None:
            loaded = yaml.safe_load(raw)
            if isinstance(loaded, dict):
                parsed = loaded
        else:
            parsed = _parse_simple_yaml(raw)

    prefix = str(parsed.get("kia_uvo_prefix", "ev9") or "ev9").strip().lower()
    if not PREFIX_RE.fullmatch(prefix):
        raise ValueError(f"Invalid kia_uvo_prefix in kia_ev_config.yaml: {prefix!r}")

    keep_local_hero = bool(parsed.get("keep_local_hero", False))

    # Support both modern nested `evse:` block and legacy flat `evse_enabled` / `evse_prefix` keys
    evse_raw = parsed.get("evse") if isinstance(parsed.get("evse"), dict) else {}
    if evse_raw:
        evse_enabled = bool(evse_raw.get("enabled", False))
        preset_key = str(evse_raw.get("preset", "custom") or "custom").strip().lower()
        evse_prefix = str(evse_raw.get("prefix", "") or "").strip().lower()
    else:
        evse_enabled = bool(parsed.get("evse_enabled", False))
        evse_prefix = str(parsed.get("evse_prefix", "") or "").strip().lower()
        preset_key = str(parsed.get("evse_preset", "chargepoint" if evse_prefix else "custom") or "custom").strip().lower()

    if preset_key not in EVSE_PRESETS:
        raise ValueError(f"Unknown evse.preset {preset_key!r}; expected one of: {', '.join(sorted(EVSE_PRESETS))}")
    preset = EVSE_PRESETS[preset_key]

    evse_name = _sanitize_label(evse_raw.get("name") or parsed.get("evse_name") or preset["name"], preset["name"], 28)
    evse_badge = _sanitize_label(evse_raw.get("badge") or parsed.get("evse_badge") or preset["badge"], preset["badge"], 12).upper()

    evse_entities: dict[str, str] = {}
    for slot, _placeholder, unused_id in EVSE_SLOTS:
        if not evse_enabled:
            evse_entities[slot] = unused_id
            continue
        explicit = evse_raw.get(slot)
        if explicit is not None:
            cand = str(explicit).strip().lower()
        else:
            tmpl = preset[slot]
            cand = tmpl.format(p=evse_prefix) if (tmpl and evse_prefix) else ""
        if not cand:
            evse_entities[slot] = unused_id
        else:
            if not ENTITY_RE.fullmatch(cand):
                raise ValueError(f"Invalid entity ID for evse.{slot}: {cand!r}")
            evse_entities[slot] = cand

    return {
        "kia_uvo_prefix": prefix,
        "keep_local_hero": keep_local_hero,
        "evse_enabled": evse_enabled,
        "evse_preset": preset_key if evse_enabled else "none",
        "evse_name": evse_name,
        "evse_badge": evse_badge,
        "evse_entities": evse_entities,
    }


def apply_user_config(text: str, cfg: dict, src: str = "") -> str:
    """Substitute user's Kia UVO vehicle prefix and universal Home EVSE entities/labels."""
    prefix = cfg["kia_uvo_prefix"]
    if prefix != "ev9":
        for ent in KIA_UVO_ENTITIES:
            domain, obj = ent.split(".", 1)
            new_ent = f"{domain}.{prefix}_{obj[4:]}"
            text = text.replace(ent, new_ent)

    evse_entities = cfg["evse_entities"]
    # If no EVSE power sensor is configured, strip its unused trace from session_analytics history-graph
    if src == "dashboards/ev9/popups/session_analytics.yaml" and (
        not cfg["evse_enabled"] or evse_entities["power_entity"].startswith("sensor.ev9_evse_unused_")
    ):
        text = re.sub(
            r"^[ \t]*- entity: sensor\.ev9_evse_power\n[ \t]*name: [^\n]+\n",
            "",
            text,
            flags=re.MULTILINE,
        )

    for slot, placeholder, _unused in EVSE_SLOTS:
        target = evse_entities[slot]
        if target != placeholder:
            text = text.replace(placeholder, target)

    if cfg["evse_enabled"]:
        name = cfg["evse_name"]
        badge = cfg["evse_badge"]
        if name != "Home Charger":
            text = text.replace(">Home Charger</span>", f">{name}</span>")
        if badge != "EVSE":
            text = text.replace(">EVSE</span>", f">{badge}</span>")

    return text


def http_get(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "HA-EV9-Dashboard-Sync/3.0",
            "Accept": "application/vnd.github+json" if "api.github.com" in url else "*/*",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        if resp.status != 200:
            raise RuntimeError(f"HTTP {resp.status} fetching {url}")
        return resp.read()


def resolve_commit_sha(branch: str) -> tuple[str, str]:
    url = f"https://api.github.com/repos/{REPO}/commits/{branch}"
    data = json.loads(http_get(url).decode("utf-8"))
    sha = data.get("sha", "")
    if not re.fullmatch(r"[0-9a-f]{40}", sha):
        raise RuntimeError(f"Unexpected commit SHA from GitHub API: {sha!r}")
    msg = (data.get("commit", {}).get("message") or "").splitlines()[0]
    return sha, msg


def resolve_manifest(sha: str) -> list[tuple[str, str, str]]:
    """Fetch sync_manifest.json from the target commit, falling back to LEGACY_MANIFEST."""
    url = f"https://raw.githubusercontent.com/{REPO}/{sha}/sync_manifest.json"
    try:
        raw = http_get(url)
        data = json.loads(raw.decode("utf-8"))
        files = data.get("files")
        if isinstance(files, list) and files:
            manifest = []
            for entry in files:
                if not (isinstance(entry, list) and len(entry) == 3):
                    raise ValueError(f"Invalid manifest entry: {entry!r}")
                src, dest, kind = (str(entry[0]), str(entry[1]), str(entry[2]))
                if ".." in src or ".." in dest or dest.startswith("/"):
                    raise ValueError(f"Unsafe manifest path: {entry!r}")
                manifest.append((src, dest, kind))
            return manifest
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise
    return LEGACY_MANIFEST


def list_branches() -> list[str]:
    url = f"https://api.github.com/repos/{REPO}/branches?per_page=100"
    data = json.loads(http_get(url).decode("utf-8"))
    names = [
        b["name"]
        for b in data
        if isinstance(b, dict) and isinstance(b.get("name"), str) and BRANCH_RE.fullmatch(b["name"])
    ]
    priority = ["main", "3.0-unified", "Reimagined-2.5.1", "Original-v1.14.3"]
    ordered = [b for b in priority if b in names] + sorted(b for b in names if b not in priority)
    return ordered or ["main", "Original-v1.14.3"]


def wrap_scripts_for_package(raw_bytes: bytes) -> bytes:
    """Wrap top-level scripts.yaml entries under `script:` for HA packages/."""
    text = raw_bytes.decode("utf-8").replace("\r\n", "\n")
    if re.search(r"(?m)^script:\s*$", text):
        return text.encode("utf-8")
    header = (
        "# Auto-synced from scripts.yaml by ev9_sync.py\n"
        "# Wrapped under `script:` so HA packages/ loads it cleanly without touching /config/scripts.yaml.\n"
        "script:\n"
    )
    indented = [("  " + line) if line.strip() else "" for line in text.splitlines()]
    return (header + "\n".join(indented).rstrip() + "\n").encode("utf-8")


def validate_payload(src: str, data: bytes, kind: str) -> None:
    if not data:
        raise ValueError(f"{src}: downloaded empty file")
    if kind == "image":
        is_png = data.startswith(PNG_MAGIC)
        is_jpg = data.startswith(JPEG_MAGIC)
        is_webp = len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP"
        is_avif = len(data) >= 12 and data[4:8] == b"ftyp"
        if not (is_png or is_jpg or is_webp or is_avif):
            raise ValueError(f"{src}: invalid image header (expected PNG/WebP/JPEG/AVIF)")
        return
    if kind == "python":
        compile(data.decode("utf-8"), src, "exec")
        return
    if kind in ("yaml", "ha_scripts_package"):
        text = data.decode("utf-8")
        if yaml is not None:
            class _HALoader(yaml.SafeLoader):
                pass
            _HALoader.add_constructor("!include", lambda l, n: l.construct_scalar(n))
            parsed = yaml.load(text, Loader=_HALoader)
            if parsed is None:
                raise ValueError(f"{src}: parsed to empty YAML")


def remote_sync_schema_version(py_bytes: bytes) -> int:
    m = re.search(rb"SYNC_SCHEMA_VERSION\s*=\s*(\d+)", py_bytes)
    return int(m.group(1)) if m else 1


def atomic_write(dest: Path, data: bytes, executable: bool = False) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.read_bytes() == data:
        return False
    fd, tmp_name = tempfile.mkstemp(prefix=f".{dest.name}.", suffix=".tmp", dir=str(dest.parent))
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        if executable:
            os.chmod(tmp_path, 0o755)
        os.replace(tmp_path, dest)
    except Exception:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)
        raise
    return True


def _as_bool(v) -> bool:
    if isinstance(v, bool):
        return v
    return str(v or "").strip().lower() in ("true", "on", "1", "yes")


def _clean_opt_str(v) -> str:
    s = str(v or "").strip()
    return "" if s.lower() in ("none", "null", "unknown", "unavailable") else s


def save_local_config_from_b64(config_dir: Path, payload_b64: str) -> Path:
    """Decode base64 JSON from HA UI, validate strictly, and atomically write kia_ev_config.yaml."""
    raw_bytes = base64.b64decode(payload_b64.strip(), validate=True)
    data = json.loads(raw_bytes.decode("utf-8"))
    if not isinstance(data, dict):
        raise ValueError("Config payload must be a JSON object")

    # Preserve existing keep_local_hero flag unless explicitly passed
    existing_keep = False
    try:
        existing_keep = bool(load_local_config(config_dir).get("keep_local_hero", False))
    except Exception:
        pass
    keep_local = _as_bool(data["keep_local_hero"]) if "keep_local_hero" in data else existing_keep

    kia_prefix = _clean_opt_str(data.get("kia_uvo_prefix")).lower() or "ev9"
    if not PREFIX_RE.fullmatch(kia_prefix):
        raise ValueError(f"Invalid Kia UVO prefix: {kia_prefix!r} (letters, numbers, underscores only)")

    evse = data.get("evse") if isinstance(data.get("evse"), dict) else {}
    evse_enabled = _as_bool(evse.get("enabled", False))
    preset = (_clean_opt_str(evse.get("preset")).lower() or "custom")
    if preset not in EVSE_PRESETS:
        raise ValueError(f"Unknown charger brand preset: {preset!r}")
    evse_prefix = _clean_opt_str(evse.get("prefix")).lower()
    if evse_prefix and not re.fullmatch(r"[a-z0-9_]{1,60}", evse_prefix):
        raise ValueError(f"Invalid charger entity prefix: {evse_prefix!r}")
    evse_name = _sanitize_label(_clean_opt_str(evse.get("name")), EVSE_PRESETS[preset]["name"], 28)
    evse_badge = _sanitize_label(_clean_opt_str(evse.get("badge")), EVSE_PRESETS[preset]["badge"], 12).upper()

    lines = [
        "# Auto-managed by Dashboard Configuration UI (safe to edit manually too).",
        "# Never overwritten by regular GitHub syncs.",
        f'kia_uvo_prefix: "{kia_prefix}"',
        f"keep_local_hero: {'true' if keep_local else 'false'}",
        "",
        "evse:",
        f"  enabled: {'true' if evse_enabled else 'false'}",
        f'  preset: "{preset}"',
        f'  prefix: "{evse_prefix}"',
        f'  name: "{evse_name}"',
        f'  badge: "{evse_badge}"',
    ]
    for slot, _placeholder, _unused in EVSE_SLOTS:
        val = _clean_opt_str(evse.get(slot)).lower()
        if val:
            if not ENTITY_RE.fullmatch(val):
                raise ValueError(f"Invalid entity ID for {slot}: {val!r} (expected domain.entity_name)")
            lines.append(f'  {slot}: "{val}"')

    cfg_path = config_dir / "kia_ev_config.yaml"
    atomic_write(cfg_path, ("\n".join(lines) + "\n").encode("utf-8"))
    # Round-trip validate immediately
    load_local_config(config_dir)
    return cfg_path


def _detect_config_dir() -> Path:
    for candidate in (Path("/config"), Path("/homeassistant")):
        if (candidate / "configuration.yaml").exists() and os.access(candidate, os.W_OK):
            return candidate
    for candidate in (Path("/homeassistant"), Path("/config")):
        if candidate.is_dir() and os.access(candidate, os.W_OK):
            return candidate
    return Path("/config")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Kia EV HA Dashboard from GitHub.")
    parser.add_argument("--branch", default="main", help="GitHub branch to sync from")
    parser.add_argument("--config-dir", default="", help="Home Assistant config path (auto-detects /config or /homeassistant if omitted)")
    parser.add_argument("--skip-scripts", action="store_true", help="Do not write packages/ev9_scripts.yaml")
    parser.add_argument("--list-branches", action="store_true", help="Print JSON array of live GitHub branches and exit")
    parser.add_argument("--save-config-b64", default="", help="Base64 JSON config from HA UI to persist to kia_ev_config.yaml before syncing")
    args = parser.parse_args()

    if args.list_branches:
        try:
            print(json.dumps(list_branches()))
            return 0
        except Exception as exc:
            print(f"LIST BRANCHES FAILED: {exc}", file=sys.stderr)
            return 1

    branch = args.branch.strip()
    if not BRANCH_RE.fullmatch(branch) or ".." in branch:
        print(f"Invalid branch name: {branch!r}", file=sys.stderr)
        return 2

    config_dir = (Path(args.config_dir) if args.config_dir.strip() else _detect_config_dir()).resolve()
    if not config_dir.exists():
        print(f"Config directory does not exist: {config_dir} (on HA OS SSH add-ons use --config-dir /homeassistant)", file=sys.stderr)
        return 2
    if not os.access(config_dir, os.W_OK):
        print(f"Config directory is not writable: {config_dir} (if on HA OS, use the Advanced SSH & Web Terminal add-on rather than the host console)", file=sys.stderr)
        return 2

    try:
        if args.save_config_b64:
            save_local_config_from_b64(config_dir, args.save_config_b64)
        user_cfg = load_local_config(config_dir)
        sha, commit_msg = resolve_commit_sha(branch)
        manifest = resolve_manifest(sha)
        staged: list[tuple[Path, bytes, bool, str]] = []

        for src, rel_dest, kind in manifest:
            if args.skip_scripts and src == "scripts.yaml":
                continue
            dest_path = config_dir / rel_dest
            if kind == "image" and user_cfg.get("keep_local_hero") and dest_path.exists():
                continue
            raw_url = f"https://raw.githubusercontent.com/{REPO}/{sha}/{src}"
            try:
                payload = http_get(raw_url)
            except urllib.error.HTTPError as e:
                if e.code == 404 and (src.startswith("dashboards/") or src == "ev9_sync.py"):
                    continue
                raise
            # Never downgrade manifest/config-aware ev9_sync.py when hot-swapping to an older branch
            if src == "ev9_sync.py" and remote_sync_schema_version(payload) < SYNC_SCHEMA_VERSION:
                continue
            if kind == "ha_scripts_package":
                payload = wrap_scripts_for_package(payload)
            if kind in ("yaml", "ha_scripts_package"):
                txt = payload.decode("utf-8").replace("\r\n", "\n")
                txt = apply_user_config(txt, user_cfg, src=src)
                if src.startswith("dashboards/") and src.endswith("-dashboard.yaml"):
                    # Stamp branch@sha so HA YAML-mode Lovelace always sees a changed file & mtime
                    # and re-parses `!include`d modular files immediately on refresh.
                    txt = f"# synced: {branch}@{sha[:7]}\n{txt}"
                payload = txt.encode("utf-8")
            validate_payload(src, payload, kind)
            staged.append((dest_path, payload, kind == "python", rel_dest))

        updated = []
        unchanged = []
        for dest, payload, is_exec, rel_dest in staged:
            changed = atomic_write(dest, payload, executable=is_exec)
            if rel_dest.startswith("dashboards/") and rel_dest.endswith("-dashboard.yaml") and dest.exists():
                os.utime(dest, None)
            (updated if changed else unchanged).append(rel_dest)

        stamp = {
            "repo": REPO,
            "branch": branch,
            "sha": sha,
            "short_sha": sha[:7],
            "commit": commit_msg,
            "vehicle_prefix": user_cfg["kia_uvo_prefix"],
            "evse_enabled": user_cfg["evse_enabled"],
            "evse_preset": user_cfg["evse_preset"],
            "evse_name": user_cfg["evse_name"] if user_cfg["evse_enabled"] else None,
            "synced_at_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "updated": updated,
            "unchanged": unchanged,
        }
        atomic_write(config_dir / "www/ev9/.last_sync.json", (json.dumps(stamp, indent=2) + "\n").encode("utf-8"))
        print(f"OK {branch}@{sha[:7]} | updated={len(updated)} unchanged={len(unchanged)} | {commit_msg}")
        return 0
    except Exception as exc:
        print(f"SYNC FAILED ({branch}): {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
