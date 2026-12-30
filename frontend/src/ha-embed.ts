import { css, html, LitElement, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant } from "./types";

interface LovelaceCardElement extends HTMLElement {
  hass?: HomeAssistant;
  setConfig?: (config: Record<string, unknown>) => void;
}

interface CardHelpers {
  createCardElement: (config: Record<string, unknown>) => LovelaceCardElement | Promise<LovelaceCardElement>;
}

let cachedHelpersPromise: Promise<CardHelpers | null> | null = null;

function getCardHelpers(): Promise<CardHelpers | null> {
  if (cachedHelpersPromise) return cachedHelpersPromise;
  const loader = (window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> }).loadCardHelpers;
  if (typeof loader !== "function") {
    cachedHelpersPromise = Promise.resolve(null);
    return cachedHelpersPromise;
  }
  cachedHelpersPromise = loader().catch(() => null);
  return cachedHelpersPromise;
}

/**
 * Lightweight native Home Assistant core card embedder (`map`, `history-graph`, etc.).
 * Zero external dependencies — mounts built-in HA Lovelace cards inside Atelier frames
 * and keeps `hass` live without rebuilding the card unless its configuration changes.
 */
@customElement("kia-ha-card-embed")
export class KiaHaCardEmbed extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      border-radius: var(--kia-embed-radius, 18px);
      overflow: hidden;
      border: 1px solid var(--kia-border, rgba(255, 255, 255, 0.1));
      box-shadow: var(--kia-shadow-card, none);
      background: var(--kia-surface-card, #0b121c);
      box-sizing: border-box;
    }

    :host([frameless]) {
      border: none;
      box-shadow: none;
      background: transparent;
      border-radius: 0;
    }

    .embed-host {
      width: 100%;
      height: var(--kia-embed-height, auto);
      display: block;
    }

    .embed-host > * {
      display: block;
      width: 100%;
      height: var(--kia-embed-height, auto);
      --ha-card-border-radius: 0px;
      --ha-card-border-width: 0px;
      --ha-card-box-shadow: none;
      --ha-card-background: transparent;
      --card-background-color: transparent;
    }

    .embed-fallback {
      padding: 18px 14px;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      color: var(--kia-text-muted, #94a3b8);
    }
  `;

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public cardConfig?: Record<string, unknown>;
  @property({ type: String }) public fallbackText = "Loading Home Assistant card…";
  @property({ type: Boolean, attribute: "fill-height", reflect: true }) public fillHeight = false;

  @state() private _failed = false;
  private _card: LovelaceCardElement | null = null;
  private _configKey = "";
  private _buildSeq = 0;

  protected updated(changed: PropertyValues): void {
    const nextKey = this.cardConfig ? JSON.stringify(this.cardConfig) : "";
    if ((changed.has("cardConfig") && nextKey !== this._configKey) || changed.has("fillHeight")) {
      this._configKey = nextKey;
      void this._mountCard();
      return;
    }
    if (changed.has("hass") && this._card && this.hass) {
      this._card.hass = this.hass;
    }
  }

  private async _mountCard(): Promise<void> {
    const host = this.renderRoot.querySelector(".embed-host");
    if (!host || !this.cardConfig) return;
    const seq = ++this._buildSeq;
    const helpers = await getCardHelpers();
    if (seq !== this._buildSeq) return;
    if (!helpers) {
      this._failed = true;
      return;
    }
    try {
      const el = await Promise.resolve(helpers.createCardElement(this.cardConfig));
      if (seq !== this._buildSeq) return;
      if (this.fillHeight) {
        (el as LovelaceCardElement & { layout?: string }).layout = "grid";
      }
      if (this.hass) el.hass = this.hass;
      host.replaceChildren(el);
      this._card = el;
      this._failed = false;
      if (this.fillHeight) {
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      }
    } catch {
      this._failed = true;
    }
  }

  protected render() {
    return html`
      <div class="embed-host">
        ${this._failed ? html`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
}
