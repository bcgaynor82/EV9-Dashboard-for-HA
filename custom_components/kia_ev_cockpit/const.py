"""Constants for the Kia EV Cockpit Home Assistant Marketplace integration."""

from __future__ import annotations

from typing import Any

DOMAIN = "kia_ev_cockpit"
VERSION = "4.2.0"

FRONTEND_STATIC_URL = "/kia_ev_cockpit"
FRONTEND_BUNDLE_FILENAME = "kia-ev-cockpit.js"
FRONTEND_MODULE_URL = f"{FRONTEND_STATIC_URL}/{FRONTEND_BUNDLE_FILENAME}"
BUNDLED_HERO_IMAGE = f"{FRONTEND_STATIC_URL}/assets/ev9.png"

PLATFORMS: tuple[str, ...] = (
    "sensor",
    "binary_sensor",
    "switch",
    "number",
    "select",
    "time",
)

STORAGE_VERSION = 1

# Config & Option keys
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
CONF_EVSE_POWER_ENTITY = "evse_power_entity"
CONF_EVSE_ENERGY_ENTITY = "evse_energy_entity"
CONF_EVSE_STATUS_ENTITY = "evse_status_entity"
CONF_EVSE_COST_ENTITY = "evse_cost_entity"
CONF_EVSE_CONTROL_ENTITY = "evse_control_entity"
CONF_EVSE_AMP_ENTITY = "evse_amp_entity"
CONF_TARIFF_ENTITY = "tariff_entity"
CONF_SOLAR_SURPLUS_ENTITY = "solar_surplus_entity"
CONF_WEATHER_ENTITY = "weather_entity"
CONF_WORKDAY_ENTITY = "workday_entity"
CONF_CALENDAR_ENTITY = "calendar_entity"
CONF_THEME_MODE = "theme_mode"
CONF_HERO_IMAGE = "hero_image"
CONF_NOTIFY_SERVICE = "notify_service"
CONF_PRESET_WINTER = "preset_winter"
CONF_PRESET_SUMMER = "preset_summer"

# Defaults
DEFAULT_VEHICLE_NAME = "EV9"
DEFAULT_KIA_PREFIX = "ev9"
DEFAULT_BATTERY_KWH = 99.8
DEFAULT_ELECTRICITY_RATE = 0.15
DEFAULT_DC_RATE = 0.48
DEFAULT_CURRENCY = "$"
DEFAULT_THEME_MODE = "Auto"
DEFAULT_HERO_IMAGE = BUNDLED_HERO_IMAGE
DEFAULT_CHARGE_EFFICIENCY = 0.90
DEFAULT_HOME_CHARGE_KW = 9.6
DEFAULT_LOW_12V = 60.0
DEFAULT_WAKE_COOLDOWN_SEC = 180

DEFAULT_PRESET_WINTER: dict[str, Any] = {
    "t": 74,
    "d": "High Heat",
    "p": "Off",
    "lr": "Off",
    "rr": "Off",
    "w": "High",
    "fd": 1,
    "rd": 1,
}

DEFAULT_PRESET_WINTER_C: dict[str, Any] = {**DEFAULT_PRESET_WINTER, "t": 23}

DEFAULT_PRESET_SUMMER: dict[str, Any] = {
    "t": 68,
    "d": "High Cool",
    "p": "High Cool",
    "lr": "Off",
    "rr": "Off",
    "w": "Off",
    "fd": 0,
    "rd": 0,
}

DEFAULT_PRESET_SUMMER_C: dict[str, Any] = {**DEFAULT_PRESET_SUMMER, "t": 20}

# Vehicle presets (name, battery_kwh, port_x, port_y, port_side)
VEHICLE_MODEL_PRESETS: dict[str, dict[str, Any]] = {
    "ev9": {
        "name": "EV9",
        "battery_kwh": 99.8,
        "port_x": 27.6,
        "port_y": 46.0,
        "port_side": "Left",
    },
    "ev6": {
        "name": "EV6",
        "battery_kwh": 77.4,
        "port_x": 22.0,
        "port_y": 48.0,
        "port_side": "Left",
    },
    "niro_ev": {
        "name": "Niro EV",
        "battery_kwh": 64.8,
        "port_x": 78.0,
        "port_y": 54.0,
        "port_side": "Right",
    },
    "ev3": {
        "name": "EV3",
        "battery_kwh": 81.4,
        "port_x": 72.0,
        "port_y": 48.0,
        "port_side": "Right",
    },
}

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

# Brand-specific EVSE entity suffix templates ({p} = evse_prefix)
EVSE_BRAND_SUFFIXES: dict[str, dict[str, str]] = {
    "chargepoint": {
        "status": "sensor.{p}_charging_status",
        "power": "sensor.{p}_power_output",
        "energy": "sensor.{p}_energy_output",
        "cost": "sensor.{p}_session_cost",
        "range": "sensor.{p}_miles_added",
    },
    "wallbox": {
        "status": "sensor.{p}_status_description",
        "power": "sensor.{p}_charging_power",
        "energy": "sensor.{p}_added_energy",
        "cost": "",
        "range": "sensor.{p}_added_range",
    },
    "tesla": {
        "status": "sensor.{p}_status",
        "power": "sensor.{p}_power",
        "energy": "sensor.{p}_session_energy",
        "cost": "",
        "range": "",
    },
    "ocpp": {
        "status": "sensor.{p}_status_connector",
        "power": "sensor.{p}_power_active_import",
        "energy": "sensor.{p}_energy_session",
        "cost": "",
        "range": "",
    },
    "openevse": {
        "status": "sensor.{p}_status",
        "power": "sensor.{p}_current_power_usage",
        "energy": "sensor.{p}_usage_this_session",
        "cost": "",
        "range": "",
    },
    "emporia": {
        "status": "sensor.{p}_status",
        "power": "sensor.{p}_power",
        "energy": "sensor.{p}_session_energy",
        "cost": "",
        "range": "",
    },
    "easee": {
        "status": "sensor.{p}_status",
        "power": "sensor.{p}_power",
        "energy": "sensor.{p}_session_energy",
        "cost": "",
        "range": "",
    },
    "zaptec": {
        "status": "sensor.{p}_charger_mode",
        "power": "sensor.{p}_charge_power",
        "energy": "sensor.{p}_energy_meter",
        "cost": "",
        "range": "",
    },
}

ACTIVE_EVSE_STATUSES: frozenset[str] = frozenset(
    {"charging", "in_use", "on", "active", "delivering"}
)

THEME_MODES: tuple[str, ...] = ("Auto", "Dark", "Light")
AC_CURRENT_LEVELS: tuple[str, ...] = ("100%", "90%", "60%")
OFF_PEAK_MODES: tuple[str, ...] = ("Off", "Off-Peak Only", "Prefer Off-Peak")
CHARGE_ANIM_STYLES: tuple[str, ...] = ("Wallbox", "Tether", "Beacon")
PORT_SIDES: tuple[str, ...] = ("Left", "Right")
CLOSURE_STYLES: tuple[str, ...] = ("Silhouette Pins", "Universal Pill")
SOC_BAR_STYLES: tuple[str, ...] = ("Classic EV", "Minimalist", "Mint-Emerald")
TABLET_LAYOUTS: tuple[str, ...] = ("Auto", "2-Col Split", "Hero Focus", "3-Col Wide")
SMART_CHARGE_MODES: tuple[str, ...] = ("Off", "Off-Peak Window", "Dynamic Tariff", "Solar Surplus")
DEPARTURE_COMFORT_MODES: tuple[str, ...] = ("Auto by Weather", "Winter Preset", "Summer Preset", "Cabin Only")
CURRENCIES: tuple[str, ...] = ("$", "€", "£", "C$", "A$")
ISO_CURRENCY_CODES: dict[str, str] = {
    "$": "USD",
    "€": "EUR",
    "£": "GBP",
    "C$": "CAD",
    "A$": "AUD",
}
CUMULATIVE_EVSE_PRESETS: frozenset[str] = frozenset({"zaptec"})

VALID_SEAT_MODES: tuple[str, ...] = (
    "High Heat",
    "Medium Heat",
    "Low Heat",
    "High Cool",
    "Medium Cool",
    "Low Cool",
)
VALID_WHEEL_MODES: tuple[str, ...] = ("Off", "Low", "High", "On", "Auto")

# Actionable mobile notification identifiers
NOTIF_ACTION_LOCK = "EV9_LOCK_NOW"
NOTIF_ACTION_START_CHARGE = "EV9_START_CHARGE"
NOTIF_ACTION_STOP_CLIMATE = "EV9_STOP_CLIMATE"
NOTIF_ACTION_REFRESH = "EV9_REFRESH"

# v4.2 Atelier constants (100% additive; backwards-compatible with v4.1)
CABIN_MODES: tuple[str, ...] = ("Standard", "Pet / Keep", "Camp / V2L")
DEFAULT_DOCK_SLOTS: tuple[str, ...] = ("lock", "climate", "port", "location")
ALLOWED_DOCK_BUILTIN_SLOTS: frozenset[str] = frozenset(
    {"lock", "climate", "port", "charge", "location", "defrost", "custom"}
)
DEFAULT_ICE_MPG = 26.0
DEFAULT_GAS_PRICE = 3.65

