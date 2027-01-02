"""Reactive state manager, persistent ledger, EVSE resolver, and automation engine for Kia EV Cockpit."""

from __future__ import annotations

import asyncio
from datetime import datetime, time, timedelta, timezone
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
    ALLOWED_DOCK_BUILTIN_SLOTS,
    CABIN_MODES,
    CONF_BATTERY_KWH,
    CONF_CALENDAR_ENTITY,
    CONF_CURRENCY,
    CONF_DC_RATE,
    CONF_ELECTRICITY_RATE,
    CONF_EVSE_AMP_ENTITY,
    CONF_EVSE_CONTROL_ENTITY,
    CONF_EVSE_COST_ENTITY,
    CONF_EVSE_ENABLED,
    CONF_EVSE_ENERGY_ENTITY,
    CONF_EVSE_NAME,
    CONF_EVSE_POWER_ENTITY,
    CONF_EVSE_PREFIX,
    CONF_EVSE_PRESET,
    CONF_EVSE_STATUS_ENTITY,
    CONF_HERO_IMAGE,
    CONF_KIA_PREFIX,
    CONF_NOTIFY_SERVICE,
    CONF_SOLAR_SURPLUS_ENTITY,
    CONF_TARIFF_ENTITY,
    CONF_THEME_MODE,
    CONF_VEHICLE_NAME,
    CONF_WEATHER_ENTITY,
    CONF_WORKDAY_ENTITY,
    CUMULATIVE_EVSE_PRESETS,
    DEFAULT_BATTERY_KWH,
    DEFAULT_CHARGE_EFFICIENCY,
    DEFAULT_CURRENCY,
    DEFAULT_DC_RATE,
    DEFAULT_DOCK_SLOTS,
    DEFAULT_ELECTRICITY_RATE,
    DEFAULT_GAS_PRICE,
    DEFAULT_HERO_IMAGE,
    DEFAULT_HOME_CHARGE_KW,
    DEFAULT_ICE_MPG,
    DEFAULT_KIA_PREFIX,
    DEFAULT_LOW_12V,
    DEFAULT_PRESET_SUMMER,
    DEFAULT_PRESET_SUMMER_C,
    DEFAULT_PRESET_WINTER,
    DEFAULT_PRESET_WINTER_C,
    DEFAULT_THEME_MODE,
    DEFAULT_VEHICLE_NAME,
    DEFAULT_WAKE_COOLDOWN_SEC,
    DEPARTURE_COMFORT_MODES,
    DOMAIN,
    EVSE_BRAND_SUFFIXES,
    NOTIF_ACTION_LOCK,
    NOTIF_ACTION_REFRESH,
    NOTIF_ACTION_START_CHARGE,
    NOTIF_ACTION_STOP_CLIMATE,
    SMART_CHARGE_MODES,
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

PENDING_ACTION_TIMEOUT_S = 32.0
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
        "session_start_ts": "",
        "session_peak_kw": 0.0,
        "evse_start_meter_kwh": None,
        "evse_peak_kwh": 0.0,
        "evse_peak_cost": 0.0,
        "last_session_kwh": 0.0,
        "last_session_cost": 0.0,
        "last_session_range": 0.0,
        "last_session_source": "Vehicle",
        # Rolling charging session history (last 60 sessions) & HA Energy lifetime totals
        "session_history": [],
        "lifetime_kwh": 0.0,
        "lifetime_home_kwh": 0.0,
        "lifetime_dcfc_kwh": 0.0,
        "lifetime_solar_kwh": 0.0,
        "lifetime_cost": 0.0,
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
        "ice_mpg": DEFAULT_ICE_MPG,
        "gas_price": DEFAULT_GAS_PRICE,
        "gas_price_entity": "",
        # Departure planner (multi-slot + weather/calendar) & cabin climate setpoint
        "target_temp": 72.0,
        "cabin_mode": "Standard",
        "departure_enabled": False,
        "departure_weekdays": True,
        "ready_by": "07:30:00",
        "departure_lead": 15.0,
        "departure_temp": 70.0,
        "departure_buffer": 15.0,
        "departure_comfort_mode": "Auto by Weather",
        "skip_next_departure": False,
        "adhoc_leave_at": "",
        "adhoc_leave_minutes": 0,
        "departure_slots": [
            {"id": "commute", "name": "Commute", "enabled": True, "time": "07:30:00", "days": [0, 1, 2, 3, 4]},
            {"id": "alternate", "name": "Alternate", "enabled": False, "time": "08:30:00", "days": [0, 1, 2, 3, 4]},
            {"id": "weekend", "name": "Weekend", "enabled": False, "time": "09:30:00", "days": [5, 6]},
        ],
        "weather_entity": str(cfg.get(CONF_WEATHER_ENTITY, "")).strip(),
        "workday_entity": str(cfg.get(CONF_WORKDAY_ENTITY, "")).strip(),
        "calendar_entity": str(cfg.get(CONF_CALENDAR_ENTITY, "")).strip(),
        "home_charge_kw": DEFAULT_HOME_CHARGE_KW,
        # Local Smart Charging Orchestrator, Off-peak TOU, AC current & One-Shot Boost
        "smart_charge_mode": "Off",
        "smart_charge_hold": False,
        "smart_charge_status": "Idle",
        "tariff_entity": str(cfg.get(CONF_TARIFF_ENTITY, "")).strip(),
        "tariff_max_price": float(cfg.get(CONF_ELECTRICITY_RATE, DEFAULT_ELECTRICITY_RATE)),
        "solar_surplus_entity": str(cfg.get(CONF_SOLAR_SURPLUS_ENTITY, "")).strip(),
        "solar_min_kw": 1.5,
        "off_peak_mode": "Off",
        "off_peak_start": "00:00:00",
        "off_peak_end": "06:00:00",
        "ac_current_level": "100%",
        "one_shot_100": False,
        "one_shot_saved_limit": 80.0,
        # Custom Winter & Summer climate presets
        "preset_winter": dict(DEFAULT_PRESET_WINTER),
        "preset_summer": dict(DEFAULT_PRESET_SUMMER),
        # Safety, notifications, Wake Guard & E-GMP 12V / ICCU health monitor
        "notifications_enabled": True,
        "notify_service": str(cfg.get(CONF_NOTIFY_SERVICE, "")),
        "low_12v_threshold": DEFAULT_LOW_12V,
        "wake_guard_enabled": True,
        "wake_cooldown_sec": DEFAULT_WAKE_COOLDOWN_SEC,
        "api_calls_today": 0,
        "last_wake_ts": 0.0,
        "parked_since": "",
        "prev_12v_soc": 0.0,
        "topups_12v_today": 0,
        "topups_12v_daily": [0, 0, 0, 0, 0, 0, 0],
        "last_12v_topup": "",
        "soc_12v_history": [],
        # Visual, calibration & v4.2 Atelier preferences
        "vehicle_name": str(cfg.get(CONF_VEHICLE_NAME, DEFAULT_VEHICLE_NAME)),
        "hero_image": str(cfg.get(CONF_HERO_IMAGE, DEFAULT_HERO_IMAGE)),
        "theme_mode": str(cfg.get(CONF_THEME_MODE, DEFAULT_THEME_MODE)),
        "tablet_layout": "Auto",
        "soc_bar_style": "Classic EV",
        "charge_anim_style": "Wallbox",
        "closure_style": "Silhouette Pins",
        "currency": str(cfg.get(CONF_CURRENCY, DEFAULT_CURRENCY)),
        "human_mode": True,
        "welcome_dismissed": False,
        "dock_slots": list(DEFAULT_DOCK_SLOTS),
        "dock_custom_entity": "",
        "dock_custom_label": "Garage",
        "port_x": 27.6,
        "port_y": 46.0,
        "port_side": "Left",
        "calibrate_port": False,
        # Smart Home Charger (EVSE) settings (live-editable + auto-detectable + custom entities)
        "evse_enabled": bool(cfg.get(CONF_EVSE_ENABLED, False)),
        "evse_preset": str(cfg.get(CONF_EVSE_PRESET, "chargepoint")).strip().lower(),
        "evse_prefix": str(cfg.get(CONF_EVSE_PREFIX, "")).strip().lower(),
        "evse_name": str(cfg.get(CONF_EVSE_NAME, "Home Charger")).strip() or "Home Charger",
        "evse_power_entity": str(cfg.get(CONF_EVSE_POWER_ENTITY, "")).strip(),
        "evse_energy_entity": str(cfg.get(CONF_EVSE_ENERGY_ENTITY, "")).strip(),
        "evse_status_entity": str(cfg.get(CONF_EVSE_STATUS_ENTITY, "")).strip(),
        "evse_cost_entity": str(cfg.get(CONF_EVSE_COST_ENTITY, "")).strip(),
        "evse_control_entity": str(cfg.get(CONF_EVSE_CONTROL_ENTITY, "")).strip(),
        "evse_amp_entity": str(cfg.get(CONF_EVSE_AMP_ENTITY, "")).strip(),
        # Snapshot & revision of last-applied Options Flow values so Config Studio edits are never clobbered on restart
        "options_applied_snapshot": {},
        "options_applied_rev": 0,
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
        self.pending_phase: str = ""
        self.pending_started_ts: float = 0.0
        self.last_command_status: str = ""
        self.last_command_error: str = ""
        self.last_command_ts: float = 0.0
        self.preset_save_mode: bool = False
        self._listeners: list[Callable[[], None]] = []
        self._unsubs: list[CALLBACK_TYPE] = []
        self._pending_timer: CALLBACK_TYPE | None = None
        self._verify_timers: list[CALLBACK_TYPE] = []
        self._adhoc_timer: CALLBACK_TYPE | None = None
        self._pet_renew_timer: CALLBACK_TYPE | None = None
        self._session_end_timer: CALLBACK_TYPE | None = None
        self._alert_timers: dict[str, CALLBACK_TYPE] = {}
        self._last_session_start_ts: float = 0.0
        self._last_session_end_ts: float = 0.0
        self._last_departure_charge_ts: float = 0.0
        self._last_smart_charge_ts: float = 0.0

    @property
    def vehicle_name(self) -> str:
        return str(self.data.get("vehicle_name") or DEFAULT_VEHICLE_NAME)

    @property
    def device_slug(self) -> str:
        """Authoritative HA entity slug for this vehicle's cockpit entities (prevents cross-EV binding)."""
        init_name = str(self._cfg.get(CONF_VEHICLE_NAME, DEFAULT_VEHICLE_NAME))
        return re.sub(r"[^a-z0-9]+", "_", f"kia {init_name} cockpit".lower()).strip("_")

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
        # Keep primary Commute slot synced when legacy ready_by or departure_weekdays entities change
        if key in ("ready_by", "departure_weekdays"):
            raw_slots = self.data.get("departure_slots")
            if isinstance(raw_slots, list) and raw_slots and isinstance(raw_slots[0], dict):
                updated_slots = [dict(s) if isinstance(s, dict) else s for s in raw_slots]
                if key == "ready_by":
                    updated_slots[0]["time"] = str(value)
                elif key == "departure_weekdays":
                    updated_slots[0]["days"] = [0, 1, 2, 3, 4] if bool(value) else [0, 1, 2, 3, 4, 5, 6]
                self.data["departure_slots"] = updated_slots
        if persist:
            self._schedule_save()
        self.async_notify_listeners()

    def _cancel_verify_timers(self) -> None:
        for cancel in self._verify_timers:
            try:
                cancel()
            except Exception:
                pass
        self._verify_timers.clear()

    def set_pending_action(self, label: str, *, phase: str = "") -> None:
        """Set or clear the command-in-flight indicator with 32s failsafe auto-clear & phase telemetry."""
        if self._pending_timer is not None:
            self._pending_timer()
            self._pending_timer = None
        clean = (label or "").strip()
        self.pending_action = clean
        if clean:
            self.pending_phase = phase or "sent"
            self.pending_started_ts = dt_util.utcnow().timestamp()
        else:
            self._cancel_verify_timers()
            self.pending_phase = ""
            self.pending_started_ts = 0.0
        self.async_notify_listeners()
        if clean:
            self._pending_timer = async_call_later(
                self.hass,
                PENDING_ACTION_TIMEOUT_S,
                self._clear_pending_callback,
            )

    def _schedule_adaptive_verify(self, watch_entity: str = "", before_state: str | None = None) -> None:
        """Schedule adaptive 8s -> 16s -> 26s Kia Connect verification polls that halt early on state change."""
        self._cancel_verify_timers()
        if not self.hass or not self.hass.services.has_service("kia_uvo", "update"):
            return
        initial = before_state if before_state is not None else (self._state(watch_entity) if watch_entity else None)

        for delay_s in (8.0, 16.0, 26.0):

            async def _poll_step(_now: Any, _delay: float = delay_s) -> None:
                if not self.pending_action:
                    self._cancel_verify_timers()
                    return
                if watch_entity and self._state(watch_entity) != initial:
                    self._cancel_verify_timers()
                    done_lbl = self.pending_action.rstrip("…").strip()
                    self.set_pending_action("")
                    self._set_command_feedback(status=f"{done_lbl} confirmed", error="")
                    return
                self.pending_phase = "waking" if _delay < 20.0 else "verifying"
                self.async_notify_listeners()
                try:
                    kia_dev = self.get_kia_device_id()
                    upd = {"device_id": kia_dev} if kia_dev else {}
                    await self.hass.services.async_call("kia_uvo", "update", upd, blocking=False)
                except Exception:
                    pass

            self._verify_timers.append(async_call_later(self.hass, delay_s, _poll_step))

    @callback
    def _clear_pending_callback(self, _now: Any = None) -> None:
        self._pending_timer = None
        self._cancel_verify_timers()
        if self.pending_action:
            self.pending_action = ""
            self.pending_phase = ""
            self.pending_started_ts = 0.0
            self.async_notify_listeners()

    # ------------------------------------------------------------------ Helpers
    def _local_now(self) -> datetime:
        """Return current local timezone-aware datetime (falls back to UTC in minimal test shims)."""
        now_fn = getattr(dt_util, "now", None)
        return now_fn() if callable(now_fn) else dt_util.utcnow()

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
        """Resolve an EVSE entity_id for metric in (status, power, energy, cost, range, control, amp)."""
        enabled = bool(self.data.get("evse_enabled", self._cfg.get(CONF_EVSE_ENABLED, False)))
        if not enabled:
            return None
        # Explicit custom entity overrides always take precedence (works for "custom" and any preset)
        custom_key_map = {
            "power": "evse_power_entity",
            "energy": "evse_energy_entity",
            "status": "evse_status_entity",
            "cost": "evse_cost_entity",
            "control": "evse_control_entity",
            "amp": "evse_amp_entity",
        }
        ckey = custom_key_map.get(metric)
        if ckey:
            explicit = str(self.data.get(ckey) or self._cfg.get(ckey) or "").strip()
            if explicit:
                return explicit
        evse_prefix = str(self.data.get("evse_prefix", self._cfg.get(CONF_EVSE_PREFIX, ""))).strip().lower()
        preset = str(self.data.get("evse_preset", self._cfg.get(CONF_EVSE_PRESET, "chargepoint"))).strip().lower()
        if not evse_prefix or preset == "custom":
            return None
        tpl = EVSE_BRAND_SUFFIXES.get(preset, {}).get(metric, "")
        if not tpl:
            return None
        return tpl.format(p=evse_prefix)

    def is_evse_cumulative_meter(self) -> bool:
        """Return True when the configured EVSE energy sensor is a lifetime cumulative meter."""
        preset = str(self.data.get("evse_preset", self._cfg.get(CONF_EVSE_PRESET, "chargepoint"))).strip().lower()
        if preset in CUMULATIVE_EVSE_PRESETS:
            return True
        eid = self.resolve_evse_entity("energy")
        if eid and self.hass:
            st = self.hass.states.get(eid)
            if st is not None and str(st.attributes.get("state_class", "")).lower() == "total_increasing":
                return True
        return False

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

    def read_v2l_status(self) -> dict[str, Any]:
        """Read E-GMP Vehicle-to-Load (V2L) availability, active state, discharge floor, and runtime estimate."""
        p = self.prefix
        limit_entity: str | None = None
        limit_pct: int | None = None
        min_pct = 20
        max_pct = 80
        for cand in (
            f"number.{p}_v2l_limit",
            f"number.{p}_ev_v2l_limit",
            f"number.{p}_v2l_minimum_battery_level",
            f"number.{p}_v2l_discharge_limit",
        ):
            st = self.hass.states.get(cand) if self.hass else None
            if st is not None and st.state not in ("unknown", "unavailable", ""):
                limit_entity = cand
                try:
                    limit_pct = int(round(float(st.state)))
                except (TypeError, ValueError):
                    limit_pct = None
                try:
                    min_pct = int(round(float(st.attributes.get("min", 20))))
                    max_pct = int(round(float(st.attributes.get("max", 80))))
                except (TypeError, ValueError):
                    pass
                break

        vs = self.read_vehicle_raw_status()
        ev = vs.get("evStatus") if isinstance(vs.get("evStatus"), dict) else {}
        v2l_raw = ev.get("v2l") if isinstance(ev.get("v2l"), dict) else (vs.get("v2l") if isinstance(vs.get("v2l"), dict) else {})
        if limit_pct is None and isinstance(v2l_raw, dict):
            raw_lim = v2l_raw.get("dischargeLimit") or v2l_raw.get("minBatteryLevel") or v2l_raw.get("limit")
            if raw_lim is not None:
                try:
                    limit_pct = int(round(float(raw_lim)))
                except (TypeError, ValueError):
                    pass

        active = False
        for bs in (f"binary_sensor.{p}_v2l", f"binary_sensor.{p}_ev_v2l", f"binary_sensor.{p}_v2l_status"):
            if self._is_on(bs):
                active = True
                break
        if not active and isinstance(v2l_raw, dict):
            active = bool(v2l_raw.get("active") or v2l_raw.get("status") in (1, True, "on", "active"))

        available = bool(limit_entity or active or bool(v2l_raw))
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        cap = float(self.data.get("battery_kwh", DEFAULT_BATTERY_KWH))
        floor = limit_pct if limit_pct is not None else 20
        usable_kwh = round(max((soc - floor) / 100.0 * cap, 0.0), 1)
        # Estimate runtime at typical 1.8 kW US / 3.6 kW EU household V2L load
        est_hours_1800w = round(usable_kwh / 1.8, 1) if usable_kwh > 0 else 0.0
        return {
            "available": available,
            "active": active,
            "limit_pct": floor,
            "min_pct": min_pct,
            "max_pct": max_pct,
            "usable_kwh": usable_kwh,
            "est_hours": est_hours_1800w,
            "limit_entity": limit_entity or "",
        }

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

    def is_evse_active(self) -> bool:
        """Return True when the home EVSE reports active charging or power > 0.5 kW."""
        return self.is_at_home() and (
            self.read_evse_status() in ACTIVE_EVSE_STATUSES or self.read_evse_power_kw() > 0.5
        )

    def read_session_evse_kwh(self) -> float:
        """Read current session kWh from EVSE, delta-tracking cumulative lifetime meters like Zaptec."""
        raw = self.read_evse_energy_kwh()
        if self.is_evse_cumulative_meter():
            base = self.data.get("evse_start_meter_kwh")
            if base is not None:
                return round(max(raw - float(base), 0.0), 2)
            return 0.0
        return raw

    # ------------------------------------------------------ Derived Telemetry
    def compute_live_session(self) -> dict[str, Any]:
        """Compute live session kWh, cost, range added, and source (or last session when idle)."""
        charging = self.is_charging()
        evse_active = self.is_evse_active()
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
        evse_kwh = max(self.read_session_evse_kwh(), float(self.data["evse_peak_kwh"]))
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
        else:
            is_c, _, _ = self._climate_bounds()
            if is_c:
                self.data["target_temp"] = 21.0
                self.data["departure_temp"] = 21.0
                if isinstance(self.data.get("preset_winter"), dict):
                    self.data["preset_winter"] = {**self.data["preset_winter"], "t": 23}
                if isinstance(self.data.get("preset_summer"), dict):
                    self.data["preset_summer"] = {**self.data["preset_summer"], "t": 20}
        # Apply Options Flow updates when _options_rev increments (allowing reverting back to a prior value
        # after Config Studio changed it), or fall back to snapshot diff when _options_rev is absent.
        prev_snap = dict(self.data.get("options_applied_snapshot") or {})
        next_snap = dict(prev_snap)
        opt_rev = self.entry.options.get("_options_rev")
        applied_rev = int(self.data.get("options_applied_rev") or 0)
        rev_bumped = isinstance(opt_rev, (int, float)) and int(opt_rev) > applied_rev
        options_changed = False
        for opt_key, state_key in (
            (CONF_THEME_MODE, "theme_mode"),
            (CONF_HERO_IMAGE, "hero_image"),
            (CONF_ELECTRICITY_RATE, "electricity_rate"),
            (CONF_DC_RATE, "dc_rate"),
            (CONF_NOTIFY_SERVICE, "notify_service"),
            (CONF_EVSE_ENABLED, "evse_enabled"),
            (CONF_EVSE_PRESET, "evse_preset"),
            (CONF_EVSE_PREFIX, "evse_prefix"),
            (CONF_EVSE_NAME, "evse_name"),
            (CONF_EVSE_POWER_ENTITY, "evse_power_entity"),
            (CONF_EVSE_ENERGY_ENTITY, "evse_energy_entity"),
            (CONF_EVSE_STATUS_ENTITY, "evse_status_entity"),
            (CONF_EVSE_COST_ENTITY, "evse_cost_entity"),
            (CONF_EVSE_CONTROL_ENTITY, "evse_control_entity"),
            (CONF_EVSE_AMP_ENTITY, "evse_amp_entity"),
            (CONF_TARIFF_ENTITY, "tariff_entity"),
            (CONF_SOLAR_SURPLUS_ENTITY, "solar_surplus_entity"),
            (CONF_WEATHER_ENTITY, "weather_entity"),
            (CONF_WORKDAY_ENTITY, "workday_entity"),
            (CONF_CALENDAR_ENTITY, "calendar_entity"),
        ):
            if opt_key in self.entry.options:
                new_v = self.entry.options[opt_key]
                if rev_bumped or (opt_rev is None and prev_snap.get(opt_key) != new_v):
                    self.data[state_key] = new_v
                    next_snap[opt_key] = new_v
                    options_changed = True
        if rev_bumped:
            self.data["options_applied_rev"] = int(opt_rev)
            options_changed = True
        if options_changed:
            self.data["options_applied_snapshot"] = next_snap
            self._schedule_save()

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
        self._cancel_verify_timers()
        if self._adhoc_timer:
            self._adhoc_timer()
            self._adhoc_timer = None
        if self._pet_renew_timer:
            self._pet_renew_timer()
            self._pet_renew_timer = None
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
            f"sensor.{p}_last_updated_at",
            f"sensor.{p}_data_last_updated_at",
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
            f"binary_sensor.{p}_v2l",
            f"binary_sensor.{p}_ev_v2l",
            f"binary_sensor.{p}_v2l_status",
            f"switch.{p}_climate",
            f"climate.{p}_climate_control",
            f"switch.{p}_ev_charging",
            f"lock.{p}_door_lock",
            f"number.{p}_ac_charging_limit",
            f"number.{p}_dc_charging_limit",
            f"number.{p}_v2l_limit",
            f"number.{p}_ev_v2l_limit",
            f"number.{p}_v2l_minimum_battery_level",
            f"number.{p}_v2l_discharge_limit",
            f"select.{p}_seat_driver_with_climate",
            f"device_tracker.{p}_location",
        ]
        for metric in ("status", "power", "energy", "cost", "range", "control", "amp"):
            eid = self.resolve_evse_entity(metric)
            if eid and eid not in watched:
                watched.append(eid)
        for cfg_key in (
            "tariff_entity",
            "solar_surplus_entity",
            "weather_entity",
            "workday_entity",
            "calendar_entity",
        ):
            eid = str(self.data.get(cfg_key) or "").strip()
            if eid and eid not in watched:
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
        if self.pending_action and new_val != old_val:
            if entity_id in {
                f"lock.{p}_door_lock",
                f"switch.{p}_climate",
                f"binary_sensor.{p}_hvac",
                f"switch.{p}_ev_charging",
                f"binary_sensor.{p}_defrost",
                f"binary_sensor.{p}_defroster",
            }:
                done_lbl = self.pending_action.rstrip("…").strip()
                self.set_pending_action("")
                self._set_command_feedback(status=f"{done_lbl} confirmed", error="")
            elif self.pending_action.lower().startswith("refresh") and entity_id in {
                f"sensor.{p}_last_updated_at",
                f"sensor.{p}_data_last_updated_at",
            }:
                self.set_pending_action("")
                self._set_command_feedback(status="Telemetry synced", error="")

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
            if new_val == "on" and self.is_at_home() and str(self.data.get("smart_charge_mode", "Off")) != "Off":
                self.hass.async_create_task(self.async_evaluate_smart_charging())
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

        # 2a. Reactive smart-charging evaluation on dynamic tariff or solar surplus changes
        tariff_eid = str(self.data.get("tariff_entity") or "").strip()
        solar_eid = str(self.data.get("solar_surplus_entity") or "").strip()
        if (
            entity_id in (tariff_eid, solar_eid)
            and entity_id != ""
            and self.is_at_home()
            and self.is_plugged_in()
            and str(self.data.get("smart_charge_mode", "Off")) != "Off"
        ):
            now_ts = dt_util.utcnow().timestamp()
            if (now_ts - self._last_smart_charge_ts) >= 15.0:
                self._last_smart_charge_ts = now_ts
                self.hass.async_create_task(self.async_evaluate_smart_charging())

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
        """Snapshot starting SoC, range, cumulative meter baseline, and odometer when charging starts."""
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        if self._last_session_start_ts and (ts - self._last_session_start_ts) <= SESSION_START_DEBOUNCE_S:
            return False
        self._last_session_start_ts = ts
        p = self.prefix
        veh_kw = self._float(f"sensor.{p}_ev_charging_power", 0.0)
        evse_kw = self.read_evse_power_kw() if self.is_at_home() else 0.0
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        rng = self._float(f"sensor.{p}_ev_range", 0.0)
        odo = self._float(f"sensor.{p}_odometer", 0.0)
        at_home = self.is_at_home()

        self.data["session_was_dc"] = veh_kw > 25.0
        self.data["session_start_soc"] = soc
        self.data["session_start_range"] = rng
        self.data["session_start_ts"] = datetime.fromtimestamp(ts, tz=timezone.utc).isoformat()
        self.data["session_peak_kw"] = round(max(veh_kw, evse_kw, 0.0), 1)
        # Snapshot baseline for cumulative meters (Zaptec/total_increasing) and always start peaks at 0
        # so un-reset prior-session readings from ChargePoint/Wallbox/Tesla are never inherited.
        if at_home and self.is_evse_cumulative_meter():
            self.data["evse_start_meter_kwh"] = self.read_evse_energy_kwh()
        else:
            self.data["evse_start_meter_kwh"] = None
        self.data["evse_peak_kwh"] = 0.0
        self.data["evse_peak_cost"] = 0.0
        self.data["eff_ref_odo"] = odo
        self.data["eff_ref_soc"] = soc
        self._schedule_save()
        self.async_notify_listeners()
        return True

    def track_evse_peaks(self) -> None:
        """Maintain high-water marks for home EVSE energy, cost & peak power (handles reset-on-unplug)."""
        cur_kwh = self.read_session_evse_kwh()
        cur_cost = self.read_evse_cost()
        cur_kw = max(
            self._float(f"sensor.{self.prefix}_ev_charging_power", 0.0),
            self.read_evse_power_kw() if self.is_at_home() else 0.0,
        )
        changed = False
        if cur_kwh > float(self.data["evse_peak_kwh"]):
            self.data["evse_peak_kwh"] = round(cur_kwh, 2)
            changed = True
        if cur_cost > float(self.data["evse_peak_cost"]):
            self.data["evse_peak_cost"] = round(cur_cost, 2)
            changed = True
        if cur_kw > float(self.data.get("session_peak_kw") or 0.0):
            self.data["session_peak_kw"] = round(cur_kw, 1)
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
        if not self.is_charging() and not self.is_evse_active():
            self.record_session_end()

    def _session_location_label(self, at_home: bool) -> str:
        if at_home:
            return "Home"
        geo = self._state(f"sensor.{self.prefix}_geocoded_location")
        if geo and geo.lower() not in ("unknown", "unavailable"):
            return geo.split(",")[0].strip()[:40]
        trk = self._state(f"device_tracker.{self.prefix}_location")
        if trk and trk.lower() not in ("not_home", "unknown", "unavailable"):
            return trk.title()[:32]
        return "Away"

    def record_session_end(self, now_ts: float | None = None) -> dict[str, Any] | None:
        """Finalize completed charging session, accumulate ledgers + HA Energy lifetime totals & history."""
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        if self._last_session_end_ts and (ts - self._last_session_end_ts) <= SESSION_END_DEBOUNCE_S:
            return None
        self._last_session_end_ts = ts
        p = self.prefix

        at_home = self.is_at_home()
        evse_kwh = max(self.read_session_evse_kwh(), float(self.data["evse_peak_kwh"]))
        evse_cost = max(self.read_evse_cost(), float(self.data["evse_peak_cost"]))
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        start_soc = float(self.data["session_start_soc"])
        soc_delta = max(soc - start_soc, 0.0)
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

            # Monotonic lifetime accumulators for native Home Assistant Energy Dashboard
            self.data["lifetime_kwh"] = round(float(self.data.get("lifetime_kwh") or 0.0) + final_kwh, 2)
            self.data["lifetime_cost"] = round(float(self.data.get("lifetime_cost") or 0.0) + final_cost, 2)
            if dc_used:
                self.data["lifetime_dcfc_kwh"] = round(
                    float(self.data.get("lifetime_dcfc_kwh") or 0.0) + final_kwh, 2
                )
            else:
                self.data["lifetime_home_kwh"] = round(
                    float(self.data.get("lifetime_home_kwh") or 0.0) + final_kwh, 2
                )
                if str(self.data.get("smart_charge_mode", "Off")) == "Solar Surplus":
                    self.data["lifetime_solar_kwh"] = round(
                        float(self.data.get("lifetime_solar_kwh") or 0.0) + final_kwh, 2
                    )

            # Append rich record to rolling 60-session history ledger
            wall_eff = round(batt_kwh / evse_kwh, 2) if (use_evse and evse_kwh >= 1.0 and batt_kwh > 0) else None
            entry_rec: dict[str, Any] = {
                "started_at": str(self.data.get("session_start_ts") or ""),
                "ended_at": datetime.fromtimestamp(ts, tz=timezone.utc).isoformat(),
                "start_soc": int(round(start_soc)),
                "end_soc": int(round(soc)),
                "kwh": final_kwh,
                "cost": final_cost,
                "range": int(round(final_gain)),
                "source": source,
                "peak_kw": round(max(float(self.data.get("session_peak_kw") or 0.0), veh_kw), 1),
                "location": self._session_location_label(at_home),
            }
            if wall_eff is not None and 0.6 <= wall_eff <= 1.0:
                entry_rec["efficiency"] = wall_eff
            history = list(self.data.get("session_history") or [])
            history.insert(0, entry_rec)
            self.data["session_history"] = history[:60]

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
        self.data["evse_start_meter_kwh"] = None
        self.data["evse_peak_kwh"] = 0.0
        self.data["evse_peak_cost"] = 0.0
        self.data["session_peak_kw"] = 0.0
        self.data["session_was_dc"] = False
        self.data["eff_ref_odo"] = self._float(f"sensor.{p}_odometer", 0.0)
        self.data["eff_ref_soc"] = soc
        self._schedule_save()
        self.async_notify_listeners()
        return result

    def export_sessions(self, fmt: str = "json") -> dict[str, Any]:
        """Return persistent charging session history as structured JSON or CSV text."""
        sessions = list(self.data.get("session_history") or [])
        if str(fmt).strip().lower() == "csv":
            header = "started_at,ended_at,location,source,start_soc,end_soc,kwh,cost,range,peak_kw,efficiency"
            rows = [header]
            for s in sessions:
                loc = str(s.get("location", "")).replace(",", " ")
                rows.append(
                    f"{s.get('started_at','')},{s.get('ended_at','')},{loc},{s.get('source','')},"
                    f"{s.get('start_soc','')},{s.get('end_soc','')},{s.get('kwh','')},{s.get('cost','')},"
                    f"{s.get('range','')},{s.get('peak_kw','')},{s.get('efficiency','')}"
                )
            return {"format": "csv", "count": len(sessions), "csv": "\n".join(rows)}
        return {"format": "json", "count": len(sessions), "sessions": sessions}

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
        """Reset daily 12V & API counters and Weekly (Monday), Monthly (1st), and Yearly (Jan 1) buckets."""
        today_12v = int(self.data.get("topups_12v_today") or 0)
        hist = [int(x) for x in list(self.data.get("topups_12v_daily") or [0, 0, 0, 0, 0, 0, 0])]
        hist.append(today_12v)
        self.data["topups_12v_daily"] = hist[-7:]
        self.data["topups_12v_today"] = 0
        self.data["api_calls_today"] = 0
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
        # Suppress nag notifications when Local Smart Charging or Departure Planner intentionally holds charging
        if self.is_at_home() and (
            bool(self.data.get("smart_charge_hold", False))
            or str(self.data.get("smart_charge_mode", "Off")) != "Off"
            or bool(self.data.get("departure_enabled", False))
        ):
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

    # ------------------------------------ Local Smart Charging Orchestrator
    def _is_in_off_peak_window(self, now: datetime) -> bool:
        """Return True if now falls inside off_peak_start..off_peak_end (supports midnight wrap)."""
        start_t = parse_time_str(str(self.data.get("off_peak_start", "00:00:00")))
        end_t = parse_time_str(str(self.data.get("off_peak_end", "06:00:00")))
        cur_m = now.hour * 60 + now.minute
        s_m = start_t.hour * 60 + start_t.minute
        e_m = end_t.hour * 60 + end_t.minute
        if s_m == e_m:
            return True
        if s_m < e_m:
            return s_m <= cur_m < e_m
        return cur_m >= s_m or cur_m < e_m

    async def _async_set_charge_delivery(self, allow: bool, *, solar_kw: float | None = None) -> None:
        """Start/pause charging preferring zero-wake Home EVSE switch, falling back to Kia switch."""
        p = self.prefix
        evse_ctrl = self.resolve_evse_entity("control")
        if evse_ctrl and self.hass.states.get(evse_ctrl) is not None:
            cur_on = self._is_on(evse_ctrl)
            if allow != cur_on:
                await self.hass.services.async_call(
                    "switch",
                    "turn_on" if allow else "turn_off",
                    {"entity_id": evse_ctrl},
                    blocking=False,
                )
        else:
            veh_sw = f"switch.{p}_ev_charging"
            cur_chg = self.is_charging()
            if allow and not cur_chg:
                await self.async_safe_action("switch.turn_on", veh_sw)
            elif (not allow) and cur_chg:
                await self.async_safe_action("switch.turn_off", veh_sw)

        # Optional solar-surplus current stepping (EVSE amp entity first, else Kia AC current 60/90/100%)
        if allow and solar_kw is not None and solar_kw > 0:
            amp_ent = self.resolve_evse_entity("amp")
            amp_state = self.hass.states.get(amp_ent) if amp_ent else None
            if amp_ent and amp_state is not None:
                try:
                    min_a = int(round(float(amp_state.attributes.get("min", 6))))
                except (TypeError, ValueError):
                    min_a = 6
                try:
                    max_a = int(round(float(amp_state.attributes.get("max", 48))))
                except (TypeError, ValueError):
                    max_a = 48
                if max_a < min_a:
                    min_a, max_a = 6, 48
                target_a = max(min_a, min(max_a, int(round((solar_kw * 1000.0) / 240.0))))
                await self.hass.services.async_call(
                    "number", "set_value", {"entity_id": amp_ent, "value": target_a}, blocking=False
                )
            elif self.read_regional_capabilities().get("charging_current", False):
                home_kw = max(float(self.data.get("home_charge_kw", DEFAULT_HOME_CHARGE_KW)), 1.4)
                ratio = solar_kw / home_kw
                lvl = "100%" if ratio >= 0.92 else ("90%" if ratio >= 0.72 else "60%")
                if lvl != str(self.data.get("ac_current_level", "100%")):
                    await self.async_set_charge_current(lvl)

    def _departure_charge_required_now(self, now: datetime) -> tuple[bool, datetime | None, time | None]:
        """Return (True, ready_dt, ready_t) when an active departure schedule requires charging now."""
        if not bool(self.data.get("departure_enabled", False)):
            return (False, None, None)
        if bool(self.data.get("skip_next_departure", False)):
            return (False, None, None)
        if not self.is_plugged_in():
            return (False, None, None)
        nxt = self.next_departure_slot(now)
        if nxt is None:
            return (False, None, None)
        ready_dt, ready_t, _ = nxt
        p = self.prefix
        limit = self._float(f"number.{p}_ac_charging_limit", 80.0)
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        if soc >= limit - 1.0:
            return (False, ready_dt, ready_t)
        cap = float(self.data["battery_kwh"])
        kw = max(float(self.data.get("home_charge_kw", DEFAULT_HOME_CHARGE_KW)), 1.0)
        eff = max(float(self.data.get("charge_efficiency", DEFAULT_CHARGE_EFFICIENCY)), 0.5)
        need_min = ((max(limit - soc, 0.0) / 100.0) * cap / eff) / kw * 60.0
        est_min = max(
            self._float(f"sensor.{p}_ev_battery_charge_remaining_time", 0.0),
            self._float(f"sensor.{p}_charging_time_left", 0.0),
            self._float(f"sensor.{p}_ev_time_to_full_charge", 0.0),
        )
        total_min = max(need_min, est_min) + float(self.data.get("departure_buffer", 15.0))
        start_dt = ready_dt - timedelta(minutes=total_min)
        return (start_dt <= now < ready_dt, ready_dt, ready_t)

    async def async_evaluate_smart_charging(self, now: datetime | None = None) -> dict[str, Any]:
        """Evaluate local Off-Peak Window, Dynamic Tariff, or Solar Surplus smart charging."""
        mode = str(self.data.get("smart_charge_mode", "Off"))
        if mode == "Off" or not self.is_at_home() or not self.is_plugged_in():
            if self.data.get("smart_charge_hold") or self.data.get("smart_charge_status") != "Idle":
                self.data["smart_charge_hold"] = False
                self.data["smart_charge_status"] = "Idle"
                self.async_notify_listeners()
            return {"mode": mode, "allow": True, "hold": False, "status": "Idle"}

        soc = self._float(f"sensor.{self.prefix}_ev_battery_level", 0.0)
        lim = self._float(f"number.{self.prefix}_ac_charging_limit", 80.0)
        if soc >= lim - 1.0:
            self.data["smart_charge_hold"] = False
            self.data["smart_charge_status"] = "At Target Cap"
            self.async_notify_listeners()
            return {"mode": mode, "allow": False, "hold": False, "status": "At Target Cap"}

        dt_now = now or self._local_now()

        # Departure Planner deadline always overrides Smart Charging hold so you never wake up short
        dep_needed, _, dep_ready_t = self._departure_charge_required_now(dt_now)
        if dep_needed and dep_ready_t is not None:
            status = f"Departure Priority ({dep_ready_t.strftime('%H:%M')})"
            self.data["smart_charge_hold"] = False
            self.data["smart_charge_status"] = status
            await self._async_set_charge_delivery(True)
            self.async_notify_listeners()
            return {"mode": mode, "allow": True, "hold": False, "status": status}

        allow = True
        status = "Charging Allowed"
        solar_kw_val: float | None = None

        if mode == "Off-Peak Window":
            allow = self._is_in_off_peak_window(dt_now)
            status = "Off-Peak Active" if allow else "Waiting for Off-Peak"
        elif mode == "Dynamic Tariff":
            t_ent = str(self.data.get("tariff_entity") or "").strip()
            max_p = float(self.data.get("tariff_max_price", self.data.get("electricity_rate", DEFAULT_ELECTRICITY_RATE)))
            cur_p = self._float(t_ent, -1.0) if t_ent else -1.0
            if cur_p >= 0.0:
                allow = cur_p <= max_p
                cur_sym = str(self.data.get("currency", "$"))
                status = (
                    f"Low Tariff ({cur_sym}{cur_p:.3f})"
                    if allow
                    else f"Waiting for Tariff ≤ {cur_sym}{max_p:.2f}"
                )
            else:
                allow = True
                status = "Tariff Sensor Unavailable"
        elif mode == "Solar Surplus":
            s_ent = str(self.data.get("solar_surplus_entity") or "").strip()
            min_kw = float(self.data.get("solar_min_kw", 1.5))
            raw_s = self._float(s_ent, 0.0) if s_ent else 0.0
            # Normalize W -> kW when unit is W or magnitude > 50
            st_obj = self.hass.states.get(s_ent) if (s_ent and self.hass) else None
            unit = str(st_obj.attributes.get("unit_of_measurement", "")).lower() if st_obj else ""
            solar_kw_val = (raw_s / 1000.0) if (unit == "w" or raw_s > 50.0) else raw_s
            allow = solar_kw_val >= min_kw
            status = (
                f"Solar Charging ({solar_kw_val:.1f} kW)"
                if allow
                else f"Waiting for Solar ≥ {min_kw:.1f} kW"
            )

        hold = not allow
        self.data["smart_charge_hold"] = hold
        self.data["smart_charge_status"] = status
        await self._async_set_charge_delivery(allow, solar_kw=solar_kw_val)
        self.async_notify_listeners()
        return {"mode": mode, "allow": allow, "hold": hold, "status": status}

    # --------------------------------------- Multi-Slot Departure Scheduler
    def _sanitize_departure_slots(self, raw_slots: list[Any]) -> list[dict[str, Any]]:
        """Validate up to 3 named departure slots with per-day masks (0=Mon..6=Sun)."""
        cleaned: list[dict[str, Any]] = []
        for idx, item in enumerate(raw_slots[:3]):
            if not isinstance(item, dict):
                continue
            sid = str(item.get("id") or f"slot_{idx + 1}")[:24]
            name = str(item.get("name") or f"Slot {idx + 1}").strip()[:24] or f"Slot {idx + 1}"
            t_obj = parse_time_str(str(item.get("time", "07:30:00")))
            t_str = f"{t_obj.hour:02d}:{t_obj.minute:02d}:00"
            raw_days = item.get("days")
            if isinstance(raw_days, list):
                days = sorted({int(d) for d in raw_days if isinstance(d, (int, float)) and 0 <= int(d) <= 6})
            else:
                days = [0, 1, 2, 3, 4]
            cleaned.append(
                {
                    "id": sid,
                    "name": name,
                    "enabled": bool(item.get("enabled", False)),
                    "time": t_str,
                    "days": days or [0, 1, 2, 3, 4],
                }
            )
        return cleaned

    def read_outdoor_temp(self) -> float | None:
        """Read outdoor temperature from configured weather entity, Kia ambient sensor, or weather.home."""
        cands: list[str] = []
        cfg_w = str(self.data.get("weather_entity") or "").strip()
        if cfg_w:
            cands.append(cfg_w)
        p = self.prefix
        cands.extend(
            [
                f"sensor.{p}_outside_temperature",
                f"sensor.{p}_ambient_temperature",
                "weather.home",
                "weather.forecast_home",
            ]
        )
        for eid in cands:
            st = self.hass.states.get(eid) if self.hass else None
            if st is None or st.state in ("unknown", "unavailable", ""):
                continue
            if eid.startswith("weather."):
                raw_t = st.attributes.get("temperature")
            else:
                raw_t = st.state
            if raw_t is not None:
                try:
                    return float(raw_t)
                except (TypeError, ValueError):
                    continue
        return None

    def _is_holiday_skip(self, target_dt: datetime, slot_days: list[int], now: datetime | None = None) -> bool:
        """Return True when workday_entity reports a holiday for a weekday-only departure slot."""
        wd_ent = str(self.data.get("workday_entity") or "").strip()
        if not wd_ent or not self.hass:
            return False
        # Only skip holidays on weekday schedules (Mon-Fri subset)
        if any(d >= 5 for d in slot_days):
            return False
        st = self.hass.states.get(wd_ent)
        if st is None or st.state in ("unknown", "unavailable", ""):
            return False
        # Only check workday status when target is today (in local time)
        now_dt = now or self._local_now()
        if target_dt.date() == now_dt.date() and st.state == "off":
            return True
        return False

    def _read_calendar_departure(self, now: datetime) -> tuple[datetime, time, str] | None:
        """Read the next timed event within 48h from an optional configured calendar_entity."""
        cal_ent = str(self.data.get("calendar_entity") or "").strip()
        if not cal_ent or not self.hass:
            return None
        st = self.hass.states.get(cal_ent)
        if st is None or not isinstance(st.attributes, dict):
            return None
        if bool(st.attributes.get("all_day", False)):
            return None
        raw_start = str(st.attributes.get("start_time") or "").strip()
        if not raw_start or (" " not in raw_start and "T" not in raw_start):
            return None
        try:
            cal_dt = datetime.fromisoformat(raw_start.replace("Z", "+00:00"))
        except ValueError:
            return None
        if cal_dt.tzinfo is None and now.tzinfo is not None:
            cal_dt = cal_dt.replace(tzinfo=now.tzinfo)
        elif cal_dt.tzinfo is not None and now.tzinfo is None:
            cal_dt = cal_dt.replace(tzinfo=None)
        if now < cal_dt <= now + timedelta(hours=48):
            title = str(st.attributes.get("message") or "Calendar").strip()[:24] or "Calendar"
            return (cal_dt, time(cal_dt.hour, cal_dt.minute, 0), title)
        return None

    def next_departure_slot(self, now: datetime) -> tuple[datetime, time, str] | None:
        """Resolve the nearest upcoming enabled departure slot across multi-slot, calendar & legacy settings."""
        raw_slots = self.data.get("departure_slots")
        slots = self._sanitize_departure_slots(raw_slots) if isinstance(raw_slots, list) else []
        enabled_slots = [s for s in slots if s["enabled"]]

        # Backward compatibility: if no multi-slot schedules are enabled, synthesize slot 0 from legacy settings
        legacy_ready = str(self.data.get("ready_by", "07:30:00"))
        if not enabled_slots:
            legacy_days = [0, 1, 2, 3, 4] if self.data.get("departure_weekdays", True) else [0, 1, 2, 3, 4, 5, 6]
            enabled_slots = [{"id": "commute", "name": "Departure", "enabled": True, "time": legacy_ready, "days": legacy_days}]

        best: tuple[datetime, time, str] | None = None
        for slot in enabled_slots:
            ready_t = parse_time_str(slot["time"])
            days = slot["days"]
            for day_off in range(0, 8):
                cand = (now + timedelta(days=day_off)).replace(
                    hour=ready_t.hour, minute=ready_t.minute, second=0, microsecond=0
                )
                if cand <= now:
                    continue
                if cand.weekday() not in days:
                    continue
                if self._is_holiday_skip(cand, days, now):
                    continue
                if best is None or cand < best[0]:
                    best = (cand, ready_t, slot["name"])
                break

        cal_cand = self._read_calendar_departure(now)
        if cal_cand is not None and (best is None or cal_cand[0] < best[0]):
            best = cal_cand
        return best

    def read_next_departure_summary(self, now: datetime | None = None) -> dict[str, Any]:
        """Return compact UI-friendly summary of the next upcoming scheduled departure."""
        enabled = bool(self.data.get("departure_enabled", False))
        skipped = bool(self.data.get("skip_next_departure", False))
        if not enabled:
            return {"enabled": False, "skipped": skipped, "slot": "", "ready_by": "", "weekday": "", "iso": ""}
        cur = now or self._local_now()
        nxt = self.next_departure_slot(cur)
        if nxt is None:
            return {"enabled": True, "skipped": skipped, "slot": "", "ready_by": "", "weekday": "", "iso": ""}
        ready_dt, ready_t, slot_name = nxt
        return {
            "enabled": True,
            "skipped": skipped,
            "slot": slot_name,
            "ready_by": ready_t.strftime("%H:%M"),
            "weekday": ready_dt.strftime("%a"),
            "iso": ready_dt.isoformat(),
        }

    @callback
    def _handle_minute_tick(self, now: datetime) -> None:
        # Keep KiaParkedDurationSensor live even when parked away or Departure Planner is off
        if str(self.data.get("parked_since") or "") and (now.minute % 5 == 0):
            self.async_notify_listeners()

        if not self.is_at_home():
            return

        if now.minute % 5 == 0 and str(self.data.get("smart_charge_mode", "Off")) != "Off":
            self.hass.async_create_task(self.async_evaluate_smart_charging(now))

        if not self.data.get("departure_enabled", False):
            return

        # Handle 1-tap "Skip Next Departure": probe 1 minute prior so ready_dt == now is still matched
        if bool(self.data.get("skip_next_departure", False)):
            probe = now.replace(second=0, microsecond=0) - timedelta(minutes=1)
            due = self.next_departure_slot(probe)
            if due is not None:
                due_dt = due[0]
                if (
                    now.year == due_dt.year
                    and now.month == due_dt.month
                    and now.day == due_dt.day
                    and now.hour == due_dt.hour
                    and now.minute == due_dt.minute
                ):
                    self.set_value("skip_next_departure", False)
            return

        nxt = self.next_departure_slot(now)
        if nxt is None:
            return
        ready_dt, ready_t, slot_name = nxt

        lead_min = float(self.data.get("departure_lead", 15.0))
        clim_dt = ready_dt - timedelta(minutes=lead_min)

        if (
            now.year == clim_dt.year
            and now.month == clim_dt.month
            and now.day == clim_dt.day
            and now.hour == clim_dt.hour
            and now.minute == clim_dt.minute
        ):
            self.hass.async_create_task(self._run_departure_climate(ready_t, slot_name=slot_name))

        if now.minute % 5 == 0:
            self.hass.async_create_task(self._check_departure_charge(now, ready_dt, ready_t))

    async def _run_departure_climate(self, ready_t: time, *, slot_name: str = "Departure") -> None:
        is_c, lo, hi = self._climate_bounds()
        comfort_mode = str(self.data.get("departure_comfort_mode", "Auto by Weather"))
        applied_preset = ""

        if comfort_mode == "Winter Preset":
            await self.async_apply_comfort_preset("winter")
            applied_preset = "Winter"
        elif comfort_mode == "Summer Preset":
            await self.async_apply_comfort_preset("summer")
            applied_preset = "Summer"
        elif comfort_mode == "Auto by Weather":
            outdoor = self.read_outdoor_temp()
            cold_thresh = 7.0 if is_c else 45.0
            hot_thresh = 27.0 if is_c else 80.0
            if outdoor is not None and outdoor <= cold_thresh:
                await self.async_apply_comfort_preset("winter")
                applied_preset = f"Auto Winter ({round(outdoor)}°)"
            elif outdoor is not None and outdoor >= hot_thresh:
                await self.async_apply_comfort_preset("summer")
                applied_preset = f"Auto Summer ({round(outdoor)}°)"

        if not applied_preset:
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
        mode_note = f" ({applied_preset})" if applied_preset else ""
        await self.async_notify(
            f"{self.vehicle_name} Preconditioning",
            f"{slot_name} preconditioning started{mode_note} for {ready_t.strftime('%H:%M')} departure.",
            tag=f"{self.prefix}_departure_climate",
            actions=[{"action": self._notif_action("STOP_CLIMATE"), "title": "Stop Climate"}],
        )

    async def _check_departure_charge(self, now: datetime, ready_dt: datetime, ready_t: time) -> None:
        if not self.is_plugged_in() or self.is_charging():
            return
        if bool(self.data.get("skip_next_departure", False)):
            return
        if ready_dt <= now:
            ready_dt = ready_dt + timedelta(days=1)
        if self.data.get("departure_weekdays", True) and ready_dt.weekday() >= 5:
            # Respect legacy weekday guard only when no weekend slot is enabled
            slots = self.data.get("departure_slots") or []
            weekend_enabled = any(
                isinstance(s, dict) and s.get("enabled") and any(int(d) >= 5 for d in (s.get("days") or []))
                for s in slots
            )
            if not weekend_enabled:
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
        # Divide by AC wall-to-battery charge efficiency so 99.8 kWh EV9 packs finish on time!
        eff = max(float(self.data.get("charge_efficiency", DEFAULT_CHARGE_EFFICIENCY)), 0.5)
        need_min = ((max(limit - soc, 0.0) / 100.0) * cap / eff) / kw * 60.0
        est_min = max(
            self._float(f"sensor.{p}_ev_battery_charge_remaining_time", 0.0),
            self._float(f"sensor.{p}_charging_time_left", 0.0),
            self._float(f"sensor.{p}_ev_time_to_full_charge", 0.0),
        )
        total_min = max(need_min, est_min) + float(self.data.get("departure_buffer", 15.0))
        start_dt = ready_dt - timedelta(minutes=total_min)
        if start_dt <= now < ready_dt:
            self._last_departure_charge_ts = ts
            await self._async_set_charge_delivery(True)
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
    def _record_api_call(self) -> None:
        """Increment daily Kia Connect API wake/command counter."""
        self.data["api_calls_today"] = int(self.data.get("api_calls_today") or 0) + 1
        self._schedule_save()

    def _set_command_feedback(self, *, status: str = "", error: str = "") -> None:
        self.last_command_status = status
        self.last_command_error = error
        self.last_command_ts = dt_util.utcnow().timestamp()
        self.async_notify_listeners()

    async def async_safe_action(
        self,
        target_action: str,
        target_entity: str,
        action_data: dict[str, Any] | None = None,
    ) -> bool:
        """Execute a vehicle action with bounded retry for idempotent calls and live status feedback."""
        domain, _, service = target_action.partition(".")
        if not service:
            return False
        label = self._label_for_action(target_action, target_entity)
        if label:
            self.set_pending_action(label)
        payload = {"entity_id": target_entity, **(action_data or {})}
        # Never retry button presses (horn/flash/force_update) to avoid double-triggering
        idempotent = domain != "button"
        max_attempts = 2 if idempotent else 1
        last_err: Exception | None = None
        for attempt in range(1, max_attempts + 1):
            try:
                await asyncio.wait_for(
                    self.hass.services.async_call(domain, service, payload, blocking=True),
                    timeout=12.0,
                )
                self._record_api_call()
                done_lbl = label.rstrip("…").strip() if label else f"{domain}.{service}"
                if domain in ("number", "select") and self.pending_action:
                    self.set_pending_action("")
                self._set_command_feedback(status=f"{done_lbl} sent", error="")
                return True
            except Exception as err:
                last_err = err
                _LOGGER.warning(
                    "safe_action %s on %s attempt %d/%d failed: %s",
                    target_action,
                    target_entity,
                    attempt,
                    max_attempts,
                    err,
                )
                if attempt < max_attempts:
                    await asyncio.sleep(1.5)
        self.set_pending_action("")
        self._set_command_feedback(
            status="",
            error=f"{label.rstrip('…') or target_action} failed: {last_err}",
        )
        return False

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

    def wake_guard_block_reason(self, now_ts: float | None = None) -> str:
        """Return a human-readable block reason if 12V-Safe Wake Guard should suppress a force refresh."""
        if not bool(self.data.get("wake_guard_enabled", True)):
            return ""
        aux = self._float(f"sensor.{self.prefix}_car_battery_level", -1.0)
        low_thresh = float(self.data.get("low_12v_threshold", DEFAULT_LOW_12V))
        if aux > 0 and aux < low_thresh:
            return f"12V Wake Guard active ({int(round(aux))}% < {int(round(low_thresh))}% floor)"
        ts = now_ts if now_ts is not None else dt_util.utcnow().timestamp()
        cooldown = max(0, int(self.data.get("wake_cooldown_sec", DEFAULT_WAKE_COOLDOWN_SEC)))
        last_w = float(self.data.get("last_wake_ts") or 0.0)
        if cooldown > 0 and last_w > 0 and (ts - last_w) < cooldown:
            rem = int(round(cooldown - (ts - last_w)))
            return f"Wake cooldown ({rem}s remaining)"
        return ""

    async def async_refresh_vehicle(self, *, force: bool = False) -> bool:
        """Force-refresh vehicle telemetry from Kia Connect with 12V-Safe Wake Guard & daily counter."""
        now_ts = dt_util.utcnow().timestamp()
        if not force:
            reason = self.wake_guard_block_reason(now_ts)
            if reason:
                _LOGGER.info("Suppressing refresh for %s: %s", self.prefix, reason)
                self._set_command_feedback(status="", error=reason)
                return False

        btn = f"button.{self.prefix}_force_update"
        sync_ent = f"sensor.{self.prefix}_last_updated_at"
        if self.hass.states.get(sync_ent) is None:
            sync_ent = f"sensor.{self.prefix}_data_last_updated_at"
        before_sync = self._state(sync_ent)
        self.set_pending_action("Refreshing…", phase="sent")
        self.data["last_wake_ts"] = now_ts
        self._record_api_call()
        try:
            if self.hass.states.get(btn) is not None:
                await self.hass.services.async_call("button", "press", {"entity_id": btn}, blocking=False)
                self._set_command_feedback(status="Vehicle refresh requested", error="")
                self._schedule_adaptive_verify(watch_entity=sync_ent, before_state=before_sync)
                return True
            if self.hass.services.has_service("kia_uvo", "force_update"):
                dev_id = self.get_kia_device_id()
                data = {"device_id": dev_id} if dev_id else {}
                await self.hass.services.async_call("kia_uvo", "force_update", data, blocking=False)
                self._set_command_feedback(status="Vehicle refresh requested", error="")
                self._schedule_adaptive_verify(watch_entity=sync_ent, before_state=before_sync)
                return True
        except Exception as err:
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Refresh failed: {err}")
            return False
        self.set_pending_action("")
        self._set_command_feedback(status="", error="No Kia refresh button or service available")
        return False

    async def async_set_v2l_limit(self, limit_pct: int) -> bool:
        """Set E-GMP V2L minimum HV battery discharge floor (20%–80%)."""
        v2l = self.read_v2l_status()
        clamped = max(int(v2l["min_pct"]), min(int(v2l["max_pct"]), int(round(limit_pct))))
        ent = str(v2l.get("limit_entity") or "")
        if ent:
            return await self.async_safe_action("number.set_value", ent, {"value": clamped})
        if self.hass.services.has_service("kia_uvo", "set_v2l_limit"):
            dev_id = self.get_kia_device_id()
            payload: dict[str, Any] = {"limit": clamped}
            if dev_id:
                payload["device_id"] = dev_id
            self.set_pending_action(f"V2L Floor {clamped}%…")
            try:
                await self.hass.services.async_call("kia_uvo", "set_v2l_limit", payload, blocking=True)
                self._record_api_call()
                self.set_pending_action("")
                self._set_command_feedback(status=f"V2L floor set to {clamped}%", error="")
                return True
            except Exception as err:
                self.set_pending_action("")
                self._set_command_feedback(status="", error=f"V2L limit failed: {err}")
        return False

    def _climate_bounds(self) -> tuple[bool, int, int]:
        """Detect Celsius vs Fahrenheit from HA Core unit config, climate attributes, or min_temp."""
        is_c = False
        ha_cfg = getattr(self.hass, "config", None)
        ha_units = getattr(ha_cfg, "units", None)
        ha_temp_unit = getattr(ha_units, "temperature_unit", None)
        if ha_temp_unit is not None:
            is_c = str(ha_temp_unit) == "°C"
        else:
            clim = self.hass.states.get(f"climate.{self.prefix}_climate_control")
            if clim is not None:
                if clim.attributes.get("temperature_unit") == "°C":
                    is_c = True
                else:
                    try:
                        mt = float(clim.attributes.get("min_temp", 60))
                        if mt < 40.0:
                            is_c = True
                    except (TypeError, ValueError):
                        pass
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
        watch = f"binary_sensor.{p}_hvac"
        before = self._state(watch)
        self.set_pending_action(f"Starting Climate ({temp}°)…", phase="sent")

        try:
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
                self._record_api_call()
                self._set_command_feedback(status=f"Climate {temp}° dispatched", error="")
                self._schedule_adaptive_verify(watch, before)
                return

            dev_id = self.get_kia_device_id()
            if dev_id and self.hass.services.has_service("kia_uvo", "start_climate"):
                await self.hass.services.async_call(
                    "kia_uvo",
                    "start_climate",
                    {"device_id": dev_id, "climate": True, "temperature": temp},
                    blocking=False,
                )
                self._record_api_call()
                self._set_command_feedback(status=f"Climate {temp}° dispatched", error="")
                self._schedule_adaptive_verify(watch, before)
                return

            target_sw = f"switch.{p}_climate"
            if self.hass.states.get(target_sw) is not None:
                await self.hass.services.async_call("switch", "turn_on", {"entity_id": target_sw}, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status=f"Climate {temp}° dispatched", error="")
                self._schedule_adaptive_verify(watch, before)
                return
            self.set_pending_action("")
            self._set_command_feedback(status="", error="No Kia climate service available")
        except Exception as err:
            _LOGGER.warning("hybrid_climate_start failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Climate start failed: {err}")

    async def async_hybrid_climate_stop(self) -> None:
        """Stop cabin climate cleanly across ha_kia_hyundai and kia_uvo."""
        p = self.prefix
        watch = f"binary_sensor.{p}_hvac"
        before = self._state(watch)
        self.set_pending_action("Stopping Climate…", phase="sent")
        if self._pet_renew_timer is not None:
            self._pet_renew_timer()
            self._pet_renew_timer = None
        if self.data.get("cabin_mode") == "Pet / Keep":
            self.data["cabin_mode"] = "Standard"
            self._schedule_save()
        try:
            stop_btn = f"button.{p}_remote_stop"
            if self.hass.states.get(stop_btn) is not None and self._is_on(f"binary_sensor.{p}_hvac"):
                await self.hass.services.async_call("button", "press", {"entity_id": stop_btn}, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status="Climate stop sent", error="")
                self._schedule_adaptive_verify(watch, before)
                return
            target_sw = f"switch.{p}_climate"
            if self.hass.states.get(target_sw) is not None:
                await self.hass.services.async_call("switch", "turn_off", {"entity_id": target_sw}, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status="Climate stop sent", error="")
                self._schedule_adaptive_verify(watch, before)
                return
            self.set_pending_action("")
            self._set_command_feedback(status="", error="No climate stop entity found")
        except Exception as err:
            _LOGGER.warning("hybrid_climate_stop failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Climate stop failed: {err}")

    async def async_toggle_defrost(self) -> None:
        """Universal defrost toggle across trims with or without switch.<p>_defrost."""
        p = self.prefix
        defrost_on = self._is_on(f"binary_sensor.{p}_defrost") or self._is_on(f"binary_sensor.{p}_defroster")
        self.set_pending_action("Defrost Off…" if defrost_on else "Defrost On…", phase="sent")
        try:
            sw = f"switch.{p}_defrost"
            if self._state(sw) is not None:
                await self.hass.services.async_call(
                    "switch", "turn_off" if defrost_on else "turn_on", {"entity_id": sw}, blocking=False
                )
                self._record_api_call()
                self._set_command_feedback(status="Defrost Off sent" if defrost_on else "Defrost On sent", error="")
                self._schedule_adaptive_verify(f"binary_sensor.{p}_defrost")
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
                dev_id = self.get_kia_device_id()
                payload: dict[str, Any] = {"climate": True, "temperature": temp, "defrost": True, "heating": "4"}
                if dev_id:
                    payload["device_id"] = dev_id
                await self.hass.services.async_call(
                    "kia_uvo",
                    "start_climate",
                    payload,
                    blocking=False,
                )
                self._record_api_call()
                self._set_command_feedback(status="Defrost On sent", error="")
                self._schedule_adaptive_verify(f"binary_sensor.{p}_defrost")
        except Exception as err:
            _LOGGER.warning("toggle_defrost failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Defrost failed: {err}")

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
        self.set_pending_action("Closing Port…" if is_close else "Opening Port…", phase="sent")
        svc = "close_charge_port" if is_close else "open_charge_port"
        dev_id = self.get_kia_device_id()
        data = {"device_id": dev_id} if dev_id else {}
        try:
            if self.hass.services.has_service("kia_uvo", svc):
                await self.hass.services.async_call("kia_uvo", svc, data, blocking=False)
                self._record_api_call()
                self._set_command_feedback(
                    status="Port close sent" if is_close else "Port open sent", error=""
                )
                self._schedule_adaptive_verify(f"binary_sensor.{self.prefix}_charge_port_door")
                return
            self.set_pending_action("")
            self._set_command_feedback(status="", error="Charge port service unavailable")
        except Exception as err:
            _LOGGER.warning("charge_port_action failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Charge port failed: {err}")

    async def async_set_charge_current(self, level: str) -> None:
        """Set vehicle AC charging current throttle (1=100%, 2=90%, 3=60%)."""
        lvl = str(level).strip()
        lbl = {"1": "100%", "2": "90%", "3": "60%", "100%": "100%", "90%": "90%", "60%": "60%"}.get(lvl, "100%")
        api_lvl = {"100%": "1", "90%": "2", "60%": "3"}[lbl]
        self.set_value("ac_current_level", lbl)
        self.set_pending_action(f"AC Current {lbl}…", phase="sent")
        dev_id = self.get_kia_device_id()
        data: dict[str, Any] = {"level": api_lvl}
        if dev_id:
            data["device_id"] = dev_id
        try:
            if self.hass.services.has_service("kia_uvo", "set_charging_current"):
                await self.hass.services.async_call("kia_uvo", "set_charging_current", data, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status=f"AC current set to {lbl}", error="")
                self.set_pending_action("")
        except Exception as err:
            _LOGGER.warning("set_charge_current failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"AC current failed: {err}")

    async def async_set_charge_limit(
        self,
        limit_pct: int,
        *,
        mode: str = "ac",
        just_tonight: bool = False,
    ) -> bool:
        """Set AC or DC charge limit in a single debounced call with optional auto-reset 'Just Tonight' boost."""
        p = self.prefix
        clamped = max(50, min(100, int(round(float(limit_pct) / 10.0) * 10)))
        is_dc = str(mode or "ac").strip().lower() == "dc"
        ent = f"number.{p}_dc_charging_limit" if is_dc else f"number.{p}_ac_charging_limit"
        if not is_dc and just_tonight:
            cur_ac = self._float(ent, 80.0)
            if not bool(self.data.get("one_shot_100")):
                self.data["one_shot_saved_limit"] = cur_ac if 50.0 <= cur_ac < float(clamped) else 80.0
            self.data["one_shot_100"] = True
            self._schedule_save()
        elif not is_dc and clamped <= 80 and bool(self.data.get("one_shot_100")):
            self.data["one_shot_100"] = False
            self._schedule_save()

        self.set_pending_action(f"Setting Limit {clamped}%…", phase="sent")
        try:
            await self.hass.services.async_call(
                "number",
                "set_value",
                {"entity_id": ent, "value": clamped},
                blocking=False,
            )
            self._record_api_call()
            self.set_pending_action("")
            suffix = " (Tonight Only)" if (just_tonight and not is_dc) else ""
            self._set_command_feedback(status=f"Charge limit set to {clamped}%{suffix}", error="")
            self.async_notify_listeners()
            return True
        except Exception as err:
            _LOGGER.warning("set_charge_limit failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Charge limit failed: {err}")
            return False

    async def async_set_evse_amps(self, amps: int) -> bool:
        """Zero-wake local wallbox amp adjustment written directly to evse_amp_entity (<100ms, 0 Kia wakes)."""
        amp_ent = str(self.data.get("evse_amp_entity") or "").strip()
        if not amp_ent or self.hass.states.get(amp_ent) is None:
            self._set_command_feedback(status="", error="No local EVSE amp entity linked")
            return False
        st = self.hass.states.get(amp_ent)
        lo = 6
        hi = 48
        if st and isinstance(st.attributes, dict):
            try:
                lo = int(float(st.attributes.get("min", lo)))
                hi = int(float(st.attributes.get("max", hi)))
            except (TypeError, ValueError):
                pass
        clamped = max(lo, min(hi, int(round(float(amps)))))
        try:
            await self.hass.services.async_call(
                "number",
                "set_value",
                {"entity_id": amp_ent, "value": clamped},
                blocking=False,
            )
            self._set_command_feedback(status=f"Home charger set to {clamped}A (zero wake)", error="")
            return True
        except Exception as err:
            _LOGGER.warning("set_evse_amps failed: %s", err)
            self._set_command_feedback(status="", error=f"Charger amp change failed: {err}")
            return False

    async def async_leave_in_minutes(self, minutes: int) -> dict[str, Any]:
        """Arm or cancel spontaneous 'Leave in 15/30/45 min' trip readiness (top-off + timed preconditioning)."""
        mins = int(minutes)
        if self._adhoc_timer is not None:
            self._adhoc_timer()
            self._adhoc_timer = None
        if mins <= 0:
            self.data["adhoc_leave_at"] = ""
            self.data["adhoc_leave_minutes"] = 0
            self._schedule_save()
            self._set_command_feedback(status="Spontaneous departure cancelled", error="")
            self.async_notify_listeners()
            return {"armed": False, "minutes": 0, "leave_at": ""}

        clamped = max(5, min(120, mins))
        leave_dt = self._local_now() + timedelta(minutes=clamped)
        leave_iso = leave_dt.isoformat()
        self.data["adhoc_leave_at"] = leave_iso
        self.data["adhoc_leave_minutes"] = clamped
        self._schedule_save()

        # If plugged in and below AC limit, start topping off immediately
        p = self.prefix
        plugged = self._is_on(f"binary_sensor.{p}_ev_battery_plug")
        charging = self._is_on(f"binary_sensor.{p}_ev_battery_charge")
        soc = self._float(f"sensor.{p}_ev_battery_level", 0.0)
        ac_lim = self._float(f"number.{p}_ac_charging_limit", 80.0)
        if plugged and not charging and soc < ac_lim:
            chg_sw = f"switch.{p}_ev_charging"
            if self.hass.states.get(chg_sw) is not None:
                try:
                    await self.hass.services.async_call("switch", "turn_on", {"entity_id": chg_sw}, blocking=False)
                except Exception:
                    pass

        # Precondition immediately if <= 15m, otherwise schedule 12m before departure
        delay_s = 0 if clamped <= 15 else max(60, (clamped - 12) * 60)
        if delay_s == 0:
            await self.async_hybrid_climate_start()
        else:

            async def _fire_adhoc_climate(_now: Any) -> None:
                self._adhoc_timer = None
                self.data["adhoc_leave_at"] = ""
                self.data["adhoc_leave_minutes"] = 0
                self._schedule_save()
                await self.async_hybrid_climate_start()

            self._adhoc_timer = async_call_later(self.hass, float(delay_s), _fire_adhoc_climate)

        self._set_command_feedback(
            status=f"Armed: ready in {clamped} min ({leave_dt.strftime('%I:%M %p').lstrip('0')})",
            error="",
        )
        self.async_notify_listeners()
        return {"armed": True, "minutes": clamped, "leave_at": leave_iso}

    async def async_set_cabin_mode(self, mode: str) -> str:
        """Switch between Standard, Pet / Keep (auto-renewing climate), and Camp / V2L modes."""
        clean = str(mode or "Standard").strip()
        if clean not in CABIN_MODES:
            clean = "Standard"
        if self._pet_renew_timer is not None:
            self._pet_renew_timer()
            self._pet_renew_timer = None

        self.data["cabin_mode"] = clean
        self._schedule_save()

        if clean == "Pet / Keep":
            await self.async_hybrid_climate_start()

            def _schedule_next_renew() -> None:
                async def _renew(_now: Any) -> None:
                    self._pet_renew_timer = None
                    if self.data.get("cabin_mode") != "Pet / Keep":
                        return
                    await self.async_hybrid_climate_start()
                    _schedule_next_renew()

                self._pet_renew_timer = async_call_later(self.hass, 540.0, _renew)

            _schedule_next_renew()
            self._set_command_feedback(status="Pet / Keep active (auto-renews every 9m)", error="")
        elif clean == "Camp / V2L":
            v2l = self.read_v2l_status()
            floor = v2l.get("limit_pct", 20)
            self._set_command_feedback(status=f"Camp / V2L active (reserve floor {floor}%)", error="")
        else:
            self._set_command_feedback(status="Cabin mode: Standard", error="")

        self.async_notify_listeners()
        return clean

    async def async_trigger_custom_dock(self, entity_id: str = "") -> bool:
        """Safely toggle or activate a user-bound Home Assistant entity from Dock Slot 4."""
        eid = str(entity_id or self.data.get("dock_custom_entity") or "").strip()
        if not eid or "." not in eid:
            self._set_command_feedback(status="", error="No custom dock entity configured")
            return False
        domain = eid.split(".", 1)[0]
        service_map = {
            "cover": "toggle",
            "switch": "toggle",
            "light": "toggle",
            "input_boolean": "toggle",
            "fan": "toggle",
            "button": "press",
            "script": "turn_on",
            "scene": "turn_on",
        }
        try:
            if domain == "lock":
                svc = "unlock" if self._state(eid) == "locked" else "lock"
                await self.hass.services.async_call("lock", svc, {"entity_id": eid}, blocking=False)
                self._set_command_feedback(status=f"{eid} {svc}ed", error="")
                return True
            svc = service_map.get(domain)
            if not svc:
                self._set_command_feedback(status="", error=f"Unsupported custom dock domain: {domain}")
                return False
            await self.hass.services.async_call(domain, svc, {"entity_id": eid}, blocking=False)
            lbl = str(self.data.get("dock_custom_label") or eid)
            self._set_command_feedback(status=f"{lbl} triggered", error="")
            return True
        except Exception as err:
            _LOGGER.warning("trigger_custom_dock %s failed: %s", eid, err)
            self._set_command_feedback(status="", error=f"Dock action failed: {err}")
            return False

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
        self.set_pending_action(f"{verb} {tgt_lbl}…", phase="sent")
        if self.hass.services.has_service("kia_uvo", "set_windows"):
            try:
                await self.hass.services.async_call("kia_uvo", "set_windows", payload, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status=f"{verb} {tgt_lbl} sent", error="")
                self._schedule_adaptive_verify()
            except Exception as err:
                _LOGGER.warning("set_windows_action failed (region may not support remote windows): %s", err)
                self.set_pending_action("")
                self._set_command_feedback(status="", error=f"Window command failed: {err}")
        else:
            self.set_pending_action("")
            self._set_command_feedback(status="", error="Remote window control unavailable")

    def shift_off_peak_time(self, boundary: str, minutes: int) -> str:
        """Shift off_peak_start or off_peak_end by +/- minutes and return new HH:MM:SS."""
        key = "off_peak_start" if boundary.lower() in ("start", "off_peak_start") else "off_peak_end"
        updated = shift_time_str(str(self.data.get(key, "00:00:00")), minutes)
        self.set_value(key, updated)
        return updated

    async def async_apply_off_peak_schedule(self, mode_option: str | None = None) -> None:
        """Push off-peak TOU charging mode and start/end window to vehicle via Kia UVO (or local scheduler)."""
        if mode_option:
            self.set_value("off_peak_mode", mode_option)
        ui_mode = str(self.data.get("off_peak_mode", "Off"))
        caps = self.read_regional_capabilities()
        cloud_ok = self.hass.services.has_service("kia_uvo", "set_off_peak_charging") and bool(
            caps.get("off_peak", False)
        )
        if not cloud_ok:
            # Region lacks cloud TOU API (e.g. USA) — delegate transparently to local Smart Charging engine
            self.set_value("smart_charge_mode", "Off-Peak Window" if ui_mode != "Off" else "Off")
            await self.async_evaluate_smart_charging()
            self._set_command_feedback(
                status="Local Off-Peak schedule active" if ui_mode != "Off" else "Local Off-Peak disabled",
                error="",
            )
            return
        api_mode = "time" if ui_mode == "Off-Peak Only" else ("target" if ui_mode == "Prefer Off-Peak" else "off")
        payload: dict[str, Any] = {"mode": api_mode}
        if api_mode != "off":
            payload["off_peak_start_time"] = str(self.data.get("off_peak_start", "00:00:00"))
            payload["off_peak_end_time"] = str(self.data.get("off_peak_end", "06:00:00"))
        dev_id = self.get_kia_device_id()
        if dev_id:
            payload["device_id"] = dev_id
        self.set_pending_action("Disabling Off-Peak…" if api_mode == "off" else "Setting Off-Peak…", phase="sent")
        try:
            if self.hass.services.has_service("kia_uvo", "set_off_peak_charging"):
                await self.hass.services.async_call("kia_uvo", "set_off_peak_charging", payload, blocking=False)
                self._record_api_call()
                self._set_command_feedback(status=f"Off-Peak schedule: {ui_mode}", error="")
                self.set_pending_action("")
        except Exception as err:
            _LOGGER.warning("apply_off_peak_schedule failed: %s", err)
            self.set_pending_action("")
            self._set_command_feedback(status="", error=f"Off-Peak schedule failed: {err}")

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
        smart_changed = False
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
            ("tariff_max_price", 0.0, 3.0),
            ("solar_min_kw", 0.5, 11.0),
            ("wake_cooldown_sec", 0.0, 3600.0),
            ("ice_mpg", 8.0, 80.0),
            ("gas_price", 0.5, 15.0),
        ):
            if key in updates and updates[key] is not None:
                try:
                    num = float(updates[key])
                    self.data[key] = int(round(max(lo, min(hi, num)))) if key == "wake_cooldown_sec" else max(lo, min(hi, num))
                    if key in ("tariff_max_price", "solar_min_kw"):
                        smart_changed = True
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
        for ent_key in (
            "evse_power_entity",
            "evse_energy_entity",
            "evse_status_entity",
            "evse_cost_entity",
            "evse_control_entity",
            "evse_amp_entity",
            "tariff_entity",
            "solar_surplus_entity",
            "weather_entity",
            "workday_entity",
            "calendar_entity",
            "gas_price_entity",
            "dock_custom_entity",
        ):
            if ent_key in updates and updates[ent_key] is not None:
                val = str(updates[ent_key]).strip()[:120]
                if val != str(self.data.get(ent_key, "")):
                    evse_changed = True
                self.data[ent_key] = val
                changed = True
        if "dock_custom_label" in updates and updates["dock_custom_label"] is not None:
            lbl = str(updates["dock_custom_label"]).strip()
            if lbl:
                self.data["dock_custom_label"] = lbl[:20]
                changed = True
        if "dock_slots" in updates and isinstance(updates["dock_slots"], list):
            cleaned_dock = [
                str(s).strip().lower()
                for s in updates["dock_slots"][:4]
                if str(s).strip().lower() in ALLOWED_DOCK_BUILTIN_SLOTS
            ]
            if len(cleaned_dock) == 4:
                self.data["dock_slots"] = cleaned_dock
                changed = True
        for bool_key in ("wake_guard_enabled", "skip_next_departure", "human_mode", "welcome_dismissed"):
            if bool_key in updates and updates[bool_key] is not None:
                self.data[bool_key] = bool(updates[bool_key])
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
        if "smart_charge_mode" in updates and updates["smart_charge_mode"] is not None:
            scm = str(updates["smart_charge_mode"]).strip()
            if scm in SMART_CHARGE_MODES:
                self.data["smart_charge_mode"] = scm
                if scm == "Off":
                    self.data["smart_charge_hold"] = False
                    self.data["smart_charge_status"] = "Idle"
                smart_changed = True
                changed = True
        if "departure_comfort_mode" in updates and updates["departure_comfort_mode"] is not None:
            dcm = str(updates["departure_comfort_mode"]).strip()
            if dcm in DEPARTURE_COMFORT_MODES:
                self.data["departure_comfort_mode"] = dcm
                changed = True
        if "cabin_mode" in updates and updates["cabin_mode"] is not None:
            cm = str(updates["cabin_mode"]).strip()
            if cm in CABIN_MODES:
                self.data["cabin_mode"] = cm
                changed = True
        if "departure_slots" in updates and isinstance(updates["departure_slots"], list):
            cleaned_slots = self._sanitize_departure_slots(updates["departure_slots"])
            if cleaned_slots:
                self.data["departure_slots"] = cleaned_slots
                # Sync primary ready_by to first enabled slot for backward compatibility
                first_on = next((s for s in cleaned_slots if s["enabled"]), cleaned_slots[0])
                self.data["ready_by"] = first_on["time"]
                changed = True
        if evse_changed and self._unsubs:
            self._reattach_listeners()
        if smart_changed and self.hass and hasattr(self.hass, "async_create_task"):
            try:
                asyncio.get_running_loop()
                self.hass.async_create_task(self.async_evaluate_smart_charging())
            except RuntimeError:
                pass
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
            "smart_charge_mode": self.data.get("smart_charge_mode", "Off"),
            "departure_comfort_mode": self.data.get("departure_comfort_mode", "Auto by Weather"),
            "wake_guard_enabled": bool(self.data.get("wake_guard_enabled", True)),
            "human_mode": bool(self.data.get("human_mode", True)),
            "welcome_dismissed": bool(self.data.get("welcome_dismissed", False)),
            "dock_slots": list(self.data.get("dock_slots") or DEFAULT_DOCK_SLOTS),
            "dock_custom_entity": str(self.data.get("dock_custom_entity") or ""),
            "dock_custom_label": str(self.data.get("dock_custom_label") or "Garage"),
            "ice_mpg": float(self.data.get("ice_mpg", DEFAULT_ICE_MPG)),
            "gas_price": float(self.data.get("gas_price", DEFAULT_GAS_PRICE)),
            "cabin_mode": str(self.data.get("cabin_mode") or "Standard"),
        }

    def auto_detect_evse(self) -> dict[str, Any] | None:
        """Scan HA sensors for a supported smart EVSE and apply detected settings live."""
        found = detect_evse_hardware(self.hass)
        if found:
            self.update_config(found)
        return found
