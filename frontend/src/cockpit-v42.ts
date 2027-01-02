import { css, html, nothing, TemplateResult } from "lit";
import {
  CockpitHelper,
  discoverKiaVehicles,
  fireHaptic,
  formatTime12h,
  formatTimeAgo,
  navigateSubview,
  requestUndoAction,
  showToast,
} from "./types";

interface ScrubberState {
  dragging: boolean;
  previewPct: number;
  debounceTimer?: number;
  choreoTickTimer?: number;
  tripOpen: boolean;
  tripMiles: number;
}

const hostScrubberMap = new WeakMap<HTMLElement, ScrubberState>();

function getScrubberState(host: HTMLElement, defaultPct: number): ScrubberState {
  let st = hostScrubberMap.get(host);
  if (!st) {
    st = { dragging: false, previewPct: defaultPct, tripOpen: false, tripMiles: 100 };
    hostScrubberMap.set(host, st);
  }
  return st;
}

function requestHostRender(host: HTMLElement): void {
  const litHost = host as unknown as { requestUpdate?: () => void };
  if (typeof litHost.requestUpdate === "function") {
    litHost.requestUpdate();
  }
}

export const cockpitV42Styles = css`
  @layer components {
    .v42-shell {
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 12px 12px 22px;
      background: var(--v42-canvas);
      color: var(--v42-ink);
      border-radius: 26px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .v42-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
      max-width: 480px;
      width: 100%;
      margin: 0 auto;
    }

    .v42-col {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }

    /* Minimal Optical Header Rail */
    .v42-hdr {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 2px 4px;
      min-height: 30px;
    }

    .v42-hdr-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .v42-id-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      max-width: 100%;
      cursor: pointer;
    }

    .v42-vname {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--v42-ink);
      flex-shrink: 0;
    }

    .v42-loc-inline {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--v42-muted);
      min-width: 0;
      overflow: hidden;
    }

    .v42-loc-text {
      display: block;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .v42-ev-switch {
      height: 24px;
      padding: 0 8px;
      border-radius: 999px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink2);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      flex-shrink: 0;
    }

    .v42-hdr-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .v42-sync-btn {
      font-size: 12px;
      font-weight: 500;
      color: var(--v42-muted);
      font-variant-numeric: tabular-nums;
      padding: 4px 6px;
      border-radius: 8px;
      cursor: pointer;
    }

    .v42-sync-btn:hover {
      color: var(--v42-ink);
    }

    .v42-gear-btn {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      background: var(--v42-inset);
      color: var(--v42-ink2);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    /* Unframed Vehicle Stage (zero clip-art wallbox, zero neon blur) */
    .v42-stage {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 174px;
      background: var(--v42-hero-light);
      border-radius: 22px;
      overflow: visible;
    }

    .v42-stage-ground {
      position: absolute;
      inset: 0;
      background: var(--v42-ground-shadow);
      pointer-events: none;
    }

    .v42-car-wrap {
      position: relative;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 396px;
      user-select: none;
      pointer-events: none;
    }

    .v42-car-wrap.is-ev9 {
      transform: scale(1.24) translate(-7.8%, -8.2%);
      transform-origin: center center;
    }

    .v42-car-img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 174px;
      object-fit: contain;
      user-select: none;
      pointer-events: none;
      filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.28));
    }

    .v42-port-beacon {
      position: absolute;
      z-index: 4;
      width: 12px;
      height: 12px;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }

    .v42-car-wrap.is-ev9 .v42-port-beacon {
      transform: translate(-50%, -50%) scale(0.81);
    }

    .v42-port-ring {
      position: absolute;
      inset: 0;
      border-radius: 999px;
      opacity: 0.35;
      @media (prefers-reduced-motion: no-preference) {
        animation: v42-beacon-pulse 2.2s ease-out infinite;
      }
    }

    .v42-port-core {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 8px;
      height: 8px;
      border-radius: 999px;
    }

    .v42-alert-pill {
      position: absolute;
      top: 2px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 700;
      background: color-mix(in srgb, var(--v42-amber) 16%, var(--v42-surface));
      border: 1px solid color-mix(in srgb, var(--v42-amber) 42%, transparent);
      color: var(--v42-amber);
      cursor: pointer;
    }

    /* Hero Scale Typography */
    .v42-metrics {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      padding: 0 4px;
    }

    .v42-range-btn {
      display: inline-flex;
      align-items: baseline;
      gap: 5px;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      border-radius: 10px;
      padding: 2px 4px;
      margin-left: -4px;
    }

    .v42-range-btn:hover {
      background: var(--v42-inset);
    }

    .v42-range-val {
      font-size: 42px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.03em;
      color: var(--v42-ink);
    }

    .v42-range-unit {
      font-size: 14px;
      font-weight: 500;
      color: var(--v42-muted);
    }

    .v42-soc-block {
      text-align: right;
      font-variant-numeric: tabular-nums;
      transition: opacity 150ms ease;
    }

    .v42-soc-block.dimmed {
      opacity: 0.22;
    }

    .v42-soc-val {
      font-size: 24px;
      font-weight: 600;
      line-height: 1.05;
    }

    .v42-limit-sub {
      font-size: 12px;
      font-weight: 500;
      color: var(--v42-muted);
      margin-top: 2px;
    }

    .v42-limit-sub strong {
      color: var(--v42-ink);
      font-weight: 600;
    }

    /* Direct-Manipulation Energy Scrubber (Native <input type="range"> over machined bar) */
    .v42-scrubber-wrap {
      position: relative;
      padding: 0 4px;
      margin-top: 4px;
    }

    .v42-bar-stage {
      position: relative;
      height: 30px;
      display: flex;
      align-items: center;
    }

    .v42-bar-bg {
      position: relative;
      width: 100%;
      height: 10px;
      border-radius: 999px;
      background: var(--v42-track);
      overflow: hidden;
    }

    .v42-bar-soc {
      height: 100%;
      border-radius: 999px;
      transition: width 240ms ease;
    }

    .v42-bar-preview {
      position: absolute;
      top: 0;
      bottom: 0;
      pointer-events: none;
    }

    /* Accessible Native Range Input layered directly over the 0..100% bar */
    input.v42-range-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 30px;
      margin: 0;
      padding: 0;
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      cursor: ew-resize;
      z-index: 3;
    }

    input.v42-range-overlay:focus-visible {
      outline: 2px solid var(--v42-emerald);
      outline-offset: 4px;
      border-radius: 999px;
    }

    input.v42-range-overlay::-webkit-slider-runnable-track {
      height: 10px;
      background: transparent;
      border: 0;
    }

    input.v42-range-overlay::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 22px;
      height: 22px;
      margin-top: -6px;
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--v42-emerald);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28);
      cursor: grab;
    }

    input.v42-range-overlay::-moz-range-track {
      height: 10px;
      background: transparent;
      border: 0;
    }

    input.v42-range-overlay::-moz-range-thumb {
      width: 22px;
      height: 22px;
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--v42-emerald);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28);
      cursor: grab;
    }

    .v42-loupe {
      position: absolute;
      bottom: 32px;
      z-index: 10;
      transform: translateX(-50%);
      background: var(--v42-ink);
      color: var(--v42-surface);
      padding: 5px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.26);
      pointer-events: none;
    }

    .v42-ticks {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 500;
      color: var(--v42-muted);
      font-variant-numeric: tabular-nums;
      margin-top: 2px;
    }

    .v42-boost-bar {
      margin-top: 8px;
      padding: 9px 12px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--v42-amber) 12%, var(--v42-surface));
      border: 1px solid color-mix(in srgb, var(--v42-amber) 34%, transparent);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12px;
    }

    .v42-boost-btn {
      padding: 6px 11px;
      border-radius: 10px;
      background: var(--v42-amber);
      color: #141210;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
    }

    /* Inline "Will I Make It?" Round-Trip Estimator */
    .v42-trip-drawer {
      margin-top: 8px;
      padding: 12px;
      border-radius: 16px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 12px;
    }

    .v42-trip-chips {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }

    .v42-trip-chip {
      height: 32px;
      border-radius: 10px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .v42-trip-chip.active {
      background: color-mix(in srgb, var(--v42-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-sky) 46%, transparent);
      color: var(--v42-sky);
    }

    /* Morning Readiness Bar & Live Cloud Choreography Strip */
    .v42-readiness {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 11px 13px;
      border-radius: 16px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      font-size: 12px;
      line-height: 1.38;
      cursor: pointer;
    }

    .v42-readiness-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      margin-top: 4px;
      flex-shrink: 0;
    }

    .v42-choreo {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 13px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--v42-sky) 12%, var(--v42-surface));
      border: 1px solid color-mix(in srgb, var(--v42-sky) 36%, transparent);
      font-size: 12px;
      font-weight: 600;
      color: var(--v42-ink);
    }

    /* First-Run 60-Second Welcome Card */
    .v42-welcome {
      padding: 12px 14px;
      border-radius: 18px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12px;
    }

    /* Monolithic Hairline Tonal Surfaces */
    .v42-surface {
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      border-radius: 20px;
      overflow: hidden;
    }

    /* Customizable 4-Slot Quick Controls Dock */
    .v42-dock {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .v42-dock-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 13px 6px;
      font-size: 12px;
      font-weight: 500;
      color: var(--v42-ink);
      cursor: pointer;
      border-left: 1px solid var(--v42-hairline);
      transition: background 140ms ease;
    }

    .v42-dock-btn:first-child {
      border-left: none;
    }

    .v42-dock-btn:hover {
      background: var(--v42-inset);
    }

    .v42-dock-btn:active {
      transform: scale(0.97);
    }

    /* Hairline Instrument Rows (Zero nested boxes, zero 40x40 icon trap) */
    .v42-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 16px;
      border-top: 1px solid var(--v42-hairline);
    }

    .v42-row:first-child {
      border-top: none;
    }

    .v42-row-nav {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      cursor: pointer;
      text-align: left;
    }

    .v42-row-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--v42-ink);
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .v42-row-sub {
      font-size: 12px;
      font-weight: 500;
      color: var(--v42-muted);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v42-row-right {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Real Tactile Pill Switch (Explicit separation of navigation vs power toggle) */
    .v42-switch {
      position: relative;
      width: 44px;
      height: 26px;
      border-radius: 999px;
      background: var(--v42-track);
      border: 1px solid var(--v42-hairline);
      cursor: pointer;
      flex-shrink: 0;
      transition: background 180ms ease, border-color 180ms ease;
    }

    .v42-switch[aria-checked="true"] {
      background: var(--v42-emerald);
      border-color: var(--v42-emerald);
    }

    .v42-switch.warm[aria-checked="true"] {
      background: var(--v42-warm);
      border-color: var(--v42-warm);
    }

    .v42-switch.sky[aria-checked="true"] {
      background: var(--v42-sky);
      border-color: var(--v42-sky);
    }

    .v42-switch::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      background: #ffffff;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.24);
      transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .v42-switch[aria-checked="true"]::after {
      transform: translateX(18px);
    }

    @keyframes v42-beacon-pulse {
      0%,
      100% {
        transform: scale(1);
        opacity: 0.72;
      }
      50% {
        transform: scale(2.1);
        opacity: 0.08;
      }
    }

    @container (min-width: 820px) {
      .v42-shell {
        padding: 18px 20px 24px;
      }

      .v42-grid {
        max-width: 1040px;
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
        align-items: start;
        gap: 20px;
      }

      .v42-grid.layout-hero-focus {
        max-width: 1100px;
        grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.85fr);
      }

      .v42-grid.layout-3col {
        max-width: 1160px;
        grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
      }

      .v42-stage {
        height: 218px;
      }

      .v42-grid.layout-hero-focus .v42-stage {
        height: 244px;
      }

      .v42-car-wrap {
        max-width: 492px;
      }

      .v42-grid.layout-hero-focus .v42-car-wrap {
        max-width: 550px;
      }

      .v42-car-img {
        max-height: 218px;
      }

      .v42-grid.layout-hero-focus .v42-car-img {
        max-height: 244px;
      }
    }
  }
`;

function computeMorningReadiness(
  h: CockpitHelper,
  soc: number,
  range: number,
  activeLimit: number,
): { dotColor: string; title: string; sub: string; navView: "charging" | "departure" } {
  const unit = h.distUnit;
  const estAtLim = soc > 0 ? Math.round((activeLimit / soc) * range) : range;
  const addKwh = Math.max(0, ((activeLimit - soc) / 100) * h.batteryKwh);
  const addCost = addKwh * h.electricityRate;
  const cur = h.currency;
  const dep = h.nextDeparture;

  if (h.adhocLeaveMinutes > 0) {
    const tLbl = h.adhocLeaveAt
      ? new Date(h.adhocLeaveAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      : `in ${h.adhocLeaveMinutes}m`;
    return {
      dotColor: "var(--v42-sky)",
      title: `Spontaneous trip · Ready at ${tLbl}`,
      sub: h.pluggedIn
        ? `Topping off & warming cabin to ${Math.round(h.targetTemp)}${h.tempUnit}`
        : `Cabin preconditioning to ${Math.round(h.targetTemp)}${h.tempUnit}`,
      navView: "departure",
    };
  }

  if (h.charging) {
    const kw = h.cockpitNum("sensor", "evse_power", 0) > 0.2 ? h.cockpitNum("sensor", "evse_power", 0) : h.num(`sensor.${h.prefix}_ev_charging_power`, 0);
    const hrs = kw > 0.5 && addKwh > 0 ? addKwh / kw : 0;
    const etaStr =
      hrs > 0
        ? hrs >= 1
          ? `${Math.floor(hrs)}h ${Math.round((hrs % 1) * 60)}m left`
          : `${Math.max(1, Math.round(hrs * 60))}m left`
        : "Charging live";
    return {
      dotColor: kw > 25 ? "var(--v42-sky)" : "var(--v42-emerald)",
      title: kw > 0.2 ? `Charging at ${kw.toFixed(1)} kW · Target ${activeLimit}%` : `Charging · Target ${activeLimit}%`,
      sub: `${etaStr} · ~${estAtLim} ${unit} at cap${addKwh > 0 ? ` (+${addKwh.toFixed(1)} kWh)` : ""}`,
      navView: "charging",
    };
  }

  if (h.pluggedIn && h.smartCharge.hold) {
    const depLbl = dep?.enabled && !dep.skipped ? `Ready by ${formatTime12h(dep.ready_by)}` : "Scheduled Off-Peak";
    const startLbl = formatTime12h(
      h.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${h.prefix}_off_peak_start`),
    );
    return {
      dotColor: "var(--v42-emerald)",
      title: `${depLbl} · ${activeLimit}% (~${estAtLim} ${unit})`,
      sub:
        addKwh > 0
          ? `Waiting for cheap rates at ${startLbl} · Est. +${addKwh.toFixed(1)} kWh (${cur}${addCost.toFixed(2)})`
          : `At target limit · Cabin warms before departure`,
      navView: "departure",
    };
  }

  if (!h.pluggedIn && dep?.enabled && !dep.skipped && soc < activeLimit - 4) {
    const kw = Math.max(1.4, h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${h.prefix}_home_charge_kw`));
    const mins = Math.max(15, Math.round((addKwh / kw) * 60));
    const dur = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
    return {
      dotColor: "var(--v42-amber)",
      title: `Plug in tonight for ${formatTime12h(dep.ready_by)} ${dep.slot || "commute"}`,
      sub: `Needs ~${dur} on your home charger to reach ${activeLimit}% (~${estAtLim} ${unit})`,
      navView: "departure",
    };
  }

  if (h.pluggedIn && soc >= activeLimit - 1) {
    return {
      dotColor: "var(--v42-emerald)",
      title: `Ready to drive · ${soc}% (~${range} ${unit})`,
      sub:
        dep?.enabled && !dep.skipped
          ? `Next departure ${dep.weekday || ""} ${formatTime12h(dep.ready_by)} · Cabin warms automatically`
          : `Plugged in at ${activeLimit}% daily limit`,
      navView: "charging",
    };
  }

  return {
    dotColor: "var(--v42-muted)",
    title: `${h.geocodedLocation.primaryTitle} · ${soc}% (~${range} ${unit})`,
    sub:
      dep?.enabled && !dep.skipped
        ? `Next commute ${dep.weekday || ""} ${formatTime12h(dep.ready_by)} · Daily limit ${activeLimit}%`
        : `Daily charge limit ${activeLimit}% · Drag bar above to adjust`,
    navView: "charging",
  };
}

function renderDockSlot(
  host: HTMLElement,
  h: CockpitHelper,
  slotId: string,
  hvacOn: boolean,
): TemplateResult {
  const p = h.prefix;

  if (slotId === "lock") {
    const locked = h.locked;
    return html`
      <button
        type="button"
        class="v42-dock-btn"
        aria-label=${locked ? "Unlock vehicle" : "Lock vehicle"}
        @click=${() => {
          fireHaptic(host, "medium");
          if (!locked) {
            void h.callCockpit("safe_action", {
              target_action: "lock.lock",
              target_entity: `lock.${p}_door_lock`,
            });
            showToast(host, `Locking ${h.liveVehicleName}…`, "info");
          } else {
            requestUndoAction(host, {
              label: `Unlocking ${h.liveVehicleName}…`,
              delayMs: 2000,
              onExecute: () => {
                void h.callCockpit("safe_action", {
                  target_action: "lock.unlock",
                  target_entity: `lock.${p}_door_lock`,
                });
              },
            });
          }
        }}
      >
        <ha-icon
          icon=${locked ? "mdi:lock" : "mdi:lock-open-variant-outline"}
          style="--mdc-icon-size:20px;color:${locked ? "var(--v42-emerald)" : "var(--v42-amber)"};"
        ></ha-icon>
        <span>${locked ? "Locked" : "Unlocked"}</span>
      </button>
    `;
  }

  if (slotId === "climate") {
    return html`
      <button
        type="button"
        class="v42-dock-btn"
        aria-label=${hvacOn ? "Stop cabin climate" : "Start cabin climate"}
        @click=${() => {
          fireHaptic(host, "medium");
          if (!hvacOn) {
            void h.callCockpit("hybrid_climate_start");
            showToast(host, `Warming cabin to ${Math.round(h.targetTemp)}${h.tempUnit}…`, "info");
          } else {
            requestUndoAction(host, {
              label: "Stopping cabin climate…",
              delayMs: 2000,
              onExecute: () => {
                void h.callCockpit("hybrid_climate_stop");
              },
            });
          }
        }}
      >
        <ha-icon
          icon="mdi:fan"
          style="--mdc-icon-size:20px;color:${hvacOn ? "var(--v42-warm)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${hvacOn ? `${Math.round(h.targetTemp)}${h.tempUnit}` : "Climate"}</span>
      </button>
    `;
  }

  if (slotId === "port") {
    const portOpen = h.chargePortOpen;
    const supported = h.capabilities.charge_port;
    if (!supported) {
      // Fall back to Charge toggle cleanly in regions without remote charge port door
      const chg = h.charging;
      return html`
        <button
          type="button"
          class="v42-dock-btn"
          @click=${() => {
            fireHaptic(host, "medium");
            if (!chg) {
              void h.callCockpit("safe_action", {
                target_action: "switch.turn_on",
                target_entity: `switch.${p}_ev_charging`,
              });
              showToast(host, "Starting charge…", "info");
            } else {
              requestUndoAction(host, {
                label: "Stopping charging…",
                delayMs: 2000,
                onExecute: () => {
                  void h.callCockpit("safe_action", {
                    target_action: "switch.turn_off",
                    target_entity: `switch.${p}_ev_charging`,
                  });
                },
              });
            }
          }}
        >
          <ha-icon
            icon=${chg ? "mdi:lightning-bolt" : "mdi:ev-plug-type1"}
            style="--mdc-icon-size:20px;color:${chg ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
          ></ha-icon>
          <span>${chg ? "Charging" : "Charge"}</span>
        </button>
      `;
    }
    return html`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
          fireHaptic(host, "medium");
          void h.callCockpit("charge_port_action", { action_type: portOpen ? "close" : "open" });
          showToast(host, portOpen ? "Closing charge port…" : "Opening charge port…", "info");
        }}
      >
        <ha-icon
          icon="mdi:ev-station"
          style="--mdc-icon-size:20px;color:${portOpen ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${portOpen ? "Port Open" : "Port"}</span>
      </button>
    `;
  }

  if (slotId === "defrost") {
    const defOn = h.isOn(`binary_sensor.${p}_defrost`) || h.isOn(`binary_sensor.${p}_defroster`);
    return html`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
          fireHaptic(host, "medium");
          void h.callCockpit("toggle_defrost");
        }}
      >
        <ha-icon
          icon="mdi:car-defrost-front"
          style="--mdc-icon-size:20px;color:${defOn ? "var(--v42-warm)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${defOn ? "Defrost On" : "Defrost"}</span>
      </button>
    `;
  }

  if (slotId === "charge") {
    const chg = h.charging;
    return html`
      <button
        type="button"
        class="v42-dock-btn"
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
              onExecute: () => {
                void h.callCockpit("safe_action", {
                  target_action: "switch.turn_off",
                  target_entity: `switch.${p}_ev_charging`,
                });
              },
            });
          }
        }}
      >
        <ha-icon
          icon=${chg ? "mdi:lightning-bolt" : "mdi:ev-plug-type1"}
          style="--mdc-icon-size:20px;color:${chg ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${chg ? "Charging" : "Charge"}</span>
      </button>
    `;
  }

  if (slotId === "custom" && h.dockCustomEntity) {
    const eid = h.dockCustomEntity;
    const st = h.str(eid);
    const isActive = st === "open" || st === "on" || st === "unlocked";
    const dom = eid.split(".")[0];
    const icon =
      dom === "cover"
        ? isActive
          ? "mdi:garage-open-variant"
          : "mdi:garage-variant"
        : dom === "light"
          ? "mdi:lightbulb-outline"
          : "mdi:gesture-tap-button";
    return html`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
          fireHaptic(host, "medium");
          requestUndoAction(host, {
            label: `Triggering ${h.dockCustomLabel}…`,
            delayMs: 2000,
            onExecute: () => {
              void h.callCockpit("trigger_custom_dock", { entity_id: eid });
            },
          });
        }}
      >
        <ha-icon
          icon=${icon}
          style="--mdc-icon-size:20px;color:${isActive ? "var(--v42-sky)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${h.dockCustomLabel}</span>
      </button>
    `;
  }

  // Default: Find / Map (Location Studio)
  return html`
    <button
      type="button"
      class="v42-dock-btn"
      @click=${() => {
        fireHaptic(host, "light");
        navigateSubview("location", host);
      }}
    >
      <ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size:20px;color:var(--v42-sky);"></ha-icon>
      <span>Find</span>
    </button>
  `;
}

export function renderCockpitV42(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const soc = Math.max(0, Math.min(100, Math.round(h.num(`sensor.${p}_ev_battery_level`, 0))));
  const range = Math.round(h.num(`sensor.${p}_ev_range`, 0));
  const acLimit = Math.max(50, Math.min(100, Math.round(h.num(`number.${p}_ac_charging_limit`, 80))));
  const hvacOn = h.isOn(`binary_sensor.${p}_hvac`);
  const depEnabled = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const dep = h.nextDeparture;
  const unit = h.distUnit;
  const cur = h.currency;
  const layoutCls =
    h.tabletLayout === "Hero Focus"
      ? "layout-hero-focus"
      : h.tabletLayout === "3-Col Wide"
        ? "layout-3col"
        : "";
  const socAccent = (() => {
    const style = h.socBarStyle;
    if (style === "Classic EV") return h.charging ? "var(--v42-emerald)" : "var(--v42-sky)";
    if (style === "Minimalist") return h.charging ? "var(--v42-emerald)" : "var(--v42-ink)";
    // Mint-Emerald
    return soc < 20 ? "var(--v42-danger)" : soc < 35 ? "var(--v42-amber)" : "var(--v42-emerald)";
  })();

  const st = getScrubberState(host, acLimit);
  if (!st.dragging && st.debounceTimer === undefined) {
    st.previewPct = acLimit;
  }
  const activeLimit = st.previewPct;
  const estAtLim = soc > 0 ? Math.round((activeLimit / soc) * range) : range;
  const addKwh = Math.max(0, ((activeLimit - soc) / 100) * h.batteryKwh);
  const addCost = addKwh * h.electricityRate;

  // Open closure summary for subtle single-pill alert + Perimeter row
  const openClosures: string[] = [];
  if (h.isOn(`binary_sensor.${p}_front_left_door`)) openClosures.push("Driver Door");
  if (h.isOn(`binary_sensor.${p}_front_right_door`)) openClosures.push("Pass Door");
  if (h.isOn(`binary_sensor.${p}_back_left_door`)) openClosures.push("Rear L Door");
  if (h.isOn(`binary_sensor.${p}_back_right_door`)) openClosures.push("Rear R Door");
  if (h.isOn(`binary_sensor.${p}_trunk`)) openClosures.push("Trunk");
  if (h.isOn(`binary_sensor.${p}_hood`)) openClosures.push("Hood");
  const win = h.windows;
  if ((win.fl > 0 || win.fr > 0 || win.rl > 0 || win.rr > 0)) openClosures.push("Window Open");

  const tires = h.tpmsTires;
  const tireNums = tires.map((t) => t.pressure).filter((v): v is number => v !== null);
  const anyTireWarn = tires.some((t) => t.low);
  const low12v = h.health12v;
  const healthDotColor =
    openClosures.length > 0 || anyTireWarn || low12v.status === "Critical"
      ? "var(--v42-danger)"
      : low12v.status === "Watch"
        ? "var(--v42-amber)"
        : "var(--v42-emerald)";
  const tireTxt =
    tireNums.length > 0
      ? `Tires ${Math.min(...tireNums)}–${Math.max(...tireNums)} ${tires[0]?.unit || "PSI"}`
      : anyTireWarn
        ? "Tire Pressure Alert"
        : "Tires OK";
  const perimSub = `${openClosures.length > 0 ? openClosures.join(", ") : "All closed"} · ${tireTxt} · 12V ${low12v.status}`;

  // Gas savings quick line for Energy & History row
  const effRaw = h.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${p}_efficiency`);
  const eff = effRaw > 0.3 ? effRaw : 2.8;
  const monthKwh = h.cockpitNum("sensor", "monthly_energy", 0, `sensor.${p}_monthly_kwh`);
  const monthCost = h.cockpitNum("sensor", "monthly_cost", 0, `sensor.${p}_monthly_cost`);
  const monthDist = monthKwh * eff;
  const gasEquiv = h.iceMpg > 0 ? (monthDist / h.iceMpg) * h.effectiveGasPrice : 0;
  const gasSaved = Math.max(0, gasEquiv - monthCost);
  const lastKwh = h.cockpitNum("sensor", "session_energy", 0, `sensor.${p}_session_kwh`);
  const lastCost = h.cockpitNum("sensor", "session_cost", 0, `sensor.${p}_session_cost`);
  const energySub =
    lastKwh > 0
      ? `Last: +${lastKwh.toFixed(1)} kWh (${cur}${lastCost.toFixed(2)})${gasSaved >= 1 ? ` · Saved ${cur}${Math.round(gasSaved)} vs. gas` : ""}`
      : gasSaved >= 1
        ? `Saved ${cur}${Math.round(gasSaved)} vs. gas this month`
        : "Tap to view charging & energy ledger";

  // Multi-EV switcher
  const allVehicles = discoverKiaVehicles(h.hass);
  const nextVehicle =
    allVehicles.length > 1
      ? allVehicles[(allVehicles.findIndex((v) => v.prefix === p) + 1) % allVehicles.length]
      : null;

  const readiness = computeMorningReadiness(h, soc, range, activeLimit);
  const portX = Math.max(
    10,
    Math.min(90, h.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${p}_port_x`)),
  );
  const portY = Math.max(
    15,
    Math.min(85, h.cockpitNum("number", "charge_port_y_offset", 46.0, `input_number.${p}_port_y`)),
  );
  const isBundledEv9 = h.heroImage.toLowerCase().includes("ev9.png");
  const syncIso =
    h.str(`sensor.${p}_last_updated_at`) ||
    h.str(`sensor.${p}_data_last_updated_at`) ||
    h.raw(`sensor.${p}_ev_battery_level`)?.last_updated;
  const syncAge = formatTimeAgo(syncIso);
  const locShort = h.geocodedLocation.primaryTitle.replace(/^Parked at /, "");

  // Cloud choreography telemetry (with 1s live elapsed ticker while a cloud call is in flight)
  const pending = h.pendingAction;
  const feedback = h.commandFeedback;
  const feedbackAgeS = feedback.ts > 0 ? Math.max(0, Date.now() / 1000 - feedback.ts) : 999;
  const showFeedback = !pending && feedbackAgeS <= 10 && Boolean(feedback.error || feedback.status);
  if ((pending || showFeedback) && st.choreoTickTimer === undefined) {
    st.choreoTickTimer = window.setInterval(() => {
      if (!host.isConnected) {
        if (st.choreoTickTimer !== undefined) {
          window.clearInterval(st.choreoTickTimer);
          st.choreoTickTimer = undefined;
        }
        return;
      }
      requestHostRender(host);
    }, 1000);
  } else if (!pending && !showFeedback && st.choreoTickTimer !== undefined) {
    window.clearInterval(st.choreoTickTimer);
    st.choreoTickTimer = undefined;
  }

  const elapsedS =
    pending && h.pendingStartedTs > 0
      ? Math.max(0, Math.round(Date.now() / 1000 - h.pendingStartedTs))
      : 0;
  const choreoLabel = pending
    ? h.pendingPhase === "waking"
      ? `Waking ${h.liveVehicleName}… (${elapsedS}s)`
      : h.pendingPhase === "verifying"
        ? `Confirming telemetry… (${elapsedS}s)`
        : `${pending} (${elapsedS}s)`
    : "";

  // "Will I Make It?" round-trip math
  const retDist = range - st.tripMiles;
  const retSoc = range > 0 ? Math.round((retDist / range) * soc) : 0;
  const needsBoost = retSoc < 15;

  const dockSlots = h.dockSlots;

  const commitScrubber = (val: number, justTonight = false) => {
    if (st.debounceTimer !== undefined) {
      window.clearTimeout(st.debounceTimer);
    }
    st.debounceTimer = window.setTimeout(() => {
      st.debounceTimer = undefined;
      void h.callCockpit("set_charge_limit", {
        limit_pct: val,
        mode: "ac",
        just_tonight: justTonight,
      });
      showToast(
        host,
        justTonight ? `Armed ${val}% Tonight Only — auto-resets to 80%` : `Daily charge limit set to ${val}%`,
        "success",
      );
      requestHostRender(host);
    }, 600);
  };

  return html`
    <div class="v42-shell">
      <div class="v42-grid ${layoutCls}">
        <!-- LEFT / TOP COLUMN: Unframed Hero + Scrubber + Readiness -->
        <div class="v42-col">
          <!-- Minimal Optical Header Rail -->
          <div class="v42-hdr">
            <div class="v42-hdr-left">
              <button
                type="button"
                class="v42-id-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("location", host);
                }}
              >
                <span class="v42-vname">${h.liveVehicleName}</span>
                <span class="v42-loc-inline">
                  <span>·</span>
                  <span class="v42-loc-text">${locShort}</span>
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.7;flex-shrink:0;"></ha-icon>
                </span>
              </button>
              ${nextVehicle
                ? html`
                    <button
                      type="button"
                      class="v42-ev-switch"
                      @click=${() => {
                        fireHaptic(host, "selection");
                        host.dispatchEvent(
                          new CustomEvent("kia-switch-vehicle", {
                            detail: nextVehicle,
                            bubbles: true,
                            composed: true,
                          }),
                        );
                      }}
                    >
                      ⇄ ${nextVehicle.name}
                    </button>
                  `
                : nothing}
            </div>
            <div class="v42-hdr-right">
              <button
                type="button"
                class="v42-sync-btn"
                title="Refresh vehicle telemetry"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("refresh_vehicle", { force: false });
                }}
              >
                ${pending ? "Syncing…" : `Synced ${syncAge}`}
              </button>
              <button
                type="button"
                class="v42-gear-btn"
                aria-label="Settings"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("config", host);
                }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:17px;"></ha-icon>
              </button>
            </div>
          </div>

          <!-- Unframed Vehicle Studio Stage -->
          <div class="v42-stage">
            <div class="v42-stage-ground"></div>
            ${openClosures.length > 0
              ? html`
                  <button
                    type="button"
                    class="v42-alert-pill"
                    @click=${() => {
                      fireHaptic(host, "light");
                      navigateSubview("diagnostics", host);
                    }}
                  >
                    <ha-icon icon="mdi:car-door" style="--mdc-icon-size:14px;"></ha-icon>
                    ${openClosures[0]}${openClosures.length > 1 ? ` +${openClosures.length - 1}` : ""}
                  </button>
                `
              : nothing}
            <div class="v42-car-wrap ${isBundledEv9 ? "is-ev9" : ""}">
              <img class="v42-car-img" src=${h.heroImage} alt=${h.liveVehicleName} />
              ${h.pluggedIn
                ? html`
                    <div class="v42-port-beacon" style="left:${portX}%;top:${portY}%;">
                      <span
                        class="v42-port-ring"
                        style="background:${h.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};"
                      ></span>
                      <span
                        class="v42-port-core"
                        style="background:${h.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};box-shadow:0 0 6px ${h.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};"
                      ></span>
                    </div>
                  `
                : nothing}
            </div>
          </div>

          <!-- Machined Scale Typography -->
          <div class="v42-metrics">
            <button
              type="button"
              class="v42-range-btn"
              title="Tap for 'Will I Make It?' round-trip check"
              @click=${() => {
                fireHaptic(host, "light");
                st.tripOpen = !st.tripOpen;
                requestHostRender(host);
              }}
            >
              <span class="v42-range-val">${range}</span>
              <span class="v42-range-unit">${unit}</span>
            </button>
            <div class="v42-soc-block ${st.dragging ? "dimmed" : ""}">
              <div class="v42-soc-val" style="color:${socAccent};">${soc}%</div>
              <div class="v42-limit-sub">
                ${h.humanMode ? "Daily limit" : "AC Limit"} <strong>${activeLimit}%</strong>
              </div>
            </div>
          </div>

          <!-- Direct-Manipulation Energy Scrubber -->
          <div class="v42-scrubber-wrap">
            <div class="v42-bar-stage">
              <div class="v42-bar-bg">
                <div
                  class="v42-bar-soc"
                  style="width:${soc}%;background:linear-gradient(90deg,color-mix(in srgb,${socAccent} 78%,transparent),${socAccent});"
                ></div>
                ${activeLimit > soc
                  ? html`
                      <div
                        class="v42-bar-preview"
                        style="left:${soc}%;width:${activeLimit - soc}%;background:color-mix(in srgb,${socAccent} 24%,transparent);"
                      ></div>
                    `
                  : nothing}
              </div>
              ${st.dragging
                ? html`
                    <div
                      class="v42-loupe"
                      style="left:${Math.min(78, Math.max(22, activeLimit))}%;"
                    >
                      ${activeLimit}% · ~${estAtLim} ${unit}${addKwh > 0 ? ` · +${cur}${addCost.toFixed(2)}` : " · At target"}
                    </div>
                  `
                : nothing}
              <input
                type="range"
                class="v42-range-overlay"
                min="0"
                max="100"
                step="10"
                aria-label="Daily charge limit percentage"
                aria-valuetext="${activeLimit}% (about ${estAtLim} ${unit})"
                .value=${String(activeLimit)}
                @pointerdown=${() => {
                  st.dragging = true;
                  requestHostRender(host);
                }}
                @input=${(e: Event) => {
                  const raw = Number((e.target as HTMLInputElement).value);
                  const clamped = Math.max(50, Math.min(100, Math.round(raw / 10) * 10));
                  (e.target as HTMLInputElement).value = String(clamped);
                  st.dragging = true;
                  st.previewPct = clamped;
                  fireHaptic(host, "selection");
                  requestHostRender(host);
                }}
                @change=${(e: Event) => {
                  const raw = Number((e.target as HTMLInputElement).value);
                  const clamped = Math.max(50, Math.min(100, Math.round(raw / 10) * 10));
                  st.dragging = false;
                  st.previewPct = clamped;
                  commitScrubber(clamped, false);
                  requestHostRender(host);
                }}
                @pointerup=${() => {
                  if (st.dragging) {
                    st.dragging = false;
                    requestHostRender(host);
                  }
                }}
              />
            </div>
            <div class="v42-ticks">
              <span>0%</span>
              <span>50%</span>
              <span>80%</span>
              <span>100%</span>
            </div>

            ${activeLimit > 80 && !h.oneShot100
              ? html`
                  <div class="v42-boost-bar">
                    <div>
                      <div style="font-weight:700;color:var(--v42-amber);">
                        Road-Trip Boost (${activeLimit}%)
                      </div>
                      <div style="color:var(--v42-ink2);">Auto-resets to 80% after this charge</div>
                    </div>
                    <button
                      type="button"
                      class="v42-boost-btn"
                      @click=${() => {
                        fireHaptic(host, "medium");
                        commitScrubber(activeLimit, true);
                      }}
                    >
                      Just Tonight
                    </button>
                  </div>
                `
              : nothing}

            ${st.tripOpen
              ? html`
                  <div class="v42-trip-drawer">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                      <strong style="font-size:12.5px;">Will I Make It? (Round-Trip)</strong>
                      <button
                        type="button"
                        style="font-size:12px;color:var(--v42-muted);cursor:pointer;"
                        @click=${() => {
                          st.tripOpen = false;
                          requestHostRender(host);
                        }}
                      >
                        Close
                      </button>
                    </div>
                    <div class="v42-trip-chips">
                      ${[40, 100, 160, 220].map(
                        (d) => html`
                          <button
                            type="button"
                            class="v42-trip-chip ${st.tripMiles === d ? "active" : ""}"
                            @click=${() => {
                              st.tripMiles = d;
                              requestHostRender(host);
                            }}
                          >
                            ${d} ${unit}
                          </button>
                        `,
                      )}
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                      <span style="color:${needsBoost ? "var(--v42-amber)" : "var(--v42-emerald)"};font-weight:600;">
                        ${retDist > 0
                          ? `Return with ~${Math.max(0, retSoc)}% (~${retDist} ${unit})`
                          : `Short by ~${Math.abs(retDist)} ${unit} — top off first`}
                      </span>
                      ${needsBoost
                        ? html`
                            <button
                              type="button"
                              class="v42-boost-btn"
                              @click=${() => {
                                st.previewPct = 100;
                                commitScrubber(100, true);
                                st.tripOpen = false;
                                requestHostRender(host);
                              }}
                            >
                              100% Tonight
                            </button>
                          `
                        : nothing}
                    </div>
                  </div>
                `
              : nothing}
          </div>

          <!-- Plain-English Morning Readiness Bar -->
          <button
            type="button"
            class="v42-readiness"
            @click=${() => {
              fireHaptic(host, "light");
              navigateSubview(readiness.navView, host);
            }}
          >
            <span class="v42-readiness-dot" style="background:${readiness.dotColor};"></span>
            <div style="min-width:0;text-align:left;">
              <div style="font-weight:600;color:var(--v42-ink);">${readiness.title}</div>
              <div style="color:var(--v42-muted);margin-top:2px;">${readiness.sub}</div>
            </div>
          </button>

          <!-- Live Cloud Choreography & Feedback Strip -->
          ${pending
            ? html`
                <div class="v42-choreo" role="status" aria-live="polite">
                  <span style="display:inline-flex;align-items:center;gap:8px;">
                    <ha-icon icon="mdi:cloud-sync-outline" style="--mdc-icon-size:17px;color:var(--v42-sky);"></ha-icon>
                    <span>${choreoLabel}</span>
                  </span>
                  <span style="font-size:11px;color:var(--v42-muted);">Kia Connect</span>
                </div>
              `
            : showFeedback
              ? html`
                  <div
                    class="v42-choreo"
                    style="${feedback.error
                      ? "border-color:color-mix(in srgb,var(--v42-amber) 45%,transparent);background:color-mix(in srgb,var(--v42-amber) 11%,var(--v42-surface));"
                      : "border-color:color-mix(in srgb,var(--v42-emerald) 40%,transparent);background:color-mix(in srgb,var(--v42-emerald) 10%,var(--v42-surface));"}"
                    role="status"
                    aria-live="polite"
                  >
                    <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
                      <ha-icon
                        icon=${feedback.error ? "mdi:shield-alert-outline" : "mdi:check-circle-outline"}
                        style="--mdc-icon-size:17px;flex-shrink:0;color:${feedback.error ? "var(--v42-amber)" : "var(--v42-emerald)"};"
                      ></ha-icon>
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                        ${feedback.error || feedback.status}
                      </span>
                    </span>
                    ${feedback.error && feedback.error.toLowerCase().includes("wake")
                      ? html`
                          <button
                            type="button"
                            class="v42-boost-btn"
                            @click=${() => {
                              fireHaptic(host, "medium");
                              void h.callCockpit("refresh_vehicle", { force: true });
                            }}
                          >
                            Force Sync
                          </button>
                        `
                      : nothing}
                  </div>
                `
              : nothing}
        </div>

        <!-- RIGHT / BOTTOM COLUMN: Welcome + 4-Slot Dock + Hairline Instrument Rows -->
        <div class="v42-col">
          ${!h.welcomeDismissed
            ? html`
                <div class="v42-welcome">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <strong style="font-size:13px;">Welcome to v4.2 Atelier</strong>
                    <button
                      type="button"
                      style="font-size:11.5px;color:var(--v42-muted);cursor:pointer;"
                      @click=${() => {
                        void h.callCockpit("update_config", { welcome_dismissed: true });
                      }}
                    >
                      Dismiss
                    </button>
                  </div>
                  <div style="color:var(--v42-muted);line-height:1.45;">
                    Drag the battery bar to set your daily limit, tap any row for its studio, or customize your 4-slot dock &amp; charger breaker in Settings.
                  </div>
                  <div style="display:flex;gap:8px;margin-top:2px;">
                    <button
                      type="button"
                      class="v42-trip-chip active"
                      style="padding:0 12px;"
                      @click=${() => {
                        void h.callCockpit("update_config", { welcome_dismissed: true });
                        navigateSubview("config", host);
                      }}
                    >
                      60s Quick Setup
                    </button>
                    <button
                      type="button"
                      class="v42-trip-chip"
                      style="padding:0 12px;"
                      @click=${() => {
                        void h.callCockpit("update_config", { welcome_dismissed: true });
                      }}
                    >
                      Looks Good
                    </button>
                  </div>
                </div>
              `
            : nothing}

          <!-- Customizable 4-Slot Quick Controls Dock -->
          <div class="v42-surface v42-dock">
            ${dockSlots.map((slot) => renderDockSlot(host, h, slot, hvacOn))}
          </div>

          <!-- Monolithic Hairline Instrument List -->
          <div class="v42-surface">
            <!-- Climate Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("climate", host);
                }}
              >
                <span class="v42-row-title">
                  Climate
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">
                  ${hvacOn
                    ? `Active · Target ${Math.round(h.targetTemp)}${h.tempUnit}${h.cabinMode !== "Standard" ? ` · ${h.cabinMode}` : ""}`
                    : `Standby · Set ${Math.round(h.targetTemp)}${h.tempUnit}`}
                </span>
              </button>
              <div class="v42-row-right">
                <button
                  type="button"
                  role="switch"
                  class="v42-switch warm"
                  aria-checked=${String(hvacOn)}
                  aria-label="Toggle cabin climate"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    if (!hvacOn) {
                      void h.callCockpit("hybrid_climate_start");
                      showToast(host, `Starting climate (${Math.round(h.targetTemp)}${h.tempUnit})…`, "info");
                    } else {
                      requestUndoAction(host, {
                        label: "Stopping cabin climate…",
                        delayMs: 2000,
                        onExecute: () => {
                          void h.callCockpit("hybrid_climate_stop");
                        },
                      });
                    }
                  }}
                ></button>
              </div>
            </div>

            <!-- Departure Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("departure", host);
                }}
              >
                <span class="v42-row-title">
                  Departure
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span
                  class="v42-row-sub"
                  style="color:${depEnabled ? "var(--v42-emerald)" : "var(--v42-muted)"};"
                >
                  ${depEnabled && dep?.enabled
                    ? `${dep.weekday || "Next"} ${formatTime12h(dep.ready_by)} · ${dep.slot || "Commute"}`
                    : "Schedule off · Tap for 24h horizon"}
                </span>
              </button>
              <div class="v42-row-right">
                <button
                  type="button"
                  role="switch"
                  class="v42-switch"
                  aria-checked=${String(depEnabled)}
                  aria-label="Toggle departure planner"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    if (!depEnabled) {
                      void h.setEntityValue("switch", "departure_planner", true, `input_boolean.${p}_departure_enabled`);
                      showToast(host, "Departure planner armed", "success");
                    } else {
                      requestUndoAction(host, {
                        label: "Pausing departure schedule…",
                        delayMs: 2000,
                        onExecute: () => {
                          void h.setEntityValue(
                            "switch",
                            "departure_planner",
                            false,
                            `input_boolean.${p}_departure_enabled`,
                          );
                        },
                      });
                    }
                  }}
                ></button>
              </div>
            </div>

            <!-- Charging Studio Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("charging", host);
                }}
              >
                <span class="v42-row-title">
                  ${h.humanMode ? "Charging & Power" : "Charging Studio"}
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">
                  ${h.charging
                    ? `Charging live · ${activeLimit}% limit`
                    : h.smartCharge.mode !== "Off"
                      ? `${h.smartCharge.mode} · ${h.smartCharge.status}`
                      : `Daily ${activeLimit}% · Fast ${Math.round(h.num(`number.${p}_dc_charging_limit`, 100))}%`}
                </span>
              </button>
              <div class="v42-row-right">
                <span style="font-size:12px;font-weight:600;color:var(--v42-ink2);font-variant-numeric:tabular-nums;">
                  ${h.cockpitNum("sensor", "evse_power", 0) > 0.2 ? `${h.cockpitNum("sensor", "evse_power", 0).toFixed(1)} kW` : `${activeLimit}%`}
                </span>
              </div>
            </div>

            <!-- Energy & History Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("analytics", host);
                }}
              >
                <span class="v42-row-title">
                  Energy &amp; History
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">${energySub}</span>
              </button>
              <div class="v42-row-right">
                <span style="font-size:12px;font-weight:600;color:var(--v42-ink2);font-variant-numeric:tabular-nums;">
                  ${eff.toFixed(1)} ${unit}/kWh
                </span>
              </div>
            </div>

            <!-- Perimeter & Health Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("diagnostics", host);
                }}
              >
                <span class="v42-row-title">
                  Perimeter &amp; Health
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">${perimSub}</span>
              </button>
              <div class="v42-row-right">
                <span
                  style="width:8px;height:8px;border-radius:999px;background:${healthDotColor};display:inline-block;"
                ></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
