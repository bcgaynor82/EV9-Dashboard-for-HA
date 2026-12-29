"""Kia EV Cockpit — Turnkey Home Assistant Marketplace Integration (v4)."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url, async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.panel_custom import async_register_panel
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_SIDEBAR_PANEL,
    DEFAULT_KIA_PREFIX,
    DEFAULT_SIDEBAR_PANEL,
    DOMAIN,
    FRONTEND_BUNDLE_FILENAME,
    FRONTEND_MODULE_URL,
    FRONTEND_STATIC_URL,
    PANEL_URL_PATH,
    PANEL_WEBCOMPONENT,
    PLATFORMS,
    VERSION,
)
from .coordinator import KiaCockpitManager

_LOGGER = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def _async_sync_sidebar_panel(hass: HomeAssistant) -> None:
    """Mount or remove the turnkey Kia EV Sidebar Panel based on active config entries."""
    managers: list[KiaCockpitManager] = [
        mgr
        for mgr in hass.data.get(DOMAIN, {}).values()
        if isinstance(mgr, KiaCockpitManager)
    ]
    want_panel = any(
        bool(mgr._cfg.get(CONF_SIDEBAR_PANEL, DEFAULT_SIDEBAR_PANEL))
        for mgr in managers
    )
    mounted = bool(hass.data.get(DOMAIN, {}).get("_panel_registered"))
    if want_panel and not mounted:
        primary = managers[0]
        try:
            await async_register_panel(
                hass,
                webcomponent_name=PANEL_WEBCOMPONENT,
                frontend_url_path=PANEL_URL_PATH,
                sidebar_title="Kia EV",
                sidebar_icon="mdi:car-electric-outline",
                module_url=f"{FRONTEND_MODULE_URL}?v={VERSION}",
                config={"kia_prefix": primary.prefix, "vehicle_name": primary.vehicle_name},
                embed_iframe=False,
                require_admin=False,
            )
            hass.data.setdefault(DOMAIN, {})["_panel_registered"] = True
            _LOGGER.info("Registered Kia EV Cockpit sidebar panel at /%s", PANEL_URL_PATH)
        except Exception as err:
            _LOGGER.warning("Could not register Kia EV sidebar panel: %s", err)
    elif not want_panel and mounted:
        try:
            async_remove_panel(hass, PANEL_URL_PATH)
        except Exception:
            pass
        hass.data.setdefault(DOMAIN, {})["_panel_registered"] = False


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Register static frontend bundle path and services once at startup."""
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
    """Set up a Kia EV Cockpit config entry and start its reactive manager."""
    manager = KiaCockpitManager(hass, entry)
    await manager.async_start()
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = manager
    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await _async_sync_sidebar_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a Kia EV Cockpit config entry cleanly."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        manager: KiaCockpitManager | None = hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
        if manager is not None:
            await manager.async_stop()
        await _async_sync_sidebar_panel(hass)
    return unloaded


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry when options are updated via the UI."""
    await hass.config_entries.async_reload(entry.entry_id)


def _get_manager(hass: HomeAssistant, prefix: str | None = None) -> KiaCockpitManager | None:
    """Locate the KiaCockpitManager matching a vehicle prefix (or the first configured one)."""
    managers: list[KiaCockpitManager] = [
        mgr
        for mgr in hass.data.get(DOMAIN, {}).values()
        if isinstance(mgr, KiaCockpitManager)
    ]
    if not managers:
        return None
    target = str(prefix or "").strip().lower()
    if target:
        for mgr in managers:
            if mgr.prefix == target:
                return mgr
    return managers[0]


def _register_services(hass: HomeAssistant) -> None:
    """Register all turnkey Kia EV Cockpit services (idempotent)."""
    if hass.services.has_service(DOMAIN, "safe_action"):
        return

    async def _handle_safe_action(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is None:
            return
        await mgr.async_safe_action(
            str(call.data["target_action"]),
            str(call.data["target_entity"]),
            call.data.get("action_data"),
        )

    async def _handle_refresh_vehicle(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_refresh_vehicle()

    async def _handle_hybrid_climate_start(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_hybrid_climate_start()

    async def _handle_hybrid_climate_stop(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_hybrid_climate_stop()

    async def _handle_toggle_defrost(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_toggle_defrost()

    async def _handle_cycle_seat_climate(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_cycle_seat_climate(
                str(call.data["seat_entity"]),
                str(call.data.get("mode", "heat")),
            )

    async def _handle_cycle_steering_heat(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_cycle_steering_heat()

    async def _handle_save_comfort_preset(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_save_comfort_preset(str(call.data.get("preset", "winter")))

    async def _handle_apply_comfort_preset(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_apply_comfort_preset(str(call.data.get("preset", "winter")))

    async def _handle_charge_port_action(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_charge_port_action(str(call.data.get("action_type", "open")))

    async def _handle_set_charge_current(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_set_charge_current(str(call.data.get("level", "100%")))

    async def _handle_shift_off_peak_time(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mgr.shift_off_peak_time(
                str(call.data.get("boundary", "start")),
                int(call.data.get("minutes", 30)),
            )

    async def _handle_apply_off_peak_schedule(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mode_opt = call.data.get("mode")
            await mgr.async_apply_off_peak_schedule(str(mode_opt) if mode_opt else None)

    async def _handle_apply_model_preset(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mgr.apply_model_preset(str(call.data.get("model", "ev9")))

    async def _handle_update_config(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mgr.update_config(dict(call.data))

    async def _handle_auto_detect_evse(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mgr.auto_detect_evse()

    async def _handle_step_target_temp(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_step_target_temp(int(call.data.get("delta", 1)))

    async def _handle_step_departure_temp(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            mgr.step_departure_temp(int(call.data.get("delta", 1)))

    async def _handle_toggle_one_shot_100(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_toggle_one_shot_100()

    async def _handle_set_windows_action(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_set_windows_action(
                str(call.data.get("scope", "all")),
                str(call.data.get("mode", "0")),
            )

    async def _handle_notify(call: ServiceCall) -> None:
        mgr = _get_manager(hass, call.data.get("kia_prefix", DEFAULT_KIA_PREFIX))
        if mgr is not None:
            await mgr.async_notify(
                str(call.data.get("title", f"{mgr.vehicle_name} Cockpit")),
                str(call.data.get("message", "")),
                tag=str(call.data.get("tag", "")),
            )

    for name, handler in (
        ("safe_action", _handle_safe_action),
        ("refresh_vehicle", _handle_refresh_vehicle),
        ("step_target_temp", _handle_step_target_temp),
        ("step_departure_temp", _handle_step_departure_temp),
        ("toggle_one_shot_100", _handle_toggle_one_shot_100),
        ("hybrid_climate_start", _handle_hybrid_climate_start),
        ("hybrid_climate_stop", _handle_hybrid_climate_stop),
        ("toggle_defrost", _handle_toggle_defrost),
        ("cycle_seat_climate", _handle_cycle_seat_climate),
        ("cycle_steering_heat", _handle_cycle_steering_heat),
        ("save_comfort_preset", _handle_save_comfort_preset),
        ("apply_comfort_preset", _handle_apply_comfort_preset),
        ("charge_port_action", _handle_charge_port_action),
        ("set_charge_current", _handle_set_charge_current),
        ("set_windows_action", _handle_set_windows_action),
        ("shift_off_peak_time", _handle_shift_off_peak_time),
        ("apply_off_peak_schedule", _handle_apply_off_peak_schedule),
        ("apply_model_preset", _handle_apply_model_preset),
        ("update_config", _handle_update_config),
        ("auto_detect_evse", _handle_auto_detect_evse),
        ("notify", _handle_notify),
    ):
        hass.services.async_register(DOMAIN, name, handler)
