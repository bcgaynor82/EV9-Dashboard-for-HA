# Kia EV9 Home Assistant Cockpit Dashboard

An interactive, responsive dark-mode vehicle cockpit for Home Assistant built for mobile phones and widescreen tablets. Reimagined in **v2.5.0** as the **Atelier Spatial Cockpit** — an open-canvas obsidian/midnight-glass interface pairing instant glanceability, unified 4-card 50/50 bento geometry, ChargePoint Home Flex metered utility costing, color-coded dual AC/DC Horizon markers, and bespoke midnight-glass popups with zero scrolling.

- **Phone Layout (`ev9-phone.yaml`)**: `v2.5.1` (Dec 23, 2026)
- **Tablet Layout (`ev9-tablet.yaml`)**: `v2.5.1` (Dec 23, 2026)

---

## 📸 Key Highlights & Features

- **Open-Canvas Studio Hero Stage**:
  - Clean header bar pairing the **EV9** identity and clickable location badge (`• Home` → dark-mode Location & Quick Find popup with bespoke Midnight EV9 Studio Crop map marker `ev9-marker.png`) with a CSS Grid-overlaid **Sync** pill that immediately animates `SYNCING…` without text clipping, auto-resolves on fresh `sensor.ev9_last_updated_at` / `sensor.ev9_data_last_updated_at` updates, and includes a pure-CSS fallback.
  - Midnight-blue radial studio spotlight behind `/local/ev9/hero.png` with aspect-locked perimeter pins, NACS cable flow animation, and split tap targets: tap the **vehicle** for **Diagnostics & Health**, or tap the **Horizon battery bar** for the **Energy & Charging Studio**.
  - Paired left-aligned range & state-of-charge readout (e.g., `101 mi | 34%`), color-coded **Emerald `● AC`** and **Cyan `● DC`** limit markers directly on the Horizon battery bar, and live `+kWh · $cost` to target limit.

- **Symmetric 4-Squircle Calm Dock**:
  - Four balanced midnight-glass squircle tiles — **Locked/Unlocked**, **Flash**, **Horn**, and **Defrost** — that remain neutral when idle and illuminate strictly for active states or security alerts, with confirmation prompts on sensitive actions. (Battery Preconditioning remains accessible inside the Climate & Comfort Systems popup so the dock stays truthful to active runtime state.)

- **Unified 4-Card 50/50 Atelier Bento Grid (Strict 4-Card Twin)**:
  - All four bento cards (**Charging**, **Climate**, **Last Charge**, **Departure**) share identical 3-row visual geometry: `36px` squircle icon badge + status pill header, bold `15px` title + live subtitle, and a flush `38px` recessed stadium pill along the bottom.
  - **Charging Card (Top-Left)**: Displays live plug/power/ETA status, an adaptive **Emerald `− ● AC XX% +`** stepper (automatically switching to **Cyan `− ● DC XX% +`** during DC fast charging `> 25 kW`), and tap-to-open **Energy & Charging Studio** sheet with 1-tap `50%–100%` quick caps for both AC and DC limits.
  - **Climate Card (Top-Right)**: One-tap climate toggle with clamped `− XX°F +` stepper (`62°F–82°F` / `17°C–27°C`) and tap-to-open **Climate & Comfort Systems** popup (Defrost, Battery Preconditioning, Steering Wheel, Side Mirrors, and Rear Window heaters).
  - **Last Charge Card (Bottom-Left)**: Displays `DONE`/`LIVE` status, bold `Last Charge` (`43.9 kWh · +159 mi`) subtitle, split `EFF | COST` stadium pill (`2.4 mi/kWh | $7.32`), and tap-to-open **Energy & Charging Analytics** sheet with `CPH50` metered badge, Home Flex live telemetry strip, effective `$/kWh` rate, and 6-hour wall-power + EV9 SoC curve.
  - **Departure Card (Bottom-Right)**: Displays `OFF`/`ON` status, `Weekdays · 70°F` or `Tap to schedule` subtitle, matching bottom stadium capsule (`Not Set >` / `● 7:30 AM >`), and opens the bespoke **Atelier Departure Planner** sheet.

- **ChargePoint Home Flex (`CPH50`) Hybrid Metering & Auto-Calibrated Costing (`ev9_package.yaml`)**:
  - Automatically reads exact metered wall kWh (`sensor.home_cph50_energy_output`) and utility-billed session cost (`sensor.home_cph50_charge_cost`) when charging at Home, tracks live high-water session peaks so immediate unplugs never zero out session totals, locks final session cost, and auto-calibrates your effective home `$/kWh` rate and AC charging efficiency for accurate `To Cap` cost forecasts — while gracefully falling back to SoC math + configurable `ev9_dc_rate` (`$0.48/kWh`) for away/DCFC sessions.

- **Tablet Widescreen Cockpit (`ev9-tablet.yaml`)**:
  - Balanced 2-column landscape layout pairing the Studio Hero, 4-Squircle Calm Dock, and a panoramic inline dark-mode live map (`16:6` via `card_mod`) on the left with the unified 4-card 50/50 Atelier Bento and an inline **Vehicle Vitals & Perimeter** 5-tile glance strip (`ODOMETER`, `12V AUX`, `PORT`, `SERVICE`, `DTC`, `ALL CLEAR` badge) on the right.

- **Kia Connect Stale-Socket Recovery (`scripts.yaml`)**:
  - All vehicle actions route through `script.ev9_safe_action` (`service_data:`) using explicit idempotent services (`lock.lock`/`lock.unlock`, `switch.turn_on`/`switch.turn_off`, `climate.set_temperature`, `number.set_value`, `button.press`).
  - Silently recovers from Kia Connect cloud `ConnectionResetError(104)` drops: retries `button.ev9_force_refresh` only if `sensor.ev9_last_updated_at` did not advance, retries Horn/Flash only if Attempt #1 aborted in `< 1.2s`, and retries idempotent commands once after `1000ms` with `continue_on_error: true`.

---

## 🛠️ Prerequisites & Requirements

Install the following via [HACS](https://hacs.xyz/):

1. **[custom:button-card](https://github.com/custom-cards/button-card)** (required for both Phone and Tablet layouts)
2. **[browser_mod](https://github.com/thomasloven/hass-browser_mod)** (required for Diagnostics, Location Map, Climate, Energy & Charging Studio, Analytics, and Departure Planner popups)
3. **[card-mod](https://github.com/thomasloven/lovelace-card-mod)** (required for the styled native dark map card on the Tablet layout)
4. **[ChargePoint](https://github.com/mbillow/ha-chargepoint)** *(optional)* — enables exact metered Home Level 2 kWh, utility-billed session cost, and auto-calibrated `$/kWh` forecasting in `ev9_package.yaml`

Optional built-in Home Assistant integration:
- **Time & Date** (`sensor.time`) — enables automatic minute-by-minute updates on the top-bar sync age readout.

---

## 📂 Setup & File Placement

### 1. Visual Assets

Place the Kia EV9 renders into your Home Assistant `www` directory:

```text
/config/www/ev9/hero.png        --->  accessible in Lovelace as: /local/ev9/hero.png
/config/www/ev9/ev9-marker.png  --->  custom studio map pin:     /local/ev9/ev9-marker.png
```

To use `ev9-marker.png` as the EV9's icon on Home Assistant map cards, add this to your `configuration.yaml` (or `customize.yaml`):

```yaml
homeassistant:
  customize:
    device_tracker.ev9_location:
      entity_picture: /local/ev9/ev9-marker.png
```

### 2. Backend Package & Scripts

- **`ev9_package.yaml`**: Save as `/config/packages/ev9.yaml` (requires `packages: !include_dir_named packages` under `homeassistant:` in `configuration.yaml`). Provides input helpers, hybrid ChargePoint Home Flex + EV9 session telemetry sensors (`sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_efficiency`, `sensor.ev9_energy_to_limit`, `sensor.ev9_cost_to_limit`), safety alert automations, and departure scheduler automations.
- **`scripts.yaml`**: Merge `ev9_safe_action`, `ev9_refresh`, and `ev9_find_vehicle` into your Home Assistant scripts configuration (`/config/scripts.yaml`). Required in `v2.4.0+` for resilient Kia Connect command execution and automatic `ConnectionResetError(104)` stale-socket recovery.

### 3. Lovelace Dashboards (Manual Paste OR Automated 1-Tap GitHub Sync)

- **Manual UI Mode**: Paste the pure standard block YAML from `ev9-phone.yaml` or `ev9-tablet.yaml` into a Lovelace dashboard view (using raw/YAML card configuration).
- **Automated 1-Tap GitHub Sync (Recommended for HA Docker / Asustor NAS)**:
  1. Download `ev9_sync.py` into `/config/ev9_sync.py` and run it once from your HA container or NAS shell (`python3 /config/ev9_sync.py --branch v2.0-reimagined --config-dir /config`).
  2. Add the YAML-mode EV9 dashboards to `/config/configuration.yaml` (keeping `mode: storage` so all your other UI dashboards stay editable):
     ```yaml
     homeassistant:
       packages: !include_dir_named packages
       customize:
         device_tracker.ev9_location:
           entity_picture: /local/ev9/ev9-marker.png

     lovelace:
       mode: storage
       dashboards:
         ev9-phone:
           mode: yaml
           title: EV9 Phone
           icon: mdi:car-electric
           show_in_sidebar: true
           filename: dashboards/ev9-phone-dashboard.yaml
         ev9-tablet:
           mode: yaml
           title: EV9 Tablet
           icon: mdi:tablet-dashboard
           show_in_sidebar: true
           filename: dashboards/ev9-tablet-dashboard.yaml
     ```
  3. Restart Home Assistant once. From then on, choose your branch in `input_select.ev9_sync_branch` (`v2.0-reimagined` or `main`) and run **`script.ev9_sync_from_github`** (`EV9 Sync from GitHub`) to pull the latest dashboards, packages, scripts (`packages/ev9_scripts.yaml`), and `ev9-marker.png` atomically and reload HA automatically. *(If you previously pasted `ev9_safe_action`/`ev9_refresh` into `/config/scripts.yaml`, remove those duplicates once so `packages/ev9_scripts.yaml` manages them cleanly.)*

---

## ⚙️ Entity Mapping Reference

Update or verify the following entity IDs in your dashboard YAML to match your Kia Connect / Hyundai Kia Connect integration:

| Category | Entities |
| :--- | :--- |
| **Battery, Range & Charging** | `sensor.ev9_ev_battery_level`, `sensor.ev9_ev_range`, `binary_sensor.ev9_ev_battery_charge`, `binary_sensor.ev9_ev_battery_plug`, `sensor.ev9_ev_charging_power`, `sensor.ev9_ev_battery_charge_remaining_time`, `sensor.ev9_charging_time_left`, `sensor.ev9_ev_time_to_full_charge`, `switch.ev9_ev_charging`, `number.ev9_ac_charging_limit`, `number.ev9_dc_charging_limit`, `switch.ev9_ev_battery_precondition`, `binary_sensor.ev9_ev_battery_precondition` |
| **ChargePoint Home Flex** *(optional)* | `sensor.home_cph50_charging_status`, `sensor.home_cph50_power_output`, `sensor.home_cph50_energy_output`, `sensor.home_cph50_charge_cost`, `sensor.home_cph50_miles_added` |
| **Access, Location & Vitals** | `lock.ev9_door_lock`, `device_tracker.ev9_location`, `button.ev9_force_refresh`, `button.ev9_start_hazard_lights`, `button.ev9_start_horn_and_lights`, `sensor.ev9_last_updated_at`, `sensor.ev9_data_last_updated_at` *(optional fallback)*, `sensor.ev9_car_battery_level`, `sensor.ev9_dtc_count`, `sensor.ev9_odometer`, `sensor.ev9_ev_state_of_health_battery` *(auto-falls back to Charge Port if unavailable)*, `sensor.ev9_next_service`, `sensor.time` *(optional)* |
| **Climate & Comfort** | `switch.ev9_climate`, `climate.ev9_climate_control`, `switch.ev9_defrost`, `binary_sensor.ev9_defrost`, `binary_sensor.ev9_air_conditioner`, `binary_sensor.ev9_steering_wheel_heater`, `binary_sensor.ev9_side_mirror_heater`, `binary_sensor.ev9_back_window_heater` |
| **Perimeter & TPMS** | `binary_sensor.ev9_front_left_door`, `binary_sensor.ev9_front_right_door`, `binary_sensor.ev9_back_left_door`, `binary_sensor.ev9_back_right_door`, `binary_sensor.ev9_hood`, `binary_sensor.ev9_trunk`, `binary_sensor.ev9_sunroof`, `binary_sensor.ev9_tire_pressure_all` |
| **Charge Session Telemetry** | `sensor.ev9_efficiency`, `sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_energy_to_limit`, `sensor.ev9_cost_to_limit`, `input_text.ev9_last_session_source`, `input_number.ev9_electricity_rate`, `input_number.ev9_dc_rate` |
| **Departure Scheduler Helpers** | `input_boolean.ev9_departure_enabled`, `input_datetime.ev9_ready_by`, `input_boolean.ev9_departure_weekdays`, `input_number.ev9_departure_temp`, `input_number.ev9_departure_lead`, `input_number.ev9_departure_buffer` |
| **Scripts** *(required in v2.4.0+)* | `script.ev9_safe_action`, `script.ev9_refresh`, `script.ev9_find_vehicle` |

---

## 📱 Layout Variants

- **Phone Layout (`ev9-phone.yaml` — v2.5.0)**: Zero-scroll single-column Atelier Spatial Cockpit (`390×844` iPhone viewport) with open-canvas Studio Hero + dual AC/DC Horizon markers, symmetric 4-squircle Calm Dock, unified 4-card 50/50 Atelier Bento (`Charging`, `Climate`, `Last Charge`, `Departure` all sharing identical 3-row badge/title/stadium-pill geometry), ChargePoint Home Flex metered analytics, and bespoke midnight-glass popups.
- **Tablet Layout (`ev9-tablet.yaml` — v2.5.0)**: Zero-scroll 2-column widescreen Atelier Spatial Cockpit pairing the Studio Hero, 4-squircle Calm Dock, and panoramic inline dark map (`16:6`, `card_mod`) on the left with the unified 4-card 50/50 Atelier Bento and inline 5-tile **Vehicle Vitals & Perimeter** glance strip (`ODOMETER`, `12V AUX`, `PORT`, `SERVICE`, `DTC`) on the right.

---

## 📝 Version History

| Version | Date | Scope | Key Changes |
| :--- | :--- | :--- | :--- |
| **v2.5.1** | Dec 23, 2026 | Phone, Tablet, Package & Sync | Added dynamic auto-discovering GitHub branch picker (`ev9_sync.py --list-branches`, `script.ev9_refresh_branches` via `input_select.set_options`, `‹ branch ›` cycler + native `more-info` branch list, and 1-tap `Sync Now` inside Diagnostics); eliminated `browser_mod.popup` JS template freeze across all 4 interactive popups (**Diagnostics Lock/Unlock + GitHub Sync**, **Energy & Charging Studio**, **Charge Caps**, and **Departure Planner**) using pure declarative `entity:` + `show_state:` + `state:` rules, native `input_number.increment`/`decrement`, and server-side `ev9_step_charge_limit` / `ev9_shift_departure_time` scripts. |
| **v2.5.0** | Dec 23, 2026 | Phone, Tablet, Package & Marker | Unified **Last Charge** and **Departure** cards into the **Strict 4-Card Atelier Twin** (`36px` squircle badge + status pill, bold `15px` title + subtitle, and matching `38px` recessed stadium pill across all 4 bento cards); wired **ChargePoint Home Flex (`CPH50`)** exact metered kWh, utility-billed cost, high-water session persistence, auto-calibrated home `$/kWh` rate + AC efficiency, DCFC rate (`ev9_dc_rate`), and live CPH50 analytics strip + 6-hour wall-power trace; replaced green-ring map pin with bespoke **Midnight EV9 Studio Crop** (`ev9-marker.png`). |
| **v2.4.0** | Dec 23, 2026 | Phone, Tablet & Scripts | Complete **Atelier Spatial Cockpit** reimagination across Phone and Tablet: open-canvas Studio Hero with paired `range \| soc%` and dual color-coded **Emerald AC / Cyan DC** Horizon bar markers; symmetric 4-squircle Calm Dock (`Locked · Flash · Horn · Defrost`); native 50/50 Primary Bento (**Charging Pure Mirror Twin** left \| **Climate** right); native 50/50 Footer (**Last Charge Editorial Split Ledger** left \| **Departure** right); bespoke 100% Atelier midnight-glass **Energy & Charging Studio** (`50%–100%` quick caps) and **Departure Planner** popups; inline 5-tile Vitals & Perimeter strip on Tablet; removed non-existent `lock.ev9_charge_port` and hardened all `entity?.state` guards; upgraded `scripts.yaml` `ev9_safe_action` / `ev9_refresh` with smart `ConnectionResetError(104)` stale-socket retry; 100% pure standard block YAML validated across 4 parsers including HA's `eemeli/yaml` v2. |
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