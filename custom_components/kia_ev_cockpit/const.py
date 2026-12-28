"""Constants for the Kia EV Cockpit Home Assistant Marketplace integration."""

from __future__ import annotations

DOMAIN = "kia_ev_cockpit"
VERSION = "4.0.0-alpha.1"

FRONTEND_STATIC_URL = "/kia_ev_cockpit"
FRONTEND_BUNDLE_FILENAME = "kia-ev-cockpit.js"
FRONTEND_MODULE_URL = f"{FRONTEND_STATIC_URL}/{FRONTEND_BUNDLE_FILENAME}"

PLATFORMS: tuple[str, ...] = ("sensor", "binary_sensor")

CONF_VEHICLE_NAME = "vehicle_name"
CONF_KIA_PREFIX = "kia_prefix"
CONF_BATTERY_KWH = "battery_kwh"
CONF_ELECTRICITY_RATE = "electricity_rate"
CONF_DC_RATE = "dc_rate"
CONF_CURRENCY = "currency"
CONF_EVSE_ENABLED = "evse_enabled"
CONF_EVSE_PRESET = "evse_preset"
CONF_EVSE_PREFIX = "evse_prefix"
CONF_EVSE_NAME = "evse_name"
CONF_THEME_MODE = "theme_mode"
CONF_HERO_IMAGE = "hero_image"
CONF_PRESET_WINTER = "preset_winter"
CONF_PRESET_SUMMER = "preset_summer"

DEFAULT_VEHICLE_NAME = "EV9"
DEFAULT_KIA_PREFIX = "ev9"
DEFAULT_BATTERY_KWH = 99.8
DEFAULT_ELECTRICITY_RATE = 0.15
DEFAULT_DC_RATE = 0.48
DEFAULT_CURRENCY = "$"
DEFAULT_THEME_MODE = "Auto"
DEFAULT_HERO_IMAGE = "/local/ev9/hero.png"

DEFAULT_PRESET_WINTER: dict[str, object] = {
    "t": 74,
    "d": "High Heat",
    "p": "Off",
    "lr": "Off",
    "rr": "Off",
    "w": "High",
    "fd": 1,
    "rd": 1,
}

DEFAULT_PRESET_SUMMER: dict[str, object] = {
    "t": 68,
    "d": "High Cool",
    "p": "High Cool",
    "lr": "Off",
    "rr": "Off",
    "w": "Off",
    "fd": 0,
    "rd": 0,
}

VEHICLE_MODEL_PRESETS: tuple[str, ...] = ("EV9", "EV6", "Niro EV", "EV3")

SUPPORTED_EVSE_PRESETS: tuple[str, ...] = (
    "chargepoint",
    "wallbox",
    "tesla",
    "ocpp",
    "openevse",
    "emporia",
    "easee",
    "zaptec",
    "custom",
)
