import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { atelierTokens } from "./theme";
import {
  CockpitCardConfig,
  CockpitLayout,
  CockpitView,
  discoverKiaVehicles,
  HomeAssistant,
} from "./types";

const MODEL_QUICK_NAMES = ["EV9", "EV6", "Niro EV", "EV3"] as const;

const VIEW_OPTIONS: Array<{ value: CockpitView; label: string }> = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" },
];

/**
 * Zero-YAML Visual Card Editor for <kia-ev-cockpit-card>.
 * Follows Modern Web Guidance for accessible forms: semantic <form>/<fieldset>/<legend>,
 * explicit <label for>, native radio groups for 2-5 exclusive options, and >=1rem touch inputs.
 */
@customElement("kia-ev-cockpit-editor")
export class KiaEvCockpitEditor extends LitElement {
  static styles = [
    atelierTokens,
    css`
      .ed-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 4px 2px 8px;
        color: var(--kia-text-primary);
      }

      fieldset {
        border: 1px solid var(--kia-border);
        border-radius: 14px;
        padding: 12px;
        margin: 0;
        background: var(--kia-surface-card);
        display: flex;
        flex-direction: column;
        gap: 11px;
      }

      legend {
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 0.10em;
        text-transform: uppercase;
        color: var(--kia-accent-sky);
        padding: 0 6px;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      label.field-lbl {
        font-size: 12px;
        font-weight: 800;
        color: var(--kia-text-primary);
      }

      .hint {
        font-size: 11px;
        color: var(--kia-text-secondary);
      }

      input[type="text"],
      select {
        font: inherit;
        font-size: max(1rem, 1em);
        min-height: 44px;
        padding: 8px 11px;
        border-radius: 10px;
        border: 1px solid var(--kia-border);
        background: var(--kia-inset);
        color: var(--kia-text-primary);
        width: 100%;
      }

      input[type="text"]:focus-visible,
      select:focus-visible {
        outline: 2px solid var(--kia-accent-sky);
        outline-offset: 2px;
      }

      .chip-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .radio-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }

      .radio-pill {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 42px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid var(--kia-border);
        background: var(--kia-inset);
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }

      .radio-pill:has(input:checked) {
        color: var(--kia-accent-sky);
        background: color-mix(in srgb, var(--kia-accent-sky) 14%, transparent);
        border-color: color-mix(in srgb, var(--kia-accent-sky) 48%, transparent);
      }

      .radio-pill input[type="radio"] {
        accent-color: var(--kia-accent-sky);
        margin: 0;
      }

      .hero-preview {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 12px;
        background: var(--kia-inset-alt);
        border: 1px solid var(--kia-border-soft);
      }

      .hero-thumb {
        width: 72px;
        height: 42px;
        object-fit: contain;
        border-radius: 8px;
        background: light-dark(#eceef2, #0b1524);
        flex-shrink: 0;
      }
    `,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: CockpitCardConfig;

  public setConfig(config: CockpitCardConfig): void {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/kia_ev_cockpit/assets/ev9.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      ...config,
      type: config.type || "custom:kia-ev-cockpit-card",
    };
  }

  private _update(patch: Partial<CockpitCardConfig>): void {
    if (!this.config) return;
    const next: CockpitCardConfig = { ...this.config, ...patch };
    this.config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    if (!this.config) return html``;
    const detected = discoverKiaVehicles(this.hass);
    const prefix = this.config.vehicle_prefix || "ev9";
    const name = this.config.vehicle_name || "EV9";
    const hero = this.config.hero_image || "/kia_ev_cockpit/assets/ev9.png";
    const theme = this.config.theme_mode || "Auto";
    const layout: CockpitLayout = this.config.layout || "auto";
    const view: CockpitView = this.config.view || "cockpit";

    return html`
      <form class="ed-form" @submit=${(e: Event) => e.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${detected.length > 0
            ? html`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${detected.map(
                      (v) => html`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${prefix === v.prefix ? "active-sky" : ""}"
                          @click=${() =>
                            this._update({
                              vehicle_prefix: v.prefix,
                              vehicle_name: v.name,
                              hero_image: v.heroImage,
                            })}
                        >
                          <ha-icon icon="mdi:car-electric" style="--mdc-icon-size:14px"></ha-icon>
                          ${v.name} (${v.prefix})
                        </button>
                      `,
                    )}
                  </div>
                </div>
              `
            : nothing}

          <div class="field">
            <label class="field-lbl" for="kia-prefix">Kia UVO Entity Prefix</label>
            <input
              id="kia-prefix"
              name="vehicle_prefix"
              type="text"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="kia-prefix-help"
              .value=${prefix}
              @input=${(e: Event) =>
                this._update({
                  vehicle_prefix: (e.target as HTMLInputElement).value.trim().toLowerCase(),
                })}
            />
            <span id="kia-prefix-help" class="hint">
              Matches <code>sensor.&lt;prefix&gt;_ev_battery_level</code> (for example, <code>ev9</code> or <code>ev6</code>).
            </span>
          </div>

          <div class="field">
            <label class="field-lbl" for="kia-name">Vehicle Display Name</label>
            <div class="kia-grid-4" style="margin-bottom:4px;">
              ${MODEL_QUICK_NAMES.map(
                (m) => html`
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${name === m ? "active-sky" : ""}"
                    style="height:34px;font-size:11px;"
                    @click=${() => this._update({ vehicle_name: m })}
                  >
                    ${m}
                  </button>
                `,
              )}
            </div>
            <input
              id="kia-name"
              name="vehicle_name"
              type="text"
              .value=${name}
              @input=${(e: Event) =>
                this._update({ vehicle_name: (e.target as HTMLInputElement).value })}
            />
          </div>

          <div class="field">
            <label class="field-lbl" for="kia-hero">Custom Hero Image Path</label>
            <input
              id="kia-hero"
              name="hero_image"
              type="text"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="kia-hero-help"
              .value=${hero}
              @input=${(e: Event) =>
                this._update({ hero_image: (e.target as HTMLInputElement).value.trim() })}
            />
            <span id="kia-hero-help" class="hint">
              Transparent PNG hosted in <code>/config/www/...</code> (served at <code>/local/...</code>).
            </span>
            <div class="hero-preview">
              <img class="hero-thumb" src=${hero} alt=${name} />
              <div style="font-size:11px;color:var(--kia-text-secondary);min-width:0;overflow:hidden;text-overflow:ellipsis;">
                Live preview: <strong>${hero || "(none)"}</strong>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Display &amp; Layout</legend>

          <div class="field">
            <label class="field-lbl" for="kia-view">Card View</label>
            <select
              id="kia-view"
              name="view"
              .value=${view}
              @change=${(e: Event) =>
                this._update({ view: (e.target as HTMLSelectElement).value as CockpitView })}
            >
              ${VIEW_OPTIONS.map(
                (opt) => html`<option value=${opt.value} ?selected=${view === opt.value}>${opt.label}</option>`,
              )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Interface Version (Side-by-Side)</span>
            <div class="radio-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));" role="radiogroup" aria-label="Interface Version">
              ${(
                [
                  { id: "4.1", label: "v4.1 Classic" },
                  { id: "4.2", label: "v4.2 Atelier" },
                ] as const
              ).map(
                (v) => html`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="ui_version"
                      value=${v.id}
                      .checked=${(this.config?.ui_version || "4.1") === v.id}
                      @change=${() => this._update({ ui_version: v.id })}
                    />
                    <span>${v.label}</span>
                  </label>
                `,
              )}
            </div>
            <span class="hint">
              Run v4.1 and v4.2 side-by-side on separate dashboards backed by one integration.
            </span>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${(["Auto", "Light", "Dark"] as const).map(
                (mode) => html`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="theme_mode"
                      value=${mode}
                      .checked=${theme === mode}
                      @change=${() => this._update({ theme_mode: mode })}
                    />
                    <span>${mode}</span>
                  </label>
                `,
              )}
            </div>
          </div>

          <div class="field">
            <span class="field-lbl">Responsive Grid Density</span>
            <div class="radio-grid" role="radiogroup" aria-label="Responsive Grid Density">
              ${(
                [
                  { id: "auto", label: "Auto" },
                  { id: "compact", label: "1-Col" },
                  { id: "wide", label: "3-Col" },
                ] as Array<{ id: CockpitLayout; label: string }>
              ).map(
                (l) => html`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="layout"
                      value=${l.id}
                      .checked=${layout === l.id}
                      @change=${() => this._update({ layout: l.id })}
                    />
                    <span>${l.label}</span>
                  </label>
                `,
              )}
            </div>
          </div>
        </fieldset>
      </form>
    `;
  }
}
