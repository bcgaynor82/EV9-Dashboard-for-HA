/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Pe = ge.ShadowRoot && (ge.ShadyCSS === void 0 || ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Me = Symbol(), je = /* @__PURE__ */ new WeakMap();
let at = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Me) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Pe && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = je.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && je.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const $t = (a) => new at(typeof a == "string" ? a : a + "", void 0, Me), ue = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, s, n) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[n + 1], a[0]);
  return new at(t, a, Me);
}, xt = (a, e) => {
  if (Pe) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = ge.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, a.appendChild(i);
  }
}, Be = Pe ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return $t(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: wt, defineProperty: Ct, getOwnPropertyDescriptor: Et, getOwnPropertyNames: At, getOwnPropertySymbols: St, getPrototypeOf: Ot } = Object, F = globalThis, Ge = F.trustedTypes, Nt = Ge ? Ge.emptyScript : "", Ee = F.reactiveElementPolyfillSupport, se = (a, e) => a, ke = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Nt : null;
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
} }, ze = (a, e) => !wt(a, e), Ke = { attribute: !0, type: String, converter: ke, reflect: !1, useDefault: !1, hasChanged: ze };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), F.litPropertyMetadata ?? (F.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Y = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ke) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Ct(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: n } = Et(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: s, set(r) {
      const o = s == null ? void 0 : s.call(this);
      n == null || n.call(this, r), this.requestUpdate(e, o, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ke;
  }
  static _$Ei() {
    if (this.hasOwnProperty(se("elementProperties"))) return;
    const e = Ot(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(se("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(se("properties"))) {
      const t = this.properties, i = [...At(t), ...St(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(Be(s));
    } else e !== void 0 && t.push(Be(e));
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
    return xt(e, this.constructor.elementStyles), e;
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
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const r = (((n = i.converter) == null ? void 0 : n.toAttribute) !== void 0 ? i.converter : ke).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var n, r;
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = i.getPropertyOptions(s), c = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((n = o.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? o.converter : ke;
      this._$Em = s;
      const p = c.fromAttribute(t, o.type);
      this[s] = p ?? ((r = this._$Ej) == null ? void 0 : r.get(s)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, n) {
    var r;
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (n = this[e]), i ?? (i = o.getPropertyOptions(e)), !((i.hasChanged ?? ze)(n, t) || i.useDefault && i.reflect && n === ((r = this._$Ej) == null ? void 0 : r.get(e)) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: n }, r) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), n !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, r] of s) {
        const { wrapped: o } = r, c = this[n];
        o !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, r, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (i = this._$EO) == null || i.forEach((s) => {
        var n;
        return (n = s.hostUpdate) == null ? void 0 : n.call(s);
      }), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((i) => {
      var s;
      return (s = i.hostUpdated) == null ? void 0 : s.call(i);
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
Y.elementStyles = [], Y.shadowRootOptions = { mode: "open" }, Y[se("elementProperties")] = /* @__PURE__ */ new Map(), Y[se("finalized")] = /* @__PURE__ */ new Map(), Ee == null || Ee({ ReactiveElement: Y }), (F.reactiveElementVersions ?? (F.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ne = globalThis, Ye = (a) => a, be = ne.trustedTypes, Xe = be ? be.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, st = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, nt = "?" + D, Pt = `<${nt}>`, B = document, re = () => B.createComment(""), oe = (a) => a === null || typeof a != "object" && typeof a != "function", Te = Array.isArray, Mt = (a) => Te(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", Ae = `[ 	
\f\r]`, ae = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, qe = /-->/g, Qe = />/g, H = RegExp(`>|${Ae}(?:([^\\s"'>=/]+)(${Ae}*=${Ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ze = /'/g, Je = /"/g, rt = /^(?:script|style|textarea|title)$/i, ot = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), h = ot(1), X = ot(2), Z = Symbol.for("lit-noChange"), b = Symbol.for("lit-nothing"), et = /* @__PURE__ */ new WeakMap(), W = B.createTreeWalker(B, 129);
function ct(a, e) {
  if (!Te(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Xe !== void 0 ? Xe.createHTML(e) : e;
}
const zt = (a, e) => {
  const t = a.length - 1, i = [];
  let s, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ae;
  for (let o = 0; o < t; o++) {
    const c = a[o];
    let p, d, u = -1, g = 0;
    for (; g < c.length && (r.lastIndex = g, d = r.exec(c), d !== null); ) g = r.lastIndex, r === ae ? d[1] === "!--" ? r = qe : d[1] !== void 0 ? r = Qe : d[2] !== void 0 ? (rt.test(d[2]) && (s = RegExp("</" + d[2], "g")), r = H) : d[3] !== void 0 && (r = H) : r === H ? d[0] === ">" ? (r = s ?? ae, u = -1) : d[1] === void 0 ? u = -2 : (u = r.lastIndex - d[2].length, p = d[1], r = d[3] === void 0 ? H : d[3] === '"' ? Je : Ze) : r === Je || r === Ze ? r = H : r === qe || r === Qe ? r = ae : (r = H, s = void 0);
    const _ = r === H && a[o + 1].startsWith("/>") ? " " : "";
    n += r === ae ? c + Pt : u >= 0 ? (i.push(p), c.slice(0, u) + st + c.slice(u) + D + _) : c + D + (u === -2 ? o : _);
  }
  return [ct(a, n + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ce {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const o = e.length - 1, c = this.parts, [p, d] = zt(e, t);
    if (this.el = ce.createElement(p, i), W.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = W.nextNode()) !== null && c.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(st)) {
          const g = d[r++], _ = s.getAttribute(u).split(D), m = /([.?@])?(.*)/.exec(g);
          c.push({ type: 1, index: n, name: m[2], strings: _, ctor: m[1] === "." ? Rt : m[1] === "?" ? Lt : m[1] === "@" ? Ut : fe }), s.removeAttribute(u);
        } else u.startsWith(D) && (c.push({ type: 6, index: n }), s.removeAttribute(u));
        if (rt.test(s.tagName)) {
          const u = s.textContent.split(D), g = u.length - 1;
          if (g > 0) {
            s.textContent = be ? be.emptyScript : "";
            for (let _ = 0; _ < g; _++) s.append(u[_], re()), W.nextNode(), c.push({ type: 2, index: ++n });
            s.append(u[g], re());
          }
        }
      } else if (s.nodeType === 8) if (s.data === nt) c.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(D, u + 1)) !== -1; ) c.push({ type: 7, index: n }), u += D.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const i = B.createElement("template");
    return i.innerHTML = e, i;
  }
}
function J(a, e, t = a, i) {
  var r, o;
  if (e === Z) return e;
  let s = i !== void 0 ? (r = t._$Co) == null ? void 0 : r[i] : t._$Cl;
  const n = oe(e) ? void 0 : e._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== n && ((o = s == null ? void 0 : s._$AO) == null || o.call(s, !1), n === void 0 ? s = void 0 : (s = new n(a), s._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = s : t._$Cl = s), s !== void 0 && (e = J(a, s._$AS(a, e.values), s, i)), e;
}
class Tt {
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
    const { el: { content: t }, parts: i } = this._$AD, s = ((e == null ? void 0 : e.creationScope) ?? B).importNode(t, !0);
    W.currentNode = s;
    let n = W.nextNode(), r = 0, o = 0, c = i[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let p;
        c.type === 2 ? p = new me(n, n.nextSibling, this, e) : c.type === 1 ? p = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (p = new Dt(n, this, e)), this._$AV.push(p), c = i[++o];
      }
      r !== (c == null ? void 0 : c.index) && (n = W.nextNode(), r++);
    }
    return W.currentNode = B, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class me {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = b, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    e = J(this, e, t), oe(e) ? e === b || e == null || e === "" ? (this._$AH !== b && this._$AR(), this._$AH = b) : e !== this._$AH && e !== Z && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Mt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== b && oe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(B.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ce.createElement(ct(i.h, i.h[0]), this.options)), i);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === s) this._$AH.p(t);
    else {
      const r = new Tt(s, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = et.get(e.strings);
    return t === void 0 && et.set(e.strings, t = new ce(e)), t;
  }
  k(e) {
    Te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const n of e) s === t.length ? t.push(i = new me(this.O(re()), this.O(re()), this, this.options)) : i = t[s], i._$AI(n), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const s = Ye(e).nextSibling;
      Ye(e).remove(), e = s;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class fe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, n) {
    this.type = 1, this._$AH = b, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = b;
  }
  _$AI(e, t = this, i, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) e = J(this, e, t, 0), r = !oe(e) || e !== this._$AH && e !== Z, r && (this._$AH = e);
    else {
      const o = e;
      let c, p;
      for (e = n[0], c = 0; c < n.length - 1; c++) p = J(this, o[i + c], t, c), p === Z && (p = this._$AH[c]), r || (r = !oe(p) || p !== this._$AH[c]), p === b ? e = b : e !== b && (e += (p ?? "") + n[c + 1]), this._$AH[c] = p;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === b ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Rt extends fe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === b ? void 0 : e;
  }
}
class Lt extends fe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== b);
  }
}
class Ut extends fe {
  constructor(e, t, i, s, n) {
    super(e, t, i, s, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = J(this, e, t, 0) ?? b) === Z) return;
    const i = this._$AH, s = e === b && i !== b || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, n = e !== b && (i === b || s);
    s && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Dt {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    J(this, e);
  }
}
const Se = ne.litHtmlPolyfillSupport;
Se == null || Se(ce, me), (ne.litHtmlVersions ?? (ne.litHtmlVersions = [])).push("3.3.3");
const Ft = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const n = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = s = new me(e.insertBefore(re(), n), n, void 0, t ?? {});
  }
  return s._$AI(a), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const j = globalThis;
class Q extends Y {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ft(t, this.renderRoot, this.renderOptions);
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
    return Z;
  }
}
var it;
Q._$litElement$ = !0, Q.finalized = !0, (it = j.litElementHydrateSupport) == null || it.call(j, { LitElement: Q });
const Oe = j.litElementPolyfillSupport;
Oe == null || Oe({ LitElement: Q });
(j.litElementVersions ?? (j.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lt = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = { attribute: !0, type: String, converter: ke, reflect: !1, hasChanged: ze }, It = (a = Vt, e, t) => {
  const { kind: i, metadata: s } = t;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), n.set(t.name, a), i === "accessor") {
    const { name: r } = t;
    return { set(o) {
      const c = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(r, c, a, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(r, void 0, a, o), o;
    } };
  }
  if (i === "setter") {
    const { name: r } = t;
    return function(o) {
      const c = this[r];
      e.call(this, o), this.requestUpdate(r, c, a, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ye(a) {
  return (e, t) => typeof t == "object" ? It(a, e, t) : ((i, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, i), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(a, e, t);
}
const dt = ue`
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
      max-width: 1180px;
      margin: 0 auto;
      color: var(--kia-text-primary);
    }

    .kia-studio {
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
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
function $e(a) {
  if (!(a != null && a.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [i, s] of Object.entries(a.states))
    if (s && i.startsWith("binary_sensor.kia_") && i.endsWith("_cockpit_hybrid_comfort_available")) {
      const n = s.attributes || {}, r = String(n.kia_prefix || "").trim().toLowerCase();
      r && e.set(r, {
        prefix: r,
        name: String(n.vehicle_name || r.toUpperCase()),
        heroImage: String(n.hero_image || `/local/${r}/hero.png`)
      });
    }
  const t = /^sensor\.([a-z0-9_]+)_ev_battery_level$/;
  for (const i of Object.keys(a.states)) {
    const s = t.exec(i);
    if (s) {
      const n = s[1];
      e.has(n) || e.set(n, {
        prefix: n,
        name: n.toUpperCase().replace(/_/g, " "),
        heroImage: `/local/${n}/hero.png`
      });
    }
  }
  return Array.from(e.values());
}
function l(a, e = "light") {
  a.dispatchEvent(
    new CustomEvent("haptic", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function A(a) {
  const i = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== i && (window.history.pushState(null, "", i), window.dispatchEvent(new Event("location-changed")));
}
function q(a, e, t, i = "light") {
  let s, n = !1, r = !1, o = 0, c = 0;
  const p = () => {
    s !== void 0 && (window.clearTimeout(s), s = void 0);
  };
  return {
    onPointerDown: (d) => {
      d.button !== 0 && d.pointerType === "mouse" || (n = !1, r = !1, o = d.clientX, c = d.clientY, p(), t && (s = window.setTimeout(() => {
        r || (n = !0, l(a, "medium"), t());
      }, 480)));
    },
    onPointerMove: (d) => {
      Math.hypot(d.clientX - o, d.clientY - c) > 12 && (r = !0, p());
    },
    onPointerUp: () => {
      p(), !n && !r && (l(a, i), e());
    },
    onPointerCancel: () => {
      p(), r = !0;
    },
    onContextMenu: (d) => {
      t && d.preventDefault();
    }
  };
}
class tt {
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
    const s = `${e}:${t}`;
    if (this.entityCache.has(s)) return this.entityCache.get(s);
    const n = `${e}.${this.deviceSlug}_${t}`;
    if (this.hass.states[n])
      return this.entityCache.set(s, n), n;
    const r = `${e}.kia_`, o = `_cockpit_${t}`;
    for (const c of Object.keys(this.hass.states))
      if (c.startsWith(r) && c.endsWith(o))
        return this.entityCache.set(s, c), c;
    return i && this.hass.states[i] ? (this.entityCache.set(s, i), i) : (this.entityCache.set(s, null), null);
  }
  cockpitStr(e, t, i, s) {
    const n = this.cockpitEntity(e, t, s);
    return n ? this.str(n, i) : i;
  }
  cockpitNum(e, t, i, s) {
    const n = this.cockpitEntity(e, t, s);
    return n ? this.num(n, i) : i;
  }
  cockpitOn(e, t, i) {
    const s = this.cockpitEntity(e, t, i);
    return s ? this.isOn(s) : !1;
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
    const e = this.isFahrenheit, t = e ? 62 : 17, i = e ? 82 : 27, s = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(s) && s >= t && s <= i) return Math.round(s);
    const n = this.raw(`climate.${this.prefix}_climate_control`), r = Number((o = n == null ? void 0 : n.attributes) == null ? void 0 : o.temperature);
    return Number.isFinite(r) && r >= t && r <= i ? Math.round(r) : e ? 72 : 22;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var i, s;
    const e = (s = (i = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : i.attributes) == null ? void 0 : s.current_temperature;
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
  async setEntityValue(e, t, i, s) {
    const n = this.cockpitEntity(e, t, s);
    if (!n) return;
    const r = n.split(".")[0];
    r === "switch" || r === "input_boolean" ? await this.hass.callService(r, i ? "turn_on" : "turn_off", { entity_id: n }) : r === "select" || r === "input_select" ? await this.hass.callService(r, "select_option", { entity_id: n, option: String(i) }) : r === "number" || r === "input_number" ? await this.hass.callService(r, "set_value", { entity_id: n, value: Number(i) }) : r === "time" ? await this.hass.callService("time", "set_value", { entity_id: n, time: String(i) }) : r === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: n, time: String(i) });
  }
}
function pt(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function le(a, e = "07:30") {
  return !a || a.length < 5 ? e : a.slice(0, 5);
}
function Ne(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, s = Number(t[1]) || 0, n = (i * 60 + s + e + 1440) % 1440;
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}:00`;
}
const Ht = ue`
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

    /* ── Hero Showcase Card ── */
    .hero-card {
      position: relative;
      background: var(--kia-surface-hero);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: var(--kia-radius-lg);
      padding: 14px 16px 15px;
      overflow: hidden;
    }

    .hero-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 3;
    }

    .hero-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .hero-title {
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.05em;
      color: var(--kia-text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .hero-chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .hero-stage {
      position: relative;
      width: 100%;
      max-width: 390px;
      aspect-ratio: 16 / 9;
      margin: 6px auto 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-halo {
      position: absolute;
      inset: 10% 12% 14%;
      border-radius: 50%;
      filter: blur(30px);
      opacity: 0.38;
      pointer-events: none;
      transition: background 400ms ease;
    }

    .hero-img {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 16px 18px light-dark(rgba(17, 24, 39, 0.28), rgba(0, 0, 0, 0.88)));
      pointer-events: none;
      user-select: none;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
    }

    .closure-pin {
      position: absolute;
      transform: translate(-50%, -50%);
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 8.5px;
      font-weight: 900;
      padding: 2.5px 6px;
      border-radius: 999px;
      color: #ffffff;
      background: var(--kia-accent-danger);
      box-shadow: 0 3px 10px rgba(220, 38, 38, 0.45);
      letter-spacing: 0.04em;
    }

    .closure-pill-bar {
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      color: #ffffff;
      background: var(--kia-accent-danger);
      box-shadow: 0 4px 14px rgba(220, 38, 38, 0.42);
      white-space: nowrap;
    }

    .pending-banner {
      position: absolute;
      top: 4px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 800;
      color: var(--kia-accent-sky);
      background: light-dark(rgba(255, 255, 255, 0.92), rgba(7, 12, 20, 0.88));
      border: 1px solid color-mix(in srgb, var(--kia-accent-sky) 45%, transparent);
      animation: kia-shimmer 1.4s ease-in-out infinite;
      white-space: nowrap;
    }

    .crosshair-dot {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid var(--kia-accent-amber);
      background: color-mix(in srgb, var(--kia-accent-amber) 24%, transparent);
    }

    .hero-metrics {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      margin-top: 4px;
    }

    .hero-range {
      font-size: 36px;
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
    }

    .hero-range-unit {
      font-size: 13px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      margin-left: 3px;
    }

    .hero-soc {
      font-size: 24px;
      font-weight: 900;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }

    .soc-bar-wrap {
      position: relative;
      height: 8px;
      border-radius: 999px;
      background: light-dark(rgba(17, 24, 39, 0.09), rgba(255, 255, 255, 0.10));
      margin-top: 9px;
      overflow: visible;
    }

    .soc-bar-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 350ms ease;
    }

    .soc-cap-tick {
      position: absolute;
      top: -3px;
      width: 2.5px;
      height: 14px;
      border-radius: 2px;
      background: var(--kia-text-primary);
      opacity: 0.72;
      transform: translateX(-50%);
    }

    .hero-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 7px;
      font-size: 10.5px;
      font-weight: 700;
      color: var(--kia-text-secondary);
      font-variant-numeric: tabular-nums;
    }

    /* ── Calm Dock Quick Controls ── */
    .dock-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }

    .dock-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 68px;
      border-radius: 18px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      padding: 6px 4px;
    }

    .dock-btn.on-emerald {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-emerald) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-orange {
      border-color: color-mix(in srgb, var(--kia-accent-orange) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-orange) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-sky {
      border-color: color-mix(in srgb, var(--kia-accent-sky) 48%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-sky) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-btn.on-amber {
      border-color: color-mix(in srgb, var(--kia-accent-amber) 50%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--kia-accent-amber) 14%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 100%
      );
    }

    .dock-lbl {
      font-size: 10.5px;
      font-weight: 800;
      color: var(--kia-text-primary);
      white-space: nowrap;
    }

    /* ── 2x2 Bento Grid ── */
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
      min-height: 152px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      border-radius: 22px;
      padding: 13px;
      overflow: hidden;
    }

    .bento-card.warm {
      border-color: color-mix(in srgb, var(--kia-accent-orange) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-orange) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-card.cool {
      border-color: color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-sky) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-card.live-charge {
      border-color: color-mix(in srgb, var(--kia-accent-emerald) 44%, transparent);
      background: linear-gradient(
        155deg,
        color-mix(in srgb, var(--kia-accent-emerald) 15%, var(--kia-card-top)) 0%,
        var(--kia-card-bot) 85%
      );
    }

    .bento-top-btn {
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 100%;
      text-align: left;
      align-items: stretch;
    }

    .bento-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      width: 100%;
    }

    .bento-icon-box {
      width: 34px;
      height: 34px;
      border-radius: 11px;
      background: var(--kia-inset);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .bento-title {
      font-size: 14.5px;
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

    .bento-stat-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 12px;
      background: var(--kia-inset);
      font-variant-numeric: tabular-nums;
    }

    /* ── Vitals Strip ── */
    .vitals-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 7px;
    }

    .vital-pill {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 9px 6px;
      border-radius: 15px;
      background: var(--kia-surface-card);
      border: 1px solid var(--kia-border);
      box-shadow: var(--kia-shadow-card);
      min-width: 0;
    }

    .vital-cap {
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .vital-val {
      font-size: 13px;
      font-weight: 900;
      color: var(--kia-text-primary);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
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
  }

  @layer responsive {
    @container (min-width: 720px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
      }
      .bento-card {
        min-height: 148px;
      }
    }

    @container (min-width: 1060px) {
      .cockpit-grid:not([data-layout="compact"]) {
        grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr) minmax(0, 0.86fr);
        align-items: start;
        gap: 12px;
      }
      .cockpit-grid:not([data-layout="compact"]) .wide-rail {
        display: flex;
      }
    }

    .cockpit-grid[data-layout="wide"] .wide-rail {
      display: flex;
    }
  }
`;
function Wt(a, e, t, i, s) {
  const n = s ? "#22c55e" : "#38bdf8", r = i === "Right" ? 96 : 4, o = i === "Right" ? Math.min(92, e + 18) : Math.max(8, e - 18);
  if (a === "Beacon")
    return X`
      <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
        <circle cx="${e}" cy="${t * 0.56}" r="3.4" fill="${n}" opacity="0.92"></circle>
        <circle
          cx="${e}"
          cy="${t * 0.56}"
          r="6.2"
          fill="none"
          stroke="${n}"
          stroke-width="1.2"
          style="transform-origin:${e}px ${t * 0.56}px;animation:kia-pulse-ring 1.8s ease-out infinite;"
        ></circle>
      </svg>
    `;
  const c = a === "Wallbox" ? 12 : 48, p = t * 0.56;
  return X`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      ${a === "Wallbox" ? X`<rect x="${i === "Right" ? 91 : 2}" y="6" width="7" height="12" rx="2" fill="rgba(15,23,42,0.75)" stroke="${n}" stroke-width="0.9"></rect>` : b}
      <path
        d="M ${r} ${c} Q ${o} ${(c + p) / 2 + 8} ${e} ${p}"
        fill="none"
        stroke="${n}"
        stroke-width="1.6"
        stroke-opacity="0.35"
        stroke-linecap="round"
      ></path>
      ${s ? X`
              <path
                d="M ${r} ${c} Q ${o} ${(c + p) / 2 + 8} ${e} ${p}"
                fill="none"
                stroke="${n}"
                stroke-width="1.8"
                stroke-dasharray="4 6"
                stroke-linecap="round"
                style="animation:kia-dash-flow 1.1s linear infinite;"
              ></path>
            ` : b}
      <circle cx="${e}" cy="${p}" r="2.6" fill="${n}"></circle>
    </svg>
  `;
}
function jt(a) {
  const e = a ? "#fb923c" : "#38bdf8";
  return X`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      <path d="M 34 22 Q 44 16 54 22 T 72 22" fill="none" stroke="${e}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.7" style="animation:kia-dash-flow 1.5s linear infinite;"></path>
      <path d="M 30 29 Q 42 23 54 29 T 74 29" fill="none" stroke="${e}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.55" style="animation:kia-dash-flow 1.9s linear infinite;"></path>
    </svg>
  `;
}
function Bt(a, e) {
  var He, We;
  const t = e.prefix, i = e.num(`sensor.${t}_ev_battery_level`), s = Number.isFinite(i), n = s ? Math.max(0, Math.min(100, Math.round(i))) : 0, r = e.num(`sensor.${t}_ev_range`), o = Number.isFinite(r) ? String(Math.round(r)) : "—", c = e.str(`device_tracker.${t}_location`, "Offline"), p = pt(e.str(`sensor.${t}_last_updated_at`)), d = e.charging, u = e.pluggedIn, g = e.hvacOn, _ = e.locked, m = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), y = e.pendingAction, f = e.targetTemp, k = e.currentCabinTemp, $ = g ? Number.isFinite(k) ? f >= k + 0.5 : f >= (e.isFahrenheit ? 72 : 22) : !1, S = e.num(`sensor.${t}_ev_charging_power`, 0), O = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), P = d ? Math.max(S, O) : O > 0.5 ? O : 0, E = d && S > 25, V = e.num(`number.${t}_ac_charging_limit`, 80), x = e.num(`number.${t}_dc_charging_limit`, 80), w = E ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, v = Math.round(E ? x : V), N = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), T = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), L = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), M = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), G = String(
    (M ? (We = (He = e.raw(M)) == null ? void 0 : He.attributes) == null ? void 0 : We.source : void 0) || e.str(`input_text.${t}_last_session_source`, "Vehicle")
  ), I = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), K = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), U = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), ut = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), mt = le(
    e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`)
  ), vt = Math.round(
    e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)
  ), ht = e.config.hero_image || "/local/ev9/hero.png", gt = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), Ue = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), De = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), Fe = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), kt = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), bt = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), R = [
    { lbl: "FL", open: e.isOn(`binary_sensor.${t}_front_left_door`), x: 42, y: 40 },
    { lbl: "FR", open: e.isOn(`binary_sensor.${t}_front_right_door`), x: 58, y: 40 },
    { lbl: "RL", open: e.isOn(`binary_sensor.${t}_back_left_door`), x: 36, y: 58 },
    { lbl: "RR", open: e.isOn(`binary_sensor.${t}_back_right_door`), x: 64, y: 58 },
    { lbl: "HOOD", open: e.isOn(`binary_sensor.${t}_hood`), x: 74, y: 34 },
    { lbl: "TRUNK", open: e.isOn(`binary_sensor.${t}_trunk`), x: 22, y: 42 },
    { lbl: "ROOF", open: e.isOn(`binary_sensor.${t}_sunroof`), x: 50, y: 26 }
  ].filter((C) => C.open), _t = (C) => {
    const he = e.str(C, "Off");
    return he !== "Off" && he !== "";
  }, xe = e.hybridAvailable ? [
    `select.${t}_seat_driver_with_climate`,
    `select.${t}_seat_passenger_with_climate`,
    `select.${t}_seat_left_rear_with_climate`,
    `select.${t}_seat_right_rear_with_climate`,
    `select.${t}_steering_wheel_heat_with_climate`
  ].filter(_t).length + (e.isOn(`switch.${t}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${t}_rear_defrost_with_climate`) ? 1 : 0) : 0, ve = e.num(`sensor.${t}_car_battery_level`), Ve = e.num(`sensor.${t}_odometer`), we = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${t}_efficiency`), ft = d ? "radial-gradient(circle, rgba(34,197,94,0.85), transparent 72%)" : g ? $ ? "radial-gradient(circle, rgba(251,146,60,0.85), transparent 72%)" : "radial-gradient(circle, rgba(56,189,248,0.85), transparent 72%)" : "radial-gradient(circle, rgba(56,189,248,0.45), transparent 72%)", Ce = d || n >= 50 ? "var(--kia-accent-emerald)" : n >= 25 ? "var(--kia-accent-amber)" : "var(--kia-accent-danger)", ee = q(
    a,
    () => {
      if (_) {
        if (!window.confirm(`Unlock ${e.vehicleName} doors?`)) return;
        e.callCockpit("safe_action", {
          target_action: "lock.unlock",
          target_entity: `lock.${t}_door_lock`
        });
      } else
        e.callCockpit("safe_action", {
          target_action: "lock.lock",
          target_entity: `lock.${t}_door_lock`
        });
    },
    () => A("diagnostics"),
    "medium"
  ), z = q(
    a,
    () => void e.callCockpit(g ? "hybrid_climate_stop" : "hybrid_climate_start"),
    () => A("climate")
  ), te = q(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: d ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    }),
    () => A("charging")
  ), ie = q(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => A("climate")
  ), Ie = (C) => {
    l(a, "light");
    const he = Math.max(50, Math.min(100, v + C));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: w,
      action_data: { value: he }
    });
  }, yt = g ? Number.isFinite(k) ? `${Math.round(k)}${e.tempUnit} → ${f}${e.tempUnit}` : $ ? "Warming cabin" : "Cooling cabin" : xe > 0 ? `${xe} preset${xe === 1 ? "" : "s"} armed` : "Tap to precondition";
  return h`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"}>
        <!-- Left Column: Hero Showcase + Calm Dock -->
        <div class="cockpit-col">
          <section class="hero-card" part="hero">
            <div class="hero-top">
              <div class="hero-title-wrap">
                <span class="hero-title">${e.vehicleName}</span>
                ${_ ? h`<span class="kia-badge emerald"><ha-icon icon="mdi:lock" style="--mdc-icon-size:11px"></ha-icon>Secured</span>` : h`<span class="kia-badge amber"><ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:11px"></ha-icon>Unlocked</span>`}
              </div>
              <div class="hero-chips">
                <button
                  class="kia-btn kia-badge sky"
                  @click=${() => {
    l(a, "light"), A("location");
  }}
                >
                  <ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size:12px"></ha-icon>
                  ${c}
                </button>
                <button
                  class="kia-btn kia-badge"
                  title="Force refresh telemetry"
                  @click=${() => {
    l(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  <ha-icon icon="mdi:refresh" style="--mdc-icon-size:12px"></ha-icon>
                  ${p}
                </button>
              </div>
            </div>

            <div class="hero-stage">
              <div class="hero-halo" style="background:${ft}"></div>
              ${y ? h`
                    <div class="pending-banner">
                      <ha-icon icon="mdi:cloud-sync-outline" style="--mdc-icon-size:13px"></ha-icon>
                      ${y}
                    </div>
                  ` : b}
              <img class="hero-img" src=${ht} alt=${e.vehicleName} />
              ${g ? jt($) : b}
              ${u || d ? Wt(gt, De, Fe, kt, d) : b}
              ${bt ? h`<div class="crosshair-dot" style="left:${De}%;top:${Fe}%;"></div>` : b}
              ${R.length > 0 && Ue === "Silhouette Pins" ? R.map(
    (C) => h`<span class="closure-pin" style="left:${C.x}%;top:${C.y}%;">${C.lbl}</span>`
  ) : b}
              ${R.length > 0 && Ue !== "Silhouette Pins" ? h`
                    <div class="closure-pill-bar">
                      <ha-icon icon="mdi:car-door-lock-open" style="--mdc-icon-size:13px"></ha-icon>
                      Open: ${R.map((C) => C.lbl).join(", ")}
                    </div>
                  ` : b}
            </div>

            <div class="hero-metrics">
              <div>
                <span class="hero-range">${o}</span>
                <span class="hero-range-unit">${e.distUnit}</span>
              </div>
              <span class="hero-soc" style="color:${Ce}">${s ? `${n}%` : "—"}</span>
            </div>

            <div class="soc-bar-wrap">
              <div
                class="soc-bar-fill"
                style="width:${n}%;background:linear-gradient(90deg, ${Ce}, color-mix(in srgb, ${Ce} 78%, #ffffff));"
              ></div>
              <div class="soc-cap-tick" style="left:${v}%;" title="Charge limit ${v}%"></div>
            </div>

            <div class="hero-foot">
              <span>
                ${d ? h`<strong style="color:var(--kia-accent-emerald)">Charging · ${P.toFixed(1)} kW</strong>` : u ? "Plugged In · Standby" : "Ready to Drive"}
              </span>
              <span>${E ? "DC" : "AC"} Cap ${v}%</span>
            </div>
          </section>

          <!-- Calm Dock Quick Controls -->
          <div class="dock-grid" part="dock">
            <button
              class="kia-btn dock-btn ${_ ? "on-emerald" : "on-amber"}"
              @pointerdown=${ee.onPointerDown}
              @pointermove=${ee.onPointerMove}
              @pointerup=${ee.onPointerUp}
              @pointercancel=${ee.onPointerCancel}
              @contextmenu=${ee.onContextMenu}
            >
              <ha-icon
                icon=${_ ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${_ ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span class="dock-lbl">${_ ? "Locked" : "Unlocked"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${g ? $ ? "on-orange" : "on-sky" : ""}"
              @pointerdown=${z.onPointerDown}
              @pointermove=${z.onPointerMove}
              @pointerup=${z.onPointerUp}
              @pointercancel=${z.onPointerCancel}
              @contextmenu=${z.onContextMenu}
            >
              <ha-icon
                icon=${g ? $ ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                style="--mdc-icon-size:21px;color:${g ? $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${g ? $ ? "Heating" : "Cooling" : "Climate"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${d ? "on-emerald" : u ? "on-sky" : ""}"
              @pointerdown=${te.onPointerDown}
              @pointermove=${te.onPointerMove}
              @pointerup=${te.onPointerUp}
              @pointercancel=${te.onPointerCancel}
              @contextmenu=${te.onContextMenu}
            >
              <ha-icon
                icon=${d ? "mdi:lightning-bolt" : u ? "mdi:ev-plug-type1" : "mdi:battery-charging"}
                style="--mdc-icon-size:21px;color:${d ? "var(--kia-accent-emerald)" : u ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${d ? "Charging" : u ? "Plugged" : "Charge"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${m ? "on-orange" : ""}"
              @pointerdown=${ie.onPointerDown}
              @pointermove=${ie.onPointerMove}
              @pointerup=${ie.onPointerUp}
              @pointercancel=${ie.onPointerCancel}
              @contextmenu=${ie.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${m ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${m ? "Defrosting" : "Defrost"}</span>
            </button>
          </div>
        </div>

        <!-- Right Column: 2x2 Bento Grid + Vitals Strip -->
        <div class="cockpit-col">
          <div class="bento-grid">
            <!-- 1. Climate Bento (static icon + staged target temp stepper) -->
            <div class="bento-card ${g ? $ ? "warm" : "cool" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${z.onPointerDown}
                @pointermove=${z.onPointerMove}
                @pointerup=${z.onPointerUp}
                @pointercancel=${z.onPointerCancel}
                @contextmenu=${z.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${g ? $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon=${g ? $ ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${g ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${g ? $ ? "orange" : "sky" : ""}">
                    ${g ? $ ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div class="bento-sub">${yt}</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${() => {
    l(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
    l(a, "light"), A("climate");
  }}
                >
                  ${f}${e.tempUnit}
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${() => {
    l(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Charging Bento -->
            <div class="bento-card ${d ? "live-charge" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @click=${() => {
    l(a, "light"), A("charging");
  }}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${d ? "var(--kia-accent-emerald)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${d ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${d ? "emerald" : u ? "sky" : ""}">
                    ${d ? `${P.toFixed(1)} kW` : u ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub">${E ? "DC Fast Cap" : "AC Home Cap"} · Tap for TOU</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${() => Ie(-10)}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
    l(a, "light"), A("charging");
  }}
                >
                  ${v}%
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${() => Ie(10)}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Session & Ledger Bento -->
            <button
              class="kia-btn bento-card"
              style="text-align:left;align-items:stretch;"
              @click=${() => {
    l(a, "light"), A("analytics");
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div class="bento-icon-box">
                    <ha-icon icon="mdi:chart-areaspline" style="--mdc-icon-size:19px;color:var(--kia-accent-sky)"></ha-icon>
                  </div>
                  <span class="kia-badge sky">${G.toUpperCase()}</span>
                </div>
                <div>
                  <div class="bento-title">${N.toFixed(1)} kWh</div>
                  <div class="bento-sub">
                    ${e.currency}${T.toFixed(2)} · +${Math.round(L)} ${e.distUnit}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Month</span>
                <span style="font-size:11px;font-weight:900;color:var(--kia-text-primary)">
                  ${I.toFixed(0)} kWh · ${e.currency}${K.toFixed(2)}
                </span>
              </div>
            </button>

            <!-- 4. Departure Planner Bento -->
            <button
              class="kia-btn bento-card"
              style="text-align:left;align-items:stretch;"
              @click=${() => {
    l(a, "light"), A("departure");
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${U ? "color-mix(in srgb, var(--kia-accent-sky) 16%, transparent)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon="mdi:clock-outline"
                      style="--mdc-icon-size:19px;color:${U ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${U ? "emerald" : ""}">${U ? "ARMED" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub">
                    ${U ? `${ut ? "Weekdays" : "Daily"} · ${vt}${e.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Ready By</span>
                <span style="font-size:12px;font-weight:900;color:var(--kia-text-primary)">${mt}</span>
              </div>
            </button>
          </div>

          <!-- Vitals & Quick Subview Navigation Strip -->
          <div class="vitals-grid">
            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("diagnostics");
  }}
            >
              <span class="vital-cap">12V Aux</span>
              <span
                class="vital-val"
                style="color:${Number.isFinite(ve) && ve < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              >
                ${Number.isFinite(ve) ? `${Math.round(ve)}%` : "—"}
              </span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("diagnostics");
  }}
            >
              <span class="vital-cap">Odometer</span>
              <span class="vital-val">${Number.isFinite(Ve) ? Math.round(Ve).toLocaleString() : "—"}</span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("analytics");
  }}
            >
              <span class="vital-cap">Efficiency</span>
              <span class="vital-val">
                ${Number.isFinite(we) && we > 0 ? `${we.toFixed(1)}` : "—"}
              </span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("config");
  }}
            >
              <ha-icon icon="mdi:tune-variant" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
              <span class="vital-cap">Studio</span>
            </button>
          </div>
        </div>

        <!-- 3rd Column (Wide Desktop >=1060px or layout="wide"): Range Projections, Perimeter & Studio Rail -->
        <aside class="wide-rail">
          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">RANGE PROJECTIONS</span>
              <span class="kia-badge emerald">CAP ${v}%</span>
            </div>
            <div class="kia-grid-2">
              <div class="kia-tile">
                <div class="kia-tile-cap">AT ${v}% CAP</div>
                <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                  ${s && Number.isFinite(r) && i > 0 ? Math.round(Math.max(r, r * (100 / i)) * (v / 100)) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
              <div class="kia-tile">
                <div class="kia-tile-cap">FULL 100%</div>
                <div class="kia-tile-val">
                  ${s && Number.isFinite(r) && i > 0 ? Math.round(Math.max(r, r * (100 / i))) : "—"}
                  <span style="font-size:10px;color:var(--kia-text-muted)">${e.distUnit}</span>
                </div>
              </div>
            </div>
          </section>

          <section class="kia-card">
            <div class="kia-card-hdr">
              <span class="kia-eyebrow">SECURITY &amp; PERIMETER</span>
              <span class="kia-badge ${R.length > 0 ? "danger" : "emerald"}">
                ${R.length > 0 ? `${R.length} OPEN` : "ALL SECURED"}
              </span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">
              ${R.length > 0 ? `Open closures: ${R.map((C) => C.lbl).join(", ")}` : "Doors, hood, trunk, and roof closed."}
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
    (C) => h`
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:34px;font-size:10.5px;"
                    @click=${() => {
      l(a, "light"), A(C.v);
    }}
                  >
                    <ha-icon icon=${C.ic} style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"></ha-icon>
                    ${C.l}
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
const Gt = ue`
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
function Kt(a, e) {
  const t = e.prefix, i = e.hvacOn, s = e.targetTemp, n = e.currentCabinTemp, r = e.pendingAction, o = e.hybridAvailable, c = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), p = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], d = `select.${t}_steering_wheel_heat_with_climate`, u = e.str(d, "Off"), g = `switch.${t}_front_defrost_with_climate`, _ = `switch.${t}_rear_defrost_with_climate`, m = e.isOn(g), y = e.isOn(_), f = (x) => x !== "Off" && x !== "", k = p.filter((x) => f(e.str(x.sel, "Off"))).length + (f(u) ? 1 : 0) + (m ? 1 : 0) + (y ? 1 : 0), $ = q(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "winter" })
  ), S = q(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "summer" })
  ), O = i ? Number.isFinite(n) ? `HVAC Active · Cabin ${Math.round(n)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(n) ? `Standby · Cabin ${Math.round(n)}${e.tempUnit}` : "Target Setpoint", P = c ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : i ? { cls: "emerald", text: k > 0 ? `ACTIVE · ${k} ARMED` : "CLIMATE ACTIVE" } : k > 0 ? { cls: "orange", text: `${k} ARMED` } : { cls: "sky", text: "HYBRID READY" }, E = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), V = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
  return h`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${O}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
    l(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
        >
          <ha-icon icon="mdi:minus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
        <div class="temp-readout">
          ${s}<span style="font-size:13px;font-weight:800;color:var(--kia-text-secondary)">${e.tempUnit}</span>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Increase cabin temperature"
          @click=${() => {
    l(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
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
                <span class="kia-badge ${P.cls}">${P.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${c ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${$.onPointerDown}
                  @pointermove=${$.onPointerMove}
                  @pointerup=${$.onPointerUp}
                  @pointercancel=${$.onPointerCancel}
                  @contextmenu=${$.onContextMenu}
                >
                  <ha-icon
                    icon=${c ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${c ? "active-sky" : ""}"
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
    l(a, "light"), e.setEntityValue(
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
    l(a, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${p.map((x) => {
    const w = e.str(x.sel, "Off"), v = e.str(x.live, "Off"), N = f(v), T = w.includes("Heat"), L = w.includes("Cool"), M = w.startsWith("High") ? 3 : w.startsWith("Medium") ? 2 : w.startsWith("Low") ? 1 : 0, G = M === 0 ? "OFF" : `${M === 3 ? "HI" : M === 2 ? "MED" : "LO"} ${T ? "HEAT" : "COOL"}`, I = T ? "var(--kia-accent-orange)" : L ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return h`
                    <div class="seat-box ${T ? "heat" : L ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${x.name} off"
                        @click=${() => {
      l(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "off" });
    }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${N ? h`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : b}
                            ${x.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
      (K) => h`<span class="seat-bar" style="background:${K <= M ? I : "var(--kia-border)"}"></span>`
    )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${I};white-space:nowrap;">${G}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${L ? "active-sky" : ""}"
                          @click=${() => {
      l(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "cool" });
    }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${T ? "active-orange" : ""}"
                          @click=${() => {
      l(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "heat" });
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
                  class="kia-btn kia-pill-btn ${f(u) ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
                >
                  <ha-icon icon="mdi:steering" style="--mdc-icon-size:14px"></ha-icon>
                  Wheel: ${u}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), e.hass.callService("switch", m ? "turn_off" : "turn_on", { entity_id: g });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-front" style="--mdc-icon-size:14px"></ha-icon>
                  Front ${m ? "On" : "Off"}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${y ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), e.hass.callService("switch", y ? "turn_off" : "turn_on", { entity_id: _ });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-rear" style="--mdc-icon-size:14px"></ha-icon>
                  Rear ${y ? "On" : "Off"}
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    l(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon
                    icon=${r.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${r.startsWith("Starting Climate") ? r : i ? k > 0 ? `Apply ${s}${e.tempUnit} · ${k} Preset${k === 1 ? "" : "s"}` : `Apply ${s}${e.tempUnit} Climate` : k > 0 ? `Start ${s}${e.tempUnit} · ${k} Preset${k === 1 ? "" : "s"}` : `Start Cabin ${s}${e.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    l(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                >
                  <ha-icon
                    icon=${r.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${r.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                </button>
              </div>
            </section>
          ` : h`
            <section class="kia-card">
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    l(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${s}${e.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    l(a, "medium"), e.callCockpit("hybrid_climate_stop");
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
            <div class="telem-val">${Number.isFinite(n) ? `${Math.round(n)}${e.tempUnit}` : "—"}</div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">HVAC</div>
            <div class="telem-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}">
              ${i ? "Active" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Defrost</div>
            <div class="telem-val" style="color:${E ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${E ? "On" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Wheel</div>
            <div class="telem-val" style="color:${V ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${V ? "Warm" : "Off"}
            </div>
          </div>
          ${p.map((x) => {
    const w = e.str(x.live, "Off"), v = f(w);
    return h`
              <div class="telem-pill">
                <div class="telem-lbl">${x.name.replace("Rear ", "R ")}</div>
                <div
                  class="telem-val"
                  style="color:${w.includes("Heat") ? "var(--kia-accent-orange)" : w.includes("Cool") ? "var(--kia-accent-sky)" : v ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                >
                  ${w}
                </div>
              </div>
            `;
  })}
        </div>
      </section>
    </div>
  `;
}
function Yt(a, e) {
  const t = e.prefix, i = e.charging, s = e.pluggedIn, n = e.num(`sensor.${t}_ev_charging_power`, 0), r = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), o = i ? Math.max(n, r) : r, c = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), p = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), d = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), u = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), g = e.cockpitStr("select", "ac_charging_current", "100%", `input_select.${t}_ac_current_level`), _ = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), m = le(
    e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`),
    "00:00"
  ), y = le(
    e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`),
    "06:00"
  ), f = (k, $) => {
    l(a, "light");
    const S = Math.max(50, Math.min(100, $));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: k,
      action_data: { value: S }
    });
  };
  return h`
    <div class="kia-studio">
      <!-- Charging Status & Start/Stop Control -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; CHARGING</span>
          <span class="kia-badge ${i ? "emerald" : s ? "sky" : ""}">
            ${i ? `${o.toFixed(1)} kW LIVE` : s ? "PLUGGED IN" : "UNPLUGGED"}
          </span>
        </div>

        <div class="kia-grid-2" style="margin-bottom:9px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">TO ACTIVE CAP</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">+${d.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">Est. ${e.currency}${u.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">LIVE POWER</div>
            <div class="kia-tile-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-primary)"}">
              ${o.toFixed(1)} kW
            </div>
            <div class="kia-tile-sub">${i ? "Active Delivery" : s ? "Standby" : "Disconnected"}</div>
          </div>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            @click=${() => {
    l(a, "medium"), e.callCockpit("safe_action", {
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
    l(a, "light"), e.callCockpit("charge_port_action", { action_type: "open" });
  }}
            >
              Open Port
            </button>
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
    l(a, "light"), e.callCockpit("charge_port_action", { action_type: "close" });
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
              @click=${() => f(`number.${t}_ac_charging_limit`, 80)}
            >
              AC 80%
            </button>
            <button
              class="kia-btn kia-badge emerald"
              @click=${() => f(`number.${t}_ac_charging_limit`, 100)}
            >
              AC 100%
            </button>
          </div>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">AC HOME LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${t}_ac_charging_limit`, c - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${c}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${t}_ac_charging_limit`, c + 10)}>
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">DC FAST LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${t}_dc_charging_limit`, p - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${t}_dc_charging_limit`, p + 10)}>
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
          <span class="kia-badge sky">${g}</span>
        </div>
        <div class="kia-grid-3">
          ${["100%", "90%", "60%"].map(
    (k) => h`
              <button
                class="kia-btn kia-pill-btn ${g === k ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), e.callCockpit("set_charge_current", { level: k });
    }}
              >
                ${k}
              </button>
            `
  )}
        </div>
      </section>

      <!-- Off-Peak TOU Charging Schedule -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
          <span class="kia-badge ${_ !== "Off" ? "emerald" : ""}">${_.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3">
          ${["Off", "Off-Peak Only", "Prefer Off-Peak"].map(
    (k) => h`
              <button
                class="kia-btn kia-pill-btn ${_ === k ? "active-emerald" : ""}"
                style="font-size:10px;padding:0 6px;"
                @click=${() => {
      l(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", k, `input_select.${t}_off_peak_mode`);
    }}
              >
                ${k === "Prefer Off-Peak" ? "Prefer TOU" : k}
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
    l(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${m}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    l(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${y}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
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
    l(a, "medium"), e.callCockpit("apply_off_peak_schedule", { mode: _ });
  }}
        >
          <ha-icon icon="mdi:calendar-check-outline" style="--mdc-icon-size:16px"></ha-icon>
          Apply Off-Peak Schedule to Vehicle
        </button>
      </section>
    </div>
  `;
}
const Xt = ue`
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
function qt(a, e) {
  const t = e.prefix, i = e.locked, s = e.num(`sensor.${t}_ev_battery_level`), n = e.num(`sensor.${t}_ev_range`), r = Number.isFinite(s) && s > 0, o = Number.isFinite(n) && n >= 0, c = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, p = Math.round(e.num(c ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), d = r && o ? Math.max(Math.round(n), Math.round(n * (100 / s))) : NaN, u = Number.isFinite(d) ? Math.round(d * (p / 100)) : NaN, g = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), _ = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), m = e.num(`sensor.${t}_odometer`), y = e.num(`sensor.${t}_car_battery_level`), f = e.num(`sensor.${t}_dtc_count`), k = e.num(`sensor.${t}_ev_state_of_health_battery`), $ = e.str(`sensor.${t}_next_service`, "—"), S = pt(e.str(`sensor.${t}_last_updated_at`)), O = Number.isFinite(f) && f > 0 || Number.isFinite(y) && y < 65, P = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((v) => ({ l: v.l, open: e.isOn(v.e) })), E = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((v) => e.has(v.e)).map((v) => ({ l: v.l, open: e.isOn(v.e), ic: v.ic })), x = e.has(`binary_sensor.${t}_tire_pressure_front_left`) && e.has(`binary_sensor.${t}_tire_pressure_front_right`) ? [
    { l: "FL", low: e.isOn(`binary_sensor.${t}_tire_pressure_front_left`) },
    { l: "FR", low: e.isOn(`binary_sensor.${t}_tire_pressure_front_right`) },
    { l: "RL", low: e.isOn(`binary_sensor.${t}_tire_pressure_rear_left`) },
    { l: "RR", low: e.isOn(`binary_sensor.${t}_tire_pressure_rear_right`) }
  ] : [{ l: "ALL 4 TIRES", low: e.isOn(`binary_sensor.${t}_tire_pressure_all`) }], w = P.filter((v) => v.open).length + E.filter((v) => v.open).length + x.filter((v) => v.low).length;
  return h`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
    l(a, "medium"), e.callCockpit("safe_action", {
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
    window.confirm(`Unlock ${e.vehicleName} doors?`) && (l(a, "medium"), e.callCockpit("safe_action", {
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
              ${Number.isFinite(u) ? u : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(d) ? d : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
        </div>
        ${g > 0 ? h`
              <div
                style="margin-top:9px;padding-top:8px;border-top:1px solid var(--kia-border-soft);display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--kia-text-secondary);"
              >
                <span>Needed to ${p}% Cap</span>
                <span class="kia-num" style="color:var(--kia-text-primary)">
                  +${g.toFixed(1)} kWh · ${e.currency}${_.toFixed(2)}
                </span>
              </div>
            ` : b}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${O ? "amber" : "emerald"}">${O ? "CHECK" : "ALL CLEAR"}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ODOMETER</div>
            <div class="kia-tile-val">${Number.isFinite(m) ? Math.round(m).toLocaleString() : "—"}</div>
            <div class="kia-tile-sub">${e.distUnit}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(y) && y < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(y) ? `${Math.round(y)}%` : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(y) ? y < 65 ? "Check" : "Nominal" : "Offline"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(k) ? "PACK SOH" : "PORT"}</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${Number.isFinite(k) ? `${Math.round(k)}%` : e.pluggedIn ? "Plugged" : "Idle"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(k) ? "Health" : e.pluggedIn ? "Connected" : "Ready"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${$}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(f) && f > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite(f) ? String(f) : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(f) ? f > 0 ? "Fault" : "Clear" : "N/A"}</div>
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
          <span class="kia-badge ${w > 0 ? "danger" : "emerald"}">
            ${w > 0 ? `${w} ALERT` : "ALL SECURED"}
          </span>
        </div>

        <div class="kia-grid-2" style="gap:6px;">
          ${P.map(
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

        ${E.length > 0 ? h`
              <div
                style="display:grid;grid-template-columns:repeat(${E.length},minmax(0,1fr));gap:6px;margin-top:6px;"
              >
                ${E.map(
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
            ` : b}

        <div
          style="display:grid;grid-template-columns:repeat(${x.length},minmax(0,1fr));gap:6px;margin-top:6px;"
        >
          ${x.map(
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
function Qt(a, e) {
  var T, L, M, G, I, K, U;
  const t = e.prefix, i = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), s = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), n = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), r = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), o = String((r ? (L = (T = e.raw(r)) == null ? void 0 : T.attributes) == null ? void 0 : L.source : void 0) || "Vehicle"), c = !!(r && ((G = (M = e.raw(r)) == null ? void 0 : M.attributes) != null && G.active)) || e.charging, p = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), d = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), u = (p ? (I = e.raw(p)) == null ? void 0 : I.attributes : void 0) || {}, g = (d ? (K = e.raw(d)) == null ? void 0 : K.attributes : void 0) || {}, _ = Number(u.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), m = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), y = Number(u.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), f = Number(u.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), k = Number(g.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), $ = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), S = Number(g.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), O = e.cockpitEntity("sensor", "driving_efficiency", `sensor.${t}_efficiency`), P = O ? e.num(O, 0) : 0, E = (O ? (U = e.raw(O)) == null ? void 0 : U.attributes : void 0) || {}, V = Number(E.charge_efficiency ?? 0.9), x = Number(E.electricity_rate ?? 0.15), w = Math.max(
    e.num(`sensor.${t}_ev_charging_power`, 0),
    e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`)
  ), v = w > 25 ? 240 : 12, N = Math.max(0, Math.min(100, w / v * 100));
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
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${e.currency}${s.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">RANGE ADDED</div>
            <div class="kia-tile-val">+${Math.round(n)} ${e.distUnit}</div>
          </div>
        </div>
      </section>

      <!-- Single Crisp kW Power Meter -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">CHARGING POWER OUTPUT</span>
          <span class="kia-badge ${w > 0.5 ? "emerald" : ""}">${w.toFixed(1)} kW</span>
        </div>
        <div class="power-bar-track">
          <div class="power-bar-fill" style="width:${N}%;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;font-weight:700;color:var(--kia-text-muted);">
          <span>0 kW</span>
          <span>${w > 25 ? "DC Fast Curve (0–240 kW)" : "AC Level 2 Scale (0–12 kW)"}</span>
          <span>${v} kW</span>
        </div>
        <svg viewBox="0 0 280 42" style="width:100%;height:42px;margin-top:6px;display:block;">
          ${X`
            <defs>
              <linearGradient id="kiaKwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M 0 38 L 40 ${38 - N * 0.25} L 120 ${38 - N * 0.32} L 200 ${38 - N * 0.34} L 280 ${38 - N * 0.32} L 280 42 L 0 42 Z" fill="url(#kiaKwFill)" />
            <path d="M 0 38 L 40 ${38 - N * 0.25} L 120 ${38 - N * 0.32} L 200 ${38 - N * 0.34} L 280 ${38 - N * 0.32}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
          `}
        </svg>
      </section>

      <!-- Weekly / Monthly / YTD Ledger -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge sky">${f} SESSION${f === 1 ? "" : "S"} / MO</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val">${_.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${k.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${m.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${$.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val">${y.toFixed(0)} kWh</div>
            <div class="kia-tile-sub">${e.currency}${S.toFixed(2)}</div>
          </div>
        </div>
      </section>

      <!-- Auto-Calibrated Efficiency & Utility Rate -->
      <div class="kia-grid-3">
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">DRIVING EFF.</div>
          <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
            ${P > 0 ? P.toFixed(2) : "—"}
          </div>
          <div class="kia-tile-sub">${e.distUnit}/kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">HOME RATE</div>
          <div class="kia-tile-val">${e.currency}${x.toFixed(3)}</div>
          <div class="kia-tile-sub">per kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">AC EFFICIENCY</div>
          <div class="kia-tile-val">${Math.round(V * 100)}%</div>
          <div class="kia-tile-sub">Wall → Pack</div>
        </div>
      </div>
    </div>
  `;
}
function Zt(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), s = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), n = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), r = le(n), o = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), c = Math.round(e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)), p = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), d = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), u = le(Ne(n, -o));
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
    l(a, "medium"), e.setEntityValue("switch", "departure_planner", !i, `input_boolean.${t}_departure_enabled`);
  }}
          >
            <ha-icon icon=${i ? "mdi:check-circle-outline" : "mdi:clock-outline"} style="--mdc-icon-size:15px"></ha-icon>
            ${i ? "Planner Enabled" : "Enable Planner"}
          </button>

          <button
            class="kia-btn kia-pill-btn ${s ? "active-sky" : ""}"
            @click=${() => {
    l(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !s, `input_boolean.${t}_departure_weekdays`);
  }}
          >
            <ha-icon icon="mdi:calendar-week" style="--mdc-icon-size:15px"></ha-icon>
            ${s ? "Weekdays Only" : "Every Day"}
          </button>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:9px;">
            <div class="kia-tile-cap" style="margin-bottom:6px;">READY BY</div>
            <div class="kia-stepper">
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("time", "departure_ready_by", Ne(n, -15), `input_datetime.${t}_ready_by`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${r}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("time", "departure_ready_by", Ne(n, 15), `input_datetime.${t}_ready_by`);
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
    l(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.max(62, c - 1), `input_number.${t}_departure_temp`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${c}${e.tempUnit}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.min(82, c + 1), `input_number.${t}_departure_temp`);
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
    l(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, o - 5), `input_number.${t}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${o}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, o + 5), `input_number.${t}_departure_lead`);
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
    l(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.max(0, p - 5), `input_number.${t}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.min(60, p + 5), `input_number.${t}_departure_buffer`);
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
    l(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((d - 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${d.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((d + 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;padding:4px 0;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${u}</strong>
          (${c}${e.tempUnit}) · Charging finishes ${p}m before
          <strong style="color:var(--kia-accent-emerald)">${r}</strong>.
        </div>
      </section>
    </div>
  `;
}
function Jt(a, e) {
  var p, d;
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), s = (i == null ? void 0 : i.state) || "Offline", n = Number((p = i == null ? void 0 : i.attributes) == null ? void 0 : p.latitude), r = Number((d = i == null ? void 0 : i.attributes) == null ? void 0 : d.longitude), o = Number.isFinite(n) && Number.isFinite(r), c = o ? `https://maps.google.com/?q=${n},${r}` : "";
  return h`
    <div class="kia-studio">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">VEHICLE LOCATION &amp; QUICK FIND</span>
          <span class="kia-badge sky">${s.toUpperCase()}</span>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile">
            <div class="kia-tile-cap">ZONE</div>
            <div class="kia-tile-val">${s}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">GPS COORDINATES</div>
            <div class="kia-tile-val" style="font-size:12px;">
              ${o ? `${n.toFixed(4)}, ${r.toFixed(4)}` : "Unavailable"}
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
            ` : b}

        <div class="kia-grid-3">
          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
    l(a, "medium"), e.callCockpit("safe_action", {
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
    l(a, "medium"), e.callCockpit("safe_action", {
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
    l(a, "medium"), e.callCockpit("refresh_vehicle");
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
function ei(a, e) {
  const t = e.prefix, i = e.themeMode, s = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), n = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), r = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), o = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), c = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), p = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), d = e.currency, u = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), g = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), _ = [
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
          ${_.map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${e.vehicleName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                @click=${() => {
      l(a, "medium"), e.callCockpit("apply_model_preset", { model: m.id });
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
      l(a, "light"), e.setEntityValue("select", "theme_mode", m, `input_select.${t}_theme_mode`);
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
                class="kia-btn kia-pill-btn ${s === m ? "active-emerald" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      l(a, "light"), e.setEntityValue("select", "charge_animation_style", m, `input_select.${t}_charge_anim_style`);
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
                class="kia-btn kia-pill-btn ${n === m ? "active-sky" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      l(a, "light"), e.setEntityValue("select", "closure_indicator_style", m, `input_select.${t}_closure_style`);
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
    l(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !o, `input_boolean.${t}_calibrate_port`);
  }}
          >
            ${o ? "Crosshair ON" : "Crosshair OFF"}
          </button>
        </div>

        <div class="kia-grid-2">
          ${["Left", "Right"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${r === m ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), e.setEntityValue("select", "charge_port_side", m, `input_select.${t}_port_side`);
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
    const y = Number(m.target.value);
    e.setEntityValue("number", "charge_port_x_offset", y, `input_number.${t}_port_x`);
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
    const y = Number(m.target.value);
    e.setEntityValue("number", "charge_port_y_offset", y, `input_number.${t}_port_y`);
  }}
          />
        </div>
      </section>

      <!-- Currency & Proactive Safety Alerts -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ALERTS &amp; CURRENCY</span>
          <button
            class="kia-btn kia-badge ${u ? "emerald" : ""}"
            @click=${() => {
    l(a, "light"), e.setEntityValue("switch", "alerts", !u, `input_boolean.${t}_notifications`);
  }}
          >
            ${u ? "Alerts ON" : "Alerts OFF"}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
          ${["$", "€", "£", "C$", "A$"].map(
    (m) => h`
              <button
                class="kia-btn kia-pill-btn ${d === m ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), e.setEntityValue("select", "currency", m, `input_select.${t}_currency`);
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
            <span class="kia-num">${g}%</span>
          </div>
          <input
            type="range"
            min="30"
            max="80"
            step="5"
            .value=${String(g)}
            @change=${(m) => {
    const y = Number(m.target.value);
    e.setEntityValue("number", "low_12v_warning_threshold", y, `input_number.${t}_low_12v`);
  }}
          />
        </div>
      </section>
    </div>
  `;
}
var ti = Object.defineProperty, ii = Object.getOwnPropertyDescriptor, Re = (a, e, t, i) => {
  for (var s = i > 1 ? void 0 : i ? ii(e, t) : e, n = a.length - 1, r; n >= 0; n--)
    (r = a[n]) && (s = (i ? r(e, t, s) : r(s)) || s);
  return i && s && ti(e, t, s), s;
};
const ai = ["EV9", "EV6", "Niro EV", "EV3"], si = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let de = class extends Q {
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
    const a = $e(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/local/ev9/hero.png", s = this.config.theme_mode || "Auto", n = this.config.layout || "auto", r = this.config.view || "cockpit";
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
              ` : b}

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
              ${ai.map(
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
              .value=${r}
              @change=${(o) => this._update({ view: o.target.value })}
            >
              ${si.map(
      (o) => h`<option value=${o.value} ?selected=${r === o.value}>${o.label}</option>`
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
                      .checked=${s === o}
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
de.styles = [
  dt,
  ue`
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
Re([
  ye({ attribute: !1 })
], de.prototype, "hass", 2);
Re([
  ye({ attribute: !1 })
], de.prototype, "config", 2);
de = Re([
  lt("kia-ev-cockpit-editor")
], de);
var ni = Object.defineProperty, ri = Object.getOwnPropertyDescriptor, Le = (a, e, t, i) => {
  for (var s = i > 1 ? void 0 : i ? ri(e, t) : e, n = a.length - 1, r; n >= 0; n--)
    (r = a[n]) && (s = (i ? r(e, t, s) : r(s)) || s);
  return i && s && ni(e, t, s), s;
};
let pe = class extends Q {
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(a) {
    const e = $e(a)[0];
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
    const e = new tt(this.hass, this.config);
    this._syncThemeAttr(e.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return h``;
    const a = new tt(this.hass, this.config);
    switch (this.config.view || "cockpit") {
      case "climate":
        return Kt(this, a);
      case "charging":
        return Yt(this, a);
      case "diagnostics":
        return qt(this, a);
      case "analytics":
        return Qt(this, a);
      case "departure":
        return Zt(this, a);
      case "location":
        return Jt(this, a);
      case "config":
        return ei(this, a);
      case "cockpit":
      default:
        return Bt(this, a);
    }
  }
};
pe.styles = [
  dt,
  Ht,
  Gt,
  Xt
];
Le([
  ye({ attribute: !1 })
], pe.prototype, "hass", 2);
Le([
  ye({ attribute: !1 })
], pe.prototype, "config", 2);
pe = Le([
  lt("kia-ev-cockpit-card")
], pe);
const oi = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class ci extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = $e(e == null ? void 0 : e.hass), s = t.vehicle_prefix ? {
      prefix: t.vehicle_prefix.trim().toLowerCase(),
      name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
      heroImage: t.hero_image || `/local/${t.vehicle_prefix.trim().toLowerCase()}/hero.png`
    } : i[0] || {
      prefix: "ev9",
      name: t.vehicle_name || "EV9",
      heroImage: t.hero_image || "/local/ev9/hero.png"
    }, n = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: s.prefix,
      vehicle_name: t.vehicle_name || s.name,
      hero_image: t.hero_image || s.heroImage,
      theme_mode: t.theme_mode || "Auto",
      layout: t.layout || "auto"
    }, r = t.vehicle_prefix ? [] : i.filter((c) => c.prefix !== s.prefix), o = [
      {
        title: n.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: !0,
        cards: [{ ...n, view: "cockpit" }]
      },
      ...r.map((c) => ({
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
      ...oi.map((c) => ({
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
class li extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = $e(e == null ? void 0 : e.hass)[0], s = (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase();
    return {
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: s,
          vehicle_name: t.vehicle_name || (i == null ? void 0 : i.name) || "EV9",
          hero_image: t.hero_image || (i == null ? void 0 : i.heroImage) || `/local/${s}/hero.png`,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: t.view || "cockpit"
        }
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", ci);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", li);
const _e = window;
_e.customCards = _e.customCards || [];
_e.customCards.some((a) => a.type === "kia-ev-cockpit-card") || _e.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor & 7 native HA subviews.",
  preview: !0
});
export {
  pe as KiaEvCockpitCard
};
