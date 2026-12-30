/**
 * Shared TypeScript types, entity resolvers, and Home Assistant interaction helpers
 * for the Kia EV Cockpit v4 Turnkey Marketplace Lit Web Component Suite.
 */

export const BUNDLED_HERO_IMAGE = "/kia_ev_cockpit/assets/ev9.png";

export type CockpitView =
  | "cockpit"
  | "climate"
  | "charging"
  | "diagnostics"
  | "analytics"
  | "departure"
  | "location"
  | "config";

export type CockpitLayout = "auto" | "compact" | "wide";

export interface CockpitCardConfig {
  type: string;
  vehicle_prefix?: string;
  vehicle_name?: string;
  hero_image?: string;
  theme_mode?: "Auto" | "Light" | "Dark";
  layout?: CockpitLayout;
  view?: CockpitView;
  navigation_mode?: "in_card" | "subview";
}

export interface DiscoveredVehicle {
  prefix: string;
  name: string;
  heroImage: string;
}

/**
 * Auto-discover configured Kia EV Cockpit vehicles (preferring native v4 metadata attributes,
 * falling back to kia_uvo `sensor.<prefix>_ev_battery_level` entities).
 */
export function discoverKiaVehicles(hass?: HomeAssistant): DiscoveredVehicle[] {
  if (!hass?.states) return [];
  const found = new Map<string, DiscoveredVehicle>();

  // 1. Prefer native Kia EV Cockpit v4 integration discovery attributes
  for (const [eid, st] of Object.entries(hass.states)) {
    if (!st) continue;
    if (eid.startsWith("binary_sensor.kia_") && eid.endsWith("_cockpit_hybrid_comfort_available")) {
      const attrs = st.attributes || {};
      const prefix = String(attrs.kia_prefix || "").trim().toLowerCase();
      if (prefix) {
        found.set(prefix, {
          prefix,
          name: String(attrs.vehicle_name || prefix.toUpperCase()),
          heroImage: String(attrs.hero_image || BUNDLED_HERO_IMAGE),
        });
      }
    }
  }

  // 2. Fall back to scanning raw kia_uvo battery level sensors
  const socRe = /^sensor\.([a-z0-9_]+)_ev_battery_level$/;
  for (const eid of Object.keys(hass.states)) {
    const m = socRe.exec(eid);
    if (m) {
      const prefix = m[1];
      if (!found.has(prefix)) {
        found.set(prefix, {
          prefix,
          name: prefix.toUpperCase().replace(/_/g, " "),
          heroImage: BUNDLED_HERO_IMAGE,
        });
      }
    }
  }

  return Array.from(found.values());
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  config?: {
    unit_system?: {
      length?: string;
      temperature?: string;
    };
  };
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: { entity_id?: string | string[] },
  ) => Promise<void>;
}

/**
 * Trigger Home Assistant Companion App / frontend haptic feedback.
 */
export function fireHaptic(
  node: EventTarget,
  type: "success" | "warning" | "failure" | "light" | "medium" | "heavy" | "selection" = "light",
): void {
  node.dispatchEvent(
    new CustomEvent("haptic", {
      detail: type,
      bubbles: true,
      composed: true,
    }),
  );
}

/**
 * Navigate to one of the 7 studios (or back to cockpit).
 * When `host` is passed, dispatches a cancelable `kia-navigate` event first so standalone
 * single-card installs handle studio navigation smoothly in-card with zero missing-subview 404s;
 * falls back to HA's native SPA subview router when running inside the 7-subview dashboard strategy.
 */
export function navigateSubview(view: CockpitView, host?: EventTarget): void {
  if (host) {
    const ev = new CustomEvent("kia-navigate", {
      detail: { view },
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    host.dispatchEvent(ev);
    if (ev.defaultPrevented) return;
  }
  const segs = window.location.pathname.split("/").filter(Boolean);
  const dashboardSlug = segs[0] || "lovelace";
  const target = `/${dashboardSlug}/${view}`;
  if (window.location.pathname === target) return;
  window.history.pushState(null, "", target);
  window.dispatchEvent(new Event("location-changed"));
}

/**
 * Create click-driven tap + 480ms long-press handlers with tactile haptics and scroll-cancel safety.
 * Gesture state is stored in a WeakMap keyed by the DOM element so live Home Assistant `hass`
 * re-renders mid-press never drop taps, reset start coordinates, or leak long-press timers.
 */
export interface PressBindings {
  onClick: (e: MouseEvent) => void;
  onPointerDown: (e: PointerEvent) => void;
  onPointerUp: (e: PointerEvent) => void;
  onPointerCancel: (e: PointerEvent) => void;
  onPointerMove: (e: PointerEvent) => void;
  onContextMenu: (e: Event) => void;
}

interface PressState {
  timer?: number;
  cleanup?: () => void;
  active: boolean;
  held: boolean;
  startX: number;
  startY: number;
  suppressClickUntil: number;
}

const pressStateMap = new WeakMap<EventTarget, PressState>();

function getPressState(el: EventTarget | null): PressState {
  if (!el) {
    return { active: false, held: false, startX: 0, startY: 0, suppressClickUntil: 0 };
  }
  let st = pressStateMap.get(el);
  if (!st) {
    st = { active: false, held: false, startX: 0, startY: 0, suppressClickUntil: 0 };
    pressStateMap.set(el, st);
  }
  return st;
}

function clearPressTimer(st: PressState): void {
  if (st.timer !== undefined) {
    window.clearTimeout(st.timer);
    st.timer = undefined;
  }
  if (st.cleanup) {
    st.cleanup();
    st.cleanup = undefined;
  }
}

export function bindPress(
  host: EventTarget,
  onTap: () => void,
  onHold?: () => void,
  haptic: "light" | "medium" = "light",
): PressBindings {
  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const st = getPressState(e.currentTarget);
      clearPressTimer(st);
      st.active = true;
      st.held = false;
      st.startX = e.clientX;
      st.startY = e.clientY;
      if (onHold) {
        const cancelOnLift = () => {
          clearPressTimer(st);
          st.active = false;
          if (st.held) {
            st.suppressClickUntil = Date.now() + 650;
            st.held = false;
          }
        };
        window.addEventListener("pointerup", cancelOnLift, { capture: true, passive: true });
        window.addEventListener("pointercancel", cancelOnLift, { capture: true, passive: true });
        window.addEventListener("touchend", cancelOnLift, { capture: true, passive: true });
        window.addEventListener("touchcancel", cancelOnLift, { capture: true, passive: true });
        st.cleanup = () => {
          window.removeEventListener("pointerup", cancelOnLift, { capture: true });
          window.removeEventListener("pointercancel", cancelOnLift, { capture: true });
          window.removeEventListener("touchend", cancelOnLift, { capture: true });
          window.removeEventListener("touchcancel", cancelOnLift, { capture: true });
        };
        st.timer = window.setTimeout(() => {
          clearPressTimer(st);
          if (st.active) {
            st.held = true;
            st.active = false;
            st.suppressClickUntil = Date.now() + 650;
            fireHaptic(host, "medium");
            onHold();
          }
        }, 550);
      }
    },
    onPointerMove: (e: PointerEvent) => {
      const st = getPressState(e.currentTarget);
      if (!st.active) return;
      if (Math.hypot(e.clientX - st.startX, e.clientY - st.startY) > 12) {
        st.active = false;
        clearPressTimer(st);
      }
    },
    onPointerUp: (e: PointerEvent) => {
      const st = getPressState(e.currentTarget);
      clearPressTimer(st);
      st.active = false;
      if (st.held) {
        st.suppressClickUntil = Date.now() + 650;
        st.held = false;
      }
    },
    onPointerCancel: (e: PointerEvent) => {
      const st = getPressState(e.currentTarget);
      clearPressTimer(st);
      st.active = false;
      st.held = false;
    },
    onClick: (e: MouseEvent) => {
      const st = getPressState(e.currentTarget);
      clearPressTimer(st);
      st.active = false;
      if (st.held || Date.now() < st.suppressClickUntil) {
        st.held = false;
        st.suppressClickUntil = 0;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      fireHaptic(host, haptic);
      onTap();
    },
    onContextMenu: (e: Event) => {
      if (onHold) e.preventDefault();
    },
  };
}

/**
 * Native v4 integration entity slug map + v3.1 fallback entity lookup.
 */
export class CockpitHelper {
  public readonly prefix: string;
  public readonly vehicleName: string;
  private readonly deviceSlug: string;
  private readonly entityCache = new Map<string, string | null>();

  constructor(
    public readonly hass: HomeAssistant,
    public readonly config: CockpitCardConfig,
  ) {
    this.prefix = (config.vehicle_prefix || "ev9").trim().toLowerCase();
    this.vehicleName = (config.vehicle_name || "EV9").trim();
    const cleanName = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = `kia_${cleanName || this.prefix}_cockpit`;
  }

  public get tempUnit(): string {
    return this.hass.config?.unit_system?.temperature || "°F";
  }

  public get isFahrenheit(): boolean {
    return this.tempUnit === "°F";
  }

  public get distUnit(): string {
    return this.hass.config?.unit_system?.length || "mi";
  }

  public raw(entityId: string): HassEntity | undefined {
    return this.hass.states[entityId];
  }

  public has(entityId: string): boolean {
    const s = this.hass.states[entityId]?.state;
    return s !== undefined && !["unknown", "unavailable", "none", ""].includes(s.toLowerCase());
  }

  public str(entityId: string, fallback = ""): string {
    return this.has(entityId) ? (this.hass.states[entityId]!.state) : fallback;
  }

  public num(entityId: string, fallback = NaN): number {
    if (!this.has(entityId)) return fallback;
    const n = Number(this.hass.states[entityId]!.state);
    return Number.isFinite(n) ? n : fallback;
  }

  public isOn(entityId: string): boolean {
    return this.hass.states[entityId]?.state === "on";
  }

  /**
   * Resolve a native v4 cockpit entity (e.g., `number.kia_ev9_cockpit_target_cabin_temperature`),
   * searching renamed vehicle cockpit slugs and falling back to v3.x helper entity IDs.
   */
  public cockpitEntity(domain: string, slug: string, v3Fallback?: string): string | null {
    const cacheKey = `${domain}:${slug}`;
    if (this.entityCache.has(cacheKey)) return this.entityCache.get(cacheKey)!;

    const exact = `${domain}.${this.deviceSlug}_${slug}`;
    if (this.hass.states[exact]) {
      this.entityCache.set(cacheKey, exact);
      return exact;
    }

    const prefixMatch = `${domain}.kia_`;
    const suffixMatch = `_cockpit_${slug}`;
    for (const eid of Object.keys(this.hass.states)) {
      if (eid.startsWith(prefixMatch) && eid.endsWith(suffixMatch)) {
        this.entityCache.set(cacheKey, eid);
        return eid;
      }
    }

    if (v3Fallback && this.hass.states[v3Fallback]) {
      this.entityCache.set(cacheKey, v3Fallback);
      return v3Fallback;
    }

    this.entityCache.set(cacheKey, null);
    return null;
  }

  public cockpitStr(domain: string, slug: string, fallback: string, v3Fallback?: string): string {
    const eid = this.cockpitEntity(domain, slug, v3Fallback);
    return eid ? this.str(eid, fallback) : fallback;
  }

  public cockpitNum(domain: string, slug: string, fallback: number, v3Fallback?: string): number {
    const eid = this.cockpitEntity(domain, slug, v3Fallback);
    return eid ? this.num(eid, fallback) : fallback;
  }

  public cockpitOn(domain: string, slug: string, v3Fallback?: string): boolean {
    const eid = this.cockpitEntity(domain, slug, v3Fallback);
    return eid ? this.isOn(eid) : false;
  }

  /** Metadata attributes exposed on KiaHybridComfortAvailableSensor. */
  public get cockpitMeta(): Record<string, unknown> {
    const bs = this.cockpitEntity(
      "binary_sensor",
      "hybrid_comfort_available",
      `binary_sensor.${this.prefix}_hybrid_comfort_available`,
    );
    return (bs ? this.raw(bs)?.attributes : undefined) || {};
  }

  /** Resolved vehicle display name (live backend store -> card config -> prefix). */
  public get liveVehicleName(): string {
    const mName = typeof this.cockpitMeta.vehicle_name === "string" ? this.cockpitMeta.vehicle_name.trim() : "";
    return mName || this.vehicleName;
  }

  /** Resolved hero image URL (live backend store -> card config -> bundled default). */
  public get heroImage(): string {
    const mImg = typeof this.cockpitMeta.hero_image === "string" ? this.cockpitMeta.hero_image.trim() : "";
    return mImg || this.config.hero_image || BUNDLED_HERO_IMAGE;
  }

  /** Resolved theme mode ("Auto" | "Light" | "Dark"). */
  public get themeMode(): "Auto" | "Light" | "Dark" {
    const val = this.cockpitStr("select", "theme_mode", this.config.theme_mode || "Auto", `input_select.${this.prefix}_theme_mode`);
    return val === "Light" || val === "Dark" ? val : "Auto";
  }

  /** Resolved currency symbol (uses native currency_symbol slug). */
  public get currency(): string {
    return this.cockpitStr("select", "currency_symbol", "$", `input_select.${this.prefix}_currency`);
  }

  public get batteryKwh(): number {
    const m = Number(this.cockpitMeta.battery_kwh);
    if (Number.isFinite(m) && m > 0) return m;
    return this.num(`input_number.${this.prefix}_battery_kwh`, 99.8);
  }

  public get electricityRate(): number {
    const m = Number(this.cockpitMeta.electricity_rate);
    if (Number.isFinite(m) && m >= 0) return m;
    return this.num(`input_number.${this.prefix}_electricity_rate`, 0.15);
  }

  public get dcRate(): number {
    const m = Number(this.cockpitMeta.dc_rate);
    if (Number.isFinite(m) && m >= 0) return m;
    return this.num(`input_number.${this.prefix}_dc_rate`, 0.48);
  }

  public get evseEnabled(): boolean {
    if (typeof this.cockpitMeta.evse_enabled === "boolean") return this.cockpitMeta.evse_enabled;
    return this.isOn(`input_boolean.${this.prefix}_evse_enabled`);
  }

  public get evseName(): string {
    const m = this.cockpitMeta.evse_name;
    if (typeof m === "string" && m.trim()) return m.trim();
    return this.str(`input_text.${this.prefix}_evse_name`, "Home Charger");
  }

  public get evsePreset(): string {
    const m = this.cockpitMeta.evse_preset;
    return typeof m === "string" && m.trim() ? m.trim().toLowerCase() : "chargepoint";
  }

  public get evsePrefix(): string {
    const m = this.cockpitMeta.evse_prefix;
    if (typeof m === "string") return m.trim();
    return this.str(`input_text.${this.prefix}_evse_prefix`, "");
  }

  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  public get targetTemp(): number {
    const f = this.isFahrenheit;
    const lo = f ? 62 : 17;
    const hi = f ? 82 : 27;
    const staged = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(staged) && staged >= lo && staged <= hi) return Math.round(staged);
    const clim = this.raw(`climate.${this.prefix}_climate_control`);
    const cT = Number(clim?.attributes?.temperature);
    if (Number.isFinite(cT) && cT >= lo && cT <= hi) return Math.round(cT);
    return f ? 72 : 22;
  }

  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  public get currentCabinTemp(): number {
    const raw = this.raw(`climate.${this.prefix}_climate_control`)?.attributes?.current_temperature;
    if (raw === null || raw === undefined || raw === "") return NaN;
    const n = Number(raw);
    return Number.isFinite(n) ? n : NaN;
  }

  /** Outdoor ambient temperature from HA weather.* entity (used when Kia sends null cabin temp). */
  public get outdoorTemp(): number {
    const home = this.raw("weather.home");
    const homeT = Number(home?.attributes?.temperature);
    if (Number.isFinite(homeT)) return homeT;
    for (const [eid, st] of Object.entries(this.hass.states)) {
      if (eid.startsWith("weather.") && st?.attributes?.temperature !== undefined) {
        const t = Number(st.attributes.temperature);
        if (Number.isFinite(t)) return t;
      }
    }
    return NaN;
  }

  /** Reconciled HVAC active state (ignores stale ha_kia_hyundai when kia_uvo synced newer and says off). */
  public get hvacOn(): boolean {
    if (this.isOn(`switch.${this.prefix}_climate`)) return true;
    if (!this.isOn(`binary_sensor.${this.prefix}_hvac`)) return false;
    const uvoSw = this.raw(`switch.${this.prefix}_climate`);
    const hybBs = this.raw(`binary_sensor.${this.prefix}_hvac`);
    if (uvoSw?.state === "off" && hybBs) {
      const uvoTs = Math.max(
        Date.parse(this.str(`sensor.${this.prefix}_last_updated_at`, "")) || 0,
        Date.parse(uvoSw.last_updated || "") || 0,
      );
      const hybTs = Date.parse(hybBs.last_updated || "") || 0;
      if (uvoTs > 0 && hybTs > 0 && uvoTs > hybTs + 120000) return false;
    }
    return true;
  }

  /** Weather-aware Heating vs A/C Cooling classification when cabin current_temperature is null. */
  public get isWarming(): boolean {
    if (!this.hvacOn) return false;
    const t = this.targetTemp;
    const c = this.currentCabinTemp;
    if (Number.isFinite(c)) return t >= c + 0.5;
    const amb = this.outdoorTemp;
    if (Number.isFinite(amb)) return t >= amb + (this.isFahrenheit ? 2 : 1);
    return t >= (this.isFahrenheit ? 72 : 22);
  }

  /** Human-readable geocoded location from sensor.<prefix>_geocoded_location (zero raw lat/lon). */
  public get geocodedLocation(): {
    shortLabel: string;
    primaryTitle: string;
    subtitle: string;
    cityState: string;
    road: string;
  } {
    const tracker = this.raw(`device_tracker.${this.prefix}_location`);
    const rawZone = (tracker?.state || "").trim();
    const low = rawZone.toLowerCase();
    const tAttr = (tracker?.attributes || {}) as Record<string, unknown>;
    const geo = this.raw(`sensor.${this.prefix}_geocoded_location`);
    const ga = ((geo?.attributes?.address as Record<string, unknown>) || {}) as Record<string, unknown>;
    const pick = (...vals: unknown[]) => {
      for (const v of vals) {
        if (typeof v === "string" && v.trim()) return v.trim();
      }
      return "";
    };
    const city = pick(ga.city, ga.town, ga.village, ga.hamlet, ga.municipality, ga.suburb, tAttr.city, tAttr.locality);
    const iso = typeof ga["ISO3166-2-lvl4"] === "string" ? (ga["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "";
    const st = pick(iso, ga.state, tAttr.state, tAttr.region);
    const cityState = city && st ? `${city}, ${st}` : city || st;
    const venue = pick(ga.amenity, ga.shop, ga.building, ga.leisure);
    const road = pick(ga.road);
    const off = !tracker || ["unavailable", "unknown", ""].includes(low);

    const shortLabel = off
      ? "Offline"
      : low === "home"
        ? "Home"
        : low === "not_home" || low === "away"
          ? cityState || "Away"
          : rawZone.replace(/\b\w/g, (c) => c.toUpperCase());

    const primaryTitle = off
      ? "Location Offline"
      : low === "home"
        ? "Parked at Home"
        : low === "not_home" || low === "away"
          ? venue || cityState || "Away"
          : rawZone.replace(/\b\w/g, (c) => c.toUpperCase());

    const subParts: string[] = [];
    if (road) subParts.push(road);
    if (cityState && primaryTitle !== cityState) subParts.push(cityState);
    let subtitle = subParts.join(" · ");
    if (!subtitle && geo && !["unavailable", "unknown", ""].includes(geo.state.toLowerCase())) {
      subtitle = geo.state.split(",").slice(0, 3).join(", ").trim();
    }
    if (!subtitle) subtitle = "GPS telemetry active";

    return { shortLabel, primaryTitle, subtitle, cityState, road };
  }

  /** Extract raw Kia vehicleStatus payload directly from sensor.<prefix>_data if present. */
  private get rawVehicleStatus(): Record<string, unknown> {
    const st = this.raw(`sensor.${this.prefix}_data`);
    const vd = st?.attributes?.vehicle_data as Record<string, unknown> | undefined;
    if (!vd || typeof vd !== "object") return {};
    const lvi = vd.lastVehicleInfo as Record<string, unknown> | undefined;
    const rpt = (lvi?.vehicleStatusRpt || vd.vehicleStatusRpt) as Record<string, unknown> | undefined;
    const vs = (rpt?.vehicleStatus || vd.vehicleStatus) as Record<string, unknown> | undefined;
    return vs && typeof vs === "object" ? vs : {};
  }

  /** Per-tire TPMS with live pressure + auto-detected unit (PSI/bar/kPa) from Kia raw payload / backend metadata. */
  public get tpmsTires(): Array<{ label: string; pressure: number | null; unit: string; low: boolean }> {
    const metaTpms = this.cockpitMeta.tpms as
      | Record<string, { pressure?: number | null; unit?: string; low?: boolean }>
      | undefined;
    const vs = this.rawVehicleStatus;
    const detail = (vs.tirePressureDetail || {}) as Record<
      string,
      Record<string, { tire?: { pressure?: unknown; unit?: unknown; pressureUnit?: unknown; pressureLow?: unknown } }>
    >;
    const summary = (vs.tirePressure || {}) as Record<string, unknown>;

    const corners: Array<{
      code: string;
      label: string;
      row: string;
      side: string;
      sumKey: string;
      bs: string;
    }> = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` },
    ];

    const hasDetailed =
      Boolean(metaTpms?.fl?.pressure || detail.row1?.Left?.tire?.pressure) ||
      (this.has(corners[0].bs) && this.has(corners[1].bs)) ||
      summary.frontLeft !== undefined;

    if (!hasDetailed) {
      return [{ label: "ALL 4 TIRES", pressure: null, unit: "PSI", low: this.isOn(`binary_sensor.${this.prefix}_tire_pressure_all`) }];
    }

    return corners.map((c) => {
      const m = metaTpms?.[c.code];
      const tireNode = detail[c.row]?.[c.side]?.tire;
      const rawP = m?.pressure ?? tireNode?.pressure;
      const pNum = Number(rawP);
      const rawU = String(m?.unit || tireNode?.unit || tireNode?.pressureUnit || "").trim();
      let unit = rawU || "PSI";
      let pressure: number | null = null;
      if (Number.isFinite(pNum) && pNum > 0) {
        if (!rawU) {
          unit = pNum < 10 ? "bar" : pNum > 120 ? "kPa" : "PSI";
        }
        pressure = unit.toLowerCase() === "bar" ? Number(pNum.toFixed(1)) : Math.round(pNum);
      }
      const low =
        Boolean(m?.low) ||
        Boolean(tireNode?.pressureLow) ||
        Boolean(summary[c.sumKey]) ||
        this.isOn(c.bs);
      return { label: c.label, pressure, unit, low };
    });
  }

  /** Motorized charge port door state (true=open, false=closed, null=unknown). */
  public get chargePortOpen(): boolean | null {
    if (typeof this.cockpitMeta.charge_port_open === "boolean") {
      return this.cockpitMeta.charge_port_open;
    }
    const ev = this.rawVehicleStatus.evStatus as Record<string, unknown> | undefined;
    const raw = ev?.chargingDoorState;
    if (raw === undefined || raw === null) return null;
    const n = Number(raw);
    if (Number.isFinite(n)) return n !== 0;
    return ["open", "opened", "true", "on"].includes(String(raw).toLowerCase());
  }

  /** Live vehicle AC charging current throttle ("100%" | "90%" | "60%"). */
  public get liveChargingCurrent(): string {
    const m = this.cockpitMeta.vehicle_charging_current;
    if (typeof m === "string" && ["100%", "90%", "60%"].includes(m)) return m;
    const ev = this.rawVehicleStatus.evStatus as Record<string, unknown> | undefined;
    const mapped = ({ "1": "100%", "2": "90%", "3": "60%" } as Record<string, string>)[String(ev?.chargingCurrent ?? "")];
    if (mapped) return mapped;
    return this.cockpitStr("select", "ac_charging_current", "100%", `input_select.${this.prefix}_ac_current_level`);
  }

  /** Configured SoC bar color style ("Classic EV" | "Minimalist" | "Mint-Emerald"). */
  public get socBarStyle(): "Classic EV" | "Minimalist" | "Mint-Emerald" {
    const m = this.cockpitMeta.soc_bar_style;
    if (m === "Minimalist" || m === "Mint-Emerald" || m === "Classic EV") return m;
    const v3 = this.str(`input_select.${this.prefix}_soc_bar_style`, "Classic EV");
    return v3 === "Minimalist" || v3 === "Mint-Emerald" ? v3 : "Classic EV";
  }

  /** Configured tablet/wide layout ("Auto" | "2-Col Split" | "Hero Focus" | "3-Col Wide"). */
  public get tabletLayout(): "Auto" | "2-Col Split" | "Hero Focus" | "3-Col Wide" {
    const valid = (v: unknown): v is "Auto" | "2-Col Split" | "Hero Focus" | "3-Col Wide" =>
      v === "Auto" || v === "2-Col Split" || v === "Hero Focus" || v === "3-Col Wide";
    const sel = this.cockpitStr("select", "tablet_layout", "");
    if (valid(sel)) return sel;
    const m = this.cockpitMeta.tablet_layout;
    if (valid(m)) return m;
    return "Auto";
  }

  /** Live 4-corner window status (0 = Closed, 1 = Open, 2 = Vented). */
  public get windows(): { fl: number; fr: number; rl: number; rr: number } {
    const m = this.cockpitMeta.windows as Record<string, unknown> | undefined;
    const ws = (this.rawVehicleStatus.windowStatus || {}) as Record<string, unknown>;
    const norm = (v: unknown): number => {
      const n = Number(v);
      return n === 1 || n === 2 ? n : 0;
    };
    return {
      fl: norm(m?.fl ?? ws.windowFL),
      fr: norm(m?.fr ?? ws.windowFR),
      rl: norm(m?.rl ?? ws.windowRL),
      rr: norm(m?.rr ?? ws.windowRR),
    };
  }

  /** One-Shot 100% Tonight charge override armed state. */
  public get oneShot100(): boolean {
    if (typeof this.cockpitMeta.one_shot_100 === "boolean") {
      return this.cockpitMeta.one_shot_100;
    }
    return this.isOn(`input_boolean.${this.prefix}_one_shot_100`);
  }

  /** Normal AC charge limit saved before arming 100% Tonight. */
  public get oneShotSavedLimit(): number {
    const m = Number(this.cockpitMeta.one_shot_saved_limit);
    if (Number.isFinite(m) && m >= 50 && m <= 100) return Math.round(m);
    const v3 = this.num(`input_number.${this.prefix}_one_shot_saved_limit`, 80);
    return Number.isFinite(v3) && v3 >= 50 ? Math.round(v3) : 80;
  }

  /** Elapsed parked duration label (e.g. "3h 42m", "Just parked", "Driving"). */
  public get parkedDuration(): string {
    const m = typeof this.cockpitMeta.parked_duration === "string" ? this.cockpitMeta.parked_duration.trim() : "";
    if (m) return m;
    const s = this.cockpitStr("sensor", "parked_duration", "", `sensor.${this.prefix}_parked_duration`).trim();
    return s || "";
  }

  /** E-GMP 12V / ICCU health summary with 7-day cycle counts and SOC sparkline history. */
  public get health12v(): {
    status: string;
    soc: number | null;
    low_threshold: number;
    topups_today: number;
    topups_7d: number;
    last_topup: string;
    daily_counts: number[];
    history: Array<[number, number]>;
  } {
    const m = this.cockpitMeta.health_12v as Record<string, unknown> | undefined;
    const liveSoc = this.num(`sensor.${this.prefix}_car_battery_level`, NaN);
    const socVal = Number.isFinite(liveSoc) && liveSoc > 0 ? Math.round(liveSoc) : null;
    if (m && typeof m === "object") {
      const daily = Array.isArray(m.daily_counts) ? m.daily_counts.map((x) => Number(x) || 0) : [0, 0, 0, 0, 0, 0, 0];
      const hist = Array.isArray(m.history)
        ? (m.history.filter((pt) => Array.isArray(pt) && pt.length === 2) as Array<[number, number]>)
        : [];
      return {
        status: String(m.status || "Healthy"),
        soc: typeof m.soc === "number" ? m.soc : socVal,
        low_threshold: Number(m.low_threshold || 60),
        topups_today: Number(m.topups_today || 0),
        topups_7d: Number(m.topups_7d || 0),
        last_topup: String(m.last_topup || ""),
        daily_counts: daily.slice(-7),
        history: hist,
      };
    }
    const todayC = Math.round(this.num(`input_number.${this.prefix}_12v_topups_today`, 0));
    const wkC = Math.round(this.num(`input_number.${this.prefix}_12v_topups_7d`, 0)) + todayC;
    return {
      status: this.str(`sensor.${this.prefix}_12v_health_status`, "Healthy"),
      soc: socVal,
      low_threshold: Math.round(this.num(`input_number.${this.prefix}_low_12v`, 60)),
      topups_today: todayC,
      topups_7d: wkC,
      last_topup: this.str(`input_datetime.${this.prefix}_12v_last_topup`, ""),
      daily_counts: [0, 0, 0, 0, 0, 0, todayC],
      history: socVal !== null ? [[Math.floor(Date.now() / 1000), socVal]] : [],
    };
  }

  /** Region-supported remote command capabilities (auto-detected by v4 backend or v3.1 sensors/payload). */
  public get capabilities(): {
    windows: boolean;
    charge_port: boolean;
    charging_current: boolean;
    off_peak: boolean;
    hazard_lights: boolean;
    horn_lights: boolean;
  } {
    const m = this.cockpitMeta.capabilities as Record<string, unknown> | undefined;
    if (m && typeof m === "object" && typeof m.windows === "boolean") {
      return {
        windows: Boolean(m.windows),
        charge_port: Boolean(m.charge_port),
        charging_current: Boolean(m.charging_current),
        off_peak: Boolean(m.off_peak),
        hazard_lights: Boolean(m.hazard_lights),
        horn_lights: Boolean(m.horn_lights),
      };
    }

    // Fallback when running against v3.1 template sensors
    if (this.raw(`binary_sensor.${this.prefix}_cap_windows`)) {
      const hasSplit = Boolean(this.raw(`binary_sensor.${this.prefix}_cap_hazard_lights`));
      const hh = this.isOn(`binary_sensor.${this.prefix}_cap_hazard_horn`);
      return {
        windows: this.isOn(`binary_sensor.${this.prefix}_cap_windows`),
        charge_port: this.isOn(`binary_sensor.${this.prefix}_cap_charge_port`),
        charging_current: this.isOn(`binary_sensor.${this.prefix}_cap_charging_current`),
        off_peak: this.isOn(`binary_sensor.${this.prefix}_cap_off_peak`),
        hazard_lights: hasSplit ? this.isOn(`binary_sensor.${this.prefix}_cap_hazard_lights`) : hh,
        horn_lights: hasSplit ? this.isOn(`binary_sensor.${this.prefix}_cap_horn_lights`) : hh,
      };
    }

    // Payload fallback
    const st = this.raw(`sensor.${this.prefix}_data`);
    const vd = st?.attributes?.vehicle_data as Record<string, unknown> | undefined;
    const isUsaKia = Boolean(vd && typeof vd === "object" && ("lastVehicleInfo" in vd || "vinKey" in vd));
    const geo = this.raw(`sensor.${this.prefix}_geocoded_location`);
    const addr = (geo?.attributes?.address || {}) as Record<string, unknown>;
    const cc = String(addr.country_code || "").trim().toLowerCase();
    const isCa = cc === "ca";
    const isUs = cc === "us" || isUsaKia;
    const isBr = cc === "br";
    const hasType1 =
      Boolean(vd && typeof vd === "object" && !isUsaKia && ("vehicleStatus" in vd || "State" in vd)) ||
      this.has(`binary_sensor.${this.prefix}_front_left_window`);
    const hazard = !isUsaKia && !isCa && (isUs || hasType1);

    return {
      windows: !isUs && !isCa && hasType1,
      charge_port: !isUs && !isCa && !isBr && hasType1,
      charging_current: !isUs && !isCa && hasType1,
      off_peak: !isUs && (isCa || hasType1),
      hazard_lights: hazard,
      horn_lights: hazard && !isBr,
    };
  }

  public get charging(): boolean {
    return this.isOn(`binary_sensor.${this.prefix}_ev_battery_charge`);
  }

  public get pluggedIn(): boolean {
    return this.isOn(`binary_sensor.${this.prefix}_ev_battery_plug`);
  }

  public get locked(): boolean {
    return this.str(`lock.${this.prefix}_door_lock`) === "locked";
  }

  public get hybridAvailable(): boolean {
    const bs = this.cockpitEntity("binary_sensor", "hybrid_comfort_available", `binary_sensor.${this.prefix}_hybrid_comfort_available`);
    if (bs) return this.isOn(bs);
    return this.has(`select.${this.prefix}_seat_driver_with_climate`);
  }

  /**
   * True when ha_kia_hyundai is installed in HA (even if temporarily unavailable after a restart)
   * so Climate Studio keeps showing Winter/Summer presets and seat/defrost controls with a status pill.
   */
  public get hybridInstalled(): boolean {
    if (this.hybridAvailable) return true;
    if (this.cockpitMeta.hybrid_installed === true) return true;
    return this.raw(`select.${this.prefix}_seat_driver_with_climate`) !== undefined;
  }

  public get pendingAction(): string {
    return this.cockpitStr("sensor", "pending_action", "", `input_text.${this.prefix}_pending_action`).trim();
  }

  /** Call a native kia_ev_cockpit service with vehicle prefix automatically attached. */
  public async callCockpit(service: string, data: Record<string, unknown> = {}): Promise<void> {
    await this.hass.callService("kia_ev_cockpit", service, {
      kia_prefix: this.prefix,
      ...data,
    });
  }

  /** Update a native v4 entity (switch, select, number, time). */
  public async setEntityValue(
    domain: "switch" | "select" | "number" | "time",
    slug: string,
    value: unknown,
    v3Fallback?: string,
  ): Promise<void> {
    const eid = this.cockpitEntity(domain, slug, v3Fallback);
    if (!eid) return;
    const entDomain = eid.split(".")[0];
    if (entDomain === "switch" || entDomain === "input_boolean") {
      await this.hass.callService(entDomain, value ? "turn_on" : "turn_off", { entity_id: eid });
    } else if (entDomain === "select" || entDomain === "input_select") {
      await this.hass.callService(entDomain, "select_option", { entity_id: eid, option: String(value) });
    } else if (entDomain === "number" || entDomain === "input_number") {
      await this.hass.callService(entDomain, "set_value", { entity_id: eid, value: Number(value) });
    } else if (entDomain === "time") {
      await this.hass.callService("time", "set_value", { entity_id: eid, time: String(value) });
    } else if (entDomain === "input_datetime") {
      await this.hass.callService("input_datetime", "set_datetime", { entity_id: eid, time: String(value) });
    }
  }
}

export function formatTimeAgo(iso?: string): string {
  if (!iso) return "Offline";
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return "—";
  const mins = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`;
  return `${Math.floor(mins / 1440)}d ago`;
}

export function formatHHMM(raw: string, fallback = "07:30"): string {
  if (!raw || raw.length < 5) return fallback;
  return raw.slice(0, 5);
}

export function formatTime12h(raw?: string, compact = false, fallback = "7:30 AM"): string {
  if (!raw) return fallback;
  const parts = raw.split(":");
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return fallback;
  const ap = h >= 12 ? (compact ? "p" : " PM") : compact ? "a" : " AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${ap}`;
}

export function formatZoneLabel(raw?: string): string {
  const s = (raw || "").trim();
  if (!s || ["unavailable", "unknown"].includes(s.toLowerCase())) return "Location Offline";
  if (s.toLowerCase() === "home") return "Parked at Home";
  if (s.toLowerCase() === "not_home") return "Away";
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function shiftTimeLocal(raw: string, deltaMin: number): string {
  const parts = (raw || "07:30").split(":");
  const h = Number(parts[0]) || 0;
  const m = Number(parts[1]) || 0;
  const tot = (h * 60 + m + deltaMin + 1440) % 1440;
  return `${String(Math.floor(tot / 60)).padStart(2, "0")}:${String(tot % 60).padStart(2, "0")}:00`;
}
