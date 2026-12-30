"""Shared base entity class for Kia EV Cockpit."""

from __future__ import annotations

from homeassistant.core import CALLBACK_TYPE
from homeassistant.helpers.entity import Entity

from .const import DOMAIN
from .coordinator import KiaCockpitManager


class KiaCockpitEntity(Entity):
    """Base entity attached to the KiaCockpitManager reactive event bus."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, manager: KiaCockpitManager, key: str, name: str, icon: str | None = None) -> None:
        self._manager = manager
        self._attr_unique_id = f"{DOMAIN}_{manager.prefix}_{key}"
        self._attr_name = name
        if icon:
            self._attr_icon = icon
        self._attr_device_info = manager.device_info
        self._unsub: CALLBACK_TYPE | None = None

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self._unsub = self._manager.add_listener(self.async_write_ha_state)

    async def async_will_remove_from_hass(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None
        await super().async_will_remove_from_hass()
