# Kia EV Cockpit v4 — Turnkey Home Assistant Marketplace Roadmap

> **Branch:** `v4-marketplace` (staged from `main` v3.1)  
> **Target:** Home Assistant 2026.11+ Built-in Marketplace (`Settings → Marketplace`, `hacs/default` catalog — `integration` category with bundled Lit Web Component frontend & Dashboard Strategy)

## Why v4 (Turnkey Marketplace Architecture)?

In v3.x (`main`), users install the dashboard via `ev9_sync.py`, `packages/ev9.yaml`, `configuration.yaml` edits, and 4 separate frontend cards (`button-card`, `card-mod`, `browser_mod`, `apexcharts-card`).

**v4 eliminates all of that:**
- **1-Click Install** directly from **Settings → Marketplace** (no `configuration.yaml` edits, no `ev9_sync.py`, no external HACS cards).
- **Zero-YAML UI Config Flow** (`custom_components/kia_ev_cockpit/config_flow.py`): auto-discovers `kia_uvo` vehicle prefix, optional `ha_kia_hyundai` hybrid comfort entities, and supported Home EVSEs (ChargePoint, Wallbox, Tesla, OCPP, OpenEVSE, Emporia, Easee, Zaptec).
- **Native Python Entities & Services**: derived session/ledger/efficiency sensors, hybrid comfort detection, off-peak TOU control, and actionable mobile alerts run natively inside Home Assistant.
- **Bundled Lit / TypeScript Frontend (`kia-ev-cockpit.js`)**: auto-registered by `__init__.py` via `StaticPathConfig` + `add_extra_js_url`, shipping both `<kia-ev-cockpit-card>` and the `kia-ev-cockpit` **Dashboard Strategy** with native CSS `light-dark()` instant Auto/Light/Dark theming and native `<dialog>` studios (no `browser_mod`).

---

## Staged Directory Structure

```text
├── hacs.json                                   # Marketplace manifest (HA >= 2026.11)
├── .github/workflows/validate.yaml             # hacs/action + hassfest + Vite build CI
├── custom_components/kia_ev_cockpit/
│   ├── manifest.json                           # Integration metadata & dependencies
│   ├── const.py                                # Domain constants, EVSE presets, finishes
│   ├── __init__.py                             # Static JS registration & services
│   ├── config_flow.py                          # Auto-discovering UI Config & Options Flow
│   ├── sensor.py                               # Native derived energy/cost sensors
│   ├── binary_sensor.py                        # Hybrid comfort availability detector
│   ├── services.yaml                           # Service schemas for automations
│   ├── strings.json & translations/en.json     # Config Flow UI copy
│   └── frontend/                               # Compiled single-file Lit bundle output
└── frontend/
    ├── package.json / tsconfig.json / vite.config.ts
    └── src/
        ├── theme.ts                            # Alabaster Light + Midnight Dark light-dark() tokens
        └── index.ts                            # <kia-ev-cockpit-card> & Dashboard Strategy
```

---

## Implementation Milestones

- [x] **Milestone 0 — Scaffolding (Complete on `v4-marketplace`)**
  - `hacs.json`, `manifest.json`, `config_flow.py`, `sensor.py`, `binary_sensor.py`, `services.yaml`, `strings.json`, Lit + Vite toolchain, and `validate.yaml` CI.
- [ ] **Milestone 1 — Full Backend Parity**
  - Port session lifecycle & Weekly/Monthly/YTD energy ledger to persistent `RestoreEntity` / Coordinator state.
  - Port full Hybrid Climate, Universal Defrost, Charge Port, AC Current, Off-Peak TOU, Departure Planner, and Actionable Companion Notifications into native integration services & listeners.
- [ ] **Milestone 2 — Lit Atelier Web Component Suite**
  - Port Hero (charging Wallbox/Tether/Beacon SVG, closure silhouette pins, thermal airflow, paint finish tints, command-in-flight pill), Calm Dock Quick Controls, 2×2 Bento Cards, and Vitals.
  - Build native HTML `<dialog>` popups for Climate/Hybrid Comfort Studio, Energy/Charging/TOU Studio, Session & Ledger Analytics (lightweight inline SVG chart), Diagnostics & TPMS, and Live Configuration Studio.
- [ ] **Milestone 3 — Zero-YAML Dashboard Strategy & Visual Editor**
  - Implement responsive 1-col / 2-col / 3-col strategy layout + `<kia-ev-cockpit-editor>` visual card editor.
- [ ] **Milestone 4 — Marketplace Catalog Submission (`hacs/default`)**
  - Add OSI `LICENSE` (MIT) and brand assets (`custom_components/kia_ev_cockpit/brand/icon.png` + `logo.png`).
  - Confirm `hacs/action` and `hassfest` pass with zero ignores.
  - Publish full GitHub Release `v4.0.0` with compiled bundle.
  - Add 1-click My Home Assistant Marketplace badge to `README.md` and submit alphabetical PR to `hacs/default` (`integration`).
