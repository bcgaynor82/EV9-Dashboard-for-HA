import { css } from "lit";

/**
 * Shared Atelier Adaptive Design System (Alabaster Minimal Light + Obsidian Midnight Dark).
 * Follows Modern Web Guidance:
 * - color-scheme + light-dark() with @media (prefers-color-scheme: dark) fallback
 * - :host container-type: inline-size for modular container-query responsiveness
 * - font: inherit; color: inherit on wrapped native controls inside Shadow DOM
 * - tactile active press feedback & clean SVG charging/thermal animations
 */
export const atelierTokens = css`
  @layer tokens, base, components, responsive;

  @layer tokens {
    :host {
      display: block;
      container-type: inline-size;
      color-scheme: light dark;
      box-sizing: border-box;
      font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);

      /* Light / Dark raw pairs */
      --_bg-card-top-l: #ffffff;
      --_bg-card-top-d: #111c2b;
      --_bg-card-bot-l: #f8fafc;
      --_bg-card-bot-d: #070b11;
      --_inset-l: #f1f5f9;
      --_inset-d: rgba(255, 255, 255, 0.05);
      --_inset-alt-l: #f8fafc;
      --_inset-alt-d: rgba(255, 255, 255, 0.032);
      --_pill-bg-l: #ffffff;
      --_pill-bg-d: rgba(255, 255, 255, 0.085);
      --_border-l: rgba(15, 23, 42, 0.10);
      --_border-d: rgba(255, 255, 255, 0.11);
      --_border-soft-l: rgba(15, 23, 42, 0.075);
      --_border-soft-d: rgba(255, 255, 255, 0.075);
      --_text-pri-l: #0f172a;
      --_text-pri-d: #f8fafc;
      --_text-sec-l: #334155;
      --_text-sec-d: #9fb0c7;
      --_text-mut-l: #475569;
      --_text-mut-d: #8b9cb5;
      --_sky-l: #0369a1;
      --_sky-d: #38bdf8;
      --_emerald-l: #15803d;
      --_emerald-d: #4ade80;
      --_amber-l: #b45309;
      --_amber-d: #fbbf24;
      --_orange-l: #c2410c;
      --_orange-d: #fb923c;
      --_danger-l: #dc2626;
      --_danger-d: #f43f5e;
      --_purple-l: #6d28d9;
      --_purple-d: #c084fc;
      --_shadow-card-l: 0 2px 12px rgba(15, 23, 42, 0.055), 0 1px 2px rgba(15, 23, 42, 0.04);
      --_shadow-card-d: inset 0 1px 0 rgba(255, 255, 255, 0.08);

      /* Default light fallback before light-dark() */
      --kia-card-top: var(--_bg-card-top-l);
      --kia-card-bot: var(--_bg-card-bot-l);
      --kia-inset: var(--_inset-l);
      --kia-inset-alt: var(--_inset-alt-l);
      --kia-pill-bg: var(--_pill-bg-l);
      --kia-border: var(--_border-l);
      --kia-border-soft: var(--_border-soft-l);
      --kia-text-primary: var(--_text-pri-l);
      --kia-text-secondary: var(--_text-sec-l);
      --kia-text-muted: var(--_text-mut-l);
      --kia-accent-sky: var(--_sky-l);
      --kia-accent-emerald: var(--_emerald-l);
      --kia-accent-amber: var(--_amber-l);
      --kia-accent-orange: var(--_orange-l);
      --kia-accent-danger: var(--_danger-l);
      --kia-accent-purple: var(--_purple-l);
      --kia-shadow-card: var(--_shadow-card-l);
      --kia-radius-lg: 24px;
      --kia-radius-md: 18px;
      --kia-radius-sm: 12px;

      @media (prefers-color-scheme: dark) {
        --kia-card-top: var(--_bg-card-top-d);
        --kia-card-bot: var(--_bg-card-bot-d);
        --kia-inset: var(--_inset-d);
        --kia-inset-alt: var(--_inset-alt-d);
        --kia-pill-bg: var(--_pill-bg-d);
        --kia-border: var(--_border-d);
        --kia-border-soft: var(--_border-soft-d);
        --kia-text-primary: var(--_text-pri-d);
        --kia-text-secondary: var(--_text-sec-d);
        --kia-text-muted: var(--_text-mut-d);
        --kia-accent-sky: var(--_sky-d);
        --kia-accent-emerald: var(--_emerald-d);
        --kia-accent-amber: var(--_amber-d);
        --kia-accent-orange: var(--_orange-d);
        --kia-accent-danger: var(--_danger-d);
        --kia-accent-purple: var(--_purple-d);
        --kia-shadow-card: var(--_shadow-card-d);
      }

      @supports (color: light-dark(white, black)) {
        --kia-card-top: light-dark(var(--_bg-card-top-l), var(--_bg-card-top-d));
        --kia-card-bot: light-dark(var(--_bg-card-bot-l), var(--_bg-card-bot-d));
        --kia-inset: light-dark(var(--_inset-l), var(--_inset-d));
        --kia-inset-alt: light-dark(var(--_inset-alt-l), var(--_inset-alt-d));
        --kia-pill-bg: light-dark(var(--_pill-bg-l), var(--_pill-bg-d));
        --kia-border: light-dark(var(--_border-l), var(--_border-d));
        --kia-border-soft: light-dark(var(--_border-soft-l), var(--_border-soft-d));
        --kia-text-primary: light-dark(var(--_text-pri-l), var(--_text-pri-d));
        --kia-text-secondary: light-dark(var(--_text-sec-l), var(--_text-sec-d));
        --kia-text-muted: light-dark(var(--_text-mut-l), var(--_text-mut-d));
        --kia-accent-sky: light-dark(var(--_sky-l), var(--_sky-d));
        --kia-accent-emerald: light-dark(var(--_emerald-l), var(--_emerald-d));
        --kia-accent-amber: light-dark(var(--_amber-l), var(--_amber-d));
        --kia-accent-orange: light-dark(var(--_orange-l), var(--_orange-d));
        --kia-accent-danger: light-dark(var(--_danger-l), var(--_danger-d));
        --kia-accent-purple: light-dark(var(--_purple-l), var(--_purple-d));
      }

      --kia-surface-card: linear-gradient(160deg, var(--kia-card-top) 0%, var(--kia-card-bot) 100%);
      --kia-surface-glass: light-dark(#ffffff, rgba(15, 24, 38, 0.84));
      --kia-surface-pill-track: light-dark(#f1f5f9, rgba(7, 12, 20, 0.66));
      --kia-surface-hero: radial-gradient(
        ellipse at 50% 0%,
        light-dark(#d8e0eb, #1e4066) 0%,
        light-dark(#edf1f6, #0b1524) 55%,
        light-dark(#f8fafc, #060b13) 100%
      );
      accent-color: var(--kia-accent-sky);
    }

    :host([theme-mode="Light"]) {
      color-scheme: light;
      --kia-shadow-card: var(--_shadow-card-l);
    }

    :host([theme-mode="Dark"]) {
      color-scheme: dark;
      --kia-shadow-card: var(--_shadow-card-d);
    }

    /* v4.2 Atelier Material Palettes: True Warm Alabaster Paper (Light) & Neutral Carbon Atelier (Dark) */
    :host([ui-version="4.2"]) {
      --_v42-canvas-l: #f4f2ee;
      --_v42-canvas-d: #090b0e;
      --_v42-surface-l: #fcfbf9;
      --_v42-surface-d: #10141b;
      --_v42-elev-l: #ffffff;
      --_v42-elev-d: #161c26;
      --_v42-inset-l: rgba(23, 22, 20, 0.038);
      --_v42-inset-d: rgba(255, 255, 255, 0.042);
      --_v42-hairline-l: rgba(23, 22, 20, 0.085);
      --_v42-hairline-d: rgba(255, 255, 255, 0.088);
      --_v42-hairline-strong-l: rgba(23, 22, 20, 0.16);
      --_v42-hairline-strong-d: rgba(255, 255, 255, 0.16);
      --_v42-ink-l: #171614;
      --_v42-ink-d: #f5f7fa;
      --_v42-ink2-l: #4a4741;
      --_v42-ink2-d: #b8c2d1;
      --_v42-muted-l: #78736a;
      --_v42-muted-d: #8490a3;
      --_v42-em-l: #0d8a5f;
      --_v42-em-d: #34d399;
      --_v42-sky-l: #0273a8;
      --_v42-sky-d: #38bdf8;
      --_v42-amb-l: #b45309;
      --_v42-amb-d: #f59e0b;
      --_v42-warm-l: #d95d1e;
      --_v42-warm-d: #fb923c;
      --_v42-danger-l: #c9372c;
      --_v42-danger-d: #f87171;
      --_v42-track-l: rgba(23, 22, 20, 0.10);
      --_v42-track-d: rgba(255, 255, 255, 0.10);

      --v42-canvas: light-dark(var(--_v42-canvas-l), var(--_v42-canvas-d));
      --v42-surface: light-dark(var(--_v42-surface-l), var(--_v42-surface-d));
      --v42-elev: light-dark(var(--_v42-elev-l), var(--_v42-elev-d));
      --v42-inset: light-dark(var(--_v42-inset-l), var(--_v42-inset-d));
      --v42-hairline: light-dark(var(--_v42-hairline-l), var(--_v42-hairline-d));
      --v42-hairline-strong: light-dark(var(--_v42-hairline-strong-l), var(--_v42-hairline-strong-d));
      --v42-ink: light-dark(var(--_v42-ink-l), var(--_v42-ink-d));
      --v42-ink2: light-dark(var(--_v42-ink2-l), var(--_v42-ink2-d));
      --v42-muted: light-dark(var(--_v42-muted-l), var(--_v42-muted-d));
      --v42-emerald: light-dark(var(--_v42-em-l), var(--_v42-em-d));
      --v42-sky: light-dark(var(--_v42-sky-l), var(--_v42-sky-d));
      --v42-amber: light-dark(var(--_v42-amb-l), var(--_v42-amb-d));
      --v42-warm: light-dark(var(--_v42-warm-l), var(--_v42-warm-d));
      --v42-danger: light-dark(var(--_v42-danger-l), var(--_v42-danger-d));
      --v42-track: light-dark(var(--_v42-track-l), var(--_v42-track-d));
      --v42-hero-light: radial-gradient(
        ellipse 74% 48% at 50% 34%,
        light-dark(rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.065)) 0%,
        transparent 72%
      );
      --v42-ground-shadow: radial-gradient(
        ellipse 56% 12% at 50% 84%,
        light-dark(rgba(23, 22, 20, 0.18), rgba(0, 0, 0, 0.72)) 0%,
        transparent 72%
      );

      /* Align shared tokens so any reused sub-component (dialog/toast/embeds) matches Warm Alabaster / Carbon */
      --kia-card-top: var(--v42-surface);
      --kia-card-bot: var(--v42-surface);
      --kia-surface-card: var(--v42-surface);
      --kia-inset: var(--v42-inset);
      --kia-border: var(--v42-hairline);
      --kia-border-soft: var(--v42-hairline);
      --kia-text-primary: var(--v42-ink);
      --kia-text-secondary: var(--v42-ink2);
      --kia-text-muted: var(--v42-muted);
      --kia-accent-emerald: var(--v42-emerald);
      --kia-accent-sky: var(--v42-sky);
      --kia-accent-amber: var(--v42-amber);
      --kia-accent-orange: var(--v42-warm);
      --kia-accent-danger: var(--v42-danger);
    }
  }

  @layer base {
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button,
    input,
    select {
      font: inherit;
      color: inherit;
    }

    button {
      background: transparent;
      border: none;
      margin: 0;
      padding: 0;
      text-align: inherit;
    }

    input[type="range"] {
      width: 100%;
      accent-color: var(--kia-accent-sky);
      cursor: pointer;
    }
  }

  @layer components {
    .kia-shell {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
      max-width: 1360px;
      margin: 0 auto;
      padding: 8px 10px 14px;
      color: var(--kia-text-primary);
    }

    .kia-studio {
      display: flex;
      flex-direction: column;
      gap: 13px;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
      padding: 10px 12px 18px;
      color: var(--kia-text-primary);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-view-enter 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .kia-studio-col {
      display: flex;
      flex-direction: column;
      gap: 13px;
      min-width: 0;
    }

    .studio-span-2 {
      min-width: 0;
    }

    .kia-tab-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
    }

    .kia-tab-bar.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .kia-tab-btn {
      height: 36px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      padding: 0 5px;
      gap: 5px;
    }

    .kia-tab-btn.active {
      background: var(--kia-surface-card);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
      color: var(--kia-accent-sky);
      font-weight: 800;
      box-shadow: var(--kia-shadow-card);
    }

    .kia-tab-dot {
      width: 6.5px;
      height: 6.5px;
      border-radius: 999px;
      display: inline-block;
      flex-shrink: 0;
    }

    .kia-tab-dot.danger {
      background: var(--kia-accent-danger);
      box-shadow: 0 0 6px color-mix(in srgb, var(--kia-accent-danger) 65%, transparent);
    }

    .kia-tab-dot.amber {
      background: var(--kia-accent-amber);
      box-shadow: 0 0 6px color-mix(in srgb, var(--kia-accent-amber) 60%, transparent);
    }

    .kia-tab-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      line-height: 1;
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 15%, transparent);
      border: 1px solid color-mix(in srgb, var(--kia-accent-emerald) 38%, transparent);
    }

    .kia-tab-panel-hidden {
      display: none;
    }

    .kia-card {
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: var(--kia-radius-md);
      padding: 15px 16px;
      overflow: hidden;
    }

    .kia-card-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 11px;
    }

    .kia-eyebrow {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.09em;
      color: var(--kia-accent-sky);
      text-transform: uppercase;
      white-space: nowrap;
    }

    .kia-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.03em;
      padding: 3.5px 9px;
      border-radius: 999px;
      line-height: 1.05;
      white-space: nowrap;
      border: 1px solid var(--kia-border);
      background: var(--kia-inset);
      color: var(--kia-text-secondary);
    }

    .kia-badge.sky {
      color: var(--kia-accent-sky);
      background: color-mix(in srgb, var(--kia-accent-sky) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 36%, transparent);
    }

    .kia-badge.emerald {
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 38%, transparent);
    }

    .kia-badge.orange {
      color: var(--kia-accent-orange);
      background: color-mix(in srgb, var(--kia-accent-orange) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-orange) 38%, transparent);
    }

    .kia-badge.amber {
      color: var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 40%, transparent);
    }

    .kia-badge.danger {
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 40%, transparent);
    }

    .kia-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
      cursor: pointer;
      transition:
        background 140ms ease,
        border-color 140ms ease,
        color 140ms ease,
        filter 120ms ease;
      @media (prefers-reduced-motion: no-preference) {
        transition:
          transform 95ms cubic-bezier(0.2, 0.8, 0.2, 1),
          filter 120ms ease,
          background 150ms ease,
          border-color 150ms ease;
      }
    }

    .kia-btn:active {
      filter: brightness(1.09);
      @media (prefers-reduced-motion: no-preference) {
        transform: scale(0.968);
      }
    }

    .kia-btn:focus-visible {
      outline: 2px solid var(--kia-accent-sky);
      outline-offset: 2px;
    }

    .kia-pill-btn {
      height: 36px;
      padding: 0 10px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    .kia-pill-btn.active-sky {
      color: var(--kia-accent-sky);
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 46%, transparent);
    }

    .kia-pill-btn.active-emerald {
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 46%, transparent);
    }

    .kia-pill-btn.active-orange {
      color: var(--kia-accent-orange);
      background: color-mix(in srgb, var(--kia-accent-orange) 15%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-orange) 46%, transparent);
    }

    .kia-pill-btn.active-amber {
      color: var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 15%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 50%, transparent);
    }

    .kia-pill-btn.active-danger {
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 46%, transparent);
    }

    .kia-stepper {
      display: grid;
      grid-template-columns: 34px 1fr 34px;
      align-items: center;
      gap: 4px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border-soft);
      border-radius: 999px;
      padding: 3px;
      width: 100%;
    }

    .kia-step-btn {
      width: 34px;
      height: 32px;
      border-radius: 999px;
      background: var(--kia-pill-bg);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-primary);
    }

    .kia-step-val {
      text-align: center;
      font-size: 13.5px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    .kia-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .kia-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .kia-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }

    /* Flex-aligned KPI tile baselines so adjacent metric cards align identically */
    .kia-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 13px;
      padding: 10px 7px;
      text-align: center;
      min-width: 0;
    }

    .kia-tile-cap {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.05em;
      color: var(--kia-text-secondary);
      text-transform: uppercase;
      line-height: 1.15;
    }

    .kia-tile-val {
      font-size: 15.5px;
      font-weight: 700;
      margin-top: 4px;
      font-variant-numeric: tabular-nums;
      color: var(--kia-text-primary);
      line-height: 1.15;
    }

    .kia-tile-sub {
      font-size: 10px;
      font-weight: 600;
      color: var(--kia-text-muted);
      margin-top: 3px;
      line-height: 1.15;
    }

    .kia-num {
      font-variant-numeric: tabular-nums;
    }

    ha-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* ── Native <dialog> Atelier Confirmation Sheet (Modern Web Guidance) ── */
    dialog.kia-confirm-dialog {
      border: 1px solid var(--kia-border);
      border-radius: 22px;
      background: var(--kia-surface-card);
      color: var(--kia-text-primary);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.48);
      padding: 20px;
      width: min(360px, calc(100vw - 32px));
      max-width: 100%;
      margin: auto;
    }

    dialog.kia-confirm-dialog:modal {
      overscroll-behavior: contain;
    }

    dialog.kia-confirm-dialog::backdrop {
      background: rgba(6, 11, 19, 0.62);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      overflow: hidden;
      overscroll-behavior: contain;
    }

    dialog.kia-confirm-dialog[open] {
      display: flex;
      flex-direction: column;
      gap: 14px;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-dialog-in 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .kia-confirm-title {
      margin: 0;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.01em;
      color: var(--kia-text-primary);
      line-height: 1.25;
    }

    .kia-confirm-msg {
      margin: 0;
      font-size: 13px;
      font-weight: 500;
      line-height: 1.45;
      color: var(--kia-text-secondary);
    }

    .kia-confirm-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 2px;
    }

    .kia-confirm-btn {
      height: 42px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 700;
      border: 1px solid var(--kia-border);
      background: var(--kia-inset);
      color: var(--kia-text-primary);
    }

    .kia-confirm-btn.tone-danger {
      background: color-mix(in srgb, var(--kia-accent-danger) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 55%, transparent);
      color: var(--kia-accent-danger);
    }

    .kia-confirm-btn.tone-amber {
      background: color-mix(in srgb, var(--kia-accent-amber) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 55%, transparent);
      color: var(--kia-accent-amber);
    }

    .kia-confirm-btn.tone-emerald {
      background: color-mix(in srgb, var(--kia-accent-emerald) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 55%, transparent);
      color: var(--kia-accent-emerald);
    }

    .kia-confirm-btn.tone-sky {
      background: color-mix(in srgb, var(--kia-accent-sky) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 55%, transparent);
      color: var(--kia-accent-sky);
    }

    /* ── Non-Blocking Accessible Toast Region ── */
    .kia-toast-region {
      position: fixed;
      left: 50%;
      bottom: max(18px, env(safe-area-inset-bottom, 18px));
      transform: translateX(-50%);
      z-index: 9999;
      pointer-events: none;
      width: min(380px, calc(100vw - 24px));
      display: flex;
      justify-content: center;
    }

    .kia-toast {
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px 10px 14px;
      border-radius: 14px;
      background: light-dark(rgba(15, 23, 42, 0.94), rgba(15, 24, 38, 0.96));
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.36);
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.3;
      max-width: 100%;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-dialog-in 150ms ease-out;
      }
    }

    .kia-toast.tone-error {
      border-color: color-mix(in srgb, var(--kia-accent-danger) 65%, transparent);
    }

    .kia-toast.tone-warning {
      border-color: color-mix(in srgb, var(--kia-accent-amber) 65%, transparent);
    }

    .kia-toast.tone-success {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 65%, transparent);
    }

    .kia-toast-close {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      color: #cbd5e1;
      background: rgba(255, 255, 255, 0.1);
      flex-shrink: 0;
    }

    @keyframes kia-view-enter {
      from {
        opacity: 0.01;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes kia-dialog-in {
      from {
        opacity: 0.01;
        transform: scale(0.96);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes kia-dash-flow {
      to {
        stroke-dashoffset: -28;
      }
    }

    @keyframes kia-pulse-ring {
      0% {
        transform: scale(0.65);
        opacity: 0.85;
      }
      100% {
        transform: scale(1.9);
        opacity: 0;
      }
    }

    @keyframes kia-shimmer {
      0%,
      100% {
        opacity: 0.68;
      }
      50% {
        opacity: 1;
      }
    }
  }

  @layer responsive {
    @container (min-width: 840px) {
      .kia-studio {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: 16px;
        max-width: 920px;
        padding: 14px 16px 24px;
      }

      .kia-studio-col {
        gap: 14px;
      }

      .studio-span-2 {
        grid-column: 1 / -1;
      }

      .kia-mobile-tabs {
        display: none;
      }

      .kia-tablet-reveal.kia-tab-panel-hidden {
        display: flex;
      }

      .kia-tab-btn {
        font-size: 12px;
        padding: 0 10px;
        gap: 6px;
      }
    }
  }
`;
