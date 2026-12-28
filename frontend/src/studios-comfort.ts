import { css, html, nothing, TemplateResult } from "lit";
import { bindPress, CockpitHelper, fireHaptic, formatHHMM } from "./types";

export const studioComfortStyles = css`
  @layer components {
    .temp-bar {
      display: grid;
      grid-template-columns: 1fr 38px 66px 38px;
      align-items: center;
      gap: 6px;
      padding: 10px 13px;
    }

    .temp-readout {
      text-align: center;
      font-size: 24px;
      font-weight: 900;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      line-height: 1;
    }

    .temp-step-circle {
      width: 38px;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
    }

    .seat-box {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 14px;
      padding: 8px 9px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }

    .seat-box.heat {
      background: color-mix(in srgb, var(--kia-accent-orange) 11%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-orange) 42%, transparent);
    }

    .seat-box.cool {
      background: color-mix(in srgb, var(--kia-accent-sky) 11%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-sky) 42%, transparent);
    }

    .seat-top-btn {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      width: 100%;
    }

    .seat-bars {
      display: flex;
      gap: 3px;
      margin-top: 4px;
    }

    .seat-bar {
      width: 10px;
      height: 3px;
      border-radius: 999px;
      background: var(--kia-border);
    }

    .seat-act {
      height: 32px;
      border-radius: 9px;
      font-size: 10.5px;
      font-weight: 800;
      background: var(--kia-pill-bg);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
    }

    .cta-row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 7px;
      margin-top: 2px;
    }

    .cta-start {
      height: 38px;
      padding: 0 12px;
      border-radius: 12px;
      font-size: 11.5px;
      font-weight: 800;
      color: var(--kia-accent-emerald);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--kia-accent-emerald) 18%, transparent),
        color-mix(in srgb, var(--kia-accent-sky) 15%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--kia-accent-emerald) 45%, transparent);
    }

    .cta-stop {
      height: 38px;
      padding: 0 14px;
      border-radius: 12px;
      font-size: 11.5px;
      font-weight: 800;
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 12%, transparent);
      border: 1px solid color-mix(in srgb, var(--kia-accent-danger) 38%, transparent);
    }

    .telem-pill {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 10px;
      padding: 6px 5px;
      text-align: center;
      min-width: 0;
    }

    .telem-lbl {
      font-size: 8.5px;
      font-weight: 800;
      color: var(--kia-text-muted);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .telem-val {
      font-size: 11px;
      font-weight: 900;
      margin-top: 2px;
      color: var(--kia-text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
`;

export function renderClimateStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const hvacOn = h.hvacOn;
  const targetT = h.targetTemp;
  const curCabin = h.currentCabinTemp;
  const pending = h.pendingAction;
  const hyb = h.hybridAvailable;
  const saveMode = h.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${p}_preset_save_mode`);

  const seatEntities = [
    { name: "Driver", sel: `select.${p}_seat_driver_with_climate`, live: `sensor.${p}_seat_driver` },
    { name: "Passenger", sel: `select.${p}_seat_passenger_with_climate`, live: `sensor.${p}_seat_passenger` },
    { name: "Rear Left", sel: `select.${p}_seat_left_rear_with_climate`, live: `sensor.${p}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${p}_seat_right_rear_with_climate`, live: `sensor.${p}_seat_right_rear` },
  ];

  const wheelSel = `select.${p}_steering_wheel_heat_with_climate`;
  const wheelVal = h.str(wheelSel, "Off");
  const fdEnt = `switch.${p}_front_defrost_with_climate`;
  const rdEnt = `switch.${p}_rear_defrost_with_climate`;
  const fdOn = h.isOn(fdEnt);
  const rdOn = h.isOn(rdEnt);

  const isSet = (v: string) => v !== "Off" && v !== "";
  const armedCount =
    seatEntities.filter((s) => isSet(h.str(s.sel, "Off"))).length +
    (isSet(wheelVal) ? 1 : 0) +
    (fdOn ? 1 : 0) +
    (rdOn ? 1 : 0);

  const winterPress = bindPress(
    host,
    () => void h.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void h.callCockpit("save_comfort_preset", { preset: "winter" }),
  );
  const summerPress = bindPress(
    host,
    () => void h.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void h.callCockpit("save_comfort_preset", { preset: "summer" }),
  );

  // Match current seats/temp/wheel/defrosts against saved Winter / Summer presets (1:1 v3.1)
  const hybEid = h.cockpitEntity(
    "binary_sensor",
    "hybrid_comfort_available",
    `binary_sensor.${p}_hybrid_comfort_available`,
  );
  const hybAttrs = (hybEid ? h.raw(hybEid)?.attributes : undefined) || {};
  const matchesPreset = (
    raw: unknown,
    fallback: { t: number; d: string; p: string; lr: string; rr: string; w: string; fd: number; rd: number },
  ): boolean => {
    const cfg = { ...fallback, ...(raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}) };
    return (
      targetT === Number(cfg.t) &&
      h.str(seatEntities[0].sel, "Off") === String(cfg.d) &&
      h.str(seatEntities[1].sel, "Off") === String(cfg.p) &&
      h.str(seatEntities[2].sel, "Off") === String(cfg.lr) &&
      h.str(seatEntities[3].sel, "Off") === String(cfg.rr) &&
      wheelVal === String(cfg.w) &&
      (fdOn ? 1 : 0) === Number(cfg.fd) &&
      (rdOn ? 1 : 0) === Number(cfg.rd)
    );
  };
  const winterMatch = matchesPreset(hybAttrs.preset_winter, {
    t: h.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1,
  });
  const summerMatch = matchesPreset(hybAttrs.preset_summer, {
    t: h.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0,
  });

  const subTemp = hvacOn
    ? Number.isFinite(curCabin)
      ? `HVAC Active · Cabin ${Math.round(curCabin)}${h.tempUnit}`
      : "HVAC Running"
    : Number.isFinite(curCabin)
      ? `Standby · Cabin ${Math.round(curCabin)}${h.tempUnit}`
      : "Target Setpoint";

  const hdrBadge = saveMode
    ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" }
    : hvacOn
      ? { cls: "emerald", text: armedCount > 0 ? `ACTIVE · ${armedCount} ARMED` : "CLIMATE ACTIVE" }
      : armedCount > 0
        ? { cls: "orange", text: `${armedCount} ARMED` }
        : { cls: "sky", text: "HYBRID READY" };

  const defrostLive =
    h.isOn(`binary_sensor.${p}_defrost`) || h.isOn(`binary_sensor.${p}_defroster`);
  const wheelLive =
    h.isOn(`binary_sensor.${p}_steering_wheel_heater`) ||
    h.isOn(`binary_sensor.${p}_steering_wheel_heater_2`);

  return html`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${hvacOn ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${subTemp}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
            fireHaptic(host, "light");
            void h.callCockpit("step_target_temp", { delta: -1 });
          }}
        >
          <ha-icon icon="mdi:minus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
        <div class="temp-readout">
          ${targetT}<span style="font-size:13px;font-weight:800;color:var(--kia-text-secondary)">${h.tempUnit}</span>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Increase cabin temperature"
          @click=${() => {
            fireHaptic(host, "light");
            void h.callCockpit("step_target_temp", { delta: 1 });
          }}
        >
          <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
      </section>

      <!-- Hybrid Cabin Seats & Comfort Presets -->
      ${hyb
        ? html`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                <span class="kia-badge ${hdrBadge.cls}">${hdrBadge.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${saveMode || winterMatch ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${winterPress.onPointerDown}
                  @pointermove=${winterPress.onPointerMove}
                  @pointerup=${winterPress.onPointerUp}
                  @pointercancel=${winterPress.onPointerCancel}
                  @contextmenu=${winterPress.onContextMenu}
                >
                  <ha-icon
                    icon=${saveMode ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${saveMode || summerMatch ? "active-sky" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${summerPress.onPointerDown}
                  @pointermove=${summerPress.onPointerMove}
                  @pointerup=${summerPress.onPointerUp}
                  @pointercancel=${summerPress.onPointerCancel}
                  @contextmenu=${summerPress.onContextMenu}
                >
                  <ha-icon
                    icon=${saveMode ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-sky)"
                  ></ha-icon>
                  Summer
                </button>

                <button
                  class="kia-btn kia-pill-btn ${saveMode ? "active-amber" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.setEntityValue(
                      "switch",
                      "climate_preset_save_mode",
                      !saveMode,
                      `input_boolean.${p}_preset_save_mode`,
                    );
                  }}
                >
                  <ha-icon
                    icon=${saveMode ? "mdi:close" : "mdi:content-save-edit-outline"}
                    style="--mdc-icon-size:13px;color:${saveMode ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                  ${saveMode ? "Cancel" : "Save"}
                </button>

                <button
                  class="kia-btn kia-pill-btn"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.callCockpit("apply_comfort_preset", { preset: "clear" });
                  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${seatEntities.map((s) => {
                  const val = h.str(s.sel, "Off");
                  const liveVal = h.str(s.live, "Off");
                  const liveOn = isSet(liveVal);
                  const isHeat = val.includes("Heat");
                  const isCool = val.includes("Cool");
                  const lvl = val.startsWith("High")
                    ? 3
                    : val.startsWith("Medium")
                      ? 2
                      : val.startsWith("Low")
                        ? 1
                        : 0;
                  const lbl =
                    lvl === 0
                      ? "OFF"
                      : `${lvl === 3 ? "HI" : lvl === 2 ? "MED" : "LO"} ${isHeat ? "HEAT" : "COOL"}`;
                  const col = isHeat
                    ? "var(--kia-accent-orange)"
                    : isCool
                      ? "var(--kia-accent-sky)"
                      : "var(--kia-text-muted)";

                  return html`
                    <div class="seat-box ${isHeat ? "heat" : isCool ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${s.name} off"
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "off" });
                        }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${liveOn
                              ? html`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>`
                              : nothing}
                            ${s.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
                              (i) =>
                                html`<span class="seat-bar" style="background:${i <= lvl ? col : "var(--kia-border)"}"></span>`,
                            )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${col};white-space:nowrap;">${lbl}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${isCool ? "active-sky" : ""}"
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "cool" });
                          }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${isHeat ? "active-orange" : ""}"
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "heat" });
                          }}
                        >
                          <ha-icon icon="mdi:fire" style="--mdc-icon-size:13px"></ha-icon>
                          Heat
                        </button>
                      </div>
                    </div>
                  `;
                })}
              </div>

              <!-- 3-col Aux Comfort Row: Steering Wheel + Front/Rear Defrost -->
              <div class="kia-grid-3" style="gap:6px;">
                <button
                  class="kia-btn kia-pill-btn ${isSet(wheelVal) ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.callCockpit("cycle_steering_heat");
                  }}
                >
                  <ha-icon icon="mdi:steering" style="--mdc-icon-size:14px"></ha-icon>
                  Wheel: ${wheelVal}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${fdOn ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.hass.callService("switch", fdOn ? "turn_off" : "turn_on", { entity_id: fdEnt });
                  }}
                >
                  <ha-icon icon="mdi:car-defrost-front" style="--mdc-icon-size:14px"></ha-icon>
                  Front ${fdOn ? "On" : "Off"}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${rdOn ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.hass.callService("switch", rdOn ? "turn_off" : "turn_on", { entity_id: rdEnt });
                  }}
                >
                  <ha-icon icon="mdi:car-defrost-rear" style="--mdc-icon-size:14px"></ha-icon>
                  Rear ${rdOn ? "On" : "Off"}
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("hybrid_climate_start");
                  }}
                >
                  <ha-icon
                    icon=${pending.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${pending.startsWith("Starting Climate")
                    ? pending
                    : hvacOn
                      ? armedCount > 0
                        ? `Apply ${targetT}${h.tempUnit} · ${armedCount} Preset${armedCount === 1 ? "" : "s"}`
                        : `Apply ${targetT}${h.tempUnit} Climate`
                      : armedCount > 0
                        ? `Start ${targetT}${h.tempUnit} · ${armedCount} Preset${armedCount === 1 ? "" : "s"}`
                        : `Start Cabin ${targetT}${h.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("hybrid_climate_stop");
                  }}
                >
                  <ha-icon
                    icon=${pending.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${pending.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                </button>
              </div>
            </section>
          `
        : html`
            <section class="kia-card">
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("hybrid_climate_start");
                  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${targetT}${h.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("hybrid_climate_stop");
                  }}
                >
                  <ha-icon icon="mdi:stop-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Stop
                </button>
              </div>
            </section>
          `}

      <!-- 4x2 (8-pill) Balanced Live Cabin Telemetry -->
      <section class="kia-card">
        <div class="kia-card-hdr" style="margin-bottom:8px;">
          <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
          <span class="kia-badge ${hvacOn ? "emerald" : ""}">${hvacOn ? "RUNNING" : "STANDBY"}</span>
        </div>
        <div class="kia-grid-4">
          <div class="telem-pill">
            <div class="telem-lbl">Cabin</div>
            <div class="telem-val">${Number.isFinite(curCabin) ? `${Math.round(curCabin)}${h.tempUnit}` : "—"}</div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">HVAC</div>
            <div class="telem-val" style="color:${hvacOn ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}">
              ${hvacOn ? "Active" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Defrost</div>
            <div class="telem-val" style="color:${defrostLive ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${defrostLive ? "On" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Wheel</div>
            <div class="telem-val" style="color:${wheelLive ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${wheelLive ? "Warm" : "Off"}
            </div>
          </div>
          ${seatEntities.map((s) => {
            const v = h.str(s.live, "Off");
            const active = isSet(v);
            return html`
              <div class="telem-pill">
                <div class="telem-lbl">${s.name.replace("Rear ", "R ")}</div>
                <div
                  class="telem-val"
                  style="color:${v.includes("Heat") ? "var(--kia-accent-orange)" : v.includes("Cool") ? "var(--kia-accent-sky)" : active ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                >
                  ${v}
                </div>
              </div>
            `;
          })}
        </div>
      </section>
    </div>
  `;
}

export function renderChargingStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const charging = h.charging;
  const plugged = h.pluggedIn;
  const vehKw = h.num(`sensor.${p}_ev_charging_power`, 0);
  const evseKw = h.cockpitNum("sensor", "evse_power", 0, `sensor.${p}_evse_power`);
  const liveKw = charging ? Math.max(vehKw, evseKw) : evseKw;
  const acLim = Math.round(h.num(`number.${p}_ac_charging_limit`, 80));
  const dcLim = Math.round(h.num(`number.${p}_dc_charging_limit`, 80));
  const eToLim = h.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${p}_energy_to_limit`);
  const cToLim = h.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${p}_cost_to_limit`);

  const acCur = h.cockpitStr("select", "ac_charging_current", "100%", `input_select.${p}_ac_current_level`);
  const touMode = h.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${p}_off_peak_mode`);
  const touStart = formatHHMM(
    h.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${p}_off_peak_start`),
    "00:00",
  );
  const touEnd = formatHHMM(
    h.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${p}_off_peak_end`),
    "06:00",
  );

  const setLimit = (ent: string, val: number) => {
    fireHaptic(host, "light");
    const clamped = Math.max(50, Math.min(100, val));
    void h.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: ent,
      action_data: { value: clamped },
    });
  };

  return html`
    <div class="kia-studio">
      <!-- Charging Status & Start/Stop Control -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; CHARGING</span>
          <span class="kia-badge ${charging ? "emerald" : plugged ? "sky" : ""}">
            ${charging ? `${liveKw.toFixed(1)} kW LIVE` : plugged ? "PLUGGED IN" : "UNPLUGGED"}
          </span>
        </div>

        <div class="kia-grid-2" style="margin-bottom:9px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">TO ACTIVE CAP</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">+${eToLim.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">Est. ${h.currency}${cToLim.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">LIVE POWER</div>
            <div class="kia-tile-val" style="color:${charging ? "var(--kia-accent-emerald)" : "var(--kia-text-primary)"}">
              ${liveKw.toFixed(1)} kW
            </div>
            <div class="kia-tile-sub">${charging ? "Active Delivery" : plugged ? "Standby" : "Disconnected"}</div>
          </div>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${charging ? "active-emerald" : ""}"
            @click=${() => {
              fireHaptic(host, "medium");
              void h.callCockpit("safe_action", {
                target_action: charging ? "switch.turn_off" : "switch.turn_on",
                target_entity: `switch.${p}_ev_charging`,
              });
            }}
          >
            <ha-icon icon=${charging ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"} style="--mdc-icon-size:15px"></ha-icon>
            ${charging ? "Stop Charging" : "Start Charging"}
          </button>

          <div class="kia-grid-2" style="gap:6px;">
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
                fireHaptic(host, "light");
                void h.callCockpit("charge_port_action", { action_type: "open" });
              }}
            >
              Open Port
            </button>
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
                fireHaptic(host, "light");
                void h.callCockpit("charge_port_action", { action_type: "close" });
              }}
            >
              Close Port
            </button>
          </div>
        </div>
      </section>

      <!-- AC & DC Charge Limits -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">CHARGE CAPS (AC / DC)</span>
          <div style="display:flex;gap:5px;">
            <button
              class="kia-btn kia-badge sky"
              @click=${() => setLimit(`number.${p}_ac_charging_limit`, 80)}
            >
              AC 80%
            </button>
            <button
              class="kia-btn kia-badge emerald"
              @click=${() => setLimit(`number.${p}_ac_charging_limit`, 100)}
            >
              AC 100%
            </button>
          </div>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">AC HOME LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => setLimit(`number.${p}_ac_charging_limit`, acLim - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${acLim}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => setLimit(`number.${p}_ac_charging_limit`, acLim + 10)}>
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">DC FAST LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => setLimit(`number.${p}_dc_charging_limit`, dcLim - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${dcLim}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => setLimit(`number.${p}_dc_charging_limit`, dcLim + 10)}>
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- AC Charging Current Throttle -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">AC CHARGING CURRENT</span>
          <span class="kia-badge sky">${acCur}</span>
        </div>
        <div class="kia-grid-3">
          ${(["100%", "90%", "60%"] as const).map(
            (lvl) => html`
              <button
                class="kia-btn kia-pill-btn ${acCur === lvl ? "active-sky" : ""}"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("set_charge_current", { level: lvl });
                }}
              >
                ${lvl}
              </button>
            `,
          )}
        </div>
      </section>

      <!-- Off-Peak TOU Charging Schedule -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
          <span class="kia-badge ${touMode !== "Off" ? "emerald" : ""}">${touMode.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3">
          ${(["Off", "Off-Peak Only", "Prefer Off-Peak"] as const).map(
            (m) => html`
              <button
                class="kia-btn kia-pill-btn ${touMode === m ? "active-emerald" : ""}"
                style="font-size:10px;padding:0 6px;"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.setEntityValue("select", "off_peak_charging_mode", m, `input_select.${p}_off_peak_mode`);
                }}
              >
                ${m === "Prefer Off-Peak" ? "Prefer TOU" : m}
              </button>
            `,
          )}
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:8px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">START WINDOW</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${touStart}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:8px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">END WINDOW</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
                }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${touEnd}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
                  fireHaptic(host, "light");
                  void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
                }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <button
          class="kia-btn cta-start"
          style="width:100%;"
          @click=${() => {
            fireHaptic(host, "medium");
            void h.callCockpit("apply_off_peak_schedule", { mode: touMode });
          }}
        >
          <ha-icon icon="mdi:calendar-check-outline" style="--mdc-icon-size:16px"></ha-icon>
          Apply Off-Peak Schedule to Vehicle
        </button>
      </section>
    </div>
  `;
}
