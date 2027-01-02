import { css, html, nothing, svg, TemplateResult } from "lit";
import { CockpitHelper, fireHaptic, showToast } from "./types";

export type SeatThermalState =
  | "Off"
  | "High Heat"
  | "Medium Heat"
  | "Low Heat"
  | "High Cool"
  | "Medium Cool"
  | "Low Cool";

export interface CabinMapState {
  temp: number;
  wheel: boolean;
  frontDefrost: boolean;
  rearDefrost: boolean;
  driver: SeatThermalState;
  pass: SeatThermalState;
  rl: SeatThermalState;
  rr: SeatThermalState;
}

export const cadV42Styles = css`
  @layer components {
    .v42-cad-wrap {
      display: grid;
      grid-template-columns: minmax(0, 74px) minmax(0, 1fr) minmax(0, 74px);
      align-items: center;
      gap: 6px;
      padding: 8px 4px;
    }

    .v42-tpms-col {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-self: stretch;
      padding: 36px 0 42px;
      gap: 24px;
    }

    .v42-tpms-pill {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 7px 6px;
      border-radius: 12px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      font-variant-numeric: tabular-nums;
      text-align: center;
    }

    .v42-tpms-pill.warn {
      background: color-mix(in srgb, var(--v42-danger) 14%, var(--v42-surface));
      border-color: color-mix(in srgb, var(--v42-danger) 45%, transparent);
    }

    .v42-tpms-pos {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--v42-muted);
    }

    .v42-tpms-val {
      font-size: 14px;
      font-weight: 700;
      color: var(--v42-ink);
      margin-top: 1px;
    }

    .v42-tpms-pill.warn .v42-tpms-val {
      color: var(--v42-danger);
    }

    .v42-tpms-unit {
      font-size: 10px;
      color: var(--v42-muted);
    }

    .v42-cad-svg {
      width: 100%;
      max-width: 210px;
      height: auto;
      margin: 0 auto;
      display: block;
      user-select: none;
    }

    .v42-cabin-svg {
      width: 100%;
      max-width: 256px;
      height: auto;
      margin: 0 auto;
      display: block;
      user-select: none;
    }

    .v42-hit {
      cursor: pointer;
      transition: filter 140ms ease;
    }

    .v42-hit:hover {
      filter: brightness(1.14);
    }

    .v42-cad-alerts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
      padding-top: 10px;
      border-top: 1px solid var(--v42-hairline);
      font-size: 12px;
      color: var(--v42-muted);
    }
  }
`;

function detectBodyProfile(name: string): "ev6" | "niro" | "suv" {
  const n = (name || "").toLowerCase();
  if (n.includes("ev6")) return "ev6";
  if (n.includes("niro")) return "niro";
  return "suv"; // EV9 / EV3 sculpted SUV silhouette
}

/**
 * Portrait Top-Down Orthographic CAD Perimeter & 4-Corner TPMS Blueprint
 * Parameterized for EV9/EV3, EV6, and Niro EV (front-nose port).
 */
export function renderTopDownPerimeterCad(host: HTMLElement, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const profile = detectBodyProfile(h.liveVehicleName);
  const flDoor = h.isOn(`binary_sensor.${p}_front_left_door`);
  const frDoor = h.isOn(`binary_sensor.${p}_front_right_door`);
  const rlDoor = h.isOn(`binary_sensor.${p}_back_left_door`);
  const rrDoor = h.isOn(`binary_sensor.${p}_back_right_door`);
  const hood = h.isOn(`binary_sensor.${p}_hood`);
  const trunk = h.isOn(`binary_sensor.${p}_trunk`);
  const portOpen = h.chargePortOpen === true;
  const plugged = h.pluggedIn;
  const win = h.windows;
  const tires = h.tpmsTires;
  const findTire = (lbl: string) => tires.find((t) => t.label === lbl) || { label: lbl, pressure: null, unit: "PSI", low: false };
  const tFL = findTire("FL");
  const tFR = findTire("FR");
  const tRL = findTire("RL");
  const tRR = findTire("RR");
  const hasPressures = tires.some((t) => t.pressure !== null);
  const anyTireWarn = tires.some((t) => t.low);
  const caps = h.capabilities;

  const alerts: string[] = [];
  if (flDoor) alerts.push("Driver Door Open");
  if (frDoor) alerts.push("Passenger Door Open");
  if (rlDoor) alerts.push("Rear Left Door Open");
  if (rrDoor) alerts.push("Rear Right Door Open");
  if (hood) alerts.push("Hood / Frunk Open");
  if (trunk) alerts.push("Trunk Open");
  if (portOpen) alerts.push("Charge Port Open");
  if (win.fl > 0) alerts.push(`FL Window ${win.fl === 2 ? "Vented" : "Open"}`);
  if (win.fr > 0) alerts.push(`FR Window ${win.fr === 2 ? "Vented" : "Open"}`);
  if (win.rl > 0) alerts.push(`RL Window ${win.rl === 2 ? "Vented" : "Open"}`);
  if (win.rr > 0) alerts.push(`RR Window ${win.rr === 2 ? "Vented" : "Open"}`);
  if (anyTireWarn) alerts.push("Low Tire Pressure");

  const ariaSummary =
    alerts.length > 0
      ? `${h.liveVehicleName} perimeter diagram: ${alerts.join(", ")}`
      : `${h.liveVehicleName} perimeter diagram: all doors, windows, hood, trunk closed and tires normal`;

  // Body geometry variants (220 x 360 portrait CAD frame)
  const bodyPath =
    profile === "ev6"
      ? "M 64 26 Q 110 14 156 26 Q 178 40 180 80 L 178 278 Q 174 328 152 340 Q 110 350 68 340 Q 46 328 42 278 L 40 80 Q 42 40 64 26 Z"
      : profile === "niro"
        ? "M 68 34 Q 110 22 152 34 Q 172 48 174 86 L 174 274 Q 172 318 150 330 Q 110 340 70 330 Q 48 318 46 274 L 46 86 Q 48 48 68 34 Z"
        : "M 58 24 Q 110 14 162 24 Q 182 34 184 68 L 184 292 Q 182 328 160 338 Q 110 348 60 338 Q 38 328 36 292 L 36 68 Q 38 34 58 24 Z";

  const strokeCol = "var(--v42-muted)";
  const warnCol = "var(--v42-amber)";
  const okCol = "var(--v42-emerald)";
  const winCol = "var(--v42-sky)";

  const renderCornerPill = (pos: string, psi: number | null, unit: string, isWarn: boolean) => html`
    <div class="v42-tpms-pill ${isWarn ? "warn" : ""}">
      <span class="v42-tpms-pos">${pos}</span>
      <span class="v42-tpms-val">${psi !== null ? psi : isWarn ? "LOW" : "OK"}</span>
      ${psi !== null ? html`<span class="v42-tpms-unit">${unit}</span>` : nothing}
    </div>
  `;

  return html`
    <div>
      <div class="v42-cad-wrap">
        <!-- Left Tire Pressure Pills (FL / RL) -->
        <div class="v42-tpms-col">
          ${renderCornerPill("FL", tFL.pressure, tFL.unit, tFL.low)}
          ${renderCornerPill("RL", tRL.pressure, tRL.unit, tRL.low)}
        </div>

        <!-- Orthographic Top-Down Vehicle Blueprint -->
        <svg class="v42-cad-svg" viewBox="0 0 220 360" role="img" aria-label=${ariaSummary}>
          <!-- Subtle Wheels -->
          <rect x="28" y="66" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${tFL.low ? "var(--v42-danger)" : strokeCol} stroke-width="1.25"></rect>
          <rect x="182" y="66" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${tFR.low ? "var(--v42-danger)" : strokeCol} stroke-width="1.25"></rect>
          <rect x="28" y="246" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${tRL.low ? "var(--v42-danger)" : strokeCol} stroke-width="1.25"></rect>
          <rect x="182" y="246" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${tRR.low ? "var(--v42-danger)" : strokeCol} stroke-width="1.25"></rect>

          <!-- Main Body Outline -->
          <path d=${bodyPath} fill="var(--v42-inset)" stroke=${strokeCol} stroke-width="1.45"></path>

          <!-- Hood / Frunk Panel -->
          <path
            d="M 58 32 Q 110 24 162 32 L 154 88 Q 110 82 66 88 Z"
            fill=${hood ? "color-mix(in srgb,var(--v42-amber) 24%,transparent)" : "none"}
            stroke=${hood ? warnCol : strokeCol}
            stroke-width=${hood ? "1.8" : "1"}
            opacity=${hood ? "1" : "0.55"}
          ></path>

          <!-- Windshield & Glass Roof & Rear Window -->
          <path d="M 64 96 Q 110 88 156 96 L 148 130 Q 110 124 72 130 Z" fill="var(--v42-inset)" stroke=${strokeCol} stroke-width="1.15"></path>
          <rect x="70" y="136" width="80" height="114" rx="14" fill="none" stroke=${strokeCol} stroke-width="1" opacity="0.45"></rect>
          <path d="M 72 256 Q 110 262 148 256 L 154 288 Q 110 296 66 288 Z" fill="var(--v42-inset)" stroke=${strokeCol} stroke-width="1.15"></path>

          <!-- Trunk / Liftgate -->
          <path
            d="M 62 302 Q 110 310 158 302 L 152 332 Q 110 340 68 332 Z"
            fill=${trunk ? "color-mix(in srgb,var(--v42-amber) 24%,transparent)" : "none"}
            stroke=${trunk ? warnCol : strokeCol}
            stroke-width=${trunk ? "1.8" : "1"}
            opacity=${trunk ? "1" : "0.55"}
          ></path>

          <!-- Swinging Open Door Vectors (~36 deg outward swing) -->
          ${flDoor
            ? svg`<line x1="38" y1="118" x2="10" y2="170" stroke="${warnCol}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 38 118 A 56 56 0 0 0 10 170" fill="none" stroke="${warnCol}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>`
            : nothing}
          ${frDoor
            ? svg`<line x1="182" y1="118" x2="210" y2="170" stroke="${warnCol}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 182 118 A 56 56 0 0 1 210 170" fill="none" stroke="${warnCol}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>`
            : nothing}
          ${rlDoor
            ? svg`<line x1="38" y1="194" x2="10" y2="246" stroke="${warnCol}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 38 194 A 56 56 0 0 0 10 246" fill="none" stroke="${warnCol}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>`
            : nothing}
          ${rrDoor
            ? svg`<line x1="182" y1="194" x2="210" y2="246" stroke="${warnCol}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 182 194 A 56 56 0 0 1 210 246" fill="none" stroke="${warnCol}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>`
            : nothing}

          <!-- Window Vent / Open Glass Arcs (clickable where regionally supported) -->
          ${(
            [
              { id: "fl", x: 42, y1: 124, y2: 176, state: win.fl, dx: -5 },
              { id: "fr", x: 178, y1: 124, y2: 176, state: win.fr, dx: 5 },
              { id: "rl", x: 42, y1: 196, y2: 244, state: win.rl, dx: -5 },
              { id: "rr", x: 178, y1: 196, y2: 244, state: win.rr, dx: 5 },
            ] as const
          ).map((w) => {
            const open = w.state > 0;
            return svg`
              <g
                class="${caps.windows ? "v42-hit" : ""}"
                @click=${() => {
                  if (!caps.windows) return;
                  fireHaptic(host, "light");
                  const next = w.state === 0 ? "2" : "0";
                  void h.callCockpit("set_windows_action", { scope: w.id, mode: next });
                  showToast(host, `${next === "0" ? "Closing" : "Venting"} ${w.id.toUpperCase()} window…`, "info");
                }}
              >
                <line
                  x1="${w.x}"
                  y1="${w.y1}"
                  x2="${w.x}"
                  y2="${w.y2}"
                  stroke="${open ? winCol : strokeCol}"
                  stroke-width="${open ? 3.2 : 1.4}"
                  stroke-dasharray="${w.state === 2 ? "4 3" : "none"}"
                  stroke-linecap="round"
                  opacity="${open ? 1 : 0.4}"
                ></line>
                ${open ? svg`<circle cx="${w.x + w.dx}" cy="${(w.y1 + w.y2) / 2}" r="3.5" fill="${winCol}"></circle>` : nothing}
              </g>
            `;
          })}

          <!-- Charge Port Marker (Front-nose on Niro EV, Rear-right quarter on EV9/EV6/EV3) -->
          ${profile === "niro"
            ? svg`
                <g
                  class="${caps.charge_port ? "v42-hit" : ""}"
                  @click=${() => {
                    if (!caps.charge_port) return;
                    fireHaptic(host, "medium");
                    void h.callCockpit("charge_port_action", { action_type: portOpen ? "close" : "open" });
                  }}
                >
                  <rect x="96" y="18" width="28" height="8" rx="4" fill="${plugged ? okCol : portOpen ? warnCol : "var(--v42-surface)"}" stroke="${plugged ? okCol : portOpen ? warnCol : strokeCol}" stroke-width="1.4"></rect>
                </g>
              `
            : svg`
                <g
                  class="${caps.charge_port ? "v42-hit" : ""}"
                  @click=${() => {
                    if (!caps.charge_port) return;
                    fireHaptic(host, "medium");
                    void h.callCockpit("charge_port_action", { action_type: portOpen ? "close" : "open" });
                  }}
                >
                  <rect x="177" y="294" width="9" height="22" rx="4" fill="${plugged ? okCol : portOpen ? warnCol : "var(--v42-surface)"}" stroke="${plugged ? okCol : portOpen ? warnCol : strokeCol}" stroke-width="1.4"></rect>
                </g>
              `}

          <!-- Center Lock State Icon -->
          <circle cx="110" cy="192" r="14" fill="var(--v42-surface)" stroke=${h.locked ? okCol : warnCol} stroke-width="1.4"></circle>
          <text x="110" y="196" text-anchor="middle" font-size="11" font-weight="700" fill=${h.locked ? okCol : warnCol}>
            ${h.locked ? "🔒" : "🔓"}
          </text>
        </svg>

        <!-- Right Tire Pressure Pills (FR / RR) -->
        <div class="v42-tpms-col">
          ${renderCornerPill("FR", tFR.pressure, tFR.unit, tFR.low)}
          ${renderCornerPill("RR", tRR.pressure, tRR.unit, tRR.low)}
        </div>
      </div>

      <!-- Plain-Text Active Alerts Line -->
      <div class="v42-cad-alerts">
        ${alerts.length > 0
          ? html`
              <span style="color:var(--v42-amber);font-weight:600;">
                Active: ${alerts.join(" · ")}
              </span>
            `
          : html`
              <span style="color:var(--v42-emerald);font-weight:600;">
                All closures secured · ${hasPressures ? "4-corner TPMS normal" : "All 4 tires OK"}
              </span>
            `}
        ${caps.windows
          ? html`<span style="margin-left:auto;font-size:11px;">Tap window edges to vent/close</span>`
          : nothing}
      </div>
    </div>
  `;
}

function nextSeatState(cur: SeatThermalState): SeatThermalState {
  if (cur === "Off") return "High Heat";
  if (cur.includes("Heat")) return "High Cool";
  return "Off";
}

function seatShortLabel(st: SeatThermalState): string {
  if (st === "High Heat") return "Heat · Hi";
  if (st === "Medium Heat") return "Heat · Med";
  if (st === "Low Heat") return "Heat · Lo";
  if (st === "High Cool") return "Cool · Hi";
  if (st === "Medium Cool") return "Cool · Med";
  if (st === "Low Cool") return "Cool · Lo";
  return "Off";
}

/**
 * Interactive Top-Down EV9 Cabin Thermal Map.
 * Tap any seat, steering wheel, or glass arc directly to cycle Heat -> Cool -> Off
 * and feed the 2.5s coalesced auto-send bar.
 */
export function renderCabinThermalMap(
  host: HTMLElement,
  state: CabinMapState,
  onMutate: (patch: Partial<CabinMapState>) => void,
): TemplateResult {
  const strokeCol = "var(--v42-muted)";
  const warmCol = "var(--v42-warm)";
  const coolCol = "var(--v42-sky)";

  const renderSeat = (
    key: "driver" | "pass" | "rl" | "rr",
    label: string,
    x: number,
    y: number,
    hRect: number,
  ) => {
    const st = state[key];
    const isHeat = st.includes("Heat");
    const isCool = st.includes("Cool");
    const fill = isHeat ? "url(#v42HeatGlow)" : isCool ? "url(#v42CoolGlow)" : "var(--v42-inset)";
    const stroke = isHeat ? warmCol : isCool ? coolCol : strokeCol;
    const subCol = isHeat ? warmCol : isCool ? coolCol : "var(--v42-muted)";
    const cx = x + 36;
    const cy1 = y + Math.round(hRect * 0.45);
    const cy2 = y + Math.round(hRect * 0.76);
    return svg`
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="${label} seat: ${st}"
        @click=${() => {
          fireHaptic(host, "light");
          onMutate({ [key]: nextSeatState(st) });
        }}
      >
        <rect x="${x}" y="${y}" width="72" height="${hRect}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="1.5"></rect>
        <text x="${cx}" y="${cy1}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--v42-ink)">${label}</text>
        <text x="${cx}" y="${cy2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${subCol}">${seatShortLabel(st)}</text>
      </g>
    `;
  };

  return html`
    <svg
      class="v42-cabin-svg"
      viewBox="0 0 264 274"
      role="img"
      aria-label="Interactive top-down cabin thermal map"
    >
      <defs>
        <radialGradient id="v42HeatGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.56"></stop>
          <stop offset="100%" stop-color="#fb923c" stop-opacity="0.08"></stop>
        </radialGradient>
        <radialGradient id="v42CoolGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.54"></stop>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.08"></stop>
        </radialGradient>
      </defs>

      <!-- Sculpted Cabin Shell -->
      <path
        d="M 54 22 Q 132 10 210 22 Q 232 34 234 62 L 234 216 Q 232 246 206 254 Q 132 264 58 254 Q 32 246 30 216 L 30 62 Q 32 34 54 22 Z"
        fill="var(--v42-inset)"
        stroke=${strokeCol}
        stroke-width="1.4"
      ></path>

      <!-- Front Windshield Defrost Arc -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Front glass defrost: ${state.frontDefrost ? "On" : "Off"}"
        @click=${() => {
          fireHaptic(host, "light");
          onMutate({ frontDefrost: !state.frontDefrost });
        }}
      >
        <path
          d="M 60 40 Q 132 24 204 40 L 194 61 Q 132 51 70 61 Z"
          fill=${state.frontDefrost ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${state.frontDefrost ? warmCol : strokeCol}
          stroke-width="1.4"
        ></path>
        <text
          x="132"
          y="50"
          text-anchor="middle"
          font-size="12"
          font-weight="700"
          fill=${state.frontDefrost ? warmCol : "var(--v42-muted)"}
        >
          Front Glass
        </text>
      </g>

      <!-- Steering Wheel Ring -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Heated steering wheel: ${state.wheel ? "On" : "Off"}"
        @click=${() => {
          fireHaptic(host, "light");
          onMutate({ wheel: !state.wheel });
        }}
      >
        <circle
          cx="88"
          cy="84"
          r="14"
          fill=${state.wheel ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${state.wheel ? warmCol : strokeCol}
          stroke-width="2.4"
        ></circle>
        <line x1="76" y1="84" x2="100" y2="84" stroke=${state.wheel ? warmCol : strokeCol} stroke-width="2"></line>
        <line x1="88" y1="84" x2="88" y2="96" stroke=${state.wheel ? warmCol : strokeCol} stroke-width="2"></line>
      </g>

      <!-- 4 Contoured Seats -->
      ${renderSeat("driver", "Driver", 52, 106, 58)}
      ${renderSeat("pass", "Pass", 140, 106, 58)}
      ${renderSeat("rl", "Rear L", 52, 176, 54)}
      ${renderSeat("rr", "Rear R", 140, 176, 54)}

      <!-- Rear Glass + Mirrors Defrost Arc -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Rear glass and mirror defrost: ${state.rearDefrost ? "On" : "Off"}"
        @click=${() => {
          fireHaptic(host, "light");
          onMutate({ rearDefrost: !state.rearDefrost });
        }}
      >
        <path
          d="M 68 238 Q 132 246 196 238 L 188 256 Q 132 262 76 256 Z"
          fill=${state.rearDefrost ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${state.rearDefrost ? warmCol : strokeCol}
          stroke-width="1.4"
        ></path>
        <text
          x="132"
          y="252"
          text-anchor="middle"
          font-size="12"
          font-weight="700"
          fill=${state.rearDefrost ? warmCol : "var(--v42-muted)"}
        >
          Rear + Mir
        </text>
      </g>
    </svg>
  `;
}
