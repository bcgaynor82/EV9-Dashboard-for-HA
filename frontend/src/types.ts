/**
 * Shared TypeScript types, entity resolvers, and Home Assistant interaction helpers
 * for the Kia EV Cockpit v4 Turnkey Marketplace Lit Web Component Suite.
 */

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
          heroImage: String(attrs.hero_image || `/local/${prefix}/hero.png`),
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
          heroImage: `/local/${prefix}/hero.png`,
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
 * Navigate via Home Assistant's SPA router to one of the 7 native subviews (or back to cockpit).
 */
export function navigateSubview(view: CockpitView): void {
  const segs = window.location.pathname.split("/").filter(Boolean);
  const dashboardSlug = segs[0] || "lovelace";
  const target = `/${dashboardSlug}/${view}`;
  if (window.location.pathname === target) return;
  window.history.pushState(null, "", target);
  window.dispatchEvent(new Event("location-changed"));
}

/**
 * Create pointer tap + long-press (480ms) handlers with tactile haptics and scroll-cancel safety.
 */
export interface PressBindings {
  onPointerDown: (e: PointerEvent) => void;
  onPointerUp: (e: PointerEvent) => void;
  onPointerCancel: () => void;
  onPointerMove: (e: PointerEvent) => void;
  onContextMenu: (e: Event) => void;
}

export function bindPress(
  host: EventTarget,
  onTap: () => void,
  onHold?: () => void,
  haptic: "light" | "medium" = "light",
): PressBindings {
  let timer: number | undefined;
  let held = false;
  let moved = false;
  let startX = 0;
  let startY = 0;

  const clear = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  };

  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      held = false;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      clear();
      if (onHold) {
        timer = window.setTimeout(() => {
          if (!moved) {
            held = true;
            fireHaptic(host, "medium");
            onHold();
          }
        }, 480);
      }
    },
    onPointerMove: (e: PointerEvent) => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
        moved = true;
        clear();
      }
    },
    onPointerUp: () => {
      clear();
      if (!held && !moved) {
        fireHaptic(host, haptic);
        onTap();
      }
    },
    onPointerCancel: () => {
      clear();
      moved = true;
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

  /** Resolved hero image URL (live backend store -> card config -> default). */
  public get heroImage(): string {
    const mImg = typeof this.cockpitMeta.hero_image === "string" ? this.cockpitMeta.hero_image.trim() : "";
    return mImg || this.config.hero_image || `/local/${this.prefix}/hero.png`;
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
    return typeof m === "string" && m.trim() ? m.trim() : "Smart EVSE";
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

  public get hvacOn(): boolean {
    return this.isOn(`switch.${this.prefix}_climate`) || this.isOn(`binary_sensor.${this.prefix}_hvac`);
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
