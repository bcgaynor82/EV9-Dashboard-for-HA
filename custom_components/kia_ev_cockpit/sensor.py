"""Native derived telemetry & ledger sensors for Kia EV Cockpit."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfPower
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
            KiaPendingActionSensor(manager),
            KiaEvsePowerSensor(manager),
            KiaEvseStatusSensor(manager),
            Kia12VHealthSensor(manager),
            KiaParkedDurationSensor(manager),
        ]
    )


class KiaSessionEnergySensor(KiaCockpitEntity, SensorEntity):
    """Live or last completed charging session energy (kWh)."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.MEASUREMENT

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

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "session_cost", "Session Cost", "mdi:cash")

    @property
    def native_unit_of_measurement(self) -> str:
        return str(self._manager.data.get("currency", "$"))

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
    """Estimated kWh needed to reach active AC or DC charging cap."""

    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "energy_to_limit", "Energy to Limit", "mdi:battery-charging-high")

    @property
    def native_value(self) -> float:
        return self._manager.compute_energy_to_limit()


class KiaCostToLimitSensor(KiaCockpitEntity, SensorEntity):
    """Estimated electricity cost to reach active AC or DC charging cap."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "cost_to_limit", "Cost to Limit", "mdi:currency-usd")

    @property
    def native_unit_of_measurement(self) -> str:
        return str(self._manager.data.get("currency", "$"))

    @property
    def native_value(self) -> float:
        return self._manager.compute_cost_to_limit()


class KiaMonthlyEnergySensor(KiaCockpitEntity, SensorEntity):
    """Monthly charging energy ledger with Weekly & YTD attributes."""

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
        }


class KiaMonthlyCostSensor(KiaCockpitEntity, SensorEntity):
    """Monthly charging cost ledger with Weekly & YTD attributes."""

    _attr_state_class = SensorStateClass.TOTAL

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "monthly_cost", "Monthly Cost", "mdi:cash-multiple")

    @property
    def native_unit_of_measurement(self) -> str:
        return str(self._manager.data.get("currency", "$"))

    @property
    def native_value(self) -> float:
        return round(float(self._manager.data.get("month_cost", 0.0)), 2)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "week_cost": round(float(self._manager.data.get("week_cost", 0.0)), 2),
            "year_cost": round(float(self._manager.data.get("year_cost", 0.0)), 2),
        }


class KiaPendingActionSensor(KiaCockpitEntity, SensorEntity):
    """Current command-in-flight status text (empty string when idle)."""

    def __init__(self, manager: KiaCockpitManager) -> None:
        super().__init__(manager, "pending_action", "Pending Action", "mdi:cloud-sync-outline")

    @property
    def native_value(self) -> str:
        return self._manager.pending_action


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
