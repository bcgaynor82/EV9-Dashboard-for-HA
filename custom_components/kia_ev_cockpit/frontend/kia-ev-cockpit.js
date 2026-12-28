/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Re = globalThis, Ze = Re.ShadowRoot && (Re.ShadyCSS === void 0 || Re.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Je = Symbol(), lt = /* @__PURE__ */ new WeakMap();
let wt = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Je) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Ze && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = lt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && lt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Zt = (a) => new wt(typeof a == "string" ? a : a + "", void 0, Je), Se = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, r, s) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[s + 1], a[0]);
  return new wt(t, a, Je);
}, Jt = (a, e) => {
  if (Ze) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), r = Re.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = t.cssText, a.appendChild(i);
  }
}, dt = Ze ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Zt(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ei, defineProperty: ti, getOwnPropertyDescriptor: ii, getOwnPropertyNames: ai, getOwnPropertySymbols: ri, getPrototypeOf: si } = Object, q = globalThis, pt = q.trustedTypes, ni = pt ? pt.emptyScript : "", Ke = q.reactiveElementPolyfillSupport, $e = (a, e) => a, De = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? ni : null;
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
} }, et = (a, e) => !ei(a, e), ut = { attribute: !0, type: String, converter: De, reflect: !1, useDefault: !1, hasChanged: et };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), q.litPropertyMetadata ?? (q.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let se = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ut) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, t);
      r !== void 0 && ti(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: r, set: s } = ii(this.prototype, e) ?? { get() {
      return this[t];
    }, set(n) {
      this[t] = n;
    } };
    return { get: r, set(n) {
      const o = r == null ? void 0 : r.call(this);
      s == null || s.call(this, n), this.requestUpdate(e, o, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ut;
  }
  static _$Ei() {
    if (this.hasOwnProperty($e("elementProperties"))) return;
    const e = si(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty($e("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty($e("properties"))) {
      const t = this.properties, i = [...ai(t), ...ri(t)];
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
      for (const r of i) t.unshift(dt(r));
    } else e !== void 0 && t.push(dt(e));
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
    return Jt(e, this.constructor.elementStyles), e;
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
    var s;
    const i = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, i);
    if (r !== void 0 && i.reflect === !0) {
      const n = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : De).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var s, n;
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), c = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((s = o.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? o.converter : De;
      this._$Em = r;
      const p = c.fromAttribute(t, o.type);
      this[r] = p ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, r = !1, s) {
    var n;
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (s = this[e]), i ?? (i = o.getPropertyOptions(e)), !((i.hasChanged ?? et)(s, t) || i.useDefault && i.reflect && s === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: r, wrapped: s }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? t ?? this[e]), s !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, n] of r) {
        const { wrapped: o } = n, c = this[s];
        o !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, n, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (i = this._$EO) == null || i.forEach((r) => {
        var s;
        return (s = r.hostUpdate) == null ? void 0 : s.call(r);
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
se.elementStyles = [], se.shadowRootOptions = { mode: "open" }, se[$e("elementProperties")] = /* @__PURE__ */ new Map(), se[$e("finalized")] = /* @__PURE__ */ new Map(), Ke == null || Ke({ ReactiveElement: se }), (q.reactiveElementVersions ?? (q.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ye = globalThis, mt = (a) => a, Ue = ye.trustedTypes, vt = Ue ? Ue.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Ct = "$lit$", K = `lit$${Math.random().toFixed(9).slice(2)}$`, Et = "?" + K, oi = `<${Et}>`, te = document, xe = () => te.createComment(""), we = (a) => a === null || typeof a != "object" && typeof a != "function", tt = Array.isArray, ci = (a) => tt(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", qe = `[ 	
\f\r]`, _e = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ht = /-->/g, gt = />/g, Z = RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), kt = /'/g, bt = /"/g, At = /^(?:script|style|textarea|title)$/i, St = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), h = St(1), U = St(2), oe = Symbol.for("lit-noChange"), y = Symbol.for("lit-nothing"), ft = /* @__PURE__ */ new WeakMap(), J = te.createTreeWalker(te, 129);
function Ot(a, e) {
  if (!tt(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return vt !== void 0 ? vt.createHTML(e) : e;
}
const li = (a, e) => {
  const t = a.length - 1, i = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = _e;
  for (let o = 0; o < t; o++) {
    const c = a[o];
    let p, l, d = -1, w = 0;
    for (; w < c.length && (n.lastIndex = w, l = n.exec(c), l !== null); ) w = n.lastIndex, n === _e ? l[1] === "!--" ? n = ht : l[1] !== void 0 ? n = gt : l[2] !== void 0 ? (At.test(l[2]) && (r = RegExp("</" + l[2], "g")), n = Z) : l[3] !== void 0 && (n = Z) : n === Z ? l[0] === ">" ? (n = r ?? _e, d = -1) : l[1] === void 0 ? d = -2 : (d = n.lastIndex - l[2].length, p = l[1], n = l[3] === void 0 ? Z : l[3] === '"' ? bt : kt) : n === bt || n === kt ? n = Z : n === ht || n === gt ? n = _e : (n = Z, r = void 0);
    const f = n === Z && a[o + 1].startsWith("/>") ? " " : "";
    s += n === _e ? c + oi : d >= 0 ? (i.push(p), c.slice(0, d) + Ct + c.slice(d) + K + f) : c + K + (d === -2 ? o : f);
  }
  return [Ot(a, s + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ce {
  constructor({ strings: e, _$litType$: t }, i) {
    let r;
    this.parts = [];
    let s = 0, n = 0;
    const o = e.length - 1, c = this.parts, [p, l] = li(e, t);
    if (this.el = Ce.createElement(p, i), J.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (r = J.nextNode()) !== null && c.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const d of r.getAttributeNames()) if (d.endsWith(Ct)) {
          const w = l[n++], f = r.getAttribute(d).split(K), m = /([.?@])?(.*)/.exec(w);
          c.push({ type: 1, index: s, name: m[2], strings: f, ctor: m[1] === "." ? pi : m[1] === "?" ? ui : m[1] === "@" ? mi : Ve }), r.removeAttribute(d);
        } else d.startsWith(K) && (c.push({ type: 6, index: s }), r.removeAttribute(d));
        if (At.test(r.tagName)) {
          const d = r.textContent.split(K), w = d.length - 1;
          if (w > 0) {
            r.textContent = Ue ? Ue.emptyScript : "";
            for (let f = 0; f < w; f++) r.append(d[f], xe()), J.nextNode(), c.push({ type: 2, index: ++s });
            r.append(d[w], xe());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Et) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = r.data.indexOf(K, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += K.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = te.createElement("template");
    return i.innerHTML = e, i;
  }
}
function ce(a, e, t = a, i) {
  var n, o;
  if (e === oe) return e;
  let r = i !== void 0 ? (n = t._$Co) == null ? void 0 : n[i] : t._$Cl;
  const s = we(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== s && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), s === void 0 ? r = void 0 : (r = new s(a), r._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = r : t._$Cl = r), r !== void 0 && (e = ce(a, r._$AS(a, e.values), r, i)), e;
}
class di {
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
    const { el: { content: t }, parts: i } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? te).importNode(t, !0);
    J.currentNode = r;
    let s = J.nextNode(), n = 0, o = 0, c = i[0];
    for (; c !== void 0; ) {
      if (n === c.index) {
        let p;
        c.type === 2 ? p = new Oe(s, s.nextSibling, this, e) : c.type === 1 ? p = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (p = new vi(s, this, e)), this._$AV.push(p), c = i[++o];
      }
      n !== (c == null ? void 0 : c.index) && (s = J.nextNode(), n++);
    }
    return J.currentNode = te, r;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class Oe {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, r) {
    this.type = 2, this._$AH = y, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = ce(this, e, t), we(e) ? e === y || e == null || e === "" ? (this._$AH !== y && this._$AR(), this._$AH = y) : e !== this._$AH && e !== oe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ci(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== y && we(this._$AH) ? this._$AA.nextSibling.data = e : this.T(te.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var s;
    const { values: t, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ce.createElement(Ot(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === r) this._$AH.p(t);
    else {
      const n = new di(r, this), o = n.u(this.options);
      n.p(t), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = ft.get(e.strings);
    return t === void 0 && ft.set(e.strings, t = new Ce(e)), t;
  }
  k(e) {
    tt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, r = 0;
    for (const s of e) r === t.length ? t.push(i = new Oe(this.O(xe()), this.O(xe()), this, this.options)) : i = t[r], i._$AI(s), r++;
    r < t.length && (this._$AR(i && i._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = mt(e).nextSibling;
      mt(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Ve {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, r, s) {
    this.type = 1, this._$AH = y, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = y;
  }
  _$AI(e, t = this, i, r) {
    const s = this.strings;
    let n = !1;
    if (s === void 0) e = ce(this, e, t, 0), n = !we(e) || e !== this._$AH && e !== oe, n && (this._$AH = e);
    else {
      const o = e;
      let c, p;
      for (e = s[0], c = 0; c < s.length - 1; c++) p = ce(this, o[i + c], t, c), p === oe && (p = this._$AH[c]), n || (n = !we(p) || p !== this._$AH[c]), p === y ? e = y : e !== y && (e += (p ?? "") + s[c + 1]), this._$AH[c] = p;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === y ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class pi extends Ve {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === y ? void 0 : e;
  }
}
class ui extends Ve {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== y);
  }
}
class mi extends Ve {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ce(this, e, t, 0) ?? y) === oe) return;
    const i = this._$AH, r = e === y && i !== y || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== y && (i === y || r);
    r && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class vi {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ce(this, e);
  }
}
const Ye = ye.litHtmlPolyfillSupport;
Ye == null || Ye(Ce, Oe), (ye.litHtmlVersions ?? (ye.litHtmlVersions = [])).push("3.3.3");
const hi = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const s = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = r = new Oe(e.insertBefore(xe(), s), s, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ee = globalThis;
class ne extends se {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = hi(t, this.renderRoot, this.renderOptions);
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
    return oe;
  }
}
var xt;
ne._$litElement$ = !0, ne.finalized = !0, (xt = ee.litElementHydrateSupport) == null || xt.call(ee, { LitElement: ne });
const Xe = ee.litElementPolyfillSupport;
Xe == null || Xe({ LitElement: ne });
(ee.litElementVersions ?? (ee.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Nt = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gi = { attribute: !0, type: String, converter: De, reflect: !1, hasChanged: et }, ki = (a = gi, e, t) => {
  const { kind: i, metadata: r } = t;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), s.set(t.name, a), i === "accessor") {
    const { name: n } = t;
    return { set(o) {
      const c = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(n, c, a, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, a, o), o;
    } };
  }
  if (i === "setter") {
    const { name: n } = t;
    return function(o) {
      const c = this[n];
      e.call(this, o), this.requestUpdate(n, c, a, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function Ie(a) {
  return (e, t) => typeof t == "object" ? ki(a, e, t) : ((i, r, s) => {
    const n = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, i), n ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(a, e, t);
}
const Mt = Se`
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
`;
function We(a) {
  if (!(a != null && a.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [i, r] of Object.entries(a.states))
    if (r && i.startsWith("binary_sensor.kia_") && i.endsWith("_cockpit_hybrid_comfort_available")) {
      const s = r.attributes || {}, n = String(s.kia_prefix || "").trim().toLowerCase();
      n && e.set(n, {
        prefix: n,
        name: String(s.vehicle_name || n.toUpperCase()),
        heroImage: String(s.hero_image || `/local/${n}/hero.png`)
      });
    }
  const t = /^sensor\.([a-z0-9_]+)_ev_battery_level$/;
  for (const i of Object.keys(a.states)) {
    const r = t.exec(i);
    if (r) {
      const s = r[1];
      e.has(s) || e.set(s, {
        prefix: s,
        name: s.toUpperCase().replace(/_/g, " "),
        heroImage: `/local/${s}/hero.png`
      });
    }
  }
  return Array.from(e.values());
}
function u(a, e = "light") {
  a.dispatchEvent(
    new CustomEvent("haptic", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function z(a) {
  const i = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== i && (window.history.pushState(null, "", i), window.dispatchEvent(new Event("location-changed")));
}
function j(a, e, t, i = "light") {
  let r, s = !1, n = !1, o = 0, c = 0;
  const p = () => {
    r !== void 0 && (window.clearTimeout(r), r = void 0);
  };
  return {
    onPointerDown: (l) => {
      l.button !== 0 && l.pointerType === "mouse" || (s = !1, n = !1, o = l.clientX, c = l.clientY, p(), t && (r = window.setTimeout(() => {
        n || (s = !0, u(a, "medium"), t());
      }, 480)));
    },
    onPointerMove: (l) => {
      Math.hypot(l.clientX - o, l.clientY - c) > 12 && (n = !0, p());
    },
    onPointerUp: () => {
      p(), !s && !n && (u(a, i), e());
    },
    onPointerCancel: () => {
      p(), n = !0;
    },
    onContextMenu: (l) => {
      t && l.preventDefault();
    }
  };
}
class _t {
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
    const s = `${e}.${this.deviceSlug}_${t}`;
    if (this.hass.states[s])
      return this.entityCache.set(r, s), s;
    const n = `${e}.kia_`, o = `_cockpit_${t}`;
    for (const c of Object.keys(this.hass.states))
      if (c.startsWith(n) && c.endsWith(o))
        return this.entityCache.set(r, c), c;
    return i && this.hass.states[i] ? (this.entityCache.set(r, i), i) : (this.entityCache.set(r, null), null);
  }
  cockpitStr(e, t, i, r) {
    const s = this.cockpitEntity(e, t, r);
    return s ? this.str(s, i) : i;
  }
  cockpitNum(e, t, i, r) {
    const s = this.cockpitEntity(e, t, r);
    return s ? this.num(s, i) : i;
  }
  cockpitOn(e, t, i) {
    const r = this.cockpitEntity(e, t, i);
    return r ? this.isOn(r) : !1;
  }
  /** Resolved theme mode ("Auto" | "Light" | "Dark"). */
  get themeMode() {
    const e = this.cockpitStr("select", "theme_mode", this.config.theme_mode || "Auto", `input_select.${this.prefix}_theme_mode`);
    return e === "Light" || e === "Dark" ? e : "Auto";
  }
  /** Resolved currency symbol. */
  get currency() {
    return this.cockpitStr("select", "currency", "$", `input_select.${this.prefix}_currency`);
  }
  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  get targetTemp() {
    var o;
    const e = this.isFahrenheit, t = e ? 62 : 17, i = e ? 82 : 27, r = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(r) && r >= t && r <= i) return Math.round(r);
    const s = this.raw(`climate.${this.prefix}_climate_control`), n = Number((o = s == null ? void 0 : s.attributes) == null ? void 0 : o.temperature);
    return Number.isFinite(n) && n >= t && n <= i ? Math.round(n) : e ? 72 : 22;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var i, r;
    const e = (r = (i = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : i.attributes) == null ? void 0 : r.current_temperature;
    if (e == null || e === "") return NaN;
    const t = Number(e);
    return Number.isFinite(t) ? t : NaN;
  }
  get hvacOn() {
    return this.isOn(`switch.${this.prefix}_climate`) || this.isOn(`binary_sensor.${this.prefix}_hvac`);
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
    const s = this.cockpitEntity(e, t, r);
    if (!s) return;
    const n = s.split(".")[0];
    n === "switch" || n === "input_boolean" ? await this.hass.callService(n, i ? "turn_on" : "turn_off", { entity_id: s }) : n === "select" || n === "input_select" ? await this.hass.callService(n, "select_option", { entity_id: s, option: String(i) }) : n === "number" || n === "input_number" ? await this.hass.callService(n, "set_value", { entity_id: s, value: Number(i) }) : n === "time" ? await this.hass.callService("time", "set_value", { entity_id: s, time: String(i) }) : n === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: s, time: String(i) });
  }
}
function bi(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function Fe(a, e = "07:30") {
  return !a || a.length < 5 ? e : a.slice(0, 5);
}
function Qe(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, r = Number(t[1]) || 0, s = (i * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:00`;
}
const fi = Se`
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
    @container (min-width: 840px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .vitals-card {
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

    .cockpit-grid[data-layout="wide"] .vitals-card {
      display: block;
    }
    .cockpit-grid[data-layout="wide"] .wide-rail {
      display: flex;
    }
  }
`;
function $t(a, e = !1) {
  return h`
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
function yt(a = 14) {
  return h`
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
function _i(a, e, t, i, r, s, n, o) {
  const l = e / 100 * 731, d = t / 100 * 324, w = i ? 12 : -12, f = r ? n ? "#38bdf8" : "#22c55e" : "#38bdf8", m = n ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", b = i ? 657 : 74, C = i ? b - 12 : b + 12, $ = i ? `M ${C} 196 C ${C - 18} 256, ${Math.min(621, l + 52)} ${Math.max(d + 76, 232)}, ${l + 20} ${d + 32} C ${l + 12} ${d + 16}, ${l + 6} ${d + 6}, ${l} ${d}` : `M ${C} 196 C ${C + 18} 256, ${Math.max(110, l - 52)} ${Math.max(d + 76, 232)}, ${l - 20} ${d + 32} C ${l - 12} ${d + 16}, ${l - 6} ${d + 6}, ${l} ${d}`, _ = i ? `M 739 242 C 667 256, ${Math.min(641, l + 72)} 240, ${l + 30} ${d + 34} C ${l + 18} ${d + 18}, ${l + 9} ${d + 6}, ${l} ${d}` : `M -8 242 C 64 256, ${Math.max(90, l - 72)} 240, ${l - 30} ${d + 34} C ${l - 18} ${d + 18}, ${l - 9} ${d + 6}, ${l} ${d}`, S = (x) => U`
    <path d="${x}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${x}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${x}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${f}"></path>
    ${r ? U`
            <path d="${x}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${f}"></path>
            <path d="${x}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${x}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${m}"></path>
          ` : y}
  `;
  return U`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${n ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${f}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${f}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${f}"></stop>
        </radialGradient>
      </defs>
      ${r || s ? U`
              ${a === "Wallbox" ? U`
                      <rect x="${b - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${b - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${b - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${b - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${b}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${f}"></circle>
                      <circle cx="${b}" cy="143" r="4" fill="${m}"></circle>
                      ${S($)}
                      <path d="M ${l + w} ${d + 11} L ${l + w * 0.25} ${d + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : a === "Tether" ? U`
                        ${S(_)}
                        <path d="M ${l + w} ${d + 11} L ${l + w * 0.25} ${d + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : U`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${f}"></ellipse>`}
              <circle cx="${l}" cy="${d}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? U`
                      <circle cx="${l}" cy="${d}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${f}"></circle>
                      <circle cx="${l}" cy="${d}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${m}"></circle>
                    ` : y}
              <circle cx="${l}" cy="${d}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${f}"></circle>
              <circle cx="${l}" cy="${d}" r="2.8" fill="${m}"></circle>
            ` : y}
      ${o ? U`
              <g>
                <line x1="${l}" y1="0" x2="${l}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${d}" x2="${731}" y2="${d}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${l}" cy="${d}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, l + 22))}" y="${Math.max(10, d - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, l + 77))}" y="${Math.max(25, d - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : y}
    </svg>
  `;
}
function $i(a) {
  if (!a) return { text: "—", stale: !0 };
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function yi(a) {
  if (!a || !a.includes(":")) return "7:30 AM";
  const [e, t] = a.split(":").map(Number), i = /* @__PURE__ */ new Date();
  return i.setHours(e || 0, t || 0, 0, 0), i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function xi(a, e) {
  const t = e.prefix, i = e.num(`sensor.${t}_ev_battery_level`), r = Number.isFinite(i) && i >= 0, s = r ? Math.max(0, Math.min(100, Math.round(i))) : 0, n = e.num(`sensor.${t}_ev_range`), o = Number.isFinite(n) && n >= 0, c = o ? String(Math.round(n)) : "—", p = e.raw(`device_tracker.${t}_location`), l = ((p == null ? void 0 : p.state) || "").trim(), d = l.toLowerCase(), w = !p || ["unavailable", "unknown", ""].includes(d);
  let f = w ? "Offline" : "Away", m = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", b = "var(--kia-text-secondary)";
  if (w)
    m = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", b = "var(--kia-accent-danger)";
  else if (!["not_home", "away", "none"].includes(d))
    f = l.replace(/\b\w/g, (g) => g.toUpperCase()), d === "home" ? (f = "Home", m = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", b = "var(--kia-accent-sky)") : ["work", "office"].includes(d) ? (m = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", b = "var(--kia-accent-purple)") : (m = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", b = "var(--kia-accent-amber)");
  else {
    const g = (p == null ? void 0 : p.attributes) || {}, R = (g.city || g.locality || g.town || g.suburb || "").trim(), Q = (g.state || g.region || g.state_code || "").trim();
    R && Q ? f = `${R}, ${Q}` : R && (f = R);
  }
  const C = e.str(`sensor.${t}_last_updated_at`) || e.str(`sensor.${t}_data_last_updated_at`), $ = $i(C), _ = e.charging || e.isOn(`switch.${t}_ev_charging`), S = e.pluggedIn, x = e.hvacOn, N = e.locked, L = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), M = e.pendingAction, D = e.targetTemp, P = e.currentCabinTemp, v = x ? Number.isFinite(P) ? D >= P + 0.5 : D >= (e.isFahrenheit ? 72 : 22) : !1, T = e.num(`sensor.${t}_ev_charging_power`, 0), B = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), H = _ ? Math.max(T, B) : B > 0.5 ? B : 0, k = _ && T > 25, A = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), O = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_dc_charging_limit`, 100)))), F = k ? O : A, G = k ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, V = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), ie = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), le = e.num(
    `sensor.${t}_ev_battery_charge_remaining_time`,
    e.num(`sensor.${t}_charging_time_left`, e.num(`sensor.${t}_ev_time_to_full_charge`, NaN))
  );
  let Y = "", Ne = "";
  if (_ && Number.isFinite(le) && le > 0) {
    const g = Math.round(le), R = Math.floor(g / 60), Q = g % 60;
    Y = (R > 0 ? `${R}h ${Q}m` : `${Q}m`) + " left";
    const Qt = new Date(Date.now() + g * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    Ne = ` · ${R > 0 ? `${R}h ${Q}m` : `${Q}m`} to ${F}% (${Qt})`;
  }
  const Pt = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), Tt = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), zt = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), de = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${t}_efficiency`), I = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), Lt = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), Rt = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), Dt = yi(Rt), Ut = Math.round(
    e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)
  ), Ft = e.config.hero_image || "/local/ev9/hero.png", Ht = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), rt = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), Vt = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), It = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), Wt = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`).toLowerCase() === "right", st = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), E = [];
  e.isOn(`binary_sensor.${t}_sunroof`) && E.push({ ax: 46, ay: 25, px: 40, py: 11, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)" }), e.isOn(`binary_sensor.${t}_back_left_door`) && E.push({ ax: 53, ay: 25, px: 58, py: 11, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_front_left_door`) && E.push({ ax: 61, ay: 29, px: 75, py: 18, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_hood`) && E.push({ ax: 77, ay: 45, px: 90, py: 38, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_front_right_door`) && E.push({ ax: 42, ay: 74, px: 44, py: 89, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_back_right_door`) && E.push({ ax: 35, ay: 72, px: 24, py: 86, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_trunk`) && E.push({ ax: 28.5, ay: 42, px: 15, py: 31, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)" });
  const je = E.length > 0 && rt !== "Universal Pill", jt = `${je && E.some((g) => g.dir === "up") ? "8px" : "-6px"} 0 ${je && E.some((g) => g.dir === "down") ? "8px" : "-2px"} 0`, Bt = (g) => {
    const R = e.str(g, "Off");
    return R !== "Off" && R !== "";
  }, Me = e.hybridAvailable ? [
    `select.${t}_seat_driver_with_climate`,
    `select.${t}_seat_passenger_with_climate`,
    `select.${t}_seat_left_rear_with_climate`,
    `select.${t}_seat_right_rear_with_climate`,
    `select.${t}_steering_wheel_heat_with_climate`
  ].filter(Bt).length + (e.isOn(`switch.${t}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${t}_rear_defrost_with_climate`) ? 1 : 0) : 0, W = e.num(`sensor.${t}_car_battery_level`), nt = e.num(`sensor.${t}_odometer`), ae = e.num(`sensor.${t}_dtc_count`), Gt = e.str(`sensor.${t}_next_service`, "—"), ot = E.length > 0 || Number.isFinite(ae) && ae > 0 || Number.isFinite(W) && W < 65, Pe = r ? s <= 20 ? "var(--kia-accent-danger)" : s <= 40 ? "var(--kia-accent-amber)" : s <= 70 ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : "var(--kia-text-secondary)", Kt = E.length ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : _ ? k ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : x ? v ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", qt = E.length ? "var(--kia-accent-danger)" : _ ? k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : x && v ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)";
  let X = `To ${A}% AC cap · Tap for caps`, Be = "", re = "var(--kia-text-secondary)";
  r ? E.length > 0 ? (X = `Perimeter alert · ${E.map((g) => g.label).join(", ")} open`, re = "var(--kia-accent-danger)") : _ ? (X = `${k ? "DC Fast" : "Charging"}${H > 0 ? ` · ${H.toFixed(1)} kW` : ""}${Ne}`, re = k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : x ? (X = `${v ? "Warming cabin" : "Cooling cabin"} to ${D}${e.tempUnit}`, re = v ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !N && e.has(`lock.${t}_door_lock`) ? (X = "Doors unlocked · Tap Lock or Car", re = "var(--kia-accent-amber)") : V > 0 && (X = `${S ? "Plugged in · " : ""}To ${A}% AC cap`, Be = `+${V.toFixed(1)} kWh · ${e.currency}${ie.toFixed(2)}`) : (X = "Telemetry offline · Tap Sync above", re = "var(--kia-accent-danger)");
  const pe = j(
    a,
    () => z("diagnostics"),
    () => void e.callCockpit("refresh_vehicle")
  ), ue = M.startsWith("Lock") || M.startsWith("Unlock"), Te = M.startsWith("Flash"), ze = M.startsWith("Horn"), Le = M.startsWith("Defrost"), me = j(
    a,
    () => {
      const g = N ? `Unlock ${e.vehicleName} doors?` : `Lock ${e.vehicleName} doors?`;
      window.confirm(g) && e.callCockpit("safe_action", {
        target_action: N ? "lock.unlock" : "lock.lock",
        target_entity: `lock.${t}_door_lock`
      });
    },
    () => z("diagnostics"),
    "medium"
  ), ve = j(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    }),
    () => z("location")
  ), he = j(
    a,
    () => {
      window.confirm(`Sound ${e.vehicleName} horn and flash lights?`) && e.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${t}_start_horn_and_lights`
      });
    },
    () => z("location"),
    "medium"
  ), ge = j(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => z("climate"),
    "medium"
  ), ke = j(
    a,
    () => {
      const g = _ ? `Stop active ${e.vehicleName} charging session?` : `Start ${e.vehicleName} charging?`;
      window.confirm(g) && e.callCockpit("safe_action", {
        target_action: _ ? "switch.turn_off" : "switch.turn_on",
        target_entity: `switch.${t}_ev_charging`
      });
    },
    () => z("charging"),
    "medium"
  ), be = j(
    a,
    () => void e.callCockpit(x ? "hybrid_climate_stop" : "hybrid_climate_start"),
    () => z("climate")
  ), fe = j(
    a,
    () => z("departure"),
    () => void e.setEntityValue(
      "switch",
      "departure_planner",
      !I,
      `input_boolean.${t}_departure_enabled`
    )
  ), ct = (g) => {
    u(a, "light");
    const R = Math.max(50, Math.min(100, F + g));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: G,
      action_data: { value: R }
    });
  }, Yt = _ ? H > 0 ? `${H.toFixed(1)} kW${Y ? ` · ${Y}` : " active"}` : Y || "Charging active" : S ? V > 0 ? `Ready · +${V.toFixed(1)} kWh` : "Ready · Tap to charge" : V > 0 ? `Unplugged · +${V.toFixed(1)} kWh` : "Unplugged", Xt = x ? Number.isFinite(P) ? `${Math.round(P)}${e.tempUnit} → ${D}${e.tempUnit}` : v ? "Warming cabin" : "Cooling cabin" : Me > 0 ? `${Me} comfort preset${Me === 1 ? "" : "s"} armed` : "Tap to precondition", Ge = v ? "#ff7b29" : "#38bdf8";
  return h`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"}>
        <!-- Column 1: Hero Showcase + 4 Quick Controls (+ 5-Tile Vitals on Tablet) -->
        <div class="cockpit-col">
          <section class="hero-card" part="hero">
            <!-- Hero Top Bar: EV9 + Zone | Sync/Pending | Gear -->
            <div class="hero-hdr">
              <button
                class="kia-btn hero-hdr-left"
                @click=${() => {
    u(a, "light"), z("location");
  }}
              >
                <span class="hero-vname">${e.vehicleName}</span>
                <span class="hero-zone-pill" style=${m}>
                  <span class="hero-zone-dot" style="background:${b};"></span>
                  <span>${f}</span>
                </span>
                ${rt === "Universal Pill" && E.length > 0 ? h`
                      <span class="kia-badge danger">
                        ${E.length === 1 ? `${E[0].label} OPEN` : `${E.length} OPEN`}
                      </span>
                    ` : y}
              </button>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!M && Number.isFinite(W) && W > 0 && W < 65 ? h`<span class="kia-badge amber kia-num">12V ${Math.round(W)}%</span>` : y}
                <button
                  class="kia-btn hero-sync-btn ${M ? "busy" : $.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  @click=${() => {
    u(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${M ? h`${$t("var(--kia-accent-sky)", !0)}<span>${M}</span>` : h`${$t($.stale ? "var(--kia-accent-amber)" : "var(--kia-accent-purple)")}<span>${$.text}</span>`}
                </button>
              </div>

              <button
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    u(a, "light"), z("config");
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              class="kia-btn hero-car-btn"
              @pointerdown=${pe.onPointerDown}
              @pointermove=${pe.onPointerMove}
              @pointerup=${pe.onPointerUp}
              @pointercancel=${pe.onPointerCancel}
              @contextmenu=${pe.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${Kt}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${qt} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${jt};">
                <img
                  class="hero-img"
                  src=${Ft}
                  alt=${e.vehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(17,24,39,0.32),rgba(0,0,0,0.92)))${x ? ` drop-shadow(0 0 12px ${v ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${x ? U`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${Ge}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${Ge}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${Ge}"></path>
                      </svg>
                    ` : y}
                ${_ || S || st ? _i(Ht, Vt, It, Wt, _, S, k, st) : y}
                ${je ? h`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${E.map(
    (g) => U`
                            <line x1="${g.ax}" y1="${g.ay}" x2="${g.px}" y2="${g.py}" stroke="${g.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${g.ax}" cy="${g.ay}" r="1.2" fill="${g.col}"></circle>
                          `
  )}
                      </svg>
                      ${E.map(
    (g) => h`
                          <div
                            class="hero-pin-lbl"
                            style="left:${g.px}%;top:${g.py}%;transform:${g.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${g.col};">${g.label}</div>
                          </div>
                        `
  )}
                    ` : y}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              class="kia-btn hero-bar-btn"
              @click=${() => {
    u(a, "light"), z("charging");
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
                    <span class="hero-soc-val" style="color:${Pe}">${r ? s : "—"}</span>
                    <span style="font-size:12px;font-weight:800;color:${Pe};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${A}%</span>
                  <span class="kia-badge sky">DC ${O}%</span>
                  ${yt(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${O}%;"></div>
                <div class="soc-band-ac" style="width:${A}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${s}%;background:linear-gradient(90deg,color-mix(in srgb,${Pe} 80%,transparent),${Pe});"
                ></div>
                ${A === O ? h`<div class="soc-mark" style="left:${A}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : h`
                      <div class="soc-mark" style="left:${A}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${O}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${re};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${X}</span>
                ${Be ? h`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${Be}</span>` : y}
              </div>
            </button>
          </section>

          <!-- 4 Quick Controls: Locked | Flash | Horn | Defrost (1:1 v3.1 quick_controls.yaml) -->
          <div class="qc-grid" part="dock">
            <button
              class="kia-btn qc-btn ${ue ? "busy" : N ? "" : "unlocked"}"
              @pointerdown=${me.onPointerDown}
              @pointermove=${me.onPointerMove}
              @pointerup=${me.onPointerUp}
              @pointercancel=${me.onPointerCancel}
              @contextmenu=${me.onContextMenu}
            >
              <ha-icon
                icon=${ue ? "mdi:cloud-sync-outline" : N ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${ue ? "var(--kia-accent-sky)" : N ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${ue ? "var(--kia-accent-sky)" : N ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${ue ? M : N ? "Locked" : "Open"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${Te ? "busy" : ""}"
              @pointerdown=${ve.onPointerDown}
              @pointermove=${ve.onPointerMove}
              @pointerup=${ve.onPointerUp}
              @pointercancel=${ve.onPointerCancel}
              @contextmenu=${ve.onContextMenu}
            >
              <ha-icon
                icon="mdi:alarm-light-outline"
                style="--mdc-icon-size:21px;color:${Te ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="qc-lbl" style="color:${Te ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                ${Te ? "Flashing…" : "Flash"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${ze ? "busy" : ""}"
              @pointerdown=${he.onPointerDown}
              @pointermove=${he.onPointerMove}
              @pointerup=${he.onPointerUp}
              @pointercancel=${he.onPointerCancel}
              @contextmenu=${he.onContextMenu}
            >
              <ha-icon
                icon="mdi:bullhorn-outline"
                style="--mdc-icon-size:21px;color:${ze ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="qc-lbl" style="color:${ze ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                ${ze ? "Sending…" : "Horn"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${Le ? "busy" : L ? "active-sky" : ""}"
              @pointerdown=${ge.onPointerDown}
              @pointermove=${ge.onPointerMove}
              @pointerup=${ge.onPointerUp}
              @pointercancel=${ge.onPointerCancel}
              @contextmenu=${ge.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${L || Le ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${L || Le ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${Le ? M : "Defrost"}
              </span>
            </button>
          </div>
        </div>

        <!-- Column 2: 2x2 Atelier Bento (EXACT v3.1 order: Charging | Climate / Last Charge | Departure) -->
        <div class="cockpit-col">
          <div class="bento-grid">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${_ ? k ? "cool" : "live-emerald" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${ke.onPointerDown}
                @pointermove=${ke.onPointerMove}
                @pointerup=${ke.onPointerUp}
                @pointercancel=${ke.onPointerCancel}
                @contextmenu=${ke.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${_ ? k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}"
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${_ ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${_ ? k ? "sky" : "emerald" : S ? "sky" : ""}">
                    ${_ ? k ? "DC FAST" : "AC L2" : S ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub" style="color:${_ ? k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}">
                    ${Yt}
                  </div>
                </div>
              </button>

              <div
                class="bento-pill-track"
                style="border-color:${k ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${() => ct(-10)}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${() => {
    u(a, "light"), z("charging");
  }}
                >
                  ${k ? "DC" : "AC"} ${F}%
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${() => ct(10)}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${k ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right — static icon + staged target temp stepper) -->
            <div class="bento-card ${x ? v ? "warm" : "cool" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${be.onPointerDown}
                @pointermove=${be.onPointerMove}
                @pointerup=${be.onPointerUp}
                @pointercancel=${be.onPointerCancel}
                @contextmenu=${be.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${x ? v ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""}"
                  >
                    <ha-icon
                      icon=${x ? v ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${x ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${x ? v ? "orange" : "sky" : ""}">
                    ${x ? v ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${x ? v ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : Me > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${Xt}
                  </div>
                </div>
              </button>

              <div class="bento-pill-track">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${() => {
    u(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
    u(a, "light"), z("climate");
  }}
                >
                  ${D}${e.tempUnit}
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${() => {
    u(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left) -->
            <button
              class="kia-btn bento-card bottom-row ${_ ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    u(a, "light"), z("analytics");
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${_ ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 14%,transparent)"};border:1px solid ${_ ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:19px;color:${_ ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${_ ? "emerald" : ""}">${_ ? "LIVE" : "DONE"}</span>
                </div>
                <div>
                  <div class="bento-title">${_ ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-accent-emerald);font-weight:700;">${Pt.toFixed(1)} kWh</span>
                    ·
                    <span style="color:var(--kia-accent-purple);font-weight:700;">+${Math.round(zt)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:800;color:var(--kia-accent-sky);">
                    ${Number.isFinite(de) && de > 0 ? de.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(de) && de > 0 ? h`<span style="font-size:8.5px;font-weight:700;color:var(--kia-text-secondary);">${e.distUnit}/kWh</span>` : y}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:800;color:var(--kia-accent-amber);">
                  ${e.currency}${Tt.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right — Tap -> Departure, Hold -> Toggle ON/OFF) -->
            <button
              class="kia-btn bento-card bottom-row ${I ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @pointerdown=${fe.onPointerDown}
              @pointermove=${fe.onPointerMove}
              @pointerup=${fe.onPointerUp}
              @pointercancel=${fe.onPointerCancel}
              @contextmenu=${fe.onContextMenu}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${I ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-purple) 14%,transparent)"};border:1px solid ${I ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-purple) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${I ? "#ffffff" : "var(--kia-accent-purple)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${I ? "emerald" : ""}">${I ? "ON" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${I ? "var(--kia-accent-emerald)" : ""}">
                    ${I ? `${Lt ? "Weekdays" : "Daily"} · ${Ut}${e.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill">
                ${I ? h`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:var(--kia-accent-emerald);font-size:11.5px;font-weight:800;">
                        <span style="width:6px;height:6px;border-radius:999px;background:var(--kia-accent-emerald);"></span>
                        ${Dt}
                      </span>
                    ` : h`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:700;">Not Set</span>`}
                ${yt(13)}
              </div>
            </button>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card (1:1 v3.1 vitals.yaml) -->
          <section class="vitals-card">
            <div class="kia-card-hdr" style="margin-bottom:9px;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${ot ? "amber" : "emerald"}">
                ${E.length > 0 ? `${E.length} PERIMETER` : ot ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">${Number.isFinite(nt) ? `${Math.round(nt).toLocaleString()} ${e.distUnit}` : "—"}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(W) && W < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(W) ? `${Math.round(W)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${S ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${S ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">${Gt}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(ae) && ae > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(ae) ? String(ae) : "—"}
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Column 3 (Wide Desktop >=1200px or layout="wide"): Range Projections, Perimeter & Studio Rail -->
        <aside class="wide-rail">
          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">RANGE PROJECTIONS</span>
              <span class="kia-badge emerald">CAP ${F}%</span>
            </div>
            <div class="kia-grid-2">
              <div class="kia-tile">
                <div class="kia-tile-cap">AT ${F}% CAP</div>
                <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                  ${r && o && i > 0 ? Math.round(Math.max(n, n * (100 / i)) * (F / 100)) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
              <div class="kia-tile">
                <div class="kia-tile-cap">FULL 100%</div>
                <div class="kia-tile-val">
                  ${r && o && i > 0 ? Math.round(Math.max(n, n * (100 / i))) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">SECURITY &amp; PERIMETER</span>
              <span class="kia-badge ${E.length > 0 ? "danger" : "emerald"}">
                ${E.length > 0 ? `${E.length} OPEN` : "ALL SECURED"}
              </span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">
              ${E.length > 0 ? `Open closures: ${E.map((g) => g.label).join(", ")}` : "Doors, hood, trunk, and roof closed."}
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
    (g) => h`
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:34px;font-size:10.5px;"
                    @click=${() => {
      u(a, "light"), z(g.v);
    }}
                  >
                    <ha-icon icon=${g.ic} style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"></ha-icon>
                    ${g.l}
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
const wi = Se`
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
function Ci(a, e) {
  var H;
  const t = e.prefix, i = e.hvacOn, r = e.targetTemp, s = e.currentCabinTemp, n = e.pendingAction, o = e.hybridAvailable, c = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), p = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], l = `select.${t}_steering_wheel_heat_with_climate`, d = e.str(l, "Off"), w = `switch.${t}_front_defrost_with_climate`, f = `switch.${t}_rear_defrost_with_climate`, m = e.isOn(w), b = e.isOn(f), C = (k) => k !== "Off" && k !== "", $ = p.filter((k) => C(e.str(k.sel, "Off"))).length + (C(d) ? 1 : 0) + (m ? 1 : 0) + (b ? 1 : 0), _ = j(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "winter" })
  ), S = j(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "summer" })
  ), x = e.cockpitEntity(
    "binary_sensor",
    "hybrid_comfort_available",
    `binary_sensor.${t}_hybrid_comfort_available`
  ), N = (x ? (H = e.raw(x)) == null ? void 0 : H.attributes : void 0) || {}, L = (k, A) => {
    const O = { ...A, ...k && typeof k == "object" ? k : {} };
    return r === Number(O.t) && e.str(p[0].sel, "Off") === String(O.d) && e.str(p[1].sel, "Off") === String(O.p) && e.str(p[2].sel, "Off") === String(O.lr) && e.str(p[3].sel, "Off") === String(O.rr) && d === String(O.w) && (m ? 1 : 0) === Number(O.fd) && (b ? 1 : 0) === Number(O.rd);
  }, M = L(N.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), D = L(N.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), P = i ? Number.isFinite(s) ? `HVAC Active · Cabin ${Math.round(s)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(s) ? `Standby · Cabin ${Math.round(s)}${e.tempUnit}` : "Target Setpoint", v = c ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : i ? { cls: "emerald", text: $ > 0 ? `ACTIVE · ${$} ARMED` : "CLIMATE ACTIVE" } : $ > 0 ? { cls: "orange", text: `${$} ARMED` } : { cls: "sky", text: "HYBRID READY" }, T = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), B = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
  return h`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${P}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
    u(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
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
    u(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
        >
          <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
      </section>

      <!-- Hybrid Cabin Seats & Comfort Presets -->
      ${o ? h`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                <span class="kia-badge ${v.cls}">${v.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${c || M ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${_.onPointerDown}
                  @pointermove=${_.onPointerMove}
                  @pointerup=${_.onPointerUp}
                  @pointercancel=${_.onPointerCancel}
                  @contextmenu=${_.onContextMenu}
                >
                  <ha-icon
                    icon=${c ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${c || D ? "active-sky" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${S.onPointerDown}
                  @pointermove=${S.onPointerMove}
                  @pointerup=${S.onPointerUp}
                  @pointercancel=${S.onPointerCancel}
                  @contextmenu=${S.onContextMenu}
                >
                  <ha-icon
                    icon=${c ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-sky)"
                  ></ha-icon>
                  Summer
                </button>

                <button
                  class="kia-btn kia-pill-btn ${c ? "active-amber" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    u(a, "light"), e.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !c,
      `input_boolean.${t}_preset_save_mode`
    );
  }}
                >
                  <ha-icon
                    icon=${c ? "mdi:close" : "mdi:content-save-edit-outline"}
                    style="--mdc-icon-size:13px;color:${c ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                  ${c ? "Cancel" : "Save"}
                </button>

                <button
                  class="kia-btn kia-pill-btn"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    u(a, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${p.map((k) => {
    const A = e.str(k.sel, "Off"), O = e.str(k.live, "Off"), F = C(O), G = A.includes("Heat"), V = A.includes("Cool"), ie = A.startsWith("High") ? 3 : A.startsWith("Medium") ? 2 : A.startsWith("Low") ? 1 : 0, le = ie === 0 ? "OFF" : `${ie === 3 ? "HI" : ie === 2 ? "MED" : "LO"} ${G ? "HEAT" : "COOL"}`, Y = G ? "var(--kia-accent-orange)" : V ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return h`
                    <div class="seat-box ${G ? "heat" : V ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${k.name} off"
                        @click=${() => {
      u(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: k.sel, mode: "off" });
    }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${F ? h`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : y}
                            ${k.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
      (Ne) => h`<span class="seat-bar" style="background:${Ne <= ie ? Y : "var(--kia-border)"}"></span>`
    )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${Y};white-space:nowrap;">${le}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${V ? "active-sky" : ""}"
                          @click=${() => {
      u(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: k.sel, mode: "cool" });
    }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${G ? "active-orange" : ""}"
                          @click=${() => {
      u(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: k.sel, mode: "heat" });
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
                  class="kia-btn kia-pill-btn ${C(d) ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    u(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
                >
                  <ha-icon icon="mdi:steering" style="--mdc-icon-size:14px"></ha-icon>
                  Wheel: ${d}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    u(a, "light"), e.hass.callService("switch", m ? "turn_off" : "turn_on", { entity_id: w });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-front" style="--mdc-icon-size:14px"></ha-icon>
                  Front ${m ? "On" : "Off"}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${b ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    u(a, "light"), e.hass.callService("switch", b ? "turn_off" : "turn_on", { entity_id: f });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-rear" style="--mdc-icon-size:14px"></ha-icon>
                  Rear ${b ? "On" : "Off"}
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    u(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon
                    icon=${n.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${n.startsWith("Starting Climate") ? n : i ? $ > 0 ? `Apply ${r}${e.tempUnit} · ${$} Preset${$ === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : $ > 0 ? `Start ${r}${e.tempUnit} · ${$} Preset${$ === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    u(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                >
                  <ha-icon
                    icon=${n.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${n.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                </button>
              </div>
            </section>
          ` : h`
            <section class="kia-card">
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    u(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${r}${e.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    u(a, "medium"), e.callCockpit("hybrid_climate_stop");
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
          <span class="kia-badge ${i ? "emerald" : ""}">${i ? "RUNNING" : "STANDBY"}</span>
        </div>
        <div class="kia-grid-4">
          <div class="telem-pill">
            <div class="telem-lbl">Cabin</div>
            <div class="telem-val">${Number.isFinite(s) ? `${Math.round(s)}${e.tempUnit}` : "—"}</div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">HVAC</div>
            <div class="telem-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}">
              ${i ? "Active" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Defrost</div>
            <div class="telem-val" style="color:${T ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${T ? "On" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Wheel</div>
            <div class="telem-val" style="color:${B ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${B ? "Warm" : "Off"}
            </div>
          </div>
          ${p.map((k) => {
    const A = e.str(k.live, "Off"), O = C(A);
    return h`
              <div class="telem-pill">
                <div class="telem-lbl">${k.name.replace("Rear ", "R ")}</div>
                <div
                  class="telem-val"
                  style="color:${A.includes("Heat") ? "var(--kia-accent-orange)" : A.includes("Cool") ? "var(--kia-accent-sky)" : O ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                >
                  ${A}
                </div>
              </div>
            `;
  })}
        </div>
      </section>
    </div>
  `;
}
function Ei(a, e) {
  const t = e.prefix, i = e.charging, r = e.pluggedIn, s = e.num(`sensor.${t}_ev_charging_power`, 0), n = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), o = i ? Math.max(s, n) : n, c = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), p = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), l = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), d = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), w = e.cockpitStr("select", "ac_charging_current", "100%", `input_select.${t}_ac_current_level`), f = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), m = Fe(
    e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`),
    "00:00"
  ), b = Fe(
    e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`),
    "06:00"
  ), C = ($, _) => {
    u(a, "light");
    const S = Math.max(50, Math.min(100, _));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: $,
      action_data: { value: S }
    });
  };
  return h`
    <div class="kia-studio">
      <!-- Charging Status & Start/Stop Control -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; CHARGING</span>
          <span class="kia-badge ${i ? "emerald" : r ? "sky" : ""}">
            ${i ? `${o.toFixed(1)} kW LIVE` : r ? "PLUGGED IN" : "UNPLUGGED"}
          </span>
        </div>

        <div class="kia-grid-2" style="margin-bottom:9px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">TO ACTIVE CAP</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">+${l.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">Est. ${e.currency}${d.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">LIVE POWER</div>
            <div class="kia-tile-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-primary)"}">
              ${o.toFixed(1)} kW
            </div>
            <div class="kia-tile-sub">${i ? "Active Delivery" : r ? "Standby" : "Disconnected"}</div>
          </div>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            @click=${() => {
    u(a, "medium"), e.callCockpit("safe_action", {
      target_action: i ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    });
  }}
          >
            <ha-icon icon=${i ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"} style="--mdc-icon-size:15px"></ha-icon>
            ${i ? "Stop Charging" : "Start Charging"}
          </button>

          <div class="kia-grid-2" style="gap:6px;">
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
    u(a, "light"), e.callCockpit("charge_port_action", { action_type: "open" });
  }}
            >
              Open Port
            </button>
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
    u(a, "light"), e.callCockpit("charge_port_action", { action_type: "close" });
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
              @click=${() => C(`number.${t}_ac_charging_limit`, 80)}
            >
              AC 80%
            </button>
            <button
              class="kia-btn kia-badge emerald"
              @click=${() => C(`number.${t}_ac_charging_limit`, 100)}
            >
              AC 100%
            </button>
          </div>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">AC HOME LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => C(`number.${t}_ac_charging_limit`, c - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${c}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => C(`number.${t}_ac_charging_limit`, c + 10)}>
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">DC FAST LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => C(`number.${t}_dc_charging_limit`, p - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => C(`number.${t}_dc_charging_limit`, p + 10)}>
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
          <span class="kia-badge sky">${w}</span>
        </div>
        <div class="kia-grid-3">
          ${["100%", "90%", "60%"].map(
    ($) => h`
              <button
                class="kia-btn kia-pill-btn ${w === $ ? "active-sky" : ""}"
                @click=${() => {
      u(a, "light"), e.callCockpit("set_charge_current", { level: $ });
    }}
              >
                ${$}
              </button>
            `
  )}
        </div>
      </section>

      <!-- Off-Peak TOU Charging Schedule -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
          <span class="kia-badge ${f !== "Off" ? "emerald" : ""}">${f.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3">
          ${["Off", "Off-Peak Only", "Prefer Off-Peak"].map(
    ($) => h`
              <button
                class="kia-btn kia-pill-btn ${f === $ ? "active-emerald" : ""}"
                style="font-size:10px;padding:0 6px;"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", $, `input_select.${t}_off_peak_mode`);
    }}
              >
                ${$ === "Prefer Off-Peak" ? "Prefer TOU" : $}
              </button>
            `
  )}
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:8px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">START WINDOW</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${m}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    u(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${b}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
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
    u(a, "medium"), e.callCockpit("apply_off_peak_schedule", { mode: f });
  }}
        >
          <ha-icon icon="mdi:calendar-check-outline" style="--mdc-icon-size:16px"></ha-icon>
          Apply Off-Peak Schedule to Vehicle
        </button>
      </section>
    </div>
  `;
}
const Ai = Se`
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
function Si(a, e) {
  const t = e.prefix, i = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), s = e.num(`sensor.${t}_ev_range`), n = Number.isFinite(r) && r > 0, o = Number.isFinite(s) && s >= 0, c = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, p = Math.round(e.num(c ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), l = n && o ? Math.max(Math.round(s), Math.round(s * (100 / r))) : NaN, d = Number.isFinite(l) ? Math.round(l * (p / 100)) : NaN, w = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), f = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), m = e.num(`sensor.${t}_odometer`), b = e.num(`sensor.${t}_car_battery_level`), C = e.num(`sensor.${t}_dtc_count`), $ = e.num(`sensor.${t}_ev_state_of_health_battery`), _ = e.str(`sensor.${t}_next_service`, "—"), S = bi(e.str(`sensor.${t}_last_updated_at`)), x = Number.isFinite(C) && C > 0 || Number.isFinite(b) && b < 65, N = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((v) => ({ l: v.l, open: e.isOn(v.e) })), L = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((v) => e.has(v.e)).map((v) => ({ l: v.l, open: e.isOn(v.e), ic: v.ic })), D = e.has(`binary_sensor.${t}_tire_pressure_front_left`) && e.has(`binary_sensor.${t}_tire_pressure_front_right`) ? [
    { l: "FL", low: e.isOn(`binary_sensor.${t}_tire_pressure_front_left`) },
    { l: "FR", low: e.isOn(`binary_sensor.${t}_tire_pressure_front_right`) },
    { l: "RL", low: e.isOn(`binary_sensor.${t}_tire_pressure_rear_left`) },
    { l: "RR", low: e.isOn(`binary_sensor.${t}_tire_pressure_rear_right`) }
  ] : [{ l: "ALL 4 TIRES", low: e.isOn(`binary_sensor.${t}_tire_pressure_all`) }], P = N.filter((v) => v.open).length + L.filter((v) => v.open).length + D.filter((v) => v.low).length;
  return h`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
    u(a, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.lock",
      target_entity: `lock.${t}_door_lock`
    });
  }}
        >
          <ha-icon icon="mdi:lock" style="--mdc-icon-size:16px"></ha-icon>
          Lock Doors
        </button>

        <button
          class="kia-btn kia-pill-btn ${i ? "" : "active-amber"}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
    window.confirm(`Unlock ${e.vehicleName} doors?`) && (u(a, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.unlock",
      target_entity: `lock.${t}_door_lock`
    }));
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
          <span class="kia-badge emerald">CAP ${p}%</span>
        </div>
        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">TARGET (${p}%)</div>
            <div class="kia-tile-val" style="font-size:19px;color:var(--kia-accent-emerald)">
              ${Number.isFinite(d) ? d : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(l) ? l : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
        </div>
        ${w > 0 ? h`
              <div
                style="margin-top:9px;padding-top:8px;border-top:1px solid var(--kia-border-soft);display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--kia-text-secondary);"
              >
                <span>Needed to ${p}% Cap</span>
                <span class="kia-num" style="color:var(--kia-text-primary)">
                  +${w.toFixed(1)} kWh · ${e.currency}${f.toFixed(2)}
                </span>
              </div>
            ` : y}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${x ? "amber" : "emerald"}">${x ? "CHECK" : "ALL CLEAR"}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ODOMETER</div>
            <div class="kia-tile-val">${Number.isFinite(m) ? Math.round(m).toLocaleString() : "—"}</div>
            <div class="kia-tile-sub">${e.distUnit}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(b) && b < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(b) ? `${Math.round(b)}%` : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(b) ? b < 65 ? "Check" : "Nominal" : "Offline"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite($) ? "PACK SOH" : "PORT"}</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${Number.isFinite($) ? `${Math.round($)}%` : e.pluggedIn ? "Plugged" : "Idle"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite($) ? "Health" : e.pluggedIn ? "Connected" : "Ready"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${_}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(C) && C > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(C) ? String(C) : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(C) ? C > 0 ? "Fault" : "Clear" : "N/A"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SYNC</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${S}</div>
            <div class="kia-tile-sub">Telemetry</div>
          </div>
        </div>
      </section>

      <!-- Perimeter & TPMS (Balanced 2x2 Doors + 3-col Body + 4-col TPMS) -->
      <section class="kia-card">
        <div class="kia-card-hdr" style="margin-bottom:8px;">
          <span class="kia-eyebrow">PERIMETER &amp; TPMS</span>
          <span class="kia-badge ${P > 0 ? "danger" : "emerald"}">
            ${P > 0 ? `${P} ALERT` : "ALL SECURED"}
          </span>
        </div>

        <div class="kia-grid-2" style="gap:6px;">
          ${N.map(
    (v) => h`
              <div class="perim-cell ${v.open ? "alert" : ""}">
                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;">
                  <ha-icon icon="mdi:car-door" style="--mdc-icon-size:14px;color:${v.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"></ha-icon>
                  ${v.l}
                </span>
                <span style="font-size:9.5px;font-weight:900;color:${v.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${v.open ? "OPEN" : "OK"}
                </span>
              </div>
            `
  )}
        </div>

        ${L.length > 0 ? h`
              <div
                style="display:grid;grid-template-columns:repeat(${L.length},minmax(0,1fr));gap:6px;margin-top:6px;"
              >
                ${L.map(
    (v) => h`
                    <div class="perim-cell ${v.open ? "alert" : ""}">
                      <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                        <ha-icon icon=${v.ic} style="--mdc-icon-size:13px"></ha-icon>
                        ${v.l}
                      </span>
                      <span style="font-size:9px;font-weight:900;color:${v.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                        ${v.open ? "OPEN" : "OK"}
                      </span>
                    </div>
                  `
  )}
              </div>
            ` : y}

        <div
          style="display:grid;grid-template-columns:repeat(${D.length},minmax(0,1fr));gap:6px;margin-top:6px;"
        >
          ${D.map(
    (v) => h`
              <div class="tpms-cell ${v.low ? "alert" : ""}">
                <ha-icon icon="mdi:tire" style="--mdc-icon-size:13px;color:${v.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"></ha-icon>
                <span>${v.l}</span>
                <span style="color:${v.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${v.low ? "LOW" : "OK"}
                </span>
              </div>
            `
  )}
        </div>
      </section>
    </div>
  `;
}
function Oi(a, e) {
  var B, H, k, A, O, F, G;
  const t = e.prefix, i = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), r = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), s = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), n = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), o = String((n ? (H = (B = e.raw(n)) == null ? void 0 : B.attributes) == null ? void 0 : H.source : void 0) || "Vehicle"), c = !!(n && ((A = (k = e.raw(n)) == null ? void 0 : k.attributes) != null && A.active)) || e.charging, p = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), l = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), d = (p ? (O = e.raw(p)) == null ? void 0 : O.attributes : void 0) || {}, w = (l ? (F = e.raw(l)) == null ? void 0 : F.attributes : void 0) || {}, f = Number(d.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), m = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), b = Number(d.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), C = Number(d.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), $ = Number(w.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), _ = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), S = Number(w.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), x = e.cockpitEntity("sensor", "driving_efficiency", `sensor.${t}_efficiency`), N = x ? e.num(x, 0) : 0, L = (x ? (G = e.raw(x)) == null ? void 0 : G.attributes : void 0) || {}, M = Number(L.charge_efficiency ?? 0.9), D = Number(L.electricity_rate ?? 0.15), P = Math.max(
    e.num(`sensor.${t}_ev_charging_power`, 0),
    e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`)
  ), v = P > 25 ? 240 : 12, T = Math.max(0, Math.min(100, P / v * 100));
  return h`
    <div class="kia-studio">
      <!-- Live / Last Session Summary -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${c ? "LIVE CHARGING SESSION" : "LAST CHARGING SESSION"}</span>
          <span class="kia-badge ${c ? "emerald" : "sky"}">${o.toUpperCase()}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${i.toFixed(1)} kWh</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${e.currency}${r.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">RANGE ADDED</div>
            <div class="kia-tile-val">+${Math.round(s)} ${e.distUnit}</div>
          </div>
        </div>
      </section>

      <!-- Single Crisp kW Power Meter -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">CHARGING POWER OUTPUT</span>
          <span class="kia-badge ${P > 0.5 ? "emerald" : ""}">${P.toFixed(1)} kW</span>
        </div>
        <div class="power-bar-track">
          <div class="power-bar-fill" style="width:${T}%;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;font-weight:700;color:var(--kia-text-muted);">
          <span>0 kW</span>
          <span>${P > 25 ? "DC Fast Curve (0–240 kW)" : "AC Level 2 Scale (0–12 kW)"}</span>
          <span>${v} kW</span>
        </div>
        <svg viewBox="0 0 280 42" style="width:100%;height:42px;margin-top:6px;display:block;">
          ${U`
            <defs>
              <linearGradient id="kiaKwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M 0 38 L 40 ${38 - T * 0.25} L 120 ${38 - T * 0.32} L 200 ${38 - T * 0.34} L 280 ${38 - T * 0.32} L 280 42 L 0 42 Z" fill="url(#kiaKwFill)" />
            <path d="M 0 38 L 40 ${38 - T * 0.25} L 120 ${38 - T * 0.32} L 200 ${38 - T * 0.34} L 280 ${38 - T * 0.32}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
          `}
        </svg>
      </section>

      <!-- Weekly / Monthly / YTD Ledger -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge sky">${C} SESSION${C === 1 ? "" : "S"} / MO</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val">${f.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${$.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${m.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${_.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val">${b.toFixed(0)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${S.toFixed(2)}</div>
          </div>
        </div>
      </section>

      <!-- Auto-Calibrated Efficiency & Utility Rate -->
      <div class="kia-grid-3">
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">DRIVING EFF.</div>
          <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
            ${N > 0 ? N.toFixed(2) : "—"}
          </div>
          <div class="kia-tile-sub">${e.distUnit}/kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">HOME RATE</div>
          <div class="kia-tile-val">${e.currency}${D.toFixed(3)}</div>
          <div class="kia-tile-sub">per kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">AC EFFICIENCY</div>
          <div class="kia-tile-val">${Math.round(M * 100)}%</div>
          <div class="kia-tile-sub">Wall → Pack</div>
        </div>
      </div>
    </div>
  `;
}
function Ni(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), s = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), n = Fe(s), o = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), c = Math.round(e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)), p = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), l = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), d = Fe(Qe(s, -o));
  return h`
    <div class="kia-studio">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">SMART DEPARTURE PLANNER</span>
          <span class="kia-badge ${i ? "emerald" : ""}">${i ? "ARMED" : "OFF"}</span>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            @click=${() => {
    u(a, "medium"), e.setEntityValue("switch", "departure_planner", !i, `input_boolean.${t}_departure_enabled`);
  }}
          >
            <ha-icon icon=${i ? "mdi:check-circle-outline" : "mdi:clock-outline"} style="--mdc-icon-size:15px"></ha-icon>
            ${i ? "Planner Enabled" : "Enable Planner"}
          </button>

          <button
            class="kia-btn kia-pill-btn ${r ? "active-sky" : ""}"
            @click=${() => {
    u(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !r, `input_boolean.${t}_departure_weekdays`);
  }}
          >
            <ha-icon icon="mdi:calendar-week" style="--mdc-icon-size:15px"></ha-icon>
            ${r ? "Weekdays Only" : "Every Day"}
          </button>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">READY BY</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("time", "departure_ready_by", Qe(s, -15), `input_datetime.${t}_ready_by`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${n}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("time", "departure_ready_by", Qe(s, 15), `input_datetime.${t}_ready_by`);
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
    u(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.max(62, c - 1), `input_number.${t}_departure_temp`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${c}${e.tempUnit}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.min(82, c + 1), `input_number.${t}_departure_temp`);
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
    u(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, o - 5), `input_number.${t}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${o}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, o + 5), `input_number.${t}_departure_lead`);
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
    u(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.max(0, p - 5), `input_number.${t}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.min(60, p + 5), `input_number.${t}_departure_buffer`);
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
    u(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((l - 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${l.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    u(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((l + 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;padding:4px 0;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${d}</strong>
          (${c}${e.tempUnit}) · Charging finishes ${p}m before
          <strong style="color:var(--kia-accent-emerald)">${n}</strong>.
        </div>
      </section>
    </div>
  `;
}
function Mi(a, e) {
  var p, l;
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), r = (i == null ? void 0 : i.state) || "Offline", s = Number((p = i == null ? void 0 : i.attributes) == null ? void 0 : p.latitude), n = Number((l = i == null ? void 0 : i.attributes) == null ? void 0 : l.longitude), o = Number.isFinite(s) && Number.isFinite(n), c = o ? `https://maps.google.com/?q=${s},${n}` : "";
  return h`
    <div class="kia-studio">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">VEHICLE LOCATION &amp; QUICK FIND</span>
          <span class="kia-badge sky">${r.toUpperCase()}</span>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">ZONE</div>
            <div class="kia-tile-val">${r}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">GPS COORDINATES</div>
            <div class="kia-tile-val" style="font-size:12px;">
              ${o ? `${s.toFixed(4)}, ${n.toFixed(4)}` : "Unavailable"}
            </div>
          </div>
        </div>

        ${o ? h`
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                href=${c}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:map-search-outline" style="--mdc-icon-size:16px"></ha-icon>
                Open Directions in Maps
              </a>
            ` : y}

        <div class="kia-grid-3">
          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
    u(a, "medium"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    });
  }}
          >
            <ha-icon icon="mdi:car-light-alert" style="--mdc-icon-size:15px;color:var(--kia-accent-amber)"></ha-icon>
            Flash
          </button>

          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
    u(a, "medium"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_horn_and_lights`
    });
  }}
          >
            <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:15px;color:var(--kia-accent-orange)"></ha-icon>
            Horn
          </button>

          <button
            class="kia-btn kia-pill-btn active-sky"
            @click=${() => {
    u(a, "medium"), e.callCockpit("refresh_vehicle");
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
function Pi(a, e) {
  const t = e.prefix, i = e.themeMode, r = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), s = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), n = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), o = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), c = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), p = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), l = e.currency, d = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), w = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), f = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ];
  return h`
    <div class="kia-studio">
      <!-- Vehicle Model Pickers (4 equal buttons, model names only) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE MODEL</span>
          <span class="kia-badge sky">${e.vehicleName}</span>
        </div>
        <div class="kia-grid-4">
          ${f.map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${e.vehicleName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                @click=${() => {
      u(a, "medium"), e.callCockpit("apply_model_preset", { model: m.id });
    }}
              >
                ${m.label}
              </button>
            `
  )}
        </div>
      </section>

      <!-- Theme & Visual Overlays -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">APPEARANCE &amp; OVERLAYS</span>
          <span class="kia-badge">${i.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3">
          ${["Auto", "Light", "Dark"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${i === m ? "active-sky" : ""}"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "theme_mode", m, `input_select.${t}_theme_mode`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>

        <div class="kia-grid-3">
          ${["Wallbox", "Tether", "Beacon"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${r === m ? "active-emerald" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "charge_animation_style", m, `input_select.${t}_charge_anim_style`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>

        <div class="kia-grid-2">
          ${["Silhouette Pins", "Universal Pill"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${s === m ? "active-sky" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "closure_indicator_style", m, `input_select.${t}_closure_style`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>
      </section>

      <!-- Charge Port Calibration -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">CHARGE PORT CALIBRATION</span>
          <button
            class="kia-btn kia-badge ${o ? "amber" : ""}"
            @click=${() => {
    u(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !o, `input_boolean.${t}_calibrate_port`);
  }}
          >
            ${o ? "Crosshair ON" : "Crosshair OFF"}
          </button>
        </div>

        <div class="kia-grid-2">
          ${["Left", "Right"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${n === m ? "active-sky" : ""}"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "charge_port_side", m, `input_select.${t}_port_side`);
    }}
              >
                ${m} Side
              </button>
            `
  )}
        </div>

        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;">
            <span>Port X Offset</span>
            <span class="kia-num">${c.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.4"
            .value=${String(c)}
            @change=${(m) => {
    const b = Number(m.target.value);
    e.setEntityValue("number", "charge_port_x_offset", b, `input_number.${t}_port_x`);
  }}
          />
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;margin-top:4px;">
            <span>Port Y Offset</span>
            <span class="kia-num">${p.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.4"
            .value=${String(p)}
            @change=${(m) => {
    const b = Number(m.target.value);
    e.setEntityValue("number", "charge_port_y_offset", b, `input_number.${t}_port_y`);
  }}
          />
        </div>
      </section>

      <!-- Currency & Proactive Safety Alerts -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ALERTS &amp; CURRENCY</span>
          <button
            class="kia-btn kia-badge ${d ? "emerald" : ""}"
            @click=${() => {
    u(a, "light"), e.setEntityValue("switch", "alerts", !d, `input_boolean.${t}_notifications`);
  }}
          >
            ${d ? "Alerts ON" : "Alerts OFF"}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
          ${["$", "€", "£", "C$", "A$"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${l === m ? "active-sky" : ""}"
                @click=${() => {
      u(a, "light"), e.setEntityValue("select", "currency", m, `input_select.${t}_currency`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>

        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;">
            <span>Low 12V Warning Threshold</span>
            <span class="kia-num">${w}%</span>
          </div>
          <input
            type="range"
            min="30"
            max="80"
            step="5"
            .value=${String(w)}
            @change=${(m) => {
    const b = Number(m.target.value);
    e.setEntityValue("number", "low_12v_warning_threshold", b, `input_number.${t}_low_12v`);
  }}
          />
        </div>
      </section>
    </div>
  `;
}
var Ti = Object.defineProperty, zi = Object.getOwnPropertyDescriptor, it = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? zi(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Ti(e, t, r), r;
};
const Li = ["EV9", "EV6", "Niro EV", "EV3"], Ri = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let Ee = class extends ne {
  setConfig(a) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/local/ev9/hero.png",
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
    if (!this.config) return h``;
    const a = We(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/local/ev9/hero.png", r = this.config.theme_mode || "Auto", s = this.config.layout || "auto", n = this.config.view || "cockpit";
    return h`
      <form class="ed-form" @submit=${(o) => o.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${a.length > 0 ? h`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${a.map(
      (o) => h`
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
              ` : y}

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
              ${Li.map(
      (o) => h`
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
              .value=${n}
              @change=${(o) => this._update({ view: o.target.value })}
            >
              ${Ri.map(
      (o) => h`<option value=${o.value} ?selected=${n === o.value}>${o.label}</option>`
    )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${["Auto", "Light", "Dark"].map(
      (o) => h`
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
      (o) => h`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="layout"
                      value=${o.id}
                      .checked=${s === o.id}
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
Ee.styles = [
  Mt,
  Se`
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
it([
  Ie({ attribute: !1 })
], Ee.prototype, "hass", 2);
it([
  Ie({ attribute: !1 })
], Ee.prototype, "config", 2);
Ee = it([
  Nt("kia-ev-cockpit-editor")
], Ee);
var Di = Object.defineProperty, Ui = Object.getOwnPropertyDescriptor, at = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Ui(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Di(e, t, r), r;
};
let Ae = class extends ne {
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(a) {
    const e = We(a)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: (e == null ? void 0 : e.prefix) || "ev9",
      vehicle_name: (e == null ? void 0 : e.name) || "EV9",
      hero_image: (e == null ? void 0 : e.heroImage) || "/local/ev9/hero.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit"
    };
  }
  setConfig(a) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/local/ev9/hero.png",
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      ...a
    }, this._syncThemeAttr(this.config.theme_mode || "Auto");
  }
  getCardSize() {
    var a;
    return ((a = this.config) == null ? void 0 : a.view) === "cockpit" ? 7 : 5;
  }
  updated(a) {
    if (!this.hass || !this.config) return;
    const e = new _t(this.hass, this.config);
    this._syncThemeAttr(e.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return h``;
    const a = new _t(this.hass, this.config);
    switch (this.config.view || "cockpit") {
      case "climate":
        return Ci(this, a);
      case "charging":
        return Ei(this, a);
      case "diagnostics":
        return Si(this, a);
      case "analytics":
        return Oi(this, a);
      case "departure":
        return Ni(this, a);
      case "location":
        return Mi(this, a);
      case "config":
        return Pi(this, a);
      case "cockpit":
      default:
        return xi(this, a);
    }
  }
};
Ae.styles = [
  Mt,
  fi,
  wi,
  Ai
];
at([
  Ie({ attribute: !1 })
], Ae.prototype, "hass", 2);
at([
  Ie({ attribute: !1 })
], Ae.prototype, "config", 2);
Ae = at([
  Nt("kia-ev-cockpit-card")
], Ae);
const Fi = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class Hi extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = We(e == null ? void 0 : e.hass), r = t.vehicle_prefix ? {
      prefix: t.vehicle_prefix.trim().toLowerCase(),
      name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
      heroImage: t.hero_image || `/local/${t.vehicle_prefix.trim().toLowerCase()}/hero.png`
    } : i[0] || {
      prefix: "ev9",
      name: t.vehicle_name || "EV9",
      heroImage: t.hero_image || "/local/ev9/hero.png"
    }, s = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: r.prefix,
      vehicle_name: t.vehicle_name || r.name,
      hero_image: t.hero_image || r.heroImage,
      theme_mode: t.theme_mode || "Auto",
      layout: t.layout || "auto"
    }, n = t.vehicle_prefix ? [] : i.filter((c) => c.prefix !== r.prefix), o = [
      {
        title: s.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: !0,
        cards: [{ ...s, view: "cockpit" }]
      },
      ...n.map((c) => ({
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
            view: "cockpit"
          }
        ]
      })),
      ...Fi.map((c) => ({
        title: c.title,
        path: c.path,
        icon: c.icon,
        subview: !0,
        panel: !0,
        cards: [{ ...s, view: c.path }]
      }))
    ];
    return {
      title: `${s.vehicle_name} Cockpit`,
      views: o
    };
  }
}
class Vi extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = We(e == null ? void 0 : e.hass)[0], r = (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase();
    return {
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: r,
          vehicle_name: t.vehicle_name || (i == null ? void 0 : i.name) || "EV9",
          hero_image: t.hero_image || (i == null ? void 0 : i.heroImage) || `/local/${r}/hero.png`,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: t.view || "cockpit"
        }
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", Hi);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", Vi);
const He = window;
He.customCards = He.customCards || [];
He.customCards.some((a) => a.type === "kia-ev-cockpit-card") || He.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor & 7 native HA subviews.",
  preview: !0
});
export {
  Ae as KiaEvCockpitCard
};
