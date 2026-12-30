# Kia EV Cockpit v4 — Turnkey Home Assistant Marketplace Roadmap

> **Branch:** `v4-marketplace` (synced with `main` v3.1)  
> **Target:** Home Assistant 2026.11+ Built-in Marketplace (`Settings → Marketplace`, `hacs/default` catalog — `integration` category with bundled Lit Web Component frontend & Dashboard Strategy)

## Why v4 (Turnkey Marketplace Architecture)?

In v3.x (`main`), users install the dashboard via `ev9_sync.py`, `packages/ev9.yaml`, `configuration.yaml` edits, and 2 frontend cards (`button-card`, `card-mod` — `browser_mod` was already eliminated in v3.1 via native HA subviews).

**v4 eliminates all manual setup and YAML:**
- **1-Click Install** directly from **Settings → Marketplace** (no `configuration.yaml` edits, no `ev9_sync.py`, no external HACS cards).
- **Zero-YAML UI Config Flow** (`custom_components/kia_ev_cockpit/config_flow.py`): auto-discovers `kia_uvo` vehicle prefix, optional `ha_kia_hyundai` hybrid comfort entities, custom hero image path, and supported Home EVSEs (ChargePoint, Wallbox, Tesla, OCPP, OpenEVSE, Emporia, Easee, Zaptec).
- **Native Python Entities & Services**: derived session/ledger/efficiency sensors, hybrid comfort detection, user-designed persistent Winter & Summer climate presets (`save_comfort_preset` / `apply_comfort_preset`), off-peak TOU control, and actionable mobile alerts run natively inside Home Assistant.
- **Bundled Lit / TypeScript Frontend (`kia-ev-cockpit.js`)**: auto-registered by `__init__.py` via `StaticPathConfig` + `add_extra_js_url`, shipping `<kia-ev-cockpit-card>` and the `kia-ev-cockpit` **Dashboard Strategy** with native CSS `light-dark()` instant Auto/Light/Dark theming, tactile press feedback, long-press shortcuts, and **7 native HA subviews** (`climate`, `charging`, `diagnostics`, `analytics`, `departure`, `location`, `config`).

---

## Staged Directory Structure

```text
├── LICENSE                                     # MIT License (required by Marketplace)
├── hacs.json                                   # Marketplace manifest (HA >= 2026.11)
├── .github/workflows/validate.yaml             # hacs/action + hassfest + Vite build CI
├── custom_components/kia_ev_cockpit/
│   ├── brand/                                  # Marketplace icon.png (256x256) & logo.png
│   ├── manifest.json                           # Integration metadata & dependencies
│   ├── const.py                                # Domain constants, EVSE & model presets, climate presets
│   ├── __init__.py                             # Static JS registration & hybrid/preset services
│   ├── config_flow.py                          # Auto-discovering UI Config & Options Flow
│   ├── sensor.py                               # Native derived energy/cost sensors
│   ├── binary_sensor.py                        # Hybrid comfort availability detector
│   ├── services.yaml                           # Service schemas for automations
│   ├── strings.json & translations/en.json     # Config Flow UI copy
│   └── frontend/                               # Compiled single-file Lit bundle output
└── frontend/
    ├── package.json / tsconfig.json / vite.config.ts
    └── src/
        ├── theme.ts                            # Alabaster Light + Midnight Dark tokens & tactile press CSS
        └── index.ts                            # <kia-ev-cockpit-card> & 7-subview Dashboard Strategy
```

---

## Implementation Milestones

- [x] **Milestone 0 — Scaffolding & Marketplace Compliance (Complete on `v4-marketplace`)**
  - `LICENSE` (MIT), `brand/icon.png` + `brand/logo.png`, `hacs.json`, `manifest.json`, `config_flow.py`, `sensor.py`, `binary_sensor.py`, `services.yaml`, `strings.json`, Lit + Vite toolchain, and `validate.yaml` CI (`hacs/action` + `hassfest` + Vite build).
  - Synced with `main` v3.1 decisions: custom hero image path (no paint finish filter), equal model pickers (`EV9`, `EV6`, `Niro EV`, `EV3`), user-designed Winter & Summer climate presets, native HA subviews (zero `browser_mod`), tactile press feedback, and non-spinning Climate icon.
- [x] **Milestone 1 — Full Backend Parity (Complete on `v4-marketplace`, `4.0.0-alpha.2`)**
  - Implemented `KiaCockpitManager` reactive backend (`coordinator.py`) with persistent JSON storage (`Store`), EVSE brand auto-resolver (8 brands + W/Wh normalization), charging session lifecycle & Weekly/Monthly/YTD energy ledger, auto-calibrated electricity rate & AC wall-to-battery efficiency, running driving efficiency EMA filter, and proactive safety/unattended-climate timers.
  - Shipped **36 native HA entities** across 6 platforms (`sensor`, `binary_sensor`, `switch`, `number`, `select`, `time`) grouped under a single `Kia <Name> Cockpit` device, **16 native cockpit services** (including staged `step_target_temp`, Hybrid Climate, custom Winter/Summer presets, Universal Defrost, Charge Port, AC Current, Off-Peak TOU, Departure Planner, Model Presets, and Actionable Companion Notifications), and a `pytest` unit test suite wired into CI.
- [x] **Milestone 2 — Lit Atelier Web Component Suite (Complete on `v4-marketplace`, `4.0.0-alpha.3`)**
  - Ported adaptive Container-Query Cockpit (`cockpit.ts`): Hero Showcase (custom hero PNG, dynamic halo, Wallbox/Tether/Beacon charging SVGs, Silhouette Pins & Universal Pill closures, thermal airflow SVG, Charge Port calibration crosshair, command-in-flight pill), Calm Dock Quick Controls (tap + 480ms hold-to-studio shortcuts), 2×2 Bento Cards (static Climate icon + staged target-temp stepper + inline AC/DC cap stepper), and Vitals strip.
  - Ported all 7 zero-scroll, balanced-pill native subview studios (`studios-comfort.ts`, `studios-telemetry.ts`): Climate & Comfort (60px stepper + custom Winter/Summer Save Mode + 4×2 Live Cabin Telemetry), Energy & Charging/TOU, Diagnostics (2×2 Doors + 3-col Body + 4-col TPMS), Session & Ledger Analytics (single kW curve + W/M/YTD ledger), Departure Planner, Location & Quick Find, and Live Configuration Studio (4 equal model pickers, Auto/Light/Dark switcher, no paint finish picker).
- [x] **Milestone 3 — Zero-YAML Dashboard Strategy & Visual Editor (Complete on `v4-marketplace`, `4.0.0-beta.1`)**
  - Implemented accessible `<kia-ev-cockpit-editor>` (`editor.ts`) wired via `getConfigElement()` + `getStubConfig(hass)` with live Kia vehicle auto-discovery, 4 equal model buttons, custom hero image live preview, Theme/Layout radio controls, and 8-view selector.
  - Upgraded responsive 1-col (phone) / 2-col (tablet) / 3-col (wide desktop with Range Projections, Security & 7-Studio Rail) adaptive container layout (`cockpit.ts`).
  - Upgraded `ll-strategy-dashboard-kia-ev-cockpit` + added `ll-strategy-view-kia-ev-cockpit` with zero-config auto-discovery from `KiaHybridComfortAvailableSensor` metadata and multi-vehicle tab support; compiled production bundle committed at `custom_components/kia_ev_cockpit/frontend/kia-ev-cockpit.js`.
- [ ] **Milestone 4 — Marketplace Catalog Submission (`hacs/default`)**
  - Live-test `v4.0.0-beta.1` on Home Assistant (`Settings → Devices & Services → Kia EV Cockpit`), then merge `v4-marketplace` → `main`.
  - Publish GitHub Release `v4.0.0` (with compiled bundle committed).
  - Add 1-click My Home Assistant Marketplace badge to `README.md` and open alphabetical PR to `hacs/default` (`integration`).
