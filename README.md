# Kia EV9 Home Assistant Cockpit Dashboard

An interactive, responsive dark-mode vehicle cockpit for Home Assistant built for mobile phones and widescreen tablets. Designed around a cohesive pill-driven UI with quick-glance telemetry, tactile vehicle controls, and deep-dive diagnostic popups without clutter.

- **Phone Layout (`ev9-phone.yaml`)**: `v1.14.3` (Dec 22, 2026)
- **Tablet Layout (`ev9-tablet.yaml`)**: `v1.14.3` (Dec 22, 2026)

---

## 📸 Key Highlights & Features

- **Adaptive 2-Column Top Status Bar**:
  - Midnight-glass stadium pill grid (`border-radius: 999px`) isolating the brand/zone location pill on the left (`device_tracker.ev9_location`, tap to open dark-mode map popup) from the standalone sync-freshness & `SYNC` / `FORCE SYNC` pill on the right (direct native `button.press` on `button.ev9_force_refresh`).
  - **Self-Resolving Live Sync Feedback**: Immediately animates `SYNCING…` on tap, resolves as soon as Home Assistant receives a fresh `sensor.ev9_last_updated_at` / `sensor.ev9_data_last_updated_at` update (including HA `last_updated` metadata for clock-skew resilience), and automatically settles back after 15 seconds via CSS fallback even without `sensor.time`. Also shows a low 12V auxiliary battery warning pill when `< 65%` and honest offline/stale indicators.

- **Midnight-Glass Showroom Hero Stage**:
  - Midnight-blue studio radial spotlight (`#1c3b5e → #0d1726 → #070d16`) with specular top rim lighting behind the right-facing EV9 render (`/local/ev9/hero.png`), dynamic underglow reflecting power and thermal states, and NACS charger cable animation (solid idle plugged state, dynamic DC `0.8s` / AC `1.3s` animated flow when charging).
  - **Target Charge Prediction Hero Pill**: Displays live power, remaining duration to the active AC/DC charge limit, and calculated completion clock time (e.g., `CHARGING · 9.6 kW · 1h 15m to 80% (4:35 PM)`), wrapping cleanly on narrow screens and prioritizing native remaining-time telemetry with an automatic 99.8 kWh fallback.
  - **Aspect-Locked Perimeter Callout Pins**: Seven exterior callout pins (`SUNROOF`, `RL DOOR`, `FL DOOR`, `FRUNK`, `FR DOOR`, `RR DOOR`, `TRUNK`) and NACS charging cable locked directly to `hero.png`'s native aspect ratio so anchors never drift across screen sizes.
  - **Unified-Tier + Target-Zone Segmented Battery Gauge**: Segmented SoC gauge (20 segments on Phone, 24 segments on Tablet) using a unified current SoC tier color, translucent target-zone segments between current SoC and `CAP %`, glowing white limit marker, `tabular-nums`, and a chevron cue for the Diagnostics popup.

- **5-Button Calm-Cockpit Quick Action Dock**:
  - Labeled midnight-glass tactile tiles for **Lock/Unlock**, **Flash**, **Horn**, **Defrost**, and **Precond** (with **Charge Port** hold action + confirmation) wired directly to native HA services (`action: toggle`, `button.press`, `switch.toggle`, `lock.unlock`) that stay calm neutral when idle and illuminate strictly for active states and alerts.

- **Vehicle Diagnostics & Health Popup**:
  - Dedicated **Lock/Unlock Doors** controls with confirmation safeguards.
  - **Range & Limit Projections** with `sensor.ev9_energy_to_limit` and `sensor.ev9_cost_to_limit` footer (`Needed to XX% Cap: +XX.X kWh · $X.XX`).
  - **Vehicle Vitals**: Odometer, 12V Aux, Battery Pack SoH, Upcoming Service interval, DTC Codes, and Cloud Sync age—with honest `—` / `Offline` states instead of stale placeholders and live `triggers_update`.
  - **Perimeter & TPMS** security overview with unified pill badges (`NOMINAL`, `CHECK`, `CLEAR`, `OPEN`, `SECURED`).

- **Cabin Climate Command Deck**:
  - One-tap climate toggle with unified `ACTIVE` / `OFF` status pill readout and thermal wave/glow cues.
  - Clamped native 3-column `−` / `SET / TARGET XX°F` / `+` temperature stepper row (`62°F–82°F` / `17°C–27°C`); tapping the center temperature pill opens the **Climate & Comfort Systems** popup with actionable Defrost & Battery Preconditioning switches.

- **NACS Charging Suite & Symmetric 3-Pill Mode-Smart Limit Stepper**:
  - Master charge toggle with accidental-tap confirmation, DC-adaptive cyan vs AC-green live styling, live kW, `+kWh ($cost)` to limit, and `lock.ev9_charge_port` inside the **Charging Details** popup.
  - Symmetric 3-column `−` / `AC CAP XX%` (or `DC CAP XX%`) / `+` stepper row matching Climate's visual rhythm: automatically adjusts `number.ev9_dc_charging_limit` during DC fast charging (`> 25 kW`) and `number.ev9_ac_charging_limit` otherwise; tapping the center cap pill opens the **Charging Details** popup (6-hour graph, charge switch, charge port lock, and both AC & DC limits).

- **Charge Session Telemetry & Smart Departure Scheduler**:
  - Spacious 4-column metric tiles with clean stacked full units (`mi/kWh`, `kWh`, `USD`, `miles`) for `EFFICIENCY`, `ENERGY`, `COST`, and `ADDED`, with tap-to-open **6-Hour Charging Curve & Telemetry** popup on both Phone and Tablet.
  - Smart Departure Scheduler card (`ACTIVE` / `IDLE`) displaying `Weekdays` vs `Daily`, preconditioning lead time, target temperature, offline `NaN` guards, and tap-to-edit settings popup.

---

## 🛠️ Prerequisites & Requirements

Install the following via [HACS](https://hacs.xyz/):

1. **[custom:button-card](https://github.com/custom-cards/button-card)** (required for both Phone and Tablet layouts)
2. **[browser_mod](https://github.com/thomasloven/hass-browser_mod)** (required for diagnostics, location map, climate, charging, and departure popups)
3. **[card-mod](https://github.com/thomasloven/lovelace-card-mod)** (required for the styled native dark map card on the Tablet layout)

Optional built-in Home Assistant integration:
- **Time & Date** (`sensor.time`) — enables automatic minute-by-minute updates on the top-bar sync age readout.

---

## 📂 Setup & File Placement

### 1. Visual Assets

Place the Kia EV9 renders into your Home Assistant `www` directory:

```text
/config/www/ev9/hero.png        --->  accessible in Lovelace as: /local/ev9/hero.png
/config/www/ev9/ev9-marker.png  --->  optional custom map pin:   /local/ev9/ev9-marker.png
```

To use `ev9-marker.png` as the EV9's icon on Home Assistant map cards, add this to your `configuration.yaml` (or `customize.yaml`):

```yaml
homeassistant:
  customize:
    device_tracker.ev9_location:
      entity_picture: /local/ev9/ev9-marker.png
```

### 2. Backend Package & Scripts

- **`ev9_package.yaml`**: Save as `/config/packages/ev9.yaml` (requires `packages: !include_dir_named packages` under `homeassistant:` in `configuration.yaml`). Provides input helpers, session telemetry template sensors (`sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_efficiency`, `sensor.ev9_energy_to_limit`, `sensor.ev9_cost_to_limit`), safety alert automations, and departure scheduler automations.
- **`scripts.yaml`**: Optional helper scripts (merge into your Home Assistant scripts configuration if you use `script.ev9_safe_action` or `script.ev9_find_vehicle` in automations). As of `v1.14.1`, all dashboard buttons invoke native Home Assistant services directly (`action: toggle`, `button.press`, `switch.toggle`, `lock.lock`/`unlock`, `climate.set_temperature`, `number.set_value`) via `service_data:` for instant, reliable execution.

### 3. Lovelace Dashboards

Paste the YAML from `ev9-phone.yaml` or `ev9-tablet.yaml` into a Lovelace dashboard view (using raw/YAML card configuration).

---

## ⚙️ Entity Mapping Reference

Update or verify the following entity IDs in your dashboard YAML to match your Kia Connect / Hyundai Kia Connect integration:

| Category | Entities |
| :--- | :--- |
| **Battery, Range & Charging** | `sensor.ev9_ev_battery_level`, `sensor.ev9_ev_range`, `binary_sensor.ev9_ev_battery_charge`, `binary_sensor.ev9_ev_battery_plug`, `sensor.ev9_ev_charging_power`, `sensor.ev9_ev_battery_charge_remaining_time`, `sensor.ev9_charging_time_left`, `sensor.ev9_ev_time_to_full_charge`, `switch.ev9_ev_charging`, `number.ev9_ac_charging_limit`, `number.ev9_dc_charging_limit`, `lock.ev9_charge_port`, `switch.ev9_ev_battery_precondition`, `binary_sensor.ev9_ev_battery_precondition` |
| **Access, Location & Vitals** | `lock.ev9_door_lock`, `device_tracker.ev9_location`, `button.ev9_force_refresh`, `button.ev9_start_hazard_lights`, `button.ev9_start_horn_and_lights`, `sensor.ev9_last_updated_at`, `sensor.ev9_data_last_updated_at` *(optional fallback)*, `sensor.ev9_car_battery_level`, `sensor.ev9_dtc_count`, `sensor.ev9_odometer`, `sensor.ev9_ev_state_of_health_battery`, `sensor.ev9_next_service`, `sensor.time` *(optional)* |
| **Climate & Comfort** | `switch.ev9_climate`, `climate.ev9_climate_control`, `switch.ev9_defrost`, `binary_sensor.ev9_defrost`, `binary_sensor.ev9_air_conditioner`, `binary_sensor.ev9_steering_wheel_heater`, `binary_sensor.ev9_side_mirror_heater`, `binary_sensor.ev9_back_window_heater` |
| **Perimeter & TPMS** | `binary_sensor.ev9_front_left_door`, `binary_sensor.ev9_front_right_door`, `binary_sensor.ev9_back_left_door`, `binary_sensor.ev9_back_right_door`, `binary_sensor.ev9_hood`, `binary_sensor.ev9_trunk`, `binary_sensor.ev9_sunroof`, `binary_sensor.ev9_tire_pressure_all` |
| **Charge Session Telemetry** | `sensor.ev9_efficiency`, `sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_energy_to_limit`, `sensor.ev9_cost_to_limit` |
| **Departure Scheduler Helpers** | `input_boolean.ev9_departure_enabled`, `input_datetime.ev9_ready_by`, `input_boolean.ev9_departure_weekdays`, `input_number.ev9_departure_temp`, `input_number.ev9_departure_lead`, `input_number.ev9_departure_buffer` |
| **Scripts** *(optional)* | `script.ev9_safe_action`, `script.ev9_find_vehicle` |

---

## 📱 Layout Variants

- **Phone Layout (`ev9-phone.yaml` — v1.14.3)**: Balanced zero-scroll single-column cockpit optimized for one-handed mobile use (`390×844` iPhone viewport) featuring the 2-column stadium status bar with self-resolving Sync pill, midnight-blue studio spotlight hero stage with aspect-locked pins and 20-segment unified-tier gauge, labeled calm-cockpit 5-button dock, symmetric 3-pill Climate and mode-smart Charging steppers, spacious 4-column Charge Insights with stacked full units and 6-hour curve popup, and Smart Departure scheduler.
- **Tablet Layout (`ev9-tablet.yaml` — v1.14.3)**: Balanced zero-scroll 2-column widescreen cockpit pairing the midnight-blue spotlight hero stage (24-segment unified-tier gauge), labeled calm-cockpit 5-button dock, and clamped 3-pill Climate stepper on the left with an interactive native dark map card (`card_mod`), NACS Charging suite with symmetric 3-pill mode-smart Charging stepper, 4-column Charge Insights with stacked full units and 6-hour curve popup, and Smart Departure scheduler on the right.

---

## 📝 Version History

| Version | Date | Scope | Key Changes |
| :--- | :--- | :--- | :--- |
| **v1.14.3** | Dec 22, 2026 | Phone & Tablet | Fixed Sync pill stuck-spinning bug via HA `last_updated` check, broader entity triggers, and a pure-CSS 15-second self-resolving fallback; brought balanced midnight-glass spotlight, rim lighting, symmetric 3-pill mode-smart Charging stepper, stacked full units (`mi/kWh`, `kWh`, `USD`, `miles`), DC-adaptive Charging card styling, and offline `NaN` guards to full Phone & Tablet parity. |
| **v1.14.2** | Dec 22, 2026 | Phone | Balanced zero-scroll mobile layout reinvesting ~128px across cards; fixed YAML `#` comment truncation on Hero/Diagnostics CSS gradients; unified midnight-glass surfaces with top specular rim lighting; introduced symmetric 3-pill mode-smart Charging row (`−` / `AC CAP` or `DC CAP` / `+`) and clean stacked Charge Insights units. |
| **v1.14.1** | Dec 22, 2026 | Phone & Tablet | Fixed `custom:button-card` `call-service` bug by replacing `data:` with `service_data:` and switching controls to direct native HA services; added live `SYNCING…` state feedback and zero-scroll tightening. |
| **v1.14** | Dec 22, 2026 | Phone, Tablet & Backend | Fixed `ev9_safe_action` double-firing bug, `ev9_find_vehicle` button target, and backend charge-limit/sensor mismatches; replaced inline `onclick` JS hacks with native steppers; clamped HVAC steppers; replaced demo fallbacks with honest offline `—` states; added labeled calm-cockpit 5-button dock, stop-charge confirmation, `energy_to_limit`/`cost_to_limit` & `Weekdays` display, Phone 6-hr charging popup, actionable Comfort popup switches, aspect-locked calibrated pins/cable, unified-tier + target-zone battery gauge, and higher-contrast `tabular-nums` typography. |
| **v1.13** | Dec 20–22, 2026 | Phone & Tablet | Native 3-column climate stepper deck (`ACTIVE`/`OFF` badge + `-`/`TARGET`/`+` buttons replacing inline stepper and presets), dynamic DC/AC cable flow speed, full-width alignment CSS fixes across Climate/Charging/Departure cards, escaped Smart Departure Scheduler template, and diagnostics template cleanup. |
| **v1.10** | Dec 13, 2026 | Phone & Tablet | Added 5-button circular quick action dock (Lock/Unlock, Flash, Horn & Lights, Windshield Defrost, Battery Preconditioning w/ Charge Port hold), inline climate `-`/`+` stepper pill with Cool 66° / Warm 74° presets, and interactive native dark map card on Tablet. |
| **v1.7** | Dec 13, 2026 | Phone & Tablet | Restored card/pill breathing room, normalized line-height and icon centering across pills and popups, and converted charge telemetry sub-tiles to 12px rounded pills. |
| **v1.6** | Dec 12, 2026 | Phone & Tablet | Overhauled UI into pill-driven design with segmented battery gauge, unified status pill readouts, mode-aware AC/DC stepper pills, and rounded diagnostics badges. |
| **v1.5** | Dec 11, 2026 | Phone & Tablet | Calibrated all seven edge-anchored perimeter opening callout pins on right-facing hero render and removed redundant bottom exception strip. |
| **v1.0** | Dec 7, 2026 | Phone & Tablet | Isolated location map popup from force refresh in 2-column top bar, restored 4-section diagnostics popup, and added real-time target charge ETA & completion clock time predictions. |