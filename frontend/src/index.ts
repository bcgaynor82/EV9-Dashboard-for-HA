import { css, LitElement, html, nothing, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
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
  BUNDLED_HERO_IMAGE,
  CockpitCardConfig,
  CockpitHelper,
  CockpitView,
  discoverKiaVehicles,
  fireHaptic,
  HomeAssistant,
} from "./types";

const VIEW_TITLES: Record<CockpitView, string> = {
  cockpit: "Kia EV Cockpit",
  climate: "Climate & Comfort",
  charging: "Charging Studio",
  diagnostics: "Diagnostics & Health",
  analytics: "Energy Analytics",
  departure: "Departure Planner",
  location: "Location & Find",
  config: "Configuration",
};

const inCardNavStyles = css`
  .kia-subview-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    max-width: 560px;
    margin: 0 auto 10px;
    padding: 6px 8px;
    border-radius: 999px;
    background: var(--kia-surface-card);
    border: 1px solid var(--kia-border);
    box-shadow: var(--kia-shadow-card);
  }
  .kia-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 30px;
    padding: 0 11px 0 8px;
    border-radius: 999px;
    background: var(--kia-surface-pill-track);
    border: 1px solid var(--kia-border-soft);
    color: var(--kia-text-primary);
    font-size: 11.5px;
    font-weight: 800;
    cursor: pointer;
    font-family: inherit;
  }
  .kia-subview-title {
    font-size: 13px;
    font-weight: 800;
    color: var(--kia-text-primary);
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/**
 * Turnkey Kia EV Cockpit Card (v4.0.0-beta.7 — Dual-Mode: Standalone Single Card + HA Sidebar Panel + Multi-Subview).
 * Zero external HACS dependencies: native Lit Web Components, embedded core HA map & history-graph,
 * bundled hero assets, 1/2/3-col container queries, light-dark() adaptive theming, and smooth in-card studio navigation.
 */
@customElement("kia-ev-cockpit-card")
export class KiaEvCockpitCard extends LitElement {
  static styles = [
    atelierTokens,
    cockpitStyles,
    studioComfortStyles,
    studioTelemetryStyles,
    inCardNavStyles,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: CockpitCardConfig;
  @state() private _localView: CockpitView | null = null;
  private _ignorePopUntil = 0;

  private _onKiaNavigate = (e: Event): void => {
    const ce = e as CustomEvent<{ view?: CockpitView }>;
    const target = ce.detail?.view;
    if (!target) return;
    // Intercept navigation in-card unless explicitly configured for multi-subview Lovelace routing
    const baseView = this.config?.view || "cockpit";
    const useInCard = this.config?.navigation_mode !== "subview" && baseView === "cockpit";
    if (!useInCard) return;

    ce.preventDefault();
    if (target === "cockpit") {
      this._localView = null;
      return;
    }
    this._ignorePopUntil = 0;
    const prevState = (window.history.state || {}) as Record<string, unknown>;
    const alreadyInStudio = typeof prevState.kiaCockpitView === "string";
    this._localView = target;
    try {
      const nextState = { ...prevState, kiaCockpitView: target };
      if (alreadyInStudio) {
        window.history.replaceState(nextState, "");
      } else {
        window.history.pushState(nextState, "");
      }
    } catch {
      // Ignore sandboxed history restrictions
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  private _onPopState = (e: PopStateEvent): void => {
    const baseView = this.config?.view || "cockpit";
    if (this.config?.navigation_mode === "subview" || baseView !== "cockpit") return;
    if (Date.now() < this._ignorePopUntil) {
      this._ignorePopUntil = 0;
      return;
    }
    const stView = (e.state as { kiaCockpitView?: CockpitView } | null)?.kiaCockpitView;
    this._localView = stView && stView !== "cockpit" ? stView : null;
  };

  public connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("kia-navigate", this._onKiaNavigate);
    window.addEventListener("popstate", this._onPopState);
  }

  public disconnectedCallback(): void {
    this.removeEventListener("kia-navigate", this._onKiaNavigate);
    window.removeEventListener("popstate", this._onPopState);
    super.disconnectedCallback();
  }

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
      hero_image: first?.heroImage || BUNDLED_HERO_IMAGE,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
    };
  }

  public setConfig(config: CockpitCardConfig): void {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: BUNDLED_HERO_IMAGE,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
      ...config,
    };
    this._localView = null;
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

  private _goBack = (): void => {
    fireHaptic(this, "light");
    this._localView = null;
    if ((window.history.state as { kiaCockpitView?: string } | null)?.kiaCockpitView) {
      this._ignorePopUntil = Date.now() + 450;
      window.history.back();
    }
  };

  protected render() {
    if (!this.hass || !this.config) return html``;
    const helper = new CockpitHelper(this.hass, this.config);
    const baseView: CockpitView = this.config.view || "cockpit";
    const view: CockpitView = this._localView || baseView;
    const showBackBar = this._localView !== null && this._localView !== "cockpit";

    let content;
    switch (view) {
      case "climate":
        content = renderClimateStudio(this, helper);
        break;
      case "charging":
        content = renderChargingStudio(this, helper);
        break;
      case "diagnostics":
        content = renderDiagnosticsStudio(this, helper);
        break;
      case "analytics":
        content = renderAnalyticsStudio(this, helper);
        break;
      case "departure":
        content = renderDepartureStudio(this, helper);
        break;
      case "location":
        content = renderLocationStudio(this, helper);
        break;
      case "config":
        content = renderConfigStudio(this, helper);
        break;
      case "cockpit":
      default:
        content = renderCockpit(this, helper);
        break;
    }

    if (!showBackBar) return content;

    return html`
      <div>
        <div class="kia-subview-bar">
          <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
            <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
            Back
          </button>
          <span class="kia-subview-title">${VIEW_TITLES[view]}</span>
          <span class="kia-badge sky" style="flex-shrink:0;">${helper.liveVehicleName}</span>
        </div>
        ${content}
      </div>
    `;
  }
}

/**
 * Native Home Assistant Sidebar Panel (`Kia EV`) — auto-mounted on integration install.
 * Works zero-YAML on phone, tablet, and desktop with HA's mobile drawer menu button.
 */
@customElement("kia-ev-cockpit-panel")
export class KiaEvCockpitPanel extends LitElement {
  static styles = [
    atelierTokens,
    css`
      :host {
        display: block;
        min-height: 100%;
        width: 100%;
        box-sizing: border-box;
        background: var(--primary-background-color, light-dark(#f4f6f9, #05080e));
        padding: 10px 10px 14px;
      }
      :host([narrow]) {
        padding-top: 0;
      }
      .panel-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        max-width: 1220px;
        margin: 0 auto 2px;
        height: 44px;
      }
      .panel-menu-wrap {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--primary-text-color, var(--kia-text-primary));
      }
      .panel-body {
        max-width: 1220px;
        margin: 0 auto;
      }
    `,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ type: Boolean, reflect: true }) public narrow = false;
  @property({ attribute: false }) public panel?: { config?: Record<string, unknown> };
  private _cachedCfgKey = "";
  private _cachedCfg?: CockpitCardConfig;

  protected render() {
    if (!this.hass) return html``;
    const discovered = discoverKiaVehicles(this.hass);
    const pCfg = this.panel?.config || {};
    const prefix = String(pCfg.kia_prefix || discovered[0]?.prefix || "ev9").trim().toLowerCase();
    const match = discovered.find((v) => v.prefix === prefix) || discovered[0];
    const vName = String(pCfg.vehicle_name || match?.name || "EV9");
    const heroImg = match?.heroImage || BUNDLED_HERO_IMAGE;
    const cfgKey = `${prefix}|${vName}|${heroImg}`;
    if (!this._cachedCfg || this._cachedCfgKey !== cfgKey) {
      this._cachedCfgKey = cfgKey;
      this._cachedCfg = {
        type: "custom:kia-ev-cockpit-card",
        vehicle_prefix: prefix,
        vehicle_name: vName,
        hero_image: heroImg,
        theme_mode: "Auto",
        layout: "auto",
        view: "cockpit",
        navigation_mode: "in_card",
      };
    }
    const cardCfg = this._cachedCfg;

    return html`
      ${this.narrow
        ? html`
            <div class="panel-top">
              <div class="panel-menu-wrap">
                <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
                <span style="font-size:13px;font-weight:800;letter-spacing:-0.01em;">
                  ${cardCfg.vehicle_name} Cockpit
                </span>
              </div>
            </div>
          `
        : nothing}
      <div class="panel-body">
        <kia-ev-cockpit-card .hass=${this.hass} .config=${cardCfg}></kia-ev-cockpit-card>
      </div>
    `;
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
          heroImage: cfg.hero_image || BUNDLED_HERO_IMAGE,
        }
      : discovered[0] || {
          prefix: "ev9",
          name: cfg.vehicle_name || "EV9",
          heroImage: cfg.hero_image || BUNDLED_HERO_IMAGE,
        };

    const base = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: primary.prefix,
      vehicle_name: cfg.vehicle_name || primary.name,
      hero_image: cfg.hero_image || primary.heroImage,
      theme_mode: cfg.theme_mode || "Auto",
      layout: cfg.layout || "auto",
      navigation_mode: "subview" as const,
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
            navigation_mode: "in_card",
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
 * View-level Strategy: lets users drop a turnkey Kia EV Cockpit tab into any existing HA dashboard
 * with self-contained in-card studio navigation (zero extra subviews required!).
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
          hero_image: cfg.hero_image || first?.heroImage || BUNDLED_HERO_IMAGE,
          theme_mode: cfg.theme_mode || "Auto",
          layout: cfg.layout || "auto",
          view: cfg.view || "cockpit",
          navigation_mode: "in_card",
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
      "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor, sidebar panel & self-contained studios.",
    preview: true,
  });
}
