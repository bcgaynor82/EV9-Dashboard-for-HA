/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const We = globalThis, rt = We.ShadowRoot && (We.ShadyCSS === void 0 || We.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, nt = Symbol(), vt = /* @__PURE__ */ new WeakMap();
let Pt = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== nt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (rt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = vt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && vt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ti = (a) => new Pt(typeof a == "string" ? a : a + "", void 0, nt), he = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, r, s) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[s + 1], a[0]);
  return new Pt(t, a, nt);
}, ii = (a, e) => {
  if (rt) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), r = We.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = t.cssText, a.appendChild(i);
  }
}, bt = rt ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ti(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ai, defineProperty: ri, getOwnPropertyDescriptor: ni, getOwnPropertyNames: si, getOwnPropertySymbols: oi, getPrototypeOf: ci } = Object, J = globalThis, kt = J.trustedTypes, li = kt ? kt.emptyScript : "", Je = J.reactiveElementPolyfillSupport, Ee = (a, e) => a, je = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? li : null;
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
} }, st = (a, e) => !ai(a, e), ft = { attribute: !0, type: String, converter: je, reflect: !1, useDefault: !1, hasChanged: st };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), J.litPropertyMetadata ?? (J.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let pe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ft) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, t);
      r !== void 0 && ri(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: r, set: s } = ni(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? ft;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ee("elementProperties"))) return;
    const e = ci(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ee("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ee("properties"))) {
      const t = this.properties, i = [...si(t), ...oi(t)];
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
      for (const r of i) t.unshift(bt(r));
    } else e !== void 0 && t.push(bt(e));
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
    return ii(e, this.constructor.elementStyles), e;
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
      const n = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : je).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var s, n;
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), d = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((s = o.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? o.converter : je;
      this._$Em = r;
      const m = d.fromAttribute(t, o.type);
      this[r] = m ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, r = !1, s) {
    var n;
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (s = this[e]), i ?? (i = o.getPropertyOptions(e)), !((i.hasChanged ?? st)(s, t) || i.useDefault && i.reflect && s === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(o._$Eu(e, i)))) return;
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
        const { wrapped: o } = n, d = this[s];
        o !== !0 || this._$AL.has(s) || d === void 0 || this.C(s, void 0, n, d);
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
pe.elementStyles = [], pe.shadowRootOptions = { mode: "open" }, pe[Ee("elementProperties")] = /* @__PURE__ */ new Map(), pe[Ee("finalized")] = /* @__PURE__ */ new Map(), Je == null || Je({ ReactiveElement: pe }), (J.reactiveElementVersions ?? (J.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Se = globalThis, xt = (a) => a, Be = Se.trustedTypes, _t = Be ? Be.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Mt = "$lit$", Z = `lit$${Math.random().toFixed(9).slice(2)}$`, zt = "?" + Z, di = `<${zt}>`, se = document, Ae = () => se.createComment(""), Ne = (a) => a === null || typeof a != "object" && typeof a != "function", ot = Array.isArray, pi = (a) => ot(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", et = `[ 	
\f\r]`, Ce = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, yt = /-->/g, $t = />/g, ie = RegExp(`>|${et}(?:([^\\s"'>=/]+)(${et}*=${et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), wt = /'/g, Ct = /"/g, Tt = /^(?:script|style|textarea|title)$/i, Lt = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), h = Lt(1), H = Lt(2), me = Symbol.for("lit-noChange"), E = Symbol.for("lit-nothing"), Et = /* @__PURE__ */ new WeakMap(), ae = se.createTreeWalker(se, 129);
function Rt(a, e) {
  if (!ot(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return _t !== void 0 ? _t.createHTML(e) : e;
}
const ui = (a, e) => {
  const t = a.length - 1, i = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = Ce;
  for (let o = 0; o < t; o++) {
    const d = a[o];
    let m, p, l = -1, x = 0;
    for (; x < d.length && (n.lastIndex = x, p = n.exec(d), p !== null); ) x = n.lastIndex, n === Ce ? p[1] === "!--" ? n = yt : p[1] !== void 0 ? n = $t : p[2] !== void 0 ? (Tt.test(p[2]) && (r = RegExp("</" + p[2], "g")), n = ie) : p[3] !== void 0 && (n = ie) : n === ie ? p[0] === ">" ? (n = r ?? Ce, l = -1) : p[1] === void 0 ? l = -2 : (l = n.lastIndex - p[2].length, m = p[1], n = p[3] === void 0 ? ie : p[3] === '"' ? Ct : wt) : n === Ct || n === wt ? n = ie : n === yt || n === $t ? n = Ce : (n = ie, r = void 0);
    const $ = n === ie && a[o + 1].startsWith("/>") ? " " : "";
    s += n === Ce ? d + di : l >= 0 ? (i.push(m), d.slice(0, l) + Mt + d.slice(l) + Z + $) : d + Z + (l === -2 ? o : $);
  }
  return [Rt(a, s + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Oe {
  constructor({ strings: e, _$litType$: t }, i) {
    let r;
    this.parts = [];
    let s = 0, n = 0;
    const o = e.length - 1, d = this.parts, [m, p] = ui(e, t);
    if (this.el = Oe.createElement(m, i), ae.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (r = ae.nextNode()) !== null && d.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const l of r.getAttributeNames()) if (l.endsWith(Mt)) {
          const x = p[n++], $ = r.getAttribute(l).split(Z), b = /([.?@])?(.*)/.exec(x);
          d.push({ type: 1, index: s, name: b[2], strings: $, ctor: b[1] === "." ? gi : b[1] === "?" ? hi : b[1] === "@" ? vi : Ge }), r.removeAttribute(l);
        } else l.startsWith(Z) && (d.push({ type: 6, index: s }), r.removeAttribute(l));
        if (Tt.test(r.tagName)) {
          const l = r.textContent.split(Z), x = l.length - 1;
          if (x > 0) {
            r.textContent = Be ? Be.emptyScript : "";
            for (let $ = 0; $ < x; $++) r.append(l[$], Ae()), ae.nextNode(), d.push({ type: 2, index: ++s });
            r.append(l[x], Ae());
          }
        }
      } else if (r.nodeType === 8) if (r.data === zt) d.push({ type: 2, index: s });
      else {
        let l = -1;
        for (; (l = r.data.indexOf(Z, l + 1)) !== -1; ) d.push({ type: 7, index: s }), l += Z.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = se.createElement("template");
    return i.innerHTML = e, i;
  }
}
function ge(a, e, t = a, i) {
  var n, o;
  if (e === me) return e;
  let r = i !== void 0 ? (n = t._$Co) == null ? void 0 : n[i] : t._$Cl;
  const s = Ne(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== s && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), s === void 0 ? r = void 0 : (r = new s(a), r._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = r : t._$Cl = r), r !== void 0 && (e = ge(a, r._$AS(a, e.values), r, i)), e;
}
class mi {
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
    const { el: { content: t }, parts: i } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? se).importNode(t, !0);
    ae.currentNode = r;
    let s = ae.nextNode(), n = 0, o = 0, d = i[0];
    for (; d !== void 0; ) {
      if (n === d.index) {
        let m;
        d.type === 2 ? m = new ze(s, s.nextSibling, this, e) : d.type === 1 ? m = new d.ctor(s, d.name, d.strings, this, e) : d.type === 6 && (m = new bi(s, this, e)), this._$AV.push(m), d = i[++o];
      }
      n !== (d == null ? void 0 : d.index) && (s = ae.nextNode(), n++);
    }
    return ae.currentNode = se, r;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class ze {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, r) {
    this.type = 2, this._$AH = E, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = ge(this, e, t), Ne(e) ? e === E || e == null || e === "" ? (this._$AH !== E && this._$AR(), this._$AH = E) : e !== this._$AH && e !== me && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : pi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== E && Ne(this._$AH) ? this._$AA.nextSibling.data = e : this.T(se.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var s;
    const { values: t, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Oe.createElement(Rt(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === r) this._$AH.p(t);
    else {
      const n = new mi(r, this), o = n.u(this.options);
      n.p(t), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = Et.get(e.strings);
    return t === void 0 && Et.set(e.strings, t = new Oe(e)), t;
  }
  k(e) {
    ot(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, r = 0;
    for (const s of e) r === t.length ? t.push(i = new ze(this.O(Ae()), this.O(Ae()), this, this.options)) : i = t[r], i._$AI(s), r++;
    r < t.length && (this._$AR(i && i._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = xt(e).nextSibling;
      xt(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Ge {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, r, s) {
    this.type = 1, this._$AH = E, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = E;
  }
  _$AI(e, t = this, i, r) {
    const s = this.strings;
    let n = !1;
    if (s === void 0) e = ge(this, e, t, 0), n = !Ne(e) || e !== this._$AH && e !== me, n && (this._$AH = e);
    else {
      const o = e;
      let d, m;
      for (e = s[0], d = 0; d < s.length - 1; d++) m = ge(this, o[i + d], t, d), m === me && (m = this._$AH[d]), n || (n = !Ne(m) || m !== this._$AH[d]), m === E ? e = E : e !== E && (e += (m ?? "") + s[d + 1]), this._$AH[d] = m;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === E ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class gi extends Ge {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === E ? void 0 : e;
  }
}
class hi extends Ge {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== E);
  }
}
class vi extends Ge {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ge(this, e, t, 0) ?? E) === me) return;
    const i = this._$AH, r = e === E && i !== E || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== E && (i === E || r);
    r && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class bi {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ge(this, e);
  }
}
const tt = Se.litHtmlPolyfillSupport;
tt == null || tt(Oe, ze), (Se.litHtmlVersions ?? (Se.litHtmlVersions = [])).push("3.3.3");
const ki = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const s = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = r = new ze(e.insertBefore(Ae(), s), s, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const re = globalThis;
class ne extends pe {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ki(t, this.renderRoot, this.renderOptions);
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
    return me;
  }
}
var Ot;
ne._$litElement$ = !0, ne.finalized = !0, (Ot = re.litElementHydrateSupport) == null || Ot.call(re, { LitElement: ne });
const it = re.litElementPolyfillSupport;
it == null || it({ LitElement: ne });
(re.litElementVersions ?? (re.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fi = { attribute: !0, type: String, converter: je, reflect: !1, hasChanged: st }, xi = (a = fi, e, t) => {
  const { kind: i, metadata: r } = t;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), s.set(t.name, a), i === "accessor") {
    const { name: n } = t;
    return { set(o) {
      const d = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(n, d, a, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, a, o), o;
    } };
  }
  if (i === "setter") {
    const { name: n } = t;
    return function(o) {
      const d = this[n];
      e.call(this, o), this.requestUpdate(n, d, a, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ee(a) {
  return (e, t) => typeof t == "object" ? xi(a, e, t) : ((i, r, s) => {
    const n = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, i), n ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(a, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function _i(a) {
  return ee({ ...a, state: !0, attribute: !1 });
}
const Ft = he`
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
function qe(a) {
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
function g(a, e = "light") {
  a.dispatchEvent(
    new CustomEvent("haptic", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function D(a) {
  const i = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== i && (window.history.pushState(null, "", i), window.dispatchEvent(new Event("location-changed")));
}
function B(a, e, t, i = "light") {
  let r, s = !1, n = !1, o = 0, d = 0;
  const m = () => {
    r !== void 0 && (window.clearTimeout(r), r = void 0);
  };
  return {
    onPointerDown: (p) => {
      p.button !== 0 && p.pointerType === "mouse" || (s = !1, n = !1, o = p.clientX, d = p.clientY, m(), t && (r = window.setTimeout(() => {
        n || (s = !0, g(a, "medium"), t());
      }, 480)));
    },
    onPointerMove: (p) => {
      Math.hypot(p.clientX - o, p.clientY - d) > 12 && (n = !0, m());
    },
    onPointerUp: () => {
      m(), !s && !n && (g(a, i), e());
    },
    onPointerCancel: () => {
      m(), n = !0;
    },
    onContextMenu: (p) => {
      t && p.preventDefault();
    }
  };
}
class St {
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
    for (const d of Object.keys(this.hass.states))
      if (d.startsWith(n) && d.endsWith(o))
        return this.entityCache.set(r, d), d;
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
  /** Resolved hero image URL (live backend store -> card config -> default). */
  get heroImage() {
    return (typeof this.cockpitMeta.hero_image == "string" ? this.cockpitMeta.hero_image.trim() : "") || this.config.hero_image || `/local/${this.prefix}/hero.png`;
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
  /** Outdoor ambient temperature from HA weather.* entity (used when Kia sends null cabin temp). */
  get outdoorTemp() {
    var i, r;
    const e = this.raw("weather.home"), t = Number((i = e == null ? void 0 : e.attributes) == null ? void 0 : i.temperature);
    if (Number.isFinite(t)) return t;
    for (const [s, n] of Object.entries(this.hass.states))
      if (s.startsWith("weather.") && ((r = n == null ? void 0 : n.attributes) == null ? void 0 : r.temperature) !== void 0) {
        const o = Number(n.attributes.temperature);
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
    var A;
    const e = this.raw(`device_tracker.${this.prefix}_location`), t = ((e == null ? void 0 : e.state) || "").trim(), i = t.toLowerCase(), r = (e == null ? void 0 : e.attributes) || {}, s = this.raw(`sensor.${this.prefix}_geocoded_location`), n = ((A = s == null ? void 0 : s.attributes) == null ? void 0 : A.address) || {}, o = (...y) => {
      for (const k of y)
        if (typeof k == "string" && k.trim()) return k.trim();
      return "";
    }, d = o(n.city, n.town, n.village, n.hamlet, n.municipality, n.suburb, r.city, r.locality), m = typeof n["ISO3166-2-lvl4"] == "string" ? (n["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "", p = o(m, n.state, r.state, r.region), l = d && p ? `${d}, ${p}` : d || p, x = o(n.amenity, n.shop, n.building, n.leisure), $ = o(n.road), b = !e || ["unavailable", "unknown", ""].includes(i), f = b ? "Offline" : i === "home" ? "Home" : i === "not_home" || i === "away" ? l || "Away" : t.replace(/\b\w/g, (y) => y.toUpperCase()), N = b ? "Location Offline" : i === "home" ? "Parked at Home" : i === "not_home" || i === "away" ? x || l || "Away" : t.replace(/\b\w/g, (y) => y.toUpperCase()), C = [];
    $ && C.push($), l && N !== l && C.push(l);
    let v = C.join(" · ");
    return !v && s && !["unavailable", "unknown", ""].includes(s.state.toLowerCase()) && (v = s.state.split(",").slice(0, 3).join(", ").trim()), v || (v = "GPS telemetry active"), { shortLabel: f, primaryTitle: N, subtitle: v, cityState: l, road: $ };
  }
  /** Extract raw Kia vehicleStatus payload directly from sensor.<prefix>_data if present. */
  get rawVehicleStatus() {
    var n;
    const e = this.raw(`sensor.${this.prefix}_data`), t = (n = e == null ? void 0 : e.attributes) == null ? void 0 : n.vehicle_data;
    if (!t || typeof t != "object") return {};
    const i = t.lastVehicleInfo, r = (i == null ? void 0 : i.vehicleStatusRpt) || t.vehicleStatusRpt, s = (r == null ? void 0 : r.vehicleStatus) || t.vehicleStatus;
    return s && typeof s == "object" ? s : {};
  }
  /** Per-tire TPMS with live PSI from Kia raw payload / backend metadata, with binary sensor fallback. */
  get tpmsTires() {
    var o, d, m, p;
    const e = this.cockpitMeta.tpms, t = this.rawVehicleStatus, i = t.tirePressureDetail || {}, r = t.tirePressure || {}, s = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` }
    ];
    return !!((o = e == null ? void 0 : e.fl) != null && o.pressure || (p = (m = (d = i.row1) == null ? void 0 : d.Left) == null ? void 0 : m.tire) != null && p.pressure) || this.has(s[0].bs) && this.has(s[1].bs) || r.frontLeft !== void 0 ? s.map((l) => {
      var C, v, A, y, k, w;
      const x = e == null ? void 0 : e[l.code], $ = (x == null ? void 0 : x.pressure) ?? ((A = (v = (C = i[l.row]) == null ? void 0 : C[l.side]) == null ? void 0 : v.tire) == null ? void 0 : A.pressure), b = Number($), f = Number.isFinite(b) && b > 0 ? Math.round(b) : null, N = !!(x != null && x.low) || !!((w = (k = (y = i[l.row]) == null ? void 0 : y[l.side]) == null ? void 0 : k.tire) != null && w.pressureLow) || !!r[l.sumKey] || this.isOn(l.bs);
      return { label: l.label, pressure: f, low: N };
    }) : [{ label: "ALL 4 TIRES", pressure: null, low: this.isOn(`binary_sensor.${this.prefix}_tire_pressure_all`) }];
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
    const s = this.cockpitEntity(e, t, r);
    if (!s) return;
    const n = s.split(".")[0];
    n === "switch" || n === "input_boolean" ? await this.hass.callService(n, i ? "turn_on" : "turn_off", { entity_id: s }) : n === "select" || n === "input_select" ? await this.hass.callService(n, "select_option", { entity_id: s, option: String(i) }) : n === "number" || n === "input_number" ? await this.hass.callService(n, "set_value", { entity_id: s, value: Number(i) }) : n === "time" ? await this.hass.callService("time", "set_value", { entity_id: s, time: String(i) }) : n === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: s, time: String(i) });
  }
}
function yi(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function ue(a, e = !1, t = "7:30 AM") {
  if (!a) return t;
  const i = a.split(":"), r = Number(i[0]), s = Number(i[1]);
  if (!Number.isFinite(r) || !Number.isFinite(s)) return t;
  const n = r >= 12 ? e ? "p" : " PM" : e ? "a" : " AM";
  return `${r % 12 || 12}:${String(s).padStart(2, "0")}${n}`;
}
function at(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, r = Number(t[1]) || 0, s = (i * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:00`;
}
const $i = he`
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
function At(a, e = !1) {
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
function Nt(a = 14) {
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
function wi(a, e, t, i, r, s, n, o) {
  const p = e / 100 * 731, l = t / 100 * 324, x = i ? 12 : -12, $ = r ? n ? "#38bdf8" : "#22c55e" : "#38bdf8", b = n ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", f = i ? 657 : 74, N = i ? f - 12 : f + 12, C = i ? `M ${N} 196 C ${N - 18} 256, ${Math.min(621, p + 52)} ${Math.max(l + 76, 232)}, ${p + 20} ${l + 32} C ${p + 12} ${l + 16}, ${p + 6} ${l + 6}, ${p} ${l}` : `M ${N} 196 C ${N + 18} 256, ${Math.max(110, p - 52)} ${Math.max(l + 76, 232)}, ${p - 20} ${l + 32} C ${p - 12} ${l + 16}, ${p - 6} ${l + 6}, ${p} ${l}`, v = i ? `M 739 242 C 667 256, ${Math.min(641, p + 72)} 240, ${p + 30} ${l + 34} C ${p + 18} ${l + 18}, ${p + 9} ${l + 6}, ${p} ${l}` : `M -8 242 C 64 256, ${Math.max(90, p - 72)} 240, ${p - 30} ${l + 34} C ${p - 18} ${l + 18}, ${p - 9} ${l + 6}, ${p} ${l}`, A = (y) => H`
    <path d="${y}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${y}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${y}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${$}"></path>
    ${r ? H`
            <path d="${y}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${$}"></path>
            <path d="${y}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${y}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${b}"></path>
          ` : E}
  `;
  return H`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${n ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${$}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${$}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${$}"></stop>
        </radialGradient>
      </defs>
      ${r || s ? H`
              ${a === "Wallbox" ? H`
                      <rect x="${f - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${f - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${f - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${f - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${f}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${$}"></circle>
                      <circle cx="${f}" cy="143" r="4" fill="${b}"></circle>
                      ${A(C)}
                      <path d="M ${p + x} ${l + 11} L ${p + x * 0.25} ${l + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : a === "Tether" ? H`
                        ${A(v)}
                        <path d="M ${p + x} ${l + 11} L ${p + x * 0.25} ${l + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : H`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${$}"></ellipse>`}
              <circle cx="${p}" cy="${l}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? H`
                      <circle cx="${p}" cy="${l}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${$}"></circle>
                      <circle cx="${p}" cy="${l}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${b}"></circle>
                    ` : E}
              <circle cx="${p}" cy="${l}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${$}"></circle>
              <circle cx="${p}" cy="${l}" r="2.8" fill="${b}"></circle>
            ` : E}
      ${o ? H`
              <g>
                <line x1="${p}" y1="0" x2="${p}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${l}" x2="${731}" y2="${l}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${p}" cy="${l}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, p + 22))}" y="${Math.max(10, l - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, p + 77))}" y="${Math.max(25, l - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : E}
    </svg>
  `;
}
function Ci(a) {
  if (!a) return { text: "—", stale: !0 };
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function Ei(a) {
  if (!a || !a.includes(":")) return "7:30 AM";
  const [e, t] = a.split(":").map(Number), i = /* @__PURE__ */ new Date();
  return i.setHours(e || 0, t || 0, 0, 0), i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function Si(a, e) {
  const t = e.prefix, i = e.num(`sensor.${t}_ev_battery_level`), r = Number.isFinite(i) && i >= 0, s = r ? Math.max(0, Math.min(100, Math.round(i))) : 0, n = e.num(`sensor.${t}_ev_range`), o = Number.isFinite(n) && n >= 0, d = o ? String(Math.round(n)) : "—", m = e.raw(`device_tracker.${t}_location`), p = ((m == null ? void 0 : m.state) || "").trim(), l = p.toLowerCase(), x = !m || ["unavailable", "unknown", ""].includes(l);
  let $ = x ? "Offline" : "Away", b = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", f = "var(--kia-text-secondary)";
  x ? (b = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", f = "var(--kia-accent-danger)") : ["not_home", "away", "none"].includes(l) ? $ = e.geocodedLocation.shortLabel : ($ = p.replace(/\b\w/g, (S) => S.toUpperCase()), l === "home" ? ($ = "Home", b = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", f = "var(--kia-accent-sky)") : ["work", "office"].includes(l) ? (b = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", f = "var(--kia-accent-purple)") : (b = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", f = "var(--kia-accent-amber)"));
  const N = e.str(`sensor.${t}_last_updated_at`) || e.str(`sensor.${t}_data_last_updated_at`), C = Ci(N), v = e.charging || e.isOn(`switch.${t}_ev_charging`), A = e.pluggedIn, y = e.hvacOn, k = e.locked, w = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), M = e.pendingAction, U = e.targetTemp, T = e.currentCabinTemp, O = e.isWarming, z = e.num(`sensor.${t}_ev_charging_power`, 0), R = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), L = v ? Math.max(z, R) : R > 0.5 ? R : 0, c = v && z > 25, u = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), _ = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_dc_charging_limit`, 100)))), I = c ? _ : u, K = c ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, F = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), Y = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), X = e.num(
    `sensor.${t}_ev_battery_charge_remaining_time`,
    e.num(`sensor.${t}_charging_time_left`, e.num(`sensor.${t}_ev_time_to_full_charge`, NaN))
  );
  let W = "", G = "";
  if (v && Number.isFinite(X) && X > 0) {
    const S = Math.round(X), q = Math.floor(S / 60), Ie = S % 60;
    W = (q > 0 ? `${q}h ${Ie}m` : `${Ie}m`) + " left";
    const ei = new Date(Date.now() + S * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    G = ` · ${q > 0 ? `${q}h ${Ie}m` : `${Ie}m`} to ${I}% (${ei})`;
  }
  const Ye = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), Le = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), Re = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), Q = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${t}_efficiency`), V = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), Dt = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), Ht = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), Ut = Ei(Ht), Vt = Math.round(
    e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)
  ), It = e.heroImage, Wt = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), pt = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), jt = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), Bt = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), Kt = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`).toLowerCase() === "right", ut = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), P = [];
  e.isOn(`binary_sensor.${t}_sunroof`) && P.push({ ax: 46, ay: 25, px: 40, py: 11, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)" }), e.isOn(`binary_sensor.${t}_back_left_door`) && P.push({ ax: 53, ay: 25, px: 58, py: 11, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_front_left_door`) && P.push({ ax: 61, ay: 29, px: 75, py: 18, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_hood`) && P.push({ ax: 77, ay: 45, px: 90, py: 38, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_front_right_door`) && P.push({ ax: 42, ay: 74, px: 44, py: 89, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_back_right_door`) && P.push({ ax: 35, ay: 72, px: 24, py: 86, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)" }), e.isOn(`binary_sensor.${t}_trunk`) && P.push({ ax: 28.5, ay: 42, px: 15, py: 31, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)" });
  const Xe = P.length > 0 && pt !== "Universal Pill", Gt = `${Xe && P.some((S) => S.dir === "up") ? "8px" : "-6px"} 0 ${Xe && P.some((S) => S.dir === "down") ? "8px" : "-2px"} 0`, qt = (S) => {
    const q = e.str(S, "Off");
    return q !== "Off" && q !== "";
  }, Fe = e.hybridAvailable ? [
    `select.${t}_seat_driver_with_climate`,
    `select.${t}_seat_passenger_with_climate`,
    `select.${t}_seat_left_rear_with_climate`,
    `select.${t}_seat_right_rear_with_climate`,
    `select.${t}_steering_wheel_heat_with_climate`
  ].filter(qt).length + (e.isOn(`switch.${t}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${t}_rear_defrost_with_climate`) ? 1 : 0) : 0, j = e.num(`sensor.${t}_car_battery_level`), mt = e.num(`sensor.${t}_odometer`), ce = e.num(`sensor.${t}_dtc_count`), Yt = e.str(`sensor.${t}_next_service`, "—"), gt = P.length > 0 || Number.isFinite(ce) && ce > 0 || Number.isFinite(j) && j < 65, De = r ? s <= 20 ? "var(--kia-accent-danger)" : s <= 40 ? "var(--kia-accent-amber)" : s <= 70 ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : "var(--kia-text-secondary)", Xt = P.length ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : v ? c ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : y ? O ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", Qt = P.length ? "var(--kia-accent-danger)" : v ? c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : y && O ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)";
  let te = `To ${u}% AC cap · Tap for caps`, Qe = "", le = "var(--kia-text-secondary)";
  r ? P.length > 0 ? (te = `Perimeter alert · ${P.map((S) => S.label).join(", ")} open`, le = "var(--kia-accent-danger)") : v ? (te = `${c ? "DC Fast" : "Charging"}${L > 0 ? ` · ${L.toFixed(1)} kW` : ""}${G}`, le = c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : y ? (te = `${O ? "Warming cabin" : "Cooling cabin"} to ${U}${e.tempUnit}`, le = O ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !k && e.has(`lock.${t}_door_lock`) ? (te = "Doors unlocked · Tap Lock or Car", le = "var(--kia-accent-amber)") : F > 0 && (te = `${A ? "Plugged in · " : ""}To ${u}% AC cap`, Qe = `+${F.toFixed(1)} kWh · ${e.currency}${Y.toFixed(2)}`) : (te = "Telemetry offline · Tap Sync above", le = "var(--kia-accent-danger)");
  const ve = B(
    a,
    () => D("diagnostics"),
    () => void e.callCockpit("refresh_vehicle")
  ), be = M.startsWith("Lock") || M.startsWith("Unlock"), He = M.startsWith("Flash"), Ue = M.startsWith("Horn"), Ve = M.startsWith("Defrost"), ke = B(
    a,
    () => {
      const S = k ? `Unlock ${e.vehicleName} doors?` : `Lock ${e.vehicleName} doors?`;
      window.confirm(S) && e.callCockpit("safe_action", {
        target_action: k ? "lock.unlock" : "lock.lock",
        target_entity: `lock.${t}_door_lock`
      });
    },
    () => D("diagnostics"),
    "medium"
  ), fe = B(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    }),
    () => D("location")
  ), xe = B(
    a,
    () => {
      window.confirm(`Sound ${e.vehicleName} horn and flash lights?`) && e.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${t}_start_horn_and_lights`
      });
    },
    () => D("location"),
    "medium"
  ), _e = B(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => D("climate"),
    "medium"
  ), ye = B(
    a,
    () => {
      const S = v ? `Stop active ${e.vehicleName} charging session?` : `Start ${e.vehicleName} charging?`;
      window.confirm(S) && e.callCockpit("safe_action", {
        target_action: v ? "switch.turn_off" : "switch.turn_on",
        target_entity: `switch.${t}_ev_charging`
      });
    },
    () => D("charging"),
    "medium"
  ), $e = B(
    a,
    () => void e.callCockpit(y ? "hybrid_climate_stop" : "hybrid_climate_start"),
    () => D("climate")
  ), we = B(
    a,
    () => D("departure"),
    () => void e.setEntityValue(
      "switch",
      "departure_planner",
      !V,
      `input_boolean.${t}_departure_enabled`
    )
  ), ht = (S) => {
    g(a, "light");
    const q = Math.max(50, Math.min(100, I + S));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: K,
      action_data: { value: q }
    });
  }, Zt = v ? L > 0 ? `${L.toFixed(1)} kW${W ? ` · ${W}` : " active"}` : W || "Charging active" : A ? F > 0 ? `Ready · +${F.toFixed(1)} kWh` : "Ready · Tap to charge" : F > 0 ? `Unplugged · +${F.toFixed(1)} kWh` : "Unplugged", Jt = y ? Number.isFinite(T) ? `${Math.round(T)}${e.tempUnit} → ${U}${e.tempUnit}` : O ? "Warming cabin" : "Cooling cabin" : Fe > 0 ? `${Fe} comfort preset${Fe === 1 ? "" : "s"} armed` : "Tap to precondition", Ze = O ? "#ff7b29" : "#38bdf8";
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
    g(a, "light"), D("location");
  }}
              >
                <span class="hero-vname">${e.liveVehicleName}</span>
                <span class="hero-zone-pill" style=${b}>
                  <span class="hero-zone-dot" style="background:${f};"></span>
                  <span>${$}</span>
                </span>
                ${pt === "Universal Pill" && P.length > 0 ? h`
                      <span class="kia-badge danger">
                        ${P.length === 1 ? `${P[0].label} OPEN` : `${P.length} OPEN`}
                      </span>
                    ` : E}
              </button>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!M && Number.isFinite(j) && j > 0 && j < 65 ? h`<span class="kia-badge amber kia-num">12V ${Math.round(j)}%</span>` : E}
                <button
                  class="kia-btn hero-sync-btn ${M ? "busy" : C.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${M ? h`${At("var(--kia-accent-sky)", !0)}<span>${M}</span>` : h`${At(C.stale ? "var(--kia-accent-amber)" : "var(--kia-accent-purple)")}<span>${C.text}</span>`}
                </button>
              </div>

              <button
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    g(a, "light"), D("config");
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              class="kia-btn hero-car-btn"
              @pointerdown=${ve.onPointerDown}
              @pointermove=${ve.onPointerMove}
              @pointerup=${ve.onPointerUp}
              @pointercancel=${ve.onPointerCancel}
              @contextmenu=${ve.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${Xt}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${Qt} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${Gt};">
                <img
                  class="hero-img"
                  src=${It}
                  alt=${e.vehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(17,24,39,0.32),rgba(0,0,0,0.92)))${y ? ` drop-shadow(0 0 12px ${O ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${y ? H`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${Ze}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${Ze}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${Ze}"></path>
                      </svg>
                    ` : E}
                ${v || A || ut ? wi(Wt, jt, Bt, Kt, v, A, c, ut) : E}
                ${Xe ? h`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${P.map(
    (S) => H`
                            <line x1="${S.ax}" y1="${S.ay}" x2="${S.px}" y2="${S.py}" stroke="${S.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${S.ax}" cy="${S.ay}" r="1.2" fill="${S.col}"></circle>
                          `
  )}
                      </svg>
                      ${P.map(
    (S) => h`
                          <div
                            class="hero-pin-lbl"
                            style="left:${S.px}%;top:${S.py}%;transform:${S.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${S.col};">${S.label}</div>
                          </div>
                        `
  )}
                    ` : E}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              class="kia-btn hero-bar-btn"
              @click=${() => {
    g(a, "light"), D("charging");
  }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${d}</span>
                    <span class="hero-range-unit">${e.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${De}">${r ? s : "—"}</span>
                    <span style="font-size:12px;font-weight:800;color:${De};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${u}%</span>
                  <span class="kia-badge sky">DC ${_}%</span>
                  ${Nt(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${_}%;"></div>
                <div class="soc-band-ac" style="width:${u}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${s}%;background:linear-gradient(90deg,color-mix(in srgb,${De} 80%,transparent),${De});"
                ></div>
                ${u === _ ? h`<div class="soc-mark" style="left:${u}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : h`
                      <div class="soc-mark" style="left:${u}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${_}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${le};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${te}</span>
                ${Qe ? h`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${Qe}</span>` : E}
              </div>
            </button>
          </section>

          <!-- 4 Quick Controls: Locked | Flash | Horn | Defrost (1:1 v3.1 quick_controls.yaml) -->
          <div class="qc-grid" part="dock">
            <button
              class="kia-btn qc-btn ${be ? "busy" : k ? "" : "unlocked"}"
              @pointerdown=${ke.onPointerDown}
              @pointermove=${ke.onPointerMove}
              @pointerup=${ke.onPointerUp}
              @pointercancel=${ke.onPointerCancel}
              @contextmenu=${ke.onContextMenu}
            >
              <ha-icon
                icon=${be ? "mdi:cloud-sync-outline" : k ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${be ? "var(--kia-accent-sky)" : k ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${be ? "var(--kia-accent-sky)" : k ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${be ? M : k ? "Locked" : "Open"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${He ? "busy" : ""}"
              @pointerdown=${fe.onPointerDown}
              @pointermove=${fe.onPointerMove}
              @pointerup=${fe.onPointerUp}
              @pointercancel=${fe.onPointerCancel}
              @contextmenu=${fe.onContextMenu}
            >
              <ha-icon
                icon="mdi:alarm-light-outline"
                style="--mdc-icon-size:21px;color:${He ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="qc-lbl" style="color:${He ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                ${He ? "Flashing…" : "Flash"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${Ue ? "busy" : ""}"
              @pointerdown=${xe.onPointerDown}
              @pointermove=${xe.onPointerMove}
              @pointerup=${xe.onPointerUp}
              @pointercancel=${xe.onPointerCancel}
              @contextmenu=${xe.onContextMenu}
            >
              <ha-icon
                icon="mdi:bullhorn-outline"
                style="--mdc-icon-size:21px;color:${Ue ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="qc-lbl" style="color:${Ue ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                ${Ue ? "Sending…" : "Horn"}
              </span>
            </button>

            <button
              class="kia-btn qc-btn ${Ve ? "busy" : w ? "active-sky" : ""}"
              @pointerdown=${_e.onPointerDown}
              @pointermove=${_e.onPointerMove}
              @pointerup=${_e.onPointerUp}
              @pointercancel=${_e.onPointerCancel}
              @contextmenu=${_e.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${w || Ve ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${w || Ve ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${Ve ? M : "Defrost"}
              </span>
            </button>
          </div>
        </div>

        <!-- Column 2: 2x2 Atelier Bento (EXACT v3.1 order: Charging | Climate / Last Charge | Departure) -->
        <div class="cockpit-col">
          <div class="bento-grid">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${v ? c ? "cool" : "live-emerald" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${ye.onPointerDown}
                @pointermove=${ye.onPointerMove}
                @pointerup=${ye.onPointerUp}
                @pointercancel=${ye.onPointerCancel}
                @contextmenu=${ye.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${v ? c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}"
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${v ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${v ? c ? "sky" : "emerald" : A ? "sky" : ""}">
                    ${v ? c ? "DC FAST" : "AC L2" : A ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub" style="color:${v ? c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}">
                    ${Zt}
                  </div>
                </div>
              </button>

              <div
                class="bento-pill-track"
                style="border-color:${c ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${() => ht(-10)}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${() => {
    g(a, "light"), D("charging");
  }}
                >
                  ${c ? "DC" : "AC"} ${I}%
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${() => ht(10)}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right — static icon + staged target temp stepper) -->
            <div class="bento-card ${y ? O ? "warm" : "cool" : ""}">
              <button
                class="kia-btn bento-top-btn"
                @pointerdown=${$e.onPointerDown}
                @pointermove=${$e.onPointerMove}
                @pointerup=${$e.onPointerUp}
                @pointercancel=${$e.onPointerCancel}
                @contextmenu=${$e.onContextMenu}
              >
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${y ? O ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""}"
                  >
                    <ha-icon
                      icon=${y ? O ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${y ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${y ? O ? "orange" : "sky" : ""}">
                    ${y ? O ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${y ? O ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : Fe > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${Jt}
                  </div>
                </div>
              </button>

              <div class="bento-pill-track">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${() => {
    g(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  class="kia-btn kia-step-val"
                  @click=${() => {
    g(a, "light"), D("climate");
  }}
                >
                  ${U}${e.tempUnit}
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${() => {
    g(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left) -->
            <button
              class="kia-btn bento-card bottom-row ${v ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    g(a, "light"), D("analytics");
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${v ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 14%,transparent)"};border:1px solid ${v ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:19px;color:${v ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${v ? "emerald" : ""}">${v ? "LIVE" : "DONE"}</span>
                </div>
                <div>
                  <div class="bento-title">${v ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-accent-emerald);font-weight:700;">${Ye.toFixed(1)} kWh</span>
                    ·
                    <span style="color:var(--kia-accent-purple);font-weight:700;">+${Math.round(Re)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:800;color:var(--kia-accent-sky);">
                    ${Number.isFinite(Q) && Q > 0 ? Q.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(Q) && Q > 0 ? h`<span style="font-size:8.5px;font-weight:700;color:var(--kia-text-secondary);">${e.distUnit}/kWh</span>` : E}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:800;color:var(--kia-accent-amber);">
                  ${e.currency}${Le.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right — Tap -> Departure, Hold -> Toggle ON/OFF) -->
            <button
              class="kia-btn bento-card bottom-row ${V ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @pointerdown=${we.onPointerDown}
              @pointermove=${we.onPointerMove}
              @pointerup=${we.onPointerUp}
              @pointercancel=${we.onPointerCancel}
              @contextmenu=${we.onContextMenu}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${V ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-purple) 14%,transparent)"};border:1px solid ${V ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-purple) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${V ? "#ffffff" : "var(--kia-accent-purple)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${V ? "emerald" : ""}">${V ? "ON" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${V ? "var(--kia-accent-emerald)" : ""}">
                    ${V ? `${Dt ? "Weekdays" : "Daily"} · ${Vt}${e.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill">
                ${V ? h`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:var(--kia-accent-emerald);font-size:11.5px;font-weight:800;">
                        <span style="width:6px;height:6px;border-radius:999px;background:var(--kia-accent-emerald);"></span>
                        ${Ut}
                      </span>
                    ` : h`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:700;">Not Set</span>`}
                ${Nt(13)}
              </div>
            </button>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card (1:1 v3.1 vitals.yaml) -->
          <section class="vitals-card">
            <div class="kia-card-hdr" style="margin-bottom:9px;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${gt ? "amber" : "emerald"}">
                ${P.length > 0 ? `${P.length} PERIMETER` : gt ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">${Number.isFinite(mt) ? `${Math.round(mt).toLocaleString()} ${e.distUnit}` : "—"}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(j) && j < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(j) ? `${Math.round(j)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${A ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${A ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">${Yt}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(ce) && ce > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(ce) ? String(ce) : "—"}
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
              <span class="kia-badge emerald">CAP ${I}%</span>
            </div>
            <div class="kia-grid-2">
              <div class="kia-tile">
                <div class="kia-tile-cap">AT ${I}% CAP</div>
                <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                  ${r && o && i > 0 ? Math.round(Math.max(n, n * (100 / i)) * (I / 100)) : "—"}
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
              <span class="kia-badge ${P.length > 0 ? "danger" : "emerald"}">
                ${P.length > 0 ? `${P.length} OPEN` : "ALL SECURED"}
              </span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">
              ${P.length > 0 ? `Open closures: ${P.map((S) => S.label).join(", ")}` : "Doors, hood, trunk, and roof closed."}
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
    (S) => h`
                  <button
                    class="kia-btn kia-pill-btn"
                    style="height:34px;font-size:10.5px;"
                    @click=${() => {
      g(a, "light"), D(S.v);
    }}
                  >
                    <ha-icon icon=${S.ic} style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"></ha-icon>
                    ${S.l}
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
const Ai = he`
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
function Ni(a, e) {
  const t = e.prefix, i = e.hvacOn, r = e.targetTemp, s = e.currentCabinTemp, n = e.pendingAction, o = e.hybridInstalled, d = e.hybridAvailable, m = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), p = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], l = `select.${t}_steering_wheel_heat_with_climate`, x = e.str(l, "Off"), $ = `switch.${t}_front_defrost_with_climate`, b = `switch.${t}_rear_defrost_with_climate`, f = e.isOn($), N = e.isOn(b), C = (c) => c !== "Off" && c !== "", v = p.filter((c) => C(e.str(c.sel, "Off"))).length + (C(x) ? 1 : 0) + (f ? 1 : 0) + (N ? 1 : 0), A = B(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "winter" })
  ), y = B(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "summer" })
  ), k = e.cockpitMeta, w = (c, u) => {
    const _ = { ...u, ...c && typeof c == "object" ? c : {} };
    return r === Number(_.t) && e.str(p[0].sel, "Off") === String(_.d) && e.str(p[1].sel, "Off") === String(_.p) && e.str(p[2].sel, "Off") === String(_.lr) && e.str(p[3].sel, "Off") === String(_.rr) && x === String(_.w) && (f ? 1 : 0) === Number(_.fd) && (N ? 1 : 0) === Number(_.rd);
  }, M = w(k.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), U = w(k.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), T = i ? Number.isFinite(s) ? `HVAC Active · Cabin ${Math.round(s)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(s) ? `Standby · Cabin ${Math.round(s)}${e.tempUnit}` : "Target Setpoint", O = m ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : d ? i ? { cls: "emerald", text: v > 0 ? `ACTIVE · ${v} ARMED` : "CLIMATE ACTIVE" } : v > 0 ? { cls: "orange", text: `${v} ARMED` } : { cls: "sky", text: "HYBRID READY" } : { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }, z = [];
  if ((e.has(`switch.${t}_climate`) || e.has(`binary_sensor.${t}_hvac`)) && z.push({
    lbl: "Cabin HVAC",
    val: i ? "ON" : "OFF",
    icon: "mdi:fan",
    col: i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
    active: i
  }), e.has(`binary_sensor.${t}_air_conditioner`)) {
    const c = e.isOn(`binary_sensor.${t}_air_conditioner`);
    z.push({
      lbl: "A/C Comp.",
      val: c ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: c ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: c
    });
  }
  if (e.has(`binary_sensor.${t}_ev_battery_precondition`)) {
    const c = e.isOn(`binary_sensor.${t}_ev_battery_precondition`);
    z.push({
      lbl: "Battery Precond",
      val: c ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: c ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: c
    });
  }
  if (e.has(`binary_sensor.${t}_defrost`) || e.has(`binary_sensor.${t}_defroster`)) {
    const c = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`);
    z.push({
      lbl: "Front Defrost",
      val: c ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: c ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: c
    });
  }
  if (e.has(`binary_sensor.${t}_back_window_heater`) || e.has(`binary_sensor.${t}_rear_window_heater`)) {
    const c = e.isOn(`binary_sensor.${t}_back_window_heater`) || e.isOn(`binary_sensor.${t}_rear_window_heater`);
    z.push({
      lbl: "Rear Defrost",
      val: c ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: c ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: c
    });
  }
  if (e.has(`binary_sensor.${t}_side_mirror_heater`)) {
    const c = e.isOn(`binary_sensor.${t}_side_mirror_heater`);
    z.push({
      lbl: "Side Mirrors",
      val: c ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: c ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: c
    });
  }
  if (e.has(`binary_sensor.${t}_steering_wheel_heater`) || e.has(`binary_sensor.${t}_steering_wheel_heater_2`)) {
    const c = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
    z.push({
      lbl: "Wheel Heater",
      val: c ? "ON" : "OFF",
      icon: "mdi:steering",
      col: c ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: c
    });
  }
  const R = p.filter((c) => e.has(c.live));
  if (R.length > 0) {
    const c = R.map((_) => e.str(_.live, "Off")).filter(C), u = c.some((_) => _.includes("Heat"));
    z.push({
      lbl: "Seat Climate",
      val: c.length > 0 ? `${c.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col: c.length > 0 ? u ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: c.length > 0
    });
  }
  const L = z.filter((c) => c.active).length;
  return h`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${T}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
    g(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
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
    g(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
        >
          <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
      </section>

      <!-- Hybrid Cabin Seats & Comfort Presets (always shown when ha_kia_hyundai is installed, even if briefly offline) -->
      ${o ? h`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                <span class="kia-badge ${O.cls}">${O.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${m || M ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @pointerdown=${A.onPointerDown}
                  @pointermove=${A.onPointerMove}
                  @pointerup=${A.onPointerUp}
                  @pointercancel=${A.onPointerCancel}
                  @contextmenu=${A.onContextMenu}
                >
                  <ha-icon
                    icon=${m ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m || U ? "active-sky" : ""}"
                  style="height:34px;font-size:10px;padding:0 4px;"
                  @pointerdown=${y.onPointerDown}
                  @pointermove=${y.onPointerMove}
                  @pointerup=${y.onPointerUp}
                  @pointercancel=${y.onPointerCancel}
                  @contextmenu=${y.onContextMenu}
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
    g(a, "light"), e.setEntityValue(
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
    g(a, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${p.map((c) => {
    const u = e.str(c.sel, "Off"), _ = e.str(c.live, "Off"), I = C(_), K = u.includes("Heat"), F = u.includes("Cool"), Y = u.startsWith("High") ? 3 : u.startsWith("Medium") ? 2 : u.startsWith("Low") ? 1 : 0, X = Y === 0 ? "OFF" : `${Y === 3 ? "HI" : Y === 2 ? "MED" : "LO"} ${K ? "HEAT" : "COOL"}`, W = K ? "var(--kia-accent-orange)" : F ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return h`
                    <div class="seat-box ${K ? "heat" : F ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${c.name} off"
                        @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: c.sel, mode: "off" });
    }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${I ? h`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : E}
                            ${c.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
      (G) => h`<span class="seat-bar" style="background:${G <= Y ? W : "var(--kia-border)"}"></span>`
    )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${W};white-space:nowrap;">${X}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${F ? "active-sky" : ""}"
                          @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: c.sel, mode: "cool" });
    }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px;color:${F ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${K ? "active-orange" : ""}"
                          @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: c.sel, mode: "heat" });
    }}
                        >
                          <ha-icon icon="mdi:fire" style="--mdc-icon-size:13px;color:${K ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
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
                  class="kia-btn aux-tile ${C(x) ? "active-orange" : ""}"
                  @click=${() => {
    g(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
                >
                  <ha-icon
                    icon="mdi:steering"
                    style="--mdc-icon-size:17px;color:${C(x) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Wheel</span>
                  <span class="aux-st" style="color:${C(x) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
                    ${C(x) ? x.toUpperCase() : "OFF"}
                  </span>
                </button>

                <button
                  class="kia-btn aux-tile ${f ? "active-sky" : ""}"
                  @click=${() => {
    g(a, "light"), e.hass.callService("switch", f ? "turn_off" : "turn_on", { entity_id: $ });
  }}
                >
                  <ha-icon
                    icon="mdi:car-defrost-front"
                    style="--mdc-icon-size:17px;color:${f ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Front</span>
                  <span class="aux-st" style="color:${f ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                    ${f ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  class="kia-btn aux-tile ${N ? "active-amber" : ""}"
                  @click=${() => {
    g(a, "light"), e.hass.callService("switch", N ? "turn_off" : "turn_on", { entity_id: b });
  }}
                >
                  <ha-icon
                    icon="mdi:car-defrost-rear"
                    style="--mdc-icon-size:17px;color:${N ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  <span class="aux-lbl">Rear+Mir</span>
                  <span class="aux-st" style="color:${N ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
                    ${N ? "ON" : "OFF"}
                  </span>
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon
                    icon=${n.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${n.startsWith("Starting Climate") ? n : i ? v > 0 ? `Apply ${r}${e.tempUnit} · ${v} Preset${v === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : v > 0 ? `Start ${r}${e.tempUnit} · ${v} Preset${v === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop ${i || n.startsWith("Stopping Climate") ? "active" : ""}"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_stop");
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
    g(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${r}${e.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop ${i ? "active" : ""}"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                >
                  <ha-icon icon="mdi:stop-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Stop
                </button>
              </div>
            </section>
          `}

      <!-- Exact v3.1 Live Cabin Telemetry (2-column icon+label+status rows) -->
      ${z.length > 0 ? h`
            <section class="kia-card">
              <div class="kia-card-hdr" style="margin-bottom:8px;">
                <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                <span class="kia-badge ${L > 0 ? "emerald" : ""}">
                  ${L > 0 ? `${L} ACTIVE` : "ALL OFF"}
                </span>
              </div>
              <div class="kia-grid-2" style="gap:6px;">
                ${z.map(
    (c) => h`
                    <div
                      class="telem-row-cell"
                      style=${c.active ? `border-color:color-mix(in srgb,${c.col} 38%,transparent)` : ""}
                    >
                      <div class="telem-row-left">
                        <ha-icon
                          icon=${c.icon}
                          style="--mdc-icon-size:14px;color:${c.active ? c.col : "var(--kia-text-secondary)"}"
                        ></ha-icon>
                        <span>${c.lbl}</span>
                      </div>
                      <span class="telem-row-val" style="color:${c.col}">${c.val}</span>
                    </div>
                  `
  )}
              </div>
            </section>
          ` : E}
    </div>
  `;
}
function Oi(a, e) {
  const t = e.prefix, i = e.charging, r = e.pluggedIn, s = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), n = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), o = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), d = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), m = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`), p = o !== "Off", l = p ? `${ue(d, !0)}–${ue(m, !0)}` : "DISABLED", x = (b, f) => {
    g(a, "light");
    const N = Math.max(50, Math.min(100, f));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: b,
      action_data: { value: N }
    });
  }, $ = [50, 60, 70, 80, 90, 100];
  return h`
    <div class="kia-studio">
      <!-- Top Action Pill Row: Start/Stop Charge + Plugged/Refresh -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:36px;border-radius:999px;"
          @click=${() => {
    const b = i ? `Stop active ${e.liveVehicleName} charging session?` : `Start ${e.liveVehicleName} charging?`;
    window.confirm(b) && (g(a, "medium"), e.callCockpit("safe_action", {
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
    g(a, "light"), e.callCockpit("refresh_vehicle");
  }}
        >
          <ha-icon
            icon=${r ? "mdi:power-plug" : "mdi:power-plug-off-outline"}
            style="--mdc-icon-size:16px;color:${r ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}"
          ></ha-icon>
          ${r ? "Plugged In" : "Unplugged"}
        </button>
      </div>

      <!-- AC HOME CAP (6 direct 1-tap percentage pills) -->
      <section class="kia-card" style="padding:9px 11px 10px;">
        <div class="kia-card-hdr" style="margin-bottom:6px;">
          <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
          <span class="kia-badge emerald">${s}%</span>
        </div>
        <div class="cap-grid-6">
          ${$.map(
    (b) => h`
              <button
                class="kia-btn cap-btn ${s === b ? "active-emerald" : ""}"
                @click=${() => x(`number.${t}_ac_charging_limit`, b)}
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
          <span class="kia-badge sky">${n}%</span>
        </div>
        <div class="cap-grid-6">
          ${$.map(
    (b) => h`
              <button
                class="kia-btn cap-btn ${n === b ? "active-sky" : ""}"
                @click=${() => x(`number.${t}_dc_charging_limit`, b)}
              >
                ${b}%
              </button>
            `
  )}
        </div>
      </section>

      <!-- CHARGE PORT & AC CURRENT (live port door state + in-flight feedback + synced AC current) -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;padding:9px 11px 10px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">CHARGE PORT &amp; AC CURRENT</span>
          ${e.pendingAction.includes("Port") ? h`<span class="kia-badge sky">${e.pendingAction.toUpperCase()}</span>` : e.chargePortOpen !== null ? h`
                  <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                    ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                  </span>
                ` : E}
        </div>
        <div class="kia-grid-2" style="gap:6px;">
          <button
            class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Opening Port") ? "active-sky" : e.chargePortOpen === !0 ? "active-amber" : ""}"
            style="height:33px;"
            @click=${() => {
    g(a, "medium"), e.callCockpit("charge_port_action", { action_type: "open" });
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
    g(a, "medium"), e.callCockpit("charge_port_action", { action_type: "close" });
  }}
          >
            <ha-icon
              icon=${e.pendingAction.startsWith("Closing Port") ? "mdi:cloud-sync-outline" : "mdi:door-closed-lock"}
              style="--mdc-icon-size:15px;color:${e.chargePortOpen === !1 ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
            ></ha-icon>
            ${e.pendingAction.startsWith("Closing Port") ? "Closing…" : "Close Port"}
          </button>
        </div>

        <div class="kia-grid-3" style="gap:6px;">
          ${[
    { val: "100%", lbl: "Max 100%", cls: "active-emerald" },
    { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
    { val: "60%", lbl: "Min 60%", cls: "active-amber" }
  ].map(
    (b) => h`
              <button
                class="kia-btn kia-pill-btn ${e.liveChargingCurrent === b.val ? b.cls : ""}"
                style="height:32px;font-size:10.5px;padding:0 4px;"
                @click=${() => {
      g(a, "light"), e.callCockpit("set_charge_current", { level: b.val });
    }}
              >
                ${b.lbl}
              </button>
            `
  )}
        </div>
      </section>

      <!-- OFF-PEAK TOU SCHEDULE (exact v3.1 card) -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;padding:9px 11px 10px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
          <span class="kia-badge ${p ? "emerald" : ""}">${l}</span>
        </div>

        <div class="kia-grid-3" style="gap:6px;">
          ${[
    { val: "Off", cls: "active-sky" },
    { val: "Off-Peak Only", cls: "active-emerald" },
    { val: "Prefer Off-Peak", cls: "active-emerald" }
  ].map(
    (b) => h`
              <button
                class="kia-btn kia-pill-btn ${o === b.val ? b.cls : ""}"
                style="height:32px;font-size:10px;padding:0 4px;"
                @click=${() => {
      g(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", b.val, `input_select.${t}_off_peak_mode`);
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
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
            </button>
            <div style="text-align:center;line-height:1.15;" class="kia-num">
              <div style="font-size:9px;font-weight:800;color:var(--kia-text-muted);">START</div>
              <div style="font-size:11.5px;font-weight:900;color:var(--kia-text-primary);margin-top:1px;">
                ${ue(d)}
              </div>
            </div>
            <button
              class="kia-btn tou-step-btn"
              aria-label="Later start time"
              @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
            </button>
            <div style="text-align:center;line-height:1.15;" class="kia-num">
              <div style="font-size:9px;font-weight:800;color:var(--kia-text-muted);">END</div>
              <div style="font-size:11.5px;font-weight:900;color:var(--kia-text-primary);margin-top:1px;">
                ${ue(m)}
              </div>
            </div>
            <button
              class="kia-btn tou-step-btn"
              aria-label="Later end time"
              @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
  }}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
            </button>
          </div>
        </div>

        <button
          class="kia-btn tou-apply-btn"
          @click=${() => {
    g(a, "medium"), e.callCockpit("apply_off_peak_schedule");
  }}
        >
          <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
          ${o === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Apply ${o} to Vehicle`}
        </button>
      </section>
    </div>
  `;
}
const Pi = he`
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
function Mi(a, e) {
  e && a.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    })
  );
}
function zi(a, e) {
  const t = e.prefix, i = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), s = e.num(`sensor.${t}_ev_range`), n = Number.isFinite(r) && r > 0, o = Number.isFinite(s) && s >= 0, d = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, m = Math.round(e.num(d ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), p = n && o ? Math.max(Math.round(s), Math.round(s * (100 / r))) : NaN, l = Number.isFinite(p) ? Math.round(p * (m / 100)) : NaN, x = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), $ = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), b = e.num(`sensor.${t}_odometer`), f = e.num(`sensor.${t}_car_battery_level`), N = e.num(`sensor.${t}_12v_battery_voltage_est`), C = e.num(`sensor.${t}_dtc_count`), v = e.num(`sensor.${t}_ev_state_of_health_battery`), A = e.str(`sensor.${t}_next_service`, ""), y = Number(A), k = A ? Number.isFinite(y) ? `${Math.round(y).toLocaleString()} ${e.distUnit}` : A : "—", w = yi(e.str(`sensor.${t}_last_updated_at`)), M = Number.isFinite(C) && C > 0 || Number.isFinite(f) && f < 65, U = Number.isFinite(f) ? f < 65 ? "Check" : Number.isFinite(N) ? `${N.toFixed(1)}V` : "Nominal" : "Offline", T = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((c) => ({ l: c.l, open: e.isOn(c.e) })), O = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((c) => e.has(c.e)).map((c) => ({ l: c.l, open: e.isOn(c.e), ic: c.ic })), z = e.tpmsTires, R = T.filter((c) => c.open).length + O.filter((c) => c.open).length + z.filter((c) => c.low).length, L = (c) => `color:${c};background:color-mix(in srgb,${c} 13%,transparent);border:1px solid color-mix(in srgb,${c} 34%,transparent);`;
  return h`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:42px;border-radius:999px;"
          @click=${() => {
    g(a, "medium"), e.callCockpit("safe_action", {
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
    window.confirm(`Unlock all ${e.liveVehicleName} doors?`) && (g(a, "medium"), e.callCockpit("safe_action", {
      target_action: "lock.unlock",
      target_entity: `lock.${t}_door_lock`
    }));
  }}
        >
          <ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:17px"></ha-icon>
          Unlock Doors
        </button>
      </div>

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
              ${Number.isFinite(p) ? p : "—"}
              <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
            </div>
          </div>
        </div>
        ${x > 0 ? h`
              <div class="session-ftr">
                <span>Needed to ${m}% Cap</span>
                <span style="color:var(--kia-text-primary)">
                  +${x.toFixed(1)} kWh · ${e.currency}${$.toFixed(2)}
                </span>
              </div>
            ` : E}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${M ? "amber" : "emerald"}">${M ? "CHECK" : "ALL CLEAR"}</span>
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
              style="color:${Number.isFinite(f) ? f < 55 ? "var(--kia-accent-danger)" : f < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
            >
              ${Number.isFinite(f) ? `${Math.round(f)}%` : "—"}
            </div>
            <span
              class="vital-pill"
              style=${L(
    Number.isFinite(f) ? f < 55 ? "var(--kia-accent-danger)" : f < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
            >
              ${U}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(v) ? "PACK SOH" : "CHARGE PORT"}</div>
            <div class="kia-tile-val" style="color:${Number.isFinite(v) || e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
              ${Number.isFinite(v) ? `${Math.round(v)}%` : e.pluggedIn ? "Plugged" : "Unplugged"}
            </div>
            ${Number.isFinite(v) ? h`<div class="kia-tile-sub">Battery Health</div>` : h`
                  <span
                    class="vital-pill"
                    style=${L(e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
                  >
                    ${e.pluggedIn ? "CONNECTED" : "IDLE"}
                  </span>
                `}
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${k}</div>
            <div class="kia-tile-sub">Upcoming</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">DTC CODES</div>
            <div
              class="kia-tile-val"
              style="color:${Number.isFinite(C) ? C > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
            >
              ${Number.isFinite(C) ? String(C) : "—"}
            </div>
            <span
              class="vital-pill"
              style=${L(
    Number.isFinite(C) ? C > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
            >
              ${Number.isFinite(C) ? C > 0 ? "FAULT" : "CLEAR" : "N/A"}
            </span>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SYNC</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${w}</div>
            <div class="kia-tile-sub">Telemetry</div>
          </div>
        </div>
      </section>

      <!-- Perimeter & TPMS -->
      <section class="kia-card">
        <div class="kia-card-hdr" style="margin-bottom:8px;">
          <span class="kia-eyebrow">PERIMETER &amp; TPMS</span>
          <span class="kia-badge ${R > 0 ? "danger" : "emerald"}">
            ${R > 0 ? `${R} ALERT` : "ALL SECURED"}
          </span>
        </div>

        <div class="kia-grid-2" style="gap:6px;">
          ${T.map(
    (c) => h`
              <div class="perim-cell ${c.open ? "alert" : ""}">
                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;">
                  <ha-icon
                    icon="mdi:car-door"
                    style="--mdc-icon-size:14px;color:${c.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                  ></ha-icon>
                  ${c.l}
                </span>
                <span style="font-size:9.5px;font-weight:900;color:${c.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${c.open ? "OPEN" : "OK"}
                </span>
              </div>
            `
  )}
        </div>

        ${O.length > 0 ? h`
              <div style="display:grid;grid-template-columns:repeat(${O.length},minmax(0,1fr));gap:6px;margin-top:6px;">
                ${O.map(
    (c) => h`
                    <div class="perim-cell ${c.open ? "alert" : ""}">
                      <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                        <ha-icon icon=${c.ic} style="--mdc-icon-size:13px"></ha-icon>
                        ${c.l}
                      </span>
                      <span style="font-size:9px;font-weight:900;color:${c.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                        ${c.open ? "OPEN" : "OK"}
                      </span>
                    </div>
                  `
  )}
              </div>
            ` : E}

        <div style="display:grid;grid-template-columns:repeat(${z.length},minmax(0,1fr));gap:6px;margin-top:6px;">
          ${z.map(
    (c) => h`
              <div class="tpms-cell kia-num ${c.low ? "alert" : ""}">
                <ha-icon
                  icon="mdi:tire"
                  style="--mdc-icon-size:13px;color:${c.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                ></ha-icon>
                <span>${c.label}</span>
                <span style="color:${c.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${c.pressure !== null ? `${c.pressure} PSI` : c.low ? "LOW" : "OK"}
                </span>
              </div>
            `
  )}
        </div>
      </section>
    </div>
  `;
}
function Ti(a, e) {
  var Le, Re, Q, V;
  const t = e.prefix, i = e.currency, r = { $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" }[i] || i, s = e.str(`device_tracker.${t}_location`).toLowerCase() === "home", n = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), o = e.cockpitEntity("sensor", "evse_status", `sensor.${t}_evse_status`), d = n ? e.num(n, 0) : 0, m = (o ? e.str(o, "") : "").toLowerCase(), p = ["charging", "in_use", "on", "active", "delivering"].includes(m) || d > 0.5, l = e.charging || s && p, x = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), $ = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), b = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), f = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), N = String((f ? (Re = (Le = e.raw(f)) == null ? void 0 : Le.attributes) == null ? void 0 : Re.source : void 0) || "").toUpperCase(), C = N === "EVSE" || N === "CPH50", v = l && (N === "DCFC" || e.num(`sensor.${t}_ev_charging_power`, 0) > 25), A = l && s && p || !l && C, y = v || !l && N === "DCFC", k = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), w = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), M = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), U = Math.round(e.num(v ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), T = v ? e.dcRate : e.electricityRate, O = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), z = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), R = (O ? (Q = e.raw(O)) == null ? void 0 : Q.attributes : void 0) || {}, L = (z ? (V = e.raw(z)) == null ? void 0 : V.attributes : void 0) || {}, c = Number(R.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), u = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), _ = Number(R.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), I = Number(R.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), K = Number(L.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), F = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), Y = Number(L.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), X = u > 0.5 && F > 0 ? F / u : NaN, W = [];
  d > 0.05 && W.push(`${d.toFixed(1)} kW`), m ? W.push(m.replace(/_/g, " ")) : W.push("Ready");
  const G = [];
  n && G.push({ entity: n, name: "Charger" }), e.raw(`sensor.${t}_ev_charging_power`) && G.push({ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" });
  const Ye = {
    type: "history-graph",
    title: "6-Hour Charge Power (kW)",
    hours_to_show: 6,
    entities: G.length > 0 ? G : [{ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" }]
  };
  return h`
    <div class="kia-studio">
      <!-- Live / Last Charge Session (exact v3.1 4-column grid + EVSE bar + To-Cap footer) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${l ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
          <div style="display:flex;align-items:center;gap:5px;">
            ${A ? h`<span class="kia-badge sky">EVSE</span>` : y ? h`<span class="kia-badge sky">DCFC</span>` : E}
            <span class="kia-badge ${l ? "emerald" : ""}">${l ? "LIVE" : "COMPLETED"}</span>
          </div>
        </div>

        <div class="kia-grid-4" style="gap:7px;">
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">EFF</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-sky)">
              ${k > 0 ? k.toFixed(1) : "—"}
            </div>
            <div class="kia-tile-sub">${e.distUnit}/kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-emerald)">
              ${x.toFixed(1)}
            </div>
            <div class="kia-tile-sub">kWh</div>
          </div>
          <div class="kia-tile" style="padding:7px 5px;">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="font-size:15px;color:var(--kia-accent-amber)">
              ${i}${$.toFixed(2)}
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

        ${e.evseEnabled || n || o ? h`
              <div class="evse-bar">
                <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                  <span
                    style="width:6px;height:6px;border-radius:999px;background:${p ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                  ></span>
                  ${e.evseName}
                </span>
                <span style="color:var(--kia-text-primary);">${W.join(" · ")}</span>
              </div>
            ` : E}

        ${w > 0 ? h`
              <div class="session-ftr">
                <span>
                  To ${U}% ${v ? "DC " : ""}Cap${T > 0 ? ` · ${i}${T.toFixed(v ? 2 : 3)}/kWh` : ""}
                </span>
                <span style="color:var(--kia-text-primary);white-space:nowrap;">
                  +${w.toFixed(1)} kWh · ${i}${M.toFixed(2)}
                </span>
              </div>
            ` : E}
      </section>

      <!-- Weekly / Monthly / YTD Ledger (exact v3.1 colors + Monthly Blended Rate) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
          <span class="kia-badge emerald">
            ${I > 0 ? `${I} SESSION${I === 1 ? "" : "S"} · MO` : "LEDGER READY"}
          </span>
        </div>
        <div class="kia-grid-3" style="gap:7px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS WEEK</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${c.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${K.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
              ${u.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${F.toFixed(2)}
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-amber)">
              ${_.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
            </div>
            <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
              ${i}${Y.toFixed(2)}
            </div>
          </div>
        </div>
        ${Number.isFinite(X) ? h`
              <div class="session-ftr">
                <span>Monthly Blended Rate</span>
                <span style="color:var(--kia-text-primary);">${i}${X.toFixed(3)}/kWh</span>
              </div>
            ` : E}
      </section>

      <!-- Real 6-Hour Charge Power (kW) Native HA History Graph -->
      <kia-ha-card-embed
        .hass=${e.hass}
        .cardConfig=${Ye}
        fallbackText="6-Hour Charge Power graph unavailable."
      ></kia-ha-card-embed>
    </div>
  `;
}
function Li(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), s = e.cockpitEntity("time", "departure_ready_by", `input_datetime.${t}_ready_by`), n = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), o = ue(n), d = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), m = Math.round(e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)), p = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), l = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), x = ue(at(n, -d));
  return h`
    <div class="kia-studio">
      <!-- Hero Toggle Header Card -->
      <button
        class="kia-btn dep-hero-toggle ${i ? "active" : ""}"
        @click=${() => {
    g(a, "medium"), e.setEntityValue("switch", "departure_planner", !i, `input_boolean.${t}_departure_enabled`);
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
    g(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !0, `input_boolean.${t}_departure_weekdays`);
  }}
            >
              Weekdays
            </button>
            <button
              class="kia-btn dep-chip ${r ? "" : "active-sky"}"
              style="height:24px;padding:0 10px;font-size:9.5px;${r ? "" : "background:color-mix(in srgb,var(--kia-accent-sky) 18%,transparent);border-color:color-mix(in srgb,var(--kia-accent-sky) 50%,transparent);color:var(--kia-accent-sky);"}"
              @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !1, `input_boolean.${t}_departure_weekdays`);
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
    g(a, "light"), e.setEntityValue("time", "departure_ready_by", at(n, -15), `input_datetime.${t}_ready_by`);
  }}
          >
            -15m
          </button>
          <button
            class="kia-btn kia-num"
            style="height:36px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:16px;font-weight:900;color:var(--kia-text-primary);width:100%;"
            @click=${() => {
    g(a, "light"), Mi(a, s);
  }}
          >
            ${o}
          </button>
          <button
            class="kia-btn kia-pill-btn"
            style="height:36px;border-radius:999px;font-size:11px;"
            @click=${() => {
    g(a, "light"), e.setEntityValue("time", "departure_ready_by", at(n, 15), `input_datetime.${t}_ready_by`);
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
    (b) => h`
              <button
                class="kia-btn dep-chip ${n.startsWith(b.val.slice(0, 5)) ? "active" : ""}"
                @click=${() => {
      g(a, "light"), e.setEntityValue("time", "departure_ready_by", b.val, `input_datetime.${t}_ready_by`);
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
              @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.max(62, m - 1), `input_number.${t}_departure_temp`);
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
              @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_target_temp", Math.min(82, m + 1), `input_number.${t}_departure_temp`);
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
    g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, d - 5), `input_number.${t}_departure_lead`);
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-sky);"
            >
              ${d} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, d + 5), `input_number.${t}_departure_lead`);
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
    g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.max(0, p - 5), `input_number.${t}_departure_buffer`);
  }}
            >
              <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
            </button>
            <div
              class="kia-num"
              style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:14px;font-weight:900;color:var(--kia-accent-emerald);"
            >
              ${p} min
            </div>
            <button
              class="kia-btn kia-step-btn"
              style="width:34px;height:34px;"
              @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.min(60, p + 5), `input_number.${t}_departure_buffer`);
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
    g(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((l - 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${l.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    g(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((l + 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${x}</strong>
          (${m}${e.tempUnit}) · Charging finishes ${p}m before
          <strong style="color:var(--kia-accent-emerald)">${o}</strong>.
        </div>
      </section>
    </div>
  `;
}
function Ri(a, e) {
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), r = (i == null ? void 0 : i.attributes) || {}, s = e.geocodedLocation, n = Number(r.latitude), o = Number(r.longitude), d = Number.isFinite(n) && Number.isFinite(o), m = d ? `https://maps.google.com/?q=${n},${o}` : "", l = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 16,
    aspect_ratio: "4:3",
    entities: [{ entity: `device_tracker.${t}_location` }]
  };
  return h`
    <div class="kia-studio">
      <!-- Real Interactive Native Home Assistant Map -->
      <kia-ha-card-embed
        style="--kia-embed-radius:20px;"
        .hass=${e.hass}
        .cardConfig=${l}
        fallbackText="Interactive Home Assistant map unavailable."
      ></kia-ha-card-embed>

      <!-- Parked Status + Human-Readable Geocoded Address + SECURED/UNLOCKED Badge -->
      <section class="kia-card" style="padding:13px 15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;">
          <div style="min-width:0;text-align:left;">
            <div style="font-size:13.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${s.primaryTitle}
            </div>
            <div
              style="font-size:11px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
            >
              ${s.subtitle}
            </div>
          </div>
          <span class="kia-badge ${e.locked ? "emerald" : "amber"}">${e.locked ? "SECURED" : "UNLOCKED"}</span>
        </div>
      </section>

      <!-- Flash Lights + Horn & Lights (exact v3.1 pill buttons) -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn"
          style="height:44px;border-radius:999px;"
          @click=${() => {
    g(a, "light"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    });
  }}
        >
          <ha-icon icon="mdi:alarm-light-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-sky)"></ha-icon>
          Flash Lights
        </button>

        <button
          class="kia-btn kia-pill-btn"
          style="height:44px;border-radius:999px;"
          @click=${() => {
    window.confirm(`Sound ${e.liveVehicleName} horn and flash lights?`) && (g(a, "heavy"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_horn_and_lights`
    }));
  }}
        >
          <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-amber)"></ha-icon>
          Horn &amp; Lights
        </button>
      </div>

      <!-- Open Directions + Force Refresh -->
      <div class="kia-grid-2">
        ${d ? h`
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                style="height:38px;border-radius:999px;"
                href=${m}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:map-search-outline" style="--mdc-icon-size:16px"></ha-icon>
                Directions
              </a>
            ` : E}
        <button
          class="kia-btn kia-pill-btn"
          style="height:38px;border-radius:999px;${d ? "" : "grid-column:1 / -1;"}"
          @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
        >
          <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
          Refresh GPS
        </button>
      </div>
    </div>
  `;
}
function Fi(a, e) {
  const t = e.prefix, i = e.liveVehicleName, r = e.heroImage, s = e.themeMode, n = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), o = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), d = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), m = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), p = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), l = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), x = e.currency, $ = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), b = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), f = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), N = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ], C = 731, v = 324, A = p > 5 ? p : 27.6, y = l > 10 ? l : 46, k = A / 100 * C, w = y / 100 * v, M = d.toLowerCase() === "right", U = M ? 12 : -12, T = M ? C - 74 : 74, O = M ? T - 12 : T + 12, z = M ? `M ${O} 196 C ${O - 18} 256, ${Math.min(C - 110, k + 52)} ${Math.max(w + 76, 232)}, ${k + 20} ${w + 32} C ${k + 12} ${w + 16}, ${k + 6} ${w + 6}, ${k} ${w}` : `M ${O} 196 C ${O + 18} 256, ${Math.max(110, k - 52)} ${Math.max(w + 76, 232)}, ${k - 20} ${w + 32} C ${k - 12} ${w + 16}, ${k - 6} ${w + 6}, ${k} ${w}`, R = M ? `M ${C + 8} 242 C ${C - 64} 256, ${Math.min(C - 90, k + 72)} 240, ${k + 30} ${w + 34} C ${k + 18} ${w + 18}, ${k + 9} ${w + 6}, ${k} ${w}` : `M -8 242 C 64 256, ${Math.max(90, k - 72)} 240, ${k - 30} ${w + 34} C ${k - 18} ${w + 18}, ${k - 9} ${w + 6}, ${k} ${w}`, L = (u) => H`
    <path d=${u} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${u} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${u} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${u} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `, c = s === "Light" ? "ALABASTER" : s === "Dark" ? "MIDNIGHT" : "AUTO · LIVE";
  return h`
    <div class="kia-studio">
      <!-- 1. Live Hero & Port Calibration Mini-Preview (exact v3.1) -->
      <section class="cfg-preview-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
          <span class="kia-eyebrow">LIVE HERO PREVIEW · ${i}</span>
          <span class="kia-badge amber kia-num">
            Port ${A.toFixed(1)}%, ${y.toFixed(1)}% · ${M ? "Right" : "Left"}
          </span>
        </div>
        <div class="cfg-preview-stage">
          <img class="cfg-preview-img" src=${r} alt=${i} />
          <svg class="cfg-preview-svg" viewBox="0 0 731 324">
            ${n === "Wallbox" ? H`
                  <rect x=${T - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                  <rect x=${T - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                  <rect x=${T - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                  <circle cx=${T} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                  <circle cx=${T} cy="143" r="4" fill="#86efac" />
                  ${L(z)}
                  <path d="M ${k + U} ${w + 11} L ${k + U * 0.25} ${w + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
                ` : n === "Tether" ? H`
                    ${L(R)}
                    <path d="M ${k + U} ${w + 11} L ${k + U * 0.25} ${w + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                  ` : H`
                    <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                    <g transform="translate(${k} ${w})">
                      <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                      <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                    </g>
                  `}
            <circle cx=${k} cy=${w} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
            <circle cx=${k} cy=${w} r="2.8" fill="#86efac" />
            <line
              x1=${k}
              y1="0"
              x2=${k}
              y2=${v}
              stroke-width=${m ? 1.5 : 0.9}
              stroke-dasharray="5 5"
              opacity=${m ? 0.85 : 0.38}
              stroke="var(--kia-accent-amber)"
            />
            <line
              x1="0"
              y1=${w}
              x2=${C}
              y2=${w}
              stroke-width=${m ? 1.5 : 0.9}
              stroke-dasharray="5 5"
              opacity=${m ? 0.85 : 0.38}
              stroke="var(--kia-accent-amber)"
            />
            <circle
              cx=${k}
              cy=${w}
              r="18"
              fill="none"
              stroke-width=${m ? 2 : 1.2}
              opacity=${m ? 0.95 : 0.48}
              stroke="var(--kia-accent-amber)"
            />
          </svg>
        </div>
      </section>

      <!-- 2. Appearance & Theme -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
          <span class="kia-badge sky">${c}</span>
        </div>
        <div class="kia-grid-3" style="gap:6px;">
          ${[
    { m: "Auto", ic: "mdi:theme-light-dark" },
    { m: "Dark", ic: "mdi:weather-night" },
    { m: "Light", ic: "mdi:white-balance-sunny" }
  ].map(
    (u) => h`
              <button
                class="kia-btn kia-pill-btn ${s === u.m ? "active-sky" : ""}"
                style="height:32px;font-size:10.5px;"
                @click=${() => {
      g(a, "light"), e.setEntityValue("select", "theme_mode", u.m, `input_select.${t}_theme_mode`);
    }}
              >
                <ha-icon icon=${u.ic} style="--mdc-icon-size:14px"></ha-icon>
                ${u.m}
              </button>
            `
  )}
        </div>
      </section>

      <!-- 3. Charging Visual, Cable Side, Crosshair & Equal Model Pickers -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
        <div class="kia-eyebrow">CHARGING VISUAL &amp; PORT</div>
        <div class="kia-grid-3" style="gap:6px;">
          ${[
    { st: "Tether", ic: "mdi:sine-wave" },
    { st: "Wallbox", ic: "mdi:ev-station" },
    { st: "Beacon", ic: "mdi:broadcast" }
  ].map(
    (u) => h`
              <button
                class="kia-btn kia-pill-btn ${n === u.st ? "active-emerald" : ""}"
                style="height:32px;font-size:10.5px;"
                @click=${() => {
      g(a, "light"), e.setEntityValue("select", "charge_animation_style", u.st, `input_select.${t}_charge_anim_style`);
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
            class="kia-btn kia-pill-btn ${d === "Left" ? "active-sky" : ""}"
            style="height:32px;font-size:10px;padding:0 4px;"
            @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`);
  }}
          >
            <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:14px"></ha-icon>
            Cable Left
          </button>
          <button
            class="kia-btn kia-pill-btn ${d === "Right" ? "active-sky" : ""}"
            style="height:32px;font-size:10px;padding:0 4px;"
            @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`);
  }}
          >
            <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:14px"></ha-icon>
            Cable Right
          </button>
          <button
            class="kia-btn kia-pill-btn ${m ? "active-amber" : ""}"
            style="height:32px;font-size:10px;padding:0 4px;"
            @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !m, `input_boolean.${t}_calibrate_port`);
  }}
          >
            <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:14px"></ha-icon>
            Crosshair
          </button>
        </div>

        <div class="kia-grid-4" style="gap:6px;">
          ${N.map(
    (u) => h`
              <button
                class="kia-btn kia-pill-btn ${i.toLowerCase() === u.label.toLowerCase() ? "active-sky" : ""}"
                style="height:28px;font-size:10px;padding:0 4px;"
                @click=${() => {
      g(a, "medium"), e.callCockpit("apply_model_preset", { model: u.id });
    }}
              >
                ${u.label}
              </button>
            `
  )}
        </div>
      </section>

      <!-- 4. Port X / Y Sliders + Editable Vehicle Name & Custom Hero Image Path -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;">
            <span>Port Horizontal (X)</span>
            <span class="kia-num">${A.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="95"
            step="0.2"
            .value=${String(A)}
            @change=${(u) => {
    const _ = Number(u.target.value);
    e.setEntityValue("number", "charge_port_x_offset", _, `input_number.${t}_port_x`);
  }}
          />
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-top:4px;">
            <span>Port Vertical (Y)</span>
            <span class="kia-num">${y.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            step="0.2"
            .value=${String(y)}
            @change=${(u) => {
    const _ = Number(u.target.value);
    e.setEntityValue("number", "charge_port_y_offset", _, `input_number.${t}_port_y`);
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
    const _ = u.target.value.trim();
    _ && e.callCockpit("update_config", { vehicle_name: _ });
  }}
            />
          </div>
          <div class="cfg-field">
            <label for="kia-cfg-hero">Hero Image Path</label>
            <input
              id="kia-cfg-hero"
              type="text"
              .value=${r}
              placeholder="/local/ev9/hero.png"
              @change=${(u) => {
    const _ = u.target.value.trim();
    _ && e.callCockpit("update_config", { hero_image: _ });
  }}
            />
          </div>
        </div>
      </section>

      <!-- 5. Closure Alerts & Currency (uses fixed currency_symbol native slug!) -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:7px;">
        <div class="kia-eyebrow">CLOSURE ALERTS &amp; CURRENCY</div>
        <div class="kia-grid-2" style="gap:6px;">
          ${[
    { cs: "Silhouette Pins", ic: "mdi:map-marker-radius-outline" },
    { cs: "Universal Pill", ic: "mdi:tag-outline" }
  ].map(
    (u) => h`
              <button
                class="kia-btn kia-pill-btn ${o === u.cs ? "active-sky" : ""}"
                style="height:32px;font-size:10.5px;"
                @click=${() => {
      g(a, "light"), e.setEntityValue("select", "closure_indicator_style", u.cs, `input_select.${t}_closure_style`);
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
    (u) => h`
              <button
                class="kia-btn kia-pill-btn ${x === u ? "active-emerald" : ""}"
                style="height:30px;padding:0;font-size:11px;"
                @click=${() => {
      g(a, "light"), e.setEntityValue("select", "currency_symbol", u, `input_select.${t}_currency`);
    }}
              >
                ${u}
              </button>
            `
  )}
        </div>
      </section>

      <!-- 6. Pack, Energy Rates & Alerts -->
      <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
          <button
            class="kia-btn kia-badge ${$ ? "emerald" : ""}"
            @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "alerts", !$, `input_boolean.${t}_notifications`);
  }}
          >
            ${$ ? "Push Alerts ON" : "Push Alerts OFF"}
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
    const _ = Number(u.target.value);
    Number.isFinite(_) && e.callCockpit("update_config", { battery_kwh: _ });
  }}
            />
          </div>
          <div class="cfg-field">
            <label for="kia-cfg-acrate">AC Rate (${x})</label>
            <input
              id="kia-cfg-acrate"
              type="number"
              step="0.005"
              min="0"
              max="2"
              .value=${String(e.electricityRate)}
              @change=${(u) => {
    const _ = Number(u.target.value);
    Number.isFinite(_) && e.callCockpit("update_config", { electricity_rate: _ });
  }}
            />
          </div>
          <div class="cfg-field">
            <label for="kia-cfg-dcrate">DC Rate (${x})</label>
            <input
              id="kia-cfg-dcrate"
              type="number"
              step="0.01"
              min="0"
              max="3"
              .value=${String(e.dcRate)}
              @change=${(u) => {
    const _ = Number(u.target.value);
    Number.isFinite(_) && e.callCockpit("update_config", { dc_rate: _ });
  }}
            />
          </div>
        </div>

        <!-- Home Charger Power: 1-Tap Level 2 Breaker Presets + Fine Stepper (no fiddly slider) -->
        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:11px;font-weight:800;">Home Charger Power</span>
            <div style="width:130px;">
              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease home charger power"
                  @click=${() => {
    g(a, "light");
    const u = Math.max(1.4, Number((f - 0.2).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", u, `input_number.${t}_home_charge_kw`);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
                </button>
                <span class="kia-step-val kia-num" style="font-size:11.5px;">${f.toFixed(1)} kW</span>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase home charger power"
                  @click=${() => {
    g(a, "light");
    const u = Math.min(19.2, Number((f + 0.2).toFixed(1)));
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
    (u) => h`
                <button
                  class="kia-btn kia-pill-btn kia-num ${Math.abs(f - u) < 0.09 ? "active-sky" : ""}"
                  style="height:28px;font-size:10px;padding:0 2px;"
                  @click=${() => {
      g(a, "light"), e.setEntityValue("number", "home_charge_rate", u, `input_number.${t}_home_charge_kw`);
    }}
                >
                  ${u} kW
                </button>
              `
  )}
          </div>
        </div>

        <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills (no fiddly slider) -->
        <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:11px;font-weight:800;">Low 12V Warning Threshold</span>
            <span class="kia-badge amber kia-num">${b}%</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
            ${[50, 55, 60, 65, 70].map(
    (u) => h`
                <button
                  class="kia-btn kia-pill-btn kia-num ${b === u ? "active-amber" : ""}"
                  style="height:30px;font-size:10.5px;padding:0;"
                  @click=${() => {
      g(a, "light"), e.setEntityValue("number", "low_12v_warning_threshold", u, `input_number.${t}_low_12v`);
    }}
                >
                  ${u}%
                </button>
              `
  )}
          </div>
        </div>
      </section>

      <!-- 7. Smart Home Charger (EVSE) Auto-Detect & Live Controls -->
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
    g(a, "medium"), e.callCockpit("auto_detect_evse");
  }}
          >
            <ha-icon icon="mdi:radar" style="--mdc-icon-size:15px"></ha-icon>
            Auto-Detect
          </button>

          <button
            class="kia-btn kia-pill-btn ${e.evseEnabled ? "active-emerald" : ""}"
            style="height:36px;border-radius:12px;"
            @click=${() => {
    g(a, "light"), e.callCockpit("update_config", { evse_enabled: !e.evseEnabled });
  }}
          >
            <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:15px"></ha-icon>
            ${e.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
          </button>
        </div>

        ${e.evseEnabled ? h`
              <div class="cfg-input-grid">
                <div class="cfg-field">
                  <label for="kia-cfg-evse-brand">Charger Brand</label>
                  <select
                    id="kia-cfg-evse-brand"
                    .value=${e.evsePreset}
                    @change=${(u) => {
    const _ = u.target.value;
    e.callCockpit("update_config", { evse_preset: _ });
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
    (u) => h`<option value=${u.id} ?selected=${e.evsePreset === u.id}>${u.lbl}</option>`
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
    const _ = u.target.value.trim().toLowerCase();
    e.callCockpit("update_config", { evse_prefix: _ });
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
    const _ = u.target.value.trim();
    _ && e.callCockpit("update_config", { evse_name: _ });
  }}
                />
              </div>
            ` : E}
      </section>
    </div>
  `;
}
var Di = Object.defineProperty, Hi = Object.getOwnPropertyDescriptor, lt = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Hi(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Di(e, t, r), r;
};
const Ui = ["EV9", "EV6", "Niro EV", "EV3"], Vi = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let Pe = class extends ne {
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
    const a = qe(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/local/ev9/hero.png", r = this.config.theme_mode || "Auto", s = this.config.layout || "auto", n = this.config.view || "cockpit";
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
              ` : E}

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
              ${Ui.map(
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
              ${Vi.map(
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
Pe.styles = [
  Ft,
  he`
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
lt([
  ee({ attribute: !1 })
], Pe.prototype, "hass", 2);
lt([
  ee({ attribute: !1 })
], Pe.prototype, "config", 2);
Pe = lt([
  ct("kia-ev-cockpit-editor")
], Pe);
var Ii = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, Te = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Wi(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Ii(e, t, r), r;
};
let de = null;
function ji() {
  if (de) return de;
  const a = window.loadCardHelpers;
  return typeof a != "function" ? (de = Promise.resolve(null), de) : (de = a().catch(() => null), de);
}
let oe = class extends ne {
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
    const e = ++this._buildSeq, t = await ji();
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
    return h`
      <div class="embed-host">
        ${this._failed ? h`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
};
oe.styles = he`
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
Te([
  ee({ attribute: !1 })
], oe.prototype, "hass", 2);
Te([
  ee({ attribute: !1 })
], oe.prototype, "cardConfig", 2);
Te([
  ee({ type: String })
], oe.prototype, "fallbackText", 2);
Te([
  _i()
], oe.prototype, "_failed", 2);
oe = Te([
  ct("kia-ha-card-embed")
], oe);
var Bi = Object.defineProperty, Ki = Object.getOwnPropertyDescriptor, dt = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Ki(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Bi(e, t, r), r;
};
let Me = class extends ne {
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(a) {
    const e = qe(a)[0];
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
    const e = new St(this.hass, this.config);
    this._syncThemeAttr(e.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return h``;
    const a = new St(this.hass, this.config);
    switch (this.config.view || "cockpit") {
      case "climate":
        return Ni(this, a);
      case "charging":
        return Oi(this, a);
      case "diagnostics":
        return zi(this, a);
      case "analytics":
        return Ti(this, a);
      case "departure":
        return Li(this, a);
      case "location":
        return Ri(this, a);
      case "config":
        return Fi(this, a);
      case "cockpit":
      default:
        return Si(this, a);
    }
  }
};
Me.styles = [
  Ft,
  $i,
  Ai,
  Pi
];
dt([
  ee({ attribute: !1 })
], Me.prototype, "hass", 2);
dt([
  ee({ attribute: !1 })
], Me.prototype, "config", 2);
Me = dt([
  ct("kia-ev-cockpit-card")
], Me);
const Gi = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class qi extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = qe(e == null ? void 0 : e.hass), r = t.vehicle_prefix ? {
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
    }, n = t.vehicle_prefix ? [] : i.filter((d) => d.prefix !== r.prefix), o = [
      {
        title: s.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: !0,
        cards: [{ ...s, view: "cockpit" }]
      },
      ...n.map((d) => ({
        title: d.name,
        path: `cockpit-${d.prefix}`,
        icon: "mdi:car-electric",
        panel: !0,
        cards: [
          {
            type: "custom:kia-ev-cockpit-card",
            vehicle_prefix: d.prefix,
            vehicle_name: d.name,
            hero_image: d.heroImage,
            theme_mode: t.theme_mode || "Auto",
            layout: t.layout || "auto",
            view: "cockpit"
          }
        ]
      })),
      ...Gi.map((d) => ({
        title: d.title,
        path: d.path,
        icon: d.icon,
        subview: !0,
        panel: !0,
        cards: [{ ...s, view: d.path }]
      }))
    ];
    return {
      title: `${s.vehicle_name} Cockpit`,
      views: o
    };
  }
}
class Yi extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = qe(e == null ? void 0 : e.hass)[0], r = (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase();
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
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", qi);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", Yi);
const Ke = window;
Ke.customCards = Ke.customCards || [];
Ke.customCards.some((a) => a.type === "kia-ev-cockpit-card") || Ke.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor & 7 native HA subviews.",
  preview: !0
});
export {
  Me as KiaEvCockpitCard
};
