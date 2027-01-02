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
export type CockpitUiVersion = "4.1" | "4.2";

export interface CockpitCardConfig {
  type: string;
  vehicle_prefix?: string;
  vehicle_name?: string;
  hero_image?: string;
  theme_mode?: "Auto" | "Light" | "Dark";
  layout?: CockpitLayout;
  view?: CockpitView;
  navigation_mode?: "in_card" | "subview";
  ui_version?: CockpitUiVersion;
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

export interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  tone?: "danger" | "amber" | "sky" | "emerald";
  onConfirm: () => void;
}

export interface ToastNotice {
  text: string;
  tone?: "info" | "success" | "warning" | "error";
}

export interface SessionRecord {
  started_at?: string;
  ended_at?: string;
  start_soc?: number;
  end_soc?: number;
  kwh?: number;
  cost?: number;
  range?: number;
  source?: string;
  peak_kw?: number;
  location?: string;
  efficiency?: number;
}

export interface DepartureSlot {
  id: string;
  name: string;
  enabled: boolean;
  time: string;
  days: number[];
}

export interface NextDepartureSummary {
  enabled: boolean;
  skipped: boolean;
  slot: string;
  ready_by: string;
  weekday: string;
  iso: string;
}

export interface V2lStatus {
  available: boolean;
  active: boolean;
  limit_pct: number;
  min_pct: number;
  max_pct: number;
  usable_kwh: number;
  est_hours: number;
  limit_entity: string;
}

export interface SmartChargeState {
  mode: string;
  hold: boolean;
  status: string;
  tariffEntity: string;
  tariffMaxPrice: number;
  solarEntity: string;
  solarMinKw: number;
}

/** Dispatch an in-card Atelier confirmation modal request (replaces blocking window.confirm). */
export function requestConfirm(host: EventTarget, req: ConfirmRequest): void {
  host.dispatchEvent(
    new CustomEvent("kia-confirm", {
      detail: req,
      bubbles: true,
      composed: true,
    }),
  );
}

/** Dispatch a non-blocking status toast notification to the card host. */
export function showToast(
  host: EventTarget,
  text: string,
  tone: ToastNotice["tone"] = "info",
): void {
  host.dispatchEvent(
    new CustomEvent("kia-toast", {
      detail: { text, tone },
      bubbles: true,
      composed: true,
    }),
  );
}

/** Switch active vehicle in-card when multiple Kia EVs are configured. */
export function switchVehicle(host: EventTarget, vehicle: DiscoveredVehicle): void {
  host.dispatchEvent(
    new CustomEvent("kia-switch-vehicle", {
      detail: vehicle,
      bubbles: true,
      composed: true,
    }),
  );
}

/** Short-lived local optimistic value store so steppers respond on frame 1 before HA echoes back. */
interface OptimisticEntry {
  value: number;
  expiresAt: number;
}

const optimisticStore = new WeakMap<EventTarget, Map<string, OptimisticEntry>>();

export function getOptimisticNumber(host: EventTarget, key: string, liveValue: number): number {
  const bucket = optimisticStore.get(host);
  if (!bucket) return liveValue;
  const entry = bucket.get(key);
  if (!entry) return liveValue;
  if (Date.now() > entry.expiresAt || Math.abs(entry.value - liveValue) < 0.05) {
    bucket.delete(key);
    return liveValue;
  }
  return entry.value;
}

export function setOptimisticNumber(host: EventTarget, key: string, value: number, ttlMs = 4500): void {
  let bucket = optimisticStore.get(host);
  if (!bucket) {
    bucket = new Map();
    optimisticStore.set(host, bucket);
  }
  bucket.set(key, { value, expiresAt: Date.now() + ttlMs });
  (host as { requestUpdate?: () => void }).requestUpdate?.();
}

/** Keyboard roving focus handler for WAI-ARIA tablists (Left/Right/Home/End). */
export function handleTablistKeydown(e: KeyboardEvent): void {
  const key = e.key;
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) return;
  const list = e.currentTarget as HTMLElement | null;
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'));
  if (tabs.length < 2) return;
  const root = list.getRootNode() as Document | ShadowRoot;
  const idx = tabs.indexOf((root?.activeElement || document.activeElement) as HTMLButtonElement);
  const cur = idx >= 0 ? idx : tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
  let next = cur;
  if (key === "ArrowRight") next = (cur + 1) % tabs.length;
  else if (key === "ArrowLeft") next = (cur - 1 + tabs.length) % tabs.length;
  else if (key === "Home") next = 0;
  else if (key === "End") next = tabs.length - 1;
  e.preventDefault();
  tabs[next]?.focus();
  tabs[next]?.click();
}

/**
 * Native v4 integration entity slug map + v3.1 fallback entity lookup.
 */
export class CockpitHelper {
  public readonly prefix: string;
  public readonly vehicleName: string;
  private readonly deviceSlug: string;
  private readonly matchedMeta: Record<string, unknown>;
  private readonly matchedMetaEntityId: string | null;
  private readonly entityCache = new Map<string, string | null>();

  constructor(
    public readonly hass: HomeAssistant,
    public readonly config: CockpitCardConfig,
  ) {
    this.prefix = (config.vehicle_prefix || "ev9").trim().toLowerCase();
    this.vehicleName = (config.vehicle_name || "EV9").trim();

    // Strict multi-EV prefix matching on native v4 discovery binary_sensor so two vehicles never cross-bind
    let foundMeta: Record<string, unknown> = {};
    let foundEid: string | null = null;
    for (const [eid, st] of Object.entries(hass.states)) {
      if (!st) continue;
      if (eid.startsWith("binary_sensor.kia_") && eid.endsWith("_cockpit_hybrid_comfort_available")) {
        const attrs = st.attributes || {};
        const attrPrefix = String(attrs.kia_prefix || "").trim().toLowerCase();
        if (attrPrefix && attrPrefix === this.prefix) {
          foundMeta = attrs;
          foundEid = eid;
          break;
        }
      }
    }
    this.matchedMeta = foundMeta;
    this.matchedMetaEntityId = foundEid;

    const metaSlug = typeof foundMeta.device_slug === "string" ? foundMeta.device_slug.trim() : "";
    const derivedFromEid = foundEid
      ? foundEid.replace(/^binary_sensor\./, "").replace(/_hybrid_comfort_available$/, "")
      : "";
    const cleanName = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = derivedFromEid || metaSlug || `kia_${cleanName || this.prefix}_cockpit`;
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
   * strictly scoped to this vehicle's deviceSlug so multi-EV households never cross-bind.
   */
  public cockpitEntity(domain: string, slug: string, v3Fallback?: string): string | null {
    const cacheKey = `${domain}:${slug}`;
    if (this.entityCache.has(cacheKey)) return this.entityCache.get(cacheKey)!;

    const exact = `${domain}.${this.deviceSlug}_${slug}`;
    if (this.hass.states[exact]) {
      this.entityCache.set(cacheKey, exact);
      return exact;
    }

    // Only scan wildcard cockpit entities when no vehicle-scoped meta sensor matched (single-EV fallback)
    if (!this.matchedMetaEntityId) {
      const prefixMatch = `${domain}.kia_`;
      const suffixMatch = `_cockpit_${slug}`;
      const matches = Object.keys(this.hass.states).filter(
        (eid) => eid.startsWith(prefixMatch) && eid.endsWith(suffixMatch),
      );
      if (matches.length === 1) {
        this.entityCache.set(cacheKey, matches[0]);
        return matches[0];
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

  /** Metadata attributes exposed on KiaHybridComfortAvailableSensor (strictly matched by kia_prefix). */
  public get cockpitMeta(): Record<string, unknown> {
    if (this.matchedMetaEntityId) return this.matchedMeta;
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

  public get evseCustomEntities(): {
    power: string;
    energy: string;
    status: string;
    cost: string;
    control: string;
    amp: string;
  } {
    const s = (k: string) => (typeof this.cockpitMeta[k] === "string" ? String(this.cockpitMeta[k]).trim() : "");
    return {
      power: s("evse_power_entity"),
      energy: s("evse_energy_entity"),
      status: s("evse_status_entity"),
      cost: s("evse_cost_entity"),
      control: s("evse_control_entity"),
      amp: s("evse_amp_entity"),
    };
  }

  /** Unified remaining charge minutes across all Kia/Hyundai region sensor name variants. */
  public get estimatedChargeMinutes(): number {
    const p = this.prefix;
    for (const eid of [
      `sensor.${p}_ev_battery_charge_remaining_time`,
      `sensor.${p}_charging_time_left`,
      `sensor.${p}_ev_time_to_full_charge`,
      `sensor.${p}_ev_estimated_current_charge_duration`,
    ]) {
      const n = this.num(eid, NaN);
      if (Number.isFinite(n) && n > 0) return Math.round(n);
    }
    return 0;
  }

  /** E-GMP Vehicle-to-Load (V2L) discharge telemetry & availability. */
  public get v2l(): V2lStatus {
    const raw = this.cockpitMeta.v2l as Record<string, unknown> | undefined;
    if (raw && typeof raw === "object") {
      return {
        available: Boolean(raw.available),
        active: Boolean(raw.active),
        limit_pct: Number(raw.limit_pct ?? 20),
        min_pct: Number(raw.min_pct ?? 20),
        max_pct: Number(raw.max_pct ?? 80),
        usable_kwh: Number(raw.usable_kwh ?? 0),
        est_hours: Number(raw.est_hours ?? 0),
        limit_entity: String(raw.limit_entity || ""),
      };
    }
    return {
      available: false,
      active: false,
      limit_pct: 20,
      min_pct: 20,
      max_pct: 80,
      usable_kwh: 0,
      est_hours: 0,
      limit_entity: "",
    };
  }

  /** Local Smart Charging Orchestrator state (works in all regions including USA). */
  public get smartCharge(): SmartChargeState {
    const selMode = this.cockpitStr("select", "smart_charge_mode", "");
    const metaMode = typeof this.cockpitMeta.smart_charge_mode === "string" ? this.cockpitMeta.smart_charge_mode : "";
    return {
      mode: selMode || metaMode || "Off",
      hold: Boolean(this.cockpitMeta.smart_charge_hold),
      status: String(this.cockpitMeta.smart_charge_status || "Idle"),
      tariffEntity: String(this.cockpitMeta.tariff_entity || ""),
      tariffMaxPrice: Number(this.cockpitMeta.tariff_max_price ?? this.electricityRate),
      solarEntity: String(this.cockpitMeta.solar_surplus_entity || ""),
      solarMinKw: Number(this.cockpitMeta.solar_min_kw ?? 1.5),
    };
  }

  /** Multi-slot departure schedules (up to 3 named schedules). */
  public get departureSlots(): DepartureSlot[] {
    const raw = this.cockpitMeta.departure_slots;
    if (Array.isArray(raw) && raw.length > 0) {
      return raw
        .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === "object"))
        .slice(0, 3)
        .map((s, idx) => ({
          id: String(s.id || `slot_${idx + 1}`),
          name: String(s.name || `Slot ${idx + 1}`),
          enabled: Boolean(s.enabled),
          time: String(s.time || "07:30:00"),
          days: Array.isArray(s.days) ? s.days.map(Number) : [0, 1, 2, 3, 4],
        }));
    }
    return [
      { id: "commute", name: "Commute", enabled: true, time: "07:30:00", days: [0, 1, 2, 3, 4] },
      { id: "alternate", name: "Alternate", enabled: false, time: "08:30:00", days: [0, 1, 2, 3, 4] },
      { id: "weekend", name: "Weekend", enabled: false, time: "09:30:00", days: [5, 6] },
    ];
  }

  /** Next computed departure summary across slots & optional calendar. */
  public get nextDeparture(): NextDepartureSummary {
    const raw = this.cockpitMeta.next_departure as Record<string, unknown> | undefined;
    if (raw && typeof raw === "object") {
      return {
        enabled: Boolean(raw.enabled),
        skipped: Boolean(raw.skipped),
        slot: String(raw.slot || ""),
        ready_by: String(raw.ready_by || ""),
        weekday: String(raw.weekday || ""),
        iso: String(raw.iso || ""),
      };
    }
    return { enabled: false, skipped: false, slot: "", ready_by: "", weekday: "", iso: "" };
  }

  public get departureComfortMode(): string {
    return (
      this.cockpitStr("select", "departure_comfort_mode", "") ||
      String(this.cockpitMeta.departure_comfort_mode || "Auto by Weather")
    );
  }

  public get skipNextDeparture(): boolean {
    if (typeof this.cockpitMeta.skip_next_departure === "boolean") {
      return this.cockpitMeta.skip_next_departure;
    }
    return this.cockpitOn("switch", "skip_next_departure");
  }

  public get weatherEntity(): string {
    return String(this.cockpitMeta.weather_entity || "");
  }

  public get workdayEntity(): string {
    return String(this.cockpitMeta.workday_entity || "");
  }

  public get calendarEntity(): string {
    return String(this.cockpitMeta.calendar_entity || "");
  }

  public get apiCallsToday(): number {
    const sens = this.cockpitNum("sensor", "api_calls_today", NaN);
    if (Number.isFinite(sens)) return Math.round(sens);
    const m = Number(this.cockpitMeta.api_calls_today);
    return Number.isFinite(m) ? Math.round(m) : 0;
  }

  public get wakeGuardEnabled(): boolean {
    const sw = this.cockpitEntity("switch", "12v_wake_guard");
    if (sw) return this.isOn(sw);
    return this.cockpitMeta.wake_guard_enabled !== false;
  }

  public get wakeGuardBlock(): string {
    const metaBlk = this.cockpitMeta.wake_guard_blocked ?? this.cockpitMeta.wake_guard_block;
    if (typeof metaBlk === "string" && metaBlk.trim()) return metaBlk.trim();
    const apiEid = this.cockpitEntity("sensor", "api_calls_today");
    const attrBlk = apiEid ? this.raw(apiEid)?.attributes?.blocked_reason : undefined;
    return typeof attrBlk === "string" ? attrBlk.trim() : "";
  }

  public get commandFeedback(): { status: string; error: string; ts: number } {
    const pendEid = this.cockpitEntity("sensor", "pending_action");
    const attrs = (pendEid ? this.raw(pendEid)?.attributes : undefined) || {};
    return {
      status: String(attrs.last_status || this.cockpitMeta.last_command_status || ""),
      error: String(attrs.last_error || this.cockpitMeta.last_command_error || ""),
      ts: Number(attrs.last_ts || this.cockpitMeta.last_command_ts || 0),
    };
  }

  /** Rolling charging session history ledger (read from KiaMonthlyEnergySensor attributes). */
  public get sessionHistory(): SessionRecord[] {
    const monthEid = this.cockpitEntity("sensor", "monthly_energy", `sensor.${this.prefix}_monthly_kwh`);
    const sessions = monthEid ? this.raw(monthEid)?.attributes?.sessions : undefined;
    if (Array.isArray(sessions)) return sessions as SessionRecord[];
    return [];
  }

  /** Lifetime Home Assistant Energy Dashboard accumulators. */
  public get lifetimeEnergy(): { total: number; home: number; dcfc: number; cost: number } {
    const total = this.cockpitNum("sensor", "lifetime_charging_energy", Number(this.cockpitMeta.lifetime_kwh ?? 0));
    const home = this.cockpitNum("sensor", "lifetime_home_charging_energy", Number(this.cockpitMeta.lifetime_home_kwh ?? 0));
    const dcfc = this.cockpitNum("sensor", "lifetime_dc_fast_energy", Number(this.cockpitMeta.lifetime_dcfc_kwh ?? 0));
    const cost = this.cockpitNum("sensor", "lifetime_charging_cost", Number(this.cockpitMeta.lifetime_cost ?? 0));
    return {
      total: Number.isFinite(total) ? total : 0,
      home: Number.isFinite(home) ? home : 0,
      dcfc: Number.isFinite(dcfc) ? dcfc : 0,
      cost: Number.isFinite(cost) ? cost : 0,
    };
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

  /** Resolved departure target cabin temperature, bounds-checked for HA °F/°C unit system. */
  public get departureTemp(): number {
    const f = this.isFahrenheit;
    const lo = f ? 62 : 17;
    const hi = f ? 82 : 27;
    const staged = this.cockpitNum("number", "departure_target_temp", NaN, `input_number.${this.prefix}_departure_temp`);
    if (Number.isFinite(staged) && staged >= lo && staged <= hi) return Math.round(staged);
    return f ? 70 : 21;
  }

  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  public get currentCabinTemp(): number {
    const raw = this.raw(`climate.${this.prefix}_climate_control`)?.attributes?.current_temperature;
    if (raw === null || raw === undefined || raw === "") return NaN;
    const n = Number(raw);
    return Number.isFinite(n) ? n : NaN;
  }

  /** Outdoor ambient temperature from configured weather entity, Kia sensor, or HA weather.*. */
  public get outdoorTemp(): number {
    const cfgWeather = this.weatherEntity;
    if (cfgWeather) {
      const st = this.raw(cfgWeather);
      const rawT = cfgWeather.startsWith("weather.") ? st?.attributes?.temperature : st?.state;
      const n = Number(rawT);
      if (Number.isFinite(n)) return n;
    }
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

  public get pendingPhase(): string {
    const metaPhase = String(this.cockpitMeta.pending_phase || "").trim();
    if (metaPhase) return metaPhase;
    const st = this.cockpitEntity("sensor", "pending_action");
    return st ? String(this.raw(st)?.attributes?.phase || "") : "";
  }

  public get pendingStartedTs(): number {
    const raw = Number(this.cockpitMeta.pending_started_ts);
    if (Number.isFinite(raw) && raw > 0) return raw;
    const st = this.cockpitEntity("sensor", "pending_action");
    const a = st ? Number(this.raw(st)?.attributes?.started_ts) : 0;
    return Number.isFinite(a) ? a : 0;
  }

  public get humanMode(): boolean {
    return this.cockpitMeta.human_mode !== false;
  }

  public get welcomeDismissed(): boolean {
    return this.cockpitMeta.welcome_dismissed === true;
  }

  public get dockSlots(): string[] {
    const raw = this.cockpitMeta.dock_slots;
    if (Array.isArray(raw) && raw.length === 4) {
      return raw.map((s) => String(s));
    }
    return ["lock", "climate", "port", "location"];
  }

  public get dockCustomEntity(): string {
    return String(this.cockpitMeta.dock_custom_entity || "").trim();
  }

  public get dockCustomLabel(): string {
    return String(this.cockpitMeta.dock_custom_label || "Garage").trim() || "Garage";
  }

  public get iceMpg(): number {
    const v = Number(this.cockpitMeta.ice_mpg);
    return Number.isFinite(v) && v >= 8 ? v : 26;
  }

  public get gasPriceEntity(): string {
    return String(this.cockpitMeta.gas_price_entity || "").trim();
  }

  public get gasPrice(): number {
    const v = Number(this.cockpitMeta.gas_price);
    return Number.isFinite(v) && v > 0 ? v : 3.65;
  }

  public get effectiveGasPrice(): number {
    const eid = this.gasPriceEntity;
    if (eid) {
      const live = this.num(eid, NaN);
      if (Number.isFinite(live) && live > 0) return live;
    }
    return this.gasPrice;
  }

  public get cabinMode(): "Standard" | "Pet / Keep" | "Camp / V2L" {
    const v = String(this.cockpitMeta.cabin_mode || "Standard");
    if (v === "Pet / Keep" || v === "Camp / V2L") return v;
    return "Standard";
  }

  public get adhocLeaveAt(): string {
    return String(this.cockpitMeta.adhoc_leave_at || "").trim();
  }

  public get adhocLeaveMinutes(): number {
    const v = Number(this.cockpitMeta.adhoc_leave_minutes);
    return Number.isFinite(v) && v > 0 ? v : 0;
  }

  public get lifetimeSolarKwh(): number {
    const v = Number(this.cockpitMeta.lifetime_solar_kwh);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  }

  /**
   * Return sorted domain-filtered Home Assistant entities for zero-typing friendly entity pickers.
   */
  public entitiesForDomains(domains: string[]): Array<{ entity_id: string; name: string; state: string }> {
    const set = new Set(domains);
    const out: Array<{ entity_id: string; name: string; state: string }> = [];
    for (const [eid, st] of Object.entries(this.hass.states || {})) {
      if (!st) continue;
      const dom = eid.split(".")[0];
      if (!set.has(dom)) continue;
      const fn = String((st.attributes as Record<string, unknown>)?.friendly_name || eid);
      out.push({ entity_id: eid, name: fn, state: String(st.state || "") });
    }
    out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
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

export interface UndoRequest {
  label: string;
  delayMs?: number;
  onExecute: () => void;
  onUndo?: () => void;
}

export function requestUndoAction(host: EventTarget, req: UndoRequest): void {
  host.dispatchEvent(
    new CustomEvent<UndoRequest>("kia-undo-action", {
      detail: req,
      bubbles: true,
      composed: true,
    }),
  );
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
