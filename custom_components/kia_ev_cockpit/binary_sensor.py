"""Binary sensor platform for Kia EV Cockpit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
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
        return {
            "kia_prefix": self._manager.prefix,
            "vehicle_name": self._manager.vehicle_name,
            "hero_image": str(self._manager.data.get("hero_image", "/local/ev9/hero.png")),
            "battery_kwh": float(self._manager.data.get("battery_kwh", 99.8)),
            "electricity_rate": float(self._manager.data.get("electricity_rate", 0.15)),
            "dc_rate": float(self._manager.data.get("dc_rate", 0.48)),
            "evse_enabled": bool(self._manager._cfg.get("evse_enabled", False)),
            "evse_name": str(self._manager._cfg.get("evse_name", "Home Charger")),
            "evse_preset": str(self._manager._cfg.get("evse_preset", "ChargePoint Home Flex")),
            "evse_prefix": str(self._manager._cfg.get("evse_prefix", "")),
            "hybrid_installed": self._manager.is_hybrid_comfort_installed(),
            "preset_winter": dict(self._manager.data.get("preset_winter", {})),
            "preset_summer": dict(self._manager.data.get("preset_summer", {})),
        }


class KiaApiActionInProgressSensor(KiaCockpitEntity, BinarySensorEntity):
    """Reports ON while a remote Kia Connect command is in flight."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "api_action_in_progress", "API Action In Progress", "mdi:cloud-sync-outline")

    @property
    def is_on(self) -> bool:
        return bool(self._manager.pending_action)
