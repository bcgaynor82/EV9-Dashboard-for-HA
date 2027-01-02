"""Native derived telemetry, HA Energy Dashboard lifetime sensors & ledger sensors for Kia EV Cockpit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfPower
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, ISO_CURRENCY_CODES
from .coordinator import KiaCockpitManager
from .entity import KiaCockpitEntity


def _iso_currency(symbol: str) -> str:
    """Map display currency symbol to ISO 4217 currency code for HA Monetary device class."""
    return ISO_CURRENCY_CODES.get(str(symbol or "$").strip(), "USD")


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Kia EV Cockpit native sensor entities."""
    manager: KiaCockpitManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            KiaSessionEnergySensor(manager),
            KiaSessionCostSensor(manager),
            KiaSessionRangeSensor(manager),
            KiaEfficiencySensor(manager),
            KiaEnergyToLimitSensor(manager),
            KiaCostToLimitSensor(manager),
            KiaMonthlyEnergySensor(manager),
            KiaMonthlyCostSensor(manager),
            KiaLifetimeEnergySensor(manager),
            KiaLifetimeHomeEnergySensor(manager),
            KiaLifetimeDcfcEnergySensor(manager),
            KiaLifetimeCostSensor(manager),
            KiaPendingActionSensor(manager),
            KiaEvsePowerSensor(manager),
            KiaEvseStatusSensor(manager),
            Kia12VHealthSensor(manager),
            KiaParkedDurationSensor(manager),
            KiaApiCallsTodaySensor(manager),
        ]
    )


class KiaSessionEnergySensor(KiaCockpitEntity, SensorEntity):
    """Live or last completed charging session energy (kWh) — HA Core TOTAL state class compliant."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "session_kwh", "Session Energy", "mdi:lightning-bolt")

    @property
    def native_value(self) -> float:
        return float(self._manager.compute_live_session()["kwh"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        sess = self._manager.compute_live_session()
        return {
            "source": sess["source"],
            "active": sess["active"],
            "dc_fast": sess["dc"],
        }


class KiaSessionCostSensor(KiaCockpitEntity, SensorEntity):
    """Live or last completed charging session cost."""

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "session_cost", "Session Cost", "mdi:cash")

    @property
    def native_unit_of_measurement(self) -> str:
        return _iso_currency(str(self._manager.data.get("currency", "$")))

    @property
    def native_value(self) -> float:
        return float(self._manager.compute_live_session()["cost"])


class KiaSessionRangeSensor(KiaCockpitEntity, SensorEntity):
    """Estimated range added in live or last completed session."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "session_range_added", "Session Range Added", "mdi:map-marker-distance")

    @property
    def native_value(self) -> float:
        return float(self._manager.compute_live_session()["range"])


class KiaEfficiencySensor(KiaCockpitEntity, SensorEntity):
    """Smoothed real-world driving efficiency (mi/kWh or km/kWh)."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "efficiency", "Driving Efficiency", "mdi:speedometer")

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("efficiency", 0.0)), 2)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "charge_efficiency": self._manager.data.get("charge_efficiency", 0.90),
            "electricity_rate": self._manager.data.get("electricity_rate", 0.15),
        }


class KiaEnergyToLimitSensor(KiaCockpitEntity, SensorEntity):
    """Estimated kWh needed to reach active AC or DC charging cap (HA Core compliant energy storage)."""

    _attr_device_class = getattr(SensorDeviceClass, "ENERGY_STORAGE", SensorDeviceClass.ENERGY)
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = None

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "energy_to_limit", "Energy to Limit", "mdi:battery-charging-high")

    @property
    def native_value(self) -> float:
        return self._manager.compute_energy_to_limit()


class KiaCostToLimitSensor(KiaCockpitEntity, SensorEntity):
    """Estimated electricity cost to reach active AC or DC charging cap."""

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_state_class = None

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "cost_to_limit", "Cost to Limit", "mdi:currency-usd")

    @property
    def native_unit_of_measurement(self) -> str:
        return _iso_currency(str(self._manager.data.get("currency", "$")))

    @property
    def native_value(self) -> float:
        return self._manager.compute_cost_to_limit()


class KiaMonthlyEnergySensor(KiaCockpitEntity, SensorEntity):
    """Monthly charging energy ledger with Weekly, YTD & rolling Session History attributes."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "monthly_kwh", "Monthly Energy", "mdi:calendar-month-outline")

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("month_kwh", 0.0)), 1)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "week_kwh": round(float(self._manager.data.get("week_kwh", 0.0)), 1),
            "year_kwh": round(float(self._manager.data.get("year_kwh", 0.0)), 1),
            "month_sessions": int(self._manager.data.get("month_sessions", 0)),
            "lifetime_kwh": round(float(self._manager.data.get("lifetime_kwh", 0.0)), 2),
            "lifetime_home_kwh": round(float(self._manager.data.get("lifetime_home_kwh", 0.0)), 2),
            "lifetime_dcfc_kwh": round(float(self._manager.data.get("lifetime_dcfc_kwh", 0.0)), 2),
            "sessions": list(self._manager.data.get("session_history") or [])[:25],
            "total_logged_sessions": len(self._manager.data.get("session_history") or []),
        }


class KiaMonthlyCostSensor(KiaCockpitEntity, SensorEntity):
    """Monthly charging cost ledger with Weekly & YTD attributes."""

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "monthly_cost", "Monthly Cost", "mdi:cash-multiple")

    @property
    def native_unit_of_measurement(self) -> str:
        return _iso_currency(str(self._manager.data.get("currency", "$")))

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("month_cost", 0.0)), 2)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "week_cost": round(float(self._manager.data.get("week_cost", 0.0)), 2),
            "year_cost": round(float(self._manager.data.get("year_cost", 0.0)), 2),
            "lifetime_cost": round(float(self._manager.data.get("lifetime_cost", 0.0)), 2),
        }


class KiaLifetimeEnergySensor(KiaCockpitEntity, SensorEntity):
    """Monotonic lifetime charging energy for Home Assistant Energy Dashboard (Individual Devices)."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "lifetime_charging_energy", "Lifetime Charging Energy", "mdi:lightning-bolt-circle")

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("lifetime_kwh", 0.0)), 2)


class KiaLifetimeHomeEnergySensor(KiaCockpitEntity, SensorEntity):
    """Monotonic lifetime Home AC charging energy for HA Energy Dashboard."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "lifetime_home_energy", "Lifetime Home Charging Energy", "mdi:home-lightning-bolt-outline")

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("lifetime_home_kwh", 0.0)), 2)


class KiaLifetimeDcfcEnergySensor(KiaCockpitEntity, SensorEntity):
    """Monotonic lifetime DC Fast Charging energy for HA Energy Dashboard."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "lifetime_dcfc_energy", "Lifetime DC Fast Energy", "mdi:ev-station")

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("lifetime_dcfc_kwh", 0.0)), 2)


class KiaLifetimeCostSensor(KiaCockpitEntity, SensorEntity):
    """Monotonic lifetime charging cost for HA Energy Dashboard."""

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "lifetime_charging_cost", "Lifetime Charging Cost", "mdi:cash-check")

    @property
    def native_unit_of_measurement(self) -> str:
        return _iso_currency(str(self._manager.data.get("currency", "$")))

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("lifetime_cost", 0.0)), 2)


class KiaPendingActionSensor(KiaCockpitEntity, SensorEntity):
    """Current command-in-flight status text with last command result/error for UI toast feedback."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "pending_action", "Pending Action", "mdi:cloud-sync-outline")

    @property
    def native_value(self) -> str:
        return self._manager.pending_action

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "phase": self._manager.pending_phase,
            "started_ts": self._manager.pending_started_ts,
            "last_status": self._manager.last_command_status,
            "last_error": self._manager.last_command_error,
            "last_ts": self._manager.last_command_ts,
        }


class KiaEvsePowerSensor(KiaCockpitEntity, SensorEntity):
    """Normalized Home EVSE power output in kW."""

    _attr_device_class = SensorDeviceClass.POWER
    _attr_native_unit_of_measurement = UnitOfPower.KILO_WATT
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "evse_power", "EVSE Power", "mdi:ev-station")

    @property
    def native_value(self) -> float:
        return self._manager.read_evse_power_kw()


class KiaEvseStatusSensor(KiaCockpitEntity, SensorEntity):
    """Normalized Home EVSE status across supported charger brands."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "evse_status", "EVSE Status", "mdi:ev-plug-type1")

    @property
    def native_value(self) -> str:
        return self._manager.read_evse_status()


class Kia12VHealthSensor(KiaCockpitEntity, SensorEntity):
    """E-GMP 12V / ICCU health status with parked HV top-up cycle counters & 7-day history."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "12v_health", "12V Health Status", "mdi:car-battery")

    @property
    def native_value(self) -> str:
        return str(self._manager.read_12v_health()["status"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._manager.read_12v_health()


class KiaParkedDurationSensor(KiaCockpitEntity, SensorEntity):
    """Elapsed duration parked at current location (or Driving)."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "parked_duration", "Parked Duration", "mdi:parking")

    @property
    def native_value(self) -> str:
        return self._manager.compute_parked_duration()

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"since": str(self._manager.data.get("parked_since") or "")}


class KiaApiCallsTodaySensor(KiaCockpitEntity, SensorEntity):
    """Daily Kia Connect API wake/command counter with 12V-Safe Wake Guard status."""

    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "api_calls_today", "API Calls Today", "mdi:cloud-upload-outline")

    @property
    def native_value(self) -> int:
        return int(self._manager.data.get("api_calls_today") or 0)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "wake_guard_enabled": bool(self._manager.data.get("wake_guard_enabled", True)),
            "wake_cooldown_sec": int(self._manager.data.get("wake_cooldown_sec", 180)),
            "blocked_reason": self._manager.wake_guard_block_reason(),
        }
