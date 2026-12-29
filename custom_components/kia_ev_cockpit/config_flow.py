"""UI Config Flow & Options Flow for Kia EV Cockpit (auto-discovers Kia & Home EVSE)."""

from __future__ import annotations

import re
from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import FlowResult

from .const import (
    CONF_BATTERY_KWH,
    CONF_CURRENCY,
    CONF_DC_RATE,
    CONF_ELECTRICITY_RATE,
    CONF_EVSE_ENABLED,
    CONF_EVSE_NAME,
    CONF_EVSE_PREFIX,
    CONF_EVSE_PRESET,
    CONF_HERO_IMAGE,
    CONF_KIA_PREFIX,
    CONF_NOTIFY_SERVICE,
    CONF_SIDEBAR_PANEL,
    CONF_THEME_MODE,
    CONF_VEHICLE_NAME,
    DEFAULT_BATTERY_KWH,
    DEFAULT_CURRENCY,
    DEFAULT_DC_RATE,
    DEFAULT_ELECTRICITY_RATE,
    DEFAULT_HERO_IMAGE,
    DEFAULT_KIA_PREFIX,
    DEFAULT_SIDEBAR_PANEL,
    DEFAULT_THEME_MODE,
    DEFAULT_VEHICLE_NAME,
    DOMAIN,
    SUPPORTED_EVSE_PRESETS,
)
from .coordinator import detect_evse_hardware

KIA_SOC_RE = re.compile(r"^sensor\.([a-z0-9_]+)_ev_battery_level$")


def _detect_kia_prefix(hass: HomeAssistant) -> str:
    """Scan live Home Assistant states for a kia_uvo EV battery level sensor."""
    for state in hass.states.async_all("sensor"):
        m = KIA_SOC_RE.match(state.entity_id)
        if m:
            return m.group(1)
    return DEFAULT_KIA_PREFIX


class KiaEvCockpitConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a zero-YAML UI setup flow for Kia EV Cockpit."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Step 1: Vehicle identity, prefix + EVSE auto-detection, and rates."""
        detected_prefix = _detect_kia_prefix(self.hass)
        detected_evse = detect_evse_hardware(self.hass) or {}

        if user_input is not None:
            prefix = str(user_input[CONF_KIA_PREFIX]).strip().lower()
            await self.async_set_unique_id(f"{DOMAIN}_{prefix}")
            self._abort_if_unique_id_configured()
            return self.async_create_entry(
                title=f"Kia {user_input[CONF_VEHICLE_NAME]} Cockpit",
                data={**user_input, CONF_KIA_PREFIX: prefix},
            )

        schema = vol.Schema(
            {
                vol.Required(CONF_VEHICLE_NAME, default=DEFAULT_VEHICLE_NAME): str,
                vol.Required(CONF_KIA_PREFIX, default=detected_prefix): str,
                vol.Required(CONF_BATTERY_KWH, default=DEFAULT_BATTERY_KWH): vol.Coerce(float),
                vol.Required(CONF_ELECTRICITY_RATE, default=DEFAULT_ELECTRICITY_RATE): vol.Coerce(float),
                vol.Required(CONF_DC_RATE, default=DEFAULT_DC_RATE): vol.Coerce(float),
                vol.Required(CONF_CURRENCY, default=DEFAULT_CURRENCY): vol.In(["$", "€", "£", "C$", "A$"]),
                vol.Optional(CONF_HERO_IMAGE, default=DEFAULT_HERO_IMAGE): str,
                vol.Optional(CONF_SIDEBAR_PANEL, default=DEFAULT_SIDEBAR_PANEL): bool,
                vol.Optional(CONF_EVSE_ENABLED, default=bool(detected_evse.get("evse_enabled", False))): bool,
                vol.Optional(
                    CONF_EVSE_PRESET, default=str(detected_evse.get("evse_preset", "chargepoint"))
                ): vol.In(SUPPORTED_EVSE_PRESETS),
                vol.Optional(CONF_EVSE_PREFIX, default=str(detected_evse.get("evse_prefix", ""))): str,
                vol.Optional(
                    CONF_EVSE_NAME, default=str(detected_evse.get("evse_name", "Home Charger"))
                ): str,
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema)

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> KiaEvCockpitOptionsFlow:
        """Return the options flow handler."""
        return KiaEvCockpitOptionsFlow(config_entry)


class KiaEvCockpitOptionsFlow(config_entries.OptionsFlow):
    """Allow updating theme, custom hero image, sidebar panel, rates, and EVSE live via UI."""

    def __init__(self, config_entry: config_entries.ConfigEntry) -> None:
        self._entry = config_entry

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage cockpit options."""
        if user_input is not None:
            merged = {**self._entry.options, **user_input}
            return self.async_create_entry(title="", data=merged)

        cur = {**self._entry.data, **self._entry.options}
        detected_evse = detect_evse_hardware(self.hass) or {}
        schema = vol.Schema(
            {
                vol.Required(CONF_THEME_MODE, default=cur.get(CONF_THEME_MODE, DEFAULT_THEME_MODE)): vol.In(
                    ["Auto", "Dark", "Light"]
                ),
                vol.Optional(CONF_SIDEBAR_PANEL, default=bool(cur.get(CONF_SIDEBAR_PANEL, DEFAULT_SIDEBAR_PANEL))): bool,
                vol.Optional(CONF_HERO_IMAGE, default=cur.get(CONF_HERO_IMAGE, DEFAULT_HERO_IMAGE)): str,
                vol.Required(
                    CONF_ELECTRICITY_RATE, default=cur.get(CONF_ELECTRICITY_RATE, DEFAULT_ELECTRICITY_RATE)
                ): vol.Coerce(float),
                vol.Required(CONF_DC_RATE, default=cur.get(CONF_DC_RATE, DEFAULT_DC_RATE)): vol.Coerce(float),
                vol.Optional(
                    CONF_EVSE_ENABLED, default=bool(cur.get(CONF_EVSE_ENABLED, detected_evse.get("evse_enabled", False)))
                ): bool,
                vol.Optional(
                    CONF_EVSE_PRESET,
                    default=str(cur.get(CONF_EVSE_PRESET, detected_evse.get("evse_preset", "chargepoint"))),
                ): vol.In(SUPPORTED_EVSE_PRESETS),
                vol.Optional(
                    CONF_EVSE_PREFIX,
                    default=str(cur.get(CONF_EVSE_PREFIX, detected_evse.get("evse_prefix", ""))),
                ): str,
                vol.Optional(
                    CONF_EVSE_NAME,
                    default=str(cur.get(CONF_EVSE_NAME, detected_evse.get("evse_name", "Home Charger"))),
                ): str,
                vol.Optional(CONF_NOTIFY_SERVICE, default=cur.get(CONF_NOTIFY_SERVICE, "")): str,
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
