/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zt = globalThis, ti = zt.ShadowRoot && (zt.ShadyCSS === void 0 || zt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ii = Symbol(), yi = /* @__PURE__ */ new WeakMap();
let Ii = class {
  constructor(e, t, a) {
    if (this._$cssResult$ = !0, a !== ii) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ti && e === void 0) {
      const a = t !== void 0 && t.length === 1;
      a && (e = yi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), a && yi.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const da = (i) => new Ii(typeof i == "string" ? i : i + "", void 0, ii), Ee = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((a, r, n) => a + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[n + 1], i[0]);
  return new Ii(t, i, ii);
}, pa = (i, e) => {
  if (ti) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const a = document.createElement("style"), r = zt.litNonce;
    r !== void 0 && a.setAttribute("nonce", r), a.textContent = t.cssText, i.appendChild(a);
  }
}, xi = ti ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const a of e.cssRules) t += a.cssText;
  return da(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: va, defineProperty: ua, getOwnPropertyDescriptor: ma, getOwnPropertyNames: ga, getOwnPropertySymbols: ba, getPrototypeOf: ha } = Object, Fe = globalThis, _i = Fe.trustedTypes, ka = _i ? _i.emptyScript : "", Gt = Fe.reactiveElementPolyfillSupport, kt = (i, e) => i, Pt = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? ka : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, ai = (i, e) => !va(i, e), $i = { attribute: !0, type: String, converter: Pt, reflect: !1, useDefault: !1, hasChanged: ai };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Fe.litPropertyMetadata ?? (Fe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let nt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = $i) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const a = Symbol(), r = this.getPropertyDescriptor(e, a, t);
      r !== void 0 && ua(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, a) {
    const { get: r, set: n } = ma(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: r, set(s) {
      const o = r == null ? void 0 : r.call(this);
      n == null || n.call(this, s), this.requestUpdate(e, o, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? $i;
  }
  static _$Ei() {
    if (this.hasOwnProperty(kt("elementProperties"))) return;
    const e = ha(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(kt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(kt("properties"))) {
      const t = this.properties, a = [...ga(t), ...ba(t)];
      for (const r of a) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [a, r] of t) this.elementProperties.set(a, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, a] of this.elementProperties) {
      const r = this._$Eu(t, a);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const a = new Set(e.flat(1 / 0).reverse());
      for (const r of a) t.unshift(xi(r));
    } else e !== void 0 && t.push(xi(e));
    return t;
  }
  static _$Eu(e, t) {
    const a = t.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const a of t.keys()) this.hasOwnProperty(a) && (e.set(a, this[a]), delete this[a]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return pa(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var a;
      return (a = t.hostConnected) == null ? void 0 : a.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var a;
      return (a = t.hostDisconnected) == null ? void 0 : a.call(t);
    });
  }
  attributeChangedCallback(e, t, a) {
    this._$AK(e, a);
  }
  _$ET(e, t) {
    var n;
    const a = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, a);
    if (r !== void 0 && a.reflect === !0) {
      const s = (((n = a.converter) == null ? void 0 : n.toAttribute) !== void 0 ? a.converter : Pt).toAttribute(t, a.type);
      this._$Em = e, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var n, s;
    const a = this.constructor, r = a._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = a.getPropertyOptions(r), c = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((n = o.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? o.converter : Pt;
      this._$Em = r;
      const u = c.fromAttribute(t, o.type);
      this[r] = u ?? ((s = this._$Ej) == null ? void 0 : s.get(r)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, t, a, r = !1, n) {
    var s;
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (n = this[e]), a ?? (a = o.getPropertyOptions(e)), !((a.hasChanged ?? ai)(n, t) || a.useDefault && a.reflect && n === ((s = this._$Ej) == null ? void 0 : s.get(e)) && !this.hasAttribute(o._$Eu(e, a)))) return;
      this.C(e, t, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: a, reflect: r, wrapped: n }, s) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), n !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || a || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var a;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, s] of this._$Ep) this[n] = s;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [n, s] of r) {
        const { wrapped: o } = s, c = this[n];
        o !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, s, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (a = this._$EO) == null || a.forEach((r) => {
        var n;
        return (n = r.hostUpdate) == null ? void 0 : n.call(r);
      }), this.update(t)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((a) => {
      var r;
      return (r = a.hostUpdated) == null ? void 0 : r.call(a);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
nt.elementStyles = [], nt.shadowRootOptions = { mode: "open" }, nt[kt("elementProperties")] = /* @__PURE__ */ new Map(), nt[kt("finalized")] = /* @__PURE__ */ new Map(), Gt == null || Gt({ ReactiveElement: nt }), (Fe.reactiveElementVersions ?? (Fe.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = globalThis, wi = (i) => i, Lt = ft.trustedTypes, Ci = Lt ? Lt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Bi = "$lit$", Re = `lit$${Math.random().toFixed(9).slice(2)}$`, ji = "?" + Re, fa = `<${ji}>`, qe = document, yt = () => qe.createComment(""), xt = (i) => i === null || typeof i != "object" && typeof i != "function", ri = Array.isArray, ya = (i) => ri(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", qt = `[ 	
\f\r]`, gt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Si = /-->/g, Ei = />/g, Ue = RegExp(`>|${qt}(?:([^\\s"'>=/]+)(${qt}*=${qt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Mi = /'/g, Ai = /"/g, Ki = /^(?:script|style|textarea|title)$/i, Gi = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), l = Gi(1), ae = Gi(2), ot = Symbol.for("lit-noChange"), k = Symbol.for("lit-nothing"), Oi = /* @__PURE__ */ new WeakMap(), Be = qe.createTreeWalker(qe, 129);
function qi(i, e) {
  if (!ri(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ci !== void 0 ? Ci.createHTML(e) : e;
}
const xa = (i, e) => {
  const t = i.length - 1, a = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = gt;
  for (let o = 0; o < t; o++) {
    const c = i[o];
    let u, v, d = -1, b = 0;
    for (; b < c.length && (s.lastIndex = b, v = s.exec(c), v !== null); ) b = s.lastIndex, s === gt ? v[1] === "!--" ? s = Si : v[1] !== void 0 ? s = Ei : v[2] !== void 0 ? (Ki.test(v[2]) && (r = RegExp("</" + v[2], "g")), s = Ue) : v[3] !== void 0 && (s = Ue) : s === Ue ? v[0] === ">" ? (s = r ?? gt, d = -1) : v[1] === void 0 ? d = -2 : (d = s.lastIndex - v[2].length, u = v[1], s = v[3] === void 0 ? Ue : v[3] === '"' ? Ai : Mi) : s === Ai || s === Mi ? s = Ue : s === Si || s === Ei ? s = gt : (s = Ue, r = void 0);
    const h = s === Ue && i[o + 1].startsWith("/>") ? " " : "";
    n += s === gt ? c + fa : d >= 0 ? (a.push(u), c.slice(0, d) + Bi + c.slice(d) + Re + h) : c + Re + (d === -2 ? o : h);
  }
  return [qi(i, n + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), a];
};
class _t {
  constructor({ strings: e, _$litType$: t }, a) {
    let r;
    this.parts = [];
    let n = 0, s = 0;
    const o = e.length - 1, c = this.parts, [u, v] = xa(e, t);
    if (this.el = _t.createElement(u, a), Be.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (r = Be.nextNode()) !== null && c.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const d of r.getAttributeNames()) if (d.endsWith(Bi)) {
          const b = v[s++], h = r.getAttribute(d).split(Re), y = /([.?@])?(.*)/.exec(b);
          c.push({ type: 1, index: n, name: y[2], strings: h, ctor: y[1] === "." ? $a : y[1] === "?" ? wa : y[1] === "@" ? Ca : Rt }), r.removeAttribute(d);
        } else d.startsWith(Re) && (c.push({ type: 6, index: n }), r.removeAttribute(d));
        if (Ki.test(r.tagName)) {
          const d = r.textContent.split(Re), b = d.length - 1;
          if (b > 0) {
            r.textContent = Lt ? Lt.emptyScript : "";
            for (let h = 0; h < b; h++) r.append(d[h], yt()), Be.nextNode(), c.push({ type: 2, index: ++n });
            r.append(d[b], yt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ji) c.push({ type: 2, index: n });
      else {
        let d = -1;
        for (; (d = r.data.indexOf(Re, d + 1)) !== -1; ) c.push({ type: 7, index: n }), d += Re.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const a = qe.createElement("template");
    return a.innerHTML = e, a;
  }
}
function ct(i, e, t = i, a) {
  var s, o;
  if (e === ot) return e;
  let r = a !== void 0 ? (s = t._$Co) == null ? void 0 : s[a] : t._$Cl;
  const n = xt(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), n === void 0 ? r = void 0 : (r = new n(i), r._$AT(i, t, a)), a !== void 0 ? (t._$Co ?? (t._$Co = []))[a] = r : t._$Cl = r), r !== void 0 && (e = ct(i, r._$AS(i, e.values), r, a)), e;
}
class _a {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: a } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? qe).importNode(t, !0);
    Be.currentNode = r;
    let n = Be.nextNode(), s = 0, o = 0, c = a[0];
    for (; c !== void 0; ) {
      if (s === c.index) {
        let u;
        c.type === 2 ? u = new wt(n, n.nextSibling, this, e) : c.type === 1 ? u = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (u = new Sa(n, this, e)), this._$AV.push(u), c = a[++o];
      }
      s !== (c == null ? void 0 : c.index) && (n = Be.nextNode(), s++);
    }
    return Be.currentNode = qe, r;
  }
  p(e) {
    let t = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(e, a, t), t += a.strings.length - 2) : a._$AI(e[t])), t++;
  }
}
class wt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, a, r) {
    this.type = 2, this._$AH = k, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = a, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = ct(this, e, t), xt(e) ? e === k || e == null || e === "" ? (this._$AH !== k && this._$AR(), this._$AH = k) : e !== this._$AH && e !== ot && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ya(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== k && xt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(qe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: t, _$litType$: a } = e, r = typeof a == "number" ? this._$AC(e) : (a.el === void 0 && (a.el = _t.createElement(qi(a.h, a.h[0]), this.options)), a);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(t);
    else {
      const s = new _a(r, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = Oi.get(e.strings);
    return t === void 0 && Oi.set(e.strings, t = new _t(e)), t;
  }
  k(e) {
    ri(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let a, r = 0;
    for (const n of e) r === t.length ? t.push(a = new wt(this.O(yt()), this.O(yt()), this, this.options)) : a = t[r], a._$AI(n), r++;
    r < t.length && (this._$AR(a && a._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = wi(e).nextSibling;
      wi(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, a, r, n) {
    this.type = 1, this._$AH = k, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = n, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = k;
  }
  _$AI(e, t = this, a, r) {
    const n = this.strings;
    let s = !1;
    if (n === void 0) e = ct(this, e, t, 0), s = !xt(e) || e !== this._$AH && e !== ot, s && (this._$AH = e);
    else {
      const o = e;
      let c, u;
      for (e = n[0], c = 0; c < n.length - 1; c++) u = ct(this, o[a + c], t, c), u === ot && (u = this._$AH[c]), s || (s = !xt(u) || u !== this._$AH[c]), u === k ? e = k : e !== k && (e += (u ?? "") + n[c + 1]), this._$AH[c] = u;
    }
    s && !r && this.j(e);
  }
  j(e) {
    e === k ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class $a extends Rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === k ? void 0 : e;
  }
}
class wa extends Rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== k);
  }
}
class Ca extends Rt {
  constructor(e, t, a, r, n) {
    super(e, t, a, r, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ct(this, e, t, 0) ?? k) === ot) return;
    const a = this._$AH, r = e === k && a !== k || e.capture !== a.capture || e.once !== a.once || e.passive !== a.passive, n = e !== k && (a === k || r);
    r && this.element.removeEventListener(this.name, this, a), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Sa {
  constructor(e, t, a) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ct(this, e);
  }
}
const Yt = ft.litHtmlPolyfillSupport;
Yt == null || Yt(_t, wt), (ft.litHtmlVersions ?? (ft.litHtmlVersions = [])).push("3.3.3");
const Ea = (i, e, t) => {
  const a = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = a._$litPart$;
  if (r === void 0) {
    const n = (t == null ? void 0 : t.renderBefore) ?? null;
    a._$litPart$ = r = new wt(e.insertBefore(yt(), n), n, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const je = globalThis;
class Ke extends nt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ea(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return ot;
  }
}
var Ui;
Ke._$litElement$ = !0, Ke.finalized = !0, (Ui = je.litElementHydrateSupport) == null || Ui.call(je, { LitElement: Ke });
const Qt = je.litElementPolyfillSupport;
Qt == null || Qt({ LitElement: Ke });
(je.litElementVersions ?? (je.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ni = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ma = { attribute: !0, type: String, converter: Pt, reflect: !1, hasChanged: ai }, Aa = (i = Ma, e, t) => {
  const { kind: a, metadata: r } = t;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), a === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(t.name, i), a === "accessor") {
    const { name: s } = t;
    return { set(o) {
      const c = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(s, c, i, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(s, void 0, i, o), o;
    } };
  }
  if (a === "setter") {
    const { name: s } = t;
    return function(o) {
      const c = this[s];
      e.call(this, o), this.requestUpdate(s, c, i, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function Oe(i) {
  return (e, t) => typeof t == "object" ? Aa(i, e, t) : ((a, r, n) => {
    const s = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, a), s ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ye(i) {
  return Oe({ ...i, state: !0, attribute: !1 });
}
const Yi = Ee`
  @layer tokens, base, components, responsive;

  @layer tokens {
    :host {
      display: block;
      container-type: inline-size;
      color-scheme: light dark;
      box-sizing: border-box;
      font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);

      /* Light / Dark raw pairs */
      --_bg-card-top-l: #ffffff;
      --_bg-card-top-d: #111c2b;
      --_bg-card-bot-l: #f8fafc;
      --_bg-card-bot-d: #070b11;
      --_inset-l: #f1f5f9;
      --_inset-d: rgba(255, 255, 255, 0.05);
      --_inset-alt-l: #f8fafc;
      --_inset-alt-d: rgba(255, 255, 255, 0.032);
      --_pill-bg-l: #ffffff;
      --_pill-bg-d: rgba(255, 255, 255, 0.085);
      --_border-l: rgba(15, 23, 42, 0.10);
      --_border-d: rgba(255, 255, 255, 0.11);
      --_border-soft-l: rgba(15, 23, 42, 0.075);
      --_border-soft-d: rgba(255, 255, 255, 0.075);
      --_text-pri-l: #0f172a;
      --_text-pri-d: #f8fafc;
      --_text-sec-l: #334155;
      --_text-sec-d: #9fb0c7;
      --_text-mut-l: #475569;
      --_text-mut-d: #8b9cb5;
      --_sky-l: #0369a1;
      --_sky-d: #38bdf8;
      --_emerald-l: #15803d;
      --_emerald-d: #4ade80;
      --_amber-l: #b45309;
      --_amber-d: #fbbf24;
      --_orange-l: #c2410c;
      --_orange-d: #fb923c;
      --_danger-l: #dc2626;
      --_danger-d: #f43f5e;
      --_purple-l: #6d28d9;
      --_purple-d: #c084fc;
      --_shadow-card-l: 0 2px 12px rgba(15, 23, 42, 0.055), 0 1px 2px rgba(15, 23, 42, 0.04);
      --_shadow-card-d: inset 0 1px 0 rgba(255, 255, 255, 0.08);

      /* Default light fallback before light-dark() */
      --kia-card-top: var(--_bg-card-top-l);
      --kia-card-bot: var(--_bg-card-bot-l);
      --kia-inset: var(--_inset-l);
      --kia-inset-alt: var(--_inset-alt-l);
      --kia-pill-bg: var(--_pill-bg-l);
      --kia-border: var(--_border-l);
      --kia-border-soft: var(--_border-soft-l);
      --kia-text-primary: var(--_text-pri-l);
      --kia-text-secondary: var(--_text-sec-l);
      --kia-text-muted: var(--_text-mut-l);
      --kia-accent-sky: var(--_sky-l);
      --kia-accent-emerald: var(--_emerald-l);
      --kia-accent-amber: var(--_amber-l);
      --kia-accent-orange: var(--_orange-l);
      --kia-accent-danger: var(--_danger-l);
      --kia-accent-purple: var(--_purple-l);
      --kia-shadow-card: var(--_shadow-card-l);
      --kia-radius-lg: 24px;
      --kia-radius-md: 18px;
      --kia-radius-sm: 12px;

      @media (prefers-color-scheme: dark) {
        --kia-card-top: var(--_bg-card-top-d);
        --kia-card-bot: var(--_bg-card-bot-d);
        --kia-inset: var(--_inset-d);
        --kia-inset-alt: var(--_inset-alt-d);
        --kia-pill-bg: var(--_pill-bg-d);
        --kia-border: var(--_border-d);
        --kia-border-soft: var(--_border-soft-d);
        --kia-text-primary: var(--_text-pri-d);
        --kia-text-secondary: var(--_text-sec-d);
        --kia-text-muted: var(--_text-mut-d);
        --kia-accent-sky: var(--_sky-d);
        --kia-accent-emerald: var(--_emerald-d);
        --kia-accent-amber: var(--_amber-d);
        --kia-accent-orange: var(--_orange-d);
        --kia-accent-danger: var(--_danger-d);
        --kia-accent-purple: var(--_purple-d);
        --kia-shadow-card: var(--_shadow-card-d);
      }

      @supports (color: light-dark(white, black)) {
        --kia-card-top: light-dark(var(--_bg-card-top-l), var(--_bg-card-top-d));
        --kia-card-bot: light-dark(var(--_bg-card-bot-l), var(--_bg-card-bot-d));
        --kia-inset: light-dark(var(--_inset-l), var(--_inset-d));
        --kia-inset-alt: light-dark(var(--_inset-alt-l), var(--_inset-alt-d));
        --kia-pill-bg: light-dark(var(--_pill-bg-l), var(--_pill-bg-d));
        --kia-border: light-dark(var(--_border-l), var(--_border-d));
        --kia-border-soft: light-dark(var(--_border-soft-l), var(--_border-soft-d));
        --kia-text-primary: light-dark(var(--_text-pri-l), var(--_text-pri-d));
        --kia-text-secondary: light-dark(var(--_text-sec-l), var(--_text-sec-d));
        --kia-text-muted: light-dark(var(--_text-mut-l), var(--_text-mut-d));
        --kia-accent-sky: light-dark(var(--_sky-l), var(--_sky-d));
        --kia-accent-emerald: light-dark(var(--_emerald-l), var(--_emerald-d));
        --kia-accent-amber: light-dark(var(--_amber-l), var(--_amber-d));
        --kia-accent-orange: light-dark(var(--_orange-l), var(--_orange-d));
        --kia-accent-danger: light-dark(var(--_danger-l), var(--_danger-d));
        --kia-accent-purple: light-dark(var(--_purple-l), var(--_purple-d));
      }

      --kia-surface-card: linear-gradient(160deg, var(--kia-card-top) 0%, var(--kia-card-bot) 100%);
      --kia-surface-glass: light-dark(#ffffff, rgba(15, 24, 38, 0.84));
      --kia-surface-pill-track: light-dark(#f1f5f9, rgba(7, 12, 20, 0.66));
      --kia-surface-hero: radial-gradient(
        ellipse at 50% 0%,
        light-dark(#d8e0eb, #1e4066) 0%,
        light-dark(#edf1f6, #0b1524) 55%,
        light-dark(#f8fafc, #060b13) 100%
      );
      accent-color: var(--kia-accent-sky);
    }

    :host([theme-mode="Light"]) {
      color-scheme: light;
      --kia-shadow-card: var(--_shadow-card-l);
    }

    :host([theme-mode="Dark"]) {
      color-scheme: dark;
      --kia-shadow-card: var(--_shadow-card-d);
    }

    /* v4.2 Atelier Material Palettes: True Warm Alabaster Paper (Light) & Neutral Carbon Atelier (Dark) */
    :host([ui-version="4.2"]) {
      --_v42-canvas-l: #f4f2ee;
      --_v42-canvas-d: #090b0e;
      --_v42-surface-l: #fcfbf9;
      --_v42-surface-d: #10141b;
      --_v42-elev-l: #ffffff;
      --_v42-elev-d: #161c26;
      --_v42-inset-l: rgba(23, 22, 20, 0.038);
      --_v42-inset-d: rgba(255, 255, 255, 0.042);
      --_v42-hairline-l: rgba(23, 22, 20, 0.085);
      --_v42-hairline-d: rgba(255, 255, 255, 0.088);
      --_v42-hairline-strong-l: rgba(23, 22, 20, 0.16);
      --_v42-hairline-strong-d: rgba(255, 255, 255, 0.16);
      --_v42-ink-l: #171614;
      --_v42-ink-d: #f5f7fa;
      --_v42-ink2-l: #4a4741;
      --_v42-ink2-d: #b8c2d1;
      --_v42-muted-l: #78736a;
      --_v42-muted-d: #8490a3;
      --_v42-em-l: #0d8a5f;
      --_v42-em-d: #34d399;
      --_v42-sky-l: #0273a8;
      --_v42-sky-d: #38bdf8;
      --_v42-amb-l: #b45309;
      --_v42-amb-d: #f59e0b;
      --_v42-warm-l: #d95d1e;
      --_v42-warm-d: #fb923c;
      --_v42-danger-l: #c9372c;
      --_v42-danger-d: #f87171;
      --_v42-track-l: rgba(23, 22, 20, 0.10);
      --_v42-track-d: rgba(255, 255, 255, 0.10);

      --v42-canvas: light-dark(var(--_v42-canvas-l), var(--_v42-canvas-d));
      --v42-surface: light-dark(var(--_v42-surface-l), var(--_v42-surface-d));
      --v42-elev: light-dark(var(--_v42-elev-l), var(--_v42-elev-d));
      --v42-inset: light-dark(var(--_v42-inset-l), var(--_v42-inset-d));
      --v42-hairline: light-dark(var(--_v42-hairline-l), var(--_v42-hairline-d));
      --v42-hairline-strong: light-dark(var(--_v42-hairline-strong-l), var(--_v42-hairline-strong-d));
      --v42-ink: light-dark(var(--_v42-ink-l), var(--_v42-ink-d));
      --v42-ink2: light-dark(var(--_v42-ink2-l), var(--_v42-ink2-d));
      --v42-muted: light-dark(var(--_v42-muted-l), var(--_v42-muted-d));
      --v42-emerald: light-dark(var(--_v42-em-l), var(--_v42-em-d));
      --v42-sky: light-dark(var(--_v42-sky-l), var(--_v42-sky-d));
      --v42-amber: light-dark(var(--_v42-amb-l), var(--_v42-amb-d));
      --v42-warm: light-dark(var(--_v42-warm-l), var(--_v42-warm-d));
      --v42-danger: light-dark(var(--_v42-danger-l), var(--_v42-danger-d));
      --v42-track: light-dark(var(--_v42-track-l), var(--_v42-track-d));
      --v42-hero-light: radial-gradient(
        ellipse 74% 48% at 50% 34%,
        light-dark(rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.065)) 0%,
        transparent 72%
      );
      --v42-ground-shadow: radial-gradient(
        ellipse 56% 12% at 50% 84%,
        light-dark(rgba(23, 22, 20, 0.18), rgba(0, 0, 0, 0.72)) 0%,
        transparent 72%
      );

      /* Align shared tokens so any reused sub-component (dialog/toast/embeds) matches Warm Alabaster / Carbon */
      --kia-card-top: var(--v42-surface);
      --kia-card-bot: var(--v42-surface);
      --kia-surface-card: var(--v42-surface);
      --kia-inset: var(--v42-inset);
      --kia-border: var(--v42-hairline);
      --kia-border-soft: var(--v42-hairline);
      --kia-text-primary: var(--v42-ink);
      --kia-text-secondary: var(--v42-ink2);
      --kia-text-muted: var(--v42-muted);
      --kia-accent-emerald: var(--v42-emerald);
      --kia-accent-sky: var(--v42-sky);
      --kia-accent-amber: var(--v42-amber);
      --kia-accent-orange: var(--v42-warm);
      --kia-accent-danger: var(--v42-danger);
    }
  }

  @layer base {
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button,
    input,
    select {
      font: inherit;
      color: inherit;
    }

    button {
      background: transparent;
      border: none;
      margin: 0;
      padding: 0;
      text-align: inherit;
    }

    input[type="range"] {
      width: 100%;
      accent-color: var(--kia-accent-sky);
      cursor: pointer;
    }
  }

  @layer components {
    .kia-shell {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
      max-width: 1360px;
      margin: 0 auto;
      padding: 8px 10px 14px;
      color: var(--kia-text-primary);
    }

    .kia-studio {
      display: flex;
      flex-direction: column;
      gap: 13px;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
      padding: 10px 12px 18px;
      color: var(--kia-text-primary);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-view-enter 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .kia-studio-col {
      display: flex;
      flex-direction: column;
      gap: 13px;
      min-width: 0;
    }

    .studio-span-2 {
      min-width: 0;
    }

    .kia-tab-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
    }

    .kia-tab-bar.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .kia-tab-btn {
      height: 36px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      padding: 0 5px;
      gap: 5px;
    }

    .kia-tab-btn.active {
      background: var(--kia-surface-card);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
      color: var(--kia-accent-sky);
      font-weight: 800;
      box-shadow: var(--kia-shadow-card);
    }

    .kia-tab-dot {
      width: 6.5px;
      height: 6.5px;
      border-radius: 999px;
      display: inline-block;
      flex-shrink: 0;
    }

    .kia-tab-dot.danger {
      background: var(--kia-accent-danger);
      box-shadow: 0 0 6px color-mix(in srgb, var(--kia-accent-danger) 65%, transparent);
    }

    .kia-tab-dot.amber {
      background: var(--kia-accent-amber);
      box-shadow: 0 0 6px color-mix(in srgb, var(--kia-accent-amber) 60%, transparent);
    }

    .kia-tab-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      line-height: 1;
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 15%, transparent);
      border: 1px solid color-mix(in srgb, var(--kia-accent-emerald) 38%, transparent);
    }

    .kia-tab-panel-hidden {
      display: none;
    }

    .kia-card {
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: var(--kia-radius-md);
      padding: 15px 16px;
      overflow: hidden;
    }

    .kia-card-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 11px;
    }

    .kia-eyebrow {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.09em;
      color: var(--kia-accent-sky);
      text-transform: uppercase;
      white-space: nowrap;
    }

    .kia-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.03em;
      padding: 3.5px 9px;
      border-radius: 999px;
      line-height: 1.05;
      white-space: nowrap;
      border: 1px solid var(--kia-border);
      background: var(--kia-inset);
      color: var(--kia-text-secondary);
    }

    .kia-badge.sky {
      color: var(--kia-accent-sky);
      background: color-mix(in srgb, var(--kia-accent-sky) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 36%, transparent);
    }

    .kia-badge.emerald {
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 38%, transparent);
    }

    .kia-badge.orange {
      color: var(--kia-accent-orange);
      background: color-mix(in srgb, var(--kia-accent-orange) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-orange) 38%, transparent);
    }

    .kia-badge.amber {
      color: var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 40%, transparent);
    }

    .kia-badge.danger {
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 13%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 40%, transparent);
    }

    .kia-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
      cursor: pointer;
      transition:
        background 140ms ease,
        border-color 140ms ease,
        color 140ms ease,
        filter 120ms ease;
      @media (prefers-reduced-motion: no-preference) {
        transition:
          transform 95ms cubic-bezier(0.2, 0.8, 0.2, 1),
          filter 120ms ease,
          background 150ms ease,
          border-color 150ms ease;
      }
    }

    .kia-btn:active {
      filter: brightness(1.09);
      @media (prefers-reduced-motion: no-preference) {
        transform: scale(0.968);
      }
    }

    .kia-btn:focus-visible {
      outline: 2px solid var(--kia-accent-sky);
      outline-offset: 2px;
    }

    .kia-pill-btn {
      height: 36px;
      padding: 0 10px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    .kia-pill-btn.active-sky {
      color: var(--kia-accent-sky);
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 46%, transparent);
    }

    .kia-pill-btn.active-emerald {
      color: var(--kia-accent-emerald);
      background: color-mix(in srgb, var(--kia-accent-emerald) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 46%, transparent);
    }

    .kia-pill-btn.active-orange {
      color: var(--kia-accent-orange);
      background: color-mix(in srgb, var(--kia-accent-orange) 15%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-orange) 46%, transparent);
    }

    .kia-pill-btn.active-amber {
      color: var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 15%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 50%, transparent);
    }

    .kia-pill-btn.active-danger {
      color: var(--kia-accent-danger);
      background: color-mix(in srgb, var(--kia-accent-danger) 14%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 46%, transparent);
    }

    .kia-stepper {
      display: grid;
      grid-template-columns: 34px 1fr 34px;
      align-items: center;
      gap: 4px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border-soft);
      border-radius: 999px;
      padding: 3px;
      width: 100%;
    }

    .kia-step-btn {
      width: 34px;
      height: 32px;
      border-radius: 999px;
      background: var(--kia-pill-bg);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-primary);
    }

    .kia-step-val {
      text-align: center;
      font-size: 13.5px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    .kia-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .kia-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .kia-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }

    /* Flex-aligned KPI tile baselines so adjacent metric cards align identically */
    .kia-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 13px;
      padding: 10px 7px;
      text-align: center;
      min-width: 0;
    }

    .kia-tile-cap {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.05em;
      color: var(--kia-text-secondary);
      text-transform: uppercase;
      line-height: 1.15;
    }

    .kia-tile-val {
      font-size: 15.5px;
      font-weight: 700;
      margin-top: 4px;
      font-variant-numeric: tabular-nums;
      color: var(--kia-text-primary);
      line-height: 1.15;
    }

    .kia-tile-sub {
      font-size: 10px;
      font-weight: 600;
      color: var(--kia-text-muted);
      margin-top: 3px;
      line-height: 1.15;
    }

    .kia-num {
      font-variant-numeric: tabular-nums;
    }

    ha-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* ── Native <dialog> Atelier Confirmation Sheet (Modern Web Guidance) ── */
    dialog.kia-confirm-dialog {
      border: 1px solid var(--kia-border);
      border-radius: 22px;
      background: var(--kia-surface-card);
      color: var(--kia-text-primary);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.48);
      padding: 20px;
      width: min(360px, calc(100vw - 32px));
      max-width: 100%;
      margin: auto;
    }

    dialog.kia-confirm-dialog:modal {
      overscroll-behavior: contain;
    }

    dialog.kia-confirm-dialog::backdrop {
      background: rgba(6, 11, 19, 0.62);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      overflow: hidden;
      overscroll-behavior: contain;
    }

    dialog.kia-confirm-dialog[open] {
      display: flex;
      flex-direction: column;
      gap: 14px;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-dialog-in 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .kia-confirm-title {
      margin: 0;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.01em;
      color: var(--kia-text-primary);
      line-height: 1.25;
    }

    .kia-confirm-msg {
      margin: 0;
      font-size: 13px;
      font-weight: 500;
      line-height: 1.45;
      color: var(--kia-text-secondary);
    }

    .kia-confirm-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 2px;
    }

    .kia-confirm-btn {
      height: 42px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 700;
      border: 1px solid var(--kia-border);
      background: var(--kia-inset);
      color: var(--kia-text-primary);
    }

    .kia-confirm-btn.tone-danger {
      background: color-mix(in srgb, var(--kia-accent-danger) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-danger) 55%, transparent);
      color: var(--kia-accent-danger);
    }

    .kia-confirm-btn.tone-amber {
      background: color-mix(in srgb, var(--kia-accent-amber) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-amber) 55%, transparent);
      color: var(--kia-accent-amber);
    }

    .kia-confirm-btn.tone-emerald {
      background: color-mix(in srgb, var(--kia-accent-emerald) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 55%, transparent);
      color: var(--kia-accent-emerald);
    }

    .kia-confirm-btn.tone-sky {
      background: color-mix(in srgb, var(--kia-accent-sky) 18%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 55%, transparent);
      color: var(--kia-accent-sky);
    }

    /* ── Non-Blocking Accessible Toast Region ── */
    .kia-toast-region {
      position: fixed;
      left: 50%;
      bottom: max(18px, env(safe-area-inset-bottom, 18px));
      transform: translateX(-50%);
      z-index: 9999;
      pointer-events: none;
      width: min(380px, calc(100vw - 24px));
      display: flex;
      justify-content: center;
    }

    .kia-toast {
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px 10px 14px;
      border-radius: 14px;
      background: light-dark(rgba(15, 23, 42, 0.94), rgba(15, 24, 38, 0.96));
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.36);
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.3;
      max-width: 100%;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-dialog-in 150ms ease-out;
      }
    }

    .kia-toast.tone-error {
      border-color: color-mix(in srgb, var(--kia-accent-danger) 65%, transparent);
    }

    .kia-toast.tone-warning {
      border-color: color-mix(in srgb, var(--kia-accent-amber) 65%, transparent);
    }

    .kia-toast.tone-success {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 65%, transparent);
    }

    .kia-toast-close {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      color: #cbd5e1;
      background: rgba(255, 255, 255, 0.1);
      flex-shrink: 0;
    }

    @keyframes kia-view-enter {
      from {
        opacity: 0.01;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes kia-dialog-in {
      from {
        opacity: 0.01;
        transform: scale(0.96);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes kia-dash-flow {
      to {
        stroke-dashoffset: -28;
      }
    }

    @keyframes kia-pulse-ring {
      0% {
        transform: scale(0.65);
        opacity: 0.85;
      }
      100% {
        transform: scale(1.9);
        opacity: 0;
      }
    }

    @keyframes kia-shimmer {
      0%,
      100% {
        opacity: 0.68;
      }
      50% {
        opacity: 1;
      }
    }
  }

  @layer responsive {
    @container (min-width: 840px) {
      .kia-studio {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: 16px;
        max-width: 920px;
        padding: 14px 16px 24px;
      }

      .kia-studio-col {
        gap: 14px;
      }

      .studio-span-2 {
        grid-column: 1 / -1;
      }

      .kia-mobile-tabs {
        display: none;
      }

      .kia-tablet-reveal.kia-tab-panel-hidden {
        display: flex;
      }

      .kia-tab-btn {
        font-size: 12px;
        padding: 0 10px;
        gap: 6px;
      }
    }
  }
`, fe = "/kia_ev_cockpit/assets/ev9.png";
function lt(i) {
  if (!(i != null && i.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [a, r] of Object.entries(i.states))
    if (r && a.startsWith("binary_sensor.kia_") && a.endsWith("_cockpit_hybrid_comfort_available")) {
      const n = r.attributes || {}, s = String(n.kia_prefix || "").trim().toLowerCase();
      s && e.set(s, {
        prefix: s,
        name: String(n.vehicle_name || s.toUpperCase()),
        heroImage: String(n.hero_image || fe)
      });
    }
  const t = /^sensor\.([a-z0-9_]+)_ev_battery_level$/;
  for (const a of Object.keys(i.states)) {
    const r = t.exec(a);
    if (r) {
      const n = r[1];
      e.has(n) || e.set(n, {
        prefix: n,
        name: n.toUpperCase().replace(/_/g, " "),
        heroImage: fe
      });
    }
  }
  return Array.from(e.values());
}
function g(i, e = "light") {
  i.dispatchEvent(
    new CustomEvent("haptic", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function ie(i, e) {
  if (e) {
    const n = new CustomEvent("kia-navigate", {
      detail: { view: i },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    if (e.dispatchEvent(n), n.defaultPrevented) return;
  }
  const r = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${i}`;
  window.location.pathname !== r && (window.history.pushState(null, "", r), window.dispatchEvent(new Event("location-changed")));
}
const Ti = /* @__PURE__ */ new WeakMap();
function bt(i) {
  if (!i)
    return { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 };
  let e = Ti.get(i);
  return e || (e = { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 }, Ti.set(i, e)), e;
}
function Ie(i) {
  i.timer !== void 0 && (window.clearTimeout(i.timer), i.timer = void 0), i.cleanup && (i.cleanup(), i.cleanup = void 0);
}
function Ae(i, e, t, a = "light") {
  return {
    onPointerDown: (r) => {
      if (r.button !== 0 && r.pointerType === "mouse") return;
      const n = bt(r.currentTarget);
      if (Ie(n), n.active = !0, n.held = !1, n.startX = r.clientX, n.startY = r.clientY, t) {
        const s = () => {
          Ie(n), n.active = !1, n.held && (n.suppressClickUntil = Date.now() + 650, n.held = !1);
        };
        window.addEventListener("pointerup", s, { capture: !0, passive: !0 }), window.addEventListener("pointercancel", s, { capture: !0, passive: !0 }), window.addEventListener("touchend", s, { capture: !0, passive: !0 }), window.addEventListener("touchcancel", s, { capture: !0, passive: !0 }), n.cleanup = () => {
          window.removeEventListener("pointerup", s, { capture: !0 }), window.removeEventListener("pointercancel", s, { capture: !0 }), window.removeEventListener("touchend", s, { capture: !0 }), window.removeEventListener("touchcancel", s, { capture: !0 });
        }, n.timer = window.setTimeout(() => {
          Ie(n), n.active && (n.held = !0, n.active = !1, n.suppressClickUntil = Date.now() + 650, g(i, "medium"), t());
        }, 550);
      }
    },
    onPointerMove: (r) => {
      const n = bt(r.currentTarget);
      n.active && Math.hypot(r.clientX - n.startX, r.clientY - n.startY) > 12 && (n.active = !1, Ie(n));
    },
    onPointerUp: (r) => {
      const n = bt(r.currentTarget);
      Ie(n), n.active = !1, n.held && (n.suppressClickUntil = Date.now() + 650, n.held = !1);
    },
    onPointerCancel: (r) => {
      const n = bt(r.currentTarget);
      Ie(n), n.active = !1, n.held = !1;
    },
    onClick: (r) => {
      const n = bt(r.currentTarget);
      if (Ie(n), n.active = !1, n.held || Date.now() < n.suppressClickUntil) {
        n.held = !1, n.suppressClickUntil = 0, r.preventDefault(), r.stopPropagation();
        return;
      }
      g(i, a), e();
    },
    onContextMenu: (r) => {
      t && r.preventDefault();
    }
  };
}
function Ge(i, e) {
  i.dispatchEvent(
    new CustomEvent("kia-confirm", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function Z(i, e, t = "info") {
  i.dispatchEvent(
    new CustomEvent("kia-toast", {
      detail: { text: e, tone: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function Oa(i, e) {
  i.dispatchEvent(
    new CustomEvent("kia-switch-vehicle", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
const ei = /* @__PURE__ */ new WeakMap();
function $e(i, e, t) {
  const a = ei.get(i);
  if (!a) return t;
  const r = a.get(e);
  return r ? Date.now() > r.expiresAt || Math.abs(r.value - t) < 0.05 ? (a.delete(e), t) : r.value : t;
}
function me(i, e, t, a = 4500) {
  var n;
  let r = ei.get(i);
  r || (r = /* @__PURE__ */ new Map(), ei.set(i, r)), r.set(e, { value: t, expiresAt: Date.now() + a }), (n = i.requestUpdate) == null || n.call(i);
}
function Ft(i) {
  var c, u;
  const e = i.key;
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e)) return;
  const t = i.currentTarget;
  if (!t) return;
  const a = Array.from(t.querySelectorAll('[role="tab"]:not([disabled])'));
  if (a.length < 2) return;
  const r = t.getRootNode(), n = a.indexOf((r == null ? void 0 : r.activeElement) || document.activeElement), s = n >= 0 ? n : a.findIndex((v) => v.getAttribute("aria-selected") === "true");
  let o = s;
  e === "ArrowRight" ? o = (s + 1) % a.length : e === "ArrowLeft" ? o = (s - 1 + a.length) % a.length : e === "Home" ? o = 0 : e === "End" && (o = a.length - 1), i.preventDefault(), (c = a[o]) == null || c.focus(), (u = a[o]) == null || u.click();
}
class Ni {
  constructor(e, t) {
    this.hass = e, this.config = t, this.entityCache = /* @__PURE__ */ new Map(), this.prefix = (t.vehicle_prefix || "ev9").trim().toLowerCase(), this.vehicleName = (t.vehicle_name || "EV9").trim();
    let a = {}, r = null;
    for (const [c, u] of Object.entries(e.states))
      if (u && c.startsWith("binary_sensor.kia_") && c.endsWith("_cockpit_hybrid_comfort_available")) {
        const v = u.attributes || {}, d = String(v.kia_prefix || "").trim().toLowerCase();
        if (d && d === this.prefix) {
          a = v, r = c;
          break;
        }
      }
    this.matchedMeta = a, this.matchedMetaEntityId = r;
    const n = typeof a.device_slug == "string" ? a.device_slug.trim() : "", s = r ? r.replace(/^binary_sensor\./, "").replace(/_hybrid_comfort_available$/, "") : "", o = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = s || n || `kia_${o || this.prefix}_cockpit`;
  }
  get tempUnit() {
    var e, t;
    return ((t = (e = this.hass.config) == null ? void 0 : e.unit_system) == null ? void 0 : t.temperature) || "°F";
  }
  get isFahrenheit() {
    return this.tempUnit === "°F";
  }
  get distUnit() {
    var e, t;
    return ((t = (e = this.hass.config) == null ? void 0 : e.unit_system) == null ? void 0 : t.length) || "mi";
  }
  raw(e) {
    return this.hass.states[e];
  }
  has(e) {
    var a;
    const t = (a = this.hass.states[e]) == null ? void 0 : a.state;
    return t !== void 0 && !["unknown", "unavailable", "none", ""].includes(t.toLowerCase());
  }
  str(e, t = "") {
    return this.has(e) ? this.hass.states[e].state : t;
  }
  num(e, t = NaN) {
    if (!this.has(e)) return t;
    const a = Number(this.hass.states[e].state);
    return Number.isFinite(a) ? a : t;
  }
  isOn(e) {
    var t;
    return ((t = this.hass.states[e]) == null ? void 0 : t.state) === "on";
  }
  /**
   * Resolve a native v4 cockpit entity (e.g., `number.kia_ev9_cockpit_target_cabin_temperature`),
   * strictly scoped to this vehicle's deviceSlug so multi-EV households never cross-bind.
   */
  cockpitEntity(e, t, a) {
    const r = `${e}:${t}`;
    if (this.entityCache.has(r)) return this.entityCache.get(r);
    const n = `${e}.${this.deviceSlug}_${t}`;
    if (this.hass.states[n])
      return this.entityCache.set(r, n), n;
    if (!this.matchedMetaEntityId) {
      const s = `${e}.kia_`, o = `_cockpit_${t}`, c = Object.keys(this.hass.states).filter(
        (u) => u.startsWith(s) && u.endsWith(o)
      );
      if (c.length === 1)
        return this.entityCache.set(r, c[0]), c[0];
    }
    return a && this.hass.states[a] ? (this.entityCache.set(r, a), a) : (this.entityCache.set(r, null), null);
  }
  cockpitStr(e, t, a, r) {
    const n = this.cockpitEntity(e, t, r);
    return n ? this.str(n, a) : a;
  }
  cockpitNum(e, t, a, r) {
    const n = this.cockpitEntity(e, t, r);
    return n ? this.num(n, a) : a;
  }
  cockpitOn(e, t, a) {
    const r = this.cockpitEntity(e, t, a);
    return r ? this.isOn(r) : !1;
  }
  /** Metadata attributes exposed on KiaHybridComfortAvailableSensor (strictly matched by kia_prefix). */
  get cockpitMeta() {
    var t;
    if (this.matchedMetaEntityId) return this.matchedMeta;
    const e = this.cockpitEntity(
      "binary_sensor",
      "hybrid_comfort_available",
      `binary_sensor.${this.prefix}_hybrid_comfort_available`
    );
    return (e ? (t = this.raw(e)) == null ? void 0 : t.attributes : void 0) || {};
  }
  /** Resolved vehicle display name (live backend store -> card config -> prefix). */
  get liveVehicleName() {
    return (typeof this.cockpitMeta.vehicle_name == "string" ? this.cockpitMeta.vehicle_name.trim() : "") || this.vehicleName;
  }
  /** Resolved hero image URL (live backend store -> card config -> bundled default). */
  get heroImage() {
    return (typeof this.cockpitMeta.hero_image == "string" ? this.cockpitMeta.hero_image.trim() : "") || this.config.hero_image || fe;
  }
  /** Resolved theme mode ("Auto" | "Light" | "Dark"). */
  get themeMode() {
    const e = this.cockpitStr("select", "theme_mode", this.config.theme_mode || "Auto", `input_select.${this.prefix}_theme_mode`);
    return e === "Light" || e === "Dark" ? e : "Auto";
  }
  /** Resolved currency symbol (uses native currency_symbol slug). */
  get currency() {
    return this.cockpitStr("select", "currency_symbol", "$", `input_select.${this.prefix}_currency`);
  }
  get batteryKwh() {
    const e = Number(this.cockpitMeta.battery_kwh);
    return Number.isFinite(e) && e > 0 ? e : this.num(`input_number.${this.prefix}_battery_kwh`, 99.8);
  }
  get electricityRate() {
    const e = Number(this.cockpitMeta.electricity_rate);
    return Number.isFinite(e) && e >= 0 ? e : this.num(`input_number.${this.prefix}_electricity_rate`, 0.15);
  }
  get dcRate() {
    const e = Number(this.cockpitMeta.dc_rate);
    return Number.isFinite(e) && e >= 0 ? e : this.num(`input_number.${this.prefix}_dc_rate`, 0.48);
  }
  get evseEnabled() {
    return typeof this.cockpitMeta.evse_enabled == "boolean" ? this.cockpitMeta.evse_enabled : this.isOn(`input_boolean.${this.prefix}_evse_enabled`);
  }
  get evseName() {
    const e = this.cockpitMeta.evse_name;
    return typeof e == "string" && e.trim() ? e.trim() : this.str(`input_text.${this.prefix}_evse_name`, "Home Charger");
  }
  get evsePreset() {
    const e = this.cockpitMeta.evse_preset;
    return typeof e == "string" && e.trim() ? e.trim().toLowerCase() : "chargepoint";
  }
  get evsePrefix() {
    const e = this.cockpitMeta.evse_prefix;
    return typeof e == "string" ? e.trim() : this.str(`input_text.${this.prefix}_evse_prefix`, "");
  }
  get evseCustomEntities() {
    const e = (t) => typeof this.cockpitMeta[t] == "string" ? String(this.cockpitMeta[t]).trim() : "";
    return {
      power: e("evse_power_entity"),
      energy: e("evse_energy_entity"),
      status: e("evse_status_entity"),
      cost: e("evse_cost_entity"),
      control: e("evse_control_entity"),
      amp: e("evse_amp_entity")
    };
  }
  /** Unified remaining charge minutes across all Kia/Hyundai region sensor name variants. */
  get estimatedChargeMinutes() {
    const e = this.prefix;
    for (const t of [
      `sensor.${e}_ev_battery_charge_remaining_time`,
      `sensor.${e}_charging_time_left`,
      `sensor.${e}_ev_time_to_full_charge`,
      `sensor.${e}_ev_estimated_current_charge_duration`
    ]) {
      const a = this.num(t, NaN);
      if (Number.isFinite(a) && a > 0) return Math.round(a);
    }
    return 0;
  }
  /** E-GMP Vehicle-to-Load (V2L) discharge telemetry & availability. */
  get v2l() {
    const e = this.cockpitMeta.v2l;
    return e && typeof e == "object" ? {
      available: !!e.available,
      active: !!e.active,
      limit_pct: Number(e.limit_pct ?? 20),
      min_pct: Number(e.min_pct ?? 20),
      max_pct: Number(e.max_pct ?? 80),
      usable_kwh: Number(e.usable_kwh ?? 0),
      est_hours: Number(e.est_hours ?? 0),
      limit_entity: String(e.limit_entity || "")
    } : {
      available: !1,
      active: !1,
      limit_pct: 20,
      min_pct: 20,
      max_pct: 80,
      usable_kwh: 0,
      est_hours: 0,
      limit_entity: ""
    };
  }
  /** Local Smart Charging Orchestrator state (works in all regions including USA). */
  get smartCharge() {
    const e = this.cockpitStr("select", "smart_charge_mode", ""), t = typeof this.cockpitMeta.smart_charge_mode == "string" ? this.cockpitMeta.smart_charge_mode : "";
    return {
      mode: e || t || "Off",
      hold: !!this.cockpitMeta.smart_charge_hold,
      status: String(this.cockpitMeta.smart_charge_status || "Idle"),
      tariffEntity: String(this.cockpitMeta.tariff_entity || ""),
      tariffMaxPrice: Number(this.cockpitMeta.tariff_max_price ?? this.electricityRate),
      solarEntity: String(this.cockpitMeta.solar_surplus_entity || ""),
      solarMinKw: Number(this.cockpitMeta.solar_min_kw ?? 1.5)
    };
  }
  /** Multi-slot departure schedules (up to 3 named schedules). */
  get departureSlots() {
    const e = this.cockpitMeta.departure_slots;
    return Array.isArray(e) && e.length > 0 ? e.filter((t) => !!(t && typeof t == "object")).slice(0, 3).map((t, a) => ({
      id: String(t.id || `slot_${a + 1}`),
      name: String(t.name || `Slot ${a + 1}`),
      enabled: !!t.enabled,
      time: String(t.time || "07:30:00"),
      days: Array.isArray(t.days) ? t.days.map(Number) : [0, 1, 2, 3, 4]
    })) : [
      { id: "commute", name: "Commute", enabled: !0, time: "07:30:00", days: [0, 1, 2, 3, 4] },
      { id: "alternate", name: "Alternate", enabled: !1, time: "08:30:00", days: [0, 1, 2, 3, 4] },
      { id: "weekend", name: "Weekend", enabled: !1, time: "09:30:00", days: [5, 6] }
    ];
  }
  /** Next computed departure summary across slots & optional calendar. */
  get nextDeparture() {
    const e = this.cockpitMeta.next_departure;
    return e && typeof e == "object" ? {
      enabled: !!e.enabled,
      skipped: !!e.skipped,
      slot: String(e.slot || ""),
      ready_by: String(e.ready_by || ""),
      weekday: String(e.weekday || ""),
      iso: String(e.iso || "")
    } : { enabled: !1, skipped: !1, slot: "", ready_by: "", weekday: "", iso: "" };
  }
  get departureComfortMode() {
    return this.cockpitStr("select", "departure_comfort_mode", "") || String(this.cockpitMeta.departure_comfort_mode || "Auto by Weather");
  }
  get skipNextDeparture() {
    return typeof this.cockpitMeta.skip_next_departure == "boolean" ? this.cockpitMeta.skip_next_departure : this.cockpitOn("switch", "skip_next_departure");
  }
  get weatherEntity() {
    return String(this.cockpitMeta.weather_entity || "");
  }
  get workdayEntity() {
    return String(this.cockpitMeta.workday_entity || "");
  }
  get calendarEntity() {
    return String(this.cockpitMeta.calendar_entity || "");
  }
  get apiCallsToday() {
    const e = this.cockpitNum("sensor", "api_calls_today", NaN);
    if (Number.isFinite(e)) return Math.round(e);
    const t = Number(this.cockpitMeta.api_calls_today);
    return Number.isFinite(t) ? Math.round(t) : 0;
  }
  get wakeGuardEnabled() {
    const e = this.cockpitEntity("switch", "12v_wake_guard");
    return e ? this.isOn(e) : this.cockpitMeta.wake_guard_enabled !== !1;
  }
  get wakeGuardBlock() {
    var r, n;
    const e = this.cockpitMeta.wake_guard_blocked ?? this.cockpitMeta.wake_guard_block;
    if (typeof e == "string" && e.trim()) return e.trim();
    const t = this.cockpitEntity("sensor", "api_calls_today"), a = t ? (n = (r = this.raw(t)) == null ? void 0 : r.attributes) == null ? void 0 : n.blocked_reason : void 0;
    return typeof a == "string" ? a.trim() : "";
  }
  get commandFeedback() {
    var a;
    const e = this.cockpitEntity("sensor", "pending_action"), t = (e ? (a = this.raw(e)) == null ? void 0 : a.attributes : void 0) || {};
    return {
      status: String(t.last_status || this.cockpitMeta.last_command_status || ""),
      error: String(t.last_error || this.cockpitMeta.last_command_error || ""),
      ts: Number(t.last_ts || this.cockpitMeta.last_command_ts || 0)
    };
  }
  /** Rolling charging session history ledger (read from KiaMonthlyEnergySensor attributes). */
  get sessionHistory() {
    var a, r;
    const e = this.cockpitEntity("sensor", "monthly_energy", `sensor.${this.prefix}_monthly_kwh`), t = e ? (r = (a = this.raw(e)) == null ? void 0 : a.attributes) == null ? void 0 : r.sessions : void 0;
    return Array.isArray(t) ? t : [];
  }
  /** Lifetime Home Assistant Energy Dashboard accumulators. */
  get lifetimeEnergy() {
    const e = this.cockpitNum("sensor", "lifetime_charging_energy", Number(this.cockpitMeta.lifetime_kwh ?? 0)), t = this.cockpitNum("sensor", "lifetime_home_charging_energy", Number(this.cockpitMeta.lifetime_home_kwh ?? 0)), a = this.cockpitNum("sensor", "lifetime_dc_fast_energy", Number(this.cockpitMeta.lifetime_dcfc_kwh ?? 0)), r = this.cockpitNum("sensor", "lifetime_charging_cost", Number(this.cockpitMeta.lifetime_cost ?? 0));
    return {
      total: Number.isFinite(e) ? e : 0,
      home: Number.isFinite(t) ? t : 0,
      dcfc: Number.isFinite(a) ? a : 0,
      cost: Number.isFinite(r) ? r : 0
    };
  }
  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  get targetTemp() {
    var o;
    const e = this.isFahrenheit, t = e ? 62 : 17, a = e ? 82 : 27, r = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(r) && r >= t && r <= a) return Math.round(r);
    const n = this.raw(`climate.${this.prefix}_climate_control`), s = Number((o = n == null ? void 0 : n.attributes) == null ? void 0 : o.temperature);
    return Number.isFinite(s) && s >= t && s <= a ? Math.round(s) : e ? 72 : 22;
  }
  /** Resolved departure target cabin temperature, bounds-checked for HA °F/°C unit system. */
  get departureTemp() {
    const e = this.isFahrenheit, t = e ? 62 : 17, a = e ? 82 : 27, r = this.cockpitNum("number", "departure_target_temp", NaN, `input_number.${this.prefix}_departure_temp`);
    return Number.isFinite(r) && r >= t && r <= a ? Math.round(r) : e ? 70 : 21;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var a, r;
    const e = (r = (a = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : a.attributes) == null ? void 0 : r.current_temperature;
    if (e == null || e === "") return NaN;
    const t = Number(e);
    return Number.isFinite(t) ? t : NaN;
  }
  /** Outdoor ambient temperature from configured weather entity, Kia sensor, or HA weather.*. */
  get outdoorTemp() {
    var r, n, s;
    const e = this.weatherEntity;
    if (e) {
      const o = this.raw(e), c = e.startsWith("weather.") ? (r = o == null ? void 0 : o.attributes) == null ? void 0 : r.temperature : o == null ? void 0 : o.state, u = Number(c);
      if (Number.isFinite(u)) return u;
    }
    const t = this.raw("weather.home"), a = Number((n = t == null ? void 0 : t.attributes) == null ? void 0 : n.temperature);
    if (Number.isFinite(a)) return a;
    for (const [o, c] of Object.entries(this.hass.states))
      if (o.startsWith("weather.") && ((s = c == null ? void 0 : c.attributes) == null ? void 0 : s.temperature) !== void 0) {
        const u = Number(c.attributes.temperature);
        if (Number.isFinite(u)) return u;
      }
    return NaN;
  }
  /** Reconciled HVAC active state (ignores stale ha_kia_hyundai when kia_uvo synced newer and says off). */
  get hvacOn() {
    if (this.isOn(`switch.${this.prefix}_climate`)) return !0;
    if (!this.isOn(`binary_sensor.${this.prefix}_hvac`)) return !1;
    const e = this.raw(`switch.${this.prefix}_climate`), t = this.raw(`binary_sensor.${this.prefix}_hvac`);
    if ((e == null ? void 0 : e.state) === "off" && t) {
      const a = Math.max(
        Date.parse(this.str(`sensor.${this.prefix}_last_updated_at`, "")) || 0,
        Date.parse(e.last_updated || "") || 0
      ), r = Date.parse(t.last_updated || "") || 0;
      if (a > 0 && r > 0 && a > r + 12e4) return !1;
    }
    return !0;
  }
  /** Weather-aware Heating vs A/C Cooling classification when cabin current_temperature is null. */
  get isWarming() {
    if (!this.hvacOn) return !1;
    const e = this.targetTemp, t = this.currentCabinTemp;
    if (Number.isFinite(t)) return e >= t + 0.5;
    const a = this.outdoorTemp;
    return Number.isFinite(a) ? e >= a + (this.isFahrenheit ? 2 : 1) : e >= (this.isFahrenheit ? 72 : 22);
  }
  /** Human-readable geocoded location from sensor.<prefix>_geocoded_location (zero raw lat/lon). */
  get geocodedLocation() {
    var D;
    const e = this.raw(`device_tracker.${this.prefix}_location`), t = ((e == null ? void 0 : e.state) || "").trim(), a = t.toLowerCase(), r = (e == null ? void 0 : e.attributes) || {}, n = this.raw(`sensor.${this.prefix}_geocoded_location`), s = ((D = n == null ? void 0 : n.attributes) == null ? void 0 : D.address) || {}, o = (...x) => {
      for (const L of x)
        if (typeof L == "string" && L.trim()) return L.trim();
      return "";
    }, c = o(s.city, s.town, s.village, s.hamlet, s.municipality, s.suburb, r.city, r.locality), u = typeof s["ISO3166-2-lvl4"] == "string" ? (s["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "", v = o(u, s.state, r.state, r.region), d = c && v ? `${c}, ${v}` : c || v, b = o(s.amenity, s.shop, s.building, s.leisure), h = o(s.road), y = !e || ["unavailable", "unknown", ""].includes(a), _ = y ? "Offline" : a === "home" ? "Home" : a === "not_home" || a === "away" ? d || "Away" : t.replace(/\b\w/g, (x) => x.toUpperCase()), w = y ? "Location Offline" : a === "home" ? "Parked at Home" : a === "not_home" || a === "away" ? b || d || "Away" : t.replace(/\b\w/g, (x) => x.toUpperCase()), z = [];
    h && z.push(h), d && w !== d && z.push(d);
    let T = z.join(" · ");
    return !T && n && !["unavailable", "unknown", ""].includes(n.state.toLowerCase()) && (T = n.state.split(",").slice(0, 3).join(", ").trim()), T || (T = "GPS telemetry active"), { shortLabel: _, primaryTitle: w, subtitle: T, cityState: d, road: h };
  }
  /** Extract raw Kia vehicleStatus payload directly from sensor.<prefix>_data if present. */
  get rawVehicleStatus() {
    var s;
    const e = this.raw(`sensor.${this.prefix}_data`), t = (s = e == null ? void 0 : e.attributes) == null ? void 0 : s.vehicle_data;
    if (!t || typeof t != "object") return {};
    const a = t.lastVehicleInfo, r = (a == null ? void 0 : a.vehicleStatusRpt) || t.vehicleStatusRpt, n = (r == null ? void 0 : r.vehicleStatus) || t.vehicleStatus;
    return n && typeof n == "object" ? n : {};
  }
  /** Per-tire TPMS with live pressure + auto-detected unit (PSI/bar/kPa) from Kia raw payload / backend metadata. */
  get tpmsTires() {
    var o, c, u, v;
    const e = this.cockpitMeta.tpms, t = this.rawVehicleStatus, a = t.tirePressureDetail || {}, r = t.tirePressure || {}, n = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` }
    ];
    return !!((o = e == null ? void 0 : e.fl) != null && o.pressure || (v = (u = (c = a.row1) == null ? void 0 : c.Left) == null ? void 0 : u.tire) != null && v.pressure) || this.has(n[0].bs) && this.has(n[1].bs) || r.frontLeft !== void 0 ? n.map((d) => {
      var x, L;
      const b = e == null ? void 0 : e[d.code], h = (L = (x = a[d.row]) == null ? void 0 : x[d.side]) == null ? void 0 : L.tire, y = (b == null ? void 0 : b.pressure) ?? (h == null ? void 0 : h.pressure), _ = Number(y), w = String((b == null ? void 0 : b.unit) || (h == null ? void 0 : h.unit) || (h == null ? void 0 : h.pressureUnit) || "").trim();
      let z = w || "PSI", T = null;
      Number.isFinite(_) && _ > 0 && (w || (z = _ < 10 ? "bar" : _ > 120 ? "kPa" : "PSI"), T = z.toLowerCase() === "bar" ? Number(_.toFixed(1)) : Math.round(_));
      const D = !!(b != null && b.low) || !!(h != null && h.pressureLow) || !!r[d.sumKey] || this.isOn(d.bs);
      return { label: d.label, pressure: T, unit: z, low: D };
    }) : [{ label: "ALL 4 TIRES", pressure: null, unit: "PSI", low: this.isOn(`binary_sensor.${this.prefix}_tire_pressure_all`) }];
  }
  /** Motorized charge port door state (true=open, false=closed, null=unknown). */
  get chargePortOpen() {
    if (typeof this.cockpitMeta.charge_port_open == "boolean")
      return this.cockpitMeta.charge_port_open;
    const e = this.rawVehicleStatus.evStatus, t = e == null ? void 0 : e.chargingDoorState;
    if (t == null) return null;
    const a = Number(t);
    return Number.isFinite(a) ? a !== 0 : ["open", "opened", "true", "on"].includes(String(t).toLowerCase());
  }
  /** Live vehicle AC charging current throttle ("100%" | "90%" | "60%"). */
  get liveChargingCurrent() {
    const e = this.cockpitMeta.vehicle_charging_current;
    if (typeof e == "string" && ["100%", "90%", "60%"].includes(e)) return e;
    const t = this.rawVehicleStatus.evStatus, a = { 1: "100%", 2: "90%", 3: "60%" }[String((t == null ? void 0 : t.chargingCurrent) ?? "")];
    return a || this.cockpitStr("select", "ac_charging_current", "100%", `input_select.${this.prefix}_ac_current_level`);
  }
  /** Configured SoC bar color style ("Classic EV" | "Minimalist" | "Mint-Emerald"). */
  get socBarStyle() {
    const e = this.cockpitMeta.soc_bar_style;
    if (e === "Minimalist" || e === "Mint-Emerald" || e === "Classic EV") return e;
    const t = this.str(`input_select.${this.prefix}_soc_bar_style`, "Classic EV");
    return t === "Minimalist" || t === "Mint-Emerald" ? t : "Classic EV";
  }
  /** Configured tablet/wide layout ("Auto" | "2-Col Split" | "Hero Focus" | "3-Col Wide"). */
  get tabletLayout() {
    const e = (r) => r === "Auto" || r === "2-Col Split" || r === "Hero Focus" || r === "3-Col Wide", t = this.cockpitStr("select", "tablet_layout", "");
    if (e(t)) return t;
    const a = this.cockpitMeta.tablet_layout;
    return e(a) ? a : "Auto";
  }
  /** Live 4-corner window status (0 = Closed, 1 = Open, 2 = Vented). */
  get windows() {
    const e = this.cockpitMeta.windows, t = this.rawVehicleStatus.windowStatus || {}, a = (r) => {
      const n = Number(r);
      return n === 1 || n === 2 ? n : 0;
    };
    return {
      fl: a((e == null ? void 0 : e.fl) ?? t.windowFL),
      fr: a((e == null ? void 0 : e.fr) ?? t.windowFR),
      rl: a((e == null ? void 0 : e.rl) ?? t.windowRL),
      rr: a((e == null ? void 0 : e.rr) ?? t.windowRR)
    };
  }
  /** One-Shot 100% Tonight charge override armed state. */
  get oneShot100() {
    return typeof this.cockpitMeta.one_shot_100 == "boolean" ? this.cockpitMeta.one_shot_100 : this.isOn(`input_boolean.${this.prefix}_one_shot_100`);
  }
  /** Normal AC charge limit saved before arming 100% Tonight. */
  get oneShotSavedLimit() {
    const e = Number(this.cockpitMeta.one_shot_saved_limit);
    if (Number.isFinite(e) && e >= 50 && e <= 100) return Math.round(e);
    const t = this.num(`input_number.${this.prefix}_one_shot_saved_limit`, 80);
    return Number.isFinite(t) && t >= 50 ? Math.round(t) : 80;
  }
  /** Elapsed parked duration label (e.g. "3h 42m", "Just parked", "Driving"). */
  get parkedDuration() {
    const e = typeof this.cockpitMeta.parked_duration == "string" ? this.cockpitMeta.parked_duration.trim() : "";
    return e || this.cockpitStr("sensor", "parked_duration", "", `sensor.${this.prefix}_parked_duration`).trim() || "";
  }
  /** E-GMP 12V / ICCU health summary with 7-day cycle counts and SOC sparkline history. */
  get health12v() {
    const e = this.cockpitMeta.health_12v, t = this.num(`sensor.${this.prefix}_car_battery_level`, NaN), a = Number.isFinite(t) && t > 0 ? Math.round(t) : null;
    if (e && typeof e == "object") {
      const s = Array.isArray(e.daily_counts) ? e.daily_counts.map((c) => Number(c) || 0) : [0, 0, 0, 0, 0, 0, 0], o = Array.isArray(e.history) ? e.history.filter((c) => Array.isArray(c) && c.length === 2) : [];
      return {
        status: String(e.status || "Healthy"),
        soc: typeof e.soc == "number" ? e.soc : a,
        low_threshold: Number(e.low_threshold || 60),
        topups_today: Number(e.topups_today || 0),
        topups_7d: Number(e.topups_7d || 0),
        last_topup: String(e.last_topup || ""),
        daily_counts: s.slice(-7),
        history: o
      };
    }
    const r = Math.round(this.num(`input_number.${this.prefix}_12v_topups_today`, 0)), n = Math.round(this.num(`input_number.${this.prefix}_12v_topups_7d`, 0)) + r;
    return {
      status: this.str(`sensor.${this.prefix}_12v_health_status`, "Healthy"),
      soc: a,
      low_threshold: Math.round(this.num(`input_number.${this.prefix}_low_12v`, 60)),
      topups_today: r,
      topups_7d: n,
      last_topup: this.str(`input_datetime.${this.prefix}_12v_last_topup`, ""),
      daily_counts: [0, 0, 0, 0, 0, 0, r],
      history: a !== null ? [[Math.floor(Date.now() / 1e3), a]] : []
    };
  }
  /** Region-supported remote command capabilities (auto-detected by v4 backend or v3.1 sensors/payload). */
  get capabilities() {
    var h, y;
    const e = this.cockpitMeta.capabilities;
    if (e && typeof e == "object" && typeof e.windows == "boolean")
      return {
        windows: !!e.windows,
        charge_port: !!e.charge_port,
        charging_current: !!e.charging_current,
        off_peak: !!e.off_peak,
        hazard_lights: !!e.hazard_lights,
        horn_lights: !!e.horn_lights
      };
    if (this.raw(`binary_sensor.${this.prefix}_cap_windows`)) {
      const _ = !!this.raw(`binary_sensor.${this.prefix}_cap_hazard_lights`), w = this.isOn(`binary_sensor.${this.prefix}_cap_hazard_horn`);
      return {
        windows: this.isOn(`binary_sensor.${this.prefix}_cap_windows`),
        charge_port: this.isOn(`binary_sensor.${this.prefix}_cap_charge_port`),
        charging_current: this.isOn(`binary_sensor.${this.prefix}_cap_charging_current`),
        off_peak: this.isOn(`binary_sensor.${this.prefix}_cap_off_peak`),
        hazard_lights: _ ? this.isOn(`binary_sensor.${this.prefix}_cap_hazard_lights`) : w,
        horn_lights: _ ? this.isOn(`binary_sensor.${this.prefix}_cap_horn_lights`) : w
      };
    }
    const t = this.raw(`sensor.${this.prefix}_data`), a = (h = t == null ? void 0 : t.attributes) == null ? void 0 : h.vehicle_data, r = !!(a && typeof a == "object" && ("lastVehicleInfo" in a || "vinKey" in a)), n = this.raw(`sensor.${this.prefix}_geocoded_location`), s = ((y = n == null ? void 0 : n.attributes) == null ? void 0 : y.address) || {}, o = String(s.country_code || "").trim().toLowerCase(), c = o === "ca", u = o === "us" || r, v = o === "br", d = !!(a && typeof a == "object" && !r && ("vehicleStatus" in a || "State" in a)) || this.has(`binary_sensor.${this.prefix}_front_left_window`), b = !r && !c && (u || d);
    return {
      windows: !u && !c && d,
      charge_port: !u && !c && !v && d,
      charging_current: !u && !c && d,
      off_peak: !u && (c || d),
      hazard_lights: b,
      horn_lights: b && !v
    };
  }
  get charging() {
    return this.isOn(`binary_sensor.${this.prefix}_ev_battery_charge`);
  }
  get pluggedIn() {
    return this.isOn(`binary_sensor.${this.prefix}_ev_battery_plug`);
  }
  get locked() {
    return this.str(`lock.${this.prefix}_door_lock`) === "locked";
  }
  get hybridAvailable() {
    const e = this.cockpitEntity("binary_sensor", "hybrid_comfort_available", `binary_sensor.${this.prefix}_hybrid_comfort_available`);
    return e ? this.isOn(e) : this.has(`select.${this.prefix}_seat_driver_with_climate`);
  }
  /**
   * True when ha_kia_hyundai is installed in HA (even if temporarily unavailable after a restart)
   * so Climate Studio keeps showing Winter/Summer presets and seat/defrost controls with a status pill.
   */
  get hybridInstalled() {
    return this.hybridAvailable || this.cockpitMeta.hybrid_installed === !0 ? !0 : this.raw(`select.${this.prefix}_seat_driver_with_climate`) !== void 0;
  }
  get pendingAction() {
    return this.cockpitStr("sensor", "pending_action", "", `input_text.${this.prefix}_pending_action`).trim();
  }
  get pendingPhase() {
    var a, r;
    const e = String(this.cockpitMeta.pending_phase || "").trim();
    if (e) return e;
    const t = this.cockpitEntity("sensor", "pending_action");
    return t ? String(((r = (a = this.raw(t)) == null ? void 0 : a.attributes) == null ? void 0 : r.phase) || "") : "";
  }
  get pendingStartedTs() {
    var r, n;
    const e = Number(this.cockpitMeta.pending_started_ts);
    if (Number.isFinite(e) && e > 0) return e;
    const t = this.cockpitEntity("sensor", "pending_action"), a = t ? Number((n = (r = this.raw(t)) == null ? void 0 : r.attributes) == null ? void 0 : n.started_ts) : 0;
    return Number.isFinite(a) ? a : 0;
  }
  get humanMode() {
    return this.cockpitMeta.human_mode !== !1;
  }
  get welcomeDismissed() {
    return this.cockpitMeta.welcome_dismissed === !0;
  }
  get dockSlots() {
    const e = this.cockpitMeta.dock_slots;
    return Array.isArray(e) && e.length === 4 ? e.map((t) => String(t)) : ["lock", "climate", "port", "location"];
  }
  get dockCustomEntity() {
    return String(this.cockpitMeta.dock_custom_entity || "").trim();
  }
  get dockCustomLabel() {
    return String(this.cockpitMeta.dock_custom_label || "Garage").trim() || "Garage";
  }
  get iceMpg() {
    const e = Number(this.cockpitMeta.ice_mpg);
    return Number.isFinite(e) && e >= 8 ? e : 26;
  }
  get gasPriceEntity() {
    return String(this.cockpitMeta.gas_price_entity || "").trim();
  }
  get gasPrice() {
    const e = Number(this.cockpitMeta.gas_price);
    return Number.isFinite(e) && e > 0 ? e : 3.65;
  }
  get effectiveGasPrice() {
    const e = this.gasPriceEntity;
    if (e) {
      const t = this.num(e, NaN);
      if (Number.isFinite(t) && t > 0) return t;
    }
    return this.gasPrice;
  }
  get cabinMode() {
    const e = String(this.cockpitMeta.cabin_mode || "Standard");
    return e === "Pet / Keep" || e === "Camp / V2L" ? e : "Standard";
  }
  get adhocLeaveAt() {
    return String(this.cockpitMeta.adhoc_leave_at || "").trim();
  }
  get adhocLeaveMinutes() {
    const e = Number(this.cockpitMeta.adhoc_leave_minutes);
    return Number.isFinite(e) && e > 0 ? e : 0;
  }
  get lifetimeSolarKwh() {
    const e = Number(this.cockpitMeta.lifetime_solar_kwh);
    return Number.isFinite(e) && e >= 0 ? e : 0;
  }
  /**
   * Return sorted domain-filtered Home Assistant entities for zero-typing friendly entity pickers.
   */
  entitiesForDomains(e) {
    var r;
    const t = new Set(e), a = [];
    for (const [n, s] of Object.entries(this.hass.states || {})) {
      if (!s) continue;
      const o = n.split(".")[0];
      if (!t.has(o)) continue;
      const c = String(((r = s.attributes) == null ? void 0 : r.friendly_name) || n);
      a.push({ entity_id: n, name: c, state: String(s.state || "") });
    }
    return a.sort((n, s) => n.name.localeCompare(s.name)), a;
  }
  /** Call a native kia_ev_cockpit service with vehicle prefix automatically attached. */
  async callCockpit(e, t = {}) {
    await this.hass.callService("kia_ev_cockpit", e, {
      kia_prefix: this.prefix,
      ...t
    });
  }
  /** Update a native v4 entity (switch, select, number, time). */
  async setEntityValue(e, t, a, r) {
    const n = this.cockpitEntity(e, t, r);
    if (!n) return;
    const s = n.split(".")[0];
    s === "switch" || s === "input_boolean" ? await this.hass.callService(s, a ? "turn_on" : "turn_off", { entity_id: n }) : s === "select" || s === "input_select" ? await this.hass.callService(s, "select_option", { entity_id: n, option: String(a) }) : s === "number" || s === "input_number" ? await this.hass.callService(s, "set_value", { entity_id: n, value: Number(a) }) : s === "time" ? await this.hass.callService("time", "set_value", { entity_id: n, time: String(a) }) : s === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: n, time: String(a) });
  }
}
function _e(i, e) {
  i.dispatchEvent(
    new CustomEvent("kia-undo-action", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function dt(i) {
  if (!i) return "Offline";
  const e = new Date(i).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function ne(i, e = !1, t = "7:30 AM") {
  if (!i) return t;
  const a = i.split(":"), r = Number(a[0]), n = Number(a[1]);
  if (!Number.isFinite(r) || !Number.isFinite(n)) return t;
  const s = r >= 12 ? e ? "p" : " PM" : e ? "a" : " AM";
  return `${r % 12 || 12}:${String(n).padStart(2, "0")}${s}`;
}
function Nt(i, e) {
  const t = (i || "07:30").split(":"), a = Number(t[0]) || 0, r = Number(t[1]) || 0, n = (a * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}:00`;
}
const Ta = Ee`
  @layer components {
    .cockpit-grid {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-areas:
        "hero"
        "dock"
        "bentos";
      gap: 10px;
      width: 100%;
    }

    .area-hero {
      grid-area: hero;
      min-width: 0;
    }
    .area-dock {
      grid-area: dock;
      min-width: 0;
    }
    .area-bentos {
      grid-area: bentos;
      min-width: 0;
    }
    .area-vitals {
      grid-area: vitals;
      min-width: 0;
    }
    .area-map {
      grid-area: map;
      min-width: 0;
    }

    /* ── Hero Showcase Card ── */
    .hero-card {
      position: relative;
      background: var(--kia-surface-hero);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.11));
      box-shadow:
        inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.14)),
        0 14px 28px light-dark(rgba(15, 23, 42, 0.08), rgba(0, 0, 0, 0.65));
      border-radius: 24px;
      padding: 14px 15px 15px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .hero-hdr {
      display: grid;
      grid-template-columns: 1fr auto auto;
      align-items: center;
      gap: 6px;
      position: relative;
      z-index: 4;
    }

    .hero-hdr-left {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      max-width: 100%;
      justify-self: start;
      padding: 2px 0;
    }

    .hero-vname {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-primary);
      line-height: 1;
      white-space: nowrap;
    }

    .hero-switch-pill {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      height: 22px;
      padding: 0 7px;
      border-radius: 999px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-secondary);
      font-size: 10px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .hero-zone-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      line-height: 1.1;
      min-width: 0;
      max-width: min(210px, 100%);
      overflow: hidden;
    }

    .hero-zone-label {
      display: block;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .hero-zone-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .hero-sync-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4.5px 10px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: light-dark(rgba(255, 255, 255, 0.82), rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.12), rgba(255, 255, 255, 0.11));
      color: var(--kia-text-secondary);
    }

    .hero-sync-btn.stale {
      background: light-dark(rgba(217, 119, 6, 0.12), rgba(251, 191, 36, 0.14));
      border-color: light-dark(rgba(217, 119, 6, 0.38), rgba(251, 191, 36, 0.42));
      color: var(--kia-accent-amber);
    }

    .hero-sync-btn.busy {
      background: light-dark(rgba(3, 105, 161, 0.12), rgba(56, 189, 248, 0.18));
      border-color: light-dark(rgba(3, 105, 161, 0.40), rgba(56, 189, 248, 0.52));
      color: var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.2s ease-in-out infinite;
      }
    }

    .hero-cfg-btn {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.11));
      color: var(--kia-text-secondary);
    }

    .hero-car-btn {
      position: relative;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 0;
    }

    .hero-floor-aura {
      position: absolute;
      bottom: 6px;
      width: 92%;
      height: 54px;
      filter: blur(24px);
      z-index: 1;
      pointer-events: none;
    }

    .hero-floor-line {
      position: absolute;
      bottom: 1px;
      width: 82%;
      height: 1px;
      z-index: 1;
      pointer-events: none;
    }

    .hero-car-wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 370px;
    }

    .hero-img {
      width: 100%;
      height: auto;
      display: block;
      pointer-events: none;
      user-select: none;
    }

    .hero-svg-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
      z-index: 3;
    }

    .hero-pin-lbl {
      position: absolute;
      pointer-events: none;
      z-index: 4;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 2.2s ease-in-out infinite;
      }
    }

    .hero-pin-chip {
      background: light-dark(rgba(255, 255, 255, 0.96), rgba(10, 15, 24, 0.94));
      color: light-dark(#0f172a, #ffffff);
      font-size: 10px;
      font-weight: 800;
      padding: 2.5px 7px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      box-shadow: 0 2px 8px light-dark(rgba(15, 23, 42, 0.12), transparent);
    }

    /* ── Hero Bottom Bar ── */
    .hero-bar-btn {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 2px 2px 0;
      align-items: stretch;
    }

    .hero-bar-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      width: 100%;
    }

    .hero-range-group {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      font-variant-numeric: tabular-nums;
    }

    .hero-range-val {
      font-size: 40px;
      font-weight: 900;
      letter-spacing: -0.035em;
      color: var(--kia-text-primary);
      line-height: 0.92;
    }

    .hero-range-unit {
      font-size: 13px;
      font-weight: 600;
      color: var(--kia-text-secondary);
    }

    .hero-vdiv {
      width: 1px;
      height: 20px;
      background: light-dark(rgba(15, 23, 42, 0.14), rgba(255, 255, 255, 0.14));
      align-self: center;
    }

    .hero-soc-val {
      font-size: 22px;
      font-weight: 800;
      line-height: 1;
    }

    .hero-cap-pills {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
    }

    .soc-track {
      position: relative;
      width: 100%;
      height: 8px;
      border-radius: 999px;
      background: light-dark(rgba(15, 23, 42, 0.10), rgba(255, 255, 255, 0.08));
      margin-top: 11px;
      overflow: visible;
    }

    .soc-band-dc {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(3, 105, 161, 0.14), rgba(56, 189, 248, 0.14));
    }

    .soc-band-ac {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(21, 128, 61, 0.16), rgba(34, 197, 94, 0.20));
    }

    .soc-fill {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      transition: width 350ms ease;
    }

    .soc-mark {
      position: absolute;
      top: -4px;
      bottom: -4px;
      width: 3px;
      border-radius: 2px;
      transform: translateX(-50%);
    }

    .hero-foot-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-top: 9px;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      width: 100%;
    }

    /* ── Adaptive Quick Controls Dock ── */
    .qc-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }

    .qc-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 60px;
      padding: 5px 4px;
      border-radius: 17px;
      background: light-dark(#ffffff, rgba(15, 24, 38, 0.82));
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
    }

    .qc-btn.unlocked {
      background: light-dark(#fffbeb, rgba(251, 191, 36, 0.20));
      border: 1.5px solid light-dark(rgba(180, 83, 9, 0.55), rgba(251, 191, 36, 0.68));
    }

    .qc-btn.active-sky {
      background: light-dark(#f0f9ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid light-dark(rgba(3, 105, 161, 0.50), rgba(56, 189, 248, 0.68));
    }

    .qc-btn.busy {
      background: light-dark(#f0f9ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.1s ease-in-out infinite;
      }
    }

    .qc-lbl {
      font-size: 10.5px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
    }

    /* ── 2x2 Atelier Bento Grid (Dual-Action Affordances) ── */
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
    }

    .bento-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      height: 164px;
      background: var(--kia-surface-glass);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 14px;
      overflow: hidden;
      text-align: left;
    }

    .bento-hit-area {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
      transition: background 110ms ease;
    }

    .bento-hit-area:active {
      background: light-dark(rgba(15, 23, 42, 0.055), rgba(255, 255, 255, 0.07));
    }

    .bento-hit-area:focus-visible {
      outline: 2px solid var(--kia-accent-sky);
      outline-offset: -2px;
    }

    .bento-card.bottom-row {
      height: 160px;
    }

    .bento-card.warm {
      border-color: light-dark(rgba(194, 65, 12, 0.36), rgba(255, 123, 41, 0.58));
      background: linear-gradient(
        155deg,
        light-dark(#fff7ed, rgba(255, 123, 41, 0.24)) 0%,
        light-dark(#ffffff, rgba(22, 12, 8, 0.94)) 85%
      );
    }

    .bento-card.cool {
      border-color: light-dark(rgba(3, 105, 161, 0.34), rgba(56, 189, 248, 0.52));
      background: linear-gradient(
        155deg,
        light-dark(#f0f9ff, rgba(56, 189, 248, 0.22)) 0%,
        light-dark(#ffffff, rgba(10, 18, 28, 0.94)) 85%
      );
    }

    .bento-card.live-emerald {
      border-color: light-dark(rgba(21, 128, 61, 0.36), rgba(34, 197, 94, 0.52));
      background: linear-gradient(
        155deg,
        light-dark(#f0fdf4, rgba(34, 197, 94, 0.22)) 0%,
        light-dark(#ffffff, rgba(10, 20, 18, 0.94)) 85%
      );
    }

    .bento-top-btn {
      position: relative;
      z-index: 2;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 100%;
      padding: 0 2px;
      align-items: stretch;
      text-align: left;
    }

    .bento-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      width: 100%;
    }

    .bento-hdr-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }

    /* Interactive quick-action icon button (40x40 crisp tactile ring + power dot) */
    .bento-icon-box {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      width: 40px;
      height: 40px;
      border-radius: 13px;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.08));
      border: 1.5px solid light-dark(rgba(15, 23, 42, 0.14), rgba(255, 255, 255, 0.18));
      box-shadow: 0 2px 6px light-dark(rgba(15, 23, 42, 0.06), rgba(0, 0, 0, 0.30));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .bento-icon-box.actionable::after {
      content: "";
      position: absolute;
      top: 4px;
      right: 4px;
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--_dot-col, var(--kia-text-muted));
      opacity: 0.72;
    }

    .bento-icon-box.actionable.is-live::after {
      background: #ffffff;
      opacity: 0.95;
    }

    .bento-icon-box.actionable.busy {
      border-color: var(--kia-accent-sky);
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-shimmer 1.1s ease-in-out infinite;
      }
    }

    /* Quiet decorative icon badge for non-toggle studio cards (e.g. Last Charge) */
    .bento-icon-box.static {
      pointer-events: none;
      width: 36px;
      height: 36px;
      border-radius: 12px;
      border: 1px solid transparent;
      box-shadow: none;
      background: light-dark(#f1f5f9, rgba(255, 255, 255, 0.06));
    }

    .bento-title {
      font-size: 14.5px;
      font-weight: 700;
      line-height: 1.15;
      color: var(--kia-text-primary);
    }

    .bento-sub {
      font-size: 11px;
      font-weight: 600;
      color: var(--kia-text-secondary);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .bento-pill-track {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      padding: 3px;
      width: 100%;
      display: grid;
      grid-template-columns: 34px 1fr 34px;
      align-items: center;
      gap: 4px;
    }

    .bento-split-pill {
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      display: grid;
      grid-template-columns: 1.14fr 1px 0.86fr;
      align-items: center;
      padding: 0 10px;
      width: 100%;
      font-variant-numeric: tabular-nums;
    }

    .bento-dep-pill {
      position: relative;
      z-index: 2;
      pointer-events: none;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08));
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      width: 100%;
      font-variant-numeric: tabular-nums;
    }

    /* ── Tablet / Desktop 5-Tile Vitals Card (hidden on phone) ── */
    .vitals-card {
      display: none;
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      width: 100%;
      background: var(--kia-surface-glass);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 12px 14px;
      text-align: left;
    }

    .vitals-5 {
      display: grid;
      grid-template-columns: 1.36fr 0.85fr 0.88fr 1.08fr 0.60fr;
      gap: 5px;
      width: 100%;
    }

    .v5-tile {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: light-dark(#f8fafc, rgba(7, 12, 20, 0.56));
      border: 1px solid light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.06));
      border-radius: 11px;
      padding: 7px 6px;
      text-align: left;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }

    .v5-cap {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.03em;
      color: var(--kia-text-muted);
      line-height: 1.05;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v5-val {
      font-size: 12.5px;
      font-weight: 700;
      margin-top: 4px;
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v5-unit {
      font-size: 10px;
      font-weight: 600;
      color: var(--kia-text-muted);
    }

    @keyframes kia-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes kia-air {
      0% {
        stroke-dashoffset: 58;
        opacity: 0;
      }
      35% {
        opacity: 0.8;
      }
      100% {
        stroke-dashoffset: 0;
        opacity: 0;
      }
    }

    @keyframes kia-comet {
      from {
        stroke-dashoffset: 260;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    @keyframes kia-ripple {
      0% {
        transform: scale(0.28);
        opacity: 0.92;
      }
      100% {
        transform: scale(1.12);
        opacity: 0;
      }
    }

    .kia-spin {
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-spin 1s linear infinite;
      }
    }

    .kia-air1,
    .kia-air2,
    .kia-air3 {
      stroke-dasharray: 18 40;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-air 2.1s ease-in-out infinite;
      }
    }
    .kia-air2 {
      animation-delay: -0.7s;
    }
    .kia-air3 {
      animation-delay: -1.4s;
    }

    .kia-cm1 {
      stroke-dasharray: 46 214;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
    }
    .kia-cm2 {
      stroke-dasharray: 22 238;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        animation-delay: -0.9s;
      }
    }
    .kia-dc .kia-cm1 {
      stroke-dasharray: 64 196;
      animation-duration: 0.95s;
      animation-timing-function: linear;
    }
    .kia-dc .kia-cm2 {
      stroke-dasharray: 34 226;
      animation-duration: 0.95s;
      animation-timing-function: linear;
      animation-delay: -0.47s;
    }

    .kia-rp1,
    .kia-rp2 {
      transform-box: fill-box;
      transform-origin: center;
      @media (prefers-reduced-motion: no-preference) {
        animation: kia-ripple 2.2s ease-out infinite;
      }
    }
    .kia-rp2 {
      animation-delay: -1.1s;
    }
  }

  @layer responsive {
    .tablet-map-card {
      display: none;
      min-width: 0;
    }

    /* Landscape Tablet & Wide Desktop (>= 840px):
       Base (Auto 840-1279px & 2-Col Split): Balanced 50/50 Flagship Cockpit */
    @container (min-width: 840px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        grid-template-rows: 252px auto auto auto;
        grid-template-areas:
          "hero   map"
          "hero   bentos"
          "dock   bentos"
          "vitals bentos";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-card {
        padding: 16px 18px 16px;
        gap: 10px;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-vname {
        font-size: 18px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-car-btn {
        min-height: 222px;
        padding: 6px 0;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-car-wrap {
        max-width: 470px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-range-val {
        font-size: 46px;
      }
      .cockpit-grid:not([data-layout="compact"]) .hero-soc-val {
        font-size: 23px;
      }
      .cockpit-grid:not([data-layout="compact"]) .vitals-card {
        display: flex;
      }
      .cockpit-grid:not([data-layout="compact"]) .tablet-map-card {
        display: block;
        height: 252px;
      }
      .cockpit-grid:not([data-layout="compact"]) .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(158px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-card,
      .cockpit-grid:not([data-layout="compact"]) .bento-card.bottom-row {
        height: 100%;
        min-height: 158px;
        padding: 13px 14px;
        gap: 9px;
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-top-btn {
        gap: 7px;
      }

      /* Mode 2: Hero Focus (~58% / 42% asymmetric showcase) */
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        grid-template-rows: 244px auto auto auto;
        grid-template-areas:
          "hero   map"
          "hero   bentos"
          "dock   bentos"
          "vitals bentos";
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-card {
        padding: 18px 20px 18px;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-car-btn {
        min-height: 252px;
        padding: 8px 0;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-car-wrap {
        max-width: 540px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-range-val {
        font-size: 50px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-soc-val {
        font-size: 25px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .tablet-map-card {
        height: 244px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .area-bentos {
        grid-template-rows: repeat(2, minmax(166px, 1fr));
        gap: 10px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .bento-card.bottom-row {
        min-height: 166px;
        padding: 12px 12px;
      }

      /* Mode 3: User-Selected 3-Col Wide (unlocked from 840px+) */
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] {
        grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.88fr);
        grid-template-rows: auto auto;
        grid-template-areas:
          "hero bentos map"
          "dock vitals map";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-hero {
        height: 100%;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-car-btn {
        min-height: 196px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-car-wrap {
        max-width: 420px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-range-val {
        font-size: 42px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-dock {
        height: 100%;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-dock .qc-btn {
        height: 100%;
        min-height: 68px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(168px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .bento-card.bottom-row {
        min-height: 168px;
        padding: 12px 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .vitals-5 {
        gap: 4px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-tile {
        padding: 6px 4px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-val {
        font-size: 11px;
        letter-spacing: -0.02em;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .tablet-map-card {
        display: block;
        height: 100%;
        min-height: 450px;
      }
    }

    /* Auto mode on Wide Desktop / Large iPad Pro / Wall Panel (>= 1280px): 3-Col Command Center */
    @container (min-width: 1280px) {
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] {
        grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.90fr);
        grid-template-rows: auto auto;
        grid-template-areas:
          "hero bentos map"
          "dock vitals map";
        align-items: stretch;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-hero {
        height: 100%;
        justify-content: space-between;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .hero-car-btn {
        min-height: 224px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .hero-car-wrap {
        max-width: 460px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-dock {
        height: 100%;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-dock .qc-btn {
        height: 100%;
        min-height: 68px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .area-bentos {
        height: 100%;
        grid-template-rows: repeat(2, minmax(170px, 1fr));
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .bento-card,
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .bento-card.bottom-row {
        height: 100%;
        min-height: 170px;
        padding: 13px 14px;
        gap: 9px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .tablet-map-card {
        display: block;
        height: 100%;
        min-height: 460px;
      }
    }

    .cockpit-grid[data-layout="wide"] {
      grid-template-columns: minmax(0, 1.24fr) minmax(0, 1.12fr) minmax(0, 0.90fr);
      grid-template-rows: auto auto;
      grid-template-areas:
        "hero bentos map"
        "dock vitals map";
      align-items: stretch;
      gap: 12px;
    }
    .cockpit-grid[data-layout="wide"] .vitals-card {
      display: flex;
    }
    .cockpit-grid[data-layout="wide"] .tablet-map-card {
      display: block;
      height: 100%;
      min-height: 450px;
    }
  }
`;
function zi(i, e = !1) {
  return l`
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.3"
      stroke-linecap="round"
      stroke-linejoin="round"
      class=${e ? "kia-spin" : ""}
      style="stroke:${i};display:block;flex-shrink:0;"
    >
      <path d="M21 12a9 9 0 0 1-15.5 6.36L3 16"></path>
      <path d="M3 21v-5h5"></path>
      <path d="M3 12a9 9 0 0 1 15.5-6.36L21 8"></path>
      <path d="M21 3v5h-5"></path>
    </svg>
  `;
}
function ht(i = 14) {
  return l`
    <svg
      width=${i}
      height=${i}
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      style="stroke:var(--kia-text-muted);display:block;flex-shrink:0;"
    >
      <path d="M9 6l6 6-6 6"></path>
    </svg>
  `;
}
function Na(i, e, t, a, r, n, s, o) {
  const v = e / 100 * 731, d = t / 100 * 324, b = a ? 12 : -12, h = r ? s ? "#38bdf8" : "#22c55e" : "#38bdf8", y = s ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", _ = a ? 657 : 74, w = a ? _ - 12 : _ + 12, z = a ? `M ${w} 196 C ${w - 18} 256, ${Math.min(621, v + 52)} ${Math.max(d + 76, 232)}, ${v + 20} ${d + 32} C ${v + 12} ${d + 16}, ${v + 6} ${d + 6}, ${v} ${d}` : `M ${w} 196 C ${w + 18} 256, ${Math.max(110, v - 52)} ${Math.max(d + 76, 232)}, ${v - 20} ${d + 32} C ${v - 12} ${d + 16}, ${v - 6} ${d + 6}, ${v} ${d}`, T = a ? `M 739 242 C 667 256, ${Math.min(641, v + 72)} 240, ${v + 30} ${d + 34} C ${v + 18} ${d + 18}, ${v + 9} ${d + 6}, ${v} ${d}` : `M -8 242 C 64 256, ${Math.max(90, v - 72)} 240, ${v - 30} ${d + 34} C ${v - 18} ${d + 18}, ${v - 9} ${d + 6}, ${v} ${d}`, D = (x) => ae`
    <path d="${x}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${x}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${x}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${h}"></path>
    ${r ? ae`
            <path d="${x}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${h}"></path>
            <path d="${x}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${x}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${y}"></path>
          ` : k}
  `;
  return ae`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${s ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${h}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${h}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${h}"></stop>
        </radialGradient>
      </defs>
      ${r || n ? ae`
              ${i === "Wallbox" ? ae`
                      <rect x="${_ - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${_ - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${_ - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${_ - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${_}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${h}"></circle>
                      <circle cx="${_}" cy="143" r="4" fill="${y}"></circle>
                      ${D(z)}
                      <path d="M ${v + b} ${d + 11} L ${v + b * 0.25} ${d + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : i === "Tether" ? ae`
                        ${D(T)}
                        <path d="M ${v + b} ${d + 11} L ${v + b * 0.25} ${d + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : ae`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${h}"></ellipse>`}
              <circle cx="${v}" cy="${d}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? ae`
                      <circle cx="${v}" cy="${d}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${h}"></circle>
                      <circle cx="${v}" cy="${d}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${y}"></circle>
                    ` : k}
              <circle cx="${v}" cy="${d}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${h}"></circle>
              <circle cx="${v}" cy="${d}" r="2.8" fill="${y}"></circle>
            ` : k}
      ${o ? ae`
              <g>
                <line x1="${v}" y1="0" x2="${v}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${d}" x2="${731}" y2="${d}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${v}" cy="${d}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, v + 22))}" y="${Math.max(10, d - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, v + 77))}" y="${Math.max(25, d - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : k}
    </svg>
  `;
}
function za(i) {
  if (!i) return { text: "—", stale: !0 };
  const e = new Date(i).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function Pa(i) {
  if (!i || !i.includes(":")) return "7:30 AM";
  const [e, t] = i.split(":").map(Number), a = /* @__PURE__ */ new Date();
  return a.setHours(e || 0, t || 0, 0, 0), a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function La(i, e, t = !1) {
  const a = e.prefix, r = lt(e.hass), n = e.num(`sensor.${a}_ev_battery_level`), s = Number.isFinite(n) && n >= 0, o = s ? Math.max(0, Math.min(100, Math.round(n))) : 0, c = e.num(`sensor.${a}_ev_range`), v = Number.isFinite(c) && c >= 0 ? String(Math.round(c)) : "—", d = e.raw(`device_tracker.${a}_location`), b = ((d == null ? void 0 : d.state) || "").trim(), h = b.toLowerCase(), y = !d || ["unavailable", "unknown", ""].includes(h);
  let _ = y ? "Offline" : "Away", w = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", z = "var(--kia-text-secondary)";
  y ? (w = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", z = "var(--kia-accent-danger)") : ["not_home", "away", "none"].includes(h) ? _ = e.geocodedLocation.shortLabel : (_ = b.replace(/\b\w/g, (O) => O.toUpperCase()), h === "home" ? (_ = "Home", w = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", z = "var(--kia-accent-sky)") : ["work", "office"].includes(h) ? (w = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", z = "var(--kia-accent-purple)") : (w = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", z = "var(--kia-accent-amber)"));
  const T = e.str(`sensor.${a}_last_updated_at`) || e.str(`sensor.${a}_data_last_updated_at`), D = za(T), x = e.charging || e.isOn(`switch.${a}_ev_charging`), L = e.pluggedIn, p = e.hvacOn, C = e.locked, j = e.isOn(`binary_sensor.${a}_defrost`) || e.isOn(`binary_sensor.${a}_defroster`), H = e.pendingAction, M = Math.round($e(i, `temp:${a}`, e.targetTemp)), A = e.currentCabinTemp, P = e.isWarming, K = e.num(`sensor.${a}_ev_charging_power`, 0), N = e.cockpitNum("sensor", "evse_power", 0, `sensor.${a}_evse_power`), F = x ? Math.max(K, N) : N > 0.5 ? N : 0, $ = x && K > 25, W = Math.max(50, Math.min(100, Math.round(e.num(`number.${a}_ac_charging_limit`, 80)))), Y = Math.max(50, Math.min(100, Math.round(e.num(`number.${a}_dc_charging_limit`, 100)))), f = Math.round($e(i, `lim:ac:${a}`, W)), R = Math.round($e(i, `lim:dc:${a}`, Y)), I = $ ? R : f, B = $ ? `number.${a}_dc_charging_limit` : `number.${a}_ac_charging_limit`, U = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${a}_energy_to_limit`), Q = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${a}_cost_to_limit`), m = e.estimatedChargeMinutes;
  let E = "", oe = "";
  if (x && m > 0) {
    const O = m, te = Math.floor(O / 60), Me = O % 60;
    E = (te > 0 ? `${te}h ${Me}m` : `${Me}m`) + " left";
    const Tt = new Date(Date.now() + O * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    oe = ` · ${te > 0 ? `${te}h ${Me}m` : `${Me}m`} to ${I}% (${Tt})`;
  }
  const ce = e.cockpitNum("sensor", "session_energy", 0, `sensor.${a}_session_kwh`), V = e.cockpitNum("sensor", "session_cost", 0, `sensor.${a}_session_cost`), G = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${a}_session_range_added`), J = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${a}_efficiency`), re = e.smartCharge, ee = e.nextDeparture, X = e.cockpitOn("switch", "departure_planner", `input_boolean.${a}_departure_enabled`), be = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${a}_departure_weekdays`), S = e.skipNextDeparture, le = ee.enabled && ee.ready_by ? `${ee.ready_by}:00` : e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${a}_ready_by`), pe = Pa(le), ve = e.departureTemp, Ne = e.heroImage, He = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${a}_charge_anim_style`), ze = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${a}_closure_style`), q = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${a}_port_x`), ue = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${a}_port_y`), Vt = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${a}_port_side`).toLowerCase() === "right", Ct = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${a}_calibrate_port`), he = [];
  e.isOn(`binary_sensor.${a}_sunroof`) && he.push({ ax: 46, ay: 29, px: 43, py: 4, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)", crit: !1 }), e.isOn(`binary_sensor.${a}_back_left_door`) && he.push({ ax: 52.5, ay: 31, px: 60, py: 19, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${a}_front_left_door`) && he.push({ ax: 63, ay: 43, px: 84, py: 28, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${a}_hood`) && he.push({ ax: 67, ay: 46, px: 87, py: 41, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${a}_front_right_door`) && he.push({ ax: 43, ay: 57, px: 50, py: 85, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${a}_back_right_door`) && he.push({ ax: 37, ay: 56, px: 22, py: 85, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${a}_trunk`) && he.push({ ax: 32, ay: 45, px: 13, py: 39, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)", crit: !0 });
  const Le = e.windows, ke = [
    { k: "FL", v: Le.fl, ax: 59.5, ay: 35.5, px: 80, py: 15 },
    { k: "FR", v: Le.fr, ax: 43, ay: 35, px: 42, py: 15 },
    { k: "RL", v: Le.rl, ax: 50, ay: 30, px: 61, py: 6 },
    { k: "RR", v: Le.rr, ax: 38, ay: 37, px: 19, py: 17 }
  ].filter((O) => O.v === 1 || O.v === 2);
  if (ke.length === 4 && ke.every((O) => O.v === 1))
    he.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · OPEN",
      col: "var(--kia-accent-danger)",
      crit: !0
    });
  else if (ke.length === 4 && ke.every((O) => O.v === 2))
    he.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · VENT",
      col: "var(--kia-accent-amber)",
      crit: !1
    });
  else
    for (const O of ke)
      he.push({
        ax: O.ax,
        ay: O.ay,
        px: O.px,
        py: O.py,
        dir: "up",
        label: `${O.k} WIN · ${O.v === 1 ? "OPEN" : "VENT"}`,
        col: O.v === 1 ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)",
        crit: O.v === 1
      });
  const se = [];
  for (const O of he) {
    const te = { ...O };
    for (let Me = 0; Me < 6 && se.find((fi) => Math.abs(fi.px - te.px) < 23 && Math.abs(fi.py - te.py) < 11.5); Me++)
      te.dir === "down" ? te.py = Math.min(95, te.py + 12) : te.py >= 14 ? te.py = Math.max(3, te.py - 12) : te.px = te.px < 50 ? Math.max(12, te.px - 14) : Math.min(88, te.px + 14);
    se.push(te);
  }
  const De = se.some((O) => O.crit), vt = se.length > 0 && ze !== "Universal Pill", Ht = `${vt && se.some((O) => O.dir === "up") ? "12px" : "-6px"} 0 ${vt && se.some((O) => O.dir === "down") ? "8px" : "-2px"} 0`, Wt = (O) => {
    const te = e.str(O, "Off");
    return te !== "Off" && te !== "";
  }, St = e.hybridAvailable ? [
    `select.${a}_seat_driver_with_climate`,
    `select.${a}_seat_passenger_with_climate`,
    `select.${a}_seat_left_rear_with_climate`,
    `select.${a}_seat_right_rear_with_climate`,
    `select.${a}_steering_wheel_heat_with_climate`
  ].filter(Wt).length + (e.isOn(`switch.${a}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${a}_rear_defrost_with_climate`) ? 1 : 0) : 0, Ce = e.num(`sensor.${a}_car_battery_level`), oi = e.num(`sensor.${a}_odometer`), Qe = e.num(`sensor.${a}_dtc_count`), Ut = e.str(`sensor.${a}_next_service`, "—"), ci = se.length > 0 || Number.isFinite(Qe) && Qe > 0 || Number.isFinite(Ce) && Ce < 65, li = e.socBarStyle;
  let de = "var(--kia-text-secondary)";
  s && ($ ? de = "var(--kia-accent-sky)" : x ? de = "var(--kia-accent-emerald)" : li === "Minimalist" ? o <= 15 ? de = "var(--kia-accent-danger)" : o <= 30 ? de = "var(--kia-accent-amber)" : de = "light-dark(#334155, #e2e8f0)" : li === "Mint-Emerald" ? o <= 20 ? de = "var(--kia-accent-danger)" : o <= 40 ? de = "var(--kia-accent-amber)" : o <= 65 ? de = "light-dark(#0d9488, #2dd4bf)" : de = "var(--kia-accent-emerald)" : o <= 20 ? de = "var(--kia-accent-danger)" : o <= 40 ? de = "var(--kia-accent-amber)" : de = "var(--kia-accent-emerald)");
  const Ji = se.length ? De ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.34) 0%, transparent 72%)" : x ? $ ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : p ? P ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", ea = se.length ? De ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)" : x ? $ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : p && P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)", ye = [];
  if (e.isOn(`binary_sensor.${a}_front_left_door`) && ye.push("FL Door"), e.isOn(`binary_sensor.${a}_front_right_door`) && ye.push("FR Door"), e.isOn(`binary_sensor.${a}_back_left_door`) && ye.push("RL Door"), e.isOn(`binary_sensor.${a}_back_right_door`) && ye.push("RR Door"), e.isOn(`binary_sensor.${a}_hood`) && ye.push("Frunk"), e.isOn(`binary_sensor.${a}_trunk`) && ye.push("Trunk"), e.isOn(`binary_sensor.${a}_sunroof`) && ye.push("Sunroof"), ke.length === 4 && ke.every((O) => O.v === 1))
    ye.push("4 Windows Open");
  else if (ke.length === 4 && ke.every((O) => O.v === 2))
    ye.push("4 Windows Vented");
  else
    for (const O of ke)
      ye.push(`${O.k} Win ${O.v === 1 ? "Open" : "Vented"}`);
  let We = `To ${f}% AC cap · Tap for caps`, It = "", Xe = "var(--kia-text-secondary)";
  s ? ye.length > 0 ? (We = `Perimeter alert · ${ye.join(", ")}`, Xe = De ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)") : x ? (We = `${$ ? "DC Fast" : "Charging"}${F > 0 ? ` · ${F.toFixed(1)} kW` : ""}${oe}`, Xe = $ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : p ? (We = `${P ? "Warming cabin" : "Cooling cabin"} to ${M}${e.tempUnit}`, Xe = P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !C && e.has(`lock.${a}_door_lock`) ? (We = "Doors unlocked · Tap Lock or Car", Xe = "var(--kia-accent-amber)") : U > 0 && (We = `${L ? "Plugged in · " : ""}To ${f}% AC cap`, It = `+${U.toFixed(1)} kWh · ${e.currency}${Q.toFixed(2)}`) : (We = "Telemetry offline · Tap Sync above", Xe = "var(--kia-accent-danger)");
  const Ze = Ae(
    i,
    () => ie("diagnostics", i),
    () => void e.callCockpit("refresh_vehicle")
  ), ut = H.startsWith("Lock") || H.startsWith("Unlock"), Et = H.startsWith("Flash"), Mt = H.startsWith("Horn"), At = H.startsWith("Defrost"), di = H.startsWith("Starting Charge") || H.startsWith("Stopping Charge"), pi = H.startsWith("Starting Climate") || H.startsWith("Stopping Climate"), Je = Ae(
    i,
    () => {
      Ge(i, {
        title: C ? `Unlock ${e.liveVehicleName}?` : `Lock ${e.liveVehicleName}?`,
        message: C ? `Unlock all ${e.liveVehicleName} doors via Kia Connect.` : `Lock all ${e.liveVehicleName} doors via Kia Connect.`,
        confirmLabel: C ? "Unlock Doors" : "Lock Doors",
        tone: C ? "amber" : "emerald",
        onConfirm: () => {
          e.callCockpit("safe_action", {
            target_action: C ? "lock.unlock" : "lock.lock",
            target_entity: `lock.${a}_door_lock`
          });
        }
      });
    },
    () => ie("diagnostics", i),
    "medium"
  ), et = Ae(
    i,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${a}_start_hazard_lights`
    }),
    () => ie("location", i)
  ), tt = Ae(
    i,
    () => {
      Ge(i, {
        title: `Sound ${e.liveVehicleName} Horn?`,
        message: `Trigger horn and hazard lights on ${e.liveVehicleName}.`,
        confirmLabel: "Horn & Lights",
        tone: "amber",
        onConfirm: () => {
          e.callCockpit("safe_action", {
            target_action: "button.press",
            target_entity: `button.${a}_start_hazard_lights_and_horn`
          });
        }
      });
    },
    () => ie("location", i),
    "medium"
  ), it = Ae(
    i,
    () => void e.callCockpit("toggle_defrost"),
    () => ie("climate", i),
    "medium"
  ), ta = () => {
    Ge(i, {
      title: x ? `Stop ${e.liveVehicleName} Charging?` : `Start ${e.liveVehicleName} Charging?`,
      message: x ? `Pause the active charging session on ${e.liveVehicleName}.` : `Initiate charging on ${e.liveVehicleName} up to your ${I}% cap.`,
      confirmLabel: x ? "Stop Charge" : "Start Charge",
      tone: x ? "danger" : "emerald",
      onConfirm: () => {
        e.callCockpit("safe_action", {
          target_action: x ? "switch.turn_off" : "switch.turn_on",
          target_entity: `switch.${a}_ev_charging`
        });
      }
    });
  }, ia = () => {
    g(i, "medium"), e.callCockpit(p ? "hybrid_climate_stop" : "hybrid_climate_start"), Z(i, p ? "Stopping cabin climate…" : `Starting climate (${M}${e.tempUnit})…`, "info");
  }, aa = () => {
    g(i, "medium"), e.setEntityValue(
      "switch",
      "departure_planner",
      !X,
      `input_boolean.${a}_departure_enabled`
    );
  }, vi = (O) => {
    g(i, "light");
    const te = Math.max(50, Math.min(100, I + O));
    me(i, $ ? `lim:dc:${a}` : `lim:ac:${a}`, te), e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: B,
      action_data: { value: te }
    });
  }, ui = (O) => {
    g(i, "light");
    const te = e.isFahrenheit ? 62 : 17, Me = e.isFahrenheit ? 82 : 27, Tt = Math.max(te, Math.min(Me, M + O));
    me(i, `temp:${a}`, Tt), e.callCockpit("step_target_temp", { delta: O });
  }, mi = re.mode !== "Off", Bt = mi && re.hold, ra = mi && re.status.startsWith("Departure Priority"), gi = e.oneShot100 ? { cls: "amber", text: "100% 1×" } : ra ? { cls: "emerald", text: "DEP PRIO" } : Bt && L ? {
    cls: "amber",
    text: re.mode === "Solar Surplus" ? "SOLAR HOLD" : re.mode === "Dynamic Tariff" ? "TARIFF HOLD" : "OFF-PEAK"
  } : x ? { cls: $ ? "sky" : "emerald", text: $ ? "DC FAST" : "AC L2" } : L ? { cls: "sky", text: "PLUGGED" } : { cls: "", text: "IDLE" }, na = x ? F > 0 ? `${F.toFixed(1)} kW${E ? ` · ${E}` : ""}` : E || "Charging active" : Bt && L ? re.mode === "Solar Surplus" ? "Waiting for solar" : re.mode === "Dynamic Tariff" ? "Waiting for low rate" : "Paused · Off-Peak" : L ? U > 0 ? `Plugged · +${U.toFixed(1)} kWh` : "Plugged · At cap" : U > 0 ? `Unplugged · +${U.toFixed(1)} kWh` : "Unplugged", sa = p ? Number.isFinite(A) ? `${Math.round(A)}${e.tempUnit} → ${M}${e.tempUnit}` : P ? `Warming · ${M}${e.tempUnit}` : `Cooling · ${M}${e.tempUnit}` : St > 0 ? `Standby · ${St} armed` : Number.isFinite(A) ? `Standby · Cabin ${Math.round(A)}${e.tempUnit}` : `Standby · Target ${M}${e.tempUnit}`, jt = P ? "#ff7b29" : "#38bdf8", oa = se.length === 1 ? se[0].label.includes("OPEN") || se[0].label.includes("VENT") ? se[0].label : `${se[0].label} OPEN` : `${se.length} ${De ? "OPEN" : "VENT"}`, bi = e.capabilities.hazard_lights, hi = e.capabilities.horn_lights, ki = 2 + (bi ? 1 : 0) + (hi ? 1 : 0), Kt = e.tabletLayout, Ot = Kt === "2-Col Split" ? "split" : Kt === "Hero Focus" ? "hero" : Kt === "3-Col Wide" ? "wide3" : "auto", ca = e.config.layout === "wide" || Ot === "wide3" || Ot === "auto" && t ? "150%" : Ot === "hero" ? "55%" : "48%", mt = r.length >= 2 ? r[(r.findIndex((O) => O.prefix === a) + 1) % r.length] : null, la = X ? S ? "Skipping next run" : ee.enabled && ee.slot ? `${ee.weekday ? `${ee.weekday} · ` : ""}${ee.slot}` : `${be ? "Weekdays" : "Daily"} · ${ve}${e.tempUnit}` : "Schedule off";
  return l`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"} data-tablet-layout=${Ot}>
        <!-- Hero Showcase Card -->
        <section class="hero-card area-hero" part="hero">
            <!-- Hero Top Bar: EV9 (+ Switcher if multi-EV) + Zone | Sync/Pending | Gear -->
            <div class="hero-hdr">
              <div class="hero-hdr-left">
                <button
                  type="button"
                  class="kia-btn"
                  style="display:inline-flex;align-items:center;gap:7px;min-width:0;"
                  @click=${() => {
    g(i, "light"), ie("location", i);
  }}
                >
                  <span class="hero-vname">${e.liveVehicleName}</span>
                  <span class="hero-zone-pill" style=${w}>
                    <span class="hero-zone-dot" style="background:${z};"></span>
                    <span class="hero-zone-label">${_}</span>
                  </span>
                  ${ze === "Universal Pill" && se.length > 0 ? l`
                        <span class="kia-badge ${De ? "danger" : "amber"}">
                          ${oa}
                        </span>
                      ` : k}
                </button>
                ${mt ? l`
                      <button
                        type="button"
                        class="kia-btn hero-switch-pill"
                        title="Switch to ${mt.name}"
                        aria-label="Switch vehicle to ${mt.name}"
                        @click=${(O) => {
    O.stopPropagation(), g(i, "selection"), Oa(i, mt);
  }}
                      >
                        <ha-icon icon="mdi:swap-horizontal" style="--mdc-icon-size:12px"></ha-icon>
                        ${mt.name}
                      </button>
                    ` : k}
              </div>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!H && Number.isFinite(Ce) && Ce > 0 && Ce < 65 ? l`<span class="kia-badge amber kia-num">12V ${Math.round(Ce)}%</span>` : k}
                <button
                  type="button"
                  class="kia-btn hero-sync-btn ${H ? "busy" : D.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  aria-label="Refresh vehicle telemetry"
                  @click=${() => {
    g(i, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${H ? l`${zi("var(--kia-accent-sky)", !0)}<span>${H}</span>` : l`${zi(D.stale ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)")}<span>${D.text}</span>`}
                </button>
              </div>

              <button
                type="button"
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    g(i, "light"), ie("config", i);
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              type="button"
              class="kia-btn hero-car-btn"
              aria-label="Open Diagnostics Studio or hold to refresh telemetry"
              @click=${Ze.onClick}
              @pointerdown=${Ze.onPointerDown}
              @pointermove=${Ze.onPointerMove}
              @pointerup=${Ze.onPointerUp}
              @pointercancel=${Ze.onPointerCancel}
              @contextmenu=${Ze.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${Ji}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${ea} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${Ht};">
                <img
                  class="hero-img"
                  src=${Ne}
                  alt=${e.liveVehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(15,23,42,0.30),rgba(0,0,0,0.92)))${p ? ` drop-shadow(0 0 12px ${P ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${p ? ae`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${jt}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${jt}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${jt}"></path>
                      </svg>
                    ` : k}
                ${x || L || Ct ? Na(He, q, ue, Vt, x, L, $, Ct) : k}
                ${vt ? l`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${se.map(
    (O) => ae`
                            <line x1="${O.ax}" y1="${O.ay}" x2="${O.px}" y2="${O.py}" stroke="${O.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${O.ax}" cy="${O.ay}" r="1.2" fill="${O.col}"></circle>
                          `
  )}
                      </svg>
                      ${se.map(
    (O) => l`
                          <div
                            class="hero-pin-lbl"
                            style="left:${O.px}%;top:${O.py}%;transform:${O.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${O.col};">${O.label}</div>
                          </div>
                        `
  )}
                    ` : k}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              type="button"
              class="kia-btn hero-bar-btn"
              aria-label="Open Charging Studio"
              @click=${() => {
    g(i, "light"), ie("charging", i);
  }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${v}</span>
                    <span class="hero-range-unit">${e.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${de}">${s ? o : "—"}</span>
                    <span style="font-size:12px;font-weight:700;color:${de};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${f}%</span>
                  <span class="kia-badge sky">DC ${R}%</span>
                  ${ht(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${R}%;"></div>
                <div class="soc-band-ac" style="width:${f}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${o}%;background:linear-gradient(90deg,color-mix(in srgb,${de} 80%,transparent),${de});"
                ></div>
                ${f === R ? l`<div class="soc-mark" style="left:${f}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : l`
                      <div class="soc-mark" style="left:${f}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${R}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${Xe};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${We}</span>
                ${It ? l`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${It}</span>` : k}
              </div>
            </button>
          </section>

          <!-- Adaptive Quick Controls -->
          <div
            class="qc-grid area-dock"
            part="dock"
            style=${ki === 4 ? "" : `grid-template-columns:repeat(${ki},minmax(0,1fr));`}
          >
            <button
              type="button"
              class="kia-btn qc-btn ${ut ? "busy" : C ? "" : "unlocked"}"
              aria-pressed=${C}
              @click=${Je.onClick}
              @pointerdown=${Je.onPointerDown}
              @pointermove=${Je.onPointerMove}
              @pointerup=${Je.onPointerUp}
              @pointercancel=${Je.onPointerCancel}
              @contextmenu=${Je.onContextMenu}
            >
              <ha-icon
                icon=${ut ? "mdi:cloud-sync-outline" : C ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${ut ? "var(--kia-accent-sky)" : C ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${ut ? "var(--kia-accent-sky)" : C ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${ut ? H : C ? "Locked" : "Open"}
              </span>
            </button>

            ${bi ? l`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${Et ? "busy" : ""}"
                    @click=${et.onClick}
                    @pointerdown=${et.onPointerDown}
                    @pointermove=${et.onPointerMove}
                    @pointerup=${et.onPointerUp}
                    @pointercancel=${et.onPointerCancel}
                    @contextmenu=${et.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:alarm-light-outline"
                      style="--mdc-icon-size:21px;color:${Et ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${Et ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${Et ? "Flashing…" : "Flash"}
                    </span>
                  </button>
                ` : k}

            ${hi ? l`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${Mt ? "busy" : ""}"
                    @click=${tt.onClick}
                    @pointerdown=${tt.onPointerDown}
                    @pointermove=${tt.onPointerMove}
                    @pointerup=${tt.onPointerUp}
                    @pointercancel=${tt.onPointerCancel}
                    @contextmenu=${tt.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:bullhorn-outline"
                      style="--mdc-icon-size:21px;color:${Mt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${Mt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${Mt ? "Sending…" : "Horn"}
                    </span>
                  </button>
                ` : k}

            <button
              type="button"
              class="kia-btn qc-btn ${At ? "busy" : j ? "active-sky" : ""}"
              aria-pressed=${j}
              @click=${it.onClick}
              @pointerdown=${it.onPointerDown}
              @pointermove=${it.onPointerMove}
              @pointerup=${it.onPointerUp}
              @pointercancel=${it.onPointerCancel}
              @contextmenu=${it.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${j || At ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${j || At ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${At ? H : "Defrost"}
              </span>
            </button>
          </div>
        <!-- 2x2 Atelier Bento Grid (Dual-Action Affordance: Tactile Icon = Quick Toggle; Card Body = Studio) -->
        <div class="bento-grid area-bentos">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${x ? $ ? "cool" : "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Charging Studio"
                @click=${() => {
    g(i, "light"), ie("charging", i);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${x ? "is-live" : ""} ${di ? "busy" : ""}"
                    aria-label=${x ? "Stop charging" : "Start charging"}
                    aria-pressed=${x}
                    title=${x ? "Tap to stop charging" : "Tap to start charging"}
                    style="background:${x ? $ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""};border-color:${x ? "transparent" : ""};--_dot-col:${L ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    @click=${(O) => {
    O.stopPropagation(), ta();
  }}
                  >
                    <ha-icon
                      icon=${di ? "mdi:cloud-sync-outline" : "mdi:ev-station"}
                      style="--mdc-icon-size:19px;color:${x ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${gi.cls}">${gi.text}</span>
                    ${ht(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div
                    class="bento-sub"
                    style="color:${x ? $ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : Bt && L ? "var(--kia-accent-amber)" : ""}"
                  >
                    ${na}
                  </div>
                </div>
              </div>

              <div
                class="bento-pill-track"
                style="border-color:${$ ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${(O) => {
    O.stopPropagation(), vi(-10);
  }}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${$ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${$ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${(O) => {
    O.stopPropagation(), g(i, "light"), ie("charging", i);
  }}
                >
                  ${$ ? "DC" : "AC"} ${I}%
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${(O) => {
    O.stopPropagation(), vi(10);
  }}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${$ ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right) -->
            <div class="bento-card ${p ? P ? "warm" : "cool" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Climate Studio"
                @click=${() => {
    g(i, "light"), ie("climate", i);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${p ? "is-live" : ""} ${pi ? "busy" : ""}"
                    aria-label=${p ? "Stop climate" : "Start climate"}
                    aria-pressed=${p}
                    title=${p ? "Tap to stop climate" : "Tap to start climate"}
                    style="background:${p ? P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""};border-color:${p ? "transparent" : ""};--_dot-col:${St > 0 ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}"
                    @click=${(O) => {
    O.stopPropagation(), ia();
  }}
                  >
                    <ha-icon
                      icon=${pi ? "mdi:cloud-sync-outline" : p ? P ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${p ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${p ? P ? "orange" : "sky" : ""}">
                      ${p ? P ? "HEAT" : "A/C" : "OFF"}
                    </span>
                    ${ht(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${p ? P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : St > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${sa}
                  </div>
                </div>
              </div>

              <div class="bento-pill-track">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${(O) => {
    O.stopPropagation(), ui(-1);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  @click=${(O) => {
    O.stopPropagation(), g(i, "light"), ie("climate", i);
  }}
                >
                  ${M}${e.tempUnit}
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${(O) => {
    O.stopPropagation(), ui(1);
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left — decorative icon badge, full card opens Analytics) -->
            <button
              type="button"
              class="kia-btn bento-card bottom-row ${x ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    g(i, "light"), ie("analytics", i);
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box static"
                    style="background:${x ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 12%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:18px;color:${x ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${x ? "emerald" : ""}">${x ? "LIVE" : "DONE"}</span>
                    ${ht(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">${x ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-text-primary);font-weight:700;">${ce.toFixed(1)} kWh</span>
                    ·
                    <span>+${Math.round(G)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                    ${Number.isFinite(J) && J > 0 ? J.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(J) && J > 0 ? l`<span style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">${e.distUnit}/kWh</span>` : k}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                  ${e.currency}${V.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right) -->
            <div class="bento-card bottom-row ${X && !S ? "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Departure Planner"
                @click=${() => {
    g(i, "light"), ie("departure", i);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${X ? "is-live" : ""}"
                    aria-label=${X ? "Disable departure planner" : "Enable departure planner"}
                    aria-pressed=${X}
                    title=${X ? "Tap to disable departure" : "Tap to enable departure"}
                    style="background:${X ? S ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : ""};border-color:${X ? "transparent" : ""};--_dot-col:var(--kia-accent-purple)"
                    @click=${(O) => {
    O.stopPropagation(), aa();
  }}
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${X ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${X ? S ? "amber" : "emerald" : ""}">
                      ${X ? S ? "SKIP 1×" : "ON" : "OFF"}
                    </span>
                    ${ht(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${X ? S ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : ""}">
                    ${la}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill" style="justify-content:center;">
                ${X ? l`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:${S ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};font-size:11.5px;font-weight:700;">
                        <span style="width:6px;height:6px;border-radius:999px;background:${S ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};"></span>
                        ${pe}
                      </span>
                    ` : l`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:600;">Not Set</span>`}
              </div>
            </div>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card -->
          <button
            type="button"
            class="kia-btn vitals-card area-vitals"
            @click=${() => {
    g(i, "light"), ie("diagnostics", i);
  }}
          >
            <div class="kia-card-hdr" style="margin-bottom:8px;width:100%;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${ci ? "amber" : "emerald"}">
                ${se.length > 0 ? `${se.length} PERIMETER` : ci ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">
                  ${Number.isFinite(oi) ? l`${Math.round(oi).toLocaleString()}<span class="v5-unit"> ${e.distUnit}</span>` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(Ce) && Ce < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(Ce) ? `${Math.round(Ce)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${L ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${L ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">
                  ${Number.isFinite(Number(Ut)) ? l`${Math.round(Number(Ut)).toLocaleString()}<span class="v5-unit"> ${e.distUnit}</span>` : Ut}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(Qe) && Qe > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(Qe) ? String(Qe) : "—"}
                </div>
              </div>
            </div>
          </button>

          <!-- Tablet (top-right horizon) & Wide Desktop (Col 3 full-height panoramic) Live Location Map -->
          <div class="tablet-map-card area-map">
            <kia-ha-card-embed
              fill-height
              style="height:100%;--kia-embed-radius:22px;--kia-embed-height:100%;"
              .hass=${e.hass}
              .cardConfig=${{
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 16,
    aspect_ratio: ca,
    entities: [{ entity: `device_tracker.${a}_location` }]
  }}
              fallbackText="Vehicle map unavailable."
            ></kia-ha-card-embed>
          </div>
      </div>
    </div>
  `;
}
const Pi = /* @__PURE__ */ new WeakMap();
function Da(i, e) {
  let t = Pi.get(i);
  return t || (t = { dragging: !1, previewPct: e, tripOpen: !1, tripMiles: 100 }, Pi.set(i, t)), t;
}
function Se(i) {
  const e = i;
  typeof e.requestUpdate == "function" && e.requestUpdate();
}
const Ra = Ee`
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
function Fa(i, e, t, a) {
  const r = i.distUnit, n = e > 0 ? Math.round(a / e * t) : t, s = Math.max(0, (a - e) / 100 * i.batteryKwh), o = s * i.electricityRate, c = i.currency, u = i.nextDeparture;
  if (i.adhocLeaveMinutes > 0)
    return {
      dotColor: "var(--v42-sky)",
      title: `Spontaneous trip · Ready at ${i.adhocLeaveAt ? new Date(i.adhocLeaveAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : `in ${i.adhocLeaveMinutes}m`}`,
      sub: i.pluggedIn ? `Topping off & warming cabin to ${Math.round(i.targetTemp)}${i.tempUnit}` : `Cabin preconditioning to ${Math.round(i.targetTemp)}${i.tempUnit}`,
      navView: "departure"
    };
  if (i.charging) {
    const v = i.cockpitNum("sensor", "evse_power", 0) > 0.2 ? i.cockpitNum("sensor", "evse_power", 0) : i.num(`sensor.${i.prefix}_ev_charging_power`, 0), d = v > 0.5 && s > 0 ? s / v : 0, b = d > 0 ? d >= 1 ? `${Math.floor(d)}h ${Math.round(d % 1 * 60)}m left` : `${Math.max(1, Math.round(d * 60))}m left` : "Charging live";
    return {
      dotColor: v > 25 ? "var(--v42-sky)" : "var(--v42-emerald)",
      title: v > 0.2 ? `Charging at ${v.toFixed(1)} kW · Target ${a}%` : `Charging · Target ${a}%`,
      sub: `${b} · ~${n} ${r} at cap${s > 0 ? ` (+${s.toFixed(1)} kWh)` : ""}`,
      navView: "charging"
    };
  }
  if (i.pluggedIn && i.smartCharge.hold) {
    const v = u != null && u.enabled && !u.skipped ? `Ready by ${ne(u.ready_by)}` : "Scheduled Off-Peak", d = ne(
      i.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${i.prefix}_off_peak_start`)
    );
    return {
      dotColor: "var(--v42-emerald)",
      title: `${v} · ${a}% (~${n} ${r})`,
      sub: s > 0 ? `Waiting for cheap rates at ${d} · Est. +${s.toFixed(1)} kWh (${c}${o.toFixed(2)})` : "At target limit · Cabin warms before departure",
      navView: "departure"
    };
  }
  if (!i.pluggedIn && (u != null && u.enabled) && !u.skipped && e < a - 4) {
    const v = Math.max(1.4, i.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${i.prefix}_home_charge_kw`)), d = Math.max(15, Math.round(s / v * 60)), b = d >= 60 ? `${Math.floor(d / 60)}h ${d % 60}m` : `${d}m`;
    return {
      dotColor: "var(--v42-amber)",
      title: `Plug in tonight for ${ne(u.ready_by)} ${u.slot || "commute"}`,
      sub: `Needs ~${b} on your home charger to reach ${a}% (~${n} ${r})`,
      navView: "departure"
    };
  }
  return i.pluggedIn && e >= a - 1 ? {
    dotColor: "var(--v42-emerald)",
    title: `Ready to drive · ${e}% (~${t} ${r})`,
    sub: u != null && u.enabled && !u.skipped ? `Next departure ${u.weekday || ""} ${ne(u.ready_by)} · Cabin warms automatically` : `Plugged in at ${a}% daily limit`,
    navView: "charging"
  } : {
    dotColor: "var(--v42-muted)",
    title: `${i.geocodedLocation.primaryTitle} · ${e}% (~${t} ${r})`,
    sub: u != null && u.enabled && !u.skipped ? `Next commute ${u.weekday || ""} ${ne(u.ready_by)} · Daily limit ${a}%` : `Daily charge limit ${a}% · Drag bar above to adjust`,
    navView: "charging"
  };
}
function Va(i, e, t, a) {
  const r = e.prefix;
  if (t === "lock") {
    const n = e.locked;
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        aria-label=${n ? "Unlock vehicle" : "Lock vehicle"}
        @click=${() => {
      g(i, "medium"), n ? _e(i, {
        label: `Unlocking ${e.liveVehicleName}…`,
        delayMs: 2e3,
        onExecute: () => {
          e.callCockpit("safe_action", {
            target_action: "lock.unlock",
            target_entity: `lock.${r}_door_lock`
          });
        }
      }) : (e.callCockpit("safe_action", {
        target_action: "lock.lock",
        target_entity: `lock.${r}_door_lock`
      }), Z(i, `Locking ${e.liveVehicleName}…`, "info"));
    }}
      >
        <ha-icon
          icon=${n ? "mdi:lock" : "mdi:lock-open-variant-outline"}
          style="--mdc-icon-size:20px;color:${n ? "var(--v42-emerald)" : "var(--v42-amber)"};"
        ></ha-icon>
        <span>${n ? "Locked" : "Unlocked"}</span>
      </button>
    `;
  }
  if (t === "climate")
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        aria-label=${a ? "Stop cabin climate" : "Start cabin climate"}
        @click=${() => {
      g(i, "medium"), a ? _e(i, {
        label: "Stopping cabin climate…",
        delayMs: 2e3,
        onExecute: () => {
          e.callCockpit("hybrid_climate_stop");
        }
      }) : (e.callCockpit("hybrid_climate_start"), Z(i, `Warming cabin to ${Math.round(e.targetTemp)}${e.tempUnit}…`, "info"));
    }}
      >
        <ha-icon
          icon="mdi:fan"
          style="--mdc-icon-size:20px;color:${a ? "var(--v42-warm)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${a ? `${Math.round(e.targetTemp)}${e.tempUnit}` : "Climate"}</span>
      </button>
    `;
  if (t === "port") {
    const n = e.chargePortOpen;
    if (!e.capabilities.charge_port) {
      const o = e.charging;
      return l`
        <button
          type="button"
          class="v42-dock-btn"
          @click=${() => {
        g(i, "medium"), o ? _e(i, {
          label: "Stopping charging…",
          delayMs: 2e3,
          onExecute: () => {
            e.callCockpit("safe_action", {
              target_action: "switch.turn_off",
              target_entity: `switch.${r}_ev_charging`
            });
          }
        }) : (e.callCockpit("safe_action", {
          target_action: "switch.turn_on",
          target_entity: `switch.${r}_ev_charging`
        }), Z(i, "Starting charge…", "info"));
      }}
        >
          <ha-icon
            icon=${o ? "mdi:lightning-bolt" : "mdi:ev-plug-type1"}
            style="--mdc-icon-size:20px;color:${o ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
          ></ha-icon>
          <span>${o ? "Charging" : "Charge"}</span>
        </button>
      `;
    }
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
      g(i, "medium"), e.callCockpit("charge_port_action", { action_type: n ? "close" : "open" }), Z(i, n ? "Closing charge port…" : "Opening charge port…", "info");
    }}
      >
        <ha-icon
          icon="mdi:ev-station"
          style="--mdc-icon-size:20px;color:${n ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${n ? "Port Open" : "Port"}</span>
      </button>
    `;
  }
  if (t === "defrost") {
    const n = e.isOn(`binary_sensor.${r}_defrost`) || e.isOn(`binary_sensor.${r}_defroster`);
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
      g(i, "medium"), e.callCockpit("toggle_defrost");
    }}
      >
        <ha-icon
          icon="mdi:car-defrost-front"
          style="--mdc-icon-size:20px;color:${n ? "var(--v42-warm)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${n ? "Defrost On" : "Defrost"}</span>
      </button>
    `;
  }
  if (t === "charge") {
    const n = e.charging;
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
      g(i, "medium"), n ? _e(i, {
        label: "Stopping charging…",
        delayMs: 2e3,
        onExecute: () => {
          e.callCockpit("safe_action", {
            target_action: "switch.turn_off",
            target_entity: `switch.${r}_ev_charging`
          });
        }
      }) : e.callCockpit("safe_action", {
        target_action: "switch.turn_on",
        target_entity: `switch.${r}_ev_charging`
      });
    }}
      >
        <ha-icon
          icon=${n ? "mdi:lightning-bolt" : "mdi:ev-plug-type1"}
          style="--mdc-icon-size:20px;color:${n ? "var(--v42-emerald)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${n ? "Charging" : "Charge"}</span>
      </button>
    `;
  }
  if (t === "custom" && e.dockCustomEntity) {
    const n = e.dockCustomEntity, s = e.str(n), o = s === "open" || s === "on" || s === "unlocked", c = n.split(".")[0];
    return l`
      <button
        type="button"
        class="v42-dock-btn"
        @click=${() => {
      g(i, "medium"), _e(i, {
        label: `Triggering ${e.dockCustomLabel}…`,
        delayMs: 2e3,
        onExecute: () => {
          e.callCockpit("trigger_custom_dock", { entity_id: n });
        }
      });
    }}
      >
        <ha-icon
          icon=${c === "cover" ? o ? "mdi:garage-open-variant" : "mdi:garage-variant" : c === "light" ? "mdi:lightbulb-outline" : "mdi:gesture-tap-button"}
          style="--mdc-icon-size:20px;color:${o ? "var(--v42-sky)" : "var(--v42-ink2)"};"
        ></ha-icon>
        <span>${e.dockCustomLabel}</span>
      </button>
    `;
  }
  return l`
    <button
      type="button"
      class="v42-dock-btn"
      @click=${() => {
    g(i, "light"), ie("location", i);
  }}
    >
      <ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size:20px;color:var(--v42-sky);"></ha-icon>
      <span>Find</span>
    </button>
  `;
}
function Ha(i, e) {
  var He, ze;
  const t = e.prefix, a = Math.max(0, Math.min(100, Math.round(e.num(`sensor.${t}_ev_battery_level`, 0)))), r = Math.round(e.num(`sensor.${t}_ev_range`, 0)), n = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), s = e.isOn(`binary_sensor.${t}_hvac`), o = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), c = e.nextDeparture, u = e.distUnit, v = e.currency, d = e.tabletLayout === "Hero Focus" ? "layout-hero-focus" : e.tabletLayout === "3-Col Wide" ? "layout-3col" : "", b = (() => {
    const q = e.socBarStyle;
    return q === "Classic EV" ? e.charging ? "var(--v42-emerald)" : "var(--v42-sky)" : q === "Minimalist" ? e.charging ? "var(--v42-emerald)" : "var(--v42-ink)" : a < 20 ? "var(--v42-danger)" : a < 35 ? "var(--v42-amber)" : "var(--v42-emerald)";
  })(), h = Da(i, n);
  !h.dragging && h.debounceTimer === void 0 && (h.previewPct = n);
  const y = h.previewPct, _ = a > 0 ? Math.round(y / a * r) : r, w = Math.max(0, (y - a) / 100 * e.batteryKwh), z = w * e.electricityRate, T = [];
  e.isOn(`binary_sensor.${t}_front_left_door`) && T.push("Driver Door"), e.isOn(`binary_sensor.${t}_front_right_door`) && T.push("Pass Door"), e.isOn(`binary_sensor.${t}_back_left_door`) && T.push("Rear L Door"), e.isOn(`binary_sensor.${t}_back_right_door`) && T.push("Rear R Door"), e.isOn(`binary_sensor.${t}_trunk`) && T.push("Trunk"), e.isOn(`binary_sensor.${t}_hood`) && T.push("Hood");
  const D = e.windows;
  (D.fl > 0 || D.fr > 0 || D.rl > 0 || D.rr > 0) && T.push("Window Open");
  const x = e.tpmsTires, L = x.map((q) => q.pressure).filter((q) => q !== null), p = x.some((q) => q.low), C = e.health12v, j = T.length > 0 || p || C.status === "Critical" ? "var(--v42-danger)" : C.status === "Watch" ? "var(--v42-amber)" : "var(--v42-emerald)", H = L.length > 0 ? `Tires ${Math.min(...L)}–${Math.max(...L)} ${((He = x[0]) == null ? void 0 : He.unit) || "PSI"}` : p ? "Tire Pressure Alert" : "Tires OK", M = `${T.length > 0 ? T.join(", ") : "All closed"} · ${H} · 12V ${C.status}`, A = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), P = A > 0.3 ? A : 2.8, K = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), N = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), F = K * P, $ = e.iceMpg > 0 ? F / e.iceMpg * e.effectiveGasPrice : 0, W = Math.max(0, $ - N), Y = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), f = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), R = Y > 0 ? `Last: +${Y.toFixed(1)} kWh (${v}${f.toFixed(2)})${W >= 1 ? ` · Saved ${v}${Math.round(W)} vs. gas` : ""}` : W >= 1 ? `Saved ${v}${Math.round(W)} vs. gas this month` : "Tap to view charging & energy ledger", I = lt(e.hass), B = I.length > 1 ? I[(I.findIndex((q) => q.prefix === t) + 1) % I.length] : null, U = Fa(e, a, r, y), Q = Math.max(
    10,
    Math.min(90, e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`))
  ), m = Math.max(
    15,
    Math.min(85, e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`))
  ), E = e.heroImage.toLowerCase().includes("ev9.png"), oe = e.str(`sensor.${t}_last_updated_at`) || e.str(`sensor.${t}_data_last_updated_at`) || ((ze = e.raw(`sensor.${t}_ev_battery_level`)) == null ? void 0 : ze.last_updated), ce = dt(oe), V = e.geocodedLocation.primaryTitle.replace(/^Parked at /, ""), G = e.pendingAction, J = e.commandFeedback, re = J.ts > 0 ? Math.max(0, Date.now() / 1e3 - J.ts) : 999, ee = !G && re <= 10 && !!(J.error || J.status);
  (G || ee) && h.choreoTickTimer === void 0 ? h.choreoTickTimer = window.setInterval(() => {
    if (!i.isConnected) {
      h.choreoTickTimer !== void 0 && (window.clearInterval(h.choreoTickTimer), h.choreoTickTimer = void 0);
      return;
    }
    Se(i);
  }, 1e3) : !G && !ee && h.choreoTickTimer !== void 0 && (window.clearInterval(h.choreoTickTimer), h.choreoTickTimer = void 0);
  const X = G && e.pendingStartedTs > 0 ? Math.max(0, Math.round(Date.now() / 1e3 - e.pendingStartedTs)) : 0, be = G ? e.pendingPhase === "waking" ? `Waking ${e.liveVehicleName}… (${X}s)` : e.pendingPhase === "verifying" ? `Confirming telemetry… (${X}s)` : `${G} (${X}s)` : "", S = r - h.tripMiles, le = r > 0 ? Math.round(S / r * a) : 0, pe = le < 15, ve = e.dockSlots, Ne = (q, ue = !1) => {
    h.debounceTimer !== void 0 && window.clearTimeout(h.debounceTimer), h.debounceTimer = window.setTimeout(() => {
      h.debounceTimer = void 0, e.callCockpit("set_charge_limit", {
        limit_pct: q,
        mode: "ac",
        just_tonight: ue
      }), Z(
        i,
        ue ? `Armed ${q}% Tonight Only — auto-resets to 80%` : `Daily charge limit set to ${q}%`,
        "success"
      ), Se(i);
    }, 600);
  };
  return l`
    <div class="v42-shell">
      <div class="v42-grid ${d}">
        <!-- LEFT / TOP COLUMN: Unframed Hero + Scrubber + Readiness -->
        <div class="v42-col">
          <!-- Minimal Optical Header Rail -->
          <div class="v42-hdr">
            <div class="v42-hdr-left">
              <button
                type="button"
                class="v42-id-btn"
                @click=${() => {
    g(i, "light"), ie("location", i);
  }}
              >
                <span class="v42-vname">${e.liveVehicleName}</span>
                <span class="v42-loc-inline">
                  <span>·</span>
                  <span class="v42-loc-text">${V}</span>
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.7;flex-shrink:0;"></ha-icon>
                </span>
              </button>
              ${B ? l`
                    <button
                      type="button"
                      class="v42-ev-switch"
                      @click=${() => {
    g(i, "selection"), i.dispatchEvent(
      new CustomEvent("kia-switch-vehicle", {
        detail: B,
        bubbles: !0,
        composed: !0
      })
    );
  }}
                    >
                      ⇄ ${B.name}
                    </button>
                  ` : k}
            </div>
            <div class="v42-hdr-right">
              <button
                type="button"
                class="v42-sync-btn"
                title="Refresh vehicle telemetry"
                @click=${() => {
    g(i, "light"), e.callCockpit("refresh_vehicle", { force: !1 });
  }}
              >
                ${G ? "Syncing…" : `Synced ${ce}`}
              </button>
              <button
                type="button"
                class="v42-gear-btn"
                aria-label="Settings"
                @click=${() => {
    g(i, "light"), ie("config", i);
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:17px;"></ha-icon>
              </button>
            </div>
          </div>

          <!-- Unframed Vehicle Studio Stage -->
          <div class="v42-stage">
            <div class="v42-stage-ground"></div>
            ${T.length > 0 ? l`
                  <button
                    type="button"
                    class="v42-alert-pill"
                    @click=${() => {
    g(i, "light"), ie("diagnostics", i);
  }}
                  >
                    <ha-icon icon="mdi:car-door" style="--mdc-icon-size:14px;"></ha-icon>
                    ${T[0]}${T.length > 1 ? ` +${T.length - 1}` : ""}
                  </button>
                ` : k}
            <div class="v42-car-wrap ${E ? "is-ev9" : ""}">
              <img class="v42-car-img" src=${e.heroImage} alt=${e.liveVehicleName} />
              ${e.pluggedIn ? l`
                    <div class="v42-port-beacon" style="left:${Q}%;top:${m}%;">
                      <span
                        class="v42-port-ring"
                        style="background:${e.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};"
                      ></span>
                      <span
                        class="v42-port-core"
                        style="background:${e.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};box-shadow:0 0 6px ${e.charging ? "var(--v42-emerald)" : "var(--v42-sky)"};"
                      ></span>
                    </div>
                  ` : k}
            </div>
          </div>

          <!-- Machined Scale Typography -->
          <div class="v42-metrics">
            <button
              type="button"
              class="v42-range-btn"
              title="Tap for 'Will I Make It?' round-trip check"
              @click=${() => {
    g(i, "light"), h.tripOpen = !h.tripOpen, Se(i);
  }}
            >
              <span class="v42-range-val">${r}</span>
              <span class="v42-range-unit">${u}</span>
            </button>
            <div class="v42-soc-block ${h.dragging ? "dimmed" : ""}">
              <div class="v42-soc-val" style="color:${b};">${a}%</div>
              <div class="v42-limit-sub">
                ${e.humanMode ? "Daily limit" : "AC Limit"} <strong>${y}%</strong>
              </div>
            </div>
          </div>

          <!-- Direct-Manipulation Energy Scrubber -->
          <div class="v42-scrubber-wrap">
            <div class="v42-bar-stage">
              <div class="v42-bar-bg">
                <div
                  class="v42-bar-soc"
                  style="width:${a}%;background:linear-gradient(90deg,color-mix(in srgb,${b} 78%,transparent),${b});"
                ></div>
                ${y > a ? l`
                      <div
                        class="v42-bar-preview"
                        style="left:${a}%;width:${y - a}%;background:color-mix(in srgb,${b} 24%,transparent);"
                      ></div>
                    ` : k}
              </div>
              ${h.dragging ? l`
                    <div
                      class="v42-loupe"
                      style="left:${Math.min(78, Math.max(22, y))}%;"
                    >
                      ${y}% · ~${_} ${u}${w > 0 ? ` · +${v}${z.toFixed(2)}` : " · At target"}
                    </div>
                  ` : k}
              <input
                type="range"
                class="v42-range-overlay"
                min="0"
                max="100"
                step="10"
                aria-label="Daily charge limit percentage"
                aria-valuetext="${y}% (about ${_} ${u})"
                .value=${String(y)}
                @pointerdown=${() => {
    h.dragging = !0, Se(i);
  }}
                @input=${(q) => {
    const ue = Number(q.target.value), Pe = Math.max(50, Math.min(100, Math.round(ue / 10) * 10));
    q.target.value = String(Pe), h.dragging = !0, h.previewPct = Pe, g(i, "selection"), Se(i);
  }}
                @change=${(q) => {
    const ue = Number(q.target.value), Pe = Math.max(50, Math.min(100, Math.round(ue / 10) * 10));
    h.dragging = !1, h.previewPct = Pe, Ne(Pe, !1), Se(i);
  }}
                @pointerup=${() => {
    h.dragging && (h.dragging = !1, Se(i));
  }}
              />
            </div>
            <div class="v42-ticks">
              <span>0%</span>
              <span>50%</span>
              <span>80%</span>
              <span>100%</span>
            </div>

            ${y > 80 && !e.oneShot100 ? l`
                  <div class="v42-boost-bar">
                    <div>
                      <div style="font-weight:700;color:var(--v42-amber);">
                        Road-Trip Boost (${y}%)
                      </div>
                      <div style="color:var(--v42-ink2);">Auto-resets to 80% after this charge</div>
                    </div>
                    <button
                      type="button"
                      class="v42-boost-btn"
                      @click=${() => {
    g(i, "medium"), Ne(y, !0);
  }}
                    >
                      Just Tonight
                    </button>
                  </div>
                ` : k}

            ${h.tripOpen ? l`
                  <div class="v42-trip-drawer">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                      <strong style="font-size:12.5px;">Will I Make It? (Round-Trip)</strong>
                      <button
                        type="button"
                        style="font-size:12px;color:var(--v42-muted);cursor:pointer;"
                        @click=${() => {
    h.tripOpen = !1, Se(i);
  }}
                      >
                        Close
                      </button>
                    </div>
                    <div class="v42-trip-chips">
                      ${[40, 100, 160, 220].map(
    (q) => l`
                          <button
                            type="button"
                            class="v42-trip-chip ${h.tripMiles === q ? "active" : ""}"
                            @click=${() => {
      h.tripMiles = q, Se(i);
    }}
                          >
                            ${q} ${u}
                          </button>
                        `
  )}
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                      <span style="color:${pe ? "var(--v42-amber)" : "var(--v42-emerald)"};font-weight:600;">
                        ${S > 0 ? `Return with ~${Math.max(0, le)}% (~${S} ${u})` : `Short by ~${Math.abs(S)} ${u} — top off first`}
                      </span>
                      ${pe ? l`
                            <button
                              type="button"
                              class="v42-boost-btn"
                              @click=${() => {
    h.previewPct = 100, Ne(100, !0), h.tripOpen = !1, Se(i);
  }}
                            >
                              100% Tonight
                            </button>
                          ` : k}
                    </div>
                  </div>
                ` : k}
          </div>

          <!-- Plain-English Morning Readiness Bar -->
          <button
            type="button"
            class="v42-readiness"
            @click=${() => {
    g(i, "light"), ie(U.navView, i);
  }}
          >
            <span class="v42-readiness-dot" style="background:${U.dotColor};"></span>
            <div style="min-width:0;text-align:left;">
              <div style="font-weight:600;color:var(--v42-ink);">${U.title}</div>
              <div style="color:var(--v42-muted);margin-top:2px;">${U.sub}</div>
            </div>
          </button>

          <!-- Live Cloud Choreography & Feedback Strip -->
          ${G ? l`
                <div class="v42-choreo" role="status" aria-live="polite">
                  <span style="display:inline-flex;align-items:center;gap:8px;">
                    <ha-icon icon="mdi:cloud-sync-outline" style="--mdc-icon-size:17px;color:var(--v42-sky);"></ha-icon>
                    <span>${be}</span>
                  </span>
                  <span style="font-size:11px;color:var(--v42-muted);">Kia Connect</span>
                </div>
              ` : ee ? l`
                  <div
                    class="v42-choreo"
                    style="${J.error ? "border-color:color-mix(in srgb,var(--v42-amber) 45%,transparent);background:color-mix(in srgb,var(--v42-amber) 11%,var(--v42-surface));" : "border-color:color-mix(in srgb,var(--v42-emerald) 40%,transparent);background:color-mix(in srgb,var(--v42-emerald) 10%,var(--v42-surface));"}"
                    role="status"
                    aria-live="polite"
                  >
                    <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
                      <ha-icon
                        icon=${J.error ? "mdi:shield-alert-outline" : "mdi:check-circle-outline"}
                        style="--mdc-icon-size:17px;flex-shrink:0;color:${J.error ? "var(--v42-amber)" : "var(--v42-emerald)"};"
                      ></ha-icon>
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                        ${J.error || J.status}
                      </span>
                    </span>
                    ${J.error && J.error.toLowerCase().includes("wake") ? l`
                          <button
                            type="button"
                            class="v42-boost-btn"
                            @click=${() => {
    g(i, "medium"), e.callCockpit("refresh_vehicle", { force: !0 });
  }}
                          >
                            Force Sync
                          </button>
                        ` : k}
                  </div>
                ` : k}
        </div>

        <!-- RIGHT / BOTTOM COLUMN: Welcome + 4-Slot Dock + Hairline Instrument Rows -->
        <div class="v42-col">
          ${e.welcomeDismissed ? k : l`
                <div class="v42-welcome">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <strong style="font-size:13px;">Welcome to v4.2 Atelier</strong>
                    <button
                      type="button"
                      style="font-size:11.5px;color:var(--v42-muted);cursor:pointer;"
                      @click=${() => {
    e.callCockpit("update_config", { welcome_dismissed: !0 });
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
    e.callCockpit("update_config", { welcome_dismissed: !0 }), ie("config", i);
  }}
                    >
                      60s Quick Setup
                    </button>
                    <button
                      type="button"
                      class="v42-trip-chip"
                      style="padding:0 12px;"
                      @click=${() => {
    e.callCockpit("update_config", { welcome_dismissed: !0 });
  }}
                    >
                      Looks Good
                    </button>
                  </div>
                </div>
              `}

          <!-- Customizable 4-Slot Quick Controls Dock -->
          <div class="v42-surface v42-dock">
            ${ve.map((q) => Va(i, e, q, s))}
          </div>

          <!-- Monolithic Hairline Instrument List -->
          <div class="v42-surface">
            <!-- Climate Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
    g(i, "light"), ie("climate", i);
  }}
              >
                <span class="v42-row-title">
                  Climate
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">
                  ${s ? `Active · Target ${Math.round(e.targetTemp)}${e.tempUnit}${e.cabinMode !== "Standard" ? ` · ${e.cabinMode}` : ""}` : `Standby · Set ${Math.round(e.targetTemp)}${e.tempUnit}`}
                </span>
              </button>
              <div class="v42-row-right">
                <button
                  type="button"
                  role="switch"
                  class="v42-switch warm"
                  aria-checked=${String(s)}
                  aria-label="Toggle cabin climate"
                  @click=${() => {
    g(i, "medium"), s ? _e(i, {
      label: "Stopping cabin climate…",
      delayMs: 2e3,
      onExecute: () => {
        e.callCockpit("hybrid_climate_stop");
      }
    }) : (e.callCockpit("hybrid_climate_start"), Z(i, `Starting climate (${Math.round(e.targetTemp)}${e.tempUnit})…`, "info"));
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
    g(i, "light"), ie("departure", i);
  }}
              >
                <span class="v42-row-title">
                  Departure
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span
                  class="v42-row-sub"
                  style="color:${o ? "var(--v42-emerald)" : "var(--v42-muted)"};"
                >
                  ${o && (c != null && c.enabled) ? `${c.weekday || "Next"} ${ne(c.ready_by)} · ${c.slot || "Commute"}` : "Schedule off · Tap for 24h horizon"}
                </span>
              </button>
              <div class="v42-row-right">
                <button
                  type="button"
                  role="switch"
                  class="v42-switch"
                  aria-checked=${String(o)}
                  aria-label="Toggle departure planner"
                  @click=${() => {
    g(i, "medium"), o ? _e(i, {
      label: "Pausing departure schedule…",
      delayMs: 2e3,
      onExecute: () => {
        e.setEntityValue(
          "switch",
          "departure_planner",
          !1,
          `input_boolean.${t}_departure_enabled`
        );
      }
    }) : (e.setEntityValue("switch", "departure_planner", !0, `input_boolean.${t}_departure_enabled`), Z(i, "Departure planner armed", "success"));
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
    g(i, "light"), ie("charging", i);
  }}
              >
                <span class="v42-row-title">
                  ${e.humanMode ? "Charging & Power" : "Charging Studio"}
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">
                  ${e.charging ? `Charging live · ${y}% limit` : e.smartCharge.mode !== "Off" ? `${e.smartCharge.mode} · ${e.smartCharge.status}` : `Daily ${y}% · Fast ${Math.round(e.num(`number.${t}_dc_charging_limit`, 100))}%`}
                </span>
              </button>
              <div class="v42-row-right">
                <span style="font-size:12px;font-weight:600;color:var(--v42-ink2);font-variant-numeric:tabular-nums;">
                  ${e.cockpitNum("sensor", "evse_power", 0) > 0.2 ? `${e.cockpitNum("sensor", "evse_power", 0).toFixed(1)} kW` : `${y}%`}
                </span>
              </div>
            </div>

            <!-- Energy & History Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
    g(i, "light"), ie("analytics", i);
  }}
              >
                <span class="v42-row-title">
                  Energy &amp; History
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">${R}</span>
              </button>
              <div class="v42-row-right">
                <span style="font-size:12px;font-weight:600;color:var(--v42-ink2);font-variant-numeric:tabular-nums;">
                  ${P.toFixed(1)} ${u}/kWh
                </span>
              </div>
            </div>

            <!-- Perimeter & Health Row -->
            <div class="v42-row">
              <button
                type="button"
                class="v42-row-nav"
                @click=${() => {
    g(i, "light"), ie("diagnostics", i);
  }}
              >
                <span class="v42-row-title">
                  Perimeter &amp; Health
                  <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:15px;opacity:0.45;"></ha-icon>
                </span>
                <span class="v42-row-sub">${M}</span>
              </button>
              <div class="v42-row-right">
                <span
                  style="width:8px;height:8px;border-radius:999px;background:${j};display:inline-block;"
                ></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
const Wa = Ee`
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
function Ua(i) {
  const e = (i || "").toLowerCase();
  return e.includes("ev6") ? "ev6" : e.includes("niro") ? "niro" : "suv";
}
function Ia(i, e) {
  const t = e.prefix, a = Ua(e.liveVehicleName), r = e.isOn(`binary_sensor.${t}_front_left_door`), n = e.isOn(`binary_sensor.${t}_front_right_door`), s = e.isOn(`binary_sensor.${t}_back_left_door`), o = e.isOn(`binary_sensor.${t}_back_right_door`), c = e.isOn(`binary_sensor.${t}_hood`), u = e.isOn(`binary_sensor.${t}_trunk`), v = e.chargePortOpen === !0, d = e.pluggedIn, b = e.windows, h = e.tpmsTires, y = (N) => h.find((F) => F.label === N) || { label: N, pressure: null, unit: "PSI", low: !1 }, _ = y("FL"), w = y("FR"), z = y("RL"), T = y("RR"), D = h.some((N) => N.pressure !== null), x = h.some((N) => N.low), L = e.capabilities, p = [];
  r && p.push("Driver Door Open"), n && p.push("Passenger Door Open"), s && p.push("Rear Left Door Open"), o && p.push("Rear Right Door Open"), c && p.push("Hood / Frunk Open"), u && p.push("Trunk Open"), v && p.push("Charge Port Open"), b.fl > 0 && p.push(`FL Window ${b.fl === 2 ? "Vented" : "Open"}`), b.fr > 0 && p.push(`FR Window ${b.fr === 2 ? "Vented" : "Open"}`), b.rl > 0 && p.push(`RL Window ${b.rl === 2 ? "Vented" : "Open"}`), b.rr > 0 && p.push(`RR Window ${b.rr === 2 ? "Vented" : "Open"}`), x && p.push("Low Tire Pressure");
  const C = p.length > 0 ? `${e.liveVehicleName} perimeter diagram: ${p.join(", ")}` : `${e.liveVehicleName} perimeter diagram: all doors, windows, hood, trunk closed and tires normal`, j = a === "ev6" ? "M 64 26 Q 110 14 156 26 Q 178 40 180 80 L 178 278 Q 174 328 152 340 Q 110 350 68 340 Q 46 328 42 278 L 40 80 Q 42 40 64 26 Z" : a === "niro" ? "M 68 34 Q 110 22 152 34 Q 172 48 174 86 L 174 274 Q 172 318 150 330 Q 110 340 70 330 Q 48 318 46 274 L 46 86 Q 48 48 68 34 Z" : "M 58 24 Q 110 14 162 24 Q 182 34 184 68 L 184 292 Q 182 328 160 338 Q 110 348 60 338 Q 38 328 36 292 L 36 68 Q 38 34 58 24 Z", H = "var(--v42-muted)", M = "var(--v42-amber)", A = "var(--v42-emerald)", P = "var(--v42-sky)", K = (N, F, $, W) => l`
    <div class="v42-tpms-pill ${W ? "warn" : ""}">
      <span class="v42-tpms-pos">${N}</span>
      <span class="v42-tpms-val">${F !== null ? F : W ? "LOW" : "OK"}</span>
      ${F !== null ? l`<span class="v42-tpms-unit">${$}</span>` : k}
    </div>
  `;
  return l`
    <div>
      <div class="v42-cad-wrap">
        <!-- Left Tire Pressure Pills (FL / RL) -->
        <div class="v42-tpms-col">
          ${K("FL", _.pressure, _.unit, _.low)}
          ${K("RL", z.pressure, z.unit, z.low)}
        </div>

        <!-- Orthographic Top-Down Vehicle Blueprint -->
        <svg class="v42-cad-svg" viewBox="0 0 220 360" role="img" aria-label=${C}>
          <!-- Subtle Wheels -->
          <rect x="28" y="66" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${_.low ? "var(--v42-danger)" : H} stroke-width="1.25"></rect>
          <rect x="182" y="66" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${w.low ? "var(--v42-danger)" : H} stroke-width="1.25"></rect>
          <rect x="28" y="246" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${z.low ? "var(--v42-danger)" : H} stroke-width="1.25"></rect>
          <rect x="182" y="246" width="10" height="44" rx="4" fill="var(--v42-inset)" stroke=${T.low ? "var(--v42-danger)" : H} stroke-width="1.25"></rect>

          <!-- Main Body Outline -->
          <path d=${j} fill="var(--v42-inset)" stroke=${H} stroke-width="1.45"></path>

          <!-- Hood / Frunk Panel -->
          <path
            d="M 58 32 Q 110 24 162 32 L 154 88 Q 110 82 66 88 Z"
            fill=${c ? "color-mix(in srgb,var(--v42-amber) 24%,transparent)" : "none"}
            stroke=${c ? M : H}
            stroke-width=${c ? "1.8" : "1"}
            opacity=${c ? "1" : "0.55"}
          ></path>

          <!-- Windshield & Glass Roof & Rear Window -->
          <path d="M 64 96 Q 110 88 156 96 L 148 130 Q 110 124 72 130 Z" fill="var(--v42-inset)" stroke=${H} stroke-width="1.15"></path>
          <rect x="70" y="136" width="80" height="114" rx="14" fill="none" stroke=${H} stroke-width="1" opacity="0.45"></rect>
          <path d="M 72 256 Q 110 262 148 256 L 154 288 Q 110 296 66 288 Z" fill="var(--v42-inset)" stroke=${H} stroke-width="1.15"></path>

          <!-- Trunk / Liftgate -->
          <path
            d="M 62 302 Q 110 310 158 302 L 152 332 Q 110 340 68 332 Z"
            fill=${u ? "color-mix(in srgb,var(--v42-amber) 24%,transparent)" : "none"}
            stroke=${u ? M : H}
            stroke-width=${u ? "1.8" : "1"}
            opacity=${u ? "1" : "0.55"}
          ></path>

          <!-- Swinging Open Door Vectors (~36 deg outward swing) -->
          ${r ? ae`<line x1="38" y1="118" x2="10" y2="170" stroke="${M}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 38 118 A 56 56 0 0 0 10 170" fill="none" stroke="${M}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>` : k}
          ${n ? ae`<line x1="182" y1="118" x2="210" y2="170" stroke="${M}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 182 118 A 56 56 0 0 1 210 170" fill="none" stroke="${M}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>` : k}
          ${s ? ae`<line x1="38" y1="194" x2="10" y2="246" stroke="${M}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 38 194 A 56 56 0 0 0 10 246" fill="none" stroke="${M}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>` : k}
          ${o ? ae`<line x1="182" y1="194" x2="210" y2="246" stroke="${M}" stroke-width="2.6" stroke-linecap="round"></line>
                  <path d="M 182 194 A 56 56 0 0 1 210 246" fill="none" stroke="${M}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"></path>` : k}

          <!-- Window Vent / Open Glass Arcs (clickable where regionally supported) -->
          ${[
    { id: "fl", x: 42, y1: 124, y2: 176, state: b.fl, dx: -5 },
    { id: "fr", x: 178, y1: 124, y2: 176, state: b.fr, dx: 5 },
    { id: "rl", x: 42, y1: 196, y2: 244, state: b.rl, dx: -5 },
    { id: "rr", x: 178, y1: 196, y2: 244, state: b.rr, dx: 5 }
  ].map((N) => {
    const F = N.state > 0;
    return ae`
              <g
                class="${L.windows ? "v42-hit" : ""}"
                @click=${() => {
      if (!L.windows) return;
      g(i, "light");
      const $ = N.state === 0 ? "2" : "0";
      e.callCockpit("set_windows_action", { scope: N.id, mode: $ }), Z(i, `${$ === "0" ? "Closing" : "Venting"} ${N.id.toUpperCase()} window…`, "info");
    }}
              >
                <line
                  x1="${N.x}"
                  y1="${N.y1}"
                  x2="${N.x}"
                  y2="${N.y2}"
                  stroke="${F ? P : H}"
                  stroke-width="${F ? 3.2 : 1.4}"
                  stroke-dasharray="${N.state === 2 ? "4 3" : "none"}"
                  stroke-linecap="round"
                  opacity="${F ? 1 : 0.4}"
                ></line>
                ${F ? ae`<circle cx="${N.x + N.dx}" cy="${(N.y1 + N.y2) / 2}" r="3.5" fill="${P}"></circle>` : k}
              </g>
            `;
  })}

          <!-- Charge Port Marker (Front-nose on Niro EV, Rear-right quarter on EV9/EV6/EV3) -->
          ${a === "niro" ? ae`
                <g
                  class="${L.charge_port ? "v42-hit" : ""}"
                  @click=${() => {
    L.charge_port && (g(i, "medium"), e.callCockpit("charge_port_action", { action_type: v ? "close" : "open" }));
  }}
                >
                  <rect x="96" y="18" width="28" height="8" rx="4" fill="${d ? A : v ? M : "var(--v42-surface)"}" stroke="${d ? A : v ? M : H}" stroke-width="1.4"></rect>
                </g>
              ` : ae`
                <g
                  class="${L.charge_port ? "v42-hit" : ""}"
                  @click=${() => {
    L.charge_port && (g(i, "medium"), e.callCockpit("charge_port_action", { action_type: v ? "close" : "open" }));
  }}
                >
                  <rect x="177" y="294" width="9" height="22" rx="4" fill="${d ? A : v ? M : "var(--v42-surface)"}" stroke="${d ? A : v ? M : H}" stroke-width="1.4"></rect>
                </g>
              `}

          <!-- Center Lock State Icon -->
          <circle cx="110" cy="192" r="14" fill="var(--v42-surface)" stroke=${e.locked ? A : M} stroke-width="1.4"></circle>
          <text x="110" y="196" text-anchor="middle" font-size="11" font-weight="700" fill=${e.locked ? A : M}>
            ${e.locked ? "🔒" : "🔓"}
          </text>
        </svg>

        <!-- Right Tire Pressure Pills (FR / RR) -->
        <div class="v42-tpms-col">
          ${K("FR", w.pressure, w.unit, w.low)}
          ${K("RR", T.pressure, T.unit, T.low)}
        </div>
      </div>

      <!-- Plain-Text Active Alerts Line -->
      <div class="v42-cad-alerts">
        ${p.length > 0 ? l`
              <span style="color:var(--v42-amber);font-weight:600;">
                Active: ${p.join(" · ")}
              </span>
            ` : l`
              <span style="color:var(--v42-emerald);font-weight:600;">
                All closures secured · ${D ? "4-corner TPMS normal" : "All 4 tires OK"}
              </span>
            `}
        ${L.windows ? l`<span style="margin-left:auto;font-size:11px;">Tap window edges to vent/close</span>` : k}
      </div>
    </div>
  `;
}
function Ba(i) {
  return i === "Off" ? "High Heat" : i.includes("Heat") ? "High Cool" : "Off";
}
function ja(i) {
  return i === "High Heat" ? "Heat · Hi" : i === "Medium Heat" ? "Heat · Med" : i === "Low Heat" ? "Heat · Lo" : i === "High Cool" ? "Cool · Hi" : i === "Medium Cool" ? "Cool · Med" : i === "Low Cool" ? "Cool · Lo" : "Off";
}
function Ka(i, e, t) {
  const a = "var(--v42-muted)", r = "var(--v42-warm)", n = "var(--v42-sky)", s = (o, c, u, v, d) => {
    const b = e[o], h = b.includes("Heat"), y = b.includes("Cool"), _ = h ? "url(#v42HeatGlow)" : y ? "url(#v42CoolGlow)" : "var(--v42-inset)", w = h ? r : y ? n : a, z = h ? r : y ? n : "var(--v42-muted)", T = u + 36, D = v + Math.round(d * 0.45), x = v + Math.round(d * 0.76);
    return ae`
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="${c} seat: ${b}"
        @click=${() => {
      g(i, "light"), t({ [o]: Ba(b) });
    }}
      >
        <rect x="${u}" y="${v}" width="72" height="${d}" rx="14" fill="${_}" stroke="${w}" stroke-width="1.5"></rect>
        <text x="${T}" y="${D}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--v42-ink)">${c}</text>
        <text x="${T}" y="${x}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${z}">${ja(b)}</text>
      </g>
    `;
  };
  return l`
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
        stroke=${a}
        stroke-width="1.4"
      ></path>

      <!-- Front Windshield Defrost Arc -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Front glass defrost: ${e.frontDefrost ? "On" : "Off"}"
        @click=${() => {
    g(i, "light"), t({ frontDefrost: !e.frontDefrost });
  }}
      >
        <path
          d="M 60 40 Q 132 24 204 40 L 194 61 Q 132 51 70 61 Z"
          fill=${e.frontDefrost ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${e.frontDefrost ? r : a}
          stroke-width="1.4"
        ></path>
        <text
          x="132"
          y="50"
          text-anchor="middle"
          font-size="12"
          font-weight="700"
          fill=${e.frontDefrost ? r : "var(--v42-muted)"}
        >
          Front Glass
        </text>
      </g>

      <!-- Steering Wheel Ring -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Heated steering wheel: ${e.wheel ? "On" : "Off"}"
        @click=${() => {
    g(i, "light"), t({ wheel: !e.wheel });
  }}
      >
        <circle
          cx="88"
          cy="84"
          r="14"
          fill=${e.wheel ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${e.wheel ? r : a}
          stroke-width="2.4"
        ></circle>
        <line x1="76" y1="84" x2="100" y2="84" stroke=${e.wheel ? r : a} stroke-width="2"></line>
        <line x1="88" y1="84" x2="88" y2="96" stroke=${e.wheel ? r : a} stroke-width="2"></line>
      </g>

      <!-- 4 Contoured Seats -->
      ${s("driver", "Driver", 52, 106, 58)}
      ${s("pass", "Pass", 140, 106, 58)}
      ${s("rl", "Rear L", 52, 176, 54)}
      ${s("rr", "Rear R", 140, 176, 54)}

      <!-- Rear Glass + Mirrors Defrost Arc -->
      <g
        class="v42-hit"
        role="button"
        tabindex="0"
        aria-label="Rear glass and mirror defrost: ${e.rearDefrost ? "On" : "Off"}"
        @click=${() => {
    g(i, "light"), t({ rearDefrost: !e.rearDefrost });
  }}
      >
        <path
          d="M 68 238 Q 132 246 196 238 L 188 256 Q 132 262 76 256 Z"
          fill=${e.rearDefrost ? "url(#v42HeatGlow)" : "var(--v42-inset)"}
          stroke=${e.rearDefrost ? r : a}
          stroke-width="1.4"
        ></path>
        <text
          x="132"
          y="252"
          text-anchor="middle"
          font-size="12"
          font-weight="700"
          fill=${e.rearDefrost ? r : "var(--v42-muted)"}
        >
          Rear + Mir
        </text>
      </g>
    </svg>
  `;
}
const Li = /* @__PURE__ */ new WeakMap(), Di = /* @__PURE__ */ new WeakMap(), Ri = /* @__PURE__ */ new WeakMap();
function Ga(i) {
  let e = Li.get(i);
  return e || (e = { draft: null, secondsLeft: 0, statusMsg: "" }, Li.set(i, e)), e;
}
function qa(i) {
  let e = Di.get(i);
  return e || (e = { activeSlot: 0, draggingMin: null }, Di.set(i, e)), e;
}
function Qi(i) {
  let e = Ri.get(i);
  return e || (e = { tab: "appearance", openPicker: null, query: "" }, Ri.set(i, e)), e;
}
function ge(i) {
  const e = i;
  typeof e.requestUpdate == "function" && e.requestUpdate();
}
const Ya = Ee`
  @layer components {
    .v42-studio {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 10px 12px 24px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      background: var(--v42-canvas);
      color: var(--v42-ink);
      border-radius: 24px;
    }

    .v42-studio-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }

    .v42-panel {
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      border-radius: 20px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }

    .v42-panel-hdr {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .v42-eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--v42-muted);
    }

    .v42-seg-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }

    .v42-seg-row.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .v42-seg-row.cols-4 {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .v42-chip {
      min-height: 36px;
      padding: 6px 10px;
      border-radius: 12px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink);
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .v42-chip.active-em {
      background: color-mix(in srgb, var(--v42-emerald) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-emerald) 48%, transparent);
      color: var(--v42-emerald);
    }

    .v42-chip.active-sky {
      background: color-mix(in srgb, var(--v42-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-sky) 48%, transparent);
      color: var(--v42-sky);
    }

    .v42-chip.active-warm {
      background: color-mix(in srgb, var(--v42-warm) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-warm) 48%, transparent);
      color: var(--v42-warm);
    }

    .v42-chip.active-amb {
      background: color-mix(in srgb, var(--v42-amber) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-amber) 48%, transparent);
      color: var(--v42-amber);
    }

    /* Modern Web Guidance Brand-Consistent Native Range Slider (separate WebKit & Firefox rules) */
    input.v42-slider {
      --slider-track-size: 6px;
      --slider-thumb-size: 20px;
      --slider-track-color: var(--v42-track);
      --slider-fill-color: var(--v42-emerald);
      --slider-progress: 50%;
      appearance: none;
      -webkit-appearance: none;
      width: 100%;
      height: 36px;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: ew-resize;
    }

    input.v42-slider.warm {
      --slider-fill-color: var(--v42-warm);
    }

    input.v42-slider.sky {
      --slider-fill-color: var(--v42-sky);
    }

    input.v42-slider:focus-visible {
      outline: 2px solid var(--slider-fill-color);
      outline-offset: 4px;
      border-radius: 999px;
    }

    input.v42-slider::-webkit-slider-runnable-track {
      height: var(--slider-track-size);
      border: 0;
      border-radius: 999px;
      background: linear-gradient(
        to right,
        var(--slider-fill-color) var(--slider-progress),
        var(--slider-track-color) var(--slider-progress)
      );
    }

    input.v42-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: var(--slider-thumb-size);
      height: var(--slider-thumb-size);
      margin-top: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--slider-fill-color);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }

    input.v42-slider::-moz-range-track {
      height: var(--slider-track-size);
      border: 0;
      border-radius: 999px;
      background: var(--slider-track-color);
    }

    input.v42-slider::-moz-range-progress {
      height: var(--slider-track-size);
      border-radius: 999px;
      background: var(--slider-fill-color);
    }

    input.v42-slider::-moz-range-thumb {
      width: var(--slider-thumb-size);
      height: var(--slider-thumb-size);
      border-radius: 999px;
      background: var(--v42-elev);
      border: 2.5px solid var(--slider-fill-color);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }

    /* 2.5s Coalesced Auto-Send Bar */
    .v42-coalesce {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 16px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      font-size: 12px;
    }

    .v42-coalesce.armed {
      border-color: color-mix(in srgb, var(--v42-emerald) 45%, transparent);
      background: color-mix(in srgb, var(--v42-emerald) 9%, var(--v42-surface));
    }

    .v42-btn-primary {
      padding: 7px 12px;
      border-radius: 10px;
      background: var(--v42-emerald);
      color: #091016;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }

    .v42-btn-ghost {
      padding: 7px 11px;
      border-radius: 10px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink2);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    /* 24h Horizon Visual Track */
    .v42-horizon-bar {
      position: relative;
      height: 50px;
      border-radius: 14px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      overflow: hidden;
    }

    .v42-offpeak-band {
      position: absolute;
      top: 0;
      bottom: 0;
      background: color-mix(in srgb, var(--v42-sky) 13%, transparent);
      border-left: 1px dashed color-mix(in srgb, var(--v42-sky) 46%, transparent);
      border-right: 1px dashed color-mix(in srgb, var(--v42-sky) 46%, transparent);
    }

    .v42-h-charge {
      position: absolute;
      bottom: 7px;
      height: 12px;
      border-radius: 999px;
      background: var(--v42-emerald);
      transition: left 140ms ease, width 140ms ease;
    }

    .v42-h-pre {
      position: absolute;
      bottom: 7px;
      height: 12px;
      border-radius: 999px;
      background: var(--v42-warm);
      transition: left 140ms ease, width 140ms ease;
    }

    .v42-h-needle {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--v42-ink);
      transition: left 140ms ease;
    }

    /* Hairline Settings Rows (No double-boxed clipped inputs!) */
    .v42-kv-list {
      display: flex;
      flex-direction: column;
    }

    .v42-kv-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 12px 0;
      border-top: 1px solid var(--v42-hairline);
    }

    .v42-kv-row:first-child {
      border-top: none;
      padding-top: 2px;
    }

    .v42-kv-row.inline {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .v42-kv-lbl {
      font-size: 13px;
      font-weight: 600;
      color: var(--v42-ink);
    }

    .v42-kv-sub {
      font-size: 11.5px;
      color: var(--v42-muted);
      line-height: 1.35;
    }

    select.v42-select,
    input.v42-input {
      width: 100%;
      min-height: 40px;
      padding: 8px 11px;
      border-radius: 11px;
      border: 1px solid var(--v42-hairline-strong);
      background: var(--v42-inset);
      color: var(--v42-ink);
      font-size: 13px;
      font-weight: 500;
    }

    details.v42-drawer {
      border-top: 1px solid var(--v42-hairline);
      padding-top: 10px;
    }

    details.v42-drawer summary {
      font-size: 12.5px;
      font-weight: 600;
      color: var(--v42-ink2);
      cursor: pointer;
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    details.v42-drawer summary::-webkit-details-marker {
      display: none;
    }

    /* 3-Color Charge Mix Bar */
    .v42-mix-bar {
      display: flex;
      height: 12px;
      border-radius: 999px;
      overflow: hidden;
      background: var(--v42-track);
      gap: 2px;
    }

    .v42-metric-strip {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      padding-top: 6px;
      border-top: 1px solid var(--v42-hairline);
      font-variant-numeric: tabular-nums;
    }

    /* Hairline Segmented Tab Bar */
    .v42-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
    }

    .v42-tab {
      min-height: 36px;
      padding: 6px 10px;
      border-radius: 10px;
      background: transparent;
      color: var(--v42-muted);
      font-size: 12.5px;
      font-weight: 600;
      text-align: center;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
    }

    .v42-tab.active {
      background: var(--v42-inset);
      color: var(--v42-ink);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
    }

    /* Tactile Inline Stepper (- val +) */
    .v42-stepper {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      border-radius: 11px;
      padding: 3px;
    }

    .v42-step-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: var(--v42-surface);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink);
      font-size: 15px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .v42-step-val {
      min-width: 56px;
      text-align: center;
      font-size: 13px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--v42-ink);
      padding: 0 4px;
    }

    /* Day-of-Week Selector */
    .v42-days-row {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }

    .v42-day-btn {
      min-height: 32px;
      border-radius: 9px;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-muted);
      font-size: 11.5px;
      font-weight: 700;
      text-align: center;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .v42-day-btn.on {
      background: color-mix(in srgb, var(--v42-emerald) 16%, transparent);
      border-color: color-mix(in srgb, var(--v42-emerald) 48%, transparent);
      color: var(--v42-emerald);
    }

    /* Searchable Shadow-DOM Entity Combobox */
    .v42-picker-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .v42-picker-bar {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .v42-picker-trigger {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 38px;
      padding: 7px 11px;
      border-radius: 11px;
      border: 1px solid var(--v42-hairline-strong);
      background: var(--v42-inset);
      color: var(--v42-ink);
      font-size: 12.5px;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
    }

    .v42-picker-trigger.empty {
      color: var(--v42-muted);
    }

    .v42-picker-clear {
      width: 34px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--v42-hairline);
      background: var(--v42-inset);
      color: var(--v42-muted);
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }

    .v42-picker-panel {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px;
      border-radius: 12px;
      background: var(--v42-canvas);
      border: 1px solid var(--v42-hairline-strong);
    }

    .v42-picker-list {
      display: flex;
      flex-direction: column;
      max-height: 196px;
      overflow-y: auto;
      gap: 2px;
    }

    .v42-picker-opt {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 7px 9px;
      border-radius: 9px;
      background: transparent;
      color: var(--v42-ink);
      text-align: left;
      cursor: pointer;
    }

    .v42-picker-opt:hover,
    .v42-picker-opt.selected {
      background: color-mix(in srgb, var(--v42-sky) 14%, transparent);
    }

    /* Hairline Session History Ledger */
    .v42-ledger {
      display: flex;
      flex-direction: column;
    }

    .v42-ledger-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 0;
      border-top: 1px solid var(--v42-hairline);
    }

    .v42-ledger-row:first-child {
      border-top: none;
      padding-top: 2px;
    }

    .v42-pill-tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.04em;
      background: var(--v42-inset);
      border: 1px solid var(--v42-hairline);
      color: var(--v42-ink2);
      flex-shrink: 0;
    }

    .v42-pill-tag.em {
      background: color-mix(in srgb, var(--v42-emerald) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-emerald) 40%, transparent);
      color: var(--v42-emerald);
    }

    .v42-pill-tag.sky {
      background: color-mix(in srgb, var(--v42-sky) 14%, transparent);
      border-color: color-mix(in srgb, var(--v42-sky) 40%, transparent);
      color: var(--v42-sky);
    }

    @container (min-width: 820px) {
      .v42-studio-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
      }
      .v42-span-2 {
        grid-column: 1 / -1;
      }
    }
  }
`;
function st(i, e, t) {
  return t <= e ? "0%" : `${Math.max(0, Math.min(100, (i - e) / (t - e) * 100)).toFixed(1)}%`;
}
function Qa(i) {
  const e = i.prefix, t = (r) => {
    const n = i.str(`select.${e}_seat_${r}_with_climate`, "Off");
    return n === "High Heat" || n === "Medium Heat" || n === "Low Heat" || n === "High Cool" || n === "Medium Cool" || n === "Low Cool" ? n : n.includes("Heat") ? "High Heat" : n.includes("Cool") ? "High Cool" : "Off";
  }, a = i.str(`select.${e}_steering_wheel_heat_with_climate`, "Off");
  return {
    temp: Math.round(i.targetTemp),
    wheel: a !== "Off" && a !== "unknown" && a !== "",
    frontDefrost: i.isOn(`switch.${e}_front_defrost_with_climate`),
    rearDefrost: i.isOn(`switch.${e}_rear_defrost_with_climate`),
    driver: t("driver"),
    pass: t("passenger"),
    rl: t("left_rear"),
    rr: t("right_rear")
  };
}
function Xt(i, e) {
  const t = [`${i.temp}${e}`];
  return i.driver !== "Off" && t.push(`Driver ${i.driver}`), i.pass !== "Off" && t.push(`Pass ${i.pass}`), i.rl !== "Off" && t.push(`RL ${i.rl}`), i.rr !== "Off" && t.push(`RR ${i.rr}`), i.wheel && t.push("Wheel"), i.frontDefrost && t.push("Front Glass"), i.rearDefrost && t.push("Rear + Mir"), t.join(" · ");
}
async function Zt(i, e) {
  const t = i.prefix;
  if (await i.setEntityValue("number", "target_cabin_temperature", e.temp, `input_number.${t}_target_temp`), i.hybridAvailable) {
    const a = [], r = (s, o) => {
      i.has(s) && a.push(i.hass.callService("select", "select_option", { entity_id: s, option: o }));
    }, n = (s, o) => {
      i.has(s) && a.push(i.hass.callService("switch", o ? "turn_on" : "turn_off", { entity_id: s }));
    };
    r(`select.${t}_seat_driver_with_climate`, e.driver), r(`select.${t}_seat_passenger_with_climate`, e.pass), r(`select.${t}_seat_left_rear_with_climate`, e.rl), r(`select.${t}_seat_right_rear_with_climate`, e.rr), r(`select.${t}_steering_wheel_heat_with_climate`, e.wheel ? "High" : "Off"), n(`switch.${t}_front_defrost_with_climate`, e.frontDefrost), n(`switch.${t}_rear_defrost_with_climate`, e.rearDefrost), await Promise.allSettled(a);
  }
  await i.callCockpit("hybrid_climate_start");
}
function Xa(i, e) {
  const t = !e.isFahrenheit, a = t ? 17 : 62, r = t ? 28 : 82, n = e.tempUnit, s = e.isOn(`binary_sensor.${e.prefix}_hvac`), o = Ga(i), c = o.draft ?? Qa(e), u = (_) => {
    o.draft = _, o.secondsLeft = 2.5, o.statusMsg = "", o.timer !== void 0 && window.clearInterval(o.timer), o.timer = window.setInterval(() => {
      if (o.secondsLeft = Math.max(0, Number((o.secondsLeft - 0.1).toFixed(1))), o.secondsLeft <= 0) {
        o.timer !== void 0 && window.clearInterval(o.timer), o.timer = void 0;
        const w = o.draft;
        o.draft = null, o.statusMsg = "Sent 1 batched command ✓", w && (Zt(e, w), Z(i, `Climate dispatched (${Xt(w, n)})`, "success"));
      }
      ge(i);
    }, 100), ge(i);
  }, v = (_) => {
    u(_ === "winter" ? {
      temp: t ? 23 : 74,
      wheel: !0,
      frontDefrost: !0,
      rearDefrost: !0,
      driver: "High Heat",
      pass: "Off",
      rl: "Off",
      rr: "Off"
    } : {
      temp: t ? 20 : 66,
      wheel: !1,
      frontDefrost: !1,
      rearDefrost: !1,
      driver: "High Cool",
      pass: "High Cool",
      rl: "Off",
      rr: "Off"
    });
  }, d = Ae(
    i,
    () => v("winter"),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "winter" }), Z(i, "Saved current cabin setup to Winter Scene", "success");
    },
    "light"
  ), b = Ae(
    i,
    () => v("summer"),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "summer" }), Z(i, "Saved current cabin setup to Summer Scene", "success");
    },
    "light"
  ), h = c.temp >= (t ? 22 : 72) ? "var(--v42-warm)" : c.temp <= (t ? 19 : 67) ? "var(--v42-sky)" : "var(--v42-ink)", y = ["Off", "Low Heat", "Medium Heat", "High Heat", "Low Cool", "Medium Cool", "High Cool"];
  return l`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Precision Hairline Thermal Ruler + 1° Steppers + Scene Chips + Cabin Modes -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Target Temperature</span>
            <div class="v42-stepper">
              <button
                type="button"
                class="v42-step-btn"
                aria-label="Decrease target temperature"
                @click=${() => {
    g(i, "light"), u({ ...c, temp: Math.max(a, c.temp - 1) });
  }}
              >
                −
              </button>
              <span class="v42-step-val" style="font-size:17px;color:${h};">
                ${c.temp}${n}
              </span>
              <button
                type="button"
                class="v42-step-btn"
                aria-label="Increase target temperature"
                @click=${() => {
    g(i, "light"), u({ ...c, temp: Math.min(r, c.temp + 1) });
  }}
              >
                +
              </button>
            </div>
          </div>

          <input
            type="range"
            class="v42-slider warm"
            min=${a}
            max=${r}
            step="1"
            aria-label="Cabin target temperature"
            aria-valuetext="${c.temp} degrees"
            .value=${String(c.temp)}
            style="--slider-progress:${st(c.temp, a, r)};"
            @input=${(_) => {
    const w = Number(_.target.value);
    u({ ...c, temp: w });
  }}
          />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
            <span>${a}° Cool</span>
            <span>${Math.round((a + r) / 2)}°</span>
            <span>${r}° Warm</span>
          </div>

          <div class="v42-seg-row cols-2" style="margin-top:4px;">
            <button
              type="button"
              class="v42-chip"
              @pointerdown=${d.onPointerDown}
              @pointermove=${d.onPointerMove}
              @pointerup=${d.onPointerUp}
              @pointercancel=${d.onPointerCancel}
              @click=${d.onClick}
              @contextmenu=${d.onContextMenu}
            >
              ❄ Winter Scene
            </button>
            <button
              type="button"
              class="v42-chip"
              @pointerdown=${b.onPointerDown}
              @pointermove=${b.onPointerMove}
              @pointerup=${b.onPointerUp}
              @pointercancel=${b.onPointerCancel}
              @click=${b.onClick}
              @contextmenu=${b.onContextMenu}
            >
              ☀ Summer Scene
            </button>
          </div>
          <div style="font-size:11px;color:var(--v42-muted);">
            Tap to apply &amp; auto-send · Long-press a scene chip to save current layout
          </div>

          <!-- Cabin Mode Chips: Standard · Pet / Keep · Camp / V2L -->
          <div style="padding-top:10px;border-top:1px solid var(--v42-hairline);display:flex;flex-direction:column;gap:8px;">
            <div class="v42-panel-hdr">
              <span class="v42-eyebrow">Cabin Mode</span>
              ${s ? l`
                    <button
                      type="button"
                      class="v42-btn-ghost"
                      style="padding:4px 10px;font-size:11.5px;"
                      @click=${() => {
    _e(i, {
      label: "Stopping cabin climate…",
      delayMs: 2e3,
      onExecute: () => void e.callCockpit("hybrid_climate_stop")
    });
  }}
                    >
                      Stop Climate
                    </button>
                  ` : l`
                    <button
                      type="button"
                      class="v42-btn-primary"
                      style="padding:4px 10px;font-size:11.5px;"
                      @click=${() => {
    g(i, "medium"), Zt(e, c), Z(i, `Starting climate (${Xt(c, n)})…`, "success");
  }}
                    >
                      Start Climate
                    </button>
                  `}
            </div>
            <div class="v42-seg-row">
              ${["Standard", "Pet / Keep", "Camp / V2L"].map(
    (_) => l`
                  <button
                    type="button"
                    class="v42-chip ${e.cabinMode === _ ? _ === "Pet / Keep" ? "active-warm" : _ === "Camp / V2L" ? "active-em" : "active-sky" : ""}"
                    @click=${() => {
      g(i, "medium"), e.callCockpit("set_cabin_mode", { mode: _ });
    }}
                  >
                    ${_}
                  </button>
                `
  )}
            </div>
            ${e.cabinMode === "Pet / Keep" ? l`<div style="font-size:11.5px;color:var(--v42-warm);">Auto-renews Kia remote climate every 9 min until stopped.</div>` : e.cabinMode === "Camp / V2L" ? l`<div style="font-size:11.5px;color:var(--v42-emerald);">Monitoring Power Outlet reserve floor (${e.v2l.limit_pct}%).</div>` : k}
          </div>
        </div>

        <!-- Tactile Top-Down Cabin Thermal Map + Explicit Glass/Wheel Pills + Fine-Tune Levels -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Cabin Seats, Wheel &amp; Defrost</span>
            <button
              type="button"
              style="font-size:12px;font-weight:600;color:var(--v42-sky);cursor:pointer;"
              @click=${() => {
    o.timer !== void 0 && window.clearInterval(o.timer), o.timer = void 0, o.secondsLeft = 0, o.draft = {
      temp: c.temp,
      wheel: !1,
      frontDefrost: !1,
      rearDefrost: !1,
      driver: "Off",
      pass: "Off",
      rl: "Off",
      rr: "Off"
    }, o.statusMsg = "Cleared all seat & glass presets", ge(i);
  }}
            >
              Clear
            </button>
          </div>

          ${Ka(i, c, (_) => {
    u({ ...c, ..._ });
  })}

          <!-- Explicit Glass & Steering Wheel Pills (synced 1:1 with CAD diagram) -->
          <div class="v42-seg-row">
            <button
              type="button"
              class="v42-chip ${c.wheel ? "active-warm" : ""}"
              @click=${() => {
    g(i, "light"), u({ ...c, wheel: !c.wheel });
  }}
            >
              Wheel ${c.wheel ? "On" : "Off"}
            </button>
            <button
              type="button"
              class="v42-chip ${c.frontDefrost ? "active-warm" : ""}"
              @click=${() => {
    g(i, "light"), u({ ...c, frontDefrost: !c.frontDefrost });
  }}
            >
              Front Glass
            </button>
            <button
              type="button"
              class="v42-chip ${c.rearDefrost ? "active-warm" : ""}"
              @click=${() => {
    g(i, "light"), u({ ...c, rearDefrost: !c.rearDefrost });
  }}
            >
              Rear + Mir
            </button>
          </div>

          <!-- Fine-Tune Seat Intensity (Low / Medium / High Heat & Cool) -->
          <details class="v42-drawer">
            <summary>
              <span>Fine-Tune Seat Intensity (Low / Med / High)</span>
              <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
            </summary>
            <div style="margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              ${[
    { key: "driver", lbl: "Driver Seat" },
    { key: "pass", lbl: "Passenger Seat" },
    { key: "rl", lbl: "Rear Left" },
    { key: "rr", lbl: "Rear Right" }
  ].map(
    (_) => l`
                  <div>
                    <div class="v42-kv-sub" style="margin-bottom:4px;">${_.lbl}</div>
                    <select
                      class="v42-select"
                      aria-label="${_.lbl} thermal level"
                      .value=${c[_.key]}
                      @change=${(w) => {
      const z = w.target.value;
      u({ ...c, [_.key]: z });
    }}
                    >
                      ${y.map(
      (w) => l`<option value=${w} ?selected=${c[_.key] === w}>${w}</option>`
    )}
                    </select>
                  </div>
                `
  )}
            </div>
          </details>

          <!-- Live 2.5s Coalesced Auto-Send Bar -->
          <div class="v42-coalesce ${o.secondsLeft > 0 ? "armed" : ""}" role="status" aria-live="polite">
            <div style="min-width:0;">
              <div style="font-weight:700;color:var(--v42-ink);">
                ${o.secondsLeft > 0 ? `Sending in ${o.secondsLeft.toFixed(1)}s…` : o.statusMsg || (s ? "Cabin Active" : "Cabin Standby")}
              </div>
              <div style="color:var(--v42-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${o.secondsLeft > 0 ? Xt(c, n) : "Tap any seat, wheel, or glass to batch & send in 1 call"}
              </div>
            </div>
            ${o.secondsLeft > 0 ? l`
                  <div style="display:flex;gap:6px;flex-shrink:0;">
                    <button
                      type="button"
                      class="v42-btn-primary"
                      @click=${() => {
    o.timer !== void 0 && window.clearInterval(o.timer), o.timer = void 0, o.secondsLeft = 0;
    const _ = o.draft;
    o.draft = null, o.statusMsg = "Sent immediately ✓", _ && Zt(e, _), ge(i);
  }}
                    >
                      Send Now
                    </button>
                    <button
                      type="button"
                      class="v42-btn-ghost"
                      @click=${() => {
    o.timer !== void 0 && window.clearInterval(o.timer), o.timer = void 0, o.secondsLeft = 0, o.draft = null, o.statusMsg = "Cancelled — nothing sent", ge(i);
  }}
                    >
                      Cancel
                    </button>
                  </div>
                ` : k}
          </div>
        </div>
      </div>
    </div>
  `;
}
function Za(i, e) {
  var P, K;
  const t = e.prefix, a = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), r = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_dc_charging_limit`, 100)))), n = Math.round(e.num(`sensor.${t}_ev_battery_level`, 0)), s = e.charging, o = e.capabilities, c = e.currency, u = e.evseCustomEntities.amp, v = u ? e.raw(u) : void 0, d = u ? Math.round(e.num(u, 32)) : 32, b = Number(((P = v == null ? void 0 : v.attributes) == null ? void 0 : P.min) ?? 6), h = Number(((K = v == null ? void 0 : v.attributes) == null ? void 0 : K.max) ?? 48), y = e.liveChargingCurrent || e.cockpitStr("select", "ac_charging_current", "100%"), _ = e.v2l, w = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), z = e.cockpitNum("sensor", "evse_power", 0), T = e.cockpitStr("sensor", "evse_status", ""), D = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), x = Number.isFinite(D) ? D : Math.max(0, (a - n) / 100 * e.batteryKwh), L = e.cockpitNum("sensor", "cost_to_limit", NaN, `sensor.${t}_cost_to_limit`), p = Number.isFinite(L) ? L : x * e.electricityRate, C = x > 0.2 ? Math.round(x / w * 60) : 0, j = C >= 60 ? `${Math.floor(C / 60)}h ${C % 60}m` : C > 0 ? `${C}m` : "At target", H = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), M = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), A = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`);
  return l`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Charge Limits, Energy-to-Limit, 100% Tonight & Charge Port -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">${e.humanMode ? "Charging Limits" : "AC / DC Charge Limits"}</span>
            <button
              type="button"
              class="v42-btn-primary"
              style="${s ? "background:var(--v42-amber);color:#141210;" : ""}"
              @click=${() => {
    g(i, "medium"), s ? _e(i, {
      label: "Stopping charging…",
      delayMs: 2e3,
      onExecute: () => void e.callCockpit("safe_action", {
        target_action: "switch.turn_off",
        target_entity: `switch.${t}_ev_charging`
      })
    }) : e.callCockpit("safe_action", {
      target_action: "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    });
  }}
            >
              ${s ? "Stop Charging" : "Start Charging"}
            </button>
          </div>

          <!-- Compact Live Need / EVSE Readout Strip -->
          <div class="v42-metric-strip" style="border-top:none;padding-top:0;">
            <div>
              <div class="v42-eyebrow">To ${a}%</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;">+${x.toFixed(1)} kWh</div>
            </div>
            <div>
              <div class="v42-eyebrow">Est. Cost</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;color:var(--v42-emerald);">${c}${p.toFixed(2)}</div>
            </div>
            <div>
              <div class="v42-eyebrow">${z > 0.2 ? "Live Charger" : `At ${w.toFixed(1)} kW`}</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;">
                ${z > 0.2 ? `${z.toFixed(1)} kW` : j}
              </div>
            </div>
          </div>

          <div class="v42-kv-row">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
              <span>${e.humanMode ? "Daily Home Limit" : "AC Limit"}</span>
              <span style="color:var(--v42-emerald);font-variant-numeric:tabular-nums;">${a}%</span>
            </div>
            <input
              type="range"
              class="v42-slider"
              min="50"
              max="100"
              step="10"
              aria-label="Daily Home Charge Limit"
              .value=${String(a)}
              style="--slider-progress:${st(a, 50, 100)};"
              @change=${(N) => {
    const F = Number(N.target.value);
    e.callCockpit("set_charge_limit", { limit_pct: F, mode: "ac", just_tonight: !1 });
  }}
            />
          </div>

          <div class="v42-kv-row">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
              <span>${e.humanMode ? "Road-Trip Fast Charger Limit" : "DCFC Limit"}</span>
              <span style="color:var(--v42-sky);font-variant-numeric:tabular-nums;">${r}%</span>
            </div>
            <input
              type="range"
              class="v42-slider sky"
              min="50"
              max="100"
              step="10"
              aria-label="Fast Charger Limit"
              .value=${String(r)}
              style="--slider-progress:${st(r, 50, 100)};"
              @change=${(N) => {
    const F = Number(N.target.value);
    e.callCockpit("set_charge_limit", { limit_pct: F, mode: "dc", just_tonight: !1 });
  }}
            />
          </div>

          <div class="v42-kv-row inline">
            <div>
              <div class="v42-kv-lbl">100% Tonight Only</div>
              <div class="v42-kv-sub">Auto-restores daily limit (${e.oneShotSavedLimit}%) after this charge</div>
            </div>
            <button
              type="button"
              role="switch"
              class="v42-switch"
              aria-checked=${String(e.oneShot100)}
              aria-label="Toggle 100% Tonight Only"
              @click=${() => {
    g(i, "medium"), e.callCockpit("toggle_one_shot_100");
  }}
            ></button>
          </div>

          ${o.charge_port ? l`
                <div class="v42-kv-row">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="v42-kv-lbl">Charge Port Door</span>
                    <span class="v42-kv-sub">${e.chargePortOpen ? "Open" : "Closed"}</span>
                  </div>
                  <div class="v42-seg-row cols-2">
                    <button
                      type="button"
                      class="v42-chip ${e.chargePortOpen ? "active-em" : ""}"
                      @click=${() => {
    g(i, "medium"), e.callCockpit("charge_port_action", { action_type: "open" }), Z(i, "Opening charge port…", "info");
  }}
                    >
                      Open Port
                    </button>
                    <button
                      type="button"
                      class="v42-chip ${e.chargePortOpen ? "" : "active-sky"}"
                      @click=${() => {
    g(i, "medium"), e.callCockpit("charge_port_action", { action_type: "close" }), Z(i, "Closing charge port…", "info");
  }}
                    >
                      Close Port
                    </button>
                  </div>
                </div>
              ` : k}
        </div>

        <!-- Zero-Wake Local Home Charger Amp Rail + Smart Charging + Off-Peak Schedule -->
        <div class="v42-panel">
          ${v ? l`
                <div class="v42-panel-hdr">
                  <span class="v42-eyebrow">
                    ${e.humanMode ? "Home Charger Speed (Zero Wake)" : "Local EVSE Amp Rail"}
                  </span>
                  <span style="font-size:13px;font-weight:700;color:var(--v42-emerald);font-variant-numeric:tabular-nums;">
                    ${d}A · ${(d * 240 / 1e3).toFixed(1)} kW
                  </span>
                </div>
                <input
                  type="range"
                  class="v42-slider"
                  min=${b}
                  max=${h}
                  step="1"
                  aria-label="Local wallbox amperage"
                  .value=${String(d)}
                  style="--slider-progress:${st(d, b, h)};"
                  @change=${(N) => {
    const F = Number(N.target.value);
    g(i, "light"), e.callCockpit("set_evse_amps", { amps: F });
  }}
                />
                <div style="font-size:11.5px;color:var(--v42-muted);">
                  ${T ? `${e.evseName}: ${T} · ` : ""}
                  ${e.smartCharge.mode === "Solar Surplus" ? "Solar Auto-Tracking adjusts amps locally with zero 12V wakes." : "Writes directly to your wallbox in <100ms with zero Kia Connect wakes."}
                </div>
              ` : k}

          <div class="v42-panel-hdr" style="${v ? "padding-top:10px;border-top:1px solid var(--v42-hairline);" : ""}">
            <span class="v42-eyebrow">${e.humanMode ? "Smart Rate & Solar Charging" : "Smart Charging Engine"}</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-sky);">${e.smartCharge.status}</span>
          </div>
          <div class="v42-seg-row cols-2">
            ${["Off", "Off-Peak Window", "Dynamic Tariff", "Solar Surplus"].map(
    (N) => l`
                <button
                  type="button"
                  class="v42-chip ${e.smartCharge.mode === N ? "active-em" : ""}"
                  @click=${() => {
      g(i, "selection"), e.setEntityValue("select", "smart_charge_mode", N), e.callCockpit("update_config", { smart_charge_mode: N });
    }}
                >
                  ${N}
                </button>
              `
  )}
          </div>

          <!-- Contextual Smart Charging Tuning Controls -->
          ${e.smartCharge.mode === "Off-Peak Window" ? l`
                <div class="v42-kv-row">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <span class="v42-kv-lbl">Off-Peak Start</span>
                    <div class="v42-stepper">
                      <button
                        type="button"
                        class="v42-step-btn"
                        aria-label="Earlier off-peak start"
                        @click=${() => void e.callCockpit("shift_off_peak_time", { which: "start", delta_minutes: -30 })}
                      >
                        −
                      </button>
                      <span class="v42-step-val">${ne(M)}</span>
                      <button
                        type="button"
                        class="v42-step-btn"
                        aria-label="Later off-peak start"
                        @click=${() => void e.callCockpit("shift_off_peak_time", { which: "start", delta_minutes: 30 })}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px;">
                    <span class="v42-kv-lbl">Off-Peak End</span>
                    <div class="v42-stepper">
                      <button
                        type="button"
                        class="v42-step-btn"
                        aria-label="Earlier off-peak end"
                        @click=${() => void e.callCockpit("shift_off_peak_time", { which: "end", delta_minutes: -30 })}
                      >
                        −
                      </button>
                      <span class="v42-step-val">${ne(A)}</span>
                      <button
                        type="button"
                        class="v42-step-btn"
                        aria-label="Later off-peak end"
                        @click=${() => void e.callCockpit("shift_off_peak_time", { which: "end", delta_minutes: 30 })}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div class="v42-seg-row" style="margin-top:6px;">
                    ${["Off", "Off-Peak Only", "Off-Peak Priority"].map(
    (N) => l`
                        <button
                          type="button"
                          class="v42-chip ${H === N ? "active-sky" : ""}"
                          @click=${() => void e.setEntityValue("select", "off_peak_charging_mode", N, `input_select.${t}_off_peak_mode`)}
                        >
                          ${N === "Off-Peak Only" ? "Tariff Only" : N === "Off-Peak Priority" ? "Priority" : "Off"}
                        </button>
                      `
  )}
                  </div>
                  <button
                    type="button"
                    class="v42-btn-ghost"
                    style="width:100%;margin-top:4px;"
                    @click=${() => {
    g(i, "medium"), e.callCockpit("apply_off_peak_schedule"), Z(i, "Pushing Off-Peak schedule to vehicle…", "info");
  }}
                  >
                    Push Off-Peak Schedule to Vehicle
                  </button>
                </div>
              ` : e.smartCharge.mode === "Dynamic Tariff" ? l`
                  <div class="v42-kv-row inline">
                    <div>
                      <div class="v42-kv-lbl">Max Price Threshold</div>
                      <div class="v42-kv-sub">Pause charging above this rate (${c}/kWh)</div>
                    </div>
                    <div class="v42-stepper">
                      <button
                        type="button"
                        class="v42-step-btn"
                        @click=${() => void e.callCockpit("update_config", {
    tariff_max_price: Math.max(0.01, Number((e.smartCharge.tariffMaxPrice - 0.02).toFixed(2)))
  })}
                      >
                        −
                      </button>
                      <span class="v42-step-val">${c}${e.smartCharge.tariffMaxPrice.toFixed(2)}</span>
                      <button
                        type="button"
                        class="v42-step-btn"
                        @click=${() => void e.callCockpit("update_config", {
    tariff_max_price: Number((e.smartCharge.tariffMaxPrice + 0.02).toFixed(2))
  })}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ` : e.smartCharge.mode === "Solar Surplus" ? l`
                    <div class="v42-kv-row inline">
                      <div>
                        <div class="v42-kv-lbl">Minimum Solar Surplus</div>
                        <div class="v42-kv-sub">Required grid export before charging starts</div>
                      </div>
                      <div class="v42-stepper">
                        <button
                          type="button"
                          class="v42-step-btn"
                          @click=${() => void e.callCockpit("update_config", {
    solar_min_kw: Math.max(0.5, Number((e.smartCharge.solarMinKw - 0.5).toFixed(1)))
  })}
                        >
                          −
                        </button>
                        <span class="v42-step-val">${e.smartCharge.solarMinKw.toFixed(1)} kW</span>
                        <button
                          type="button"
                          class="v42-step-btn"
                          @click=${() => void e.callCockpit("update_config", {
    solar_min_kw: Number((e.smartCharge.solarMinKw + 0.5).toFixed(1))
  })}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ` : l`
                    <div style="font-size:11.5px;color:var(--v42-muted);">
                      Auto-evaluates live whenever rate, solar surplus, or plug status changes.
                    </div>
                  `}

          ${o.charging_current ? l`
                <div class="v42-kv-row">
                  <div class="v42-kv-lbl">Vehicle AC Current Throttle</div>
                  <div class="v42-seg-row">
                    ${["60%", "90%", "100%"].map(
    (N) => l`
                        <button
                          type="button"
                          class="v42-chip ${y === N ? "active-sky" : ""}"
                          @click=${() => void e.callCockpit("set_charge_current", { level: N })}
                        >
                          ${N}
                        </button>
                      `
  )}
                  </div>
                </div>
              ` : k}

          ${_.available ? l`
                <div class="v42-kv-row">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
                    <span>${e.humanMode ? "Power Outlet Reserve" : "V2L Discharge Floor"}</span>
                    <span style="color:var(--v42-amber);font-variant-numeric:tabular-nums;">${_.limit_pct}%</span>
                  </div>
                  <input
                    type="range"
                    class="v42-slider warm"
                    min="20"
                    max="80"
                    step="5"
                    aria-label="Power Outlet Reserve Floor"
                    .value=${String(_.limit_pct)}
                    style="--slider-progress:${st(_.limit_pct, 20, 80)};"
                    @change=${(N) => {
    e.callCockpit("set_v2l_limit", { limit_pct: Number(N.target.value) });
  }}
                  />
                </div>
              ` : k}
        </div>
      </div>
    </div>
  `;
}
function Jt(i) {
  const e = (i || "07:30").split(":"), t = Number(e[0]) || 0, a = Number(e[1]) || 0, n = (t * 60 + a - 1320 + 1440) % 1440;
  return Math.max(180, Math.min(720, n));
}
function at(i) {
  const e = (1320 + i) % 1440, t = String(Math.floor(e / 60)).padStart(2, "0"), a = String(e % 60).padStart(2, "0");
  return `${t}:${a}:00`;
}
function Ja(i, e) {
  const t = e.prefix, a = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.cockpitOn("switch", "skip_next_departure", `input_boolean.${t}_skip_next_departure`), n = e.cockpitStr("select", "departure_comfort_mode", "Auto Weather", `input_select.${t}_departure_comfort_mode`), s = Math.round(e.cockpitNum("number", "departure_target_temp", e.targetTemp, `input_number.${t}_departure_temp`)), o = e.departureSlots.length >= 3 ? e.departureSlots.slice(0, 3) : [
    { id: "commute", name: "Commute", enabled: !0, time: "07:30:00", days: [0, 1, 2, 3, 4] },
    { id: "alternate", name: "Alternate", enabled: !1, time: "08:30:00", days: [0, 1, 2, 3, 4] },
    { id: "weekend", name: "Weekend", enabled: !1, time: "09:30:00", days: [5, 6] }
  ], c = qa(i), u = Math.max(0, Math.min(o.length - 1, c.activeSlot)), v = o[u], d = c.draggingMin !== null ? c.draggingMin : Jt(v.time), b = Jt(
    e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`)
  ), h = Math.max(
    b + 60,
    Jt(e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`))
  ), y = e.num(`sensor.${t}_ev_battery_level`, 70), _ = e.num(`number.${t}_ac_charging_limit`, 80), w = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), z = Math.max(6, (Math.max(0, _ - y) || 18) / 100 * e.batteryKwh), T = Math.max(30, Math.min(240, Math.round(z / w * 60))), D = Math.max(
    10,
    Math.min(45, Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)))
  ), x = Math.max(
    5,
    Math.min(60, Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)))
  ), L = Math.min(d - x, h), p = d <= h + x ? d - x : L, C = Math.max(0, p - T), j = Math.max(0, d - D), H = C >= b && p <= h, M = ne(at(d)), A = ne(at(C)), P = ne(at(p)), K = ne(at(j)), N = ["M", "T", "W", "T", "F", "S", "S"], F = ($) => {
    e.callCockpit("update_config", { departure_slots: $ });
  };
  return l`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Column 1: Spontaneous Leave + Master Planner + Comfort & Buffers -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Spontaneous Trip?</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-sky);">
              ${e.adhocLeaveMinutes > 0 ? `Armed: Ready in ${e.adhocLeaveMinutes}m ✓` : "Warm + top off now"}
            </span>
          </div>
          <div class="v42-seg-row">
            ${[15, 30, 45].map(
    ($) => l`
                <button
                  type="button"
                  class="v42-chip ${e.adhocLeaveMinutes === $ ? "active-sky" : ""}"
                  @click=${() => {
      g(i, "medium"), e.callCockpit("leave_in_minutes", { minutes: $ }), Z(i, `Armed spontaneous prep: ready in ${$} min`, "success");
    }}
                >
                  Leave in ${$}m
                </button>
              `
  )}
          </div>
          ${e.adhocLeaveMinutes > 0 ? l`
                <button
                  type="button"
                  class="v42-btn-ghost"
                  @click=${() => void e.callCockpit("leave_in_minutes", { minutes: 0 })}
                >
                  Cancel Spontaneous Prep
                </button>
              ` : k}

          <div class="v42-kv-list" style="margin-top:4px;">
            <div class="v42-kv-row inline">
              <div>
                <div class="v42-kv-lbl">Automated Departure Planner</div>
                <div class="v42-kv-sub">Coordinates charging &amp; cabin warmth across all 3 slots</div>
              </div>
              <button
                type="button"
                role="switch"
                class="v42-switch"
                aria-checked=${String(a)}
                aria-label="Departure Planner Enabled"
                @click=${() => {
    g(i, "medium"), e.setEntityValue("switch", "departure_planner", !a, `input_boolean.${t}_departure_enabled`);
  }}
              ></button>
            </div>

            <div class="v42-kv-row inline">
              <div>
                <div class="v42-kv-lbl">Skip Next Departure</div>
                <div class="v42-kv-sub">One-shot pause for tomorrow morning (auto-resets afterward)</div>
              </div>
              <button
                type="button"
                role="switch"
                class="v42-switch"
                aria-checked=${String(r)}
                aria-label="Skip Next Departure"
                @click=${() => {
    g(i, "light"), e.setEntityValue("switch", "skip_next_departure", !r, `input_boolean.${t}_skip_next_departure`);
  }}
              ></button>
            </div>

            <div class="v42-kv-row">
              <div class="v42-kv-lbl">Cabin Preconditioning Preset</div>
              <div class="v42-seg-row cols-2">
                ${["Auto Weather", "Winter", "Summer", "Temp Only"].map(
    ($) => l`
                    <button
                      type="button"
                      class="v42-chip ${n === $ ? "active-warm" : ""}"
                      @click=${() => void e.setEntityValue("select", "departure_comfort_mode", $, `input_select.${t}_departure_comfort_mode`)}
                    >
                      ${$}
                    </button>
                  `
  )}
              </div>
            </div>

            <div class="v42-kv-row inline">
              <div>
                <div class="v42-kv-lbl">Departure Cabin Temp</div>
                <div class="v42-kv-sub">Target temperature when preconditioning fires</div>
              </div>
              <div class="v42-stepper">
                <button
                  type="button"
                  class="v42-step-btn"
                  aria-label="Lower departure temp"
                  @click=${() => void e.callCockpit("step_departure_temp", { delta: -1 })}
                >
                  −
                </button>
                <span class="v42-step-val">${s}${e.tempUnit}</span>
                <button
                  type="button"
                  class="v42-step-btn"
                  aria-label="Raise departure temp"
                  @click=${() => void e.callCockpit("step_departure_temp", { delta: 1 })}
                >
                  +
                </button>
              </div>
            </div>

            <details class="v42-drawer">
              <summary>
                <span>Timing Buffers (Lead ${D}m · Charge Buffer ${x}m)</span>
                <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
              </summary>
              <div class="v42-kv-list" style="margin-top:8px;">
                <div class="v42-kv-row inline">
                  <span class="v42-kv-sub">Cabin Warm-Up Lead</span>
                  <div class="v42-stepper">
                    <button
                      type="button"
                      class="v42-step-btn"
                      @click=${() => void e.setEntityValue(
    "number",
    "departure_preconditioning_lead",
    Math.max(5, D - 5),
    `input_number.${t}_departure_lead`
  )}
                    >
                      −
                    </button>
                    <span class="v42-step-val">${D} min</span>
                    <button
                      type="button"
                      class="v42-step-btn"
                      @click=${() => void e.setEntityValue(
    "number",
    "departure_preconditioning_lead",
    Math.min(45, D + 5),
    `input_number.${t}_departure_lead`
  )}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div class="v42-kv-row inline">
                  <span class="v42-kv-sub">Finish-Charge Buffer</span>
                  <div class="v42-stepper">
                    <button
                      type="button"
                      class="v42-step-btn"
                      @click=${() => void e.setEntityValue(
    "number",
    "departure_charge_buffer",
    Math.max(5, x - 5),
    `input_number.${t}_departure_buffer`
  )}
                    >
                      −
                    </button>
                    <span class="v42-step-val">${x} min</span>
                    <button
                      type="button"
                      class="v42-step-btn"
                      @click=${() => void e.setEntityValue(
    "number",
    "departure_charge_buffer",
    Math.min(60, x + 5),
    `input_number.${t}_departure_buffer`
  )}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>

        <!-- Column 2: Visual 24-Hour Horizon Timeline + All 3 Slots + Days of Week -->
        <div class="v42-panel">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;">
            <div>
              <div class="v42-eyebrow">${v.name}</div>
              <div style="font-size:30px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:2px;">
                ${M}
              </div>
            </div>
            <div style="text-align:right;font-size:12px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
              <div>Charge: <strong style="color:var(--v42-emerald);">${A}</strong></div>
              <div>Warm Cabin: <strong style="color:var(--v42-warm);">${K}</strong></div>
            </div>
          </div>

          <!-- Horizon Track (10 PM = 0% .. 10 AM = 100%) -->
          <div class="v42-horizon-bar">
            <div
              class="v42-offpeak-band"
              style="left:${b / 720 * 100}%;width:${Math.max(5, (h - b) / 720 * 100)}%;"
            >
              <span style="position:absolute;top:4px;left:6px;font-size:11px;font-weight:600;color:var(--v42-sky);">
                Off-Peak
              </span>
            </div>
            <div
              class="v42-h-charge"
              style="left:${C / 720 * 100}%;width:${Math.max(3, (p - C) / 720 * 100)}%;"
            ></div>
            <div
              class="v42-h-pre"
              style="left:${j / 720 * 100}%;width:${Math.max(2, D / 720 * 100)}%;"
            ></div>
            <div class="v42-h-needle" style="left:${d / 720 * 100}%;"></div>
          </div>

          <!-- 1:1 Aligned Native Range Scrubber -->
          <input
            type="range"
            class="v42-slider"
            min="0"
            max="720"
            step="15"
            aria-label="Drag Ready By departure time"
            aria-valuetext=${M}
            .value=${String(d)}
            style="--slider-progress:${st(d, 0, 720)};"
            @input=${($) => {
    const W = Math.max(180, Number($.target.value));
    $.target.value = String(W), c.draggingMin = W, ge(i);
  }}
            @change=${($) => {
    const W = Math.max(180, Number($.target.value));
    c.draggingMin = null;
    const Y = o.map((f, R) => R === u ? { ...f, time: at(W), enabled: !0 } : f);
    F(Y), Z(i, `${v.name} set to ${ne(at(W))}`, "success"), ge(i);
  }}
          />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;margin-top:-8px;">
            <span>10 PM</span><span>1 AM</span><span>4 AM</span><span>7 AM</span><span>10 AM</span>
          </div>

          <div style="padding:10px 12px;border-radius:12px;background:var(--v42-inset);font-size:12px;color:var(--v42-ink2);line-height:1.4;">
            ${H ? `100% of your +${z.toFixed(1)} kWh charge fits inside Off-Peak (${A}–${P}), then cabin warms at ${K}.` : `Early departure: charging starts at ${A} so you still leave at ${_}% by ${M}.`}
          </div>

          <!-- Uniform 3-Slot Selector -->
          <div class="v42-seg-row" style="padding-top:8px;border-top:1px solid var(--v42-hairline);">
            ${o.map(
    ($, W) => l`
                <button
                  type="button"
                  class="v42-chip ${u === W ? "active-em" : ""}"
                  @click=${() => {
      c.activeSlot = W, c.draggingMin = null, ge(i);
    }}
                >
                  <div>${$.name} ${$.enabled ? "●" : ""}</div>
                  <div style="font-size:11px;opacity:0.78;font-weight:500;">${ne($.time)}</div>
                </button>
              `
  )}
          </div>

          <!-- Selected Slot Enable Switch & Day-of-Week Selector -->
          <div class="v42-kv-row inline" style="padding-bottom:6px;">
            <span class="v42-kv-lbl">${v.name} Slot Active</span>
            <button
              type="button"
              role="switch"
              class="v42-switch"
              aria-checked=${String(v.enabled)}
              aria-label="Enable ${v.name} slot"
              @click=${() => {
    const $ = o.map((W, Y) => Y === u ? { ...W, enabled: !W.enabled } : W);
    F($);
  }}
            ></button>
          </div>
          <div class="v42-days-row">
            ${N.map(($, W) => {
    const Y = Array.isArray(v.days) && v.days.includes(W);
    return l`
                <button
                  type="button"
                  class="v42-day-btn ${Y ? "on" : ""}"
                  aria-pressed=${String(Y)}
                  @click=${() => {
      g(i, "selection");
      const f = Array.isArray(v.days) ? v.days : [], R = Y ? f.filter((B) => B !== W) : [...f, W].sort((B, U) => B - U), I = o.map((B, U) => U === u ? { ...B, days: R } : B);
      F(I);
    }}
                >
                  ${$}
                </button>
              `;
  })}
          </div>
        </div>
      </div>
    </div>
  `;
}
function er(i, e) {
  const t = e.prefix, a = e.capabilities, r = e.health12v, n = Math.round(e.num(`sensor.${t}_car_battery_level`, 85)), s = Math.round(e.num(`sensor.${t}_odometer`, 0)), o = Math.round(e.num(`sensor.${t}_dtc_count`, 0)), c = e.str(`lock.${t}_door_lock`, "locked") === "locked", u = e.windows.fl > 0 || e.windows.fr > 0 || e.windows.rl > 0 || e.windows.rr > 0, v = r.status === "Healthy", d = v ? "var(--v42-emerald)" : r.status === "Watch" ? "var(--v42-amber)" : "var(--v42-danger)", b = v ? `All Good · ${n}% Healthy` : r.status === "Watch" ? `Keeping an Eye on 12V · ${n}%` : `12V Attention Recommended · ${n}%`, h = v ? "Normal background maintenance — no action needed." : `Detected ${r.topups_today} HV top-up cycle(s) today while parked.`;
  return l`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Top-Down Orthographic CAD Perimeter & TPMS Schematic + Quick Actions -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Perimeter &amp; Tires</span>
            <span style="font-size:12px;font-weight:600;color:var(--v42-muted);">
              ${s > 0 ? `${s.toLocaleString()} ${e.distUnit}` : e.liveVehicleName}
            </span>
          </div>
          ${Ia(i, e)}

          <!-- Explicit Perimeter Quick Controls -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:6px;padding-top:8px;border-top:1px solid var(--v42-hairline);">
            <button
              type="button"
              class="v42-chip ${c ? "active-em" : "active-amb"}"
              @click=${() => {
    g(i, "medium"), c ? _e(i, {
      label: `Unlocking ${e.liveVehicleName}…`,
      delayMs: 2e3,
      onExecute: () => void e.callCockpit("safe_action", {
        target_action: "lock.unlock",
        target_entity: `lock.${t}_door_lock`
      })
    }) : (e.callCockpit("safe_action", {
      target_action: "lock.lock",
      target_entity: `lock.${t}_door_lock`
    }), Z(i, `Locking ${e.liveVehicleName}…`, "info"));
  }}
            >
              ${c ? "Unlock Doors" : "Lock Doors"}
            </button>

            ${a.windows ? l`
                  <button
                    type="button"
                    class="v42-chip ${u ? "active-sky" : ""}"
                    @click=${() => {
    g(i, "medium");
    const y = u ? "close" : "vent";
    e.callCockpit("set_windows_action", { target: "all", action: y }), Z(i, y === "close" ? "Closing all windows…" : "Venting all windows…", "info");
  }}
                  >
                    ${u ? "Close Windows" : "Vent Windows"}
                  </button>
                ` : k}

            ${a.charge_port ? l`
                  <button
                    type="button"
                    class="v42-chip ${e.chargePortOpen ? "active-em" : ""}"
                    @click=${() => {
    g(i, "medium");
    const y = e.chargePortOpen ? "close" : "open";
    e.callCockpit("charge_port_action", { action_type: y }), Z(i, y === "open" ? "Opening charge port…" : "Closing charge port…", "info");
  }}
                  >
                    ${e.chargePortOpen ? "Close Port" : "Open Port"}
                  </button>
                ` : k}

            <button
              type="button"
              class="v42-chip"
              @click=${() => {
    g(i, "light"), e.callCockpit("refresh_vehicle", { force: !0 }), Z(i, "Requesting fresh vehicle telemetry…", "info");
  }}
            >
              Force Sync
            </button>
          </div>
        </div>

        <!-- Calm 12V Battery Health Verdict + Collapsible ICCU / Wake Guard Drawer -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">12V Battery &amp; Health</span>
            <span style="font-size:12px;font-weight:700;color:${o > 0 ? "var(--v42-danger)" : "var(--v42-emerald)"};">
              ${e.humanMode ? o > 0 ? `Car Alerts: ${o}` : "Car Alerts: None" : `DTC Codes: ${o}`}
            </span>
          </div>

          <div style="display:flex;align-items:flex-start;gap:10px;padding:12px;border-radius:14px;background:var(--v42-inset);">
            <span style="width:10px;height:10px;border-radius:999px;background:${d};margin-top:4px;flex-shrink:0;"></span>
            <div>
              <div style="font-size:14px;font-weight:700;color:var(--v42-ink);">${b}</div>
              <div style="font-size:12px;color:var(--v42-muted);margin-top:2px;">${h}</div>
            </div>
          </div>

          <details class="v42-drawer" open>
            <summary>
              <span>Technical Details (ICCU &amp; API Wake Guard)</span>
              <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
            </summary>
            <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;font-size:12px;">
              <div style="display:flex;justify-content:space-between;color:var(--v42-ink2);">
                <span>7-Day HV Top-Up Cycles</span>
                <strong>${r.topups_7d} total (${r.topups_today} today)</strong>
              </div>
              <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:52px;padding-top:6px;">
                ${(r.daily_counts || [0, 0, 0, 0, 0, 0, 0]).slice(-7).map((y, _) => {
    const w = Math.min(100, Math.max(14, y * 24)), z = y >= 4 ? "var(--v42-danger)" : y >= 2 ? "var(--v42-amber)" : "var(--v42-emerald)";
    return l`
                    <div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
                      <div style="width:100%;max-width:20px;height:${w}%;border-radius:5px;background:${z};"></div>
                      <span style="font-size:10px;color:var(--v42-muted);">${_ === 6 ? "Now" : `D-${6 - _}`}</span>
                    </div>
                  `;
  })}
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--v42-ink2);padding-top:6px;border-top:1px solid var(--v42-hairline);">
                <span>Kia Connect API Calls Today</span>
                <strong>${e.apiCallsToday}</strong>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;color:var(--v42-ink2);">
                <span>12V-Safe Wake Guard (${Number(e.cockpitMeta.wake_cooldown_sec ?? 180)}s)</span>
                <button
                  type="button"
                  role="switch"
                  class="v42-switch"
                  aria-checked=${String(e.wakeGuardEnabled)}
                  aria-label="Toggle 12V Wake Guard"
                  @click=${() => void e.setEntityValue("switch", "12v_wake_guard", !e.wakeGuardEnabled)}
                ></button>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  `;
}
function tr(i, e) {
  var f;
  const t = e.prefix, a = e.currency, r = e.distUnit, n = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), s = n > 0.3 ? n : 2.8, o = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), c = o ? ((f = e.raw(o)) == null ? void 0 : f.attributes) || {} : {}, u = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), v = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), d = Number(c.week_kwh ?? 0), b = Number(c.year_kwh ?? 0), h = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), y = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), _ = Math.round(e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`)), w = e.sessionHistory, z = u * s, T = e.iceMpg > 0 ? z / e.iceMpg * e.effectiveGasPrice : 0, D = Math.max(0, T - v), x = Math.round(s * 33.7), L = e.batteryKwh * 0.7, p = L * e.electricityRate, C = L * e.dcRate, j = e.lifetimeSolarKwh, H = Math.max(0, e.lifetimeEnergy.home - j), M = e.lifetimeEnergy.dcfc, A = j + H + M, P = A > 0.05, K = P ? Math.round(j / A * 100) : 0, N = P ? Math.round(H / A * 100) : 0, F = P ? Math.max(0, 100 - K - N) : 0, $ = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), W = e.evseEnabled && $ && e.has($) ? $ : `sensor.${t}_ev_charging_power`, Y = {
    type: "history-graph",
    hours_to_show: 6,
    entities: [{ entity: W, name: "Charge Power" }]
  };
  return l`
    <div class="v42-studio">
      <div class="v42-studio-grid">
        <!-- Gas Savings Hero, 10->80% Comparison & 3-Color Charge Mix -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">30-Day Gas Savings</span>
            <span style="font-size:12px;font-weight:700;color:var(--v42-emerald);">≈ ${x} MPGe</span>
          </div>
          <div style="font-size:34px;font-weight:600;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color:var(--v42-emerald);">
            ${a}${Math.round(D)} <span style="font-size:15px;font-weight:500;color:var(--v42-ink2);">saved vs. gas</span>
          </div>
          <div style="font-size:12px;color:var(--v42-muted);">
            Based on ${e.iceMpg} MPG @ ${a}${e.effectiveGasPrice.toFixed(2)}/gal vs. ${a}${v.toFixed(2)} EV electricity
          </div>

          <div class="v42-metric-strip">
            <div>
              <div class="v42-eyebrow">Home 10→80%</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;color:var(--v42-emerald);">${a}${p.toFixed(2)}</div>
            </div>
            <div>
              <div class="v42-eyebrow">Fast 10→80%</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;">${a}${C.toFixed(2)}</div>
            </div>
            <div>
              <div class="v42-eyebrow">Lifetime</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px;">${Math.round(e.lifetimeEnergy.total)} kWh</div>
            </div>
          </div>

          <div style="padding-top:10px;border-top:1px solid var(--v42-hairline);display:flex;flex-direction:column;gap:8px;">
            <span class="v42-eyebrow">Lifetime Charge Mix</span>
            <div class="v42-mix-bar">
              ${K > 0 ? l`<div style="width:${K}%;background:var(--v42-amber);"></div>` : k}
              ${N > 0 ? l`<div style="width:${N}%;background:var(--v42-emerald);"></div>` : k}
              ${F > 0 ? l`<div style="width:${F}%;background:var(--v42-sky);"></div>` : k}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:var(--v42-ink2);">
              <span><strong style="color:var(--v42-amber);">●</strong> Solar ${K}%</span>
              <span><strong style="color:var(--v42-emerald);">●</strong> Home AC ${N}%</span>
              <span><strong style="color:var(--v42-sky);">●</strong> Fast ${F}%</span>
            </div>
          </div>
        </div>

        <!-- Clean Completed Last Session Receipt & Rollups -->
        <div class="v42-panel">
          <div class="v42-panel-hdr">
            <span class="v42-eyebrow">Last Completed Session</span>
            <button
              type="button"
              class="v42-btn-ghost"
              style="padding:4px 10px;font-size:11.5px;"
              @click=${() => {
    e.callCockpit("export_sessions", { format: "csv" }), Z(i, "Requested CSV session export", "info");
  }}
            >
              Export CSV
            </button>
          </div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;font-variant-numeric:tabular-nums;">
            <span style="font-size:28px;font-weight:600;">+${h.toFixed(1)} kWh</span>
            <span style="font-size:16px;font-weight:600;color:var(--v42-emerald);">${a}${y.toFixed(2)}</span>
          </div>
          <div style="font-size:12px;color:var(--v42-muted);">
            Added ~${_} ${r} · Real-world efficiency ${s.toFixed(2)} ${r}/kWh
          </div>

          <div class="v42-metric-strip">
            <div>
              <div class="v42-eyebrow">Week</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${d.toFixed(1)} kWh</div>
            </div>
            <div>
              <div class="v42-eyebrow">Month</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${u.toFixed(1)} kWh</div>
            </div>
            <div>
              <div class="v42-eyebrow">YTD</div>
              <div style="font-size:15px;font-weight:700;margin-top:2px;">${b.toFixed(1)} kWh</div>
            </div>
          </div>

          <!-- Hairline Session History Ledger -->
          <div style="padding-top:10px;border-top:1px solid var(--v42-hairline);">
            <div class="v42-panel-hdr" style="margin-bottom:6px;">
              <span class="v42-eyebrow">Recent Sessions</span>
              <span style="font-size:11.5px;color:var(--v42-muted);">${w.length > 0 ? `Last ${w.length}` : "Auto-logged"}</span>
            </div>
            ${w.length > 0 ? l`
                  <div class="v42-ledger">
                    ${w.slice(0, 6).map((R) => {
    const I = String(R.source || "AC").toUpperCase(), B = I === "DCFC" ? "sky" : I === "EVSE" ? "em" : "", U = Number(R.start_soc), Q = Number(R.end_soc), m = Number.isFinite(U) && Number.isFinite(Q) && Q > 0 ? `${Math.round(U)}% → ${Math.round(Q)}%` : String(R.location || "Completed Session"), E = [
      Number(R.peak_kw || 0) > 0.5 ? `${Number(R.peak_kw).toFixed(1)} kW` : "",
      R.location && m !== R.location ? String(R.location) : "",
      R.ended_at ? dt(R.ended_at) : ""
    ].filter(Boolean);
    return l`
                        <div class="v42-ledger-row">
                          <div style="min-width:0;">
                            <div style="display:flex;align-items:center;gap:6px;">
                              <span class="v42-pill-tag ${B}">${I}</span>
                              <span style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                                ${m}
                              </span>
                            </div>
                            ${E.length > 0 ? l`<div style="font-size:11px;color:var(--v42-muted);margin-top:2px;">${E.join(" · ")}</div>` : k}
                          </div>
                          <div style="text-align:right;flex-shrink:0;font-variant-numeric:tabular-nums;">
                            <div style="font-size:13px;font-weight:700;">+${Number(R.kwh || 0).toFixed(1)} kWh</div>
                            <div style="font-size:11px;color:var(--v42-emerald);">${a}${Number(R.cost || 0).toFixed(2)}</div>
                          </div>
                        </div>
                      `;
  })}
                  </div>
                ` : l`
                  <div style="font-size:12px;color:var(--v42-muted);padding:8px 0;">
                    Completed AC and DC charging sessions appear here automatically.
                  </div>
                `}
          </div>
        </div>

        <!-- 6-Hour Charge Power Curve (Full Width on Tablet) -->
        ${e.has(W) ? l`
              <div class="v42-panel v42-span-2">
                <div class="v42-panel-hdr">
                  <span class="v42-eyebrow">6-Hour Charge Power (kW)</span>
                  <span style="font-size:11.5px;color:var(--v42-sky);font-weight:600;">${e.charging ? "Live" : "History"}</span>
                </div>
                <kia-ha-card-embed
                  frameless
                  style="display:block;min-height:176px;"
                  .hass=${e.hass}
                  .cardConfig=${Y}
                ></kia-ha-card-embed>
              </div>
            ` : k}
      </div>
    </div>
  `;
}
function ir(i, e) {
  var d, b, h, y;
  const t = e.prefix, a = `device_tracker.${t}_location`, r = Number(((b = (d = e.raw(a)) == null ? void 0 : d.attributes) == null ? void 0 : b.latitude) ?? NaN), n = Number(((y = (h = e.raw(a)) == null ? void 0 : h.attributes) == null ? void 0 : y.longitude) ?? NaN), s = Number.isFinite(r) && Number.isFinite(n), o = e.capabilities, c = e.geocodedLocation, v = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: a }]
  };
  return l`
    <div class="v42-studio">
      <div class="v42-panel">
        <div class="v42-panel-hdr">
          <div style="min-width:0;">
            <div class="v42-eyebrow">Vehicle Location</div>
            <div style="font-size:16px;font-weight:700;margin-top:2px;">${c.primaryTitle}</div>
            ${c.subtitle ? l`<div style="font-size:12px;color:var(--v42-muted);margin-top:2px;">${c.subtitle}</div>` : k}
          </div>
          <span style="font-size:12px;color:var(--v42-muted);flex-shrink:0;">${e.parkedDuration || "Parked"}</span>
        </div>

        <kia-ha-card-embed
          style="--kia-embed-radius:16px;"
          .hass=${e.hass}
          .cardConfig=${v}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>

        <!-- Relocated Quick Find Actions (Flash & Horn moved off main cockpit dock) -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;">
          ${s ? l`
                <a
                  href="https://maps.google.com/?q=${r},${n}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="v42-chip active-sky"
                  style="display:flex;align-items:center;justify-content:center;text-decoration:none;"
                >
                  Navigate
                </a>
              ` : k}
          <button
            type="button"
            class="v42-chip"
            @click=${() => {
    g(i, "light"), e.callCockpit("refresh_vehicle", { force: !1 }), Z(i, "Refreshing vehicle GPS…", "info");
  }}
          >
            Refresh GPS
          </button>
          ${o.hazard_lights ? l`
                <button
                  type="button"
                  class="v42-chip"
                  @click=${() => {
    g(i, "medium"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    }), Z(i, "Flashing hazard lights…", "info");
  }}
                >
                  Flash Lights
                </button>
              ` : k}
          ${o.horn_lights ? l`
                <button
                  type="button"
                  class="v42-chip"
                  @click=${() => {
    _e(i, {
      label: "Sounding horn & lights…",
      delayMs: 2e3,
      onExecute: () => void e.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${t}_start_hazard_lights_and_horn`
      })
    });
  }}
                >
                  Horn &amp; Lights
                </button>
              ` : k}
        </div>
      </div>
    </div>
  `;
}
function xe(i, e, t, a, r, n, s, o = "Search by name or entity ID…") {
  const c = Qi(i), u = c.openPicker === e, v = n.find((y) => y.entity_id === r), d = v ? v.name : r || "Not linked — tap to search", b = u ? c.query.trim().toLowerCase() : "", h = u ? n.filter((y) => !b || y.name.toLowerCase().includes(b) || y.entity_id.toLowerCase().includes(b)).slice(0, 12) : [];
  return l`
    <div class="v42-kv-row">
      <div>
        <div class="v42-kv-lbl">${t}</div>
        <div class="v42-kv-sub">${a}</div>
      </div>
      <div class="v42-picker-wrap">
        <div class="v42-picker-bar">
          <button
            type="button"
            class="v42-picker-trigger ${r ? "" : "empty"}"
            aria-expanded=${String(u)}
            @click=${() => {
    c.openPicker = u ? null : e, c.query = "", ge(i);
  }}
          >
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${d}
              ${v && v.name !== r ? l`<span style="color:var(--v42-muted);font-size:11px;"> · ${r}</span>` : k}
            </span>
            <ha-icon
              icon=${u ? "mdi:chevron-up" : "mdi:magnify"}
              style="--mdc-icon-size:16px;opacity:0.7;flex-shrink:0;"
            ></ha-icon>
          </button>
          ${r ? l`
                <button
                  type="button"
                  class="v42-picker-clear"
                  title="Unlink entity"
                  aria-label="Clear ${t}"
                  @click=${() => {
    s(""), u && (c.openPicker = null), ge(i);
  }}
                >
                  ×
                </button>
              ` : k}
        </div>
        ${u ? l`
              <div class="v42-picker-panel">
                <input
                  type="search"
                  class="v42-input"
                  placeholder=${o}
                  .value=${c.query}
                  @input=${(y) => {
    c.query = y.target.value, ge(i);
  }}
                  @keydown=${(y) => {
    y.key === "Enter" && c.query.includes(".") && (s(c.query.trim()), c.openPicker = null, c.query = "", ge(i));
  }}
                />
                <div class="v42-picker-list">
                  ${h.length > 0 ? h.map(
    (y) => l`
                          <button
                            type="button"
                            class="v42-picker-opt ${r === y.entity_id ? "selected" : ""}"
                            @click=${() => {
      g(i, "selection"), s(y.entity_id), c.openPicker = null, c.query = "", ge(i);
    }}
                          >
                            <span style="font-size:12.5px;font-weight:600;">${y.name}</span>
                            <span style="font-size:11px;color:var(--v42-muted);">${y.entity_id}</span>
                          </button>
                        `
  ) : l`
                        <div style="padding:8px;font-size:12px;color:var(--v42-muted);">
                          ${b.includes(".") ? l`
                                <button
                                  type="button"
                                  class="v42-btn-ghost"
                                  style="width:100%;"
                                  @click=${() => {
    s(c.query.trim()), c.openPicker = null, c.query = "", ge(i);
  }}
                                >
                                  Use "${c.query.trim()}"
                                </button>
                              ` : "No matching entities found. Type a full entity_id (e.g. sensor.my_tariff) to bind manually."}
                        </div>
                      `}
                </div>
              </div>
            ` : k}
      </div>
    </div>
  `;
}
function ar(i, e) {
  const t = e.prefix, a = Qi(i), r = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), n = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), s = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), o = e.wakeGuardEnabled, c = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), u = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), v = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), d = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), b = e.dockSlots, h = [
    { id: "lock", label: "Lock / Unlock" },
    { id: "climate", label: "Climate" },
    { id: "port", label: "Charge Port" },
    { id: "charge", label: "Start / Stop Charge" },
    { id: "defrost", label: "Defrost" },
    { id: "location", label: "Find / Map" },
    { id: "custom", label: `Custom (${e.dockCustomLabel})` }
  ], y = e.entitiesForDomains(["cover", "switch", "light", "lock", "button", "script", "scene"]), _ = e.entitiesForDomains(["weather", "sensor"]), w = e.entitiesForDomains(["calendar"]), z = e.entitiesForDomains(["binary_sensor"]), T = e.entitiesForDomains(["sensor"]), D = e.entitiesForDomains(["number"]), x = e.entitiesForDomains(["switch", "button"]), L = (p) => {
    g(i, "selection"), a.tab = p, a.openPicker = null, a.query = "", ge(i);
  };
  return l`
    <div class="v42-studio">
      <!-- 3 Clean Hairline Tabs (matches v4.1 mental model without wall-of-settings overwhelm) -->
      <div class="v42-tabs" role="tablist" aria-label="Settings sections">
        <button
          type="button"
          role="tab"
          aria-selected=${String(a.tab === "appearance")}
          class="v42-tab ${a.tab === "appearance" ? "active" : ""}"
          @click=${() => L("appearance")}
        >
          Appearance &amp; Dock
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${String(a.tab === "vehicle")}
          class="v42-tab ${a.tab === "vehicle" ? "active" : ""}"
          @click=${() => L("vehicle")}
        >
          Vehicle &amp; Rates
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${String(a.tab === "charger")}
          class="v42-tab ${a.tab === "charger" ? "active" : ""}"
          @click=${() => L("charger")}
        >
          Charger &amp; Sensors
        </button>
      </div>

      ${a.tab === "appearance" ? l`
            <div class="v42-studio-grid">
              <!-- Panel 1: Theme, SoC Style, Tablet Layout & Copy -->
              <div class="v42-panel">
                <div class="v42-panel-hdr">
                  <span class="v42-eyebrow">Theme &amp; Layout</span>
                </div>
                <div class="v42-kv-list">
                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">Color Palette</div>
                    <div class="v42-seg-row">
                      ${["Auto", "Dark", "Light"].map(
    (p) => l`
                          <button
                            type="button"
                            class="v42-chip ${e.themeMode === p ? "active-sky" : ""}"
                            @click=${() => {
      g(i, "selection"), e.setEntityValue("select", "theme_mode", p, `input_select.${t}_theme_mode`);
    }}
                          >
                            ${p === "Light" ? "Alabaster Light" : p === "Dark" ? "Carbon Dark" : "Auto"}
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">Battery SoC Bar Style</div>
                    <div class="v42-seg-row">
                      ${[
    { val: "Mint-Emerald", lbl: "Mint-Emerald" },
    { val: "Minimalist", lbl: "Minimalist" },
    { val: "Classic EV", lbl: "Classic EV" }
  ].map(
    (p) => l`
                          <button
                            type="button"
                            class="v42-chip ${e.socBarStyle === p.val ? "active-em" : ""}"
                            @click=${() => {
      g(i, "selection"), e.callCockpit("update_config", { soc_bar_style: p.val });
    }}
                          >
                            ${p.lbl}
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">Tablet / Wide Screen Layout</div>
                    <div class="v42-seg-row cols-2">
                      ${[
    { val: "Auto", lbl: "Auto" },
    { val: "2-Col Split", lbl: "2-Col Split" },
    { val: "Hero Focus", lbl: "Hero Focus" },
    { val: "3-Col Wide", lbl: "3-Col Wide" }
  ].map(
    (p) => l`
                          <button
                            type="button"
                            class="v42-chip ${e.tabletLayout === p.val ? "active-sky" : ""}"
                            @click=${() => {
      g(i, "selection"), e.setEntityValue("select", "tablet_layout", p.val), e.callCockpit("update_config", { tablet_layout: p.val });
    }}
                          >
                            ${p.lbl}
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <div class="v42-kv-row inline">
                    <div>
                      <div class="v42-kv-lbl">Plain-English "Human Mode"</div>
                      <div class="v42-kv-sub">Friendly wording by default (off shows EVSE/DCFC/DTC engineering terms)</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      class="v42-switch"
                      aria-checked=${String(e.humanMode)}
                      aria-label="Toggle Human Mode"
                      @click=${() => void e.callCockpit("update_config", { human_mode: !e.humanMode })}
                    ></button>
                  </div>

                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">Currency Symbol</div>
                    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                      ${["$", "€", "£", "kr", "CAD"].map(
    (p) => l`
                          <button
                            type="button"
                            class="v42-chip ${e.currency === p ? "active-em" : ""}"
                            @click=${() => void e.setEntityValue("select", "currency_symbol", p, `input_select.${t}_currency`)}
                          >
                            ${p}
                          </button>
                        `
  )}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Panel 2: Customizable 4-Slot Dock & Advanced Hero Calibration -->
              <div class="v42-panel">
                <div class="v42-panel-hdr">
                  <span class="v42-eyebrow">Quick Dock &amp; Indicators</span>
                </div>
                <div class="v42-kv-list">
                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">4-Slot Primary Dock</div>
                    <div class="v42-kv-sub">Choose the 4 one-tap actions pinned beneath your Hero status</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;">
                      ${[0, 1, 2, 3].map(
    (p) => l`
                          <select
                            class="v42-select"
                            aria-label="Dock Slot ${p + 1}"
                            .value=${b[p] || "location"}
                            @change=${(C) => {
      const j = [...b];
      j[p] = C.target.value, e.callCockpit("update_config", { dock_slots: j });
    }}
                          >
                            ${h.map(
      (C) => l`
                                <option value=${C.id} ?selected=${b[p] === C.id}>
                                  Slot ${p + 1}: ${C.label}
                                </option>
                              `
    )}
                          </select>
                        `
  )}
                    </div>
                  </div>

                  ${xe(
    i,
    "dock_custom_entity",
    "Custom Dock Entity (e.g. Garage Door)",
    "Triggers with a 2-second Undo safety strip when assigned to a dock slot",
    e.dockCustomEntity,
    y,
    (p) => void e.callCockpit("update_config", { dock_custom_entity: p }),
    "Search garage door, switch, lock, script…"
  )}

                  ${e.dockCustomEntity ? l`
                        <div class="v42-kv-row">
                          <div class="v42-kv-lbl">Custom Dock Button Label</div>
                          <input
                            type="text"
                            class="v42-input"
                            .value=${e.dockCustomLabel}
                            @change=${(p) => void e.callCockpit("update_config", {
    dock_custom_label: p.target.value.trim() || "Garage"
  })}
                          />
                        </div>
                      ` : k}

                  <div class="v42-kv-row">
                    <div class="v42-kv-lbl">Open Closure Alert Style</div>
                    <div class="v42-seg-row">
                      ${["Silhouette Pins", "Universal Pills", "Both"].map(
    (p) => l`
                          <button
                            type="button"
                            class="v42-chip ${u === p ? "active-sky" : ""}"
                            @click=${() => void e.setEntityValue("select", "closure_indicator_style", p, `input_select.${t}_closure_style`)}
                          >
                            ${p === "Silhouette Pins" ? "Pins" : p === "Universal Pills" ? "Pills" : "Both"}
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <details class="v42-drawer">
                    <summary>
                      <span>Advanced (Charge Port Coordinates &amp; v4.1 Visuals)</span>
                      <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
                    </summary>
                    <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;">
                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                          <div class="v42-kv-sub">Charge Port X (%)</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="5"
                            max="95"
                            step="0.4"
                            .value=${String(e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`))}
                            @change=${(p) => void e.setEntityValue(
    "number",
    "charge_port_x_offset",
    Number(p.target.value),
    `input_number.${t}_port_x`
  )}
                          />
                        </div>
                        <div>
                          <div class="v42-kv-sub">Charge Port Y (%)</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="10"
                            max="90"
                            step="0.4"
                            .value=${String(e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`))}
                            @change=${(p) => void e.setEntityValue(
    "number",
    "charge_port_y_offset",
    Number(p.target.value),
    `input_number.${t}_port_y`
  )}
                          />
                        </div>
                      </div>
                      <div class="v42-seg-row cols-2">
                        <button
                          type="button"
                          class="v42-chip ${v === "Left" ? "active-sky" : ""}"
                          @click=${() => void e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`)}
                        >
                          Port Side: Left
                        </button>
                        <button
                          type="button"
                          class="v42-chip ${v === "Right" ? "active-sky" : ""}"
                          @click=${() => void e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`)}
                        >
                          Port Side: Right
                        </button>
                      </div>
                      <div class="v42-kv-row inline" style="padding:4px 0;">
                        <div class="v42-kv-sub">Show Crosshair Calibration (v4.1 Classic)</div>
                        <button
                          type="button"
                          role="switch"
                          class="v42-switch"
                          aria-checked=${String(d)}
                          @click=${() => void e.setEntityValue("switch", "calibrate_charge_port_crosshair", !d, `input_boolean.${t}_calibrate_port`)}
                        ></button>
                      </div>
                      <div>
                        <div class="v42-kv-sub" style="margin-bottom:4px;">v4.1 Classic Charge Visual</div>
                        <div class="v42-seg-row">
                          ${["Wallbox", "Halo", "Minimal"].map(
    (p) => l`
                              <button
                                type="button"
                                class="v42-chip ${c === p ? "active-em" : ""}"
                                @click=${() => void e.setEntityValue("select", "charge_animation_style", p, `input_select.${t}_charge_anim_style`)}
                              >
                                ${p}
                              </button>
                            `
  )}
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          ` : a.tab === "vehicle" ? l`
              <div class="v42-studio-grid">
                <!-- Panel 1: Vehicle Identity, Model Presets & Hero Photo -->
                <div class="v42-panel">
                  <div class="v42-panel-hdr">
                    <span class="v42-eyebrow">Vehicle Identity &amp; Pack</span>
                  </div>
                  <div class="v42-kv-list">
                    <div class="v42-kv-row">
                      <div class="v42-kv-lbl">Kia Model Preset</div>
                      <div class="v42-seg-row cols-2">
                        ${[
    { id: "ev9", lbl: "EV9 LR (99.8 kWh)", kwh: 99.8 },
    { id: "ev9_std", lbl: "EV9 Std (76.1 kWh)", kwh: 76.1 },
    { id: "ev6", lbl: "EV6 (77.4 kWh)", kwh: 77.4 },
    { id: "niro_ev", lbl: "Niro EV (64.8 kWh)", kwh: 64.8 }
  ].map(
    (p) => l`
                            <button
                              type="button"
                              class="v42-chip ${Math.abs(e.batteryKwh - p.kwh) < 0.6 ? "active-em" : ""}"
                              @click=${() => {
      p.id === "ev9_std" ? e.callCockpit("update_config", { vehicle_name: "EV9", battery_kwh: 76.1 }) : e.callCockpit("apply_model_preset", { model: p.id });
    }}
                            >
                              ${p.lbl}
                            </button>
                          `
  )}
                      </div>
                    </div>

                    <div class="v42-kv-row">
                      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:8px;">
                        <div>
                          <div class="v42-kv-lbl" style="margin-bottom:4px;">Display Name</div>
                          <input
                            type="text"
                            class="v42-input"
                            .value=${e.liveVehicleName}
                            @change=${(p) => {
    const C = p.target.value.trim();
    C && e.callCockpit("update_config", { vehicle_name: C });
  }}
                          />
                        </div>
                        <div>
                          <div class="v42-kv-lbl" style="margin-bottom:4px;">Battery Pack (kWh)</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="20"
                            max="250"
                            step="0.1"
                            .value=${String(e.batteryKwh)}
                            @change=${(p) => {
    const C = Number(p.target.value);
    Number.isFinite(C) && C > 10 && e.callCockpit("update_config", { battery_kwh: C });
  }}
                          />
                        </div>
                      </div>
                    </div>

                    <div class="v42-kv-row">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div class="v42-kv-lbl">Custom Hero Image URL</div>
                        ${e.heroImage !== fe ? l`
                              <button
                                type="button"
                                style="font-size:11.5px;font-weight:600;color:var(--v42-sky);cursor:pointer;"
                                @click=${() => void e.callCockpit("update_config", { hero_image: fe })}
                              >
                                Reset Default
                              </button>
                            ` : k}
                      </div>
                      <input
                        type="text"
                        class="v42-input"
                        placeholder="/local/my-ev9.png"
                        .value=${e.heroImage}
                        @change=${(p) => {
    const C = p.target.value.trim();
    C && e.callCockpit("update_config", { hero_image: C });
  }}
                      />
                    </div>

                    <div class="v42-kv-row">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div class="v42-kv-lbl">Home Breaker / Charger Power</div>
                        <div class="v42-stepper">
                          <button
                            type="button"
                            class="v42-step-btn"
                            aria-label="Decrease charger power"
                            @click=${() => {
    const p = Math.max(1.4, Number((r - 0.5).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", p, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            −
                          </button>
                          <span class="v42-step-val">${r.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="v42-step-btn"
                            aria-label="Increase charger power"
                            @click=${() => {
    const p = Math.min(22, Number((r + 0.5).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", p, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div class="v42-seg-row cols-2" style="margin-top:4px;">
                        ${[
    { lbl: "Wall Plug · 1.4 kW", kw: 1.4 },
    { lbl: "30A Breaker · 5.7 kW", kw: 5.7 },
    { lbl: "40A Breaker · 9.6 kW", kw: 9.6 },
    { lbl: "50–60A · 11.5 kW", kw: 11.5 }
  ].map(
    (p) => l`
                            <button
                              type="button"
                              class="v42-chip ${Math.abs(r - p.kw) < 0.3 ? "active-sky" : ""}"
                              @click=${() => void e.setEntityValue("number", "home_charge_rate", p.kw, `input_number.${t}_home_charge_kw`)}
                            >
                              ${p.lbl}
                            </button>
                          `
  )}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Panel 2: Electricity Rates, Gas Savings Baseline & 12V Alerts -->
                <div class="v42-panel">
                  <div class="v42-panel-hdr">
                    <span class="v42-eyebrow">Rates, Gas Savings &amp; Alerts</span>
                  </div>
                  <div class="v42-kv-list">
                    <div class="v42-kv-row">
                      <div class="v42-kv-lbl">Electricity Rates (${e.currency}/kWh)</div>
                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                          <div class="v42-kv-sub">Home AC Rate</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="0"
                            max="3"
                            step="0.01"
                            .value=${String(e.electricityRate)}
                            @change=${(p) => {
    const C = Number(p.target.value);
    Number.isFinite(C) && e.callCockpit("update_config", { electricity_rate: C });
  }}
                          />
                        </div>
                        <div>
                          <div class="v42-kv-sub">DC Fast Rate</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="0"
                            max="5"
                            step="0.01"
                            .value=${String(e.dcRate)}
                            @change=${(p) => {
    const C = Number(p.target.value);
    Number.isFinite(C) && e.callCockpit("update_config", { dc_rate: C });
  }}
                          />
                        </div>
                      </div>
                    </div>

                    <div class="v42-kv-row">
                      <div class="v42-kv-lbl">Gas-vs-EV Savings Baseline</div>
                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                          <div class="v42-kv-sub">Comparison MPG</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="8"
                            max="80"
                            step="1"
                            .value=${String(e.iceMpg)}
                            @change=${(p) => void e.callCockpit("update_config", { ice_mpg: Number(p.target.value) })}
                          />
                        </div>
                        <div>
                          <div class="v42-kv-sub">Gas Price (${e.currency}/gal)</div>
                          <input
                            type="number"
                            class="v42-input"
                            min="0.5"
                            max="15"
                            step="0.05"
                            .value=${String(e.gasPrice)}
                            @change=${(p) => void e.callCockpit("update_config", { gas_price: Number(p.target.value) })}
                          />
                        </div>
                      </div>
                    </div>

                    <div class="v42-kv-row inline">
                      <div>
                        <div class="v42-kv-lbl">Cockpit Notifications &amp; Alerts</div>
                        <div class="v42-kv-sub">Low 12V, charge complete, and open-door alerts</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        class="v42-switch"
                        aria-checked=${String(s)}
                        aria-label="Toggle Alerts"
                        @click=${() => void e.setEntityValue("switch", "alerts", !s, `input_boolean.${t}_notifications`)}
                      ></button>
                    </div>

                    <div class="v42-kv-row inline">
                      <div>
                        <div class="v42-kv-lbl">12V-Safe Wake Guard</div>
                        <div class="v42-kv-sub">Rate-limits cloud wakes to protect the 12V battery</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        class="v42-switch"
                        aria-checked=${String(o)}
                        aria-label="Toggle 12V Wake Guard"
                        @click=${() => void e.setEntityValue("switch", "12v_wake_guard", !o)}
                      ></button>
                    </div>

                    <div class="v42-kv-row">
                      <div style="display:flex;align-items:center;justify-content:space-between;">
                        <div class="v42-kv-lbl">Low 12V Warning Threshold</div>
                        <span style="font-size:13px;font-weight:700;color:var(--v42-amber);">${n}%</span>
                      </div>
                      <div class="v42-seg-row cols-4">
                        ${[50, 60, 70, 75].map(
    (p) => l`
                            <button
                              type="button"
                              class="v42-chip ${n === p ? "active-amb" : ""}"
                              @click=${() => void e.setEntityValue("number", "low_12v_warning_threshold", p, `input_number.${t}_low_12v`)}
                            >
                              ${p}%
                            </button>
                          `
  )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ` : l`
              <div class="v42-studio-grid">
                <!-- Panel 1: Smart Home Charger (EVSE) Integration -->
                <div class="v42-panel">
                  <div class="v42-panel-hdr">
                    <span class="v42-eyebrow">Home Charger (EVSE)</span>
                    <button
                      type="button"
                      class="v42-btn-ghost"
                      style="padding:4px 10px;font-size:11.5px;"
                      @click=${() => {
    e.callCockpit("auto_detect_evse"), Z(i, "Scanning Home Assistant for smart EVSE…", "info");
  }}
                    >
                      Auto-Detect
                    </button>
                  </div>

                  <div class="v42-kv-list">
                    <div class="v42-kv-row inline">
                      <div>
                        <div class="v42-kv-lbl">Enable Home Charger Integration</div>
                        <div class="v42-kv-sub">Live kW, session energy, and zero-wake amp control</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        class="v42-switch"
                        aria-checked=${String(e.evseEnabled)}
                        aria-label="Enable EVSE"
                        @click=${() => void e.callCockpit("update_config", { evse_enabled: !e.evseEnabled })}
                      ></button>
                    </div>

                    ${e.evseEnabled ? l`
                          <div class="v42-kv-row">
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                              <div>
                                <div class="v42-kv-sub" style="margin-bottom:4px;">Charger Brand Preset</div>
                                <select
                                  class="v42-select"
                                  .value=${e.evsePreset}
                                  @change=${(p) => void e.callCockpit("update_config", {
    evse_preset: p.target.value
  })}
                                >
                                  ${[
    { id: "chargepoint", lbl: "ChargePoint" },
    { id: "wallbox", lbl: "Wallbox" },
    { id: "tesla", lbl: "Tesla Wall Connector" },
    { id: "ocpp", lbl: "OCPP" },
    { id: "openevse", lbl: "OpenEVSE" },
    { id: "emporia", lbl: "Emporia" },
    { id: "easee", lbl: "Easee" },
    { id: "zaptec", lbl: "Zaptec" },
    { id: "custom", lbl: "Custom" }
  ].map(
    (p) => l`<option value=${p.id} ?selected=${e.evsePreset === p.id}>${p.lbl}</option>`
  )}
                                </select>
                              </div>
                              <div>
                                <div class="v42-kv-sub" style="margin-bottom:4px;">Entity Prefix</div>
                                <input
                                  type="text"
                                  class="v42-input"
                                  placeholder="e.g. home_charger"
                                  .value=${e.evsePrefix}
                                  @change=${(p) => void e.callCockpit("update_config", {
    evse_prefix: p.target.value.trim().toLowerCase()
  })}
                                />
                              </div>
                            </div>
                          </div>

                          <div class="v42-kv-row">
                            <div class="v42-kv-lbl">Charger Display Name</div>
                            <input
                              type="text"
                              class="v42-input"
                              placeholder="e.g. Garage Wallbox"
                              .value=${e.evseName}
                              @change=${(p) => {
    const C = p.target.value.trim();
    C && e.callCockpit("update_config", { evse_name: C });
  }}
                            />
                          </div>
                        ` : k}

                    ${xe(
    i,
    "evse_amp_entity",
    "Local Charger Amps (Zero-Wake)",
    "Enables instant 6A–48A speed rail in Charging Studio without waking the car",
    e.evseCustomEntities.amp,
    D,
    (p) => void e.callCockpit("update_config", { evse_amp_entity: p }),
    "Search number.* charger amp entity…"
  )}

                    ${e.evseEnabled ? l`
                          <details class="v42-drawer">
                            <summary>
                              <span>Custom EVSE Entity Overrides (Power, Energy, Control)</span>
                              <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
                            </summary>
                            <div class="v42-kv-list" style="margin-top:8px;">
                              ${xe(
    i,
    "evse_power_entity",
    "Live Power Sensor (kW/W)",
    "Optional override for charger live power",
    e.evseCustomEntities.power,
    T,
    (p) => void e.callCockpit("update_config", { evse_power_entity: p })
  )}
                              ${xe(
    i,
    "evse_energy_entity",
    "Session Energy Sensor (kWh)",
    "Optional override for wallbox session kWh",
    e.evseCustomEntities.energy,
    T,
    (p) => void e.callCockpit("update_config", { evse_energy_entity: p })
  )}
                              ${xe(
    i,
    "evse_status_entity",
    "Charger Status Sensor",
    "Optional override for wallbox state",
    e.evseCustomEntities.status,
    T,
    (p) => void e.callCockpit("update_config", { evse_status_entity: p })
  )}
                              ${xe(
    i,
    "evse_cost_entity",
    "Session Cost Sensor",
    "Optional override for utility session cost",
    e.evseCustomEntities.cost,
    T,
    (p) => void e.callCockpit("update_config", { evse_cost_entity: p })
  )}
                              ${xe(
    i,
    "evse_control_entity",
    "Charger Start/Stop Switch",
    "Optional local wallbox pause/resume switch",
    e.evseCustomEntities.control,
    x,
    (p) => void e.callCockpit("update_config", { evse_control_entity: p })
  )}
                            </div>
                          </details>
                        ` : k}
                  </div>
                </div>

                <!-- Panel 2: Smart Home Automation Sensors (All Searchable!) -->
                <div class="v42-panel">
                  <div class="v42-panel-hdr">
                    <span class="v42-eyebrow">Automation &amp; Rate Sensors</span>
                  </div>
                  <div class="v42-kv-list">
                    ${xe(
    i,
    "tariff_entity",
    "Dynamic Electricity Tariff Sensor",
    "Auto-pauses charging when utility price exceeds your threshold",
    e.smartCharge.tariffEntity,
    T,
    (p) => void e.callCockpit("update_config", { tariff_entity: p }),
    "Search tariff, electricity price, Nordpool, Amber…"
  )}

                    ${xe(
    i,
    "solar_surplus_entity",
    "Solar Surplus / Grid Export Sensor",
    "Feeds Solar Surplus smart charging automatically",
    e.smartCharge.solarEntity,
    T,
    (p) => void e.callCockpit("update_config", { solar_surplus_entity: p }),
    "Search solar export, surplus, inverter…"
  )}

                    ${xe(
    i,
    "weather_entity",
    "Outdoor Weather",
    "Auto-picks Winter or Summer cabin presets for morning departures",
    e.weatherEntity,
    _,
    (p) => void e.callCockpit("update_config", { weather_entity: p }),
    "Search weather.home or outdoor temp…"
  )}

                    ${xe(
    i,
    "workday_entity",
    "Workday / Holiday Sensor",
    "Automatically skips weekday commute prep on public holidays",
    e.workdayEntity,
    z,
    (p) => void e.callCockpit("update_config", { workday_entity: p }),
    "Search binary_sensor.workday…"
  )}

                    ${xe(
    i,
    "calendar_entity",
    "Departure Calendar",
    "Reads early-morning events for calendar-aware readiness",
    e.calendarEntity,
    w,
    (p) => void e.callCockpit("update_config", { calendar_entity: p }),
    "Search calendar…"
  )}
                  </div>
                </div>
              </div>
            `}
    </div>
  `;
}
const rr = Ee`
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
`, Fi = /* @__PURE__ */ new WeakMap();
function nr(i, e) {
  const t = e.prefix, a = e.hvacOn, r = Math.round($e(i, `temp:${t}`, e.targetTemp)), n = e.currentCabinTemp, s = e.outdoorTemp, o = e.pendingAction, c = e.hybridInstalled, u = e.hybridAvailable, v = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), d = Fi.get(i) || "controls", b = (f) => {
    var R;
    g(i, "light"), Fi.set(i, f), (R = i.requestUpdate) == null || R.call(i);
  }, h = (f) => {
    g(i, "light");
    const R = e.isFahrenheit ? 62 : 17, I = e.isFahrenheit ? 82 : 27, B = Math.max(R, Math.min(I, r + f));
    me(i, `temp:${t}`, B), e.callCockpit("step_target_temp", { delta: f });
  }, y = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], _ = `select.${t}_steering_wheel_heat_with_climate`, w = e.str(_, "Off"), z = `switch.${t}_front_defrost_with_climate`, T = `switch.${t}_rear_defrost_with_climate`, D = e.isOn(z), x = e.isOn(T), L = (f) => f !== "Off" && f !== "", p = y.filter((f) => L(e.str(f.sel, "Off"))).length + (L(w) ? 1 : 0) + (D ? 1 : 0) + (x ? 1 : 0), C = Ae(
    i,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "winter" }), Z(i, "Saved Winter comfort preset", "success");
    }
  ), j = Ae(
    i,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "summer" }), Z(i, "Saved Summer comfort preset", "success");
    }
  ), H = e.cockpitMeta, M = (f, R) => {
    const I = { ...R, ...f && typeof f == "object" ? f : {} }, B = Number(I.t), U = !Number.isFinite(B) || !e.isFahrenheit && B > 45 || e.isFahrenheit && B < 45 ? R.t : Math.round(B);
    return r === U && e.str(y[0].sel, "Off") === String(I.d) && e.str(y[1].sel, "Off") === String(I.p) && e.str(y[2].sel, "Off") === String(I.lr) && e.str(y[3].sel, "Off") === String(I.rr) && w === String(I.w) && (D ? 1 : 0) === Number(I.fd) && (x ? 1 : 0) === Number(I.rd);
  }, A = M(H.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), P = M(H.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), K = a ? Number.isFinite(n) ? `HVAC Active · Cabin ${Math.round(n)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(n) ? `Standby · Cabin ${Math.round(n)}${e.tempUnit}` : "Target Setpoint", N = v ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : u ? a ? { cls: "emerald", text: p > 0 ? `ACTIVE · ${p} ARMED` : "CLIMATE ACTIVE" } : p > 0 ? { cls: "orange", text: `${p} ARMED` } : { cls: "sky", text: "HYBRID READY" } : { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }, F = l`
    <div class="kia-grid-3" style="gap:8px;">
      <button
        type="button"
        class="kia-btn aux-tile ${L(w) ? "active-orange" : ""}"
        aria-pressed=${L(w)}
        @click=${() => {
    g(i, "light"), e.callCockpit("cycle_steering_heat");
  }}
      >
        <ha-icon
          icon="mdi:steering"
          style="--mdc-icon-size:18px;color:${L(w) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Wheel</span>
        <span class="aux-st" style="color:${L(w) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
          ${L(w) ? w.toUpperCase() : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${D ? "active-sky" : ""}"
        aria-pressed=${D}
        @click=${() => {
    g(i, "light"), e.hass.callService("switch", D ? "turn_off" : "turn_on", { entity_id: z });
  }}
      >
        <ha-icon
          icon="mdi:car-defrost-front"
          style="--mdc-icon-size:18px;color:${D ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Front</span>
        <span class="aux-st" style="color:${D ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
          ${D ? "ON" : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${x ? "active-amber" : ""}"
        aria-pressed=${x}
        @click=${() => {
    g(i, "light"), e.hass.callService("switch", x ? "turn_off" : "turn_on", { entity_id: T });
  }}
      >
        <ha-icon
          icon="mdi:car-defrost-rear"
          style="--mdc-icon-size:18px;color:${x ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Rear+Mir</span>
        <span class="aux-st" style="color:${x ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
          ${x ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  `, $ = [];
  if ((e.has(`switch.${t}_climate`) || e.has(`binary_sensor.${t}_hvac`)) && $.push({
    lbl: "Cabin HVAC",
    val: a ? "ON" : "OFF",
    icon: "mdi:fan",
    col: a ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
    active: a
  }), e.has(`binary_sensor.${t}_air_conditioner`)) {
    const f = e.isOn(`binary_sensor.${t}_air_conditioner`);
    $.push({
      lbl: "A/C Comp.",
      val: f ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: f ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: f
    });
  }
  if (e.has(`binary_sensor.${t}_ev_battery_precondition`)) {
    const f = e.isOn(`binary_sensor.${t}_ev_battery_precondition`);
    $.push({
      lbl: "Battery Precond",
      val: f ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: f ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: f
    });
  }
  if (e.has(`binary_sensor.${t}_defrost`) || e.has(`binary_sensor.${t}_defroster`)) {
    const f = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`);
    $.push({
      lbl: "Front Defrost",
      val: f ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: f ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: f
    });
  }
  if (e.has(`binary_sensor.${t}_back_window_heater`) || e.has(`binary_sensor.${t}_rear_window_heater`)) {
    const f = e.isOn(`binary_sensor.${t}_back_window_heater`) || e.isOn(`binary_sensor.${t}_rear_window_heater`);
    $.push({
      lbl: "Rear Defrost",
      val: f ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: f ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: f
    });
  }
  if (e.has(`binary_sensor.${t}_side_mirror_heater`)) {
    const f = e.isOn(`binary_sensor.${t}_side_mirror_heater`);
    $.push({
      lbl: "Side Mirrors",
      val: f ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: f ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: f
    });
  }
  if (e.has(`binary_sensor.${t}_steering_wheel_heater`) || e.has(`binary_sensor.${t}_steering_wheel_heater_2`)) {
    const f = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
    $.push({
      lbl: "Wheel Heater",
      val: f ? "ON" : "OFF",
      icon: "mdi:steering",
      col: f ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: f
    });
  }
  const W = y.filter((f) => e.has(f.live));
  if (W.length > 0) {
    const f = W.map((I) => e.str(I.live, "Off")).filter(L), R = f.some((I) => I.includes("Heat"));
    $.push({
      lbl: "Seat Climate",
      val: f.length > 0 ? `${f.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col: f.length > 0 ? R ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: f.length > 0
    });
  }
  const Y = $.filter((f) => f.active).length;
  return l`
    <div class="kia-studio">
      <!-- 2-Tab Switcher on Phone (hidden on >= 840px tablet where both columns show side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Climate sections"
        @keydown=${Ft}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${d === "controls" ? "active" : ""}"
          role="tab"
          aria-selected=${d === "controls"}
          @click=${() => b("controls")}
        >
          Controls
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${d === "telemetry" ? "active" : ""}"
          role="tab"
          aria-selected=${d === "telemetry"}
          @click=${() => b("telemetry")}
        >
          Telemetry
          ${Y > 0 ? l`<span class="kia-tab-count">${Y}</span>` : k}
        </button>
      </div>

      <!-- Column 1: Cabin Temperature & Seats / Presets Controls -->
      <div class="kia-studio-col kia-tablet-reveal ${d !== "controls" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card temp-bar">
          <div style="min-width:0;line-height:1.2;">
            <div class="kia-eyebrow">CABIN TEMPERATURE</div>
            <div
              style="font-size:11.5px;font-weight:600;margin-top:3px;color:${a ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${K}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn temp-step-circle"
            aria-label="Decrease cabin temperature"
            @click=${() => h(-1)}
          >
            <ha-icon icon="mdi:minus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
          <div class="temp-readout">
            ${r}<span style="font-size:13px;font-weight:700;color:var(--kia-text-secondary)">${e.tempUnit}</span>
          </div>
          <button
            type="button"
            class="kia-btn temp-step-circle"
            aria-label="Increase cabin temperature"
            @click=${() => h(1)}
          >
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
        </section>

        <!-- Hybrid Cabin Seats & Comfort Presets -->
        ${c ? l`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">CABIN SEATS &amp; PRESETS</span>
                  <span class="kia-badge ${N.cls}">${N.text}</span>
                </div>

                <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
                <div class="kia-grid-4" style="gap:7px;">
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${v || A ? "active-orange" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${C.onClick}
                    @pointerdown=${C.onPointerDown}
                    @pointermove=${C.onPointerMove}
                    @pointerup=${C.onPointerUp}
                    @pointercancel=${C.onPointerCancel}
                    @contextmenu=${C.onContextMenu}
                  >
                    <ha-icon
                      icon=${v ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-orange)"
                    ></ha-icon>
                    Winter
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${v || P ? "active-sky" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${j.onClick}
                    @pointerdown=${j.onPointerDown}
                    @pointermove=${j.onPointerMove}
                    @pointerup=${j.onPointerUp}
                    @pointercancel=${j.onPointerCancel}
                    @contextmenu=${j.onContextMenu}
                  >
                    <ha-icon
                      icon=${v ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"
                    ></ha-icon>
                    Summer
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${v ? "active-amber" : ""}"
                    aria-pressed=${v}
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
    g(i, "light"), e.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !v,
      `input_boolean.${t}_preset_save_mode`
    );
  }}
                  >
                    <ha-icon
                      icon=${v ? "mdi:close" : "mdi:content-save-edit-outline"}
                      style="--mdc-icon-size:14px;color:${v ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                    ></ha-icon>
                    ${v ? "Cancel" : "Save"}
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
    g(i, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                  >
                    <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:14px"></ha-icon>
                    Clear
                  </button>
                </div>

                <!-- 2x2 Seat Grid -->
                <div class="kia-grid-2" style="gap:9px;">
                  ${y.map((f) => {
    const R = e.str(f.sel, "Off"), I = e.str(f.live, "Off"), B = L(I), U = R.includes("Heat"), Q = R.includes("Cool"), m = R.startsWith("High") ? 3 : R.startsWith("Medium") ? 2 : R.startsWith("Low") ? 1 : 0, E = m === 0 ? "OFF" : `${m === 3 ? "HI" : m === 2 ? "MED" : "LO"} ${U ? "HEAT" : "COOL"}`, oe = U ? "var(--kia-accent-orange)" : Q ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return l`
                      <div class="seat-box ${U ? "heat" : Q ? "cool" : ""}">
                        <button
                          type="button"
                          class="kia-btn seat-top-btn"
                          title="Tap to turn ${f.name} off"
                          @click=${() => {
      g(i, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: f.sel, mode: "off" });
    }}
                        >
                          <div>
                            <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;">
                              ${B ? l`<span style="width:5.5px;height:5.5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : k}
                              ${f.name}
                            </div>
                            <div class="seat-bars">
                              ${[1, 2, 3].map(
      (ce) => l`<span class="seat-bar" style="background:${ce <= m ? oe : "var(--kia-border)"}"></span>`
    )}
                            </div>
                          </div>
                          <span style="font-size:10px;font-weight:800;color:${oe};white-space:nowrap;">${E}</span>
                        </button>

                        <div class="kia-grid-2" style="gap:6px;">
                          <button
                            type="button"
                            class="kia-btn seat-act ${Q ? "active-sky" : ""}"
                            aria-pressed=${Q}
                            @click=${() => {
      g(i, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: f.sel, mode: "cool" });
    }}
                          >
                            <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:14px;color:${Q ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Cool
                          </button>
                          <button
                            type="button"
                            class="kia-btn seat-act ${U ? "active-orange" : ""}"
                            aria-pressed=${U}
                            @click=${() => {
      g(i, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: f.sel, mode: "heat" });
    }}
                          >
                            <ha-icon icon="mdi:fire" style="--mdc-icon-size:14px;color:${U ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Heat
                          </button>
                        </div>
                      </div>
                    `;
  })}
                </div>

                <!-- Phone-only inline Aux Comfort row (moved to Col 2 on tablet for balanced 50/50 split) -->
                <div class="kia-phone-only">${F}</div>

                <!-- Start / Apply & Stop CTA Row -->
                <div class="cta-row">
                  <button
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
    g(i, "medium"), e.callCockpit("hybrid_climate_start"), Z(i, `Applying ${r}${e.tempUnit} cabin climate…`, "info");
  }}
                  >
                    <ha-icon
                      icon=${o.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                    ${o.startsWith("Starting Climate") ? o : a ? p > 0 ? `Apply ${r}${e.tempUnit} · ${p} Preset${p === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : p > 0 ? `Start ${r}${e.tempUnit} · ${p} Preset${p === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                  </button>

                  <button
                    type="button"
                    class="kia-btn cta-stop ${a || o.startsWith("Stopping Climate") ? "active" : ""}"
                    @click=${() => {
    g(i, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                  >
                    <ha-icon
                      icon=${o.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                    ${o.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                  </button>
                </div>
              </section>
            ` : l`
              <section class="kia-card">
                <div class="cta-row">
                  <button
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
    g(i, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                  >
                    <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:18px"></ha-icon>
                    Start Cabin ${r}${e.tempUnit}
                  </button>
                  <button
                    type="button"
                    class="kia-btn cta-stop ${a ? "active" : ""}"
                    @click=${() => {
    g(i, "medium"), e.callCockpit("hybrid_climate_stop");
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
      <div class="kia-studio-col kia-tablet-reveal ${d !== "telemetry" ? "kia-tab-panel-hidden" : ""}">
        ${c ? l`
              <section class="kia-card kia-tablet-only">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">WHEEL &amp; DEFROST PRESETS</span>
                  <span class="kia-badge ${D || x || L(w) ? "orange" : ""}">
                    ${D || x || L(w) ? "ARMED" : "STANDBY"}
                  </span>
                </div>
                ${F}
              </section>
            ` : k}

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">AMBIENT CONDITIONS</span>
            <span class="kia-badge ${a ? "emerald" : ""}">${a ? "RUNNING" : "STANDBY"}</span>
          </div>
          <div class="kia-grid-2" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">CABIN</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(n) ? `${Math.round(n)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Interior Sensor</div>
            </div>
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">OUTSIDE</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(s) ? `${Math.round(s)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Weather Ambient</div>
            </div>
          </div>
        </section>

        ${$.length > 0 ? l`
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                  <span class="kia-badge ${Y > 0 ? "emerald" : ""}">
                    ${Y > 0 ? `${Y} ACTIVE` : "ALL OFF"}
                  </span>
                </div>
                <div class="kia-grid-2" style="gap:9px;">
                  ${$.map(
    (f) => l`
                      <div
                        class="telem-row-cell"
                        style=${f.active ? `border-color:color-mix(in srgb,${f.col} 38%,transparent)` : ""}
                      >
                        <div class="telem-row-left">
                          <ha-icon
                            icon=${f.icon}
                            style="--mdc-icon-size:15px;color:${f.active ? f.col : "var(--kia-text-secondary)"}"
                          ></ha-icon>
                          <span>${f.lbl}</span>
                        </div>
                        <span class="telem-row-val" style="color:${f.col}">${f.val}</span>
                      </div>
                    `
  )}
                </div>
              </section>
            ` : k}
      </div>
    </div>
  `;
}
function sr(i, e) {
  const t = e.prefix, a = e.charging, r = e.pluggedIn, n = Math.min(100, Math.max(0, Math.round(e.num(`sensor.${t}_ev_battery_level`, 0)))), s = e.num(`sensor.${t}_ev_charging_power`, 0), o = a && s > 25, c = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), u = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), v = Math.round($e(i, `lim:ac:${t}`, c)), d = Math.round($e(i, `lim:dc:${t}`, u)), b = o ? d : v, h = Math.max(20, e.batteryKwh), y = Math.max(0, e.electricityRate), _ = Math.max(0, e.dcRate), w = n > 0 && n < b ? (b - n) / 100 * h : 0, z = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), T = Math.max(0, Number.isFinite(z) ? z : w), D = e.cockpitNum("sensor", "cost_to_limit", NaN, `sensor.${t}_cost_to_limit`), x = Math.max(0, Number.isFinite(D) ? D : T * (o ? _ : y)), L = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), p = e.estimatedChargeMinutes, C = a && p > 0 ? p : T > 0.1 ? Math.round(T / (a && s > 1 ? s : L) * 60) : 0, j = C <= 0 ? "At Cap" : C < 60 ? `${C}m` : `${Math.floor(C / 60)}h ${C % 60}m`, H = o ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)", M = e.smartCharge, A = e.v2l, P = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), K = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), N = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`), F = P !== "Off", $ = F ? `${ne(K, !0)}–${ne(N, !0)}` : "DISABLED", W = (m, E, oe) => {
    g(i, "light");
    const ce = Math.max(50, Math.min(100, E));
    me(i, oe ? `lim:dc:${t}` : `lim:ac:${t}`, ce), e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: m,
      action_data: { value: ce }
    });
  }, Y = [50, 60, 70, 80, 90, 100], f = [20, 30, 40, 50, 60, 80], R = e.oneShot100, I = R ? e.oneShotSavedLimit : v < 100 ? v : e.oneShotSavedLimit, B = e.capabilities.charge_port, U = e.capabilities.charging_current, Q = M.mode === "Off" ? "" : M.status.startsWith("Departure Priority") ? "emerald" : M.hold ? "amber" : "emerald";
  return l`
    <div class="kia-studio">
      <!-- Column 1: Action Pills + Live Charge Progress + 100% Tonight + V2L Floor -->
      <div class="kia-studio-col">
        <div class="kia-grid-2">
          <button
            type="button"
            class="kia-btn kia-pill-btn ${a ? "active-emerald" : ""}"
            aria-pressed=${a}
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
    Ge(i, {
      title: a ? `Stop ${e.liveVehicleName} Charging?` : `Start ${e.liveVehicleName} Charging?`,
      message: a ? `Pause active charging on ${e.liveVehicleName}.` : `Start charging ${e.liveVehicleName} up to ${b}%.`,
      confirmLabel: a ? "Stop Charge" : "Start Charge",
      tone: a ? "danger" : "emerald",
      onConfirm: () => {
        e.callCockpit("safe_action", {
          target_action: a ? "switch.turn_off" : "switch.turn_on",
          target_entity: `switch.${t}_ev_charging`
        });
      }
    });
  }}
          >
            <ha-icon
              icon=${a ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"}
              style="--mdc-icon-size:17px;color:${a ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
            ></ha-icon>
            ${a ? "Charging On" : "Start Charge"}
          </button>

          <button
            type="button"
            class="kia-btn kia-pill-btn ${r ? "active-sky" : ""}"
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
    g(i, "light"), e.callCockpit("refresh_vehicle");
  }}
          >
            <ha-icon
              icon=${r ? "mdi:power-plug" : "mdi:power-plug-off-outline"}
              style="--mdc-icon-size:17px;color:${r ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}"
            ></ha-icon>
            ${r ? "Plugged In" : "Unplugged"}
          </button>
        </div>

        <!-- Live Charge Progress & Estimate Card -->
        <section class="kia-card">
          <div class="kia-card-hdr" style="margin-bottom:10px;">
            <span class="kia-eyebrow">${a ? o ? "DC FAST PROGRESS" : "AC CHARGE PROGRESS" : "CHARGE ESTIMATE"}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              ${!B && e.chargePortOpen !== null ? l`
                    <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                      ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                    </span>
                  ` : k}
              <span class="kia-num" style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);">
                ${n}% <span style="color:var(--kia-text-muted);font-weight:600;">→</span> ${b}%
              </span>
            </div>
          </div>

          <div class="chg-prog-track">
            <div class="chg-prog-cap" style="width:${b}%"></div>
            <div class="chg-prog-fill" style="width:${n}%;background:${H};"></div>
          </div>

          <div class="kia-grid-3" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">TO CAP</div>
              <div class="kia-tile-val" style="font-size:14px;color:${H};">
                ${T > 0.1 ? `+${T.toFixed(1)} kWh` : "At Cap"}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EST. COST</div>
              <div class="kia-tile-val" style="font-size:14px;">
                ${T > 0.1 ? `${e.currency}${x.toFixed(2)}` : `${e.currency}0.00`}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">${a ? "ETA" : `EST. @ ${L.toFixed(0)}KW`}</div>
              <div class="kia-tile-val" style="font-size:14px;">${j}</div>
            </div>
          </div>
        </section>

        <!-- 100% Tonight Only One-Shot Charge Override -->
        <button
          type="button"
          class="kia-btn kia-card"
          aria-pressed=${R}
          style="width:100%;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;${R ? "background:linear-gradient(155deg,light-dark(#fffbeb,rgba(245,158,11,0.20)) 0%,light-dark(#ffffff,rgba(18,15,10,0.95)) 85%);border:1.5px solid var(--kia-accent-amber);" : ""}"
          @click=${() => {
    g(i, "medium"), e.callCockpit("toggle_one_shot_100");
  }}
        >
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div
              style="width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${R ? "color-mix(in srgb,var(--kia-accent-amber) 18%,transparent)" : "var(--kia-surface-pill-track)"};border:1px solid ${R ? "color-mix(in srgb,var(--kia-accent-amber) 45%,transparent)" : "var(--kia-border-soft)"};"
            >
              <ha-icon
                icon="mdi:battery-charging-100"
                style="--mdc-icon-size:18px;color:${R ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              ></ha-icon>
            </div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:700;color:var(--kia-text-primary);line-height:1.2;">
                100% Tonight Only
              </div>
              <div
                class="oneshot-sub"
                style="color:${R ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"};"
              >
                ${R ? `AC bumped to 100% · Auto-resets to ${I}%` : `Road-trip top-off · Auto-resets to ${I}% after charge`}
              </div>
            </div>
          </div>
          <span class="kia-badge ${R ? "amber" : ""}" style="flex-shrink:0;">
            ${R ? "ARMED · CANCEL" : "ONE-SHOT"}
          </span>
        </button>

        <!-- E-GMP Vehicle-to-Load (V2L) Discharge Floor (auto-shown when vehicle exposes V2L) -->
        ${A.available ? l`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">V2L DISCHARGE FLOOR</span>
                  <span class="kia-badge ${A.active ? "emerald" : "amber"}">
                    ${A.active ? "V2L ACTIVE" : `FLOOR ${A.limit_pct}%`}
                  </span>
                </div>
                <div class="cap-grid-6">
                  ${f.map(
    (m) => l`
                      <button
                        type="button"
                        class="kia-btn cap-btn ${A.limit_pct === m ? "active-amber" : ""}"
                        aria-pressed=${A.limit_pct === m}
                        @click=${() => {
      g(i, "light"), e.callCockpit("set_v2l_limit", { limit_pct: m });
    }}
                      >
                        ${m}%
                      </button>
                    `
  )}
                </div>
                <div
                  class="kia-num"
                  style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--kia-text-secondary);padding-top:6px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span>Usable Reserve: <strong style="color:var(--kia-text-primary);">${A.usable_kwh.toFixed(1)} kWh</strong></span>
                  <span>~${A.est_hours.toFixed(1)}h @ 1.8 kW</span>
                </div>
              </section>
            ` : k}
      </div>

      <!-- Column 2: AC Home Cap + DC Fast Cap + Local Smart Charging + Regional Port/Current/Cloud TOU -->
      <div class="kia-studio-col">
        <!-- AC HOME CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
            <span class="kia-badge emerald">${v}%</span>
          </div>
          <div class="cap-grid-6">
            ${Y.map(
    (m) => l`
                <button
                  type="button"
                  class="kia-btn cap-btn ${v === m ? "active-emerald" : ""}"
                  aria-pressed=${v === m}
                  @click=${() => W(`number.${t}_ac_charging_limit`, m, !1)}
                >
                  ${m}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- DC FAST CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-sky)">DC FAST CAP</span>
            <span class="kia-badge sky">${d}%</span>
          </div>
          <div class="cap-grid-6">
            ${Y.map(
    (m) => l`
                <button
                  type="button"
                  class="kia-btn cap-btn ${d === m ? "active-sky" : ""}"
                  aria-pressed=${d === m}
                  @click=${() => W(`number.${t}_dc_charging_limit`, m, !0)}
                >
                  ${m}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- LOCAL SMART CHARGING ORCHESTRATOR (Works in ALL regions including USA!) -->
        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">SMART CHARGING</span>
            <span class="kia-badge ${Q}">
              ${M.mode === "Off" ? "OFF" : M.status.toUpperCase()}
            </span>
          </div>

          <div class="kia-grid-4" style="gap:6px;">
            ${[
    { val: "Off", lbl: "Off", cls: "active-sky" },
    { val: "Off-Peak Window", lbl: "Off-Peak", cls: "active-emerald" },
    { val: "Dynamic Tariff", lbl: "Tariff", cls: "active-amber" },
    { val: "Solar Surplus", lbl: "Solar", cls: "active-emerald" }
  ].map(
    (m) => l`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${M.mode === m.val ? m.cls : ""}"
                  aria-pressed=${M.mode === m.val}
                  style="height:36px;font-size:10.5px;padding:0 4px;"
                  @click=${() => {
      g(i, "light"), e.setEntityValue("select", "smart_charge_mode", m.val);
    }}
                >
                  ${m.lbl}
                </button>
              `
  )}
          </div>

          ${M.mode === "Off-Peak Window" ? l`
                <div class="kia-grid-2" style="gap:7px;">
                  <div class="tou-win-box">
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Earlier off-peak start"
                      @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${ne(K)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak start"
                      @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${ne(N)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak end"
                      @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
  }}
                    >
                      <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                  </div>
                </div>
              ` : M.mode === "Dynamic Tariff" ? l`
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                    <div style="min-width:0;">
                      <div style="font-size:11.5px;font-weight:700;">Max Rate Ceiling</div>
                      <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${M.tariffEntity || "Set Tariff sensor in Config → Charger"}
                      </div>
                    </div>
                    <div style="width:128px;flex-shrink:0;">
                      <div class="kia-stepper">
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Lower max tariff"
                          @click=${() => {
    g(i, "light");
    const m = Math.max(0.01, Number((M.tariffMaxPrice - 0.02).toFixed(2)));
    e.callCockpit("update_config", { tariff_max_price: m });
  }}
                        >
                          <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                        <span class="kia-step-val" style="font-size:11.5px;">${e.currency}${M.tariffMaxPrice.toFixed(2)}</span>
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Raise max tariff"
                          @click=${() => {
    g(i, "light");
    const m = Math.min(3, Number((M.tariffMaxPrice + 0.02).toFixed(2)));
    e.callCockpit("update_config", { tariff_max_price: m });
  }}
                        >
                          <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                ` : M.mode === "Solar Surplus" ? l`
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                      <div style="min-width:0;">
                        <div style="font-size:11.5px;font-weight:700;">Min Solar Export</div>
                        <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${M.solarEntity || "Set Solar sensor in Config → Charger"}
                        </div>
                      </div>
                      <div style="width:128px;flex-shrink:0;">
                        <div class="kia-stepper">
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Lower solar minimum"
                            @click=${() => {
    g(i, "light");
    const m = Math.max(0.5, Number((M.solarMinKw - 0.5).toFixed(1)));
    e.callCockpit("update_config", { solar_min_kw: m });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val" style="font-size:11.5px;">${M.solarMinKw.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Raise solar minimum"
                            @click=${() => {
    g(i, "light");
    const m = Math.min(11, Number((M.solarMinKw + 0.5).toFixed(1)));
    e.callCockpit("update_config", { solar_min_kw: m });
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                  ` : k}

          ${M.mode !== "Off" ? l`
                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
    g(i, "medium"), e.callCockpit("evaluate_smart_charging"), Z(i, "Evaluated Smart Charging schedule", "info");
  }}
                >
                  <ha-icon icon="mdi:flash-auto" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  Evaluate Smart Charging Now
                </button>
              ` : k}
        </section>

        <!-- CHARGE PORT & AC CURRENT (region-gated) -->
        ${B || U ? l`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">
                    ${B && U ? "CHARGE PORT & AC CURRENT" : B ? "CHARGE PORT DOOR" : "AC CHARGING CURRENT"}
                  </span>
                  ${e.pendingAction.includes("Port") ? l`<span class="kia-badge sky">${e.pendingAction.toUpperCase()}</span>` : e.chargePortOpen !== null ? l`
                          <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                            ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                          </span>
                        ` : k}
                </div>
                ${B ? l`
                      <div class="kia-grid-2" style="gap:7px;">
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Opening Port") ? "active-sky" : e.chargePortOpen === !0 ? "active-amber" : ""}"
                          style="height:38px;"
                          @click=${() => {
    g(i, "medium"), e.callCockpit("charge_port_action", { action_type: "open" });
  }}
                        >
                          <ha-icon
                            icon=${e.pendingAction.startsWith("Opening Port") ? "mdi:cloud-sync-outline" : "mdi:ev-plug-type1"}
                            style="--mdc-icon-size:16px;color:${e.chargePortOpen === !0 ? "var(--kia-accent-amber)" : "var(--kia-accent-sky)"}"
                          ></ha-icon>
                          ${e.pendingAction.startsWith("Opening Port") ? "Opening…" : "Open Port"}
                        </button>
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Closing Port") ? "active-sky" : e.chargePortOpen === !1 ? "active-emerald" : ""}"
                          style="height:38px;"
                          @click=${() => {
    g(i, "medium"), e.callCockpit("charge_port_action", { action_type: "close" });
  }}
                        >
                          <ha-icon
                            icon=${e.pendingAction.startsWith("Closing Port") ? "mdi:cloud-sync-outline" : "mdi:door-closed-lock"}
                            style="--mdc-icon-size:16px;color:${e.chargePortOpen === !1 ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
                          ></ha-icon>
                          ${e.pendingAction.startsWith("Closing Port") ? "Closing…" : "Close Port"}
                        </button>
                      </div>
                    ` : k}
                ${U ? l`
                      <div class="kia-grid-3" style="gap:7px;">
                        ${[
    { val: "60%", lbl: "Min 60%", cls: "active-amber" },
    { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
    { val: "100%", lbl: "Max 100%", cls: "active-emerald" }
  ].map(
    (m) => l`
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${e.liveChargingCurrent === m.val ? m.cls : ""}"
                              style="height:38px;font-size:11px;padding:0 4px;"
                              @click=${() => {
      g(i, "light"), e.callCockpit("set_charge_current", { level: m.val });
    }}
                            >
                              ${m.lbl}
                            </button>
                          `
  )}
                      </div>
                    ` : k}
              </section>
            ` : k}

        <!-- VEHICLE CLOUD OFF-PEAK TOU (EU/CA/AU/BR — regions supporting Kia Connect cloud TOU) -->
        ${e.capabilities.off_peak ? l`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">VEHICLE TOU SCHEDULE</span>
                  <span class="kia-badge ${F ? "emerald" : ""}">${$}</span>
                </div>

                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { val: "Off", cls: "active-sky" },
    { val: "Off-Peak Only", cls: "active-emerald" },
    { val: "Prefer Off-Peak", cls: "active-emerald" }
  ].map(
    (m) => l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${P === m.val ? m.cls : ""}"
                        style="height:36px;font-size:10.5px;padding:0 4px;"
                        @click=${() => {
      g(i, "light"), e.setEntityValue("select", "off_peak_charging_mode", m.val, `input_select.${t}_off_peak_mode`);
    }}
                      >
                        ${m.val}
                      </button>
                    `
  )}
                </div>

                ${M.mode !== "Off-Peak Window" ? l`
                      <div class="kia-grid-2" style="gap:7px;">
                        <div class="tou-win-box">
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Earlier start time"
                            @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${ne(K)}
                            </div>
                          </div>
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Later start time"
                            @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${ne(N)}
                            </div>
                          </div>
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Later end time"
                            @click=${() => {
    g(i, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    ` : k}

                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
    g(i, "medium"), e.callCockpit("apply_off_peak_schedule");
  }}
                >
                  <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  ${P === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Push ${P} to Vehicle`}
                </button>
              </section>
            ` : k}
      </div>
    </div>
  `;
}
const or = Ee`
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
function cr(i, e) {
  e && i.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    })
  );
}
const Vi = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap();
function lr(i, e) {
  const t = e.prefix, a = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), n = e.num(`sensor.${t}_ev_range`), s = Number.isFinite(r) && r > 0, o = Number.isFinite(n) && n >= 0, c = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, u = Math.round(e.num(c ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), v = s && o ? Math.max(Math.round(n), Math.round(n * (100 / r))) : NaN, d = Number.isFinite(v) ? Math.round(v * (u / 100)) : NaN, b = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), h = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), y = e.num(`sensor.${t}_odometer`), _ = e.num(`sensor.${t}_car_battery_level`), w = e.num(`sensor.${t}_12v_battery_voltage_est`), z = e.num(`sensor.${t}_dtc_count`), T = e.num(`sensor.${t}_ev_state_of_health_battery`), D = e.str(`sensor.${t}_next_service`, ""), x = Number(D), L = D ? Number.isFinite(x) ? `${Math.round(x).toLocaleString()} ${e.distUnit}` : D : "—", p = dt(e.str(`sensor.${t}_last_updated_at`)), C = Number.isFinite(z) && z > 0 || Number.isFinite(_) && _ < 65, j = Number.isFinite(_) ? _ < 65 ? "Check" : Number.isFinite(w) ? `${w.toFixed(1)}V` : "Nominal" : "Offline", H = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((S) => ({ l: S.l, open: e.isOn(S.e) })), M = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((S) => e.has(S.e)).map((S) => ({ l: S.l, open: e.isOn(S.e), ic: S.ic })), A = e.tpmsTires, P = e.windows, K = [
    { key: "fl", code: "FL", name: "Front Left", val: P.fl },
    { key: "fr", code: "FR", name: "Front Right", val: P.fr },
    { key: "rl", code: "RL", name: "Rear Left", val: P.rl },
    { key: "rr", code: "RR", name: "Rear Right", val: P.rr }
  ], N = Vi.get(i) || "fl", F = K.find((S) => S.key === N) || K[0], $ = K.filter((S) => S.val === 1).length, W = K.filter((S) => S.val === 2).length, Y = $ === 0 && W === 0, f = $ === 4, R = W === 4, I = /^(Closing|Opening|Venting)\b/.test(e.pendingAction) ? e.pendingAction : "", B = I ? I.toUpperCase() : Y ? "ALL CLOSED" : f ? "ALL 4 OPEN" : R ? "ALL 4 VENTED" : `${$ + W} ${$ > 0 ? "OPEN" : "VENTED"}`, U = I ? "sky" : Y ? "emerald" : $ > 0 ? "danger" : "amber", Q = H.filter((S) => S.open).length + M.filter((S) => S.open).length, m = A.filter((S) => S.low).length, E = Q + m + $ + W, oe = Number.isFinite(z) && z > 0 ? "danger" : "", ce = e.health12v, V = ce.status.toLowerCase(), G = V.includes("attention") || V.includes("low") || V.includes("watch") || ce.soc !== null && ce.soc < ce.low_threshold ? "danger" : V.includes("elevated") ? "amber" : "", J = Q > 0 || $ > 0 ? "danger" : W > 0 || m > 0 ? "amber" : "", re = Hi.get(i) || "overview", ee = (S) => {
    var le;
    g(i, "light"), Hi.set(i, S), (le = i.requestUpdate) == null || le.call(i);
  }, X = (S) => `color:${S};background:color-mix(in srgb,${S} 13%,transparent);border:1px solid color-mix(in srgb,${S} 34%,transparent);`, be = (S, le, pe) => {
    const ve = () => {
      g(i, "medium"), e.callCockpit("set_windows_action", { scope: S, mode: le });
    };
    if (pe) {
      Ge(i, {
        title: pe,
        message: `Lower all 4 windows on ${e.liveVehicleName} via Kia Connect.`,
        confirmLabel: "Open All",
        tone: "danger",
        onConfirm: ve
      });
      return;
    }
    ve();
  };
  return l`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Alert-Aware Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Diagnostics sections"
        @keydown=${Ft}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${re === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${re === "overview"}
          @click=${() => ee("overview")}
        >
          Overview
          ${oe ? l`<span class="kia-tab-dot ${oe}"></span>` : k}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${re === "iccu" ? "active" : ""}"
          role="tab"
          aria-selected=${re === "iccu"}
          @click=${() => ee("iccu")}
        >
          12V &amp; ICCU
          ${G ? l`<span class="kia-tab-dot ${G}"></span>` : k}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${re === "perimeter" ? "active" : ""}"
          role="tab"
          aria-selected=${re === "perimeter"}
          @click=${() => ee("perimeter")}
        >
          Perimeter &amp; Tires
          ${J ? l`<span class="kia-tab-dot ${J}"></span>` : k}
        </button>
      </div>

      ${re === "overview" ? l`
            <!-- Tab 1 Col 1: Lock/Unlock + Range & Limit Projections -->
            <div class="kia-studio-col">
              <div class="kia-grid-2">
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${a ? "active-emerald" : ""}"
                  aria-pressed=${a}
                  style="height:44px;border-radius:999px;font-size:12px;"
                  @click=${() => {
    g(i, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.lock",
      target_entity: `lock.${t}_door_lock`
    });
  }}
                >
                  <ha-icon icon="mdi:lock" style="--mdc-icon-size:17px"></ha-icon>
                  Lock Doors
                </button>

                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${a ? "" : "active-amber"}"
                  aria-pressed=${!a}
                  style="height:44px;border-radius:999px;font-size:12px;"
                  @click=${() => {
    Ge(i, {
      title: `Unlock ${e.liveVehicleName}?`,
      message: `Unlock all ${e.liveVehicleName} doors via Kia Connect.`,
      confirmLabel: "Unlock Doors",
      tone: "amber",
      onConfirm: () => {
        e.callCockpit("safe_action", {
          target_action: "lock.unlock",
          target_entity: `lock.${t}_door_lock`
        });
      }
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
                  <span class="kia-badge emerald">CAP ${u}%</span>
                </div>
                <div class="kia-grid-2" style="gap:10px;">
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">TARGET (${u}%)</div>
                    <div class="kia-tile-val" style="font-size:21px;color:var(--kia-accent-emerald)">
                      ${Number.isFinite(d) ? d : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">FULL CAPACITY</div>
                    <div class="kia-tile-val" style="font-size:21px;">
                      ${Number.isFinite(v) ? v : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                </div>
                ${b > 0 ? l`
                      <div class="session-ftr">
                        <span>Needed to ${u}% Cap</span>
                        <span style="color:var(--kia-text-primary)">
                          +${b.toFixed(1)} kWh · ${e.currency}${h.toFixed(2)}
                        </span>
                      </div>
                    ` : k}
              </section>
            </div>

            <!-- Tab 1 Col 2: Vehicle Vitals (Balanced 3x2) -->
            <div class="kia-studio-col">
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">VEHICLE VITALS</span>
                  <span class="kia-badge ${C ? "amber" : "emerald"}">${C ? "CHECK" : "ALL CLEAR"}</span>
                </div>
                <div class="kia-grid-3" style="gap:9px;">
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">ODOMETER</div>
                    <div class="kia-tile-val">
                      ${Number.isFinite(y) ? `${Math.round(y).toLocaleString()} ${e.distUnit}` : "—"}
                    </div>
                    <div class="kia-tile-sub">Cumulative</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">12V AUX</div>
                    <div
                      class="kia-tile-val"
                      style="color:${Number.isFinite(_) ? _ < 55 ? "var(--kia-accent-danger)" : _ < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(_) ? `${Math.round(_)}%` : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${X(
    Number.isFinite(_) ? _ < 55 ? "var(--kia-accent-danger)" : _ < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${j}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">${Number.isFinite(T) ? "PACK SOH" : "CHARGE PORT"}</div>
                    <div class="kia-tile-val" style="color:${Number.isFinite(T) || e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
                      ${Number.isFinite(T) ? `${Math.round(T)}%` : e.pluggedIn ? "Plugged" : "Unplugged"}
                    </div>
                    ${Number.isFinite(T) ? l`<div class="kia-tile-sub">Battery Health</div>` : l`
                          <span
                            class="vital-pill"
                            style=${X(e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
                          >
                            ${e.pluggedIn ? "CONNECTED" : "IDLE"}
                          </span>
                        `}
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SERVICE</div>
                    <div class="kia-tile-val">${L}</div>
                    <div class="kia-tile-sub">Upcoming</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">DTC CODES</div>
                    <div
                      class="kia-tile-val"
                      style="color:${Number.isFinite(z) ? z > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(z) ? String(z) : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${X(
    Number.isFinite(z) ? z > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${Number.isFinite(z) ? z > 0 ? "FAULT" : "CLEAR" : "N/A"}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SYNC</div>
                    <div class="kia-tile-val">${p}</div>
                    <div class="kia-tile-sub">Telemetry</div>
                  </div>
                </div>
              </section>
            </div>
          ` : re === "iccu" ? dr(i, e) : l`
              <!-- Tab 3 Col 1: Doors & Body Closures -->
              <div class="kia-studio-col">
                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">DOORS &amp; CLOSURES</span>
                    <span class="kia-badge ${Q > 0 ? "danger" : "emerald"}">
                      ${Q > 0 ? `${Q} OPEN` : "ALL SECURED"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    ${H.map(
    (S) => l`
                        <div class="perim-cell ${S.open ? "alert" : ""}">
                          <span style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;">
                            <ha-icon
                              icon="mdi:car-door"
                              style="--mdc-icon-size:15px;color:${S.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${S.l}
                          </span>
                          <span style="font-size:10px;font-weight:800;color:${S.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                            ${S.open ? "OPEN" : "OK"}
                          </span>
                        </div>
                      `
  )}
                  </div>

                  ${M.length > 0 ? l`
                        <div style="display:grid;grid-template-columns:repeat(${M.length},minmax(0,1fr));gap:8px;margin-top:8px;">
                          ${M.map(
    (S) => l`
                              <div class="perim-cell ${S.open ? "alert" : ""}">
                                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;">
                                  <ha-icon icon=${S.ic} style="--mdc-icon-size:14px"></ha-icon>
                                  ${S.l}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${S.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                                  ${S.open ? "OPEN" : "OK"}
                                </span>
                              </div>
                            `
  )}
                        </div>
                      ` : k}
                </section>
              </div>

              <!-- Tab 3 Col 2: Windows (Interactive or Read-Only) + TPMS Pressures -->
              <div class="kia-studio-col">
                ${e.capabilities.windows ? l`
                      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                        <div class="kia-card-hdr" style="margin-bottom:0;">
                          <span class="kia-eyebrow">WINDOWS CONTROL</span>
                          <span class="kia-badge ${U}">${B}</span>
                        </div>

                        <div class="kia-grid-3" style="gap:7px;">
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${Y ? "active-emerald" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => be("all", "0")}
                          >
                            Close All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${R ? "active-amber" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => be("all", "2")}
                          >
                            Vent All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${f ? "active-danger" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => be("all", "1", "Open All 4 Windows?")}
                          >
                            Open All
                          </button>
                        </div>

                        <div class="kia-grid-4" style="gap:7px;">
                          ${K.map((S) => {
    const le = S.val === 1 ? "OPEN" : S.val === 2 ? "VENT" : "CLOSED", pe = S.val === 1 ? "var(--kia-accent-danger)" : S.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)";
    return l`
                              <button
                                type="button"
                                class="kia-btn win-tile ${N === S.key ? "selected" : ""}"
                                @click=${() => {
      var ve;
      g(i, "selection"), Vi.set(i, S.key), (ve = i.requestUpdate) == null || ve.call(i);
    }}
                              >
                                <span class="win-tile-code">${S.code}</span>
                                <span class="win-tile-state" style="color:${pe};">${le}</span>
                              </button>
                            `;
  })}
                        </div>

                        <div class="win-drawer">
                          <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);white-space:nowrap;">
                            ${F.name}
                          </span>
                          <div class="win-drawer-btns">
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${F.val === 0 ? "active-emerald" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => be(F.key, "0")}
                            >
                              Close
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${F.val === 2 ? "active-amber" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => be(F.key, "2")}
                            >
                              Vent
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${F.val === 1 ? "active-danger" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => be(F.key, "1")}
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      </section>
                    ` : k}

                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">${e.capabilities.windows ? "TIRE PRESSURE (TPMS)" : "WINDOWS & TPMS"}</span>
                    <span class="kia-badge ${E > Q ? $ > 0 ? "danger" : "amber" : "emerald"}">
                      ${m > 0 ? `${m} LOW TIRE` : $ + W > 0 ? `${$ + W} WINDOW` : "NOMINAL"}
                    </span>
                  </div>

                  ${e.capabilities.windows ? k : l`
                        <div class="kia-grid-4" style="gap:7px;margin-bottom:8px;">
                          ${K.map((S) => {
    const le = S.val === 1 ? "OPEN" : S.val === 2 ? "VENT" : "CLOSED", pe = S.val === 1 ? "var(--kia-accent-danger)" : S.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", ve = S.val === 1 || S.val === 2;
    return l`
                              <div
                                class="tpms-cell"
                                style="flex-direction:column;gap:3px;padding:10px 4px;${ve ? `border-color:color-mix(in srgb,${pe} 44%,transparent);` : ""}"
                              >
                                <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                                  <ha-icon
                                    icon="mdi:window-closed-variant"
                                    style="--mdc-icon-size:13px;color:${ve ? pe : "var(--kia-text-secondary)"}"
                                  ></ha-icon>
                                  ${S.code}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${pe};">${le}</span>
                              </div>
                            `;
  })}
                        </div>
                      `}

                  <div style="display:grid;grid-template-columns:repeat(${Math.max(1, A.length)},minmax(0,1fr));gap:7px;">
                    ${A.map(
    (S) => l`
                        <div class="tpms-cell kia-num ${S.low ? "alert" : ""}" style="flex-direction:column;gap:3px;padding:10px 5px;">
                          <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                            <ha-icon
                              icon="mdi:tire"
                              style="--mdc-icon-size:13px;color:${S.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${S.label}
                          </span>
                          <span style="font-size:10.5px;font-weight:800;color:${S.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                            ${S.pressure !== null ? `${S.pressure} ${S.unit}` : S.low ? "LOW" : "OK"}
                          </span>
                        </div>
                      `
  )}
                  </div>
                </section>
              </div>
            `}
    </div>
  `;
}
function dr(i, e) {
  const t = e.health12v, a = t.status.toLowerCase(), r = a.includes("attention") || a.includes("low") || a.includes("watch") ? "danger" : a.includes("elevated") ? "amber" : "emerald", n = t.soc === null ? "var(--kia-text-muted)" : t.soc < t.low_threshold ? "var(--kia-accent-danger)" : t.soc < t.low_threshold + 10 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", s = t.topups_today >= 3 ? "var(--kia-accent-amber)" : t.topups_today >= 1 ? "var(--kia-accent-sky)" : "var(--kia-text-primary)", o = t.topups_7d >= 14 ? "var(--kia-accent-danger)" : t.topups_7d >= 8 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", c = t.history.filter((f) => Number.isFinite(f[1]) && f[1] > 0), u = new Set(c.map((f) => f[0])).size, v = c.length >= 2 && u >= 2, d = c.map((f) => f[1]), b = d.length ? Math.min(...d) : t.low_threshold, h = Math.max(0, Math.min(40, t.low_threshold - 10, b - 5)), y = 100, _ = Math.max(10, y - h), w = 32, z = 272, T = 10, D = 82, x = (f) => Number((D - (Math.max(h, Math.min(y, f)) - h) / _ * (D - T)).toFixed(1)), L = x(t.low_threshold);
  let p = "", C = "", j = z, H = x(t.soc ?? 80), M = t.soc ?? 0;
  if (v) {
    const f = c[0][0], R = c[c.length - 1][0], I = Math.max(1, R - f), B = c.map((U) => {
      const Q = (U[0] - f) / I, m = Number((w + Q * (z - w)).toFixed(1)), E = x(U[1]);
      return [m, E];
    });
    p = B.map((U, Q) => `${Q === 0 ? "M" : "L"} ${U[0]} ${U[1]}`).join(" "), C = `${p} L ${B[B.length - 1][0]} ${D} L ${B[0][0]} ${D} Z`, j = B[B.length - 1][0], H = B[B.length - 1][1], M = c[c.length - 1][1];
  }
  const A = t.daily_counts.slice(-7), P = [...Array(Math.max(0, 7 - A.length)).fill(0), ...A], K = Math.max(4, ...P), N = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"], F = t.last_topup ? dt(t.last_topup) : "None logged", $ = e.wakeGuardEnabled, W = e.apiCallsToday, Y = e.wakeGuardBlock;
  return l`
    <!-- Tab 2 Col 1: 12V & ICCU Health KPIs + Instrument 7-Day SVG Sparkline + Wake Guard -->
    <div class="kia-studio-col">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">12V &amp; ICCU HEALTH</span>
          <span class="kia-badge ${r}">${t.status.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3" style="gap:8px;">
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">12V SOC</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${n}">
              ${t.soc !== null ? `${t.soc}%` : "—"}
            </div>
            <div class="kia-tile-sub">Warn &lt; ${t.low_threshold}%</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">TOP-UPS TODAY</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${s}">${t.topups_today}×</div>
            <div class="kia-tile-sub">Parked HV</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">7-DAY CYCLES</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${o}">${t.topups_7d}×</div>
            <div class="kia-tile-sub">ICCU Load</div>
          </div>
        </div>

        <div class="iccu-chart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:700;letter-spacing:0.05em;color:var(--kia-text-muted);text-transform:uppercase;">
              12V SOC TREND (7D)
            </span>
            <span class="kia-num" style="font-size:10px;font-weight:700;color:var(--kia-text-secondary);">
              ${v ? `${c.length} samples · Now ${Math.round(M)}%` : "Collecting trend"}
            </span>
          </div>
          ${v ? ae`
                <svg viewBox="0 0 280 104" style="width:100%;height:104px;display:block;overflow:visible;" role="img" aria-label="7-day 12V battery state of charge trend">
                  <defs>
                    <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.30" />
                      <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                    </linearGradient>
                  </defs>
                  <!-- Subtle horizontal gridlines + left Y-axis ticks -->
                  <line x1=${w} y1=${T} x2=${z} y2=${T} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <line x1=${w} y1=${D} x2=${z} y2=${D} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <text x=${w - 4} y=${T + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">100%</text>
                  <text x=${w - 4} y=${L + 3} text-anchor="end" fill="var(--kia-accent-amber)" font-size="9" font-weight="700">${t.low_threshold}%</text>
                  <text x=${w - 4} y=${D + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">${Math.round(h)}%</text>

                  <!-- Alert floor line -->
                  <line
                    x1=${w}
                    y1=${L}
                    x2=${z}
                    y2=${L}
                    stroke="var(--kia-accent-amber)"
                    stroke-width="1.2"
                    stroke-dasharray="4 3"
                    opacity="0.80"
                  />
                  <path d=${C} fill="url(#kia-12v-grad)" />
                  <path
                    d=${p}
                    fill="none"
                    stroke=${n}
                    stroke-width="2.3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx=${j} cy=${H} r="4" fill=${n} />

                  <!-- Bottom X-axis time ticks -->
                  <text x=${w} y="98" text-anchor="start" fill="var(--kia-text-muted)" font-size="9" font-weight="600">7d</text>
                  <text x=${(w + z) / 2} y="98" text-anchor="middle" fill="var(--kia-text-muted)" font-size="9" font-weight="600">3d</text>
                  <text x=${z} y="98" text-anchor="end" fill="var(--kia-text-secondary)" font-size="9" font-weight="700">Now</text>
                </svg>
              ` : l`
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 8px;text-align:center;">
                  <div class="kia-num" style="font-size:13px;font-weight:700;color:${n};">
                    ${t.soc !== null ? `Current 12V Baseline: ${t.soc}%` : "Waiting for 12V telemetry…"}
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
              12V Wake Guard · <span class="kia-num" style="color:var(--kia-accent-sky);">${W}</span> calls today
            </div>
            <div style="font-size:10.5px;font-weight:500;color:${Y ? "var(--kia-accent-amber)" : "var(--kia-text-muted)"};margin-top:2px;">
              ${Y || "Blocks redundant wakes when 12V drops below alert floor"}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn ${$ ? "active-emerald" : ""}"
            aria-pressed=${$}
            style="height:32px;padding:0 11px;font-size:10.5px;flex-shrink:0;"
            @click=${() => {
    g(i, "light"), e.setEntityValue("switch", "12v_wake_guard", !$);
  }}
          >
            ${$ ? "Guard ON" : "Guard OFF"}
          </button>
        </div>
      </section>
    </div>

    <!-- Tab 2 Col 2: 7-Day Parked HV Top-Up Cycles + ICCU Threshold Guide -->
    <div class="kia-studio-col">
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">HV TOP-UP CYCLES (7D)</span>
          <span style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);white-space:nowrap;">Last: ${F}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:86px;padding-top:4px;">
          ${P.map((f, R) => {
    const I = f > 0 ? Math.max(18, Math.round(f / K * 100)) : 8, B = f >= 4 ? "var(--kia-accent-danger)" : f >= 2 ? "var(--kia-accent-amber)" : f > 0 ? "var(--kia-accent-sky)" : "var(--kia-border-soft)";
    return l`
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:10px;font-weight:700;color:${f > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${f}
                </span>
                <div style="width:100%;height:50px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:70%;max-width:22px;height:${I}%;border-radius:6px 6px 3px 3px;background:${B};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:10px;font-weight:600;color:${R === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${N[R]}
                </span>
              </div>
            `;
  })}
        </div>
      </section>

      <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ICCU THRESHOLD GUIDE</span>
          <span class="kia-badge amber kia-num">ALERT &lt; ${t.low_threshold}%</span>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-emerald);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:700;">Healthy (0–1 parked top-ups/day)</div>
            <div style="font-size:11px;font-weight:500;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Normal E-GMP standby draw. Aux 12V holds steady above your ${t.low_threshold}% floor.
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
            <div style="font-size:11.5px;font-weight:700;">Watch 12V (4+/day or below ${t.low_threshold}%)</div>
            <div style="font-size:11px;font-weight:500;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Repeated deep drops can indicate a weak 12V AGM battery or ICCU charging issue.
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
function pr(i, e) {
  var ve, Ne, He, ze;
  const t = e.prefix, a = e.currency, r = { $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" }[a] || a, n = e.str(`device_tracker.${t}_location`).toLowerCase() === "home", s = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), o = e.cockpitEntity("sensor", "evse_status", `sensor.${t}_evse_status`), c = s ? e.num(s, 0) : 0, u = (o ? e.str(o, "") : "").toLowerCase(), v = ["charging", "in_use", "on", "active", "delivering"].includes(u) || c > 0.5, d = e.charging || n && v, b = i, h = b._anTab || "overview", y = (q) => {
    var ue;
    g(i, "light"), b._anTab = q, (ue = b.requestUpdate) == null || ue.call(b);
  }, _ = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), w = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), z = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), T = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), D = String((T ? (Ne = (ve = e.raw(T)) == null ? void 0 : ve.attributes) == null ? void 0 : Ne.source : void 0) || "").toUpperCase(), x = D === "EVSE" || D === "CPH50", L = d && (D === "DCFC" || e.num(`sensor.${t}_ev_charging_power`, 0) > 25), p = d && n && v || !d && x, C = L || !d && D === "DCFC", j = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), H = j > 0.5 ? j : e.distUnit === "km" ? 4.5 : 2.8, M = e.electricityRate > 0 ? e.electricityRate : 0.14, A = e.dcRate > 0 ? e.dcRate : 0.48, P = (e.batteryKwh > 20 ? e.batteryKwh : 99.8) * 0.7, K = 100 / H * M, N = P * M, F = P * A, $ = Math.max(0, F - N), W = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), Y = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), f = Math.round(e.num(L ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), R = L ? e.dcRate : e.electricityRate, I = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), B = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), U = (I ? (He = e.raw(I)) == null ? void 0 : He.attributes : void 0) || {}, Q = (B ? (ze = e.raw(B)) == null ? void 0 : ze.attributes : void 0) || {}, m = Number(U.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), E = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), oe = Number(U.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), ce = Number(U.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), V = Number(Q.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), G = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), J = Number(Q.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), re = E > 0.5 && G > 0 ? G / E : NaN, ee = e.sessionHistory.slice(0, 12), X = e.lifetimeEnergy, be = X.total > 0.1 ? Math.min(100, Math.round(X.home / X.total * 100)) : 0, S = [];
  c > 0.05 && S.push(`${c.toFixed(1)} kW`), u ? S.push(u.replace(/_/g, " ")) : S.push("Ready");
  const le = [];
  s && le.push({ entity: s, name: "Charger" }), e.raw(`sensor.${t}_ev_charging_power`) && le.push({ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" });
  const pe = {
    type: "history-graph",
    title: "",
    hours_to_show: 6,
    entities: le.length > 0 ? le : [{ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" }]
  };
  return l`
    <div class="kia-studio">
      <!-- Phone-only 2-Tab Switcher (Tablet shows both columns side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Analytics sections"
        @keydown=${Ft}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${h === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${h === "overview"}
          @click=${() => y("overview")}
        >
          Overview
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${h === "history" ? "active" : ""}"
          role="tab"
          aria-selected=${h === "history"}
          @click=${() => y("history")}
        >
          History${ee.length > 0 ? ` (${ee.length})` : ""}
        </button>
      </div>

      <!-- Column 1 (Overview): Live/Last Session + Weekly/Monthly/YTD + Lifetime HA Energy + Cost Insights -->
      <div class="kia-studio-col kia-tablet-reveal ${h !== "overview" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">${d ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
            <div style="display:flex;align-items:center;gap:5px;">
              ${p ? l`<span class="kia-badge sky">EVSE</span>` : C ? l`<span class="kia-badge sky">DCFC</span>` : k}
              <span class="kia-badge ${d ? "emerald" : ""}">${d ? "LIVE" : "COMPLETED"}</span>
            </div>
          </div>

          <div class="kia-grid-4" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EFF</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${j > 0 ? j.toFixed(1) : "—"}
              </div>
              <div class="kia-tile-sub">${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ENERGY</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-emerald)">
                ${_.toFixed(1)}
              </div>
              <div class="kia-tile-sub">kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">COST</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${a}${w.toFixed(2)}
              </div>
              <div class="kia-tile-sub">${r}</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ADDED</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                +${Math.round(z)}
              </div>
              <div class="kia-tile-sub">${e.distUnit === "km" ? "km" : "miles"}</div>
            </div>
          </div>

          ${e.evseEnabled || s || o ? l`
                <div class="evse-bar">
                  <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                    <span
                      style="width:6px;height:6px;border-radius:999px;background:${v ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                    ></span>
                    ${e.evseName}
                  </span>
                  <span style="color:var(--kia-text-primary);">${S.join(" · ")}</span>
                </div>
              ` : k}

          ${W > 0 ? l`
                <div class="session-ftr">
                  <span>
                    To ${f}% ${L ? "DC " : ""}Cap${R > 0 ? ` · ${a}${R.toFixed(L ? 2 : 3)}/kWh` : ""}
                  </span>
                  <span style="color:var(--kia-text-primary);white-space:nowrap;">
                    +${W.toFixed(1)} kWh · ${a}${Y.toFixed(2)}
                  </span>
                </div>
              ` : k}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
            <span class="kia-badge emerald">
              ${ce > 0 ? `${ce} SESSION${ce === 1 ? "" : "S"} · MO` : "LEDGER READY"}
            </span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS WEEK</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${m.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${a}${V.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS MONTH</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${E.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${a}${G.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">YEAR TO DATE</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${oe.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${a}${J.toFixed(2)}
              </div>
            </div>
          </div>

          ${X.total > 0 ? l`
                <div style="margin-top:11px;padding-top:10px;border-top:1px solid var(--kia-border-soft);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;letter-spacing:0.6px;color:var(--kia-text-muted);text-transform:uppercase;">
                      LIFETIME · HA ENERGY READY
                    </span>
                    <span class="kia-num" style="font-size:11px;font-weight:800;color:var(--kia-text-primary);">
                      ${X.total.toFixed(1)} kWh · ${a}${X.cost.toFixed(2)}
                    </span>
                  </div>
                  <div style="height:6px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;display:flex;">
                    <div
                      style="width:${be}%;background:var(--kia-accent-emerald);height:100%;"
                      title="Home AC ${X.home.toFixed(1)} kWh"
                    ></div>
                    <div
                      style="width:${Math.max(0, 100 - be)}%;background:var(--kia-accent-sky);height:100%;"
                      title="DC Fast ${X.dcfc.toFixed(1)} kWh"
                    ></div>
                  </div>
                  <div
                    class="kia-num"
                    style="display:flex;justify-content:space-between;margin-top:5px;font-size:10px;font-weight:600;color:var(--kia-text-muted);"
                  >
                    <span>Home AC: ${X.home.toFixed(1)} kWh (${be}%)</span>
                    <span>DC Fast: ${X.dcfc.toFixed(1)} kWh</span>
                  </div>
                </div>
              ` : k}

          ${Number.isFinite(re) ? l`
                <div class="session-ftr">
                  <span>Monthly Blended Rate</span>
                  <span style="color:var(--kia-text-primary);">${a}${re.toFixed(3)}/kWh</span>
                </div>
              ` : k}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">COST INSIGHTS</span>
            <span class="kia-badge emerald">SAVE ${a}${$.toFixed(0)} AT HOME</span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">PER 100 ${e.distUnit.toUpperCase()}</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${a}${K.toFixed(2)}</div>
              <div class="kia-tile-sub">@ ${H.toFixed(1)} ${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">HOME 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${a}${N.toFixed(2)}</div>
              <div class="kia-tile-sub">${a}${M.toFixed(3)}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">DC FAST 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${a}${F.toFixed(2)}</div>
              <div class="kia-tile-sub">${a}${A.toFixed(2)}/kWh</div>
            </div>
          </div>
        </section>
      </div>

      <!-- Column 2 (History): Persistent Session History Ledger + Atelier-Framed 6-Hour Charge Power Graph -->
      <div class="kia-studio-col kia-tablet-reveal ${h !== "history" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">CHARGING SESSION HISTORY</span>
            <span class="kia-badge ${ee.length > 0 ? "sky" : ""}">
              ${ee.length > 0 ? `LAST ${ee.length}` : "READY"}
            </span>
          </div>
          ${ee.length > 0 ? l`
                <div class="sess-ledger">
                  ${ee.map((q) => {
    const ue = String(q.source || "VEHICLE").toUpperCase(), Pe = ue === "DCFC" ? "sky" : ue === "EVSE" ? "emerald" : "", Vt = Number(q.kwh || 0), Ct = Number(q.cost || 0), he = Number(q.start_soc), Le = Number(q.end_soc), ke = Number.isFinite(he) && Number.isFinite(Le) && Le > 0 ? `${Math.round(he)}% → ${Math.round(Le)}%` : "", se = Number(q.peak_kw || 0), De = String(q.location || "").trim(), vt = q.ended_at ? dt(q.ended_at) : "", Ht = [ke, se > 0.5 ? `${se.toFixed(1)} kW` : "", De, vt].filter(Boolean);
    return l`
                      <div class="sess-row">
                        <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
                          <div style="display:flex;align-items:center;gap:6px;">
                            <span class="kia-badge ${Pe}" style="padding:2px 7px;font-size:10px;">${ue}</span>
                            <span
                              style="font-size:12px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                            >
                              ${ke || De || "Completed Session"}
                            </span>
                          </div>
                          <div
                            style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                          >
                            ${Ht.filter((Wt) => Wt !== ke).join(" · ") || "Logged automatically"}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div style="font-size:13px;font-weight:800;color:var(--kia-text-primary);">
                            +${Vt.toFixed(1)} kWh
                          </div>
                          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);">
                            ${a}${Ct.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    `;
  })}
                </div>
              ` : l`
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
            <span class="kia-badge sky">${d ? "LIVE CURVE" : "6H HISTORY"}</span>
          </div>
          <kia-ha-card-embed
            frameless
            style="min-height:196px;"
            .hass=${e.hass}
            .cardConfig=${pe}
            fallbackText="6-Hour Charge Power graph unavailable."
          ></kia-ha-card-embed>
        </section>
      </div>
    </div>
  `;
}
function vr(i, e) {
  const t = e.prefix, a = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.skipNextDeparture, n = e.departureSlots, s = e.nextDeparture, o = e.departureComfortMode, c = i, u = Math.max(0, n.findIndex((V) => V.enabled)), v = typeof c._depSlotIdx == "number" ? c._depSlotIdx : u, d = Math.min(Math.max(0, v), Math.max(0, n.length - 1)), b = n[d] || {
    name: "Commute",
    enabled: !0,
    time: e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`),
    days: [0, 1, 2, 3, 4]
  }, h = (V) => {
    var G;
    g(i, "light"), c._depSlotIdx = V, (G = c.requestUpdate) == null || G.call(c);
  }, y = (V, G) => {
    e.callCockpit("update_config", { departure_slots: V }), G && e.setEntityValue("time", "departure_ready_by", G, `input_datetime.${t}_ready_by`);
  }, _ = (V) => {
    const G = n.map((J, re) => re === d ? { ...J, ...V } : J);
    y(G, d === 0 && V.time ? V.time : void 0);
  }, w = e.cockpitEntity("time", "departure_ready_by", `input_datetime.${t}_ready_by`), z = b.time || e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), T = ne(z), D = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), x = Math.round($e(i, `dep_lead:${t}`, D)), L = e.departureTemp, p = Math.round($e(i, `dep_temp:${t}`, L)), C = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), j = Math.round($e(i, `dep_buf:${t}`, C)), H = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), M = $e(i, `dep_home_kw:${t}`, H), A = Math.min(100, Math.max(0, e.num(`sensor.${t}_ev_battery_level`, 0))), P = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), K = Math.max(20, e.batteryKwh), N = A > 0 && A < P ? (P - A) / 100 * K : 0, F = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), $ = Math.max(0, Number.isFinite(F) ? F : N), W = $ > 0.2 ? Math.round($ / M * 60) : 0, Y = $ > 0.2 ? ne(Nt(z, -(j + W))) : "At Cap", f = ne(Nt(z, -x)), R = ["M", "T", "W", "T", "F", "S", "S"], I = b.days.length === 5 && [0, 1, 2, 3, 4].every((V) => b.days.includes(V)), B = b.days.length === 7, U = b.days.length === 2 && b.days.includes(5) && b.days.includes(6), Q = B ? "Every Day" : I ? "Mon–Fri" : U ? "Sat–Sun" : b.days.length === 0 ? "No days" : b.days.map((V) => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][V] || "").join(", "), m = a ? r || s.skipped ? "NEXT SKIPPED" : s.ready_by ? `${s.weekday ? `${s.weekday.toUpperCase()} ` : ""}${ne(s.ready_by)}` : `${Q.toUpperCase()} · ARMED` : "STANDBY", E = e.outdoorTemp, oe = [
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" }
  ], ce = [
    { val: "Auto by Weather", lbl: "Auto Weather", ic: "mdi:weather-partly-cloudy" },
    { val: "Winter Preset", lbl: "Winter", ic: "mdi:snowflake" },
    { val: "Summer Preset", lbl: "Summer", ic: "mdi:white-balance-sunny" },
    { val: "Cabin Only", lbl: "Cabin Only", ic: "mdi:fan" }
  ];
  return l`
    <div class="kia-studio">
      <!-- Column 1: Hero Toggle + Skip Next + Multi-Slot Schedule Editor + 3-Step Timeline -->
      <div class="kia-studio-col">
        <button
          type="button"
          class="kia-btn dep-hero-toggle ${a ? "active" : ""}"
          aria-pressed=${a}
          @click=${() => {
    g(i, "medium"), e.setEntityValue("switch", "departure_planner", !a, `input_boolean.${t}_departure_enabled`);
  }}
        >
          <div class="dep-icon-box">
            <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:21px"></ha-icon>
          </div>
          <div style="min-width:0;">
            <div style="font-size:15.5px;font-weight:800;">Departure Planner</div>
            <div
              style="font-size:11px;font-weight:600;margin-top:2px;color:${a ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${a ? r ? "Armed · Next departure skipped once" : "Active · Multi-slot cabin & charge automation" : "Tap to enable scheduled preconditioning & charge finish"}
            </div>
          </div>
          <span class="kia-badge ${a ? r ? "amber" : "emerald" : ""}">
            ${a ? r ? "SKIP 1×" : "ON" : "OFF"}
          </span>
        </button>

        ${a ? l`
              <button
                type="button"
                class="kia-btn kia-pill-btn ${r ? "active-amber" : ""}"
                style="height:38px;border-radius:14px;width:100%;font-size:11.5px;"
                aria-pressed=${r}
                @click=${() => {
    g(i, "light"), e.setEntityValue("switch", "skip_next_departure", !r), Z(
      i,
      r ? "Next departure restored." : "Next departure will be skipped once.",
      r ? "success" : "warning"
    );
  }}
              >
                <ha-icon icon=${r ? "mdi:calendar-remove" : "mdi:skip-next-circle-outline"} style="--mdc-icon-size:16px"></ha-icon>
                ${r ? "Skipping Next Departure · Tap to Resume" : "Skip Next Departure Only (1×)"}
              </button>
            ` : k}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="kia-eyebrow">DEPARTURE SCHEDULES</span>
            <span class="kia-badge ${a ? r ? "amber" : "emerald" : ""}">${m}</span>
          </div>

          <!-- 3-Slot Selector -->
          <div class="kia-grid-3" style="gap:7px;">
            ${n.map(
    (V, G) => l`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${G === d ? "active-sky" : ""}"
                  style="height:44px;border-radius:13px;flex-direction:column;gap:1px;padding:4px;"
                  aria-pressed=${G === d}
                  @click=${() => h(G)}
                >
                  <span style="font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">
                    <span
                      style="width:5px;height:5px;border-radius:999px;background:${V.enabled ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"};"
                    ></span>
                    ${V.name}
                  </span>
                  <span class="kia-num" style="font-size:10px;font-weight:600;opacity:0.82;">${ne(V.time)}</span>
                </button>
              `
  )}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;border-top:1px solid var(--kia-border-soft);">
            <span style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);">${b.name} Slot</span>
            <button
              type="button"
              class="kia-btn kia-badge ${b.enabled ? "emerald" : ""}"
              aria-pressed=${b.enabled}
              @click=${() => {
    g(i, "light"), _({ enabled: !b.enabled });
  }}
            >
              ${b.enabled ? "Slot Enabled" : "Slot Disabled"}
            </button>
          </div>

          <div style="display:grid;grid-template-columns:56px 1fr 56px;gap:8px;align-items:center;">
            <button
              type="button"
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
    g(i, "light"), _({ time: Nt(z, -15) });
  }}
            >
              -15m
            </button>
            <button
              type="button"
              class="kia-btn kia-num"
              style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:17px;font-weight:900;color:var(--kia-text-primary);width:100%;"
              @click=${() => {
    d === 0 && (g(i, "light"), cr(i, w));
  }}
            >
              ${T}
            </button>
            <button
              type="button"
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
    g(i, "light"), _({ time: Nt(z, 15) });
  }}
            >
              +15m
            </button>
          </div>

          <!-- 7-Day Schedule Pill Strip -->
          <div class="day-strip" role="group" aria-label="Schedule days">
            ${R.map((V, G) => {
    const J = b.days.includes(G);
    return l`
                <button
                  type="button"
                  class="kia-btn day-pill ${J ? "active" : ""}"
                  aria-pressed=${J}
                  @click=${() => {
      g(i, "light");
      const re = J ? b.days.filter((ee) => ee !== G) : [...b.days, G].sort((ee, X) => ee - X);
      _({ days: re });
    }}
                >
                  ${V}
                </button>
              `;
  })}
          </div>

          <div class="kia-grid-3" style="gap:7px;">
            ${oe.map(
    (V) => l`
                <button
                  type="button"
                  class="kia-btn dep-chip ${z.startsWith(V.val.slice(0, 5)) ? "active" : ""}"
                  @click=${() => {
      g(i, "light"), _({ time: V.val });
    }}
                >
                  ${V.lbl}
                </button>
              `
  )}
          </div>
        </section>

        <!-- Crisp 3-Step Departure Timeline Strip -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">DEPARTURE TIMELINE</span>
            <span class="kia-badge ${b.enabled && a ? "emerald" : ""}">${b.name.toUpperCase()}</span>
          </div>
          <div class="dep-timeline">
            <div class="dep-step">
              <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:17px;color:var(--kia-accent-emerald);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">EST. CHARGE</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${Y}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-emerald);margin-top:2px;">
                ${$ > 0.2 ? `+${$.toFixed(1)} kWh` : "Ready"}
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:fan" style="--mdc-icon-size:17px;color:var(--kia-accent-sky);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">PRECONDITION</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${f}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-sky);margin-top:2px;">
                ${p}${e.tempUnit} · -${x}m
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:flag-checkered" style="--mdc-icon-size:17px;color:var(--kia-accent-purple);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">READY BY</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${T}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-purple);margin-top:2px;">
                ${Q}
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
              ${Number.isFinite(E) ? `OUTSIDE ${Math.round(E)}${e.tempUnit}` : o.toUpperCase()}
            </span>
          </div>
          <div class="kia-grid-2" style="gap:7px;">
            ${ce.map((V) => {
    const G = o === V.val;
    return l`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${G ? "active-sky" : ""}"
                  style="height:38px;border-radius:12px;font-size:11px;"
                  aria-pressed=${G}
                  @click=${() => {
      g(i, "light"), e.setEntityValue("select", "departure_comfort_mode", V.val);
    }}
                >
                  <ha-icon icon=${V.ic} style="--mdc-icon-size:15px"></ha-icon>
                  ${V.lbl}
                </button>
              `;
  })}
          </div>
          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);line-height:1.4;">
            ${o === "Auto by Weather" ? "Automatically applies Winter preset in freezing weather, Summer preset in hot weather, or Cabin Only in mild weather." : o === "Winter Preset" ? "Always runs your saved Winter climate preset (defrost, heated wheel & seats) before departure." : o === "Summer Preset" ? "Always runs your saved Summer climate preset (cabin cooling & seat ventilation) before departure." : "Preconditions cabin temperature only without seat or wheel presets."}
          </div>
          ${e.workdayEntity || e.calendarEntity ? l`
                <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                  ${e.workdayEntity ? l`<span class="kia-badge">WORKDAY GUARD</span>` : k}
                  ${e.calendarEntity ? l`<span class="kia-badge sky">CALENDAR LINKED</span>` : k}
                </div>
              ` : k}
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
    const V = e.isFahrenheit ? 62 : 17, G = Math.max(V, p - 1);
    me(i, `dep_temp:${t}`, G), g(i, "light"), e.callCockpit("step_departure_temp", { delta: -1 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-orange);white-space:nowrap;padding:0 4px;"
              >
                ${p}${e.tempUnit}
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase departure cabin temperature"
                @click=${() => {
    const V = e.isFahrenheit ? 82 : 27, G = Math.min(V, p + 1);
    me(i, `dep_temp:${t}`, G), g(i, "light"), e.callCockpit("step_departure_temp", { delta: 1 });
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
    const V = Math.max(5, x - 5);
    me(i, `dep_lead:${t}`, V), g(i, "light"), e.setEntityValue("number", "departure_preconditioning_lead", V, `input_number.${t}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-sky);white-space:nowrap;padding:0 4px;"
              >
                ${x} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase climate preconditioning lead"
                @click=${() => {
    const V = Math.min(60, x + 5);
    me(i, `dep_lead:${t}`, V), g(i, "light"), e.setEntityValue("number", "departure_preconditioning_lead", V, `input_number.${t}_departure_lead`);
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
    const V = Math.max(0, j - 5);
    me(i, `dep_buf:${t}`, V), g(i, "light"), e.setEntityValue("number", "departure_charge_buffer", V, `input_number.${t}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:15px;font-weight:900;color:var(--kia-accent-emerald);"
              >
                ${j} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                aria-label="Increase charge finish buffer"
                @click=${() => {
    const V = Math.min(60, j + 5);
    me(i, `dep_buf:${t}`, V), g(i, "light"), e.setEntityValue("number", "departure_charge_buffer", V, `input_number.${t}_departure_buffer`);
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
    const V = Math.max(1.4, Number((M - 0.4).toFixed(1)));
    me(i, `dep_home_kw:${t}`, V), g(i, "light"), e.setEntityValue("number", "home_charge_rate", V, `input_number.${t}_home_charge_kw`);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                </button>
                <span class="kia-step-val" style="font-size:12px;">${M.toFixed(1)} kW</span>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase home charger power"
                  @click=${() => {
    const V = Math.min(19.2, Number((M + 0.4).toFixed(1)));
    me(i, `dep_home_kw:${t}`, V), g(i, "light"), e.setEntityValue("number", "home_charge_rate", V, `input_number.${t}_home_charge_kw`);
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
function ur(i, e) {
  const t = e.prefix, a = e.raw(`device_tracker.${t}_location`), r = (a == null ? void 0 : a.attributes) || {}, n = e.geocodedLocation, s = Number(r.latitude), o = Number(r.longitude), c = Number.isFinite(s) && Number.isFinite(o), u = c ? `https://maps.apple.com/?daddr=${s},${o}&dirflg=w` : "", v = c ? `https://www.google.com/maps/dir/?api=1&destination=${s},${o}` : "", d = e.parkedDuration, b = d.toLowerCase() === "driving", h = d ? b ? "DRIVING" : d.toLowerCase() === "just parked" ? "JUST PARKED" : `PARKED · ${d}` : "", y = dt(e.str(`sensor.${t}_last_updated_at`) || (a == null ? void 0 : a.last_updated)), w = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: `device_tracker.${t}_location` }]
  };
  return l`
    <div class="kia-studio">
      <!-- Column 1: Closer 1:1 Interactive Native Home Assistant Map (zoom 17) -->
      <div class="kia-studio-col">
        <kia-ha-card-embed
          style="--kia-embed-radius:20px;"
          .hass=${e.hass}
          .cardConfig=${w}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>
      </div>

      <!-- Column 2: Parked Status + Quick Find Actions + Navigation + Telemetry & GPS Refresh -->
      <div class="kia-studio-col">
        <section class="kia-card" style="padding:15px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;width:100%;">
            <div style="min-width:0;text-align:left;">
              <div style="font-size:14.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${n.primaryTitle}
              </div>
              <div class="loc-sub-clamp">${n.subtitle}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
              <span class="kia-badge ${e.locked ? "emerald" : "amber"}">${e.locked ? "SECURED" : "UNLOCKED"}</span>
              ${h ? l`<span class="kia-badge ${b ? "sky" : ""}">${h}</span>` : k}
            </div>
          </div>
        </section>

        ${e.capabilities.hazard_lights || e.capabilities.horn_lights ? l`
              <div class=${e.capabilities.hazard_lights && e.capabilities.horn_lights ? "kia-grid-2" : ""}>
                ${e.capabilities.hazard_lights ? l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
                        @click=${() => {
    g(i, "light"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    });
  }}
                      >
                        <ha-icon icon="mdi:alarm-light-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-sky)"></ha-icon>
                        Flash Lights
                      </button>
                    ` : k}
                ${e.capabilities.horn_lights ? l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
                        @click=${() => {
    Ge(i, {
      title: "Sound Horn & Flash Lights?",
      message: `Trigger remote horn and hazard lights on ${e.liveVehicleName} to help locate it nearby.`,
      confirmLabel: "Horn & Lights",
      tone: "amber",
      onConfirm: () => {
        g(i, "heavy"), e.callCockpit("safe_action", {
          target_action: "button.press",
          target_entity: `button.${t}_start_hazard_lights_and_horn`
        });
      }
    });
  }}
                      >
                        <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-amber)"></ha-icon>
                        Horn &amp; Lights
                      </button>
                    ` : k}
              </div>
            ` : k}

        ${c ? l`
              <div class="kia-grid-2">
                <a
                  class="kia-btn kia-pill-btn active-sky map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${u}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:apple" style="--mdc-icon-size:17px"></ha-icon>
                  Apple Maps
                </a>
                <a
                  class="kia-btn kia-pill-btn active-emerald map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${v}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:17px"></ha-icon>
                  Google Maps
                </a>
              </div>
            ` : k}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">TELEMETRY &amp; GPS</span>
            <span class="kia-badge ${c ? "emerald" : ""}">${c ? "GPS FIX" : "NO FIX"}</span>
          </div>
          <div class="kia-grid-2" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">LAST SYNC</div>
              <div class="kia-tile-val" style="font-size:14px;color:var(--kia-text-primary);">${y}</div>
              <div class="kia-tile-sub">Kia Connect</div>
            </div>
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">STATUS</div>
              <div class="kia-tile-val" style="font-size:14px;color:${b ? "var(--kia-accent-sky)" : "var(--kia-text-primary)"};">
                ${b ? "Driving" : d || "Parked"}
              </div>
              <div class="kia-tile-sub">${e.locked ? "Doors locked" : "Doors unlocked"}</div>
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn"
            style="height:42px;border-radius:999px;width:100%;font-size:12px;"
            @click=${() => {
    g(i, "medium"), e.callCockpit("refresh_vehicle");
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
function mr(i, e) {
  const t = e.prefix, a = e.liveVehicleName, r = e.heroImage, n = e.themeMode, s = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), o = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), c = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), u = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), v = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), d = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), b = e.currency, h = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), y = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), _ = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), w = $e(i, `cfg_home_kw:${t}`, _), z = Math.min(100, Math.max(0, Math.round(e.num(`sensor.${t}_ev_battery_level`, 74)))), T = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), D = i, x = D._cfgTab || "appearance", L = (m) => {
    var E;
    g(i, "light"), D._cfgTab = m, (E = D.requestUpdate) == null || E.call(D);
  }, p = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ], C = 731, j = 324, H = v > 5 ? v : 27.6, M = d > 10 ? d : 46, A = H / 100 * C, P = M / 100 * j, K = c.toLowerCase() === "right", N = K ? 12 : -12, F = K ? C - 74 : 74, $ = K ? F - 12 : F + 12, W = K ? `M ${$} 196 C ${$ - 18} 256, ${Math.min(C - 110, A + 52)} ${Math.max(P + 76, 232)}, ${A + 20} ${P + 32} C ${A + 12} ${P + 16}, ${A + 6} ${P + 6}, ${A} ${P}` : `M ${$} 196 C ${$ + 18} 256, ${Math.max(110, A - 52)} ${Math.max(P + 76, 232)}, ${A - 20} ${P + 32} C ${A - 12} ${P + 16}, ${A - 6} ${P + 6}, ${A} ${P}`, Y = K ? `M ${C + 8} 242 C ${C - 64} 256, ${Math.min(C - 90, A + 72)} 240, ${A + 30} ${P + 34} C ${A + 18} ${P + 18}, ${A + 9} ${P + 6}, ${A} ${P}` : `M -8 242 C 64 256, ${Math.max(90, A - 72)} 240, ${A - 30} ${P + 34} C ${A - 18} ${P + 18}, ${A - 9} ${P + 6}, ${A} ${P}`, f = (m) => ae`
    <path d=${m} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${m} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${m} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${m} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `, R = n === "Light" ? "ALABASTER" : n === "Dark" ? "MIDNIGHT" : "AUTO · LIVE", I = e.socBarStyle === "Minimalist" ? "linear-gradient(90deg,light-dark(#64748b,#94a3b8),light-dark(#1e293b,#f1f5f9))" : e.socBarStyle === "Mint-Emerald" ? "linear-gradient(90deg,light-dark(#0d9488,#2dd4bf),light-dark(#10b981,#34d399))" : "linear-gradient(90deg,light-dark(#15803d,#16a34a),light-dark(#22c55e,#4ade80))", B = (m) => l`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${a}</span>
        ${m ? l`
              <span class="kia-badge amber kia-num">
                Port ${H.toFixed(1)}%, ${M.toFixed(1)}% · ${K ? "Right" : "Left"}
              </span>
            ` : l`<span class="kia-badge sky">${R}</span>`}
      </div>
      <div class="cfg-preview-stage">
        <img
          class="cfg-preview-img"
          src=${r}
          alt=${a}
          @error=${(E) => {
    const oe = E.target;
    oe.src.endsWith(fe) || (oe.src = fe);
  }}
        />
        <svg class="cfg-preview-svg" viewBox="0 0 731 324">
          ${s === "Wallbox" ? ae`
                <rect x=${F - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                <rect x=${F - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                <rect x=${F - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                <circle cx=${F} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                <circle cx=${F} cy="143" r="4" fill="#86efac" />
                ${f(W)}
                <path d="M ${A + N} ${P + 11} L ${A + N * 0.25} ${P + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
              ` : s === "Tether" ? ae`
                  ${f(Y)}
                  <path d="M ${A + N} ${P + 11} L ${A + N * 0.25} ${P + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                ` : ae`
                  <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                  <g transform="translate(${A} ${P})">
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                  </g>
                `}
          <circle cx=${A} cy=${P} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
          <circle cx=${A} cy=${P} r="2.8" fill="#86efac" />
          ${m ? ae`
                <line
                  x1=${A}
                  y1="0"
                  x2=${A}
                  y2=${j}
                  stroke-width=${u ? 1.5 : 0.9}
                  stroke-dasharray="5 5"
                  opacity=${u ? 0.85 : 0.38}
                  stroke="var(--kia-accent-amber)"
                />
                <line
                  x1="0"
                  y1=${P}
                  x2=${C}
                  y2=${P}
                  stroke-width=${u ? 1.5 : 0.9}
                  stroke-dasharray="5 5"
                  opacity=${u ? 0.85 : 0.38}
                  stroke="var(--kia-accent-amber)"
                />
                <circle
                  cx=${A}
                  cy=${P}
                  r="18"
                  fill="none"
                  stroke-width=${u ? 2 : 1.2}
                  opacity=${u ? 0.95 : 0.48}
                  stroke="var(--kia-accent-amber)"
                />
              ` : k}
        </svg>
      </div>
    </section>
  `, U = e.evseCustomEntities, Q = e.smartCharge;
  return l`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Configuration sections"
        @keydown=${Ft}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${x === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${x === "appearance"}
          @click=${() => L("appearance")}
        >
          Appearance
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${x === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${x === "vehicle"}
          @click=${() => L("vehicle")}
        >
          Vehicle
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${x === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${x === "charger"}
          @click=${() => L("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${x === "appearance" ? l`
            <div class="kia-studio-col">
              ${B(!1)}

              <!-- Live SoC Bar & Layout Preview (balances Col 1 against Col 2 on tablet) -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">SOC BAR &amp; LAYOUT PREVIEW</span>
                  <span class="kia-badge">${e.socBarStyle.toUpperCase()}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;">
                    <span class="kia-num" style="font-size:20px;font-weight:900;color:var(--kia-text-primary);">${z}%</span>
                    <span class="kia-num" style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">AC Limit ${T}%</span>
                  </div>
                  <div
                    style="position:relative;height:9px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;"
                  >
                    <div style="width:${z}%;height:100%;border-radius:999px;background:${I};"></div>
                    <div
                      style="position:absolute;top:0;bottom:0;left:${Math.min(98, T)}%;width:2px;background:var(--kia-text-primary);opacity:0.75;"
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
                  <span style="font-weight:800;color:var(--kia-text-primary);">${e.tabletLayout}</span>
                </div>
              </section>
            </div>

            <div class="kia-studio-col">
              <!-- Appearance & Theme -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
                  <span class="kia-badge sky">${R}</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { m: "Auto", ic: "mdi:theme-light-dark" },
    { m: "Dark", ic: "mdi:weather-night" },
    { m: "Light", ic: "mdi:white-balance-sunny" }
  ].map(
    (m) => l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${n === m.m ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${n === m.m}
                        @click=${() => {
      g(i, "light"), e.setEntityValue("select", "theme_mode", m.m, `input_select.${t}_theme_mode`);
    }}
                      >
                        <ha-icon icon=${m.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${m.m}
                      </button>
                    `
  )}
                </div>

                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span class="kia-eyebrow">SOC BAR STYLE</span>
                  <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted);">Blue = DC Fast</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    {
      val: "Classic EV",
      activeStyle: "background:color-mix(in srgb,var(--kia-accent-emerald) 16%,transparent);border-color:var(--kia-accent-emerald);color:light-dark(#15803d,#ffffff);"
    },
    {
      val: "Minimalist",
      activeStyle: "background:light-dark(rgba(51,65,85,0.12),rgba(226,232,240,0.16));border-color:light-dark(#334155,#e2e8f0);color:light-dark(#111827,#ffffff);"
    },
    {
      val: "Mint-Emerald",
      activeStyle: "background:light-dark(rgba(13,148,136,0.12),rgba(45,212,191,0.18));border-color:light-dark(#0d9488,#2dd4bf);color:light-dark(#0f766e,#ffffff);"
    }
  ].map((m) => {
    const E = e.socBarStyle === m.val;
    return l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:36px;font-size:10.5px;padding:0 4px;${E ? m.activeStyle : ""}"
                        aria-pressed=${E}
                        @click=${() => {
      g(i, "light"), e.callCockpit("update_config", { soc_bar_style: m.val });
    }}
                      >
                        ${m.val}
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
                  ${[
    { val: "Auto", lbl: "Auto" },
    { val: "2-Col Split", lbl: "2-Col Split" },
    { val: "Hero Focus", lbl: "Hero Focus" },
    { val: "3-Col Wide", lbl: "3-Col Wide" }
  ].map((m) => {
    const E = e.tabletLayout === m.val;
    return l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${E ? "active-sky" : ""}"
                        style="height:36px;font-size:10px;padding:0 3px;"
                        aria-pressed=${E}
                        @click=${() => {
      g(i, "light"), e.setEntityValue("select", "tablet_layout", m.val), e.callCockpit("update_config", { tablet_layout: m.val });
    }}
                      >
                        ${m.lbl}
                      </button>
                    `;
  })}
                </div>
              </section>

              <!-- Closure Alerts & Currency -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                <div class="kia-eyebrow">CLOSURE ALERTS &amp; CURRENCY</div>
                <div class="kia-grid-2" style="gap:7px;">
                  ${[
    { cs: "Silhouette Pins", ic: "mdi:map-marker-radius-outline" },
    { cs: "Universal Pill", ic: "mdi:tag-outline" }
  ].map(
    (m) => l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${o === m.cs ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${o === m.cs}
                        @click=${() => {
      g(i, "light"), e.setEntityValue("select", "closure_indicator_style", m.cs, `input_select.${t}_closure_style`);
    }}
                      >
                        <ha-icon icon=${m.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${m.cs}
                      </button>
                    `
  )}
                </div>

                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                  ${["$", "€", "£", "C$", "A$"].map(
    (m) => l`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${b === m ? "active-emerald" : ""}"
                        style="height:34px;padding:0;font-size:11.5px;"
                        aria-pressed=${b === m}
                        @click=${() => {
      g(i, "light"), e.setEntityValue("select", "currency_symbol", m, `input_select.${t}_currency`);
    }}
                      >
                        ${m}
                      </button>
                    `
  )}
                </div>
              </section>
            </div>
          ` : x === "vehicle" ? l`
              <div class="kia-studio-col">
                ${B(!0)}

                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;">
                      <span>Port Horizontal (X)</span>
                      <span class="kia-num">${H.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="95"
                      step="0.2"
                      aria-label="Port Horizontal X Offset"
                      .value=${String(H)}
                      @change=${(m) => {
    const E = Number(m.target.value);
    e.setEntityValue("number", "charge_port_x_offset", E, `input_number.${t}_port_x`);
  }}
                    />
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;margin-top:4px;">
                      <span>Port Vertical (Y)</span>
                      <span class="kia-num">${M.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="0.2"
                      aria-label="Port Vertical Y Offset"
                      .value=${String(M)}
                      @change=${(m) => {
    const E = Number(m.target.value);
    e.setEntityValue("number", "charge_port_y_offset", E, `input_number.${t}_port_y`);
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
                    ${[
    { st: "Tether", ic: "mdi:sine-wave" },
    { st: "Wallbox", ic: "mdi:ev-station" },
    { st: "Beacon", ic: "mdi:broadcast" }
  ].map(
    (m) => l`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${s === m.st ? "active-emerald" : ""}"
                          style="height:36px;font-size:11px;"
                          aria-pressed=${s === m.st}
                          @click=${() => {
      g(i, "light"), e.setEntityValue("select", "charge_animation_style", m.st, `input_select.${t}_charge_anim_style`);
    }}
                        >
                          <ha-icon icon=${m.ic} style="--mdc-icon-size:15px"></ha-icon>
                          ${m.st}
                        </button>
                      `
  )}
                  </div>

                  <div class="kia-grid-3" style="gap:7px;">
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${c === "Left" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${c === "Left"}
                      @click=${() => {
    g(i, "light"), e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Left
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${c === "Right" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${c === "Right"}
                      @click=${() => {
    g(i, "light"), e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Right
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${u ? "active-amber" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${u}
                      @click=${() => {
    g(i, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !u, `input_boolean.${t}_calibrate_port`);
  }}
                    >
                      <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:15px"></ha-icon>
                      Crosshair
                    </button>
                  </div>

                  <div class="kia-grid-4" style="gap:7px;">
                    ${p.map(
    (m) => l`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${a.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                          style="height:34px;font-size:10.5px;padding:0 4px;"
                          @click=${() => {
      g(i, "medium"), e.callCockpit("apply_model_preset", { model: m.id });
    }}
                        >
                          ${m.label}
                        </button>
                      `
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
                        .value=${a}
                        @change=${(m) => {
    const E = m.target.value.trim();
    E && e.callCockpit("update_config", { vehicle_name: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-hero">Hero Image Path</label>
                      <input
                        id="kia-cfg-hero"
                        type="text"
                        .value=${r}
                        placeholder=${fe}
                        @change=${(m) => {
    const E = m.target.value.trim();
    E && e.callCockpit("update_config", { hero_image: E });
  }}
                      />
                    </div>
                  </div>
                </section>
              </div>
            ` : l`
              <div class="kia-studio-col">
                <!-- Pack, Energy Rates & Alerts -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                    <button
                      type="button"
                      class="kia-btn kia-badge ${h ? "emerald" : ""}"
                      aria-pressed=${h}
                      @click=${() => {
    g(i, "light"), e.setEntityValue("switch", "alerts", !h, `input_boolean.${t}_notifications`);
  }}
                    >
                      ${h ? "Push Alerts ON" : "Push Alerts OFF"}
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
                        .value=${String(e.batteryKwh)}
                        @change=${(m) => {
    const E = Number(m.target.value);
    Number.isFinite(E) && e.callCockpit("update_config", { battery_kwh: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-acrate">AC Rate (${b})</label>
                      <input
                        id="kia-cfg-acrate"
                        type="number"
                        step="0.005"
                        min="0"
                        max="2"
                        .value=${String(e.electricityRate)}
                        @change=${(m) => {
    const E = Number(m.target.value);
    Number.isFinite(E) && e.callCockpit("update_config", { electricity_rate: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-dcrate">DC Rate (${b})</label>
                      <input
                        id="kia-cfg-dcrate"
                        type="number"
                        step="0.01"
                        min="0"
                        max="3"
                        .value=${String(e.dcRate)}
                        @change=${(m) => {
    const E = Number(m.target.value);
    Number.isFinite(E) && e.callCockpit("update_config", { dc_rate: E });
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
    const m = Math.max(1.4, Number((w - 0.2).toFixed(1)));
    me(i, `cfg_home_kw:${t}`, m), g(i, "light"), e.setEntityValue("number", "home_charge_rate", m, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val kia-num" style="font-size:12px;">${w.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Increase home charger power"
                            @click=${() => {
    const m = Math.min(19.2, Number((w + 0.2).toFixed(1)));
    me(i, `cfg_home_kw:${t}`, m), g(i, "light"), e.setEntityValue("number", "home_charge_rate", m, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div class="kia-grid-4" style="gap:6px;">
                      ${[7.2, 9.6, 11.5, 19.2].map(
    (m) => l`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${Math.abs(w - m) < 0.09 ? "active-sky" : ""}"
                            style="height:32px;font-size:10.5px;padding:0 2px;"
                            @click=${() => {
      me(i, `cfg_home_kw:${t}`, m), g(i, "light"), e.setEntityValue("number", "home_charge_rate", m, `input_number.${t}_home_charge_kw`);
    }}
                          >
                            ${m} kW
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills -->
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:11.5px;font-weight:800;">Low 12V Warning Threshold</span>
                      <span class="kia-badge amber kia-num">${y}%</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                      ${[50, 55, 60, 65, 70].map(
    (m) => l`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${y === m ? "active-amber" : ""}"
                            style="height:34px;font-size:11px;padding:0;"
                            aria-pressed=${y === m}
                            @click=${() => {
      g(i, "light"), e.setEntityValue("number", "low_12v_warning_threshold", m, `input_number.${t}_low_12v`);
    }}
                          >
                            ${m}%
                          </button>
                        `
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
                        .value=${Q.tariffEntity}
                        placeholder="sensor.electricity_price"
                        @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { tariff_entity: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-solar">Solar Surplus Sensor</label>
                      <input
                        id="kia-cfg-solar"
                        type="text"
                        .value=${Q.solarEntity}
                        placeholder="sensor.solar_export_kw"
                        @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { solar_surplus_entity: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-weather">Outdoor Weather</label>
                      <input
                        id="kia-cfg-weather"
                        type="text"
                        .value=${e.weatherEntity}
                        placeholder="weather.home"
                        @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { weather_entity: E });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-workday">Workday Sensor</label>
                      <input
                        id="kia-cfg-workday"
                        type="text"
                        .value=${e.workdayEntity}
                        placeholder="binary_sensor.workday_sensor"
                        @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { workday_entity: E });
  }}
                      />
                    </div>
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-calendar">Departure Calendar</label>
                    <input
                      id="kia-cfg-calendar"
                      type="text"
                      .value=${e.calendarEntity}
                      placeholder="calendar.commute"
                      @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { calendar_entity: E });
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
                    <span class="kia-badge ${e.evseEnabled ? "emerald" : ""}">
                      ${e.evseEnabled ? "EVSE LINKED" : "VEHICLE ONLY"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn active-sky"
                      style="height:40px;border-radius:12px;"
                      @click=${() => {
    g(i, "medium"), e.callCockpit("auto_detect_evse"), Z(i, "Scanning Home Assistant for compatible EVSE entities…", "info");
  }}
                    >
                      <ha-icon icon="mdi:radar" style="--mdc-icon-size:16px"></ha-icon>
                      Auto-Detect
                    </button>

                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${e.evseEnabled ? "active-emerald" : ""}"
                      style="height:40px;border-radius:12px;"
                      aria-pressed=${e.evseEnabled}
                      @click=${() => {
    g(i, "light"), e.callCockpit("update_config", { evse_enabled: !e.evseEnabled });
  }}
                    >
                      <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:16px"></ha-icon>
                      ${e.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
                    </button>
                  </div>

                  ${e.evseEnabled ? l`
                        <div class="cfg-input-grid">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-brand">Charger Brand</label>
                            <select
                              id="kia-cfg-evse-brand"
                              .value=${e.evsePreset}
                              @change=${(m) => {
    const E = m.target.value;
    e.callCockpit("update_config", { evse_preset: E });
  }}
                            >
                              ${[
    { id: "chargepoint", lbl: "ChargePoint" },
    { id: "wallbox", lbl: "Wallbox" },
    { id: "tesla", lbl: "Tesla Wall Connector" },
    { id: "ocpp", lbl: "OCPP" },
    { id: "openevse", lbl: "OpenEVSE" },
    { id: "emporia", lbl: "Emporia" },
    { id: "easee", lbl: "Easee" },
    { id: "zaptec", lbl: "Zaptec" },
    { id: "custom", lbl: "Custom" }
  ].map(
    (m) => l`<option value=${m.id} ?selected=${e.evsePreset === m.id}>${m.lbl}</option>`
  )}
                            </select>
                          </div>

                          <div class="cfg-field">
                            <label for="kia-cfg-evse-prefix">Entity Prefix</label>
                            <input
                              id="kia-cfg-evse-prefix"
                              type="text"
                              .value=${e.evsePrefix}
                              placeholder="e.g. home_charger"
                              @change=${(m) => {
    const E = m.target.value.trim().toLowerCase();
    e.callCockpit("update_config", { evse_prefix: E });
  }}
                            />
                          </div>
                        </div>

                        <div class="cfg-field">
                          <label for="kia-cfg-evse-name">Display Name</label>
                          <input
                            id="kia-cfg-evse-name"
                            type="text"
                            .value=${e.evseName}
                            placeholder="Home Charger"
                            @change=${(m) => {
    const E = m.target.value.trim();
    E && e.callCockpit("update_config", { evse_name: E });
  }}
                          />
                        </div>

                        ${e.evsePreset === "custom" ? l`
                              <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-pow">Power Sensor</label>
                                  <input
                                    id="kia-cfg-evse-pow"
                                    type="text"
                                    .value=${U.power}
                                    placeholder="sensor.evse_power"
                                    @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_power_entity: E });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-eng">Energy Sensor</label>
                                  <input
                                    id="kia-cfg-evse-eng"
                                    type="text"
                                    .value=${U.energy}
                                    placeholder="sensor.evse_energy"
                                    @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_energy_entity: E });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-st">Status Sensor</label>
                                  <input
                                    id="kia-cfg-evse-st"
                                    type="text"
                                    .value=${U.status}
                                    placeholder="sensor.evse_status"
                                    @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_status_entity: E });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-cost">Cost Sensor</label>
                                  <input
                                    id="kia-cfg-evse-cost"
                                    type="text"
                                    .value=${U.cost}
                                    placeholder="sensor.evse_cost"
                                    @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_cost_entity: E });
  }}
                                  />
                                </div>
                              </div>
                            ` : k}

                        <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-ctrl">EVSE Control Switch</label>
                            <input
                              id="kia-cfg-evse-ctrl"
                              type="text"
                              .value=${U.control}
                              placeholder="switch.evse_charging"
                              @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_control_entity: E });
  }}
                            />
                          </div>
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-amp">EVSE Amps Entity</label>
                            <input
                              id="kia-cfg-evse-amp"
                              type="text"
                              .value=${U.amp}
                              placeholder="number.evse_max_amps"
                              @change=${(m) => {
    const E = m.target.value.trim();
    e.callCockpit("update_config", { evse_amp_entity: E });
  }}
                            />
                          </div>
                        </div>
                      ` : k}
                </section>
              </div>
            `}
    </div>
  `;
}
var gr = Object.defineProperty, br = Object.getOwnPropertyDescriptor, si = (i, e, t, a) => {
  for (var r = a > 1 ? void 0 : a ? br(e, t) : e, n = i.length - 1, s; n >= 0; n--)
    (s = i[n]) && (r = (a ? s(e, t, r) : s(r)) || r);
  return a && r && gr(e, t, r), r;
};
const hr = ["EV9", "EV6", "Niro EV", "EV3"], kr = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let $t = class extends Ke {
  setConfig(i) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/kia_ev_cockpit/assets/ev9.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      ...i,
      type: i.type || "custom:kia-ev-cockpit-card"
    };
  }
  _update(i) {
    if (!this.config) return;
    const e = { ...this.config, ...i };
    this.config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    if (!this.config) return l``;
    const i = lt(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", a = this.config.hero_image || "/kia_ev_cockpit/assets/ev9.png", r = this.config.theme_mode || "Auto", n = this.config.layout || "auto", s = this.config.view || "cockpit";
    return l`
      <form class="ed-form" @submit=${(o) => o.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${i.length > 0 ? l`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${i.map(
      (o) => l`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${e === o.prefix ? "active-sky" : ""}"
                          @click=${() => this._update({
        vehicle_prefix: o.prefix,
        vehicle_name: o.name,
        hero_image: o.heroImage
      })}
                        >
                          <ha-icon icon="mdi:car-electric" style="--mdc-icon-size:14px"></ha-icon>
                          ${o.name} (${o.prefix})
                        </button>
                      `
    )}
                  </div>
                </div>
              ` : k}

          <div class="field">
            <label class="field-lbl" for="kia-prefix">Kia UVO Entity Prefix</label>
            <input
              id="kia-prefix"
              name="vehicle_prefix"
              type="text"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="kia-prefix-help"
              .value=${e}
              @input=${(o) => this._update({
      vehicle_prefix: o.target.value.trim().toLowerCase()
    })}
            />
            <span id="kia-prefix-help" class="hint">
              Matches <code>sensor.&lt;prefix&gt;_ev_battery_level</code> (for example, <code>ev9</code> or <code>ev6</code>).
            </span>
          </div>

          <div class="field">
            <label class="field-lbl" for="kia-name">Vehicle Display Name</label>
            <div class="kia-grid-4" style="margin-bottom:4px;">
              ${hr.map(
      (o) => l`
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${t === o ? "active-sky" : ""}"
                    style="height:34px;font-size:11px;"
                    @click=${() => this._update({ vehicle_name: o })}
                  >
                    ${o}
                  </button>
                `
    )}
            </div>
            <input
              id="kia-name"
              name="vehicle_name"
              type="text"
              .value=${t}
              @input=${(o) => this._update({ vehicle_name: o.target.value })}
            />
          </div>

          <div class="field">
            <label class="field-lbl" for="kia-hero">Custom Hero Image Path</label>
            <input
              id="kia-hero"
              name="hero_image"
              type="text"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-describedby="kia-hero-help"
              .value=${a}
              @input=${(o) => this._update({ hero_image: o.target.value.trim() })}
            />
            <span id="kia-hero-help" class="hint">
              Transparent PNG hosted in <code>/config/www/...</code> (served at <code>/local/...</code>).
            </span>
            <div class="hero-preview">
              <img class="hero-thumb" src=${a} alt=${t} />
              <div style="font-size:11px;color:var(--kia-text-secondary);min-width:0;overflow:hidden;text-overflow:ellipsis;">
                Live preview: <strong>${a}</strong>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Display &amp; Layout</legend>

          <div class="field">
            <label class="field-lbl" for="kia-view">Card View</label>
            <select
              id="kia-view"
              name="view"
              .value=${s}
              @change=${(o) => this._update({ view: o.target.value })}
            >
              ${kr.map(
      (o) => l`<option value=${o.value} ?selected=${s === o.value}>${o.label}</option>`
    )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Interface Version (Side-by-Side)</span>
            <div class="radio-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));" role="radiogroup" aria-label="Interface Version">
              ${[
      { id: "4.1", label: "v4.1 Classic" },
      { id: "4.2", label: "v4.2 Atelier" }
    ].map(
      (o) => {
        var c;
        return l`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="ui_version"
                      value=${o.id}
                      .checked=${(((c = this.config) == null ? void 0 : c.ui_version) || "4.1") === o.id}
                      @change=${() => this._update({ ui_version: o.id })}
                    />
                    <span>${o.label}</span>
                  </label>
                `;
      }
    )}
            </div>
            <span class="hint">
              Run v4.1 and v4.2 side-by-side on separate dashboards backed by one integration.
            </span>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${["Auto", "Light", "Dark"].map(
      (o) => l`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="theme_mode"
                      value=${o}
                      .checked=${r === o}
                      @change=${() => this._update({ theme_mode: o })}
                    />
                    <span>${o}</span>
                  </label>
                `
    )}
            </div>
          </div>

          <div class="field">
            <span class="field-lbl">Responsive Grid Density</span>
            <div class="radio-grid" role="radiogroup" aria-label="Responsive Grid Density">
              ${[
      { id: "auto", label: "Auto" },
      { id: "compact", label: "1-Col" },
      { id: "wide", label: "3-Col" }
    ].map(
      (o) => l`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="layout"
                      value=${o.id}
                      .checked=${n === o.id}
                      @change=${() => this._update({ layout: o.id })}
                    />
                    <span>${o.label}</span>
                  </label>
                `
    )}
            </div>
          </div>
        </fieldset>
      </form>
    `;
  }
};
$t.styles = [
  Yi,
  Ee`
      .ed-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 4px 2px 8px;
        color: var(--kia-text-primary);
      }

      fieldset {
        border: 1px solid var(--kia-border);
        border-radius: 14px;
        padding: 12px;
        margin: 0;
        background: var(--kia-surface-card);
        display: flex;
        flex-direction: column;
        gap: 11px;
      }

      legend {
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 0.10em;
        text-transform: uppercase;
        color: var(--kia-accent-sky);
        padding: 0 6px;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      label.field-lbl {
        font-size: 12px;
        font-weight: 800;
        color: var(--kia-text-primary);
      }

      .hint {
        font-size: 11px;
        color: var(--kia-text-secondary);
      }

      input[type="text"],
      select {
        font: inherit;
        font-size: max(1rem, 1em);
        min-height: 44px;
        padding: 8px 11px;
        border-radius: 10px;
        border: 1px solid var(--kia-border);
        background: var(--kia-inset);
        color: var(--kia-text-primary);
        width: 100%;
      }

      input[type="text"]:focus-visible,
      select:focus-visible {
        outline: 2px solid var(--kia-accent-sky);
        outline-offset: 2px;
      }

      .chip-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .radio-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }

      .radio-pill {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 42px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid var(--kia-border);
        background: var(--kia-inset);
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }

      .radio-pill:has(input:checked) {
        color: var(--kia-accent-sky);
        background: color-mix(in srgb, var(--kia-accent-sky) 14%, transparent);
        border-color: color-mix(in srgb, var(--kia-accent-sky) 48%, transparent);
      }

      .radio-pill input[type="radio"] {
        accent-color: var(--kia-accent-sky);
        margin: 0;
      }

      .hero-preview {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 12px;
        background: var(--kia-inset-alt);
        border: 1px solid var(--kia-border-soft);
      }

      .hero-thumb {
        width: 72px;
        height: 42px;
        object-fit: contain;
        border-radius: 8px;
        background: light-dark(#eceef2, #0b1524);
        flex-shrink: 0;
      }
    `
];
si([
  Oe({ attribute: !1 })
], $t.prototype, "hass", 2);
si([
  Oe({ attribute: !1 })
], $t.prototype, "config", 2);
$t = si([
  ni("kia-ev-cockpit-editor")
], $t);
var fr = Object.defineProperty, yr = Object.getOwnPropertyDescriptor, pt = (i, e, t, a) => {
  for (var r = a > 1 ? void 0 : a ? yr(e, t) : e, n = i.length - 1, s; n >= 0; n--)
    (s = i[n]) && (r = (a ? s(e, t, r) : s(r)) || r);
  return a && r && fr(e, t, r), r;
};
let rt = null;
function xr() {
  if (rt) return rt;
  const i = window.loadCardHelpers;
  return typeof i != "function" ? (rt = Promise.resolve(null), rt) : (rt = i().catch(() => null), rt);
}
let Ve = class extends Ke {
  constructor() {
    super(...arguments), this.fallbackText = "Loading Home Assistant card…", this.fillHeight = !1, this._failed = !1, this._card = null, this._configKey = "", this._buildSeq = 0;
  }
  updated(i) {
    const e = this.cardConfig ? JSON.stringify(this.cardConfig) : "";
    if (i.has("cardConfig") && e !== this._configKey || i.has("fillHeight")) {
      this._configKey = e, this._mountCard();
      return;
    }
    i.has("hass") && this._card && this.hass && (this._card.hass = this.hass);
  }
  async _mountCard() {
    const i = this.renderRoot.querySelector(".embed-host");
    if (!i || !this.cardConfig) return;
    const e = ++this._buildSeq, t = await xr();
    if (e === this._buildSeq) {
      if (!t) {
        this._failed = !0;
        return;
      }
      try {
        const a = await Promise.resolve(t.createCardElement(this.cardConfig));
        if (e !== this._buildSeq) return;
        this.fillHeight && (a.layout = "grid"), this.hass && (a.hass = this.hass), i.replaceChildren(a), this._card = a, this._failed = !1, this.fillHeight && requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      } catch {
        this._failed = !0;
      }
    }
  }
  render() {
    return l`
      <div class="embed-host">
        ${this._failed ? l`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
};
Ve.styles = Ee`
    :host {
      display: block;
      width: 100%;
      border-radius: var(--kia-embed-radius, 18px);
      overflow: hidden;
      border: 1px solid var(--kia-border, rgba(255, 255, 255, 0.1));
      box-shadow: var(--kia-shadow-card, none);
      background: var(--kia-surface-card, #0b121c);
      box-sizing: border-box;
    }

    :host([frameless]) {
      border: none;
      box-shadow: none;
      background: transparent;
      border-radius: 0;
    }

    .embed-host {
      width: 100%;
      height: var(--kia-embed-height, auto);
      display: block;
    }

    .embed-host > * {
      display: block;
      width: 100%;
      height: var(--kia-embed-height, auto);
      --ha-card-border-radius: 0px;
      --ha-card-border-width: 0px;
      --ha-card-box-shadow: none;
      --ha-card-background: transparent;
      --card-background-color: transparent;
    }

    .embed-fallback {
      padding: 18px 14px;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      color: var(--kia-text-muted, #94a3b8);
    }
  `;
pt([
  Oe({ attribute: !1 })
], Ve.prototype, "hass", 2);
pt([
  Oe({ attribute: !1 })
], Ve.prototype, "cardConfig", 2);
pt([
  Oe({ type: String })
], Ve.prototype, "fallbackText", 2);
pt([
  Oe({ type: Boolean, attribute: "fill-height", reflect: !0 })
], Ve.prototype, "fillHeight", 2);
pt([
  Ye()
], Ve.prototype, "_failed", 2);
Ve = pt([
  ni("kia-ha-card-embed")
], Ve);
var _r = Object.defineProperty, $r = Object.getOwnPropertyDescriptor, Te = (i, e, t, a) => {
  for (var r = a > 1 ? void 0 : a ? $r(e, t) : e, n = i.length - 1, s; n >= 0; n--)
    (s = i[n]) && (r = (a ? s(e, t, r) : s(r)) || r);
  return a && r && _r(e, t, r), r;
};
const Wi = {
  cockpit: "Kia EV Cockpit",
  climate: "Climate & Comfort",
  charging: "Charging Studio",
  diagnostics: "Diagnostics & Health",
  analytics: "Energy Analytics",
  departure: "Departure Planner",
  location: "Location & Find",
  config: "Configuration"
}, wr = Ee`
  .kia-subview-bar {
    position: sticky;
    top: 8px;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    max-width: 560px;
    margin: 0 auto 10px;
    padding: 6px 8px;
    border-radius: 999px;
    background: light-dark(rgba(255, 255, 255, 0.88), rgba(11, 21, 36, 0.84));
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--kia-border);
    box-shadow: var(--kia-shadow-card);
  }
  .kia-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 30px;
    padding: 0 11px 0 8px;
    border-radius: 999px;
    background: var(--kia-surface-pill-track);
    border: 1px solid var(--kia-border-soft);
    color: var(--kia-text-primary);
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    font-family: inherit;
  }
  .kia-subview-title {
    font-size: 13px;
    font-weight: 800;
    color: var(--kia-text-primary);
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* v4.2 Persistent Ambient Vehicle Anchor + Atelier Sheet */
  .v42-ambient-anchor {
    position: sticky;
    top: 6px;
    z-index: 22;
    max-width: 960px;
    margin: 0 auto 10px;
    padding: 8px 12px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--v42-surface) 90%, transparent);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--v42-hairline);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .v42-anchor-car {
    width: 48px;
    height: 26px;
    object-fit: contain;
    flex-shrink: 0;
  }
  .v42-sheet-enter {
    @media (prefers-reduced-motion: no-preference) {
      animation: v42-sheet-rise 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
  @keyframes v42-sheet-rise {
    from {
      opacity: 0.01;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* 2-Second Undo Action Strip */
  .v42-undo-bar {
    position: fixed;
    left: 50%;
    bottom: 18px;
    transform: translateX(-50%);
    z-index: 40;
    max-width: calc(100vw - 24px);
    min-width: 260px;
    padding: 10px 14px;
    border-radius: 16px;
    background: var(--v42-ink, #171614);
    color: var(--v42-surface, #fcfbf9);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 12.5px;
    font-weight: 600;
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.34);
  }
  .v42-undo-btn {
    padding: 5px 11px;
    border-radius: 9px;
    background: rgba(128, 128, 128, 0.28);
    color: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
  }

  @container (min-width: 840px) {
    .kia-subview-bar {
      max-width: 920px;
      margin-bottom: 12px;
      padding: 7px 11px;
    }
  }
`;
let we = class extends Ke {
  constructor() {
    super(...arguments), this._localView = null, this._confirmReq = null, this._toast = null, this._undoReq = null, this._vehicleOverride = null, this._isWideAuto = typeof window < "u" && window.innerWidth >= 1280, this._ignorePopUntil = 0, this._lastFeedbackTs = 0, this._pressedOutsideDialog = !1, this._onKiaNavigate = (i) => {
      var o, c, u;
      const e = i, t = (o = e.detail) == null ? void 0 : o.view;
      if (!t) return;
      const a = ((c = this.config) == null ? void 0 : c.view) || "cockpit";
      if (!((((u = this.config) == null ? void 0 : u.navigation_mode) !== "subview" || this._vehicleOverride !== null) && a === "cockpit")) return;
      if (e.preventDefault(), t === "cockpit") {
        this._localView = null;
        return;
      }
      this._ignorePopUntil = 0;
      const n = window.history.state || {}, s = typeof n.kiaCockpitView == "string";
      this._localView = t;
      try {
        const v = { ...n, kiaCockpitView: t };
        s ? window.history.replaceState(v, "") : window.history.pushState(v, "");
      } catch {
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }, this._onKiaConfirm = (i) => {
      const e = i.detail;
      e && (this._confirmReq = e, this.updateComplete.then(() => {
        var a;
        const t = (a = this.shadowRoot) == null ? void 0 : a.querySelector("dialog.kia-confirm-dialog");
        t && !t.open && (t.returnValue = "", t.showModal());
      }));
    }, this._onKiaToast = (i) => {
      const e = i.detail;
      e != null && e.text && this._presentToast(e);
    }, this._onKiaUndo = (i) => {
      const e = i.detail;
      if (!(e != null && e.label)) return;
      this._undoTimer !== void 0 && (window.clearTimeout(this._undoTimer), this._undoTimer = void 0), this._undoReq = e;
      const t = e.delayMs ?? 2e3;
      this._undoTimer = window.setTimeout(() => {
        const a = this._undoReq;
        this._undoReq = null, this._undoTimer = void 0, a && a.onExecute();
      }, t);
    }, this._cancelUndo = () => {
      this._undoTimer !== void 0 && (window.clearTimeout(this._undoTimer), this._undoTimer = void 0);
      const i = this._undoReq;
      this._undoReq = null, i != null && i.onUndo && i.onUndo(), g(this, "light"), this._presentToast({ text: "Action cancelled", tone: "info" });
    }, this._onKiaSwitchVehicle = (i) => {
      const e = i.detail;
      e != null && e.prefix && (this._vehicleOverride = e, this._lastFeedbackTs = 0, this._presentToast({ text: `Switched to ${e.name}`, tone: "info" }));
    }, this._dismissToast = () => {
      this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), this._toast = null;
    }, this._onDialogClose = (i) => {
      const e = i.currentTarget, t = e.returnValue;
      e.returnValue = "";
      const a = this._confirmReq;
      this._confirmReq = null, t === "confirm" && a && (g(this, "medium"), a.onConfirm());
    }, this._onDialogPointerDown = (i) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      const e = i.currentTarget;
      this._pressedOutsideDialog = this._isOutsideDialog(i, e);
    }, this._onDialogPointerUp = (i) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      const e = i.currentTarget;
      this._pressedOutsideDialog && this._isOutsideDialog(i, e) && e.close("cancel"), this._pressedOutsideDialog = !1;
    }, this._onPopState = (i) => {
      var a, r, n;
      const e = ((a = this.config) == null ? void 0 : a.view) || "cockpit";
      if (((r = this.config) == null ? void 0 : r.navigation_mode) === "subview" && this._vehicleOverride === null || e !== "cockpit") return;
      if (Date.now() < this._ignorePopUntil) {
        this._ignorePopUntil = 0;
        return;
      }
      const t = (n = i.state) == null ? void 0 : n.kiaCockpitView;
      this._localView = t && t !== "cockpit" ? t : null;
    }, this._goBack = () => {
      var i;
      g(this, "light"), this._localView = null, (i = window.history.state) != null && i.kiaCockpitView && (this._ignorePopUntil = Date.now() + 450, window.history.back());
    };
  }
  _presentToast(i) {
    this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), this._toast = i, this._toastTimer = window.setTimeout(() => {
      var t, a;
      const e = (t = this.shadowRoot) == null ? void 0 : t.querySelector(".kia-toast");
      e && ((a = this.shadowRoot) != null && a.activeElement) && e.contains(this.shadowRoot.activeElement) || (this._toast = null, this._toastTimer = void 0);
    }, 4500);
  }
  _isOutsideDialog(i, e) {
    const t = e.getBoundingClientRect();
    return i.clientX < t.left || i.clientX > t.right || i.clientY < t.top || i.clientY > t.bottom;
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("kia-navigate", this._onKiaNavigate), this.addEventListener("kia-confirm", this._onKiaConfirm), this.addEventListener("kia-toast", this._onKiaToast), this.addEventListener("kia-undo-action", this._onKiaUndo), this.addEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle), window.addEventListener("popstate", this._onPopState), typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver((i) => {
      var a, r;
      const t = (((r = (a = i[0]) == null ? void 0 : a.contentRect) == null ? void 0 : r.width) ?? this.clientWidth) >= 1280;
      t !== this._isWideAuto && (this._isWideAuto = t);
    }), this._resizeObserver.observe(this));
  }
  disconnectedCallback() {
    var i;
    this.removeEventListener("kia-navigate", this._onKiaNavigate), this.removeEventListener("kia-confirm", this._onKiaConfirm), this.removeEventListener("kia-toast", this._onKiaToast), this.removeEventListener("kia-undo-action", this._onKiaUndo), this.removeEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle), window.removeEventListener("popstate", this._onPopState), (i = this._resizeObserver) == null || i.disconnect(), this._resizeObserver = void 0, this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), this._undoTimer !== void 0 && (window.clearTimeout(this._undoTimer), this._undoTimer = void 0), super.disconnectedCallback();
  }
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(i) {
    const e = lt(i)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: (e == null ? void 0 : e.prefix) || "ev9",
      vehicle_name: (e == null ? void 0 : e.name) || "EV9",
      hero_image: (e == null ? void 0 : e.heroImage) || fe,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
      ui_version: "4.1"
    };
  }
  setConfig(i) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: fe,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
      ui_version: "4.1",
      ...i
    }, this._localView = null, this._vehicleOverride = null, this._syncThemeAttr(this.config.theme_mode || "Auto"), this._syncUiVersionAttr(this.config.ui_version || "4.1");
  }
  getCardSize() {
    var i;
    return ((i = this.config) == null ? void 0 : i.view) === "cockpit" ? 7 : 5;
  }
  _effectiveConfig() {
    const i = this.config || { type: "custom:kia-ev-cockpit-card" };
    return this._vehicleOverride ? {
      ...i,
      vehicle_prefix: this._vehicleOverride.prefix,
      vehicle_name: this._vehicleOverride.name,
      hero_image: this._vehicleOverride.heroImage
    } : i;
  }
  updated(i) {
    if (!this.hass || !this.config) return;
    const e = new Ni(this.hass, this._effectiveConfig());
    this._syncThemeAttr(e.themeMode), this._syncUiVersionAttr(this.config.ui_version || "4.1");
    const t = e.commandFeedback;
    if (t.ts > 0 && t.ts !== this._lastFeedbackTs) {
      const a = this._lastFeedbackTs === 0;
      this._lastFeedbackTs = t.ts, !a && t.error && this._presentToast({ text: t.error, tone: t.error.includes("Wake") ? "warning" : "error" });
    }
  }
  _syncThemeAttr(i) {
    i === "Light" || i === "Dark" ? this.getAttribute("theme-mode") !== i && this.setAttribute("theme-mode", i) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  _syncUiVersionAttr(i) {
    i === "4.2" ? this.getAttribute("ui-version") !== "4.2" && this.setAttribute("ui-version", "4.2") : this.hasAttribute("ui-version") && this.removeAttribute("ui-version");
  }
  render() {
    if (!this.hass || !this.config) return l``;
    const i = this._effectiveConfig(), e = new Ni(this.hass, i), t = (i.ui_version || "4.1") === "4.2", a = i.view || "cockpit", r = this._localView || a, n = this._localView !== null && this._localView !== "cockpit";
    let s;
    if (t)
      switch (r) {
        case "climate":
          s = Xa(this, e);
          break;
        case "charging":
          s = Za(this, e);
          break;
        case "diagnostics":
          s = er(this, e);
          break;
        case "analytics":
          s = tr(this, e);
          break;
        case "departure":
          s = Ja(this, e);
          break;
        case "location":
          s = ir(this, e);
          break;
        case "config":
          s = ar(this, e);
          break;
        case "cockpit":
        default:
          s = Ha(this, e);
          break;
      }
    else
      switch (r) {
        case "climate":
          s = nr(this, e);
          break;
        case "charging":
          s = sr(this, e);
          break;
        case "diagnostics":
          s = lr(this, e);
          break;
        case "analytics":
          s = pr(this, e);
          break;
        case "departure":
          s = vr(this, e);
          break;
        case "location":
          s = ur(this, e);
          break;
        case "config":
          s = mr(this, e);
          break;
        case "cockpit":
        default:
          s = La(this, e, this._isWideAuto);
          break;
      }
    const o = this._confirmReq, c = !!(this._toast && !o && !this._undoReq), u = Math.round(e.num(`sensor.${e.prefix}_ev_battery_level`, 0)), v = Math.round(e.num(`sensor.${e.prefix}_ev_range`, 0));
    return l`
      <div>
        ${n ? t ? l`
                <!-- Persistent Ambient Vehicle Anchor for v4.2 Atelier Sheets -->
                <div class="v42-ambient-anchor">
                  <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
                    <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
                    Back
                  </button>
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <img class="v42-anchor-car" src=${e.heroImage} alt=${e.liveVehicleName} />
                    <div style="min-width:0;">
                      <div style="font-size:13px;font-weight:700;color:var(--v42-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${Wi[r]}
                      </div>
                      <div style="font-size:11px;color:var(--v42-muted);font-variant-numeric:tabular-nums;">
                        ${e.liveVehicleName} · ${u}% · ${v} ${e.distUnit}
                      </div>
                    </div>
                  </div>
                </div>
              ` : l`
                <div class="kia-subview-bar">
                  <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
                    <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
                    Back
                  </button>
                  <span class="kia-subview-title">${Wi[r]}</span>
                  <span class="kia-badge sky" style="flex-shrink:0;">${e.liveVehicleName}</span>
                </div>
              ` : k}

        <div class=${t && n ? "v42-sheet-enter" : ""}>${s}</div>

        <!-- 2-Second Undo Action Strip (P1 #5) -->
        ${this._undoReq ? l`
              <div class="v42-undo-bar" role="status" aria-live="assertive">
                <span>${this._undoReq.label}</span>
                <button type="button" class="v42-undo-btn" @click=${this._cancelUndo}>Undo</button>
              </div>
            ` : k}

        <!-- Native <dialog> Atelier Confirmation Sheet (replaces blocking window.confirm) -->
        <dialog
          class="kia-confirm-dialog"
          closedby="any"
          aria-labelledby="kia-confirm-title"
          @close=${this._onDialogClose}
          @pointerdown=${this._onDialogPointerDown}
          @pointerup=${this._onDialogPointerUp}
        >
          ${o ? l`
                <h2 id="kia-confirm-title" class="kia-confirm-title">${o.title}</h2>
                <p class="kia-confirm-msg">${o.message}</p>
                <form method="dialog" class="kia-confirm-actions">
                  <button type="submit" value="cancel" class="kia-btn kia-confirm-btn" autofocus>Cancel</button>
                  <button
                    type="submit"
                    value="confirm"
                    class="kia-btn kia-confirm-btn tone-${o.tone || "sky"}"
                  >
                    ${o.confirmLabel}
                  </button>
                </form>
              ` : k}
        </dialog>

        <!-- Accessible Non-Blocking Status Toast Region (suppressed while modal dialog or undo strip is open) -->
        <div class="kia-toast-region" role="region" aria-label="Status notifications">
          ${c && this._toast ? l`
                <div class="kia-toast tone-${this._toast.tone || "info"}" role="status" aria-live="polite">
                  <span>${this._toast.text}</span>
                  <button
                    type="button"
                    class="kia-btn kia-toast-close"
                    aria-label="Dismiss notification"
                    @click=${this._dismissToast}
                  >
                    <ha-icon icon="mdi:close" style="--mdc-icon-size:14px"></ha-icon>
                  </button>
                </div>
              ` : k}
        </div>
      </div>
    `;
  }
};
we.styles = [
  Yi,
  Ta,
  Ra,
  Wa,
  Ya,
  rr,
  or,
  wr
];
Te([
  Oe({ attribute: !1 })
], we.prototype, "hass", 2);
Te([
  Oe({ attribute: !1 })
], we.prototype, "config", 2);
Te([
  Ye()
], we.prototype, "_localView", 2);
Te([
  Ye()
], we.prototype, "_confirmReq", 2);
Te([
  Ye()
], we.prototype, "_toast", 2);
Te([
  Ye()
], we.prototype, "_undoReq", 2);
Te([
  Ye()
], we.prototype, "_vehicleOverride", 2);
Te([
  Ye()
], we.prototype, "_isWideAuto", 2);
we = Te([
  ni("kia-ev-cockpit-card")
], we);
const Cr = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
function Xi(i, e) {
  const t = (i == null ? void 0 : i.config) ?? {}, a = t.ui_version || e, r = lt(i == null ? void 0 : i.hass), n = t.vehicle_prefix ? {
    prefix: t.vehicle_prefix.trim().toLowerCase(),
    name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
    heroImage: t.hero_image || fe
  } : r[0] || {
    prefix: "ev9",
    name: t.vehicle_name || "EV9",
    heroImage: t.hero_image || fe
  }, s = {
    type: "custom:kia-ev-cockpit-card",
    vehicle_prefix: n.prefix,
    vehicle_name: t.vehicle_name || n.name,
    hero_image: t.hero_image || n.heroImage,
    theme_mode: t.theme_mode || "Auto",
    layout: t.layout || "auto",
    navigation_mode: "subview",
    ui_version: a
  }, o = t.vehicle_prefix ? [] : r.filter((u) => u.prefix !== n.prefix), c = [
    {
      title: s.vehicle_name,
      path: "cockpit",
      icon: "mdi:car-electric",
      panel: !0,
      cards: [{ ...s, view: "cockpit" }]
    },
    ...o.map((u) => ({
      title: u.name,
      path: `cockpit-${u.prefix}`,
      icon: "mdi:car-electric",
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: u.prefix,
          vehicle_name: u.name,
          hero_image: u.heroImage,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: "cockpit",
          navigation_mode: "in_card",
          ui_version: a
        }
      ]
    })),
    ...Cr.map((u) => ({
      title: u.title,
      path: u.path,
      icon: u.icon,
      subview: !0,
      panel: !0,
      cards: [{ ...s, view: u.path }]
    }))
  ];
  return {
    title: a === "4.2" ? `${s.vehicle_name} Atelier (v4.2)` : `${s.vehicle_name} Cockpit`,
    views: c
  };
}
function Zi(i, e) {
  const t = (i == null ? void 0 : i.config) ?? {}, a = lt(i == null ? void 0 : i.hass)[0];
  return {
    panel: !0,
    cards: [
      {
        type: "custom:kia-ev-cockpit-card",
        vehicle_prefix: (t.vehicle_prefix || (a == null ? void 0 : a.prefix) || "ev9").trim().toLowerCase(),
        vehicle_name: t.vehicle_name || (a == null ? void 0 : a.name) || "EV9",
        hero_image: t.hero_image || (a == null ? void 0 : a.heroImage) || fe,
        theme_mode: t.theme_mode || "Auto",
        layout: t.layout || "auto",
        view: t.view || "cockpit",
        navigation_mode: "in_card",
        ui_version: t.ui_version || e
      }
    ]
  };
}
class Sr extends HTMLElement {
  static async generateDashboard(e) {
    return Xi(e, "4.1");
  }
}
class Er extends HTMLElement {
  static async generateDashboard(e) {
    return Xi(e, "4.2");
  }
}
class Mr extends HTMLElement {
  static async generateView(e) {
    return Zi(e, "4.1");
  }
}
class Ar extends HTMLElement {
  static async generateView(e) {
    return Zi(e, "4.2");
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", Sr);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", Mr);
customElements.get("ll-strategy-dashboard-kia-ev-cockpit-next") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit-next", Er);
customElements.get("ll-strategy-view-kia-ev-cockpit-next") || customElements.define("ll-strategy-view-kia-ev-cockpit-next", Ar);
const Dt = window;
Dt.customCards = Dt.customCards || [];
Dt.customCards.some((i) => i.type === "kia-ev-cockpit-card") || Dt.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with side-by-side v4.1 Classic & v4.2 Atelier modes.",
  preview: !0
});
export {
  we as KiaEvCockpitCard
};
