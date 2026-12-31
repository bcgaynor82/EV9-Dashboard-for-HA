"""Binary sensor platform for Kia EV Cockpit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import BUNDLED_HERO_IMAGE, DOMAIN
from .coordinator import KiaCockpitManager
from .entity import KiaCockpitEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit binary sensors."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaHybridComfortAvailableSensor(manager),
            KiaApiActionInProgressSensor(manager),
        ]
    )


class KiaHybridComfortAvailableSensor(KiaCockpitEntity, BinarySensorEntity):
    """Reports ON when optional ha_kia_hyundai seat/wheel comfort entities are present."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "hybrid_comfort_available", "Hybrid Comfort Available", "mdi:car-seat-heater")

    @property
    def is_on(self) -> bool:
        return self._manager.is_hybrid_comfort_available()

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        d = self._manager.data
        c = self._manager._cfg
        return {
            "kia_prefix": self._manager.prefix,
            "device_slug": self._manager.device_slug,
            "vehicle_name": self._manager.vehicle_name,
            "hero_image": str(d.get("hero_image") or BUNDLED_HERO_IMAGE),
            "battery_kwh": float(d.get("battery_kwh", 99.8)),
            "electricity_rate": float(d.get("electricity_rate", 0.15)),
            "dc_rate": float(d.get("dc_rate", 0.48)),
            "evse_enabled": bool(d.get("evse_enabled", c.get("evse_enabled", False))),
            "evse_name": str(d.get("evse_name", c.get("evse_name", "Home Charger"))),
            "evse_preset": str(d.get("evse_preset", c.get("evse_preset", "chargepoint"))),
            "evse_prefix": str(d.get("evse_prefix", c.get("evse_prefix", ""))),
            "evse_power_entity": str(d.get("evse_power_entity", "")),
            "evse_energy_entity": str(d.get("evse_energy_entity", "")),
            "evse_status_entity": str(d.get("evse_status_entity", "")),
            "evse_cost_entity": str(d.get("evse_cost_entity", "")),
            "evse_control_entity": str(d.get("evse_control_entity", "")),
            "evse_amp_entity": str(d.get("evse_amp_entity", "")),
            "hybrid_installed": self._manager.is_hybrid_comfort_installed(),
            "preset_winter": dict(d.get("preset_winter", {})),
            "preset_summer": dict(d.get("preset_summer", {})),
            "tpms": self._manager.read_tpms_detail(),
            "charge_port_open": self._manager.read_charge_port_open(),
            "vehicle_charging_current": self._manager.read_vehicle_charging_current(),
            "soc_bar_style": str(d.get("soc_bar_style", "Classic EV")),
            "tablet_layout": str(d.get("tablet_layout", "Auto")),
            "windows": self._manager.read_window_status(),
            "capabilities": self._manager.read_regional_capabilities(),
            "v2l": self._manager.read_v2l_status(),
            "one_shot_100": bool(d.get("one_shot_100", False)),
            "one_shot_saved_limit": int(round(float(d.get("one_shot_saved_limit", 80.0)))),
            "parked_duration": self._manager.compute_parked_duration(),
            "parked_since": str(d.get("parked_since") or ""),
            "health_12v": self._manager.read_12v_health(),
            "api_calls_today": int(d.get("api_calls_today") or 0),
            "wake_guard_enabled": bool(d.get("wake_guard_enabled", True)),
            "wake_cooldown_sec": int(d.get("wake_cooldown_sec", 180)),
            "wake_guard_blocked": self._manager.wake_guard_block_reason(),
            "last_command_status": self._manager.last_command_status,
            "last_command_error": self._manager.last_command_error,
            "last_command_ts": self._manager.last_command_ts,
            "smart_charge_mode": str(d.get("smart_charge_mode", "Off")),
            "smart_charge_hold": bool(d.get("smart_charge_hold", False)),
            "smart_charge_status": str(d.get("smart_charge_status", "Idle")),
            "tariff_entity": str(d.get("tariff_entity", "")),
            "tariff_max_price": float(d.get("tariff_max_price", 0.15)),
            "solar_surplus_entity": str(d.get("solar_surplus_entity", "")),
            "solar_min_kw": float(d.get("solar_min_kw", 1.5)),
            "departure_comfort_mode": str(d.get("departure_comfort_mode", "Auto by Weather")),
            "skip_next_departure": bool(d.get("skip_next_departure", False)),
            "departure_slots": list(d.get("departure_slots") or []),
            "next_departure": self._manager.read_next_departure_summary(),
            "weather_entity": str(d.get("weather_entity", "")),
            "workday_entity": str(d.get("workday_entity", "")),
            "calendar_entity": str(d.get("calendar_entity", "")),
            "lifetime_kwh": round(float(d.get("lifetime_kwh", 0.0)), 2),
            "lifetime_home_kwh": round(float(d.get("lifetime_home_kwh", 0.0)), 2),
            "lifetime_dcfc_kwh": round(float(d.get("lifetime_dcfc_kwh", 0.0)), 2),
            "lifetime_cost": round(float(d.get("lifetime_cost", 0.0)), 2),
            "session_count": len(d.get("session_history") or []),
        }


class KiaApiActionInProgressSensor(KiaCockpitEntity, BinarySensorEntity):
    """Reports ON while a remote Kia Connect command is in flight."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "api_action_in_progress", "API Action In Progress", "mdi:cloud-sync-outline")

    @property
    def is_on(self) -> bool:
        return bool(self._manager.pending_action)
