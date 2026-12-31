"""Native select platform for Kia EV Cockpit (replaces YAML input_select helpers)."""

from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import (
    AC_CURRENT_LEVELS,
    CHARGE_ANIM_STYLES,
    CLOSURE_STYLES,
    CURRENCIES,
    DEPARTURE_COMFORT_MODES,
    DOMAIN,
    OFF_PEAK_MODES,
    PORT_SIDES,
    SMART_CHARGE_MODES,
    TABLET_LAYOUTS,
    THEME_MODES,
)
from .coordinator import KiaCockpitManager
from .entity import KiaCockpitEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit native selects."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaCockpitSelect(
                manager,
                state_key="theme_mode",
                name="Theme Mode",
                icon="mdi:theme-light-dark",
                options=THEME_MODES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="tablet_layout",
                name="Tablet Layout",
                icon="mdi:view-dashboard-outline",
                options=TABLET_LAYOUTS,
            ),
            KiaAcCurrentSelect(manager),
            KiaSmartChargeModeSelect(manager),
            KiaCockpitSelect(
                manager,
                state_key="departure_comfort_mode",
                name="Departure Comfort Mode",
                icon="mdi:weather-partly-snowy-rainy",
                options=DEPARTURE_COMFORT_MODES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="off_peak_mode",
                name="Off-Peak Charging Mode",
                icon="mdi:clock-time-four-outline",
                options=OFF_PEAK_MODES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="charge_anim_style",
                name="Charge Animation Style",
                icon="mdi:animation-play-outline",
                options=CHARGE_ANIM_STYLES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="port_side",
                name="Charge Port Side",
                icon="mdi:ev-plug-type1",
                options=PORT_SIDES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="closure_style",
                name="Closure Indicator Style",
                icon="mdi:car-door",
                options=CLOSURE_STYLES,
            ),
            KiaCockpitSelect(
                manager,
                state_key="currency",
                name="Currency Symbol",
                icon="mdi:currency-usd",
                options=CURRENCIES,
            ),
        ]
    )


class KiaCockpitSelect(KiaCockpitEntity, SelectEntity):
    """Persistent option selector backed by KiaCockpitManager."""

    def __init__(
        self,
        manager: KiaCockpitManager,
        *,
        state_key: str,
        name: str,
        icon: str,
        options: tuple[str, ...],
    ) -> None:
        super().__init__(manager, state_key, name, icon)
        self._state_key = state_key
        self._attr_options = list(options)

    @property
    def current_option(self) -> str | None:
        val = str(self._manager.data.get(self._state_key, ""))
        return val if val in self._attr_options else self._attr_options[0]

    async def async_select_option(self, option: str) -> None:
        if option in self._attr_options:
            self._manager.set_value(self._state_key, option)


class KiaAcCurrentSelect(KiaCockpitSelect):
    """AC charging current selector that also dispatches the vehicle throttle command."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(
            manager,
            state_key="ac_current_level",
            name="AC Charging Current",
            icon="mdi:current-ac",
            options=AC_CURRENT_LEVELS,
        )

    async def async_select_option(self, option: str) -> None:
        if option in self._attr_options:
            await self._manager.async_set_charge_current(option)


class KiaSmartChargeModeSelect(KiaCockpitSelect):
    """Smart Charge Mode selector that clears stale holds and evaluates immediately on change."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(
            manager,
            state_key="smart_charge_mode",
            name="Smart Charge Mode",
            icon="mdi:ev-station",
            options=SMART_CHARGE_MODES,
        )

    async def async_select_option(self, option: str) -> None:
        if option in self._attr_options:
            self._manager.update_config({"smart_charge_mode": option})
            await self._manager.async_evaluate_smart_charging()
