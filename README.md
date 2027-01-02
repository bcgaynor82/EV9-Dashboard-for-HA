# Kia EV Cockpit for Home Assistant (`v4.2`)

A turnkey, zero-YAML Home Assistant integration and native Lit Lovelace dashboard crafted for **Kia EV** owners (**EV9**, **EV6**, **EV3**, **Niro EV**) powered by [Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo) — with **zero external frontend plugin dependencies** (no `button-card`, no `card-mod`, no `browser_mod`, no packages).

- **Current Release:** **`v4.2.0`** (`main` branch) — includes **Side-by-Side `v4.1 Classic` + `v4.2 Atelier` Preview Mode** backed by a single integration!
- **Zero External Frontend Dependencies:** Built as a self-contained native Lit Web Component suite (`custom_components/kia_ev_cockpit/frontend/kia-ev-cockpit.js`) with bundled hero art, orthographic CAD vehicle schematics, core Home Assistant `map` embeds, and native Lovelace strategies.
- **Side-by-Side `v4.1 Classic` & `v4.2 Atelier`:** Existing dashboards keep `v4.1 Classic` unchanged; run `v4.2 Atelier` right alongside it on a second dashboard (`type: custom:kia-ev-cockpit-next`) or toggle `Interface Version` in the visual Card Editor.
- **True Atelier Material Palettes:** Warm **Alabaster Paper** (`#F4F2EE` Light) and neutral **Carbon Atelier** (`#090B0E` Dark) via native CSS `light-dark()`, updating instantly with zero reload.
- **Global & Regional Smart:** Automatic HA unit support (`mi`/`km`, `°F`/`°C`, selectable currency) and automatic regional capability gating (exposing only controls supported by your Kia region/model).

<p align="center">
  <img src="docs/images/phone-cockpit.webp" width="31%" alt="Kia EV Cockpit — Phone View" />
  &nbsp;
  <img src="docs/images/session-analytics.webp" width="31%" alt="Energy & Charging Analytics" />
  &nbsp;
  <img src="docs/images/config-studio.webp" width="31%" alt="Configuration Studio & Live Hero Preview" />
</p>

> **Looking for the archived v3.1 YAML Dashboard?**
> The legacy YAML/package edition (`v3.1.0`) is locked and preserved on the [`v3.1-legacy`](https://github.com/bcgaynor82/EV9-Dashboard-for-HA/tree/v3.1-legacy) branch and [`v3.1.0`](https://github.com/bcgaynor82/EV9-Dashboard-for-HA/releases/tag/v3.1.0) tag. All active development is on **`v4.2`** (`main`).

---

## ✨ What's New in `v4.2 Atelier`

- **Unframed Studio Hero & Direct-Manipulation Energy Scrubber:** Zero clip-art wallbox or neon blur — drag directly along the hero battery bar (`50%–100%`) with a floating optical loupe, **1 debounced API commit**, and an inline **Just Tonight** road-trip boost chip when dragged past `80%`. Tap the range figure for an inline **"Will I Make It?"** round-trip check.
- **Unified Top-Down Orthographic CAD Blueprints:**
  - **Perimeter & TPMS (`Diagnostics`):** Parameterized top-down CAD outline for **EV9/EV3**, **EV6**, and **Niro EV** (front-nose port) with swinging open-door vectors, window vent/open arcs, 4-corner TPMS PSI pills, and tap-to-control where regionally supported.
  - **Tactile Cabin Thermal Map (`Climate`):** Tap seats, steering wheel, or front/rear glass directly on the cabin blueprint with a precision **Hairline Thermal Ruler**, **2.5s Coalesced Auto-Send** (batches rapid multi-taps into 1 Kia command), 2 tap-to-apply / hold-to-save scenes, and **`Standard` · `Pet / Keep` · `Camp / V2L`** cabin modes.
- **Morning Readiness Bar + 24h Visual Horizon & "Leave in X Min":** Calm plain-English readiness summary under the battery bar, 1-tap **`Leave in 15m / 30m / 45m`** spontaneous trip prep, and an interactive 10 PM–10 AM departure horizon across all 3 schedule slots.
- **Customizable 4-Slot Quick Dock + 2s Undo Strip:** Move `Flash` & `Horn` to Location Studio, bind any Home Assistant entity (like `cover.garage_door`) to a dock slot, and replace blocking modals on routine actions with a sleek 2-second **`[Undo]`** strip.
- **Live Cloud Choreography & Adaptive Polling:** Realistic `32s` command lifecycle (`Sent → Waking → Confirming`) with adaptive `8s → 16s → 26s` verification polling and unified error reporting.
- **Human Mode, Gas Savings, Zero-Wake EVSE Amp Rail & Friendly Pickers:** Plain-English default labels (optional Technical Labels switch), calm 12V verdict with collapsible ICCU/Wake Guard drawer, **Gas-vs-EV Savings + 3-Color Solar/Home/Fast Charge Mix**, instant `<100ms` local wallbox amp rail (`6A–48A`, 0 vehicle wakes), hairline settings with domain-filtered HA entity dropdowns, and an optional 60-second welcome card.
- **Bug Fix Included for `v4.1` too:** Fixed `.hero-zone-pill` text clipping on longer town/zone names (e.g. `Buckingham Township`).

---

## 🚀 Installation

### Prerequisites
- **Home Assistant `2024.12` or newer** (supports native **HA Marketplace** on `2026.11+` and **HACS** on earlier versions)
- **[Kia Uvo / Hyundai Bluelink (`kia_uvo`)](https://github.com/Hyundai-Kia-Connect/kia_uvo)** installed and signed into your Kia Connect account
- *(Optional)* **[`ha_kia_hyundai`](https://github.com/Hyundai-Kia-Connect/ha_kia_hyundai)** for hybrid 4-seat Heat/Cool & Steering Wheel comfort controls
- *(Optional)* Any Home Assistant smart EV charger (ChargePoint, Wallbox, Tesla Wall Connector, Emporia, OCPP, OpenEVSE, Easee, Zaptec, or custom entity mapping)

### Option 1: Home Assistant Native Marketplace (`HA 2026.11+`) or HACS
- **Home Assistant `2026.11+`:** Open **Settings → Marketplace → Add from link**, paste `https://github.com/bcgaynor82/EV9-Dashboard-for-HA`, install **Kia EV Cockpit**, and **Restart Home Assistant**.
- **Earlier HA with HACS:** Open **HACS → ⋮ → Custom repositories**, add `https://github.com/bcgaynor82/EV9-Dashboard-for-HA` as **Integration**, download **Kia EV Cockpit**, and **Restart Home Assistant**.

### Option 2: Manual / Docker Install
Copy `custom_components/kia_ev_cockpit` into your Home Assistant `/config/custom_components/` directory and **Restart Home Assistant**:

```bash
docker exec -i homeassistant sh -c 'rm -rf /tmp/kia_v4 && mkdir -p /tmp/kia_v4 && curl -sL https://github.com/bcgaynor82/EV9-Dashboard-for-HA/archive/refs/heads/main.tar.gz | tar -xz -C /tmp/kia_v4 && SRC=$(echo /tmp/kia_v4/*/custom_components/kia_ev_cockpit) && rm -rf /config/custom_components/kia_ev_cockpit && cp -r "$SRC" /config/custom_components/kia_ev_cockpit && rm -rf /tmp/kia_v4 && grep -m1 version /config/custom_components/kia_ev_cockpit/manifest.json'
```

### Setup & Side-by-Side `v4.1` / `v4.2` Dashboards
1. Go to **Settings → Devices & Services → + Add Integration → Kia EV Cockpit** and complete the guided setup (if upgrading from `v4.1`, simply restart HA — no re-setup required).
2. Run **`v4.1 Classic`** and **`v4.2 Atelier`** side-by-side against the exact same single integration:
   - **Your Existing `v4.1 Classic` Dashboard:** Keeps working unchanged (`type: custom:kia-ev-cockpit` or `ui_version: "4.1"`).
   - **New `v4.2 Atelier` Side-by-Side Dashboard:** Create a second Lovelace dashboard (e.g., `EV9 v4.2`), open Raw Configuration Editor, and paste:
     ```yaml
     strategy:
       type: custom:kia-ev-cockpit-next
     ```
   - **Standalone Single Card:** Add **Custom: Kia EV Cockpit Card** on any view and switch **Interface Version** between **`v4.1 Classic`** and **`v4.2 Atelier`** directly in the Visual Card Editor!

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