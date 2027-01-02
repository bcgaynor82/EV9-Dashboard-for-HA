import { css, LitElement, html, nothing, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { atelierTokens } from "./theme";
import { cockpitStyles, renderCockpit } from "./cockpit";
import { cockpitV42Styles, renderCockpitV42 } from "./cockpit-v42";
import { cadV42Styles } from "./cad-v42";
import {
  renderAnalyticsStudioV42,
  renderChargingStudioV42,
  renderClimateStudioV42,
  renderConfigStudioV42,
  renderDepartureStudioV42,
  renderDiagnosticsStudioV42,
  renderLocationStudioV42,
  studiosV42Styles,
} from "./studios-v42";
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
  ConfirmRequest,
  DiscoveredVehicle,
  discoverKiaVehicles,
  fireHaptic,
  HomeAssistant,
  ToastNotice,
  UndoRequest,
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
    position: sticky;
    top: 8px;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    max-width: 560px;
    margin: 0 auto 10px;
    padding: 6px 8px;
    border-radius: 999px;
    background: light-dark(rgba(255, 255, 255, 0.88), rgba(11, 21, 36, 0.84));
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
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
    font-weight: 700;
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

  /* v4.2 Persistent Ambient Vehicle Anchor + Atelier Sheet */
  .v42-ambient-anchor {
    position: sticky;
    top: 6px;
    z-index: 22;
    max-width: 960px;
    margin: 0 auto 10px;
    padding: 8px 12px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--v42-surface) 90%, transparent);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--v42-hairline);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .v42-anchor-car {
    width: 48px;
    height: 26px;
    object-fit: contain;
    flex-shrink: 0;
  }
  .v42-sheet-enter {
    @media (prefers-reduced-motion: no-preference) {
      animation: v42-sheet-rise 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
  @keyframes v42-sheet-rise {
    from {
      opacity: 0.01;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* 2-Second Undo Action Strip */
  .v42-undo-bar {
    position: fixed;
    left: 50%;
    bottom: 18px;
    transform: translateX(-50%);
    z-index: 40;
    max-width: calc(100vw - 24px);
    min-width: 260px;
    padding: 10px 14px;
    border-radius: 16px;
    background: var(--v42-ink, #171614);
    color: var(--v42-surface, #fcfbf9);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 12.5px;
    font-weight: 600;
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.34);
  }
  .v42-undo-btn {
    padding: 5px 11px;
    border-radius: 9px;
    background: rgba(128, 128, 128, 0.28);
    color: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
  }

  @container (min-width: 840px) {
    .kia-subview-bar {
      max-width: 920px;
      margin-bottom: 12px;
      padding: 7px 11px;
    }
  }
`;

/**
 * Turnkey Kia EV Cockpit Card (v4.2.0 — Side-by-Side v4.1 Classic + v4.2 Atelier).
 * Zero external HACS dependencies: native Lit Web Components, embedded core HA map & history-graph,
 * native <dialog> confirmation sheet, 2s Undo strip, Top-Down CAD blueprints, and 7-subview strategies.
 */
@customElement("kia-ev-cockpit-card")
export class KiaEvCockpitCard extends LitElement {
  static styles = [
    atelierTokens,
    cockpitStyles,
    cockpitV42Styles,
    cadV42Styles,
    studiosV42Styles,
    studioComfortStyles,
    studioTelemetryStyles,
    inCardNavStyles,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: CockpitCardConfig;
  @state() private _localView: CockpitView | null = null;
  @state() private _confirmReq: ConfirmRequest | null = null;
  @state() private _toast: ToastNotice | null = null;
  @state() private _undoReq: UndoRequest | null = null;
  @state() private _vehicleOverride: DiscoveredVehicle | null = null;
  @state() private _isWideAuto = typeof window !== "undefined" && window.innerWidth >= 1280;

  private _ignorePopUntil = 0;
  private _toastTimer?: number;
  private _undoTimer?: number;
  private _lastFeedbackTs = 0;
  private _resizeObserver?: ResizeObserver;
  private _pressedOutsideDialog = false;

  private _onKiaNavigate = (e: Event): void => {
    const ce = e as CustomEvent<{ view?: CockpitView }>;
    const target = ce.detail?.view;
    if (!target) return;
    // Intercept navigation in-card unless explicitly configured for multi-subview Lovelace routing
    // (if the user switched vehicles in-card via the Multi-EV switcher, stay in-card so studios keep the selected vehicle)
    const baseView = this.config?.view || "cockpit";
    const useInCard =
      (this.config?.navigation_mode !== "subview" || this._vehicleOverride !== null) && baseView === "cockpit";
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

  private _onKiaConfirm = (e: Event): void => {
    const req = (e as CustomEvent<ConfirmRequest>).detail;
    if (!req) return;
    this._confirmReq = req;
    void this.updateComplete.then(() => {
      const dlg = this.shadowRoot?.querySelector<HTMLDialogElement>("dialog.kia-confirm-dialog");
      if (dlg && !dlg.open) {
        dlg.returnValue = "";
        dlg.showModal();
      }
    });
  };

  private _onKiaToast = (e: Event): void => {
    const notice = (e as CustomEvent<ToastNotice>).detail;
    if (!notice?.text) return;
    this._presentToast(notice);
  };

  private _onKiaUndo = (e: Event): void => {
    const req = (e as CustomEvent<UndoRequest>).detail;
    if (!req?.label) return;
    if (this._undoTimer !== undefined) {
      window.clearTimeout(this._undoTimer);
      this._undoTimer = undefined;
    }
    this._undoReq = req;
    const waitMs = req.delayMs ?? 2000;
    this._undoTimer = window.setTimeout(() => {
      const active = this._undoReq;
      this._undoReq = null;
      this._undoTimer = undefined;
      if (active) active.onExecute();
    }, waitMs);
  };

  private _cancelUndo = (): void => {
    if (this._undoTimer !== undefined) {
      window.clearTimeout(this._undoTimer);
      this._undoTimer = undefined;
    }
    const active = this._undoReq;
    this._undoReq = null;
    if (active?.onUndo) active.onUndo();
    fireHaptic(this, "light");
    this._presentToast({ text: "Action cancelled", tone: "info" });
  };

  private _onKiaSwitchVehicle = (e: Event): void => {
    const v = (e as CustomEvent<DiscoveredVehicle>).detail;
    if (!v?.prefix) return;
    this._vehicleOverride = v;
    this._lastFeedbackTs = 0;
    this._presentToast({ text: `Switched to ${v.name}`, tone: "info" });
  };

  private _presentToast(notice: ToastNotice): void {
    if (this._toastTimer !== undefined) {
      window.clearTimeout(this._toastTimer);
      this._toastTimer = undefined;
    }
    this._toast = notice;
    this._toastTimer = window.setTimeout(() => {
      const toastEl = this.shadowRoot?.querySelector(".kia-toast");
      // Pause dismissal while keyboard focus is inside the toast
      if (toastEl && this.shadowRoot?.activeElement && toastEl.contains(this.shadowRoot.activeElement)) {
        return;
      }
      this._toast = null;
      this._toastTimer = undefined;
    }, 4500);
  }

  private _dismissToast = (): void => {
    if (this._toastTimer !== undefined) {
      window.clearTimeout(this._toastTimer);
      this._toastTimer = undefined;
    }
    this._toast = null;
  };

  private _onDialogClose = (e: Event): void => {
    const dlg = e.currentTarget as HTMLDialogElement;
    const choice = dlg.returnValue;
    dlg.returnValue = "";
    const req = this._confirmReq;
    this._confirmReq = null;
    if (choice === "confirm" && req) {
      fireHaptic(this, "medium");
      req.onConfirm();
    }
  };

  private _isOutsideDialog(e: PointerEvent, dlg: HTMLDialogElement): boolean {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }

  private _onDialogPointerDown = (e: PointerEvent): void => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const dlg = e.currentTarget as HTMLDialogElement;
    this._pressedOutsideDialog = this._isOutsideDialog(e, dlg);
  };

  private _onDialogPointerUp = (e: PointerEvent): void => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const dlg = e.currentTarget as HTMLDialogElement;
    if (this._pressedOutsideDialog && this._isOutsideDialog(e, dlg)) {
      dlg.close("cancel");
    }
    this._pressedOutsideDialog = false;
  };

  private _onPopState = (e: PopStateEvent): void => {
    const baseView = this.config?.view || "cockpit";
    if ((this.config?.navigation_mode === "subview" && this._vehicleOverride === null) || baseView !== "cockpit") return;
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
    this.addEventListener("kia-confirm", this._onKiaConfirm);
    this.addEventListener("kia-toast", this._onKiaToast);
    this.addEventListener("kia-undo-action", this._onKiaUndo);
    this.addEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle);
    window.addEventListener("popstate", this._onPopState);
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect?.width ?? this.clientWidth;
        const wide = w >= 1280;
        if (wide !== this._isWideAuto) this._isWideAuto = wide;
      });
      this._resizeObserver.observe(this);
    }
  }

  public disconnectedCallback(): void {
    this.removeEventListener("kia-navigate", this._onKiaNavigate);
    this.removeEventListener("kia-confirm", this._onKiaConfirm);
    this.removeEventListener("kia-toast", this._onKiaToast);
    this.removeEventListener("kia-undo-action", this._onKiaUndo);
    this.removeEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle);
    window.removeEventListener("popstate", this._onPopState);
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    if (this._toastTimer !== undefined) {
      window.clearTimeout(this._toastTimer);
      this._toastTimer = undefined;
    }
    if (this._undoTimer !== undefined) {
      window.clearTimeout(this._undoTimer);
      this._undoTimer = undefined;
    }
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
      ui_version: "4.1",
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
      ui_version: "4.1",
      ...config,
    };
    this._localView = null;
    this._vehicleOverride = null;
    this._syncThemeAttr(this.config.theme_mode || "Auto");
    this._syncUiVersionAttr(this.config.ui_version || "4.1");
  }

  public getCardSize(): number {
    return this.config?.view === "cockpit" ? 7 : 5;
  }

  private _effectiveConfig(): CockpitCardConfig {
    const base = this.config || { type: "custom:kia-ev-cockpit-card" };
    if (!this._vehicleOverride) return base;
    return {
      ...base,
      vehicle_prefix: this._vehicleOverride.prefix,
      vehicle_name: this._vehicleOverride.name,
      hero_image: this._vehicleOverride.heroImage,
    };
  }

  protected updated(_changed: PropertyValues): void {
    if (!this.hass || !this.config) return;
    const helper = new CockpitHelper(this.hass, this._effectiveConfig());
    this._syncThemeAttr(helper.themeMode);
    this._syncUiVersionAttr(this.config.ui_version || "4.1");

    // Surface new backend command errors (e.g. 12V Wake Guard block or Kia Connect failure) as a non-blocking toast
    const fb = helper.commandFeedback;
    if (fb.ts > 0 && fb.ts !== this._lastFeedbackTs) {
      const firstInit = this._lastFeedbackTs === 0;
      this._lastFeedbackTs = fb.ts;
      if (!firstInit && fb.error) {
        this._presentToast({ text: fb.error, tone: fb.error.includes("Wake") ? "warning" : "error" });
      }
    }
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

  private _syncUiVersionAttr(ver: "4.1" | "4.2"): void {
    if (ver === "4.2") {
      if (this.getAttribute("ui-version") !== "4.2") {
        this.setAttribute("ui-version", "4.2");
      }
    } else if (this.hasAttribute("ui-version")) {
      this.removeAttribute("ui-version");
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
    const effCfg = this._effectiveConfig();
    const helper = new CockpitHelper(this.hass, effCfg);
    const isV42 = (effCfg.ui_version || "4.1") === "4.2";
    const baseView: CockpitView = effCfg.view || "cockpit";
    const view: CockpitView = this._localView || baseView;
    const showBackBar = this._localView !== null && this._localView !== "cockpit";

    let content;
    if (isV42) {
      switch (view) {
        case "climate":
          content = renderClimateStudioV42(this, helper);
          break;
        case "charging":
          content = renderChargingStudioV42(this, helper);
          break;
        case "diagnostics":
          content = renderDiagnosticsStudioV42(this, helper);
          break;
        case "analytics":
          content = renderAnalyticsStudioV42(this, helper);
          break;
        case "departure":
          content = renderDepartureStudioV42(this, helper);
          break;
        case "location":
          content = renderLocationStudioV42(this, helper);
          break;
        case "config":
          content = renderConfigStudioV42(this, helper);
          break;
        case "cockpit":
        default:
          content = renderCockpitV42(this, helper);
          break;
      }
    } else {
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
          content = renderCockpit(this, helper, this._isWideAuto);
          break;
      }
    }

    const req = this._confirmReq;
    const showToastEl = Boolean(this._toast && !req && !this._undoReq);
    const liveSoc = Math.round(helper.num(`sensor.${helper.prefix}_ev_battery_level`, 0));
    const liveRange = Math.round(helper.num(`sensor.${helper.prefix}_ev_range`, 0));

    return html`
      <div>
        ${showBackBar
          ? isV42
            ? html`
                <!-- Persistent Ambient Vehicle Anchor for v4.2 Atelier Sheets -->
                <div class="v42-ambient-anchor">
                  <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
                    <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
                    Back
                  </button>
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <img class="v42-anchor-car" src=${helper.heroImage} alt=${helper.liveVehicleName} />
                    <div style="min-width:0;">
                      <div style="font-size:13px;font-weight:700;color:var(--v42-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${VIEW_TITLES[view]}
                      </div>
                      <div style="font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
                        ${helper.liveVehicleName} · ${liveSoc}% · ${liveRange} ${helper.distUnit}
                      </div>
                    </div>
                  </div>
                </div>
              `
            : html`
                <div class="kia-subview-bar">
                  <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
                    <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
                    Back
                  </button>
                  <span class="kia-subview-title">${VIEW_TITLES[view]}</span>
                  <span class="kia-badge sky" style="flex-shrink:0;">${helper.liveVehicleName}</span>
                </div>
              `
          : nothing}

        <div class=${isV42 && showBackBar ? "v42-sheet-enter" : ""}>${content}</div>

        <!-- 2-Second Undo Action Strip (P1 #5) -->
        ${this._undoReq
          ? html`
              <div class="v42-undo-bar" role="status" aria-live="assertive">
                <span>${this._undoReq.label}</span>
                <button type="button" class="v42-undo-btn" @click=${this._cancelUndo}>Undo</button>
              </div>
            `
          : nothing}

        <!-- Native <dialog> Atelier Confirmation Sheet (replaces blocking window.confirm) -->
        <dialog
          class="kia-confirm-dialog"
          closedby="any"
          aria-labelledby="kia-confirm-title"
          @close=${this._onDialogClose}
          @pointerdown=${this._onDialogPointerDown}
          @pointerup=${this._onDialogPointerUp}
        >
          ${req
            ? html`
                <h2 id="kia-confirm-title" class="kia-confirm-title">${req.title}</h2>
                <p class="kia-confirm-msg">${req.message}</p>
                <form method="dialog" class="kia-confirm-actions">
                  <button type="submit" value="cancel" class="kia-btn kia-confirm-btn" autofocus>Cancel</button>
                  <button
                    type="submit"
                    value="confirm"
                    class="kia-btn kia-confirm-btn tone-${req.tone || "sky"}"
                  >
                    ${req.confirmLabel}
                  </button>
                </form>
              `
            : nothing}
        </dialog>

        <!-- Accessible Non-Blocking Status Toast Region (suppressed while modal dialog or undo strip is open) -->
        <div class="kia-toast-region" role="region" aria-label="Status notifications">
          ${showToastEl && this._toast
            ? html`
                <div class="kia-toast tone-${this._toast.tone || "info"}" role="status" aria-live="polite">
                  <span>${this._toast.text}</span>
                  <button
                    type="button"
                    class="kia-btn kia-toast-close"
                    aria-label="Dismiss notification"
                    @click=${this._dismissToast}
                  >
                    <ha-icon icon="mdi:close" style="--mdc-icon-size:14px"></ha-icon>
                  </button>
                </div>
              `
            : nothing}
        </div>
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

function buildStrategyDashboard(info: StrategyInfo, defaultUiVersion: "4.1" | "4.2") {
  const cfg = info?.config ?? {};
  const uiVersion = cfg.ui_version || defaultUiVersion;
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
    ui_version: uiVersion,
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
          ui_version: uiVersion,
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
    title: uiVersion === "4.2" ? `${base.vehicle_name} Atelier (v4.2)` : `${base.vehicle_name} Cockpit`,
    views,
  };
}

function buildStrategyView(info: StrategyInfo, defaultUiVersion: "4.1" | "4.2") {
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
        ui_version: cfg.ui_version || defaultUiVersion,
      },
    ],
  };
}

/**
 * Zero-YAML Dashboard Strategy (v4.1 Classic default — keeps existing user dashboards 100% untouched).
 */
class KiaEvCockpitStrategy extends HTMLElement {
  static async generateDashboard(info: StrategyInfo) {
    return buildStrategyDashboard(info, "4.1");
  }
}

/**
 * Zero-YAML Side-by-Side Dashboard Strategy for v4.2 Atelier (`type: custom:kia-ev-cockpit-next`).
 */
class KiaEvCockpitNextStrategy extends HTMLElement {
  static async generateDashboard(info: StrategyInfo) {
    return buildStrategyDashboard(info, "4.2");
  }
}

/**
 * View-level Strategy (v4.1 Classic default).
 */
class KiaEvCockpitViewStrategy extends HTMLElement {
  static async generateView(info: StrategyInfo) {
    return buildStrategyView(info, "4.1");
  }
}

/**
 * View-level Side-by-Side Strategy for v4.2 Atelier (`type: custom:kia-ev-cockpit-next`).
 */
class KiaEvCockpitNextViewStrategy extends HTMLElement {
  static async generateView(info: StrategyInfo) {
    return buildStrategyView(info, "4.2");
  }
}

if (!customElements.get("ll-strategy-dashboard-kia-ev-cockpit")) {
  customElements.define("ll-strategy-dashboard-kia-ev-cockpit", KiaEvCockpitStrategy);
}
if (!customElements.get("ll-strategy-view-kia-ev-cockpit")) {
  customElements.define("ll-strategy-view-kia-ev-cockpit", KiaEvCockpitViewStrategy);
}
if (!customElements.get("ll-strategy-dashboard-kia-ev-cockpit-next")) {
  customElements.define("ll-strategy-dashboard-kia-ev-cockpit-next", KiaEvCockpitNextStrategy);
}
if (!customElements.get("ll-strategy-view-kia-ev-cockpit-next")) {
  customElements.define("ll-strategy-view-kia-ev-cockpit-next", KiaEvCockpitNextViewStrategy);
}

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === "kia-ev-cockpit-card")) {
  w.customCards.push({
    type: "kia-ev-cockpit-card",
    name: "Kia EV Cockpit",
    description:
      "Zero-YAML Adaptive Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with side-by-side v4.1 Classic & v4.2 Atelier modes.",
    preview: true,
  });
}
