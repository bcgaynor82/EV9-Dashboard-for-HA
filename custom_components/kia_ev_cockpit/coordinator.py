"""Reactive state manager, persistent ledger, EVSE resolver, and automation engine for Kia EV Cockpit."""

from __future__ import annotations

import asyncio
from datetime import datetime, time, timedelta
import logging
import re
from typing import Any, Callable

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
    async_track_time_change,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    ACTIVE_EVSE_STATUSES,
    CONF_BATTERY_KWH,
    CONF_CURRENCY,
    CONF_DC_RATE,
    CONF_ELECTRICITY_RATE,
    CONF_EVSE_ENABLED,
    CONF_EVSE_NAME,
    CONF_EVSE_PREFIX,
    CONF_EVSE_PRESET,
    CONF_HERO_IMAGE,
    CONF_KIA_PREFIX,
    CONF_NOTIFY_SERVICE,
    CONF_THEME_MODE,
    CONF_VEHICLE_NAME,
    DEFAULT_BATTERY_KWH,
    DEFAULT_CHARGE_EFFICIENCY,
    DEFAULT_CURRENCY,
    DEFAULT_DC_RATE,
    DEFAULT_ELECTRICITY_RATE,
    DEFAULT_HERO_IMAGE,
    DEFAULT_HOME_CHARGE_KW,
    DEFAULT_KIA_PREFIX,
    DEFAULT_LOW_12V,
    DEFAULT_PRESET_SUMMER,
    DEFAULT_PRESET_SUMMER_C,
    DEFAULT_PRESET_WINTER,
    DEFAULT_PRESET_WINTER_C,
    DEFAULT_THEME_MODE,
    DEFAULT_VEHICLE_NAME,
    DOMAIN,
    EVSE_BRAND_SUFFIXES,
    NOTIF_ACTION_LOCK,
    NOTIF_ACTION_REFRESH,
    NOTIF_ACTION_START_CHARGE,
    NOTIF_ACTION_STOP_CLIMATE,
    SOC_BAR_STYLES,
    STORAGE_VERSION,
    SUPPORTED_EVSE_PRESETS,
    TABLET_LAYOUTS,
    VALID_SEAT_MODES,
    VALID_WHEEL_MODES,
    VEHICLE_MODEL_PRESETS,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)

PENDING_ACTION_TIMEOUT_S = 18.0
SESSION_START_DEBOUNCE_S = 300.0
SESSION_END_DEBOUNCE_S = 180.0
SESSION_END_HOLD_S = 90.0


def shift_time_str(raw: str, minutes: int) -> str:
    """Shift an HH:MM or HH:MM:SS string by +/- minutes, wrapping at 24h."""
    parts = (raw or "00:00").split(":")
    try:
        h = int(parts[0]) if len(parts) >= 2 else 0
        m = int(parts[1]) if len(parts) >= 2 else 0
    except ValueError:
        h, m = 0, 0
    total = (h * 60 + m + int(minutes) + 1440) % 1440
    return f"{total // 60:02d}:{total % 60:02d}:00"


def parse_time_str(raw: str, fallback: time = time(7, 30)) -> time:
    """Parse HH:MM[:SS] into a datetime.time."""
    parts = (raw or "").split(":")
    if len(parts) >= 2:
        try:
            return time(int(parts[0]) % 24, int(parts[1]) % 60, 0)
        except ValueError:
            pass
    return fallback


def default_persisted_state(cfg: dict[str, Any]) -> dict[str, Any]:
    """Return initial persistent cockpit state dictionary."""
    return {
        # Session lifecycle & high-water marks
        "session_was_dc": False,
        "session_start_soc": 0.0,
        "session_start_range": 0.0,
        "evse_peak_kwh": 0.0,
        "evse_peak_cost": 0.0,
        "last_session_kwh": 0.0,
        "last_session_cost": 0.0,
        "last_session_range": 0.0,
        "last_session_source": "Vehicle",
        # Weekly / Monthly / YTD energy & cost ledger
        "week_kwh": 0.0,
        "week_cost": 0.0,
        "month_kwh": 0.0,
        "month_cost": 0.0,
        "month_sessions": 0,
        "year_kwh": 0.0,
        "year_cost": 0.0,
        # Efficiency & auto-calibrated rates
        "efficiency": 0.0,
        "eff_ref_odo": 0.0,
        "eff_ref_soc": 0.0,
        "charge_efficiency": DEFAULT_CHARGE_EFFICIENCY,
        "electricity_rate": float(cfg.get(CONF_ELECTRICITY_RATE, DEFAULT_ELECTRICITY_RATE)),
        "dc_rate": float(cfg.get(CONF_DC_RATE, DEFAULT_DC_RATE)),
        "battery_kwh": float(cfg.get(CONF_BATTERY_KWH, DEFAULT_BATTERY_KWH)),
        # Departure planner & cabin climate setpoint
        "target_temp": 72.0,
        "departure_enabled": False,
        "departure_weekdays": True,
        "ready_by": "07:30:00",
        "departure_lead": 15.0,
        "departure_temp": 70.0,
        "departure_buffer": 15.0,
        "home_charge_kw": DEFAULT_HOME_CHARGE_KW,
        # Off-peak TOU, AC current & One-Shot 100% Tonight override
        "off_peak_mode": "Off",
        "off_peak_start": "00:00:00",
        "off_peak_end": "06:00:00",
        "ac_current_level": "100%",
        "one_shot_100": False,
        "one_shot_saved_limit": 80.0,
        # Custom Winter & Summer climate presets
        "preset_winter": dict(DEFAULT_PRESET_WINTER),
        "preset_summer": dict(DEFAULT_PRESET_SUMMER),
        # Safety, notifications & E-GMP 12V / ICCU health monitor
        "notifications_enabled": True,
        "notify_service": str(cfg.get(CONF_NOTIFY_SERVICE, "")),
        "low_12v_threshold": DEFAULT_LOW_12V,
        "parked_since": "",
        "prev_12v_soc": 0.0,
        "topups_12v_today": 0,
        "topups_12v_daily": [0, 0, 0, 0, 0, 0, 0],
        "last_12v_topup": "",
        "soc_12v_history": [],
        # Visual & calibration settings
        "vehicle_name": str(cfg.get(CONF_VEHICLE_NAME, DEFAULT_VEHICLE_NAME)),
        "hero_image": str(cfg.get(CONF_HERO_IMAGE, DEFAULT_HERO_IMAGE)),
        "theme_mode": str(cfg.get(CONF_THEME_MODE, DEFAULT_THEME_MODE)),
        "tablet_layout": "Auto",
        "soc_bar_style": "Classic EV",
        "charge_anim_style": "Wallbox",
        "closure_style": "Silhouette Pins",
        "currency": str(cfg.get(CONF_CURRENCY, DEFAULT_CURRENCY)),
        "port_x": 27.6,
        "port_y": 46.0,
        "port_side": "Left",
        "calibrate_port": False,
        # Smart Home Charger (EVSE) settings (live-editable + auto-detectable)
        "evse_enabled": bool(cfg.get(CONF_EVSE_ENABLED, False)),
        "evse_preset": str(cfg.get(CONF_EVSE_PRESET, "chargepoint")).strip().lower(),
        "evse_prefix": str(cfg.get(CONF_EVSE_PREFIX, "")).strip().lower(),
        "evse_name": str(cfg.get(CONF_EVSE_NAME, "Home Charger")).strip() or "Home Charger",
    }


_EVSE_DETECTOR_RULES: tuple[tuple[str, str, str, tuple[str, ...]], ...] = (
    ("chargepoint", "ChargePoint Home Flex", r"^sensor\.([a-z0-9_]+)_power_output$", ("charging_status", "energy_output")),
    ("wallbox", "Wallbox Pulsar", r"^sensor\.([a-z0-9_]+)_charging_power$", ("status_description", "added_energy")),
    ("ocpp", "OCPP Charger", r"^sensor\.([a-z0-9_]+)_power_active_import$", ("status_connector", "energy_session")),
    ("openevse", "OpenEVSE", r"^sensor\.([a-z0-9_]+)_current_power_usage$", ("status", "usage_this_session")),
    ("zaptec", "Zaptec Charger", r"^sensor\.([a-z0-9_]+)_charger_mode$", ("charge_power", "energy_meter")),
    ("tesla", "Tesla Wall Connector", r"^sensor\.([a-z0-9_]*(?:wall_connector|twc)[a-z0-9_]*)_status$", ("power", "session_energy")),
    ("emporia", "Emporia EV Charger", r"^sensor\.([a-z0-9_]*emporia[a-z0-9_]*)_power$", ("status", "session_energy")),
    ("easee", "Easee Charger", r"^sensor\.([a-z0-9_]*easee[a-z0-9_]*)_status$", ("power", "session_energy")),
)


def detect_evse_hardware(hass: HomeAssistant | None) -> dict[str, Any] | None:
    """Scan live Home Assistant sensor states to auto-detect supported smart home EVSE chargers."""
    if hass is None or not hasattr(hass, "states"):
        return None
    if hasattr(hass.states, "async_all"):
        sensor_ids = {s.entity_id for s in hass.states.async_all("sensor")}
    elif hasattr(hass.states, "_store"):
        sensor_ids = {eid for eid in hass.states._store if eid.startswith("sensor.")}
    else:
        return None

    for preset, display_name, pattern, siblings in _EVSE_DETECTOR_RULES:
        rx = re.compile(pattern)
        for eid in sorted(sensor_ids):
            m = rx.match(eid)
            if not m:
                continue
            prefix = m.group(1)
            # Never match Kia's own vehicle charging power sensor (sensor.<car>_ev_charging_power)
            if prefix.endswith("_ev") or "cockpit" in prefix:
                continue
            if siblings and not any(f"sensor.{prefix}_{sib}" in sensor_ids for sib in siblings):
                continue
            return {
                "evse_enabled": True,
                "evse_preset": preset,
                "evse_prefix": prefix,
                "evse_name": display_name,
            }
    return None


class KiaCockpitManager:
    """Central reactive manager for a single Kia EV Cockpit config entry."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._cfg: dict[str, Any] = {**entry.data, **entry.options}
        self.prefix: str = str(self._cfg.get(CONF_KIA_PREFIX, DEFAULT_KIA_PREFIX)).strip().lower()
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}_{self.prefix}_state"
        )
        self.data: dict[str, Any] = default_persisted_state(self._cfg)

        # Transient runtime state (not persisted)
        self.pending_action: str = ""
        self.preset_save_mode: bool = False
        self._listeners: list[Callable[[], None]] = []
        self._unsubs: list[CALLBACK_TYPE] = []
        self._pending_timer: CALLBACK_TYPE | None = None
        self._session_end_timer: CALLBACK_TYPE | None = None
        self._alert_timers: dict[str, CALLBACK_TYPE] = {}
        self._last_session_start_ts: float = 0.0
        self._last_session_end_ts: float = 0.0
        self._last_departure_charge_ts: float = 0.0

    @property
    def vehicle_name(self) -> str:
        return str(self.data.get("vehicle_name") or DEFAULT_VEHICLE_NAME)

    @property
    def device_info(self) -> DeviceInfo:
        """Shared DeviceInfo grouping all native cockpit entities."""
        return DeviceInfo(
            identifiers={(DOMAIN, f"{DOMAIN}_{self.prefix}")},
            name=f"Kia {self.vehicle_name} Cockpit",
            manufacturer="Kia EV Cockpit",
            model=self.vehicle_name,
            sw_version=VERSION,
        )

    def add_listener(self, update_callback: Callable[[], None]) -> Callable[[], None]:
        """Register an entity listener notified whenever manager state changes."""
        self._listeners.append(update_callback)

        @callback
        def _remove() -> None:
            if update_callback in self._listeners:
                self._listeners.remove(update_callback)

        return _remove

    @callback
    def async_notify_listeners(self) -> None:
        """Notify all attached entities to refresh their state."""
        for cb in list(self._listeners):
            cb()

    def _schedule_save(self) -> None:
        self._store.async_delay_save(lambda: dict(self.data), 2.0)

    def set_value(self, key: str, value: Any, *, persist: bool = True) -> None:
        """Update a manager state value, persist if requested, and notify entities."""
        if self.data.get(key) == value:
            return
        self.data[key] = value
        if persist:
            self._schedule_save()
        self.async_notify_listeners()

    def set_pending_action(self, label: str) -> None:
        """Set or clear the command-in-flight indicator with 18s failsafe auto-clear."""
        if self._pending_timer is not None:
            self._pending_timer()
            self._pending_timer = None
        clean = (label or "").strip()
        self.pending_action = clean
        self.async_notify_listeners()
        if clean:
            self._pending_timer = async_call_later(
                self.hass,
                PENDING_ACTION_TIMEOUT_S,
                self._clear_pending_callback,
            )

    @callback
    def _clear_pending_callback(self, _now: Any = None) -> None:
        self._pending_timer = None
        if self.pending_action:
            self.pending_action = ""
            self.async_notify_listeners()

    # ------------------------------------------------------------------ Helpers
    def _state(self, entity_id: str) -> str | None:
        st = self.hass.states.get(entity_id) if self.hass else None
        if st is None or st.state in ("unknown", "unavailable", ""):
            return None
        return st.state

    def _float(self, entity_id: str, default: float = 0.0) -> float:
        raw = self._state(entity_id)
        if raw is None:
            return default
        try:
            return float(raw)
        except (TypeError, ValueError):
            return default

    def _is_on(self, entity_id: str) -> bool:
        return self._state(entity_id) == "on"

    def is_at_home(self) -> bool:
        return (self._state(f"device_tracker.{self.prefix}_location") or "").lower() == "home"

    def is_charging(self) -> bool:
        return self._is_on(f"binary_sensor.{self.prefix}_ev_battery_charge")

    def is_plugged_in(self) -> bool:
        return self._is_on(f"binary_sensor.{self.prefix}_ev_battery_plug")

    def is_hybrid_comfort_available(self) -> bool:
        return self._state(f"select.{self.prefix}_seat_driver_with_climate") is not None

    def is_hybrid_comfort_installed(self) -> bool:
        """True if ha_kia_hyundai seat/climate entities exist in HA (even if temporarily unavailable)."""
        if self.hass is None:
            return False
        if self.hass.states.get(f"select.{self.prefix}_seat_driver_with_climate") is not None:
            return True
        return self.hass.services.has_service("ha_kia_hyundai", "start_climate")

    def get_kia_device_id(self) -> str | None:
        """Look up the HA device_id for the underlying kia_uvo vehicle device."""
        ent_reg = self.hass.data.get("entity_registry")
        if ent_reg is None:
            try:
                from homeassistant.helpers import entity_registry as er

                ent_reg = er.async_get(self.hass)
            except Exception:
                return None
        ent = ent_reg.async_get(f"sensor.{self.prefix}_ev_battery_level")
        return ent.device_id if ent else None

    def get_hybrid_device_id(self) -> str | None:
        """Look up the HA device_id for the optional ha_kia_hyundai device."""
        try:
            from homeassistant.helpers import entity_registry as er

            ent_reg = er.async_get(self.hass)
        except Exception:
            return None
        for eid in (
            f"select.{self.prefix}_seat_driver_with_climate",
            f"climate.{self.prefix}_climate",
        ):
            ent = ent_reg.async_get(eid)
            if ent and ent.device_id:
                return ent.device_id
        return None

    # ------------------------------------------------------------ EVSE Resolver
    def resolve_evse_entity(self, metric: str) -> str | None:
        """Resolve an EVSE entity_id for metric in (status, power, energy, cost, range)."""
        enabled = bool(self.data.get("evse_enabled", self._cfg.get(CONF_EVSE_ENABLED, False)))
        if not enabled:
            return None
        evse_prefix = str(self.data.get("evse_prefix", self._cfg.get(CONF_EVSE_PREFIX, ""))).strip().lower()
        preset = str(self.data.get("evse_preset", self._cfg.get(CONF_EVSE_PRESET, "chargepoint"))).strip().lower()
        if not evse_prefix:
            return None
        tpl = EVSE_BRAND_SUFFIXES.get(preset, {}).get(metric, "")
        if not tpl:
            return None
        return tpl.format(p=evse_prefix)

    # ---------------------------------------------- Raw Kia Telemetry Readers
    def read_vehicle_raw_status(self) -> dict[str, Any]:
        """Extract vehicleStatus dict from kia_uvo sensor.<prefix>_data if available."""
        if self.hass is None:
            return {}
        st = self.hass.states.get(f"sensor.{self.prefix}_data")
        if st is None or not isinstance(st.attributes, dict):
            return {}
        vd = st.attributes.get("vehicle_data")
        if not isinstance(vd, dict):
            return {}
        for path in (
            ("lastVehicleInfo", "vehicleStatusRpt", "vehicleStatus"),
            ("vehicleStatusRpt", "vehicleStatus"),
            ("vehicleStatus",),
        ):
            cur: Any = vd
            for key in path:
                cur = cur.get(key) if isinstance(cur, dict) else None
            if isinstance(cur, dict):
                return cur
        return {}

    def read_tpms_detail(self) -> dict[str, dict[str, Any]]:
        """Read per-tire TPMS pressures (auto-detected PSI/bar/kPa) and low-pressure flags."""
        vs = self.read_vehicle_raw_status()
        detail = vs.get("tirePressureDetail") if isinstance(vs.get("tirePressureDetail"), dict) else {}
        summary = vs.get("tirePressure") if isinstance(vs.get("tirePressure"), dict) else {}
        mapping = (
            ("fl", ("row1", "Left"), "frontLeft", f"binary_sensor.{self.prefix}_tire_pressure_front_left"),
            ("fr", ("row1", "Right"), "frontRight", f"binary_sensor.{self.prefix}_tire_pressure_front_right"),
            ("rl", ("row2", "Left"), "rearLeft", f"binary_sensor.{self.prefix}_tire_pressure_rear_left"),
            ("rr", ("row2", "Right"), "rearRight", f"binary_sensor.{self.prefix}_tire_pressure_rear_right"),
        )
        out: dict[str, dict[str, Any]] = {}
        for code, (row_k, side_k), sum_k, bs_eid in mapping:
            node = (detail.get(row_k) or {}).get(side_k) if isinstance(detail.get(row_k), dict) else None
            tire = node.get("tire") if isinstance(node, dict) and isinstance(node.get("tire"), dict) else {}
            raw_p = tire.get("pressure")
            raw_u = str(tire.get("unit") or tire.get("pressureUnit") or "").strip()
            pressure: float | int | None = None
            unit = raw_u or "PSI"
            if raw_p is not None:
                try:
                    pf = float(raw_p)
                    if pf > 0:
                        if not raw_u:
                            if pf < 10.0:
                                unit = "bar"
                            elif pf > 120.0:
                                unit = "kPa"
                            else:
                                unit = "PSI"
                        pressure = round(pf, 1) if unit.lower() == "bar" else int(round(pf))
                except (TypeError, ValueError):
                    pass
            low = bool(tire.get("pressureLow")) or bool(summary.get(sum_k)) or self._is_on(bs_eid)
            out[code] = {"pressure": pressure, "unit": unit, "low": low}
        return out

    def read_charge_port_open(self) -> bool | None:
        """Read motorized charge port door state from evStatus.chargingDoorState (0=closed, 1/2=open)."""
        vs = self.read_vehicle_raw_status()
        ev = vs.get("evStatus") if isinstance(vs.get("evStatus"), dict) else {}
        raw = ev.get("chargingDoorState")
        if raw is None:
            return None
        try:
            return int(raw) != 0
        except (TypeError, ValueError):
            return str(raw).lower() in ("open", "opened", "true", "on")

    def read_vehicle_charging_current(self) -> str | None:
        """Read vehicle AC charging current throttle from evStatus.chargingCurrent (1=100%, 2=90%, 3=60%)."""
        vs = self.read_vehicle_raw_status()
        ev = vs.get("evStatus") if isinstance(vs.get("evStatus"), dict) else {}
        raw = ev.get("chargingCurrent")
        if raw is None:
            return None
        return {"1": "100%", "2": "90%", "3": "60%"}.get(str(raw).strip())

    def read_window_status(self) -> dict[str, int]:
        """Read 4-corner window status across US (windowStatus) and EU/AU/BR (windowOpen / binary sensors)."""
        vs = self.read_vehicle_raw_status()
        ws = vs.get("windowStatus") if isinstance(vs.get("windowStatus"), dict) else {}
        wo = vs.get("windowOpen") if isinstance(vs.get("windowOpen"), dict) else {}
        out: dict[str, int] = {}
        for code, us_key, eu_key, bs_suf in (
            ("fl", "windowFL", "frontLeft", "front_left_window"),
            ("fr", "windowFR", "frontRight", "front_right_window"),
            ("rl", "windowRL", "backLeft", "back_left_window"),
            ("rr", "windowRR", "backRight", "back_right_window"),
        ):
            raw = ws.get(us_key)
            if raw is None:
                raw = wo.get(eu_key)
            if raw is None and self._is_on(f"binary_sensor.{self.prefix}_{bs_suf}"):
                raw = 1
            try:
                val = int(raw or 0)
                out[code] = val if val in (0, 1, 2) else 0
            except (TypeError, ValueError):
                out[code] = 0
        return out

    def read_regional_capabilities(self) -> dict[str, bool]:
        """Auto-detect region-supported Kia Connect remote commands from kia_uvo config entry or payload."""
        region: int | None = None
        brand: int = 1
        if self.hass is not None and hasattr(self.hass, "config_entries") and hasattr(
            self.hass.config_entries, "async_entries"
        ):
            try:
                entries = list(self.hass.config_entries.async_entries("kia_uvo"))
            except Exception:
                entries = []
            if entries:
                chosen = entries[0]
                dev_id = self.get_kia_device_id()
                if dev_id and len(entries) > 1:
                    try:
                        from homeassistant.helpers import device_registry as dr

                        dev = dr.async_get(self.hass).async_get(dev_id)
                        if dev:
                            for ent in entries:
                                if ent.entry_id in dev.config_entries:
                                    chosen = ent
                                    break
                    except Exception:
                        pass
                raw_reg = chosen.data.get("region")
                raw_brand = chosen.data.get("brand")
                try:
                    if raw_reg is not None:
                        region = int(raw_reg)
                except (TypeError, ValueError):
                    pass
                try:
                    if raw_brand is not None:
                        brand = int(raw_brand)
                except (TypeError, ValueError):
                    pass

        if region is not None:
            # hyundai_kia_connect_api REGIONS:
            # 1=Europe, 2=Canada, 3=USA, 4=China, 5=Australia, 6=India, 7=NZ, 8=Brazil, 9=Europe CCI/GSPA
            # BRANDS: 1=Kia, 2=Hyundai, 3=Genesis
            is_type1_or_eu = region in (1, 4, 5, 6, 7, 9)
            is_br = region == 8
            is_ca = region == 2
            is_usa_hyu = region == 3 and brand in (2, 3)
            return {
                "windows": is_type1_or_eu or is_br,
                "charge_port": is_type1_or_eu,
                "charging_current": is_type1_or_eu or is_br,
                "off_peak": is_type1_or_eu or is_br or is_ca,
                "hazard_lights": is_type1_or_eu or is_br or is_usa_hyu,
                "horn_lights": is_type1_or_eu or is_usa_hyu,
            }

        # Fallback when kia_uvo config entry isn't inspectable: inspect raw payload & geocoded country
        st = self.hass.states.get(f"sensor.{self.prefix}_data") if self.hass else None
        vd = st.attributes.get("vehicle_data") if (st and isinstance(st.attributes, dict)) else None
        is_usa_kia = isinstance(vd, dict) and ("lastVehicleInfo" in vd or "vinKey" in vd)

        cc = ""
        geo = self.hass.states.get(f"sensor.{self.prefix}_geocoded_location") if self.hass else None
        if geo and isinstance(geo.attributes, dict):
            addr = geo.attributes.get("address")
            if isinstance(addr, dict):
                cc = str(addr.get("country_code") or "").strip().lower()
        if not cc and self.hass and hasattr(self.hass, "config"):
            cc = str(getattr(self.hass.config, "country", "") or "").strip().lower()

        is_ca = cc == "ca"
        is_us = cc == "us" or is_usa_kia
        is_br = cc == "br"
        has_type1 = (
            isinstance(vd, dict)
            and not is_usa_kia
            and ("vehicleStatus" in vd or "State" in vd)
        ) or (self._state(f"binary_sensor.{self.prefix}_front_left_window") is not None)

        hazard = (not is_usa_kia) and (not is_ca) and (is_us or has_type1)
        return {
            "windows": (not is_us) and (not is_ca) and has_type1,
            "charge_port": (not is_us) and (not is_ca) and (not is_br) and has_type1,
            "charging_current": (not is_us) and (not is_ca) and has_type1,
            "off_peak": (not is_us) and (is_ca or has_type1),
            "hazard_lights": hazard,
            "horn_lights": hazard and (not is_br),
        }

    def compute_parked_duration(self, now: datetime | None = None) -> str:
        """Compute human-friendly elapsed parked duration (or 'Driving')."""
        if self._is_on(f"binary_sensor.{self.prefix}_engine"):
            return "Driving"
        cur_now = now or dt_util.utcnow()
        since_dt: datetime | None = None
        raw = str(self.data.get("parked_since") or "").strip()
        if raw:
            try:
                parsed = datetime.fromisoformat(raw.replace("Z", "+00:00"))
                if parsed.tzinfo is None and cur_now.tzinfo is not None:
                    parsed = parsed.replace(tzinfo=cur_now.tzinfo)
                since_dt = parsed
            except ValueError:
                since_dt = None
        if since_dt is None and self.hass is not None:
            dt_st = self.hass.states.get(f"device_tracker.{self.prefix}_location")
            lc = getattr(dt_st, "last_changed", None) if dt_st is not None else None
            if isinstance(lc, datetime):
                since_dt = lc
        if since_dt is None:
            return "Parked"
        if cur_now.tzinfo is not None and since_dt.tzinfo is None:
            since_dt = since_dt.replace(tzinfo=cur_now.tzinfo)
        elif cur_now.tzinfo is None and since_dt.tzinfo is not None:
            cur_now = cur_now.replace(tzinfo=since_dt.tzinfo)
        mins = max(0, int((cur_now - since_dt).total_seconds() // 60))
        if mins < 1:
            return "Just parked"
        if mins < 60:
            return f"{mins}m"
        if mins < 1440:
            return f"{mins // 60}h {mins % 60}m"
        return f"{mins // 1440}d {(mins % 1440) // 60}h"

    def record_12v_sample(self, soc: float, now_ts: float | None = None) -> bool:
        """Record a 12V SOC history point and detect parked HV-to-12V top-up cycles."""
        if soc <= 0:
            return False
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        cur = int(round(soc))
        prev = int(round(float(self.data.get("prev_12v_soc") or 0.0)))
        parked = (not self._is_on(f"binary_sensor.{self.prefix}_engine")) and (not self.is_charging())
        topped_up = prev > 0 and parked and (cur - prev) >= 5

        hist = list(self.data.get("soc_12v_history") or [])
        cutoff = ts - 7 * 86400.0
        hist = [pt for pt in hist if isinstance(pt, (list, tuple)) and len(pt) == 2 and float(pt[0]) >= cutoff]
        if not hist or abs(int(hist[-1][1]) - cur) >= 1 or (ts - float(hist[-1][0])) >= 3600.0:
            hist.append([int(ts), cur])
            if len(hist) > 168:
                hist = hist[-168:]
            self.data["soc_12v_history"] = hist

        self.data["prev_12v_soc"] = float(cur)
        if topped_up:
            new_cnt = int(self.data.get("topups_12v_today") or 0) + 1
            self.data["topups_12v_today"] = new_cnt
            self.data["last_12v_topup"] = dt_util.utcnow().isoformat()
            if new_cnt == 4 and self.hass is not None:
                self.hass.async_create_task(
                    self.async_notify(
                        f"{self.vehicle_name} 12V Top-Up Alert",
                        "12V battery has topped up 4 times today while parked — check for accessory drain or ICCU status.",
                        tag=f"{self.prefix}_12v_topups",
                        actions=[{"action": self._notif_action("REFRESH"), "title": "Refresh"}],
                    )
                )
        self._schedule_save()
        return topped_up

    def read_12v_health(self) -> dict[str, Any]:
        """Compute E-GMP 12V / ICCU health summary with 7-day cycle counts and SOC sparkline history."""
        soc = self._float(f"sensor.{self.prefix}_car_battery_level", -1.0)
        soc_val: int | None = int(round(soc)) if soc > 0 else None
        low_thr = float(self.data.get("low_12v_threshold", DEFAULT_LOW_12V))
        today_c = int(self.data.get("topups_12v_today") or 0)
        raw_daily = list(self.data.get("topups_12v_daily") or [0, 0, 0, 0, 0, 0, 0])
        daily = [int(x) for x in raw_daily[-6:]] + [today_c]
        while len(daily) < 7:
            daily.insert(0, 0)
        wk_c = sum(daily)
        if (soc_val is not None and soc_val < low_thr) or today_c >= 5:
            status = "Watch 12V"
        elif today_c >= 3 or wk_c >= 14:
            status = "Elevated Top-Ups"
        else:
            status = "Healthy"
        hist = list(self.data.get("soc_12v_history") or [])
        if not hist and soc_val is not None:
            hist = [[int(dt_util.utcnow().timestamp()), soc_val]]
        return {
            "status": status,
            "soc": soc_val,
            "low_threshold": int(round(low_thr)),
            "topups_today": today_c,
            "topups_7d": wk_c,
            "last_topup": str(self.data.get("last_12v_topup") or ""),
            "daily_counts": daily,
            "history": hist[-96:],
        }

    def read_evse_status(self) -> str:
        eid = self.resolve_evse_entity("status")
        if not eid:
            return "disconnected"
        return (self._state(eid) or "unknown").lower()

    def read_evse_power_kw(self) -> float:
        """Read EVSE power normalized to kW (handles W or kW sensors)."""
        eid = self.resolve_evse_entity("power")
        if not eid:
            return 0.0
        st = self.hass.states.get(eid)
        if st is None:
            return 0.0
        try:
            val = float(st.state)
        except (TypeError, ValueError):
            return 0.0
        unit = str(st.attributes.get("unit_of_measurement", "")).strip().lower()
        return round(val / 1000.0, 2) if unit == "w" else round(val, 2)

    def read_evse_energy_kwh(self) -> float:
        eid = self.resolve_evse_entity("energy")
        if not eid:
            return 0.0
        st = self.hass.states.get(eid)
        if st is None:
            return 0.0
        try:
            val = float(st.state)
        except (TypeError, ValueError):
            return 0.0
        unit = str(st.attributes.get("unit_of_measurement", "")).strip().lower()
        return round(val / 1000.0, 2) if unit == "wh" else round(val, 2)

    def read_evse_cost(self) -> float:
        eid = self.resolve_evse_entity("cost")
        return round(self._float(eid, 0.0), 2) if eid else 0.0

    def read_evse_range(self) -> float:
        eid = self.resolve_evse_entity("range")
        return round(self._float(eid, 0.0), 1) if eid else 0.0

    # ------------------------------------------------------ Derived Telemetry
    def compute_live_session(self) -> dict[str, Any]:
        """Compute live session kWh, cost, range added, and source (or last session when idle)."""
        charging = self.is_charging()
        evse_active = self.is_at_home() and (
            self.read_evse_status() in ACTIVE_EVSE_STATUSES or self.read_evse_power_kw() > 0.5
        )
        if not (charging or evse_active):
            return {
                "kwh": round(float(self.data["last_session_kwh"]), 1),
                "cost": round(float(self.data["last_session_cost"]), 2),
                "range": round(float(self.data["last_session_range"]), 0),
                "source": str(self.data["last_session_source"]),
                "active": False,
                "dc": False,
            }

        at_home = self.is_at_home()
        evse_kwh = max(self.read_evse_energy_kwh(), float(self.data["evse_peak_kwh"]))
        evse_cost = max(self.read_evse_cost(), float(self.data["evse_peak_cost"]))
        soc = self._float(f"sensor.{self.prefix}_ev_battery_level", 0.0)
        soc_delta = max(soc - float(self.data["session_start_soc"]), 0.0)
        cap = float(self.data["battery_kwh"])
        batt_kwh = round((soc_delta / 100.0) * cap, 2)

        use_evse = at_home and evse_kwh > 0.2
        veh_kw = self._float(f"sensor.{self.prefix}_ev_charging_power", 0.0)
        dc_used = (not use_evse) and (bool(self.data["session_was_dc"]) or veh_kw > 25.0)

        kwh = round(evse_kwh if use_evse else batt_kwh, 1)
        ac_rate = float(self.data["electricity_rate"])
        dc_rate = float(self.data["dc_rate"])
        eff = max(float(self.data["charge_efficiency"]), 0.5)

        if use_evse and evse_cost > 0:
            cost = round(evse_cost, 2)
        elif use_evse:
            cost = round(evse_kwh * ac_rate, 2)
        elif dc_used:
            cost = round((kwh / 0.94) * dc_rate, 2)
        else:
            cost = round((kwh / eff) * ac_rate, 2)

        cur_range = self._float(f"sensor.{self.prefix}_ev_range", 0.0)
        veh_gain = max(cur_range - float(self.data["session_start_range"]), 0.0)
        evse_gain = self.read_evse_range()
        gain = round(veh_gain if veh_gain > 0 else (evse_gain if use_evse else 0.0), 0)

        return {
            "kwh": kwh,
            "cost": cost,
            "range": gain,
            "source": "EVSE" if use_evse else ("DCFC" if dc_used else "Vehicle"),
            "active": True,
            "dc": dc_used,
        }

    def compute_energy_to_limit(self) -> float:
        soc = self._float(f"sensor.{self.prefix}_ev_battery_level", 0.0)
        dc = self.is_charging() and self._float(f"sensor.{self.prefix}_ev_charging_power", 0.0) > 25.0
        lim_ent = (
            f"number.{self.prefix}_dc_charging_limit"
            if dc
            else f"number.{self.prefix}_ac_charging_limit"
        )
        limit = self._float(lim_ent, 80.0)
        cap = float(self.data["battery_kwh"])
        return round(max((limit - soc) / 100.0 * cap, 0.0), 1)

    def compute_cost_to_limit(self) -> float:
        kwh = self.compute_energy_to_limit()
        dc = self.is_charging() and self._float(f"sensor.{self.prefix}_ev_charging_power", 0.0) > 25.0
        if dc:
            return round((kwh / 0.94) * float(self.data["dc_rate"]), 2)
        eff = max(float(self.data["charge_efficiency"]), 0.5)
        return round((kwh / eff) * float(self.data["electricity_rate"]), 2)

    # ------------------------------------------------------ Lifecycle & Setup
    async def async_start(self) -> None:
        """Load persistent state and attach reactive listeners & schedules."""
        loaded = await self._store.async_load()
        if isinstance(loaded, dict):
            self.data.update(loaded)
        # Apply explicit Options Flow overrides when updated via UI
        for opt_key, state_key in (
            (CONF_THEME_MODE, "theme_mode"),
            (CONF_HERO_IMAGE, "hero_image"),
            (CONF_ELECTRICITY_RATE, "electricity_rate"),
            (CONF_DC_RATE, "dc_rate"),
            (CONF_NOTIFY_SERVICE, "notify_service"),
        ):
            if opt_key in self.entry.options:
                self.data[state_key] = self.entry.options[opt_key]

        self._attach_listeners()
        self.async_notify_listeners()

    async def async_stop(self) -> None:
        """Cancel all event listeners, timers, and flush storage."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        if self._pending_timer:
            self._pending_timer()
            self._pending_timer = None
        if self._session_end_timer:
            self._session_end_timer()
            self._session_end_timer = None
        for cancel in self._alert_timers.values():
            cancel()
        self._alert_timers.clear()
        await self._store.async_save(dict(self.data))

    def _reattach_listeners(self) -> None:
        """Detach and re-attach reactive listeners (called when EVSE config changes live)."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        self._attach_listeners()

    def _attach_listeners(self) -> None:
        p = self.prefix
        watched: list[str] = [
            f"sensor.{p}_data",
            f"sensor.{p}_ev_battery_level",
            f"sensor.{p}_ev_range",
            f"sensor.{p}_ev_charging_power",
            f"sensor.{p}_odometer",
            f"sensor.{p}_car_battery_level",
            f"binary_sensor.{p}_ev_battery_charge",
            f"binary_sensor.{p}_ev_battery_plug",
            f"binary_sensor.{p}_engine",
            f"binary_sensor.{p}_hvac",
            f"binary_sensor.{p}_defrost",
            f"binary_sensor.{p}_defroster",
            f"binary_sensor.{p}_front_left_door",
            f"binary_sensor.{p}_front_right_door",
            f"binary_sensor.{p}_back_left_door",
            f"binary_sensor.{p}_back_right_door",
            f"binary_sensor.{p}_hood",
            f"binary_sensor.{p}_trunk",
            f"binary_sensor.{p}_sunroof",
            f"binary_sensor.{p}_front_left_window",
            f"binary_sensor.{p}_front_right_window",
            f"binary_sensor.{p}_back_left_window",
            f"binary_sensor.{p}_back_right_window",
            f"switch.{p}_climate",
            f"climate.{p}_climate_control",
            f"switch.{p}_ev_charging",
            f"lock.{p}_door_lock",
            f"number.{p}_ac_charging_limit",
            f"number.{p}_dc_charging_limit",
            f"select.{p}_seat_driver_with_climate",
            f"device_tracker.{p}_location",
        ]
        for metric in ("status", "power", "energy", "cost", "range"):
            eid = self.resolve_evse_entity(metric)
            if eid:
                watched.append(eid)

        self._unsubs.append(
            async_track_state_change_event(self.hass, watched, self._handle_state_change)
        )
        # Midnight ledger rollover at 00:01
        self._unsubs.append(
            async_track_time_change(self.hass, self._handle_midnight_rollover, hour=0, minute=1, second=0)
        )
        # Minute tick for departure climate & 5-min departure charge check
        self._unsubs.append(
            async_track_time_change(self.hass, self._handle_minute_tick, second=0)
        )
        # Actionable Companion App notifications
        self._unsubs.append(
            self.hass.bus.async_listen("mobile_app_notification_action", self._handle_notification_action)
        )

    # -------------------------------------------------------- Event Handlers
    @callback
    def _handle_state_change(self, event: Event) -> None:
        entity_id: str = event.data.get("entity_id", "")
        new_state = event.data.get("new_state")
        old_state = event.data.get("old_state")
        new_val = new_state.state if new_state else None
        old_val = old_state.state if old_state else None
        p = self.prefix

        # 1. Auto-clear command-in-flight indicator on acknowledgement
        if self.pending_action and entity_id in {
            f"lock.{p}_door_lock",
            f"switch.{p}_climate",
            f"binary_sensor.{p}_hvac",
            f"switch.{p}_ev_charging",
            f"binary_sensor.{p}_defrost",
            f"binary_sensor.{p}_defroster",
        } and new_val != old_val:
            self.set_pending_action("")

        # 2. Charging session start / DC latch / end lifecycle + One-Shot 100% auto-restore
        evse_status_eid = self.resolve_evse_entity("status")
        evse_power_eid = self.resolve_evse_entity("power")
        evse_energy_eid = self.resolve_evse_entity("energy")
        evse_cost_eid = self.resolve_evse_entity("cost")

        if entity_id == f"binary_sensor.{p}_ev_battery_charge":
            if new_val == "on":
                self._cancel_session_end_timer()
                self.record_session_start()
            elif old_val == "on" and new_val == "off":
                self._schedule_session_end()
                self._schedule_alert("charge_done", 120.0, self._check_charge_done_alert)
                if self.data.get("one_shot_100") and self._float(f"sensor.{p}_ev_battery_level", 0.0) >= 98.0:
                    self.hass.async_create_task(self._async_restore_one_shot_100())
        elif entity_id == f"binary_sensor.{p}_ev_battery_plug":
            if old_val == "on" and new_val == "off" and self.data.get("one_shot_100"):
                self.hass.async_create_task(self._async_restore_one_shot_100())
        elif evse_status_eid and entity_id == evse_status_eid:
            if (new_val or "").lower() in ACTIVE_EVSE_STATUSES and self.is_at_home():
                self._cancel_session_end_timer()
                self.record_session_start()
            elif (old_val or "").lower() in ACTIVE_EVSE_STATUSES and self.is_at_home():
                self._schedule_session_end()
        elif evse_power_eid and entity_id == evse_power_eid:
            if self.read_evse_power_kw() > 0.5 and self.is_at_home():
                self._cancel_session_end_timer()
                self.record_session_start()

        if entity_id == f"sensor.{p}_ev_charging_power":
            if self.is_charging() and self._float(entity_id, 0.0) > 25.0:
                self.set_value("session_was_dc", True)

        if entity_id in (evse_energy_eid, evse_cost_eid) and self.is_at_home():
            self.track_evse_peaks()

        # 2b. Parked duration timestamp & E-GMP 12V / ICCU top-up cycle tracking
        if entity_id == f"binary_sensor.{p}_engine" and old_val == "on" and new_val == "off":
            self.data["parked_since"] = dt_util.utcnow().isoformat()
            self._schedule_save()

        if entity_id == f"sensor.{p}_car_battery_level":
            soc_12v = self._float(entity_id, -1.0)
            if soc_12v > 0:
                self.record_12v_sample(soc_12v)

        # 3. Running driving efficiency filter on odometer updates while not charging
        if entity_id == f"sensor.{p}_odometer" and not self.is_charging():
            self.update_driving_efficiency()

        # 3b. Mirror live running HVAC temperature changes into staged target_temp
        if entity_id == f"climate.{p}_climate_control" and self.is_hvac_on() and new_state is not None:
            raw_t = new_state.attributes.get("temperature")
            if raw_t is not None:
                try:
                    _, lo, hi = self._climate_bounds()
                    t_int = int(round(float(raw_t)))
                    if lo <= t_int <= hi and float(t_int) != float(self.data.get("target_temp", 0.0)):
                        self.data["target_temp"] = float(t_int)
                        self._schedule_save()
                except (TypeError, ValueError):
                    pass

        # 4. Safety & unattended climate guard timers
        self._update_safety_timers(entity_id, new_val)

        # Refresh all derived cockpit entities
        self.async_notify_listeners()

    # ---------------------------------------------- Session & Ledger Logic
    def record_session_start(self, now_ts: float | None = None) -> bool:
        """Snapshot starting SoC, range, and odometer when a charge session starts."""
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        if self._last_session_start_ts and (ts - self._last_session_start_ts) <= SESSION_START_DEBOUNCE_S:
            return False
        self._last_session_start_ts = ts
        p = self.prefix
        veh_kw = self._float(f"sensor.{p}_ev_charging_power", 0.0)
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        rng = self._float(f"sensor.{p}_ev_range", 0.0)
        odo = self._float(f"sensor.{p}_odometer", 0.0)
        at_home = self.is_at_home()

        self.data["session_was_dc"] = veh_kw > 25.0
        self.data["session_start_soc"] = soc
        self.data["session_start_range"] = rng
        self.data["evse_peak_kwh"] = self.read_evse_energy_kwh() if at_home else 0.0
        self.data["evse_peak_cost"] = self.read_evse_cost() if at_home else 0.0
        self.data["eff_ref_odo"] = odo
        self.data["eff_ref_soc"] = soc
        self._schedule_save()
        self.async_notify_listeners()
        return True

    def track_evse_peaks(self) -> None:
        """Maintain high-water marks for home EVSE energy & cost (handles charger reset-on-unplug)."""
        cur_kwh = self.read_evse_energy_kwh()
        cur_cost = self.read_evse_cost()
        changed = False
        if cur_kwh > float(self.data["evse_peak_kwh"]):
            self.data["evse_peak_kwh"] = round(cur_kwh, 2)
            changed = True
        if cur_cost > float(self.data["evse_peak_cost"]):
            self.data["evse_peak_cost"] = round(cur_cost, 2)
            changed = True
        if changed:
            self._schedule_save()

    def _cancel_session_end_timer(self) -> None:
        if self._session_end_timer is not None:
            self._session_end_timer()
            self._session_end_timer = None

    def _schedule_session_end(self) -> None:
        self._cancel_session_end_timer()
        self._session_end_timer = async_call_later(
            self.hass, SESSION_END_HOLD_S, self._on_session_end_timer
        )

    @callback
    def _on_session_end_timer(self, _now: Any = None) -> None:
        self._session_end_timer = None
        if not self.is_charging():
            self.record_session_end()

    def record_session_end(self, now_ts: float | None = None) -> dict[str, Any] | None:
        """Finalize completed charging session, accumulate W/M/YTD ledger, and calibrate rates/efficiency."""
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        if self._last_session_end_ts and (ts - self._last_session_end_ts) <= SESSION_END_DEBOUNCE_S:
            return None
        self._last_session_end_ts = ts
        p = self.prefix

        at_home = self.is_at_home()
        evse_kwh = max(self.read_evse_energy_kwh(), float(self.data["evse_peak_kwh"]))
        evse_cost = max(self.read_evse_cost(), float(self.data["evse_peak_cost"]))
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        soc_delta = max(soc - float(self.data["session_start_soc"]), 0.0)
        cap = float(self.data["battery_kwh"])
        batt_kwh = round((soc_delta / 100.0) * cap, 2)

        use_evse = at_home and evse_kwh > 0.2
        veh_kw = self._float(f"sensor.{p}_ev_charging_power", 0.0)
        dc_used = (not use_evse) and (bool(self.data["session_was_dc"]) or veh_kw > 25.0)
        final_kwh = round(evse_kwh if use_evse else batt_kwh, 1)

        ac_rate = float(self.data["electricity_rate"])
        dc_rate = float(self.data["dc_rate"])
        eff = max(float(self.data["charge_efficiency"]), 0.5)

        if use_evse and evse_cost > 0:
            final_cost = round(evse_cost, 2)
        elif use_evse:
            final_cost = round(evse_kwh * ac_rate, 2)
        elif dc_used:
            final_cost = round((final_kwh / 0.94) * dc_rate, 2)
        else:
            final_cost = round((final_kwh / eff) * ac_rate, 2)

        cur_range = self._float(f"sensor.{p}_ev_range", 0.0)
        ev9_gain = max(cur_range - float(self.data["session_start_range"]), 0.0)
        evse_gain = self.read_evse_range()
        final_gain = round(ev9_gain if ev9_gain > 0 else (evse_gain if use_evse else 0.0), 0)
        source = "EVSE" if use_evse else ("DCFC" if dc_used else "Vehicle")

        result: dict[str, Any] | None = None
        if final_kwh > 0.1:
            self.data["last_session_kwh"] = final_kwh
            self.data["last_session_cost"] = final_cost
            self.data["last_session_range"] = final_gain
            self.data["last_session_source"] = source

            self.data["week_kwh"] = round(float(self.data["week_kwh"]) + final_kwh, 1)
            self.data["week_cost"] = round(float(self.data["week_cost"]) + final_cost, 2)
            self.data["month_kwh"] = round(float(self.data["month_kwh"]) + final_kwh, 1)
            self.data["month_cost"] = round(float(self.data["month_cost"]) + final_cost, 2)
            self.data["month_sessions"] = int(self.data["month_sessions"]) + 1
            self.data["year_kwh"] = round(float(self.data["year_kwh"]) + final_kwh, 1)
            self.data["year_cost"] = round(float(self.data["year_cost"]) + final_cost, 2)

            # Auto-calibrate effective home utility rate from metered EVSE cost
            if use_evse and evse_kwh >= 2.0 and evse_cost > 0:
                implied_rate = evse_cost / evse_kwh
                if 0.02 <= implied_rate <= 1.0:
                    self.data["electricity_rate"] = round(implied_rate, 4)

            # Smoothly calibrate real AC wall-to-battery efficiency when session >= 5 kWh
            if use_evse and evse_kwh >= 5.0 and batt_kwh > 0:
                new_eff = batt_kwh / evse_kwh
                if 0.72 <= new_eff <= 0.98:
                    old_eff = float(self.data["charge_efficiency"])
                    self.data["charge_efficiency"] = round(0.70 * old_eff + 0.30 * new_eff, 2)

            result = {
                "kwh": final_kwh,
                "cost": final_cost,
                "range": final_gain,
                "source": source,
            }

        # Reset EVSE live peaks & refresh efficiency baseline
        self.data["evse_peak_kwh"] = 0.0
        self.data["evse_peak_cost"] = 0.0
        self.data["session_was_dc"] = False
        self.data["eff_ref_odo"] = self._float(f"sensor.{p}_odometer", 0.0)
        self.data["eff_ref_soc"] = soc
        self._schedule_save()
        self.async_notify_listeners()
        return result

    def update_driving_efficiency(self) -> float | None:
        """Update smoothed driving efficiency (mi/kWh or km/kWh) when odometer advances."""
        p = self.prefix
        odo = self._float(f"sensor.{p}_odometer", -1.0)
        soc = self._float(f"sensor.{p}_ev_battery_level", -1.0)
        if odo < 0 or soc < 0:
            return None
        ref_odo = float(self.data["eff_ref_odo"])
        ref_soc = float(self.data["eff_ref_soc"])
        d_odo = odo - ref_odo
        d_soc = ref_soc - soc

        if ref_odo == 0.0 or d_odo < 0 or d_soc < 0:
            self.data["eff_ref_odo"] = odo
            self.data["eff_ref_soc"] = soc
            self._schedule_save()
            return None

        if d_odo >= 10.0 and d_soc >= 2.0:
            cap = float(self.data["battery_kwh"])
            sample = d_odo / ((d_soc / 100.0) * cap)
            updated: float | None = None
            if 0.8 <= sample <= 10.0:
                old = float(self.data["efficiency"])
                updated = round(sample if old <= 0 else (0.75 * old + 0.25 * sample), 2)
                self.data["efficiency"] = updated
            self.data["eff_ref_odo"] = odo
            self.data["eff_ref_soc"] = soc
            self._schedule_save()
            self.async_notify_listeners()
            return updated
        return None

    def rollover_ledger(self, now: datetime) -> None:
        """Reset daily 12V counters and Weekly (Monday), Monthly (1st), and Yearly (Jan 1) ledger buckets."""
        today_12v = int(self.data.get("topups_12v_today") or 0)
        hist = [int(x) for x in list(self.data.get("topups_12v_daily") or [0, 0, 0, 0, 0, 0, 0])]
        hist.append(today_12v)
        self.data["topups_12v_daily"] = hist[-7:]
        self.data["topups_12v_today"] = 0
        changed = True
        if now.weekday() == 0:
            self.data["week_kwh"] = 0.0
            self.data["week_cost"] = 0.0
        if now.day == 1:
            self.data["month_kwh"] = 0.0
            self.data["month_cost"] = 0.0
            self.data["month_sessions"] = 0
        if now.month == 1 and now.day == 1:
            self.data["year_kwh"] = 0.0
            self.data["year_cost"] = 0.0
        if changed:
            self._schedule_save()
            self.async_notify_listeners()

    @callback
    def _handle_midnight_rollover(self, now: datetime) -> None:
        self.rollover_ledger(now)

    # ---------------------------------------------- Safety Alerts & Timers
    def _notif_action(self, suffix: str) -> str:
        """Return a vehicle-scoped actionable notification identifier to avoid multi-EV collisions."""
        return f"{self.prefix.upper()}_{suffix}"

    def _cancel_alert(self, key: str) -> None:
        cancel = self._alert_timers.pop(key, None)
        if cancel:
            cancel()

    def _schedule_alert(self, key: str, delay_s: float, coro_factory: Callable[[], Any]) -> None:
        self._cancel_alert(key)

        @callback
        def _fire(_now: Any) -> None:
            self._alert_timers.pop(key, None)
            self.hass.async_create_task(coro_factory())

        self._alert_timers[key] = async_call_later(self.hass, delay_s, _fire)

    def _update_safety_timers(self, entity_id: str, new_val: str | None) -> None:
        p = self.prefix
        if entity_id == f"lock.{p}_door_lock":
            if new_val == "unlocked":
                self._schedule_alert("unlocked", 900.0, self._check_unlocked_alert)
            else:
                self._cancel_alert("unlocked")
        elif entity_id in {
            f"binary_sensor.{p}_front_left_door",
            f"binary_sensor.{p}_front_right_door",
            f"binary_sensor.{p}_back_left_door",
            f"binary_sensor.{p}_back_right_door",
            f"binary_sensor.{p}_hood",
            f"binary_sensor.{p}_trunk",
            f"binary_sensor.{p}_sunroof",
        }:
            key = f"closure_{entity_id}"
            if new_val == "on":
                self._schedule_alert(key, 600.0, lambda eid=entity_id: self._check_closure_alert(eid))
            else:
                self._cancel_alert(key)
        elif entity_id in {
            f"sensor.{p}_data",
            f"binary_sensor.{p}_front_left_window",
            f"binary_sensor.{p}_front_right_window",
            f"binary_sensor.{p}_back_left_window",
            f"binary_sensor.{p}_back_right_window",
        }:
            win = self.read_window_status()
            any_open = any(v in (1, 2) for v in win.values())
            if any_open and not self._is_on(f"binary_sensor.{p}_engine"):
                if "windows_open" not in self._alert_timers:
                    self._schedule_alert("windows_open", 600.0, self._check_window_alert)
            else:
                self._cancel_alert("windows_open")
        elif entity_id == f"binary_sensor.{p}_ev_battery_plug":
            if new_val == "on":
                self._schedule_alert("plugged_idle", 1200.0, self._check_plugged_idle_alert)
            else:
                self._cancel_alert("plugged_idle")
        elif entity_id == f"sensor.{p}_car_battery_level":
            lvl = self._float(entity_id, 100.0)
            if lvl < float(self.data["low_12v_threshold"]):
                if "low_12v" not in self._alert_timers:
                    self._schedule_alert("low_12v", 1200.0, self._check_low_12v_alert)
            else:
                self._cancel_alert("low_12v")
        elif entity_id == f"switch.{p}_climate":
            if new_val == "on":
                self._schedule_alert("climate_guard", 1500.0, self._check_climate_guard)
            else:
                self._cancel_alert("climate_guard")

    async def async_notify(
        self,
        title: str,
        message: str,
        tag: str = "",
        actions: list[dict[str, str]] | None = None,
    ) -> None:
        """Send an actionable push notification if notifications are enabled."""
        if not self.data.get("notifications_enabled", True):
            return
        svc = str(self.data.get("notify_service", "")).strip()
        if not svc:
            return
        domain, _, service = svc.partition(".")
        if not service:
            domain, service = "notify", domain
        data_block: dict[str, Any] = {}
        if tag:
            data_block["tag"] = tag
        if actions:
            data_block["actions"] = actions
        payload: dict[str, Any] = {"title": title, "message": message}
        if data_block:
            payload["data"] = data_block
        try:
            await self.hass.services.async_call(domain, service, payload, blocking=False)
        except Exception as err:
            _LOGGER.debug("Notification call %s.%s failed: %s", domain, service, err)

    async def _check_charge_done_alert(self) -> None:
        if not self.is_plugged_in() or self.is_charging():
            return
        soc = self._float(f"sensor.{self.prefix}_ev_battery_level", 0.0)
        lim = self._float(f"number.{self.prefix}_ac_charging_limit", 80.0)
        if soc >= lim - 2.0:
            sess = self.compute_live_session()
            await self.async_notify(
                f"{self.vehicle_name} Charging Finished",
                f"Reached {round(soc)}%. Added {sess['kwh']} kWh.",
                tag=f"{self.prefix}_charge_done",
            )

    async def _check_unlocked_alert(self) -> None:
        if self._state(f"lock.{self.prefix}_door_lock") == "unlocked":
            await self.async_notify(
                f"{self.vehicle_name} Unlocked",
                "Doors have remained unlocked for 15 minutes.",
                tag=f"{self.prefix}_unlocked",
                actions=[
                    {"action": self._notif_action("LOCK_NOW"), "title": "Lock Now"},
                    {"action": self._notif_action("REFRESH"), "title": "Refresh"},
                ],
            )

    async def _check_closure_alert(self, entity_id: str) -> None:
        st = self.hass.states.get(entity_id)
        if st and st.state == "on":
            name = st.attributes.get("friendly_name") or entity_id
            await self.async_notify(
                f"{self.vehicle_name} Open Closure",
                f"{name} has been open for 10 minutes.",
                tag=f"{self.prefix}_open_closure",
                actions=[
                    {"action": self._notif_action("LOCK_NOW"), "title": "Lock Doors"},
                    {"action": self._notif_action("REFRESH"), "title": "Refresh"},
                ],
            )

    async def _check_window_alert(self) -> None:
        if self._is_on(f"binary_sensor.{self.prefix}_engine"):
            return
        win = self.read_window_status()
        open_codes = [k.upper() for k, v in win.items() if v in (1, 2)]
        if open_codes:
            await self.async_notify(
                f"{self.vehicle_name} Window Open",
                f"Windows ({', '.join(open_codes)}) have been open for 10 minutes while parked.",
                tag=f"{self.prefix}_open_window",
                actions=[
                    {"action": self._notif_action("LOCK_NOW"), "title": "Lock Doors"},
                    {"action": self._notif_action("REFRESH"), "title": "Refresh"},
                ],
            )

    async def _check_plugged_idle_alert(self) -> None:
        if not self.is_plugged_in() or self.is_charging():
            return
        soc = self._float(f"sensor.{self.prefix}_ev_battery_level", 0.0)
        lim = self._float(f"number.{self.prefix}_ac_charging_limit", 80.0)
        if soc < lim - 3.0:
            await self.async_notify(
                f"{self.vehicle_name} Plugged In Idle",
                f"Plugged in at {round(soc)}% but charging has not initiated.",
                tag=f"{self.prefix}_plugged_idle",
                actions=[
                    {"action": self._notif_action("START_CHARGE"), "title": "Start Charging"},
                    {"action": self._notif_action("REFRESH"), "title": "Refresh"},
                ],
            )

    async def _check_low_12v_alert(self) -> None:
        lvl = self._float(f"sensor.{self.prefix}_car_battery_level", 100.0)
        if lvl < float(self.data["low_12v_threshold"]):
            await self.async_notify(
                f"{self.vehicle_name} 12V Warning",
                f"12V battery level has dropped to {round(lvl)}%.",
                tag=f"{self.prefix}_low_12v",
                actions=[{"action": self._notif_action("REFRESH"), "title": "Force Refresh"}],
            )

    async def _check_climate_guard(self) -> None:
        p = self.prefix
        if self._is_on(f"switch.{p}_climate") and not self._is_on(f"binary_sensor.{p}_front_left_door"):
            await self.async_hybrid_climate_stop()
            await self.async_notify(
                f"{self.vehicle_name} Climate Guard",
                "HVAC auto-stopped after 25 minutes of unattended runtime.",
                tag=f"{self.prefix}_climate_guard",
            )

    # ------------------------------------------------- Departure Scheduler
    @callback
    def _handle_minute_tick(self, now: datetime) -> None:
        if not self.data.get("departure_enabled", False):
            return
        if not self.is_at_home():
            return

        ready_t = parse_time_str(str(self.data.get("ready_by", "07:30:00")))
        ready_dt = now.replace(hour=ready_t.hour, minute=ready_t.minute, second=0, microsecond=0)
        if ready_dt <= now:
            ready_dt = ready_dt + timedelta(days=1)

        if self.data.get("departure_weekdays", True) and ready_dt.weekday() >= 5:
            return

        lead_min = float(self.data.get("departure_lead", 15.0))
        clim_dt = ready_dt - timedelta(minutes=lead_min)

        if now.year == clim_dt.year and now.month == clim_dt.month and now.day == clim_dt.day and now.hour == clim_dt.hour and now.minute == clim_dt.minute:
            self.hass.async_create_task(self._run_departure_climate(ready_t))

        if now.minute % 5 == 0:
            self.hass.async_create_task(self._check_departure_charge(now, ready_dt, ready_t))

    async def _run_departure_climate(self, ready_t: time) -> None:
        is_c, lo, hi = self._climate_bounds()
        default_dep = 21.0 if is_c else 70.0
        raw_dep = float(self.data.get("departure_temp", default_dep))
        dep_temp = float(max(lo, min(hi, int(round(raw_dep if lo <= raw_dep <= hi else default_dep)))))
        self.set_value("target_temp", round(dep_temp, 0))
        clim_ent = f"climate.{self.prefix}_climate_control"
        if self.hass.states.get(clim_ent) is not None:
            try:
                await self.hass.services.async_call(
                    "climate",
                    "set_temperature",
                    {"entity_id": clim_ent, "temperature": dep_temp},
                    blocking=False,
                )
            except Exception:
                pass
        await self.async_hybrid_climate_start()
        await self.async_notify(
            f"{self.vehicle_name} Preconditioning",
            f"Cabin preconditioning started for {ready_t.strftime('%H:%M')} departure.",
            tag=f"{self.prefix}_departure_climate",
            actions=[{"action": self._notif_action("STOP_CLIMATE"), "title": "Stop Climate"}],
        )

    async def _check_departure_charge(self, now: datetime, ready_dt: datetime, ready_t: time) -> None:
        if not self.is_plugged_in() or self.is_charging():
            return
        if ready_dt <= now:
            ready_dt = ready_dt + timedelta(days=1)
        if self.data.get("departure_weekdays", True) and ready_dt.weekday() >= 5:
            return
        ts = now.timestamp()
        if self._last_departure_charge_ts and (ts - self._last_departure_charge_ts) < 1800.0:
            return
        p = self.prefix
        limit = self._float(f"number.{p}_ac_charging_limit", 80.0)
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        if soc >= limit - 1.0:
            return
        cap = float(self.data["battery_kwh"])
        kw = max(float(self.data.get("home_charge_kw", DEFAULT_HOME_CHARGE_KW)), 1.0)
        need_min = (max(limit - soc, 0.0) / 100.0) * cap / kw * 60.0
        est_min = max(
            self._float(f"sensor.{p}_ev_battery_charge_remaining_time", 0.0),
            self._float(f"sensor.{p}_charging_time_left", 0.0),
            self._float(f"sensor.{p}_ev_time_to_full_charge", 0.0),
        )
        total_min = max(need_min, est_min) + float(self.data.get("departure_buffer", 15.0))
        start_dt = ready_dt - timedelta(minutes=total_min)
        if start_dt <= now < ready_dt:
            self._last_departure_charge_ts = ts
            await self.async_safe_action("switch.turn_on", f"switch.{p}_ev_charging")
            await self.async_notify(
                f"{self.vehicle_name} Departure Charge",
                f"Initiated charge to achieve target before {ready_t.strftime('%H:%M')}.",
                tag=f"{self.prefix}_departure_charge",
            )

    # ------------------------------------------ Actionable Notification Hook
    @callback
    def _handle_notification_action(self, event: Event) -> None:
        action = str(event.data.get("action", "")).strip()
        p = self.prefix
        legacy_ok = p == "ev9"
        if action == self._notif_action("LOCK_NOW") or (legacy_ok and action == NOTIF_ACTION_LOCK):
            self.hass.async_create_task(self.async_safe_action("lock.lock", f"lock.{p}_door_lock"))
        elif action == self._notif_action("START_CHARGE") or (legacy_ok and action == NOTIF_ACTION_START_CHARGE):
            self.hass.async_create_task(
                self.async_safe_action("switch.turn_on", f"switch.{p}_ev_charging")
            )
        elif action == self._notif_action("STOP_CLIMATE") or (legacy_ok and action == NOTIF_ACTION_STOP_CLIMATE):
            self.hass.async_create_task(self.async_hybrid_climate_stop())
        elif action == self._notif_action("REFRESH") or (legacy_ok and action == NOTIF_ACTION_REFRESH):
            self.hass.async_create_task(self.async_refresh_vehicle())

    # ---------------------------------------------------- Cockpit Actions
    async def async_safe_action(
        self,
        target_action: str,
        target_entity: str,
        action_data: dict[str, Any] | None = None,
    ) -> None:
        """Execute a vehicle action with command-in-flight label tracking."""
        domain, _, service = target_action.partition(".")
        if not service:
            return
        label = self._label_for_action(target_action, target_entity)
        if label:
            self.set_pending_action(label)
        payload = {"entity_id": target_entity, **(action_data or {})}
        try:
            await self.hass.services.async_call(domain, service, payload, blocking=False)
        except Exception as err:
            _LOGGER.warning("safe_action %s on %s failed: %s", target_action, target_entity, err)

    def _label_for_action(self, target_action: str, target_entity: str) -> str:
        p = self.prefix
        if target_entity == f"lock.{p}_door_lock":
            return "Locking…" if target_action == "lock.lock" else "Unlocking…"
        if target_entity == f"switch.{p}_climate":
            return "Starting Climate…" if target_action == "switch.turn_on" else "Stopping Climate…"
        if target_entity == f"switch.{p}_ev_charging":
            return "Starting Charge…" if target_action == "switch.turn_on" else "Stopping Charge…"
        if target_entity == f"button.{p}_start_hazard_lights":
            return "Flashing Lights…"
        if target_entity in (
            f"button.{p}_start_hazard_lights_and_horn",
            f"button.{p}_start_horn_and_lights",
        ):
            return "Horn & Lights…"
        if target_entity == f"button.{p}_force_update":
            return "Refreshing…"
        return ""

    async def async_refresh_vehicle(self) -> None:
        """Force-refresh vehicle telemetry from Kia Connect."""
        btn = f"button.{self.prefix}_force_update"
        self.set_pending_action("Refreshing…")
        if self.hass.states.get(btn) is not None:
            await self.hass.services.async_call("button", "press", {"entity_id": btn}, blocking=False)
        elif self.hass.services.has_service("kia_uvo", "force_update"):
            dev_id = self.get_kia_device_id()
            data = {"device_id": dev_id} if dev_id else {}
            await self.hass.services.async_call("kia_uvo", "force_update", data, blocking=False)

    def _climate_bounds(self) -> tuple[bool, int, int]:
        clim = self.hass.states.get(f"climate.{self.prefix}_climate_control")
        is_c = bool(clim and clim.attributes.get("temperature_unit") == "°C")
        return (is_c, 17 if is_c else 62, 27 if is_c else 82)

    def _effective_target_temp(self) -> int:
        """Return staged target_temp if within valid unit bounds, else vehicle climate temperature."""
        is_c, lo, hi = self._climate_bounds()
        staged = self.data.get("target_temp")
        if staged is not None:
            try:
                val = int(round(float(staged)))
                if lo <= val <= hi:
                    return val
            except (TypeError, ValueError):
                pass
        clim = self.hass.states.get(f"climate.{self.prefix}_climate_control")
        raw_t = (clim.attributes.get("temperature") if clim else None) or (22 if is_c else 72)
        return max(lo, min(hi, int(round(float(raw_t)))))

    def is_hvac_on(self) -> bool:
        p = self.prefix
        if self._is_on(f"switch.{p}_climate"):
            return True
        if not self._is_on(f"binary_sensor.{p}_hvac"):
            return False
        # Reconcile stale ha_kia_hyundai state against a newer kia_uvo sync
        uvo_sw = self.hass.states.get(f"switch.{p}_climate") if self.hass else None
        hyb_bs = self.hass.states.get(f"binary_sensor.{p}_hvac") if self.hass else None
        if uvo_sw is not None and uvo_sw.state == "off" and hyb_bs is not None:
            uvo_ts = 0.0
            raw_sync = self._state(f"sensor.{p}_last_updated_at")
            if raw_sync:
                try:
                    uvo_ts = max(uvo_ts, datetime.fromisoformat(raw_sync.replace("Z", "+00:00")).timestamp())
                except ValueError:
                    pass
            sw_lu = getattr(uvo_sw, "last_updated", None)
            if isinstance(sw_lu, datetime):
                uvo_ts = max(uvo_ts, sw_lu.timestamp())
            hyb_lu = getattr(hyb_bs, "last_updated", None)
            hyb_ts = hyb_lu.timestamp() if isinstance(hyb_lu, datetime) else 0.0
            if uvo_ts > 0 and hyb_ts > 0 and uvo_ts > hyb_ts + 120.0:
                return False
        return True

    async def async_step_target_temp(self, delta: int) -> int:
        """Step staged target cabin temperature immediately (works even when HVAC is off)."""
        _, lo, hi = self._climate_bounds()
        nxt = max(lo, min(hi, self._effective_target_temp() + int(delta)))
        self.set_value("target_temp", float(nxt))
        clim_ent = f"climate.{self.prefix}_climate_control"
        if self.is_hvac_on() and self.hass.states.get(clim_ent) is not None:
            await self.hass.services.async_call(
                "climate", "set_temperature", {"entity_id": clim_ent, "temperature": nxt}, blocking=False
            )
        return nxt

    def step_departure_temp(self, delta: int) -> int:
        """Step scheduled departure cabin temperature respecting °C (17-27) or °F (62-82) bounds."""
        is_c, lo, hi = self._climate_bounds()
        default_t = 21 if is_c else 70
        raw = self.data.get("departure_temp")
        try:
            cur = int(round(float(raw))) if raw is not None else default_t
        except (TypeError, ValueError):
            cur = default_t
        base = cur if lo <= cur <= hi else default_t
        nxt = max(lo, min(hi, base + int(delta)))
        self.set_value("departure_temp", float(nxt))
        return nxt

    async def async_toggle_one_shot_100(self) -> bool:
        """Toggle 100% Tonight Only one-shot AC limit override (auto-restores after charge/unplug)."""
        p = self.prefix
        ac_ent = f"number.{p}_ac_charging_limit"
        if self.data.get("one_shot_100"):
            restore = max(50, min(90, int(round(float(self.data.get("one_shot_saved_limit", 80.0))))))
            self.data["one_shot_100"] = False
            self._schedule_save()
            self.set_pending_action(f"Restoring {restore}% Limit…")
            if self.hass.states.get(ac_ent) is not None:
                await self.hass.services.async_call(
                    "number", "set_value", {"entity_id": ac_ent, "value": restore}, blocking=False
                )
            self.async_notify_listeners()
            return False

        cur_lim = int(round(self._float(ac_ent, float(self.data.get("one_shot_saved_limit", 80.0)))))
        if 50 <= cur_lim < 100:
            self.data["one_shot_saved_limit"] = float(cur_lim)
        self.data["one_shot_100"] = True
        self._schedule_save()
        self.set_pending_action("100% Tonight Armed…")
        if self.hass.states.get(ac_ent) is not None:
            await self.hass.services.async_call(
                "number", "set_value", {"entity_id": ac_ent, "value": 100}, blocking=False
            )
        self.async_notify_listeners()
        return True

    async def _async_restore_one_shot_100(self) -> None:
        """Auto-restore saved AC limit after 100% Tonight session completes or cable unplugs."""
        if not self.data.get("one_shot_100"):
            return
        restore = max(50, min(90, int(round(float(self.data.get("one_shot_saved_limit", 80.0))))))
        self.data["one_shot_100"] = False
        self._schedule_save()
        ac_ent = f"number.{self.prefix}_ac_charging_limit"
        if self.hass.states.get(ac_ent) is not None:
            await self.hass.services.async_call(
                "number", "set_value", {"entity_id": ac_ent, "value": restore}, blocking=False
            )
        self.async_notify_listeners()
        await self.async_notify(
            f"{self.vehicle_name} 100% Tonight Complete",
            f"Auto-restored normal AC charge limit to {restore}%.",
            tag=f"{self.prefix}_one_shot_100",
        )

    async def async_hybrid_climate_start(self) -> None:
        """Start cabin climate with armed ha_kia_hyundai presets, or fall back to kia_uvo."""
        p = self.prefix
        temp = self._effective_target_temp()
        self.set_pending_action("Starting Climate…")

        if self.is_hybrid_comfort_available() and self.hass.services.has_service(
            "ha_kia_hyundai", "start_climate"
        ):
            payload: dict[str, Any] = {
                "climate": True,
                "temperature": temp,
                "defrost": self._is_on(f"switch.{p}_front_defrost_with_climate"),
                "heating": self._is_on(f"switch.{p}_rear_defrost_with_climate"),
            }
            dev_id = self.get_hybrid_device_id()
            if dev_id:
                payload["device_id"] = dev_id
            wh = self._state(f"select.{p}_steering_wheel_heat_with_climate") or "Off"
            if wh in VALID_WHEEL_MODES:
                payload["steering_wheel_heat"] = wh
            for field, ent in (
                ("driver_seat", f"select.{p}_seat_driver_with_climate"),
                ("passenger_seat", f"select.{p}_seat_passenger_with_climate"),
                ("left_rear_seat", f"select.{p}_seat_left_rear_with_climate"),
                ("right_rear_seat", f"select.{p}_seat_right_rear_with_climate"),
            ):
                val = self._state(ent) or "Off"
                if val in VALID_SEAT_MODES:
                    payload[field] = val
            await self.hass.services.async_call("ha_kia_hyundai", "start_climate", payload, blocking=False)
            if self.hass.services.has_service("kia_uvo", "update"):
                await asyncio.sleep(4)
                await self.hass.services.async_call("kia_uvo", "update", {}, blocking=False)
            return

        dev_id = self.get_kia_device_id()
        if dev_id and self.hass.services.has_service("kia_uvo", "start_climate"):
            await self.hass.services.async_call(
                "kia_uvo",
                "start_climate",
                {"device_id": dev_id, "climate": True, "temperature": temp},
                blocking=False,
            )
            return

        target_sw = f"switch.{p}_climate"
        if self.hass.states.get(target_sw) is not None:
            await self.hass.services.async_call("switch", "turn_on", {"entity_id": target_sw}, blocking=False)

    async def async_hybrid_climate_stop(self) -> None:
        """Stop cabin climate cleanly across ha_kia_hyundai and kia_uvo."""
        p = self.prefix
        self.set_pending_action("Stopping Climate…")
        stop_btn = f"button.{p}_remote_stop"
        if self.hass.states.get(stop_btn) is not None and self._is_on(f"binary_sensor.{p}_hvac"):
            await self.hass.services.async_call("button", "press", {"entity_id": stop_btn}, blocking=False)
            if self.hass.services.has_service("kia_uvo", "update"):
                await asyncio.sleep(4)
                await self.hass.services.async_call("kia_uvo", "update", {}, blocking=False)
            return
        target_sw = f"switch.{p}_climate"
        if self.hass.states.get(target_sw) is not None:
            await self.hass.services.async_call("switch", "turn_off", {"entity_id": target_sw}, blocking=False)

    async def async_toggle_defrost(self) -> None:
        """Universal defrost toggle across trims with or without switch.<p>_defrost."""
        p = self.prefix
        defrost_on = self._is_on(f"binary_sensor.{p}_defrost") or self._is_on(f"binary_sensor.{p}_defroster")
        self.set_pending_action("Defrost Off…" if defrost_on else "Defrost On…")
        sw = f"switch.{p}_defrost"
        if self._state(sw) is not None:
            await self.hass.services.async_call(
                "switch", "turn_off" if defrost_on else "turn_on", {"entity_id": sw}, blocking=False
            )
            return
        if defrost_on:
            await self.async_hybrid_climate_stop()
            return
        if self.is_hybrid_comfort_available():
            for eid in (f"switch.{p}_front_defrost_with_climate", f"switch.{p}_rear_defrost_with_climate"):
                if self.hass.states.get(eid) is not None:
                    await self.hass.services.async_call("switch", "turn_on", {"entity_id": eid}, blocking=False)
            await self.async_hybrid_climate_start()
            return
        if self.hass.services.has_service("kia_uvo", "start_climate"):
            temp = self._effective_target_temp()
            await self.hass.services.async_call(
                "kia_uvo",
                "start_climate",
                {"climate": True, "temperature": temp, "defrost": True, "heating": "4"},
                blocking=False,
            )

    async def async_cycle_seat_climate(self, seat_entity: str, mode: str) -> None:
        """Cycle a ha_kia_hyundai seat select through Off -> High -> Medium -> Low -> Off."""
        cur = self._state(seat_entity) or "Off"
        m = mode.lower()
        if m == "off":
            nxt = "Off"
        elif m == "heat":
            cycle = {"Off": "High Heat", "High Heat": "Medium Heat", "Medium Heat": "Low Heat", "Low Heat": "Off"}
            nxt = cycle.get(cur, "High Heat")
        else:
            cycle = {"Off": "High Cool", "High Cool": "Medium Cool", "Medium Cool": "Low Cool", "Low Cool": "Off"}
            nxt = cycle.get(cur, "High Cool")
        if self.hass.states.get(seat_entity) is not None:
            await self.hass.services.async_call(
                "select", "select_option", {"entity_id": seat_entity, "option": nxt}, blocking=False
            )

    async def async_cycle_steering_heat(self) -> None:
        """Cycle steering wheel heat Off -> High -> Low -> Off."""
        ent = f"select.{self.prefix}_steering_wheel_heat_with_climate"
        cur = self._state(ent) or "Off"
        nxt = {"Off": "High", "High": "Low", "Low": "Off"}.get(cur, "High")
        if self.hass.states.get(ent) is not None:
            await self.hass.services.async_call(
                "select", "select_option", {"entity_id": ent, "option": nxt}, blocking=False
            )

    async def async_save_comfort_preset(self, preset: str) -> dict[str, Any]:
        """Snapshot current target temperature, 4 seats, wheel, and defrosts into Winter or Summer."""
        p = self.prefix
        slot = "winter" if preset.lower() == "winter" else "summer"
        snap = {
            "t": self._effective_target_temp(),
            "d": self._state(f"select.{p}_seat_driver_with_climate") or "Off",
            "p": self._state(f"select.{p}_seat_passenger_with_climate") or "Off",
            "lr": self._state(f"select.{p}_seat_left_rear_with_climate") or "Off",
            "rr": self._state(f"select.{p}_seat_right_rear_with_climate") or "Off",
            "w": self._state(f"select.{p}_steering_wheel_heat_with_climate") or "Off",
            "fd": 1 if self._is_on(f"switch.{p}_front_defrost_with_climate") else 0,
            "rd": 1 if self._is_on(f"switch.{p}_rear_defrost_with_climate") else 0,
        }
        self.data[f"preset_{slot}"] = snap
        self.preset_save_mode = False
        self._schedule_save()
        self.async_notify_listeners()
        return snap

    async def async_apply_comfort_preset(self, preset: str) -> None:
        """Apply custom Winter/Summer/Clear comfort preset (or save if Save Mode is active)."""
        p = self.prefix
        slot = preset.lower()
        if slot in ("winter", "summer") and self.preset_save_mode:
            await self.async_save_comfort_preset(slot)
            return

        self.preset_save_mode = False
        if slot == "clear":
            for ent in (
                f"select.{p}_seat_driver_with_climate",
                f"select.{p}_seat_passenger_with_climate",
                f"select.{p}_seat_left_rear_with_climate",
                f"select.{p}_seat_right_rear_with_climate",
                f"select.{p}_steering_wheel_heat_with_climate",
            ):
                if self.hass.states.get(ent) is not None:
                    await self.hass.services.async_call(
                        "select", "select_option", {"entity_id": ent, "option": "Off"}, blocking=False
                    )
            for sw in (f"switch.{p}_front_defrost_with_climate", f"switch.{p}_rear_defrost_with_climate"):
                if self.hass.states.get(sw) is not None:
                    await self.hass.services.async_call("switch", "turn_off", {"entity_id": sw}, blocking=False)
            self.async_notify_listeners()
            return

        is_c, lo, hi = self._climate_bounds()
        default_cfg = (
            (DEFAULT_PRESET_WINTER_C if is_c else DEFAULT_PRESET_WINTER)
            if slot == "winter"
            else (DEFAULT_PRESET_SUMMER_C if is_c else DEFAULT_PRESET_SUMMER)
        )
        saved = self.data.get(f"preset_{slot}")
        cfg = {**default_cfg, **(saved if isinstance(saved, dict) else {})}

        if "t" in cfg:
            raw_t = float(cfg["t"])
            # Auto-convert legacy default °F preset temperature on °C systems
            if is_c and raw_t > 45.0:
                raw_t = float(default_cfg["t"])
            elif (not is_c) and raw_t < 45.0:
                raw_t = float(default_cfg["t"])
            tgt = max(lo, min(hi, int(round(raw_t))))
            self.data["target_temp"] = float(tgt)
            self._schedule_save()
            clim_ent = f"climate.{p}_climate_control"
            if self.is_hvac_on() and self.hass.states.get(clim_ent) is not None:
                await self.hass.services.async_call(
                    "climate", "set_temperature", {"entity_id": clim_ent, "temperature": tgt}, blocking=False
                )
        for k, ent in (
            ("d", f"select.{p}_seat_driver_with_climate"),
            ("p", f"select.{p}_seat_passenger_with_climate"),
            ("lr", f"select.{p}_seat_left_rear_with_climate"),
            ("rr", f"select.{p}_seat_right_rear_with_climate"),
            ("w", f"select.{p}_steering_wheel_heat_with_climate"),
        ):
            if self.hass.states.get(ent) is not None:
                await self.hass.services.async_call(
                    "select", "select_option", {"entity_id": ent, "option": str(cfg[k])}, blocking=False
                )
        for k, sw in (
            ("fd", f"switch.{p}_front_defrost_with_climate"),
            ("rd", f"switch.{p}_rear_defrost_with_climate"),
        ):
            if self.hass.states.get(sw) is not None:
                svc = "turn_on" if int(cfg[k]) == 1 else "turn_off"
                await self.hass.services.async_call("switch", svc, {"entity_id": sw}, blocking=False)
        self.async_notify_listeners()

    async def async_charge_port_action(self, action_type: str = "open") -> None:
        """Open or close the motorized charge port door via Kia UVO."""
        is_close = action_type.lower() == "close"
        self.set_pending_action("Closing Port…" if is_close else "Opening Port…")
        svc = "close_charge_port" if is_close else "open_charge_port"
        dev_id = self.get_kia_device_id()
        data = {"device_id": dev_id} if dev_id else {}
        if self.hass.services.has_service("kia_uvo", svc):
            await self.hass.services.async_call("kia_uvo", svc, data, blocking=False)

    async def async_set_charge_current(self, level: str) -> None:
        """Set vehicle AC charging current throttle (1=100%, 2=90%, 3=60%)."""
        lvl = str(level).strip()
        lbl = {"1": "100%", "2": "90%", "3": "60%", "100%": "100%", "90%": "90%", "60%": "60%"}.get(lvl, "100%")
        api_lvl = {"100%": "1", "90%": "2", "60%": "3"}[lbl]
        self.set_value("ac_current_level", lbl)
        self.set_pending_action(f"AC Current {lbl}…")
        dev_id = self.get_kia_device_id()
        data: dict[str, Any] = {"level": api_lvl}
        if dev_id:
            data["device_id"] = dev_id
        if self.hass.services.has_service("kia_uvo", "set_charging_current"):
            await self.hass.services.async_call("kia_uvo", "set_charging_current", data, blocking=False)

    async def async_set_windows_action(self, scope: str = "all", mode: str = "0") -> None:
        """Close (0), open (1), or vent (2) all 4 windows or a single corner via Kia Connect."""
        sc = str(scope or "all").strip().lower()
        if sc not in ("all", "fl", "fr", "rl", "rr"):
            sc = "all"
        md = str(mode if mode is not None else "0").strip()
        if md not in ("0", "1", "2"):
            md = "0"

        cur = self.read_window_status()
        payload: dict[str, Any] = {
            "flwindow": md if sc in ("all", "fl") else str(cur["fl"]),
            "frwindow": md if sc in ("all", "fr") else str(cur["fr"]),
            "rlwindow": md if sc in ("all", "rl") else str(cur["rl"]),
            "rrwindow": md if sc in ("all", "rr") else str(cur["rr"]),
        }
        dev_id = self.get_kia_device_id()
        if dev_id:
            payload["device_id"] = dev_id

        verb = "Closing" if md == "0" else ("Opening" if md == "1" else "Venting")
        tgt_lbl = "All Windows" if sc == "all" else f"{sc.upper()} Window"
        self.set_pending_action(f"{verb} {tgt_lbl}…")
        if self.hass.services.has_service("kia_uvo", "set_windows"):
            try:
                await self.hass.services.async_call("kia_uvo", "set_windows", payload, blocking=False)
                if self.hass.services.has_service("kia_uvo", "update"):
                    await asyncio.sleep(4)
                    await self.hass.services.async_call("kia_uvo", "update", {}, blocking=False)
            except Exception as err:
                _LOGGER.warning("set_windows_action failed (region may not support remote windows): %s", err)
            finally:
                self.set_pending_action("")

    def shift_off_peak_time(self, boundary: str, minutes: int) -> str:
        """Shift off_peak_start or off_peak_end by +/- minutes and return new HH:MM:SS."""
        key = "off_peak_start" if boundary.lower() in ("start", "off_peak_start") else "off_peak_end"
        updated = shift_time_str(str(self.data.get(key, "00:00:00")), minutes)
        self.set_value(key, updated)
        return updated

    async def async_apply_off_peak_schedule(self, mode_option: str | None = None) -> None:
        """Push off-peak TOU charging mode and start/end window to vehicle via Kia UVO."""
        if mode_option:
            self.set_value("off_peak_mode", mode_option)
        ui_mode = str(self.data.get("off_peak_mode", "Off"))
        api_mode = "time" if ui_mode == "Off-Peak Only" else ("target" if ui_mode == "Prefer Off-Peak" else "off")
        payload: dict[str, Any] = {"mode": api_mode}
        if api_mode != "off":
            payload["off_peak_start_time"] = str(self.data.get("off_peak_start", "00:00:00"))
            payload["off_peak_end_time"] = str(self.data.get("off_peak_end", "06:00:00"))
        dev_id = self.get_kia_device_id()
        if dev_id:
            payload["device_id"] = dev_id
        self.set_pending_action("Disabling Off-Peak…" if api_mode == "off" else "Setting Off-Peak…")
        if self.hass.services.has_service("kia_uvo", "set_off_peak_charging"):
            await self.hass.services.async_call("kia_uvo", "set_off_peak_charging", payload, blocking=False)

    def apply_model_preset(self, model: str) -> dict[str, Any]:
        """Apply Kia EV model preset (EV9, EV6, Niro EV, EV3) battery size and port calibration."""
        preset = VEHICLE_MODEL_PRESETS.get(model.lower().replace(" ", "_"), VEHICLE_MODEL_PRESETS["ev9"])
        self.data["vehicle_name"] = preset["name"]
        self.data["battery_kwh"] = preset["battery_kwh"]
        self.data["port_x"] = preset["port_x"]
        self.data["port_y"] = preset["port_y"]
        self.data["port_side"] = preset["port_side"]
        self._schedule_save()
        self.async_notify_listeners()
        return preset

    def update_config(self, updates: dict[str, Any]) -> dict[str, Any]:
        """Update editable cockpit settings live from Configuration Studio and persist."""
        changed = False
        if "vehicle_name" in updates:
            val = str(updates["vehicle_name"]).strip()
            if val:
                self.data["vehicle_name"] = val[:32]
                changed = True
        if "hero_image" in updates:
            val = str(updates["hero_image"]).strip()
            if val:
                self.data["hero_image"] = val[:255]
                changed = True
        for key, lo, hi in (
            ("battery_kwh", 20.0, 200.0),
            ("electricity_rate", 0.0, 2.0),
            ("dc_rate", 0.0, 3.0),
        ):
            if key in updates and updates[key] is not None:
                try:
                    num = float(updates[key])
                    self.data[key] = max(lo, min(hi, num))
                    changed = True
                except (TypeError, ValueError):
                    pass
        evse_changed = False
        if "evse_enabled" in updates and updates["evse_enabled"] is not None:
            new_en = bool(updates["evse_enabled"])
            if new_en != bool(self.data.get("evse_enabled")):
                evse_changed = True
            self.data["evse_enabled"] = new_en
            changed = True
        if "evse_preset" in updates and updates["evse_preset"] is not None:
            preset = str(updates["evse_preset"]).strip().lower()
            if preset in SUPPORTED_EVSE_PRESETS:
                if preset != str(self.data.get("evse_preset", "")):
                    evse_changed = True
                self.data["evse_preset"] = preset
                changed = True
        if "evse_prefix" in updates and updates["evse_prefix"] is not None:
            pfx = str(updates["evse_prefix"]).strip().lower()[:64]
            if pfx != str(self.data.get("evse_prefix", "")):
                evse_changed = True
            self.data["evse_prefix"] = pfx
            changed = True
        if "evse_name" in updates and updates["evse_name"] is not None:
            nm = str(updates["evse_name"]).strip()
            if nm:
                self.data["evse_name"] = nm[:48]
                changed = True
        if "soc_bar_style" in updates and updates["soc_bar_style"] is not None:
            style = str(updates["soc_bar_style"]).strip()
            if style in SOC_BAR_STYLES:
                self.data["soc_bar_style"] = style
                changed = True
        if "tablet_layout" in updates and updates["tablet_layout"] is not None:
            tl = str(updates["tablet_layout"]).strip()
            if tl in TABLET_LAYOUTS:
                self.data["tablet_layout"] = tl
                changed = True
        if evse_changed and self._unsubs:
            self._reattach_listeners()
        if changed:
            self._schedule_save()
            self.async_notify_listeners()
        return {
            "vehicle_name": self.vehicle_name,
            "hero_image": self.data.get("hero_image"),
            "battery_kwh": self.data.get("battery_kwh"),
            "electricity_rate": self.data.get("electricity_rate"),
            "dc_rate": self.data.get("dc_rate"),
            "evse_enabled": self.data.get("evse_enabled"),
            "evse_preset": self.data.get("evse_preset"),
            "evse_prefix": self.data.get("evse_prefix"),
            "evse_name": self.data.get("evse_name"),
            "soc_bar_style": self.data.get("soc_bar_style", "Classic EV"),
            "tablet_layout": self.data.get("tablet_layout", "Auto"),
        }

    def auto_detect_evse(self) -> dict[str, Any] | None:
        """Scan HA sensors for a supported smart EVSE and apply detected settings live."""
        found = detect_evse_hardware(self.hass)
        if found:
            self.update_config(found)
        return found
