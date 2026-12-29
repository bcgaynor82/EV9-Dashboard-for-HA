"""Native number platform for Kia EV Cockpit (replaces YAML input_number helpers)."""

from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, UnitOfPower, UnitOfTime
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
    """Set up Kia EV Cockpit native numbers."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaCockpitNumber(
                manager,
                state_key="target_temp",
                name="Target Cabin Temperature",
                icon="mdi:thermometer",
                min_value=17.0,
                max_value=82.0,
                step=1.0,
                unit=None,
                mode=NumberMode.BOX,
            ),
            KiaCockpitNumber(
                manager,
                state_key="departure_lead",
                name="Departure Preconditioning Lead",
                icon="mdi:timer-outline",
                min_value=5.0,
                max_value=60.0,
                step=5.0,
                unit=UnitOfTime.MINUTES,
                mode=NumberMode.BOX,
            ),
            KiaCockpitNumber(
                manager,
                state_key="departure_temp",
                name="Departure Target Temp",
                icon="mdi:thermometer",
                min_value=17.0,
                max_value=82.0,
                step=1.0,
                unit=None,
                mode=NumberMode.BOX,
            ),
            KiaCockpitNumber(
                manager,
                state_key="departure_buffer",
                name="Departure Charge Buffer",
                icon="mdi:clock-check-outline",
                min_value=0.0,
                max_value=60.0,
                step=5.0,
                unit=UnitOfTime.MINUTES,
                mode=NumberMode.BOX,
            ),
            KiaCockpitNumber(
                manager,
                state_key="home_charge_kw",
                name="Home Charge Rate",
                icon="mdi:lightning-bolt",
                min_value=1.4,
                max_value=19.2,
                step=0.2,
                unit=UnitOfPower.KILO_WATT,
                mode=NumberMode.BOX,
            ),
            KiaCockpitNumber(
                manager,
                state_key="low_12v_threshold",
                name="Low 12V Warning Threshold",
                icon="mdi:car-battery",
                min_value=30.0,
                max_value=80.0,
                step=5.0,
                unit=PERCENTAGE,
                mode=NumberMode.SLIDER,
            ),
            KiaCockpitNumber(
                manager,
                state_key="port_x",
                name="Charge Port X Offset",
                icon="mdi:axis-x-arrow",
                min_value=0.0,
                max_value=100.0,
                step=0.2,
                unit=PERCENTAGE,
                mode=NumberMode.SLIDER,
            ),
            KiaCockpitNumber(
                manager,
                state_key="port_y",
                name="Charge Port Y Offset",
                icon="mdi:axis-y-arrow",
                min_value=0.0,
                max_value=100.0,
                step=0.2,
                unit=PERCENTAGE,
                mode=NumberMode.SLIDER,
            ),
        ]
    )


class KiaCockpitNumber(KiaCockpitEntity, NumberEntity):
    """Persistent numeric setting backed by KiaCockpitManager."""

    def __init__(
        self,
        manager: KiaCockpitManager,
        *,
        state_key: str,
        name: str,
        icon: str,
        min_value: float,
        max_value: float,
        step: float,
        unit: str | None,
        mode: NumberMode,
    ) -> None:
        super().__init__(manager, state_key, name, icon)
        self._state_key = state_key
        self._attr_native_min_value = min_value
        self._attr_native_max_value = max_value
        self._attr_native_step = step
        self._attr_native_unit_of_measurement = unit
        self._attr_mode = mode

    @property
    def native_value(self) -> float | None:
        val = self._manager.data.get(self._state_key)
        return float(val) if val is not None else None

    async def async_set_native_value(self, value: float) -> None:
        self._manager.set_value(self._state_key, round(float(value), 2))
