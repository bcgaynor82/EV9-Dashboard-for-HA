"""UI Config Flow & Options Flow for Kia EV Cockpit (multi-vehicle & EVSE auto-discovery)."""

from __future__ import annotations

import re
from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import FlowResult

from .const import (
    CONF_BATTERY_KWH,
    CONF_CALENDAR_ENTITY,
    CONF_CURRENCY,
    CONF_DC_RATE,
    CONF_ELECTRICITY_RATE,
    CONF_EVSE_AMP_ENTITY,
    CONF_EVSE_CONTROL_ENTITY,
    CONF_EVSE_COST_ENTITY,
    CONF_EVSE_ENABLED,
    CONF_EVSE_ENERGY_ENTITY,
    CONF_EVSE_NAME,
    CONF_EVSE_POWER_ENTITY,
    CONF_EVSE_PREFIX,
    CONF_EVSE_PRESET,
    CONF_EVSE_STATUS_ENTITY,
    CONF_HERO_IMAGE,
    CONF_KIA_PREFIX,
    CONF_NOTIFY_SERVICE,
    CONF_SOLAR_SURPLUS_ENTITY,
    CONF_TARIFF_ENTITY,
    CONF_THEME_MODE,
    CONF_VEHICLE_NAME,
    CONF_WEATHER_ENTITY,
    CONF_WORKDAY_ENTITY,
    DEFAULT_BATTERY_KWH,
    DEFAULT_CURRENCY,
    DEFAULT_DC_RATE,
    DEFAULT_ELECTRICITY_RATE,
    DEFAULT_HERO_IMAGE,
    DEFAULT_KIA_PREFIX,
    DEFAULT_THEME_MODE,
    DEFAULT_VEHICLE_NAME,
    DOMAIN,
    SUPPORTED_EVSE_PRESETS,
)
from .coordinator import detect_evse_hardware

KIA_SOC_RE = re.compile(r"^sensor\.([a-z0-9_]+)_ev_battery_level$")


def _detect_kia_prefixes(hass: HomeAssistant, exclude: set[str] | None = None) -> list[str]:
    """Scan live Home Assistant states for all unconfigured kia_uvo EV prefixes."""
    seen: list[str] = []
    skip = exclude or set()
    for state in hass.states.async_all("sensor"):
        m = KIA_SOC_RE.match(state.entity_id)
        if m:
            pfx = m.group(1)
            if pfx not in skip and pfx not in seen:
                seen.append(pfx)
    return seen


class KiaEvCockpitConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a zero-YAML UI setup flow for Kia EV Cockpit."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Step 1: Vehicle identity, multi-vehicle prefix + EVSE auto-detection, and rates."""
        existing_prefixes = {
            str(entry.data.get(CONF_KIA_PREFIX, "")).strip().lower()
            for entry in self._async_current_entries()
        }
        detected_list = _detect_kia_prefixes(self.hass, exclude=existing_prefixes)
        detected_prefix = detected_list[0] if detected_list else DEFAULT_KIA_PREFIX
        default_name = (
            detected_prefix.upper().replace("_", " ")
            if detected_list
            else DEFAULT_VEHICLE_NAME
        )
        detected_evse = detect_evse_hardware(self.hass) or {}

        if user_input is not None:
            prefix = str(user_input[CONF_KIA_PREFIX]).strip().lower()
            await self.async_set_unique_id(f"{DOMAIN}_{prefix}")
            self._abort_if_unique_id_configured()
            return self.async_create_entry(
                title=f"Kia {user_input[CONF_VEHICLE_NAME]} Cockpit",
                data={**user_input, CONF_KIA_PREFIX: prefix},
            )

        prefix_validator: Any = vol.In(detected_list) if len(detected_list) > 1 else str

        schema = vol.Schema(
            {
                vol.Required(CONF_VEHICLE_NAME, default=default_name): str,
                vol.Required(CONF_KIA_PREFIX, default=detected_prefix): prefix_validator,
                vol.Required(CONF_BATTERY_KWH, default=DEFAULT_BATTERY_KWH): vol.Coerce(float),
                vol.Required(CONF_ELECTRICITY_RATE, default=DEFAULT_ELECTRICITY_RATE): vol.Coerce(float),
                vol.Required(CONF_DC_RATE, default=DEFAULT_DC_RATE): vol.Coerce(float),
                vol.Required(CONF_CURRENCY, default=DEFAULT_CURRENCY): vol.In(["$", "€", "£", "C$", "A$"]),
                vol.Optional(CONF_HERO_IMAGE, default=DEFAULT_HERO_IMAGE): str,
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
        """Return the options flow handler (uses built-in self.config_entry)."""
        return KiaEvCockpitOptionsFlow()


class KiaEvCockpitOptionsFlow(config_entries.OptionsFlow):
    """Allow updating theme, hero, rates, custom EVSE, smart charging & calendar bindings live."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage cockpit options."""
        if user_input is not None:
            prev_rev = int(self.config_entry.options.get("_options_rev", 0) or 0)
            merged = {**self.config_entry.options, **user_input, "_options_rev": prev_rev + 1}
            return self.async_create_entry(title="", data=merged)

        # Read live coordinator data first when loaded so UI Options Flow never shows stale values
        mgr = self.hass.data.get(DOMAIN, {}).get(self.config_entry.entry_id)
        live = getattr(mgr, "data", {}) if mgr is not None else {}
        cur = {**self.config_entry.data, **self.config_entry.options, **live}
        detected_evse = detect_evse_hardware(self.hass) or {}

        schema = vol.Schema(
            {
                vol.Required(CONF_THEME_MODE, default=cur.get(CONF_THEME_MODE, DEFAULT_THEME_MODE)): vol.In(
                    ["Auto", "Dark", "Light"]
                ),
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
                vol.Optional(CONF_EVSE_POWER_ENTITY, default=str(cur.get(CONF_EVSE_POWER_ENTITY, ""))): str,
                vol.Optional(CONF_EVSE_ENERGY_ENTITY, default=str(cur.get(CONF_EVSE_ENERGY_ENTITY, ""))): str,
                vol.Optional(CONF_EVSE_STATUS_ENTITY, default=str(cur.get(CONF_EVSE_STATUS_ENTITY, ""))): str,
                vol.Optional(CONF_EVSE_COST_ENTITY, default=str(cur.get(CONF_EVSE_COST_ENTITY, ""))): str,
                vol.Optional(CONF_EVSE_CONTROL_ENTITY, default=str(cur.get(CONF_EVSE_CONTROL_ENTITY, ""))): str,
                vol.Optional(CONF_EVSE_AMP_ENTITY, default=str(cur.get(CONF_EVSE_AMP_ENTITY, ""))): str,
                vol.Optional(CONF_TARIFF_ENTITY, default=str(cur.get(CONF_TARIFF_ENTITY, ""))): str,
                vol.Optional(CONF_SOLAR_SURPLUS_ENTITY, default=str(cur.get(CONF_SOLAR_SURPLUS_ENTITY, ""))): str,
                vol.Optional(CONF_WEATHER_ENTITY, default=str(cur.get(CONF_WEATHER_ENTITY, ""))): str,
                vol.Optional(CONF_WORKDAY_ENTITY, default=str(cur.get(CONF_WORKDAY_ENTITY, ""))): str,
                vol.Optional(CONF_CALENDAR_ENTITY, default=str(cur.get(CONF_CALENDAR_ENTITY, ""))): str,
                vol.Optional(CONF_NOTIFY_SERVICE, default=cur.get(CONF_NOTIFY_SERVICE, "")): str,
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
