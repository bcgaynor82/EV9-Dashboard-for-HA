"""Binary sensor platform for Kia EV Cockpit (auto-detects optional Hybrid Comfort)."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_KIA_PREFIX, CONF_VEHICLE_NAME, DEFAULT_KIA_PREFIX, DEFAULT_VEHICLE_NAME, DOMAIN


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit binary sensors."""
    cfg = {**entry.data, **entry.options}
    async_add_entities([KiaHybridComfortAvailableSensor(entry, cfg)])


class KiaHybridComfortAvailableSensor(BinarySensorEntity):
    """Reports ON when optional ha_kia_hyundai seat/wheel comfort entities are present."""

    _attr_has_entity_name = True

    def __init__(self, entry: ConfigEntry, cfg: dict) -> None:
        self._prefix = str(cfg.get(CONF_KIA_PREFIX, DEFAULT_KIA_PREFIX))
        vname = str(cfg.get(CONF_VEHICLE_NAME, DEFAULT_VEHICLE_NAME))
        self._attr_unique_id = f"{DOMAIN}_{self._prefix}_hybrid_comfort_available"
        self._attr_name = f"{vname} Hybrid Comfort Available"

    @property
    def is_on(self) -> bool:
        if not self.hass:
            return False
        st = self.hass.states.get(f"select.{self._prefix}_seat_driver_with_climate")
        return st is not None and st.state not in ("unknown", "unavailable", "")
