"""Kia EV Cockpit — Turnkey Home Assistant Marketplace Integration (v4)."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_KIA_PREFIX,
    CONF_PRESET_SUMMER,
    CONF_PRESET_WINTER,
    DEFAULT_PRESET_SUMMER,
    DEFAULT_PRESET_WINTER,
    DOMAIN,
    FRONTEND_BUNDLE_FILENAME,
    FRONTEND_MODULE_URL,
    FRONTEND_STATIC_URL,
    PLATFORMS,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

VALID_SEAT_MODES = {
    "High Heat",
    "Medium Heat",
    "Low Heat",
    "High Cool",
    "Medium Cool",
    "Low Cool",
}
VALID_WHEEL_MODES = {"Off", "Low", "High", "On", "Auto"}


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Register static frontend bundle path once at startup."""
    hass.data.setdefault(DOMAIN, {})
    frontend_dir = Path(__file__).parent / "frontend"
    bundle_path = frontend_dir / FRONTEND_BUNDLE_FILENAME

    if frontend_dir.is_dir():
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    FRONTEND_STATIC_URL,
                    str(frontend_dir),
                    cache_headers=True,
                )
            ]
        )
        if bundle_path.is_file():
            add_extra_js_url(hass, f"{FRONTEND_MODULE_URL}?v={VERSION}")
            _LOGGER.info("Registered Kia EV Cockpit frontend module at %s", FRONTEND_MODULE_URL)

    _register_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up a Kia EV Cockpit config entry."""
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {
        **entry.data,
        **entry.options,
    }
    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a Kia EV Cockpit config entry."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
    return unloaded


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry when options are updated via the UI."""
    await hass.config_entries.async_reload(entry.entry_id)


def _find_entry_for_prefix(hass: HomeAssistant, prefix: str) -> ConfigEntry | None:
    """Locate the ConfigEntry matching a Kia vehicle prefix."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if str(entry.data.get(CONF_KIA_PREFIX, "")).strip().lower() == prefix:
            return entry
    entries = hass.config_entries.async_entries(DOMAIN)
    return entries[0] if entries else None


def _state_or(hass: HomeAssistant, entity_id: str, default: str = "Off") -> str:
    st = hass.states.get(entity_id)
    if st is None or st.state in ("unknown", "unavailable", ""):
        return default
    return st.state


def _register_services(hass: HomeAssistant) -> None:
    """Register turnkey cockpit services (idempotent)."""
    if hass.services.has_service(DOMAIN, "hybrid_climate_start"):
        return

    async def _handle_hybrid_climate_start(call: ServiceCall) -> None:
        """Start climate via ha_kia_hyundai when available, else kia_uvo."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        clim_ctrl = hass.states.get(f"climate.{prefix}_climate_control")
        raw_t = (clim_ctrl.attributes.get("temperature") if clim_ctrl else None) or 72
        temp = int(round(float(raw_t)))

        seat_driver = f"select.{prefix}_seat_driver_with_climate"
        if hass.states.get(seat_driver) is not None and hass.services.has_service(
            "ha_kia_hyundai", "start_climate"
        ):
            payload: dict[str, Any] = {
                "climate": True,
                "temperature": temp,
                "defrost": _state_or(hass, f"switch.{prefix}_front_defrost_with_climate", "off") == "on",
                "heating": _state_or(hass, f"switch.{prefix}_rear_defrost_with_climate", "off") == "on",
            }
            wh = _state_or(hass, f"select.{prefix}_steering_wheel_heat_with_climate")
            if wh in VALID_WHEEL_MODES:
                payload["steering_wheel_heat"] = wh
            for field, ent in (
                ("driver_seat", f"select.{prefix}_seat_driver_with_climate"),
                ("passenger_seat", f"select.{prefix}_seat_passenger_with_climate"),
                ("left_rear_seat", f"select.{prefix}_seat_left_rear_with_climate"),
                ("right_rear_seat", f"select.{prefix}_seat_right_rear_with_climate"),
            ):
                val = _state_or(hass, ent)
                if val in VALID_SEAT_MODES:
                    payload[field] = val
            await hass.services.async_call("ha_kia_hyundai", "start_climate", payload, blocking=False)
            return

        target_sw = f"switch.{prefix}_climate"
        if hass.states.get(target_sw) is not None:
            await hass.services.async_call(
                "switch", "turn_on", {"entity_id": target_sw}, blocking=False
            )

    async def _handle_hybrid_climate_stop(call: ServiceCall) -> None:
        """Stop climate cleanly across ha_kia_hyundai and kia_uvo."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        stop_btn = f"button.{prefix}_remote_stop"
        if hass.states.get(stop_btn) is not None and _state_or(hass, f"binary_sensor.{prefix}_hvac", "off") == "on":
            await hass.services.async_call(
                "button", "press", {"entity_id": stop_btn}, blocking=False
            )
            return

        target_sw = f"switch.{prefix}_climate"
        if hass.states.get(target_sw) is not None:
            await hass.services.async_call(
                "switch", "turn_off", {"entity_id": target_sw}, blocking=False
            )

    async def _handle_save_comfort_preset(call: ServiceCall) -> None:
        """Snapshot current target temp, 4 seats, wheel, and defrosts into Winter or Summer."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        preset = "winter" if str(call.data.get("preset", "winter")).lower() == "winter" else "summer"
        entry = _find_entry_for_prefix(hass, prefix)
        if entry is None:
            return
        clim = hass.states.get(f"climate.{prefix}_climate_control")
        raw_t = (clim.attributes.get("temperature") if clim else None) or 72
        snap = {
            "t": int(round(float(raw_t))),
            "d": _state_or(hass, f"select.{prefix}_seat_driver_with_climate"),
            "p": _state_or(hass, f"select.{prefix}_seat_passenger_with_climate"),
            "lr": _state_or(hass, f"select.{prefix}_seat_left_rear_with_climate"),
            "rr": _state_or(hass, f"select.{prefix}_seat_right_rear_with_climate"),
            "w": _state_or(hass, f"select.{prefix}_steering_wheel_heat_with_climate"),
            "fd": 1 if _state_or(hass, f"switch.{prefix}_front_defrost_with_climate", "off") == "on" else 0,
            "rd": 1 if _state_or(hass, f"switch.{prefix}_rear_defrost_with_climate", "off") == "on" else 0,
        }
        key = CONF_PRESET_WINTER if preset == "winter" else CONF_PRESET_SUMMER
        hass.config_entries.async_update_entry(entry, options={**entry.options, key: snap})

    async def _handle_apply_comfort_preset(call: ServiceCall) -> None:
        """Apply a saved custom Winter, Summer, or Clear comfort preset."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        preset = str(call.data.get("preset", "clear")).lower()
        if preset == "clear":
            for ent in (
                f"select.{prefix}_seat_driver_with_climate",
                f"select.{prefix}_seat_passenger_with_climate",
                f"select.{prefix}_seat_left_rear_with_climate",
                f"select.{prefix}_seat_right_rear_with_climate",
                f"select.{prefix}_steering_wheel_heat_with_climate",
            ):
                if hass.states.get(ent) is not None:
                    await hass.services.async_call(
                        "select", "select_option", {"entity_id": ent, "option": "Off"}, blocking=False
                    )
            for sw in (
                f"switch.{prefix}_front_defrost_with_climate",
                f"switch.{prefix}_rear_defrost_with_climate",
            ):
                if hass.states.get(sw) is not None:
                    await hass.services.async_call("switch", "turn_off", {"entity_id": sw}, blocking=False)
            return

        entry = _find_entry_for_prefix(hass, prefix)
        key = CONF_PRESET_WINTER if preset == "winter" else CONF_PRESET_SUMMER
        default_cfg = DEFAULT_PRESET_WINTER if preset == "winter" else DEFAULT_PRESET_SUMMER
        saved = entry.options.get(key) if entry else None
        cfg = {**default_cfg, **(saved if isinstance(saved, dict) else {})}

        clim_ent = f"climate.{prefix}_climate_control"
        if hass.states.get(clim_ent) is not None and "t" in cfg:
            await hass.services.async_call(
                "climate", "set_temperature", {"entity_id": clim_ent, "temperature": cfg["t"]}, blocking=False
            )
        for k, ent in (
            ("d", f"select.{prefix}_seat_driver_with_climate"),
            ("p", f"select.{prefix}_seat_passenger_with_climate"),
            ("lr", f"select.{prefix}_seat_left_rear_with_climate"),
            ("rr", f"select.{prefix}_seat_right_rear_with_climate"),
            ("w", f"select.{prefix}_steering_wheel_heat_with_climate"),
        ):
            if hass.states.get(ent) is not None:
                await hass.services.async_call(
                    "select", "select_option", {"entity_id": ent, "option": str(cfg[k])}, blocking=False
                )
        for k, sw in (
            ("fd", f"switch.{prefix}_front_defrost_with_climate"),
            ("rd", f"switch.{prefix}_rear_defrost_with_climate"),
        ):
            if hass.states.get(sw) is not None:
                svc = "turn_on" if int(cfg[k]) == 1 else "turn_off"
                await hass.services.async_call("switch", svc, {"entity_id": sw}, blocking=False)

    hass.services.async_register(DOMAIN, "hybrid_climate_start", _handle_hybrid_climate_start)
    hass.services.async_register(DOMAIN, "hybrid_climate_stop", _handle_hybrid_climate_stop)
    hass.services.async_register(DOMAIN, "save_comfort_preset", _handle_save_comfort_preset)
    hass.services.async_register(DOMAIN, "apply_comfort_preset", _handle_apply_comfort_preset)
