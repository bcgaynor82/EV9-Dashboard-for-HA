"""Binary sensor platform for Kia EV Cockpit."""

from __future__ import annotations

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


class KiaApiActionInProgressSensor(KiaCockpitEntity, BinarySensorEntity):
    """Reports ON while a remote Kia Connect command is in flight."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "api_action_in_progress", "API Action In Progress", "mdi:cloud-sync-outline")

    @property
    def is_on(self) -> bool:
        return bool(self._manager.pending_action)
