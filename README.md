# Kia EV9 Home Assistant Cockpit Dashboard

An interactive, responsive dark-mode vehicle cockpit for Home Assistant built for mobile phones and widescreen tablets. Designed around a cohesive pill-driven UI with quick-glance telemetry, tactile vehicle controls, and deep-dive diagnostic popups without clutter.

- **Phone Layout (`ev9-phone.yaml`)**: `v1.13` (Dec 20, 2026)
- **Tablet Layout (`ev9-tablet.yaml`)**: `v1.13` (Dec 22, 2026)

---

## 📸 Key Highlights & Features

- **Adaptive 2-Column Top Status Bar**:
  - Stadium pill grid (`border-radius: 999px`) isolating the brand/zone location pill on the left (`device_tracker.ev9_location`, tap to open dark-mode map popup) from the standalone sync-freshness & `REFRESH` pill on the right (`script.ev9_safe_action` → `button.ev9_force_refresh`).
  - Telemetry freshness readout with low 12V auxiliary battery alerting.

- **Architectural Hero Vehicle Stage**:
  - Right-facing vehicle render (`/local/ev9/hero.png`) with dynamic underglow reflecting power and thermal states, clean charger cable animation (solid idle plugged state, dynamic DC/AC animated dashed flow when charging).
  - **Target Charge Prediction Hero Pill**: Displays live power, remaining duration to the active AC/DC charge limit, and calculated completion clock time (e.g., `CHARGING · 9.6 kW · 1h 15m to 80% (4:35 PM)` or `DC FAST · 135.0 kW · 18m to 80% (3:40 PM)`), prioritizing native remaining-time telemetry with an automatic 99.8 kWh mathematical fallback.
  - **Edge-Anchored Perimeter Callout Pins**: Seven calibrated exterior callout pins (`SUNROOF`, `RL DOOR`, `FL DOOR`, `FRUNK`, `FR DOOR`, `RR DOOR`, `TRUNK`) terminating cleanly at visible exterior vehicle edges without crossing glass or body panels.
  - **Segmented Battery Pack Gauge**: Segmented SoC gauge (20 segments on Phone, 24 segments on Tablet) with dynamic color tiers, glowing white target-limit marker, pulsing active segment while charging, `CAP XX%` status pill, and tap-to-open diagnostics overlay.

- **5-Button Circular Quick Action Dock**:
  - One-tap tactile circular controls for **Lock/Unlock**, **Flash Lights**, **Horn & Lights**, **Windshield Defrost**, and **Battery Preconditioning** (with **Charge Port** hold action).

- **Vehicle Diagnostics & Health Popup**:
  - Dedicated **Lock/Unlock Doors** controls with confirmation safeguards.
  - **Range & Limit Projections** against configured AC and DC charge limits.
  - **Vehicle Vitals**: Odometer, 12V Aux, Battery Pack SoH, Upcoming Service interval, DTC Codes, and Cloud Sync age.
  - **Perimeter & TPMS** security overview with unified rounded pill status badges (`NOMINAL`, `CHECK`, `CLEAR`, `OPEN`, `SECURED`).

- **Cabin Climate Command Deck**:
  - One-tap climate toggle with unified `ACTIVE` / `OFF` status pill readout and thermal wave/glow cues.
  - Native 3-column `-` / `TARGET XX°F` / `+` temperature stepper row calling `climate.set_temperature` directly, plus hold-to-open full HVAC/comfort popup (steering wheel, defrost, side mirror/rear window heaters, battery preconditioning).

- **NACS Charging Suite & Mode-Aware Limit Pills**:
  - Master charge toggle with unified status pill (`AC XX%`, `DC XX%`, or `PLUGGED · XX%`), live flow rate, target ETA, and charging history popup.
  - Mode-aware `-10%` / `+10%` AC and DC charge limit stepper pills.

- **Charge Session Telemetry & Smart Departure Scheduler**:
  - Compact 4-column metric pills (`EFFICIENCY`, `ENERGY`, `COST`, `ADDED`) with `LIVE` / `COMPLETED` status badge (plus tap-to-open 6-hour charging curve popup on Tablet).
  - Smart Departure Scheduler card (`ACTIVE` / `IDLE`) with ready-by time, weekday filter, cabin preconditioning lead time, target temperature, and charge-finish buffer.

---

## 🛠️ Prerequisites & Requirements

Install the following via [HACS](https://hacs.xyz/):

1. **[custom:button-card](https://github.com/custom-cards/button-card)** (required for both Phone and Tablet layouts)
2. **[browser_mod](https://github.com/thomasloven/hass-browser_mod)** (required for diagnostics, location map, climate, charging, and departure popups)
3. **[card-mod](https://github.com/thomasloven/lovelace-card-mod)** (required for the styled native dark map card on the Tablet layout)

---

## 📂 Setup & File Placement

### 1. Visual Assets

Place the Kia EV9 vehicle render into your Home Assistant `www` directory:

```text
/config/www/ev9/hero.png  --->  accessible in Lovelace as: /local/ev9/hero.png
```

### 2. Backend Package & Scripts

- **`ev9_package.yaml`**: Save as `/config/packages/ev9.yaml` (requires `packages: !include_dir_named packages` under `homeassistant:` in `configuration.yaml`). Provides input helpers, session telemetry template sensors (`sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_efficiency`), safety alert automations, and departure scheduler automations.
- **`scripts.yaml`**: Merge into your Home Assistant scripts configuration. Provides the central `script.ev9_safe_action` wrapper used by dashboard controls to reliably dispatch `target_action`, `target_entity`, and optional `action_data` calls with retry handling.

### 3. Lovelace Dashboards

Paste the YAML from `ev9-phone.yaml` or `ev9-tablet.yaml` into a Lovelace dashboard view (using raw/YAML card configuration).

---

## ⚙️ Entity Mapping Reference

Update or verify the following entity IDs in your dashboard YAML to match your Kia Connect / Hyundai Kia Connect integration:

| Category | Entities |
| :--- | :--- |
| **Battery, Range & Charging** | `sensor.ev9_ev_battery_level`, `sensor.ev9_ev_range`, `binary_sensor.ev9_ev_battery_charge`, `binary_sensor.ev9_ev_battery_plug`, `sensor.ev9_ev_charging_power`, `sensor.ev9_ev_battery_charge_remaining_time`, `sensor.ev9_charging_time_left`, `sensor.ev9_ev_time_to_full_charge`, `switch.ev9_ev_charging`, `number.ev9_ac_charging_limit`, `number.ev9_dc_charging_limit`, `lock.ev9_charge_port`, `switch.ev9_ev_battery_precondition`, `binary_sensor.ev9_ev_battery_precondition` |
| **Access, Location & Vitals** | `lock.ev9_door_lock`, `device_tracker.ev9_location`, `button.ev9_force_refresh`, `button.ev9_start_hazard_lights`, `button.ev9_start_horn_and_lights`, `sensor.ev9_last_updated_at`, `sensor.ev9_car_battery_level`, `sensor.ev9_dtc_count`, `sensor.ev9_odometer`, `sensor.ev9_ev_state_of_health_battery`, `sensor.ev9_next_service` |
| **Climate & Comfort** | `switch.ev9_climate`, `climate.ev9_climate_control`, `switch.ev9_defrost`, `binary_sensor.ev9_defrost`, `binary_sensor.ev9_air_conditioner`, `binary_sensor.ev9_steering_wheel_heater`, `binary_sensor.ev9_side_mirror_heater`, `binary_sensor.ev9_back_window_heater` |
| **Perimeter & TPMS** | `binary_sensor.ev9_front_left_door`, `binary_sensor.ev9_front_right_door`, `binary_sensor.ev9_back_left_door`, `binary_sensor.ev9_back_right_door`, `binary_sensor.ev9_hood`, `binary_sensor.ev9_trunk`, `binary_sensor.ev9_sunroof`, `binary_sensor.ev9_tire_pressure_all` |
| **Charge Session Telemetry** | `sensor.ev9_efficiency`, `sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added` |
| **Departure Scheduler Helpers** | `input_boolean.ev9_departure_enabled`, `input_datetime.ev9_ready_by`, `input_boolean.ev9_departure_weekdays`, `input_number.ev9_departure_temp`, `input_number.ev9_departure_lead`, `input_number.ev9_departure_buffer` |
| **Scripts** | `script.ev9_safe_action` |

---

## 📱 Layout Variants

- **Phone Layout (`ev9-phone.yaml` — v1.13)**: Single-column vertical stack optimized for one-handed mobile use featuring the 2-column stadium status bar, hero stage with 20-segment battery gauge and perimeter pins, 5-button circular dock, native 3-column climate stepper deck, NACS charging card, session telemetry, and escaped departure scheduler template.
- **Tablet Layout (`ev9-tablet.yaml` — v1.13)**: 2-column widescreen cockpit pairing the hero stage (24-segment battery gauge), 5-button circular dock, and native 3-column climate stepper deck on the left with an interactive native dark map card (`card_mod`), NACS charging suite, session telemetry (with tap-to-open 6-hour charging curve popup), and escaped departure scheduler template on the right.

---

## 📝 Version History

| Version | Date | Scope | Key Changes |
| :--- | :--- | :--- | :--- |
| **v1.13** | Dec 20–22, 2026 | Phone & Tablet | Native 3-column climate stepper deck (`ACTIVE`/`OFF` badge + `-`/`TARGET`/`+` buttons replacing inline stepper and presets), dynamic DC/AC cable flow speed, full-width alignment CSS fixes across Climate/Charging/Departure cards, escaped Smart Departure Scheduler template, and diagnostics template cleanup. |
| **v1.10** | Dec 13, 2026 | Phone & Tablet | Added 5-button circular quick action dock (Lock/Unlock, Flash, Horn & Lights, Windshield Defrost, Battery Preconditioning w/ Charge Port hold), inline climate `-`/`+` stepper pill with Cool 66° / Warm 74° presets, and interactive native dark map card on Tablet. |
| **v1.7** | Dec 13, 2026 | Phone & Tablet | Restored card/pill breathing room, normalized line-height and icon centering across pills and popups, and converted charge telemetry sub-tiles to 12px rounded pills. |
| **v1.6** | Dec 12, 2026 | Phone & Tablet | Overhauled UI into pill-driven design with segmented battery gauge, unified status pill readouts, mode-aware AC/DC stepper pills, and rounded diagnostics badges. |
| **v1.5** | Dec 11, 2026 | Phone & Tablet | Calibrated all seven edge-anchored perimeter opening callout pins on right-facing hero render and removed redundant bottom exception strip. |
| **v1.0** | Dec 7, 2026 | Phone & Tablet | Isolated location map popup from force refresh in 2-column top bar, restored 4-section diagnostics popup, and added real-time target charge ETA & completion clock time predictions. |