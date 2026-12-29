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
import "./editor";
import "./ha-embed";
import {
  CockpitCardConfig,
  CockpitHelper,
  CockpitView,
  discoverKiaVehicles,
  HomeAssistant,
} from "./types";

/**
 * Turnkey Kia EV Cockpit Card (v4.0.0-beta.5 — Complete 1:1 v3.1 Cockpit + All 7 Subviews Parity).
 * Zero external HACS dependencies: native Lit Web Components, embedded core HA map & history-graph,
 * 1/2/3-col container queries, light-dark() adaptive theming, tactile press/hold shortcuts, and 7 native HA subviews.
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

  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  public static getConfigElement(): HTMLElement {
    return document.createElement("kia-ev-cockpit-editor");
  }

  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  public static getStubConfig(hass?: HomeAssistant): CockpitCardConfig {
    const first = discoverKiaVehicles(hass)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: first?.prefix || "ev9",
      vehicle_name: first?.name || "EV9",
      hero_image: first?.heroImage || "/local/ev9/hero.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
    };
  }

  public setConfig(config: CockpitCardConfig): void {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/local/ev9/hero.png",
      theme_mode: "Auto",
      layout: "auto",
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

interface StrategyInfo {
  hass?: HomeAssistant;
  config?: Partial<CockpitCardConfig>;
}

/**
 * Zero-YAML Dashboard Strategy: auto-discovers configured Kia EV Cockpit vehicles from HA
 * (supports single or multi-vehicle households!) and generates the adaptive Cockpit + 7 native HA subviews.
 */
class KiaEvCockpitStrategy extends HTMLElement {
  static async generateDashboard(info: StrategyInfo) {
    const cfg = info?.config ?? {};
    const discovered = discoverKiaVehicles(info?.hass);
    const primary = cfg.vehicle_prefix
      ? {
          prefix: cfg.vehicle_prefix.trim().toLowerCase(),
          name: cfg.vehicle_name || cfg.vehicle_prefix.toUpperCase(),
          heroImage: cfg.hero_image || `/local/${cfg.vehicle_prefix.trim().toLowerCase()}/hero.png`,
        }
      : discovered[0] || {
          prefix: "ev9",
          name: cfg.vehicle_name || "EV9",
          heroImage: cfg.hero_image || "/local/ev9/hero.png",
        };

    const base = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: primary.prefix,
      vehicle_name: cfg.vehicle_name || primary.name,
      hero_image: cfg.hero_image || primary.heroImage,
      theme_mode: cfg.theme_mode || "Auto",
      layout: cfg.layout || "auto",
    };

    const extraVehicles = !cfg.vehicle_prefix
      ? discovered.filter((v) => v.prefix !== primary.prefix)
      : [];

    const views: Array<Record<string, unknown>> = [
      {
        title: base.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: true,
        cards: [{ ...base, view: "cockpit" }],
      },
      ...extraVehicles.map((v) => ({
        title: v.name,
        path: `cockpit-${v.prefix}`,
        icon: "mdi:car-electric",
        panel: true,
        cards: [
          {
            type: "custom:kia-ev-cockpit-card",
            vehicle_prefix: v.prefix,
            vehicle_name: v.name,
            hero_image: v.heroImage,
            theme_mode: cfg.theme_mode || "Auto",
            layout: cfg.layout || "auto",
            view: "cockpit",
          },
        ],
      })),
      ...SUBVIEWS.map((sv) => ({
        title: sv.title,
        path: sv.path,
        icon: sv.icon,
        subview: true,
        panel: true,
        cards: [{ ...base, view: sv.path }],
      })),
    ];

    return {
      title: `${base.vehicle_name} Cockpit`,
      views,
    };
  }
}

/**
 * View-level Strategy: lets users drop a turnkey Kia EV Cockpit tab into any existing HA dashboard.
 */
class KiaEvCockpitViewStrategy extends HTMLElement {
  static async generateView(info: StrategyInfo) {
    const cfg = info?.config ?? {};
    const first = discoverKiaVehicles(info?.hass)[0];
    const prefix = (cfg.vehicle_prefix || first?.prefix || "ev9").trim().toLowerCase();
    return {
      panel: true,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: prefix,
          vehicle_name: cfg.vehicle_name || first?.name || "EV9",
          hero_image: cfg.hero_image || first?.heroImage || `/local/${prefix}/hero.png`,
          theme_mode: cfg.theme_mode || "Auto",
          layout: cfg.layout || "auto",
          view: cfg.view || "cockpit",
        },
      ],
    };
  }
}

if (!customElements.get("ll-strategy-dashboard-kia-ev-cockpit")) {
  customElements.define("ll-strategy-dashboard-kia-ev-cockpit", KiaEvCockpitStrategy);
}
if (!customElements.get("ll-strategy-view-kia-ev-cockpit")) {
  customElements.define("ll-strategy-view-kia-ev-cockpit", KiaEvCockpitViewStrategy);
}

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === "kia-ev-cockpit-card")) {
  w.customCards.push({
    type: "kia-ev-cockpit-card",
    name: "Kia EV Cockpit",
    description:
      "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor & 7 native HA subviews.",
    preview: true,
  });
}
