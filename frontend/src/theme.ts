import { css } from "lit";

/**
 * Shared Atelier Adaptive Design Tokens (Alabaster Minimal Light + Obsidian Midnight Dark).
 * Uses native CSS light-dark() for zero-latency Auto theme transitions in HA Companion App & Web.
 */
export const atelierTokens = css`
  :host {
    color-scheme: light dark;
    --kia-surface-card: linear-gradient(
      160deg,
      light-dark(#ffffff, #111c2b) 0%,
      light-dark(#ffffff, #070b11) 100%
    );
    --kia-surface-hero: radial-gradient(
      ellipse at 50% 0%,
      light-dark(#d8dde6, #1e4066) 0%,
      light-dark(#eceef2, #0b1524) 55%,
      light-dark(#f8f9fa, #060b13) 100%
    );
    --kia-surface-inset: light-dark(#f9fafb, rgba(255, 255, 255, 0.03));
    --kia-border: light-dark(rgba(17, 24, 39, 0.09), rgba(255, 255, 255, 0.10));
    --kia-text-primary: light-dark(#111827, #f8fafc);
    --kia-text-secondary: light-dark(#374151, #94a3b8);
    --kia-accent-sky: light-dark(#1d4ed8, #38bdf8);
    --kia-accent-emerald: light-dark(#15803d, #4ade80);
    --kia-accent-amber: light-dark(#b45309, #fbbf24);
    --kia-accent-orange: light-dark(#c2410c, #fb923c);
    --kia-accent-danger: light-dark(#dc2626, #f43f5e);
    --kia-radius-lg: 24px;
    --kia-radius-md: 18px;
    --kia-radius-sm: 12px;
  }

  :host([theme-mode="Light"]) {
    color-scheme: light;
  }

  :host([theme-mode="Dark"]) {
    color-scheme: dark;
  }

  .kia-btn {
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
    touch-action: manipulation;
    cursor: pointer;
    transition:
      transform 95ms cubic-bezier(0.2, 0.8, 0.2, 1),
      filter 120ms ease,
      background 150ms ease,
      border-color 150ms ease;
  }

  .kia-btn:active {
    transform: scale(0.965);
    filter: brightness(1.12);
  }
`;
