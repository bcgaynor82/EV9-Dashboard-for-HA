/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const et = globalThis, ht = et.ShadowRoot && (et.ShadyCSS === void 0 || et.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, mt = Symbol(), Pt = /* @__PURE__ */ new WeakMap();
let Yt = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== mt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ht && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Pt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Pt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const xi = (a) => new Yt(typeof a == "string" ? a : a + "", void 0, mt), le = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, r, n) => i + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[n + 1], a[0]);
  return new Yt(t, a, mt);
}, yi = (a, e) => {
  if (ht) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), r = et.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = t.cssText, a.appendChild(i);
  }
}, Mt = ht ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return xi(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _i, defineProperty: $i, getOwnPropertyDescriptor: wi, getOwnPropertyNames: Ci, getOwnPropertySymbols: Ei, getPrototypeOf: Si } = Object, oe = globalThis, zt = oe.trustedTypes, Ai = zt ? zt.emptyScript : "", lt = oe.reactiveElementPolyfillSupport, Ue = (a, e) => a, tt = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Ai : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, e) {
  let t = a;
  switch (e) {
    case Boolean:
      t = a !== null;
      break;
    case Number:
      t = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(a);
      } catch {
        t = null;
      }
  }
  return t;
} }, vt = (a, e) => !_i(a, e), Tt = { attribute: !0, type: String, converter: tt, reflect: !1, useDefault: !1, hasChanged: vt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), oe.litPropertyMetadata ?? (oe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Pe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Tt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, t);
      r !== void 0 && $i(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: r, set: n } = wi(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: r, set(s) {
      const o = r == null ? void 0 : r.call(this);
      n == null || n.call(this, s), this.requestUpdate(e, o, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Tt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ue("elementProperties"))) return;
    const e = Si(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ue("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ue("properties"))) {
      const t = this.properties, i = [...Ci(t), ...Ei(t)];
      for (const r of i) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, r] of t) this.elementProperties.set(i, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const r = this._$Eu(t, i);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const r of i) t.unshift(Mt(r));
    } else e !== void 0 && t.push(Mt(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return yi(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var i;
      return (i = t.hostConnected) == null ? void 0 : i.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var i;
      return (i = t.hostDisconnected) == null ? void 0 : i.call(t);
    });
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    var n;
    const i = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, i);
    if (r !== void 0 && i.reflect === !0) {
      const s = (((n = i.converter) == null ? void 0 : n.toAttribute) !== void 0 ? i.converter : tt).toAttribute(t, i.type);
      this._$Em = e, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var n, s;
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), c = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((n = o.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? o.converter : tt;
      this._$Em = r;
      const m = c.fromAttribute(t, o.type);
      this[r] = m ?? ((s = this._$Ej) == null ? void 0 : s.get(r)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, r = !1, n) {
    var s;
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (n = this[e]), i ?? (i = o.getPropertyOptions(e)), !((i.hasChanged ?? vt)(n, t) || i.useDefault && i.reflect && n === ((s = this._$Ej) == null ? void 0 : s.get(e)) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: r, wrapped: n }, s) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), n !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
    var i;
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
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (i = this._$EO) == null || i.forEach((r) => {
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
    (t = this._$EO) == null || t.forEach((i) => {
      var r;
      return (r = i.hostUpdated) == null ? void 0 : r.call(i);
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
Pe.elementStyles = [], Pe.shadowRootOptions = { mode: "open" }, Pe[Ue("elementProperties")] = /* @__PURE__ */ new Map(), Pe[Ue("finalized")] = /* @__PURE__ */ new Map(), lt == null || lt({ ReactiveElement: Pe }), (oe.reactiveElementVersions ?? (oe.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = globalThis, Lt = (a) => a, it = He.trustedTypes, Rt = it ? it.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, qt = "$lit$", se = `lit$${Math.random().toFixed(9).slice(2)}$`, Xt = "?" + se, Oi = `<${Xt}>`, ye = document, Ie = () => ye.createComment(""), We = (a) => a === null || typeof a != "object" && typeof a != "function", bt = Array.isArray, Ni = (a) => bt(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", dt = `[ 	
\f\r]`, Fe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Dt = /-->/g, Ft = />/g, ve = RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Vt = /'/g, Ut = /"/g, Qt = /^(?:script|style|textarea|title)$/i, Zt = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), p = Zt(1), K = Zt(2), ze = Symbol.for("lit-noChange"), C = Symbol.for("lit-nothing"), Ht = /* @__PURE__ */ new WeakMap(), fe = ye.createTreeWalker(ye, 129);
function Jt(a, e) {
  if (!bt(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rt !== void 0 ? Rt.createHTML(e) : e;
}
const Pi = (a, e) => {
  const t = a.length - 1, i = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = Fe;
  for (let o = 0; o < t; o++) {
    const c = a[o];
    let m, d, l = -1, _ = 0;
    for (; _ < c.length && (s.lastIndex = _, d = s.exec(c), d !== null); ) _ = s.lastIndex, s === Fe ? d[1] === "!--" ? s = Dt : d[1] !== void 0 ? s = Ft : d[2] !== void 0 ? (Qt.test(d[2]) && (r = RegExp("</" + d[2], "g")), s = ve) : d[3] !== void 0 && (s = ve) : s === ve ? d[0] === ">" ? (s = r ?? Fe, l = -1) : d[1] === void 0 ? l = -2 : (l = s.lastIndex - d[2].length, m = d[1], s = d[3] === void 0 ? ve : d[3] === '"' ? Ut : Vt) : s === Ut || s === Vt ? s = ve : s === Dt || s === Ft ? s = Fe : (s = ve, r = void 0);
    const y = s === ve && a[o + 1].startsWith("/>") ? " " : "";
    n += s === Fe ? c + Oi : l >= 0 ? (i.push(m), c.slice(0, l) + qt + c.slice(l) + se + y) : c + se + (l === -2 ? o : y);
  }
  return [Jt(a, n + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Be {
  constructor({ strings: e, _$litType$: t }, i) {
    let r;
    this.parts = [];
    let n = 0, s = 0;
    const o = e.length - 1, c = this.parts, [m, d] = Pi(e, t);
    if (this.el = Be.createElement(m, i), fe.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (r = fe.nextNode()) !== null && c.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const l of r.getAttributeNames()) if (l.endsWith(qt)) {
          const _ = d[s++], y = r.getAttribute(l).split(se), b = /([.?@])?(.*)/.exec(_);
          c.push({ type: 1, index: n, name: b[2], strings: y, ctor: b[1] === "." ? zi : b[1] === "?" ? Ti : b[1] === "@" ? Li : rt }), r.removeAttribute(l);
        } else l.startsWith(se) && (c.push({ type: 6, index: n }), r.removeAttribute(l));
        if (Qt.test(r.tagName)) {
          const l = r.textContent.split(se), _ = l.length - 1;
          if (_ > 0) {
            r.textContent = it ? it.emptyScript : "";
            for (let y = 0; y < _; y++) r.append(l[y], Ie()), fe.nextNode(), c.push({ type: 2, index: ++n });
            r.append(l[_], Ie());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Xt) c.push({ type: 2, index: n });
      else {
        let l = -1;
        for (; (l = r.data.indexOf(se, l + 1)) !== -1; ) c.push({ type: 7, index: n }), l += se.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const i = ye.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Te(a, e, t = a, i) {
  var s, o;
  if (e === ze) return e;
  let r = i !== void 0 ? (s = t._$Co) == null ? void 0 : s[i] : t._$Cl;
  const n = We(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), n === void 0 ? r = void 0 : (r = new n(a), r._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = r : t._$Cl = r), r !== void 0 && (e = Te(a, r._$AS(a, e.values), r, i)), e;
}
class Mi {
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
    const { el: { content: t }, parts: i } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? ye).importNode(t, !0);
    fe.currentNode = r;
    let n = fe.nextNode(), s = 0, o = 0, c = i[0];
    for (; c !== void 0; ) {
      if (s === c.index) {
        let m;
        c.type === 2 ? m = new Ke(n, n.nextSibling, this, e) : c.type === 1 ? m = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (m = new Ri(n, this, e)), this._$AV.push(m), c = i[++o];
      }
      s !== (c == null ? void 0 : c.index) && (n = fe.nextNode(), s++);
    }
    return fe.currentNode = ye, r;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class Ke {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, r) {
    this.type = 2, this._$AH = C, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = Te(this, e, t), We(e) ? e === C || e == null || e === "" ? (this._$AH !== C && this._$AR(), this._$AH = C) : e !== this._$AH && e !== ze && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ni(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== C && We(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ye.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: t, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Be.createElement(Jt(i.h, i.h[0]), this.options)), i);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(t);
    else {
      const s = new Mi(r, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = Ht.get(e.strings);
    return t === void 0 && Ht.set(e.strings, t = new Be(e)), t;
  }
  k(e) {
    bt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, r = 0;
    for (const n of e) r === t.length ? t.push(i = new Ke(this.O(Ie()), this.O(Ie()), this, this.options)) : i = t[r], i._$AI(n), r++;
    r < t.length && (this._$AR(i && i._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = Lt(e).nextSibling;
      Lt(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, r, n) {
    this.type = 1, this._$AH = C, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = C;
  }
  _$AI(e, t = this, i, r) {
    const n = this.strings;
    let s = !1;
    if (n === void 0) e = Te(this, e, t, 0), s = !We(e) || e !== this._$AH && e !== ze, s && (this._$AH = e);
    else {
      const o = e;
      let c, m;
      for (e = n[0], c = 0; c < n.length - 1; c++) m = Te(this, o[i + c], t, c), m === ze && (m = this._$AH[c]), s || (s = !We(m) || m !== this._$AH[c]), m === C ? e = C : e !== C && (e += (m ?? "") + n[c + 1]), this._$AH[c] = m;
    }
    s && !r && this.j(e);
  }
  j(e) {
    e === C ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class zi extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === C ? void 0 : e;
  }
}
class Ti extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== C);
  }
}
class Li extends rt {
  constructor(e, t, i, r, n) {
    super(e, t, i, r, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Te(this, e, t, 0) ?? C) === ze) return;
    const i = this._$AH, r = e === C && i !== C || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, n = e !== C && (i === C || r);
    r && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ri {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Te(this, e);
  }
}
const pt = He.litHtmlPolyfillSupport;
pt == null || pt(Be, Ke), (He.litHtmlVersions ?? (He.litHtmlVersions = [])).push("3.3.3");
const Di = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const n = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = r = new Ke(e.insertBefore(Ie(), n), n, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xe = globalThis;
class ce extends Pe {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Di(t, this.renderRoot, this.renderOptions);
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
    return ze;
  }
}
var Gt;
ce._$litElement$ = !0, ce.finalized = !0, (Gt = xe.litElementHydrateSupport) == null || Gt.call(xe, { LitElement: ce });
const ut = xe.litElementPolyfillSupport;
ut == null || ut({ LitElement: ce });
(xe.litElementVersions ?? (xe.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nt = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fi = { attribute: !0, type: String, converter: tt, reflect: !1, hasChanged: vt }, Vi = (a = Fi, e, t) => {
  const { kind: i, metadata: r } = t;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), n.set(t.name, a), i === "accessor") {
    const { name: s } = t;
    return { set(o) {
      const c = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(s, c, a, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(s, void 0, a, o), o;
    } };
  }
  if (i === "setter") {
    const { name: s } = t;
    return function(o) {
      const c = this[s];
      e.call(this, o), this.requestUpdate(s, c, a, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function te(a) {
  return (e, t) => typeof t == "object" ? Vi(a, e, t) : ((i, r, n) => {
    const s = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, i), s ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(a, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ei(a) {
  return te({ ...a, state: !0, attribute: !1 });
}
const kt = le`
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
      --_bg-card-bot-l: #ffffff;
      --_bg-card-bot-d: #070b11;
      --_inset-l: #f3f4f6;
      --_inset-d: rgba(255, 255, 255, 0.045);
      --_inset-alt-l: #f9fafb;
      --_inset-alt-d: rgba(255, 255, 255, 0.03);
      --_pill-bg-l: #ffffff;
      --_pill-bg-d: rgba(255, 255, 255, 0.08);
      --_border-l: rgba(17, 24, 39, 0.09);
      --_border-d: rgba(255, 255, 255, 0.10);
      --_border-soft-l: rgba(17, 24, 39, 0.07);
      --_border-soft-d: rgba(255, 255, 255, 0.07);
      --_text-pri-l: #111827;
      --_text-pri-d: #f8fafc;
      --_text-sec-l: #374151;
      --_text-sec-d: #94a3b8;
      --_text-mut-l: #4b5563;
      --_text-mut-d: #64748b;
      --_sky-l: #1d4ed8;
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
      --_shadow-card-l: 0 2px 10px rgba(17, 24, 39, 0.045);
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
      --kia-surface-glass: light-dark(#ffffff, rgba(15, 24, 38, 0.82));
      --kia-surface-pill-track: light-dark(#f3f4f6, rgba(7, 12, 20, 0.62));
      --kia-surface-hero: radial-gradient(
        ellipse at 50% 0%,
        light-dark(#d8dde6, #1e4066) 0%,
        light-dark(#eceef2, #0b1524) 55%,
        light-dark(#f8f9fa, #060b13) 100%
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
      gap: 9px;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
      padding: 8px 10px 14px;
      color: var(--kia-text-primary);
    }

    .kia-card {
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: var(--kia-radius-md);
      padding: 13px 14px;
      overflow: hidden;
    }

    .kia-card-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 9px;
    }

    .kia-eyebrow {
      font-size: 10px;
      font-weight: 900;
      letter-spacing: 0.10em;
      color: var(--kia-accent-sky);
      text-transform: uppercase;
      white-space: nowrap;
    }

    .kia-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.04em;
      padding: 3.5px 9px;
      border-radius: 999px;
      line-height: 1;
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
        transform 95ms cubic-bezier(0.2, 0.8, 0.2, 1),
        filter 120ms ease,
        background 150ms ease,
        border-color 150ms ease;
    }

    .kia-btn:active {
      transform: scale(0.965);
      filter: brightness(1.12);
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
      font-weight: 800;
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
      font-weight: 900;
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

    .kia-tile {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 13px;
      padding: 9px 7px;
      text-align: center;
      min-width: 0;
    }

    .kia-tile-cap {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-secondary);
      text-transform: uppercase;
    }

    .kia-tile-val {
      font-size: 15px;
      font-weight: 900;
      margin-top: 3px;
      font-variant-numeric: tabular-nums;
      color: var(--kia-text-primary);
    }

    .kia-tile-sub {
      font-size: 9.5px;
      font-weight: 700;
      color: var(--kia-text-muted);
      margin-top: 2px;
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
        opacity: 0.65;
      }
      50% {
        opacity: 1;
      }
    }
  }
`, Q = "/kia_ev_cockpit/assets/ev9.png";
function Ge(a) {
  if (!(a != null && a.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [i, r] of Object.entries(a.states))
    if (r && i.startsWith("binary_sensor.kia_") && i.endsWith("_cockpit_hybrid_comfort_available")) {
      const n = r.attributes || {}, s = String(n.kia_prefix || "").trim().toLowerCase();
      s && e.set(s, {
        prefix: s,
        name: String(n.vehicle_name || s.toUpperCase()),
        heroImage: String(n.hero_image || Q)
      });
    }
  const t = /^sensor\.([a-z0-9_]+)_ev_battery_level$/;
  for (const i of Object.keys(a.states)) {
    const r = t.exec(i);
    if (r) {
      const n = r[1];
      e.has(n) || e.set(n, {
        prefix: n,
        name: n.toUpperCase().replace(/_/g, " "),
        heroImage: Q
      });
    }
  }
  return Array.from(e.values());
}
function h(a, e = "light") {
  a.dispatchEvent(
    new CustomEvent("haptic", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function G(a, e) {
  if (e) {
    const n = new CustomEvent("kia-navigate", {
      detail: { view: a },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    if (e.dispatchEvent(n), n.defaultPrevented) return;
  }
  const r = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== r && (window.history.pushState(null, "", r), window.dispatchEvent(new Event("location-changed")));
}
const It = /* @__PURE__ */ new WeakMap();
function Ve(a) {
  if (!a)
    return { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 };
  let e = It.get(a);
  return e || (e = { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 }, It.set(a, e)), e;
}
function be(a) {
  a.timer !== void 0 && (window.clearTimeout(a.timer), a.timer = void 0), a.cleanup && (a.cleanup(), a.cleanup = void 0);
}
function ke(a, e, t, i = "light") {
  return {
    onPointerDown: (r) => {
      if (r.button !== 0 && r.pointerType === "mouse") return;
      const n = Ve(r.currentTarget);
      if (be(n), n.active = !0, n.held = !1, n.startX = r.clientX, n.startY = r.clientY, t) {
        const s = () => {
          be(n), n.active = !1, n.held && (n.suppressClickUntil = Date.now() + 650, n.held = !1);
        };
        window.addEventListener("pointerup", s, { capture: !0, passive: !0 }), window.addEventListener("pointercancel", s, { capture: !0, passive: !0 }), window.addEventListener("touchend", s, { capture: !0, passive: !0 }), window.addEventListener("touchcancel", s, { capture: !0, passive: !0 }), n.cleanup = () => {
          window.removeEventListener("pointerup", s, { capture: !0 }), window.removeEventListener("pointercancel", s, { capture: !0 }), window.removeEventListener("touchend", s, { capture: !0 }), window.removeEventListener("touchcancel", s, { capture: !0 });
        }, n.timer = window.setTimeout(() => {
          be(n), n.active && (n.held = !0, n.active = !1, n.suppressClickUntil = Date.now() + 650, h(a, "medium"), t());
        }, 550);
      }
    },
    onPointerMove: (r) => {
      const n = Ve(r.currentTarget);
      n.active && Math.hypot(r.clientX - n.startX, r.clientY - n.startY) > 12 && (n.active = !1, be(n));
    },
    onPointerUp: (r) => {
      const n = Ve(r.currentTarget);
      be(n), n.active = !1, n.held && (n.suppressClickUntil = Date.now() + 650, n.held = !1);
    },
    onPointerCancel: (r) => {
      const n = Ve(r.currentTarget);
      be(n), n.active = !1, n.held = !1;
    },
    onClick: (r) => {
      const n = Ve(r.currentTarget);
      if (be(n), n.active = !1, n.held || Date.now() < n.suppressClickUntil) {
        n.held = !1, n.suppressClickUntil = 0, r.preventDefault(), r.stopPropagation();
        return;
      }
      h(a, i), e();
    },
    onContextMenu: (r) => {
      t && r.preventDefault();
    }
  };
}
class Wt {
  constructor(e, t) {
    this.hass = e, this.config = t, this.entityCache = /* @__PURE__ */ new Map(), this.prefix = (t.vehicle_prefix || "ev9").trim().toLowerCase(), this.vehicleName = (t.vehicle_name || "EV9").trim();
    const i = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = `kia_${i || this.prefix}_cockpit`;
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
    var i;
    const t = (i = this.hass.states[e]) == null ? void 0 : i.state;
    return t !== void 0 && !["unknown", "unavailable", "none", ""].includes(t.toLowerCase());
  }
  str(e, t = "") {
    return this.has(e) ? this.hass.states[e].state : t;
  }
  num(e, t = NaN) {
    if (!this.has(e)) return t;
    const i = Number(this.hass.states[e].state);
    return Number.isFinite(i) ? i : t;
  }
  isOn(e) {
    var t;
    return ((t = this.hass.states[e]) == null ? void 0 : t.state) === "on";
  }
  /**
   * Resolve a native v4 cockpit entity (e.g., `number.kia_ev9_cockpit_target_cabin_temperature`),
   * searching renamed vehicle cockpit slugs and falling back to v3.x helper entity IDs.
   */
  cockpitEntity(e, t, i) {
    const r = `${e}:${t}`;
    if (this.entityCache.has(r)) return this.entityCache.get(r);
    const n = `${e}.${this.deviceSlug}_${t}`;
    if (this.hass.states[n])
      return this.entityCache.set(r, n), n;
    const s = `${e}.kia_`, o = `_cockpit_${t}`;
    for (const c of Object.keys(this.hass.states))
      if (c.startsWith(s) && c.endsWith(o))
        return this.entityCache.set(r, c), c;
    return i && this.hass.states[i] ? (this.entityCache.set(r, i), i) : (this.entityCache.set(r, null), null);
  }
  cockpitStr(e, t, i, r) {
    const n = this.cockpitEntity(e, t, r);
    return n ? this.str(n, i) : i;
  }
  cockpitNum(e, t, i, r) {
    const n = this.cockpitEntity(e, t, r);
    return n ? this.num(n, i) : i;
  }
  cockpitOn(e, t, i) {
    const r = this.cockpitEntity(e, t, i);
    return r ? this.isOn(r) : !1;
  }
  /** Metadata attributes exposed on KiaHybridComfortAvailableSensor. */
  get cockpitMeta() {
    var t;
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
    return (typeof this.cockpitMeta.hero_image == "string" ? this.cockpitMeta.hero_image.trim() : "") || this.config.hero_image || Q;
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
  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  get targetTemp() {
    var o;
    const e = this.isFahrenheit, t = e ? 62 : 17, i = e ? 82 : 27, r = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(r) && r >= t && r <= i) return Math.round(r);
    const n = this.raw(`climate.${this.prefix}_climate_control`), s = Number((o = n == null ? void 0 : n.attributes) == null ? void 0 : o.temperature);
    return Number.isFinite(s) && s >= t && s <= i ? Math.round(s) : e ? 72 : 22;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var i, r;
    const e = (r = (i = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : i.attributes) == null ? void 0 : r.current_temperature;
    if (e == null || e === "") return NaN;
    const t = Number(e);
    return Number.isFinite(t) ? t : NaN;
  }
  /** Outdoor ambient temperature from HA weather.* entity (used when Kia sends null cabin temp). */
  get outdoorTemp() {
    var i, r;
    const e = this.raw("weather.home"), t = Number((i = e == null ? void 0 : e.attributes) == null ? void 0 : i.temperature);
    if (Number.isFinite(t)) return t;
    for (const [n, s] of Object.entries(this.hass.states))
      if (n.startsWith("weather.") && ((r = s == null ? void 0 : s.attributes) == null ? void 0 : r.temperature) !== void 0) {
        const o = Number(s.attributes.temperature);
        if (Number.isFinite(o)) return o;
      }
    return NaN;
  }
  /** Reconciled HVAC active state (ignores stale ha_kia_hyundai when kia_uvo synced newer and says off). */
  get hvacOn() {
    if (this.isOn(`switch.${this.prefix}_climate`)) return !0;
    if (!this.isOn(`binary_sensor.${this.prefix}_hvac`)) return !1;
    const e = this.raw(`switch.${this.prefix}_climate`), t = this.raw(`binary_sensor.${this.prefix}_hvac`);
    if ((e == null ? void 0 : e.state) === "off" && t) {
      const i = Math.max(
        Date.parse(this.str(`sensor.${this.prefix}_last_updated_at`, "")) || 0,
        Date.parse(e.last_updated || "") || 0
      ), r = Date.parse(t.last_updated || "") || 0;
      if (i > 0 && r > 0 && i > r + 12e4) return !1;
    }
    return !0;
  }
  /** Weather-aware Heating vs A/C Cooling classification when cabin current_temperature is null. */
  get isWarming() {
    if (!this.hvacOn) return !1;
    const e = this.targetTemp, t = this.currentCabinTemp;
    if (Number.isFinite(t)) return e >= t + 0.5;
    const i = this.outdoorTemp;
    return Number.isFinite(i) ? e >= i + (this.isFahrenheit ? 2 : 1) : e >= (this.isFahrenheit ? 72 : 22);
  }
  /** Human-readable geocoded location from sensor.<prefix>_geocoded_location (zero raw lat/lon). */
  get geocodedLocation() {
    var P;
    const e = this.raw(`device_tracker.${this.prefix}_location`), t = ((e == null ? void 0 : e.state) || "").trim(), i = t.toLowerCase(), r = (e == null ? void 0 : e.attributes) || {}, n = this.raw(`sensor.${this.prefix}_geocoded_location`), s = ((P = n == null ? void 0 : n.attributes) == null ? void 0 : P.address) || {}, o = (...w) => {
      for (const R of w)
        if (typeof R == "string" && R.trim()) return R.trim();
      return "";
    }, c = o(s.city, s.town, s.village, s.hamlet, s.municipality, s.suburb, r.city, r.locality), m = typeof s["ISO3166-2-lvl4"] == "string" ? (s["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "", d = o(m, s.state, r.state, r.region), l = c && d ? `${c}, ${d}` : c || d, _ = o(s.amenity, s.shop, s.building, s.leisure), y = o(s.road), b = !e || ["unavailable", "unknown", ""].includes(i), x = b ? "Offline" : i === "home" ? "Home" : i === "not_home" || i === "away" ? l || "Away" : t.replace(/\b\w/g, (w) => w.toUpperCase()), S = b ? "Location Offline" : i === "home" ? "Parked at Home" : i === "not_home" || i === "away" ? _ || l || "Away" : t.replace(/\b\w/g, (w) => w.toUpperCase()), E = [];
    y && E.push(y), l && S !== l && E.push(l);
    let k = E.join(" · ");
    return !k && n && !["unavailable", "unknown", ""].includes(n.state.toLowerCase()) && (k = n.state.split(",").slice(0, 3).join(", ").trim()), k || (k = "GPS telemetry active"), { shortLabel: x, primaryTitle: S, subtitle: k, cityState: l, road: y };
  }
  /** Extract raw Kia vehicleStatus payload directly from sensor.<prefix>_data if present. */
  get rawVehicleStatus() {
    var s;
    const e = this.raw(`sensor.${this.prefix}_data`), t = (s = e == null ? void 0 : e.attributes) == null ? void 0 : s.vehicle_data;
    if (!t || typeof t != "object") return {};
    const i = t.lastVehicleInfo, r = (i == null ? void 0 : i.vehicleStatusRpt) || t.vehicleStatusRpt, n = (r == null ? void 0 : r.vehicleStatus) || t.vehicleStatus;
    return n && typeof n == "object" ? n : {};
  }
  /** Per-tire TPMS with live pressure + auto-detected unit (PSI/bar/kPa) from Kia raw payload / backend metadata. */
  get tpmsTires() {
    var o, c, m, d;
    const e = this.cockpitMeta.tpms, t = this.rawVehicleStatus, i = t.tirePressureDetail || {}, r = t.tirePressure || {}, n = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` }
    ];
    return !!((o = e == null ? void 0 : e.fl) != null && o.pressure || (d = (m = (c = i.row1) == null ? void 0 : c.Left) == null ? void 0 : m.tire) != null && d.pressure) || this.has(n[0].bs) && this.has(n[1].bs) || r.frontLeft !== void 0 ? n.map((l) => {
      var w, R;
      const _ = e == null ? void 0 : e[l.code], y = (R = (w = i[l.row]) == null ? void 0 : w[l.side]) == null ? void 0 : R.tire, b = (_ == null ? void 0 : _.pressure) ?? (y == null ? void 0 : y.pressure), x = Number(b), S = String((_ == null ? void 0 : _.unit) || (y == null ? void 0 : y.unit) || (y == null ? void 0 : y.pressureUnit) || "").trim();
      let E = S || "PSI", k = null;
      Number.isFinite(x) && x > 0 && (S || (E = x < 10 ? "bar" : x > 120 ? "kPa" : "PSI"), k = E.toLowerCase() === "bar" ? Number(x.toFixed(1)) : Math.round(x));
      const P = !!(_ != null && _.low) || !!(y != null && y.pressureLow) || !!r[l.sumKey] || this.isOn(l.bs);
      return { label: l.label, pressure: k, unit: E, low: P };
    }) : [{ label: "ALL 4 TIRES", pressure: null, unit: "PSI", low: this.isOn(`binary_sensor.${this.prefix}_tire_pressure_all`) }];
  }
  /** Motorized charge port door state (true=open, false=closed, null=unknown). */
  get chargePortOpen() {
    if (typeof this.cockpitMeta.charge_port_open == "boolean")
      return this.cockpitMeta.charge_port_open;
    const e = this.rawVehicleStatus.evStatus, t = e == null ? void 0 : e.chargingDoorState;
    if (t == null) return null;
    const i = Number(t);
    return Number.isFinite(i) ? i !== 0 : ["open", "opened", "true", "on"].includes(String(t).toLowerCase());
  }
  /** Live vehicle AC charging current throttle ("100%" | "90%" | "60%"). */
  get liveChargingCurrent() {
    const e = this.cockpitMeta.vehicle_charging_current;
    if (typeof e == "string" && ["100%", "90%", "60%"].includes(e)) return e;
    const t = this.rawVehicleStatus.evStatus, i = { 1: "100%", 2: "90%", 3: "60%" }[String((t == null ? void 0 : t.chargingCurrent) ?? "")];
    return i || this.cockpitStr("select", "ac_charging_current", "100%", `input_select.${this.prefix}_ac_current_level`);
  }
  /** Configured SoC bar color style ("Classic EV" | "Minimalist" | "Mint-Emerald"). */
  get socBarStyle() {
    const e = this.cockpitMeta.soc_bar_style;
    if (e === "Minimalist" || e === "Mint-Emerald" || e === "Classic EV") return e;
    const t = this.str(`input_select.${this.prefix}_soc_bar_style`, "Classic EV");
    return t === "Minimalist" || t === "Mint-Emerald" ? t : "Classic EV";
  }
  /** Live 4-corner window status (0 = Closed, 1 = Open, 2 = Vented). */
  get windows() {
    const e = this.cockpitMeta.windows, t = this.rawVehicleStatus.windowStatus || {}, i = (r) => {
      const n = Number(r);
      return n === 1 || n === 2 ? n : 0;
    };
    return {
      fl: i((e == null ? void 0 : e.fl) ?? t.windowFL),
      fr: i((e == null ? void 0 : e.fr) ?? t.windowFR),
      rl: i((e == null ? void 0 : e.rl) ?? t.windowRL),
      rr: i((e == null ? void 0 : e.rr) ?? t.windowRR)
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
    const e = this.cockpitMeta.health_12v, t = this.num(`sensor.${this.prefix}_car_battery_level`, NaN), i = Number.isFinite(t) && t > 0 ? Math.round(t) : null;
    if (e && typeof e == "object") {
      const s = Array.isArray(e.daily_counts) ? e.daily_counts.map((c) => Number(c) || 0) : [0, 0, 0, 0, 0, 0, 0], o = Array.isArray(e.history) ? e.history.filter((c) => Array.isArray(c) && c.length === 2) : [];
      return {
        status: String(e.status || "Healthy"),
        soc: typeof e.soc == "number" ? e.soc : i,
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
      soc: i,
      low_threshold: Math.round(this.num(`input_number.${this.prefix}_low_12v`, 60)),
      topups_today: r,
      topups_7d: n,
      last_topup: this.str(`input_datetime.${this.prefix}_12v_last_topup`, ""),
      daily_counts: [0, 0, 0, 0, 0, 0, r],
      history: i !== null ? [[Math.floor(Date.now() / 1e3), i]] : []
    };
  }
  /** Region-supported remote command capabilities (auto-detected by v4 backend or v3.1 sensors/payload). */
  get capabilities() {
    var y, b;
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
      const x = !!this.raw(`binary_sensor.${this.prefix}_cap_hazard_lights`), S = this.isOn(`binary_sensor.${this.prefix}_cap_hazard_horn`);
      return {
        windows: this.isOn(`binary_sensor.${this.prefix}_cap_windows`),
        charge_port: this.isOn(`binary_sensor.${this.prefix}_cap_charge_port`),
        charging_current: this.isOn(`binary_sensor.${this.prefix}_cap_charging_current`),
        off_peak: this.isOn(`binary_sensor.${this.prefix}_cap_off_peak`),
        hazard_lights: x ? this.isOn(`binary_sensor.${this.prefix}_cap_hazard_lights`) : S,
        horn_lights: x ? this.isOn(`binary_sensor.${this.prefix}_cap_horn_lights`) : S
      };
    }
    const t = this.raw(`sensor.${this.prefix}_data`), i = (y = t == null ? void 0 : t.attributes) == null ? void 0 : y.vehicle_data, r = !!(i && typeof i == "object" && ("lastVehicleInfo" in i || "vinKey" in i)), n = this.raw(`sensor.${this.prefix}_geocoded_location`), s = ((b = n == null ? void 0 : n.attributes) == null ? void 0 : b.address) || {}, o = String(s.country_code || "").trim().toLowerCase(), c = o === "ca", m = o === "us" || r, d = o === "br", l = !!(i && typeof i == "object" && !r && ("vehicleStatus" in i || "State" in i)) || this.has(`binary_sensor.${this.prefix}_front_left_window`), _ = !r && !c && (m || l);
    return {
      windows: !m && !c && l,
      charge_port: !m && !c && !d && l,
      charging_current: !m && !c && l,
      off_peak: !m && (c || l),
      hazard_lights: _,
      horn_lights: _ && !d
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
  /** Call a native kia_ev_cockpit service with vehicle prefix automatically attached. */
  async callCockpit(e, t = {}) {
    await this.hass.callService("kia_ev_cockpit", e, {
      kia_prefix: this.prefix,
      ...t
    });
  }
  /** Update a native v4 entity (switch, select, number, time). */
  async setEntityValue(e, t, i, r) {
    const n = this.cockpitEntity(e, t, r);
    if (!n) return;
    const s = n.split(".")[0];
    s === "switch" || s === "input_boolean" ? await this.hass.callService(s, i ? "turn_on" : "turn_off", { entity_id: n }) : s === "select" || s === "input_select" ? await this.hass.callService(s, "select_option", { entity_id: n, option: String(i) }) : s === "number" || s === "input_number" ? await this.hass.callService(s, "set_value", { entity_id: n, value: Number(i) }) : s === "time" ? await this.hass.callService("time", "set_value", { entity_id: n, time: String(i) }) : s === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: n, time: String(i) });
  }
}
function ti(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function Me(a, e = !1, t = "7:30 AM") {
  if (!a) return t;
  const i = a.split(":"), r = Number(i[0]), n = Number(i[1]);
  if (!Number.isFinite(r) || !Number.isFinite(n)) return t;
  const s = r >= 12 ? e ? "p" : " PM" : e ? "a" : " AM";
  return `${r % 12 || 12}:${String(n).padStart(2, "0")}${s}`;
}
function gt(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, r = Number(t[1]) || 0, n = (i * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}:00`;
}
const Ui = le`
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

    /* ── Hero Showcase Card (1:1 v3.1 hero.yaml) ── */
    .hero-card {
      position: relative;
      background: var(--kia-surface-hero);
      border: 1px solid light-dark(rgba(17, 24, 39, 0.09), rgba(255, 255, 255, 0.11));
      box-shadow:
        inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.14)),
        0 14px 28px light-dark(rgba(17, 24, 39, 0.07), rgba(0, 0, 0, 0.65));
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
      font-weight: 900;
      letter-spacing: 0.06em;
      color: var(--kia-text-primary);
      line-height: 1;
      white-space: nowrap;
    }

    .hero-zone-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      max-width: 135px;
      overflow: hidden;
      text-overflow: ellipsis;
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
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      background: light-dark(rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(17, 24, 39, 0.12), rgba(255, 255, 255, 0.11));
      color: light-dark(#374151, #cbd5e1);
    }

    .hero-sync-btn.stale {
      background: light-dark(rgba(217, 119, 6, 0.12), rgba(251, 191, 36, 0.14));
      border-color: light-dark(rgba(217, 119, 6, 0.38), rgba(251, 191, 36, 0.42));
      color: var(--kia-accent-amber);
    }

    .hero-sync-btn.busy {
      background: light-dark(rgba(37, 99, 235, 0.12), rgba(56, 189, 248, 0.18));
      border-color: light-dark(rgba(37, 99, 235, 0.40), rgba(56, 189, 248, 0.52));
      color: var(--kia-accent-sky);
      animation: kia-shimmer 1.2s ease-in-out infinite;
    }

    .hero-cfg-btn {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      background: light-dark(#f3f4f6, rgba(255, 255, 255, 0.06));
      border: 1px solid light-dark(rgba(17, 24, 39, 0.10), rgba(255, 255, 255, 0.11));
      color: light-dark(#374151, #cbd5e1);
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
      animation: kia-shimmer 2s ease-in-out infinite;
    }

    .hero-pin-chip {
      background: light-dark(rgba(255, 255, 255, 0.96), rgba(10, 15, 24, 0.94));
      color: light-dark(#111827, #ffffff);
      font-size: 9.5px;
      font-weight: 900;
      padding: 2.5px 7px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      box-shadow: 0 2px 8px light-dark(rgba(17, 24, 39, 0.12), transparent);
    }

    /* ── Hero Bottom Bar (1:1 v3.1 hero.yaml bar) ── */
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
      font-weight: 700;
      color: var(--kia-text-secondary);
    }

    .hero-vdiv {
      width: 1px;
      height: 20px;
      background: light-dark(rgba(17, 24, 39, 0.14), rgba(255, 255, 255, 0.14));
      align-self: center;
    }

    .hero-soc-val {
      font-size: 22px;
      font-weight: 900;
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
      background: light-dark(rgba(17, 24, 39, 0.10), rgba(255, 255, 255, 0.08));
      margin-top: 11px;
      overflow: visible;
    }

    .soc-band-dc {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(37, 99, 235, 0.14), rgba(56, 189, 248, 0.14));
    }

    .soc-band-ac {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      border-radius: 999px;
      background: light-dark(rgba(22, 163, 74, 0.16), rgba(34, 197, 94, 0.20));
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
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      width: 100%;
    }

    /* ── 4 Quick Controls (1:1 v3.1 quick_controls.yaml) ── */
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
      background: light-dark(#ffffff, rgba(15, 24, 38, 0.80));
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
    }

    .qc-btn.unlocked {
      background: light-dark(#fffbeb, rgba(251, 191, 36, 0.20));
      border: 1.5px solid light-dark(rgba(217, 119, 6, 0.55), rgba(251, 191, 36, 0.68));
    }

    .qc-btn.active-sky {
      background: light-dark(#eff6ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid light-dark(rgba(37, 99, 235, 0.50), rgba(56, 189, 248, 0.68));
    }

    .qc-btn.busy {
      background: light-dark(#eff6ff, rgba(56, 189, 248, 0.22));
      border: 1.5px solid var(--kia-accent-sky);
      animation: kia-shimmer 1.1s ease-in-out infinite;
    }

    .qc-lbl {
      font-size: 10px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
    }

    /* ── 2x2 Bento Grid (1:1 v3.1 card_charging / card_climate / card_session / card_departure) ── */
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
      height: 162px;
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
      background: light-dark(rgba(17, 24, 39, 0.06), rgba(255, 255, 255, 0.07));
    }

    .bento-hit-area:focus-visible {
      outline: 2px solid var(--kia-accent-sky);
      outline-offset: -2px;
    }

    .bento-card.bottom-row {
      height: 158px;
    }

    .bento-card.warm {
      border-color: light-dark(rgba(234, 88, 12, 0.36), rgba(255, 123, 41, 0.58));
      background: linear-gradient(
        155deg,
        light-dark(#fff7ed, rgba(255, 123, 41, 0.24)) 0%,
        light-dark(#ffffff, rgba(22, 12, 8, 0.94)) 85%
      );
    }

    .bento-card.cool {
      border-color: light-dark(rgba(37, 99, 235, 0.34), rgba(56, 189, 248, 0.52));
      background: linear-gradient(
        155deg,
        light-dark(#eff6ff, rgba(56, 189, 248, 0.22)) 0%,
        light-dark(#ffffff, rgba(10, 18, 28, 0.94)) 85%
      );
    }

    .bento-card.live-emerald {
      border-color: light-dark(rgba(22, 163, 74, 0.36), rgba(34, 197, 94, 0.52));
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
      gap: 10px;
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

    .bento-icon-box {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      width: 36px;
      height: 36px;
      border-radius: 12px;
      background: light-dark(#f3f4f6, rgba(255, 255, 255, 0.07));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .bento-title {
      font-size: 15px;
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

    .bento-pill-track {
      position: relative;
      z-index: 3;
      pointer-events: auto;
      height: 38px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid light-dark(rgba(17, 24, 39, 0.08), rgba(255, 255, 255, 0.08));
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
      border: 1px solid light-dark(rgba(17, 24, 39, 0.08), rgba(255, 255, 255, 0.08));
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
      border: 1px solid light-dark(rgba(17, 24, 39, 0.08), rgba(255, 255, 255, 0.08));
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      width: 100%;
      font-variant-numeric: tabular-nums;
    }

    /* ── Tablet / Desktop 5-Tile Vitals Card (1:1 v3.1 vitals.yaml — hidden on phone!) ── */
    .vitals-card {
      display: none;
      background: var(--kia-surface-glass);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 14px 15px;
    }

    .vitals-5 {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
    }

    .v5-tile {
      background: light-dark(#f9fafb, rgba(7, 12, 20, 0.54));
      border: 1px solid light-dark(rgba(17, 24, 39, 0.08), rgba(255, 255, 255, 0.06));
      border-radius: 11px;
      padding: 7px 8px;
      text-align: left;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }

    .v5-cap {
      font-size: 7.5px;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: var(--kia-text-muted);
      line-height: 1;
    }

    .v5-val {
      font-size: 13px;
      font-weight: 900;
      margin-top: 3px;
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* ── 3rd Column Wide Desktop Rail ── */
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
      animation: kia-spin 1s linear infinite;
    }

    .kia-air1,
    .kia-air2,
    .kia-air3 {
      stroke-dasharray: 18 40;
      animation: kia-air 2.1s ease-in-out infinite;
    }
    .kia-air2 {
      animation-delay: -0.7s;
    }
    .kia-air3 {
      animation-delay: -1.4s;
    }

    .kia-cm1 {
      stroke-dasharray: 46 214;
      animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .kia-cm2 {
      stroke-dasharray: 22 238;
      animation: kia-comet 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      animation-delay: -0.9s;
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
      animation: kia-ripple 2.2s ease-out infinite;
    }
    .kia-rp2 {
      animation-delay: -1.1s;
    }
  }

  @layer responsive {
    .tablet-map-card {
      display: none;
    }

    @container (min-width: 840px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .vitals-card,
      .cockpit-grid:not([data-layout="compact"]) .tablet-map-card {
        display: block;
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-card,
      .cockpit-grid:not([data-layout="compact"]) .bento-card.bottom-row {
        height: 148px;
        padding: 12px 13px;
        gap: 8px;
      }
      .cockpit-grid:not([data-layout="compact"]) .bento-top-btn {
        gap: 7px;
      }
    }

    @container (min-width: 1200px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr) minmax(0, 0.85fr);
        align-items: start;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .wide-rail {
        display: flex;
      }
    }

    .cockpit-grid[data-layout="wide"] .vitals-card,
    .cockpit-grid[data-layout="wide"] .tablet-map-card {
      display: block;
    }
    .cockpit-grid[data-layout="wide"] .wide-rail {
      display: flex;
    }
  }
`;
function Bt(a, e = !1) {
  return p`
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.3"
      stroke-linecap="round"
      stroke-linejoin="round"
      class=${e ? "kia-spin" : ""}
      style="stroke:${a};display:block;flex-shrink:0;"
    >
      <path d="M21 12a9 9 0 0 1-15.5 6.36L3 16"></path>
      <path d="M3 21v-5h5"></path>
      <path d="M3 12a9 9 0 0 1 15.5-6.36L21 8"></path>
      <path d="M21 3v5h-5"></path>
    </svg>
  `;
}
function jt(a = 14) {
  return p`
    <svg
      width=${a}
      height=${a}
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
function Hi(a, e, t, i, r, n, s, o) {
  const d = e / 100 * 731, l = t / 100 * 324, _ = i ? 12 : -12, y = r ? s ? "#38bdf8" : "#22c55e" : "#38bdf8", b = s ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", x = i ? 657 : 74, S = i ? x - 12 : x + 12, E = i ? `M ${S} 196 C ${S - 18} 256, ${Math.min(621, d + 52)} ${Math.max(l + 76, 232)}, ${d + 20} ${l + 32} C ${d + 12} ${l + 16}, ${d + 6} ${l + 6}, ${d} ${l}` : `M ${S} 196 C ${S + 18} 256, ${Math.max(110, d - 52)} ${Math.max(l + 76, 232)}, ${d - 20} ${l + 32} C ${d - 12} ${l + 16}, ${d - 6} ${l + 6}, ${d} ${l}`, k = i ? `M 739 242 C 667 256, ${Math.min(641, d + 72)} 240, ${d + 30} ${l + 34} C ${d + 18} ${l + 18}, ${d + 9} ${l + 6}, ${d} ${l}` : `M -8 242 C 64 256, ${Math.max(90, d - 72)} 240, ${d - 30} ${l + 34} C ${d - 18} ${l + 18}, ${d - 9} ${l + 6}, ${d} ${l}`, P = (w) => K`
    <path d="${w}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${w}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${w}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${y}"></path>
    ${r ? K`
            <path d="${w}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${y}"></path>
            <path d="${w}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${w}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${b}"></path>
          ` : C}
  `;
  return K`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${s ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${y}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${y}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${y}"></stop>
        </radialGradient>
      </defs>
      ${r || n ? K`
              ${a === "Wallbox" ? K`
                      <rect x="${x - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${x - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${x - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${x - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${x}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${y}"></circle>
                      <circle cx="${x}" cy="143" r="4" fill="${b}"></circle>
                      ${P(E)}
                      <path d="M ${d + _} ${l + 11} L ${d + _ * 0.25} ${l + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : a === "Tether" ? K`
                        ${P(k)}
                        <path d="M ${d + _} ${l + 11} L ${d + _ * 0.25} ${l + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : K`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${y}"></ellipse>`}
              <circle cx="${d}" cy="${l}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? K`
                      <circle cx="${d}" cy="${l}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${y}"></circle>
                      <circle cx="${d}" cy="${l}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${b}"></circle>
                    ` : C}
              <circle cx="${d}" cy="${l}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${y}"></circle>
              <circle cx="${d}" cy="${l}" r="2.8" fill="${b}"></circle>
            ` : C}
      ${o ? K`
              <g>
                <line x1="${d}" y1="0" x2="${d}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${l}" x2="${731}" y2="${l}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${d}" cy="${l}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, d + 22))}" y="${Math.max(10, l - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, d + 77))}" y="${Math.max(25, l - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : C}
    </svg>
  `;
}
function Ii(a) {
  if (!a) return { text: "—", stale: !0 };
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function Wi(a) {
  if (!a || !a.includes(":")) return "7:30 AM";
  const [e, t] = a.split(":").map(Number), i = /* @__PURE__ */ new Date();
  return i.setHours(e || 0, t || 0, 0, 0), i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function Bi(a, e) {
  const t = e.prefix, i = e.num(`sensor.${t}_ev_battery_level`), r = Number.isFinite(i) && i >= 0, n = r ? Math.max(0, Math.min(100, Math.round(i))) : 0, s = e.num(`sensor.${t}_ev_range`), o = Number.isFinite(s) && s >= 0, c = o ? String(Math.round(s)) : "—", m = e.raw(`device_tracker.${t}_location`), d = ((m == null ? void 0 : m.state) || "").trim(), l = d.toLowerCase(), _ = !m || ["unavailable", "unknown", ""].includes(l);
  let y = _ ? "Offline" : "Away", b = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", x = "var(--kia-text-secondary)";
  _ ? (b = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", x = "var(--kia-accent-danger)") : ["not_home", "away", "none"].includes(l) ? y = e.geocodedLocation.shortLabel : (y = d.replace(/\b\w/g, (v) => v.toUpperCase()), l === "home" ? (y = "Home", b = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", x = "var(--kia-accent-sky)") : ["work", "office"].includes(l) ? (b = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", x = "var(--kia-accent-purple)") : (b = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", x = "var(--kia-accent-amber)"));
  const S = e.str(`sensor.${t}_last_updated_at`) || e.str(`sensor.${t}_data_last_updated_at`), E = Ii(S), k = e.charging || e.isOn(`switch.${t}_ev_charging`), P = e.pluggedIn, w = e.hvacOn, R = e.locked, W = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), F = e.pendingAction, O = e.targetTemp, $ = e.currentCabinTemp, N = e.isWarming, L = e.num(`sensor.${t}_ev_charging_power`, 0), M = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), D = k ? Math.max(L, M) : M > 0.5 ? M : 0, g = k && L > 25, z = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), T = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_dc_charging_limit`, 100)))), H = g ? T : z, B = g ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, u = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), A = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), X = e.num(
    `sensor.${t}_ev_battery_charge_remaining_time`,
    e.num(`sensor.${t}_charging_time_left`, e.num(`sensor.${t}_ev_time_to_full_charge`, NaN))
  );
  let Y = "", Z = "";
  if (k && Number.isFinite(X) && X > 0) {
    const v = Math.round(X), U = Math.floor(v / 60), me = v % 60;
    Y = (U > 0 ? `${U}h ${me}m` : `${me}m`) + " left";
    const Ot = new Date(Date.now() + v * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    Z = ` · ${U > 0 ? `${U}h ${me}m` : `${me}m`} to ${H}% (${Ot})`;
  }
  const pe = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), ne = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), J = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), f = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${t}_efficiency`), I = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), ie = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), ue = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), ii = Wi(ue), ai = Math.round(
    e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)
  ), ri = e.heroImage, ni = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), xt = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), si = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), oi = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), ci = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`).toLowerCase() === "right", yt = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), ee = [];
  e.isOn(`binary_sensor.${t}_sunroof`) && ee.push({ ax: 46, ay: 29, px: 43, py: 4, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)", crit: !1 }), e.isOn(`binary_sensor.${t}_back_left_door`) && ee.push({ ax: 52.5, ay: 31, px: 60, py: 19, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_front_left_door`) && ee.push({ ax: 63, ay: 43, px: 84, py: 28, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_hood`) && ee.push({ ax: 67, ay: 46, px: 87, py: 41, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_front_right_door`) && ee.push({ ax: 43, ay: 57, px: 50, py: 85, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_back_right_door`) && ee.push({ ax: 37, ay: 56, px: 22, py: 85, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_trunk`) && ee.push({ ax: 32, ay: 45, px: 13, py: 39, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)", crit: !0 });
  const qe = e.windows, ae = [
    { k: "FL", v: qe.fl, ax: 59.5, ay: 35.5, px: 80, py: 15 },
    { k: "FR", v: qe.fr, ax: 43, ay: 35, px: 42, py: 15 },
    { k: "RL", v: qe.rl, ax: 50, ay: 30, px: 61, py: 6 },
    { k: "RR", v: qe.rr, ax: 38, ay: 37, px: 19, py: 17 }
  ].filter((v) => v.v === 1 || v.v === 2);
  if (ae.length === 4 && ae.every((v) => v.v === 1))
    ee.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · OPEN",
      col: "var(--kia-accent-danger)",
      crit: !0
    });
  else if (ae.length === 4 && ae.every((v) => v.v === 2))
    ee.push({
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
    for (const v of ae)
      ee.push({
        ax: v.ax,
        ay: v.ay,
        px: v.px,
        py: v.py,
        dir: "up",
        label: `${v.k} WIN · ${v.v === 1 ? "OPEN" : "VENT"}`,
        col: v.v === 1 ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)",
        crit: v.v === 1
      });
  const V = [];
  for (const v of ee) {
    const U = { ...v };
    for (let me = 0; me < 6 && V.find((Nt) => Math.abs(Nt.px - U.px) < 23 && Math.abs(Nt.py - U.py) < 11.5); me++)
      U.dir === "down" ? U.py = Math.min(95, U.py + 12) : U.py >= 14 ? U.py = Math.max(3, U.py - 12) : U.px = U.px < 50 ? Math.max(12, U.px - 14) : Math.min(88, U.px + 14);
    V.push(U);
  }
  const ge = V.some((v) => v.crit), st = V.length > 0 && xt !== "Universal Pill", li = `${st && V.some((v) => v.dir === "up") ? "12px" : "-6px"} 0 ${st && V.some((v) => v.dir === "down") ? "8px" : "-2px"} 0`, di = (v) => {
    const U = e.str(v, "Off");
    return U !== "Off" && U !== "";
  }, Xe = e.hybridAvailable ? [
    `select.${t}_seat_driver_with_climate`,
    `select.${t}_seat_passenger_with_climate`,
    `select.${t}_seat_left_rear_with_climate`,
    `select.${t}_seat_right_rear_with_climate`,
    `select.${t}_steering_wheel_heat_with_climate`
  ].filter(di).length + (e.isOn(`switch.${t}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${t}_rear_defrost_with_climate`) ? 1 : 0) : 0, re = e.num(`sensor.${t}_car_battery_level`), _t = e.num(`sensor.${t}_odometer`), $e = e.num(`sensor.${t}_dtc_count`), pi = e.str(`sensor.${t}_next_service`, "—"), $t = V.length > 0 || Number.isFinite($e) && $e > 0 || Number.isFinite(re) && re < 65, wt = e.socBarStyle;
  let j = "var(--kia-text-secondary)";
  r && (g ? j = "var(--kia-accent-sky)" : k ? j = "var(--kia-accent-emerald)" : wt === "Minimalist" ? n <= 15 ? j = "var(--kia-accent-danger)" : n <= 30 ? j = "var(--kia-accent-amber)" : j = "light-dark(#334155, #e2e8f0)" : wt === "Mint-Emerald" ? n <= 20 ? j = "var(--kia-accent-danger)" : n <= 40 ? j = "var(--kia-accent-amber)" : n <= 65 ? j = "light-dark(#0d9488, #2dd4bf)" : j = "var(--kia-accent-emerald)" : n <= 20 ? j = "var(--kia-accent-danger)" : n <= 40 ? j = "var(--kia-accent-amber)" : j = "var(--kia-accent-emerald)");
  const ui = V.length ? ge ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.34) 0%, transparent 72%)" : k ? g ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : w ? N ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", gi = V.length ? ge ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)" : k ? g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : w && N ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)", q = [];
  if (e.isOn(`binary_sensor.${t}_front_left_door`) && q.push("FL Door"), e.isOn(`binary_sensor.${t}_front_right_door`) && q.push("FR Door"), e.isOn(`binary_sensor.${t}_back_left_door`) && q.push("RL Door"), e.isOn(`binary_sensor.${t}_back_right_door`) && q.push("RR Door"), e.isOn(`binary_sensor.${t}_hood`) && q.push("Frunk"), e.isOn(`binary_sensor.${t}_trunk`) && q.push("Trunk"), e.isOn(`binary_sensor.${t}_sunroof`) && q.push("Sunroof"), ae.length === 4 && ae.every((v) => v.v === 1))
    q.push("4 Windows Open");
  else if (ae.length === 4 && ae.every((v) => v.v === 2))
    q.push("4 Windows Vented");
  else
    for (const v of ae)
      q.push(`${v.k} Win ${v.v === 1 ? "Open" : "Vented"}`);
  let he = `To ${z}% AC cap · Tap for caps`, ot = "", we = "var(--kia-text-secondary)";
  r ? q.length > 0 ? (he = `Perimeter alert · ${q.join(", ")}`, we = ge ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)") : k ? (he = `${g ? "DC Fast" : "Charging"}${D > 0 ? ` · ${D.toFixed(1)} kW` : ""}${Z}`, we = g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : w ? (he = `${N ? "Warming cabin" : "Cooling cabin"} to ${O}${e.tempUnit}`, we = N ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !R && e.has(`lock.${t}_door_lock`) ? (he = "Doors unlocked · Tap Lock or Car", we = "var(--kia-accent-amber)") : u > 0 && (he = `${P ? "Plugged in · " : ""}To ${z}% AC cap`, ot = `+${u.toFixed(1)} kWh · ${e.currency}${A.toFixed(2)}`) : (he = "Telemetry offline · Tap Sync above", we = "var(--kia-accent-danger)");
  const Ce = ke(
    a,
    () => G("diagnostics", a),
    () => void e.callCockpit("refresh_vehicle")
  ), De = F.startsWith("Lock") || F.startsWith("Unlock"), Qe = F.startsWith("Flash"), Ze = F.startsWith("Horn"), Je = F.startsWith("Defrost"), Ee = ke(
    a,
    () => {
      const v = R ? `Unlock ${e.vehicleName} doors?` : `Lock ${e.vehicleName} doors?`;
      window.confirm(v) && e.callCockpit("safe_action", {
        target_action: R ? "lock.unlock" : "lock.lock",
        target_entity: `lock.${t}_door_lock`
      });
    },
    () => G("diagnostics", a),
    "medium"
  ), Se = ke(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    }),
    () => G("location", a)
  ), Ae = ke(
    a,
    () => {
      window.confirm(`Sound ${e.liveVehicleName} horn and flash lights?`) && e.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${t}_start_hazard_lights_and_horn`
      });
    },
    () => G("location", a),
    "medium"
  ), Oe = ke(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => G("climate", a),
    "medium"
  ), hi = () => {
    const v = k ? `Stop active ${e.liveVehicleName} charging session?` : `Start ${e.liveVehicleName} charging?`;
    window.confirm(v) && (h(a, "medium"), e.callCockpit("safe_action", {
      target_action: k ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    }));
  }, mi = () => {
    h(a, "medium"), e.callCockpit(w ? "hybrid_climate_stop" : "hybrid_climate_start");
  }, vi = () => {
    h(a, "medium"), e.setEntityValue(
      "switch",
      "departure_planner",
      !I,
      `input_boolean.${t}_departure_enabled`
    );
  }, Ct = (v) => {
    h(a, "light");
    const U = Math.max(50, Math.min(100, H + v));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: B,
      action_data: { value: U }
    });
  }, bi = k ? D > 0 ? `${D.toFixed(1)} kW${Y ? ` · ${Y}` : " active"}` : Y || "Charging active" : P ? u > 0 ? `Ready · +${u.toFixed(1)} kWh` : "Ready · Tap icon to charge" : u > 0 ? `Unplugged · +${u.toFixed(1)} kWh` : "Unplugged", ki = w ? Number.isFinite($) ? `${Math.round($)}${e.tempUnit} → ${O}${e.tempUnit}` : N ? "Warming cabin" : "Cooling cabin" : Xe > 0 ? `${Xe} comfort preset${Xe === 1 ? "" : "s"} armed` : "Tap icon to precondition", ct = N ? "#ff7b29" : "#38bdf8", fi = V.length === 1 ? V[0].label.includes("OPEN") || V[0].label.includes("VENT") ? V[0].label : `${V[0].label} OPEN` : `${V.length} ${ge ? "OPEN" : "VENT"}`, Et = e.capabilities.hazard_lights, St = e.capabilities.horn_lights, At = 2 + (Et ? 1 : 0) + (St ? 1 : 0);
  return p`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"}>
        <!-- Column 1: Hero Showcase + Adaptive Quick Controls (+ 5-Tile Vitals on Tablet) -->
        <div class="cockpit-col">
          <section class="hero-card" part="hero">
            <!-- Hero Top Bar: EV9 + Zone | Sync/Pending | Gear -->
            <div class="hero-hdr">
              <button
                class="kia-btn hero-hdr-left"
                @click=${() => {
    h(a, "light"), G("location", a);
  }}
              >
                <span class="hero-vname">${e.liveVehicleName}</span>
                <span class="hero-zone-pill" style=${b}>
                  <span class="hero-zone-dot" style="background:${x};"></span>
                  <span>${y}</span>
                </span>
                ${xt === "Universal Pill" && V.length > 0 ? p`
                      <span class="kia-badge ${ge ? "danger" : "amber"}">
                        ${fi}
                      </span>
                    ` : C}
              </button>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!F && Number.isFinite(re) && re > 0 && re < 65 ? p`<span class="kia-badge amber kia-num">12V ${Math.round(re)}%</span>` : C}
                <button
                  class="kia-btn hero-sync-btn ${F ? "busy" : E.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  @click=${() => {
    h(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${F ? p`${Bt("var(--kia-accent-sky)", !0)}<span>${F}</span>` : p`${Bt(E.stale ? "var(--kia-accent-amber)" : "var(--kia-accent-purple)")}<span>${E.text}</span>`}
                </button>
              </div>

              <button
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    h(a, "light"), G("config", a);
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              class="kia-btn hero-car-btn"
              @click=${Ce.onClick}
              @pointerdown=${Ce.onPointerDown}
              @pointermove=${Ce.onPointerMove}
              @pointerup=${Ce.onPointerUp}
              @pointercancel=${Ce.onPointerCancel}
              @contextmenu=${Ce.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${ui}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${gi} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${li};">
                <img
                  class="hero-img"
                  src=${ri}
                  alt=${e.vehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(17,24,39,0.32),rgba(0,0,0,0.92)))${w ? ` drop-shadow(0 0 12px ${N ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${w ? K`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${ct}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${ct}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${ct}"></path>
                      </svg>
                    ` : C}
                ${k || P || yt ? Hi(ni, si, oi, ci, k, P, g, yt) : C}
                ${st ? p`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${V.map(
    (v) => K`
                            <line x1="${v.ax}" y1="${v.ay}" x2="${v.px}" y2="${v.py}" stroke="${v.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${v.ax}" cy="${v.ay}" r="1.2" fill="${v.col}"></circle>
                          `
  )}
                      </svg>
                      ${V.map(
    (v) => p`
                          <div
                            class="hero-pin-lbl"
                            style="left:${v.px}%;top:${v.py}%;transform:${v.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${v.col};font-size:9px;">${v.label}</div>
                          </div>
                        `
  )}
                    ` : C}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              class="kia-btn hero-bar-btn"
              @click=${() => {
    h(a, "light"), G("charging", a);
  }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${c}</span>
                    <span class="hero-range-unit">${e.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${j}">${r ? n : "—"}</span>
                    <span style="font-size:12px;font-weight:800;color:${j};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${z}%</span>
                  <span class="kia-badge sky">DC ${T}%</span>
                  ${jt(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${T}%;"></div>
                <div class="soc-band-ac" style="width:${z}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${n}%;background:linear-gradient(90deg,color-mix(in srgb,${j} 80%,transparent),${j});"
                ></div>
                ${z === T ? p`<div class="soc-mark" style="left:${z}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : p`
                      <div class="soc-mark" style="left:${z}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${T}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${we};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${he}</span>
                ${ot ? p`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${ot}</span>` : C}
              </div>
            </button>
          </section>

          <!-- Adaptive Quick Controls: 4-Col (Flash+Horn) / 3-Col (Flash-only e.g. Brazil) / 2-Col (Locked | Defrost on Kia USA & CA) -->
          <div
            class="qc-grid"
            part="dock"
            style=${At === 4 ? "" : `grid-template-columns:repeat(${At},minmax(0,1fr));`}
          >
            <button
              class="kia-btn qc-btn ${De ? "busy" : R ? "" : "unlocked"}"
              @click=${Ee.onClick}
              @pointerdown=${Ee.onPointerDown}
              @pointermove=${Ee.onPointerMove}
              @pointerup=${Ee.onPointerUp}
              @pointercancel=${Ee.onPointerCancel}
              @contextmenu=${Ee.onContextMenu}
            >
              <ha-icon
                icon=${De ? "mdi:cloud-sync-outline" : R ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${De ? "var(--kia-accent-sky)" : R ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${De ? "var(--kia-accent-sky)" : R ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${De ? F : R ? "Locked" : "Open"}
              </span>
            </button>

            ${Et ? p`
                  <button
                    class="kia-btn qc-btn ${Qe ? "busy" : ""}"
                    @click=${Se.onClick}
                    @pointerdown=${Se.onPointerDown}
                    @pointermove=${Se.onPointerMove}
                    @pointerup=${Se.onPointerUp}
                    @pointercancel=${Se.onPointerCancel}
                    @contextmenu=${Se.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:alarm-light-outline"
                      style="--mdc-icon-size:21px;color:${Qe ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${Qe ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${Qe ? "Flashing…" : "Flash"}
                    </span>
                  </button>
                ` : C}

            ${St ? p`
                  <button
                    class="kia-btn qc-btn ${Ze ? "busy" : ""}"
                    @click=${Ae.onClick}
                    @pointerdown=${Ae.onPointerDown}
                    @pointermove=${Ae.onPointerMove}
                    @pointerup=${Ae.onPointerUp}
                    @pointercancel=${Ae.onPointerCancel}
                    @contextmenu=${Ae.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:bullhorn-outline"
                      style="--mdc-icon-size:21px;color:${Ze ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${Ze ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${Ze ? "Sending…" : "Horn"}
                    </span>
                  </button>
                ` : C}

            <button
              class="kia-btn qc-btn ${Je ? "busy" : W ? "active-sky" : ""}"
              @click=${Oe.onClick}
              @pointerdown=${Oe.onPointerDown}
              @pointermove=${Oe.onPointerMove}
              @pointerup=${Oe.onPointerUp}
              @pointercancel=${Oe.onPointerCancel}
              @contextmenu=${Oe.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${W || Je ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${W || Je ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${Je ? F : "Defrost"}
              </span>
            </button>
          </div>
        </div>

        <!-- Column 2: 2x2 Atelier Bento (Option A: 1-Tap full card -> Studio; Tap icon box -> Quick Action) -->
        <div class="cockpit-col">
          <div class="bento-grid">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${k ? g ? "cool" : "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Charging Studio"
                @click=${() => {
    h(a, "light"), G("charging", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${k ? "Stop charging" : "Start charging"}
                    title=${k ? "Tap to stop charging" : "Tap to start charging"}
                    style="background:${k ? g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}"
                    @click=${(v) => {
    v.stopPropagation(), hi();
  }}
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${k ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${e.oneShot100 ? "amber" : k ? g ? "sky" : "emerald" : P ? "sky" : ""}">
                    ${e.oneShot100 ? "100% 1×" : k ? g ? "DC FAST" : "AC L2" : P ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub" style="color:${k ? g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}">
                    ${bi}
                  </div>
                </div>
              </div>

              <div
                class="bento-pill-track"
                style="border-color:${g ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${(v) => {
    v.stopPropagation(), Ct(-10);
  }}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${(v) => {
    v.stopPropagation(), h(a, "light"), G("charging", a);
  }}
                >
                  ${g ? "DC" : "AC"} ${H}%
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${(v) => {
    v.stopPropagation(), Ct(10);
  }}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${g ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right — 1-Tap full card -> Climate Studio; Tap icon box -> Start/Stop) -->
            <div class="bento-card ${w ? N ? "warm" : "cool" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Climate Studio"
                @click=${() => {
    h(a, "light"), G("climate", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${w ? "Stop climate" : "Start climate"}
                    title=${w ? "Tap to stop climate" : "Tap to start climate"}
                    style="background:${w ? N ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""}"
                    @click=${(v) => {
    v.stopPropagation(), mi();
  }}
                  >
                    <ha-icon
                      icon=${w ? N ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${w ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${w ? N ? "orange" : "sky" : ""}">
                    ${w ? N ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${w ? N ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : Xe > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${ki}
                  </div>
                </div>
              </div>

              <div class="bento-pill-track">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${(v) => {
    v.stopPropagation(), h(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  @click=${(v) => {
    v.stopPropagation(), h(a, "light"), G("climate", a);
  }}
                >
                  ${O}${e.tempUnit}
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${(v) => {
    v.stopPropagation(), h(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left) -->
            <button
              type="button"
              class="kia-btn bento-card bottom-row ${k ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    h(a, "light"), G("analytics", a);
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${k ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 14%,transparent)"};border:1px solid ${k ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:19px;color:${k ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${k ? "emerald" : ""}">${k ? "LIVE" : "DONE"}</span>
                </div>
                <div>
                  <div class="bento-title">${k ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-accent-emerald);font-weight:700;">${pe.toFixed(1)} kWh</span>
                    ·
                    <span style="color:var(--kia-accent-purple);font-weight:700;">+${Math.round(J)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:800;color:var(--kia-accent-sky);">
                    ${Number.isFinite(f) && f > 0 ? f.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(f) && f > 0 ? p`<span style="font-size:8.5px;font-weight:700;color:var(--kia-text-secondary);">${e.distUnit}/kWh</span>` : C}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:800;color:var(--kia-accent-amber);">
                  ${e.currency}${ne.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right — 1-Tap full card -> Departure; Tap icon box -> Toggle ON/OFF) -->
            <div class="bento-card bottom-row ${I ? "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Departure Planner"
                @click=${() => {
    h(a, "light"), G("departure", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${I ? "Disable departure planner" : "Enable departure planner"}
                    title=${I ? "Tap to disable departure" : "Tap to enable departure"}
                    style="background:${I ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-purple) 14%,transparent)"};border:1px solid ${I ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-purple) 30%,transparent)"};"
                    @click=${(v) => {
    v.stopPropagation(), vi();
  }}
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${I ? "#ffffff" : "var(--kia-accent-purple)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${I ? "emerald" : ""}">${I ? "ON" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${I ? "var(--kia-accent-emerald)" : ""}">
                    ${I ? `${ie ? "Weekdays" : "Daily"} · ${ai}${e.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill">
                ${I ? p`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:var(--kia-accent-emerald);font-size:11.5px;font-weight:800;">
                        <span style="width:6px;height:6px;border-radius:999px;background:var(--kia-accent-emerald);"></span>
                        ${ii}
                      </span>
                    ` : p`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:700;">Not Set</span>`}
                ${jt(13)}
              </div>
            </div>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card (1:1 v3.1 vitals.yaml) -->
          <section class="vitals-card">
            <div class="kia-card-hdr" style="margin-bottom:9px;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${$t ? "amber" : "emerald"}">
                ${V.length > 0 ? `${V.length} PERIMETER` : $t ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">${Number.isFinite(_t) ? `${Math.round(_t).toLocaleString()} ${e.distUnit}` : "—"}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(re) && re < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(re) ? `${Math.round(re)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${P ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${P ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">${pi}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite($e) && $e > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite($e) ? String($e) : "—"}
                </div>
              </div>
            </div>
          </section>

          <!-- Tablet / Desktop Live Location Map (1:1 v3.1 components/map.yaml, hidden on phone) -->
          <div class="tablet-map-card">
            <kia-ha-card-embed
              style="--kia-embed-radius:20px;--kia-embed-height:305px;"
              .hass=${e.hass}
              .cardConfig=${{
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 15,
    entities: [{ entity: `device_tracker.${t}_location` }]
  }}
              fallbackText="Vehicle map unavailable."
            ></kia-ha-card-embed>
          </div>
        </div>

        <!-- Column 3 (Wide Desktop >=1200px or layout="wide"): Range Projections, Perimeter & Studio Rail -->
        <aside class="wide-rail">
          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">RANGE PROJECTIONS</span>
              <span class="kia-badge emerald">CAP ${H}%</span>
            </div>
            <div class="kia-grid-2">
              <div class="kia-tile">
                <div class="kia-tile-cap">AT ${H}% CAP</div>
                <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                  ${r && o && i > 0 ? Math.round(Math.max(s, s * (100 / i)) * (H / 100)) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
              <div class="kia-tile">
                <div class="kia-tile-cap">FULL 100%</div>
                <div class="kia-tile-val">
                  ${r && o && i > 0 ? Math.round(Math.max(s, s * (100 / i))) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">SECURITY &amp; PERIMETER</span>
              <span class="kia-badge ${V.length > 0 ? ge ? "danger" : "amber" : "emerald"}">
                ${V.length > 0 ? `${V.length} ${ge ? "OPEN" : "VENT"}` : "ALL SECURED"}
              </span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">
              ${q.length > 0 ? `Active alerts: ${q.join(", ")}` : "Doors, hood, trunk, roof, and windows closed."}
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">STUDIOS</span>
              <span class="kia-badge sky">7 VIEWS</span>
            </div>
            <div class="studio-rail-grid">
              ${[
    { v: "climate", l: "Climate", ic: "mdi:fan" },
    { v: "charging", l: "Charging", ic: "mdi:ev-station" },
    { v: "diagnostics", l: "Diagnostics", ic: "mdi:car-info" },
    { v: "analytics", l: "Analytics", ic: "mdi:chart-areaspline" },
    { v: "departure", l: "Departure", ic: "mdi:clock-outline" },
    { v: "location", l: "Location", ic: "mdi:map-marker-outline" }
  ].map(
    (v) => p`
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:34px;font-size:10.5px;"
                    @click=${() => {
      h(a, "light"), G(v.v, a);
    }}
                  >
                    <ha-icon icon=${v.ic} style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"></ha-icon>
                    ${v.l}
                  </button>
                `
  )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  `;
}
const ji = le`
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
      height: 33px;
      border-radius: 9px;
      font-size: 10.5px;
      font-weight: 800;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
    }

    .aux-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding: 8px 4px;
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
      font-size: 10px;
      font-weight: 800;
      color: var(--kia-text-primary);
      line-height: 1;
    }

    .aux-st {
      font-size: 9.5px;
      font-weight: 900;
      line-height: 1;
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
      gap: 6px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 11px;
      padding: 7px 9px;
      min-width: 0;
    }

    .telem-row-left {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      font-size: 11px;
      font-weight: 700;
      color: var(--kia-text-primary);
    }

    .telem-row-left span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .telem-row-val {
      font-size: 9.5px;
      font-weight: 900;
      flex-shrink: 0;
    }

    /* Charging Studio exact v3.1 controls */
    .cap-grid-6 {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 5px;
    }

    .cap-btn {
      height: 30px;
      border-radius: 10px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 800;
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

    .tou-win-box {
      display: grid;
      grid-template-columns: 28px 1fr 28px;
      align-items: center;
      gap: 4px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 6px 8px;
    }

    .tou-step-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--kia-inset);
      border: 1px solid var(--kia-border);
      color: var(--kia-text-primary);
    }

    .tou-apply-btn {
      width: 100%;
      height: 35px;
      border-radius: 11px;
      font-size: 11px;
      font-weight: 800;
      color: var(--kia-text-primary);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--kia-accent-sky) 18%, transparent),
        color-mix(in srgb, var(--kia-accent-emerald) 14%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
    }
  }
`;
function Ki(a, e) {
  const t = e.prefix, i = e.hvacOn, r = e.targetTemp, n = e.currentCabinTemp, s = e.pendingAction, o = e.hybridInstalled, c = e.hybridAvailable, m = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), d = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], l = `select.${t}_steering_wheel_heat_with_climate`, _ = e.str(l, "Off"), y = `switch.${t}_front_defrost_with_climate`, b = `switch.${t}_rear_defrost_with_climate`, x = e.isOn(y), S = e.isOn(b), E = (g) => g !== "Off" && g !== "", k = d.filter((g) => E(e.str(g.sel, "Off"))).length + (E(_) ? 1 : 0) + (x ? 1 : 0) + (S ? 1 : 0), P = ke(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "winter" })
  ), w = ke(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "summer" })
  ), R = e.cockpitMeta, W = (g, z) => {
    const T = { ...z, ...g && typeof g == "object" ? g : {} };
    return r === Number(T.t) && e.str(d[0].sel, "Off") === String(T.d) && e.str(d[1].sel, "Off") === String(T.p) && e.str(d[2].sel, "Off") === String(T.lr) && e.str(d[3].sel, "Off") === String(T.rr) && _ === String(T.w) && (x ? 1 : 0) === Number(T.fd) && (S ? 1 : 0) === Number(T.rd);
  }, F = W(R.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), O = W(R.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), $ = i ? Number.isFinite(n) ? `HVAC Active · Cabin ${Math.round(n)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(n) ? `Standby · Cabin ${Math.round(n)}${e.tempUnit}` : "Target Setpoint", N = m ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : c ? i ? { cls: "emerald", text: k > 0 ? `ACTIVE · ${k} ARMED` : "CLIMATE ACTIVE" } : k > 0 ? { cls: "orange", text: `${k} ARMED` } : { cls: "sky", text: "HYBRID READY" } : { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }, L = [];
  if ((e.has(`switch.${t}_climate`) || e.has(`binary_sensor.${t}_hvac`)) && L.push({
    lbl: "Cabin HVAC",
    val: i ? "ON" : "OFF",
    icon: "mdi:fan",
    col: i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
    active: i
  }), e.has(`binary_sensor.${t}_air_conditioner`)) {
    const g = e.isOn(`binary_sensor.${t}_air_conditioner`);
    L.push({
      lbl: "A/C Comp.",
      val: g ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: g ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: g
    });
  }
  if (e.has(`binary_sensor.${t}_ev_battery_precondition`)) {
    const g = e.isOn(`binary_sensor.${t}_ev_battery_precondition`);
    L.push({
      lbl: "Battery Precond",
      val: g ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: g ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: g
    });
  }
  if (e.has(`binary_sensor.${t}_defrost`) || e.has(`binary_sensor.${t}_defroster`)) {
    const g = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`);
    L.push({
      lbl: "Front Defrost",
      val: g ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: g ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: g
    });
  }
  if (e.has(`binary_sensor.${t}_back_window_heater`) || e.has(`binary_sensor.${t}_rear_window_heater`)) {
    const g = e.isOn(`binary_sensor.${t}_back_window_heater`) || e.isOn(`binary_sensor.${t}_rear_window_heater`);
    L.push({
      lbl: "Rear Defrost",
      val: g ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: g ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: g
    });
  }
  if (e.has(`binary_sensor.${t}_side_mirror_heater`)) {
    const g = e.isOn(`binary_sensor.${t}_side_mirror_heater`);
    L.push({
      lbl: "Side Mirrors",
      val: g ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: g ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: g
    });
  }
  if (e.has(`binary_sensor.${t}_steering_wheel_heater`) || e.has(`binary_sensor.${t}_steering_wheel_heater_2`)) {
    const g = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
    L.push({
      lbl: "Wheel Heater",
      val: g ? "ON" : "OFF",
      icon: "mdi:steering",
      col: g ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: g
    });
  }
  const M = d.filter((g) => e.has(g.live));
  if (M.length > 0) {
    const g = M.map((T) => e.str(T.live, "Off")).filter(E), z = g.some((T) => T.includes("Heat"));
    L.push({
      lbl: "Seat Climate",
      val: g.length > 0 ? `${g.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col: g.length > 0 ? z ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: g.length > 0
    });
  }
  const D = L.filter((g) => g.active).length;
  return p`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${$}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
    h(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
        >
          <ha-icon icon="mdi:minus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
        <div class="temp-readout">
          ${r}<span style="font-size:13px;font-weight:800;color:var(--kia-text-secondary)">${e.tempUnit}</span>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Increase cabin temperature"
          @click=${() => {
    h(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
        >
          <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
      </section>

      <!-- Hybrid Cabin Seats & Comfort Presets (always shown when ha_kia_hyundai is installed, even if briefly offline) -->
      ${o ? p`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                <span class="kia-badge ${N.cls}">${N.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${m || F ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @click=${P.onClick}
                  @pointerdown=${P.onPointerDown}
                  @pointermove=${P.onPointerMove}
                  @pointerup=${P.onPointerUp}
                  @pointercancel=${P.onPointerCancel}
                  @contextmenu=${P.onContextMenu}
                >
                  <ha-icon
                    icon=${m ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m || O ? "active-sky" : ""}"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @click=${w.onClick}
                  @pointerdown=${w.onPointerDown}
                  @pointermove=${w.onPointerMove}
                  @pointerup=${w.onPointerUp}
                  @pointercancel=${w.onPointerCancel}
                  @contextmenu=${w.onContextMenu}
                >
                  <ha-icon
                    icon=${m ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-sky)"
                  ></ha-icon>
                  Summer
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m ? "active-amber" : ""}"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @click=${() => {
    h(a, "light"), e.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !m,
      `input_boolean.${t}_preset_save_mode`
    );
  }}
                >
                  <ha-icon
                    icon=${m ? "mdi:close" : "mdi:content-save-edit-outline"}
                    style="--mdc-icon-size:13px;color:${m ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                  ${m ? "Cancel" : "Save"}
                </button>

                <button
                  class="kia-btn kia-pill-btn"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @click=${() => {
    h(a, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${d.map((g) => {
    const z = e.str(g.sel, "Off"), T = e.str(g.live, "Off"), H = E(T), B = z.includes("Heat"), u = z.includes("Cool"), A = z.startsWith("High") ? 3 : z.startsWith("Medium") ? 2 : z.startsWith("Low") ? 1 : 0, X = A === 0 ? "OFF" : `${A === 3 ? "HI" : A === 2 ? "MED" : "LO"} ${B ? "HEAT" : "COOL"}`, Y = B ? "var(--kia-accent-orange)" : u ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return p`
                    <div class="seat-box ${B ? "heat" : u ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${g.name} off"
                        @click=${() => {
      h(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: g.sel, mode: "off" });
    }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${H ? p`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : C}
                            ${g.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
      (Z) => p`<span class="seat-bar" style="background:${Z <= A ? Y : "var(--kia-border)"}"></span>`
    )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${Y};white-space:nowrap;">${X}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${u ? "active-sky" : ""}"
                          @click=${() => {
      h(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: g.sel, mode: "cool" });
    }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px;color:${u ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${B ? "active-orange" : ""}"
                          @click=${() => {
      h(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: g.sel, mode: "heat" });
    }}
                        >
                          <ha-icon icon="mdi:fire" style="--mdc-icon-size:13px;color:${B ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
                          Heat
                        </button>
                      </div>
                    </div>
                  `;
  })}
              </div>

              <!-- 3-col Aux Comfort Cards (exact v3.1 Wheel / Front / Rear+Mir) -->
              <div class="kia-grid-3" style="gap:7px;">
                <button
                  class="kia-btn aux-tile ${E(_) ? "active-orange" : ""}"
                  @click=${() => {
    h(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
                >
                  <ha-icon
                    icon="mdi:steering"
                    style="--mdc-icon-size:17px;color:${E(_) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Wheel</span>
                  <span class="aux-st" style="color:${E(_) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
                    ${E(_) ? _.toUpperCase() : "OFF"}
                  </span>
                </button>

                <button
                  class="kia-btn aux-tile ${x ? "active-sky" : ""}"
                  @click=${() => {
    h(a, "light"), e.hass.callService("switch", x ? "turn_off" : "turn_on", { entity_id: y });
  }}
                >
                  <ha-icon
                    icon="mdi:car-defrost-front"
                    style="--mdc-icon-size:17px;color:${x ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Front</span>
                  <span class="aux-st" style="color:${x ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                    ${x ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  class="kia-btn aux-tile ${S ? "active-amber" : ""}"
                  @click=${() => {
    h(a, "light"), e.hass.callService("switch", S ? "turn_off" : "turn_on", { entity_id: b });
  }}
                >
                  <ha-icon
                    icon="mdi:car-defrost-rear"
                    style="--mdc-icon-size:17px;color:${S ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Rear+Mir</span>
                  <span class="aux-st" style="color:${S ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
                    ${S ? "ON" : "OFF"}
                  </span>
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    h(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon
                    icon=${s.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${s.startsWith("Starting Climate") ? s : i ? k > 0 ? `Apply ${r}${e.tempUnit} · ${k} Preset${k === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : k > 0 ? `Start ${r}${e.tempUnit} · ${k} Preset${k === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop ${i || s.startsWith("Stopping Climate") ? "active" : ""}"
                  @click=${() => {
    h(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                >
                  <ha-icon
                    icon=${s.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${s.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                </button>
              </div>
            </section>
          ` : p`
            <section class="kia-card">
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    h(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${r}${e.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop ${i ? "active" : ""}"
                  @click=${() => {
    h(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                >
                  <ha-icon icon="mdi:stop-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Stop
                </button>
              </div>
            </section>
          `}

      <!-- Exact v3.1 Live Cabin Telemetry (2-column icon+label+status rows) -->
      ${L.length > 0 ? p`
            <section class="kia-card">
              <div class="kia-card-hdr" style="margin-bottom:8px;">
                <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                <span class="kia-badge ${D > 0 ? "emerald" : ""}">
                  ${D > 0 ? `${D} ACTIVE` : "ALL OFF"}
                </span>
              </div>
              <div class="kia-grid-2" style="gap:6px;">
                ${L.map(
    (g) => p`
                    <div
                      class="telem-row-cell"
                      style=${g.active ? `border-color:color-mix(in srgb,${g.col} 38%,transparent)` : ""}
                    >
                      <div class="telem-row-left">
                        <ha-icon
                          icon=${g.icon}
                          style="--mdc-icon-size:14px;color:${g.active ? g.col : "var(--kia-text-secondary)"}"
                        ></ha-icon>
                        <span>${g.lbl}</span>
                      </div>
                      <span class="telem-row-val" style="color:${g.col}">${g.val}</span>
                    </div>
                  `
  )}
              </div>
            </section>
          ` : C}
    </div>
  `;
}
function Gi(a, e) {
  const t = e.prefix, i = e.charging, r = e.pluggedIn, n = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), s = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), o = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), c = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), m = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`), d = o !== "Off", l = d ? `${Me(c, !0)}–${Me(m, !0)}` : "DISABLED", _ = (b, x) => {
    h(a, "light");
    const S = Math.max(50, Math.min(100, x));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: b,
      action_data: { value: S }
    });
  }, y = [50, 60, 70, 80, 90, 100];
  return p`
    <div class="kia-studio">
      <!-- Top Action Pill Row: Start/Stop Charge + Plugged/Refresh -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:36px;border-radius:999px;"
          @click=${() => {
    const b = i ? `Stop active ${e.liveVehicleName} charging session?` : `Start ${e.liveVehicleName} charging?`;
    window.confirm(b) && (h(a, "medium"), e.callCockpit("safe_action", {
      target_action: i ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    }));
  }}
        >
          <ha-icon
            icon=${i ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"}
            style="--mdc-icon-size:16px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
          ></ha-icon>
          ${i ? "Charging On" : "Start Charge"}
        </button>

        <button
          class="kia-btn kia-pill-btn ${r ? "active-sky" : ""}"
          style="height:36px;border-radius:999px;"
          @click=${() => {
    h(a, "light"), e.callCockpit("refresh_vehicle");
  }}
        >
          <ha-icon
            icon=${r ? "mdi:power-plug" : "mdi:power-plug-off-outline"}
            style="--mdc-icon-size:16px;color:${r ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}"
          ></ha-icon>
          ${r ? "Plugged In" : "Unplugged"}
        </button>
      </div>

      <!-- 100% Tonight Only One-Shot Charge Override -->
      ${(() => {
    const b = e.oneShot100, x = b ? e.oneShotSavedLimit : n < 100 ? n : e.oneShotSavedLimit;
    return p`
          <button
            type="button"
            class="kia-btn kia-card"
            style="width:100%;padding:9px 13px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;${b ? "background:linear-gradient(155deg,light-dark(#fffbeb,rgba(245,158,11,0.20)) 0%,light-dark(#ffffff,rgba(18,15,10,0.95)) 85%);border:1.5px solid var(--kia-accent-amber);" : ""}"
            @click=${() => {
      h(a, "medium"), e.callCockpit("toggle_one_shot_100");
    }}
          >
            <div style="display:flex;align-items:center;gap:9px;min-width:0;">
              <div
                style="width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${b ? "color-mix(in srgb,var(--kia-accent-amber) 18%,transparent)" : "var(--kia-surface-pill-track)"};border:1px solid ${b ? "color-mix(in srgb,var(--kia-accent-amber) 45%,transparent)" : "var(--kia-border-soft)"};"
              >
                <ha-icon
                  icon="mdi:battery-charging-100"
                  style="--mdc-icon-size:17px;color:${b ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                ></ha-icon>
              </div>
              <div style="min-width:0;">
                <div style="font-size:12.5px;font-weight:800;color:var(--kia-text-primary);line-height:1.15;">
                  100% Tonight Only
                </div>
                <div
                  style="font-size:10px;font-weight:600;color:${b ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"};margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                >
                  ${b ? `AC bumped to 100% · Auto-resets to ${x}%` : `Road-trip top-off · Auto-resets to ${x}% after charge`}
                </div>
              </div>
            </div>
            <span class="kia-badge ${b ? "amber" : ""}" style="flex-shrink:0;">
              ${b ? "ARMED · CANCEL" : "ONE-SHOT"}
            </span>
          </button>
        `;
  })()}

      <!-- AC HOME CAP (6 direct 1-tap percentage pills) -->
      <section class="kia-card" style="padding:9px 11px 10px;">
        <div class="kia-card-hdr" style="margin-bottom:6px;">
          <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
          <span class="kia-badge emerald">${n}%</span>
        </div>
        <div class="cap-grid-6">
          ${y.map(
    (b) => p`
              <button
                class="kia-btn cap-btn ${n === b ? "active-emerald" : ""}"
                @click=${() => _(`number.${t}_ac_charging_limit`, b)}
              >
                ${b}%
              </button>
            `
  )}
        </div>
      </section>

      <!-- DC FAST CAP (6 direct 1-tap percentage pills) -->
      <section class="kia-card" style="padding:9px 11px 10px;">
        <div class="kia-card-hdr" style="margin-bottom:6px;">
          <span class="kia-eyebrow" style="color:var(--kia-accent-sky)">DC FAST CAP</span>
          <span class="kia-badge sky">${s}%</span>
        </div>
        <div class="cap-grid-6">
          ${y.map(
    (b) => p`
              <button
                class="kia-btn cap-btn ${s === b ? "active-sky" : ""}"
                @click=${() => _(`number.${t}_dc_charging_limit`, b)}
              >
                ${b}%
              </button>
            `
  )}
        </div>
      </section>

      <!-- CHARGE PORT & AC CURRENT (region-gated controls; clean read-only port door badge on US/CA) -->
      ${(() => {
    const b = e.capabilities, x = b.charge_port, S = b.charging_current;
    return !x && !S ? p`
            <section class="kia-card" style="padding:10px 13px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CHARGE PORT DOOR</span>
                <span
                  class="kia-badge ${e.chargePortOpen === !0 ? "amber" : e.chargePortOpen === !1 ? "emerald" : ""}"
                >
                  ${e.chargePortOpen === !0 ? "PORT OPEN" : e.chargePortOpen === !1 ? "PORT CLOSED" : "UNKNOWN"}
                </span>
              </div>
            </section>
          ` : p`
          <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;padding:9px 11px 10px;">
            <div class="kia-card-hdr" style="margin-bottom:0;">
              <span class="kia-eyebrow">${x && S ? "CHARGE PORT & AC CURRENT" : x ? "CHARGE PORT DOOR" : "AC CHARGING CURRENT"}</span>
              ${e.pendingAction.includes("Port") ? p`<span class="kia-badge sky">${e.pendingAction.toUpperCase()}</span>` : e.chargePortOpen !== null ? p`
                      <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                        ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                      </span>
                    ` : C}
            </div>
            ${x ? p`
                  <div class="kia-grid-2" style="gap:6px;">
                    <button
                      class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Opening Port") ? "active-sky" : e.chargePortOpen === !0 ? "active-amber" : ""}"
                      style="height:33px;"
                      @click=${() => {
      h(a, "medium"), e.callCockpit("charge_port_action", { action_type: "open" });
    }}
                    >
                      <ha-icon
                        icon=${e.pendingAction.startsWith("Opening Port") ? "mdi:cloud-sync-outline" : "mdi:ev-plug-type1"}
                        style="--mdc-icon-size:15px;color:${e.chargePortOpen === !0 ? "var(--kia-accent-amber)" : "var(--kia-accent-sky)"}"
                      ></ha-icon>
                      ${e.pendingAction.startsWith("Opening Port") ? "Opening…" : "Open Port"}
                    </button>
                    <button
                      class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Closing Port") ? "active-sky" : e.chargePortOpen === !1 ? "active-emerald" : ""}"
                      style="height:33px;"
                      @click=${() => {
      h(a, "medium"), e.callCockpit("charge_port_action", { action_type: "close" });
    }}
                    >
                      <ha-icon
                        icon=${e.pendingAction.startsWith("Closing Port") ? "mdi:cloud-sync-outline" : "mdi:door-closed-lock"}
                        style="--mdc-icon-size:15px;color:${e.chargePortOpen === !1 ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
                      ></ha-icon>
                      ${e.pendingAction.startsWith("Closing Port") ? "Closing…" : "Close Port"}
                    </button>
                  </div>
                ` : C}
            ${S ? p`
                  <div class="kia-grid-3" style="gap:6px;">
                    ${[
      { val: "60%", lbl: "Min 60%", cls: "active-amber" },
      { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
      { val: "100%", lbl: "Max 100%", cls: "active-emerald" }
    ].map(
      (k) => p`
                        <button
                          class="kia-btn kia-pill-btn ${e.liveChargingCurrent === k.val ? k.cls : ""}"
                          style="height:32px;font-size:10.5px;padding:0 4px;"
                          @click=${() => {
        h(a, "light"), e.callCockpit("set_charge_current", { level: k.val });
      }}
                        >
                          ${k.lbl}
                        </button>
                      `
    )}
                  </div>
                ` : C}
          </section>
        `;
  })()}

      <!-- OFF-PEAK TOU SCHEDULE (region-gated: EU / CA / AU / NZ / IN / CN / BR) -->
      ${e.capabilities.off_peak ? p`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;padding:9px 11px 10px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
                <span class="kia-badge ${d ? "emerald" : ""}">${l}</span>
              </div>

              <div class="kia-grid-3" style="gap:6px;">
                ${[
    { val: "Off", cls: "active-sky" },
    { val: "Off-Peak Only", cls: "active-emerald" },
    { val: "Prefer Off-Peak", cls: "active-emerald" }
  ].map(
    (b) => p`
                    <button
                      class="kia-btn kia-pill-btn ${o === b.val ? b.cls : ""}"
                      style="height:32px;font-size:10px;padding:0 4px;"
                      @click=${() => {
      h(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", b.val, `input_select.${t}_off_peak_mode`);
    }}
                    >
                      ${b.val}
                    </button>
                  `
  )}
              </div>

              <div class="kia-grid-2" style="gap:6px;">
                <div class="tou-win-box">
                  <button
                    class="kia-btn tou-step-btn"
                    aria-label="Earlier start time"
                    @click=${() => {
    h(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
                  >
                    <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                  </button>
                  <div style="text-align:center;line-height:1.15;" class="kia-num">
                    <div style="font-size:9px;font-weight:800;color:var(--kia-text-muted);">START</div>
                    <div style="font-size:11.5px;font-weight:900;color:var(--kia-text-primary);margin-top:1px;">
                      ${Me(c)}
                    </div>
                  </div>
                  <button
                    class="kia-btn tou-step-btn"
                    aria-label="Later start time"
                    @click=${() => {
    h(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
  }}
                  >
                    <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                  </button>
                </div>

                <div class="tou-win-box">
                  <button
                    class="kia-btn tou-step-btn"
                    aria-label="Earlier end time"
                    @click=${() => {
    h(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
                  >
                    <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                  </button>
                  <div style="text-align:center;line-height:1.15;" class="kia-num">
                    <div style="font-size:9px;font-weight:800;color:var(--kia-text-muted);">END</div>
                    <div style="font-size:11.5px;font-weight:900;color:var(--kia-text-primary);margin-top:1px;">
                      ${Me(m)}
                    </div>
                  </div>
                  <button
                    class="kia-btn tou-step-btn"
                    aria-label="Later end time"
                    @click=${() => {
    h(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
  }}
                  >
                    <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                  </button>
                </div>
              </div>

              <button
                class="kia-btn tou-apply-btn"
                @click=${() => {
    h(a, "medium"), e.callCockpit("apply_off_peak_schedule");
  }}
              >
                <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                ${o === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Apply ${o} to Vehicle`}
              </button>
            </section>
          ` : C}
    </div>
  `;
}
const Yi = le`
  @layer components {
    .cfg-tab-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
    }
    .cfg-tab-btn {
      height: 32px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--kia-text-secondary);
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
      padding: 0 4px;
    }
    .cfg-tab-btn.active {
      background: var(--kia-surface-card);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 42%, transparent);
      color: var(--kia-accent-sky);
      box-shadow: var(--kia-shadow-card);
    }
    .iccu-chart-box {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 8px 10px;
    }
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

    .win-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      height: 44px;
      border-radius: 11px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      padding: 4px 2px;
      text-align: center;
      min-width: 0;
    }

    .win-tile.selected {
      background: color-mix(in srgb, var(--kia-accent-sky) 14%, var(--kia-inset-alt));
      border: 1.5px solid var(--kia-accent-sky);
    }

    .win-tile-code {
      font-size: 11px;
      font-weight: 900;
      line-height: 1.05;
      color: var(--kia-text-primary);
    }

    .win-tile-state {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.04em;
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
      padding: 6px 8px 6px 11px;
    }

    .win-drawer-btns {
      display: grid;
      grid-template-columns: repeat(3, minmax(52px, 1fr));
      gap: 5px;
      flex-shrink: 0;
    }

    .vital-pill {
      display: inline-flex;
      font-size: 9px;
      font-weight: 800;
      padding: 2.5px 7px;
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
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
    }

    .cfg-input-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .cfg-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 12px;
      padding: 8px 10px;
      min-width: 0;
    }

    .cfg-field label {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .cfg-field input,
    .cfg-field select {
      font: inherit;
      font-size: 12px;
      font-weight: 700;
      color: var(--kia-text-primary);
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border);
      border-radius: 8px;
      padding: 6px 8px;
      width: 100%;
      box-sizing: border-box;
      outline: none;
    }

    .cfg-field input:focus,
    .cfg-field select:focus {
      border-color: var(--kia-accent-sky);
    }

    .evse-bar {
      margin-top: 8px;
      padding: 7px 10px;
      border-radius: 11px;
      background: var(--kia-surface-pill-track);
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 22%, transparent);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .session-ftr {
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid var(--kia-border-soft);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 11px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      font-variant-numeric: tabular-nums;
    }

    .dep-hero-toggle {
      display: grid;
      grid-template-columns: 38px 1fr auto;
      align-items: center;
      gap: 12px;
      width: 100%;
      text-align: left;
      padding: 13px 15px;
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
      width: 38px;
      height: 38px;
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
      height: 30px;
      border-radius: 999px;
      background: var(--kia-surface-pill-track);
      border: 1px solid var(--kia-border-soft);
      color: var(--kia-text-secondary);
      font-size: 10.5px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .dep-chip.active {
      background: color-mix(in srgb, var(--kia-accent-purple) 20%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-purple) 55%, transparent);
      color: var(--kia-accent-purple);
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
        light-dark(#d8dde6, #1a3658) 0%,
        light-dark(#eceef2, #0a1320) 59%,
        light-dark(#f8f9fa, #060a10) 100%
      );
      border: 1px solid var(--kia-border);
      border-radius: 18px;
      padding: 10px 12px;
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
      filter: drop-shadow(0 12px 15px light-dark(rgba(17, 24, 39, 0.28), rgba(0, 0, 0, 0.85)));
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
      animation: pvFl 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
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
      animation: pvBc 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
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

    @media (prefers-reduced-motion: reduce) {
      .pv-cm,
      .pv-b1,
      .pv-b2 {
        animation: none;
      }
    }
  }
`;
function qi(a, e) {
  e && a.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    })
  );
}
const Kt = /* @__PURE__ */ new WeakMap();
function Xi(a, e) {
  const t = e.prefix, i = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), n = e.num(`sensor.${t}_ev_range`), s = Number.isFinite(r) && r > 0, o = Number.isFinite(n) && n >= 0, c = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, m = Math.round(e.num(c ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), d = s && o ? Math.max(Math.round(n), Math.round(n * (100 / r))) : NaN, l = Number.isFinite(d) ? Math.round(d * (m / 100)) : NaN, _ = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), y = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), b = e.num(`sensor.${t}_odometer`), x = e.num(`sensor.${t}_car_battery_level`), S = e.num(`sensor.${t}_12v_battery_voltage_est`), E = e.num(`sensor.${t}_dtc_count`), k = e.num(`sensor.${t}_ev_state_of_health_battery`), P = e.str(`sensor.${t}_next_service`, ""), w = Number(P), R = P ? Number.isFinite(w) ? `${Math.round(w).toLocaleString()} ${e.distUnit}` : P : "—", W = ti(e.str(`sensor.${t}_last_updated_at`)), F = Number.isFinite(E) && E > 0 || Number.isFinite(x) && x < 65, O = Number.isFinite(x) ? x < 65 ? "Check" : Number.isFinite(S) ? `${S.toFixed(1)}V` : "Nominal" : "Offline", $ = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((f) => ({ l: f.l, open: e.isOn(f.e) })), N = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((f) => e.has(f.e)).map((f) => ({ l: f.l, open: e.isOn(f.e), ic: f.ic })), L = e.tpmsTires, M = e.windows, D = [
    { key: "fl", code: "FL", name: "Front Left", val: M.fl },
    { key: "fr", code: "FR", name: "Front Right", val: M.fr },
    { key: "rl", code: "RL", name: "Rear Left", val: M.rl },
    { key: "rr", code: "RR", name: "Rear Right", val: M.rr }
  ], g = Kt.get(a) || "fl", z = D.find((f) => f.key === g) || D[0], T = D.filter((f) => f.val === 1).length, H = D.filter((f) => f.val === 2).length, B = T === 0 && H === 0, u = T === 4, A = H === 4, X = /^(Closing|Opening|Venting)\b/.test(e.pendingAction) ? e.pendingAction : "", Y = X ? X.toUpperCase() : B ? "ALL CLOSED" : u ? "ALL 4 OPEN" : A ? "ALL 4 VENTED" : `${T + H} ${T > 0 ? "OPEN" : "VENTED"}`, Z = X ? "sky" : B ? "emerald" : T > 0 ? "danger" : "amber", pe = $.filter((f) => f.open).length + N.filter((f) => f.open).length + L.filter((f) => f.low).length + T + H, ne = (f) => `color:${f};background:color-mix(in srgb,${f} 13%,transparent);border:1px solid color-mix(in srgb,${f} 34%,transparent);`, J = (f, I, ie) => {
    ie && !window.confirm(ie) || (h(a, "medium"), e.callCockpit("set_windows_action", { scope: f, mode: I }));
  };
  return p`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:42px;border-radius:999px;"
          @click=${() => {
    h(a, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.lock",
      target_entity: `lock.${t}_door_lock`
    });
  }}
        >
          <ha-icon icon="mdi:lock" style="--mdc-icon-size:17px"></ha-icon>
          Lock Doors
        </button>

        <button
          class="kia-btn kia-pill-btn ${i ? "" : "active-amber"}"
          style="height:42px;border-radius:999px;"
          @click=${() => {
    window.confirm(`Unlock all ${e.liveVehicleName} doors?`) && (h(a, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.unlock",
      target_entity: `lock.${t}_door_lock`
    }));
  }}
        >
          <ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:17px"></ha-icon>
          Unlock Doors
        </button>
      </div>

      <!-- Windows Control (region-gated: EU / AU / NZ / IN / CN / BR) -->
      ${e.capabilities.windows ? p`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">WINDOWS CONTROL</span>
                <span class="kia-badge ${Z}">${Y}</span>
              </div>

              <div class="kia-grid-3" style="gap:6px;">
                <button
                  class="kia-btn kia-pill-btn ${B ? "active-emerald" : ""}"
                  style="height:31px;font-size:10.5px;"
                  @click=${() => J("all", "0")}
                >
                  Close All
                </button>
                <button
                  class="kia-btn kia-pill-btn ${A ? "active-amber" : ""}"
                  style="height:31px;font-size:10.5px;"
                  @click=${() => J("all", "2")}
                >
                  Vent All
                </button>
                <button
                  class="kia-btn kia-pill-btn ${u ? "active-danger" : ""}"
                  style="height:31px;font-size:10.5px;${u ? "background:color-mix(in srgb,var(--kia-accent-danger) 15%,transparent);border-color:color-mix(in srgb,var(--kia-accent-danger) 55%,transparent);color:var(--kia-accent-danger);" : ""}"
                  @click=${() => J("all", "1", `Open all 4 ${e.liveVehicleName} windows?`)}
                >
                  Open All
                </button>
              </div>

              <div class="kia-grid-4" style="gap:6px;">
                ${D.map((f) => {
    const I = f.val === 1 ? "OPEN" : f.val === 2 ? "VENT" : "CLOSED", ie = f.val === 1 ? "var(--kia-accent-danger)" : f.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)";
    return p`
                    <button
                      type="button"
                      class="kia-btn win-tile ${g === f.key ? "selected" : ""}"
                      @click=${() => {
      var ue;
      h(a, "selection"), Kt.set(a, f.key), (ue = a.requestUpdate) == null || ue.call(a);
    }}
                    >
                      <span class="win-tile-code">${f.code}</span>
                      <span class="win-tile-state" style="color:${ie};">${I}</span>
                    </button>
                  `;
  })}
              </div>

              <div class="win-drawer">
                <span style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;">
                  ${z.name}
                </span>
                <div class="win-drawer-btns">
                  <button
                    class="kia-btn kia-pill-btn ${z.val === 0 ? "active-emerald" : ""}"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                    @click=${() => J(z.key, "0")}
                  >
                    Close
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${z.val === 2 ? "active-amber" : ""}"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                    @click=${() => J(z.key, "2")}
                  >
                    Vent
                  </button>
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:27px;font-size:10.5px;border-radius:8px;padding:0 6px;${z.val === 1 ? "background:color-mix(in srgb,var(--kia-accent-danger) 15%,transparent);border-color:color-mix(in srgb,var(--kia-accent-danger) 55%,transparent);color:var(--kia-accent-danger);" : ""}"
                    @click=${() => J(z.key, "1")}
                  >
                    Open
                  </button>
                </div>
              </div>
            </section>
          ` : C}

      <!-- Range & Limit Projections -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">RANGE &amp; LIMIT PROJECTIONS</span>
          <span class="kia-badge emerald">CAP ${m}%</span>
        </div>
        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">TARGET (${m}%)</div>
            <div class="kia-tile-val" style="font-size:19px;color:var(--kia-accent-emerald)">
              ${Number.isFinite(l) ? l : "—"}
              <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(d) ? d : "—"}
              <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
        </div>
        ${_ > 0 ? p`
              <div class="session-ftr">
                <span>Needed to ${m}% Cap</span>
                <span style="color:var(--kia-text-primary)">
                  +${_.toFixed(1)} kWh · ${e.currency}${y.toFixed(2)}
                </span>
              </div>
            ` : C}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${F ? "amber" : "emerald"}">${F ? "CHECK" : "ALL CLEAR"}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ODOMETER</div>
            <div class="kia-tile-val">
              ${Number.isFinite(b) ? `${Math.round(b).toLocaleString()} ${e.distUnit}` : "—"}
            </div>
            <div class="kia-tile-sub">Cumulative</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div
              class="kia-tile-val"
              style="color:${Number.isFinite(x) ? x < 55 ? "var(--kia-accent-danger)" : x < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
            >
              ${Number.isFinite(x) ? `${Math.round(x)}%` : "—"}
            </div>
            <span
              class="vital-pill"
              style=${ne(
    Number.isFinite(x) ? x < 55 ? "var(--kia-accent-danger)" : x < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
            >
              ${O}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(k) ? "PACK SOH" : "CHARGE PORT"}</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(k) || e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
              ${Number.isFinite(k) ? `${Math.round(k)}%` : e.pluggedIn ? "Plugged" : "Unplugged"}
            </div>
            ${Number.isFinite(k) ? p`<div class="kia-tile-sub">Battery Health</div>` : p`
                  <span
                    class="vital-pill"
                    style=${ne(e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
                  >
                    ${e.pluggedIn ? "CONNECTED" : "IDLE"}
                  </span>
                `}
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${R}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div
              class="kia-tile-val"
              style="color:${Number.isFinite(E) ? E > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
            >
              ${Number.isFinite(E) ? String(E) : "—"}
            </div>
            <span
              class="vital-pill"
              style=${ne(
    Number.isFinite(E) ? E > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
            >
              ${Number.isFinite(E) ? E > 0 ? "FAULT" : "CLEAR" : "N/A"}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SYNC</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${W}</div>
            <div class="kia-tile-sub">Telemetry</div>
          </div>
        </div>
      </section>

      <!-- E-GMP 12V & ICCU Health Monitor (v4.0-native 7-day SVG Sparkline + Parked Top-Up Cycle Bars) -->
      ${Qi(e)}

      <!-- Perimeter & TPMS -->
      <section class="kia-card">
        <div class="kia-card-hdr" style="margin-bottom:8px;">
          <span class="kia-eyebrow">PERIMETER &amp; TPMS</span>
          <span class="kia-badge ${pe > 0 ? "danger" : "emerald"}">
            ${pe > 0 ? `${pe} ALERT` : "ALL SECURED"}
          </span>
        </div>

        <div class="kia-grid-2" style="gap:6px;">
          ${$.map(
    (f) => p`
              <div class="perim-cell ${f.open ? "alert" : ""}">
                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;">
                  <ha-icon
                    icon="mdi:car-door"
                    style="--mdc-icon-size:14px;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  ${f.l}
                </span>
                <span style="font-size:9.5px;font-weight:900;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${f.open ? "OPEN" : "OK"}
                </span>
              </div>
            `
  )}
        </div>

        ${N.length > 0 ? p`
              <div style="display:grid;grid-template-columns:repeat(${N.length},minmax(0,1fr));gap:6px;margin-top:6px;">
                ${N.map(
    (f) => p`
                    <div class="perim-cell ${f.open ? "alert" : ""}">
                      <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                        <ha-icon icon=${f.ic} style="--mdc-icon-size:13px"></ha-icon>
                        ${f.l}
                      </span>
                      <span style="font-size:9px;font-weight:900;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                        ${f.open ? "OPEN" : "OK"}
                      </span>
                    </div>
                  `
  )}
              </div>
            ` : C}

        ${e.capabilities.windows ? C : p`
              <div class="kia-grid-4" style="gap:6px;margin-top:6px;">
                ${D.map((f) => {
    const I = f.val === 1 ? "OPEN" : f.val === 2 ? "VENT" : "CLOSED", ie = f.val === 1 ? "var(--kia-accent-danger)" : f.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", ue = f.val === 1 || f.val === 2;
    return p`
                    <div
                      class="tpms-cell"
                      style="flex-direction:column;gap:2px;padding:7px 4px;${ue ? `border-color:color-mix(in srgb,${ie} 44%,transparent);` : ""}"
                    >
                      <span style="display:flex;align-items:center;gap:4px;font-size:10px;font-weight:800;">
                        <ha-icon
                          icon="mdi:window-closed-variant"
                          style="--mdc-icon-size:12px;color:${ue ? ie : "var(--kia-text-secondary)"}"
                        ></ha-icon>
                        ${f.code}
                      </span>
                      <span style="font-size:9.5px;font-weight:900;color:${ie};">${I}</span>
                    </div>
                  `;
  })}
              </div>
            `}

        <div style="display:grid;grid-template-columns:repeat(${L.length},minmax(0,1fr));gap:6px;margin-top:6px;">
          ${L.map(
    (f) => p`
              <div class="tpms-cell kia-num ${f.low ? "alert" : ""}">
                <ha-icon
                  icon="mdi:tire"
                  style="--mdc-icon-size:13px;color:${f.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                ></ha-icon>
                <span>${f.label}</span>
                <span style="color:${f.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${f.pressure !== null ? `${f.pressure} ${f.unit}` : f.low ? "LOW" : "OK"}
                </span>
              </div>
            `
  )}
        </div>
      </section>
    </div>
  `;
}
function Qi(a) {
  const e = a.health12v, t = e.status.toLowerCase(), i = t.includes("attention") || t.includes("low") ? "danger" : t.includes("elevated") ? "amber" : "emerald", r = e.soc === null ? "var(--kia-text-muted)" : e.soc < e.low_threshold ? "var(--kia-accent-danger)" : e.soc < e.low_threshold + 10 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", n = e.topups_today >= 3 ? "var(--kia-accent-amber)" : e.topups_today >= 1 ? "var(--kia-accent-sky)" : "var(--kia-text-primary)", s = e.topups_7d >= 14 ? "var(--kia-accent-danger)" : e.topups_7d >= 8 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", o = e.history.filter(($) => Number.isFinite($[1]) && $[1] > 0), c = o.length >= 2 ? o : e.soc !== null ? [
    [0, e.soc],
    [1, e.soc]
  ] : [], m = c.map(($) => $[1]), d = m.length ? Math.min(...m) : e.low_threshold, l = Math.max(0, Math.min(40, e.low_threshold - 10, d - 5)), _ = 100, y = Math.max(10, _ - l), b = ($) => Number((54 - (Math.max(l, Math.min(_, $)) - l) / y * 46).toFixed(1)), x = b(e.low_threshold);
  let S = "", E = "", k = 274, P = b(e.soc ?? 80);
  if (c.length >= 2) {
    const $ = c[0][0], N = c[c.length - 1][0], L = N > $ ? N - $ : c.length - 1, M = c.map((D, g) => {
      const z = N > $ ? (D[0] - $) / L : g / (c.length - 1), T = Number((6 + z * 268).toFixed(1)), H = b(D[1]);
      return [T, H];
    });
    S = M.map((D, g) => `${g === 0 ? "M" : "L"} ${D[0]} ${D[1]}`).join(" "), E = `${S} L ${M[M.length - 1][0]} 56 L ${M[0][0]} 56 Z`, k = M[M.length - 1][0], P = M[M.length - 1][1];
  }
  const w = e.daily_counts.slice(-7), R = [...Array(Math.max(0, 7 - w.length)).fill(0), ...w], W = Math.max(3, ...R), F = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"], O = e.last_topup ? ti(e.last_topup) : "None logged";
  return p`
    <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
      <div class="kia-card-hdr" style="margin-bottom:0;">
        <span class="kia-eyebrow">12V &amp; ICCU HEALTH</span>
        <span class="kia-badge ${i}">${e.status.toUpperCase()}</span>
      </div>

      <div class="kia-grid-3" style="gap:6px;">
        <div class="kia-tile">
          <div class="kia-tile-cap">12V SOC</div>
          <div class="kia-tile-val kia-num" style="color:${r}">
            ${e.soc !== null ? `${e.soc}%` : "—"}
          </div>
          <div class="kia-tile-sub">Warn &lt; ${e.low_threshold}%</div>
        </div>
        <div class="kia-tile">
          <div class="kia-tile-cap">TOP-UPS TODAY</div>
          <div class="kia-tile-val kia-num" style="color:${n}">${e.topups_today}×</div>
          <div class="kia-tile-sub">Parked HV</div>
        </div>
        <div class="kia-tile">
          <div class="kia-tile-cap">7-DAY CYCLES</div>
          <div class="kia-tile-val kia-num" style="color:${s}">${e.topups_7d}×</div>
          <div class="kia-tile-sub">ICCU Load</div>
        </div>
      </div>

      <div class="iccu-chart-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:9px;font-weight:800;letter-spacing:0.06em;color:var(--kia-text-muted);text-transform:uppercase;">
            12V SOC TREND (7D)
          </span>
          <span class="kia-num" style="font-size:9.5px;font-weight:700;color:var(--kia-text-secondary);">
            ${o.length >= 2 ? `${o.length} samples` : "Tracking live"}
          </span>
        </div>
        ${c.length >= 2 ? K`
              <svg viewBox="0 0 280 62" style="width:100%;height:62px;display:block;overflow:visible;">
                <defs>
                  <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.32" />
                    <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                  </linearGradient>
                </defs>
                <line
                  x1="6"
                  y1=${x}
                  x2="274"
                  y2=${x}
                  stroke="var(--kia-accent-amber)"
                  stroke-width="1"
                  stroke-dasharray="3 3"
                  opacity="0.72"
                />
                <text
                  x="274"
                  y=${Math.max(10, x - 3)}
                  text-anchor="end"
                  fill="var(--kia-accent-amber)"
                  font-size="8"
                  font-weight="700"
                >
                  ${e.low_threshold}%
                </text>
                <path d=${E} fill="url(#kia-12v-grad)" />
                <path
                  d=${S}
                  fill="none"
                  stroke=${r}
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx=${k} cy=${P} r="3.5" fill=${r} />
              </svg>
            ` : p`
              <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);text-align:center;padding:12px 0;">
                Waiting for 12V telemetry samples…
              </div>
            `}
      </div>

      <!-- 7-Day Parked HV Top-Up Cycle Bars -->
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:9px;font-weight:800;letter-spacing:0.06em;color:var(--kia-text-muted);text-transform:uppercase;">
            PARKED HV TOP-UP CYCLES (7D)
          </span>
          <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-secondary);">
            Last: ${O}
          </span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;align-items:end;height:48px;">
          ${R.map(($, N) => {
    const L = $ > 0 ? Math.max(20, Math.round($ / W * 100)) : 8, M = $ >= 3 ? "var(--kia-accent-amber)" : $ > 0 ? "var(--kia-accent-sky)" : "var(--kia-border-soft)";
    return p`
              <div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:8.5px;font-weight:800;color:${$ > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${$}
                </span>
                <div style="width:100%;height:22px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:72%;height:${L}%;border-radius:4px 4px 2px 2px;background:${M};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:8.5px;font-weight:700;color:${N === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${F[N]}
                </span>
              </div>
            `;
  })}
        </div>
      </div>
    </section>
  `;
}
function Zi(a, e) {
  var ne, J, f, I;
  const t = e.prefix, i = e.currency, r = { $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" }[i] || i, n = e.str(`device_tracker.${t}_location`).toLowerCase() === "home", s = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), o = e.cockpitEntity("sensor", "evse_status", `sensor.${t}_evse_status`), c = s ? e.num(s, 0) : 0, m = (o ? e.str(o, "") : "").toLowerCase(), d = ["charging", "in_use", "on", "active", "delivering"].includes(m) || c > 0.5, l = e.charging || n && d, _ = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), y = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), b = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), x = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), S = String((x ? (J = (ne = e.raw(x)) == null ? void 0 : ne.attributes) == null ? void 0 : J.source : void 0) || "").toUpperCase(), E = S === "EVSE" || S === "CPH50", k = l && (S === "DCFC" || e.num(`sensor.${t}_ev_charging_power`, 0) > 25), P = l && n && d || !l && E, w = k || !l && S === "DCFC", R = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), W = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), F = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), O = Math.round(e.num(k ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), $ = k ? e.dcRate : e.electricityRate, N = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), L = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), M = (N ? (f = e.raw(N)) == null ? void 0 : f.attributes : void 0) || {}, D = (L ? (I = e.raw(L)) == null ? void 0 : I.attributes : void 0) || {}, g = Number(M.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), z = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), T = Number(M.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), H = Number(M.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), B = Number(D.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), u = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), A = Number(D.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), X = z > 0.5 && u > 0 ? u / z : NaN, Y = [];
  c > 0.05 && Y.push(`${c.toFixed(1)} kW`), m ? Y.push(m.replace(/_/g, " ")) : Y.push("Ready");
  const Z = [];
  s && Z.push({ entity: s, name: "Charger" }), e.raw(`sensor.${t}_ev_charging_power`) && Z.push({ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" });
  const pe = {
    type: "history-graph",
    title: "6-Hour Charge Power (kW)",
    hours_to_show: 6,
    entities: Z.length > 0 ? Z : [{ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" }]
  };
  return p`
    <div class="kia-studio">
      <!-- Live / Last Charge Session (exact v3.1 4-column grid + EVSE bar + To-Cap footer) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${l ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
          <div style="display:flex;align-items:center;gap:5px;">
            ${P ? p`<span class="kia-badge sky">EVSE</span>` : w ? p`<span class="kia-badge sky">DCFC</span>` : C}
            <span class="kia-badge ${l ? "emerald" : ""}">${l ? "LIVE" : "COMPLETED"}</span>
          </div>
        </div>

        <div class="kia-grid-4" style="gap:7px;">
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">EFF</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-sky)">
              ${R > 0 ? R.toFixed(1) : "—"}
            </div>
            <div class="kia-tile-sub">${e.distUnit}/kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-emerald)">
              ${_.toFixed(1)}
            </div>
            <div class="kia-tile-sub">kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-amber)">
              ${i}${y.toFixed(2)}
            </div>
            <div class="kia-tile-sub">${r}</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">ADDED</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-purple)">
              +${Math.round(b)}
            </div>
            <div class="kia-tile-sub">${e.distUnit === "km" ? "km" : "miles"}</div>
          </div>
        </div>

        ${e.evseEnabled || s || o ? p`
              <div class="evse-bar">
                <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                  <span
                    style="width:6px;height:6px;border-radius:999px;background:${d ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                  ></span>
                  ${e.evseName}
                </span>
                <span style="color:var(--kia-text-primary);">${Y.join(" · ")}</span>
              </div>
            ` : C}

        ${W > 0 ? p`
              <div class="session-ftr">
                <span>
                  To ${O}% ${k ? "DC " : ""}Cap${$ > 0 ? ` · ${i}${$.toFixed(k ? 2 : 3)}/kWh` : ""}
                </span>
                <span style="color:var(--kia-text-primary);white-space:nowrap;">
                  +${W.toFixed(1)} kWh · ${i}${F.toFixed(2)}
                </span>
              </div>
            ` : C}
      </section>

      <!-- Weekly / Monthly / YTD Ledger (exact v3.1 colors + Monthly Blended Rate) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge emerald">
            ${H > 0 ? `${H} SESSION${H === 1 ? "" : "S"} · MO` : "LEDGER READY"}
          </span>
        </div>
        <div class="kia-grid-3" style="gap:7px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${g.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${B.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
              ${z.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${u.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-amber)">
              ${T.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${A.toFixed(2)}
            </div>
          </div>
        </div>
        ${Number.isFinite(X) ? p`
              <div class="session-ftr">
                <span>Monthly Blended Rate</span>
                <span style="color:var(--kia-text-primary);">${i}${X.toFixed(3)}/kWh</span>
              </div>
            ` : C}
      </section>

      <!-- Real 6-Hour Charge Power (kW) Native HA History Graph -->
      <kia-ha-card-embed
        .hass=${e.hass}
        .cardConfig=${pe}
        fallbackText="6-Hour Charge Power graph unavailable."
      ></kia-ha-card-embed>
    </div>
  `;
}
function Ji(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), n = e.cockpitEntity("time", "departure_ready_by", `input_datetime.${t}_ready_by`), s = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), o = Me(s), c = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), m = Math.round(
    e.cockpitNum("number", "departure_target_temp", e.isFahrenheit ? 70 : 21, `input_number.${t}_departure_temp`)
  ), d = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), l = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), _ = Me(gt(s, -c));
  return p`
    <div class="kia-studio">
      <!-- Hero Toggle Header Card -->
      <button
        class="kia-btn dep-hero-toggle ${i ? "active" : ""}"
        @click=${() => {
    h(a, "medium"), e.setEntityValue("switch", "departure_planner", !i, `input_boolean.${t}_departure_enabled`);
  }}
      >
        <div class="dep-icon-box">
          <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:20px"></ha-icon>
        </div>
        <div style="min-width:0;">
          <div style="font-size:15px;font-weight:800;">Departure Planner</div>
          <div
            style="font-size:10.5px;font-weight:600;margin-top:2px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${i ? "Active · Cabin & charge auto-scheduled" : "Tap to enable scheduled preconditioning & charge finish"}
          </div>
        </div>
        <span class="kia-badge ${i ? "emerald" : ""}">${i ? "ON" : "OFF"}</span>
      </button>

      <!-- READY BY Card (Weekdays / Daily + -15m / 12h Time / +15m + 6:30 / 7:30 / 8:00 AM chips) -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="kia-eyebrow">READY BY</span>
          <div style="display:flex;gap:6px;">
            <button
              class="kia-btn dep-chip ${r ? "active" : ""}"
              style="height:24px;padding:0 10px;font-size:9.5px;"
              @click=${() => {
    h(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !0, `input_boolean.${t}_departure_weekdays`);
  }}
            >
              Weekdays
            </button>
            <button
              class="kia-btn dep-chip ${r ? "" : "active-sky"}"
              style="height:24px;padding:0 10px;font-size:9.5px;${r ? "" : "background:color-mix(in srgb,var(--kia-accent-sky) 18%,transparent);border-color:color-mix(in srgb,var(--kia-accent-sky) 50%,transparent);color:var(--kia-accent-sky);"}"
              @click=${() => {
    h(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !1, `input_boolean.${t}_departure_weekdays`);
  }}
            >
              Daily
            </button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:54px 1fr 54px;gap:8px;align-items:center;">
          <button
            class="kia-btn kia-pill-btn"
            style="height:36px;border-radius:999px;font-size:11px;"
            @click=${() => {
    h(a, "light"), e.setEntityValue("time", "departure_ready_by", gt(s, -15), `input_datetime.${t}_ready_by`);
  }}
          >
            -15m
          </button>
          <button
            class="kia-btn kia-num"
            style="height:36px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:16px;font-weight:900;color:var(--kia-text-primary);width:100%;"
            @click=${() => {
    h(a, "light"), qi(a, n);
  }}
          >
            ${o}
          </button>
          <button
            class="kia-btn kia-pill-btn"
            style="height:36px;border-radius:999px;font-size:11px;"
            @click=${() => {
    h(a, "light"), e.setEntityValue("time", "departure_ready_by", gt(s, 15), `input_datetime.${t}_ready_by`);
  }}
          >
            +15m
          </button>
        </div>

        <div class="kia-grid-3" style="gap:6px;">
          ${[
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" }
  ].map(
    (b) => p`
              <button
                class="kia-btn dep-chip ${s.startsWith(b.val.slice(0, 5)) ? "active" : ""}"
                @click=${() => {
      h(a, "light"), e.setEntityValue("time", "departure_ready_by", b.val, `input_datetime.${t}_ready_by`);
    }}
              >
                ${b.lbl}
              </button>
            `
  )}
        </div>
      </section>

      <!-- CABIN TEMP + CLIMATE LEAD 2-col Cards -->
      <div class="kia-grid-2">
        <section class="kia-card" style="padding:12px;">
          <div class="kia-tile-cap" style="margin-bottom:9px;">CABIN TEMP</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:6px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              aria-label="Decrease departure cabin temperature"
              @click=${() => {
    h(a, "light"), e.callCockpit("step_departure_temp", { delta: -1 });
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-orange);"
            >
              ${m}${e.tempUnit}
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              aria-label="Increase departure cabin temperature"
              @click=${() => {
    h(a, "light"), e.callCockpit("step_departure_temp", { delta: 1 });
  }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </section>

        <section class="kia-card" style="padding:12px;">
          <div class="kia-tile-cap" style="margin-bottom:9px;">CLIMATE LEAD</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:6px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    h(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, c - 5), `input_number.${t}_departure_lead`);
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-sky);"
            >
              ${c} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    h(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, c + 5), `input_number.${t}_departure_lead`);
  }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </section>
      </div>

      <!-- CHARGE FINISH BUFFER + Assumed Home Charge Rate -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;padding:12px 14px;">
        <div>
          <div class="kia-tile-cap" style="margin-bottom:8px;">CHARGE FINISH BUFFER</div>
          <div style="display:grid;grid-template-columns:34px 1fr 34px;gap:8px;align-items:center;">
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    h(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.max(0, d - 5), `input_number.${t}_departure_buffer`);
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-emerald);"
            >
              ${d} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    h(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.min(60, d + 5), `input_number.${t}_departure_buffer`);
  }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
          </div>
        </div>

        <div class="cfg-row">
          <div>
            <div style="font-size:11px;font-weight:800;">Home Charger Power</div>
            <div style="font-size:10px;color:var(--kia-text-muted);">Assumed kW for smart charge finish timing</div>
          </div>
          <div style="width:128px;">
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    h(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((l - 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${l.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    h(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((l + 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${_}</strong>
          (${m}${e.tempUnit}) · Charging finishes ${d}m before
          <strong style="color:var(--kia-accent-emerald)">${o}</strong>.
        </div>
      </section>
    </div>
  `;
}
function ea(a, e) {
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), r = (i == null ? void 0 : i.attributes) || {}, n = e.geocodedLocation, s = Number(r.latitude), o = Number(r.longitude), c = Number.isFinite(s) && Number.isFinite(o), m = c ? `https://maps.apple.com/?daddr=${s},${o}&dirflg=w` : "", d = c ? `https://www.google.com/maps/dir/?api=1&destination=${s},${o}` : "", l = e.parkedDuration, _ = l.toLowerCase() === "driving", y = l ? _ ? "DRIVING" : l.toLowerCase() === "just parked" ? "JUST PARKED" : `PARKED · ${l}` : "", x = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 16,
    aspect_ratio: "4:3",
    entities: [{ entity: `device_tracker.${t}_location` }]
  };
  return p`
    <div class="kia-studio">
      <!-- Real Interactive Native Home Assistant Map -->
      <kia-ha-card-embed
        style="--kia-embed-radius:20px;"
        .hass=${e.hass}
        .cardConfig=${x}
        fallbackText="Interactive Home Assistant map unavailable."
      ></kia-ha-card-embed>

      <!-- Parked Status + Human-Readable Geocoded Address + Parked Duration & SECURED/UNLOCKED Badges -->
      <section class="kia-card" style="padding:13px 15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;">
          <div style="min-width:0;text-align:left;">
            <div style="font-size:13.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${n.primaryTitle}
            </div>
            <div
              style="font-size:11px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
            >
              ${n.subtitle}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
            <span class="kia-badge ${e.locked ? "emerald" : "amber"}">${e.locked ? "SECURED" : "UNLOCKED"}</span>
            ${y ? p`<span class="kia-badge ${_ ? "sky" : ""}" style="font-size:9px;">${y}</span>` : C}
          </div>
        </div>
      </section>

      <!-- Flash Lights + Horn & Lights (region-gated: split for Brazil Flash-only vs full Flash+Horn regions) -->
      ${e.capabilities.hazard_lights || e.capabilities.horn_lights ? p`
            <div class=${e.capabilities.hazard_lights && e.capabilities.horn_lights ? "kia-grid-2" : ""}>
              ${e.capabilities.hazard_lights ? p`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:44px;border-radius:999px;width:100%;"
                      @click=${() => {
    h(a, "light"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    });
  }}
                    >
                      <ha-icon icon="mdi:alarm-light-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-sky)"></ha-icon>
                      Flash Lights
                    </button>
                  ` : C}
              ${e.capabilities.horn_lights ? p`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:44px;border-radius:999px;width:100%;"
                      @click=${() => {
    window.confirm(`Sound ${e.liveVehicleName} horn and flash lights?`) && (h(a, "heavy"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights_and_horn`
    }));
  }}
                    >
                      <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-amber)"></ha-icon>
                      Horn &amp; Lights
                    </button>
                  ` : C}
            </div>
          ` : C}

      <!-- One-Tap Navigate to Car (Apple Maps + Google Maps) -->
      ${c ? p`
            <div class="kia-grid-2">
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                style="height:40px;border-radius:999px;"
                href=${m}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:apple" style="--mdc-icon-size:16px"></ha-icon>
                Apple Maps
              </a>
              <a
                class="kia-btn kia-pill-btn active-emerald map-link"
                style="height:40px;border-radius:999px;"
                href=${d}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:16px"></ha-icon>
                Google Maps
              </a>
            </div>
          ` : C}

      <!-- Force GPS Refresh -->
      <button
        class="kia-btn kia-pill-btn"
        style="height:38px;border-radius:999px;width:100%;"
        @click=${() => {
    h(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
      >
        <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
        Refresh GPS
      </button>
    </div>
  `;
}
function ta(a, e) {
  const t = e.prefix, i = e.liveVehicleName, r = e.heroImage, n = e.themeMode, s = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), o = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), c = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), m = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), d = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), l = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), _ = e.currency, y = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), b = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), x = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), S = a, E = S._cfgTab || "appearance", k = (u) => {
    var A;
    h(a, "light"), S._cfgTab = u, (A = S.requestUpdate) == null || A.call(S);
  }, P = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ], w = 731, R = 324, W = d > 5 ? d : 27.6, F = l > 10 ? l : 46, O = W / 100 * w, $ = F / 100 * R, N = c.toLowerCase() === "right", L = N ? 12 : -12, M = N ? w - 74 : 74, D = N ? M - 12 : M + 12, g = N ? `M ${D} 196 C ${D - 18} 256, ${Math.min(w - 110, O + 52)} ${Math.max($ + 76, 232)}, ${O + 20} ${$ + 32} C ${O + 12} ${$ + 16}, ${O + 6} ${$ + 6}, ${O} ${$}` : `M ${D} 196 C ${D + 18} 256, ${Math.max(110, O - 52)} ${Math.max($ + 76, 232)}, ${O - 20} ${$ + 32} C ${O - 12} ${$ + 16}, ${O - 6} ${$ + 6}, ${O} ${$}`, z = N ? `M ${w + 8} 242 C ${w - 64} 256, ${Math.min(w - 90, O + 72)} 240, ${O + 30} ${$ + 34} C ${O + 18} ${$ + 18}, ${O + 9} ${$ + 6}, ${O} ${$}` : `M -8 242 C 64 256, ${Math.max(90, O - 72)} 240, ${O - 30} ${$ + 34} C ${O - 18} ${$ + 18}, ${O - 9} ${$ + 6}, ${O} ${$}`, T = (u) => K`
    <path d=${u} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${u} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${u} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${u} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `, H = n === "Light" ? "ALABASTER" : n === "Dark" ? "MIDNIGHT" : "AUTO · LIVE", B = p`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${i}</span>
        <span class="kia-badge amber kia-num">
          Port ${W.toFixed(1)}%, ${F.toFixed(1)}% · ${N ? "Right" : "Left"}
        </span>
      </div>
      <div class="cfg-preview-stage">
        <img
          class="cfg-preview-img"
          src=${r}
          alt=${i}
          @error=${(u) => {
    const A = u.target;
    A.src.endsWith(Q) || (A.src = Q);
  }}
        />
        <svg class="cfg-preview-svg" viewBox="0 0 731 324">
          ${s === "Wallbox" ? K`
                <rect x=${M - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                <rect x=${M - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                <rect x=${M - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                <circle cx=${M} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                <circle cx=${M} cy="143" r="4" fill="#86efac" />
                ${T(g)}
                <path d="M ${O + L} ${$ + 11} L ${O + L * 0.25} ${$ + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
              ` : s === "Tether" ? K`
                  ${T(z)}
                  <path d="M ${O + L} ${$ + 11} L ${O + L * 0.25} ${$ + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                ` : K`
                  <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                  <g transform="translate(${O} ${$})">
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                  </g>
                `}
          <circle cx=${O} cy=${$} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
          <circle cx=${O} cy=${$} r="2.8" fill="#86efac" />
          <line
            x1=${O}
            y1="0"
            x2=${O}
            y2=${R}
            stroke-width=${m ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${m ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <line
            x1="0"
            y1=${$}
            x2=${w}
            y2=${$}
            stroke-width=${m ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${m ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <circle
            cx=${O}
            cy=${$}
            r="18"
            fill="none"
            stroke-width=${m ? 2 : 1.2}
            opacity=${m ? 0.95 : 0.48}
            stroke="var(--kia-accent-amber)"
          />
        </svg>
      </div>
    </section>
  `;
  return p`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div class="cfg-tab-bar" role="tablist" aria-label="Configuration sections">
        <button
          class="kia-btn cfg-tab-btn ${E === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${E === "appearance"}
          @click=${() => k("appearance")}
        >
          Appearance
        </button>
        <button
          class="kia-btn cfg-tab-btn ${E === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${E === "vehicle"}
          @click=${() => k("vehicle")}
        >
          Vehicle
        </button>
        <button
          class="kia-btn cfg-tab-btn ${E === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${E === "charger"}
          @click=${() => k("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${E === "appearance" ? p`
            ${B}

            <!-- Appearance & Theme -->
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
                <span class="kia-badge sky">${H}</span>
              </div>
              <div class="kia-grid-3" style="gap:6px;">
                ${[
    { m: "Auto", ic: "mdi:theme-light-dark" },
    { m: "Dark", ic: "mdi:weather-night" },
    { m: "Light", ic: "mdi:white-balance-sunny" }
  ].map(
    (u) => p`
                    <button
                      class="kia-btn kia-pill-btn ${n === u.m ? "active-sky" : ""}"
                      style="height:32px;font-size:10.5px;"
                      @click=${() => {
      h(a, "light"), e.setEntityValue("select", "theme_mode", u.m, `input_select.${t}_theme_mode`);
    }}
                    >
                      <ha-icon icon=${u.ic} style="--mdc-icon-size:14px"></ha-icon>
                      ${u.m}
                    </button>
                  `
  )}
              </div>

              <div
                style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--kia-border-soft);"
              >
                <span class="kia-eyebrow">SOC BAR STYLE</span>
                <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted);">Blue = DC Fast</span>
              </div>
              <div class="kia-grid-3" style="gap:6px;">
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
  ].map((u) => {
    const A = e.socBarStyle === u.val;
    return p`
                    <button
                      class="kia-btn kia-pill-btn"
                      style="height:32px;font-size:10.5px;padding:0 4px;${A ? u.activeStyle : ""}"
                      @click=${() => {
      h(a, "light"), e.callCockpit("update_config", { soc_bar_style: u.val });
    }}
                    >
                      ${u.val}
                    </button>
                  `;
  })}
              </div>
            </section>

            <!-- Closure Alerts & Currency -->
            <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
              <div class="kia-eyebrow">CLOSURE ALERTS &amp; CURRENCY</div>
              <div class="kia-grid-2" style="gap:6px;">
                ${[
    { cs: "Silhouette Pins", ic: "mdi:map-marker-radius-outline" },
    { cs: "Universal Pill", ic: "mdi:tag-outline" }
  ].map(
    (u) => p`
                    <button
                      class="kia-btn kia-pill-btn ${o === u.cs ? "active-sky" : ""}"
                      style="height:32px;font-size:10.5px;"
                      @click=${() => {
      h(a, "light"), e.setEntityValue("select", "closure_indicator_style", u.cs, `input_select.${t}_closure_style`);
    }}
                    >
                      <ha-icon icon=${u.ic} style="--mdc-icon-size:14px"></ha-icon>
                      ${u.cs}
                    </button>
                  `
  )}
              </div>

              <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
                ${["$", "€", "£", "C$", "A$"].map(
    (u) => p`
                    <button
                      class="kia-btn kia-pill-btn ${_ === u ? "active-emerald" : ""}"
                      style="height:30px;padding:0;font-size:11px;"
                      @click=${() => {
      h(a, "light"), e.setEntityValue("select", "currency_symbol", u, `input_select.${t}_currency`);
    }}
                    >
                      ${u}
                    </button>
                  `
  )}
              </div>
            </section>
          ` : E === "vehicle" ? p`
              ${B}

              <!-- Charging Visual, Cable Side, Crosshair & Equal Model Pickers -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
                <div class="kia-eyebrow">CHARGING VISUAL &amp; PORT</div>
                <div class="kia-grid-3" style="gap:6px;">
                  ${[
    { st: "Tether", ic: "mdi:sine-wave" },
    { st: "Wallbox", ic: "mdi:ev-station" },
    { st: "Beacon", ic: "mdi:broadcast" }
  ].map(
    (u) => p`
                      <button
                        class="kia-btn kia-pill-btn ${s === u.st ? "active-emerald" : ""}"
                        style="height:32px;font-size:10.5px;"
                        @click=${() => {
      h(a, "light"), e.setEntityValue("select", "charge_animation_style", u.st, `input_select.${t}_charge_anim_style`);
    }}
                      >
                        <ha-icon icon=${u.ic} style="--mdc-icon-size:14px"></ha-icon>
                        ${u.st}
                      </button>
                    `
  )}
                </div>

                <div class="kia-grid-3" style="gap:6px;">
                  <button
                    class="kia-btn kia-pill-btn ${c === "Left" ? "active-sky" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
    h(a, "light"), e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`);
  }}
                  >
                    <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:14px"></ha-icon>
                    Cable Left
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${c === "Right" ? "active-sky" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
    h(a, "light"), e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`);
  }}
                  >
                    <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:14px"></ha-icon>
                    Cable Right
                  </button>
                  <button
                    class="kia-btn kia-pill-btn ${m ? "active-amber" : ""}"
                    style="height:32px;font-size:10px;padding:0 4px;"
                    @click=${() => {
    h(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !m, `input_boolean.${t}_calibrate_port`);
  }}
                  >
                    <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:14px"></ha-icon>
                    Crosshair
                  </button>
                </div>

                <div class="kia-grid-4" style="gap:6px;">
                  ${P.map(
    (u) => p`
                      <button
                        class="kia-btn kia-pill-btn ${i.toLowerCase() === u.label.toLowerCase() ? "active-sky" : ""}"
                        style="height:28px;font-size:10px;padding:0 4px;"
                        @click=${() => {
      h(a, "medium"), e.callCockpit("apply_model_preset", { model: u.id });
    }}
                      >
                        ${u.label}
                      </button>
                    `
  )}
                </div>
              </section>

              <!-- Port X / Y Sliders + Editable Vehicle Name & Custom Hero Image Path -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;">
                    <span>Port Horizontal (X)</span>
                    <span class="kia-num">${W.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="95"
                    step="0.2"
                    .value=${String(W)}
                    @change=${(u) => {
    const A = Number(u.target.value);
    e.setEntityValue("number", "charge_port_x_offset", A, `input_number.${t}_port_x`);
  }}
                  />
                  <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-top:4px;">
                    <span>Port Vertical (Y)</span>
                    <span class="kia-num">${F.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    step="0.2"
                    .value=${String(F)}
                    @change=${(u) => {
    const A = Number(u.target.value);
    e.setEntityValue("number", "charge_port_y_offset", A, `input_number.${t}_port_y`);
  }}
                  />
                </div>

                <div class="cfg-input-grid">
                  <div class="cfg-field">
                    <label for="kia-cfg-vname">Vehicle Name</label>
                    <input
                      id="kia-cfg-vname"
                      type="text"
                      .value=${i}
                      @change=${(u) => {
    const A = u.target.value.trim();
    A && e.callCockpit("update_config", { vehicle_name: A });
  }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-hero">Hero Image Path</label>
                    <input
                      id="kia-cfg-hero"
                      type="text"
                      .value=${r}
                      placeholder=${Q}
                      @change=${(u) => {
    const A = u.target.value.trim();
    A && e.callCockpit("update_config", { hero_image: A });
  }}
                    />
                  </div>
                </div>
              </section>
            ` : p`
              <!-- Pack, Energy Rates & Alerts -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                  <button
                    class="kia-btn kia-badge ${y ? "emerald" : ""}"
                    @click=${() => {
    h(a, "light"), e.setEntityValue("switch", "alerts", !y, `input_boolean.${t}_notifications`);
  }}
                  >
                    ${y ? "Push Alerts ON" : "Push Alerts OFF"}
                  </button>
                </div>

                <div class="kia-grid-3" style="gap:6px;">
                  <div class="cfg-field">
                    <label for="kia-cfg-pack">Pack (kWh)</label>
                    <input
                      id="kia-cfg-pack"
                      type="number"
                      step="0.1"
                      min="20"
                      max="200"
                      .value=${String(e.batteryKwh)}
                      @change=${(u) => {
    const A = Number(u.target.value);
    Number.isFinite(A) && e.callCockpit("update_config", { battery_kwh: A });
  }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-acrate">AC Rate (${_})</label>
                    <input
                      id="kia-cfg-acrate"
                      type="number"
                      step="0.005"
                      min="0"
                      max="2"
                      .value=${String(e.electricityRate)}
                      @change=${(u) => {
    const A = Number(u.target.value);
    Number.isFinite(A) && e.callCockpit("update_config", { electricity_rate: A });
  }}
                    />
                  </div>
                  <div class="cfg-field">
                    <label for="kia-cfg-dcrate">DC Rate (${_})</label>
                    <input
                      id="kia-cfg-dcrate"
                      type="number"
                      step="0.01"
                      min="0"
                      max="3"
                      .value=${String(e.dcRate)}
                      @change=${(u) => {
    const A = Number(u.target.value);
    Number.isFinite(A) && e.callCockpit("update_config", { dc_rate: A });
  }}
                    />
                  </div>
                </div>

                <!-- Home Charger Power: 1-Tap Level 2 Breaker Presets + Fine Stepper -->
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span style="font-size:11px;font-weight:800;">Home Charger Power</span>
                    <div style="width:130px;">
                      <div class="kia-stepper">
                        <button
                          class="kia-btn kia-step-btn"
                          aria-label="Decrease home charger power"
                          @click=${() => {
    h(a, "light");
    const u = Math.max(1.4, Number((x - 0.2).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", u, `input_number.${t}_home_charge_kw`);
  }}
                        >
                          <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
                        </button>
                        <span class="kia-step-val kia-num" style="font-size:11.5px;">${x.toFixed(1)} kW</span>
                        <button
                          class="kia-btn kia-step-btn"
                          aria-label="Increase home charger power"
                          @click=${() => {
    h(a, "light");
    const u = Math.min(19.2, Number((x + 0.2).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", u, `input_number.${t}_home_charge_kw`);
  }}
                        >
                          <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="kia-grid-4" style="gap:5px;">
                    ${[7.2, 9.6, 11.5, 19.2].map(
    (u) => p`
                        <button
                          class="kia-btn kia-pill-btn kia-num ${Math.abs(x - u) < 0.09 ? "active-sky" : ""}"
                          style="height:28px;font-size:10px;padding:0 2px;"
                          @click=${() => {
      h(a, "light"), e.setEntityValue("number", "home_charge_rate", u, `input_number.${t}_home_charge_kw`);
    }}
                        >
                          ${u} kW
                        </button>
                      `
  )}
                  </div>
                </div>

                <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills -->
                <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:800;">Low 12V Warning Threshold</span>
                    <span class="kia-badge amber kia-num">${b}%</span>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
                    ${[50, 55, 60, 65, 70].map(
    (u) => p`
                        <button
                          class="kia-btn kia-pill-btn kia-num ${b === u ? "active-amber" : ""}"
                          style="height:30px;font-size:10.5px;padding:0;"
                          @click=${() => {
      h(a, "light"), e.setEntityValue("number", "low_12v_warning_threshold", u, `input_number.${t}_low_12v`);
    }}
                        >
                          ${u}%
                        </button>
                      `
  )}
                  </div>
                </div>
              </section>

              <!-- Smart Home Charger (EVSE) Auto-Detect & Live Controls -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">VEHICLE &amp; HOME CHARGER</span>
                  <span class="kia-badge ${e.evseEnabled ? "emerald" : ""}">
                    ${e.evseEnabled ? "EVSE LINKED" : "VEHICLE ONLY"}
                  </span>
                </div>

                <div class="kia-grid-2" style="gap:7px;">
                  <button
                    class="kia-btn kia-pill-btn active-sky"
                    style="height:36px;border-radius:12px;"
                    @click=${() => {
    h(a, "medium"), e.callCockpit("auto_detect_evse");
  }}
                  >
                    <ha-icon icon="mdi:radar" style="--mdc-icon-size:15px"></ha-icon>
                    Auto-Detect
                  </button>

                  <button
                    class="kia-btn kia-pill-btn ${e.evseEnabled ? "active-emerald" : ""}"
                    style="height:36px;border-radius:12px;"
                    @click=${() => {
    h(a, "light"), e.callCockpit("update_config", { evse_enabled: !e.evseEnabled });
  }}
                  >
                    <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:15px"></ha-icon>
                    ${e.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
                  </button>
                </div>

                ${e.evseEnabled ? p`
                      <div class="cfg-input-grid">
                        <div class="cfg-field">
                          <label for="kia-cfg-evse-brand">Charger Brand</label>
                          <select
                            id="kia-cfg-evse-brand"
                            .value=${e.evsePreset}
                            @change=${(u) => {
    const A = u.target.value;
    e.callCockpit("update_config", { evse_preset: A });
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
    (u) => p`<option value=${u.id} ?selected=${e.evsePreset === u.id}>${u.lbl}</option>`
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
                            @change=${(u) => {
    const A = u.target.value.trim().toLowerCase();
    e.callCockpit("update_config", { evse_prefix: A });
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
                          @change=${(u) => {
    const A = u.target.value.trim();
    A && e.callCockpit("update_config", { evse_name: A });
  }}
                        />
                      </div>
                    ` : C}
              </section>
            `}
    </div>
  `;
}
var ia = Object.defineProperty, aa = Object.getOwnPropertyDescriptor, ft = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? aa(e, t) : e, n = a.length - 1, s; n >= 0; n--)
    (s = a[n]) && (r = (i ? s(e, t, r) : s(r)) || r);
  return i && r && ia(e, t, r), r;
};
const ra = ["EV9", "EV6", "Niro EV", "EV3"], na = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let je = class extends ce {
  setConfig(a) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/kia_ev_cockpit/assets/ev9.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      ...a,
      type: a.type || "custom:kia-ev-cockpit-card"
    };
  }
  _update(a) {
    if (!this.config) return;
    const e = { ...this.config, ...a };
    this.config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    if (!this.config) return p``;
    const a = Ge(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/kia_ev_cockpit/assets/ev9.png", r = this.config.theme_mode || "Auto", n = this.config.layout || "auto", s = this.config.view || "cockpit";
    return p`
      <form class="ed-form" @submit=${(o) => o.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${a.length > 0 ? p`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${a.map(
      (o) => p`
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
              ` : C}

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
              ${ra.map(
      (o) => p`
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
              .value=${i}
              @input=${(o) => this._update({ hero_image: o.target.value.trim() })}
            />
            <span id="kia-hero-help" class="hint">
              Transparent PNG hosted in <code>/config/www/...</code> (served at <code>/local/...</code>).
            </span>
            <div class="hero-preview">
              <img class="hero-thumb" src=${i} alt=${t} />
              <div style="font-size:11px;color:var(--kia-text-secondary);min-width:0;overflow:hidden;text-overflow:ellipsis;">
                Live preview: <strong>${i}</strong>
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
              ${na.map(
      (o) => p`<option value=${o.value} ?selected=${s === o.value}>${o.label}</option>`
    )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${["Auto", "Light", "Dark"].map(
      (o) => p`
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
      (o) => p`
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
je.styles = [
  kt,
  le`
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
ft([
  te({ attribute: !1 })
], je.prototype, "hass", 2);
ft([
  te({ attribute: !1 })
], je.prototype, "config", 2);
je = ft([
  nt("kia-ev-cockpit-editor")
], je);
var sa = Object.defineProperty, oa = Object.getOwnPropertyDescriptor, Ye = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? oa(e, t) : e, n = a.length - 1, s; n >= 0; n--)
    (s = a[n]) && (r = (i ? s(e, t, r) : s(r)) || r);
  return i && r && sa(e, t, r), r;
};
let Ne = null;
function ca() {
  if (Ne) return Ne;
  const a = window.loadCardHelpers;
  return typeof a != "function" ? (Ne = Promise.resolve(null), Ne) : (Ne = a().catch(() => null), Ne);
}
let _e = class extends ce {
  constructor() {
    super(...arguments), this.fallbackText = "Loading Home Assistant card…", this._failed = !1, this._card = null, this._configKey = "", this._buildSeq = 0;
  }
  updated(a) {
    const e = this.cardConfig ? JSON.stringify(this.cardConfig) : "";
    if (a.has("cardConfig") && e !== this._configKey) {
      this._configKey = e, this._mountCard();
      return;
    }
    a.has("hass") && this._card && this.hass && (this._card.hass = this.hass);
  }
  async _mountCard() {
    const a = this.renderRoot.querySelector(".embed-host");
    if (!a || !this.cardConfig) return;
    const e = ++this._buildSeq, t = await ca();
    if (e === this._buildSeq) {
      if (!t) {
        this._failed = !0;
        return;
      }
      try {
        const i = await Promise.resolve(t.createCardElement(this.cardConfig));
        if (e !== this._buildSeq) return;
        this.hass && (i.hass = this.hass), a.replaceChildren(i), this._card = i, this._failed = !1;
      } catch {
        this._failed = !0;
      }
    }
  }
  render() {
    return p`
      <div class="embed-host">
        ${this._failed ? p`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
};
_e.styles = le`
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
Ye([
  te({ attribute: !1 })
], _e.prototype, "hass", 2);
Ye([
  te({ attribute: !1 })
], _e.prototype, "cardConfig", 2);
Ye([
  te({ type: String })
], _e.prototype, "fallbackText", 2);
Ye([
  ei()
], _e.prototype, "_failed", 2);
_e = Ye([
  nt("kia-ha-card-embed")
], _e);
var la = Object.defineProperty, da = Object.getOwnPropertyDescriptor, de = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? da(e, t) : e, n = a.length - 1, s; n >= 0; n--)
    (s = a[n]) && (r = (i ? s(e, t, r) : s(r)) || r);
  return i && r && la(e, t, r), r;
};
const pa = {
  cockpit: "Kia EV Cockpit",
  climate: "Climate & Comfort",
  charging: "Charging Studio",
  diagnostics: "Diagnostics & Health",
  analytics: "Energy Analytics",
  departure: "Departure Planner",
  location: "Location & Find",
  config: "Configuration"
}, ua = le`
  .kia-subview-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    max-width: 560px;
    margin: 0 auto 10px;
    padding: 6px 8px;
    border-radius: 999px;
    background: var(--kia-surface-card);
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
    font-weight: 800;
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
`;
let Le = class extends ce {
  constructor() {
    super(...arguments), this._localView = null, this._ignorePopUntil = 0, this._onKiaNavigate = (a) => {
      var o, c, m;
      const e = a, t = (o = e.detail) == null ? void 0 : o.view;
      if (!t) return;
      const i = ((c = this.config) == null ? void 0 : c.view) || "cockpit";
      if (!(((m = this.config) == null ? void 0 : m.navigation_mode) !== "subview" && i === "cockpit")) return;
      if (e.preventDefault(), t === "cockpit") {
        this._localView = null;
        return;
      }
      this._ignorePopUntil = 0;
      const n = window.history.state || {}, s = typeof n.kiaCockpitView == "string";
      this._localView = t;
      try {
        const d = { ...n, kiaCockpitView: t };
        s ? window.history.replaceState(d, "") : window.history.pushState(d, "");
      } catch {
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }, this._onPopState = (a) => {
      var i, r, n;
      const e = ((i = this.config) == null ? void 0 : i.view) || "cockpit";
      if (((r = this.config) == null ? void 0 : r.navigation_mode) === "subview" || e !== "cockpit") return;
      if (Date.now() < this._ignorePopUntil) {
        this._ignorePopUntil = 0;
        return;
      }
      const t = (n = a.state) == null ? void 0 : n.kiaCockpitView;
      this._localView = t && t !== "cockpit" ? t : null;
    }, this._goBack = () => {
      var a;
      h(this, "light"), this._localView = null, (a = window.history.state) != null && a.kiaCockpitView && (this._ignorePopUntil = Date.now() + 450, window.history.back());
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("kia-navigate", this._onKiaNavigate), window.addEventListener("popstate", this._onPopState);
  }
  disconnectedCallback() {
    this.removeEventListener("kia-navigate", this._onKiaNavigate), window.removeEventListener("popstate", this._onPopState), super.disconnectedCallback();
  }
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(a) {
    const e = Ge(a)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: (e == null ? void 0 : e.prefix) || "ev9",
      vehicle_name: (e == null ? void 0 : e.name) || "EV9",
      hero_image: (e == null ? void 0 : e.heroImage) || Q,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card"
    };
  }
  setConfig(a) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: Q,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
      ...a
    }, this._localView = null, this._syncThemeAttr(this.config.theme_mode || "Auto");
  }
  getCardSize() {
    var a;
    return ((a = this.config) == null ? void 0 : a.view) === "cockpit" ? 7 : 5;
  }
  updated(a) {
    if (!this.hass || !this.config) return;
    const e = new Wt(this.hass, this.config);
    this._syncThemeAttr(e.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return p``;
    const a = new Wt(this.hass, this.config), e = this.config.view || "cockpit", t = this._localView || e, i = this._localView !== null && this._localView !== "cockpit";
    let r;
    switch (t) {
      case "climate":
        r = Ki(this, a);
        break;
      case "charging":
        r = Gi(this, a);
        break;
      case "diagnostics":
        r = Xi(this, a);
        break;
      case "analytics":
        r = Zi(this, a);
        break;
      case "departure":
        r = Ji(this, a);
        break;
      case "location":
        r = ea(this, a);
        break;
      case "config":
        r = ta(this, a);
        break;
      case "cockpit":
      default:
        r = Bi(this, a);
        break;
    }
    return i ? p`
      <div>
        <div class="kia-subview-bar">
          <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
            <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
            Back
          </button>
          <span class="kia-subview-title">${pa[t]}</span>
          <span class="kia-badge sky" style="flex-shrink:0;">${a.liveVehicleName}</span>
        </div>
        ${r}
      </div>
    ` : r;
  }
};
Le.styles = [
  kt,
  Ui,
  ji,
  Yi,
  ua
];
de([
  te({ attribute: !1 })
], Le.prototype, "hass", 2);
de([
  te({ attribute: !1 })
], Le.prototype, "config", 2);
de([
  ei()
], Le.prototype, "_localView", 2);
Le = de([
  nt("kia-ev-cockpit-card")
], Le);
let Re = class extends ce {
  constructor() {
    super(...arguments), this.narrow = !1, this._cachedCfgKey = "";
  }
  render() {
    var c, m;
    if (!this.hass) return p``;
    const a = Ge(this.hass), e = ((c = this.panel) == null ? void 0 : c.config) || {}, t = String(e.kia_prefix || ((m = a[0]) == null ? void 0 : m.prefix) || "ev9").trim().toLowerCase(), i = a.find((d) => d.prefix === t) || a[0], r = String(e.vehicle_name || (i == null ? void 0 : i.name) || "EV9"), n = (i == null ? void 0 : i.heroImage) || Q, s = `${t}|${r}|${n}`;
    (!this._cachedCfg || this._cachedCfgKey !== s) && (this._cachedCfgKey = s, this._cachedCfg = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: t,
      vehicle_name: r,
      hero_image: n,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card"
    });
    const o = this._cachedCfg;
    return p`
      ${this.narrow ? p`
            <div class="panel-top">
              <div class="panel-menu-wrap">
                <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
                <span style="font-size:13px;font-weight:800;letter-spacing:-0.01em;">
                  ${o.vehicle_name} Cockpit
                </span>
              </div>
            </div>
          ` : C}
      <div class="panel-body">
        <kia-ev-cockpit-card .hass=${this.hass} .config=${o}></kia-ev-cockpit-card>
      </div>
    `;
  }
};
Re.styles = [
  kt,
  le`
      :host {
        display: block;
        min-height: 100%;
        width: 100%;
        box-sizing: border-box;
        background: var(--primary-background-color, light-dark(#f4f6f9, #05080e));
        padding: 10px 10px 14px;
      }
      :host([narrow]) {
        padding-top: 0;
      }
      .panel-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        max-width: 1220px;
        margin: 0 auto 2px;
        height: 44px;
      }
      .panel-menu-wrap {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--primary-text-color, var(--kia-text-primary));
      }
      .panel-body {
        max-width: 1220px;
        margin: 0 auto;
      }
    `
];
de([
  te({ attribute: !1 })
], Re.prototype, "hass", 2);
de([
  te({ type: Boolean, reflect: !0 })
], Re.prototype, "narrow", 2);
de([
  te({ attribute: !1 })
], Re.prototype, "panel", 2);
Re = de([
  nt("kia-ev-cockpit-panel")
], Re);
const ga = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class ha extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = Ge(e == null ? void 0 : e.hass), r = t.vehicle_prefix ? {
      prefix: t.vehicle_prefix.trim().toLowerCase(),
      name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
      heroImage: t.hero_image || Q
    } : i[0] || {
      prefix: "ev9",
      name: t.vehicle_name || "EV9",
      heroImage: t.hero_image || Q
    }, n = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: r.prefix,
      vehicle_name: t.vehicle_name || r.name,
      hero_image: t.hero_image || r.heroImage,
      theme_mode: t.theme_mode || "Auto",
      layout: t.layout || "auto",
      navigation_mode: "subview"
    }, s = t.vehicle_prefix ? [] : i.filter((c) => c.prefix !== r.prefix), o = [
      {
        title: n.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: !0,
        cards: [{ ...n, view: "cockpit" }]
      },
      ...s.map((c) => ({
        title: c.name,
        path: `cockpit-${c.prefix}`,
        icon: "mdi:car-electric",
        panel: !0,
        cards: [
          {
            type: "custom:kia-ev-cockpit-card",
            vehicle_prefix: c.prefix,
            vehicle_name: c.name,
            hero_image: c.heroImage,
            theme_mode: t.theme_mode || "Auto",
            layout: t.layout || "auto",
            view: "cockpit",
            navigation_mode: "in_card"
          }
        ]
      })),
      ...ga.map((c) => ({
        title: c.title,
        path: c.path,
        icon: c.icon,
        subview: !0,
        panel: !0,
        cards: [{ ...n, view: c.path }]
      }))
    ];
    return {
      title: `${n.vehicle_name} Cockpit`,
      views: o
    };
  }
}
class ma extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = Ge(e == null ? void 0 : e.hass)[0];
    return {
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase(),
          vehicle_name: t.vehicle_name || (i == null ? void 0 : i.name) || "EV9",
          hero_image: t.hero_image || (i == null ? void 0 : i.heroImage) || Q,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: t.view || "cockpit",
          navigation_mode: "in_card"
        }
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", ha);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", ma);
const at = window;
at.customCards = at.customCards || [];
at.customCards.some((a) => a.type === "kia-ev-cockpit-card") || at.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor, sidebar panel & self-contained studios.",
  preview: !0
});
export {
  Le as KiaEvCockpitCard,
  Re as KiaEvCockpitPanel
};
