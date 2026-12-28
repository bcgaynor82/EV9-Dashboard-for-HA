# Kia EV9 Unified Cockpit Dashboard for Home Assistant (`v3.0`)

A modern, zero-scroll adaptive cockpit dashboard for Home Assistant — featuring automatic **Dark (Atelier Midnight)** and **Light (Alabaster Minimal)** themes, crafted for **Kia EV9** owners and easily customizable for **any Kia EV** (`EV6`, `Niro EV`, `EV3`, etc.) powered by the [Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo) integration.

Built as a **single adaptive dashboard** (`v3.0`), it automatically adjusts between a sleek single-column **Phone / Portrait** layout and a widescreen 2-column **Tablet / Desktop** layout — no scrolling required on either screen, and no duplicate dashboards to maintain.

- **Current Release**: **`v3.0.0`** (`main` branch)
- **Supported Screens**: Single adaptive dashboard — Phone (`< 840px`) & Tablet / Desktop (`≥ 840px`)
- **Adaptive Themes**: **`Auto` | `Dark` | `Light`** — follows each device's HA Companion App / OS theme automatically (`Auto` default) via native CSS `light-dark()` for **instant switching with no page refresh**, between **Atelier Midnight** (Dark) and **Alabaster Minimal** (Light), including adaptive map tiles
- **Global Ready**: Automatically uses your Home Assistant distance units (`mi` or `km`), temperature units (`°F` or `°C`), and selectable currency (`$`, `€`, `£`, `C$`, `A$`)

<p align="center">
  <img src="docs/images/phone-cockpit.webp" width="31%" alt="Kia EV9 Unified Cockpit — Live AC Charging" />
  &nbsp;
  <img src="docs/images/session-analytics.webp" width="31%" alt="Energy & Charging Analytics with 6-Hour Curves" />
  &nbsp;
  <img src="docs/images/config-studio.webp" width="31%" alt="Dashboard Configuration — Live Hero & Port Calibration" />
</p>
<p align="center">
  <img src="docs/images/config-charger.webp" width="31%" alt="1-Tap Vehicle & Home Charger Auto-Detect Setup" />
  &nbsp;
  <img src="docs/images/diagnostics.webp" width="31%" alt="Vehicle Diagnostics, Vitals & Perimeter Health" />
</p>

---

## ✨ What You Get

- **One Adaptive Dashboard, Zero Scrolling**
  - **Phone / Portrait (`< 840px`)**: Open-canvas Studio Hero stage, 4-button Calm Dock, and 2×2 Atelier Bento Grid fit cleanly on a single mobile screen.
  - **Tablet / Landscape (`≥ 840px`)**: Automatically expands into a balanced 2-column cockpit pairing the Hero + Quick Controls + 5-tile **Vehicle Vitals & Perimeter** strip on the left with a live theme-matched **Location Map** and the 2×2 Bento Grid on the right.
- **Adaptive Dark & Light Modes (`Auto` | `Dark` | `Light`)**
  - Defaults to **`Auto`**, automatically matching each device's Home Assistant Companion App or OS theme via browser-native CSS `light-dark()` — repaints **instantly with zero refresh** when your phone/tablet switches between Day and Night, so your phone can run **Alabaster Minimal** in daylight while a wall tablet runs **Atelier Midnight** at night.
  - Override anytime with 1 tap in **`⚙` Dashboard Configuration** (`Auto`, `Dark`, or `Light`), updating the Hero stage, bento cards, popups, charts, and map tiles immediately.
- **Studio Hero Stage & Live Charging Animations**
  - Displays your vehicle over a studio spotlight (midnight-blue in Dark, gallery-silver in Alabaster Light) with paired **Range + Battery %** readout, color-coded **AC (emerald)** and **DC (blue/cyan)** limit markers directly on the charge bar, and live charging power + completion clock ETA.
  - Choose from **3 live charging animations** right inside the dashboard: **Tether** (minimal glowing cable), **Wallbox** (pedestal + flowing cable), or **Beacon** (port pulse halo) — mirrored automatically for **Left** or **Right** charge ports.
  - Tap the **Vehicle** for Diagnostics & Health, the **Location Pill** for the interactive map + Find My Car, the **Charge Bar** for Energy & Charging Studio, or **`⚙`** for Dashboard Configuration.
- **In-App Dashboard Configuration (`⚙` Button — No YAML Editing!)**
  - Switch **Appearance & Theme** (`Auto` | `Dark` | `Light`), upload your own vehicle photo, pick a 1-tap Kia preset (**EV9**, **EV6**, **Niro EV**, **EV3**), align your exact charge port with a **live interactive preview + crosshair**, switch charging animation styles, toggle closure alerts (**Silhouette Pins** vs **Universal Pill**), set currency / battery pack size / electricity rates, auto-detect your Kia + smart home charger, and pull future GitHub updates in 1 tap.
- **Unified 4-Card 50/50 Bento Grid**
  - **Charging**: Live plug/power/ETA status, adaptive `− AC % +` stepper (automatically switches to `− DC % +` during DC fast charging), and tap-to-open **Energy & Charging Studio** with 1-tap `50%–100%` limit buttons.
  - **Climate**: One-tap cabin preconditioning, clamped `− Temp +` stepper, and tap-to-open **Climate & Comfort** controls (Defrost, Battery Preconditioning, Steering Wheel, Mirrors, Rear Window).
  - **Last Charge / Live Session**: Tracks wall energy (`kWh`), range added, efficiency, and session cost — automatically detects **Away / DC Fast Charging** vs **Home Level 2**, and optionally integrates with **any Home Assistant smart charger (EVSE)** (ChargePoint, Wallbox, Tesla Wall Connector, Emporia, OCPP, OpenEVSE, Easee, Zaptec, or custom power monitors) for metered wall kWh, cost, and 6-hour wall-power charts.
  - **Departure**: Built-in smart departure scheduler that warms/cools your cabin and finishes charging right before your departure time.
- **Reliable Kia Connect Commands (`ev9_safe_action`)**
  - Routes all vehicle commands through a smart retry wrapper that automatically recovers from common Kia Connect cloud socket drops (`ConnectionResetError 104`) without double-triggering horn or flash commands.

---

## 📋 Before You Start (Prerequisites)

If you are new to Home Assistant, don't worry — every plugin below can be installed in a few clicks via **[HACS](https://hacs.xyz/)** (Home Assistant Community Store).

### Required
1. **Home Assistant `2024.8` or newer** *(needed for built-in responsive `visibility: screen`)*
2. **[Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo)** — installed via HACS and signed into your Kia Connect account so your car's sensors appear in Home Assistant.
3. **Three HACS Frontend plugins** *(search & download each under HACS → Frontend, then reload browser)*:
   - **[button-card](https://github.com/custom-cards/button-card)** — powers the Studio Hero, Calm Dock, and Bento cards
   - **[browser_mod](https://github.com/thomasloven/hass-browser_mod)** — powers all interactive popups *(important: after downloading in HACS and restarting HA, also add it under **Settings → Devices & Services → + Add Integration → Browser Mod**!)*
   - **[card-mod](https://github.com/thomasloven/lovelace-card-mod)** — styles the adaptive map card and popup sheets

### Optional (Recommended)
- **Time & Date** (`sensor.time`) — built-in Home Assistant integration (**Settings → Devices & Services → + Add Integration → Time & Date → Time**). Keeps the top-right `4m` sync age pill updating every minute.
- **Any Smart Home EV Charger (EVSE)** — optional! Works with **ChargePoint**, **Wallbox**, **Tesla Wall Connector**, **Emporia**, **OCPP**, **OpenEVSE**, **Easee**, **Zaptec**, or any custom HA power/energy monitor (Shelly EM, etc.). *(Not required — the dashboard works great out of the box using your Kia's own battery telemetry.)*
- **Hybrid Seat & Steering Comfort (`ha_kia_hyundai`)** — optional! If you also run `ha_kia_hyundai` alongside `kia_uvo`, the **Climate & Comfort** popup automatically unlocks a bespoke **Cabin Seats & Comfort** studio card with 4-seat Heat/Cool controls, Steering Wheel Heat (`Low`/`High`), Front/Rear Defrost presets, and 1-tap **Winter / Summer / Clear** presets — while keeping `kia_uvo` for live charging kW, Horn/Flash, Sunroof, and DTCs. *(Automatically hidden for `kia_uvo`-only users.)*

---

## 🚀 Quick-Start Installation Guide (3 Easy Steps)

The fastest and easiest way to install (and stay up to date!) is the included **`ev9_sync.py`** helper script. You do **not** need to hand-edit entity IDs — once installed, you can auto-detect your Kia vehicle and home charger directly inside the dashboard UI.

### Step 1: Download and Run the Installer (1 Command)

Open the **Advanced SSH & Web Terminal** add-on *(Home Assistant OS)* or your **Docker / NAS shell** *(Home Assistant Container)* and run:

```bash
HA_DIR=$( [ -d /homeassistant ] && [ -w /homeassistant ] && echo /homeassistant || echo /config )
curl -fsSL https://raw.githubusercontent.com/bcgaynor82/EV9-Dashboard-for-HA/main/ev9_sync.py -o "$HA_DIR/ev9_sync.py"
python3 "$HA_DIR/ev9_sync.py" --branch main --config-dir "$HA_DIR"
```

> **Home Assistant OS notes:**
> - Run this inside the **Advanced SSH & Web Terminal** add-on (not the `ha >` OS host console, where `/` is read-only — on the host console the config path is `/mnt/data/supervisor/homeassistant`).
> - On HA OS, SSH add-ons mount your config folder at **`/homeassistant`** (which Home Assistant Core internally sees as `/config` — the command above detects this automatically, and in-app 1-tap GitHub updates work seamlessly on both HA OS and Docker).
> - If you use the official **Terminal & SSH** add-on and see `python3: not found`, install it once with `apk add python3` and re-run the `python3` line above.

You should see a summary confirming all 23 files were placed into:
- `<config>/packages/ev9.yaml` *(helpers, telemetry sensors, alerts & departure automations)*
- `<config>/packages/ev9_scripts.yaml` *(resilient Kia Connect command scripts)*
- `<config>/dashboards/ev9-dashboard.yaml` & `<config>/dashboards/ev9/*` *(adaptive dashboard + modular components & popups)*
- `<config>/www/ev9/hero.png` & `<config>/www/ev9/ev9-marker.png` *(vehicle studio render & custom map pin)*

---

### Step 2: Register the Dashboard in `configuration.yaml` & Restart

Open **`configuration.yaml`** (in `/homeassistant/` on HA OS SSH add-ons or `/config/` on Docker) and add (or merge into existing `homeassistant:` / `lovelace:` blocks):

```yaml
homeassistant:
  packages: !include_dir_named packages
  customize:
    # Optional: uses the studio vehicle thumbnail on Home Assistant map cards
    # (Change `ev9` below if your Kia uses a different entity prefix)
    device_tracker.ev9_location:
      entity_picture: /local/ev9/ev9-marker.png

lovelace:
  dashboards:
    ev9-dashboard:
      mode: yaml
      title: EV9
      icon: mdi:car-electric
      show_in_sidebar: true
      filename: dashboards/ev9-dashboard.yaml
```

> **Note for existing HA users:** Adding a `dashboards:` entry under `lovelace:` does **not** affect your existing UI-editable dashboards — they remain completely editable in storage mode!

1. Go to **Developer Tools → YAML → Check Configuration** to verify your `configuration.yaml` is valid.
2. Restart Home Assistant (**Developer Tools → YAML → Restart**).
3. Refresh your browser or Home Assistant Companion App and click **EV9** in the left sidebar!

---

### Step 3: Auto-Detect Your Kia & Home Charger (Inside the App!)

1. Tap the **`⚙`** gear icon in the top-right corner of the Hero card to open **Dashboard Configuration**.
2. Scroll to **VEHICLE & HOME CHARGER** and tap **🔍 Auto-Detect**.
   - Home Assistant scans your live sensors and automatically fills in your **Kia Entity Prefix** (e.g., `ev9`, `ev6`, `niro_ev`, `ev9_gt_line`) and any supported smart home charger (**ChargePoint**, **Wallbox**, **Tesla Wall Connector**, **OCPP**, **OpenEVSE**, **Easee**, **Zaptec**).
   - Have a different charger brand or smart power clamp (like **Emporia** or **Shelly EM**)? Toggle **Smart Home Charger** ON, select **Custom**, and enter whichever sensors your charger exposes (Power, Session Energy, etc. — every field is optional, Watts auto-convert to kW, and missing cost sensors automatically compute `kWh × Home AC Rate`).
3. Tap **✓ Save & Apply** — this saves your private settings to `/config/kia_ev_config.yaml`, re-binds the dashboard & backend automatically, and reloads Home Assistant with no restart needed! Tap **⋮ → Refresh** when prompted.

<details>
<summary><strong>Prefer manual YAML setup? (Optional `/config/kia_ev_config.yaml`)</strong></summary>

The in-app **Save & Apply** button manages `/config/kia_ev_config.yaml` for you automatically, and you can also create or edit it manually using [`kia_ev_config.example.yaml`](kia_ev_config.example.yaml) as a template. It stays strictly private on your HA server and is **never overwritten** by GitHub syncs.
</details>

---

## 🎨 Customizing Your Vehicle & Visuals (Inside the App!)

Everything below lives in the **`⚙` Dashboard Configuration** popup and updates the **Live Hero Preview** in real time:

1. **Use Your Own Vehicle Photo**
   - Prepare a clean transparent PNG of your Kia (around `730×325 px`, 3/4 view works best — iOS *"Copy Subject"* or free tools like [remove.bg](https://www.remove.bg/) make this effortless).
   - Copy your PNG into `/config/www/` on your Home Assistant server (for example `/config/www/my_ev6.png`).
   - Open **`⚙` Dashboard Configuration** and set **Hero Image Path** to `/local/my_ev6.png` *(Home Assistant automatically maps `/config/www/` to `/local/`)*.
   - Update **Vehicle Name** (e.g., `EV6 GT`, `EV9 Land`, `Niro EV`).
2. **Align Your Charge Port (Live Calibration)**
   - Tap a **Kia Model Preset** (`EV9 Preset`, `EV6`, `Niro EV`, `EV3`) to pre-fill battery size and port side.
   - Toggle **Crosshair** ON, choose **Cable Left** or **Cable Right**, and drag **Port Horizontal (X)** and **Port Vertical (Y)** until the glowing port dot sits dead-center on your car's charge door in the **Live Hero Preview**.
   - Toggle **Crosshair** OFF when finished!
3. **Pick Your Style & Regional Settings**
   - **Charging Visual**: `Tether` (minimal cable), `Wallbox` (pedestal + cable), or `Beacon` (port pulse halo).
   - **Closure Alerts**: `Silhouette Pins` (calibrated for the default EV9 render) or `Universal Pill` (clean header pill that works with **any** vehicle photo/angle).
   - **Currency**: `$`, `€`, `£`, `C$`, or `A$` *(distance `mi`/`km` and temp `°F`/`°C` automatically follow your Home Assistant system settings)*.
   - **Pack Size & Rates**: Tune usable battery kWh, home AC rate, DC fast charging rate, and push alerts.
4. **Home Charger Name, Badge & 1-Tap Updates**
   - Under **VEHICLE & HOME CHARGER**, edit **Display Name (Live)** or **Short Badge (Live)** anytime — they update immediately in Session Analytics!
   - Scroll to **GitHub Dashboard Sync** at the bottom of **`⚙`** and tap **Sync Now** anytime to pull future improvements in 1 tap.

---

## 🛠️ Troubleshooting & FAQ

<details>
<summary><strong>Cards show "Custom element doesn't exist: button-card"</strong></summary>

Install **button-card** from **HACS → Frontend**, then force-refresh your browser (`Ctrl+Shift+R` / `Cmd+Shift+R`) or clear frontend cache in the Home Assistant Companion App (**Settings → Companion App → Debugging → Reset Frontend Cache**).
</details>

<details>
<summary><strong>Tapping cards or the ⚙ gear icon doesn't open popups</strong></summary>

`browser_mod` requires **two** steps in Home Assistant:
1. Download **Browser Mod** in HACS and restart Home Assistant.
2. Go to **Settings → Devices & Services → + Add Integration → Browser Mod** and complete the setup.
Then refresh your browser / Companion App.
</details>

<details>
<summary><strong>Everything shows "—" or "Telemetry offline"</strong></summary>

Your `kia_uvo` entities probably use a prefix other than `ev9` (for example `sensor.ev9_gt_line_ev_battery_level` or `sensor.ev6_ev_battery_level`). Check **Developer Tools → States**, set `kia_uvo_prefix` in `/config/kia_ev_config.yaml` (see Step 2), and re-run `python3 /config/ev9_sync.py --branch main --config-dir /config`, then restart HA.
</details>

<details>
<summary><strong>Why is my custom car photo showing a white box behind it?</strong></summary>

The Hero stage uses a dark radial studio spotlight designed for transparent `.png` (or `.webp`/`.avif`) cutouts. Run your vehicle photo through a background remover (or long-press the car in iOS Photos → Copy Subject) and save as a transparent PNG.
</details>

<details>
<summary><strong><code>curl: (23) client returned ERROR on write</code> during Step 1 on Home Assistant OS</strong></summary>

Error 23 means `curl` could not write to the destination folder. On newer Home Assistant OS installs:
1. Make sure you are running inside the **Advanced SSH & Web Terminal** add-on (not the `ha >` host OS console, where `/` is read-only and the config folder lives at `/mnt/data/supervisor/homeassistant`).
2. Inside HA OS SSH add-ons, your config folder is mounted at **`/homeassistant`** instead of `/config`. Use the auto-detecting command in Step 1 above (or explicitly pass `-o /homeassistant/ev9_sync.py` and `--config-dir /homeassistant`).
3. If `python3` is missing in the official **Terminal & SSH** add-on, install it with `apk add python3` or switch to **Advanced SSH & Web Terminal**.
</details>

<details>
<summary><strong>Upgrading from v2.5.1 (two separate Phone & Tablet dashboards)?</strong></summary>

1. Sync to **`main`** (via **Sync Now** or `ev9_sync.py --branch main --config-dir /config`).
2. In `configuration.yaml`, replace the two old `ev9-phone` and `ev9-tablet` entries under `lovelace: dashboards:` with the single `ev9-dashboard` entry shown in Step 2 above.
3. Restart Home Assistant.
</details>

---

## 🧩 Modular Architecture (For Contributors)

```text
├── dashboards/
│   ├── ev9-dashboard.yaml              # Single adaptive YAML-mode entry point
│   └── ev9/
│       ├── layout.yaml                 # Core `visibility: screen` Phone (<840px) vs Tablet (>=840px)
│       ├── components/                 # Shared reusable cards (no duplication!)
│       │   ├── hero.yaml               # Studio Hero, live animations, charge bar, ⚙ button
│       │   ├── quick_controls.yaml     # 4-Squircle Calm Dock
│       │   ├── card_charging.yaml      # Charging bento + adaptive AC/DC stepper
│       │   ├── card_climate.yaml       # Climate bento + clamped temp stepper
│       │   ├── card_session.yaml       # Last Charge / Live Session bento
│       │   ├── card_departure.yaml     # Departure scheduler bento
│       │   ├── map.yaml                # Tablet inline adaptive live map
│       │   └── vitals.yaml             # Tablet 5-tile Vitals & Perimeter glance strip
│       └── popups/                     # Interactive browser_mod modal sheets
│           ├── configuration.yaml      # Dedicated Dashboard Configuration + Live Hero Preview
│           ├── diagnostics.yaml        # Telemetry-only Vehicle Health & Perimeter
│           ├── charging_studio.yaml    # Energy & Charging Studio (AC/DC caps + 6h history)
│           ├── charge_caps.yaml        # Quick AC/DC charge limit picker
│           ├── climate_studio.yaml     # Cabin climate, defrost & preconditioning
│           ├── session_analytics.yaml  # Home EVSE & DCFC session breakdown
│           ├── departure_planner.yaml  # Atelier Departure Planner
│           └── location.yaml           # Location map & Find My Car controls
├── ev9_package.yaml                    # Helpers, template sensors, alerts & departure automations
├── scripts.yaml                        # Resilient Kia Connect actions (`ev9_safe_action`)
├── ev9_sync.py                         # Zero-dependency manifest sync & Kia EV templater
├── sync_manifest.json                  # File manifest for atomic GitHub syncs
├── kia_ev_config.example.yaml          # Starter config for non-EV9 Kia EVs & optional EVSE
├── hero.png                            # Default Kia EV9 studio cutout (731×324)
└── ev9-marker.png                      # Bespoke Midnight Studio map pin
```

---

## ⚙️ Entity Mapping Reference

The dashboard uses standard `kia_uvo` entity names (`<prefix>` defaults to `ev9`, automatically swapped when `kia_uvo_prefix` is set in `/config/kia_ev_config.yaml`):

| Category | Entities |
| :--- | :--- |
| **Battery, Range & Charging** | `sensor.<prefix>_ev_battery_level`, `sensor.<prefix>_ev_range`, `binary_sensor.<prefix>_ev_battery_charge`, `binary_sensor.<prefix>_ev_battery_plug`, `sensor.<prefix>_ev_charging_power`, `sensor.<prefix>_ev_battery_charge_remaining_time`, `sensor.<prefix>_charging_time_left`, `sensor.<prefix>_ev_time_to_full_charge`, `switch.<prefix>_ev_charging`, `number.<prefix>_ac_charging_limit`, `number.<prefix>_dc_charging_limit`, `switch.<prefix>_ev_battery_precondition`, `binary_sensor.<prefix>_ev_battery_precondition` |
| **Access, Location & Vitals** | `lock.<prefix>_door_lock`, `device_tracker.<prefix>_location`, `button.<prefix>_force_refresh`, `button.<prefix>_start_hazard_lights`, `button.<prefix>_start_horn_and_lights`, `sensor.<prefix>_last_updated_at`, `sensor.<prefix>_data_last_updated_at` *(optional fallback)*, `sensor.<prefix>_car_battery_level`, `sensor.<prefix>_dtc_count`, `sensor.<prefix>_odometer`, `sensor.<prefix>_ev_state_of_health_battery` *(auto-fallback if unavailable)*, `sensor.<prefix>_next_service`, `sensor.time` *(optional)* |
| **Climate & Comfort** | `switch.<prefix>_climate`, `climate.<prefix>_climate_control`, `switch.<prefix>_defrost`, `binary_sensor.<prefix>_defrost`, `binary_sensor.<prefix>_air_conditioner`, `binary_sensor.<prefix>_steering_wheel_heater`, `binary_sensor.<prefix>_side_mirror_heater`, `binary_sensor.<prefix>_back_window_heater` |
| **Perimeter & TPMS** *(auto-hides missing trim sensors)* | `binary_sensor.<prefix>_front_left_door`, `binary_sensor.<prefix>_front_right_door`, `binary_sensor.<prefix>_back_left_door`, `binary_sensor.<prefix>_back_right_door`, `binary_sensor.<prefix>_hood`, `binary_sensor.<prefix>_trunk`, `binary_sensor.<prefix>_sunroof`, `binary_sensor.<prefix>_tire_pressure_all` |
| **Optional Home EVSE (Any Brand)** *(configured via `evse:` in `kia_ev_config.yaml`)* | `status_entity`, `power_entity` *(auto W→kW)*, `energy_entity`, `cost_entity` *(optional)*, `range_entity` *(optional)* — presets built in for `chargepoint`, `wallbox`, `ocpp`, `openevse`, `tesla`, `emporia`, `easee`, `zaptec`, and `custom` |
| **Dashboard Helpers & Scripts** *(auto-installed by `ev9_package.yaml` & `scripts.yaml`)* | `input_select.ev9_theme_mode`, `sensor.ev9_efficiency`, `sensor.ev9_session_kwh`, `sensor.ev9_session_cost`, `sensor.ev9_session_range_added`, `sensor.ev9_energy_to_limit`, `sensor.ev9_cost_to_limit`, `input_text.ev9_vehicle_name`, `input_text.ev9_hero_image`, `input_number.ev9_port_x`, `input_number.ev9_port_y`, `input_select.ev9_port_side`, `input_boolean.ev9_calibrate_port`, `input_select.ev9_charge_anim_style`, `input_select.ev9_closure_style`, `input_select.ev9_currency`, `script.ev9_safe_action`, `script.ev9_apply_model_preset`, `script.ev9_sync_from_github` |

---

## 📝 Version History

| Version | Date | Scope | Key Changes |
| :--- | :--- | :--- | :--- |
| **v3.0.0** | Dec 23, 2026 | Unified Adaptive Cockpit, Config Studio & Universal EVSE Support | Consolidated Phone & Tablet into **one adaptive YAML-mode dashboard** (`dashboards/ev9-dashboard.yaml`) powered by HA Core `visibility: screen` and 16 modular `!include` components/popups (cutting ~7,440 lines down to modular shared blocks with zero duplication). Added dedicated **`⚙` Dashboard Configuration** popup with **real-time Hero & Port Calibration preview**, custom vehicle image support, 1-tap Kia presets (`EV9`/`EV6`/`Niro EV`/`EV3`), Left/Right mirrored charging animations (`Tether`/`Wallbox`/`Beacon`), `Universal Pill` closure mode, auto `mi`/`km` + selectable currency (`$`/`€`/`£`/`C$`/`A$`), and relocated GitHub Sync out of telemetry-only Diagnostics. Built **brand-agnostic Home EVSE support** with presets (`chargepoint`, `wallbox`, `ocpp`, `openevse`, `tesla`, `emporia`, `easee`, `zaptec`, `custom`), per-sensor overrides, auto `W → kW` normalization, automatic `energy × rate` cost fallback, unused chart trace pruning, and Away/DCFC session latching (`ev9_session_was_dc`). |
| **v2.5.1** | Dec 23, 2026 | Phone, Tablet, Package & Sync | Added dynamic auto-discovering GitHub branch picker (`ev9_sync.py --list-branches`, `script.ev9_refresh_branches`, `‹ branch ›` cycler, and 1-tap `Sync Now`); eliminated `browser_mod.popup` JS template freeze across interactive popups using declarative `entity:`/`state:` rules and server-side scripts; fixed self-reload race via cross-triggered `automation.ev9_post_sync_script_reload`. |
| **v2.5.0** | Dec 23, 2026 | Phone, Tablet, Package & Marker | Unified **Last Charge** and **Departure** into the Strict 4-Card Atelier Twin; added ChargePoint Home Flex metered kWh, utility-billed cost, high-water session persistence, and auto-calibrated `$/kWh` forecasting; added bespoke Midnight EV9 Studio Crop map pin (`ev9-marker.png`). |
| **v2.4.0** | Dec 23, 2026 | Phone, Tablet & Scripts | Complete **Atelier Spatial Cockpit** reimagination across Phone and Tablet: Studio Hero with dual AC/DC Horizon markers, 4-squircle Calm Dock, unified 50/50 Bento Grid, bespoke midnight-glass popups, inline Tablet Vitals strip, and Kia Connect `ConnectionResetError(104)` stale-socket retry in `scripts.yaml`. |
| **v1.14.3** | Dec 22, 2026 | Phone & Tablet | Fixed Sync pill stuck-spinning bug via HA `last_updated` check and CSS fallback; brought midnight-glass spotlight, mode-smart Charging stepper, and offline `NaN` guards to full Phone & Tablet parity. |
| **v1.0–v1.14.2** | Dec 7–22, 2026 | Phone, Tablet & Backend | Initial pill-driven cockpit, calibrated perimeter pins, smart departure scheduler, native steppers, and progressive mobile zero-scroll refinements. |