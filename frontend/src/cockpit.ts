import { css, html, nothing, svg, TemplateResult } from "lit";
import {
  bindPress,
  CockpitHelper,
  fireHaptic,
  formatHHMM,
  formatTimeAgo,
  navigateSubview,
} from "./types";

export const cockpitStyles = css`
  @layer components {
    .cockpit-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      width: 100%;
    }

    .cockpit-col {
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
    }

    /* ── Hero Showcase Card ── */
    .hero-card {
      position: relative;
      background: var(--kia-surface-hero);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: var(--kia-radius-lg);
      padding: 14px 16px 15px;
      overflow: hidden;
    }

    .hero-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 3;
    }

    .hero-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .hero-title {
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.05em;
      color: var(--kia-text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .hero-chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .hero-stage {
      position: relative;
      width: 100%;
      max-width: 390px;
      aspect-ratio: 16 / 9;
      margin: 6px auto 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-halo {
      position: absolute;
      inset: 10% 12% 14%;
      border-radius: 50%;
      filter: blur(30px);
      opacity: 0.38;
      pointer-events: none;
      transition: background 400ms ease;
    }

    .hero-img {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 16px 18px light-dark(rgba(17, 24, 39, 0.28), rgba(0, 0, 0, 0.88)));
      pointer-events: none;
      user-select: none;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
    }

    .closure-pin {
      position: absolute;
      transform: translate(-50%, -50%);
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 8.5px;
      font-weight: 900;
      padding: 2.5px 6px;
      border-radius: 999px;
      color: #ffffff;
      background: var(--kia-accent-danger);
      box-shadow: 0 3px 10px rgba(220, 38, 38, 0.45);
      letter-spacing: 0.04em;
    }

    .closure-pill-bar {
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      color: #ffffff;
      background: var(--kia-accent-danger);
      box-shadow: 0 4px 14px rgba(220, 38, 38, 0.42);
      white-space: nowrap;
    }

    .pending-banner {
      position: absolute;
      top: 4px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 800;
      color: var(--kia-accent-sky);
      background: light-dark(rgba(255, 255, 255, 0.92), rgba(7, 12, 20, 0.88));
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 45%, transparent);
      animation: kia-shimmer 1.4s ease-in-out infinite;
      white-space: nowrap;
    }

    .crosshair-dot {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 24%, transparent);
    }

    .hero-metrics {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      margin-top: 4px;
    }

    .hero-range {
      font-size: 36px;
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
    }

    .hero-range-unit {
      font-size: 13px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      margin-left: 3px;
    }

    .hero-soc {
      font-size: 24px;
      font-weight: 900;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }

    .soc-bar-wrap {
      position: relative;
      height: 8px;
      border-radius: 999px;
      background: light-dark(rgba(17, 24, 39, 0.09), rgba(255, 255, 255, 0.10));
      margin-top: 9px;
      overflow: visible;
    }

    .soc-bar-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 350ms ease;
    }

    .soc-cap-tick {
      position: absolute;
      top: -3px;
      width: 2.5px;
      height: 14px;
      border-radius: 2px;
      background: var(--kia-text-primary);
      opacity: 0.72;
      transform: translateX(-50%);
    }

    .hero-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 7px;
      font-size: 10.5px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      font-variant-numeric: tabular-nums;
    }

    /* ── Calm Dock Quick Controls ── */
    .dock-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }

    .dock-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 68px;
      border-radius: 18px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      padding: 6px 4px;
    }

    .dock-btn.on-emerald {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-emerald) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-orange {
      border-color: color-mix(in srgb, var(--kia-accent-orange) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-orange) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-sky {
      border-color: color-mix(in srgb, var(--kia-accent-sky) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-sky) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-amber {
      border-color: color-mix(in srgb, var(--kia-accent-amber) 50%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-amber) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-lbl {
      font-size: 10.5px;
      font-weight: 800;
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    /* ── 2x2 Bento Grid ── */
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
    }

    .bento-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      min-height: 152px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 13px;
      overflow: hidden;
    }

    .bento-card.warm {
      border-color: color-mix(in srgb, var(--kia-accent-orange) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-orange) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-card.cool {
      border-color: color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-sky) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-card.live-charge {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-emerald) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-top-btn {
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 100%;
      text-align: left;
      align-items: stretch;
    }

    .bento-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      width: 100%;
    }

    .bento-icon-box {
      width: 34px;
      height: 34px;
      border-radius: 11px;
      background: var(--kia-inset);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .bento-title {
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.15;
      color: var(--kia-text-primary);
    }

    .bento-sub {
      font-size: 10.5px;
      font-weight: 600;
      color: var(--kia-text-secondary);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .bento-stat-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 12px;
      background: var(--kia-inset);
      font-variant-numeric: tabular-nums;
    }

    /* ── Vitals Strip ── */
    .vitals-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 7px;
    }

    .vital-pill {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 9px 6px;
      border-radius: 15px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      min-width: 0;
    }

    .vital-cap {
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .vital-val {
      font-size: 13px;
      font-weight: 900;
      color: var(--kia-text-primary);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .wide-rail {
      display: none;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
    }

    .studio-rail-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
  }

  @layer responsive {
    @container (min-width: 720px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
      }
      .bento-card {
        min-height: 148px;
      }
    }

    @container (min-width: 1060px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr) minmax(0, 0.86fr);
        align-items: start;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .wide-rail {
        display: flex;
      }
    }

    .cockpit-grid[data-layout="wide"] .wide-rail {
      display: flex;
    }
  }
`;

function renderChargeSvg(
  style: string,
  px: number,
  py: number,
  portSide: string,
  active: boolean,
): TemplateResult {
  const stroke = active ? "#22c55e" : "#38bdf8";
  const edgeX = portSide === "Right" ? 96 : 4;
  const ctrlX = portSide === "Right" ? Math.min(92, px + 18) : Math.max(8, px - 18);

  if (style === "Beacon") {
    return svg`
      <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
        <circle cx="${px}" cy="${py * 0.56}" r="3.4" fill="${stroke}" opacity="0.92"></circle>
        <circle
          cx="${px}"
          cy="${py * 0.56}"
          r="6.2"
          fill="none"
          stroke="${stroke}"
          stroke-width="1.2"
          style="transform-origin:${px}px ${py * 0.56}px;animation:kia-pulse-ring 1.8s ease-out infinite;"
        ></circle>
      </svg>
    `;
  }

  const startY = style === "Wallbox" ? 12 : 48;
  const portY = py * 0.56;
  return svg`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      ${
        style === "Wallbox"
          ? svg`<rect x="${portSide === "Right" ? 91 : 2}" y="6" width="7" height="12" rx="2" fill="rgba(15,23,42,0.75)" stroke="${stroke}" stroke-width="0.9"></rect>`
          : nothing
      }
      <path
        d="M ${edgeX} ${startY} Q ${ctrlX} ${(startY + portY) / 2 + 8} ${px} ${portY}"
        fill="none"
        stroke="${stroke}"
        stroke-width="1.6"
        stroke-opacity="0.35"
        stroke-linecap="round"
      ></path>
      ${
        active
          ? svg`
              <path
                d="M ${edgeX} ${startY} Q ${ctrlX} ${(startY + portY) / 2 + 8} ${px} ${portY}"
                fill="none"
                stroke="${stroke}"
                stroke-width="1.8"
                stroke-dasharray="4 6"
                stroke-linecap="round"
                style="animation:kia-dash-flow 1.1s linear infinite;"
              ></path>
            `
          : nothing
      }
      <circle cx="${px}" cy="${portY}" r="2.6" fill="${stroke}"></circle>
    </svg>
  `;
}

function renderThermalSvg(warming: boolean): TemplateResult {
  const c = warming ? "#fb923c" : "#38bdf8";
  return svg`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      <path d="M 34 22 Q 44 16 54 22 T 72 22" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.7" style="animation:kia-dash-flow 1.5s linear infinite;"></path>
      <path d="M 30 29 Q 42 23 54 29 T 74 29" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.55" style="animation:kia-dash-flow 1.9s linear infinite;"></path>
    </svg>
  `;
}

export function renderCockpit(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const soc = h.num(`sensor.${p}_ev_battery_level`);
  const socOk = Number.isFinite(soc);
  const socPct = socOk ? Math.max(0, Math.min(100, Math.round(soc))) : 0;
  const rng = h.num(`sensor.${p}_ev_range`);
  const rngTxt = Number.isFinite(rng) ? String(Math.round(rng)) : "—";
  const loc = h.str(`device_tracker.${p}_location`, "Offline");
  const lastSync = formatTimeAgo(h.str(`sensor.${p}_last_updated_at`));

  const charging = h.charging;
  const plugged = h.pluggedIn;
  const hvacOn = h.hvacOn;
  const locked = h.locked;
  const defrostOn =
    h.isOn(`binary_sensor.${p}_defrost`) || h.isOn(`binary_sensor.${p}_defroster`);
  const pending = h.pendingAction;

  const targetT = h.targetTemp;
  const curCabin = h.currentCabinTemp;
  const warming = hvacOn
    ? Number.isFinite(curCabin)
      ? targetT >= curCabin + 0.5
      : targetT >= (h.isFahrenheit ? 72 : 22)
    : false;

  const vehKw = h.num(`sensor.${p}_ev_charging_power`, 0);
  const evseKw = h.cockpitNum("sensor", "evse_power", 0, `sensor.${p}_evse_power`);
  const liveKw = charging ? Math.max(vehKw, evseKw) : evseKw > 0.5 ? evseKw : 0;
  const isDc = charging && vehKw > 25;

  const acLim = h.num(`number.${p}_ac_charging_limit`, 80);
  const dcLim = h.num(`number.${p}_dc_charging_limit`, 80);
  const activeLimEnt = isDc ? `number.${p}_dc_charging_limit` : `number.${p}_ac_charging_limit`;
  const activeLim = Math.round(isDc ? dcLim : acLim);

  // Session & ledger telemetry
  const sessKwh = h.cockpitNum("sensor", "session_energy", 0, `sensor.${p}_session_kwh`);
  const sessCost = h.cockpitNum("sensor", "session_cost", 0, `sensor.${p}_session_cost`);
  const sessRng = h.cockpitNum("sensor", "session_range_added", 0, `sensor.${p}_session_range_added`);
  const sessEid = h.cockpitEntity("sensor", "session_energy", `sensor.${p}_session_kwh`);
  const sessSrc = String(
    (sessEid ? h.raw(sessEid)?.attributes?.source : undefined) ||
      h.str(`input_text.${p}_last_session_source`, "Vehicle"),
  );
  const monthKwh = h.cockpitNum("sensor", "monthly_energy", 0, `sensor.${p}_monthly_kwh`);
  const monthCost = h.cockpitNum("sensor", "monthly_cost", 0, `sensor.${p}_monthly_cost`);

  // Departure telemetry
  const depOn = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const depWeekdays = h.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${p}_departure_weekdays`);
  const depReady = formatHHMM(
    h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`),
  );
  const depTemp = Math.round(
    h.cockpitNum("number", "departure_target_temp", 70, `input_number.${p}_departure_temp`),
  );

  // Visual overlays
  const heroImg = h.config.hero_image || "/local/ev9/hero.png";
  const animStyle = h.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${p}_charge_anim_style`);
  const closureStyle = h.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${p}_closure_style`);
  const portX = h.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${p}_port_x`);
  const portY = h.cockpitNum("number", "charge_port_y_offset", 46.0, `input_number.${p}_port_y`);
  const portSide = h.cockpitStr("select", "charge_port_side", "Left", `input_select.${p}_port_side`);
  const calibrate = h.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${p}_calibrate_port`);

  // Closures
  const closures: Array<{ lbl: string; open: boolean; x: number; y: number }> = [
    { lbl: "FL", open: h.isOn(`binary_sensor.${p}_front_left_door`), x: 42, y: 40 },
    { lbl: "FR", open: h.isOn(`binary_sensor.${p}_front_right_door`), x: 58, y: 40 },
    { lbl: "RL", open: h.isOn(`binary_sensor.${p}_back_left_door`), x: 36, y: 58 },
    { lbl: "RR", open: h.isOn(`binary_sensor.${p}_back_right_door`), x: 64, y: 58 },
    { lbl: "HOOD", open: h.isOn(`binary_sensor.${p}_hood`), x: 74, y: 34 },
    { lbl: "TRUNK", open: h.isOn(`binary_sensor.${p}_trunk`), x: 22, y: 42 },
    { lbl: "ROOF", open: h.isOn(`binary_sensor.${p}_sunroof`), x: 50, y: 26 },
  ].filter((c) => c.open);

  // Armed hybrid presets count
  const seatOn = (eid: string) => {
    const v = h.str(eid, "Off");
    return v !== "Off" && v !== "";
  };
  const armedCount = h.hybridAvailable
    ? [
        `select.${p}_seat_driver_with_climate`,
        `select.${p}_seat_passenger_with_climate`,
        `select.${p}_seat_left_rear_with_climate`,
        `select.${p}_seat_right_rear_with_climate`,
        `select.${p}_steering_wheel_heat_with_climate`,
      ].filter(seatOn).length +
      (h.isOn(`switch.${p}_front_defrost_with_climate`) ? 1 : 0) +
      (h.isOn(`switch.${p}_rear_defrost_with_climate`) ? 1 : 0)
    : 0;

  // Vitals
  const aux12v = h.num(`sensor.${p}_car_battery_level`);
  const odo = h.num(`sensor.${p}_odometer`);
  const eff = h.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${p}_efficiency`);

  // Halo color
  const haloBg = charging
    ? "radial-gradient(circle, rgba(34,197,94,0.85), transparent 72%)"
    : hvacOn
      ? warming
        ? "radial-gradient(circle, rgba(251,146,60,0.85), transparent 72%)"
        : "radial-gradient(circle, rgba(56,189,248,0.85), transparent 72%)"
      : "radial-gradient(circle, rgba(56,189,248,0.45), transparent 72%)";

  const socColor =
    charging || socPct >= 50
      ? "var(--kia-accent-emerald)"
      : socPct >= 25
        ? "var(--kia-accent-amber)"
        : "var(--kia-accent-danger)";

  // Dock press bindings
  const lockPress = bindPress(
    host,
    () => {
      if (locked) {
        if (!window.confirm(`Unlock ${h.vehicleName} doors?`)) return;
        void h.callCockpit("safe_action", {
          target_action: "lock.unlock",
          target_entity: `lock.${p}_door_lock`,
        });
      } else {
        void h.callCockpit("safe_action", {
          target_action: "lock.lock",
          target_entity: `lock.${p}_door_lock`,
        });
      }
    },
    () => navigateSubview("diagnostics"),
    "medium",
  );

  const climatePress = bindPress(
    host,
    () => void h.callCockpit(hvacOn ? "hybrid_climate_stop" : "hybrid_climate_start"),
    () => navigateSubview("climate"),
  );

  const chargePress = bindPress(
    host,
    () =>
      void h.callCockpit("safe_action", {
        target_action: charging ? "switch.turn_off" : "switch.turn_on",
        target_entity: `switch.${p}_ev_charging`,
      }),
    () => navigateSubview("charging"),
  );

  const defrostPress = bindPress(
    host,
    () => void h.callCockpit("toggle_defrost"),
    () => navigateSubview("climate"),
  );

  const stepLimit = (delta: number) => {
    fireHaptic(host, "light");
    const nxt = Math.max(50, Math.min(100, activeLim + delta));
    void h.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: activeLimEnt,
      action_data: { value: nxt },
    });
  };

  const climateSub = !hvacOn
    ? armedCount > 0
      ? `${armedCount} preset${armedCount === 1 ? "" : "s"} armed`
      : "Tap to precondition"
    : Number.isFinite(curCabin)
      ? `${Math.round(curCabin)}${h.tempUnit} → ${targetT}${h.tempUnit}`
      : warming
        ? "Warming cabin"
        : "Cooling cabin";

  return html`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${h.config.layout || "auto"}>
        <!-- Left Column: Hero Showcase + Calm Dock -->
        <div class="cockpit-col">
          <section class="hero-card" part="hero">
            <div class="hero-top">
              <div class="hero-title-wrap">
                <span class="hero-title">${h.vehicleName}</span>
                ${locked
                  ? html`<span class="kia-badge emerald"><ha-icon icon="mdi:lock" style="--mdc-icon-size:11px"></ha-icon>Secured</span>`
                  : html`<span class="kia-badge amber"><ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:11px"></ha-icon>Unlocked</span>`}
              </div>
              <div class="hero-chips">
                <button
                  class="kia-btn kia-badge sky"
                  @click=${() => {
                    fireHaptic(host, "light");
                    navigateSubview("location");
                  }}
                >
                  <ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size:12px"></ha-icon>
                  ${loc}
                </button>
                <button
                  class="kia-btn kia-badge"
                  title="Force refresh telemetry"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("refresh_vehicle");
                  }}
                >
                  <ha-icon icon="mdi:refresh" style="--mdc-icon-size:12px"></ha-icon>
                  ${lastSync}
                </button>
              </div>
            </div>

            <div class="hero-stage">
              <div class="hero-halo" style="background:${haloBg}"></div>
              ${pending
                ? html`
                    <div class="pending-banner">
                      <ha-icon icon="mdi:cloud-sync-outline" style="--mdc-icon-size:13px"></ha-icon>
                      ${pending}
                    </div>
                  `
                : nothing}
              <img class="hero-img" src=${heroImg} alt=${h.vehicleName} />
              ${hvacOn ? renderThermalSvg(warming) : nothing}
              ${plugged || charging ? renderChargeSvg(animStyle, portX, portY, portSide, charging) : nothing}
              ${calibrate
                ? html`<div class="crosshair-dot" style="left:${portX}%;top:${portY}%;"></div>`
                : nothing}
              ${closures.length > 0 && closureStyle === "Silhouette Pins"
                ? closures.map(
                    (c) =>
                      html`<span class="closure-pin" style="left:${c.x}%;top:${c.y}%;">${c.lbl}</span>`,
                  )
                : nothing}
              ${closures.length > 0 && closureStyle !== "Silhouette Pins"
                ? html`
                    <div class="closure-pill-bar">
                      <ha-icon icon="mdi:car-door-lock-open" style="--mdc-icon-size:13px"></ha-icon>
                      Open: ${closures.map((c) => c.lbl).join(", ")}
                    </div>
                  `
                : nothing}
            </div>

            <div class="hero-metrics">
              <div>
                <span class="hero-range">${rngTxt}</span>
                <span class="hero-range-unit">${h.distUnit}</span>
              </div>
              <span class="hero-soc" style="color:${socColor}">${socOk ? `${socPct}%` : "—"}</span>
            </div>

            <div class="soc-bar-wrap">
              <div
                class="soc-bar-fill"
                style="width:${socPct}%;background:linear-gradient(90deg, ${socColor}, color-mix(in srgb, ${socColor} 78%, #ffffff));"
              ></div>
              <div class="soc-cap-tick" style="left:${activeLim}%;" title="Charge limit ${activeLim}%"></div>
            </div>

            <div class="hero-foot">
              <span>
                ${charging
                  ? html`<strong style="color:var(--kia-accent-emerald)">Charging · ${liveKw.toFixed(1)} kW</strong>`
                  : plugged
                    ? "Plugged In · Standby"
                    : "Ready to Drive"}
              </span>
              <span>${isDc ? "DC" : "AC"} Cap ${activeLim}%</span>
            </div>
          </section>

          <!-- Calm Dock Quick Controls -->
          <div class="dock-grid" part="dock">
            <button
              class="kia-btn dock-btn ${locked ? "on-emerald" : "on-amber"}"
              @pointerdown=${lockPress.onPointerDown}
              @pointermove=${lockPress.onPointerMove}
              @pointerup=${lockPress.onPointerUp}
              @pointercancel=${lockPress.onPointerCancel}
              @contextmenu=${lockPress.onContextMenu}
            >
              <ha-icon
                icon=${locked ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${locked ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span class="dock-lbl">${locked ? "Locked" : "Unlocked"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${hvacOn ? (warming ? "on-orange" : "on-sky") : ""}"
              @pointerdown=${climatePress.onPointerDown}
              @pointermove=${climatePress.onPointerMove}
              @pointerup=${climatePress.onPointerUp}
              @pointercancel=${climatePress.onPointerCancel}
              @contextmenu=${climatePress.onContextMenu}
            >
              <ha-icon
                icon=${hvacOn ? (warming ? "mdi:fire" : "mdi:snowflake") : "mdi:fan"}
                style="--mdc-icon-size:21px;color:${hvacOn ? (warming ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${hvacOn ? (warming ? "Heating" : "Cooling") : "Climate"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${charging ? "on-emerald" : plugged ? "on-sky" : ""}"
              @pointerdown=${chargePress.onPointerDown}
              @pointermove=${chargePress.onPointerMove}
              @pointerup=${chargePress.onPointerUp}
              @pointercancel=${chargePress.onPointerCancel}
              @contextmenu=${chargePress.onContextMenu}
            >
              <ha-icon
                icon=${charging ? "mdi:lightning-bolt" : plugged ? "mdi:ev-plug-type1" : "mdi:battery-charging"}
                style="--mdc-icon-size:21px;color:${charging ? "var(--kia-accent-emerald)" : plugged ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${charging ? "Charging" : plugged ? "Plugged" : "Charge"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${defrostOn ? "on-orange" : ""}"
              @pointerdown=${defrostPress.onPointerDown}
              @pointermove=${defrostPress.onPointerMove}
              @pointerup=${defrostPress.onPointerUp}
              @pointercancel=${defrostPress.onPointerCancel}
              @contextmenu=${defrostPress.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${defrostOn ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${defrostOn ? "Defrosting" : "Defrost"}</span>
            </button>
          </div>
        </div>

        <!-- Right Column: 2x2 Bento Grid + Vitals Strip -->
        <div class="cockpit-col">
          <div class="bento-grid">
            <!-- 1. Climate Bento (static icon + staged target temp stepper) -->
            <div class="bento-card ${hvacOn ? (warming ? "warm" : "cool") : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${climatePress.onPointerDown}
                @pointermove=${climatePress.onPointerMove}
                @pointerup=${climatePress.onPointerUp}
                @pointercancel=${climatePress.onPointerCancel}
                @contextmenu=${climatePress.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${hvacOn ? (warming ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon=${hvacOn ? (warming ? "mdi:fire" : "mdi:snowflake") : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${hvacOn ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${hvacOn ? (warming ? "orange" : "sky") : ""}">
                    ${!hvacOn ? "OFF" : warming ? "HEAT" : "A/C"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div class="bento-sub">${climateSub}</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.callCockpit("step_target_temp", { delta: -1 });
                  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
                    fireHaptic(host, "light");
                    navigateSubview("climate");
                  }}
                >
                  ${targetT}${h.tempUnit}
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.callCockpit("step_target_temp", { delta: 1 });
                  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Charging Bento -->
            <div class="bento-card ${charging ? "live-charge" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  navigateSubview("charging");
                }}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${charging ? "var(--kia-accent-emerald)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${charging ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${charging ? "emerald" : plugged ? "sky" : ""}">
                    ${charging ? `${liveKw.toFixed(1)} kW` : plugged ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub">${isDc ? "DC Fast Cap" : "AC Home Cap"} · Tap for TOU</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${() => stepLimit(-10)}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
                    fireHaptic(host, "light");
                    navigateSubview("charging");
                  }}
                >
                  ${activeLim}%
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${() => stepLimit(10)}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Session & Ledger Bento -->
            <button
              class="kia-btn bento-card"
              style="text-align:left;align-items:stretch;"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("analytics");
              }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div class="bento-icon-box">
                    <ha-icon icon="mdi:chart-areaspline" style="--mdc-icon-size:19px;color:var(--kia-accent-sky)"></ha-icon>
                  </div>
                  <span class="kia-badge sky">${sessSrc.toUpperCase()}</span>
                </div>
                <div>
                  <div class="bento-title">${sessKwh.toFixed(1)} kWh</div>
                  <div class="bento-sub">
                    ${h.currency}${sessCost.toFixed(2)} · +${Math.round(sessRng)} ${h.distUnit}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Month</span>
                <span style="font-size:11px;font-weight:900;color:var(--kia-text-primary)">
                  ${monthKwh.toFixed(0)} kWh · ${h.currency}${monthCost.toFixed(2)}
                </span>
              </div>
            </button>

            <!-- 4. Departure Planner Bento -->
            <button
              class="kia-btn bento-card"
              style="text-align:left;align-items:stretch;"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("departure");
              }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${depOn ? "color-mix(in srgb, var(--kia-accent-sky) 16%, transparent)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon="mdi:clock-outline"
                      style="--mdc-icon-size:19px;color:${depOn ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${depOn ? "emerald" : ""}">${depOn ? "ARMED" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub">
                    ${depOn ? `${depWeekdays ? "Weekdays" : "Daily"} · ${depTemp}${h.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Ready By</span>
                <span style="font-size:12px;font-weight:900;color:var(--kia-text-primary)">${depReady}</span>
              </div>
            </button>
          </div>

          <!-- Vitals & Quick Subview Navigation Strip -->
          <div class="vitals-grid">
            <button
              class="kia-btn vital-pill"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("diagnostics");
              }}
            >
              <span class="vital-cap">12V Aux</span>
              <span
                class="vital-val"
                style="color:${Number.isFinite(aux12v) && aux12v < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              >
                ${Number.isFinite(aux12v) ? `${Math.round(aux12v)}%` : "—"}
              </span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("diagnostics");
              }}
            >
              <span class="vital-cap">Odometer</span>
              <span class="vital-val">${Number.isFinite(odo) ? Math.round(odo).toLocaleString() : "—"}</span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("analytics");
              }}
            >
              <span class="vital-cap">Efficiency</span>
              <span class="vital-val">
                ${Number.isFinite(eff) && eff > 0 ? `${eff.toFixed(1)}` : "—"}
              </span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
                fireHaptic(host, "light");
                navigateSubview("config");
              }}
            >
              <ha-icon icon="mdi:tune-variant" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
              <span class="vital-cap">Studio</span>
            </button>
          </div>
        </div>

        <!-- 3rd Column (Wide Desktop >=1060px or layout="wide"): Range Projections, Perimeter & Studio Rail -->
        <aside class="wide-rail">
          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">RANGE PROJECTIONS</span>
              <span class="kia-badge emerald">CAP ${activeLim}%</span>
            </div>
            <div class="kia-grid-2">
              <div class="kia-tile">
                <div class="kia-tile-cap">AT ${activeLim}% CAP</div>
                <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                  ${socOk && Number.isFinite(rng) && soc > 0
                    ? Math.round(Math.max(rng, rng * (100 / soc)) * (activeLim / 100))
                    : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${h.distUnit}</span>
                </div>
              </div>
              <div class="kia-tile">
                <div class="kia-tile-cap">FULL 100%</div>
                <div class="kia-tile-val">
                  ${socOk && Number.isFinite(rng) && soc > 0
                    ? Math.round(Math.max(rng, rng * (100 / soc)))
                    : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${h.distUnit}</span>
                </div>
              </div>
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">SECURITY &amp; PERIMETER</span>
              <span class="kia-badge ${closures.length > 0 ? "danger" : "emerald"}">
                ${closures.length > 0 ? `${closures.length} OPEN` : "ALL SECURED"}
              </span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">
              ${closures.length > 0
                ? `Open closures: ${closures.map((c) => c.lbl).join(", ")}`
                : "Doors, hood, trunk, and roof closed."}
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">STUDIOS</span>
              <span class="kia-badge sky">7 VIEWS</span>
            </div>
            <div class="studio-rail-grid">
              ${(
                [
                  { v: "climate", l: "Climate", ic: "mdi:fan" },
                  { v: "charging", l: "Charging", ic: "mdi:ev-station" },
                  { v: "diagnostics", l: "Diagnostics", ic: "mdi:car-info" },
                  { v: "analytics", l: "Analytics", ic: "mdi:chart-areaspline" },
                  { v: "departure", l: "Departure", ic: "mdi:clock-outline" },
                  { v: "location", l: "Location", ic: "mdi:map-marker-outline" },
                ] as const
              ).map(
                (item) => html`
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:34px;font-size:10.5px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      navigateSubview(item.v);
                    }}
                  >
                    <ha-icon icon=${item.ic} style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"></ha-icon>
                    ${item.l}
                  </button>
                `,
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  `;
}
