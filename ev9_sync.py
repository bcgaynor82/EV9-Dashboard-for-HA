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

SYNC_SCHEMA_VERSION = 4
REPO = "bcgaynor82/EV9-Dashboard-for-HA"
BRANCH_RE = re.compile(r"^[A-Za-z0-9._/-]{1,80}$")
PREFIX_RE = re.compile(r"^[a-z0-9_]{1,40}$")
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
    "climate.ev9_climate_control",
    "lock.ev9_door_lock",
    "device_tracker.ev9_location",
    "button.ev9_force_refresh",
    "button.ev9_start_hazard_lights",
    "button.ev9_start_horn_and_lights",
    "button.ev9_start_climate",
    "button.ev9_stop_climate",
]


def load_local_config(config_dir: Path) -> dict:
    """Load optional `/config/kia_ev_config.yaml` (never overwritten by sync)."""
    cfg_path = config_dir / "kia_ev_config.yaml"
    defaults = {
        "kia_uvo_prefix": "ev9",
        "evse_enabled": False,
        "evse_prefix": "home_cph50",
        "keep_local_hero": False,
    }
    if not cfg_path.exists():
        return {**defaults, "evse_prefix": "ev9_evse_disabled"}
    raw = cfg_path.read_text(encoding="utf-8")
    parsed = {}
    if yaml is not None:
        loaded = yaml.safe_load(raw)
        if isinstance(loaded, dict):
            parsed = loaded
    else:
        for line in raw.splitlines():
            m = re.match(r"^\s*([a-z_]+)\s*:\s*(.+?)\s*$", line)
            if m and not line.lstrip().startswith("#"):
                k, v = m.group(1), m.group(2).strip().strip('"').strip("'")
                if v.lower() in ("true", "false"):
                    parsed[k] = v.lower() == "true"
                else:
                    parsed[k] = v
    merged = {**defaults, **{k: v for k, v in parsed.items() if v is not None}}
    prefix = str(merged.get("kia_uvo_prefix", "ev9")).strip().lower()
    if not PREFIX_RE.fullmatch(prefix):
        raise ValueError(f"Invalid kia_uvo_prefix in kia_ev_config.yaml: {prefix!r}")
    merged["kia_uvo_prefix"] = prefix
    if not merged.get("evse_enabled", False):
        merged["evse_prefix"] = "ev9_evse_disabled"
    else:
        ep = str(merged.get("evse_prefix", "home_cph50")).strip().lower()
        merged["evse_prefix"] = ep if ep else "ev9_evse_disabled"
    return merged


def apply_user_config(text: str, cfg: dict) -> str:
    """Substitute user's Kia UVO vehicle prefix and optional EVSE prefix."""
    prefix = cfg["kia_uvo_prefix"]
    if prefix != "ev9":
        for ent in KIA_UVO_ENTITIES:
            domain, obj = ent.split(".", 1)
            new_ent = f"{domain}.{prefix}_{obj[4:]}"
            text = text.replace(ent, new_ent)
    evse_prefix = cfg["evse_prefix"]
    if evse_prefix != "home_cph50":
        text = text.replace("home_cph50", evse_prefix)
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


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Kia EV HA Dashboard from GitHub.")
    parser.add_argument("--branch", default="main", help="GitHub branch to sync from")
    parser.add_argument("--config-dir", default="/config", help="Home Assistant /config path")
    parser.add_argument("--skip-scripts", action="store_true", help="Do not write packages/ev9_scripts.yaml")
    parser.add_argument("--list-branches", action="store_true", help="Print JSON array of live GitHub branches and exit")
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

    config_dir = Path(args.config_dir).resolve()
    if not config_dir.exists():
        print(f"Config directory does not exist: {config_dir}", file=sys.stderr)
        return 2

    try:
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
                txt = apply_user_config(txt, user_cfg)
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
