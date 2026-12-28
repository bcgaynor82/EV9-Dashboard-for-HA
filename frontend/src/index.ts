import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { atelierTokens } from "./theme";

export interface CockpitCardConfig {
  type: string;
  vehicle_prefix?: string;
  vehicle_name?: string;
  hero_image?: string;
  theme_mode?: "Auto" | "Light" | "Dark";
  view?: "cockpit" | "climate" | "charging" | "diagnostics" | "analytics" | "departure" | "location" | "config";
}

interface HomeAssistant {
  states: Record<string, { state: string; attributes: Record<string, unknown> }>;
  callService: (domain: string, service: string, data?: Record<string, unknown>) => Promise<void>;
}

/**
 * Turnkey Kia EV Cockpit Card (v4 alpha scaffold).
 * Zero external HACS dependencies: native Lit Web Components + native HA subviews.
 */
@customElement("kia-ev-cockpit-card")
export class KiaEvCockpitCard extends LitElement {
  static styles = [
    atelierTokens,
    css`
      ha-card {
        background: var(--kia-surface-hero);
        border: 1px solid var(--kia-border);
        border-radius: var(--kia-radius-lg);
        padding: 16px;
        color: var(--kia-text-primary);
      }
      .hdr {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .title {
        font-size: 16px;
        font-weight: 900;
        letter-spacing: 0.06em;
      }
      .pill {
        font-size: 11px;
        font-weight: 800;
        color: var(--kia-accent-sky);
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 35%, transparent);
        background: color-mix(in srgb, var(--kia-accent-sky) 12%, transparent);
      }
      .hero-img {
        display: block;
        width: 100%;
        max-width: 360px;
        margin: 8px auto 0;
        filter: drop-shadow(0 14px 18px light-dark(rgba(17, 24, 39, 0.28), rgba(0, 0, 0, 0.88)));
        pointer-events: none;
      }
      .metrics {
        display: flex;
        align-items: baseline;
        gap: 12px;
        margin-top: 12px;
        font-variant-numeric: tabular-nums;
      }
      .range {
        font-size: 38px;
        font-weight: 900;
        line-height: 1;
      }
      .soc {
        font-size: 22px;
        font-weight: 900;
        color: var(--kia-accent-emerald);
      }
    `,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: CockpitCardConfig;

  public setConfig(config: CockpitCardConfig): void {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/local/ev9/hero.png",
      theme_mode: "Auto",
      view: "cockpit",
      ...config,
    };
    if (this.config.theme_mode && this.config.theme_mode !== "Auto") {
      this.setAttribute("theme-mode", this.config.theme_mode);
    } else {
      this.removeAttribute("theme-mode");
    }
  }

  protected render() {
    if (!this.hass || !this.config) return html``;
    const p = this.config.vehicle_prefix || "ev9";
    const soc = this.hass.states[`sensor.${p}_ev_battery_level`]?.state ?? "—";
    const rng = this.hass.states[`sensor.${p}_ev_range`]?.state ?? "—";
    const loc = this.hass.states[`device_tracker.${p}_location`]?.state ?? "Offline";
    const img = this.config.hero_image || "/local/ev9/hero.png";

    return html`
      <ha-card>
        <div class="hdr">
          <span class="title">${this.config.vehicle_name || "EV9"}</span>
          <span class="pill">${loc}</span>
        </div>
        <img class="hero-img" src=${img} alt=${this.config.vehicle_name || "Kia EV"} />
        <div class="metrics">
          <span class="range">${rng}</span>
          <span class="soc">${soc}%</span>
        </div>
      </ha-card>
    `;
  }
}

const SUBVIEWS: Array<{ title: string; path: NonNullable<CockpitCardConfig["view"]> }> = [
  { title: "Climate & Comfort Systems", path: "climate" },
  { title: "Energy & Charging Studio", path: "charging" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics" },
  { title: "Energy & Charging Analytics", path: "analytics" },
  { title: "Departure Planner", path: "departure" },
  { title: "Vehicle Location & Quick Find", path: "location" },
  { title: "Dashboard Configuration", path: "config" },
];

/**
 * Zero-YAML Dashboard Strategy: generates the adaptive Kia EV Cockpit + 7 native HA subviews.
 */
class KiaEvCockpitStrategy extends HTMLElement {
  static async generateDashboard(info: { config?: CockpitCardConfig }) {
    const cfg = info?.config ?? { type: "custom:kia-ev-cockpit-card" };
    const base = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: cfg.vehicle_prefix || "ev9",
      vehicle_name: cfg.vehicle_name || "EV9",
      hero_image: cfg.hero_image || "/local/ev9/hero.png",
      theme_mode: cfg.theme_mode || "Auto",
    };
    return {
      title: `${cfg.vehicle_name || "Kia EV"} Cockpit`,
      views: [
        {
          title: "Cockpit",
          path: "cockpit",
          panel: true,
          cards: [{ ...base, view: "cockpit" }],
        },
        ...SUBVIEWS.map((sv) => ({
          title: sv.title,
          path: sv.path,
          subview: true,
          type: "masonry",
          cards: [{ ...base, view: sv.path }],
        })),
      ],
    };
  }
}

customElements.define("ll-strategy-dashboard-kia-ev-cockpit", KiaEvCockpitStrategy);

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
w.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with native HA subviews.",
  preview: true,
});
