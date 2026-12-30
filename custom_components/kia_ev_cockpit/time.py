"""Native time platform for Kia EV Cockpit (replaces YAML input_datetime helpers)."""

from __future__ import annotations

from datetime import time

from homeassistant.components.time import TimeEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import KiaCockpitManager, parse_time_str
from .entity import KiaCockpitEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit native time entities."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaCockpitTime(
                manager,
                state_key="ready_by",
                name="Departure Ready By",
                icon="mdi:clock-start",
                fallback=time(7, 30),
            ),
            KiaCockpitTime(
                manager,
                state_key="off_peak_start",
                name="Off-Peak Window Start",
                icon="mdi:weather-night",
                fallback=time(0, 0),
            ),
            KiaCockpitTime(
                manager,
                state_key="off_peak_end",
                name="Off-Peak Window End",
                icon="mdi:weather-sunset-up",
                fallback=time(6, 0),
            ),
        ]
    )


class KiaCockpitTime(KiaCockpitEntity, TimeEntity):
    """Persistent time-of-day entity backed by KiaCockpitManager."""

    def __init__(
        self,
        manager: KiaCockpitManager,
        *,
        state_key: str,
        name: str,
        icon: str,
        fallback: time,
    ) -> None:
        super().__init__(manager, state_key, name, icon)
        self._state_key = state_key
        self._fallback = fallback

    @property
    def native_value(self) -> time | None:
        return parse_time_str(str(self._manager.data.get(self._state_key, "")), self._fallback)

    async def async_set_value(self, value: time) -> None:
        self._manager.set_value(self._state_key, value.strftime("%H:%M:00"))
