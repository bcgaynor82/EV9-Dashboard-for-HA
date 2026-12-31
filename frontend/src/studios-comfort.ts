import { css, html, nothing, TemplateResult } from "lit";
import {
  bindPress,
  CockpitHelper,
  fireHaptic,
  formatTime12h,
  getOptimisticNumber,
  handleTablistKeydown,
  requestConfirm,
  setOptimisticNumber,
  showToast,
} from "./types";

export const studioComfortStyles = css`
  @layer components {
    .temp-bar {
      display: grid;
      grid-template-columns: 1fr 42px 72px 42px;
      align-items: center;
      gap: 7px;
      padding: 14px 16px;
    }

    .temp-readout {
      text-align: center;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      line-height: 1;
    }

    .temp-step-circle {
      width: 42px;
      height: 42px;
      border-radius: 999px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
    }

    .seat-box {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 14px;
      padding: 10px 11px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      min-width: 0;
    }

    .seat-box.heat {
      background: color-mix(in srgb, var(--kia-accent-orange) 13%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-orange) 45%, transparent);
    }

    .seat-box.cool {
      background: color-mix(in srgb, var(--kia-accent-sky) 13%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-sky) 45%, transparent);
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
      height: 36px;
      border-radius: 9px;
      font-size: 11px;
      font-weight: 700;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
    }

    .aux-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 10px 6px;
      border-radius: 12px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-primary);
      width: 100%;
    }

    .aux-tile.active-orange {
      background: color-mix(in srgb, var(--kia-accent-orange) 15%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-orange) 48%, transparent);
    }

    .aux-tile.active-sky {
      background: color-mix(in srgb, var(--kia-accent-sky) 15%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-sky) 48%, transparent);
    }

    .aux-tile.active-amber {
      background: color-mix(in srgb, var(--kia-accent-amber) 15%, var(--kia-inset-alt));
      border-color: color-mix(in srgb, var(--kia-accent-amber) 48%, transparent);
    }

    .aux-lbl {
      font-size: 10.5px;
      font-weight: 700;
      color: var(--kia-text-primary);
      line-height: 1;
    }

    .aux-st {
      font-size: 10px;
      font-weight: 800;
      line-height: 1;
    }

    .cta-row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 8px;
      margin-top: 2px;
    }

    .cta-start {
      height: 42px;
      padding: 0 14px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 700;
      color: var(--kia-accent-emerald);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--kia-accent-emerald) 18%, transparent),
        color-mix(in srgb, var(--kia-accent-sky) 15%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--kia-accent-emerald) 45%, transparent);
    }

    .cta-stop {
      height: 42px;
      padding: 0 16px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
    }

    .cta-stop.active {
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 42%, transparent);
    }

    .telem-row-cell {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 10px 9px;
      min-width: 0;
    }

    .telem-row-left {
      display: flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
      font-size: 11px;
      font-weight: 600;
      color: var(--kia-text-primary);
    }

    .telem-row-left span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .telem-row-val {
      font-size: 10px;
      font-weight: 800;
      flex-shrink: 0;
    }

    .kia-phone-only {
      display: block;
    }
    .kia-tablet-only {
      display: none;
    }

    /* Charging Studio controls + Live Charge Progress bar */
    .chg-prog-track {
      position: relative;
      height: 9px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      overflow: hidden;
      margin-bottom: 12px;
    }

    .chg-prog-cap {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, transparent);
      border-right: 2px solid var(--kia-accent-sky);
    }

    .chg-prog-fill {
      position: relative;
      height: 100%;
      border-radius: 999px;
      transition: width 0.35s ease;
    }

    .cap-grid-6 {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 6px;
    }

    .cap-btn {
      height: 38px;
      border-radius: 11px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
      font-size: 11.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      padding: 0;
      width: 100%;
    }

    .cap-btn.active-emerald {
      background: color-mix(in srgb, var(--kia-accent-emerald) 18%, transparent);
      border: 1.5px solid var(--kia-accent-emerald);
      color: var(--kia-text-primary);
    }

    .cap-btn.active-sky {
      background: color-mix(in srgb, var(--kia-accent-sky) 18%, transparent);
      border: 1.5px solid var(--kia-accent-sky);
      color: var(--kia-text-primary);
    }

    .cap-btn.active-amber {
      background: color-mix(in srgb, var(--kia-accent-amber) 18%, transparent);
      border: 1.5px solid var(--kia-accent-amber);
      color: var(--kia-text-primary);
    }

    .tou-win-box {
      display: grid;
      grid-template-columns: 30px 1fr 30px;
      align-items: center;
      gap: 4px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 7px 8px;
    }

    .tou-step-btn {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
    }

    .tou-apply-btn {
      width: 100%;
      height: 40px;
      border-radius: 12px;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--kia-text-primary);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--kia-accent-sky) 18%, transparent),
        color-mix(in srgb, var(--kia-accent-emerald) 14%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
    }

    .oneshot-sub {
      font-size: 11px;
      font-weight: 600;
      margin-top: 2px;
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }

  @layer responsive {
    @container (min-width: 840px) {
      .kia-phone-only {
        display: none;
      }
      .kia-tablet-only {
        display: block;
      }
    }
  }
`;

type ClimateTab = "controls" | "telemetry";
const climateTabMap = new WeakMap<EventTarget, ClimateTab>();

export function renderClimateStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const hvacOn = h.hvacOn;
  const targetT = Math.round(getOptimisticNumber(host, `temp:${p}`, h.targetTemp));
  const curCabin = h.currentCabinTemp;
  const outdoorT = h.outdoorTemp;
  const pending = h.pendingAction;
  const hybInstalled = h.hybridInstalled;
  const hybOnline = h.hybridAvailable;
  const saveMode = h.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${p}_preset_save_mode`);
  const activeTab: ClimateTab = climateTabMap.get(host) || "controls";
  const setTab = (t: ClimateTab) => {
    fireHaptic(host, "light");
    climateTabMap.set(host, t);
    (host as { requestUpdate?: () => void }).requestUpdate?.();
  };

  const stepTemp = (delta: number) => {
    fireHaptic(host, "light");
    const lo = h.isFahrenheit ? 62 : 17;
    const hi = h.isFahrenheit ? 82 : 27;
    const nxt = Math.max(lo, Math.min(hi, targetT + delta));
    setOptimisticNumber(host, `temp:${p}`, nxt);
    void h.callCockpit("step_target_temp", { delta });
  };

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
    () => {
      void h.callCockpit("save_comfort_preset", { preset: "winter" });
      showToast(host, "Saved Winter comfort preset", "success");
    },
  );
  const summerPress = bindPress(
    host,
    () => void h.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => {
      void h.callCockpit("save_comfort_preset", { preset: "summer" });
      showToast(host, "Saved Summer comfort preset", "success");
    },
  );

  const hybAttrs = h.cockpitMeta;
  const matchesPreset = (
    raw: unknown,
    fallback: { t: number; d: string; p: string; lr: string; rr: string; w: string; fd: number; rd: number },
  ): boolean => {
    const cfg = { ...fallback, ...(raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}) };
    const rawT = Number(cfg.t);
    const normT =
      !Number.isFinite(rawT) || (!h.isFahrenheit && rawT > 45) || (h.isFahrenheit && rawT < 45)
        ? fallback.t
        : Math.round(rawT);
    return (
      targetT === normT &&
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
    : !hybOnline
      ? { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }
      : hvacOn
        ? { cls: "emerald", text: armedCount > 0 ? `ACTIVE · ${armedCount} ARMED` : "CLIMATE ACTIVE" }
        : armedCount > 0
          ? { cls: "orange", text: `${armedCount} ARMED` }
          : { cls: "sky", text: "HYBRID READY" };

  // Reusable Aux Comfort Grid (inline on phone Controls tab; balanced in Col 2 on tablet)
  const auxComfortRow = html`
    <div class="kia-grid-3" style="gap:8px;">
      <button
        type="button"
        class="kia-btn aux-tile ${isSet(wheelVal) ? "active-orange" : ""}"
        aria-pressed=${isSet(wheelVal)}
        @click=${() => {
          fireHaptic(host, "light");
          void h.callCockpit("cycle_steering_heat");
        }}
      >
        <ha-icon
          icon="mdi:steering"
          style="--mdc-icon-size:18px;color:${isSet(wheelVal) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Wheel</span>
        <span class="aux-st" style="color:${isSet(wheelVal) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
          ${isSet(wheelVal) ? wheelVal.toUpperCase() : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${fdOn ? "active-sky" : ""}"
        aria-pressed=${fdOn}
        @click=${() => {
          fireHaptic(host, "light");
          void h.hass.callService("switch", fdOn ? "turn_off" : "turn_on", { entity_id: fdEnt });
        }}
      >
        <ha-icon
          icon="mdi:car-defrost-front"
          style="--mdc-icon-size:18px;color:${fdOn ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Front</span>
        <span class="aux-st" style="color:${fdOn ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
          ${fdOn ? "ON" : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${rdOn ? "active-amber" : ""}"
        aria-pressed=${rdOn}
        @click=${() => {
          fireHaptic(host, "light");
          void h.hass.callService("switch", rdOn ? "turn_off" : "turn_on", { entity_id: rdEnt });
        }}
      >
        <ha-icon
          icon="mdi:car-defrost-rear"
          style="--mdc-icon-size:18px;color:${rdOn ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Rear+Mir</span>
        <span class="aux-st" style="color:${rdOn ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
          ${rdOn ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  `;

  // Live Cabin Telemetry 2-column rows (auto-hides missing trim sensors)
  const telemRows: Array<{ lbl: string; val: string; icon: string; col: string; active: boolean }> = [];
  if (h.has(`switch.${p}_climate`) || h.has(`binary_sensor.${p}_hvac`)) {
    telemRows.push({
      lbl: "Cabin HVAC",
      val: hvacOn ? "ON" : "OFF",
      icon: "mdi:fan",
      col: hvacOn ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: hvacOn,
    });
  }
  if (h.has(`binary_sensor.${p}_air_conditioner`)) {
    const a = h.isOn(`binary_sensor.${p}_air_conditioner`);
    telemRows.push({
      lbl: "A/C Comp.",
      val: a ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: a ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  if (h.has(`binary_sensor.${p}_ev_battery_precondition`)) {
    const a = h.isOn(`binary_sensor.${p}_ev_battery_precondition`);
    telemRows.push({
      lbl: "Battery Precond",
      val: a ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: a ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  if (h.has(`binary_sensor.${p}_defrost`) || h.has(`binary_sensor.${p}_defroster`)) {
    const a = h.isOn(`binary_sensor.${p}_defrost`) || h.isOn(`binary_sensor.${p}_defroster`);
    telemRows.push({
      lbl: "Front Defrost",
      val: a ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: a ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  if (h.has(`binary_sensor.${p}_back_window_heater`) || h.has(`binary_sensor.${p}_rear_window_heater`)) {
    const a = h.isOn(`binary_sensor.${p}_back_window_heater`) || h.isOn(`binary_sensor.${p}_rear_window_heater`);
    telemRows.push({
      lbl: "Rear Defrost",
      val: a ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: a ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  if (h.has(`binary_sensor.${p}_side_mirror_heater`)) {
    const a = h.isOn(`binary_sensor.${p}_side_mirror_heater`);
    telemRows.push({
      lbl: "Side Mirrors",
      val: a ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: a ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  if (h.has(`binary_sensor.${p}_steering_wheel_heater`) || h.has(`binary_sensor.${p}_steering_wheel_heater_2`)) {
    const a =
      h.isOn(`binary_sensor.${p}_steering_wheel_heater`) ||
      h.isOn(`binary_sensor.${p}_steering_wheel_heater_2`);
    telemRows.push({
      lbl: "Wheel Heater",
      val: a ? "ON" : "OFF",
      icon: "mdi:steering",
      col: a ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: a,
    });
  }
  const liveSeatEnts = seatEntities.filter((s) => h.has(s.live));
  if (liveSeatEnts.length > 0) {
    const activeSeats = liveSeatEnts.map((s) => h.str(s.live, "Off")).filter(isSet);
    const hasHeat = activeSeats.some((v) => v.includes("Heat"));
    telemRows.push({
      lbl: "Seat Climate",
      val: activeSeats.length > 0 ? `${activeSeats.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col:
        activeSeats.length > 0
          ? hasHeat
            ? "var(--kia-accent-orange)"
            : "var(--kia-accent-sky)"
          : "var(--kia-text-muted)",
      active: activeSeats.length > 0,
    });
  }
  const activeTelemCount = telemRows.filter((r) => r.active).length;

  return html`
    <div class="kia-studio">
      <!-- 2-Tab Switcher on Phone (hidden on >= 840px tablet where both columns show side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Climate sections"
        @keydown=${handleTablistKeydown}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "controls" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "controls"}
          @click=${() => setTab("controls")}
        >
          Controls
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${activeTab === "telemetry" ? "active" : ""}"
          role="tab"
          aria-selected=${activeTab === "telemetry"}
          @click=${() => setTab("telemetry")}
        >
          Telemetry
          ${activeTelemCount > 0 ? html`<span class="kia-tab-count">${activeTelemCount}</span>` : nothing}
        </button>
      </div>

      <!-- Column 1: Cabin Temperature & Seats / Presets Controls -->
      <div class="kia-studio-col kia-tablet-reveal ${activeTab !== "controls" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card temp-bar">
          <div style="min-width:0;line-height:1.2;">
            <div class="kia-eyebrow">CABIN TEMPERATURE</div>
            <div
              style="font-size:11.5px;font-weight:600;margin-top:3px;color:${hvacOn ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${subTemp}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn temp-step-circle"
            aria-label="Decrease cabin temperature"
            @click=${() => stepTemp(-1)}
          >
            <ha-icon icon="mdi:minus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
          <div class="temp-readout">
            ${targetT}<span style="font-size:13px;font-weight:700;color:var(--kia-text-secondary)">${h.tempUnit}</span>
          </div>
          <button
            type="button"
            class="kia-btn temp-step-circle"
            aria-label="Increase cabin temperature"
            @click=${() => stepTemp(1)}
          >
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
        </section>

        <!-- Hybrid Cabin Seats & Comfort Presets -->
        ${hybInstalled
          ? html`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">CABIN SEATS &amp; PRESETS</span>
                  <span class="kia-badge ${hdrBadge.cls}">${hdrBadge.text}</span>
                </div>

                <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
                <div class="kia-grid-4" style="gap:7px;">
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${saveMode || winterMatch ? "active-orange" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${winterPress.onClick}
                    @pointerdown=${winterPress.onPointerDown}
                    @pointermove=${winterPress.onPointerMove}
                    @pointerup=${winterPress.onPointerUp}
                    @pointercancel=${winterPress.onPointerCancel}
                    @contextmenu=${winterPress.onContextMenu}
                  >
                    <ha-icon
                      icon=${saveMode ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-orange)"
                    ></ha-icon>
                    Winter
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${saveMode || summerMatch ? "active-sky" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${summerPress.onClick}
                    @pointerdown=${summerPress.onPointerDown}
                    @pointermove=${summerPress.onPointerMove}
                    @pointerup=${summerPress.onPointerUp}
                    @pointercancel=${summerPress.onPointerCancel}
                    @contextmenu=${summerPress.onContextMenu}
                  >
                    <ha-icon
                      icon=${saveMode ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"
                    ></ha-icon>
                    Summer
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${saveMode ? "active-amber" : ""}"
                    aria-pressed=${saveMode}
                    style="height:38px;font-size:10.5px;padding:0 4px;"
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
                      style="--mdc-icon-size:14px;color:${saveMode ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                    ></ha-icon>
                    ${saveMode ? "Cancel" : "Save"}
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
                      fireHaptic(host, "light");
                      void h.callCockpit("apply_comfort_preset", { preset: "clear" });
                    }}
                  >
                    <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:14px"></ha-icon>
                    Clear
                  </button>
                </div>

                <!-- 2x2 Seat Grid -->
                <div class="kia-grid-2" style="gap:9px;">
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
                          type="button"
                          class="kia-btn seat-top-btn"
                          title="Tap to turn ${s.name} off"
                          @click=${() => {
                            fireHaptic(host, "light");
                            void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "off" });
                          }}
                        >
                          <div>
                            <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;">
                              ${liveOn
                                ? html`<span style="width:5.5px;height:5.5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>`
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
                          <span style="font-size:10px;font-weight:800;color:${col};white-space:nowrap;">${lbl}</span>
                        </button>

                        <div class="kia-grid-2" style="gap:6px;">
                          <button
                            type="button"
                            class="kia-btn seat-act ${isCool ? "active-sky" : ""}"
                            aria-pressed=${isCool}
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "cool" });
                            }}
                          >
                            <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:14px;color:${isCool ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Cool
                          </button>
                          <button
                            type="button"
                            class="kia-btn seat-act ${isHeat ? "active-orange" : ""}"
                            aria-pressed=${isHeat}
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("cycle_seat_climate", { seat_entity: s.sel, mode: "heat" });
                            }}
                          >
                            <ha-icon icon="mdi:fire" style="--mdc-icon-size:14px;color:${isHeat ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Heat
                          </button>
                        </div>
                      </div>
                    `;
                  })}
                </div>

                <!-- Phone-only inline Aux Comfort row (moved to Col 2 on tablet for balanced 50/50 split) -->
                <div class="kia-phone-only">${auxComfortRow}</div>

                <!-- Start / Apply & Stop CTA Row -->
                <div class="cta-row">
                  <button
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("hybrid_climate_start");
                      showToast(host, `Applying ${targetT}${h.tempUnit} cabin climate…`, "info");
                    }}
                  >
                    <ha-icon
                      icon=${pending.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                      style="--mdc-icon-size:18px"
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
                    type="button"
                    class="kia-btn cta-stop ${hvacOn || pending.startsWith("Stopping Climate") ? "active" : ""}"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("hybrid_climate_stop");
                    }}
                  >
                    <ha-icon
                      icon=${pending.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                      style="--mdc-icon-size:18px"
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
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("hybrid_climate_start");
                    }}
                  >
                    <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:18px"></ha-icon>
                    Start Cabin ${targetT}${h.tempUnit}
                  </button>
                  <button
                    type="button"
                    class="kia-btn cta-stop ${hvacOn ? "active" : ""}"
                    @click=${() => {
                      fireHaptic(host, "medium");
                      void h.callCockpit("hybrid_climate_stop");
                    }}
                  >
                    <ha-icon icon="mdi:stop-circle-outline" style="--mdc-icon-size:18px"></ha-icon>
                    Stop
                  </button>
                </div>
              </section>
            `}
      </div>

      <!-- Column 2: Tablet Aux Comfort + Ambient Conditions (no duplicate Setpoint) + Live Cabin Telemetry -->
      <div class="kia-studio-col kia-tablet-reveal ${activeTab !== "telemetry" ? "kia-tab-panel-hidden" : ""}">
        ${hybInstalled
          ? html`
              <section class="kia-card kia-tablet-only">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">WHEEL &amp; DEFROST PRESETS</span>
                  <span class="kia-badge ${fdOn || rdOn || isSet(wheelVal) ? "orange" : ""}">
                    ${fdOn || rdOn || isSet(wheelVal) ? "ARMED" : "STANDBY"}
                  </span>
                </div>
                ${auxComfortRow}
              </section>
            `
          : nothing}

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">AMBIENT CONDITIONS</span>
            <span class="kia-badge ${hvacOn ? "emerald" : ""}">${hvacOn ? "RUNNING" : "STANDBY"}</span>
          </div>
          <div class="kia-grid-2" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">CABIN</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(curCabin) ? `${Math.round(curCabin)}${h.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Interior Sensor</div>
            </div>
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">OUTSIDE</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(outdoorT) ? `${Math.round(outdoorT)}${h.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Weather Ambient</div>
            </div>
          </div>
        </section>

        ${telemRows.length > 0
          ? html`
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                  <span class="kia-badge ${activeTelemCount > 0 ? "emerald" : ""}">
                    ${activeTelemCount > 0 ? `${activeTelemCount} ACTIVE` : "ALL OFF"}
                  </span>
                </div>
                <div class="kia-grid-2" style="gap:9px;">
                  ${telemRows.map(
                    (r) => html`
                      <div
                        class="telem-row-cell"
                        style=${r.active ? `border-color:color-mix(in srgb,${r.col} 38%,transparent)` : ""}
                      >
                        <div class="telem-row-left">
                          <ha-icon
                            icon=${r.icon}
                            style="--mdc-icon-size:15px;color:${r.active ? r.col : "var(--kia-text-secondary)"}"
                          ></ha-icon>
                          <span>${r.lbl}</span>
                        </div>
                        <span class="telem-row-val" style="color:${r.col}">${r.val}</span>
                      </div>
                    `,
                  )}
                </div>
              </section>
            `
          : nothing}
      </div>
    </div>
  `;
}

/** Studio 2: Energy & Charging Studio (Limits + Local Smart Charging + V2L Floor + Regional Port/Current) */
export function renderChargingStudio(host: EventTarget, h: CockpitHelper): TemplateResult {
  const p = h.prefix;
  const charging = h.charging;
  const plugged = h.pluggedIn;
  const soc = Math.min(100, Math.max(0, Math.round(h.num(`sensor.${p}_ev_battery_level`, 0))));
  const liveKw = h.num(`sensor.${p}_ev_charging_power`, 0);
  const isDc = charging && liveKw > 25;
  const liveAcLim = Math.round(h.num(`number.${p}_ac_charging_limit`, 80));
  const liveDcLim = Math.round(h.num(`number.${p}_dc_charging_limit`, 80));
  const acLim = Math.round(getOptimisticNumber(host, `lim:ac:${p}`, liveAcLim));
  const dcLim = Math.round(getOptimisticNumber(host, `lim:dc:${p}`, liveDcLim));
  const targetCap = isDc ? dcLim : acLim;
  const battKwh = Math.max(20, h.batteryKwh);
  const homeRate = Math.max(0, h.electricityRate);
  const dcRate = Math.max(0, h.dcRate);
  const fallbackE = soc > 0 && soc < targetCap ? ((targetCap - soc) / 100) * battKwh : 0;
  const rawE = h.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${p}_energy_to_limit`);
  const eToLim = Math.max(0, Number.isFinite(rawE) ? rawE : fallbackE);
  const rawC = h.cockpitNum("sensor", "cost_to_limit", NaN, `sensor.${p}_cost_to_limit`);
  const cToLim = Math.max(0, Number.isFinite(rawC) ? rawC : eToLim * (isDc ? dcRate : homeRate));
  const homeKw = Math.max(1.4, h.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${p}_home_charge_kw`));
  const rawEta = h.estimatedChargeMinutes;
  const estMin =
    charging && rawEta > 0
      ? rawEta
      : eToLim > 0.1
        ? Math.round((eToLim / (charging && liveKw > 1 ? liveKw : homeKw)) * 60)
        : 0;
  const estDurTxt = estMin <= 0 ? "At Cap" : estMin < 60 ? `${estMin}m` : `${Math.floor(estMin / 60)}h ${estMin % 60}m`;
  const progColor = isDc ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)";

  const smart = h.smartCharge;
  const v2l = h.v2l;
  const touMode = h.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${p}_off_peak_mode`);
  const touStartRaw = h.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${p}_off_peak_start`);
  const touEndRaw = h.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${p}_off_peak_end`);
  const touOn = touMode !== "Off";
  const touBadge = touOn ? `${formatTime12h(touStartRaw, true)}–${formatTime12h(touEndRaw, true)}` : "DISABLED";

  const setLimit = (ent: string, val: number, isDcCap: boolean) => {
    fireHaptic(host, "light");
    const clamped = Math.max(50, Math.min(100, val));
    setOptimisticNumber(host, isDcCap ? `lim:dc:${p}` : `lim:ac:${p}`, clamped);
    void h.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: ent,
      action_data: { value: clamped },
    });
  };

  const caps = [50, 60, 70, 80, 90, 100];
  const v2lFloors = [20, 30, 40, 50, 60, 80];
  const armed = h.oneShot100;
  const restoreLim = armed ? h.oneShotSavedLimit : acLim < 100 ? acLim : h.oneShotSavedLimit;
  const showPortCtrl = h.capabilities.charge_port;
  const showCurrentCtrl = h.capabilities.charging_current;
  const smartBadgeCls =
    smart.mode === "Off"
      ? ""
      : smart.status.startsWith("Departure Priority")
        ? "emerald"
        : smart.hold
          ? "amber"
          : "emerald";

  return html`
    <div class="kia-studio">
      <!-- Column 1: Action Pills + Live Charge Progress + 100% Tonight + V2L Floor -->
      <div class="kia-studio-col">
        <div class="kia-grid-2">
          <button
            type="button"
            class="kia-btn kia-pill-btn ${charging ? "active-emerald" : ""}"
            aria-pressed=${charging}
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
              requestConfirm(host, {
                title: charging ? `Stop ${h.liveVehicleName} Charging?` : `Start ${h.liveVehicleName} Charging?`,
                message: charging
                  ? `Pause active charging on ${h.liveVehicleName}.`
                  : `Start charging ${h.liveVehicleName} up to ${targetCap}%.`,
                confirmLabel: charging ? "Stop Charge" : "Start Charge",
                tone: charging ? "danger" : "emerald",
                onConfirm: () => {
                  void h.callCockpit("safe_action", {
                    target_action: charging ? "switch.turn_off" : "switch.turn_on",
                    target_entity: `switch.${p}_ev_charging`,
                  });
                },
              });
            }}
          >
            <ha-icon
              icon=${charging ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"}
              style="--mdc-icon-size:17px;color:${charging ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
            ></ha-icon>
            ${charging ? "Charging On" : "Start Charge"}
          </button>

          <button
            type="button"
            class="kia-btn kia-pill-btn ${plugged ? "active-sky" : ""}"
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
              fireHaptic(host, "light");
              void h.callCockpit("refresh_vehicle");
            }}
          >
            <ha-icon
              icon=${plugged ? "mdi:power-plug" : "mdi:power-plug-off-outline"}
              style="--mdc-icon-size:17px;color:${plugged ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}"
            ></ha-icon>
            ${plugged ? "Plugged In" : "Unplugged"}
          </button>
        </div>

        <!-- Live Charge Progress & Estimate Card -->
        <section class="kia-card">
          <div class="kia-card-hdr" style="margin-bottom:10px;">
            <span class="kia-eyebrow">${charging ? (isDc ? "DC FAST PROGRESS" : "AC CHARGE PROGRESS") : "CHARGE ESTIMATE"}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              ${!showPortCtrl && h.chargePortOpen !== null
                ? html`
                    <span class="kia-badge ${h.chargePortOpen ? "amber" : "emerald"}">
                      ${h.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                    </span>
                  `
                : nothing}
              <span class="kia-num" style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);">
                ${soc}% <span style="color:var(--kia-text-muted);font-weight:600;">→</span> ${targetCap}%
              </span>
            </div>
          </div>

          <div class="chg-prog-track">
            <div class="chg-prog-cap" style="width:${targetCap}%"></div>
            <div class="chg-prog-fill" style="width:${soc}%;background:${progColor};"></div>
          </div>

          <div class="kia-grid-3" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">TO CAP</div>
              <div class="kia-tile-val" style="font-size:14px;color:${progColor};">
                ${eToLim > 0.1 ? `+${eToLim.toFixed(1)} kWh` : "At Cap"}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EST. COST</div>
              <div class="kia-tile-val" style="font-size:14px;">
                ${eToLim > 0.1 ? `${h.currency}${cToLim.toFixed(2)}` : `${h.currency}0.00`}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">${charging ? "ETA" : `EST. @ ${homeKw.toFixed(0)}KW`}</div>
              <div class="kia-tile-val" style="font-size:14px;">${estDurTxt}</div>
            </div>
          </div>
        </section>

        <!-- 100% Tonight Only One-Shot Charge Override -->
        <button
          type="button"
          class="kia-btn kia-card"
          aria-pressed=${armed}
          style="width:100%;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;${armed
            ? "background:linear-gradient(155deg,light-dark(#fffbeb,rgba(245,158,11,0.20)) 0%,light-dark(#ffffff,rgba(18,15,10,0.95)) 85%);border:1.5px solid var(--kia-accent-amber);"
            : ""}"
          @click=${() => {
            fireHaptic(host, "medium");
            void h.callCockpit("toggle_one_shot_100");
          }}
        >
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div
              style="width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${armed
                ? "color-mix(in srgb,var(--kia-accent-amber) 18%,transparent)"
                : "var(--kia-surface-pill-track)"};border:1px solid ${armed
                ? "color-mix(in srgb,var(--kia-accent-amber) 45%,transparent)"
                : "var(--kia-border-soft)"};"
            >
              <ha-icon
                icon="mdi:battery-charging-100"
                style="--mdc-icon-size:18px;color:${armed ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              ></ha-icon>
            </div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:700;color:var(--kia-text-primary);line-height:1.2;">
                100% Tonight Only
              </div>
              <div
                class="oneshot-sub"
                style="color:${armed ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"};"
              >
                ${armed
                  ? `AC bumped to 100% · Auto-resets to ${restoreLim}%`
                  : `Road-trip top-off · Auto-resets to ${restoreLim}% after charge`}
              </div>
            </div>
          </div>
          <span class="kia-badge ${armed ? "amber" : ""}" style="flex-shrink:0;">
            ${armed ? "ARMED · CANCEL" : "ONE-SHOT"}
          </span>
        </button>

        <!-- E-GMP Vehicle-to-Load (V2L) Discharge Floor (auto-shown when vehicle exposes V2L) -->
        ${v2l.available
          ? html`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">V2L DISCHARGE FLOOR</span>
                  <span class="kia-badge ${v2l.active ? "emerald" : "amber"}">
                    ${v2l.active ? "V2L ACTIVE" : `FLOOR ${v2l.limit_pct}%`}
                  </span>
                </div>
                <div class="cap-grid-6">
                  ${v2lFloors.map(
                    (pct) => html`
                      <button
                        type="button"
                        class="kia-btn cap-btn ${v2l.limit_pct === pct ? "active-amber" : ""}"
                        aria-pressed=${v2l.limit_pct === pct}
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.callCockpit("set_v2l_limit", { limit_pct: pct });
                        }}
                      >
                        ${pct}%
                      </button>
                    `,
                  )}
                </div>
                <div
                  class="kia-num"
                  style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--kia-text-secondary);padding-top:6px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span>Usable Reserve: <strong style="color:var(--kia-text-primary);">${v2l.usable_kwh.toFixed(1)} kWh</strong></span>
                  <span>~${v2l.est_hours.toFixed(1)}h @ 1.8 kW</span>
                </div>
              </section>
            `
          : nothing}
      </div>

      <!-- Column 2: AC Home Cap + DC Fast Cap + Local Smart Charging + Regional Port/Current/Cloud TOU -->
      <div class="kia-studio-col">
        <!-- AC HOME CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
            <span class="kia-badge emerald">${acLim}%</span>
          </div>
          <div class="cap-grid-6">
            ${caps.map(
              (v) => html`
                <button
                  type="button"
                  class="kia-btn cap-btn ${acLim === v ? "active-emerald" : ""}"
                  aria-pressed=${acLim === v}
                  @click=${() => setLimit(`number.${p}_ac_charging_limit`, v, false)}
                >
                  ${v}%
                </button>
              `,
            )}
          </div>
        </section>

        <!-- DC FAST CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-sky)">DC FAST CAP</span>
            <span class="kia-badge sky">${dcLim}%</span>
          </div>
          <div class="cap-grid-6">
            ${caps.map(
              (v) => html`
                <button
                  type="button"
                  class="kia-btn cap-btn ${dcLim === v ? "active-sky" : ""}"
                  aria-pressed=${dcLim === v}
                  @click=${() => setLimit(`number.${p}_dc_charging_limit`, v, true)}
                >
                  ${v}%
                </button>
              `,
            )}
          </div>
        </section>

        <!-- LOCAL SMART CHARGING ORCHESTRATOR (Works in ALL regions including USA!) -->
        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">SMART CHARGING</span>
            <span class="kia-badge ${smartBadgeCls}">
              ${smart.mode === "Off" ? "OFF" : smart.status.toUpperCase()}
            </span>
          </div>

          <div class="kia-grid-4" style="gap:6px;">
            ${(
              [
                { val: "Off", lbl: "Off", cls: "active-sky" },
                { val: "Off-Peak Window", lbl: "Off-Peak", cls: "active-emerald" },
                { val: "Dynamic Tariff", lbl: "Tariff", cls: "active-amber" },
                { val: "Solar Surplus", lbl: "Solar", cls: "active-emerald" },
              ] as const
            ).map(
              (opt) => html`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${smart.mode === opt.val ? opt.cls : ""}"
                  aria-pressed=${smart.mode === opt.val}
                  style="height:36px;font-size:10.5px;padding:0 4px;"
                  @click=${() => {
                    fireHaptic(host, "light");
                    void h.setEntityValue("select", "smart_charge_mode", opt.val);
                  }}
                >
                  ${opt.lbl}
                </button>
              `,
            )}
          </div>

          ${smart.mode === "Off-Peak Window"
            ? html`
                <div class="kia-grid-2" style="gap:7px;">
                  <div class="tou-win-box">
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Earlier off-peak start"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
                      }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${formatTime12h(touStartRaw)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak start"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
                      }}
                    >
                      <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                  </div>

                  <div class="tou-win-box">
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Earlier off-peak end"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
                      }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${formatTime12h(touEndRaw)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak end"
                      @click=${() => {
                        fireHaptic(host, "light");
                        void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
                      }}
                    >
                      <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                  </div>
                </div>
              `
            : smart.mode === "Dynamic Tariff"
              ? html`
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                    <div style="min-width:0;">
                      <div style="font-size:11.5px;font-weight:700;">Max Rate Ceiling</div>
                      <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${smart.tariffEntity || "Set Tariff sensor in Config → Charger"}
                      </div>
                    </div>
                    <div style="width:128px;flex-shrink:0;">
                      <div class="kia-stepper">
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Lower max tariff"
                          @click=${() => {
                            fireHaptic(host, "light");
                            const nxt = Math.max(0.01, Number((smart.tariffMaxPrice - 0.02).toFixed(2)));
                            void h.callCockpit("update_config", { tariff_max_price: nxt });
                          }}
                        >
                          <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                        <span class="kia-step-val" style="font-size:11.5px;">${h.currency}${smart.tariffMaxPrice.toFixed(2)}</span>
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Raise max tariff"
                          @click=${() => {
                            fireHaptic(host, "light");
                            const nxt = Math.min(3.0, Number((smart.tariffMaxPrice + 0.02).toFixed(2)));
                            void h.callCockpit("update_config", { tariff_max_price: nxt });
                          }}
                        >
                          <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                `
              : smart.mode === "Solar Surplus"
                ? html`
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                      <div style="min-width:0;">
                        <div style="font-size:11.5px;font-weight:700;">Min Solar Export</div>
                        <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${smart.solarEntity || "Set Solar sensor in Config → Charger"}
                        </div>
                      </div>
                      <div style="width:128px;flex-shrink:0;">
                        <div class="kia-stepper">
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Lower solar minimum"
                            @click=${() => {
                              fireHaptic(host, "light");
                              const nxt = Math.max(0.5, Number((smart.solarMinKw - 0.5).toFixed(1)));
                              void h.callCockpit("update_config", { solar_min_kw: nxt });
                            }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val" style="font-size:11.5px;">${smart.solarMinKw.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Raise solar minimum"
                            @click=${() => {
                              fireHaptic(host, "light");
                              const nxt = Math.min(11.0, Number((smart.solarMinKw + 0.5).toFixed(1)));
                              void h.callCockpit("update_config", { solar_min_kw: nxt });
                            }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                  `
                : nothing}

          ${smart.mode !== "Off"
            ? html`
                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("evaluate_smart_charging");
                    showToast(host, "Evaluated Smart Charging schedule", "info");
                  }}
                >
                  <ha-icon icon="mdi:flash-auto" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  Evaluate Smart Charging Now
                </button>
              `
            : nothing}
        </section>

        <!-- CHARGE PORT & AC CURRENT (region-gated) -->
        ${showPortCtrl || showCurrentCtrl
          ? html`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">
                    ${showPortCtrl && showCurrentCtrl
                      ? "CHARGE PORT & AC CURRENT"
                      : showPortCtrl
                        ? "CHARGE PORT DOOR"
                        : "AC CHARGING CURRENT"}
                  </span>
                  ${h.pendingAction.includes("Port")
                    ? html`<span class="kia-badge sky">${h.pendingAction.toUpperCase()}</span>`
                    : h.chargePortOpen !== null
                      ? html`
                          <span class="kia-badge ${h.chargePortOpen ? "amber" : "emerald"}">
                            ${h.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                          </span>
                        `
                      : nothing}
                </div>
                ${showPortCtrl
                  ? html`
                      <div class="kia-grid-2" style="gap:7px;">
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${h.pendingAction.startsWith("Opening Port") ? "active-sky" : h.chargePortOpen === true ? "active-amber" : ""}"
                          style="height:38px;"
                          @click=${() => {
                            fireHaptic(host, "medium");
                            void h.callCockpit("charge_port_action", { action_type: "open" });
                          }}
                        >
                          <ha-icon
                            icon=${h.pendingAction.startsWith("Opening Port") ? "mdi:cloud-sync-outline" : "mdi:ev-plug-type1"}
                            style="--mdc-icon-size:16px;color:${h.chargePortOpen === true ? "var(--kia-accent-amber)" : "var(--kia-accent-sky)"}"
                          ></ha-icon>
                          ${h.pendingAction.startsWith("Opening Port") ? "Opening…" : "Open Port"}
                        </button>
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${h.pendingAction.startsWith("Closing Port") ? "active-sky" : h.chargePortOpen === false ? "active-emerald" : ""}"
                          style="height:38px;"
                          @click=${() => {
                            fireHaptic(host, "medium");
                            void h.callCockpit("charge_port_action", { action_type: "close" });
                          }}
                        >
                          <ha-icon
                            icon=${h.pendingAction.startsWith("Closing Port") ? "mdi:cloud-sync-outline" : "mdi:door-closed-lock"}
                            style="--mdc-icon-size:16px;color:${h.chargePortOpen === false ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
                          ></ha-icon>
                          ${h.pendingAction.startsWith("Closing Port") ? "Closing…" : "Close Port"}
                        </button>
                      </div>
                    `
                  : nothing}
                ${showCurrentCtrl
                  ? html`
                      <div class="kia-grid-3" style="gap:7px;">
                        ${(
                          [
                            { val: "60%", lbl: "Min 60%", cls: "active-amber" },
                            { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
                            { val: "100%", lbl: "Max 100%", cls: "active-emerald" },
                          ] as const
                        ).map(
                          (opt) => html`
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${h.liveChargingCurrent === opt.val ? opt.cls : ""}"
                              style="height:38px;font-size:11px;padding:0 4px;"
                              @click=${() => {
                                fireHaptic(host, "light");
                                void h.callCockpit("set_charge_current", { level: opt.val });
                              }}
                            >
                              ${opt.lbl}
                            </button>
                          `,
                        )}
                      </div>
                    `
                  : nothing}
              </section>
            `
          : nothing}

        <!-- VEHICLE CLOUD OFF-PEAK TOU (EU/CA/AU/BR — regions supporting Kia Connect cloud TOU) -->
        ${h.capabilities.off_peak
          ? html`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">VEHICLE TOU SCHEDULE</span>
                  <span class="kia-badge ${touOn ? "emerald" : ""}">${touBadge}</span>
                </div>

                <div class="kia-grid-3" style="gap:7px;">
                  ${(
                    [
                      { val: "Off", cls: "active-sky" },
                      { val: "Off-Peak Only", cls: "active-emerald" },
                      { val: "Prefer Off-Peak", cls: "active-emerald" },
                    ] as const
                  ).map(
                    (m) => html`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${touMode === m.val ? m.cls : ""}"
                        style="height:36px;font-size:10.5px;padding:0 4px;"
                        @click=${() => {
                          fireHaptic(host, "light");
                          void h.setEntityValue("select", "off_peak_charging_mode", m.val, `input_select.${p}_off_peak_mode`);
                        }}
                      >
                        ${m.val}
                      </button>
                    `,
                  )}
                </div>

                ${smart.mode !== "Off-Peak Window"
                  ? html`
                      <div class="kia-grid-2" style="gap:7px;">
                        <div class="tou-win-box">
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Earlier start time"
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
                            }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${formatTime12h(touStartRaw)}
                            </div>
                          </div>
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Later start time"
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
                            }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>

                        <div class="tou-win-box">
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Earlier end time"
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
                            }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${formatTime12h(touEndRaw)}
                            </div>
                          </div>
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Later end time"
                            @click=${() => {
                              fireHaptic(host, "light");
                              void h.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
                            }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
                  : nothing}

                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
                    fireHaptic(host, "medium");
                    void h.callCockpit("apply_off_peak_schedule");
                  }}
                >
                  <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  ${touMode === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Push ${touMode} to Vehicle`}
                </button>
              </section>
            `
          : nothing}
      </div>
    </div>
  `;
}
