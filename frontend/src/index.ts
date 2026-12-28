import { LitElement, html, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { atelierTokens } from "./theme";
import { cockpitStyles, renderCockpit } from "./cockpit";
import {
  renderChargingStudio,
  renderClimateStudio,
  studioComfortStyles,
} from "./studios-comfort";
import {
  renderAnalyticsStudio,
  renderConfigStudio,
  renderDepartureStudio,
  renderDiagnosticsStudio,
  renderLocationStudio,
  studioTelemetryStyles,
} from "./studios-telemetry";
import {
  CockpitCardConfig,
  CockpitHelper,
  CockpitView,
  HomeAssistant,
} from "./types";

/**
 * Turnkey Kia EV Cockpit Card (v4 Milestone 2 — Full Lit Atelier Web Component Suite).
 * Zero external HACS dependencies: native Lit Web Components, container queries,
 * light-dark() adaptive theming, tactile press/hold shortcuts, and 7 native HA subviews.
 */
@customElement("kia-ev-cockpit-card")
export class KiaEvCockpitCard extends LitElement {
  static styles = [
    atelierTokens,
    cockpitStyles,
    studioComfortStyles,
    studioTelemetryStyles,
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
    this._syncThemeAttr(this.config.theme_mode || "Auto");
  }

  public getCardSize(): number {
    return this.config?.view === "cockpit" ? 7 : 5;
  }

  protected updated(_changed: PropertyValues): void {
    if (!this.hass || !this.config) return;
    const helper = new CockpitHelper(this.hass, this.config);
    this._syncThemeAttr(helper.themeMode);
  }

  private _syncThemeAttr(mode: "Auto" | "Light" | "Dark"): void {
    if (mode === "Light" || mode === "Dark") {
      if (this.getAttribute("theme-mode") !== mode) {
        this.setAttribute("theme-mode", mode);
      }
    } else if (this.hasAttribute("theme-mode")) {
      this.removeAttribute("theme-mode");
    }
  }

  protected render() {
    if (!this.hass || !this.config) return html``;
    const helper = new CockpitHelper(this.hass, this.config);
    const view: CockpitView = this.config.view || "cockpit";

    switch (view) {
      case "climate":
        return renderClimateStudio(this, helper);
      case "charging":
        return renderChargingStudio(this, helper);
      case "diagnostics":
        return renderDiagnosticsStudio(this, helper);
      case "analytics":
        return renderAnalyticsStudio(this, helper);
      case "departure":
        return renderDepartureStudio(this, helper);
      case "location":
        return renderLocationStudio(this, helper);
      case "config":
        return renderConfigStudio(this, helper);
      case "cockpit":
      default:
        return renderCockpit(this, helper);
    }
  }
}

const SUBVIEWS: Array<{ title: string; path: CockpitView; icon: string }> = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" },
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
          icon: sv.icon,
          subview: true,
          panel: true,
          cards: [{ ...base, view: sv.path }],
        })),
      ],
    };
  }
}

if (!customElements.get("ll-strategy-dashboard-kia-ev-cockpit")) {
  customElements.define("ll-strategy-dashboard-kia-ev-cockpit", KiaEvCockpitStrategy);
}

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === "kia-ev-cockpit-card")) {
  w.customCards.push({
    type: "kia-ev-cockpit-card",
    name: "Kia EV Cockpit",
    description:
      "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with 7 native HA subviews.",
    preview: true,
  });
}
