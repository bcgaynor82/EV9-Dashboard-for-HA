"""Kia EV Cockpit — Turnkey Home Assistant Marketplace Integration (v4)."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall

from .const import (
    DOMAIN,
    FRONTEND_BUNDLE_FILENAME,
    FRONTEND_MODULE_URL,
    FRONTEND_STATIC_URL,
    PLATFORMS,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)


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


def _register_services(hass: HomeAssistant) -> None:
    """Register turnkey cockpit services (idempotent)."""
    if hass.services.has_service(DOMAIN, "hybrid_climate_start"):
        return

    async def _handle_hybrid_climate_start(call: ServiceCall) -> None:
        """Start climate via ha_kia_hyundai when available, else kia_uvo."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        target_sw = f"switch.{prefix}_climate"
        _LOGGER.debug("hybrid_climate_start invoked for prefix=%s", prefix)
        if hass.states.get(target_sw) is not None:
            await hass.services.async_call(
                "switch",
                "turn_on",
                {"entity_id": target_sw},
                blocking=False,
            )

    async def _handle_hybrid_climate_stop(call: ServiceCall) -> None:
        """Stop climate cleanly across ha_kia_hyundai and kia_uvo."""
        prefix = str(call.data.get("kia_prefix", "ev9")).strip().lower()
        target_sw = f"switch.{prefix}_climate"
        if hass.states.get(target_sw) is not None:
            await hass.services.async_call(
                "switch",
                "turn_off",
                {"entity_id": target_sw},
                blocking=False,
            )

    hass.services.async_register(DOMAIN, "hybrid_climate_start", _handle_hybrid_climate_start)
    hass.services.async_register(DOMAIN, "hybrid_climate_stop", _handle_hybrid_climate_stop)
