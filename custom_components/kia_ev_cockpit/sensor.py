"""Native derived telemetry sensors for Kia EV Cockpit (replaces YAML package templates)."""

from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import (
    CONF_BATTERY_KWH,
    CONF_ELECTRICITY_RATE,
    CONF_KIA_PREFIX,
    CONF_VEHICLE_NAME,
    DEFAULT_BATTERY_KWH,
    DEFAULT_ELECTRICITY_RATE,
    DEFAULT_KIA_PREFIX,
    DEFAULT_VEHICLE_NAME,
    DOMAIN,
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit derived sensors."""
    cfg = {**entry.data, **entry.options}
    async_add_entities(
        [
            KiaEnergyToLimitSensor(entry, cfg),
            KiaCostToLimitSensor(entry, cfg),
        ]
    )


class _BaseKiaCockpitSensor(SensorEntity):
    """Base class for Kia EV Cockpit derived sensors."""

    _attr_has_entity_name = True

    def __init__(self, entry: ConfigEntry, cfg: dict) -> None:
        self._entry = entry
        self._prefix = str(cfg.get(CONF_KIA_PREFIX, DEFAULT_KIA_PREFIX))
        self._vname = str(cfg.get(CONF_VEHICLE_NAME, DEFAULT_VEHICLE_NAME))
        self._battery_kwh = float(cfg.get(CONF_BATTERY_KWH, DEFAULT_BATTERY_KWH))
        self._rate = float(cfg.get(CONF_ELECTRICITY_RATE, DEFAULT_ELECTRICITY_RATE))

    def _float_state(self, entity_id: str, default: float = 0.0) -> float:
        st = self.hass.states.get(entity_id) if self.hass else None
        if st is None:
            return default
        try:
            return float(st.state)
        except (TypeError, ValueError):
            return default


class KiaEnergyToLimitSensor(_BaseKiaCockpitSensor):
    """Estimated kWh needed to reach active AC charging cap."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, entry: ConfigEntry, cfg: dict) -> None:
        super().__init__(entry, cfg)
        self._attr_unique_id = f"{DOMAIN}_{self._prefix}_energy_to_limit"
        self._attr_name = f"{self._vname} Energy to Limit"

    @property
    def native_value(self) -> float:
        soc = self._float_state(f"sensor.{self._prefix}_ev_battery_level", 0.0)
        limit = self._float_state(f"number.{self._prefix}_ac_charging_limit", 80.0)
        return round(max((limit - soc) / 100.0 * self._battery_kwh, 0.0), 1)


class KiaCostToLimitSensor(_BaseKiaCockpitSensor):
    """Estimated electricity cost to reach active AC charging cap."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, entry: ConfigEntry, cfg: dict) -> None:
        super().__init__(entry, cfg)
        self._attr_unique_id = f"{DOMAIN}_{self._prefix}_cost_to_limit"
        self._attr_name = f"{self._vname} Cost to Limit"

    @property
    def native_value(self) -> float:
        soc = self._float_state(f"sensor.{self._prefix}_ev_battery_level", 0.0)
        limit = self._float_state(f"number.{self._prefix}_ac_charging_limit", 80.0)
        kwh = max((limit - soc) / 100.0 * self._battery_kwh, 0.0)
        return round((kwh / 0.90) * self._rate, 2)
