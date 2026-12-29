import { css, html, nothing, svg, TemplateResult } from "lit";
import {
  BUNDLED_HERO_IMAGE,
  CockpitHelper,
  fireHaptic,
  formatTime12h,
  formatTimeAgo,
  shiftTimeLocal,
} from "./types";

export const studioTelemetryStyles = css`
  @layer components {
    .cfg-tab-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
    }
    .cfg-tab-btn {
      height: 32px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
      padding: 0 4px;
    }
    .cfg-tab-btn.active {
      background: var(--kia-surface-card);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 42%, transparent);
      color: var(--kia-accent-sky);
      box-shadow: var(--kia-shadow-card);
    }
    .iccu-chart-box {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 8px 10px;
    }
    .perim-cell {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 10px;
      padding: 7px 9px;
      min-width: 0;
    }

    .perim-cell.alert {
      border-color: color-mix(in srgb, var(--kia-accent-danger) 46%, transparent);
    }

    .tpms-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 10px;
      padding: 7px 6px;
      font-size: 10.5px;
      font-weight: 800;
    }

    .tpms-cell.alert {
      border-color: color-mix(in srgb, var(--kia-accent-amber) 48%, transparent);
    }

    .win-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      height: 44px;
      border-radius: 11px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      padding: 4px 2px;
      text-align: center;
      min-width: 0;
    }

    .win-tile.selected {
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, var(--kia-inset-alt));
      border: 1.5px solid var(--kia-accent-sky);
    }

    .win-tile-code {
      font-size: 11px;
      font-weight: 900;
      line-height: 1.05;
      color: var(--kia-text-primary);
    }

    .win-tile-state {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.04em;
      line-height: 1.05;
    }

    .win-drawer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 6px 8px 6px 11px;
    }

    .win-drawer-btns {
      display: grid;
      grid-template-columns: repeat(3, minmax(52px, 1fr));
      gap: 5px;
      flex-shrink: 0;
    }

    .vital-pill {
      display: inline-flex;
      font-size: 9px;
      font-weight: 800;
      padding: 2.5px 7px;
      border-radius: 999px;
      line-height: 1;
      margin-top: 5px;
      text-transform: uppercase;
    }

    .cfg-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
    }

    .cfg-input-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .cfg-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 8px 10px;
      min-width: 0;
    }

    .cfg-field label {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .cfg-field input,
    .cfg-field select {
      font: inherit;
      font-size: 12px;
      font-weight: 700;
      color: var(--kia-text-primary);
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border);
      border-radius: 8px;
      padding: 6px 8px;
      width: 100%;
      box-sizing: border-box;
      outline: none;
    }

    .cfg-field input:focus,
    .cfg-field select:focus {
      border-color: var(--kia-accent-sky);
    }

    .evse-bar {
      margin-top: 8px;
      padding: 7px 10px;
      border-radius: 11px;
      background: var(--kia-surface-pill-track);
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 22%, transparent);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .session-ftr {
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid var(--kia-border-soft);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 11px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      font-variant-numeric: tabular-nums;
    }

    .dep-hero-toggle {
      display: grid;
      grid-template-columns: 38px 1fr auto;
      align-items: center;
      gap: 12px;
      width: 100%;
      text-align: left;
      padding: 13px 15px;
      border-radius: 20px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      color: var(--kia-text-primary);
    }

    .dep-hero-toggle.active {
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-emerald) 19%, var(--kia-surface-card)) 0%,
        var(--kia-surface-card) 85%
      );
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 48%, transparent);
    }

    .dep-icon-box {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      display: grid;
      place-items: center;
      background: color-mix(in srgb, var(--kia-accent-purple) 15%, transparent);
      border: 1px solid color-mix(in srgb, var(--kia-accent-purple) 34%, transparent);
      color: var(--kia-accent-purple);
    }

    .dep-hero-toggle.active .dep-icon-box {
      background: var(--kia-accent-emerald);
      border-color: var(--kia-accent-emerald);
      color: #070b11;
    }

    .dep-chip {
      height: 30px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
      font-size: 10.5px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .dep-chip.active {
      background: color-mix(in srgb, var(--kia-accent-purple) 20%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-purple) 55%, transparent);
      color: var(--kia-accent-purple);
    }

    .map-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-decoration: none;
      width: 100%;
    }

    /* Live Hero Preview in Config Studio */
    .cfg-preview-card {
      background: radial-gradient(
        ellipse at 50% 0%,
        light-dark(#d8dde6, #1a3658) 0%,
        light-dark(#eceef2, #0a1320) 59%,
        light-dark(#f8f9fa, #060a10) 100%
      );
      border: 1px solid var(--kia-border);
      border-radius: 18px;
      padding: 10px 12px;
      overflow: hidden;
      box-shadow: var(--kia-shadow-card);
    }

    .cfg-preview-stage {
      position: relative;
      width: 100%;
      max-width: 340px;
      margin: 0 auto;
    }

    .cfg-preview-img {
      width: 100%;
      height: auto;
      display: block;
      filter: drop-shadow(0 12px 15px light-dark(rgba(17, 24, 39, 0.28), rgba(0, 0, 0, 0.85)));
    }

    .cfg-preview-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }

    .pv-cm {
      stroke-dasharray: 46 214;
      animation: pvFl 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    @keyframes pvFl {
      from {
        stroke-dashoffset: 260;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    .pv-b1,
    .pv-b2 {
      transform-origin: 0 0;
      transform-box: fill-box;
      animation: pvBc 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }

    .pv-b2 {
      animation-delay: 1.1s;
    }

    @keyframes pvBc {
      0% {
        transform: scale(0.5);
        opacity: 0.9;
      }
      100% {
        transform: scale(2.8);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .pv-cm,
      .pv-b1,
      .pv-b2 {
        animation: none;
      }
    }
  }
`;

function openMoreInfo(host: EventTarget, entityId: string | null): void {
  if (!entityId) return;
  host.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }),
  );
}

type WinCorner = "fl" | "fr" | "rl" | "rr";
const selectedWinMap = new WeakMap<EventTarget, WinCorner>();

/** Studio 3: Vehicle Diagnostics & Health (1:1 v3.1 diagnostics.yaml) */
export function renderDiagnosticsStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const locked = h.locked;
  const soc = h.num(`sensor.${p}_ev_battery_level`);
  const rng = h.num(`sensor.${p}_ev_range`);
  const okS = Number.isFinite(soc) && soc > 0;
  const okR = Number.isFinite(rng) && rng >= 0;
  const isDc = h.charging && h.num(`sensor.${p}_ev_charging_power`, 0) > 25;
  const lim = Math.round(h.num(isDc ? `number.${p}_dc_charging_limit` : `number.${p}_ac_charging_limit`, 80));
  const fullMi = okS && okR ? Math.max(Math.round(rng), Math.round(rng * (100 / soc))) : NaN;
  const capMi = Number.isFinite(fullMi) ? Math.round(fullMi * (lim / 100)) : NaN;
  const eToLim = h.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${p}_energy_to_limit`);
  const cToLim = h.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${p}_cost_to_limit`);

  const odo = h.num(`sensor.${p}_odometer`);
  const aux = h.num(`sensor.${p}_car_battery_level`);
  const v12 = h.num(`sensor.${p}_12v_battery_voltage_est`);
  const dtc = h.num(`sensor.${p}_dtc_count`);
  const soh = h.num(`sensor.${p}_ev_state_of_health_battery`);
  const svcRaw = h.str(`sensor.${p}_next_service`, "");
  const svcNum = Number(svcRaw);
  const svc = svcRaw
    ? Number.isFinite(svcNum)
      ? `${Math.round(svcNum).toLocaleString()} ${h.distUnit}`
      : svcRaw
    : "—";
  const sync = formatTimeAgo(h.str(`sensor.${p}_last_updated_at`));
  const vitalsWarn = (Number.isFinite(dtc) && dtc > 0) || (Number.isFinite(aux) && aux < 65);
  const auxSub = !Number.isFinite(aux)
    ? "Offline"
    : aux < 65
      ? "Check"
      : Number.isFinite(v12)
        ? `${v12.toFixed(1)}V`
        : "Nominal";

  const doors = [
    { l: "Front Left", e: `binary_sensor.${p}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${p}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${p}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${p}_back_right_door` },
  ].map((d) => ({ l: d.l, open: h.isOn(d.e) }));

  const body = [
    { l: "Frunk", e: `binary_sensor.${p}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${p}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${p}_sunroof`, ic: "mdi:window-closed-variant" },
  ]
    .filter((b) => h.has(b.e))
    .map((b) => ({ l: b.l, open: h.isOn(b.e), ic: b.ic }));

  const tires = h.tpmsTires;

  const winState = h.windows;
  const winList: Array<{ key: WinCorner; code: string; name: string; val: number }> = [
    { key: "fl", code: "FL", name: "Front Left", val: winState.fl },
    { key: "fr", code: "FR", name: "Front Right", val: winState.fr },
    { key: "rl", code: "RL", name: "Rear Left", val: winState.rl },
    { key: "rr", code: "RR", name: "Rear Right", val: winState.rr },
  ];
  const selKey: WinCorner = selectedWinMap.get(host) || "fl";
  const selWin = winList.find((w) => w.key === selKey) || winList[0];
  const winOpenCnt = winList.filter((w) => w.val === 1).length;
  const winVentCnt = winList.filter((w) => w.val === 2).length;
  const winAllClosed = winOpenCnt === 0 && winVentCnt === 0;
  const winAllOpen = winOpenCnt === 4;
  const winAllVent = winVentCnt === 4;
  const winPending = /^(Closing|Opening|Venting)\b/.test(h.pendingAction) ? h.pendingAction : "";
  const winBadgeTxt = winPending
    ? winPending.toUpperCase()
    : winAllClosed
      ? "ALL CLOSED"
      : winAllOpen
        ? "ALL 4 OPEN"
        : winAllVent
          ? "ALL 4 VENTED"
          : `${winOpenCnt + winVentCnt} ${winOpenCnt > 0 ? "OPEN" : "VENTED"}`;
  const winBadgeCls = winPending
    ? "sky"
    : winAllClosed
      ? "emerald"
      : winOpenCnt > 0
        ? "danger"
        : "amber";

  const alertCnt =
    doors.filter((d) => d.open).length +
    body.filter((b) => b.open).length +
    tires.filter((t) => t.low).length +
    winOpenCnt +
    winVentCnt;

  const pillStyle = (col: string) =>
    `color:${col};background:color-mix(in srgb,${col} 13%,transparent);border:1px solid color-mix(in srgb,${col} 34%,transparent);`;

  const triggerWindows = (scope: "all" | WinCorner, mode: "0" | "1" | "2", confirmMsg?: string) => {
    if (confirmMsg && !window.confirm(confirmMsg)) return;
    fireHaptic(host, "medium");
    void h.callCockpit("set_windows_action", { scope, mode });
  };

  return html`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${locked ? "active-emerald" : ""}"
          style="height:42px;border-radius:999px;"
          @click=${() => {
            fireHaptic(host, "medium");
            void h.callCockpit("safe_action", {
              target_action: "lock.lock",
              target_entity: `lock.${p}_door_lock`,
            });
          }}
        >
          <ha-icon icon="mdi:lock" style="--mdc-icon-size:17px"></ha-icon>
          Lock Doors
        </button>

        <button
          class="kia-btn kia-pill-btn ${!locked ? "active-amber" : ""}"
          style="height:42px;border-radius:999px;"
          @click=${() => {
            if (!window.confirm(`Unlock all ${h.liveVehicleName} doors?`)) return;
            fireHaptic(host, "medium");
            void h.callCockpit("safe_action", {
              target_action: "lock.unlock",
              target_entity: `lock.${p}_door_lock`,
            });
          }}
        >
          <ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:17px"></ha-icon>
          Unlock Doors
        </button>
      </div>

      <!-- Windows Control (region-gated: EU / AU / NZ / IN / CN / BR) -->
      ${h.capabilities.windows
        ? html`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">WINDOWS CONTROL</span>
                <span class="kia-badge ${winBadgeCls}">${winBadgeTxt}</span>
              </div>

              <div class="kia-grid-3" style="gap:6px;">
                <button
                  class="kia-btn kia-pill-btn ${winAllClosed ? "active-emerald" : ""}"
                  style="height:31px;font-size:10.5px;"
                  @click=${() => triggerWindows("all", "0")}
                >
                  Close All
                </button>
                <button
                  class="kia-btn kia-pill-btn ${winAllVent ? "active-amber" : ""}"
                  style="height:31px;font-size:10.5px;"
                  @click=${() => triggerWindows("all", "2")}
                >
                  Vent All
                </button>
                <button
                  class="kia-btn kia-pill-btn ${winAllOpen ? "active-danger" : ""}"
                  style="height:31px;font-size:10.5px;${winAllOpen ? "background:color-mix(in srgb,var(--kia-accent-danger) 15%,transparent);border-color:color-mix(in srgb,var(--kia-accent-danger) 55%,transparent);color:var(--kia-accent-danger);" : ""}"
                  @click=${() => triggerWindows("all", "1", `Open all 4 ${h.liveVehicleName} windows?`)}
                >
                  Open All
                </button>
              </div>

              <div class="kia-grid-4" style="gap:6px;">
                ${winList.map((w) => {
                  const stTxt = w.val === 1 ? "OPEN" : w.val === 2 ? "VENT" : "CLOSED";
                  const stCol =
                    w.val === 1
                      ? "var(--kia-accent-danger)"
                      : w.val === 2
                        ? "var(--kia-accent-amber)"
                        : "var(--kia-accent-emerald)";
                  return html`
                    <button
                      type="button"
                      class="kia-btn win-tile ${selKey === w.key ? "selected" : ""}"
                      @click=${() => {
                        fireHaptic(host, "selection");
                        selectedWinMap.set(host, w.key);
                        (host as { requestUpdate?: () => void }).requestUpdate?.();
                      }}
                    >
                      <span class="win-tile-code">${w.code}</span>
                      <span class="win-tile-state" style="color:${stCol};">${stTxt}</span>
                    </button>
                  `;
                })}
              </div>

              <div class="win-drawer">
                <span style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;">
                  ${selWin.name}
                </span>
                <div class="win-drawer-btns">
                  <button
                    class="kia-btn kia-pill-btn ${selWin.val === 0 ? "active-emerald" : ""}"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                    @click=${() => triggerWindows(selWin.key, "0")}
                  >
                    Close
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${selWin.val === 2 ? "active-amber" : ""}"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                    @click=${() => triggerWindows(selWin.key, "2")}
                  >
                    Vent
                  </button>
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;${selWin.val === 1 ? "background:color-mix(in srgb,var(--kia-accent-danger) 15%,transparent);border-color:color-mix(in srgb,var(--kia-accent-danger) 55%,transparent);color:var(--kia-accent-danger);" : ""}"
                    @click=${() => triggerWindows(selWin.key, "1")}
                  >
                    Open
                  </button>
                </div>
              </div>
            </section>
          `
        : nothing}

      <!-- Range & Limit Projections -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">RANGE &amp; LIMIT PROJECTIONS</span>
          <span class="kia-badge emerald">CAP ${lim}%</span>
        </div>
        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">TARGET (${lim}%)</div>
            <div class="kia-tile-val" style="font-size:19px;color:var(--kia-accent-emerald)">
              ${Number.isFinite(capMi) ? capMi : "—"}
              <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(fullMi) ? fullMi : "—"}
              <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
            </div>
          </div>
        </div>
        ${eToLim > 0
          ? html`
              <div class="session-ftr">
                <span>Needed to ${lim}% Cap</span>
                <span style="color:var(--kia-text-primary)">
                  +${eToLim.toFixed(1)} kWh · ${h.currency}${cToLim.toFixed(2)}
                </span>
              </div>
            `
          : nothing}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${vitalsWarn ? "amber" : "emerald"}">${vitalsWarn ? "CHECK" : "ALL CLEAR"}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ODOMETER</div>
            <div class="kia-tile-val">
              ${Number.isFinite(odo) ? `${Math.round(odo).toLocaleString()} ${h.distUnit}` : "—"}
            </div>
            <div class="kia-tile-sub">Cumulative</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div
              class="kia-tile-val"
              style="color:${!Number.isFinite(aux) ? "var(--kia-text-muted)" : aux < 55 ? "var(--kia-accent-danger)" : aux < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
            >
              ${Number.isFinite(aux) ? `${Math.round(aux)}%` : "—"}
            </div>
            <span
              class="vital-pill"
              style=${pillStyle(
                !Number.isFinite(aux)
                  ? "var(--kia-text-muted)"
                  : aux < 55
                    ? "var(--kia-accent-danger)"
                    : aux < 65
                      ? "var(--kia-accent-amber)"
                      : "var(--kia-accent-emerald)",
              )}
            >
              ${auxSub}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(soh) ? "PACK SOH" : "CHARGE PORT"}</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(soh) || h.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
              ${Number.isFinite(soh) ? `${Math.round(soh)}%` : h.pluggedIn ? "Plugged" : "Unplugged"}
            </div>
            ${Number.isFinite(soh)
              ? html`<div class="kia-tile-sub">Battery Health</div>`
              : html`
                  <span
                    class="vital-pill"
                    style=${pillStyle(h.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
                  >
                    ${h.pluggedIn ? "CONNECTED" : "IDLE"}
                  </span>
                `}
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${svc}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div
              class="kia-tile-val"
              style="color:${!Number.isFinite(dtc) ? "var(--kia-text-muted)" : dtc > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}"
            >
              ${Number.isFinite(dtc) ? String(dtc) : "—"}
            </div>
            <span
              class="vital-pill"
              style=${pillStyle(
                !Number.isFinite(dtc)
                  ? "var(--kia-text-muted)"
                  : dtc > 0
                    ? "var(--kia-accent-danger)"
                    : "var(--kia-accent-emerald)",
              )}
            >
              ${!Number.isFinite(dtc) ? "N/A" : dtc > 0 ? "FAULT" : "CLEAR"}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SYNC</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${sync}</div>
            <div class="kia-tile-sub">Telemetry</div>
          </div>
        </div>
      </section>

      <!-- E-GMP 12V & ICCU Health Monitor (v4.0-native 7-day SVG Sparkline + Parked Top-Up Cycle Bars) -->
      ${render12vIccuSection(h)}

      <!-- Perimeter & TPMS -->
      <section class="kia-card">
        <div class="kia-card-hdr" style="margin-bottom:8px;">
          <span class="kia-eyebrow">PERIMETER &amp; TPMS</span>
          <span class="kia-badge ${alertCnt > 0 ? "danger" : "emerald"}">
            ${alertCnt > 0 ? `${alertCnt} ALERT` : "ALL SECURED"}
          </span>
        </div>

        <div class="kia-grid-2" style="gap:6px;">
          ${doors.map(
            (d) => html`
              <div class="perim-cell ${d.open ? "alert" : ""}">
                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;">
                  <ha-icon
                    icon="mdi:car-door"
                    style="--mdc-icon-size:14px;color:${d.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  ${d.l}
                </span>
                <span style="font-size:9.5px;font-weight:900;color:${d.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${d.open ? "OPEN" : "OK"}
                </span>
              </div>
            `,
          )}
        </div>

        ${body.length > 0
          ? html`
              <div style="display:grid;grid-template-columns:repeat(${body.length},minmax(0,1fr));gap:6px;margin-top:6px;">
                ${body.map(
                  (b) => html`
                    <div class="perim-cell ${b.open ? "alert" : ""}">
                      <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                        <ha-icon icon=${b.ic} style="--mdc-icon-size:13px"></ha-icon>
                        ${b.l}
                      </span>
                      <span style="font-size:9px;font-weight:900;color:${b.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                        ${b.open ? "OPEN" : "OK"}
                      </span>
                    </div>
                  `,
                )}
              </div>
            `
          : nothing}

        ${!h.capabilities.windows
          ? html`
              <div class="kia-grid-4" style="gap:6px;margin-top:6px;">
                ${winList.map((w) => {
                  const stTxt = w.val === 1 ? "OPEN" : w.val === 2 ? "VENT" : "CLOSED";
                  const stCol =
                    w.val === 1
                      ? "var(--kia-accent-danger)"
                      : w.val === 2
                        ? "var(--kia-accent-amber)"
                        : "var(--kia-accent-emerald)";
                  const alert = w.val === 1 || w.val === 2;
                  return html`
                    <div
                      class="tpms-cell"
                      style="flex-direction:column;gap:2px;padding:7px 4px;${alert ? `border-color:color-mix(in srgb,${stCol} 44%,transparent);` : ""}"
                    >
                      <span style="display:flex;align-items:center;gap:4px;font-size:10px;font-weight:800;">
                        <ha-icon
                          icon="mdi:window-closed-variant"
                          style="--mdc-icon-size:12px;color:${alert ? stCol : "var(--kia-text-secondary)"}"
                        ></ha-icon>
                        ${w.code}
                      </span>
                      <span style="font-size:9.5px;font-weight:900;color:${stCol};">${stTxt}</span>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        <div style="display:grid;grid-template-columns:repeat(${tires.length},minmax(0,1fr));gap:6px;margin-top:6px;">
          ${tires.map(
            (t) => html`
              <div class="tpms-cell kia-num ${t.low ? "alert" : ""}">
                <ha-icon
                  icon="mdi:tire"
                  style="--mdc-icon-size:13px;color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                ></ha-icon>
                <span>${t.label}</span>
                <span style="color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${t.pressure !== null ? `${t.pressure} ${t.unit}` : t.low ? "LOW" : "OK"}
                </span>
              </div>
            `,
          )}
        </div>
      </section>
    </div>
  `;
}

function render12vIccuSection(h: CockpitHelper): TemplateResult {
  const h12 = h.health12v;
  const stLower = h12.status.toLowerCase();
  const badgeCls =
    stLower.includes("attention") || stLower.includes("low")
      ? "danger"
      : stLower.includes("elevated")
        ? "amber"
        : "emerald";
  const socCol =
    h12.soc === null
      ? "var(--kia-text-muted)"
      : h12.soc < h12.low_threshold
        ? "var(--kia-accent-danger)"
        : h12.soc < h12.low_threshold + 10
          ? "var(--kia-accent-amber)"
          : "var(--kia-accent-emerald)";
  const todayCol =
    h12.topups_today >= 3
      ? "var(--kia-accent-amber)"
      : h12.topups_today >= 1
        ? "var(--kia-accent-sky)"
        : "var(--kia-text-primary)";
  const weekCol =
    h12.topups_7d >= 14
      ? "var(--kia-accent-danger)"
      : h12.topups_7d >= 8
        ? "var(--kia-accent-amber)"
        : "var(--kia-accent-emerald)";

  // 7-day SVG 12V SOC Sparkline geometry
  const rawHist = h12.history.filter((pt) => Number.isFinite(pt[1]) && pt[1] > 0);
  const pts: Array<[number, number]> =
    rawHist.length >= 2
      ? rawHist
      : h12.soc !== null
        ? [
            [0, h12.soc],
            [1, h12.soc],
          ]
        : [];
  const vals = pts.map((pt) => pt[1]);
  const minVal = vals.length ? Math.min(...vals) : h12.low_threshold;
  const minY = Math.max(0, Math.min(40, h12.low_threshold - 10, minVal - 5));
  const maxY = 100;
  const spanY = Math.max(10, maxY - minY);
  const mapY = (v: number) => Number((54 - ((Math.max(minY, Math.min(maxY, v)) - minY) / spanY) * 46).toFixed(1));
  const threshY = mapY(h12.low_threshold);

  let linePath = "";
  let areaPath = "";
  let endX = 274;
  let endY = mapY(h12.soc ?? 80);
  if (pts.length >= 2) {
    const t0 = pts[0][0];
    const t1 = pts[pts.length - 1][0];
    const tSpan = t1 > t0 ? t1 - t0 : pts.length - 1;
    const coords = pts.map((pt, idx) => {
      const frac = t1 > t0 ? (pt[0] - t0) / tSpan : idx / (pts.length - 1);
      const x = Number((6 + frac * 268).toFixed(1));
      const y = mapY(pt[1]);
      return [x, y] as const;
    });
    linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c[0]} ${c[1]}`).join(" ");
    areaPath = `${linePath} L ${coords[coords.length - 1][0]} 56 L ${coords[0][0]} 56 Z`;
    endX = coords[coords.length - 1][0];
    endY = coords[coords.length - 1][1];
  }

  const dailyRaw = h12.daily_counts.slice(-7);
  const daily = [...Array(Math.max(0, 7 - dailyRaw.length)).fill(0), ...dailyRaw];
  const maxBar = Math.max(3, ...daily);
  const dayLabels = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"];
  const lastTopupTxt = h12.last_topup ? formatTimeAgo(h12.last_topup) : "None logged";

  return html`
    <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
      <div class="kia-card-hdr" style="margin-bottom:0;">
        <span class="kia-eyebrow">12V &amp; ICCU HEALTH</span>
        <span class="kia-badge ${badgeCls}">${h12.status.toUpperCase()}</span>
      </div>

      <div class="kia-grid-3" style="gap:6px;">
        <div class="kia-tile">
          <div class="kia-tile-cap">12V SOC</div>
          <div class="kia-tile-val kia-num" style="color:${socCol}">
            ${h12.soc !== null ? `${h12.soc}%` : "—"}
          </div>
          <div class="kia-tile-sub">Warn &lt; ${h12.low_threshold}%</div>
        </div>
        <div class="kia-tile">
          <div class="kia-tile-cap">TOP-UPS TODAY</div>
          <div class="kia-tile-val kia-num" style="color:${todayCol}">${h12.topups_today}×</div>
          <div class="kia-tile-sub">Parked HV</div>
        </div>
        <div class="kia-tile">
          <div class="kia-tile-cap">7-DAY CYCLES</div>
          <div class="kia-tile-val kia-num" style="color:${weekCol}">${h12.topups_7d}×</div>
          <div class="kia-tile-sub">ICCU Load</div>
        </div>
      </div>

      <div class="iccu-chart-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:9px;font-weight:800;letter-spacing:0.06em;color:var(--kia-text-muted);text-transform:uppercase;">
            12V SOC TREND (7D)
          </span>
          <span class="kia-num" style="font-size:9.5px;font-weight:700;color:var(--kia-text-secondary);">
            ${rawHist.length >= 2 ? `${rawHist.length} samples` : "Tracking live"}
          </span>
        </div>
        ${pts.length >= 2
          ? svg`
              <svg viewBox="0 0 280 62" style="width:100%;height:62px;display:block;overflow:visible;">
                <defs>
                  <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.32" />
                    <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                  </linearGradient>
                </defs>
                <line
                  x1="6"
                  y1=${threshY}
                  x2="274"
                  y2=${threshY}
                  stroke="var(--kia-accent-amber)"
                  stroke-width="1"
                  stroke-dasharray="3 3"
                  opacity="0.72"
                />
                <text
                  x="274"
                  y=${Math.max(10, threshY - 3)}
                  text-anchor="end"
                  fill="var(--kia-accent-amber)"
                  font-size="8"
                  font-weight="700"
                >
                  ${h12.low_threshold}%
                </text>
                <path d=${areaPath} fill="url(#kia-12v-grad)" />
                <path
                  d=${linePath}
                  fill="none"
                  stroke=${socCol}
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx=${endX} cy=${endY} r="3.5" fill=${socCol} />
              </svg>
            `
          : html`
              <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);text-align:center;padding:12px 0;">
                Waiting for 12V telemetry samples…
              </div>
            `}
      </div>

      <!-- 7-Day Parked HV Top-Up Cycle Bars -->
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:9px;font-weight:800;letter-spacing:0.06em;color:var(--kia-text-muted);text-transform:uppercase;">
            PARKED HV TOP-UP CYCLES (7D)
          </span>
          <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-secondary);">
            Last: ${lastTopupTxt}
          </span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;align-items:end;height:48px;">
          ${daily.map((cnt, idx) => {
            const hPct = cnt > 0 ? Math.max(20, Math.round((cnt / maxBar) * 100)) : 8;
            const barCol =
              cnt >= 3
                ? "var(--kia-accent-amber)"
                : cnt > 0
                  ? "var(--kia-accent-sky)"
                  : "var(--kia-border-soft)";
            return html`
              <div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:8.5px;font-weight:800;color:${cnt > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${cnt}
                </span>
                <div style="width:100%;height:22px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:72%;height:${hPct}%;border-radius:4px 4px 2px 2px;background:${barCol};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:8.5px;font-weight:700;color:${idx === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${dayLabels[idx]}
                </span>
              </div>
            `;
          })}
        </div>
      </div>
    </section>
  `;
}

/** Studio 4: Energy & Charging Analytics (1:1 v3.1 session_analytics.yaml + real HA 6h history-graph) */
export function renderAnalyticsStudio(_host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const cur = h.currency;
  const curLbl = ({ $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" } as Record<string, string>)[cur] || cur;
  const atHome = h.str(`device_tracker.${p}_location`).toLowerCase() === "home";
  const evsePowEid = h.cockpitEntity("sensor", "evse_power", `sensor.${p}_evse_power`);
  const evseStEid = h.cockpitEntity("sensor", "evse_status", `sensor.${p}_evse_status`);
  const evseKw = evsePowEid ? h.num(evsePowEid, 0) : 0;
  const evseSt = (evseStEid ? h.str(evseStEid, "") : "").toLowerCase();
  const evseLive = ["charging", "in_use", "on", "active", "delivering"].includes(evseSt) || evseKw > 0.5;
  const chg = h.charging || (atHome && evseLive);

  const sessKwh = h.cockpitNum("sensor", "session_energy", 0, `sensor.${p}_session_kwh`);
  const sessCost = h.cockpitNum("sensor", "session_cost", 0, `sensor.${p}_session_cost`);
  const sessRng = h.cockpitNum("sensor", "session_range_added", 0, `sensor.${p}_session_range_added`);
  const sessEid = h.cockpitEntity("sensor", "session_energy", `sensor.${p}_session_kwh`);
  const sessSrc = String((sessEid ? h.raw(sessEid)?.attributes?.source : undefined) || "").toUpperCase();
  const isEvseSrc = sessSrc === "EVSE" || sessSrc === "CPH50";
  const dcLive = chg && (sessSrc === "DCFC" || h.num(`sensor.${p}_ev_charging_power`, 0) > 25);
  const metered = (chg && atHome && evseLive) || (!chg && isEvseSrc);
  const isDcfc = dcLive || (!chg && sessSrc === "DCFC");

  const eff = h.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${p}_efficiency`);
  const eToLim = h.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${p}_energy_to_limit`);
  const cToLim = h.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${p}_cost_to_limit`);
  const lim = Math.round(h.num(dcLive ? `number.${p}_dc_charging_limit` : `number.${p}_ac_charging_limit`, 80));
  const rate = dcLive ? h.dcRate : h.electricityRate;

  const monthEid = h.cockpitEntity("sensor", "monthly_energy", `sensor.${p}_monthly_kwh`);
  const monthCostEid = h.cockpitEntity("sensor", "monthly_cost", `sensor.${p}_monthly_cost`);
  const mAttrs = (monthEid ? h.raw(monthEid)?.attributes : undefined) || {};
  const mcAttrs = (monthCostEid ? h.raw(monthCostEid)?.attributes : undefined) || {};

  const weekKwh = Number(mAttrs.week_kwh ?? h.num(`input_number.${p}_week_kwh`, 0));
  const monthKwh = h.cockpitNum("sensor", "monthly_energy", 0, `sensor.${p}_monthly_kwh`);
  const yearKwh = Number(mAttrs.year_kwh ?? h.num(`input_number.${p}_year_kwh`, 0));
  const sessions = Number(mAttrs.month_sessions ?? h.num(`input_number.${p}_month_sessions`, 0));

  const weekCost = Number(mcAttrs.week_cost ?? h.num(`input_number.${p}_week_cost`, 0));
  const monthCost = h.cockpitNum("sensor", "monthly_cost", 0, `sensor.${p}_monthly_cost`);
  const yearCost = Number(mcAttrs.year_cost ?? h.num(`input_number.${p}_year_cost`, 0));
  const blendedRate = monthKwh > 0.5 && monthCost > 0 ? monthCost / monthKwh : NaN;

  const evseParts: string[] = [];
  if (evseKw > 0.05) evseParts.push(`${evseKw.toFixed(1)} kW`);
  if (evseSt) evseParts.push(evseSt.replace(/_/g, " "));
  else evseParts.push("Ready");

  const graphEntities: Array<{ entity: string; name: string }> = [];
  if (evsePowEid) graphEntities.push({ entity: evsePowEid, name: "Charger" });
  if (h.raw(`sensor.${p}_ev_charging_power`)) {
    graphEntities.push({ entity: `sensor.${p}_ev_charging_power`, name: "Vehicle" });
  }
  const graphConfig = {
    type: "history-graph",
    title: "6-Hour Charge Power (kW)",
    hours_to_show: 6,
    entities: graphEntities.length > 0 ? graphEntities : [{ entity: `sensor.${p}_ev_charging_power`, name: "Vehicle" }],
  };

  return html`
    <div class="kia-studio">
      <!-- Live / Last Charge Session (exact v3.1 4-column grid + EVSE bar + To-Cap footer) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${chg ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
          <div style="display:flex;align-items:center;gap:5px;">
            ${metered
              ? html`<span class="kia-badge sky">EVSE</span>`
              : isDcfc
                ? html`<span class="kia-badge sky">DCFC</span>`
                : nothing}
            <span class="kia-badge ${chg ? "emerald" : ""}">${chg ? "LIVE" : "COMPLETED"}</span>
          </div>
        </div>

        <div class="kia-grid-4" style="gap:7px;">
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">EFF</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-sky)">
              ${eff > 0 ? eff.toFixed(1) : "—"}
            </div>
            <div class="kia-tile-sub">${h.distUnit}/kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-emerald)">
              ${sessKwh.toFixed(1)}
            </div>
            <div class="kia-tile-sub">kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-amber)">
              ${cur}${sessCost.toFixed(2)}
            </div>
            <div class="kia-tile-sub">${curLbl}</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">ADDED</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-purple)">
              +${Math.round(sessRng)}
            </div>
            <div class="kia-tile-sub">${h.distUnit === "km" ? "km" : "miles"}</div>
          </div>
        </div>

        ${h.evseEnabled || evsePowEid || evseStEid
          ? html`
              <div class="evse-bar">
                <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                  <span
                    style="width:6px;height:6px;border-radius:999px;background:${evseLive ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                  ></span>
                  ${h.evseName}
                </span>
                <span style="color:var(--kia-text-primary);">${evseParts.join(" · ")}</span>
              </div>
            `
          : nothing}

        ${eToLim > 0
          ? html`
              <div class="session-ftr">
                <span>
                  To ${lim}% ${dcLive ? "DC " : ""}Cap${rate > 0 ? ` · ${cur}${rate.toFixed(dcLive ? 2 : 3)}/kWh` : ""}
                </span>
                <span style="color:var(--kia-text-primary);white-space:nowrap;">
                  +${eToLim.toFixed(1)} kWh · ${cur}${cToLim.toFixed(2)}
                </span>
              </div>
            `
          : nothing}
      </section>

      <!-- Weekly / Monthly / YTD Ledger (exact v3.1 colors + Monthly Blended Rate) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge emerald">
            ${sessions > 0 ? `${sessions} SESSION${sessions === 1 ? "" : "S"} · MO` : "LEDGER READY"}
          </span>
        </div>
        <div class="kia-grid-3" style="gap:7px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${weekKwh.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${cur}${weekCost.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
              ${monthKwh.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${cur}${monthCost.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-amber)">
              ${yearKwh.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${cur}${yearCost.toFixed(2)}
            </div>
          </div>
        </div>
        ${Number.isFinite(blendedRate)
          ? html`
              <div class="session-ftr">
                <span>Monthly Blended Rate</span>
                <span style="color:var(--kia-text-primary);">${cur}${blendedRate.toFixed(3)}/kWh</span>
              </div>
            `
          : nothing}
      </section>

      <!-- Real 6-Hour Charge Power (kW) Native HA History Graph -->
      <kia-ha-card-embed
        .hass=${h.hass}
        .cardConfig=${graphConfig}
        fallbackText="6-Hour Charge Power graph unavailable."
      ></kia-ha-card-embed>
    </div>
  `;
}

/** Studio 5: Departure Planner (1:1 v3.1 departure_planner.yaml) */
export function renderDepartureStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const enabled = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const weekdays = h.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${p}_departure_weekdays`);
  const readyEid = h.cockpitEntity("time", "departure_ready_by", `input_datetime.${p}_ready_by`);
  const readyRaw = h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`);
  const ready12 = formatTime12h(readyRaw);
  const lead = Math.round(h.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${p}_departure_lead`));
  const depTemp = Math.round(
    h.cockpitNum("number", "departure_target_temp", h.isFahrenheit ? 70 : 21, `input_number.${p}_departure_temp`),
  );
  const buffer = Math.round(h.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${p}_departure_buffer`));
  const homeKw = h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`);
  const precond12 = formatTime12h(shiftTimeLocal(readyRaw, -lead));

  const presets = [
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" },
  ];

  return html`
    <div class="kia-studio">
      <!-- Hero Toggle Header Card -->
      <button
        class="kia-btn dep-hero-toggle ${enabled ? "active" : ""}"
        @click=${() => {
          fireHaptic(host, "medium");
          void h.setEntityValue("switch", "departure_planner", !enabled, `input_boolean.${p}_departure_enabled`);
        }}
      >
        <div class="dep-icon-box">
          <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:20px"></ha-icon>
        </div>
        <div style="min-width:0;">
          <div style="font-size:15px;font-weight:800;">Departure Planner</div>
          <div
            style="font-size:10.5px;font-weight:600;margin-top:2px;color:${enabled ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${enabled ? "Active · Cabin & charge auto-scheduled" : "Tap to enable scheduled preconditioning & charge finish"}
          </div>
        </div>
        <span class="kia-badge ${enabled ? "emerald" : ""}">${enabled ? "ON" : "OFF"}</span>
      </button>

      <!-- READY BY Card (Weekdays / Daily + -15m / 12h Time / +15m + 6:30 / 7:30 / 8:00 AM chips) -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="kia-eyebrow">READY BY</span>
          <div style="display:flex;gap:6px;">
            <button
              class="kia-btn dep-chip ${weekdays ? "active" : ""}"
              style="height:24px;padding:0 10px;font-size:9.5px;"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("switch", "departure_weekdays_only", true, `input_boolean.${p}_departure_weekdays`);
              }}
            >
              Weekdays
            </button>
            <button
              class="kia-btn dep-chip ${!weekdays ? "active-sky" : ""}"
              style="height:24px;padding:0 10px;font-size:9.5px;${!weekdays ? "background:color-mix(in srgb,var(--kia-accent-sky) 18%,transparent);border-color:color-mix(in srgb,var(--kia-accent-sky) 50%,transparent);color:var(--kia-accent-sky);" : ""}"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("switch", "departure_weekdays_only", false, `input_boolean.${p}_departure_weekdays`);
              }}
            >
              Daily
            </button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:54px 1fr 54px;gap:8px;align-items:center;">
          <button
            class="kia-btn kia-pill-btn"
            style="height:36px;border-radius:999px;font-size:11px;"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("time", "departure_ready_by", shiftTimeLocal(readyRaw, -15), `input_datetime.${p}_ready_by`);
            }}
          >
            -15m
          </button>
          <button
            class="kia-btn kia-num"
            style="height:36px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:16px;font-weight:900;color:var(--kia-text-primary);width:100%;"
            @click=${() => {
              fireHaptic(host, "light");
              openMoreInfo(host, readyEid);
            }}
          >
            ${ready12}
          </button>
          <button
            class="kia-btn kia-pill-btn"
            style="height:36px;border-radius:999px;font-size:11px;"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("time", "departure_ready_by", shiftTimeLocal(readyRaw, 15), `input_datetime.${p}_ready_by`);
            }}
          >
            +15m
          </button>
        </div>

        <div class="kia-grid-3" style="gap:6px;">
          ${presets.map(
            (pr) => html`
              <button
                class="kia-btn dep-chip ${readyRaw.startsWith(pr.val.slice(0, 5)) ? "active" : ""}"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("time", "departure_ready_by", pr.val, `input_datetime.${p}_ready_by`);
                }}
              >
                ${pr.lbl}
              </button>
            `,
          )}
        </div>
      </section>

      <!-- CABIN TEMP + CLIMATE LEAD 2-col Cards -->
      <div class="kia-grid-2">
        <section class="kia-card" style="padding:12px;">
          <div class="kia-tile-cap" style="margin-bottom:9px;">CABIN TEMP</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:6px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              aria-label="Decrease departure cabin temperature"
              @click=${() => {
                fireHaptic(host, "light");
                void h.callCockpit("step_departure_temp", { delta: -1 });
              }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-orange);"
            >
              ${depTemp}${h.tempUnit}
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              aria-label="Increase departure cabin temperature"
              @click=${() => {
                fireHaptic(host, "light");
                void h.callCockpit("step_departure_temp", { delta: 1 });
              }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </section>

        <section class="kia-card" style="padding:12px;">
          <div class="kia-tile-cap" style="margin-bottom:9px;">CLIMATE LEAD</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:6px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, lead - 5), `input_number.${p}_departure_lead`);
              }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-sky);"
            >
              ${lead} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, lead + 5), `input_number.${p}_departure_lead`);
              }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </section>
      </div>

      <!-- CHARGE FINISH BUFFER + Assumed Home Charge Rate -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;padding:12px 14px;">
        <div>
          <div class="kia-tile-cap" style="margin-bottom:8px;">CHARGE FINISH BUFFER</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:8px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("number", "departure_charge_buffer", Math.max(0, buffer - 5), `input_number.${p}_departure_buffer`);
              }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-emerald);"
            >
              ${buffer} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
                fireHaptic(host, "light");
                void h.setEntityValue("number", "departure_charge_buffer", Math.min(60, buffer + 5), `input_number.${p}_departure_buffer`);
              }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </div>

        <div class="cfg-row">
          <div>
            <div style="font-size:11px;font-weight:800;">Home Charger Power</div>
            <div style="font-size:10px;color:var(--kia-text-muted);">Assumed kW for smart charge finish timing</div>
          </div>
          <div style="width:128px;">
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((homeKw - 0.4).toFixed(1))), `input_number.${p}_home_charge_kw`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${homeKw.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((homeKw + 0.4).toFixed(1))), `input_number.${p}_home_charge_kw`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${precond12}</strong>
          (${depTemp}${h.tempUnit}) · Charging finishes ${buffer}m before
          <strong style="color:var(--kia-accent-emerald)">${ready12}</strong>.
        </div>
      </section>
    </div>
  `;
}

/** Studio 6: Vehicle Location & Quick Find (1:1 v3.1 location.yaml + real native HA Map + Geocoded City/State) */
export function renderLocationStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const tracker = h.raw(`device_tracker.${p}_location`);
  const attrs = (tracker?.attributes || {}) as Record<string, unknown>;
  const geo = h.geocodedLocation;
  const lat = Number(attrs.latitude);
  const lon = Number(attrs.longitude);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);
  const appleMapsUrl = hasCoords ? `https://maps.apple.com/?daddr=${lat},${lon}&dirflg=w` : "";
  const googleMapsUrl = hasCoords ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}` : "";
  const parkedDur = h.parkedDuration;
  const isDriving = parkedDur.toLowerCase() === "driving";
  const parkedChip = !parkedDur
    ? ""
    : isDriving
      ? "DRIVING"
      : parkedDur.toLowerCase() === "just parked"
        ? "JUST PARKED"
        : `PARKED · ${parkedDur}`;
  const mapTheme = h.themeMode === "Dark" ? "dark" : h.themeMode === "Light" ? "light" : "auto";
  const mapConfig = {
    type: "map",
    theme_mode: mapTheme,
    default_zoom: 16,
    aspect_ratio: "4:3",
    entities: [{ entity: `device_tracker.${p}_location` }],
  };

  return html`
    <div class="kia-studio">
      <!-- Real Interactive Native Home Assistant Map -->
      <kia-ha-card-embed
        style="--kia-embed-radius:20px;"
        .hass=${h.hass}
        .cardConfig=${mapConfig}
        fallbackText="Interactive Home Assistant map unavailable."
      ></kia-ha-card-embed>

      <!-- Parked Status + Human-Readable Geocoded Address + Parked Duration & SECURED/UNLOCKED Badges -->
      <section class="kia-card" style="padding:13px 15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;">
          <div style="min-width:0;text-align:left;">
            <div style="font-size:13.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${geo.primaryTitle}
            </div>
            <div
              style="font-size:11px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
            >
              ${geo.subtitle}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
            <span class="kia-badge ${h.locked ? "emerald" : "amber"}">${h.locked ? "SECURED" : "UNLOCKED"}</span>
            ${parkedChip
              ? html`<span class="kia-badge ${isDriving ? "sky" : ""}" style="font-size:9px;">${parkedChip}</span>`
              : nothing}
          </div>
        </div>
      </section>

      <!-- Flash Lights + Horn & Lights (region-gated: split for Brazil Flash-only vs full Flash+Horn regions) -->
      ${h.capabilities.hazard_lights || h.capabilities.horn_lights
        ? html`
            <div class=${h.capabilities.hazard_lights && h.capabilities.horn_lights ? "kia-grid-2" : ""}>
              ${h.capabilities.hazard_lights
                ? html`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:44px;border-radius:999px;width:100%;"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("safe_action", {
                          target_action: "button.press",
                          target_entity: `button.${p}_start_hazard_lights`,
                        });
                      }}
                    >
                      <ha-icon icon="mdi:alarm-light-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-sky)"></ha-icon>
                      Flash Lights
                    </button>
                  `
                : nothing}
              ${h.capabilities.horn_lights
                ? html`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:44px;border-radius:999px;width:100%;"
                      @click=${() => {
                        if (!window.confirm(`Sound ${h.liveVehicleName} horn and flash lights?`)) return;
                        fireHaptic(host, "heavy");
                        void h.callCockpit("safe_action", {
                          target_action: "button.press",
                          target_entity: `button.${p}_start_hazard_lights_and_horn`,
                        });
                      }}
                    >
                      <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-amber)"></ha-icon>
                      Horn &amp; Lights
                    </button>
                  `
                : nothing}
            </div>
          `
        : nothing}

      <!-- One-Tap Navigate to Car (Apple Maps + Google Maps) -->
      ${hasCoords
        ? html`
            <div class="kia-grid-2">
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                style="height:40px;border-radius:999px;"
                href=${appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:apple" style="--mdc-icon-size:16px"></ha-icon>
                Apple Maps
              </a>
              <a
                class="kia-btn kia-pill-btn active-emerald map-link"
                style="height:40px;border-radius:999px;"
                href=${googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:16px"></ha-icon>
                Google Maps
              </a>
            </div>
          `
        : nothing}

      <!-- Force GPS Refresh -->
      <button
        class="kia-btn kia-pill-btn"
        style="height:38px;border-radius:999px;width:100%;"
        @click=${() => {
          fireHaptic(host, "medium");
          void h.callCockpit("refresh_vehicle");
        }}
      >
        <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
        Refresh GPS
      </button>
    </div>
  `;
}

/** Studio 7: 3-Tab Configuration Studio (Appearance · Vehicle · Charger & Rates + Live Hero Preview) */
export function renderConfigStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const vName = h.liveVehicleName;
  const heroImg = h.heroImage;
  const theme = h.themeMode;
  const animStyle = h.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${p}_charge_anim_style`);
  const closureStyle = h.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${p}_closure_style`);
  const portSide = h.cockpitStr("select", "charge_port_side", "Left", `input_select.${p}_port_side`);
  const calibrate = h.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${p}_calibrate_port`);
  const portX = h.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${p}_port_x`);
  const portY = h.cockpitNum("number", "charge_port_y_offset", 46.0, `input_number.${p}_port_y`);
  const currency = h.currency;
  const alertsOn = h.cockpitOn("switch", "alerts", `input_boolean.${p}_notifications`);
  const low12v = Math.round(h.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${p}_low_12v`));
  const homeKw = h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`);

  const tabHost = host as unknown as { _cfgTab?: "appearance" | "vehicle" | "charger"; requestUpdate?: () => void };
  const activeTab = tabHost._cfgTab || "appearance";
  const setTab = (tab: "appearance" | "vehicle" | "charger") => {
    fireHaptic(host, "light");
    tabHost._cfgTab = tab;
    tabHost.requestUpdate?.();
  };

  const models: Array<{ id: string; label: string }> = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" },
  ];

  // Live Hero & Port Calibration Preview SVG geometry (1:1 v3.1 configuration.yaml)
  const W = 731;
  const H = 324;
  const pxN = portX > 5 ? portX : 27.6;
  const pyN = portY > 10 ? portY : 46.0;
  const px = (pxN / 100) * W;
  const py = (pyN / 100) * H;
  const isR = portSide.toLowerCase() === "right";
  const bDx = isR ? 12 : -12;
  const wbX = isR ? W - 74 : 74;
  const wbOut = isR ? wbX - 12 : wbX + 12;
  const wbD = isR
    ? `M ${wbOut} 196 C ${wbOut - 18} 256, ${Math.min(W - 110, px + 52)} ${Math.max(py + 76, 232)}, ${px + 20} ${py + 32} C ${px + 12} ${py + 16}, ${px + 6} ${py + 6}, ${px} ${py}`
    : `M ${wbOut} 196 C ${wbOut + 18} 256, ${Math.max(110, px - 52)} ${Math.max(py + 76, 232)}, ${px - 20} ${py + 32} C ${px - 12} ${py + 16}, ${px - 6} ${py + 6}, ${px} ${py}`;
  const teD = isR
    ? `M ${W + 8} 242 C ${W - 64} 256, ${Math.min(W - 90, px + 72)} 240, ${px + 30} ${py + 34} C ${px + 18} ${py + 18}, ${px + 9} ${py + 6}, ${px} ${py}`
    : `M -8 242 C 64 256, ${Math.max(90, px - 72)} 240, ${px - 30} ${py + 34} C ${px - 18} ${py + 18}, ${px - 9} ${py + 6}, ${px} ${py}`;

  const renderCable = (d: string) => svg`
    <path d=${d} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${d} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${d} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${d} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `;

  const themePill = theme === "Light" ? "ALABASTER" : theme === "Dark" ? "MIDNIGHT" : "AUTO · LIVE";

  const livePreview = html`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${vName}</span>
        <span class="kia-badge amber kia-num">
          Port ${pxN.toFixed(1)}%, ${pyN.toFixed(1)}% · ${isR ? "Right" : "Left"}
        </span>
      </div>
      <div class="cfg-preview-stage">
        <img
          class="cfg-preview-img"
          src=${heroImg}
          alt=${vName}
          @error=${(e: Event) => {
            const img = e.target as HTMLImageElement;
            if (!img.src.endsWith(BUNDLED_HERO_IMAGE)) img.src = BUNDLED_HERO_IMAGE;
          }}
        />
        <svg class="cfg-preview-svg" viewBox="0 0 731 324">
          ${animStyle === "Wallbox"
            ? svg`
                <rect x=${wbX - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                <rect x=${wbX - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                <rect x=${wbX - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                <circle cx=${wbX} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                <circle cx=${wbX} cy="143" r="4" fill="#86efac" />
                ${renderCable(wbD)}
                <path d="M ${px + bDx} ${py + 11} L ${px + bDx * 0.25} ${py + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
              `
            : animStyle === "Tether"
              ? svg`
                  ${renderCable(teD)}
                  <path d="M ${px + bDx} ${py + 11} L ${px + bDx * 0.25} ${py + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                `
              : svg`
                  <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                  <g transform="translate(${px} ${py})">
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                  </g>
                `}
          <circle cx=${px} cy=${py} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
          <circle cx=${px} cy=${py} r="2.8" fill="#86efac" />
          <line
            x1=${px}
            y1="0"
            x2=${px}
            y2=${H}
            stroke-width=${calibrate ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${calibrate ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <line
            x1="0"
            y1=${py}
            x2=${W}
            y2=${py}
            stroke-width=${calibrate ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${calibrate ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <circle
            cx=${px}
            cy=${py}
            r="18"
            fill="none"
            stroke-width=${calibrate ? 2 : 1.2}
            opacity=${calibrate ? 0.95 : 0.48}
            stroke="var(--kia-accent-amber)"
          />
        </svg>
      </div>
    </section>
  `;

  return html`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div class="cfg-tab-bar" role="tablist" aria-label="Configuration sections">
        <button
          class="kia-btn cfg-tab-btn ${activeTab === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "appearance"}
          @click=${() => setTab("appearance")}
        >
          Appearance
        </button>
        <button
          class="kia-btn cfg-tab-btn ${activeTab === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "vehicle"}
          @click=${() => setTab("vehicle")}
        >
          Vehicle
        </button>
        <button
          class="kia-btn cfg-tab-btn ${activeTab === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "charger"}
          @click=${() => setTab("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${activeTab === "appearance"
        ? html`
            ${livePreview}

            <!-- Appearance & Theme -->
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
                <span class="kia-badge sky">${themePill}</span>
              </div>
              <div class="kia-grid-3" style="gap:6px;">
                ${(
                  [
                    { m: "Auto", ic: "mdi:theme-light-dark" },
                    { m: "Dark", ic: "mdi:weather-night" },
                    { m: "Light", ic: "mdi:white-balance-sunny" },
                  ] as const
                ).map(
                  (opt) => html`
                    <button
                      class="kia-btn kia-pill-btn ${theme === opt.m ? "active-sky" : ""}"
                      style="height:32px;font-size:10.5px;"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("select", "theme_mode", opt.m, `input_select.${p}_theme_mode`);
                      }}
                    >
                      <ha-icon icon=${opt.ic} style="--mdc-icon-size:14px"></ha-icon>
                      ${opt.m}
                    </button>
                  `,
                )}
              </div>

              <div
                style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--kia-border-soft);"
              >
                <span class="kia-eyebrow">SOC BAR STYLE</span>
                <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted);">Blue = DC Fast</span>
              </div>
              <div class="kia-grid-3" style="gap:6px;">
                ${(
                  [
                    {
                      val: "Classic EV",
                      activeStyle:
                        "background:color-mix(in srgb,var(--kia-accent-emerald) 16%,transparent);border-color:var(--kia-accent-emerald);color:light-dark(#15803d,#ffffff);",
                    },
                    {
                      val: "Minimalist",
                      activeStyle:
                        "background:light-dark(rgba(51,65,85,0.12),rgba(226,232,240,0.16));border-color:light-dark(#334155,#e2e8f0);color:light-dark(#111827,#ffffff);",
                    },
                    {
                      val: "Mint-Emerald",
                      activeStyle:
                        "background:light-dark(rgba(13,148,136,0.12),rgba(45,212,191,0.18));border-color:light-dark(#0d9488,#2dd4bf);color:light-dark(#0f766e,#ffffff);",
                    },
                  ] as const
                ).map((opt) => {
                  const on = h.socBarStyle === opt.val;
                  return html`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:32px;font-size:10.5px;padding:0 4px;${on ? opt.activeStyle : ""}"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("update_config", { soc_bar_style: opt.val });
                      }}
                    >
                      ${opt.val}
                    </button>
                  `;
                })}
              </div>
            </section>

            <!-- Closure Alerts & Currency -->
            <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
              <div class="kia-eyebrow">CLOSURE ALERTS &amp; CURRENCY</div>
              <div class="kia-grid-2" style="gap:6px;">
                ${(
                  [
                    { cs: "Silhouette Pins", ic: "mdi:map-marker-radius-outline" },
                    { cs: "Universal Pill", ic: "mdi:tag-outline" },
                  ] as const
                ).map(
                  (opt) => html`
                    <button
                      class="kia-btn kia-pill-btn ${closureStyle === opt.cs ? "active-sky" : ""}"
                      style="height:32px;font-size:10.5px;"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("select", "closure_indicator_style", opt.cs, `input_select.${p}_closure_style`);
                      }}
                    >
                      <ha-icon icon=${opt.ic} style="--mdc-icon-size:14px"></ha-icon>
                      ${opt.cs}
                    </button>
                  `,
                )}
              </div>

              <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
                ${(["$", "€", "£", "C$", "A$"] as const).map(
                  (sym) => html`
                    <button
                      class="kia-btn kia-pill-btn ${currency === sym ? "active-emerald" : ""}"
                      style="height:30px;padding:0;font-size:11px;"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("select", "currency_symbol", sym, `input_select.${p}_currency`);
                      }}
                    >
                      ${sym}
                    </button>
                  `,
                )}
              </div>
            </section>
          `
        : activeTab === "vehicle"
          ? html`
              ${livePreview}

              <!-- Charging Visual, Cable Side, Crosshair & Equal Model Pickers -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
                <div class="kia-eyebrow">CHARGING VISUAL &amp; PORT</div>
                <div class="kia-grid-3" style="gap:6px;">
                  ${(
                    [
                      { st: "Tether", ic: "mdi:sine-wave" },
                      { st: "Wallbox", ic: "mdi:ev-station" },
                      { st: "Beacon", ic: "mdi:broadcast" },
                    ] as const
                  ).map(
                    (opt) => html`
                      <button
                        class="kia-btn kia-pill-btn ${animStyle === opt.st ? "active-emerald" : ""}"
                        style="height:32px;font-size:10.5px;"
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.setEntityValue("select", "charge_animation_style", opt.st, `input_select.${p}_charge_anim_style`);
                        }}
                      >
                        <ha-icon icon=${opt.ic} style="--mdc-icon-size:14px"></ha-icon>
                        ${opt.st}
                      </button>
                    `,
                  )}
                </div>

                <div class="kia-grid-3" style="gap:6px;">
                  <button
                    class="kia-btn kia-pill-btn ${portSide === "Left" ? "active-sky" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.setEntityValue("select", "charge_port_side", "Left", `input_select.${p}_port_side`);
                    }}
                  >
                    <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:14px"></ha-icon>
                    Cable Left
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${portSide === "Right" ? "active-sky" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.setEntityValue("select", "charge_port_side", "Right", `input_select.${p}_port_side`);
                    }}
                  >
                    <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:14px"></ha-icon>
                    Cable Right
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${calibrate ? "active-amber" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.setEntityValue("switch", "calibrate_charge_port_crosshair", !calibrate, `input_boolean.${p}_calibrate_port`);
                    }}
                  >
                    <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:14px"></ha-icon>
                    Crosshair
                  </button>
                </div>

                <div class="kia-grid-4" style="gap:6px;">
                  ${models.map(
                    (m) => html`
                      <button
                        class="kia-btn kia-pill-btn ${vName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                        style="height:28px;font-size:10px;padding:0 4px;"
                        @click=${() => {
                          fireHaptic(host, "medium");
                          void h.callCockpit("apply_model_preset", { model: m.id });
                        }}
                      >
                        ${m.label}
                      </button>
                    `,
                  )}
                </div>
              </section>

              <!-- Port X / Y Sliders + Editable Vehicle Name & Custom Hero Image Path -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;">
                    <span>Port Horizontal (X)</span>
                    <span class="kia-num">${pxN.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="95"
                    step="0.2"
                    .value=${String(pxN)}
                    @change=${(e: Event) => {
                      const v = Number((e.target as HTMLInputElement).value);
                      void h.setEntityValue("number", "charge_port_x_offset", v, `input_number.${p}_port_x`);
                    }}
                  />
                  <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-top:4px;">
                    <span>Port Vertical (Y)</span>
                    <span class="kia-num">${pyN.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    step="0.2"
                    .value=${String(pyN)}
                    @change=${(e: Event) => {
                      const v = Number((e.target as HTMLInputElement).value);
                      void h.setEntityValue("number", "charge_port_y_offset", v, `input_number.${p}_port_y`);
                    }}
                  />
                </div>

                <div class="cfg-input-grid">
                  <div class="cfg-field">
                    <label for="kia-cfg-vname">Vehicle Name</label>
                    <input
                      id="kia-cfg-vname"
                      type="text"
                      .value=${vName}
                      @change=${(e: Event) => {
                        const val = (e.target as HTMLInputElement).value.trim();
                        if (val) void h.callCockpit("update_config", { vehicle_name: val });
                      }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-hero">Hero Image Path</label>
                    <input
                      id="kia-cfg-hero"
                      type="text"
                      .value=${heroImg}
                      placeholder=${BUNDLED_HERO_IMAGE}
                      @change=${(e: Event) => {
                        const val = (e.target as HTMLInputElement).value.trim();
                        if (val) void h.callCockpit("update_config", { hero_image: val });
                      }}
                    />
                  </div>
                </div>
              </section>
            `
          : html`
              <!-- Pack, Energy Rates & Alerts -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                  <button
                    class="kia-btn kia-badge ${alertsOn ? "emerald" : ""}"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.setEntityValue("switch", "alerts", !alertsOn, `input_boolean.${p}_notifications`);
                    }}
                  >
                    ${alertsOn ? "Push Alerts ON" : "Push Alerts OFF"}
                  </button>
                </div>

                <div class="kia-grid-3" style="gap:6px;">
                  <div class="cfg-field">
                    <label for="kia-cfg-pack">Pack (kWh)</label>
                    <input
                      id="kia-cfg-pack"
                      type="number"
                      step="0.1"
                      min="20"
                      max="200"
                      .value=${String(h.batteryKwh)}
                      @change=${(e: Event) => {
                        const val = Number((e.target as HTMLInputElement).value);
                        if (Number.isFinite(val)) void h.callCockpit("update_config", { battery_kwh: val });
                      }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-acrate">AC Rate (${currency})</label>
                    <input
                      id="kia-cfg-acrate"
                      type="number"
                      step="0.005"
                      min="0"
                      max="2"
                      .value=${String(h.electricityRate)}
                      @change=${(e: Event) => {
                        const val = Number((e.target as HTMLInputElement).value);
                        if (Number.isFinite(val)) void h.callCockpit("update_config", { electricity_rate: val });
                      }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-dcrate">DC Rate (${currency})</label>
                    <input
                      id="kia-cfg-dcrate"
                      type="number"
                      step="0.01"
                      min="0"
                      max="3"
                      .value=${String(h.dcRate)}
                      @change=${(e: Event) => {
                        const val = Number((e.target as HTMLInputElement).value);
                        if (Number.isFinite(val)) void h.callCockpit("update_config", { dc_rate: val });
                      }}
                    />
                  </div>
                </div>

                <!-- Home Charger Power: 1-Tap Level 2 Breaker Presets + Fine Stepper -->
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span style="font-size:11px;font-weight:800;">Home Charger Power</span>
                    <div style="width:130px;">
                      <div class="kia-stepper">
                        <button
                          class="kia-btn kia-step-btn"
                          aria-label="Decrease home charger power"
                          @click=${() => {
                            fireHaptic(host, "light");
                            const nxt = Math.max(1.4, Number((homeKw - 0.2).toFixed(1)));
                            void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                          }}
                        >
                          <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
                        </button>
                        <span class="kia-step-val kia-num" style="font-size:11.5px;">${homeKw.toFixed(1)} kW</span>
                        <button
                          class="kia-btn kia-step-btn"
                          aria-label="Increase home charger power"
                          @click=${() => {
                            fireHaptic(host, "light");
                            const nxt = Math.min(19.2, Number((homeKw + 0.2).toFixed(1)));
                            void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                          }}
                        >
                          <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="kia-grid-4" style="gap:5px;">
                    ${([7.2, 9.6, 11.5, 19.2] as const).map(
                      (kw) => html`
                        <button
                          class="kia-btn kia-pill-btn kia-num ${Math.abs(homeKw - kw) < 0.09 ? "active-sky" : ""}"
                          style="height:28px;font-size:10px;padding:0 2px;"
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.setEntityValue("number", "home_charge_rate", kw, `input_number.${p}_home_charge_kw`);
                          }}
                        >
                          ${kw} kW
                        </button>
                      `,
                    )}
                  </div>
                </div>

                <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills -->
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:800;">Low 12V Warning Threshold</span>
                    <span class="kia-badge amber kia-num">${low12v}%</span>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
                    ${([50, 55, 60, 65, 70] as const).map(
                      (pct) => html`
                        <button
                          class="kia-btn kia-pill-btn kia-num ${low12v === pct ? "active-amber" : ""}"
                          style="height:30px;font-size:10.5px;padding:0;"
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.setEntityValue("number", "low_12v_warning_threshold", pct, `input_number.${p}_low_12v`);
                          }}
                        >
                          ${pct}%
                        </button>
                      `,
                    )}
                  </div>
                </div>
              </section>

              <!-- Smart Home Charger (EVSE) Auto-Detect & Live Controls -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">VEHICLE &amp; HOME CHARGER</span>
                  <span class="kia-badge ${h.evseEnabled ? "emerald" : ""}">
                    ${h.evseEnabled ? "EVSE LINKED" : "VEHICLE ONLY"}
                  </span>
                </div>

                <div class="kia-grid-2" style="gap:7px;">
                  <button
                    class="kia-btn kia-pill-btn active-sky"
                    style="height:36px;border-radius:12px;"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("auto_detect_evse");
                    }}
                  >
                    <ha-icon icon="mdi:radar" style="--mdc-icon-size:15px"></ha-icon>
                    Auto-Detect
                  </button>

                  <button
                    class="kia-btn kia-pill-btn ${h.evseEnabled ? "active-emerald" : ""}"
                    style="height:36px;border-radius:12px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.callCockpit("update_config", { evse_enabled: !h.evseEnabled });
                    }}
                  >
                    <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:15px"></ha-icon>
                    ${h.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
                  </button>
                </div>

                ${h.evseEnabled
                  ? html`
                      <div class="cfg-input-grid">
                        <div class="cfg-field">
                          <label for="kia-cfg-evse-brand">Charger Brand</label>
                          <select
                            id="kia-cfg-evse-brand"
                            .value=${h.evsePreset}
                            @change=${(e: Event) => {
                              const val = (e.target as HTMLSelectElement).value;
                              void h.callCockpit("update_config", { evse_preset: val });
                            }}
                          >
                            ${(
                              [
                                { id: "chargepoint", lbl: "ChargePoint" },
                                { id: "wallbox", lbl: "Wallbox" },
                                { id: "tesla", lbl: "Tesla Wall Connector" },
                                { id: "ocpp", lbl: "OCPP" },
                                { id: "openevse", lbl: "OpenEVSE" },
                                { id: "emporia", lbl: "Emporia" },
                                { id: "easee", lbl: "Easee" },
                                { id: "zaptec", lbl: "Zaptec" },
                                { id: "custom", lbl: "Custom" },
                              ] as const
                            ).map(
                              (b) => html`<option value=${b.id} ?selected=${h.evsePreset === b.id}>${b.lbl}</option>`,
                            )}
                          </select>
                        </div>

                        <div class="cfg-field">
                          <label for="kia-cfg-evse-prefix">Entity Prefix</label>
                          <input
                            id="kia-cfg-evse-prefix"
                            type="text"
                            .value=${h.evsePrefix}
                            placeholder="e.g. home_charger"
                            @change=${(e: Event) => {
                              const val = (e.target as HTMLInputElement).value.trim().toLowerCase();
                              void h.callCockpit("update_config", { evse_prefix: val });
                            }}
                          />
                        </div>
                      </div>

                      <div class="cfg-field">
                        <label for="kia-cfg-evse-name">Display Name</label>
                        <input
                          id="kia-cfg-evse-name"
                          type="text"
                          .value=${h.evseName}
                          placeholder="Home Charger"
                          @change=${(e: Event) => {
                            const val = (e.target as HTMLInputElement).value.trim();
                            if (val) void h.callCockpit("update_config", { evse_name: val });
                          }}
                        />
                      </div>
                    `
                  : nothing}
              </section>
            `}
    </div>
  `;
}
