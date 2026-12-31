# Kia EV Cockpit for Home Assistant (`v4.1`)

A turnkey, zero-YAML Home Assistant integration and native Lit Lovelace dashboard crafted for **Kia EV** owners (**EV9**, **EV6**, **EV3**, **Niro EV**) powered by [Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo) — with **zero external HACS frontend plugin dependencies** (no `button-card`, no `card-mod`, no `browser_mod`, no packages).

- **Current Release:** **`v4.1.0`** (`main` branch)
- **Zero External Frontend Dependencies:** Built as a self-contained native Lit Web Component suite (`custom_components/kia_ev_cockpit/frontend/kia-ev-cockpit.js`) with bundled hero art, core Home Assistant `map` & `history-graph` embeds, and native Lovelace 7-subview strategy + standalone card support.
- **Adaptive & Selectable Layouts:** Single-column zero-scroll cockpit on phones (`< 840px`), and **4 user-selectable Tablet / Wide Layouts** (`Auto`, `2-Col Split`, `Hero Focus`, `3-Col Wide`) in Config Studio.
- **Adaptive Themes:** **`Auto` | `Dark` (Atelier Midnight) | `Light` (Alabaster Minimal)** via native CSS `light-dark()`, updating instantly with zero reload — including theme-matched live maps.
- **Global & Regional Smart:** Automatic HA unit support (`mi`/`km`, `°F`/`°C`, selectable currency) and automatic regional capability gating (exposing only controls supported by your Kia region/model).

<p align="center">
  <img src="docs/images/phone-cockpit.webp" width="31%" alt="Kia EV Cockpit — Phone View" />
  &nbsp;
  <img src="docs/images/session-analytics.webp" width="31%" alt="Energy & Charging Analytics" />
  &nbsp;
  <img src="docs/images/config-studio.webp" width="31%" alt="Configuration Studio & Live Hero Preview" />
</p>

> **Looking for the archived v3.1 YAML Dashboard?**
> The legacy YAML/package edition (`v3.1.0`) is locked and preserved on the [`v3.1-legacy`](https://github.com/bcgaynor82/EV9-Dashboard-for-HA/tree/v3.1-legacy) branch and [`v3.1.0`](https://github.com/bcgaynor82/EV9-Dashboard-for-HA/releases/tag/v3.1.0) tag. All active development is now on **`v4.1`** (`main`).

---

## ✨ Key Features

- **Turnkey UI Setup (`Config Flow` & Multi-EV Ready):** Auto-detects your `kia_uvo` vehicle prefix and optional smart home EVSE directly in **Settings → Devices & Services → + Add Integration → Kia EV Cockpit**, with strict multi-EV household isolation and a 1-tap header vehicle switcher.
- **Native Atelier UX:** In-card native `<dialog>` confirmation sheets (zero jarring browser `window.confirm()` alerts), instant optimistic steppers, accessible status toasts with command error feedback, and full `prefers-reduced-motion` + keyboard tablist support.
- **Selectable Tablet & Wide Desktop Layouts (`⚙ → Appearance`):**
  - **`Auto`** *(default)* — 1-col phone → Flagship 2-col tablet → 3-col wide desktop (`>= 1280px`)
  - **`2-Col Split`** — Balanced 50/50 showcase with scaled-up EV hero, centered live map, and roomy 2×2 bentos
  - **`Hero Focus`** — Asymmetric ~58/42 spotlight with a commanding EV centerpiece and sleek right rail
  - **`3-Col Wide`** — Hero-weighted 3-column command center with full-height panoramic map
- **Studio Hero Stage & Live Charging Animations:** Paired Range + Battery %, 3 selectable SoC bar styles (**Classic EV**, **Minimalist**, **Mint-Emerald**), 3 charging animations (**Wallbox**, **Tether**, **Beacon**) with live interactive port-position calibration, and perimeter **Silhouette Pins** or **Universal Pill** alerts.
- **7 Paginated & Tablet-Adaptive Studios:**
  1. **Climate & Comfort Studio** — 2-tab phone (`Controls` · `Telemetry`) / balanced 50/50 tablet split, custom savable **Winter / Summer** presets, and automatic **Hybrid Seat & Steering Comfort** when `ha_kia_hyundai` is installed.
  2. **Energy & Charging Studio** — Live charge progress & estimate bar (`SoC → Cap`, `+kWh`, est. cost, ETA), **Local Smart Charging Orchestrator** (**Off-Peak Window**, **Dynamic Tariff**, **Solar Surplus** with Departure Priority — works in USA/CA/EU), **E-GMP V2L Discharge Floor** (`20%–80%` + usable reserve kWh/runtime), **100% Tonight Only** one-shot road-trip override, `50%–100%` AC/DC caps, and regional port/current/TOU controls.
  3. **Diagnostics & Health** — 3 alert-aware tabs (**Overview** · **12V & ICCU** with instrument-grade 7-day SVG sparkline, parked HV top-up counter, **12V Wake Guard** & Daily API call tracker · **Perimeter & Tires** with per-tire TPMS PSI).
  4. **Energy & Charging Analytics** — Live session tracker, persistent **Charging Session History Ledger** (EVSE / DCFC / Vehicle, with JSON/CSV export service), **Home Assistant Energy Dashboard** lifetime accumulators (`total_increasing` kWh + monetary cost), Weekly / Monthly / YTD ledger, and Atelier-framed 6-hour charge power curve.
  5. **Departure Planner** — Up to **3 Multi-Slot Schedules** (*Commute*, *Alternate*, *Weekend*) with 7-day pickers, **1-Tap Skip Next Departure**, optional **Workday & Calendar** integration, **Auto by Weather** Winter/Summer preconditioning comfort, and a 3-step visual **Departure Timeline**.
  6. **Location & Quick Find** — Close-up zoom-17 `1:1` live map, geocoded city/address header, **Apple Maps / Google Maps** navigation handoff, GPS sync telemetry, and regional Horn/Flash & GPS refresh controls.
  7. **Configuration Studio (`⚙`)** — Crosshair-free Appearance preview + live SoC bar preview, Kia model presets, custom hero image URL, port crosshair calibration, electricity rates, 12V alert threshold, 1-tap smart EVSE auto-detect, custom EVSE entity mapping, and Automation Sensors (tariff, solar, weather, workday, calendar).
- **Resilient Kia Connect Actions:** Built-in `kia_ev_cockpit.safe_action` exponential-backoff retry engine handles Kia Connect socket drops safely without duplicating horn/flash commands and surfaces real failure toasts in-card.

---

## 🚀 Installation

### Prerequisites
- **Home Assistant `2024.12` or newer**
- **[Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo)** installed and signed into your Kia Connect account
- *(Optional)* **[`ha_kia_hyundai`](https://github.com/Hyundai-Kia-Connect/ha_kia_hyundai)** for hybrid 4-seat Heat/Cool & Steering Wheel comfort controls
- *(Optional)* Any Home Assistant smart EV charger (ChargePoint, Wallbox, Tesla Wall Connector, Emporia, OCPP, OpenEVSE, Easee, Zaptec, or custom entity mapping)

### Option 1: Install via HACS (Custom Repository)
1. Open **HACS → ⋮ → Custom repositories**.
2. Add `https://github.com/bcgaynor82/EV9-Dashboard-for-HA` with category **Integration**.
3. Search for **Kia EV Cockpit**, click **Download**, and **Restart Home Assistant**.

### Option 2: Manual / Docker Install
Copy `custom_components/kia_ev_cockpit` into your Home Assistant `/config/custom_components/` directory and **Restart Home Assistant**:

```bash
docker exec -i homeassistant sh -c 'rm -rf /tmp/kia_v4 && mkdir -p /tmp/kia_v4 && curl -sL https://github.com/bcgaynor82/EV9-Dashboard-for-HA/archive/refs/heads/main.tar.gz | tar -xz -C /tmp/kia_v4 && SRC=$(echo /tmp/kia_v4/*/custom_components/kia_ev_cockpit) && rm -rf /config/custom_components/kia_ev_cockpit && cp -r "$SRC" /config/custom_components/kia_ev_cockpit && rm -rf /tmp/kia_v4 && grep -m1 version /config/custom_components/kia_ev_cockpit/manifest.json'
```

### Setup & Adding the Dashboard
1. Go to **Settings → Devices & Services → + Add Integration → Kia EV Cockpit** and complete the guided setup.
2. Add the dashboard in either of two zero-YAML ways:
   - **Standalone Single Card:** On any Lovelace dashboard, click **+ Add Card → Custom: Kia EV Cockpit Card** (auto-discovers your vehicle and handles all 7 studios in-card with native Back navigation).
   - **Dedicated 7-Subview Strategy Dashboard:** Create a new Lovelace dashboard (e.g., `EV9`), switch to Raw Configuration Editor, and paste:
     ```yaml
     strategy:
       type: custom:kia-ev-cockpit
     ```

---

## 🛠️ Development & Testing

```bash
# Frontend (Lit + TypeScript + Vite)
npm --prefix frontend ci
npm --prefix frontend run typecheck
npm --prefix frontend run build

# Backend unit tests
python3 -m py_compile custom_components/kia_ev_cockpit/*.py
PYTHONPATH=. pytest -v tests/
```

---

## 🤖 Transparency Note: Vibe Coded with AI

This project was **vibe coded with AI**—designed, iterated, and built collaboratively using AI coding agents, guided by real-world daily testing on a Kia EV9, automated unit tests (`pytest`), Hassfest/HACS CI validation, and headless browser UI checks. Please review any automation settings (such as Smart Charging, Departure Planner, and remote vehicle commands) before enabling them on your vehicle, and feel free to open an issue or PR if you spot a quirk on your trim or region!

## License
MIT — see [LICENSE](LICENSE).