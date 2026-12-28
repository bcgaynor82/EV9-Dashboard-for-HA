import { css, html, nothing, svg, TemplateResult } from "lit";
import {
  CockpitHelper,
  fireHaptic,
  formatHHMM,
  formatTimeAgo,
  shiftTimeLocal,
} from "./types";

export const studioTelemetryStyles = css`
  @layer components {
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

    .power-bar-track {
      position: relative;
      height: 12px;
      border-radius: 999px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border-soft);
      overflow: hidden;
      margin-top: 8px;
    }

    .power-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--kia-accent-sky), var(--kia-accent-emerald));
      transition: width 350ms ease;
    }

    .map-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-decoration: none;
      width: 100%;
    }
  }
`;

/** Studio 3: Vehicle Diagnostics & Health (balanced 2x2 Doors + 3-col Body + 4-col TPMS) */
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
  const dtc = h.num(`sensor.${p}_dtc_count`);
  const soh = h.num(`sensor.${p}_ev_state_of_health_battery`);
  const svc = h.str(`sensor.${p}_next_service`, "—");
  const sync = formatTimeAgo(h.str(`sensor.${p}_last_updated_at`));
  const vitalsWarn = (Number.isFinite(dtc) && dtc > 0) || (Number.isFinite(aux) && aux < 65);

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

  const has4Tpms =
    h.has(`binary_sensor.${p}_tire_pressure_front_left`) &&
    h.has(`binary_sensor.${p}_tire_pressure_front_right`);
  const tires = has4Tpms
    ? [
        { l: "FL", low: h.isOn(`binary_sensor.${p}_tire_pressure_front_left`) },
        { l: "FR", low: h.isOn(`binary_sensor.${p}_tire_pressure_front_right`) },
        { l: "RL", low: h.isOn(`binary_sensor.${p}_tire_pressure_rear_left`) },
        { l: "RR", low: h.isOn(`binary_sensor.${p}_tire_pressure_rear_right`) },
      ]
    : [{ l: "ALL 4 TIRES", low: h.isOn(`binary_sensor.${p}_tire_pressure_all`) }];

  const alertCnt =
    doors.filter((d) => d.open).length +
    body.filter((b) => b.open).length +
    tires.filter((t) => t.low).length;

  return html`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${locked ? "active-emerald" : ""}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
            fireHaptic(host, "medium");
            void h.callCockpit("safe_action", {
              target_action: "lock.lock",
              target_entity: `lock.${p}_door_lock`,
            });
          }}
        >
          <ha-icon icon="mdi:lock" style="--mdc-icon-size:16px"></ha-icon>
          Lock Doors
        </button>

        <button
          class="kia-btn kia-pill-btn ${!locked ? "active-amber" : ""}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
            if (!window.confirm(`Unlock ${h.vehicleName} doors?`)) return;
            fireHaptic(host, "medium");
            void h.callCockpit("safe_action", {
              target_action: "lock.unlock",
              target_entity: `lock.${p}_door_lock`,
            });
          }}
        >
          <ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:16px"></ha-icon>
          Unlock Doors
        </button>
      </div>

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
              ${Number.isFinite(capMi) ? capMi : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(fullMi) ? fullMi : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${h.distUnit}</span>
            </div>
          </div>
        </div>
        ${eToLim > 0
          ? html`
              <div
                style="margin-top:9px;padding-top:8px;border-top:1px solid var(--kia-border-soft);display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--kia-text-secondary);"
              >
                <span>Needed to ${lim}% Cap</span>
                <span class="kia-num" style="color:var(--kia-text-primary)">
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
            <div class="kia-tile-val">${Number.isFinite(odo) ? Math.round(odo).toLocaleString() : "—"}</div>
            <div class="kia-tile-sub">${h.distUnit}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(aux) && aux < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(aux) ? `${Math.round(aux)}%` : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(aux) ? (aux < 65 ? "Check" : "Nominal") : "Offline"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(soh) ? "PACK SOH" : "PORT"}</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${Number.isFinite(soh) ? `${Math.round(soh)}%` : h.pluggedIn ? "Plugged" : "Idle"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(soh) ? "Health" : h.pluggedIn ? "Connected" : "Ready"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${svc}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(dtc) && dtc > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(dtc) ? String(dtc) : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(dtc) ? (dtc > 0 ? "Fault" : "Clear") : "N/A"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SYNC</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${sync}</div>
            <div class="kia-tile-sub">Telemetry</div>
          </div>
        </div>
      </section>

      <!-- Perimeter & TPMS (Balanced 2x2 Doors + 3-col Body + 4-col TPMS) -->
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
                  <ha-icon icon="mdi:car-door" style="--mdc-icon-size:14px;color:${d.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"></ha-icon>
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
              <div
                style="display:grid;grid-template-columns:repeat(${body.length},minmax(0,1fr));gap:6px;margin-top:6px;"
              >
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

        <div
          style="display:grid;grid-template-columns:repeat(${tires.length},minmax(0,1fr));gap:6px;margin-top:6px;"
        >
          ${tires.map(
            (t) => html`
              <div class="tpms-cell ${t.low ? "alert" : ""}">
                <ha-icon icon="mdi:tire" style="--mdc-icon-size:13px;color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"></ha-icon>
                <span>${t.l}</span>
                <span style="color:${t.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${t.low ? "LOW" : "OK"}
                </span>
              </div>
            `,
          )}
        </div>
      </section>
    </div>
  `;
}

/** Studio 4: Session & Ledger Analytics (single crisp kW chart + W/M/YTD ledger) */
export function renderAnalyticsStudio(_host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const sessKwh = h.cockpitNum("sensor", "session_energy", 0, `sensor.${p}_session_kwh`);
  const sessCost = h.cockpitNum("sensor", "session_cost", 0, `sensor.${p}_session_cost`);
  const sessRng = h.cockpitNum("sensor", "session_range_added", 0, `sensor.${p}_session_range_added`);
  const sessEid = h.cockpitEntity("sensor", "session_energy", `sensor.${p}_session_kwh`);
  const sessSrc = String((sessEid ? h.raw(sessEid)?.attributes?.source : undefined) || "Vehicle");
  const sessActive = Boolean(sessEid && h.raw(sessEid)?.attributes?.active) || h.charging;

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

  const effEid = h.cockpitEntity("sensor", "driving_efficiency", `sensor.${p}_efficiency`);
  const eff = effEid ? h.num(effEid, 0) : 0;
  const effAttrs = (effEid ? h.raw(effEid)?.attributes : undefined) || {};
  const chargeEff = Number(effAttrs.charge_efficiency ?? 0.9);
  const elecRate = Number(effAttrs.electricity_rate ?? 0.15);

  const liveKw = Math.max(
    h.num(`sensor.${p}_ev_charging_power`, 0),
    h.cockpitNum("sensor", "evse_power", 0, `sensor.${p}_evse_power`),
  );
  const maxScale = liveKw > 25 ? 240 : 12;
  const pct = Math.max(0, Math.min(100, (liveKw / maxScale) * 100));

  return html`
    <div class="kia-studio">
      <!-- Live / Last Session Summary -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${sessActive ? "LIVE CHARGING SESSION" : "LAST CHARGING SESSION"}</span>
          <span class="kia-badge ${sessActive ? "emerald" : "sky"}">${sessSrc.toUpperCase()}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${sessKwh.toFixed(1)} kWh</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${h.currency}${sessCost.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">RANGE ADDED</div>
            <div class="kia-tile-val">+${Math.round(sessRng)} ${h.distUnit}</div>
          </div>
        </div>
      </section>

      <!-- Single Crisp kW Power Meter -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">CHARGING POWER OUTPUT</span>
          <span class="kia-badge ${liveKw > 0.5 ? "emerald" : ""}">${liveKw.toFixed(1)} kW</span>
        </div>
        <div class="power-bar-track">
          <div class="power-bar-fill" style="width:${pct}%;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;font-weight:700;color:var(--kia-text-muted);">
          <span>0 kW</span>
          <span>${liveKw > 25 ? "DC Fast Curve (0–240 kW)" : "AC Level 2 Scale (0–12 kW)"}</span>
          <span>${maxScale} kW</span>
        </div>
        <svg viewBox="0 0 280 42" style="width:100%;height:42px;margin-top:6px;display:block;">
          ${svg`
            <defs>
              <linearGradient id="kiaKwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M 0 38 L 40 ${38 - pct * 0.25} L 120 ${38 - pct * 0.32} L 200 ${38 - pct * 0.34} L 280 ${38 - pct * 0.32} L 280 42 L 0 42 Z" fill="url(#kiaKwFill)" />
            <path d="M 0 38 L 40 ${38 - pct * 0.25} L 120 ${38 - pct * 0.32} L 200 ${38 - pct * 0.34} L 280 ${38 - pct * 0.32}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
          `}
        </svg>
      </section>

      <!-- Weekly / Monthly / YTD Ledger -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge sky">${sessions} SESSION${sessions === 1 ? "" : "S"} / MO</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val">${weekKwh.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${h.currency}${weekCost.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${monthKwh.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${h.currency}${monthCost.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val">${yearKwh.toFixed(0)} kWh</div>
            <div class="kia-tile-sub">${h.currency}${yearCost.toFixed(2)}</div>
          </div>
        </div>
      </section>

      <!-- Auto-Calibrated Efficiency & Utility Rate -->
      <div class="kia-grid-3">
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">DRIVING EFF.</div>
          <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
            ${eff > 0 ? eff.toFixed(2) : "—"}
          </div>
          <div class="kia-tile-sub">${h.distUnit}/kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">HOME RATE</div>
          <div class="kia-tile-val">${h.currency}${elecRate.toFixed(3)}</div>
          <div class="kia-tile-sub">per kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">AC EFFICIENCY</div>
          <div class="kia-tile-val">${Math.round(chargeEff * 100)}%</div>
          <div class="kia-tile-sub">Wall → Pack</div>
        </div>
      </div>
    </div>
  `;
}

/** Studio 5: Departure Planner */
export function renderDepartureStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const enabled = h.cockpitOn("switch", "departure_planner", `input_boolean.${p}_departure_enabled`);
  const weekdays = h.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${p}_departure_weekdays`);
  const readyRaw = h.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${p}_ready_by`);
  const readyHHMM = formatHHMM(readyRaw);
  const lead = Math.round(h.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${p}_departure_lead`));
  const depTemp = Math.round(h.cockpitNum("number", "departure_target_temp", 70, `input_number.${p}_departure_temp`));
  const buffer = Math.round(h.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${p}_departure_buffer`));
  const homeKw = h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`);

  const precondStart = formatHHMM(shiftTimeLocal(readyRaw, -lead));

  return html`
    <div class="kia-studio">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">SMART DEPARTURE PLANNER</span>
          <span class="kia-badge ${enabled ? "emerald" : ""}">${enabled ? "ARMED" : "OFF"}</span>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${enabled ? "active-emerald" : ""}"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.setEntityValue("switch", "departure_planner", !enabled, `input_boolean.${p}_departure_enabled`);
            }}
          >
            <ha-icon icon=${enabled ? "mdi:check-circle-outline" : "mdi:clock-outline"} style="--mdc-icon-size:15px"></ha-icon>
            ${enabled ? "Planner Enabled" : "Enable Planner"}
          </button>

          <button
            class="kia-btn kia-pill-btn ${weekdays ? "active-sky" : ""}"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("switch", "departure_weekdays_only", !weekdays, `input_boolean.${p}_departure_weekdays`);
            }}
          >
            <ha-icon icon="mdi:calendar-week" style="--mdc-icon-size:15px"></ha-icon>
            ${weekdays ? "Weekdays Only" : "Every Day"}
          </button>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">READY BY</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("time", "departure_ready_by", shiftTimeLocal(readyRaw, -15), `input_datetime.${p}_ready_by`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${readyHHMM}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("time", "departure_ready_by", shiftTimeLocal(readyRaw, 15), `input_datetime.${p}_ready_by`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">TARGET TEMP</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_target_temp", Math.max(62, depTemp - 1), `input_number.${p}_departure_temp`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${depTemp}${h.tempUnit}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_target_temp", Math.min(82, depTemp + 1), `input_number.${p}_departure_temp`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">CLIMATE LEAD</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, lead - 5), `input_number.${p}_departure_lead`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${lead}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, lead + 5), `input_number.${p}_departure_lead`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">CHARGE BUFFER</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_charge_buffer", Math.max(0, buffer - 5), `input_number.${p}_departure_buffer`);
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${buffer}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("number", "departure_charge_buffer", Math.min(60, buffer + 5), `input_number.${p}_departure_buffer`);
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div class="cfg-row">
          <div>
            <div style="font-size:11px;font-weight:800;">Assumed Home Charge Rate</div>
            <div style="font-size:10px;color:var(--kia-text-muted);">Used to time smart departure charging</div>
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

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;padding:4px 0;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${precondStart}</strong>
          (${depTemp}${h.tempUnit}) · Charging finishes ${buffer}m before
          <strong style="color:var(--kia-accent-emerald)">${readyHHMM}</strong>.
        </div>
      </section>
    </div>
  `;
}

/** Studio 6: Vehicle Location & Quick Find */
export function renderLocationStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const tracker = h.raw(`device_tracker.${p}_location`);
  const zone = tracker?.state || "Offline";
  const lat = Number(tracker?.attributes?.latitude);
  const lon = Number(tracker?.attributes?.longitude);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);
  const mapsUrl = hasCoords ? `https://maps.google.com/?q=${lat},${lon}` : "";

  return html`
    <div class="kia-studio">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">VEHICLE LOCATION &amp; QUICK FIND</span>
          <span class="kia-badge sky">${zone.toUpperCase()}</span>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">ZONE</div>
            <div class="kia-tile-val">${zone}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">GPS COORDINATES</div>
            <div class="kia-tile-val" style="font-size:12px;">
              ${hasCoords ? `${lat.toFixed(4)}, ${lon.toFixed(4)}` : "Unavailable"}
            </div>
          </div>
        </div>

        ${hasCoords
          ? html`
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                href=${mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:map-search-outline" style="--mdc-icon-size:16px"></ha-icon>
                Open Directions in Maps
              </a>
            `
          : nothing}

        <div class="kia-grid-3">
          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.callCockpit("safe_action", {
                target_action: "button.press",
                target_entity: `button.${p}_start_hazard_lights`,
              });
            }}
          >
            <ha-icon icon="mdi:car-light-alert" style="--mdc-icon-size:15px;color:var(--kia-accent-amber)"></ha-icon>
            Flash
          </button>

          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.callCockpit("safe_action", {
                target_action: "button.press",
                target_entity: `button.${p}_start_horn_and_lights`,
              });
            }}
          >
            <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:15px;color:var(--kia-accent-orange)"></ha-icon>
            Horn
          </button>

          <button
            class="kia-btn kia-pill-btn active-sky"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.callCockpit("refresh_vehicle");
            }}
          >
            <ha-icon icon="mdi:refresh" style="--mdc-icon-size:15px"></ha-icon>
            Refresh
          </button>
        </div>
      </section>
    </div>
  `;
}

/** Studio 7: Live Configuration Studio (equal model pickers, no paint finish picker) */
export function renderConfigStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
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

  const models: Array<{ id: string; label: string }> = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" },
  ];

  return html`
    <div class="kia-studio">
      <!-- Vehicle Model Pickers (4 equal buttons, model names only) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE MODEL</span>
          <span class="kia-badge sky">${h.vehicleName}</span>
        </div>
        <div class="kia-grid-4">
          ${models.map(
            (m) => html`
              <button
                class="kia-btn kia-pill-btn ${h.vehicleName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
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

      <!-- Theme & Visual Overlays -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">APPEARANCE &amp; OVERLAYS</span>
          <span class="kia-badge">${theme.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3">
          ${(["Auto", "Light", "Dark"] as const).map(
            (mode) => html`
              <button
                class="kia-btn kia-pill-btn ${theme === mode ? "active-sky" : ""}"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "theme_mode", mode, `input_select.${p}_theme_mode`);
                }}
              >
                ${mode}
              </button>
            `,
          )}
        </div>

        <div class="kia-grid-3">
          ${(["Wallbox", "Tether", "Beacon"] as const).map(
            (st) => html`
              <button
                class="kia-btn kia-pill-btn ${animStyle === st ? "active-emerald" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "charge_animation_style", st, `input_select.${p}_charge_anim_style`);
                }}
              >
                ${st}
              </button>
            `,
          )}
        </div>

        <div class="kia-grid-2">
          ${(["Silhouette Pins", "Universal Pill"] as const).map(
            (cs) => html`
              <button
                class="kia-btn kia-pill-btn ${closureStyle === cs ? "active-sky" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "closure_indicator_style", cs, `input_select.${p}_closure_style`);
                }}
              >
                ${cs}
              </button>
            `,
          )}
        </div>
      </section>

      <!-- Charge Port Calibration -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">CHARGE PORT CALIBRATION</span>
          <button
            class="kia-btn kia-badge ${calibrate ? "amber" : ""}"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("switch", "calibrate_charge_port_crosshair", !calibrate, `input_boolean.${p}_calibrate_port`);
            }}
          >
            ${calibrate ? "Crosshair ON" : "Crosshair OFF"}
          </button>
        </div>

        <div class="kia-grid-2">
          ${(["Left", "Right"] as const).map(
            (side) => html`
              <button
                class="kia-btn kia-pill-btn ${portSide === side ? "active-sky" : ""}"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "charge_port_side", side, `input_select.${p}_port_side`);
                }}
              >
                ${side} Side
              </button>
            `,
          )}
        </div>

        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;">
            <span>Port X Offset</span>
            <span class="kia-num">${portX.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.4"
            .value=${String(portX)}
            @change=${(e: Event) => {
              const v = Number((e.target as HTMLInputElement).value);
              void h.setEntityValue("number", "charge_port_x_offset", v, `input_number.${p}_port_x`);
            }}
          />
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;margin-top:4px;">
            <span>Port Y Offset</span>
            <span class="kia-num">${portY.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.4"
            .value=${String(portY)}
            @change=${(e: Event) => {
              const v = Number((e.target as HTMLInputElement).value);
              void h.setEntityValue("number", "charge_port_y_offset", v, `input_number.${p}_port_y`);
            }}
          />
        </div>
      </section>

      <!-- Currency & Proactive Safety Alerts -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ALERTS &amp; CURRENCY</span>
          <button
            class="kia-btn kia-badge ${alertsOn ? "emerald" : ""}"
            @click=${() => {
              fireHaptic(host, "light");
              void h.setEntityValue("switch", "alerts", !alertsOn, `input_boolean.${p}_notifications`);
            }}
          >
            ${alertsOn ? "Alerts ON" : "Alerts OFF"}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
          ${(["$", "€", "£", "C$", "A$"] as const).map(
            (sym) => html`
              <button
                class="kia-btn kia-pill-btn ${currency === sym ? "active-sky" : ""}"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "currency", sym, `input_select.${p}_currency`);
                }}
              >
                ${sym}
              </button>
            `,
          )}
        </div>

        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;">
            <span>Low 12V Warning Threshold</span>
            <span class="kia-num">${low12v}%</span>
          </div>
          <input
            type="range"
            min="30"
            max="80"
            step="5"
            .value=${String(low12v)}
            @change=${(e: Event) => {
              const v = Number((e.target as HTMLInputElement).value);
              void h.setEntityValue("number", "low_12v_warning_threshold", v, `input_number.${p}_low_12v`);
            }}
          />
        </div>
      </section>
    </div>
  `;
}
