import { css, html, nothing, svg, TemplateResult } from "lit";
import {
  bindPress,
  CockpitHelper,
  discoverKiaVehicles,
  fireHaptic,
  getOptimisticNumber,
  navigateSubview,
  requestConfirm,
  setOptimisticNumber,
  showToast,
  switchVehicle,
} from "./types";

export const cockpitStyles = css`
  @layer components {
    .cockpit-grid {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-areas:
        "hero"
        "dock"
        "bentos";
      gap: 10px;
      width: 100%;
    }

    .area-hero {
      grid-area: hero;
      min-width: 0;
    }
    .area-dock {
      grid-area: dock;
      min-width: 0;
    }
    .area-bentos {
      grid-area: bentos;
      min-width: 0;
    }
    .area-vitals {
      grid-area: vitals;
      min-width: 0;
    }
    .area-map {
      grid-area: map;
      min-width: 0;
    }

    /* ── Hero Showcase Card ── */
    .hero-card {
      position: relative;
      background: var(--kia-surface-hero);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.11));
      box-shadow:
        inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.14)),
        0 14px 28px light-dark(rgba(15, 23, 42, 0.08), rgba(0, 0, 0, 0.65));
      border-radius: 24px;
      padding: 14px 15px 15px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .hero-hdr {
      display: grid;
      grid-template-columns: 1fr auto auto;
      align-items: center;
      gap: 6px;
      position: relative;
      z-index: 4;
    }

    .hero-hdr-left {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      max-width: 100%;
      justify-self: start;
      padding: 2px 0;
    }

    .hero-vname {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-primary);
      line-height: 1;
      white-space: nowrap;
    }

    .hero-switch-pill {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      height: 22px;
      padding: 0 7px;
      border-radius: 999px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-secondary);
      font-size: 10px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .hero-zone-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      line-height: 1.1;
      min-width: 0;
      max-width: min(210px, 100%);
      overflow: hidden;
    }

    .hero-zone-label {
      display: block;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .hero-zone-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .hero-sync-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4.5px 10px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: light-dark(rgba(255, 255, 255, 0.82), rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.12), rgba(255, 255, 255, 0.11));
      color: var(--kia-text-secondary);
    }

    .hero-sync-btn.stale {
      background: light-dark(rgba(217, 119, 6, 0.12), rgba(251, 191, 36, 0.14));
      border-color: light-dark(rgba(217, 119, 6, 0.38), rgba(251, 191, 36, 0.42));
      color: var(--kia-accent-amber);
    }

    .hero-sync-btn.busy {
      background: light-dark(rgba(3, 105, 161, 0.12), rgba(56, 189, 248, 0.18));
      border-color: light-dark(rgba(3, 105, 161, 0.40), rgba(56, 189, 248, 0.52));
      color: var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.2s ease-in-out infinite;
      }
    }

    .hero-cfg-btn {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.11));
      color: var(--kia-text-secondary);
    }

    .hero-car-btn {
      position: relative;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 0;
    }

    .hero-floor-aura {
      position: absolute;
      bottom: 6px;
      width: 92%;
      height: 54px;
      filter: blur(24px);
      z-index: 1;
      pointer-events: none;
    }

    .hero-floor-line {
      position: absolute;
      bottom: 1px;
      width: 82%;
      height: 1px;
      z-index: 1;
      pointer-events: none;
    }

    .hero-car-wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 370px;
    }

    .hero-img {
      width: 100%;
      height: auto;
      display: block;
      pointer-events: none;
      user-select: none;
    }

    .hero-svg-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
      z-index: 3;
    }

    .hero-pin-lbl {
      position: absolute;
      pointer-events: none;
      z-index: 4;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 2.2s ease-in-out infinite;
      }
    }

    .hero-pin-chip {
      background: light-dark(rgba(255, 255, 255, 0.96), rgba(10, 15, 24, 0.94));
      color: light-dark(#0f172a, #ffffff);
      font-size: 10px;
      font-weight: 800;
      padding: 2.5px 7px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      box-shadow: 0 2px 8px light-dark(rgba(15, 23, 42, 0.12), transparent);
    }

    /* ── Hero Bottom Bar ── */
    .hero-bar-btn {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 2px 2px 0;
      align-items: stretch;
    }

    .hero-bar-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      width: 100%;
    }

    .hero-range-group {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      font-variant-numeric: tabular-nums;
    }

    .hero-range-val {
      font-size: 40px;
      font-weight: 900;
      letter-spacing: -0.035em;
      color: var(--kia-text-primary);
      line-height: 0.92;
    }

    .hero-range-unit {
      font-size: 13px;
      font-weight: 600;
      color: var(--kia-text-secondary);
    }

    .hero-vdiv {
      width: 1px;
      height: 20px;
      background: light-dark(rgba(15, 23, 42, 0.14), rgba(255, 255, 255, 0.14));
      align-self: center;
    }

    .hero-soc-val {
      font-size: 22px;
      font-weight: 800;
      line-height: 1;
    }

    .hero-cap-pills {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
    }

    .soc-track {
      position: relative;
      width: 100%;
      height: 8px;
      border-radius: 999px;
      background: light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.08));
      margin-top: 11px;
      overflow: visible;
    }

    .soc-band-dc {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(3, 105, 161, 0.14), rgba(56, 189, 248, 0.14));
    }

    .soc-band-ac {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(21, 128, 61, 0.16), rgba(34, 197, 94, 0.20));
    }

    .soc-fill {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      transition: width 350ms ease;
    }

    .soc-mark {
      position: absolute;
      top: -4px;
      bottom: -4px;
      width: 3px;
      border-radius: 2px;
      transform: translateX(-50%);
    }

    .hero-foot-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-top: 9px;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      width: 100%;
    }

    /* ── Adaptive Quick Controls Dock ── */
    .qc-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }

    .qc-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 60px;
      padding: 5px 4px;
      border-radius: 17px;
      background: light-dark(#ffffff, rgba(15, 24, 38, 0.82));
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
    }

    .qc-btn.unlocked {
      background: light-dark(#fffbeb, rgba(251, 191, 36, 0.20));
      border: 1.5px solid light-dark(rgba(180, 83, 9, 0.55), rgba(251, 191, 36, 0.68));
    }

    .qc-btn.active-sky {
      background: light-dark(#f0f9ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid light-dark(rgba(3, 105, 161, 0.50), rgba(56, 189, 248, 0.68));
    }

    .qc-btn.busy {
      background: light-dark(#f0f9ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.1s ease-in-out infinite;
      }
    }

    .qc-lbl {
      font-size: 10.5px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
    }

    /* ── 2x2 Atelier Bento Grid (Dual-Action Affordances) ── */
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
    }

    .bento-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      height: 164px;
      background: var(--kia-surface-glass);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 14px;
      overflow: hidden;
      text-align: left;
    }

    .bento-hit-area {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
      transition: background 110ms ease;
    }

    .bento-hit-area:active {
      background: light-dark(rgba(15, 23, 42, 0.055), rgba(255, 255, 255, 0.07));
    }

    .bento-hit-area:focus-visible {
      outline: 2px solid var(--kia-accent-sky);
      outline-offset: -2px;
    }

    .bento-card.bottom-row {
      height: 160px;
    }

    .bento-card.warm {
      border-color: light-dark(rgba(194, 65, 12, 0.36), rgba(255, 123, 41, 0.58));
      background: linear-gradient(
        155deg,
        light-dark(#fff7ed, rgba(255, 123, 41, 0.24)) 0%,
        light-dark(#ffffff, rgba(22, 12, 8, 0.94)) 85%
      );
    }

    .bento-card.cool {
      border-color: light-dark(rgba(3, 105, 161, 0.34), rgba(56, 189, 248, 0.52));
      background: linear-gradient(
        155deg,
        light-dark(#f0f9ff, rgba(56, 189, 248, 0.22)) 0%,
        light-dark(#ffffff, rgba(10, 18, 28, 0.94)) 85%
      );
    }

    .bento-card.live-emerald {
      border-color: light-dark(rgba(21, 128, 61, 0.36), rgba(34, 197, 94, 0.52));
      background: linear-gradient(
        155deg,
        light-dark(#f0fdf4, rgba(34, 197, 94, 0.22)) 0%,
        light-dark(#ffffff, rgba(10, 20, 18, 0.94)) 85%
      );
    }

    .bento-top-btn {
      position: relative;
      z-index: 2;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 100%;
      padding: 0 2px;
      align-items: stretch;
      text-align: left;
    }

    .bento-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      width: 100%;
    }

    .bento-hdr-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }

    /* Interactive quick-action icon button (40x40 crisp tactile ring + power dot) */
    .bento-icon-box {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      width: 40px;
      height: 40px;
      border-radius: 13px;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.08));
      border: 1.5px solid light-dark(rgba(15, 23, 42, 0.14), rgba(255, 255, 255, 0.18));
      box-shadow: 0 2px 6px light-dark(rgba(15, 23, 42, 0.06), rgba(0, 0, 0, 0.30));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .bento-icon-box.actionable::after {
      content: "";
      position: absolute;
      top: 4px;
      right: 4px;
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--_dot-col, var(--kia-text-muted));
      opacity: 0.72;
    }

    .bento-icon-box.actionable.is-live::after {
      background: #ffffff;
      opacity: 0.95;
    }

    .bento-icon-box.actionable.busy {
      border-color: var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.1s ease-in-out infinite;
      }
    }

    /* Quiet decorative icon badge for non-toggle studio cards (e.g. Last Charge) */
    .bento-icon-box.static {
      pointer-events: none;
      width: 36px;
      height: 36px;
      border-radius: 12px;
      border: 1px solid transparent;
      box-shadow: none;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.06));
    }

    .bento-title {
      font-size: 14.5px;
      font-weight: 700;
      line-height: 1.15;
      color: var(--kia-text-primary);
    }

    .bento-sub {
      font-size: 11px;
      font-weight: 600;
      color: var(--kia-text-secondary);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .bento-pill-track {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      padding: 3px;
      width: 100%;
      display: grid;
      grid-template-columns: 34px 1fr 34px;
      align-items: center;
      gap: 4px;
    }

    .bento-split-pill {
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      display: grid;
      grid-template-columns: 1.14fr 1px 0.86fr;
      align-items: center;
      padding: 0 10px;
      width: 100%;
      font-variant-numeric: tabular-nums;
    }

    .bento-dep-pill {
      position: relative;
      z-index: 2;
      pointer-events: none;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      width: 100%;
      font-variant-numeric: tabular-nums;
    }

    /* ── Tablet / Desktop 5-Tile Vitals Card (hidden on phone) ── */
    .vitals-card {
      display: none;
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      width: 100%;
      background: var(--kia-surface-glass);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 12px 14px;
      text-align: left;
    }

    .vitals-5 {
      display: grid;
      grid-template-columns: 1.36fr 0.85fr 0.88fr 1.08fr 0.60fr;
      gap: 5px;
      width: 100%;
    }

    .v5-tile {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: light-dark(#f8fafc, rgba(7, 12, 20, 0.56));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.06));
      border-radius: 11px;
      padding: 7px 6px;
      text-align: left;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }

    .v5-cap {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.03em;
      color: var(--kia-text-muted);
      line-height: 1.05;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v5-val {
      font-size: 12.5px;
      font-weight: 700;
      margin-top: 4px;
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v5-unit {
      font-size: 10px;
      font-weight: 600;
      color: var(--kia-text-muted);
    }

    @keyframes kia-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes kia-air {
      0% {
        stroke-dashoffset: 58;
        opacity: 0;
      }
      35% {
        opacity: 0.8;
      }
      100% {
        stroke-dashoffset: 0;
        opacity: 0;
      }
    }

    @keyframes kia-comet {
      from {
        stroke-dashoffset: 260;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    @keyframes kia-ripple {
      0% {
        transform: scale(0.28);
        opacity: 0.92;
      }
      100% {
        transform: scale(1.12);
        opacity: 0;
      }
    }

    .kia-spin {
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-spin 1s linear infinite;
      }
    }

    .kia-air1,
    .kia-air2,
    .kia-air3 {
      stroke-dasharray: 18 40;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-air 2.1s ease-in-out infinite;
      }
    }
    .kia-air2 {
      animation-delay: -0.7s;
    }
    .kia-air3 {
      animation-delay: -1.4s;
    }

    .kia-cm1 {
      stroke-dasharray: 46 214;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
    }
    .kia-cm2 {
      stroke-dasharray: 22 238;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        animation-delay: -0.9s;
      }
    }
    .kia-dc .kia-cm1 {
      stroke-dasharray: 64 196;
      animation-duration: 0.95s;
      animation-timing-function: linear;
    }
    .kia-dc .kia-cm2 {
      stroke-dasharray: 34 226;
      animation-duration: 0.95s;
      animation-timing-function: linear;
      animation-delay: -0.47s;
    }

    .kia-rp1,
    .kia-rp2 {
      transform-box: fill-box;
      transform-origin: center;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-ripple 2.2s ease-out infinite;
      }
    }
    .kia-rp2 {
      animation-delay: -1.1s;
    }
  }

  @layer responsive {
    .tablet-map-card {
      display: none;
      min-width: 0;
    }

    /* Landscape Tablet & Wide Desktop (>= 840px):
       Base (Auto 840-1279px & 2-Col Split): Balanced 50/50 Flagship Cockpit */
    @container (min-width: 840px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        grid-template-rows: 252px auto auto auto;
        grid-template-areas:
          "hero   map"
          "hero   bentos"
          "dock   bentos"
          "vitals bentos";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-card {
        padding: 16px 18px 16px;
        gap: 10px;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-vname {
        font-size: 18px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-car-btn {
        min-height: 222px;
        padding: 6px 0;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-car-wrap {
        max-width: 470px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-range-val {
        font-size: 46px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-soc-val {
        font-size: 23px;
      }
      .cockpit-grid:not([data-layout="compact"]) .vitals-card {
        display: flex;
      }
      .cockpit-grid:not([data-layout="compact"]) .tablet-map-card {
        display: block;
        height: 252px;
      }
      .cockpit-grid:not([data-layout="compact"]) .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(158px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-card,
      .cockpit-grid:not([data-layout="compact"]) .bento-card.bottom-row {
        height: 100%;
        min-height: 158px;
        padding: 13px 14px;
        gap: 9px;
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-top-btn {
        gap: 7px;
      }

      /* Mode 2: Hero Focus (~58% / 42% asymmetric showcase) */
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        grid-template-rows: 244px auto auto auto;
        grid-template-areas:
          "hero   map"
          "hero   bentos"
          "dock   bentos"
          "vitals bentos";
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-card {
        padding: 18px 20px 18px;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-car-btn {
        min-height: 252px;
        padding: 8px 0;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-car-wrap {
        max-width: 540px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-range-val {
        font-size: 50px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-soc-val {
        font-size: 25px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .tablet-map-card {
        height: 244px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .area-bentos {
        grid-template-rows: repeat(2, minmax(166px, 1fr));
        gap: 10px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .bento-card.bottom-row {
        min-height: 166px;
        padding: 12px 12px;
      }

      /* Mode 3: User-Selected 3-Col Wide (unlocked from 840px+) */
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] {
        grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.88fr);
        grid-template-rows: auto auto;
        grid-template-areas:
          "hero bentos map"
          "dock vitals map";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-hero {
        height: 100%;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-car-btn {
        min-height: 196px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-car-wrap {
        max-width: 420px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-range-val {
        font-size: 42px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-dock {
        height: 100%;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-dock .qc-btn {
        height: 100%;
        min-height: 68px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(168px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .bento-card.bottom-row {
        min-height: 168px;
        padding: 12px 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .vitals-5 {
        gap: 4px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-tile {
        padding: 6px 4px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-val {
        font-size: 11px;
        letter-spacing: -0.02em;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .tablet-map-card {
        display: block;
        height: 100%;
        min-height: 450px;
      }
    }

    /* Auto mode on Wide Desktop / Large iPad Pro / Wall Panel (>= 1280px): 3-Col Command Center */
    @container (min-width: 1280px) {
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] {
        grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.90fr);
        grid-template-rows: auto auto;
        grid-template-areas:
          "hero bentos map"
          "dock vitals map";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-hero {
        height: 100%;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .hero-car-btn {
        min-height: 224px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .hero-car-wrap {
        max-width: 460px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-dock {
        height: 100%;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-dock .qc-btn {
        height: 100%;
        min-height: 68px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(170px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .bento-card.bottom-row {
        height: 100%;
        min-height: 170px;
        padding: 13px 14px;
        gap: 9px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .tablet-map-card {
        display: block;
        height: 100%;
        min-height: 460px;
      }
    }

    .cockpit-grid[data-layout="wide"] {
      grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.90fr);
      grid-template-rows: auto auto;
      grid-template-areas:
        "hero bentos map"
        "dock vitals map";
      align-items: stretch;
      gap: 12px;
    }
    .cockpit-grid[data-layout="wide"] .vitals-card {
      display: flex;
    }
    .cockpit-grid[data-layout="wide"] .tablet-map-card {
      display: block;
      height: 100%;
      min-height: 450px;
    }
  }
`;

function renderSyncIcon(color: string, spin = false): TemplateResult {
  return html`
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.3"
      stroke-linecap="round"
      stroke-linejoin="round"
      class=${spin ? "kia-spin" : ""}
      style="stroke:${color};display:block;flex-shrink:0;"
    >
      <path d="M21 12a9 9 0 0 1-15.5 6.36L3 16"></path>
      <path d="M3 21v-5h5"></path>
      <path d="M3 12a9 9 0 0 1 15.5-6.36L21 8"></path>
      <path d="M21 3v5h-5"></path>
    </svg>
  `;
}

function renderChevron(size = 14): TemplateResult {
  return html`
    <svg
      width=${size}
      height=${size}
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      style="stroke:var(--kia-text-muted);display:block;flex-shrink:0;"
    >
      <path d="M9 6l6 6-6 6"></path>
    </svg>
  `;
}

function renderHeroChargeSvg(
  animSt: string,
  pxN: number,
  pyN: number,
  isR: boolean,
  chg: boolean,
  plug: boolean,
  isDc: boolean,
  cal: boolean,
): TemplateResult {
  const W = 731;
  const H = 324;
  const px = (pxN / 100) * W;
  const py = (pyN / 100) * H;
  const bDx = isR ? 12 : -12;
  const cabCol = chg ? (isDc ? "#38bdf8" : "#22c55e") : "#38bdf8";
  const cabSoft = isDc ? "#7dd3fc" : chg ? "#86efac" : "#7dd3fc";

  const wbX = isR ? W - 74 : 74;
  const wbOut = isR ? wbX - 12 : wbX + 12;
  const wbD = isR
    ? `M ${wbOut} 196 C ${wbOut - 18} 256, ${Math.min(W - 110, px + 52)} ${Math.max(py + 76, 232)}, ${px + 20} ${py + 32} C ${px + 12} ${py + 16}, ${px + 6} ${py + 6}, ${px} ${py}`
    : `M ${wbOut} 196 C ${wbOut + 18} 256, ${Math.max(110, px - 52)} ${Math.max(py + 76, 232)}, ${px - 20} ${py + 32} C ${px - 12} ${py + 16}, ${px - 6} ${py + 6}, ${px} ${py}`;
  const teD = isR
    ? `M ${W + 8} 242 C ${W - 64} 256, ${Math.min(W - 90, px + 72)} 240, ${px + 30} ${py + 34} C ${px + 18} ${py + 18}, ${px + 9} ${py + 6}, ${px} ${py}`
    : `M -8 242 C 64 256, ${Math.max(90, px - 72)} 240, ${px - 30} ${py + 34} C ${px - 18} ${py + 18}, ${px - 9} ${py + 6}, ${px} ${py}`;

  const renderComet = (d: string) => svg`
    <path d="${d}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${d}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${d}" fill="none" stroke-width="1.9" stroke-opacity="${chg ? 0.42 : 0.28}" stroke-linecap="round" stroke="${cabCol}"></path>
    ${
      chg
        ? svg`
            <path d="${d}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${cabCol}"></path>
            <path d="${d}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${d}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${cabSoft}"></path>
          `
        : nothing
    }
  `;

  return svg`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${isDc ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${chg ? 0.75 : 0.35}" stop-color="${cabCol}"></stop>
          <stop offset="55%" stop-opacity="${chg ? 0.24 : 0.1}" stop-color="${cabCol}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${cabCol}"></stop>
        </radialGradient>
      </defs>
      ${
        chg || plug
          ? svg`
              ${
                animSt === "Wallbox"
                  ? svg`
                      <rect x="${wbX - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${wbX - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${wbX - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${wbX - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${wbX}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${chg ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${cabCol}"></circle>
                      <circle cx="${wbX}" cy="143" r="4" fill="${cabSoft}"></circle>
                      ${renderComet(wbD)}
                      <path d="M ${px + bDx} ${py + 11} L ${px + bDx * 0.25} ${py + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    `
                  : animSt === "Tether"
                    ? svg`
                        ${renderComet(teD)}
                        <path d="M ${px + bDx} ${py + 11} L ${px + bDx * 0.25} ${py + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      `
                    : svg`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${chg ? 0.19 : 0.08}" fill="${cabCol}"></ellipse>`
              }
              <circle cx="${px}" cy="${py}" r="22" fill="url(#kiaPH)"></circle>
              ${
                chg
                  ? svg`
                      <circle cx="${px}" cy="${py}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${cabCol}"></circle>
                      <circle cx="${px}" cy="${py}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${cabSoft}"></circle>
                    `
                  : nothing
              }
              <circle cx="${px}" cy="${py}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${cabCol}"></circle>
              <circle cx="${px}" cy="${py}" r="2.8" fill="${cabSoft}"></circle>
            `
          : nothing
      }
      ${
        cal
          ? svg`
              <g>
                <line x1="${px}" y1="0" x2="${px}" y2="${H}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${py}" x2="${W}" y2="${py}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${px}" cy="${py}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(W - 118, Math.max(8, px + 22))}" y="${Math.max(10, py - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(W - 63, Math.max(63, px + 77))}" y="${Math.max(25, py - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${pxN.toFixed(1)}%, ${pyN.toFixed(1)}%</text>
              </g>
            `
          : nothing
      }
    </svg>
  `;
}

function formatAgeShort(iso?: string): { text: string; stale: boolean } {
  if (!iso) return { text: "—", stale: true };
  const ms = new Date(iso).getTime();
  if (!Number.isFinite(ms)) return { text: "—", stale: true };
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  const text =
    mins < 1
      ? "now"
      : mins < 60
        ? `${mins}m`
        : mins < 1440
          ? `${Math.floor(mins / 60)}h`
          : `${Math.floor(mins / 1440)}d`;
  return { text, stale: mins >= 30 };
}

function formatLocaleTime(raw: string): string {
  if (!raw || !raw.includes(":")) return "7:30 AM";
  const [hh, mm] = raw.split(":").map(Number);
  const d = new Date();
  d.setHours(hh || 0, mm || 0, 0, 0);
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function renderCockpit(host: EventTarget, h: CockpitHelper, isWideAuto = false): TemplateResult {
  const p = h.prefix;
  const allVehicles = discoverKiaVehicles(h.hass);
  const soc = h.num(`sensor.${p}_ev_battery_level`);
  const socOk = Number.isFinite(soc) && soc >= 0;
  const socPct = socOk ? Math.max(0, Math.min(100, Math.round(soc))) : 0;
  const rng = h.num(`sensor.${p}_ev_range`);
  const rngOk = Number.isFinite(rng) && rng >= 0;
  const rngTxt = rngOk ? String(Math.round(rng)) : "—";

  // Capitalized Zone Pill
  const le = h.raw(`device_tracker.${p}_location`);
  const rawLoc = (le?.state || "").trim();
  const lowLoc = rawLoc.toLowerCase();
  const locOff = !le || ["unavailable", "unknown", ""].includes(lowLoc);
  let locLbl = locOff ? "Offline" : "Away";
  let locStyle = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);";
  let locDot = "var(--kia-text-secondary)";
  if (locOff) {
    locStyle =
      "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);";
    locDot = "var(--kia-accent-danger)";
  } else if (!["not_home", "away", "none"].includes(lowLoc)) {
    locLbl = rawLoc.replace(/\b\w/g, (c) => c.toUpperCase());
    if (lowLoc === "home") {
      locLbl = "Home";
      locStyle =
        "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);";
      locDot = "var(--kia-accent-sky)";
    } else if (["work", "office"].includes(lowLoc)) {
      locStyle =
        "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);";
      locDot = "var(--kia-accent-purple)";
    } else {
      locStyle =
        "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);";
      locDot = "var(--kia-accent-amber)";
    }
  } else {
    locLbl = h.geocodedLocation.shortLabel;
  }

  const syncIso = h.str(`sensor.${p}_last_updated_at`) || h.str(`sensor.${p}_data_last_updated_at`);
  const syncAge = formatAgeShort(syncIso);

  const charging = h.charging || h.isOn(`switch.${p}_ev_charging`);
  const plugged = h.pluggedIn;
  const hvacOn = h.hvacOn;
  const locked = h.locked;
  const defrostOn =
    h.isOn(`binary_sensor.${p}_defrost`) || h.isOn(`binary_sensor.${p}_defroster`);
  const pending = h.pendingAction;

  const targetT = Math.round(getOptimisticNumber(host, `temp:${p}`, h.targetTemp));
  const curCabin = h.currentCabinTemp;
  const warming = h.isWarming;

  const vehKw = h.num(`sensor.${p}_ev_charging_power`, 0);
  const evseKw = h.cockpitNum("sensor", "evse_power", 0, `sensor.${p}_evse_power`);
  const liveKw = charging ? Math.max(vehKw, evseKw) : evseKw > 0.5 ? evseKw : 0;
  const isDc = charging && vehKw > 25;

  const liveAcLim = Math.max(50, Math.min(100, Math.round(h.num(`number.${p}_ac_charging_limit`, 80))));
  const liveDcLim = Math.max(50, Math.min(100, Math.round(h.num(`number.${p}_dc_charging_limit`, 100))));
  const acLim = Math.round(getOptimisticNumber(host, `lim:ac:${p}`, liveAcLim));
  const dcLim = Math.round(getOptimisticNumber(host, `lim:dc:${p}`, liveDcLim));
  const activeLim = isDc ? dcLim : acLim;
  const activeLimEnt = isDc ? `number.${p}_dc_charging_limit` : `number.${p}_ac_charging_limit`;

  const eToLim = h.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${p}_energy_to_limit`);
  const cToLim = h.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${p}_cost_to_limit`);

  // Remaining time ETA (unified across all 4 regional Kia sensor names)
  const rawRem = h.estimatedChargeMinutes;
  let etaShort = "";
  let etaHero = "";
  if (charging && rawRem > 0) {
    const mins = rawRem;
    const hrs = Math.floor(mins / 60);
    const remM = mins % 60;
    etaShort = (hrs > 0 ? `${hrs}h ${remM}m` : `${remM}m`) + " left";
    const rt = new Date(Date.now() + mins * 60000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
    etaHero = ` · ${hrs > 0 ? `${hrs}h ${remM}m` : `${remM}m`} to ${activeLim}% (${rt})`;
  }

  // Session & ledger telemetry
  const sessKwh = h.cockpitNum("sensor", "session_energy", 0, `sensor.${p}_session_kwh`);
  const sessCost = h.cockpitNum("sensor", "session_cost", 0, `sensor.${p}_session_cost`);
  const sessRng = h.cockpitNum("sensor", "session_range_added", 0, `sensor.${p}_session_range_added`);
  const eff = h.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${p}_efficiency`);

  // Smart Charging & Multi-Slot Departure telemetry
  const smartChg = h.smartCharge;
  const nextDep = h.nextDeparture;
  const depOn = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const depWeekdays = h.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${p}_departure_weekdays`);
  const depSkipped = h.skipNextDeparture;
  const depReadyRaw = nextDep.enabled && nextDep.ready_by
    ? `${nextDep.ready_by}:00`
    : h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`);
  const depReady12 = formatLocaleTime(depReadyRaw);
  const depTemp = h.departureTemp;

  // Visual overlays
  const heroImg = h.heroImage;
  const animStyle = h.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${p}_charge_anim_style`);
  const closureStyle = h.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${p}_closure_style`);
  const portX = h.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${p}_port_x`);
  const portY = h.cockpitNum("number", "charge_port_y_offset", 46.0, `input_number.${p}_port_y`);
  const portSide = h.cockpitStr("select", "charge_port_side", "Left", `input_select.${p}_port_side`);
  const isRightPort = portSide.toLowerCase() === "right";
  const calibrate = h.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${p}_calibrate_port`);

  // Calibrated Silhouette Pins (doors, body, and upper-greenhouse windows with all-4 grouping & anti-collision)
  interface PinItem {
    ax: number;
    ay: number;
    px: number;
    py: number;
    dir: "up" | "down";
    label: string;
    col: string;
    crit: boolean;
  }
  const rawPins: PinItem[] = [];
  if (h.isOn(`binary_sensor.${p}_sunroof`)) {
    rawPins.push({ ax: 46, ay: 29, px: 43, py: 4, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)", crit: false });
  }
  if (h.isOn(`binary_sensor.${p}_back_left_door`)) {
    rawPins.push({ ax: 52.5, ay: 31, px: 60, py: 19, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)", crit: true });
  }
  if (h.isOn(`binary_sensor.${p}_front_left_door`)) {
    rawPins.push({ ax: 63, ay: 43, px: 84, py: 28, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)", crit: true });
  }
  if (h.isOn(`binary_sensor.${p}_hood`)) {
    rawPins.push({ ax: 67, ay: 46, px: 87, py: 41, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)", crit: true });
  }
  if (h.isOn(`binary_sensor.${p}_front_right_door`)) {
    rawPins.push({ ax: 43, ay: 57, px: 50, py: 85, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)", crit: true });
  }
  if (h.isOn(`binary_sensor.${p}_back_right_door`)) {
    rawPins.push({ ax: 37, ay: 56, px: 22, py: 85, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)", crit: true });
  }
  if (h.isOn(`binary_sensor.${p}_trunk`)) {
    rawPins.push({ ax: 32, ay: 45, px: 13, py: 39, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)", crit: true });
  }

  const winState = h.windows;
  const activeWins: Array<{ k: string; v: number; ax: number; ay: number; px: number; py: number }> = [
    { k: "FL", v: winState.fl, ax: 59.5, ay: 35.5, px: 80, py: 15 },
    { k: "FR", v: winState.fr, ax: 43, ay: 35, px: 42, py: 15 },
    { k: "RL", v: winState.rl, ax: 50, ay: 30, px: 61, py: 6 },
    { k: "RR", v: winState.rr, ax: 38, ay: 37, px: 19, py: 17 },
  ].filter((w) => w.v === 1 || w.v === 2);

  if (activeWins.length === 4 && activeWins.every((w) => w.v === 1)) {
    rawPins.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · OPEN",
      col: "var(--kia-accent-danger)",
      crit: true,
    });
  } else if (activeWins.length === 4 && activeWins.every((w) => w.v === 2)) {
    rawPins.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · VENT",
      col: "var(--kia-accent-amber)",
      crit: false,
    });
  } else {
    for (const w of activeWins) {
      rawPins.push({
        ax: w.ax,
        ay: w.ay,
        px: w.px,
        py: w.py,
        dir: "up",
        label: `${w.k} WIN · ${w.v === 1 ? "OPEN" : "VENT"}`,
        col: w.v === 1 ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)",
        crit: w.v === 1,
      });
    }
  }

  // Deterministic anti-collision pass so simultaneous pins never overlap
  const pins: PinItem[] = [];
  for (const raw of rawPins) {
    const pt = { ...raw };
    for (let i = 0; i < 6; i++) {
      const hit = pins.find((o) => Math.abs(o.px - pt.px) < 23 && Math.abs(o.py - pt.py) < 11.5);
      if (!hit) break;
      if (pt.dir === "down") pt.py = Math.min(95, pt.py + 12);
      else if (pt.py >= 14) pt.py = Math.max(3, pt.py - 12);
      else pt.px = pt.px < 50 ? Math.max(12, pt.px - 14) : Math.min(88, pt.px + 14);
    }
    pins.push(pt);
  }

  const hasCritPin = pins.some((pt) => pt.crit);
  const showPins = pins.length > 0 && closureStyle !== "Universal Pill";
  const carMargin = `${showPins && pins.some((pt) => pt.dir === "up") ? "12px" : "-6px"} 0 ${showPins && pins.some((pt) => pt.dir === "down") ? "8px" : "-2px"} 0`;

  // Armed hybrid presets
  const seatOn = (eid: string) => {
    const v = h.str(eid, "Off");
    return v !== "Off" && v !== "";
  };
  const armedCount = h.hybridAvailable
    ? [
        `select.${p}_seat_driver_with_climate`,
        `select.${p}_seat_passenger_with_climate`,
        `select.${p}_seat_left_rear_with_climate`,
        `select.${p}_seat_right_rear_with_climate`,
        `select.${p}_steering_wheel_heat_with_climate`,
      ].filter(seatOn).length +
      (h.isOn(`switch.${p}_front_defrost_with_climate`) ? 1 : 0) +
      (h.isOn(`switch.${p}_rear_defrost_with_climate`) ? 1 : 0)
    : 0;

  // Vitals (for Tablet/Desktop 5-tile Vitals card)
  const aux12v = h.num(`sensor.${p}_car_battery_level`);
  const odo = h.num(`sensor.${p}_odometer`);
  const dtc = h.num(`sensor.${p}_dtc_count`);
  const svc = h.str(`sensor.${p}_next_service`, "—");
  const vitalsWarn = pins.length > 0 || (Number.isFinite(dtc) && dtc > 0) || (Number.isFinite(aux12v) && aux12v < 65);

  // Configurable 3-style SoC Bar Color (Sky Blue strictly reserved for active DC Fast Charging)
  const socStyle = h.socBarStyle;
  let socCol = "var(--kia-text-secondary)";
  if (socOk) {
    if (isDc) {
      socCol = "var(--kia-accent-sky)";
    } else if (charging) {
      socCol = "var(--kia-accent-emerald)";
    } else if (socStyle === "Minimalist") {
      if (socPct <= 15) socCol = "var(--kia-accent-danger)";
      else if (socPct <= 30) socCol = "var(--kia-accent-amber)";
      else socCol = "light-dark(#334155, #e2e8f0)";
    } else if (socStyle === "Mint-Emerald") {
      if (socPct <= 20) socCol = "var(--kia-accent-danger)";
      else if (socPct <= 40) socCol = "var(--kia-accent-amber)";
      else if (socPct <= 65) socCol = "light-dark(#0d9488, #2dd4bf)";
      else socCol = "var(--kia-accent-emerald)";
    } else {
      if (socPct <= 20) socCol = "var(--kia-accent-danger)";
      else if (socPct <= 40) socCol = "var(--kia-accent-amber)";
      else socCol = "var(--kia-accent-emerald)";
    }
  }

  const auraBg = pins.length
    ? hasCritPin
      ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)"
      : "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.34) 0%, transparent 72%)"
    : charging
      ? isDc
        ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)"
        : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)"
      : hvacOn
        ? warming
          ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)"
          : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)"
        : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)";

  const floorLineCol = pins.length
    ? hasCritPin
      ? "var(--kia-accent-danger)"
      : "var(--kia-accent-amber)"
    : charging
      ? isDc
        ? "var(--kia-accent-sky)"
        : "var(--kia-accent-emerald)"
      : hvacOn
        ? warming
          ? "var(--kia-accent-orange)"
          : "var(--kia-accent-sky)"
        : "var(--kia-accent-sky)";

  // Hero contextual footer (1:1 v3.1 priority order + windows)
  const footerAlerts: string[] = [];
  if (h.isOn(`binary_sensor.${p}_front_left_door`)) footerAlerts.push("FL Door");
  if (h.isOn(`binary_sensor.${p}_front_right_door`)) footerAlerts.push("FR Door");
  if (h.isOn(`binary_sensor.${p}_back_left_door`)) footerAlerts.push("RL Door");
  if (h.isOn(`binary_sensor.${p}_back_right_door`)) footerAlerts.push("RR Door");
  if (h.isOn(`binary_sensor.${p}_hood`)) footerAlerts.push("Frunk");
  if (h.isOn(`binary_sensor.${p}_trunk`)) footerAlerts.push("Trunk");
  if (h.isOn(`binary_sensor.${p}_sunroof`)) footerAlerts.push("Sunroof");
  if (activeWins.length === 4 && activeWins.every((w) => w.v === 1)) {
    footerAlerts.push("4 Windows Open");
  } else if (activeWins.length === 4 && activeWins.every((w) => w.v === 2)) {
    footerAlerts.push("4 Windows Vented");
  } else {
    for (const w of activeWins) {
      footerAlerts.push(`${w.k} Win ${w.v === 1 ? "Open" : "Vented"}`);
    }
  }

  let footL = `To ${acLim}% AC cap · Tap for caps`;
  let footR = "";
  let footC = "var(--kia-text-secondary)";
  if (!socOk) {
    footL = "Telemetry offline · Tap Sync above";
    footC = "var(--kia-accent-danger)";
  } else if (footerAlerts.length > 0) {
    footL = `Perimeter alert · ${footerAlerts.join(", ")}`;
    footC = hasCritPin ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)";
  } else if (charging) {
    footL = `${isDc ? "DC Fast" : "Charging"}${liveKw > 0 ? ` · ${liveKw.toFixed(1)} kW` : ""}${etaHero}`;
    footC = isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)";
  } else if (hvacOn) {
    footL = `${warming ? "Warming cabin" : "Cooling cabin"} to ${targetT}${h.tempUnit}`;
    footC = warming ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)";
  } else if (!locked && h.has(`lock.${p}_door_lock`)) {
    footL = "Doors unlocked · Tap Lock or Car";
    footC = "var(--kia-accent-amber)";
  } else if (eToLim > 0) {
    footL = `${plugged ? "Plugged in · " : ""}To ${acLim}% AC cap`;
    footR = `+${eToLim.toFixed(1)} kWh · ${h.currency}${cToLim.toFixed(2)}`;
  }

  // Gesture bindings (1:1 v3.1 Option A: tap bento body -> Details Studio; tap icon box or hold -> Quick Action)
  const carPress = bindPress(
    host,
    () => navigateSubview("diagnostics", host),
    () => void h.callCockpit("refresh_vehicle"),
  );

  const lockBusy = pending.startsWith("Lock") || pending.startsWith("Unlock");
  const flashBusy = pending.startsWith("Flash");
  const hornBusy = pending.startsWith("Horn");
  const defrostBusy = pending.startsWith("Defrost");
  const chgBusy = pending.startsWith("Starting Charge") || pending.startsWith("Stopping Charge");
  const climBusy = pending.startsWith("Starting Climate") || pending.startsWith("Stopping Climate");

  const lockPress = bindPress(
    host,
    () => {
      requestConfirm(host, {
        title: locked ? `Unlock ${h.liveVehicleName}?` : `Lock ${h.liveVehicleName}?`,
        message: locked
          ? `Unlock all ${h.liveVehicleName} doors via Kia Connect.`
          : `Lock all ${h.liveVehicleName} doors via Kia Connect.`,
        confirmLabel: locked ? "Unlock Doors" : "Lock Doors",
        tone: locked ? "amber" : "emerald",
        onConfirm: () => {
          void h.callCockpit("safe_action", {
            target_action: locked ? "lock.unlock" : "lock.lock",
            target_entity: `lock.${p}_door_lock`,
          });
        },
      });
    },
    () => navigateSubview("diagnostics", host),
    "medium",
  );

  const flashPress = bindPress(
    host,
    () =>
      void h.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${p}_start_hazard_lights`,
      }),
    () => navigateSubview("location", host),
  );

  const hornPress = bindPress(
    host,
    () => {
      requestConfirm(host, {
        title: `Sound ${h.liveVehicleName} Horn?`,
        message: `Trigger horn and hazard lights on ${h.liveVehicleName}.`,
        confirmLabel: "Horn & Lights",
        tone: "amber",
        onConfirm: () => {
          void h.callCockpit("safe_action", {
            target_action: "button.press",
            target_entity: `button.${p}_start_hazard_lights_and_horn`,
          });
        },
      });
    },
    () => navigateSubview("location", host),
    "medium",
  );

  const defrostPress = bindPress(
    host,
    () => void h.callCockpit("toggle_defrost"),
    () => navigateSubview("climate", host),
    "medium",
  );

  const triggerChargeToggle = () => {
    requestConfirm(host, {
      title: charging ? `Stop ${h.liveVehicleName} Charging?` : `Start ${h.liveVehicleName} Charging?`,
      message: charging
        ? `Pause the active charging session on ${h.liveVehicleName}.`
        : `Initiate charging on ${h.liveVehicleName} up to your ${activeLim}% cap.`,
      confirmLabel: charging ? "Stop Charge" : "Start Charge",
      tone: charging ? "danger" : "emerald",
      onConfirm: () => {
        void h.callCockpit("safe_action", {
          target_action: charging ? "switch.turn_off" : "switch.turn_on",
          target_entity: `switch.${p}_ev_charging`,
        });
      },
    });
  };

  const triggerClimateToggle = () => {
    fireHaptic(host, "medium");
    void h.callCockpit(hvacOn ? "hybrid_climate_stop" : "hybrid_climate_start");
    showToast(host, hvacOn ? "Stopping cabin climate…" : `Starting climate (${targetT}${h.tempUnit})…`, "info");
  };

  const triggerDepartureToggle = () => {
    fireHaptic(host, "medium");
    void h.setEntityValue(
      "switch",
      "departure_planner",
      !depOn,
      `input_boolean.${p}_departure_enabled`,
    );
  };

  const stepLimit = (delta: number) => {
    fireHaptic(host, "light");
    const nxt = Math.max(50, Math.min(100, activeLim + delta));
    setOptimisticNumber(host, isDc ? `lim:dc:${p}` : `lim:ac:${p}`, nxt);
    void h.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: activeLimEnt,
      action_data: { value: nxt },
    });
  };

  const stepTemp = (delta: number) => {
    fireHaptic(host, "light");
    const lo = h.isFahrenheit ? 62 : 17;
    const hi = h.isFahrenheit ? 82 : 27;
    const nxt = Math.max(lo, Math.min(hi, targetT + delta));
    setOptimisticNumber(host, `temp:${p}`, nxt);
    void h.callCockpit("step_target_temp", { delta });
  };

  const smartActive = smartChg.mode !== "Off";
  const smartHold = smartActive && smartChg.hold;
  const smartDepPrio = smartActive && smartChg.status.startsWith("Departure Priority");

  const chargeBadge = h.oneShot100
    ? { cls: "amber", text: "100% 1×" }
    : smartDepPrio
      ? { cls: "emerald", text: "DEP PRIO" }
      : smartHold && plugged
        ? {
            cls: "amber",
            text:
              smartChg.mode === "Solar Surplus"
                ? "SOLAR HOLD"
                : smartChg.mode === "Dynamic Tariff"
                  ? "TARIFF HOLD"
                  : "OFF-PEAK",
          }
        : charging
          ? { cls: isDc ? "sky" : "emerald", text: isDc ? "DC FAST" : "AC L2" }
          : plugged
            ? { cls: "sky", text: "PLUGGED" }
            : { cls: "", text: "IDLE" };

  const chargeSub = charging
    ? liveKw > 0
      ? `${liveKw.toFixed(1)} kW${etaShort ? ` · ${etaShort}` : ""}`
      : etaShort || "Charging active"
    : smartHold && plugged
      ? smartChg.mode === "Solar Surplus"
        ? "Waiting for solar"
        : smartChg.mode === "Dynamic Tariff"
          ? "Waiting for low rate"
          : "Paused · Off-Peak"
      : plugged
        ? eToLim > 0
          ? `Plugged · +${eToLim.toFixed(1)} kWh`
          : "Plugged · At cap"
        : eToLim > 0
          ? `Unplugged · +${eToLim.toFixed(1)} kWh`
          : "Unplugged";

  const climateSub = !hvacOn
    ? armedCount > 0
      ? `Standby · ${armedCount} armed`
      : Number.isFinite(curCabin)
        ? `Standby · Cabin ${Math.round(curCabin)}${h.tempUnit}`
        : `Standby · Target ${targetT}${h.tempUnit}`
    : Number.isFinite(curCabin)
      ? `${Math.round(curCabin)}${h.tempUnit} → ${targetT}${h.tempUnit}`
      : warming
        ? `Warming · ${targetT}${h.tempUnit}`
        : `Cooling · ${targetT}${h.tempUnit}`;

  const tCol = warming ? "#ff7b29" : "#38bdf8";

  const univPillText =
    pins.length === 1
      ? pins[0].label.includes("OPEN") || pins[0].label.includes("VENT")
        ? pins[0].label
        : `${pins[0].label} OPEN`
      : `${pins.length} ${hasCritPin ? "OPEN" : "VENT"}`;

  const showFlash = h.capabilities.hazard_lights;
  const showHorn = h.capabilities.horn_lights;
  const qcCols = 2 + (showFlash ? 1 : 0) + (showHorn ? 1 : 0);
  const tabletMode = h.tabletLayout;
  const tabletKey =
    tabletMode === "2-Col Split"
      ? "split"
      : tabletMode === "Hero Focus"
        ? "hero"
        : tabletMode === "3-Col Wide"
          ? "wide3"
          : "auto";
  const mapAspect =
    h.config.layout === "wide" || tabletKey === "wide3" || (tabletKey === "auto" && isWideAuto)
      ? "150%"
      : tabletKey === "hero"
        ? "55%"
        : "48%";

  const nextVehicle =
    allVehicles.length >= 2
      ? allVehicles[(allVehicles.findIndex((v) => v.prefix === p) + 1) % allVehicles.length]
      : null;

  const depScheduleSub = !depOn
    ? "Schedule off"
    : depSkipped
      ? "Skipping next run"
      : nextDep.enabled && nextDep.slot
        ? `${nextDep.weekday ? `${nextDep.weekday} · ` : ""}${nextDep.slot}`
        : `${depWeekdays ? "Weekdays" : "Daily"} · ${depTemp}${h.tempUnit}`;

  return html`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${h.config.layout || "auto"} data-tablet-layout=${tabletKey}>
        <!-- Hero Showcase Card -->
        <section class="hero-card area-hero" part="hero">
            <!-- Hero Top Bar: EV9 (+ Switcher if multi-EV) + Zone | Sync/Pending | Gear -->
            <div class="hero-hdr">
              <div class="hero-hdr-left">
                <button
                  type="button"
                  class="kia-btn"
                  style="display:inline-flex;align-items:center;gap:7px;min-width:0;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    navigateSubview("location", host);
                  }}
                >
                  <span class="hero-vname">${h.liveVehicleName}</span>
                  <span class="hero-zone-pill" style=${locStyle}>
                    <span class="hero-zone-dot" style="background:${locDot};"></span>
                    <span class="hero-zone-label">${locLbl}</span>
                  </span>
                  ${closureStyle === "Universal Pill" && pins.length > 0
                    ? html`
                        <span class="kia-badge ${hasCritPin ? "danger" : "amber"}">
                          ${univPillText}
                        </span>
                      `
                    : nothing}
                </button>
                ${nextVehicle
                  ? html`
                      <button
                        type="button"
                        class="kia-btn hero-switch-pill"
                        title="Switch to ${nextVehicle.name}"
                        aria-label="Switch vehicle to ${nextVehicle.name}"
                        @click=${(e: Event) => {
                          e.stopPropagation();
                          fireHaptic(host, "selection");
                          switchVehicle(host, nextVehicle);
                        }}
                      >
                        <ha-icon icon="mdi:swap-horizontal" style="--mdc-icon-size:12px"></ha-icon>
                        ${nextVehicle.name}
                      </button>
                    `
                  : nothing}
              </div>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!pending && Number.isFinite(aux12v) && aux12v > 0 && aux12v < 65
                  ? html`<span class="kia-badge amber kia-num">12V ${Math.round(aux12v)}%</span>`
                  : nothing}
                <button
                  type="button"
                  class="kia-btn hero-sync-btn ${pending ? "busy" : syncAge.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  aria-label="Refresh vehicle telemetry"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("refresh_vehicle");
                  }}
                >
                  ${pending
                    ? html`${renderSyncIcon("var(--kia-accent-sky)", true)}<span>${pending}</span>`
                    : html`${renderSyncIcon(syncAge.stale ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)")}<span>${syncAge.text}</span>`}
                </button>
              </div>

              <button
                type="button"
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("config", host);
                }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              type="button"
              class="kia-btn hero-car-btn"
              aria-label="Open Diagnostics Studio or hold to refresh telemetry"
              @click=${carPress.onClick}
              @pointerdown=${carPress.onPointerDown}
              @pointermove=${carPress.onPointerMove}
              @pointerup=${carPress.onPointerUp}
              @pointercancel=${carPress.onPointerCancel}
              @contextmenu=${carPress.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${auraBg}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${floorLineCol} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${carMargin};">
                <img
                  class="hero-img"
                  src=${heroImg}
                  alt=${h.liveVehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(15,23,42,0.30),rgba(0,0,0,0.92)))${hvacOn ? ` drop-shadow(0 0 12px ${warming ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${hvacOn
                  ? svg`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${tCol}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${tCol}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${tCol}"></path>
                      </svg>
                    `
                  : nothing}
                ${charging || plugged || calibrate
                  ? renderHeroChargeSvg(animStyle, portX, portY, isRightPort, charging, plugged, isDc, calibrate)
                  : nothing}
                ${showPins
                  ? html`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${pins.map(
                          (pt) => svg`
                            <line x1="${pt.ax}" y1="${pt.ay}" x2="${pt.px}" y2="${pt.py}" stroke="${pt.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${pt.ax}" cy="${pt.ay}" r="1.2" fill="${pt.col}"></circle>
                          `,
                        )}
                      </svg>
                      ${pins.map(
                        (pt) => html`
                          <div
                            class="hero-pin-lbl"
                            style="left:${pt.px}%;top:${pt.py}%;transform:${pt.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${pt.col};">${pt.label}</div>
                          </div>
                        `,
                      )}
                    `
                  : nothing}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              type="button"
              class="kia-btn hero-bar-btn"
              aria-label="Open Charging Studio"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("charging", host);
              }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${rngTxt}</span>
                    <span class="hero-range-unit">${h.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${socCol}">${socOk ? socPct : "—"}</span>
                    <span style="font-size:12px;font-weight:700;color:${socCol};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${acLim}%</span>
                  <span class="kia-badge sky">DC ${dcLim}%</span>
                  ${renderChevron(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${dcLim}%;"></div>
                <div class="soc-band-ac" style="width:${acLim}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${socPct}%;background:linear-gradient(90deg,color-mix(in srgb,${socCol} 80%,transparent),${socCol});"
                ></div>
                ${acLim === dcLim
                  ? html`<div class="soc-mark" style="left:${acLim}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>`
                  : html`
                      <div class="soc-mark" style="left:${acLim}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${dcLim}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${footC};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${footL}</span>
                ${footR
                  ? html`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${footR}</span>`
                  : nothing}
              </div>
            </button>
          </section>

          <!-- Adaptive Quick Controls -->
          <div
            class="qc-grid area-dock"
            part="dock"
            style=${qcCols === 4 ? "" : `grid-template-columns:repeat(${qcCols},minmax(0,1fr));`}
          >
            <button
              type="button"
              class="kia-btn qc-btn ${lockBusy ? "busy" : locked ? "" : "unlocked"}"
              aria-pressed=${locked}
              @click=${lockPress.onClick}
              @pointerdown=${lockPress.onPointerDown}
              @pointermove=${lockPress.onPointerMove}
              @pointerup=${lockPress.onPointerUp}
              @pointercancel=${lockPress.onPointerCancel}
              @contextmenu=${lockPress.onContextMenu}
            >
              <ha-icon
                icon=${lockBusy ? "mdi:cloud-sync-outline" : locked ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${lockBusy ? "var(--kia-accent-sky)" : locked ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${lockBusy ? "var(--kia-accent-sky)" : locked ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${lockBusy ? pending : locked ? "Locked" : "Open"}
              </span>
            </button>

            ${showFlash
              ? html`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${flashBusy ? "busy" : ""}"
                    @click=${flashPress.onClick}
                    @pointerdown=${flashPress.onPointerDown}
                    @pointermove=${flashPress.onPointerMove}
                    @pointerup=${flashPress.onPointerUp}
                    @pointercancel=${flashPress.onPointerCancel}
                    @contextmenu=${flashPress.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:alarm-light-outline"
                      style="--mdc-icon-size:21px;color:${flashBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${flashBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${flashBusy ? "Flashing…" : "Flash"}
                    </span>
                  </button>
                `
              : nothing}

            ${showHorn
              ? html`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${hornBusy ? "busy" : ""}"
                    @click=${hornPress.onClick}
                    @pointerdown=${hornPress.onPointerDown}
                    @pointermove=${hornPress.onPointerMove}
                    @pointerup=${hornPress.onPointerUp}
                    @pointercancel=${hornPress.onPointerCancel}
                    @contextmenu=${hornPress.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:bullhorn-outline"
                      style="--mdc-icon-size:21px;color:${hornBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${hornBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${hornBusy ? "Sending…" : "Horn"}
                    </span>
                  </button>
                `
              : nothing}

            <button
              type="button"
              class="kia-btn qc-btn ${defrostBusy ? "busy" : defrostOn ? "active-sky" : ""}"
              aria-pressed=${defrostOn}
              @click=${defrostPress.onClick}
              @pointerdown=${defrostPress.onPointerDown}
              @pointermove=${defrostPress.onPointerMove}
              @pointerup=${defrostPress.onPointerUp}
              @pointercancel=${defrostPress.onPointerCancel}
              @contextmenu=${defrostPress.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${defrostOn || defrostBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${defrostOn || defrostBusy ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${defrostBusy ? pending : "Defrost"}
              </span>
            </button>
          </div>
        <!-- 2x2 Atelier Bento Grid (Dual-Action Affordance: Tactile Icon = Quick Toggle; Card Body = Studio) -->
        <div class="bento-grid area-bentos">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${charging ? (isDc ? "cool" : "live-emerald") : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Charging Studio"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("charging", host);
                }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${charging ? "is-live" : ""} ${chgBusy ? "busy" : ""}"
                    aria-label=${charging ? "Stop charging" : "Start charging"}
                    aria-pressed=${charging}
                    title=${charging ? "Tap to stop charging" : "Tap to start charging"}
                    style="background:${charging ? (isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : ""};border-color:${charging ? "transparent" : ""};--_dot-col:${plugged ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    @click=${(e: Event) => {
                      e.stopPropagation();
                      triggerChargeToggle();
                    }}
                  >
                    <ha-icon
                      icon=${chgBusy ? "mdi:cloud-sync-outline" : "mdi:ev-station"}
                      style="--mdc-icon-size:19px;color:${charging ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${chargeBadge.cls}">${chargeBadge.text}</span>
                    ${renderChevron(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div
                    class="bento-sub"
                    style="color:${charging ? (isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : smartHold && plugged ? "var(--kia-accent-amber)" : ""}"
                  >
                    ${chargeSub}
                  </div>
                </div>
              </div>

              <div
                class="bento-pill-track"
                style="border-color:${isDc ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    stepLimit(-10);
                  }}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    fireHaptic(host, "light");
                    navigateSubview("charging", host);
                  }}
                >
                  ${isDc ? "DC" : "AC"} ${activeLim}%
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    stepLimit(10);
                  }}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right) -->
            <div class="bento-card ${hvacOn ? (warming ? "warm" : "cool") : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Climate Studio"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("climate", host);
                }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${hvacOn ? "is-live" : ""} ${climBusy ? "busy" : ""}"
                    aria-label=${hvacOn ? "Stop climate" : "Start climate"}
                    aria-pressed=${hvacOn}
                    title=${hvacOn ? "Tap to stop climate" : "Tap to start climate"}
                    style="background:${hvacOn ? (warming ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : ""};border-color:${hvacOn ? "transparent" : ""};--_dot-col:${armedCount > 0 ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}"
                    @click=${(e: Event) => {
                      e.stopPropagation();
                      triggerClimateToggle();
                    }}
                  >
                    <ha-icon
                      icon=${climBusy ? "mdi:cloud-sync-outline" : hvacOn ? (warming ? "mdi:fire" : "mdi:snowflake") : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${hvacOn ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${hvacOn ? (warming ? "orange" : "sky") : ""}">
                      ${!hvacOn ? "OFF" : warming ? "HEAT" : "A/C"}
                    </span>
                    ${renderChevron(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${hvacOn ? (warming ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : armedCount > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${climateSub}
                  </div>
                </div>
              </div>

              <div class="bento-pill-track">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    stepTemp(-1);
                  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    fireHaptic(host, "light");
                    navigateSubview("climate", host);
                  }}
                >
                  ${targetT}${h.tempUnit}
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    stepTemp(1);
                  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left — decorative icon badge, full card opens Analytics) -->
            <button
              type="button"
              class="kia-btn bento-card bottom-row ${charging ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("analytics", host);
              }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box static"
                    style="background:${charging ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 12%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:18px;color:${charging ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${charging ? "emerald" : ""}">${charging ? "LIVE" : "DONE"}</span>
                    ${renderChevron(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">${charging ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-text-primary);font-weight:700;">${sessKwh.toFixed(1)} kWh</span>
                    ·
                    <span>+${Math.round(sessRng)} ${h.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                    ${Number.isFinite(eff) && eff > 0 ? eff.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(eff) && eff > 0
                    ? html`<span style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">${h.distUnit}/kWh</span>`
                    : nothing}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                  ${h.currency}${sessCost.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right) -->
            <div class="bento-card bottom-row ${depOn && !depSkipped ? "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Departure Planner"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("departure", host);
                }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${depOn ? "is-live" : ""}"
                    aria-label=${depOn ? "Disable departure planner" : "Enable departure planner"}
                    aria-pressed=${depOn}
                    title=${depOn ? "Tap to disable departure" : "Tap to enable departure"}
                    style="background:${depOn ? (depSkipped ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)") : ""};border-color:${depOn ? "transparent" : ""};--_dot-col:var(--kia-accent-purple)"
                    @click=${(e: Event) => {
                      e.stopPropagation();
                      triggerDepartureToggle();
                    }}
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${depOn ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${depOn ? (depSkipped ? "amber" : "emerald") : ""}">
                      ${!depOn ? "OFF" : depSkipped ? "SKIP 1×" : "ON"}
                    </span>
                    ${renderChevron(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${depOn ? (depSkipped ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)") : ""}">
                    ${depScheduleSub}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill" style="justify-content:center;">
                ${depOn
                  ? html`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:${depSkipped ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};font-size:11.5px;font-weight:700;">
                        <span style="width:6px;height:6px;border-radius:999px;background:${depSkipped ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};"></span>
                        ${depReady12}
                      </span>
                    `
                  : html`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:600;">Not Set</span>`}
              </div>
            </div>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card -->
          <button
            type="button"
            class="kia-btn vitals-card area-vitals"
            @click=${() => {
              fireHaptic(host, "light");
              navigateSubview("diagnostics", host);
            }}
          >
            <div class="kia-card-hdr" style="margin-bottom:8px;width:100%;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${vitalsWarn ? "amber" : "emerald"}">
                ${pins.length > 0 ? `${pins.length} PERIMETER` : vitalsWarn ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">
                  ${Number.isFinite(odo)
                    ? html`${Math.round(odo).toLocaleString()}<span class="v5-unit"> ${h.distUnit}</span>`
                    : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(aux12v) && aux12v < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(aux12v) ? `${Math.round(aux12v)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${plugged ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${plugged ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">
                  ${Number.isFinite(Number(svc))
                    ? html`${Math.round(Number(svc)).toLocaleString()}<span class="v5-unit"> ${h.distUnit}</span>`
                    : svc}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(dtc) && dtc > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(dtc) ? String(dtc) : "—"}
                </div>
              </div>
            </div>
          </button>

          <!-- Tablet (top-right horizon) & Wide Desktop (Col 3 full-height panoramic) Live Location Map -->
          <div class="tablet-map-card area-map">
            <kia-ha-card-embed
              fill-height
              style="height:100%;--kia-embed-radius:22px;--kia-embed-height:100%;"
              .hass=${h.hass}
              .cardConfig=${{
                type: "map",
                theme_mode: h.themeMode === "Dark" ? "dark" : h.themeMode === "Light" ? "light" : "auto",
                default_zoom: 16,
                aspect_ratio: mapAspect,
                entities: [{ entity: `device_tracker.${p}_location` }],
              }}
              fallbackText="Vehicle map unavailable."
            ></kia-ha-card-embed>
          </div>
      </div>
    </div>
  `;
}
