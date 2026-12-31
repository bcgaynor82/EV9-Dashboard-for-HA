import { css, html, nothing, svg, TemplateResult } from "lit";
import {
  BUNDLED_HERO_IMAGE,
  CockpitHelper,
  DepartureSlot,
  fireHaptic,
  formatTime12h,
  formatTimeAgo,
  getOptimisticNumber,
  handleTablistKeydown,
  requestConfirm,
  setOptimisticNumber,
  shiftTimeLocal,
  showToast,
} from "./types";

export const studioTelemetryStyles = css`
  @layer components {
    .iccu-chart-box {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 14px;
      padding: 12px 12px 10px;
    }

    .iccu-guide-row {
      display: flex;
      align-items: flex-start;
      gap: 9px;
    }

    .iccu-guide-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      margin-top: 4px;
      flex-shrink: 0;
    }

    .perim-cell {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 11px;
      padding: 10px 11px;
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
      border-radius: 11px;
      padding: 10px 6px;
      font-size: 10.5px;
      font-weight: 700;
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
      height: 48px;
      border-radius: 11px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      padding: 5px 2px;
      text-align: center;
      min-width: 0;
    }

    .win-tile.selected {
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, var(--kia-inset-alt));
      border: 1.5px solid var(--kia-accent-sky);
    }

    .win-tile-code {
      font-size: 11px;
      font-weight: 800;
      line-height: 1.05;
      color: var(--kia-text-primary);
    }

    .win-tile-state {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.03em;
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
      padding: 8px 9px 8px 12px;
    }

    .win-drawer-btns {
      display: grid;
      grid-template-columns: repeat(3, minmax(54px, 1fr));
      gap: 6px;
      flex-shrink: 0;
    }

    .vital-pill {
      display: inline-flex;
      font-size: 10px;
      font-weight: 700;
      padding: 2.5px 8px;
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
      padding: 10px 11px;
      border-radius: 12px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
    }

    .cfg-input-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
    }

    .cfg-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 9px 11px;
      min-width: 0;
    }

    .cfg-field label {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .cfg-field input,
    .cfg-field select {
      font: inherit;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--kia-text-primary);
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border);
      border-radius: 8px;
      padding: 7px 9px;
      width: 100%;
      box-sizing: border-box;
      outline: none;
    }

    .cfg-field input:focus,
    .cfg-field select:focus {
      border-color: var(--kia-accent-sky);
    }

    .evse-bar {
      margin-top: 10px;
      padding: 8px 11px;
      border-radius: 11px;
      background: var(--kia-surface-pill-track);
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 22%, transparent);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .session-ftr {
      margin-top: 10px;
      padding-top: 9px;
      border-top: 1px solid var(--kia-border-soft);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      color: var(--kia-text-secondary);
      font-variant-numeric: tabular-nums;
    }

    .sess-ledger {
      display: flex;
      flex-direction: column;
      gap: 7px;
      max-height: 280px;
      overflow-y: auto;
    }

    .sess-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 9px 11px;
      border-radius: 12px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      font-variant-numeric: tabular-nums;
    }

    .dep-hero-toggle {
      display: grid;
      grid-template-columns: 40px 1fr auto;
      align-items: center;
      gap: 12px;
      width: 100%;
      text-align: left;
      padding: 15px 16px;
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
      width: 40px;
      height: 40px;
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
      height: 36px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .dep-chip.active {
      background: color-mix(in srgb, var(--kia-accent-purple) 20%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-purple) 55%, transparent);
      color: var(--kia-accent-purple);
    }

    .dep-chip.active-sky {
      background: color-mix(in srgb, var(--kia-accent-sky) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 50%, transparent);
      color: var(--kia-accent-sky);
    }

    .dep-chip.active-amber {
      background: color-mix(in srgb, var(--kia-accent-amber) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 50%, transparent);
      color: var(--kia-accent-amber);
    }

    .day-strip {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 5px;
    }

    .day-pill {
      height: 32px;
      border-radius: 9px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-muted);
      font-size: 10.5px;
      font-weight: 700;
    }

    .day-pill.on,
    .day-pill.active {
      background: color-mix(in srgb, var(--kia-accent-emerald) 16%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 48%, transparent);
      color: var(--kia-accent-emerald);
    }

    .dep-timeline {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .dep-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 13px;
      padding: 11px 6px;
      text-align: center;
      font-variant-numeric: tabular-nums;
      min-width: 0;
    }

    .loc-sub-clamp {
      font-size: 11.5px;
      font-weight: 600;
      color: var(--kia-text-secondary);
      margin-top: 3px;
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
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
        light-dark(#d8e0eb, #1a3658) 0%,
        light-dark(#edf1f6, #0a1320) 59%,
        light-dark(#f8fafc, #060a10) 100%
      );
      border: 1px solid var(--kia-border);
      border-radius: 18px;
      padding: 13px 15px;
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
      filter: drop-shadow(0 12px 15px light-dark(rgba(15, 23, 42, 0.26), rgba(0, 0, 0, 0.85)));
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
      @media (prefers-reduced-motion: no-preference) {
        animation: pvFl 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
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
      @media (prefers-reduced-motion: no-preference) {
        animation: pvBc 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
      }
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
type DiagTab = "overview" | "iccu" | "perimeter";
const selectedWinMap = new WeakMap<EventTarget, WinCorner>();
const diagTabMap = new WeakMap<EventTarget, DiagTab>();

/** Studio 3: 3-Tab Vehicle Diagnostics & Health (Overview · 12V & ICCU · Perimeter & Tires) */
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

  const openClosureCnt = doors.filter((d) => d.open).length + body.filter((b) => b.open).length;
  const lowTireCnt = tires.filter((t) => t.low).length;
  const alertCnt = openClosureCnt + lowTireCnt + winOpenCnt + winVentCnt;

  // Alert dots for the 3 Diagnostics tabs
  const overviewAlert: "danger" | "" = Number.isFinite(dtc) && dtc > 0 ? "danger" : "";
  const h12 = h.health12v;
  const h12Lower = h12.status.toLowerCase();
  const iccuAlert: "danger" | "amber" | "" =
    h12Lower.includes("attention") || h12Lower.includes("low") || h12Lower.includes("watch") || (h12.soc !== null && h12.soc < h12.low_threshold)
      ? "danger"
      : h12Lower.includes("elevated")
        ? "amber"
        : "";
  const perimAlert: "danger" | "amber" | "" =
    openClosureCnt > 0 || winOpenCnt > 0 ? "danger" : winVentCnt > 0 || lowTireCnt > 0 ? "amber" : "";

  const activeTab: DiagTab = diagTabMap.get(host) || "overview";
  const setTab = (t: DiagTab) => {
    fireHaptic(host, "light");
    diagTabMap.set(host, t);
    (host as { requestUpdate?: () => void }).requestUpdate?.();
  };

  const pillStyle = (col: string) =>
    `color:${col};background:color-mix(in srgb,${col} 13%,transparent);border:1px solid color-mix(in srgb,${col} 34%,transparent);`;

  const triggerWindows = (scope: "all" | WinCorner, mode: "0" | "1" | "2", confirmTitle?: string) => {
    const run = () => {
      fireHaptic(host, "medium");
      void h.callCockpit("set_windows_action", { scope, mode });
    };
    if (confirmTitle) {
      requestConfirm(host, {
        title: confirmTitle,
        message: `Lower all 4 windows on ${h.liveVehicleName} via Kia Connect.`,
        confirmLabel: "Open All",
        tone: "danger",
        onConfirm: run,
      });
      return;
    }
    run();
  };

  return html`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Alert-Aware Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Diagnostics sections"
        @keydown=${handleTablistKeydown}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "overview"}
          @click=${() => setTab("overview")}
        >
          Overview
          ${overviewAlert ? html`<span class="kia-tab-dot ${overviewAlert}"></span>` : nothing}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "iccu" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "iccu"}
          @click=${() => setTab("iccu")}
        >
          12V &amp; ICCU
          ${iccuAlert ? html`<span class="kia-tab-dot ${iccuAlert}"></span>` : nothing}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "perimeter" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "perimeter"}
          @click=${() => setTab("perimeter")}
        >
          Perimeter &amp; Tires
          ${perimAlert ? html`<span class="kia-tab-dot ${perimAlert}"></span>` : nothing}
        </button>
      </div>

      ${activeTab === "overview"
        ? html`
            <!-- Tab 1 Col 1: Lock/Unlock + Range & Limit Projections -->
            <div class="kia-studio-col">
              <div class="kia-grid-2">
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${locked ? "active-emerald" : ""}"
                  aria-pressed=${locked}
                  style="height:44px;border-radius:999px;font-size:12px;"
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
                  type="button"
                  class="kia-btn kia-pill-btn ${!locked ? "active-amber" : ""}"
                  aria-pressed=${!locked}
                  style="height:44px;border-radius:999px;font-size:12px;"
                  @click=${() => {
                    requestConfirm(host, {
                      title: `Unlock ${h.liveVehicleName}?`,
                      message: `Unlock all ${h.liveVehicleName} doors via Kia Connect.`,
                      confirmLabel: "Unlock Doors",
                      tone: "amber",
                      onConfirm: () => {
                        void h.callCockpit("safe_action", {
                          target_action: "lock.unlock",
                          target_entity: `lock.${p}_door_lock`,
                        });
                      },
                    });
                  }}
                >
                  <ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:17px"></ha-icon>
                  Unlock Doors
                </button>
              </div>

              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">RANGE &amp; LIMIT PROJECTIONS</span>
                  <span class="kia-badge emerald">CAP ${lim}%</span>
                </div>
                <div class="kia-grid-2" style="gap:10px;">
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">TARGET (${lim}%)</div>
                    <div class="kia-tile-val" style="font-size:21px;color:var(--kia-accent-emerald)">
                      ${Number.isFinite(capMi) ? capMi : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
                    </div>
                  </div>
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">FULL CAPACITY</div>
                    <div class="kia-tile-val" style="font-size:21px;">
                      ${Number.isFinite(fullMi) ? fullMi : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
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
            </div>

            <!-- Tab 1 Col 2: Vehicle Vitals (Balanced 3x2) -->
            <div class="kia-studio-col">
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">VEHICLE VITALS</span>
                  <span class="kia-badge ${vitalsWarn ? "amber" : "emerald"}">${vitalsWarn ? "CHECK" : "ALL CLEAR"}</span>
                </div>
                <div class="kia-grid-3" style="gap:9px;">
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">ODOMETER</div>
                    <div class="kia-tile-val">
                      ${Number.isFinite(odo) ? `${Math.round(odo).toLocaleString()} ${h.distUnit}` : "—"}
                    </div>
                    <div class="kia-tile-sub">Cumulative</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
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
                  <div class="kia-tile" style="padding:11px 7px;">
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
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SERVICE</div>
                    <div class="kia-tile-val">${svc}</div>
                    <div class="kia-tile-sub">Upcoming</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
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
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SYNC</div>
                    <div class="kia-tile-val">${sync}</div>
                    <div class="kia-tile-sub">Telemetry</div>
                  </div>
                </div>
              </section>
            </div>
          `
        : activeTab === "iccu"
          ? render12vIccuTab(host, h)
          : html`
              <!-- Tab 3 Col 1: Doors & Body Closures -->
              <div class="kia-studio-col">
                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">DOORS &amp; CLOSURES</span>
                    <span class="kia-badge ${openClosureCnt > 0 ? "danger" : "emerald"}">
                      ${openClosureCnt > 0 ? `${openClosureCnt} OPEN` : "ALL SECURED"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    ${doors.map(
                      (d) => html`
                        <div class="perim-cell ${d.open ? "alert" : ""}">
                          <span style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;">
                            <ha-icon
                              icon="mdi:car-door"
                              style="--mdc-icon-size:15px;color:${d.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${d.l}
                          </span>
                          <span style="font-size:10px;font-weight:800;color:${d.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                            ${d.open ? "OPEN" : "OK"}
                          </span>
                        </div>
                      `,
                    )}
                  </div>

                  ${body.length > 0
                    ? html`
                        <div style="display:grid;grid-template-columns:repeat(${body.length},minmax(0,1fr));gap:8px;margin-top:8px;">
                          ${body.map(
                            (b) => html`
                              <div class="perim-cell ${b.open ? "alert" : ""}">
                                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;">
                                  <ha-icon icon=${b.ic} style="--mdc-icon-size:14px"></ha-icon>
                                  ${b.l}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${b.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                                  ${b.open ? "OPEN" : "OK"}
                                </span>
                              </div>
                            `,
                          )}
                        </div>
                      `
                    : nothing}
                </section>
              </div>

              <!-- Tab 3 Col 2: Windows (Interactive or Read-Only) + TPMS Pressures -->
              <div class="kia-studio-col">
                ${h.capabilities.windows
                  ? html`
                      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                        <div class="kia-card-hdr" style="margin-bottom:0;">
                          <span class="kia-eyebrow">WINDOWS CONTROL</span>
                          <span class="kia-badge ${winBadgeCls}">${winBadgeTxt}</span>
                        </div>

                        <div class="kia-grid-3" style="gap:7px;">
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${winAllClosed ? "active-emerald" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => triggerWindows("all", "0")}
                          >
                            Close All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${winAllVent ? "active-amber" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => triggerWindows("all", "2")}
                          >
                            Vent All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${winAllOpen ? "active-danger" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => triggerWindows("all", "1", `Open All 4 Windows?`)}
                          >
                            Open All
                          </button>
                        </div>

                        <div class="kia-grid-4" style="gap:7px;">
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
                          <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);white-space:nowrap;">
                            ${selWin.name}
                          </span>
                          <div class="win-drawer-btns">
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${selWin.val === 0 ? "active-emerald" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => triggerWindows(selWin.key, "0")}
                            >
                              Close
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${selWin.val === 2 ? "active-amber" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => triggerWindows(selWin.key, "2")}
                            >
                              Vent
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${selWin.val === 1 ? "active-danger" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => triggerWindows(selWin.key, "1")}
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      </section>
                    `
                  : nothing}

                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">${!h.capabilities.windows ? "WINDOWS & TPMS" : "TIRE PRESSURE (TPMS)"}</span>
                    <span class="kia-badge ${alertCnt > openClosureCnt ? (winOpenCnt > 0 ? "danger" : "amber") : "emerald"}">
                      ${lowTireCnt > 0 ? `${lowTireCnt} LOW TIRE` : winOpenCnt + winVentCnt > 0 ? `${winOpenCnt + winVentCnt} WINDOW` : "NOMINAL"}
                    </span>
                  </div>

                  ${!h.capabilities.windows
                    ? html`
                        <div class="kia-grid-4" style="gap:7px;margin-bottom:8px;">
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
                                style="flex-direction:column;gap:3px;padding:10px 4px;${alert ? `border-color:color-mix(in srgb,${stCol} 44%,transparent);` : ""}"
                              >
                                <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                                  <ha-icon
                                    icon="mdi:window-closed-variant"
                                    style="--mdc-icon-size:13px;color:${alert ? stCol : "var(--kia-text-secondary)"}"
                                  ></ha-icon>
                                  ${w.code}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${stCol};">${stTxt}</span>
                              </div>
                            `;
                          })}
                        </div>
                      `
                    : nothing}

                  <div style="display:grid;grid-template-columns:repeat(${Math.max(1, tires.length)},minmax(0,1fr));gap:7px;">
                    ${tires.map(
                      (t) => html`
                        <div class="tpms-cell kia-num ${t.low ? "alert" : ""}" style="flex-direction:column;gap:3px;padding:10px 5px;">
                          <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                            <ha-icon
                              icon="mdi:tire"
                              style="--mdc-icon-size:13px;color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${t.label}
                          </span>
                          <span style="font-size:10.5px;font-weight:800;color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                            ${t.pressure !== null ? `${t.pressure} ${t.unit}` : t.low ? "LOW" : "OK"}
                          </span>
                        </div>
                      `,
                    )}
                  </div>
                </section>
              </div>
            `}
    </div>
  `;
}

function render12vIccuTab(host: EventTarget, h: CockpitHelper): TemplateResult {
  const h12 = h.health12v;
  const stLower = h12.status.toLowerCase();
  const badgeCls =
    stLower.includes("attention") || stLower.includes("low") || stLower.includes("watch")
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

  // Instrument-grade 7-day 12V SVG Sparkline with Y/X axes & sparse-data baseline
  const rawHist = h12.history.filter((pt) => Number.isFinite(pt[1]) && pt[1] > 0);
  const distinctTs = new Set(rawHist.map((pt) => pt[0])).size;
  const hasTrend = rawHist.length >= 2 && distinctTs >= 2;

  const vals = rawHist.map((pt) => pt[1]);
  const minVal = vals.length ? Math.min(...vals) : h12.low_threshold;
  const minY = Math.max(0, Math.min(40, h12.low_threshold - 10, minVal - 5));
  const maxY = 100;
  const spanY = Math.max(10, maxY - minY);
  const plotL = 32;
  const plotR = 272;
  const plotTop = 10;
  const plotBot = 82;
  const mapY = (v: number) =>
    Number((plotBot - ((Math.max(minY, Math.min(maxY, v)) - minY) / spanY) * (plotBot - plotTop)).toFixed(1));
  const threshY = mapY(h12.low_threshold);

  let linePath = "";
  let areaPath = "";
  let endX = plotR;
  let endY = mapY(h12.soc ?? 80);
  let lastVal = h12.soc ?? 0;
  if (hasTrend) {
    const t0 = rawHist[0][0];
    const t1 = rawHist[rawHist.length - 1][0];
    const tSpan = Math.max(1, t1 - t0);
    const coords = rawHist.map((pt) => {
      const frac = (pt[0] - t0) / tSpan;
      const x = Number((plotL + frac * (plotR - plotL)).toFixed(1));
      const y = mapY(pt[1]);
      return [x, y] as const;
    });
    linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c[0]} ${c[1]}`).join(" ");
    areaPath = `${linePath} L ${coords[coords.length - 1][0]} ${plotBot} L ${coords[0][0]} ${plotBot} Z`;
    endX = coords[coords.length - 1][0];
    endY = coords[coords.length - 1][1];
    lastVal = rawHist[rawHist.length - 1][1];
  }

  const dailyRaw = h12.daily_counts.slice(-7);
  const daily = [...Array(Math.max(0, 7 - dailyRaw.length)).fill(0), ...dailyRaw];
  const maxBar = Math.max(4, ...daily);
  const dayLabels = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"];
  const lastTopupTxt = h12.last_topup ? formatTimeAgo(h12.last_topup) : "None logged";
  const wakeOn = h.wakeGuardEnabled;
  const apiToday = h.apiCallsToday;
  const wakeBlock = h.wakeGuardBlock;

  return html`
    <!-- Tab 2 Col 1: 12V & ICCU Health KPIs + Instrument 7-Day SVG Sparkline + Wake Guard -->
    <div class="kia-studio-col">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">12V &amp; ICCU HEALTH</span>
          <span class="kia-badge ${badgeCls}">${h12.status.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3" style="gap:8px;">
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">12V SOC</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${socCol}">
              ${h12.soc !== null ? `${h12.soc}%` : "—"}
            </div>
            <div class="kia-tile-sub">Warn &lt; ${h12.low_threshold}%</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">TOP-UPS TODAY</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${todayCol}">${h12.topups_today}×</div>
            <div class="kia-tile-sub">Parked HV</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">7-DAY CYCLES</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${weekCol}">${h12.topups_7d}×</div>
            <div class="kia-tile-sub">ICCU Load</div>
          </div>
        </div>

        <div class="iccu-chart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:700;letter-spacing:0.05em;color:var(--kia-text-muted);text-transform:uppercase;">
              12V SOC TREND (7D)
            </span>
            <span class="kia-num" style="font-size:10px;font-weight:700;color:var(--kia-text-secondary);">
              ${hasTrend ? `${rawHist.length} samples · Now ${Math.round(lastVal)}%` : "Collecting trend"}
            </span>
          </div>
          ${hasTrend
            ? svg`
                <svg viewBox="0 0 280 104" style="width:100%;height:104px;display:block;overflow:visible;" role="img" aria-label="7-day 12V battery state of charge trend">
                  <defs>
                    <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.30" />
                      <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                    </linearGradient>
                  </defs>
                  <!-- Subtle horizontal gridlines + left Y-axis ticks -->
                  <line x1=${plotL} y1=${plotTop} x2=${plotR} y2=${plotTop} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <line x1=${plotL} y1=${plotBot} x2=${plotR} y2=${plotBot} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <text x=${plotL - 4} y=${plotTop + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">100%</text>
                  <text x=${plotL - 4} y=${threshY + 3} text-anchor="end" fill="var(--kia-accent-amber)" font-size="9" font-weight="700">${h12.low_threshold}%</text>
                  <text x=${plotL - 4} y=${plotBot + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">${Math.round(minY)}%</text>

                  <!-- Alert floor line -->
                  <line
                    x1=${plotL}
                    y1=${threshY}
                    x2=${plotR}
                    y2=${threshY}
                    stroke="var(--kia-accent-amber)"
                    stroke-width="1.2"
                    stroke-dasharray="4 3"
                    opacity="0.80"
                  />
                  <path d=${areaPath} fill="url(#kia-12v-grad)" />
                  <path
                    d=${linePath}
                    fill="none"
                    stroke=${socCol}
                    stroke-width="2.3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx=${endX} cy=${endY} r="4" fill=${socCol} />

                  <!-- Bottom X-axis time ticks -->
                  <text x=${plotL} y="98" text-anchor="start" fill="var(--kia-text-muted)" font-size="9" font-weight="600">7d</text>
                  <text x=${(plotL + plotR) / 2} y="98" text-anchor="middle" fill="var(--kia-text-muted)" font-size="9" font-weight="600">3d</text>
                  <text x=${plotR} y="98" text-anchor="end" fill="var(--kia-text-secondary)" font-size="9" font-weight="700">Now</text>
                </svg>
              `
            : html`
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 8px;text-align:center;">
                  <div class="kia-num" style="font-size:13px;font-weight:700;color:${socCol};">
                    ${h12.soc !== null ? `Current 12V Baseline: ${h12.soc}%` : "Waiting for 12V telemetry…"}
                  </div>
                  <div style="font-size:11px;font-weight:500;color:var(--kia-text-muted);line-height:1.35;">
                    Collecting 7-day trend — chart appears automatically once 2+ timestamped samples log.
                  </div>
                </div>
              `}
        </div>

        <!-- 12V-Safe Wake Guard & Daily Kia Connect API Budget -->
        <div class="cfg-row">
          <div style="min-width:0;">
            <div style="font-size:12px;font-weight:700;color:var(--kia-text-primary);">
              12V Wake Guard · <span class="kia-num" style="color:var(--kia-accent-sky);">${apiToday}</span> calls today
            </div>
            <div style="font-size:10.5px;font-weight:500;color:${wakeBlock ? "var(--kia-accent-amber)" : "var(--kia-text-muted)"};margin-top:2px;">
              ${wakeBlock || "Blocks redundant wakes when 12V drops below alert floor"}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn ${wakeOn ? "active-emerald" : ""}"
            aria-pressed=${wakeOn}
            style="height:32px;padding:0 11px;font-size:10.5px;flex-shrink:0;"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("switch", "12v_wake_guard", !wakeOn);
            }}
          >
            ${wakeOn ? "Guard ON" : "Guard OFF"}
          </button>
        </div>
      </section>
    </div>

    <!-- Tab 2 Col 2: 7-Day Parked HV Top-Up Cycles + ICCU Threshold Guide -->
    <div class="kia-studio-col">
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">HV TOP-UP CYCLES (7D)</span>
          <span style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);white-space:nowrap;">Last: ${lastTopupTxt}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:86px;padding-top:4px;">
          ${daily.map((cnt, idx) => {
            const hPct = cnt > 0 ? Math.max(18, Math.round((cnt / maxBar) * 100)) : 8;
            const barCol =
              cnt >= 4
                ? "var(--kia-accent-danger)"
                : cnt >= 2
                  ? "var(--kia-accent-amber)"
                  : cnt > 0
                    ? "var(--kia-accent-sky)"
                    : "var(--kia-border-soft)";
            return html`
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:10px;font-weight:700;color:${cnt > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${cnt}
                </span>
                <div style="width:100%;height:50px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:70%;max-width:22px;height:${hPct}%;border-radius:6px 6px 3px 3px;background:${barCol};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:10px;font-weight:600;color:${idx === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${dayLabels[idx]}
                </span>
              </div>
            `;
          })}
        </div>
      </section>

      <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ICCU THRESHOLD GUIDE</span>
          <span class="kia-badge amber kia-num">ALERT &lt; ${h12.low_threshold}%</span>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-emerald);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:700;">Healthy (0–1 parked top-ups/day)</div>
            <div style="font-size:11px;font-weight:500;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Normal E-GMP standby draw. Aux 12V holds steady above your ${h12.low_threshold}% floor.
            </div>
          </div>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-amber);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:700;">Elevated Top-Ups (2–3/day or 8+/wk)</div>
            <div style="font-size:11px;font-weight:500;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Frequent HV-to-12V maintenance cycles — check active third-party polling or dashcam draw.
            </div>
          </div>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-danger);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:700;">Watch 12V (4+/day or below ${h12.low_threshold}%)</div>
            <div style="font-size:11px;font-weight:500;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Repeated deep drops can indicate a weak 12V AGM battery or ICCU charging issue.
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

/** Studio 4: Energy & Charging Analytics (Overview · Session History Ledger · Lifetime HA Energy · 6h Power Graph) */
export function renderAnalyticsStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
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

  const tabHost = host as unknown as { _anTab?: "overview" | "history"; requestUpdate?: () => void };
  const activeTab = tabHost._anTab || "overview";
  const setTab = (tab: "overview" | "history") => {
    fireHaptic(host, "light");
    tabHost._anTab = tab;
    tabHost.requestUpdate?.();
  };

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
  const effCalc = eff > 0.5 ? eff : h.distUnit === "km" ? 4.5 : 2.8;
  const homeRate = h.electricityRate > 0 ? h.electricityRate : 0.14;
  const dcRateVal = h.dcRate > 0 ? h.dcRate : 0.48;
  const fillKwh = (h.batteryKwh > 20 ? h.batteryKwh : 99.8) * 0.7;
  const per100Cost = (100 / effCalc) * homeRate;
  const homeFillCost = fillKwh * homeRate;
  const dcFillCost = fillKwh * dcRateVal;
  const homeSave = Math.max(0, dcFillCost - homeFillCost);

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

  const history = h.sessionHistory.slice(0, 12);
  const life = h.lifetimeEnergy;
  const lifeHomePct = life.total > 0.1 ? Math.min(100, Math.round((life.home / life.total) * 100)) : 0;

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
    title: "",
    hours_to_show: 6,
    entities: graphEntities.length > 0 ? graphEntities : [{ entity: `sensor.${p}_ev_charging_power`, name: "Vehicle" }],
  };

  return html`
    <div class="kia-studio">
      <!-- Phone-only 2-Tab Switcher (Tablet shows both columns side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Analytics sections"
        @keydown=${handleTablistKeydown}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "overview"}
          @click=${() => setTab("overview")}
        >
          Overview
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "history" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "history"}
          @click=${() => setTab("history")}
        >
          History${history.length > 0 ? ` (${history.length})` : ""}
        </button>
      </div>

      <!-- Column 1 (Overview): Live/Last Session + Weekly/Monthly/YTD + Lifetime HA Energy + Cost Insights -->
      <div class="kia-studio-col kia-tablet-reveal ${activeTab !== "overview" ? "kia-tab-panel-hidden" : ""}">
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

          <div class="kia-grid-4" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EFF</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${eff > 0 ? eff.toFixed(1) : "—"}
              </div>
              <div class="kia-tile-sub">${h.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ENERGY</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-emerald)">
                ${sessKwh.toFixed(1)}
              </div>
              <div class="kia-tile-sub">kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">COST</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${cur}${sessCost.toFixed(2)}
              </div>
              <div class="kia-tile-sub">${curLbl}</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ADDED</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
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

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
            <span class="kia-badge emerald">
              ${sessions > 0 ? `${sessions} SESSION${sessions === 1 ? "" : "S"} · MO` : "LEDGER READY"}
            </span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS WEEK</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${weekKwh.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${cur}${weekCost.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS MONTH</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${monthKwh.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${cur}${monthCost.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">YEAR TO DATE</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${yearKwh.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${cur}${yearCost.toFixed(2)}
              </div>
            </div>
          </div>

          ${life.total > 0
            ? html`
                <div style="margin-top:11px;padding-top:10px;border-top:1px solid var(--kia-border-soft);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;letter-spacing:0.6px;color:var(--kia-text-muted);text-transform:uppercase;">
                      LIFETIME · HA ENERGY READY
                    </span>
                    <span class="kia-num" style="font-size:11px;font-weight:800;color:var(--kia-text-primary);">
                      ${life.total.toFixed(1)} kWh · ${cur}${life.cost.toFixed(2)}
                    </span>
                  </div>
                  <div style="height:6px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;display:flex;">
                    <div
                      style="width:${lifeHomePct}%;background:var(--kia-accent-emerald);height:100%;"
                      title="Home AC ${life.home.toFixed(1)} kWh"
                    ></div>
                    <div
                      style="width:${Math.max(0, 100 - lifeHomePct)}%;background:var(--kia-accent-sky);height:100%;"
                      title="DC Fast ${life.dcfc.toFixed(1)} kWh"
                    ></div>
                  </div>
                  <div
                    class="kia-num"
                    style="display:flex;justify-content:space-between;margin-top:5px;font-size:10px;font-weight:600;color:var(--kia-text-muted);"
                  >
                    <span>Home AC: ${life.home.toFixed(1)} kWh (${lifeHomePct}%)</span>
                    <span>DC Fast: ${life.dcfc.toFixed(1)} kWh</span>
                  </div>
                </div>
              `
            : nothing}

          ${Number.isFinite(blendedRate)
            ? html`
                <div class="session-ftr">
                  <span>Monthly Blended Rate</span>
                  <span style="color:var(--kia-text-primary);">${cur}${blendedRate.toFixed(3)}/kWh</span>
                </div>
              `
            : nothing}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">COST &amp; EFFICIENCY INSIGHTS</span>
            <span class="kia-badge emerald">SAVE ${cur}${homeSave.toFixed(0)} AT HOME</span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">PER 100 ${h.distUnit.toUpperCase()}</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${cur}${per100Cost.toFixed(2)}</div>
              <div class="kia-tile-sub">@ ${effCalc.toFixed(1)} ${h.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">HOME 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${cur}${homeFillCost.toFixed(2)}</div>
              <div class="kia-tile-sub">${cur}${homeRate.toFixed(3)}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">DC FAST 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${cur}${dcFillCost.toFixed(2)}</div>
              <div class="kia-tile-sub">${cur}${dcRateVal.toFixed(2)}/kWh</div>
            </div>
          </div>
        </section>
      </div>

      <!-- Column 2 (History): Persistent Session History Ledger + Atelier-Framed 6-Hour Charge Power Graph -->
      <div class="kia-studio-col kia-tablet-reveal ${activeTab !== "history" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">CHARGING SESSION HISTORY</span>
            <span class="kia-badge ${history.length > 0 ? "sky" : ""}">
              ${history.length > 0 ? `LAST ${history.length}` : "READY"}
            </span>
          </div>
          ${history.length > 0
            ? html`
                <div class="sess-ledger">
                  ${history.map((rec) => {
                    const src = String(rec.source || "VEHICLE").toUpperCase();
                    const badgeCls = src === "DCFC" ? "sky" : src === "EVSE" ? "emerald" : "";
                    const kwh = Number(rec.kwh || 0);
                    const cost = Number(rec.cost || 0);
                    const sSoc = Number(rec.start_soc);
                    const eSoc = Number(rec.end_soc);
                    const socTxt = Number.isFinite(sSoc) && Number.isFinite(eSoc) && eSoc > 0 ? `${Math.round(sSoc)}% → ${Math.round(eSoc)}%` : "";
                    const peakKw = Number(rec.peak_kw || 0);
                    const loc = String(rec.location || "").trim();
                    const ago = rec.ended_at ? formatTimeAgo(rec.ended_at) : "";
                    const metaBits = [socTxt, peakKw > 0.5 ? `${peakKw.toFixed(1)} kW` : "", loc, ago].filter(Boolean);
                    return html`
                      <div class="sess-row">
                        <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
                          <div style="display:flex;align-items:center;gap:6px;">
                            <span class="kia-badge ${badgeCls}" style="padding:2px 7px;font-size:10px;">${src}</span>
                            <span
                              style="font-size:12px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                            >
                              ${socTxt || loc || "Completed Session"}
                            </span>
                          </div>
                          <div
                            style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                          >
                            ${metaBits.filter((b) => b !== socTxt).join(" · ") || "Logged automatically"}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div style="font-size:13px;font-weight:800;color:var(--kia-text-primary);">
                            +${kwh.toFixed(1)} kWh
                          </div>
                          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);">
                            ${cur}${cost.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    `;
                  })}
                </div>
              `
            : html`
                <div
                  style="padding:18px 12px;border-radius:12px;background:var(--kia-inset-alt);border:1px dashed var(--kia-border-soft);text-align:center;"
                >
                  <div style="font-size:12px;font-weight:700;color:var(--kia-text-primary);">No completed sessions logged yet</div>
                  <div style="font-size:11px;font-weight:500;color:var(--kia-text-muted);margin-top:4px;line-height:1.4;">
                    Completed AC and DC charging sessions are automatically recorded here and mirrored to Home Assistant Energy sensors.
                  </div>
                </div>
              `}
        </section>

        <!-- Atelier-Framed 6-Hour Charge Power Graph (matching uppercase eyebrow, zero mismatched HA header) -->
        <section class="kia-card" style="padding-bottom:10px;">
          <div class="kia-card-hdr" style="margin-bottom:6px;">
            <span class="kia-eyebrow">6-HOUR CHARGE POWER (KW)</span>
            <span class="kia-badge sky">${chg ? "LIVE CURVE" : "6H HISTORY"}</span>
          </div>
          <kia-ha-card-embed
            frameless
            style="min-height:196px;"
            .hass=${h.hass}
            .cardConfig=${graphConfig}
            fallbackText="6-Hour Charge Power graph unavailable."
          ></kia-ha-card-embed>
        </section>
      </div>
    </div>
  `;
}

/** Studio 5: Departure Planner (Multi-Slot Schedules · Skip Next · Weather Comfort · 3-Step Timeline) */
export function renderDepartureStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const enabled = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const skipNext = h.skipNextDeparture;
  const slots = h.departureSlots;
  const nextDep = h.nextDeparture;
  const comfortMode = h.departureComfortMode;

  const slotHost = host as unknown as { _depSlotIdx?: number; requestUpdate?: () => void };
  const defaultIdx = Math.max(0, slots.findIndex((s) => s.enabled));
  const rawIdx = typeof slotHost._depSlotIdx === "number" ? slotHost._depSlotIdx : defaultIdx;
  const activeIdx = Math.min(Math.max(0, rawIdx), Math.max(0, slots.length - 1));
  const activeSlot: DepartureSlot = slots[activeIdx] || {
    id: "commute",
    name: "Commute",
    enabled: true,
    time: h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`),
    days: [0, 1, 2, 3, 4],
  };

  const selectSlot = (idx: number) => {
    fireHaptic(host, "light");
    slotHost._depSlotIdx = idx;
    slotHost.requestUpdate?.();
  };

  const saveSlots = (updated: DepartureSlot[], mirrorPrimaryTime?: string) => {
    void h.callCockpit("update_config", { departure_slots: updated });
    if (mirrorPrimaryTime) {
      void h.setEntityValue("time", "departure_ready_by", mirrorPrimaryTime, `input_datetime.${p}_ready_by`);
    }
  };

  const updateActiveSlot = (patch: Partial<DepartureSlot>) => {
    const next = slots.map((s, idx) => (idx === activeIdx ? { ...s, ...patch } : s));
    saveSlots(next, activeIdx === 0 && patch.time ? patch.time : undefined);
  };

  const readyEid = h.cockpitEntity("time", "departure_ready_by", `input_datetime.${p}_ready_by`);
  const readyRaw = activeSlot.time || h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`);
  const ready12 = formatTime12h(readyRaw);

  const rawLead = Math.round(h.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${p}_departure_lead`));
  const lead = Math.round(getOptimisticNumber(host, `dep_lead:${p}`, rawLead));
  const rawDepTemp = h.departureTemp;
  const depTemp = Math.round(getOptimisticNumber(host, `dep_temp:${p}`, rawDepTemp));
  const rawBuffer = Math.round(h.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${p}_departure_buffer`));
  const buffer = Math.round(getOptimisticNumber(host, `dep_buf:${p}`, rawBuffer));
  const rawHomeKw = Math.max(1.4, h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`));
  const homeKw = getOptimisticNumber(host, `dep_home_kw:${p}`, rawHomeKw);

  const socDep = Math.min(100, Math.max(0, h.num(`sensor.${p}_ev_battery_level`, 0)));
  const acLimDep = Math.round(h.num(`number.${p}_ac_charging_limit`, 80));
  const battKwhDep = Math.max(20, h.batteryKwh);
  const fallbackEDep = socDep > 0 && socDep < acLimDep ? ((acLimDep - socDep) / 100) * battKwhDep : 0;
  const rawEDep = h.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${p}_energy_to_limit`);
  const eToLim = Math.max(0, Number.isFinite(rawEDep) ? rawEDep : fallbackEDep);
  const chgMin = eToLim > 0.2 ? Math.round((eToLim / homeKw) * 60) : 0;
  const chargeStart12 = eToLim > 0.2 ? formatTime12h(shiftTimeLocal(readyRaw, -(buffer + chgMin))) : "At Cap";
  const precond12 = formatTime12h(shiftTimeLocal(readyRaw, -lead));

  const dayLetters = ["M", "T", "W", "T", "F", "S", "S"];
  const isWeekdays = activeSlot.days.length === 5 && [0, 1, 2, 3, 4].every((d) => activeSlot.days.includes(d));
  const isDaily = activeSlot.days.length === 7;
  const isWeekend = activeSlot.days.length === 2 && activeSlot.days.includes(5) && activeSlot.days.includes(6);
  const daysSummary = isDaily
    ? "Every Day"
    : isWeekdays
      ? "Mon–Fri"
      : isWeekend
        ? "Sat–Sun"
        : activeSlot.days.length === 0
          ? "No days"
          : activeSlot.days.map((d) => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][d] || "").join(", ");

  const nextBadge = !enabled
    ? "STANDBY"
    : skipNext || nextDep.skipped
      ? "NEXT SKIPPED"
      : nextDep.ready_by
        ? `${nextDep.weekday ? `${nextDep.weekday.toUpperCase()} ` : ""}${formatTime12h(nextDep.ready_by)}`
        : `${daysSummary.toUpperCase()} · ARMED`;

  const outdoor = h.outdoorTemp;
  const presets = [
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" },
  ];

  const comfortModes = [
    { val: "Auto by Weather", lbl: "Auto Weather", ic: "mdi:weather-partly-cloudy" },
    { val: "Winter Preset", lbl: "Winter", ic: "mdi:snowflake" },
    { val: "Summer Preset", lbl: "Summer", ic: "mdi:white-balance-sunny" },
    { val: "Cabin Only", lbl: "Cabin Only", ic: "mdi:fan" },
  ];

  return html`
    <div class="kia-studio">
      <!-- Column 1: Hero Toggle + Skip Next + Multi-Slot Schedule Editor + 3-Step Timeline -->
      <div class="kia-studio-col">
        <button
          type="button"
          class="kia-btn dep-hero-toggle ${enabled ? "active" : ""}"
          aria-pressed=${enabled}
          @click=${() => {
            fireHaptic(host, "medium");
            void h.setEntityValue("switch", "departure_planner", !enabled, `input_boolean.${p}_departure_enabled`);
          }}
        >
          <div class="dep-icon-box">
            <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:21px"></ha-icon>
          </div>
          <div style="min-width:0;">
            <div style="font-size:15.5px;font-weight:800;">Departure Planner</div>
            <div
              style="font-size:11px;font-weight:600;margin-top:2px;color:${enabled ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${enabled
                ? skipNext
                  ? "Armed · Next departure skipped once"
                  : "Active · Multi-slot cabin & charge automation"
                : "Tap to enable scheduled preconditioning & charge finish"}
            </div>
          </div>
          <span class="kia-badge ${enabled ? (skipNext ? "amber" : "emerald") : ""}">
            ${enabled ? (skipNext ? "SKIP 1×" : "ON") : "OFF"}
          </span>
        </button>

        ${enabled
          ? html`
              <button
                type="button"
                class="kia-btn kia-pill-btn ${skipNext ? "active-amber" : ""}"
                style="height:38px;border-radius:14px;width:100%;font-size:11.5px;"
                aria-pressed=${skipNext}
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("switch", "skip_next_departure", !skipNext);
                  showToast(
                    host,
                    !skipNext ? "Next departure will be skipped once." : "Next departure restored.",
                    !skipNext ? "warning" : "success",
                  );
                }}
              >
                <ha-icon icon=${skipNext ? "mdi:calendar-remove" : "mdi:skip-next-circle-outline"} style="--mdc-icon-size:16px"></ha-icon>
                ${skipNext ? "Skipping Next Departure · Tap to Resume" : "Skip Next Departure Only (1×)"}
              </button>
            `
          : nothing}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="kia-eyebrow">DEPARTURE SCHEDULES</span>
            <span class="kia-badge ${enabled ? (skipNext ? "amber" : "emerald") : ""}">${nextBadge}</span>
          </div>

          <!-- 3-Slot Selector -->
          <div class="kia-grid-3" style="gap:7px;">
            ${slots.map(
              (sl, idx) => html`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${idx === activeIdx ? "active-sky" : ""}"
                  style="height:44px;border-radius:13px;flex-direction:column;gap:1px;padding:4px;"
                  aria-pressed=${idx === activeIdx}
                  @click=${() => selectSlot(idx)}
                >
                  <span style="font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">
                    <span
                      style="width:5px;height:5px;border-radius:999px;background:${sl.enabled ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"};"
                    ></span>
                    ${sl.name}
                  </span>
                  <span class="kia-num" style="font-size:10px;font-weight:600;opacity:0.82;">${formatTime12h(sl.time)}</span>
                </button>
              `,
            )}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;border-top:1px solid var(--kia-border-soft);">
            <span style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);">${activeSlot.name} Slot</span>
            <button
              type="button"
              class="kia-btn kia-badge ${activeSlot.enabled ? "emerald" : ""}"
              aria-pressed=${activeSlot.enabled}
              @click=${() => {
                fireHaptic(host, "light");
                updateActiveSlot({ enabled: !activeSlot.enabled });
              }}
            >
              ${activeSlot.enabled ? "Slot Enabled" : "Slot Disabled"}
            </button>
          </div>

          <div style="display:grid;grid-template-columns:56px 1fr 56px;gap:8px;align-items:center;">
            <button
              type="button"
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
                fireHaptic(host, "light");
                updateActiveSlot({ time: shiftTimeLocal(readyRaw, -15) });
              }}
            >
              -15m
            </button>
            <button
              type="button"
              class="kia-btn kia-num"
              style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:17px;font-weight:900;color:var(--kia-text-primary);width:100%;"
              @click=${() => {
                if (activeIdx !== 0) return;
                fireHaptic(host, "light");
                openMoreInfo(host, readyEid);
              }}
            >
              ${ready12}
            </button>
            <button
              type="button"
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
                fireHaptic(host, "light");
                updateActiveSlot({ time: shiftTimeLocal(readyRaw, 15) });
              }}
            >
              +15m
            </button>
          </div>

          <!-- 7-Day Schedule Pill Strip -->
          <div class="day-strip" role="group" aria-label="Schedule days">
            ${dayLetters.map((ltr, dIdx) => {
              const on = activeSlot.days.includes(dIdx);
              return html`
                <button
                  type="button"
                  class="kia-btn day-pill ${on ? "active" : ""}"
                  aria-pressed=${on}
                  @click=${() => {
                    fireHaptic(host, "light");
                    const nextDays = on
                      ? activeSlot.days.filter((d) => d !== dIdx)
                      : [...activeSlot.days, dIdx].sort((a, b) => a - b);
                    updateActiveSlot({ days: nextDays });
                  }}
                >
                  ${ltr}
                </button>
              `;
            })}
          </div>

          <div class="kia-grid-3" style="gap:7px;">
            ${presets.map(
              (pr) => html`
                <button
                  type="button"
                  class="kia-btn dep-chip ${readyRaw.startsWith(pr.val.slice(0, 5)) ? "active" : ""}"
                  @click=${() => {
                    fireHaptic(host, "light");
                    updateActiveSlot({ time: pr.val });
                  }}
                >
                  ${pr.lbl}
                </button>
              `,
            )}
          </div>
        </section>

        <!-- Crisp 3-Step Departure Timeline Strip -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">DEPARTURE TIMELINE</span>
            <span class="kia-badge ${activeSlot.enabled && enabled ? "emerald" : ""}">${activeSlot.name.toUpperCase()}</span>
          </div>
          <div class="dep-timeline">
            <div class="dep-step">
              <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:17px;color:var(--kia-accent-emerald);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">EST. CHARGE</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${chargeStart12}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-emerald);margin-top:2px;">
                ${eToLim > 0.2 ? `+${eToLim.toFixed(1)} kWh` : "Ready"}
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:fan" style="--mdc-icon-size:17px;color:var(--kia-accent-sky);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">PRECONDITION</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${precond12}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-sky);margin-top:2px;">
                ${depTemp}${h.tempUnit} · -${lead}m
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:flag-checkered" style="--mdc-icon-size:17px;color:var(--kia-accent-purple);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">READY BY</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${ready12}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-purple);margin-top:2px;">
                ${daysSummary}
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Column 2: Weather/Preset Comfort Mode + Cabin Temp + Climate Lead + Charge Buffer & Home Charger Power -->
      <div class="kia-studio-col">
        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">PRECONDITIONING COMFORT</span>
            <span class="kia-badge sky kia-num">
              ${Number.isFinite(outdoor) ? `OUTSIDE ${Math.round(outdoor)}${h.tempUnit}` : comfortMode.toUpperCase()}
            </span>
          </div>
          <div class="kia-grid-2" style="gap:7px;">
            ${comfortModes.map((cm) => {
              const on = comfortMode === cm.val;
              return html`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${on ? "active-sky" : ""}"
                  style="height:38px;border-radius:12px;font-size:11px;"
                  aria-pressed=${on}
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.setEntityValue("select", "departure_comfort_mode", cm.val);
                  }}
                >
                  <ha-icon icon=${cm.ic} style="--mdc-icon-size:15px"></ha-icon>
                  ${cm.lbl}
                </button>
              `;
            })}
          </div>
          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);line-height:1.4;">
            ${comfortMode === "Auto by Weather"
              ? "Automatically applies Winter preset in freezing weather, Summer preset in hot weather, or Cabin Only in mild weather."
              : comfortMode === "Winter Preset"
                ? "Always runs your saved Winter climate preset (defrost, heated wheel & seats) before departure."
                : comfortMode === "Summer Preset"
                  ? "Always runs your saved Summer climate preset (cabin cooling & seat ventilation) before departure."
                  : "Preconditions cabin temperature only without seat or wheel presets."}
          </div>
          ${h.workdayEntity || h.calendarEntity
            ? html`
                <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                  ${h.workdayEntity ? html`<span class="kia-badge">WORKDAY GUARD</span>` : nothing}
                  ${h.calendarEntity ? html`<span class="kia-badge sky">CALENDAR LINKED</span>` : nothing}
                </div>
              `
            : nothing}
        </section>

        <div class="kia-grid-2" style="gap:10px;">
          <section class="kia-card" style="padding:14px 11px;">
            <div class="kia-tile-cap" style="margin-bottom:10px;">CABIN TEMP</div>
            <div style="display:grid;grid-template-columns:34px minmax(0,1fr) 34px;gap:5px;align-items:center;">
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Decrease departure cabin temperature"
                @click=${() => {
                  const lo = h.isFahrenheit ? 62 : 17;
                  const nxt = Math.max(lo, depTemp - 1);
                  setOptimisticNumber(host, `dep_temp:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.callCockpit("step_departure_temp", { delta: -1 });
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-orange);white-space:nowrap;padding:0 4px;"
              >
                ${depTemp}${h.tempUnit}
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase departure cabin temperature"
                @click=${() => {
                  const hi = h.isFahrenheit ? 82 : 27;
                  const nxt = Math.min(hi, depTemp + 1);
                  setOptimisticNumber(host, `dep_temp:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.callCockpit("step_departure_temp", { delta: 1 });
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
            </div>
          </section>

          <section class="kia-card" style="padding:14px 11px;">
            <div class="kia-tile-cap" style="margin-bottom:10px;">CLIMATE LEAD</div>
            <div style="display:grid;grid-template-columns:34px minmax(0,1fr) 34px;gap:5px;align-items:center;">
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Decrease climate preconditioning lead"
                @click=${() => {
                  const nxt = Math.max(5, lead - 5);
                  setOptimisticNumber(host, `dep_lead:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_preconditioning_lead", nxt, `input_number.${p}_departure_lead`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-sky);white-space:nowrap;padding:0 4px;"
              >
                ${lead} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase climate preconditioning lead"
                @click=${() => {
                  const nxt = Math.min(60, lead + 5);
                  setOptimisticNumber(host, `dep_lead:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_preconditioning_lead", nxt, `input_number.${p}_departure_lead`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
            </div>
          </section>
        </div>

        <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <div class="kia-tile-cap" style="margin-bottom:10px;">CHARGE FINISH BUFFER</div>
            <div style="display:grid;grid-template-columns:40px 1fr 40px;gap:8px;align-items:center;">
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                aria-label="Decrease charge finish buffer"
                @click=${() => {
                  const nxt = Math.max(0, buffer - 5);
                  setOptimisticNumber(host, `dep_buf:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_charge_buffer", nxt, `input_number.${p}_departure_buffer`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:15px;font-weight:900;color:var(--kia-accent-emerald);"
              >
                ${buffer} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                aria-label="Increase charge finish buffer"
                @click=${() => {
                  const nxt = Math.min(60, buffer + 5);
                  setOptimisticNumber(host, `dep_buf:${p}`, nxt);
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_charge_buffer", nxt, `input_number.${p}_departure_buffer`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="cfg-row">
            <div>
              <div style="font-size:11.5px;font-weight:800;">Home Charger Power</div>
              <div style="font-size:10px;color:var(--kia-text-muted);margin-top:2px;">Assumed kW for charge start timing</div>
            </div>
            <div style="width:132px;">
              <div class="kia-stepper">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease home charger power"
                  @click=${() => {
                    const nxt = Math.max(1.4, Number((homeKw - 0.4).toFixed(1)));
                    setOptimisticNumber(host, `dep_home_kw:${p}`, nxt);
                    fireHaptic(host, "light");
                    void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                </button>
                <span class="kia-step-val" style="font-size:12px;">${homeKw.toFixed(1)} kW</span>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase home charger power"
                  @click=${() => {
                    const nxt = Math.min(19.2, Number((homeKw + 0.4).toFixed(1)));
                    setOptimisticNumber(host, `dep_home_kw:${p}`, nxt);
                    fireHaptic(host, "light");
                    void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

/** Studio 6: Vehicle Location & Quick Find (Closer zoom 17 + 1:1 Map + Adaptive 2-col split sheet on tablet) */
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
  const syncAge = formatTimeAgo(h.str(`sensor.${p}_last_updated_at`) || tracker?.last_updated);
  const mapTheme = h.themeMode === "Dark" ? "dark" : h.themeMode === "Light" ? "light" : "auto";
  const mapConfig = {
    type: "map",
    theme_mode: mapTheme,
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: `device_tracker.${p}_location` }],
  };

  return html`
    <div class="kia-studio">
      <!-- Column 1: Closer 1:1 Interactive Native Home Assistant Map (zoom 17) -->
      <div class="kia-studio-col">
        <kia-ha-card-embed
          style="--kia-embed-radius:20px;"
          .hass=${h.hass}
          .cardConfig=${mapConfig}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>
      </div>

      <!-- Column 2: Parked Status + Quick Find Actions + Navigation + Telemetry & GPS Refresh -->
      <div class="kia-studio-col">
        <section class="kia-card" style="padding:15px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;width:100%;">
            <div style="min-width:0;text-align:left;">
              <div style="font-size:14.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${geo.primaryTitle}
              </div>
              <div class="loc-sub-clamp">${geo.subtitle}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
              <span class="kia-badge ${h.locked ? "emerald" : "amber"}">${h.locked ? "SECURED" : "UNLOCKED"}</span>
              ${parkedChip
                ? html`<span class="kia-badge ${isDriving ? "sky" : ""}">${parkedChip}</span>`
                : nothing}
            </div>
          </div>
        </section>

        ${h.capabilities.hazard_lights || h.capabilities.horn_lights
          ? html`
              <div class=${h.capabilities.hazard_lights && h.capabilities.horn_lights ? "kia-grid-2" : ""}>
                ${h.capabilities.hazard_lights
                  ? html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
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
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
                        @click=${() => {
                          requestConfirm(host, {
                            title: "Sound Horn & Flash Lights?",
                            message: `Trigger remote horn and hazard lights on ${h.liveVehicleName} to help locate it nearby.`,
                            confirmLabel: "Horn & Lights",
                            tone: "amber",
                            onConfirm: () => {
                              fireHaptic(host, "heavy");
                              void h.callCockpit("safe_action", {
                                target_action: "button.press",
                                target_entity: `button.${p}_start_hazard_lights_and_horn`,
                              });
                            },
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

        ${hasCoords
          ? html`
              <div class="kia-grid-2">
                <a
                  class="kia-btn kia-pill-btn active-sky map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${appleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:apple" style="--mdc-icon-size:17px"></ha-icon>
                  Apple Maps
                </a>
                <a
                  class="kia-btn kia-pill-btn active-emerald map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:17px"></ha-icon>
                  Google Maps
                </a>
              </div>
            `
          : nothing}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">TELEMETRY &amp; GPS</span>
            <span class="kia-badge ${hasCoords ? "emerald" : ""}">${hasCoords ? "GPS FIX" : "NO FIX"}</span>
          </div>
          <div class="kia-grid-2" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">LAST SYNC</div>
              <div class="kia-tile-val" style="font-size:14px;color:var(--kia-text-primary);">${syncAge}</div>
              <div class="kia-tile-sub">Kia Connect</div>
            </div>
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">STATUS</div>
              <div class="kia-tile-val" style="font-size:14px;color:${isDriving ? "var(--kia-accent-sky)" : "var(--kia-text-primary)"};">
                ${isDriving ? "Driving" : parkedDur || "Parked"}
              </div>
              <div class="kia-tile-sub">${h.locked ? "Doors locked" : "Doors unlocked"}</div>
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn"
            style="height:42px;border-radius:999px;width:100%;font-size:12px;"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.callCockpit("refresh_vehicle");
            }}
          >
            <ha-icon icon="mdi:refresh" style="--mdc-icon-size:17px;color:var(--kia-accent-sky)"></ha-icon>
            Refresh GPS
          </button>
        </section>
      </div>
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
  const rawHomeKw = h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`);
  const homeKw = getOptimisticNumber(host, `cfg_home_kw:${p}`, rawHomeKw);
  const soc = Math.min(100, Math.max(0, Math.round(h.num(`sensor.${p}_ev_battery_level`, 74))));
  const acLim = Math.round(h.num(`number.${p}_ac_charging_limit`, 80));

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
  const socBarFill =
    h.socBarStyle === "Minimalist"
      ? "linear-gradient(90deg,light-dark(#64748b,#94a3b8),light-dark(#1e293b,#f1f5f9))"
      : h.socBarStyle === "Mint-Emerald"
        ? "linear-gradient(90deg,light-dark(#0d9488,#2dd4bf),light-dark(#10b981,#34d399))"
        : "linear-gradient(90deg,light-dark(#15803d,#16a34a),light-dark(#22c55e,#4ade80))";

  const renderLivePreview = (showCrosshair: boolean) => html`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${vName}</span>
        ${showCrosshair
          ? html`
              <span class="kia-badge amber kia-num">
                Port ${pxN.toFixed(1)}%, ${pyN.toFixed(1)}% · ${isR ? "Right" : "Left"}
              </span>
            `
          : html`<span class="kia-badge sky">${themePill}</span>`}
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
          ${showCrosshair
            ? svg`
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
              `
            : nothing}
        </svg>
      </div>
    </section>
  `;

  const customEvse = h.evseCustomEntities;
  const sc = h.smartCharge;

  return html`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Configuration sections"
        @keydown=${handleTablistKeydown}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "appearance"}
          @click=${() => setTab("appearance")}
        >
          Appearance
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "vehicle"}
          @click=${() => setTab("vehicle")}
        >
          Vehicle
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "charger"}
          @click=${() => setTab("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${activeTab === "appearance"
        ? html`
            <div class="kia-studio-col">
              ${renderLivePreview(false)}

              <!-- Live SoC Bar & Layout Preview (balances Col 1 against Col 2 on tablet) -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">SOC BAR &amp; LAYOUT PREVIEW</span>
                  <span class="kia-badge">${h.socBarStyle.toUpperCase()}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;">
                    <span class="kia-num" style="font-size:20px;font-weight:900;color:var(--kia-text-primary);">${soc}%</span>
                    <span class="kia-num" style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">AC Limit ${acLim}%</span>
                  </div>
                  <div
                    style="position:relative;height:9px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;"
                  >
                    <div style="width:${soc}%;height:100%;border-radius:999px;background:${socBarFill};"></div>
                    <div
                      style="position:absolute;top:0;bottom:0;left:${Math.min(98, acLim)}%;width:2px;background:var(--kia-text-primary);opacity:0.75;"
                    ></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:600;color:var(--kia-text-muted);">
                    <span>Parked / AC Fill</span>
                    <span style="display:inline-flex;align-items:center;gap:4px;">
                      <span style="width:7px;height:7px;border-radius:999px;background:var(--kia-accent-sky);"></span>
                      DC Fast shifts to Electric Blue
                    </span>
                  </div>
                </div>
                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);font-size:11px;font-weight:600;color:var(--kia-text-secondary);"
                >
                  <span>Active Wide Layout</span>
                  <span style="font-weight:800;color:var(--kia-text-primary);">${h.tabletLayout}</span>
                </div>
              </section>
            </div>

            <div class="kia-studio-col">
              <!-- Appearance & Theme -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
                  <span class="kia-badge sky">${themePill}</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
                  ${(
                    [
                      { m: "Auto", ic: "mdi:theme-light-dark" },
                      { m: "Dark", ic: "mdi:weather-night" },
                      { m: "Light", ic: "mdi:white-balance-sunny" },
                    ] as const
                  ).map(
                    (opt) => html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${theme === opt.m ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${theme === opt.m}
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.setEntityValue("select", "theme_mode", opt.m, `input_select.${p}_theme_mode`);
                        }}
                      >
                        <ha-icon icon=${opt.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${opt.m}
                      </button>
                    `,
                  )}
                </div>

                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span class="kia-eyebrow">SOC BAR STYLE</span>
                  <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted);">Blue = DC Fast</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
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
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:36px;font-size:10.5px;padding:0 4px;${on ? opt.activeStyle : ""}"
                        aria-pressed=${on}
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

                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span class="kia-eyebrow">TABLET / WIDE LAYOUT</span>
                  <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted);">Phone stays 1-col</span>
                </div>
                <div class="kia-grid-4" style="gap:6px;">
                  ${(
                    [
                      { val: "Auto", lbl: "Auto" },
                      { val: "2-Col Split", lbl: "2-Col Split" },
                      { val: "Hero Focus", lbl: "Hero Focus" },
                      { val: "3-Col Wide", lbl: "3-Col Wide" },
                    ] as const
                  ).map((opt) => {
                    const on = h.tabletLayout === opt.val;
                    return html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${on ? "active-sky" : ""}"
                        style="height:36px;font-size:10px;padding:0 3px;"
                        aria-pressed=${on}
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.setEntityValue("select", "tablet_layout", opt.val);
                          void h.callCockpit("update_config", { tablet_layout: opt.val });
                        }}
                      >
                        ${opt.lbl}
                      </button>
                    `;
                  })}
                </div>
              </section>

              <!-- Closure Alerts & Currency -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                <div class="kia-eyebrow">CLOSURE ALERTS &amp; CURRENCY</div>
                <div class="kia-grid-2" style="gap:7px;">
                  ${(
                    [
                      { cs: "Silhouette Pins", ic: "mdi:map-marker-radius-outline" },
                      { cs: "Universal Pill", ic: "mdi:tag-outline" },
                    ] as const
                  ).map(
                    (opt) => html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${closureStyle === opt.cs ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${closureStyle === opt.cs}
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.setEntityValue("select", "closure_indicator_style", opt.cs, `input_select.${p}_closure_style`);
                        }}
                      >
                        <ha-icon icon=${opt.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${opt.cs}
                      </button>
                    `,
                  )}
                </div>

                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                  ${(["$", "€", "£", "C$", "A$"] as const).map(
                    (sym) => html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${currency === sym ? "active-emerald" : ""}"
                        style="height:34px;padding:0;font-size:11.5px;"
                        aria-pressed=${currency === sym}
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
            </div>
          `
        : activeTab === "vehicle"
          ? html`
              <div class="kia-studio-col">
                ${renderLivePreview(true)}

                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;">
                      <span>Port Horizontal (X)</span>
                      <span class="kia-num">${pxN.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="95"
                      step="0.2"
                      aria-label="Port Horizontal X Offset"
                      .value=${String(pxN)}
                      @change=${(e: Event) => {
                        const v = Number((e.target as HTMLInputElement).value);
                        void h.setEntityValue("number", "charge_port_x_offset", v, `input_number.${p}_port_x`);
                      }}
                    />
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;margin-top:4px;">
                      <span>Port Vertical (Y)</span>
                      <span class="kia-num">${pyN.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="0.2"
                      aria-label="Port Vertical Y Offset"
                      .value=${String(pyN)}
                      @change=${(e: Event) => {
                        const v = Number((e.target as HTMLInputElement).value);
                        void h.setEntityValue("number", "charge_port_y_offset", v, `input_number.${p}_port_y`);
                      }}
                    />
                  </div>
                </section>
              </div>

              <div class="kia-studio-col">
                <!-- Charging Visual, Cable Side, Crosshair & Equal Model Pickers -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="kia-eyebrow">CHARGING VISUAL &amp; PORT</div>
                  <div class="kia-grid-3" style="gap:7px;">
                    ${(
                      [
                        { st: "Tether", ic: "mdi:sine-wave" },
                        { st: "Wallbox", ic: "mdi:ev-station" },
                        { st: "Beacon", ic: "mdi:broadcast" },
                      ] as const
                    ).map(
                      (opt) => html`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${animStyle === opt.st ? "active-emerald" : ""}"
                          style="height:36px;font-size:11px;"
                          aria-pressed=${animStyle === opt.st}
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.setEntityValue("select", "charge_animation_style", opt.st, `input_select.${p}_charge_anim_style`);
                          }}
                        >
                          <ha-icon icon=${opt.ic} style="--mdc-icon-size:15px"></ha-icon>
                          ${opt.st}
                        </button>
                      `,
                    )}
                  </div>

                  <div class="kia-grid-3" style="gap:7px;">
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${portSide === "Left" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${portSide === "Left"}
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("select", "charge_port_side", "Left", `input_select.${p}_port_side`);
                      }}
                    >
                      <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Left
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${portSide === "Right" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${portSide === "Right"}
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("select", "charge_port_side", "Right", `input_select.${p}_port_side`);
                      }}
                    >
                      <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Right
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${calibrate ? "active-amber" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${calibrate}
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("switch", "calibrate_charge_port_crosshair", !calibrate, `input_boolean.${p}_calibrate_port`);
                      }}
                    >
                      <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:15px"></ha-icon>
                      Crosshair
                    </button>
                  </div>

                  <div class="kia-grid-4" style="gap:7px;">
                    ${models.map(
                      (m) => html`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${vName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                          style="height:34px;font-size:10.5px;padding:0 4px;"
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

                <!-- Editable Vehicle Name & Custom Hero Image Path -->
                <section class="kia-card">
                  <div class="kia-card-hdr" style="margin-bottom:9px;">
                    <span class="kia-eyebrow">VEHICLE IDENTITY &amp; HERO</span>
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
              </div>
            `
          : html`
              <div class="kia-studio-col">
                <!-- Pack, Energy Rates & Alerts -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                    <button
                      type="button"
                      class="kia-btn kia-badge ${alertsOn ? "emerald" : ""}"
                      aria-pressed=${alertsOn}
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.setEntityValue("switch", "alerts", !alertsOn, `input_boolean.${p}_notifications`);
                      }}
                    >
                      ${alertsOn ? "Push Alerts ON" : "Push Alerts OFF"}
                    </button>
                  </div>

                  <div class="kia-grid-3" style="gap:7px;">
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
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <span style="font-size:11.5px;font-weight:800;">Home Charger Power</span>
                      <div style="width:132px;">
                        <div class="kia-stepper">
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Decrease home charger power"
                            @click=${() => {
                              const nxt = Math.max(1.4, Number((homeKw - 0.2).toFixed(1)));
                              setOptimisticNumber(host, `cfg_home_kw:${p}`, nxt);
                              fireHaptic(host, "light");
                              void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                            }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val kia-num" style="font-size:12px;">${homeKw.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Increase home charger power"
                            @click=${() => {
                              const nxt = Math.min(19.2, Number((homeKw + 0.2).toFixed(1)));
                              setOptimisticNumber(host, `cfg_home_kw:${p}`, nxt);
                              fireHaptic(host, "light");
                              void h.setEntityValue("number", "home_charge_rate", nxt, `input_number.${p}_home_charge_kw`);
                            }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div class="kia-grid-4" style="gap:6px;">
                      ${([7.2, 9.6, 11.5, 19.2] as const).map(
                        (kw) => html`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${Math.abs(homeKw - kw) < 0.09 ? "active-sky" : ""}"
                            style="height:32px;font-size:10.5px;padding:0 2px;"
                            @click=${() => {
                              setOptimisticNumber(host, `cfg_home_kw:${p}`, kw);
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
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:11.5px;font-weight:800;">Low 12V Warning Threshold</span>
                      <span class="kia-badge amber kia-num">${low12v}%</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                      ${([50, 55, 60, 65, 70] as const).map(
                        (pct) => html`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${low12v === pct ? "active-amber" : ""}"
                            style="height:34px;font-size:11px;padding:0;"
                            aria-pressed=${low12v === pct}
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

                <!-- Smart Charging & Departure External Sensors -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">AUTOMATION SENSORS</span>
                    <span class="kia-badge">OPTIONAL</span>
                  </div>
                  <div class="cfg-input-grid">
                    <div class="cfg-field">
                      <label for="kia-cfg-tariff">Tariff Rate Sensor</label>
                      <input
                        id="kia-cfg-tariff"
                        type="text"
                        .value=${sc.tariffEntity}
                        placeholder="sensor.electricity_price"
                        @change=${(e: Event) => {
                          const val = (e.target as HTMLInputElement).value.trim();
                          void h.callCockpit("update_config", { tariff_entity: val });
                        }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-solar">Solar Surplus Sensor</label>
                      <input
                        id="kia-cfg-solar"
                        type="text"
                        .value=${sc.solarEntity}
                        placeholder="sensor.solar_export_kw"
                        @change=${(e: Event) => {
                          const val = (e.target as HTMLInputElement).value.trim();
                          void h.callCockpit("update_config", { solar_surplus_entity: val });
                        }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-weather">Outdoor Weather</label>
                      <input
                        id="kia-cfg-weather"
                        type="text"
                        .value=${h.weatherEntity}
                        placeholder="weather.home"
                        @change=${(e: Event) => {
                          const val = (e.target as HTMLInputElement).value.trim();
                          void h.callCockpit("update_config", { weather_entity: val });
                        }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-workday">Workday Sensor</label>
                      <input
                        id="kia-cfg-workday"
                        type="text"
                        .value=${h.workdayEntity}
                        placeholder="binary_sensor.workday_sensor"
                        @change=${(e: Event) => {
                          const val = (e.target as HTMLInputElement).value.trim();
                          void h.callCockpit("update_config", { workday_entity: val });
                        }}
                      />
                    </div>
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-calendar">Departure Calendar</label>
                    <input
                      id="kia-cfg-calendar"
                      type="text"
                      .value=${h.calendarEntity}
                      placeholder="calendar.commute"
                      @change=${(e: Event) => {
                        const val = (e.target as HTMLInputElement).value.trim();
                        void h.callCockpit("update_config", { calendar_entity: val });
                      }}
                    />
                  </div>
                </section>
              </div>

              <div class="kia-studio-col">
                <!-- Smart Home Charger (EVSE) Auto-Detect & Live Controls -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">VEHICLE &amp; HOME CHARGER</span>
                    <span class="kia-badge ${h.evseEnabled ? "emerald" : ""}">
                      ${h.evseEnabled ? "EVSE LINKED" : "VEHICLE ONLY"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn active-sky"
                      style="height:40px;border-radius:12px;"
                      @click=${() => {
                        fireHaptic(host, "medium");
                        void h.callCockpit("auto_detect_evse");
                        showToast(host, "Scanning Home Assistant for compatible EVSE entities…", "info");
                      }}
                    >
                      <ha-icon icon="mdi:radar" style="--mdc-icon-size:16px"></ha-icon>
                      Auto-Detect
                    </button>

                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${h.evseEnabled ? "active-emerald" : ""}"
                      style="height:40px;border-radius:12px;"
                      aria-pressed=${h.evseEnabled}
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("update_config", { evse_enabled: !h.evseEnabled });
                      }}
                    >
                      <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:16px"></ha-icon>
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

                        ${h.evsePreset === "custom"
                          ? html`
                              <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-pow">Power Sensor</label>
                                  <input
                                    id="kia-cfg-evse-pow"
                                    type="text"
                                    .value=${customEvse.power}
                                    placeholder="sensor.evse_power"
                                    @change=${(e: Event) => {
                                      const val = (e.target as HTMLInputElement).value.trim();
                                      void h.callCockpit("update_config", { evse_power_entity: val });
                                    }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-eng">Energy Sensor</label>
                                  <input
                                    id="kia-cfg-evse-eng"
                                    type="text"
                                    .value=${customEvse.energy}
                                    placeholder="sensor.evse_energy"
                                    @change=${(e: Event) => {
                                      const val = (e.target as HTMLInputElement).value.trim();
                                      void h.callCockpit("update_config", { evse_energy_entity: val });
                                    }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-st">Status Sensor</label>
                                  <input
                                    id="kia-cfg-evse-st"
                                    type="text"
                                    .value=${customEvse.status}
                                    placeholder="sensor.evse_status"
                                    @change=${(e: Event) => {
                                      const val = (e.target as HTMLInputElement).value.trim();
                                      void h.callCockpit("update_config", { evse_status_entity: val });
                                    }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-cost">Cost Sensor</label>
                                  <input
                                    id="kia-cfg-evse-cost"
                                    type="text"
                                    .value=${customEvse.cost}
                                    placeholder="sensor.evse_cost"
                                    @change=${(e: Event) => {
                                      const val = (e.target as HTMLInputElement).value.trim();
                                      void h.callCockpit("update_config", { evse_cost_entity: val });
                                    }}
                                  />
                                </div>
                              </div>
                            `
                          : nothing}

                        <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-ctrl">EVSE Control Switch</label>
                            <input
                              id="kia-cfg-evse-ctrl"
                              type="text"
                              .value=${customEvse.control}
                              placeholder="switch.evse_charging"
                              @change=${(e: Event) => {
                                const val = (e.target as HTMLInputElement).value.trim();
                                void h.callCockpit("update_config", { evse_control_entity: val });
                              }}
                            />
                          </div>
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-amp">EVSE Amps Entity</label>
                            <input
                              id="kia-cfg-evse-amp"
                              type="text"
                              .value=${customEvse.amp}
                              placeholder="number.evse_max_amps"
                              @change=${(e: Event) => {
                                const val = (e.target as HTMLInputElement).value.trim();
                                void h.callCockpit("update_config", { evse_amp_entity: val });
                              }}
                            />
                          </div>
                        </div>
                      `
                    : nothing}
                </section>
              </div>
            `}
    </div>
  `;
}
