"""Native switch platform for Kia EV Cockpit (replaces YAML input_boolean helpers)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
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
    """Set up Kia EV Cockpit native switches."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaCockpitSwitch(manager, "notifications_enabled", "Alerts", "mdi:bell-outline"),
            KiaCockpitSwitch(manager, "departure_enabled", "Departure Planner", "mdi:clock-outline"),
            KiaCockpitSwitch(manager, "departure_weekdays", "Departure Weekdays Only", "mdi:calendar-week"),
            KiaCockpitSwitch(manager, "skip_next_departure", "Skip Next Departure", "mdi:calendar-remove-outline"),
            KiaCockpitSwitch(manager, "wake_guard_enabled", "12V Wake Guard", "mdi:shield-check-outline"),
            KiaCockpitSwitch(manager, "calibrate_port", "Calibrate Charge Port Crosshair", "mdi:crosshairs-gps"),
            KiaPresetSaveModeSwitch(manager),
        ]
    )


class KiaCockpitSwitch(KiaCockpitEntity, SwitchEntity):
    """Persistent boolean toggle backed by KiaCockpitManager."""

    def __init__(self, manager: KiaCockpitManager, state_key: str, name: str, icon: str) -> None:
        super().__init__(manager, state_key, name, icon)
        self._state_key = state_key

    @property
    def is_on(self) -> bool:
        return bool(self._manager.data.get(self._state_key, False))

    async def async_turn_on(self, **kwargs: Any) -> None:
        self._manager.set_value(self._state_key, True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        self._manager.set_value(self._state_key, False)


class KiaPresetSaveModeSwitch(KiaCockpitEntity, SwitchEntity):
    """Transient Save Mode toggle for designing custom Winter/Summer climate presets."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "preset_save_mode", "Climate Preset Save Mode", "mdi:content-save-edit-outline")

    @property
    def is_on(self) -> bool:
        return self._manager.preset_save_mode

    async def async_turn_on(self, **kwargs: Any) -> None:
        self._manager.preset_save_mode = True
        self._manager.async_notify_listeners()

    async def async_turn_off(self, **kwargs: Any) -> None:
        self._manager.preset_save_mode = False
        self._manager.async_notify_listeners()
