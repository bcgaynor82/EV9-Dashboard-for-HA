"""Pure-Python unit tests for Kia EV Cockpit v4 Milestone 1 backend."""

from __future__ import annotations

import asyncio
from datetime import datetime, time, timezone
import sys
import types
from typing import Any
import pytest


def _install_ha_stubs() -> None:
    """Install lightweight Home Assistant stubs so integration code runs without HA core."""
    if "homeassistant" in sys.modules:
        return

    def _pkg(name: str) -> types.ModuleType:
        mod = types.ModuleType(name)
        mod.__path__ = []  # type: ignore[attr-defined]
        sys.modules[name] = mod
        return mod

    _pkg("homeassistant")
    _pkg("homeassistant.components")
    _pkg("homeassistant.helpers")
    _pkg("homeassistant.util")

    # homeassistant.const
    const_mod = types.ModuleType("homeassistant.const")
    const_mod.PERCENTAGE = "%"  # type: ignore[attr-defined]

    class UnitOfEnergy:
        KILO_WATT_HOUR = "kWh"

    class UnitOfPower:
        KILO_WATT = "kW"

    class UnitOfTime:
        MINUTES = "min"

    const_mod.UnitOfEnergy = UnitOfEnergy  # type: ignore[attr-defined]
    const_mod.UnitOfPower = UnitOfPower  # type: ignore[attr-defined]
    const_mod.UnitOfTime = UnitOfTime  # type: ignore[attr-defined]
    sys.modules["homeassistant.const"] = const_mod

    # homeassistant.core
    core_mod = types.ModuleType("homeassistant.core")
    core_mod.CALLBACK_TYPE = Any  # type: ignore[attr-defined]
    core_mod.HomeAssistant = Any  # type: ignore[attr-defined]
    core_mod.ServiceCall = Any  # type: ignore[attr-defined]
    core_mod.Event = Any  # type: ignore[attr-defined]
    core_mod.callback = lambda fn: fn  # type: ignore[attr-defined]
    sys.modules["homeassistant.core"] = core_mod

    # homeassistant.config_entries
    ce_mod = types.ModuleType("homeassistant.config_entries")
    ce_mod.ConfigEntry = Any  # type: ignore[attr-defined]
    sys.modules["homeassistant.config_entries"] = ce_mod

    # homeassistant.helpers.device_registry
    dr_mod = types.ModuleType("homeassistant.helpers.device_registry")
    dr_mod.DeviceInfo = dict  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.device_registry"] = dr_mod

    # homeassistant.helpers.entity & entity_platform
    ent_mod = types.ModuleType("homeassistant.helpers.entity")

    class Entity:
        async def async_added_to_hass(self) -> None:
            return None

        async def async_will_remove_from_hass(self) -> None:
            return None

        def async_write_ha_state(self) -> None:
            return None

    ent_mod.Entity = Entity  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.entity"] = ent_mod

    ep_mod = types.ModuleType("homeassistant.helpers.entity_platform")
    ep_mod.AddEntitiesCallback = Any  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.entity_platform"] = ep_mod

    # homeassistant.helpers.event
    ev_mod = types.ModuleType("homeassistant.helpers.event")
    ev_mod._scheduled_timers = []  # type: ignore[attr-defined]

    def async_call_later(hass: Any, delay: float, action: Any) -> Any:
        entry = {"delay": delay, "action": action, "cancelled": False}
        ev_mod._scheduled_timers.append(entry)  # type: ignore[attr-defined]

        def _cancel() -> None:
            entry["cancelled"] = True

        return _cancel

    ev_mod.async_call_later = async_call_later  # type: ignore[attr-defined]
    ev_mod.async_track_state_change_event = lambda hass, ents, cb: (lambda: None)  # type: ignore[attr-defined]
    ev_mod.async_track_time_change = lambda hass, cb, **kw: (lambda: None)  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.event"] = ev_mod

    # homeassistant.helpers.storage
    st_mod = types.ModuleType("homeassistant.helpers.storage")

    class Store:
        def __init__(self, hass: Any, version: int, key: str) -> None:
            self.key = key
            self.saved: dict[str, Any] | None = None

        async def async_load(self) -> dict[str, Any] | None:
            return self.saved

        async def async_save(self, data: dict[str, Any]) -> None:
            self.saved = dict(data)

        def async_delay_save(self, data_func: Any, delay: float) -> None:
            self.saved = dict(data_func())

        def __class_getitem__(cls, item: Any) -> Any:
            return cls

    st_mod.Store = Store  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.storage"] = st_mod

    # homeassistant.util.dt
    dt_mod = types.ModuleType("homeassistant.util.dt")
    dt_mod.utcnow = lambda: datetime(2026, 12, 28, 12, 0, 0, tzinfo=timezone.utc)  # type: ignore[attr-defined]
    sys.modules["homeassistant.util.dt"] = dt_mod

    # homeassistant.components.* entity bases
    sensor_mod = types.ModuleType("homeassistant.components.sensor")
    sensor_mod.SensorEntity = Entity  # type: ignore[attr-defined]

    class SensorDeviceClass:
        ENERGY = "energy"
        POWER = "power"

    class SensorStateClass:
        MEASUREMENT = "measurement"
        TOTAL = "total"
        TOTAL_INCREASING = "total_increasing"

    sensor_mod.SensorDeviceClass = SensorDeviceClass  # type: ignore[attr-defined]
    sensor_mod.SensorStateClass = SensorStateClass  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.sensor"] = sensor_mod

    bs_mod = types.ModuleType("homeassistant.components.binary_sensor")
    bs_mod.BinarySensorEntity = Entity  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.binary_sensor"] = bs_mod

    sw_mod = types.ModuleType("homeassistant.components.switch")
    sw_mod.SwitchEntity = Entity  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.switch"] = sw_mod

    num_mod = types.ModuleType("homeassistant.components.number")
    num_mod.NumberEntity = Entity  # type: ignore[attr-defined]

    class NumberMode:
        BOX = "box"
        SLIDER = "slider"

    num_mod.NumberMode = NumberMode  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.number"] = num_mod

    sel_mod = types.ModuleType("homeassistant.components.select")
    sel_mod.SelectEntity = Entity  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.select"] = sel_mod

    tm_mod = types.ModuleType("homeassistant.components.time")
    tm_mod.TimeEntity = Entity  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.time"] = tm_mod

    # frontend / http / config_validation (for __init__.py if imported)
    fe_mod = types.ModuleType("homeassistant.components.frontend")
    fe_mod.add_extra_js_url = lambda hass, url: None  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.frontend"] = fe_mod

    http_mod = types.ModuleType("homeassistant.components.http")
    http_mod.StaticPathConfig = lambda *a, **kw: (a, kw)  # type: ignore[attr-defined]
    sys.modules["homeassistant.components.http"] = http_mod

    cv_mod = types.ModuleType("homeassistant.helpers.config_validation")
    cv_mod.config_entry_only_config_schema = lambda domain: {}  # type: ignore[attr-defined]
    sys.modules["homeassistant.helpers.config_validation"] = cv_mod


_install_ha_stubs()

from custom_components.kia_ev_cockpit import (  # noqa: E402
    binary_sensor,
    number,
    select,
    sensor,
    switch,
    time as time_platform,
)
from custom_components.kia_ev_cockpit.const import (  # noqa: E402
    CONF_BATTERY_KWH,
    CONF_DC_RATE,
    CONF_ELECTRICITY_RATE,
    CONF_EVSE_ENABLED,
    CONF_EVSE_PREFIX,
    CONF_EVSE_PRESET,
    CONF_KIA_PREFIX,
    CONF_NOTIFY_SERVICE,
    CONF_VEHICLE_NAME,
    DOMAIN,
    NOTIF_ACTION_LOCK,
    NOTIF_ACTION_REFRESH,
    NOTIF_ACTION_START_CHARGE,
    NOTIF_ACTION_STOP_CLIMATE,
)
from custom_components.kia_ev_cockpit.coordinator import (  # noqa: E402
    KiaCockpitManager,
    parse_time_str,
    shift_time_str,
)


class FakeState:
    def __init__(self, state: str, attributes: dict[str, Any] | None = None) -> None:
        self.state = state
        self.attributes = attributes or {}


class FakeStates:
    def __init__(self) -> None:
        self._store: dict[str, FakeState] = {}

    def set(self, entity_id: str, state: str, attributes: dict[str, Any] | None = None) -> None:
        self._store[entity_id] = FakeState(state, attributes)

    def get(self, entity_id: str) -> FakeState | None:
        return self._store.get(entity_id)


class FakeServices:
    def __init__(self, available: set[tuple[str, str]] | None = None) -> None:
        self.calls: list[tuple[str, str, dict[str, Any]]] = []
        self._available = available or set()

    def has_service(self, domain: str, service: str) -> bool:
        return (domain, service) in self._available

    async def async_call(
        self, domain: str, service: str, data: dict[str, Any] | None = None, blocking: bool = False
    ) -> None:
        self.calls.append((domain, service, dict(data or {})))


class FakeBus:
    def __init__(self) -> None:
        self.listeners: dict[str, list[Any]] = {}

    def async_listen(self, event_type: str, cb: Any) -> Any:
        self.listeners.setdefault(event_type, []).append(cb)
        return lambda: None


class FakeHass:
    def __init__(self, available_services: set[tuple[str, str]] | None = None) -> None:
        self.states = FakeStates()
        self.services = FakeServices(available_services)
        self.bus = FakeBus()
        self.data: dict[str, Any] = {}
        self.tasks: list[Any] = []

    def async_create_task(self, coro: Any) -> Any:
        task = asyncio.ensure_future(coro)
        self.tasks.append(task)
        return task


class FakeConfigEntry:
    def __init__(self, data: dict[str, Any], options: dict[str, Any] | None = None) -> None:
        self.entry_id = "entry_ev9"
        self.data = data
        self.options = options or {}


def _make_manager(
    *,
    evse_enabled: bool = True,
    evse_preset: str = "chargepoint",
    evse_prefix: str = "home_cp",
    available_services: set[tuple[str, str]] | None = None,
) -> tuple[FakeHass, KiaCockpitManager]:
    hass = FakeHass(available_services)
    entry = FakeConfigEntry(
        data={
            CONF_VEHICLE_NAME: "EV9",
            CONF_KIA_PREFIX: "ev9",
            CONF_BATTERY_KWH: 99.8,
            CONF_ELECTRICITY_RATE: 0.15,
            CONF_DC_RATE: 0.48,
            CONF_EVSE_ENABLED: evse_enabled,
            CONF_EVSE_PRESET: evse_preset,
            CONF_EVSE_PREFIX: evse_prefix,
            CONF_NOTIFY_SERVICE: "notify.mobile_app_phone",
        }
    )
    mgr = KiaCockpitManager(hass, entry)
    return hass, mgr


# ------------------------------------------------------------------ Time Utils
def test_shift_and_parse_time_str() -> None:
    assert shift_time_str("23:45:00", 30) == "00:15:00"
    assert shift_time_str("00:15:00", -30) == "23:45:00"
    assert shift_time_str("06:00", 45) == "06:45:00"
    assert parse_time_str("07:30:00") == time(7, 30, 0)
    assert parse_time_str("invalid", time(8, 0)) == time(8, 0)


# --------------------------------------------------------------- EVSE Resolver
def test_evse_brand_resolver_and_unit_normalization() -> None:
    hass, mgr = _make_manager(evse_preset="wallbox", evse_prefix="garage")
    assert mgr.resolve_evse_entity("power") == "sensor.garage_charging_power"
    assert mgr.resolve_evse_entity("energy") == "sensor.garage_added_energy"
    assert mgr.resolve_evse_entity("cost") is None

    hass.states.set("sensor.garage_charging_power", "9600", {"unit_of_measurement": "W"})
    hass.states.set("sensor.garage_added_energy", "12500", {"unit_of_measurement": "Wh"})
    assert mgr.read_evse_power_kw() == 9.6
    assert mgr.read_evse_energy_kwh() == 12.5

    hass.states.set("sensor.garage_charging_power", "11.2", {"unit_of_measurement": "kW"})
    assert mgr.read_evse_power_kw() == 11.2


# ---------------------------------------------------------- Session & Ledger
def test_home_evse_session_lifecycle_and_calibration() -> None:
    hass, mgr = _make_manager(evse_preset="chargepoint", evse_prefix="home_cp")
    hass.states.set("device_tracker.ev9_location", "home")
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "on")
    hass.states.set("sensor.ev9_ev_battery_level", "50")
    hass.states.set("sensor.ev9_ev_range", "140")
    hass.states.set("sensor.ev9_odometer", "5000")
    hass.states.set("sensor.home_cp_charging_status", "charging")
    hass.states.set("sensor.home_cp_power_output", "9.6", {"unit_of_measurement": "kW"})
    hass.states.set("sensor.home_cp_energy_output", "0.0", {"unit_of_measurement": "kWh"})
    hass.states.set("sensor.home_cp_session_cost", "0.0")

    assert mgr.record_session_start(now_ts=1000.0) is True
    # Debounce within 300s rejects duplicate start
    assert mgr.record_session_start(now_ts=1100.0) is False

    # Simulate charging progress & EVSE high-water mark before unplug reset
    hass.states.set("sensor.ev9_ev_battery_level", "70")  # +20% = 19.96 kWh batt
    hass.states.set("sensor.ev9_ev_range", "200")
    hass.states.set("sensor.home_cp_energy_output", "22.0", {"unit_of_measurement": "kWh"})
    hass.states.set("sensor.home_cp_session_cost", "3.96")  # $0.18/kWh
    mgr.track_evse_peaks()

    live = mgr.compute_live_session()
    assert live["active"] is True
    assert live["source"] == "EVSE"
    assert live["kwh"] == 22.0
    assert live["cost"] == 3.96
    assert live["range"] == 60.0

    # Charger resets to 0 on unplug, high-water marks preserve session totals
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "off")
    hass.states.set("sensor.home_cp_charging_status", "not_charging")
    hass.states.set("sensor.home_cp_power_output", "0", {"unit_of_measurement": "kW"})
    hass.states.set("sensor.home_cp_energy_output", "0", {"unit_of_measurement": "kWh"})
    hass.states.set("sensor.home_cp_session_cost", "0")

    res = mgr.record_session_end(now_ts=5000.0)
    assert res == {"kwh": 22.0, "cost": 3.96, "range": 60.0, "source": "EVSE"}
    # Debounce within 180s prevents double counting
    assert mgr.record_session_end(now_ts=5050.0) is None

    # Ledger updated
    assert mgr.data["week_kwh"] == 22.0
    assert mgr.data["month_kwh"] == 22.0
    assert mgr.data["month_sessions"] == 1
    assert mgr.data["year_cost"] == 3.96
    # Auto-calibrated electricity rate ($3.96 / 22.0 = $0.18) and efficiency
    assert mgr.data["electricity_rate"] == 0.18
    assert 0.88 <= mgr.data["charge_efficiency"] <= 0.92


def test_away_dcfc_session_cost_formula() -> None:
    hass, mgr = _make_manager(evse_enabled=True)
    hass.states.set("device_tracker.ev9_location", "not_home")
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "on")
    hass.states.set("sensor.ev9_ev_battery_level", "20")
    hass.states.set("sensor.ev9_ev_charging_power", "185")
    mgr.record_session_start(now_ts=1000.0)
    assert mgr.data["session_was_dc"] is True

    hass.states.set("sensor.ev9_ev_battery_level", "70")  # +50% = 49.9 kWh
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "off")
    res = mgr.record_session_end(now_ts=3000.0)
    assert res is not None
    assert res["source"] == "DCFC"
    assert res["kwh"] == 49.9
    assert res["cost"] == round((49.9 / 0.94) * 0.48, 2)


# -------------------------------------------- Driving Efficiency & Rollover
def test_driving_efficiency_ema_and_ledger_rollover() -> None:
    hass, mgr = _make_manager(evse_enabled=False)
    hass.states.set("sensor.ev9_odometer", "1000")
    hass.states.set("sensor.ev9_ev_battery_level", "80")
    assert mgr.update_driving_efficiency() is None  # sets baseline

    # Drive 30 mi using 10% of 99.8 kWh (~9.98 kWh -> ~3.01 mi/kWh)
    hass.states.set("sensor.ev9_odometer", "1030")
    hass.states.set("sensor.ev9_ev_battery_level", "70")
    first = mgr.update_driving_efficiency()
    assert first == pytest.approx(3.01, abs=0.02)

    # Next leg: 20 mi using 10% (~2.00 mi/kWh) -> EMA 0.75*3.01 + 0.25*2.00 = 2.76
    hass.states.set("sensor.ev9_odometer", "1050")
    hass.states.set("sensor.ev9_ev_battery_level", "60")
    second = mgr.update_driving_efficiency()
    assert second == pytest.approx(2.76, abs=0.02)

    # Ledger rollover on Jan 1 (Monday check vs non-Monday)
    mgr.data.update({"week_kwh": 10.0, "month_kwh": 40.0, "month_sessions": 3, "year_kwh": 200.0})
    mgr.rollover_ledger(datetime(2026, 12, 29, 0, 1))  # Tuesday -> no reset
    assert mgr.data["week_kwh"] == 10.0
    mgr.rollover_ledger(datetime(2026, 12, 28, 0, 1))  # Monday -> week reset only
    assert mgr.data["week_kwh"] == 0.0
    assert mgr.data["month_kwh"] == 40.0
    mgr.rollover_ledger(datetime(2027, 1, 1, 0, 1))  # Jan 1 -> month + year reset
    assert mgr.data["month_kwh"] == 0.0
    assert mgr.data["month_sessions"] == 0
    assert mgr.data["year_kwh"] == 0.0


# ---------------------------------- Staged Target Temp & Climate Presets
def test_target_temp_stepper_works_when_hvac_off_and_on() -> None:
    hass, mgr = _make_manager(available_services={("ha_kia_hyundai", "start_climate")})
    hass.states.set("climate.ev9_climate_control", "off", {"temperature": 72, "temperature_unit": "°F"})
    hass.states.set("switch.ev9_climate", "off")
    hass.states.set("binary_sensor.ev9_hvac", "off")

    # Step while HVAC is OFF -> updates target_temp locally without calling climate.set_temperature
    nxt = asyncio.run(mgr.async_step_target_temp(2))
    assert nxt == 74
    assert mgr.data["target_temp"] == 74.0
    assert hass.services.calls == []

    # Clamp at upper bound 82
    assert asyncio.run(mgr.async_step_target_temp(20)) == 82

    # Turn HVAC ON -> stepping forwards to climate.set_temperature
    hass.states.set("switch.ev9_climate", "on")
    assert asyncio.run(mgr.async_step_target_temp(-2)) == 80
    assert ("climate", "set_temperature", {"entity_id": "climate.ev9_climate_control", "temperature": 80}) in hass.services.calls


def test_custom_winter_summer_presets_and_save_mode() -> None:
    hass, mgr = _make_manager(available_services={("ha_kia_hyundai", "start_climate")})
    hass.states.set("climate.ev9_climate_control", "off", {"temperature": 72, "temperature_unit": "°F"})
    hass.states.set("select.ev9_seat_driver_with_climate", "Medium Heat")
    hass.states.set("select.ev9_seat_passenger_with_climate", "Low Heat")
    hass.states.set("select.ev9_seat_left_rear_with_climate", "Off")
    hass.states.set("select.ev9_seat_right_rear_with_climate", "Off")
    hass.states.set("select.ev9_steering_wheel_heat_with_climate", "Low")
    hass.states.set("switch.ev9_front_defrost_with_climate", "on")
    hass.states.set("switch.ev9_rear_defrost_with_climate", "off")

    # Dial 75 while HVAC off, enter Save Mode, tap Winter -> saves custom Winter preset!
    asyncio.run(mgr.async_step_target_temp(3))
    mgr.preset_save_mode = True
    asyncio.run(mgr.async_apply_comfort_preset("winter"))
    assert mgr.preset_save_mode is False
    assert mgr.data["preset_winter"] == {
        "t": 75,
        "d": "Medium Heat",
        "p": "Low Heat",
        "lr": "Off",
        "rr": "Off",
        "w": "Low",
        "fd": 1,
        "rd": 0,
    }

    # Change target temp to 68, then apply Winter -> restores 75 + custom seats!
    mgr.data["target_temp"] = 68.0
    hass.services.calls.clear()
    asyncio.run(mgr.async_apply_comfort_preset("winter"))
    assert mgr.data["target_temp"] == 75.0
    assert (
        "select",
        "select_option",
        {"entity_id": "select.ev9_seat_driver_with_climate", "option": "Medium Heat"},
    ) in hass.services.calls
    assert (
        "switch",
        "turn_off",
        {"entity_id": "switch.ev9_rear_defrost_with_climate"},
    ) in hass.services.calls

    # Start hybrid climate uses staged target_temp 75!
    hass.services.calls.clear()
    asyncio.run(mgr.async_hybrid_climate_start())
    start_calls = [c for c in hass.services.calls if c[0] == "ha_kia_hyundai" and c[1] == "start_climate"]
    assert len(start_calls) == 1
    assert start_calls[0][2]["temperature"] == 75
    assert start_calls[0][2]["driver_seat"] == "Medium Heat"


# ------------------------- Model Presets, Off-Peak, AC Current & Notifications
def test_model_presets_ac_current_off_peak_and_notifications() -> None:
    hass, mgr = _make_manager(
        available_services={
            ("kia_uvo", "set_charging_current"),
            ("kia_uvo", "set_off_peak_charging"),
            ("kia_uvo", "open_charge_port"),
        }
    )

    preset = mgr.apply_model_preset("ev6")
    assert preset["battery_kwh"] == 77.4
    assert mgr.data["vehicle_name"] == "EV6"
    assert mgr.data["port_side"] == "Left"

    asyncio.run(mgr.async_set_charge_current("60%"))
    assert mgr.data["ac_current_level"] == "60%"
    assert ("kia_uvo", "set_charging_current", {"level": "3"}) in hass.services.calls

    assert mgr.shift_off_peak_time("start", -30) == "23:30:00"
    asyncio.run(mgr.async_apply_off_peak_schedule("Off-Peak Only"))
    assert (
        "kia_uvo",
        "set_off_peak_charging",
        {"mode": "time", "off_peak_start_time": "23:30:00", "off_peak_end_time": "06:00:00"},
    ) in hass.services.calls

    asyncio.run(mgr.async_charge_port_action("open"))
    assert ("kia_uvo", "open_charge_port", {}) in hass.services.calls

    # Notification routing & mute switch
    hass.services.calls.clear()
    asyncio.run(mgr.async_notify("Test", "Hello", tag="t1"))
    assert len(hass.services.calls) == 1
    assert hass.services.calls[0][:2] == ("notify", "mobile_app_phone")

    mgr.set_value("notifications_enabled", False)
    hass.services.calls.clear()
    asyncio.run(mgr.async_notify("Muted", "Should not send"))
    assert hass.services.calls == []


def test_actionable_notification_events() -> None:
    hass, mgr = _make_manager()

    async def _run() -> None:
        for action in (
            NOTIF_ACTION_LOCK,
            NOTIF_ACTION_START_CHARGE,
            NOTIF_ACTION_STOP_CLIMATE,
            NOTIF_ACTION_REFRESH,
        ):
            evt = types.SimpleNamespace(data={"action": action})
            mgr._handle_notification_action(evt)
        await asyncio.gather(*hass.tasks)

    hass.states.set("switch.ev9_climate", "on")
    hass.states.set("button.ev9_force_update", "unknown")
    asyncio.run(_run())
    called = [(d, s) for d, s, _ in hass.services.calls]
    assert ("lock", "lock") in called
    assert ("switch", "turn_on") in called
    assert ("switch", "turn_off") in called
    assert ("button", "press") in called


# ---------------------------------------------- All 6 Entity Platforms Setup
def test_all_six_platforms_register_36_entities() -> None:
    hass, mgr = _make_manager()
    entry = mgr.entry
    hass.data[DOMAIN] = {entry.entry_id: mgr}

    counts: dict[str, int] = {}
    for name, mod in (
        ("sensor", sensor),
        ("binary_sensor", binary_sensor),
        ("switch", switch),
        ("number", number),
        ("select", select),
        ("time", time_platform),
    ):
        added: list[Any] = []
        asyncio.run(mod.async_setup_entry(hass, entry, added.extend))
        counts[name] = len(added)

    assert counts == {
        "sensor": 13,
        "binary_sensor": 2,
        "switch": 5,
        "number": 8,
        "select": 8,
        "time": 3,
    }
    assert sum(counts.values()) == 39

    # Verify zero-YAML strategy discovery metadata on KiaHybridComfortAvailableSensor
    bs_entities: list[Any] = []
    asyncio.run(binary_sensor.async_setup_entry(hass, entry, bs_entities.extend))
    meta = bs_entities[0].extra_state_attributes
    assert meta["kia_prefix"] == "ev9"
    assert meta["vehicle_name"] == "EV9"
    assert meta["hero_image"] == "/kia_ev_cockpit/assets/ev9.png"
    assert meta["evse_enabled"] is True
    assert isinstance(meta["preset_winter"], dict)
    assert meta["preset_winter"]["t"] == 74
    assert isinstance(meta["preset_summer"], dict)
    assert meta["preset_summer"]["t"] == 68
    assert meta["battery_kwh"] == 99.8
    assert meta["hybrid_installed"] is False

    # Even when ha_kia_hyundai seat entity is temporarily unavailable, hybrid_installed stays True
    hass.states.set("select.ev9_seat_driver_with_climate", "unavailable")
    assert mgr.is_hybrid_comfort_available() is False
    assert mgr.is_hybrid_comfort_installed() is True
    assert bs_entities[0].extra_state_attributes["hybrid_installed"] is True

    # Live Configuration Studio update_config() persists editable fields cleanly
    updated = mgr.update_config(
        {
            "vehicle_name": "EV9 GT-Line",
            "hero_image": "/local/ev9/custom.png",
            "battery_kwh": 99.8,
            "electricity_rate": 0.145,
            "dc_rate": 0.52,
        }
    )
    assert updated["vehicle_name"] == "EV9 GT-Line"
    assert updated["hero_image"] == "/local/ev9/custom.png"
    assert updated["electricity_rate"] == 0.145
    assert updated["dc_rate"] == 0.52


def test_evse_auto_detect_tpms_psi_port_door_and_hvac_reconciliation() -> None:
    hass, mgr = _make_manager(evse_enabled=False, evse_prefix="")
    assert mgr.resolve_evse_entity("power") is None

    # Auto-detect ChargePoint Home Flex from HA sensor states
    hass.states.set("sensor.garage_cph50_power_output", "9.6")
    hass.states.set("sensor.garage_cph50_charging_status", "charging")
    detected = mgr.auto_detect_evse()
    assert detected is not None
    assert detected["evse_preset"] == "chargepoint"
    assert detected["evse_prefix"] == "garage_cph50"
    assert mgr.resolve_evse_entity("power") == "sensor.garage_cph50_power_output"

    # Parse per-tire TPMS PSI + charge port door + charging current from sensor.ev9_data
    hass.states.set(
        "sensor.ev9_data",
        "ok",
        {
            "vehicle_data": {
                "lastVehicleInfo": {
                    "vehicleStatusRpt": {
                        "vehicleStatus": {
                            "tirePressure": {"frontLeft": 0, "frontRight": 0, "rearLeft": 0, "rearRight": 0},
                            "tirePressureDetail": {
                                "row1": {
                                    "Left": {"tire": {"pressureLow": 0, "pressure": 36}},
                                    "Right": {"tire": {"pressureLow": 1, "pressure": 29}},
                                },
                                "row2": {
                                    "Left": {"tire": {"pressureLow": 0, "pressure": 36}},
                                    "Right": {"tire": {"pressureLow": 0, "pressure": 35}},
                                },
                            },
                            "evStatus": {"chargingDoorState": 1, "chargingCurrent": 2},
                        }
                    }
                }
            }
        },
    )
    tpms = mgr.read_tpms_detail()
    assert tpms["fl"] == {"pressure": 36, "unit": "PSI", "low": False}
    assert tpms["fr"] == {"pressure": 29, "unit": "PSI", "low": True}
    assert tpms["rl"] == {"pressure": 36, "unit": "PSI", "low": False}
    assert tpms["rr"] == {"pressure": 35, "unit": "PSI", "low": False}
    assert mgr.read_charge_port_open() is True
    assert mgr.read_vehicle_charging_current() == "90%"

    # Reconcile stale ha_kia_hyundai HVAC=on against fresher kia_uvo sync saying off
    from datetime import datetime, timezone

    hass.states.set("switch.ev9_climate", "off")
    hass.states.set("binary_sensor.ev9_hvac", "on")
    hass.states.set("sensor.ev9_last_updated_at", "2026-12-28T23:10:00+00:00")
    hass.states.get("binary_sensor.ev9_hvac").last_updated = datetime(2026, 12, 28, 22, 50, 0, tzinfo=timezone.utc)
    assert mgr.is_hvac_on() is False
    # When ha_kia_hyundai is fresher than kia_uvo, HVAC=on is honored
    hass.states.get("binary_sensor.ev9_hvac").last_updated = datetime(2026, 12, 28, 23, 12, 0, tzinfo=timezone.utc)
    assert mgr.is_hvac_on() is True


def test_windows_control_and_soc_bar_style() -> None:
    hass, mgr = _make_manager(available_services={("kia_uvo", "set_windows")})
    hass.states.set(
        "sensor.ev9_data",
        "ok",
        {
            "vehicle_data": {
                "lastVehicleInfo": {
                    "vehicleStatusRpt": {
                        "vehicleStatus": {
                            "windowStatus": {
                                "windowFL": 2,
                                "windowFR": 0,
                                "windowRL": 1,
                                "windowRR": 0,
                            }
                        }
                    }
                }
            }
        },
    )

    assert mgr.read_window_status() == {"fl": 2, "fr": 0, "rl": 1, "rr": 0}

    # Single-window update (FR -> Open "1") must preserve FL="2", RL="1", RR="0"
    asyncio.run(mgr.async_set_windows_action("fr", "1"))
    assert (
        "kia_uvo",
        "set_windows",
        {"flwindow": "2", "frwindow": "1", "rlwindow": "1", "rrwindow": "0"},
    ) in hass.services.calls

    # Global preset ("all" -> Close "0") overrides all 4 corners
    hass.services.calls.clear()
    asyncio.run(mgr.async_set_windows_action("all", "0"))
    assert (
        "kia_uvo",
        "set_windows",
        {"flwindow": "0", "frwindow": "0", "rlwindow": "0", "rrwindow": "0"},
    ) in hass.services.calls

    # SoC Bar Style config persistence & validation
    assert mgr.data["soc_bar_style"] == "Classic EV"
    res = mgr.update_config({"soc_bar_style": "Mint-Emerald"})
    assert res["soc_bar_style"] == "Mint-Emerald"
    assert mgr.data["soc_bar_style"] == "Mint-Emerald"
    # Invalid style is ignored
    mgr.update_config({"soc_bar_style": "Rainbow"})
    assert mgr.data["soc_bar_style"] == "Mint-Emerald"


def test_regional_capabilities_matrix() -> None:
    # 1. Config-entry driven detection for all regions
    def _caps_for(region: int, brand: int = 1) -> dict[str, bool]:
        hass, mgr = _make_manager()
        fake_entry = types.SimpleNamespace(entry_id="kia1", data={"region": region, "brand": brand})
        hass.config_entries = types.SimpleNamespace(async_entries=lambda dom: [fake_entry] if dom == "kia_uvo" else [])
        return mgr.read_regional_capabilities()

    # Kia USA (region=3, brand=1): all 6 gated controls hidden
    assert _caps_for(3, 1) == {
        "windows": False,
        "charge_port": False,
        "charging_current": False,
        "off_peak": False,
        "hazard_lights": False,
        "horn_lights": False,
    }
    # Hyundai USA (region=3, brand=2): hazard & horn supported
    assert _caps_for(3, 2)["hazard_lights"] is True
    assert _caps_for(3, 2)["horn_lights"] is True
    assert _caps_for(3, 2)["windows"] is False
    # Canada (region=2): only off_peak supported
    assert _caps_for(2, 1)["off_peak"] is True
    assert _caps_for(2, 1)["windows"] is False
    assert _caps_for(2, 1)["hazard_lights"] is False
    # Brazil (region=8): Flash supported, Horn & Charge Port NOT supported
    assert _caps_for(8, 2)["windows"] is True
    assert _caps_for(8, 2)["charge_port"] is False
    assert _caps_for(8, 2)["charging_current"] is True
    assert _caps_for(8, 2)["hazard_lights"] is True
    assert _caps_for(8, 2)["horn_lights"] is False
    # Europe / AU / NZ / IN / CN / EU-CCI: all 6 supported
    for reg in (1, 4, 5, 6, 7, 9):
        assert all(_caps_for(reg, 1).values())

    # 2. Fallback payload detection (no kia_uvo config entry)
    hass, mgr = _make_manager()
    hass.states.set("sensor.ev9_data", "ok", {"vehicle_data": {"lastVehicleInfo": {}, "vinKey": "abc"}})
    assert all(v is False for v in mgr.read_regional_capabilities().values())

    hass.states.set("sensor.ev9_data", "ok", {"vehicle_data": {"vehicleStatus": {}}})
    assert all(v is True for v in mgr.read_regional_capabilities().values())


def test_celsius_departure_temp_presets_and_tpms_units() -> None:
    hass, mgr = _make_manager()
    hass.states.set("climate.ev9_climate_control", "off", {"temperature_unit": "°C", "temperature": 21})

    # Stepping departure temp on °C stays inside 17-27°C instead of jumping to 62°F
    mgr.data["departure_temp"] = 21.0
    assert mgr.step_departure_temp(-1) == 20
    assert mgr.step_departure_temp(-10) == 17
    assert mgr.step_departure_temp(20) == 27

    # Default Winter/Summer presets auto-map to 23°C / 20°C on Celsius systems
    asyncio.run(mgr.async_apply_comfort_preset("winter"))
    assert mgr.data["target_temp"] == 23.0
    asyncio.run(mgr.async_apply_comfort_preset("summer"))
    assert mgr.data["target_temp"] == 20.0

    # Auto-detect TPMS pressure units (bar, kPa, PSI)
    hass.states.set(
        "sensor.ev9_data",
        "ok",
        {
            "vehicle_data": {
                "lastVehicleInfo": {
                    "vehicleStatusRpt": {
                        "vehicleStatus": {
                            "tirePressureDetail": {
                                "row1": {
                                    "Left": {"tire": {"pressure": 2.6, "pressureLow": False}},
                                    "Right": {"tire": {"pressure": 255, "pressureLow": False}},
                                },
                                "row2": {
                                    "Left": {"tire": {"pressure": 38, "pressureLow": False}},
                                    "Right": {"tire": {"pressure": 2.4, "unit": "bar", "pressureLow": True}},
                                },
                            }
                        }
                    }
                }
            }
        },
    )
    tpms = mgr.read_tpms_detail()
    assert tpms["fl"] == {"pressure": 2.6, "unit": "bar", "low": False}
    assert tpms["fr"] == {"pressure": 255, "unit": "kPa", "low": False}
    assert tpms["rl"] == {"pressure": 38, "unit": "PSI", "low": False}
    assert tpms["rr"] == {"pressure": 2.4, "unit": "bar", "low": True}


def test_overnight_departure_charge_and_one_shot_100() -> None:
    hass, mgr = _make_manager(evse_enabled=False)
    hass.states.set("device_tracker.ev9_location", "home")
    hass.states.set("binary_sensor.ev9_ev_battery_plug", "on")
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "off")
    hass.states.set("sensor.ev9_ev_battery_level", "10")
    hass.states.set("number.ev9_ac_charging_limit", "100")
    mgr.data["departure_enabled"] = True
    mgr.data["departure_weekdays"] = True
    mgr.data["home_charge_kw"] = 9.6
    mgr.data["battery_kwh"] = 99.8
    mgr.data["departure_buffer"] = 15.0

    # Sunday 22:00 charging for Monday 07:00 (needs ~9.6h -> start_dt is 21:20 Sunday!)
    sunday_night = datetime(2026, 12, 27, 22, 0, 0)  # Sunday
    ready_t = time(7, 0)
    ready_today_past = sunday_night.replace(hour=7, minute=0)
    asyncio.run(mgr._check_departure_charge(sunday_night, ready_today_past, ready_t))
    assert ("switch", "turn_on", {"entity_id": "switch.ev9_ev_charging"}) in hass.services.calls

    # One-shot 100% Tonight toggle snapshots normal limit, sets 100%, and auto-restores
    hass.services.calls.clear()
    hass.states.set("number.ev9_ac_charging_limit", "80")
    armed = asyncio.run(mgr.async_toggle_one_shot_100())
    assert armed is True
    assert mgr.data["one_shot_100"] is True
    assert mgr.data["one_shot_saved_limit"] == 80.0
    assert ("number", "set_value", {"entity_id": "number.ev9_ac_charging_limit", "value": 100}) in hass.services.calls

    hass.services.calls.clear()
    asyncio.run(mgr._async_restore_one_shot_100())
    assert mgr.data["one_shot_100"] is False
    assert ("number", "set_value", {"entity_id": "number.ev9_ac_charging_limit", "value": 80}) in hass.services.calls


def test_12v_iccu_health_parked_duration_and_live_evse_reattach() -> None:
    hass, mgr = _make_manager(evse_enabled=False)
    hass.states.set("binary_sensor.ev9_engine", "off")
    hass.states.set("binary_sensor.ev9_ev_battery_charge", "off")
    hass.states.set("sensor.ev9_car_battery_level", "78")

    # Initial baseline sample does not count as top-up
    assert mgr.record_12v_sample(78.0, now_ts=1_700_000_000.0) is False
    # Dip to 70%
    assert mgr.record_12v_sample(70.0, now_ts=1_700_003_600.0) is False
    # Parked HV -> 12V jump of +12% counts as top-up cycle
    assert mgr.record_12v_sample(82.0, now_ts=1_700_007_200.0) is True
    h = mgr.read_12v_health()
    assert h["topups_today"] == 1
    assert h["topups_7d"] == 1
    assert h["status"] == "Healthy"
    assert len(h["history"]) == 3

    # 3 top-ups today escalates status to Elevated Top-Ups
    mgr.data["topups_12v_today"] = 3
    assert mgr.read_12v_health()["status"] == "Elevated Top-Ups"

    # Midnight rollover shifts today into 7-day rolling bucket and resets today to 0
    mgr.rollover_ledger(datetime(2026, 12, 29, 0, 1))
    assert mgr.data["topups_12v_today"] == 0
    assert mgr.data["topups_12v_daily"][-1] == 3

    # Parked duration formatting
    mgr.data["parked_since"] = "2026-12-29T10:00:00+00:00"
    assert mgr.compute_parked_duration(datetime(2026, 12, 29, 12, 15, tzinfo=timezone.utc)) == "2h 15m"
    hass.states.set("binary_sensor.ev9_engine", "on")
    assert mgr.compute_parked_duration(datetime(2026, 12, 29, 12, 15, tzinfo=timezone.utc)) == "Driving"

    # Live EVSE config update re-attaches listeners when active
    reattached = {"count": 0}
    orig_reattach = mgr._reattach_listeners
    mgr._unsubs.append(lambda: None)
    mgr._reattach_listeners = lambda: reattached.__setitem__("count", reattached["count"] + 1)  # type: ignore[method-assign]
    mgr.update_config({"evse_enabled": True, "evse_preset": "wallbox", "evse_prefix": "garage"})
    assert reattached["count"] == 1
    mgr._reattach_listeners = orig_reattach  # type: ignore[method-assign]

    # Multi-vehicle notification scoping: EV6 action does not lock EV9
    hass_ev6 = FakeHass()
    entry_ev6 = FakeConfigEntry(data={CONF_VEHICLE_NAME: "EV6", CONF_KIA_PREFIX: "ev6"})
    mgr_ev6 = KiaCockpitManager(hass_ev6, entry_ev6)
    assert mgr_ev6._notif_action("LOCK_NOW") == "EV6_LOCK_NOW"
    assert mgr._notif_action("LOCK_NOW") == "EV9_LOCK_NOW"


def test_tablet_layout_select_and_config() -> None:
    hass, mgr = _make_manager()
    assert mgr.data["tablet_layout"] == "Auto"

    # Update via update_config with valid options
    res = mgr.update_config({"tablet_layout": "Hero Focus"})
    assert res["tablet_layout"] == "Hero Focus"
    assert mgr.data["tablet_layout"] == "Hero Focus"

    # Invalid value is ignored
    mgr.update_config({"tablet_layout": "Bogus Layout"})
    assert mgr.data["tablet_layout"] == "Hero Focus"

    # Native select entity exposes all 4 layout modes and updates coordinator
    entry = mgr.entry
    hass.data[DOMAIN] = {entry.entry_id: mgr}
    added: list[Any] = []
    asyncio.run(select.async_setup_entry(hass, entry, added.extend))
    tl_ent = next(e for e in added if getattr(e, "_state_key", "") == "tablet_layout")
    assert tl_ent._attr_options == ["Auto", "2-Col Split", "Hero Focus", "3-Col Wide"]
    assert tl_ent.current_option == "Hero Focus"
    asyncio.run(tl_ent.async_select_option("3-Col Wide"))
    assert mgr.data["tablet_layout"] == "3-Col Wide"
    assert tl_ent.current_option == "3-Col Wide"

