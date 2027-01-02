import { css, html, nothing, TemplateResult } from "lit";
import {
  CabinMapState,
  renderCabinThermalMap,
  renderTopDownPerimeterCad,
  SeatThermalState,
} from "./cad-v42";
import {
  bindPress,
  CockpitHelper,
  DepartureSlot,
  fireHaptic,
  formatTime12h,
  requestUndoAction,
  showToast,
} from "./types";

interface CabinCoalesceState {
  draft: CabinMapState | null;
  secondsLeft: number;
  timer?: number;
  statusMsg: string;
}

interface HorizonUiState {
  activeSlot: number;
  draggingMin: number | null;
}

const cabinUiMap = new WeakMap<HTMLElement, CabinCoalesceState>();
const horizonUiMap = new WeakMap<HTMLElement, HorizonUiState>();

function getCabinUi(host: HTMLElement): CabinCoalesceState {
  let st = cabinUiMap.get(host);
  if (!st) {
    st = { draft: null, secondsLeft: 0, statusMsg: "" };
    cabinUiMap.set(host, st);
  }
  return st;
}

function getHorizonUi(host: HTMLElement): HorizonUiState {
  let st = horizonUiMap.get(host);
  if (!st) {
    st = { activeSlot: 0, draggingMin: null };
    horizonUiMap.set(host, st);
  }
  return st;
}

function reqUpdate(host: HTMLElement): void {
  const lh = host as unknown as { requestUpdate?: () => void };
  if (typeof lh.requestUpdate === "function") lh.requestUpdate();
}

export const studiosV42Styles = css`
  @layer components {
    .v42-studio {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 10px 12px 24px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      background: var(--v42-canvas);
      color: var(--v42-ink);
      border-radius: 24px;
    }

    .v42-studio-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }

    .v42-panel {
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      border-radius: 20px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }

    .v42-panel-hdr {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .v42-eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--v42-muted);
    }

    .v42-seg-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }

    .v42-seg-row.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .v42-seg-row.cols-4 {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .v42-chip {
      min-height: 36px;
      padding: 6px 10px;
      border-radius: 12px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink);
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .v42-chip.active-em {
      background: color-mix(in srgb, var(--v42-emerald) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-emerald) 48%, transparent);
      color: var(--v42-emerald);
    }

    .v42-chip.active-sky {
      background: color-mix(in srgb, var(--v42-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-sky) 48%, transparent);
      color: var(--v42-sky);
    }

    .v42-chip.active-warm {
      background: color-mix(in srgb, var(--v42-warm) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-warm) 48%, transparent);
      color: var(--v42-warm);
    }

    .v42-chip.active-amb {
      background: color-mix(in srgb, var(--v42-amber) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-amber) 48%, transparent);
      color: var(--v42-amber);
    }

    /* Modern Web Guidance Brand-Consistent Native Range Slider (separate WebKit & Firefox rules) */
    input.v42-slider {
      --slider-track-size: 6px;
      --slider-thumb-size: 20px;
      --slider-track-color: var(--v42-track);
      --slider-fill-color: var(--v42-emerald);
      --slider-progress: 50%;
      appearance: none;
      -webkit-appearance: none;
      width: 100%;
      height: 36px;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: ew-resize;
    }

    input.v42-slider.warm {
      --slider-fill-color: var(--v42-warm);
    }

    input.v42-slider.sky {
      --slider-fill-color: var(--v42-sky);
    }

    input.v42-slider:focus-visible {
      outline: 2px solid var(--slider-fill-color);
      outline-offset: 4px;
      border-radius: 999px;
    }

    input.v42-slider::-webkit-slider-runnable-track {
      height: var(--slider-track-size);
      border: 0;
      border-radius: 999px;
      background: linear-gradient(
        to right,
        var(--slider-fill-color) var(--slider-progress),
        var(--slider-track-color) var(--slider-progress)
      );
    }

    input.v42-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: var(--slider-thumb-size);
      height: var(--slider-thumb-size);
      margin-top: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--slider-fill-color);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }

    input.v42-slider::-moz-range-track {
      height: var(--slider-track-size);
      border: 0;
      border-radius: 999px;
      background: var(--slider-track-color);
    }

    input.v42-slider::-moz-range-progress {
      height: var(--slider-track-size);
      border-radius: 999px;
      background: var(--slider-fill-color);
    }

    input.v42-slider::-moz-range-thumb {
      width: var(--slider-thumb-size);
      height: var(--slider-thumb-size);
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--slider-fill-color);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }

    /* 2.5s Coalesced Auto-Send Bar */
    .v42-coalesce {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 16px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      font-size: 12px;
    }

    .v42-coalesce.armed {
      border-color: color-mix(in srgb, var(--v42-emerald) 45%, transparent);
      background: color-mix(in srgb, var(--v42-emerald) 9%, var(--v42-surface));
    }

    .v42-btn-primary {
      padding: 7px 12px;
      border-radius: 10px;
      background: var(--v42-emerald);
      color: #091016;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }

    .v42-btn-ghost {
      padding: 7px 11px;
      border-radius: 10px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink2);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    /* 24h Horizon Visual Track */
    .v42-horizon-bar {
      position: relative;
      height: 50px;
      border-radius: 14px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      overflow: hidden;
    }

    .v42-offpeak-band {
      position: absolute;
      top: 0;
      bottom: 0;
      background: color-mix(in srgb, var(--v42-sky) 13%, transparent);
      border-left: 1px dashed color-mix(in srgb, var(--v42-sky) 46%, transparent);
      border-right: 1px dashed color-mix(in srgb, var(--v42-sky) 46%, transparent);
    }

    .v42-h-charge {
      position: absolute;
      bottom: 7px;
      height: 12px;
      border-radius: 999px;
      background: var(--v42-emerald);
      transition: left 140ms ease, width 140ms ease;
    }

    .v42-h-pre {
      position: absolute;
      bottom: 7px;
      height: 12px;
      border-radius: 999px;
      background: var(--v42-warm);
      transition: left 140ms ease, width 140ms ease;
    }

    .v42-h-needle {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--v42-ink);
      transition: left 140ms ease;
    }

    /* Hairline Settings Rows (No double-boxed clipped inputs!) */
    .v42-kv-list {
      display: flex;
      flex-direction: column;
    }

    .v42-kv-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 12px 0;
      border-top: 1px solid var(--v42-hairline);
    }

    .v42-kv-row:first-child {
      border-top: none;
      padding-top: 2px;
    }

    .v42-kv-row.inline {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .v42-kv-lbl {
      font-size: 13px;
      font-weight: 600;
      color: var(--v42-ink);
    }

    .v42-kv-sub {
      font-size: 11.5px;
      color: var(--v42-muted);
      line-height: 1.35;
    }

    select.v42-select,
    input.v42-input {
      width: 100%;
      min-height: 40px;
      padding: 8px 11px;
      border-radius: 11px;
      border: 1px solid var(--v42-hairline-strong);
      background: var(--v42-inset);
      color: var(--v42-ink);
      font-size: 13px;
      font-weight: 500;
    }

    details.v42-drawer {
      border-top: 1px solid var(--v42-hairline);
      padding-top: 10px;
    }

    details.v42-drawer summary {
      font-size: 12.5px;
      font-weight: 600;
      color: var(--v42-ink2);
      cursor: pointer;
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    details.v42-drawer summary::-webkit-details-marker {
      display: none;
    }

    /* 3-Color Charge Mix Bar */
    .v42-mix-bar {
      display: flex;
      height: 12px;
      border-radius: 999px;
      overflow: hidden;
      background: var(--v42-track);
      gap: 2px;
    }

    .v42-metric-strip {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      padding-top: 6px;
      border-top: 1px solid var(--v42-hairline);
      font-variant-numeric: tabular-nums;
    }

    @container (min-width: 820px) {
      .v42-studio-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
      }
      .v42-span-2 {
        grid-column: 1 / -1;
      }
    }
  }
`;

function sliderPct(val: number, min: number, max: number): string {
  if (max <= min) return "0%";
  const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
  return `${pct.toFixed(1)}%`;
}

function readLiveCabinState(h: CockpitHelper): CabinMapState {
  const p = h.prefix;
  const seat = (slug: string): SeatThermalState => {
    const v = h.str(`select.${p}_seat_${slug}_with_climate`, "Off");
    if (v.includes("Heat")) return "High Heat";
    if (v.includes("Cool")) return "High Cool";
    return "Off";
  };
  const wh = h.str(`select.${p}_steering_wheel_heat_with_climate`, "Off");
  return {
    temp: Math.round(h.targetTemp),
    wheel: wh !== "Off" && wh !== "unknown" && wh !== "",
    frontDefrost: h.isOn(`switch.${p}_front_defrost_with_climate`),
    rearDefrost: h.isOn(`switch.${p}_rear_defrost_with_climate`),
    driver: seat("driver"),
    pass: seat("passenger"),
    rl: seat("left_rear"),
    rr: seat("right_rear"),
  };
}

function describeCabinDraft(d: CabinMapState, unit: string): string {
  const parts: string[] = [`${d.temp}${unit}`];
  if (d.driver !== "Off") parts.push(`Driver ${d.driver.includes("Heat") ? "Heat" : "Cool"}`);
  if (d.pass !== "Off") parts.push(`Pass ${d.pass.includes("Heat") ? "Heat" : "Cool"}`);
  if (d.rl !== "Off") parts.push(`RL ${d.rl.includes("Heat") ? "Heat" : "Cool"}`);
  if (d.rr !== "Off") parts.push(`RR ${d.rr.includes("Heat") ? "Heat" : "Cool"}`);
  if (d.wheel) parts.push("Wheel");
  if (d.frontDefrost) parts.push("Front Glass");
  if (d.rearDefrost) parts.push("Rear + Mir");
  return parts.join(" · ");
}

async function dispatchCabinDraft(h: CockpitHelper, d: CabinMapState): Promise<void> {
  const p = h.prefix;
  await h.setEntityValue("number", "target_temp", d.temp, `input_number.${p}_target_temp`);
  if (h.hybridAvailable) {
    const writes: Array<Promise<void>> = [];
    const setSel = (eid: string, option: string) => {
      if (h.has(eid)) {
        writes.push(h.hass.callService("select", "select_option", { entity_id: eid, option }));
      }
    };
    const setSw = (eid: string, on: boolean) => {
      if (h.has(eid)) {
        writes.push(h.hass.callService("switch", on ? "turn_on" : "turn_off", { entity_id: eid }));
      }
    };
    setSel(`select.${p}_seat_driver_with_climate`, d.driver);
    setSel(`select.${p}_seat_passenger_with_climate`, d.pass);
    setSel(`select.${p}_seat_left_rear_with_climate`, d.rl);
    setSel(`select.${p}_seat_right_rear_with_climate`, d.rr);
    setSel(`select.${p}_steering_wheel_heat_with_climate`, d.wheel ? "High" : "Off");
    setSw(`switch.${p}_front_defrost_with_climate`, d.frontDefrost);
    setSw(`switch.${p}_rear_defrost_with_climate`, d.rearDefrost);
    await Promise.allSettled(writes);
  }
  await h.callCockpit("hybrid_climate_start");
}

/* ============================================================================
 * 1. CLIMATE STUDIO v4.2 — Thermal Ruler, Cabin Map, 2.5s Coalesce, Cabin Modes
 * ========================================================================== */
export function renderClimateStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const isC = !h.isFahrenheit;
  const minT = isC ? 17 : 62;
  const maxT = isC ? 28 : 82;
  const unit = h.tempUnit;
  const hvacOn = h.isOn(`binary_sensor.${h.prefix}_hvac`);
  const cui = getCabinUi(host);
  const draft = cui.draft ?? readLiveCabinState(h);

  const scheduleCoalesce = (nextDraft: CabinMapState) => {
    cui.draft = nextDraft;
    cui.secondsLeft = 2.5;
    cui.statusMsg = "";
    if (cui.timer !== undefined) window.clearInterval(cui.timer);
    cui.timer = window.setInterval(() => {
      cui.secondsLeft = Math.max(0, Number((cui.secondsLeft - 0.1).toFixed(1)));
      if (cui.secondsLeft <= 0) {
        if (cui.timer !== undefined) window.clearInterval(cui.timer);
        cui.timer = undefined;
        const payload = cui.draft;
        cui.draft = null;
        cui.statusMsg = "Sent 1 batched command ✓";
        if (payload) {
          void dispatchCabinDraft(h, payload);
          showToast(host, `Climate dispatched (${describeCabinDraft(payload, unit)})`, "success");
        }
      }
      reqUpdate(host);
    }, 100);
    reqUpdate(host);
  };

  const applyScene = (scene: "winter" | "summer") => {
    const next: CabinMapState =
      scene === "winter"
        ? {
            temp: isC ? 23 : 74,
            wheel: true,
            frontDefrost: true,
            rearDefrost: true,
            driver: "High Heat",
            pass: "Off",
            rl: "Off",
            rr: "Off",
          }
        : {
            temp: isC ? 20 : 66,
            wheel: false,
            frontDefrost: false,
            rearDefrost: false,
            driver: "High Cool",
            pass: "High Cool",
            rl: "Off",
            rr: "Off",
          };
    scheduleCoalesce(next);
  };

  const winterBind = bindPress(
    host,
    () => applyScene("winter"),
    () => {
      void h.callCockpit("save_comfort_preset", { preset: "winter" });
      showToast(host, "Saved current cabin setup to Winter Scene", "success");
    },
    "light",
  );

  const summerBind = bindPress(
    host,
    () => applyScene("summer"),
    () => {
      void h.callCockpit("save_comfort_preset", { preset: "summer" });
      showToast(host, "Saved current cabin setup to Summer Scene", "success");
    },
    "light",
  );

  const tempColor = draft.temp >= (isC ? 22 : 72) ? "var(--v42-warm)" : draft.temp <= (isC ? 19 : 67) ? "var(--v42-sky)" : "var(--v42-ink)";

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Precision Hairline Thermal Ruler + 2 Tactile Scene Chips + Cabin Modes -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Target Temperature</span>
            <span style="font-size:30px;font-weight:600;font-variant-numeric:tabular-nums;color:${tempColor};">
              ${draft.temp}${unit}
            </span>
          </div>

          <input
            type="range"
            class="v42-slider warm"
            min=${minT}
            max=${maxT}
            step="1"
            aria-label="Cabin target temperature"
            aria-valuetext="${draft.temp} degrees"
            .value=${String(draft.temp)}
            style="--slider-progress:${sliderPct(draft.temp, minT, maxT)};"
            @input=${(e: Event) => {
              const t = Number((e.target as HTMLInputElement).value);
              scheduleCoalesce({ ...draft, temp: t });
            }}
          />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
            <span>${minT}° Cool</span>
            <span>${Math.round((minT + maxT) / 2)}°</span>
            <span>${maxT}° Warm</span>
          </div>

          <div class="v42-seg-row cols-2" style="margin-top:4px;">
            <button
              type="button"
              class="v42-chip"
              @pointerdown=${winterBind.onPointerDown}
              @pointermove=${winterBind.onPointerMove}
              @pointerup=${winterBind.onPointerUp}
              @pointercancel=${winterBind.onPointerCancel}
              @click=${winterBind.onClick}
              @contextmenu=${winterBind.onContextMenu}
            >
              ❄ Winter Scene
            </button>
            <button
              type="button"
              class="v42-chip"
              @pointerdown=${summerBind.onPointerDown}
              @pointermove=${summerBind.onPointerMove}
              @pointerup=${summerBind.onPointerUp}
              @pointercancel=${summerBind.onPointerCancel}
              @click=${summerBind.onClick}
              @contextmenu=${summerBind.onContextMenu}
            >
              ☀ Summer Scene
            </button>
          </div>
          <div style="font-size:11px;color:var(--v42-muted);">
            Tap to apply &amp; auto-send · Long-press a scene chip to save current layout
          </div>

          <!-- Cabin Mode Chips: Standard · Pet / Keep · Camp / V2L -->
          <div style="padding-top:10px;border-top:1px solid var(--v42-hairline);display:flex;flex-direction:column;gap:8px;">
            <div class="v42-panel-hdr">
              <span class="v42-eyebrow">Cabin Mode</span>
              ${hvacOn
                ? html`
                    <button
                      type="button"
                      class="v42-btn-ghost"
                      style="padding:4px 10px;font-size:11.5px;"
                      @click=${() => {
                        requestUndoAction(host, {
                          label: "Stopping cabin climate…",
                          delayMs: 2000,
                          onExecute: () => void h.callCockpit("hybrid_climate_stop"),
                        });
                      }}
                    >
                      Stop Climate
                    </button>
                  `
                : nothing}
            </div>
            <div class="v42-seg-row">
              ${(["Standard", "Pet / Keep", "Camp / V2L"] as const).map(
                (m) => html`
                  <button
                    type="button"
                    class="v42-chip ${h.cabinMode === m ? (m === "Pet / Keep" ? "active-warm" : m === "Camp / V2L" ? "active-em" : "active-sky") : ""}"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("set_cabin_mode", { mode: m });
                    }}
                  >
                    ${m}
                  </button>
                `,
              )}
            </div>
            ${h.cabinMode === "Pet / Keep"
              ? html`<div style="font-size:11.5px;color:var(--v42-warm);">Auto-renews Kia remote climate every 9 min until stopped.</div>`
              : h.cabinMode === "Camp / V2L"
                ? html`<div style="font-size:11.5px;color:var(--v42-emerald);">Monitoring Power Outlet reserve floor (${h.v2l.limit_pct}%).</div>`
                : nothing}
          </div>
        </div>

        <!-- Tactile Top-Down Cabin Thermal Map + 2.5s Coalesced Auto-Send Bar -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Tap seats, wheel, or glass directly</span>
            <button
              type="button"
              style="font-size:12px;font-weight:600;color:var(--v42-sky);cursor:pointer;"
              @click=${() => {
                if (cui.timer !== undefined) window.clearInterval(cui.timer);
                cui.timer = undefined;
                cui.secondsLeft = 0;
                cui.draft = {
                  temp: draft.temp,
                  wheel: false,
                  frontDefrost: false,
                  rearDefrost: false,
                  driver: "Off",
                  pass: "Off",
                  rl: "Off",
                  rr: "Off",
                };
                cui.statusMsg = "Cleared all seat & glass presets";
                reqUpdate(host);
              }}
            >
              Clear
            </button>
          </div>

          ${renderCabinThermalMap(host, draft, (patch) => {
            scheduleCoalesce({ ...draft, ...patch });
          })}

          <!-- Live 2.5s Coalesced Auto-Send Bar -->
          <div class="v42-coalesce ${cui.secondsLeft > 0 ? "armed" : ""}" role="status" aria-live="polite">
            <div style="min-width:0;">
              <div style="font-weight:700;color:var(--v42-ink);">
                ${cui.secondsLeft > 0
                  ? `Sending in ${cui.secondsLeft.toFixed(1)}s…`
                  : cui.statusMsg || (hvacOn ? "Cabin Active" : "Cabin Standby")}
              </div>
              <div style="color:var(--v42-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${cui.secondsLeft > 0
                  ? describeCabinDraft(draft, unit)
                  : "Tap any seat, wheel, or scene to auto-batch & send in 1 call"}
              </div>
            </div>
            ${cui.secondsLeft > 0
              ? html`
                  <div style="display:flex;gap:6px;flex-shrink:0;">
                    <button
                      type="button"
                      class="v42-btn-primary"
                      @click=${() => {
                        if (cui.timer !== undefined) window.clearInterval(cui.timer);
                        cui.timer = undefined;
                        cui.secondsLeft = 0;
                        const payload = cui.draft;
                        cui.draft = null;
                        cui.statusMsg = "Sent immediately ✓";
                        if (payload) void dispatchCabinDraft(h, payload);
                        reqUpdate(host);
                      }}
                    >
                      Send Now
                    </button>
                    <button
                      type="button"
                      class="v42-btn-ghost"
                      @click=${() => {
                        if (cui.timer !== undefined) window.clearInterval(cui.timer);
                        cui.timer = undefined;
                        cui.secondsLeft = 0;
                        cui.draft = null;
                        cui.statusMsg = "Cancelled — nothing sent";
                        reqUpdate(host);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                `
              : nothing}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 2. CHARGING STUDIO v4.2 — Scrubbers, Zero-Wake EVSE Amp Rail, Auto Smart Charge
 * ========================================================================== */
export function renderChargingStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const acLim = Math.max(50, Math.min(100, Math.round(h.num(`number.${p}_ac_charging_limit`, 80))));
  const dcLim = Math.max(50, Math.min(100, Math.round(h.num(`number.${p}_dc_charging_limit`, 100))));
  const chg = h.charging;
  const caps = h.capabilities;
  const ampEid = h.evseCustomEntities.amp;
  const ampSt = ampEid ? h.raw(ampEid) : undefined;
  const ampVal = ampEid ? Math.round(h.num(ampEid, 32)) : 32;
  const ampMin = Number(ampSt?.attributes?.min ?? 6);
  const ampMax = Number(ampSt?.attributes?.max ?? 48);
  const curLvl = h.liveChargingCurrent || h.cockpitStr("select", "ac_current_level", "100%");
  const v2l = h.v2l;

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Charge Limits & Just Tonight -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">${h.humanMode ? "Charging Limits" : "AC / DC Charge Limits"}</span>
            <button
              type="button"
              class="v42-btn-primary"
              style="${chg ? "background:var(--v42-amber);color:#141210;" : ""}"
              @click=${() => {
                fireHaptic(host, "medium");
                if (!chg) {
                  void h.callCockpit("safe_action", {
                    target_action: "switch.turn_on",
                    target_entity: `switch.${p}_ev_charging`,
                  });
                } else {
                  requestUndoAction(host, {
                    label: "Stopping charging…",
                    delayMs: 2000,
                    onExecute: () =>
                      void h.callCockpit("safe_action", {
                        target_action: "switch.turn_off",
                        target_entity: `switch.${p}_ev_charging`,
                      }),
                  });
                }
              }}
            >
              ${chg ? "Stop Charging" : "Start Charging"}
            </button>
          </div>

          <div class="v42-kv-row">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
              <span>${h.humanMode ? "Daily Home Limit" : "AC Limit"}</span>
              <span style="color:var(--v42-emerald);font-variant-numeric:tabular-nums;">${acLim}%</span>
            </div>
            <input
              type="range"
              class="v42-slider"
              min="50"
              max="100"
              step="10"
              aria-label="Daily Home Charge Limit"
              .value=${String(acLim)}
              style="--slider-progress:${sliderPct(acLim, 50, 100)};"
              @change=${(e: Event) => {
                const v = Number((e.target as HTMLInputElement).value);
                void h.callCockpit("set_charge_limit", { limit_pct: v, mode: "ac", just_tonight: false });
              }}
            />
          </div>

          <div class="v42-kv-row">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
              <span>${h.humanMode ? "Road-Trip Fast Charger Limit" : "DCFC Limit"}</span>
              <span style="color:var(--v42-sky);font-variant-numeric:tabular-nums;">${dcLim}%</span>
            </div>
            <input
              type="range"
              class="v42-slider sky"
              min="50"
              max="100"
              step="10"
              aria-label="Fast Charger Limit"
              .value=${String(dcLim)}
              style="--slider-progress:${sliderPct(dcLim, 50, 100)};"
              @change=${(e: Event) => {
                const v = Number((e.target as HTMLInputElement).value);
                void h.callCockpit("set_charge_limit", { limit_pct: v, mode: "dc", just_tonight: false });
              }}
            />
          </div>

          <div class="v42-kv-row inline">
            <div>
              <div class="v42-kv-lbl">100% Tonight Only</div>
              <div class="v42-kv-sub">Auto-restores daily limit (${h.oneShotSavedLimit}%) after this charge</div>
            </div>
            <button
              type="button"
              role="switch"
              class="v42-switch"
              aria-checked=${String(h.oneShot100)}
              aria-label="Toggle 100% Tonight Only"
              @click=${() => {
                fireHaptic(host, "medium");
                void h.callCockpit("toggle_one_shot_100");
              }}
            ></button>
          </div>
        </div>

        <!-- Zero-Wake Local Home Charger Amp Rail + Smart Charging -->
        <div class="v42-panel">
          ${ampSt
            ? html`
                <div class="v42-panel-hdr">
                  <span class="v42-eyebrow">
                    ${h.humanMode ? "Home Charger Speed (Zero Wake)" : "Local EVSE Amp Rail"}
                  </span>
                  <span style="font-size:13px;font-weight:700;color:var(--v42-emerald);font-variant-numeric:tabular-nums;">
                    ${ampVal}A · ${((ampVal * 240) / 1000).toFixed(1)} kW
                  </span>
                </div>
                <input
                  type="range"
                  class="v42-slider"
                  min=${ampMin}
                  max=${ampMax}
                  step="1"
                  aria-label="Local wallbox amperage"
                  .value=${String(ampVal)}
                  style="--slider-progress:${sliderPct(ampVal, ampMin, ampMax)};"
                  @change=${(e: Event) => {
                    const amps = Number((e.target as HTMLInputElement).value);
                    fireHaptic(host, "light");
                    void h.callCockpit("set_evse_amps", { amps });
                  }}
                />
                <div style="font-size:11.5px;color:var(--v42-muted);">
                  ${h.smartCharge.mode === "Solar Surplus"
                    ? "Solar Auto-Tracking active — adjusts amps locally with zero 12V wakes."
                    : "Writes directly to your wallbox in <100ms with zero Kia Connect wakes."}
                </div>
              `
            : nothing}

          <div class="v42-panel-hdr" style="${ampSt ? "padding-top:10px;border-top:1px solid var(--v42-hairline);" : ""}">
            <span class="v42-eyebrow">${h.humanMode ? "Smart Rate & Solar Charging" : "Smart Charging Engine"}</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-sky);">${h.smartCharge.status}</span>
          </div>
          <div class="v42-seg-row cols-2">
            ${(["Off", "Off-Peak Window", "Dynamic Tariff", "Solar Surplus"] as const).map(
              (mode) => html`
                <button
                  type="button"
                  class="v42-chip ${h.smartCharge.mode === mode ? "active-em" : ""}"
                  @click=${() => {
                    fireHaptic(host, "selection");
                    void h.callCockpit("update_config", { smart_charge_mode: mode });
                  }}
                >
                  ${mode}
                </button>
              `,
            )}
          </div>
          <div style="font-size:11.5px;color:var(--v42-muted);">
            Auto-evaluates live whenever rate, solar surplus, or plug status changes.
          </div>

          ${caps.charging_current
            ? html`
                <div class="v42-kv-row">
                  <div class="v42-kv-lbl">Vehicle AC Current Throttle</div>
                  <div class="v42-seg-row">
                    ${(["60%", "90%", "100%"] as const).map(
                      (lvl) => html`
                        <button
                          type="button"
                          class="v42-chip ${curLvl === lvl ? "active-sky" : ""}"
                          @click=${() => void h.callCockpit("set_charge_current", { level: lvl })}
                        >
                          ${lvl}
                        </button>
                      `,
                    )}
                  </div>
                </div>
              `
            : nothing}

          ${v2l.available
            ? html`
                <div class="v42-kv-row">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
                    <span>${h.humanMode ? "Power Outlet Reserve" : "V2L Discharge Floor"}</span>
                    <span style="color:var(--v42-amber);font-variant-numeric:tabular-nums;">${v2l.limit_pct}%</span>
                  </div>
                  <input
                    type="range"
                    class="v42-slider warm"
                    min="20"
                    max="80"
                    step="5"
                    aria-label="Power Outlet Reserve Floor"
                    .value=${String(v2l.limit_pct)}
                    style="--slider-progress:${sliderPct(v2l.limit_pct, 20, 80)};"
                    @change=${(e: Event) => {
                      void h.callCockpit("set_v2l_limit", { limit_pct: Number((e.target as HTMLInputElement).value) });
                    }}
                  />
                </div>
              `
            : nothing}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 3. DEPARTURE STUDIO v4.2 — Leave in X Min + 24h Visual Horizon (All 3 Slots)
 * ========================================================================== */
function hhmmToMinFrom10pm(hhmm: string): number {
  const parts = (hhmm || "07:30").split(":");
  const h = Number(parts[0]) || 0;
  const m = Number(parts[1]) || 0;
  const dayMin = h * 60 + m;
  // 10:00 PM = 22*60 = 1320 -> 0; 10:00 AM = 600 -> 720
  const rel = (dayMin - 22 * 60 + 1440) % 1440;
  return Math.max(180, Math.min(720, rel));
}

function minFrom10pmToHHMMSS(mins: number): string {
  const total = (22 * 60 + mins) % 1440;
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}:00`;
}

export function renderDepartureStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const depEnabled = h.cockpitOn("switch", "departure_enabled", `input_boolean.${p}_departure_enabled`);
  const slots: DepartureSlot[] =
    h.departureSlots.length >= 3
      ? h.departureSlots.slice(0, 3)
      : [
          { id: "commute", name: "Commute", enabled: true, time: "07:30:00", days: [0, 1, 2, 3, 4] },
          { id: "alternate", name: "Alternate", enabled: false, time: "08:30:00", days: [0, 1, 2, 3, 4] },
          { id: "weekend", name: "Weekend", enabled: false, time: "09:30:00", days: [5, 6] },
        ];

  const hui = getHorizonUi(host);
  const idx = Math.max(0, Math.min(slots.length - 1, hui.activeSlot));
  const curSlot = slots[idx];
  const readyMin = hui.draggingMin !== null ? hui.draggingMin : hhmmToMinFrom10pm(curSlot.time);

  // Off-peak window coordinates on 10 PM (0) -> 10 AM (720) scale
  const opStart = hhmmToMinFrom10pm(h.cockpitStr("time", "off_peak_start", "00:00:00"));
  const opEnd = Math.max(opStart + 60, hhmmToMinFrom10pm(h.cockpitStr("time", "off_peak_end", "06:00:00")));

  // Proportional charge duration from actual battery deficit + home charger kW
  const soc = h.num(`sensor.${p}_ev_battery_level`, 70);
  const lim = h.num(`number.${p}_ac_charging_limit`, 80);
  const kw = Math.max(1.4, h.cockpitNum("number", "home_charge_kw", 9.6));
  const needKwh = Math.max(6, ((Math.max(0, lim - soc) || 18) / 100) * h.batteryKwh);
  const chgDur = Math.max(30, Math.min(240, Math.round((needKwh / kw) * 60)));
  const preLead = Math.max(10, Math.min(45, Math.round(h.cockpitNum("number", "departure_lead", 15))));
  const buf = Math.max(5, Math.min(60, Math.round(h.cockpitNum("number", "departure_buffer", 15))));

  const latestEnd = Math.min(readyMin - buf, opEnd);
  const chgEnd = readyMin <= opEnd + buf ? readyMin - buf : latestEnd;
  const chgStart = Math.max(0, chgEnd - chgDur);
  const preStart = Math.max(0, readyMin - preLead);
  const fitsOffPeak = chgStart >= opStart && chgEnd <= opEnd;

  const readyStr = formatTime12h(minFrom10pmToHHMMSS(readyMin));
  const chgStartStr = formatTime12h(minFrom10pmToHHMMSS(chgStart));
  const chgEndStr = formatTime12h(minFrom10pmToHHMMSS(chgEnd));
  const preStartStr = formatTime12h(minFrom10pmToHHMMSS(preStart));

  const saveSlots = (updated: DepartureSlot[]) => {
    void h.callCockpit("update_config", { departure_slots: updated });
  };

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- 1-Tap Spontaneous "Leave in X Min" Card -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Spontaneous Trip?</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-sky);">
              ${h.adhocLeaveMinutes > 0 ? `Armed: Ready in ${h.adhocLeaveMinutes}m ✓` : "Warm + top off now"}
            </span>
          </div>
          <div class="v42-seg-row">
            ${([15, 30, 45] as const).map(
              (m) => html`
                <button
                  type="button"
                  class="v42-chip ${h.adhocLeaveMinutes === m ? "active-sky" : ""}"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("leave_in_minutes", { minutes: m });
                    showToast(host, `Armed spontaneous prep: ready in ${m} min`, "success");
                  }}
                >
                  Leave in ${m}m
                </button>
              `,
            )}
          </div>
          ${h.adhocLeaveMinutes > 0
            ? html`
                <button
                  type="button"
                  class="v42-btn-ghost"
                  @click=${() => void h.callCockpit("leave_in_minutes", { minutes: 0 })}
                >
                  Cancel Spontaneous Prep
                </button>
              `
            : nothing}

          <div class="v42-kv-row inline" style="margin-top:4px;">
            <div>
              <div class="v42-kv-lbl">Automated Departure Planner</div>
              <div class="v42-kv-sub">Coordinates charging &amp; cabin warmth across all 3 slots</div>
            </div>
            <button
              type="button"
              role="switch"
              class="v42-switch"
              aria-checked=${String(depEnabled)}
              aria-label="Departure Planner Enabled"
              @click=${() => {
                fireHaptic(host, "medium");
                void h.setEntityValue("switch", "departure_enabled", !depEnabled, `input_boolean.${p}_departure_enabled`);
              }}
            ></button>
          </div>
        </div>

        <!-- Visual 24-Hour Horizon Departure Timeline (All 3 Slots Editable!) -->
        <div class="v42-panel">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;">
            <div>
              <div class="v42-eyebrow">${curSlot.name}</div>
              <div style="font-size:30px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:2px;">
                ${readyStr}
              </div>
            </div>
            <div style="text-align:right;font-size:12px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
              <div>Charge: <strong style="color:var(--v42-emerald);">${chgStartStr}</strong></div>
              <div>Warm Cabin: <strong style="color:var(--v42-warm);">${preStartStr}</strong></div>
            </div>
          </div>

          <!-- Horizon Track (10 PM = 0% .. 10 AM = 100%) -->
          <div class="v42-horizon-bar">
            <div
              class="v42-offpeak-band"
              style="left:${(opStart / 720) * 100}%;width:${Math.max(5, ((opEnd - opStart) / 720) * 100)}%;"
            >
              <span style="position:absolute;top:4px;left:6px;font-size:11px;font-weight:600;color:var(--v42-sky);">
                Off-Peak
              </span>
            </div>
            <div
              class="v42-h-charge"
              style="left:${(chgStart / 720) * 100}%;width:${Math.max(3, ((chgEnd - chgStart) / 720) * 100)}%;"
            ></div>
            <div
              class="v42-h-pre"
              style="left:${(preStart / 720) * 100}%;width:${Math.max(2, (preLead / 720) * 100)}%;"
            ></div>
            <div class="v42-h-needle" style="left:${(readyMin / 720) * 100}%;"></div>
          </div>

          <!-- 1:1 Aligned Native Range Scrubber -->
          <input
            type="range"
            class="v42-slider"
            min="0"
            max="720"
            step="15"
            aria-label="Drag Ready By departure time"
            aria-valuetext=${readyStr}
            .value=${String(readyMin)}
            style="--slider-progress:${sliderPct(readyMin, 0, 720)};"
            @input=${(e: Event) => {
              const v = Math.max(180, Number((e.target as HTMLInputElement).value));
              (e.target as HTMLInputElement).value = String(v);
              hui.draggingMin = v;
              reqUpdate(host);
            }}
            @change=${(e: Event) => {
              const v = Math.max(180, Number((e.target as HTMLInputElement).value));
              hui.draggingMin = null;
              const nextSlots = slots.map((s, i) => (i === idx ? { ...s, time: minFrom10pmToHHMMSS(v), enabled: true } : s));
              saveSlots(nextSlots);
              showToast(host, `${curSlot.name} set to ${formatTime12h(minFrom10pmToHHMMSS(v))}`, "success");
              reqUpdate(host);
            }}
          />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;margin-top:-8px;">
            <span>10 PM</span><span>1 AM</span><span>4 AM</span><span>7 AM</span><span>10 AM</span>
          </div>

          <div style="padding:10px 12px;border-radius:12px;background:var(--v42-inset);font-size:12px;color:var(--v42-ink2);line-height:1.4;">
            ${fitsOffPeak
              ? `100% of your +${needKwh.toFixed(1)} kWh charge fits inside Off-Peak (${chgStartStr}–${chgEndStr}), then cabin warms at ${preStartStr}.`
              : `Early departure: charging starts at ${chgStartStr} so you still leave at ${lim}% by ${readyStr}.`}
          </div>

          <!-- Uniform 3-Slot Selector -->
          <div class="v42-seg-row" style="padding-top:8px;border-top:1px solid var(--v42-hairline);">
            ${slots.map(
              (s, i) => html`
                <button
                  type="button"
                  class="v42-chip ${idx === i ? "active-em" : ""}"
                  @click=${() => {
                    hui.activeSlot = i;
                    hui.draggingMin = null;
                    reqUpdate(host);
                  }}
                >
                  <div>${s.name}</div>
                  <div style="font-size:11px;opacity:0.78;font-weight:500;">${formatTime12h(s.time)}</div>
                </button>
              `,
            )}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 4. DIAGNOSTICS STUDIO v4.2 — Top-Down CAD Perimeter & Calm 12V Verdict
 * ========================================================================== */
export function renderDiagnosticsStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const health12v = h.health12v;
  const auxPct = Math.round(h.num(`sensor.${p}_car_battery_level`, 85));
  const odo = Math.round(h.num(`sensor.${p}_odometer`, 0));
  const dtcCount = Math.round(h.num(`sensor.${p}_dtc_count`, 0));
  const isOk = health12v.status === "Healthy";
  const verdictCol = isOk ? "var(--v42-emerald)" : health12v.status === "Watch" ? "var(--v42-amber)" : "var(--v42-danger)";
  const verdictText = isOk
    ? `All Good · ${auxPct}% Healthy`
    : health12v.status === "Watch"
      ? `Keeping an Eye on 12V · ${auxPct}%`
      : `12V Attention Recommended · ${auxPct}%`;
  const verdictSub = isOk
    ? "Normal background maintenance — no action needed."
    : `Detected ${health12v.topups_today} HV top-up cycle(s) today while parked.`;

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Top-Down Orthographic CAD Perimeter & TPMS Schematic -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Perimeter &amp; Tires</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-muted);">
              ${odo > 0 ? `${odo.toLocaleString()} ${h.distUnit}` : h.liveVehicleName}
            </span>
          </div>
          ${renderTopDownPerimeterCad(host, h)}
        </div>

        <!-- Calm 12V Battery Health Verdict + Collapsible ICCU / Wake Guard Drawer -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">12V Battery &amp; Health</span>
            <span style="font-size:12px;font-weight:700;color:${dtcCount > 0 ? "var(--v42-danger)" : "var(--v42-emerald)"};">
              ${h.humanMode
                ? dtcCount > 0
                  ? `Car Alerts: ${dtcCount}`
                  : "Car Alerts: None"
                : `DTC Codes: ${dtcCount}`}
            </span>
          </div>

          <div style="display:flex;align-items:flex-start;gap:10px;padding:12px;border-radius:14px;background:var(--v42-inset);">
            <span style="width:10px;height:10px;border-radius:999px;background:${verdictCol};margin-top:4px;flex-shrink:0;"></span>
            <div>
              <div style="font-size:14px;font-weight:700;color:var(--v42-ink);">${verdictText}</div>
              <div style="font-size:12px;color:var(--v42-muted);margin-top:2px;">${verdictSub}</div>
            </div>
          </div>

          <details class="v42-drawer">
            <summary>
              <span>Technical Details (ICCU &amp; API Wake Guard)</span>
              <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
            </summary>
            <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;font-size:12px;">
              <div style="display:flex;justify-content:space-between;color:var(--v42-ink2);">
                <span>7-Day HV Top-Up Cycles</span>
                <strong>${health12v.topups_7d} total (${health12v.topups_today} today)</strong>
              </div>
              <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:52px;padding-top:6px;">
                ${(health12v.daily_counts || [0, 0, 0, 0, 0, 0, 0]).slice(-7).map((cnt: number, i: number) => {
                  const hPct = Math.min(100, Math.max(14, cnt * 24));
                  const barCol = cnt >= 4 ? "var(--v42-danger)" : cnt >= 2 ? "var(--v42-amber)" : "var(--v42-emerald)";
                  return html`
                    <div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
                      <div style="width:100%;max-width:20px;height:${hPct}%;border-radius:5px;background:${barCol};"></div>
                      <span style="font-size:10px;color:var(--v42-muted);">${i === 6 ? "Now" : `D-${6 - i}`}</span>
                    </div>
                  `;
                })}
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--v42-ink2);padding-top:6px;border-top:1px solid var(--v42-hairline);">
                <span>Kia Connect API Calls Today</span>
                <strong>${h.apiCallsToday}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--v42-ink2);">
                <span>12V-Safe Wake Guard</span>
                <strong>${h.wakeGuardEnabled ? `On (${Number(h.cockpitMeta.wake_cooldown_sec ?? 180)}s cooldown)` : "Off"}</strong>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 5. ANALYTICS STUDIO v4.2 — Gas Savings Hero & 3-Color Solar/Home/DCFC Mix
 * ========================================================================== */
export function renderAnalyticsStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const cur = h.currency;
  const unit = h.distUnit;
  const eff = Math.max(0.5, h.cockpitNum("sensor", "efficiency", 2.8));
  const monthKwh = h.cockpitNum("sensor", "monthly_kwh", 0);
  const monthCost = h.cockpitNum("sensor", "monthly_cost", 0);
  const weekKwh = Number(h.raw(h.cockpitEntity("sensor", "monthly_kwh") || "")?.attributes?.week_kwh ?? 0);
  const yearKwh = Number(h.raw(h.cockpitEntity("sensor", "monthly_kwh") || "")?.attributes?.year_kwh ?? 0);
  const lastKwh = h.cockpitNum("sensor", "session_kwh", 0);
  const lastCost = h.cockpitNum("sensor", "session_cost", 0);
  const lastRange = Math.round(h.cockpitNum("sensor", "session_range_added", 0));

  const monthDist = monthKwh * eff;
  const gasEquiv = h.iceMpg > 0 ? (monthDist / h.iceMpg) * h.effectiveGasPrice : 0;
  const gasSaved = Math.max(0, gasEquiv - monthCost);
  const mpge = Math.round(eff * 33.7);

  // 3-Color Charge Mix (Free Solar gold · Home Off-Peak emerald · Fast Charge sky)
  const solarKwh = h.lifetimeSolarKwh;
  const homeNet = Math.max(0, h.lifetimeEnergy.home - solarKwh);
  const dcfcKwh = h.lifetimeEnergy.dcfc;
  const mixTot = Math.max(0.1, solarKwh + homeNet + dcfcKwh);
  const solarPct = Math.round((solarKwh / mixTot) * 100);
  const homePct = Math.round((homeNet / mixTot) * 100);
  const dcPct = Math.max(0, 100 - solarPct - homePct);

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Gas Savings Hero & 3-Color Charge Mix -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">30-Day Gas Savings</span>
            <span style="font-size:12px;font-weight:700;color:var(--v42-emerald);">≈ ${mpge} MPGe</span>
          </div>
          <div style="font-size:34px;font-weight:600;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color:var(--v42-emerald);">
            ${cur}${Math.round(gasSaved)} <span style="font-size:15px;font-weight:500;color:var(--v42-ink2);">saved vs. gas</span>
          </div>
          <div style="font-size:12px;color:var(--v42-muted);">
            Based on ${h.iceMpg} MPG baseline @ ${cur}${h.effectiveGasPrice.toFixed(2)}/gal vs. ${cur}${monthCost.toFixed(2)} EV electricity
          </div>

          <div style="padding-top:10px;border-top:1px solid var(--v42-hairline);display:flex;flex-direction:column;gap:8px;">
            <span class="v42-eyebrow">Lifetime Charge Mix</span>
            <div class="v42-mix-bar">
              ${solarPct > 0 ? html`<div style="width:${solarPct}%;background:var(--v42-amber);"></div>` : nothing}
              ${homePct > 0 ? html`<div style="width:${homePct}%;background:var(--v42-emerald);"></div>` : nothing}
              ${dcPct > 0 ? html`<div style="width:${dcPct}%;background:var(--v42-sky);"></div>` : nothing}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:var(--v42-ink2);">
              <span><strong style="color:var(--v42-amber);">●</strong> Solar ${solarPct}%</span>
              <span><strong style="color:var(--v42-emerald);">●</strong> Home AC ${homePct}%</span>
              <span><strong style="color:var(--v42-sky);">●</strong> Fast ${dcPct}%</span>
            </div>
          </div>
        </div>

        <!-- Clean Completed Last Session Receipt & Ledger -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Last Completed Session</span>
            <button
              type="button"
              class="v42-btn-ghost"
              style="padding:4px 10px;font-size:11.5px;"
              @click=${() => {
                void h.callCockpit("export_sessions", { format: "csv" });
                showToast(host, "Requested CSV session export", "info");
              }}
            >
              Export CSV
            </button>
          </div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;font-variant-numeric:tabular-nums;">
            <span style="font-size:28px;font-weight:600;">+${lastKwh.toFixed(1)} kWh</span>
            <span style="font-size:16px;font-weight:600;color:var(--v42-emerald);">${cur}${lastCost.toFixed(2)}</span>
          </div>
          <div style="font-size:12px;color:var(--v42-muted);">
            Added ~${lastRange} ${unit} · Real-world efficiency ${eff.toFixed(2)} ${unit}/kWh
          </div>

          <div class="v42-metric-strip">
            <div>
              <div class="v42-eyebrow">Week</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${weekKwh.toFixed(1)} kWh</div>
            </div>
            <div>
              <div class="v42-eyebrow">Month</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${monthKwh.toFixed(1)} kWh</div>
            </div>
            <div>
              <div class="v42-eyebrow">YTD</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${yearKwh.toFixed(1)} kWh</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 6. LOCATION STUDIO v4.2 — Map + Flash & Horn Relocated Here
 * ========================================================================== */
export function renderLocationStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const tracker = `device_tracker.${p}_location`;
  const lat = Number(h.raw(tracker)?.attributes?.latitude ?? NaN);
  const lon = Number(h.raw(tracker)?.attributes?.longitude ?? NaN);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);
  const caps = h.capabilities;
  const geo = h.geocodedLocation;
  const mapTheme = h.themeMode === "Dark" ? "dark" : h.themeMode === "Light" ? "light" : "auto";
  const mapConfig = {
    type: "map",
    theme_mode: mapTheme,
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: tracker }],
  };

  return html`
    <div class="v42-studio">
      <div class="v42-panel">
        <div class="v42-panel-hdr">
          <div style="min-width:0;">
            <div class="v42-eyebrow">Vehicle Location</div>
            <div style="font-size:16px;font-weight:700;margin-top:2px;">${geo.primaryTitle}</div>
            ${geo.subtitle
              ? html`<div style="font-size:12px;color:var(--v42-muted);margin-top:2px;">${geo.subtitle}</div>`
              : nothing}
          </div>
          <span style="font-size:12px;color:var(--v42-muted);flex-shrink:0;">${h.parkedDuration || "Parked"}</span>
        </div>

        <kia-ha-card-embed
          style="--kia-embed-radius:16px;"
          .hass=${h.hass}
          .cardConfig=${mapConfig}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>

        <!-- Relocated Quick Find Actions (Flash & Horn moved off main cockpit dock) -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;">
          ${hasCoords
            ? html`
                <a
                  href="https://maps.google.com/?q=${lat},${lon}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="v42-chip active-sky"
                  style="display:flex;align-items:center;justify-content:center;text-decoration:none;"
                >
                  Navigate
                </a>
              `
            : nothing}
          <button
            type="button"
            class="v42-chip"
            @click=${() => {
              fireHaptic(host, "light");
              void h.callCockpit("refresh_vehicle", { force: false });
              showToast(host, "Refreshing vehicle GPS…", "info");
            }}
          >
            Refresh GPS
          </button>
          ${caps.hazard_lights
            ? html`
                <button
                  type="button"
                  class="v42-chip"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("safe_action", {
                      target_action: "button.press",
                      target_entity: `button.${p}_start_hazard_lights`,
                    });
                    showToast(host, "Flashing hazard lights…", "info");
                  }}
                >
                  Flash Lights
                </button>
              `
            : nothing}
          ${caps.horn_lights
            ? html`
                <button
                  type="button"
                  class="v42-chip"
                  @click=${() => {
                    requestUndoAction(host, {
                      label: "Sounding horn & lights…",
                      delayMs: 2000,
                      onExecute: () =>
                        void h.callCockpit("safe_action", {
                          target_action: "button.press",
                          target_entity: `button.${p}_start_hazard_lights_and_horn`,
                        }),
                    });
                  }}
                >
                  Horn &amp; Lights
                </button>
              `
            : nothing}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 7. CONFIG STUDIO v4.2 — Hairline Rows, Friendly Entity Pickers & Dock Customizer
 * ========================================================================== */
function renderEntityPickerRow(
  label: string,
  sub: string,
  currentVal: string,
  options: Array<{ entity_id: string; name: string }>,
  onPick: (eid: string) => void,
): TemplateResult {
  const hasCurrent = Boolean(currentVal && !options.some((o) => o.entity_id === currentVal));
  return html`
    <div class="v42-kv-row">
      <div>
        <div class="v42-kv-lbl">${label}</div>
        <div class="v42-kv-sub">${sub}</div>
      </div>
      <select
        class="v42-select"
        aria-label=${label}
        .value=${currentVal}
        @change=${(e: Event) => onPick((e.target as HTMLSelectElement).value)}
      >
        <option value="" ?selected=${!currentVal}>— Not linked —</option>
        ${hasCurrent ? html`<option value=${currentVal} selected>${currentVal}</option>` : nothing}
        ${options.map(
          (o) => html`
            <option value=${o.entity_id} ?selected=${currentVal === o.entity_id}>
              ${o.name} (${o.entity_id})
            </option>
          `,
        )}
      </select>
    </div>
  `;
}

export function renderConfigStudioV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const curKw = h.cockpitNum("number", "home_charge_kw", 9.6);
  const dockSlots = h.dockSlots;
  const dockOptions: Array<{ id: string; label: string }> = [
    { id: "lock", label: "Lock / Unlock" },
    { id: "climate", label: "Climate" },
    { id: "port", label: "Charge Port" },
    { id: "charge", label: "Start / Stop Charge" },
    { id: "defrost", label: "Defrost" },
    { id: "location", label: "Find / Map" },
    { id: "custom", label: `Custom (${h.dockCustomLabel})` },
  ];

  const customDockEntities = h.entitiesForDomains(["cover", "switch", "light", "lock", "button", "script", "scene"]);
  const weatherEntities = h.entitiesForDomains(["weather", "sensor"]);
  const calendarEntities = h.entitiesForDomains(["calendar"]);
  const workdayEntities = h.entitiesForDomains(["binary_sensor"]);
  const sensorEntities = h.entitiesForDomains(["sensor"]);
  const numberEntities = h.entitiesForDomains(["number"]);

  return html`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Vehicle Trim, Breaker Power & Human Mode -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Vehicle &amp; Home Charger</span>
            <button
              type="button"
              class="v42-btn-ghost"
              style="padding:4px 10px;font-size:11.5px;"
              @click=${() => {
                void h.callCockpit("auto_detect_evse");
                showToast(host, "Scanning Home Assistant for smart EVSE…", "info");
              }}
            >
              Auto-Detect Charger
            </button>
          </div>

          <div class="v42-kv-list">
            <div class="v42-kv-row">
              <div class="v42-kv-lbl">Kia Model &amp; Battery Pack</div>
              <div class="v42-seg-row cols-2">
                ${(
                  [
                    { id: "ev9", lbl: "EV9 LR (99.8 kWh)", kwh: 99.8 },
                    { id: "ev9_std", lbl: "EV9 Std (76.1 kWh)", kwh: 76.1 },
                    { id: "ev6", lbl: "EV6 (77.4 kWh)", kwh: 77.4 },
                    { id: "niro_ev", lbl: "Niro EV (64.8 kWh)", kwh: 64.8 },
                  ] as const
                ).map(
                  (m) => html`
                    <button
                      type="button"
                      class="v42-chip ${Math.abs(h.batteryKwh - m.kwh) < 0.6 ? "active-em" : ""}"
                      @click=${() => {
                        if (m.id === "ev9_std") {
                          void h.callCockpit("update_config", { vehicle_name: "EV9", battery_kwh: 76.1 });
                        } else {
                          void h.callCockpit("apply_model_preset", { model: m.id });
                        }
                      }}
                    >
                      ${m.lbl}
                    </button>
                  `,
                )}
              </div>
            </div>

            <div class="v42-kv-row">
              <div class="v42-kv-lbl">Home Breaker / Charger Power</div>
              <div class="v42-seg-row cols-2">
                ${(
                  [
                    { lbl: "Wall Plug · 1.4 kW", kw: 1.4 },
                    { lbl: "30A Breaker · 5.7 kW", kw: 5.7 },
                    { lbl: "40A Breaker · 9.6 kW", kw: 9.6 },
                    { lbl: "50–60A · 11.5 kW", kw: 11.5 },
                  ] as const
                ).map(
                  (b) => html`
                    <button
                      type="button"
                      class="v42-chip ${Math.abs(curKw - b.kw) < 0.4 ? "active-sky" : ""}"
                      @click=${() =>
                        void h.setEntityValue("number", "home_charge_kw", b.kw, `input_number.${h.prefix}_home_charge_kw`)}
                    >
                      ${b.lbl}
                    </button>
                  `,
                )}
              </div>
            </div>

            <div class="v42-kv-row inline">
              <div>
                <div class="v42-kv-lbl">Plain-English "Human Mode"</div>
                <div class="v42-kv-sub">Friendly labels by default (turn off for EVSE/DCFC/DTC engineering terms)</div>
              </div>
              <button
                type="button"
                role="switch"
                class="v42-switch"
                aria-checked=${String(h.humanMode)}
                aria-label="Toggle Human Mode"
                @click=${() => void h.callCockpit("update_config", { human_mode: !h.humanMode })}
              ></button>
            </div>

            <div class="v42-kv-row">
              <div class="v42-kv-lbl">Gas-vs-EV Savings Baseline</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <div>
                  <div class="v42-kv-sub">Baseline MPG</div>
                  <input
                    type="number"
                    class="v42-input"
                    min="8"
                    max="80"
                    step="1"
                    .value=${String(h.iceMpg)}
                    @change=${(e: Event) =>
                      void h.callCockpit("update_config", { ice_mpg: Number((e.target as HTMLInputElement).value) })}
                  />
                </div>
                <div>
                  <div class="v42-kv-sub">Gas Price (${h.currency}/gal)</div>
                  <input
                    type="number"
                    class="v42-input"
                    min="0.5"
                    max="15"
                    step="0.05"
                    .value=${String(h.gasPrice)}
                    @change=${(e: Event) =>
                      void h.callCockpit("update_config", { gas_price: Number((e.target as HTMLInputElement).value) })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Customizable 4-Slot Dock & Domain-Filtered Friendly Entity Pickers -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Quick Dock &amp; Smart Home Links</span>
          </div>

          <div class="v42-kv-list">
            <div class="v42-kv-row">
              <div class="v42-kv-lbl">Customizable 4-Slot Primary Dock</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${[0, 1, 2, 3].map(
                  (slotIdx) => html`
                    <select
                      class="v42-select"
                      aria-label="Dock Slot ${slotIdx + 1}"
                      .value=${dockSlots[slotIdx] || "location"}
                      @change=${(e: Event) => {
                        const next = [...dockSlots];
                        next[slotIdx] = (e.target as HTMLSelectElement).value;
                        void h.callCockpit("update_config", { dock_slots: next });
                      }}
                    >
                      ${dockOptions.map(
                        (opt) => html`
                          <option value=${opt.id} ?selected=${dockSlots[slotIdx] === opt.id}>
                            Slot ${slotIdx + 1}: ${opt.label}
                          </option>
                        `,
                      )}
                    </select>
                  `,
                )}
              </div>
            </div>

            ${renderEntityPickerRow(
              "Custom Dock Entity (e.g. Garage Door)",
              "Triggers with a 2-second Undo safety strip when bound to a dock slot",
              h.dockCustomEntity,
              customDockEntities,
              (eid) => void h.callCockpit("update_config", { dock_custom_entity: eid }),
            )}

            ${renderEntityPickerRow(
              "Local Home Charger Amps (Zero-Wake)",
              "Enables instant 6A–48A speed rail in Charging Studio without waking the car",
              h.evseCustomEntities.amp,
              numberEntities,
              (eid) => void h.callCockpit("update_config", { evse_amp_entity: eid }),
            )}

            ${renderEntityPickerRow(
              "Outdoor Weather",
              "Auto-picks Winter or Summer cabin presets for morning departures",
              h.weatherEntity,
              weatherEntities,
              (eid) => void h.callCockpit("update_config", { weather_entity: eid }),
            )}

            ${renderEntityPickerRow(
              "Workday / Holiday Sensor",
              "Automatically pauses weekday commute prep on holidays",
              h.workdayEntity,
              workdayEntities,
              (eid) => void h.callCockpit("update_config", { workday_entity: eid }),
            )}

            ${renderEntityPickerRow(
              "Solar Surplus / Dynamic Tariff Sensor",
              "Feeds automatic Smart Charging without manual evaluation",
              h.smartCharge.solarEntity,
              sensorEntities,
              (eid) => void h.callCockpit("update_config", { solar_surplus_entity: eid }),
            )}

            ${renderEntityPickerRow(
              "Departure Calendar",
              "Reads early-morning events for calendar-aware readiness",
              h.calendarEntity,
              calendarEntities,
              (eid) => void h.callCockpit("update_config", { calendar_entity: eid }),
            )}

            <details class="v42-drawer">
              <summary>
                <span>Advanced (Port Coordinates &amp; Custom Dock Label)</span>
                <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
              </summary>
              <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;">
                <div>
                  <div class="v42-kv-sub">Custom Dock Button Label</div>
                  <input
                    type="text"
                    class="v42-input"
                    .value=${h.dockCustomLabel}
                    @change=${(e: Event) =>
                      void h.callCockpit("update_config", {
                        dock_custom_label: (e.target as HTMLInputElement).value.trim() || "Garage",
                      })}
                  />
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <div>
                    <div class="v42-kv-sub">Charge Port X (%)</div>
                    <input
                      type="number"
                      class="v42-input"
                      min="10"
                      max="90"
                      step="0.5"
                      .value=${String(h.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${h.prefix}_port_x`))}
                      @change=${(e: Event) =>
                        void h.setEntityValue(
                          "number",
                          "charge_port_x_offset",
                          Number((e.target as HTMLInputElement).value),
                          `input_number.${h.prefix}_port_x`,
                        )}
                    />
                  </div>
                  <div>
                    <div class="v42-kv-sub">Charge Port Y (%)</div>
                    <input
                      type="number"
                      class="v42-input"
                      min="15"
                      max="85"
                      step="0.5"
                      .value=${String(h.cockpitNum("number", "charge_port_y_offset", 46.0, `input_number.${h.prefix}_port_y`))}
                      @change=${(e: Event) =>
                        void h.setEntityValue(
                          "number",
                          "charge_port_y_offset",
                          Number((e.target as HTMLInputElement).value),
                          `input_number.${h.prefix}_port_y`,
                        )}
                    />
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  `;
}
