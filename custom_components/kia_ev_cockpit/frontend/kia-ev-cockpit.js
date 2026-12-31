/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ct = globalThis, jt = Ct.ShadowRoot && (Ct.ShadyCSS === void 0 || Ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Kt = Symbol(), pi = /* @__PURE__ */ new WeakMap();
let Mi = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Kt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (jt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = pi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && pi.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Gi = (a) => new Mi(typeof a == "string" ? a : a + "", void 0, Kt), Ue = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, r, s) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[s + 1], a[0]);
  return new Mi(t, a, Kt);
}, Yi = (a, e) => {
  if (jt) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), r = Ct.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = t.cssText, a.appendChild(i);
  }
}, ui = jt ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Gi(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: qi, defineProperty: Xi, getOwnPropertyDescriptor: Qi, getOwnPropertyNames: Zi, getOwnPropertySymbols: Ji, getPrototypeOf: ea } = Object, Ee = globalThis, mi = Ee.trustedTypes, ta = mi ? mi.emptyScript : "", Ut = Ee.reactiveElementPolyfillSupport, ot = (a, e) => a, St = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? ta : null;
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
} }, Gt = (a, e) => !qi(a, e), gi = { attribute: !0, type: String, converter: St, reflect: !1, useDefault: !1, hasChanged: Gt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Ee.litPropertyMetadata ?? (Ee.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let qe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = gi) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, t);
      r !== void 0 && Xi(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: r, set: s } = Qi(this.prototype, e) ?? { get() {
      return this[t];
    }, set(n) {
      this[t] = n;
    } };
    return { get: r, set(n) {
      const c = r == null ? void 0 : r.call(this);
      s == null || s.call(this, n), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? gi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ot("elementProperties"))) return;
    const e = ea(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ot("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ot("properties"))) {
      const t = this.properties, i = [...Zi(t), ...Ji(t)];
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
      for (const r of i) t.unshift(ui(r));
    } else e !== void 0 && t.push(ui(e));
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
    return Yi(e, this.constructor.elementStyles), e;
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
      const n = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : St).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var s, n;
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const c = i.getPropertyOptions(r), l = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((s = c.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? c.converter : St;
      this._$Em = r;
      const v = l.fromAttribute(t, c.type);
      this[r] = v ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? v, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, r = !1, s) {
    var n;
    if (e !== void 0) {
      const c = this.constructor;
      if (r === !1 && (s = this[e]), i ?? (i = c.getPropertyOptions(e)), !((i.hasChanged ?? Gt)(s, t) || i.useDefault && i.reflect && s === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(c._$Eu(e, i)))) return;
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
        const { wrapped: c } = n, l = this[s];
        c !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, n, l);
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
qe.elementStyles = [], qe.shadowRootOptions = { mode: "open" }, qe[ot("elementProperties")] = /* @__PURE__ */ new Map(), qe[ot("finalized")] = /* @__PURE__ */ new Map(), Ut == null || Ut({ ReactiveElement: qe }), (Ee.reactiveElementVersions ?? (Ee.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct = globalThis, hi = (a) => a, Et = ct.trustedTypes, bi = Et ? Et.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Ni = "$lit$", Se = `lit$${Math.random().toFixed(9).slice(2)}$`, Oi = "?" + Se, ia = `<${Oi}>`, Ve = document, lt = () => Ve.createComment(""), dt = (a) => a === null || typeof a != "object" && typeof a != "function", Yt = Array.isArray, aa = (a) => Yt(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", It = `[ 	
\f\r]`, rt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, vi = /-->/g, ki = />/g, Oe = RegExp(`>|${It}(?:([^\\s"'>=/]+)(${It}*=${It}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), fi = /'/g, xi = /"/g, Ti = /^(?:script|style|textarea|title)$/i, zi = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), d = zi(1), re = zi(2), Xe = Symbol.for("lit-noChange"), y = Symbol.for("lit-nothing"), yi = /* @__PURE__ */ new WeakMap(), Pe = Ve.createTreeWalker(Ve, 129);
function Pi(a, e) {
  if (!Yt(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return bi !== void 0 ? bi.createHTML(e) : e;
}
const ra = (a, e) => {
  const t = a.length - 1, i = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = rt;
  for (let c = 0; c < t; c++) {
    const l = a[c];
    let v, u, p = -1, b = 0;
    for (; b < l.length && (n.lastIndex = b, u = n.exec(l), u !== null); ) b = n.lastIndex, n === rt ? u[1] === "!--" ? n = vi : u[1] !== void 0 ? n = ki : u[2] !== void 0 ? (Ti.test(u[2]) && (r = RegExp("</" + u[2], "g")), n = Oe) : u[3] !== void 0 && (n = Oe) : n === Oe ? u[0] === ">" ? (n = r ?? rt, p = -1) : u[1] === void 0 ? p = -2 : (p = n.lastIndex - u[2].length, v = u[1], n = u[3] === void 0 ? Oe : u[3] === '"' ? xi : fi) : n === xi || n === fi ? n = Oe : n === vi || n === ki ? n = rt : (n = Oe, r = void 0);
    const _ = n === Oe && a[c + 1].startsWith("/>") ? " " : "";
    s += n === rt ? l + ia : p >= 0 ? (i.push(v), l.slice(0, p) + Ni + l.slice(p) + Se + _) : l + Se + (p === -2 ? c : _);
  }
  return [Pi(a, s + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class pt {
  constructor({ strings: e, _$litType$: t }, i) {
    let r;
    this.parts = [];
    let s = 0, n = 0;
    const c = e.length - 1, l = this.parts, [v, u] = ra(e, t);
    if (this.el = pt.createElement(v, i), Pe.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (r = Pe.nextNode()) !== null && l.length < c; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const p of r.getAttributeNames()) if (p.endsWith(Ni)) {
          const b = u[n++], _ = r.getAttribute(p).split(Se), L = /([.?@])?(.*)/.exec(b);
          l.push({ type: 1, index: s, name: L[2], strings: _, ctor: L[1] === "." ? na : L[1] === "?" ? oa : L[1] === "@" ? ca : Mt }), r.removeAttribute(p);
        } else p.startsWith(Se) && (l.push({ type: 6, index: s }), r.removeAttribute(p));
        if (Ti.test(r.tagName)) {
          const p = r.textContent.split(Se), b = p.length - 1;
          if (b > 0) {
            r.textContent = Et ? Et.emptyScript : "";
            for (let _ = 0; _ < b; _++) r.append(p[_], lt()), Pe.nextNode(), l.push({ type: 2, index: ++s });
            r.append(p[b], lt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Oi) l.push({ type: 2, index: s });
      else {
        let p = -1;
        for (; (p = r.data.indexOf(Se, p + 1)) !== -1; ) l.push({ type: 7, index: s }), p += Se.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = Ve.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Qe(a, e, t = a, i) {
  var n, c;
  if (e === Xe) return e;
  let r = i !== void 0 ? (n = t._$Co) == null ? void 0 : n[i] : t._$Cl;
  const s = dt(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== s && ((c = r == null ? void 0 : r._$AO) == null || c.call(r, !1), s === void 0 ? r = void 0 : (r = new s(a), r._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = r : t._$Cl = r), r !== void 0 && (e = Qe(a, r._$AS(a, e.values), r, i)), e;
}
class sa {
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
    const { el: { content: t }, parts: i } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? Ve).importNode(t, !0);
    Pe.currentNode = r;
    let s = Pe.nextNode(), n = 0, c = 0, l = i[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let v;
        l.type === 2 ? v = new mt(s, s.nextSibling, this, e) : l.type === 1 ? v = new l.ctor(s, l.name, l.strings, this, e) : l.type === 6 && (v = new la(s, this, e)), this._$AV.push(v), l = i[++c];
      }
      n !== (l == null ? void 0 : l.index) && (s = Pe.nextNode(), n++);
    }
    return Pe.currentNode = Ve, r;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class mt {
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
    e = Qe(this, e, t), dt(e) ? e === y || e == null || e === "" ? (this._$AH !== y && this._$AR(), this._$AH = y) : e !== this._$AH && e !== Xe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : aa(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== y && dt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ve.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var s;
    const { values: t, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = pt.createElement(Pi(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === r) this._$AH.p(t);
    else {
      const n = new sa(r, this), c = n.u(this.options);
      n.p(t), this.T(c), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = yi.get(e.strings);
    return t === void 0 && yi.set(e.strings, t = new pt(e)), t;
  }
  k(e) {
    Yt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, r = 0;
    for (const s of e) r === t.length ? t.push(i = new mt(this.O(lt()), this.O(lt()), this, this.options)) : i = t[r], i._$AI(s), r++;
    r < t.length && (this._$AR(i && i._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = hi(e).nextSibling;
      hi(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Mt {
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
    if (s === void 0) e = Qe(this, e, t, 0), n = !dt(e) || e !== this._$AH && e !== Xe, n && (this._$AH = e);
    else {
      const c = e;
      let l, v;
      for (e = s[0], l = 0; l < s.length - 1; l++) v = Qe(this, c[i + l], t, l), v === Xe && (v = this._$AH[l]), n || (n = !dt(v) || v !== this._$AH[l]), v === y ? e = y : e !== y && (e += (v ?? "") + s[l + 1]), this._$AH[l] = v;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === y ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class na extends Mt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === y ? void 0 : e;
  }
}
class oa extends Mt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== y);
  }
}
class ca extends Mt {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Qe(this, e, t, 0) ?? y) === Xe) return;
    const i = this._$AH, r = e === y && i !== y || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== y && (i === y || r);
    r && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class la {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Qe(this, e);
  }
}
const Ht = ct.litHtmlPolyfillSupport;
Ht == null || Ht(pt, mt), (ct.litHtmlVersions ?? (ct.litHtmlVersions = [])).push("3.3.3");
const da = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const s = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = r = new mt(e.insertBefore(lt(), s), s, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Le = globalThis;
class De extends qe {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = da(t, this.renderRoot, this.renderOptions);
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
    return Xe;
  }
}
var Ai;
De._$litElement$ = !0, De.finalized = !0, (Ai = Le.litElementHydrateSupport) == null || Ai.call(Le, { LitElement: De });
const Wt = Le.litElementPolyfillSupport;
Wt == null || Wt({ LitElement: De });
(Le.litElementVersions ?? (Le.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qt = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pa = { attribute: !0, type: String, converter: St, reflect: !1, hasChanged: Gt }, ua = (a = pa, e, t) => {
  const { kind: i, metadata: r } = t;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), s.set(t.name, a), i === "accessor") {
    const { name: n } = t;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(n, l, a, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, a, c), c;
    } };
  }
  if (i === "setter") {
    const { name: n } = t;
    return function(c) {
      const l = this[n];
      e.call(this, c), this.requestUpdate(n, l, a, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function _e(a) {
  return (e, t) => typeof t == "object" ? ua(a, e, t) : ((i, r, s) => {
    const n = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, i), n ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(a, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ze(a) {
  return _e({ ...a, state: !0, attribute: !1 });
}
const Li = Ue`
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
`, ke = "/kia_ev_cockpit/assets/ev9.png";
function gt(a) {
  if (!(a != null && a.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [i, r] of Object.entries(a.states))
    if (r && i.startsWith("binary_sensor.kia_") && i.endsWith("_cockpit_hybrid_comfort_available")) {
      const s = r.attributes || {}, n = String(s.kia_prefix || "").trim().toLowerCase();
      n && e.set(n, {
        prefix: n,
        name: String(s.vehicle_name || n.toUpperCase()),
        heroImage: String(s.hero_image || ke)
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
        heroImage: ke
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
function oe(a, e) {
  if (e) {
    const s = new CustomEvent("kia-navigate", {
      detail: { view: a },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    if (e.dispatchEvent(s), s.defaultPrevented) return;
  }
  const r = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== r && (window.history.pushState(null, "", r), window.dispatchEvent(new Event("location-changed")));
}
const _i = /* @__PURE__ */ new WeakMap();
function st(a) {
  if (!a)
    return { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 };
  let e = _i.get(a);
  return e || (e = { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 }, _i.set(a, e)), e;
}
function Te(a) {
  a.timer !== void 0 && (window.clearTimeout(a.timer), a.timer = void 0), a.cleanup && (a.cleanup(), a.cleanup = void 0);
}
function ze(a, e, t, i = "light") {
  return {
    onPointerDown: (r) => {
      if (r.button !== 0 && r.pointerType === "mouse") return;
      const s = st(r.currentTarget);
      if (Te(s), s.active = !0, s.held = !1, s.startX = r.clientX, s.startY = r.clientY, t) {
        const n = () => {
          Te(s), s.active = !1, s.held && (s.suppressClickUntil = Date.now() + 650, s.held = !1);
        };
        window.addEventListener("pointerup", n, { capture: !0, passive: !0 }), window.addEventListener("pointercancel", n, { capture: !0, passive: !0 }), window.addEventListener("touchend", n, { capture: !0, passive: !0 }), window.addEventListener("touchcancel", n, { capture: !0, passive: !0 }), s.cleanup = () => {
          window.removeEventListener("pointerup", n, { capture: !0 }), window.removeEventListener("pointercancel", n, { capture: !0 }), window.removeEventListener("touchend", n, { capture: !0 }), window.removeEventListener("touchcancel", n, { capture: !0 });
        }, s.timer = window.setTimeout(() => {
          Te(s), s.active && (s.held = !0, s.active = !1, s.suppressClickUntil = Date.now() + 650, g(a, "medium"), t());
        }, 550);
      }
    },
    onPointerMove: (r) => {
      const s = st(r.currentTarget);
      s.active && Math.hypot(r.clientX - s.startX, r.clientY - s.startY) > 12 && (s.active = !1, Te(s));
    },
    onPointerUp: (r) => {
      const s = st(r.currentTarget);
      Te(s), s.active = !1, s.held && (s.suppressClickUntil = Date.now() + 650, s.held = !1);
    },
    onPointerCancel: (r) => {
      const s = st(r.currentTarget);
      Te(s), s.active = !1, s.held = !1;
    },
    onClick: (r) => {
      const s = st(r.currentTarget);
      if (Te(s), s.active = !1, s.held || Date.now() < s.suppressClickUntil) {
        s.held = !1, s.suppressClickUntil = 0, r.preventDefault(), r.stopPropagation();
        return;
      }
      g(a, i), e();
    },
    onContextMenu: (r) => {
      t && r.preventDefault();
    }
  };
}
function Re(a, e) {
  a.dispatchEvent(
    new CustomEvent("kia-confirm", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function Fe(a, e, t = "info") {
  a.dispatchEvent(
    new CustomEvent("kia-toast", {
      detail: { text: e, tone: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function ma(a, e) {
  a.dispatchEvent(
    new CustomEvent("kia-switch-vehicle", {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
const Bt = /* @__PURE__ */ new WeakMap();
function ve(a, e, t) {
  const i = Bt.get(a);
  if (!i) return t;
  const r = i.get(e);
  return r ? Date.now() > r.expiresAt || Math.abs(r.value - t) < 0.05 ? (i.delete(e), t) : r.value : t;
}
function ce(a, e, t, i = 4500) {
  var s;
  let r = Bt.get(a);
  r || (r = /* @__PURE__ */ new Map(), Bt.set(a, r)), r.set(e, { value: t, expiresAt: Date.now() + i }), (s = a.requestUpdate) == null || s.call(a);
}
function Nt(a) {
  var l, v;
  const e = a.key;
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e)) return;
  const t = a.currentTarget;
  if (!t) return;
  const i = Array.from(t.querySelectorAll('[role="tab"]:not([disabled])'));
  if (i.length < 2) return;
  const r = t.getRootNode(), s = i.indexOf((r == null ? void 0 : r.activeElement) || document.activeElement), n = s >= 0 ? s : i.findIndex((u) => u.getAttribute("aria-selected") === "true");
  let c = n;
  e === "ArrowRight" ? c = (n + 1) % i.length : e === "ArrowLeft" ? c = (n - 1 + i.length) % i.length : e === "Home" ? c = 0 : e === "End" && (c = i.length - 1), a.preventDefault(), (l = i[c]) == null || l.focus(), (v = i[c]) == null || v.click();
}
class $i {
  constructor(e, t) {
    this.hass = e, this.config = t, this.entityCache = /* @__PURE__ */ new Map(), this.prefix = (t.vehicle_prefix || "ev9").trim().toLowerCase(), this.vehicleName = (t.vehicle_name || "EV9").trim();
    let i = {}, r = null;
    for (const [l, v] of Object.entries(e.states))
      if (v && l.startsWith("binary_sensor.kia_") && l.endsWith("_cockpit_hybrid_comfort_available")) {
        const u = v.attributes || {}, p = String(u.kia_prefix || "").trim().toLowerCase();
        if (p && p === this.prefix) {
          i = u, r = l;
          break;
        }
      }
    this.matchedMeta = i, this.matchedMetaEntityId = r;
    const s = typeof i.device_slug == "string" ? i.device_slug.trim() : "", n = r ? r.replace(/^binary_sensor\./, "").replace(/_hybrid_comfort_available$/, "") : "", c = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = n || s || `kia_${c || this.prefix}_cockpit`;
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
   * strictly scoped to this vehicle's deviceSlug so multi-EV households never cross-bind.
   */
  cockpitEntity(e, t, i) {
    const r = `${e}:${t}`;
    if (this.entityCache.has(r)) return this.entityCache.get(r);
    const s = `${e}.${this.deviceSlug}_${t}`;
    if (this.hass.states[s])
      return this.entityCache.set(r, s), s;
    if (!this.matchedMetaEntityId) {
      const n = `${e}.kia_`, c = `_cockpit_${t}`, l = Object.keys(this.hass.states).filter(
        (v) => v.startsWith(n) && v.endsWith(c)
      );
      if (l.length === 1)
        return this.entityCache.set(r, l[0]), l[0];
    }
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
    return (typeof this.cockpitMeta.hero_image == "string" ? this.cockpitMeta.hero_image.trim() : "") || this.config.hero_image || ke;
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
      const i = this.num(t, NaN);
      if (Number.isFinite(i) && i > 0) return Math.round(i);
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
    return Array.isArray(e) && e.length > 0 ? e.filter((t) => !!(t && typeof t == "object")).slice(0, 3).map((t, i) => ({
      id: String(t.id || `slot_${i + 1}`),
      name: String(t.name || `Slot ${i + 1}`),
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
    var r, s;
    const e = this.cockpitMeta.wake_guard_blocked ?? this.cockpitMeta.wake_guard_block;
    if (typeof e == "string" && e.trim()) return e.trim();
    const t = this.cockpitEntity("sensor", "api_calls_today"), i = t ? (s = (r = this.raw(t)) == null ? void 0 : r.attributes) == null ? void 0 : s.blocked_reason : void 0;
    return typeof i == "string" ? i.trim() : "";
  }
  get commandFeedback() {
    var i;
    const e = this.cockpitEntity("sensor", "pending_action"), t = (e ? (i = this.raw(e)) == null ? void 0 : i.attributes : void 0) || {};
    return {
      status: String(t.last_status || this.cockpitMeta.last_command_status || ""),
      error: String(t.last_error || this.cockpitMeta.last_command_error || ""),
      ts: Number(t.last_ts || this.cockpitMeta.last_command_ts || 0)
    };
  }
  /** Rolling charging session history ledger (read from KiaMonthlyEnergySensor attributes). */
  get sessionHistory() {
    var i, r;
    const e = this.cockpitEntity("sensor", "monthly_energy", `sensor.${this.prefix}_monthly_kwh`), t = e ? (r = (i = this.raw(e)) == null ? void 0 : i.attributes) == null ? void 0 : r.sessions : void 0;
    return Array.isArray(t) ? t : [];
  }
  /** Lifetime Home Assistant Energy Dashboard accumulators. */
  get lifetimeEnergy() {
    const e = this.cockpitNum("sensor", "lifetime_charging_energy", Number(this.cockpitMeta.lifetime_kwh ?? 0)), t = this.cockpitNum("sensor", "lifetime_home_charging_energy", Number(this.cockpitMeta.lifetime_home_kwh ?? 0)), i = this.cockpitNum("sensor", "lifetime_dc_fast_energy", Number(this.cockpitMeta.lifetime_dcfc_kwh ?? 0)), r = this.cockpitNum("sensor", "lifetime_charging_cost", Number(this.cockpitMeta.lifetime_cost ?? 0));
    return {
      total: Number.isFinite(e) ? e : 0,
      home: Number.isFinite(t) ? t : 0,
      dcfc: Number.isFinite(i) ? i : 0,
      cost: Number.isFinite(r) ? r : 0
    };
  }
  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  get targetTemp() {
    var c;
    const e = this.isFahrenheit, t = e ? 62 : 17, i = e ? 82 : 27, r = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(r) && r >= t && r <= i) return Math.round(r);
    const s = this.raw(`climate.${this.prefix}_climate_control`), n = Number((c = s == null ? void 0 : s.attributes) == null ? void 0 : c.temperature);
    return Number.isFinite(n) && n >= t && n <= i ? Math.round(n) : e ? 72 : 22;
  }
  /** Resolved departure target cabin temperature, bounds-checked for HA °F/°C unit system. */
  get departureTemp() {
    const e = this.isFahrenheit, t = e ? 62 : 17, i = e ? 82 : 27, r = this.cockpitNum("number", "departure_target_temp", NaN, `input_number.${this.prefix}_departure_temp`);
    return Number.isFinite(r) && r >= t && r <= i ? Math.round(r) : e ? 70 : 21;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var i, r;
    const e = (r = (i = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : i.attributes) == null ? void 0 : r.current_temperature;
    if (e == null || e === "") return NaN;
    const t = Number(e);
    return Number.isFinite(t) ? t : NaN;
  }
  /** Outdoor ambient temperature from configured weather entity, Kia sensor, or HA weather.*. */
  get outdoorTemp() {
    var r, s, n;
    const e = this.weatherEntity;
    if (e) {
      const c = this.raw(e), l = e.startsWith("weather.") ? (r = c == null ? void 0 : c.attributes) == null ? void 0 : r.temperature : c == null ? void 0 : c.state, v = Number(l);
      if (Number.isFinite(v)) return v;
    }
    const t = this.raw("weather.home"), i = Number((s = t == null ? void 0 : t.attributes) == null ? void 0 : s.temperature);
    if (Number.isFinite(i)) return i;
    for (const [c, l] of Object.entries(this.hass.states))
      if (c.startsWith("weather.") && ((n = l == null ? void 0 : l.attributes) == null ? void 0 : n.temperature) !== void 0) {
        const v = Number(l.attributes.temperature);
        if (Number.isFinite(v)) return v;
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
    var T;
    const e = this.raw(`device_tracker.${this.prefix}_location`), t = ((e == null ? void 0 : e.state) || "").trim(), i = t.toLowerCase(), r = (e == null ? void 0 : e.attributes) || {}, s = this.raw(`sensor.${this.prefix}_geocoded_location`), n = ((T = s == null ? void 0 : s.attributes) == null ? void 0 : T.address) || {}, c = (...h) => {
      for (const O of h)
        if (typeof O == "string" && O.trim()) return O.trim();
      return "";
    }, l = c(n.city, n.town, n.village, n.hamlet, n.municipality, n.suburb, r.city, r.locality), v = typeof n["ISO3166-2-lvl4"] == "string" ? (n["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "", u = c(v, n.state, r.state, r.region), p = l && u ? `${l}, ${u}` : l || u, b = c(n.amenity, n.shop, n.building, n.leisure), _ = c(n.road), L = !e || ["unavailable", "unknown", ""].includes(i), A = L ? "Offline" : i === "home" ? "Home" : i === "not_home" || i === "away" ? p || "Away" : t.replace(/\b\w/g, (h) => h.toUpperCase()), E = L ? "Location Offline" : i === "home" ? "Parked at Home" : i === "not_home" || i === "away" ? b || p || "Away" : t.replace(/\b\w/g, (h) => h.toUpperCase()), M = [];
    _ && M.push(_), p && E !== p && M.push(p);
    let R = M.join(" · ");
    return !R && s && !["unavailable", "unknown", ""].includes(s.state.toLowerCase()) && (R = s.state.split(",").slice(0, 3).join(", ").trim()), R || (R = "GPS telemetry active"), { shortLabel: A, primaryTitle: E, subtitle: R, cityState: p, road: _ };
  }
  /** Extract raw Kia vehicleStatus payload directly from sensor.<prefix>_data if present. */
  get rawVehicleStatus() {
    var n;
    const e = this.raw(`sensor.${this.prefix}_data`), t = (n = e == null ? void 0 : e.attributes) == null ? void 0 : n.vehicle_data;
    if (!t || typeof t != "object") return {};
    const i = t.lastVehicleInfo, r = (i == null ? void 0 : i.vehicleStatusRpt) || t.vehicleStatusRpt, s = (r == null ? void 0 : r.vehicleStatus) || t.vehicleStatus;
    return s && typeof s == "object" ? s : {};
  }
  /** Per-tire TPMS with live pressure + auto-detected unit (PSI/bar/kPa) from Kia raw payload / backend metadata. */
  get tpmsTires() {
    var c, l, v, u;
    const e = this.cockpitMeta.tpms, t = this.rawVehicleStatus, i = t.tirePressureDetail || {}, r = t.tirePressure || {}, s = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` }
    ];
    return !!((c = e == null ? void 0 : e.fl) != null && c.pressure || (u = (v = (l = i.row1) == null ? void 0 : l.Left) == null ? void 0 : v.tire) != null && u.pressure) || this.has(s[0].bs) && this.has(s[1].bs) || r.frontLeft !== void 0 ? s.map((p) => {
      var h, O;
      const b = e == null ? void 0 : e[p.code], _ = (O = (h = i[p.row]) == null ? void 0 : h[p.side]) == null ? void 0 : O.tire, L = (b == null ? void 0 : b.pressure) ?? (_ == null ? void 0 : _.pressure), A = Number(L), E = String((b == null ? void 0 : b.unit) || (_ == null ? void 0 : _.unit) || (_ == null ? void 0 : _.pressureUnit) || "").trim();
      let M = E || "PSI", R = null;
      Number.isFinite(A) && A > 0 && (E || (M = A < 10 ? "bar" : A > 120 ? "kPa" : "PSI"), R = M.toLowerCase() === "bar" ? Number(A.toFixed(1)) : Math.round(A));
      const T = !!(b != null && b.low) || !!(_ != null && _.pressureLow) || !!r[p.sumKey] || this.isOn(p.bs);
      return { label: p.label, pressure: R, unit: M, low: T };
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
  /** Configured tablet/wide layout ("Auto" | "2-Col Split" | "Hero Focus" | "3-Col Wide"). */
  get tabletLayout() {
    const e = (r) => r === "Auto" || r === "2-Col Split" || r === "Hero Focus" || r === "3-Col Wide", t = this.cockpitStr("select", "tablet_layout", "");
    if (e(t)) return t;
    const i = this.cockpitMeta.tablet_layout;
    return e(i) ? i : "Auto";
  }
  /** Live 4-corner window status (0 = Closed, 1 = Open, 2 = Vented). */
  get windows() {
    const e = this.cockpitMeta.windows, t = this.rawVehicleStatus.windowStatus || {}, i = (r) => {
      const s = Number(r);
      return s === 1 || s === 2 ? s : 0;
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
      const n = Array.isArray(e.daily_counts) ? e.daily_counts.map((l) => Number(l) || 0) : [0, 0, 0, 0, 0, 0, 0], c = Array.isArray(e.history) ? e.history.filter((l) => Array.isArray(l) && l.length === 2) : [];
      return {
        status: String(e.status || "Healthy"),
        soc: typeof e.soc == "number" ? e.soc : i,
        low_threshold: Number(e.low_threshold || 60),
        topups_today: Number(e.topups_today || 0),
        topups_7d: Number(e.topups_7d || 0),
        last_topup: String(e.last_topup || ""),
        daily_counts: n.slice(-7),
        history: c
      };
    }
    const r = Math.round(this.num(`input_number.${this.prefix}_12v_topups_today`, 0)), s = Math.round(this.num(`input_number.${this.prefix}_12v_topups_7d`, 0)) + r;
    return {
      status: this.str(`sensor.${this.prefix}_12v_health_status`, "Healthy"),
      soc: i,
      low_threshold: Math.round(this.num(`input_number.${this.prefix}_low_12v`, 60)),
      topups_today: r,
      topups_7d: s,
      last_topup: this.str(`input_datetime.${this.prefix}_12v_last_topup`, ""),
      daily_counts: [0, 0, 0, 0, 0, 0, r],
      history: i !== null ? [[Math.floor(Date.now() / 1e3), i]] : []
    };
  }
  /** Region-supported remote command capabilities (auto-detected by v4 backend or v3.1 sensors/payload). */
  get capabilities() {
    var _, L;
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
      const A = !!this.raw(`binary_sensor.${this.prefix}_cap_hazard_lights`), E = this.isOn(`binary_sensor.${this.prefix}_cap_hazard_horn`);
      return {
        windows: this.isOn(`binary_sensor.${this.prefix}_cap_windows`),
        charge_port: this.isOn(`binary_sensor.${this.prefix}_cap_charge_port`),
        charging_current: this.isOn(`binary_sensor.${this.prefix}_cap_charging_current`),
        off_peak: this.isOn(`binary_sensor.${this.prefix}_cap_off_peak`),
        hazard_lights: A ? this.isOn(`binary_sensor.${this.prefix}_cap_hazard_lights`) : E,
        horn_lights: A ? this.isOn(`binary_sensor.${this.prefix}_cap_horn_lights`) : E
      };
    }
    const t = this.raw(`sensor.${this.prefix}_data`), i = (_ = t == null ? void 0 : t.attributes) == null ? void 0 : _.vehicle_data, r = !!(i && typeof i == "object" && ("lastVehicleInfo" in i || "vinKey" in i)), s = this.raw(`sensor.${this.prefix}_geocoded_location`), n = ((L = s == null ? void 0 : s.attributes) == null ? void 0 : L.address) || {}, c = String(n.country_code || "").trim().toLowerCase(), l = c === "ca", v = c === "us" || r, u = c === "br", p = !!(i && typeof i == "object" && !r && ("vehicleStatus" in i || "State" in i)) || this.has(`binary_sensor.${this.prefix}_front_left_window`), b = !r && !l && (v || p);
    return {
      windows: !v && !l && p,
      charge_port: !v && !l && !u && p,
      charging_current: !v && !l && p,
      off_peak: !v && (l || p),
      hazard_lights: b,
      horn_lights: b && !u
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
    const s = this.cockpitEntity(e, t, r);
    if (!s) return;
    const n = s.split(".")[0];
    n === "switch" || n === "input_boolean" ? await this.hass.callService(n, i ? "turn_on" : "turn_off", { entity_id: s }) : n === "select" || n === "input_select" ? await this.hass.callService(n, "select_option", { entity_id: s, option: String(i) }) : n === "number" || n === "input_number" ? await this.hass.callService(n, "set_value", { entity_id: s, value: Number(i) }) : n === "time" ? await this.hass.callService("time", "set_value", { entity_id: s, time: String(i) }) : n === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: s, time: String(i) });
  }
}
function Ot(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function be(a, e = !1, t = "7:30 AM") {
  if (!a) return t;
  const i = a.split(":"), r = Number(i[0]), s = Number(i[1]);
  if (!Number.isFinite(r) || !Number.isFinite(s)) return t;
  const n = r >= 12 ? e ? "p" : " PM" : e ? "a" : " AM";
  return `${r % 12 || 12}:${String(s).padStart(2, "0")}${n}`;
}
function wt(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, r = Number(t[1]) || 0, s = (i * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:00`;
}
const ga = Ue`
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
function wi(a, e = !1) {
  return d`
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
function nt(a = 14) {
  return d`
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
function ha(a, e, t, i, r, s, n, c) {
  const u = e / 100 * 731, p = t / 100 * 324, b = i ? 12 : -12, _ = r ? n ? "#38bdf8" : "#22c55e" : "#38bdf8", L = n ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", A = i ? 657 : 74, E = i ? A - 12 : A + 12, M = i ? `M ${E} 196 C ${E - 18} 256, ${Math.min(621, u + 52)} ${Math.max(p + 76, 232)}, ${u + 20} ${p + 32} C ${u + 12} ${p + 16}, ${u + 6} ${p + 6}, ${u} ${p}` : `M ${E} 196 C ${E + 18} 256, ${Math.max(110, u - 52)} ${Math.max(p + 76, 232)}, ${u - 20} ${p + 32} C ${u - 12} ${p + 16}, ${u - 6} ${p + 6}, ${u} ${p}`, R = i ? `M 739 242 C 667 256, ${Math.min(641, u + 72)} 240, ${u + 30} ${p + 34} C ${u + 18} ${p + 18}, ${u + 9} ${p + 6}, ${u} ${p}` : `M -8 242 C 64 256, ${Math.max(90, u - 72)} 240, ${u - 30} ${p + 34} C ${u - 18} ${p + 18}, ${u - 9} ${p + 6}, ${u} ${p}`, T = (h) => re`
    <path d="${h}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${h}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${h}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${_}"></path>
    ${r ? re`
            <path d="${h}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${_}"></path>
            <path d="${h}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${h}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${L}"></path>
          ` : y}
  `;
  return re`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${n ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${_}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${_}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${_}"></stop>
        </radialGradient>
      </defs>
      ${r || s ? re`
              ${a === "Wallbox" ? re`
                      <rect x="${A - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${A - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${A - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${A - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${A}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${_}"></circle>
                      <circle cx="${A}" cy="143" r="4" fill="${L}"></circle>
                      ${T(M)}
                      <path d="M ${u + b} ${p + 11} L ${u + b * 0.25} ${p + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : a === "Tether" ? re`
                        ${T(R)}
                        <path d="M ${u + b} ${p + 11} L ${u + b * 0.25} ${p + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : re`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${_}"></ellipse>`}
              <circle cx="${u}" cy="${p}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? re`
                      <circle cx="${u}" cy="${p}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${_}"></circle>
                      <circle cx="${u}" cy="${p}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${L}"></circle>
                    ` : y}
              <circle cx="${u}" cy="${p}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${_}"></circle>
              <circle cx="${u}" cy="${p}" r="2.8" fill="${L}"></circle>
            ` : y}
      ${c ? re`
              <g>
                <line x1="${u}" y1="0" x2="${u}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${p}" x2="${731}" y2="${p}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${u}" cy="${p}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, u + 22))}" y="${Math.max(10, p - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, u + 77))}" y="${Math.max(25, p - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : y}
    </svg>
  `;
}
function ba(a) {
  if (!a) return { text: "—", stale: !0 };
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function va(a) {
  if (!a || !a.includes(":")) return "7:30 AM";
  const [e, t] = a.split(":").map(Number), i = /* @__PURE__ */ new Date();
  return i.setHours(e || 0, t || 0, 0, 0), i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function ka(a, e, t = !1) {
  const i = e.prefix, r = gt(e.hass), s = e.num(`sensor.${i}_ev_battery_level`), n = Number.isFinite(s) && s >= 0, c = n ? Math.max(0, Math.min(100, Math.round(s))) : 0, l = e.num(`sensor.${i}_ev_range`), u = Number.isFinite(l) && l >= 0 ? String(Math.round(l)) : "—", p = e.raw(`device_tracker.${i}_location`), b = ((p == null ? void 0 : p.state) || "").trim(), _ = b.toLowerCase(), L = !p || ["unavailable", "unknown", ""].includes(_);
  let A = L ? "Offline" : "Away", E = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", M = "var(--kia-text-secondary)";
  L ? (E = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", M = "var(--kia-accent-danger)") : ["not_home", "away", "none"].includes(_) ? A = e.geocodedLocation.shortLabel : (A = b.replace(/\b\w/g, (k) => k.toUpperCase()), _ === "home" ? (A = "Home", E = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", M = "var(--kia-accent-sky)") : ["work", "office"].includes(_) ? (E = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", M = "var(--kia-accent-purple)") : (E = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", M = "var(--kia-accent-amber)"));
  const R = e.str(`sensor.${i}_last_updated_at`) || e.str(`sensor.${i}_data_last_updated_at`), T = ba(R), h = e.charging || e.isOn(`switch.${i}_ev_charging`), O = e.pluggedIn, z = e.hvacOn, D = e.locked, W = e.isOn(`binary_sensor.${i}_defrost`) || e.isOn(`binary_sensor.${i}_defroster`), U = e.pendingAction, N = Math.round(ve(a, `temp:${i}`, e.targetTemp)), C = e.currentCabinTemp, $ = e.isWarming, G = e.num(`sensor.${i}_ev_charging_power`, 0), q = e.cockpitNum("sensor", "evse_power", 0, `sensor.${i}_evse_power`), H = h ? Math.max(G, q) : q > 0.5 ? q : 0, w = h && G > 25, X = Math.max(50, Math.min(100, Math.round(e.num(`number.${i}_ac_charging_limit`, 80)))), Z = Math.max(50, Math.min(100, Math.round(e.num(`number.${i}_dc_charging_limit`, 100)))), m = Math.round(ve(a, `lim:ac:${i}`, X)), P = Math.round(ve(a, `lim:dc:${i}`, Z)), V = w ? P : m, I = w ? `number.${i}_dc_charging_limit` : `number.${i}_ac_charging_limit`, F = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${i}_energy_to_limit`), K = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${i}_cost_to_limit`), o = e.estimatedChargeMinutes;
  let x = "", te = "";
  if (h && o > 0) {
    const k = o, Y = Math.floor(k / 60), ye = k % 60;
    x = (Y > 0 ? `${Y}h ${ye}m` : `${ye}m`) + " left";
    const $t = new Date(Date.now() + k * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    te = ` · ${Y > 0 ? `${Y}h ${ye}m` : `${ye}m`} to ${V}% (${$t})`;
  }
  const ie = e.cockpitNum("sensor", "session_energy", 0, `sensor.${i}_session_kwh`), S = e.cockpitNum("sensor", "session_cost", 0, `sensor.${i}_session_cost`), B = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${i}_session_range_added`), ae = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${i}_efficiency`), J = e.smartCharge, Q = e.nextDeparture, j = e.cockpitOn("switch", "departure_planner", `input_boolean.${i}_departure_enabled`), me = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${i}_departure_weekdays`), f = e.skipNextDeparture, ne = Q.enabled && Q.ready_by ? `${Q.ready_by}:00` : e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${i}_ready_by`), ge = va(ne), pe = e.departureTemp, ht = e.heroImage, bt = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${i}_charge_anim_style`), et = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${i}_closure_style`), ue = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${i}_port_x`), $e = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${i}_port_y`), Tt = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${i}_port_side`).toLowerCase() === "right", vt = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${i}_calibrate_port`), le = [];
  e.isOn(`binary_sensor.${i}_sunroof`) && le.push({ ax: 46, ay: 29, px: 43, py: 4, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)", crit: !1 }), e.isOn(`binary_sensor.${i}_back_left_door`) && le.push({ ax: 52.5, ay: 31, px: 60, py: 19, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${i}_front_left_door`) && le.push({ ax: 63, ay: 43, px: 84, py: 28, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${i}_hood`) && le.push({ ax: 67, ay: 46, px: 87, py: 41, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${i}_front_right_door`) && le.push({ ax: 43, ay: 57, px: 50, py: 85, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${i}_back_right_door`) && le.push({ ax: 37, ay: 56, px: 22, py: 85, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${i}_trunk`) && le.push({ ax: 32, ay: 45, px: 13, py: 39, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)", crit: !0 });
  const we = e.windows, de = [
    { k: "FL", v: we.fl, ax: 59.5, ay: 35.5, px: 80, py: 15 },
    { k: "FR", v: we.fr, ax: 43, ay: 35, px: 42, py: 15 },
    { k: "RL", v: we.rl, ax: 50, ay: 30, px: 61, py: 6 },
    { k: "RR", v: we.rr, ax: 38, ay: 37, px: 19, py: 17 }
  ].filter((k) => k.v === 1 || k.v === 2);
  if (de.length === 4 && de.every((k) => k.v === 1))
    le.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · OPEN",
      col: "var(--kia-accent-danger)",
      crit: !0
    });
  else if (de.length === 4 && de.every((k) => k.v === 2))
    le.push({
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
    for (const k of de)
      le.push({
        ax: k.ax,
        ay: k.ay,
        px: k.px,
        py: k.py,
        dir: "up",
        label: `${k.k} WIN · ${k.v === 1 ? "OPEN" : "VENT"}`,
        col: k.v === 1 ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)",
        crit: k.v === 1
      });
  const ee = [];
  for (const k of le) {
    const Y = { ...k };
    for (let ye = 0; ye < 6 && ee.find((di) => Math.abs(di.px - Y.px) < 23 && Math.abs(di.py - Y.py) < 11.5); ye++)
      Y.dir === "down" ? Y.py = Math.min(95, Y.py + 12) : Y.py >= 14 ? Y.py = Math.max(3, Y.py - 12) : Y.px = Y.px < 50 ? Math.max(12, Y.px - 14) : Math.min(88, Y.px + 14);
    ee.push(Y);
  }
  const Ce = ee.some((k) => k.crit), tt = ee.length > 0 && et !== "Universal Pill", zt = `${tt && ee.some((k) => k.dir === "up") ? "12px" : "-6px"} 0 ${tt && ee.some((k) => k.dir === "down") ? "8px" : "-2px"} 0`, Pt = (k) => {
    const Y = e.str(k, "Off");
    return Y !== "Off" && Y !== "";
  }, kt = e.hybridAvailable ? [
    `select.${i}_seat_driver_with_climate`,
    `select.${i}_seat_passenger_with_climate`,
    `select.${i}_seat_left_rear_with_climate`,
    `select.${i}_seat_right_rear_with_climate`,
    `select.${i}_steering_wheel_heat_with_climate`
  ].filter(Pt).length + (e.isOn(`switch.${i}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${i}_rear_defrost_with_climate`) ? 1 : 0) : 0, fe = e.num(`sensor.${i}_car_battery_level`), Zt = e.num(`sensor.${i}_odometer`), Ie = e.num(`sensor.${i}_dtc_count`), Lt = e.str(`sensor.${i}_next_service`, "—"), Jt = ee.length > 0 || Number.isFinite(Ie) && Ie > 0 || Number.isFinite(fe) && fe < 65, ei = e.socBarStyle;
  let se = "var(--kia-text-secondary)";
  n && (w ? se = "var(--kia-accent-sky)" : h ? se = "var(--kia-accent-emerald)" : ei === "Minimalist" ? c <= 15 ? se = "var(--kia-accent-danger)" : c <= 30 ? se = "var(--kia-accent-amber)" : se = "light-dark(#334155, #e2e8f0)" : ei === "Mint-Emerald" ? c <= 20 ? se = "var(--kia-accent-danger)" : c <= 40 ? se = "var(--kia-accent-amber)" : c <= 65 ? se = "light-dark(#0d9488, #2dd4bf)" : se = "var(--kia-accent-emerald)" : c <= 20 ? se = "var(--kia-accent-danger)" : c <= 40 ? se = "var(--kia-accent-amber)" : se = "var(--kia-accent-emerald)");
  const Di = ee.length ? Ce ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.34) 0%, transparent 72%)" : h ? w ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : z ? $ ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", Ri = ee.length ? Ce ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)" : h ? w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : z && $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)", he = [];
  if (e.isOn(`binary_sensor.${i}_front_left_door`) && he.push("FL Door"), e.isOn(`binary_sensor.${i}_front_right_door`) && he.push("FR Door"), e.isOn(`binary_sensor.${i}_back_left_door`) && he.push("RL Door"), e.isOn(`binary_sensor.${i}_back_right_door`) && he.push("RR Door"), e.isOn(`binary_sensor.${i}_hood`) && he.push("Frunk"), e.isOn(`binary_sensor.${i}_trunk`) && he.push("Trunk"), e.isOn(`binary_sensor.${i}_sunroof`) && he.push("Sunroof"), de.length === 4 && de.every((k) => k.v === 1))
    he.push("4 Windows Open");
  else if (de.length === 4 && de.every((k) => k.v === 2))
    he.push("4 Windows Vented");
  else
    for (const k of de)
      he.push(`${k.k} Win ${k.v === 1 ? "Open" : "Vented"}`);
  let Ne = `To ${m}% AC cap · Tap for caps`, Dt = "", He = "var(--kia-text-secondary)";
  n ? he.length > 0 ? (Ne = `Perimeter alert · ${he.join(", ")}`, He = Ce ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)") : h ? (Ne = `${w ? "DC Fast" : "Charging"}${H > 0 ? ` · ${H.toFixed(1)} kW` : ""}${te}`, He = w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : z ? (Ne = `${$ ? "Warming cabin" : "Cooling cabin"} to ${N}${e.tempUnit}`, He = $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !D && e.has(`lock.${i}_door_lock`) ? (Ne = "Doors unlocked · Tap Lock or Car", He = "var(--kia-accent-amber)") : F > 0 && (Ne = `${O ? "Plugged in · " : ""}To ${m}% AC cap`, Dt = `+${F.toFixed(1)} kWh · ${e.currency}${K.toFixed(2)}`) : (Ne = "Telemetry offline · Tap Sync above", He = "var(--kia-accent-danger)");
  const We = ze(
    a,
    () => oe("diagnostics", a),
    () => void e.callCockpit("refresh_vehicle")
  ), it = U.startsWith("Lock") || U.startsWith("Unlock"), ft = U.startsWith("Flash"), xt = U.startsWith("Horn"), yt = U.startsWith("Defrost"), ti = U.startsWith("Starting Charge") || U.startsWith("Stopping Charge"), ii = U.startsWith("Starting Climate") || U.startsWith("Stopping Climate"), Be = ze(
    a,
    () => {
      Re(a, {
        title: D ? `Unlock ${e.liveVehicleName}?` : `Lock ${e.liveVehicleName}?`,
        message: D ? `Unlock all ${e.liveVehicleName} doors via Kia Connect.` : `Lock all ${e.liveVehicleName} doors via Kia Connect.`,
        confirmLabel: D ? "Unlock Doors" : "Lock Doors",
        tone: D ? "amber" : "emerald",
        onConfirm: () => {
          e.callCockpit("safe_action", {
            target_action: D ? "lock.unlock" : "lock.lock",
            target_entity: `lock.${i}_door_lock`
          });
        }
      });
    },
    () => oe("diagnostics", a),
    "medium"
  ), je = ze(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${i}_start_hazard_lights`
    }),
    () => oe("location", a)
  ), Ke = ze(
    a,
    () => {
      Re(a, {
        title: `Sound ${e.liveVehicleName} Horn?`,
        message: `Trigger horn and hazard lights on ${e.liveVehicleName}.`,
        confirmLabel: "Horn & Lights",
        tone: "amber",
        onConfirm: () => {
          e.callCockpit("safe_action", {
            target_action: "button.press",
            target_entity: `button.${i}_start_hazard_lights_and_horn`
          });
        }
      });
    },
    () => oe("location", a),
    "medium"
  ), Ge = ze(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => oe("climate", a),
    "medium"
  ), Fi = () => {
    Re(a, {
      title: h ? `Stop ${e.liveVehicleName} Charging?` : `Start ${e.liveVehicleName} Charging?`,
      message: h ? `Pause the active charging session on ${e.liveVehicleName}.` : `Initiate charging on ${e.liveVehicleName} up to your ${V}% cap.`,
      confirmLabel: h ? "Stop Charge" : "Start Charge",
      tone: h ? "danger" : "emerald",
      onConfirm: () => {
        e.callCockpit("safe_action", {
          target_action: h ? "switch.turn_off" : "switch.turn_on",
          target_entity: `switch.${i}_ev_charging`
        });
      }
    });
  }, Vi = () => {
    g(a, "medium"), e.callCockpit(z ? "hybrid_climate_stop" : "hybrid_climate_start"), Fe(a, z ? "Stopping cabin climate…" : `Starting climate (${N}${e.tempUnit})…`, "info");
  }, Ui = () => {
    g(a, "medium"), e.setEntityValue(
      "switch",
      "departure_planner",
      !j,
      `input_boolean.${i}_departure_enabled`
    );
  }, ai = (k) => {
    g(a, "light");
    const Y = Math.max(50, Math.min(100, V + k));
    ce(a, w ? `lim:dc:${i}` : `lim:ac:${i}`, Y), e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: I,
      action_data: { value: Y }
    });
  }, ri = (k) => {
    g(a, "light");
    const Y = e.isFahrenheit ? 62 : 17, ye = e.isFahrenheit ? 82 : 27, $t = Math.max(Y, Math.min(ye, N + k));
    ce(a, `temp:${i}`, $t), e.callCockpit("step_target_temp", { delta: k });
  }, si = J.mode !== "Off", Rt = si && J.hold, Ii = si && J.status.startsWith("Departure Priority"), ni = e.oneShot100 ? { cls: "amber", text: "100% 1×" } : Ii ? { cls: "emerald", text: "DEP PRIO" } : Rt && O ? {
    cls: "amber",
    text: J.mode === "Solar Surplus" ? "SOLAR HOLD" : J.mode === "Dynamic Tariff" ? "TARIFF HOLD" : "OFF-PEAK"
  } : h ? { cls: w ? "sky" : "emerald", text: w ? "DC FAST" : "AC L2" } : O ? { cls: "sky", text: "PLUGGED" } : { cls: "", text: "IDLE" }, Hi = h ? H > 0 ? `${H.toFixed(1)} kW${x ? ` · ${x}` : ""}` : x || "Charging active" : Rt && O ? J.mode === "Solar Surplus" ? "Waiting for solar" : J.mode === "Dynamic Tariff" ? "Waiting for low rate" : "Paused · Off-Peak" : O ? F > 0 ? `Plugged · +${F.toFixed(1)} kWh` : "Plugged · At cap" : F > 0 ? `Unplugged · +${F.toFixed(1)} kWh` : "Unplugged", Wi = z ? Number.isFinite(C) ? `${Math.round(C)}${e.tempUnit} → ${N}${e.tempUnit}` : $ ? `Warming · ${N}${e.tempUnit}` : `Cooling · ${N}${e.tempUnit}` : kt > 0 ? `Standby · ${kt} armed` : Number.isFinite(C) ? `Standby · Cabin ${Math.round(C)}${e.tempUnit}` : `Standby · Target ${N}${e.tempUnit}`, Ft = $ ? "#ff7b29" : "#38bdf8", Bi = ee.length === 1 ? ee[0].label.includes("OPEN") || ee[0].label.includes("VENT") ? ee[0].label : `${ee[0].label} OPEN` : `${ee.length} ${Ce ? "OPEN" : "VENT"}`, oi = e.capabilities.hazard_lights, ci = e.capabilities.horn_lights, li = 2 + (oi ? 1 : 0) + (ci ? 1 : 0), Vt = e.tabletLayout, _t = Vt === "2-Col Split" ? "split" : Vt === "Hero Focus" ? "hero" : Vt === "3-Col Wide" ? "wide3" : "auto", ji = e.config.layout === "wide" || _t === "wide3" || _t === "auto" && t ? "150%" : _t === "hero" ? "55%" : "48%", at = r.length >= 2 ? r[(r.findIndex((k) => k.prefix === i) + 1) % r.length] : null, Ki = j ? f ? "Skipping next run" : Q.enabled && Q.slot ? `${Q.weekday ? `${Q.weekday} · ` : ""}${Q.slot}` : `${me ? "Weekdays" : "Daily"} · ${pe}${e.tempUnit}` : "Schedule off";
  return d`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"} data-tablet-layout=${_t}>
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
    g(a, "light"), oe("location", a);
  }}
                >
                  <span class="hero-vname">${e.liveVehicleName}</span>
                  <span class="hero-zone-pill" style=${E}>
                    <span class="hero-zone-dot" style="background:${M};"></span>
                    <span>${A}</span>
                  </span>
                  ${et === "Universal Pill" && ee.length > 0 ? d`
                        <span class="kia-badge ${Ce ? "danger" : "amber"}">
                          ${Bi}
                        </span>
                      ` : y}
                </button>
                ${at ? d`
                      <button
                        type="button"
                        class="kia-btn hero-switch-pill"
                        title="Switch to ${at.name}"
                        aria-label="Switch vehicle to ${at.name}"
                        @click=${(k) => {
    k.stopPropagation(), g(a, "selection"), ma(a, at);
  }}
                      >
                        <ha-icon icon="mdi:swap-horizontal" style="--mdc-icon-size:12px"></ha-icon>
                        ${at.name}
                      </button>
                    ` : y}
              </div>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!U && Number.isFinite(fe) && fe > 0 && fe < 65 ? d`<span class="kia-badge amber kia-num">12V ${Math.round(fe)}%</span>` : y}
                <button
                  type="button"
                  class="kia-btn hero-sync-btn ${U ? "busy" : T.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  aria-label="Refresh vehicle telemetry"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${U ? d`${wi("var(--kia-accent-sky)", !0)}<span>${U}</span>` : d`${wi(T.stale ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)")}<span>${T.text}</span>`}
                </button>
              </div>

              <button
                type="button"
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    g(a, "light"), oe("config", a);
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
              @click=${We.onClick}
              @pointerdown=${We.onPointerDown}
              @pointermove=${We.onPointerMove}
              @pointerup=${We.onPointerUp}
              @pointercancel=${We.onPointerCancel}
              @contextmenu=${We.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${Di}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${Ri} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${zt};">
                <img
                  class="hero-img"
                  src=${ht}
                  alt=${e.liveVehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(15,23,42,0.30),rgba(0,0,0,0.92)))${z ? ` drop-shadow(0 0 12px ${$ ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${z ? re`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${Ft}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${Ft}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${Ft}"></path>
                      </svg>
                    ` : y}
                ${h || O || vt ? ha(bt, ue, $e, Tt, h, O, w, vt) : y}
                ${tt ? d`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${ee.map(
    (k) => re`
                            <line x1="${k.ax}" y1="${k.ay}" x2="${k.px}" y2="${k.py}" stroke="${k.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${k.ax}" cy="${k.ay}" r="1.2" fill="${k.col}"></circle>
                          `
  )}
                      </svg>
                      ${ee.map(
    (k) => d`
                          <div
                            class="hero-pin-lbl"
                            style="left:${k.px}%;top:${k.py}%;transform:${k.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${k.col};">${k.label}</div>
                          </div>
                        `
  )}
                    ` : y}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              type="button"
              class="kia-btn hero-bar-btn"
              aria-label="Open Charging Studio"
              @click=${() => {
    g(a, "light"), oe("charging", a);
  }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${u}</span>
                    <span class="hero-range-unit">${e.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${se}">${n ? c : "—"}</span>
                    <span style="font-size:12px;font-weight:700;color:${se};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${m}%</span>
                  <span class="kia-badge sky">DC ${P}%</span>
                  ${nt(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${P}%;"></div>
                <div class="soc-band-ac" style="width:${m}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${c}%;background:linear-gradient(90deg,color-mix(in srgb,${se} 80%,transparent),${se});"
                ></div>
                ${m === P ? d`<div class="soc-mark" style="left:${m}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : d`
                      <div class="soc-mark" style="left:${m}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${P}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${He};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${Ne}</span>
                ${Dt ? d`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${Dt}</span>` : y}
              </div>
            </button>
          </section>

          <!-- Adaptive Quick Controls -->
          <div
            class="qc-grid area-dock"
            part="dock"
            style=${li === 4 ? "" : `grid-template-columns:repeat(${li},minmax(0,1fr));`}
          >
            <button
              type="button"
              class="kia-btn qc-btn ${it ? "busy" : D ? "" : "unlocked"}"
              aria-pressed=${D}
              @click=${Be.onClick}
              @pointerdown=${Be.onPointerDown}
              @pointermove=${Be.onPointerMove}
              @pointerup=${Be.onPointerUp}
              @pointercancel=${Be.onPointerCancel}
              @contextmenu=${Be.onContextMenu}
            >
              <ha-icon
                icon=${it ? "mdi:cloud-sync-outline" : D ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${it ? "var(--kia-accent-sky)" : D ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${it ? "var(--kia-accent-sky)" : D ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${it ? U : D ? "Locked" : "Open"}
              </span>
            </button>

            ${oi ? d`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${ft ? "busy" : ""}"
                    @click=${je.onClick}
                    @pointerdown=${je.onPointerDown}
                    @pointermove=${je.onPointerMove}
                    @pointerup=${je.onPointerUp}
                    @pointercancel=${je.onPointerCancel}
                    @contextmenu=${je.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:alarm-light-outline"
                      style="--mdc-icon-size:21px;color:${ft ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${ft ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${ft ? "Flashing…" : "Flash"}
                    </span>
                  </button>
                ` : y}

            ${ci ? d`
                  <button
                    type="button"
                    class="kia-btn qc-btn ${xt ? "busy" : ""}"
                    @click=${Ke.onClick}
                    @pointerdown=${Ke.onPointerDown}
                    @pointermove=${Ke.onPointerMove}
                    @pointerup=${Ke.onPointerUp}
                    @pointercancel=${Ke.onPointerCancel}
                    @contextmenu=${Ke.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:bullhorn-outline"
                      style="--mdc-icon-size:21px;color:${xt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${xt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${xt ? "Sending…" : "Horn"}
                    </span>
                  </button>
                ` : y}

            <button
              type="button"
              class="kia-btn qc-btn ${yt ? "busy" : W ? "active-sky" : ""}"
              aria-pressed=${W}
              @click=${Ge.onClick}
              @pointerdown=${Ge.onPointerDown}
              @pointermove=${Ge.onPointerMove}
              @pointerup=${Ge.onPointerUp}
              @pointercancel=${Ge.onPointerCancel}
              @contextmenu=${Ge.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${W || yt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${W || yt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${yt ? U : "Defrost"}
              </span>
            </button>
          </div>
        <!-- 2x2 Atelier Bento Grid (Dual-Action Affordance: Tactile Icon = Quick Toggle; Card Body = Studio) -->
        <div class="bento-grid area-bentos">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${h ? w ? "cool" : "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Charging Studio"
                @click=${() => {
    g(a, "light"), oe("charging", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${h ? "is-live" : ""} ${ti ? "busy" : ""}"
                    aria-label=${h ? "Stop charging" : "Start charging"}
                    aria-pressed=${h}
                    title=${h ? "Tap to stop charging" : "Tap to start charging"}
                    style="background:${h ? w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""};border-color:${h ? "transparent" : ""};--_dot-col:${O ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    @click=${(k) => {
    k.stopPropagation(), Fi();
  }}
                  >
                    <ha-icon
                      icon=${ti ? "mdi:cloud-sync-outline" : "mdi:ev-station"}
                      style="--mdc-icon-size:19px;color:${h ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${ni.cls}">${ni.text}</span>
                    ${nt(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div
                    class="bento-sub"
                    style="color:${h ? w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : Rt && O ? "var(--kia-accent-amber)" : ""}"
                  >
                    ${Hi}
                  </div>
                </div>
              </div>

              <div
                class="bento-pill-track"
                style="border-color:${w ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${(k) => {
    k.stopPropagation(), ai(-10);
  }}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${(k) => {
    k.stopPropagation(), g(a, "light"), oe("charging", a);
  }}
                >
                  ${w ? "DC" : "AC"} ${V}%
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${(k) => {
    k.stopPropagation(), ai(10);
  }}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${w ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right) -->
            <div class="bento-card ${z ? $ ? "warm" : "cool" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Climate Studio"
                @click=${() => {
    g(a, "light"), oe("climate", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${z ? "is-live" : ""} ${ii ? "busy" : ""}"
                    aria-label=${z ? "Stop climate" : "Start climate"}
                    aria-pressed=${z}
                    title=${z ? "Tap to stop climate" : "Tap to start climate"}
                    style="background:${z ? $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""};border-color:${z ? "transparent" : ""};--_dot-col:${kt > 0 ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}"
                    @click=${(k) => {
    k.stopPropagation(), Vi();
  }}
                  >
                    <ha-icon
                      icon=${ii ? "mdi:cloud-sync-outline" : z ? $ ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${z ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${z ? $ ? "orange" : "sky" : ""}">
                      ${z ? $ ? "HEAT" : "A/C" : "OFF"}
                    </span>
                    ${nt(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${z ? $ ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : kt > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${Wi}
                  </div>
                </div>
              </div>

              <div class="bento-pill-track">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${(k) => {
    k.stopPropagation(), ri(-1);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  @click=${(k) => {
    k.stopPropagation(), g(a, "light"), oe("climate", a);
  }}
                >
                  ${N}${e.tempUnit}
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${(k) => {
    k.stopPropagation(), ri(1);
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left — decorative icon badge, full card opens Analytics) -->
            <button
              type="button"
              class="kia-btn bento-card bottom-row ${h ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    g(a, "light"), oe("analytics", a);
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box static"
                    style="background:${h ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 12%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:18px;color:${h ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${h ? "emerald" : ""}">${h ? "LIVE" : "DONE"}</span>
                    ${nt(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">${h ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-text-primary);font-weight:700;">${ie.toFixed(1)} kWh</span>
                    ·
                    <span>+${Math.round(B)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                    ${Number.isFinite(ae) && ae > 0 ? ae.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(ae) && ae > 0 ? d`<span style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">${e.distUnit}/kWh</span>` : y}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:700;color:var(--kia-text-primary);">
                  ${e.currency}${S.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right) -->
            <div class="bento-card bottom-row ${j && !f ? "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Departure Planner"
                @click=${() => {
    g(a, "light"), oe("departure", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box actionable ${j ? "is-live" : ""}"
                    aria-label=${j ? "Disable departure planner" : "Enable departure planner"}
                    aria-pressed=${j}
                    title=${j ? "Tap to disable departure" : "Tap to enable departure"}
                    style="background:${j ? f ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : ""};border-color:${j ? "transparent" : ""};--_dot-col:var(--kia-accent-purple)"
                    @click=${(k) => {
    k.stopPropagation(), Ui();
  }}
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${j ? "#ffffff" : "var(--kia-text-primary)"}"
                    ></ha-icon>
                  </button>
                  <div class="bento-hdr-right">
                    <span class="kia-badge ${j ? f ? "amber" : "emerald" : ""}">
                      ${j ? f ? "SKIP 1×" : "ON" : "OFF"}
                    </span>
                    ${nt(12)}
                  </div>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${j ? f ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : ""}">
                    ${Ki}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill" style="justify-content:center;">
                ${j ? d`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:${f ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};font-size:11.5px;font-weight:700;">
                        <span style="width:6px;height:6px;border-radius:999px;background:${f ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"};"></span>
                        ${ge}
                      </span>
                    ` : d`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:600;">Not Set</span>`}
              </div>
            </div>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card -->
          <button
            type="button"
            class="kia-btn vitals-card area-vitals"
            @click=${() => {
    g(a, "light"), oe("diagnostics", a);
  }}
          >
            <div class="kia-card-hdr" style="margin-bottom:8px;width:100%;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${Jt ? "amber" : "emerald"}">
                ${ee.length > 0 ? `${ee.length} PERIMETER` : Jt ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">
                  ${Number.isFinite(Zt) ? d`${Math.round(Zt).toLocaleString()}<span class="v5-unit"> ${e.distUnit}</span>` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(fe) && fe < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(fe) ? `${Math.round(fe)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${O ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${O ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">
                  ${Number.isFinite(Number(Lt)) ? d`${Math.round(Number(Lt)).toLocaleString()}<span class="v5-unit"> ${e.distUnit}</span>` : Lt}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(Ie) && Ie > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(Ie) ? String(Ie) : "—"}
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
    aspect_ratio: ji,
    entities: [{ entity: `device_tracker.${i}_location` }]
  }}
              fallbackText="Vehicle map unavailable."
            ></kia-ha-card-embed>
          </div>
      </div>
    </div>
  `;
}
const fa = Ue`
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
`, Ci = /* @__PURE__ */ new WeakMap();
function xa(a, e) {
  const t = e.prefix, i = e.hvacOn, r = Math.round(ve(a, `temp:${t}`, e.targetTemp)), s = e.currentCabinTemp, n = e.outdoorTemp, c = e.pendingAction, l = e.hybridInstalled, v = e.hybridAvailable, u = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), p = Ci.get(a) || "controls", b = (m) => {
    var P;
    g(a, "light"), Ci.set(a, m), (P = a.requestUpdate) == null || P.call(a);
  }, _ = (m) => {
    g(a, "light");
    const P = e.isFahrenheit ? 62 : 17, V = e.isFahrenheit ? 82 : 27, I = Math.max(P, Math.min(V, r + m));
    ce(a, `temp:${t}`, I), e.callCockpit("step_target_temp", { delta: m });
  }, L = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], A = `select.${t}_steering_wheel_heat_with_climate`, E = e.str(A, "Off"), M = `switch.${t}_front_defrost_with_climate`, R = `switch.${t}_rear_defrost_with_climate`, T = e.isOn(M), h = e.isOn(R), O = (m) => m !== "Off" && m !== "", z = L.filter((m) => O(e.str(m.sel, "Off"))).length + (O(E) ? 1 : 0) + (T ? 1 : 0) + (h ? 1 : 0), D = ze(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "winter" }), Fe(a, "Saved Winter comfort preset", "success");
    }
  ), W = ze(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => {
      e.callCockpit("save_comfort_preset", { preset: "summer" }), Fe(a, "Saved Summer comfort preset", "success");
    }
  ), U = e.cockpitMeta, N = (m, P) => {
    const V = { ...P, ...m && typeof m == "object" ? m : {} }, I = Number(V.t), F = !Number.isFinite(I) || !e.isFahrenheit && I > 45 || e.isFahrenheit && I < 45 ? P.t : Math.round(I);
    return r === F && e.str(L[0].sel, "Off") === String(V.d) && e.str(L[1].sel, "Off") === String(V.p) && e.str(L[2].sel, "Off") === String(V.lr) && e.str(L[3].sel, "Off") === String(V.rr) && E === String(V.w) && (T ? 1 : 0) === Number(V.fd) && (h ? 1 : 0) === Number(V.rd);
  }, C = N(U.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), $ = N(U.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), G = i ? Number.isFinite(s) ? `HVAC Active · Cabin ${Math.round(s)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(s) ? `Standby · Cabin ${Math.round(s)}${e.tempUnit}` : "Target Setpoint", q = u ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : v ? i ? { cls: "emerald", text: z > 0 ? `ACTIVE · ${z} ARMED` : "CLIMATE ACTIVE" } : z > 0 ? { cls: "orange", text: `${z} ARMED` } : { cls: "sky", text: "HYBRID READY" } : { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }, H = d`
    <div class="kia-grid-3" style="gap:8px;">
      <button
        type="button"
        class="kia-btn aux-tile ${O(E) ? "active-orange" : ""}"
        aria-pressed=${O(E)}
        @click=${() => {
    g(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
      >
        <ha-icon
          icon="mdi:steering"
          style="--mdc-icon-size:18px;color:${O(E) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Wheel</span>
        <span class="aux-st" style="color:${O(E) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
          ${O(E) ? E.toUpperCase() : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${T ? "active-sky" : ""}"
        aria-pressed=${T}
        @click=${() => {
    g(a, "light"), e.hass.callService("switch", T ? "turn_off" : "turn_on", { entity_id: M });
  }}
      >
        <ha-icon
          icon="mdi:car-defrost-front"
          style="--mdc-icon-size:18px;color:${T ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Front</span>
        <span class="aux-st" style="color:${T ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
          ${T ? "ON" : "OFF"}
        </span>
      </button>

      <button
        type="button"
        class="kia-btn aux-tile ${h ? "active-amber" : ""}"
        aria-pressed=${h}
        @click=${() => {
    g(a, "light"), e.hass.callService("switch", h ? "turn_off" : "turn_on", { entity_id: R });
  }}
      >
        <ha-icon
          icon="mdi:car-defrost-rear"
          style="--mdc-icon-size:18px;color:${h ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
        ></ha-icon>
        <span class="aux-lbl">Rear+Mir</span>
        <span class="aux-st" style="color:${h ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
          ${h ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  `, w = [];
  if ((e.has(`switch.${t}_climate`) || e.has(`binary_sensor.${t}_hvac`)) && w.push({
    lbl: "Cabin HVAC",
    val: i ? "ON" : "OFF",
    icon: "mdi:fan",
    col: i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
    active: i
  }), e.has(`binary_sensor.${t}_air_conditioner`)) {
    const m = e.isOn(`binary_sensor.${t}_air_conditioner`);
    w.push({
      lbl: "A/C Comp.",
      val: m ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: m ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: m
    });
  }
  if (e.has(`binary_sensor.${t}_ev_battery_precondition`)) {
    const m = e.isOn(`binary_sensor.${t}_ev_battery_precondition`);
    w.push({
      lbl: "Battery Precond",
      val: m ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: m ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: m
    });
  }
  if (e.has(`binary_sensor.${t}_defrost`) || e.has(`binary_sensor.${t}_defroster`)) {
    const m = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`);
    w.push({
      lbl: "Front Defrost",
      val: m ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: m ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: m
    });
  }
  if (e.has(`binary_sensor.${t}_back_window_heater`) || e.has(`binary_sensor.${t}_rear_window_heater`)) {
    const m = e.isOn(`binary_sensor.${t}_back_window_heater`) || e.isOn(`binary_sensor.${t}_rear_window_heater`);
    w.push({
      lbl: "Rear Defrost",
      val: m ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: m ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: m
    });
  }
  if (e.has(`binary_sensor.${t}_side_mirror_heater`)) {
    const m = e.isOn(`binary_sensor.${t}_side_mirror_heater`);
    w.push({
      lbl: "Side Mirrors",
      val: m ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: m ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: m
    });
  }
  if (e.has(`binary_sensor.${t}_steering_wheel_heater`) || e.has(`binary_sensor.${t}_steering_wheel_heater_2`)) {
    const m = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
    w.push({
      lbl: "Wheel Heater",
      val: m ? "ON" : "OFF",
      icon: "mdi:steering",
      col: m ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: m
    });
  }
  const X = L.filter((m) => e.has(m.live));
  if (X.length > 0) {
    const m = X.map((V) => e.str(V.live, "Off")).filter(O), P = m.some((V) => V.includes("Heat"));
    w.push({
      lbl: "Seat Climate",
      val: m.length > 0 ? `${m.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col: m.length > 0 ? P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: m.length > 0
    });
  }
  const Z = w.filter((m) => m.active).length;
  return d`
    <div class="kia-studio">
      <!-- 2-Tab Switcher on Phone (hidden on >= 840px tablet where both columns show side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Climate sections"
        @keydown=${Nt}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${p === "controls" ? "active" : ""}"
          role="tab"
          aria-selected=${p === "controls"}
          @click=${() => b("controls")}
        >
          Controls
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${p === "telemetry" ? "active" : ""}"
          role="tab"
          aria-selected=${p === "telemetry"}
          @click=${() => b("telemetry")}
        >
          Telemetry
          ${Z > 0 ? d`<span class="kia-tab-count">${Z}</span>` : y}
        </button>
      </div>

      <!-- Column 1: Cabin Temperature & Seats / Presets Controls -->
      <div class="kia-studio-col kia-tablet-reveal ${p !== "controls" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card temp-bar">
          <div style="min-width:0;line-height:1.2;">
            <div class="kia-eyebrow">CABIN TEMPERATURE</div>
            <div
              style="font-size:11.5px;font-weight:600;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${G}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn temp-step-circle"
            aria-label="Decrease cabin temperature"
            @click=${() => _(-1)}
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
            @click=${() => _(1)}
          >
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
        </section>

        <!-- Hybrid Cabin Seats & Comfort Presets -->
        ${l ? d`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">CABIN SEATS &amp; PRESETS</span>
                  <span class="kia-badge ${q.cls}">${q.text}</span>
                </div>

                <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
                <div class="kia-grid-4" style="gap:7px;">
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${u || C ? "active-orange" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${D.onClick}
                    @pointerdown=${D.onPointerDown}
                    @pointermove=${D.onPointerMove}
                    @pointerup=${D.onPointerUp}
                    @pointercancel=${D.onPointerCancel}
                    @contextmenu=${D.onContextMenu}
                  >
                    <ha-icon
                      icon=${u ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-orange)"
                    ></ha-icon>
                    Winter
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${u || $ ? "active-sky" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${W.onClick}
                    @pointerdown=${W.onPointerDown}
                    @pointermove=${W.onPointerMove}
                    @pointerup=${W.onPointerUp}
                    @pointercancel=${W.onPointerCancel}
                    @contextmenu=${W.onContextMenu}
                  >
                    <ha-icon
                      icon=${u ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"
                    ></ha-icon>
                    Summer
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${u ? "active-amber" : ""}"
                    aria-pressed=${u}
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
    g(a, "light"), e.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !u,
      `input_boolean.${t}_preset_save_mode`
    );
  }}
                  >
                    <ha-icon
                      icon=${u ? "mdi:close" : "mdi:content-save-edit-outline"}
                      style="--mdc-icon-size:14px;color:${u ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                    ></ha-icon>
                    ${u ? "Cancel" : "Save"}
                  </button>

                  <button
                    type="button"
                    class="kia-btn kia-pill-btn"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
    g(a, "light"), e.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                  >
                    <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:14px"></ha-icon>
                    Clear
                  </button>
                </div>

                <!-- 2x2 Seat Grid -->
                <div class="kia-grid-2" style="gap:9px;">
                  ${L.map((m) => {
    const P = e.str(m.sel, "Off"), V = e.str(m.live, "Off"), I = O(V), F = P.includes("Heat"), K = P.includes("Cool"), o = P.startsWith("High") ? 3 : P.startsWith("Medium") ? 2 : P.startsWith("Low") ? 1 : 0, x = o === 0 ? "OFF" : `${o === 3 ? "HI" : o === 2 ? "MED" : "LO"} ${F ? "HEAT" : "COOL"}`, te = F ? "var(--kia-accent-orange)" : K ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return d`
                      <div class="seat-box ${F ? "heat" : K ? "cool" : ""}">
                        <button
                          type="button"
                          class="kia-btn seat-top-btn"
                          title="Tap to turn ${m.name} off"
                          @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: m.sel, mode: "off" });
    }}
                        >
                          <div>
                            <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;">
                              ${I ? d`<span style="width:5.5px;height:5.5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : y}
                              ${m.name}
                            </div>
                            <div class="seat-bars">
                              ${[1, 2, 3].map(
      (ie) => d`<span class="seat-bar" style="background:${ie <= o ? te : "var(--kia-border)"}"></span>`
    )}
                            </div>
                          </div>
                          <span style="font-size:10px;font-weight:800;color:${te};white-space:nowrap;">${x}</span>
                        </button>

                        <div class="kia-grid-2" style="gap:6px;">
                          <button
                            type="button"
                            class="kia-btn seat-act ${K ? "active-sky" : ""}"
                            aria-pressed=${K}
                            @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: m.sel, mode: "cool" });
    }}
                          >
                            <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:14px;color:${K ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Cool
                          </button>
                          <button
                            type="button"
                            class="kia-btn seat-act ${F ? "active-orange" : ""}"
                            aria-pressed=${F}
                            @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: m.sel, mode: "heat" });
    }}
                          >
                            <ha-icon icon="mdi:fire" style="--mdc-icon-size:14px;color:${F ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Heat
                          </button>
                        </div>
                      </div>
                    `;
  })}
                </div>

                <!-- Phone-only inline Aux Comfort row (moved to Col 2 on tablet for balanced 50/50 split) -->
                <div class="kia-phone-only">${H}</div>

                <!-- Start / Apply & Stop CTA Row -->
                <div class="cta-row">
                  <button
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_start"), Fe(a, `Applying ${r}${e.tempUnit} cabin climate…`, "info");
  }}
                  >
                    <ha-icon
                      icon=${c.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                    ${c.startsWith("Starting Climate") ? c : i ? z > 0 ? `Apply ${r}${e.tempUnit} · ${z} Preset${z === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : z > 0 ? `Start ${r}${e.tempUnit} · ${z} Preset${z === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                  </button>

                  <button
                    type="button"
                    class="kia-btn cta-stop ${i || c.startsWith("Stopping Climate") ? "active" : ""}"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_stop");
  }}
                  >
                    <ha-icon
                      icon=${c.startsWith("Stopping Climate") ? "mdi:cloud-sync-outline" : "mdi:stop-circle-outline"}
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                    ${c.startsWith("Stopping Climate") ? "Stopping…" : "Stop"}
                  </button>
                </div>
              </section>
            ` : d`
              <section class="kia-card">
                <div class="cta-row">
                  <button
                    type="button"
                    class="kia-btn cta-start"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                  >
                    <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:18px"></ha-icon>
                    Start Cabin ${r}${e.tempUnit}
                  </button>
                  <button
                    type="button"
                    class="kia-btn cta-stop ${i ? "active" : ""}"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_stop");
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
      <div class="kia-studio-col kia-tablet-reveal ${p !== "telemetry" ? "kia-tab-panel-hidden" : ""}">
        ${l ? d`
              <section class="kia-card kia-tablet-only">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">WHEEL &amp; DEFROST PRESETS</span>
                  <span class="kia-badge ${T || h || O(E) ? "orange" : ""}">
                    ${T || h || O(E) ? "ARMED" : "STANDBY"}
                  </span>
                </div>
                ${H}
              </section>
            ` : y}

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">AMBIENT CONDITIONS</span>
            <span class="kia-badge ${i ? "emerald" : ""}">${i ? "RUNNING" : "STANDBY"}</span>
          </div>
          <div class="kia-grid-2" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">CABIN</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(s) ? `${Math.round(s)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Interior Sensor</div>
            </div>
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">OUTSIDE</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(n) ? `${Math.round(n)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Weather Ambient</div>
            </div>
          </div>
        </section>

        ${w.length > 0 ? d`
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                  <span class="kia-badge ${Z > 0 ? "emerald" : ""}">
                    ${Z > 0 ? `${Z} ACTIVE` : "ALL OFF"}
                  </span>
                </div>
                <div class="kia-grid-2" style="gap:9px;">
                  ${w.map(
    (m) => d`
                      <div
                        class="telem-row-cell"
                        style=${m.active ? `border-color:color-mix(in srgb,${m.col} 38%,transparent)` : ""}
                      >
                        <div class="telem-row-left">
                          <ha-icon
                            icon=${m.icon}
                            style="--mdc-icon-size:15px;color:${m.active ? m.col : "var(--kia-text-secondary)"}"
                          ></ha-icon>
                          <span>${m.lbl}</span>
                        </div>
                        <span class="telem-row-val" style="color:${m.col}">${m.val}</span>
                      </div>
                    `
  )}
                </div>
              </section>
            ` : y}
      </div>
    </div>
  `;
}
function ya(a, e) {
  const t = e.prefix, i = e.charging, r = e.pluggedIn, s = Math.min(100, Math.max(0, Math.round(e.num(`sensor.${t}_ev_battery_level`, 0)))), n = e.num(`sensor.${t}_ev_charging_power`, 0), c = i && n > 25, l = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), v = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), u = Math.round(ve(a, `lim:ac:${t}`, l)), p = Math.round(ve(a, `lim:dc:${t}`, v)), b = c ? p : u, _ = Math.max(20, e.batteryKwh), L = Math.max(0, e.electricityRate), A = Math.max(0, e.dcRate), E = s > 0 && s < b ? (b - s) / 100 * _ : 0, M = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), R = Math.max(0, Number.isFinite(M) ? M : E), T = e.cockpitNum("sensor", "cost_to_limit", NaN, `sensor.${t}_cost_to_limit`), h = Math.max(0, Number.isFinite(T) ? T : R * (c ? A : L)), O = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), z = e.estimatedChargeMinutes, D = i && z > 0 ? z : R > 0.1 ? Math.round(R / (i && n > 1 ? n : O) * 60) : 0, W = D <= 0 ? "At Cap" : D < 60 ? `${D}m` : `${Math.floor(D / 60)}h ${D % 60}m`, U = c ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)", N = e.smartCharge, C = e.v2l, $ = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), G = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), q = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`), H = $ !== "Off", w = H ? `${be(G, !0)}–${be(q, !0)}` : "DISABLED", X = (o, x, te) => {
    g(a, "light");
    const ie = Math.max(50, Math.min(100, x));
    ce(a, te ? `lim:dc:${t}` : `lim:ac:${t}`, ie), e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: o,
      action_data: { value: ie }
    });
  }, Z = [50, 60, 70, 80, 90, 100], m = [20, 30, 40, 50, 60, 80], P = e.oneShot100, V = P ? e.oneShotSavedLimit : u < 100 ? u : e.oneShotSavedLimit, I = e.capabilities.charge_port, F = e.capabilities.charging_current, K = N.mode === "Off" ? "" : N.status.startsWith("Departure Priority") ? "emerald" : N.hold ? "amber" : "emerald";
  return d`
    <div class="kia-studio">
      <!-- Column 1: Action Pills + Live Charge Progress + 100% Tonight + V2L Floor -->
      <div class="kia-studio-col">
        <div class="kia-grid-2">
          <button
            type="button"
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            aria-pressed=${i}
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
    Re(a, {
      title: i ? `Stop ${e.liveVehicleName} Charging?` : `Start ${e.liveVehicleName} Charging?`,
      message: i ? `Pause active charging on ${e.liveVehicleName}.` : `Start charging ${e.liveVehicleName} up to ${b}%.`,
      confirmLabel: i ? "Stop Charge" : "Start Charge",
      tone: i ? "danger" : "emerald",
      onConfirm: () => {
        e.callCockpit("safe_action", {
          target_action: i ? "switch.turn_off" : "switch.turn_on",
          target_entity: `switch.${t}_ev_charging`
        });
      }
    });
  }}
          >
            <ha-icon
              icon=${i ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"}
              style="--mdc-icon-size:17px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
            ></ha-icon>
            ${i ? "Charging On" : "Start Charge"}
          </button>

          <button
            type="button"
            class="kia-btn kia-pill-btn ${r ? "active-sky" : ""}"
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
    g(a, "light"), e.callCockpit("refresh_vehicle");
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
            <span class="kia-eyebrow">${i ? c ? "DC FAST PROGRESS" : "AC CHARGE PROGRESS" : "CHARGE ESTIMATE"}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              ${!I && e.chargePortOpen !== null ? d`
                    <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                      ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                    </span>
                  ` : y}
              <span class="kia-num" style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);">
                ${s}% <span style="color:var(--kia-text-muted);font-weight:600;">→</span> ${b}%
              </span>
            </div>
          </div>

          <div class="chg-prog-track">
            <div class="chg-prog-cap" style="width:${b}%"></div>
            <div class="chg-prog-fill" style="width:${s}%;background:${U};"></div>
          </div>

          <div class="kia-grid-3" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">TO CAP</div>
              <div class="kia-tile-val" style="font-size:14px;color:${U};">
                ${R > 0.1 ? `+${R.toFixed(1)} kWh` : "At Cap"}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EST. COST</div>
              <div class="kia-tile-val" style="font-size:14px;">
                ${R > 0.1 ? `${e.currency}${h.toFixed(2)}` : `${e.currency}0.00`}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">${i ? "ETA" : `EST. @ ${O.toFixed(0)}KW`}</div>
              <div class="kia-tile-val" style="font-size:14px;">${W}</div>
            </div>
          </div>
        </section>

        <!-- 100% Tonight Only One-Shot Charge Override -->
        <button
          type="button"
          class="kia-btn kia-card"
          aria-pressed=${P}
          style="width:100%;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;${P ? "background:linear-gradient(155deg,light-dark(#fffbeb,rgba(245,158,11,0.20)) 0%,light-dark(#ffffff,rgba(18,15,10,0.95)) 85%);border:1.5px solid var(--kia-accent-amber);" : ""}"
          @click=${() => {
    g(a, "medium"), e.callCockpit("toggle_one_shot_100");
  }}
        >
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div
              style="width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${P ? "color-mix(in srgb,var(--kia-accent-amber) 18%,transparent)" : "var(--kia-surface-pill-track)"};border:1px solid ${P ? "color-mix(in srgb,var(--kia-accent-amber) 45%,transparent)" : "var(--kia-border-soft)"};"
            >
              <ha-icon
                icon="mdi:battery-charging-100"
                style="--mdc-icon-size:18px;color:${P ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              ></ha-icon>
            </div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:700;color:var(--kia-text-primary);line-height:1.2;">
                100% Tonight Only
              </div>
              <div
                class="oneshot-sub"
                style="color:${P ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"};"
              >
                ${P ? `AC bumped to 100% · Auto-resets to ${V}%` : `Road-trip top-off · Auto-resets to ${V}% after charge`}
              </div>
            </div>
          </div>
          <span class="kia-badge ${P ? "amber" : ""}" style="flex-shrink:0;">
            ${P ? "ARMED · CANCEL" : "ONE-SHOT"}
          </span>
        </button>

        <!-- E-GMP Vehicle-to-Load (V2L) Discharge Floor (auto-shown when vehicle exposes V2L) -->
        ${C.available ? d`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">V2L DISCHARGE FLOOR</span>
                  <span class="kia-badge ${C.active ? "emerald" : "amber"}">
                    ${C.active ? "V2L ACTIVE" : `FLOOR ${C.limit_pct}%`}
                  </span>
                </div>
                <div class="cap-grid-6">
                  ${m.map(
    (o) => d`
                      <button
                        type="button"
                        class="kia-btn cap-btn ${C.limit_pct === o ? "active-amber" : ""}"
                        aria-pressed=${C.limit_pct === o}
                        @click=${() => {
      g(a, "light"), e.callCockpit("set_v2l_limit", { limit_pct: o });
    }}
                      >
                        ${o}%
                      </button>
                    `
  )}
                </div>
                <div
                  class="kia-num"
                  style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--kia-text-secondary);padding-top:6px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span>Usable Reserve: <strong style="color:var(--kia-text-primary);">${C.usable_kwh.toFixed(1)} kWh</strong></span>
                  <span>~${C.est_hours.toFixed(1)}h @ 1.8 kW</span>
                </div>
              </section>
            ` : y}
      </div>

      <!-- Column 2: AC Home Cap + DC Fast Cap + Local Smart Charging + Regional Port/Current/Cloud TOU -->
      <div class="kia-studio-col">
        <!-- AC HOME CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
            <span class="kia-badge emerald">${u}%</span>
          </div>
          <div class="cap-grid-6">
            ${Z.map(
    (o) => d`
                <button
                  type="button"
                  class="kia-btn cap-btn ${u === o ? "active-emerald" : ""}"
                  aria-pressed=${u === o}
                  @click=${() => X(`number.${t}_ac_charging_limit`, o, !1)}
                >
                  ${o}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- DC FAST CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-sky)">DC FAST CAP</span>
            <span class="kia-badge sky">${p}%</span>
          </div>
          <div class="cap-grid-6">
            ${Z.map(
    (o) => d`
                <button
                  type="button"
                  class="kia-btn cap-btn ${p === o ? "active-sky" : ""}"
                  aria-pressed=${p === o}
                  @click=${() => X(`number.${t}_dc_charging_limit`, o, !0)}
                >
                  ${o}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- LOCAL SMART CHARGING ORCHESTRATOR (Works in ALL regions including USA!) -->
        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">SMART CHARGING</span>
            <span class="kia-badge ${K}">
              ${N.mode === "Off" ? "OFF" : N.status.toUpperCase()}
            </span>
          </div>

          <div class="kia-grid-4" style="gap:6px;">
            ${[
    { val: "Off", lbl: "Off", cls: "active-sky" },
    { val: "Off-Peak Window", lbl: "Off-Peak", cls: "active-emerald" },
    { val: "Dynamic Tariff", lbl: "Tariff", cls: "active-amber" },
    { val: "Solar Surplus", lbl: "Solar", cls: "active-emerald" }
  ].map(
    (o) => d`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${N.mode === o.val ? o.cls : ""}"
                  aria-pressed=${N.mode === o.val}
                  style="height:36px;font-size:10.5px;padding:0 4px;"
                  @click=${() => {
      g(a, "light"), e.setEntityValue("select", "smart_charge_mode", o.val);
    }}
                >
                  ${o.lbl}
                </button>
              `
  )}
          </div>

          ${N.mode === "Off-Peak Window" ? d`
                <div class="kia-grid-2" style="gap:7px;">
                  <div class="tou-win-box">
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Earlier off-peak start"
                      @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${be(G)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak start"
                      @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
                    >
                      <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                    <div style="text-align:center;line-height:1.15;" class="kia-num">
                      <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                        ${be(q)}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="kia-btn tou-step-btn"
                      aria-label="Later off-peak end"
                      @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
  }}
                    >
                      <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                    </button>
                  </div>
                </div>
              ` : N.mode === "Dynamic Tariff" ? d`
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                    <div style="min-width:0;">
                      <div style="font-size:11.5px;font-weight:700;">Max Rate Ceiling</div>
                      <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${N.tariffEntity || "Set Tariff sensor in Config → Charger"}
                      </div>
                    </div>
                    <div style="width:128px;flex-shrink:0;">
                      <div class="kia-stepper">
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Lower max tariff"
                          @click=${() => {
    g(a, "light");
    const o = Math.max(0.01, Number((N.tariffMaxPrice - 0.02).toFixed(2)));
    e.callCockpit("update_config", { tariff_max_price: o });
  }}
                        >
                          <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                        <span class="kia-step-val" style="font-size:11.5px;">${e.currency}${N.tariffMaxPrice.toFixed(2)}</span>
                        <button
                          type="button"
                          class="kia-btn kia-step-btn"
                          aria-label="Raise max tariff"
                          @click=${() => {
    g(a, "light");
    const o = Math.min(3, Number((N.tariffMaxPrice + 0.02).toFixed(2)));
    e.callCockpit("update_config", { tariff_max_price: o });
  }}
                        >
                          <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                        </button>
                      </div>
                    </div>
                  </div>
                ` : N.mode === "Solar Surplus" ? d`
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:11px;background:var(--kia-inset-alt);border:1px solid var(--kia-border-soft);">
                      <div style="min-width:0;">
                        <div style="font-size:11.5px;font-weight:700;">Min Solar Export</div>
                        <div style="font-size:10px;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${N.solarEntity || "Set Solar sensor in Config → Charger"}
                        </div>
                      </div>
                      <div style="width:128px;flex-shrink:0;">
                        <div class="kia-stepper">
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Lower solar minimum"
                            @click=${() => {
    g(a, "light");
    const o = Math.max(0.5, Number((N.solarMinKw - 0.5).toFixed(1)));
    e.callCockpit("update_config", { solar_min_kw: o });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val" style="font-size:11.5px;">${N.solarMinKw.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Raise solar minimum"
                            @click=${() => {
    g(a, "light");
    const o = Math.min(11, Number((N.solarMinKw + 0.5).toFixed(1)));
    e.callCockpit("update_config", { solar_min_kw: o });
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                  ` : y}

          ${N.mode !== "Off" ? d`
                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("evaluate_smart_charging"), Fe(a, "Evaluated Smart Charging schedule", "info");
  }}
                >
                  <ha-icon icon="mdi:flash-auto" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  Evaluate Smart Charging Now
                </button>
              ` : y}
        </section>

        <!-- CHARGE PORT & AC CURRENT (region-gated) -->
        ${I || F ? d`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">
                    ${I && F ? "CHARGE PORT & AC CURRENT" : I ? "CHARGE PORT DOOR" : "AC CHARGING CURRENT"}
                  </span>
                  ${e.pendingAction.includes("Port") ? d`<span class="kia-badge sky">${e.pendingAction.toUpperCase()}</span>` : e.chargePortOpen !== null ? d`
                          <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                            ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                          </span>
                        ` : y}
                </div>
                ${I ? d`
                      <div class="kia-grid-2" style="gap:7px;">
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${e.pendingAction.startsWith("Opening Port") ? "active-sky" : e.chargePortOpen === !0 ? "active-amber" : ""}"
                          style="height:38px;"
                          @click=${() => {
    g(a, "medium"), e.callCockpit("charge_port_action", { action_type: "open" });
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
    g(a, "medium"), e.callCockpit("charge_port_action", { action_type: "close" });
  }}
                        >
                          <ha-icon
                            icon=${e.pendingAction.startsWith("Closing Port") ? "mdi:cloud-sync-outline" : "mdi:door-closed-lock"}
                            style="--mdc-icon-size:16px;color:${e.chargePortOpen === !1 ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
                          ></ha-icon>
                          ${e.pendingAction.startsWith("Closing Port") ? "Closing…" : "Close Port"}
                        </button>
                      </div>
                    ` : y}
                ${F ? d`
                      <div class="kia-grid-3" style="gap:7px;">
                        ${[
    { val: "60%", lbl: "Min 60%", cls: "active-amber" },
    { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
    { val: "100%", lbl: "Max 100%", cls: "active-emerald" }
  ].map(
    (o) => d`
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${e.liveChargingCurrent === o.val ? o.cls : ""}"
                              style="height:38px;font-size:11px;padding:0 4px;"
                              @click=${() => {
      g(a, "light"), e.callCockpit("set_charge_current", { level: o.val });
    }}
                            >
                              ${o.lbl}
                            </button>
                          `
  )}
                      </div>
                    ` : y}
              </section>
            ` : y}

        <!-- VEHICLE CLOUD OFF-PEAK TOU (EU/CA/AU/BR — regions supporting Kia Connect cloud TOU) -->
        ${e.capabilities.off_peak ? d`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">VEHICLE TOU SCHEDULE</span>
                  <span class="kia-badge ${H ? "emerald" : ""}">${w}</span>
                </div>

                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { val: "Off", cls: "active-sky" },
    { val: "Off-Peak Only", cls: "active-emerald" },
    { val: "Prefer Off-Peak", cls: "active-emerald" }
  ].map(
    (o) => d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${$ === o.val ? o.cls : ""}"
                        style="height:36px;font-size:10.5px;padding:0 4px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", o.val, `input_select.${t}_off_peak_mode`);
    }}
                      >
                        ${o.val}
                      </button>
                    `
  )}
                </div>

                ${N.mode !== "Off-Peak Window" ? d`
                      <div class="kia-grid-2" style="gap:7px;">
                        <div class="tou-win-box">
                          <button
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Earlier start time"
                            @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">START</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${be(G)}
                            </div>
                          </div>
                          <button
                            type="button"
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
                            type="button"
                            class="kia-btn tou-step-btn"
                            aria-label="Earlier end time"
                            @click=${() => {
    g(a, "light"), e.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <div style="text-align:center;line-height:1.15;" class="kia-num">
                            <div style="font-size:10px;font-weight:600;color:var(--kia-text-muted);">END</div>
                            <div style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);margin-top:1px;">
                              ${be(q)}
                            </div>
                          </div>
                          <button
                            type="button"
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
                    ` : y}

                <button
                  type="button"
                  class="kia-btn tou-apply-btn"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("apply_off_peak_schedule");
  }}
                >
                  <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:16px;color:var(--kia-accent-sky)"></ha-icon>
                  ${$ === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Push ${$} to Vehicle`}
                </button>
              </section>
            ` : y}
      </div>
    </div>
  `;
}
const _a = Ue`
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
function $a(a, e) {
  e && a.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    })
  );
}
const Si = /* @__PURE__ */ new WeakMap(), Ei = /* @__PURE__ */ new WeakMap();
function wa(a, e) {
  const t = e.prefix, i = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), s = e.num(`sensor.${t}_ev_range`), n = Number.isFinite(r) && r > 0, c = Number.isFinite(s) && s >= 0, l = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, v = Math.round(e.num(l ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), u = n && c ? Math.max(Math.round(s), Math.round(s * (100 / r))) : NaN, p = Number.isFinite(u) ? Math.round(u * (v / 100)) : NaN, b = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), _ = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), L = e.num(`sensor.${t}_odometer`), A = e.num(`sensor.${t}_car_battery_level`), E = e.num(`sensor.${t}_12v_battery_voltage_est`), M = e.num(`sensor.${t}_dtc_count`), R = e.num(`sensor.${t}_ev_state_of_health_battery`), T = e.str(`sensor.${t}_next_service`, ""), h = Number(T), O = T ? Number.isFinite(h) ? `${Math.round(h).toLocaleString()} ${e.distUnit}` : T : "—", z = Ot(e.str(`sensor.${t}_last_updated_at`)), D = Number.isFinite(M) && M > 0 || Number.isFinite(A) && A < 65, W = Number.isFinite(A) ? A < 65 ? "Check" : Number.isFinite(E) ? `${E.toFixed(1)}V` : "Nominal" : "Offline", U = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((f) => ({ l: f.l, open: e.isOn(f.e) })), N = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((f) => e.has(f.e)).map((f) => ({ l: f.l, open: e.isOn(f.e), ic: f.ic })), C = e.tpmsTires, $ = e.windows, G = [
    { key: "fl", code: "FL", name: "Front Left", val: $.fl },
    { key: "fr", code: "FR", name: "Front Right", val: $.fr },
    { key: "rl", code: "RL", name: "Rear Left", val: $.rl },
    { key: "rr", code: "RR", name: "Rear Right", val: $.rr }
  ], q = Si.get(a) || "fl", H = G.find((f) => f.key === q) || G[0], w = G.filter((f) => f.val === 1).length, X = G.filter((f) => f.val === 2).length, Z = w === 0 && X === 0, m = w === 4, P = X === 4, V = /^(Closing|Opening|Venting)\b/.test(e.pendingAction) ? e.pendingAction : "", I = V ? V.toUpperCase() : Z ? "ALL CLOSED" : m ? "ALL 4 OPEN" : P ? "ALL 4 VENTED" : `${w + X} ${w > 0 ? "OPEN" : "VENTED"}`, F = V ? "sky" : Z ? "emerald" : w > 0 ? "danger" : "amber", K = U.filter((f) => f.open).length + N.filter((f) => f.open).length, o = C.filter((f) => f.low).length, x = K + o + w + X, te = Number.isFinite(M) && M > 0 ? "danger" : "", ie = e.health12v, S = ie.status.toLowerCase(), B = S.includes("attention") || S.includes("low") || S.includes("watch") || ie.soc !== null && ie.soc < ie.low_threshold ? "danger" : S.includes("elevated") ? "amber" : "", ae = K > 0 || w > 0 ? "danger" : X > 0 || o > 0 ? "amber" : "", J = Ei.get(a) || "overview", Q = (f) => {
    var ne;
    g(a, "light"), Ei.set(a, f), (ne = a.requestUpdate) == null || ne.call(a);
  }, j = (f) => `color:${f};background:color-mix(in srgb,${f} 13%,transparent);border:1px solid color-mix(in srgb,${f} 34%,transparent);`, me = (f, ne, ge) => {
    const pe = () => {
      g(a, "medium"), e.callCockpit("set_windows_action", { scope: f, mode: ne });
    };
    if (ge) {
      Re(a, {
        title: ge,
        message: `Lower all 4 windows on ${e.liveVehicleName} via Kia Connect.`,
        confirmLabel: "Open All",
        tone: "danger",
        onConfirm: pe
      });
      return;
    }
    pe();
  };
  return d`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Alert-Aware Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Diagnostics sections"
        @keydown=${Nt}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${J === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${J === "overview"}
          @click=${() => Q("overview")}
        >
          Overview
          ${te ? d`<span class="kia-tab-dot ${te}"></span>` : y}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${J === "iccu" ? "active" : ""}"
          role="tab"
          aria-selected=${J === "iccu"}
          @click=${() => Q("iccu")}
        >
          12V &amp; ICCU
          ${B ? d`<span class="kia-tab-dot ${B}"></span>` : y}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${J === "perimeter" ? "active" : ""}"
          role="tab"
          aria-selected=${J === "perimeter"}
          @click=${() => Q("perimeter")}
        >
          Perimeter &amp; Tires
          ${ae ? d`<span class="kia-tab-dot ${ae}"></span>` : y}
        </button>
      </div>

      ${J === "overview" ? d`
            <!-- Tab 1 Col 1: Lock/Unlock + Range & Limit Projections -->
            <div class="kia-studio-col">
              <div class="kia-grid-2">
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
                  aria-pressed=${i}
                  style="height:44px;border-radius:999px;font-size:12px;"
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
                  type="button"
                  class="kia-btn kia-pill-btn ${i ? "" : "active-amber"}"
                  aria-pressed=${!i}
                  style="height:44px;border-radius:999px;font-size:12px;"
                  @click=${() => {
    Re(a, {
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
                  <span class="kia-badge emerald">CAP ${v}%</span>
                </div>
                <div class="kia-grid-2" style="gap:10px;">
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">TARGET (${v}%)</div>
                    <div class="kia-tile-val" style="font-size:21px;color:var(--kia-accent-emerald)">
                      ${Number.isFinite(p) ? p : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">FULL CAPACITY</div>
                    <div class="kia-tile-val" style="font-size:21px;">
                      ${Number.isFinite(u) ? u : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                </div>
                ${b > 0 ? d`
                      <div class="session-ftr">
                        <span>Needed to ${v}% Cap</span>
                        <span style="color:var(--kia-text-primary)">
                          +${b.toFixed(1)} kWh · ${e.currency}${_.toFixed(2)}
                        </span>
                      </div>
                    ` : y}
              </section>
            </div>

            <!-- Tab 1 Col 2: Vehicle Vitals (Balanced 3x2) -->
            <div class="kia-studio-col">
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">VEHICLE VITALS</span>
                  <span class="kia-badge ${D ? "amber" : "emerald"}">${D ? "CHECK" : "ALL CLEAR"}</span>
                </div>
                <div class="kia-grid-3" style="gap:9px;">
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">ODOMETER</div>
                    <div class="kia-tile-val">
                      ${Number.isFinite(L) ? `${Math.round(L).toLocaleString()} ${e.distUnit}` : "—"}
                    </div>
                    <div class="kia-tile-sub">Cumulative</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">12V AUX</div>
                    <div
                      class="kia-tile-val"
                      style="color:${Number.isFinite(A) ? A < 55 ? "var(--kia-accent-danger)" : A < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(A) ? `${Math.round(A)}%` : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${j(
    Number.isFinite(A) ? A < 55 ? "var(--kia-accent-danger)" : A < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${W}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">${Number.isFinite(R) ? "PACK SOH" : "CHARGE PORT"}</div>
                    <div class="kia-tile-val" style="color:${Number.isFinite(R) || e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
                      ${Number.isFinite(R) ? `${Math.round(R)}%` : e.pluggedIn ? "Plugged" : "Unplugged"}
                    </div>
                    ${Number.isFinite(R) ? d`<div class="kia-tile-sub">Battery Health</div>` : d`
                          <span
                            class="vital-pill"
                            style=${j(e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
                          >
                            ${e.pluggedIn ? "CONNECTED" : "IDLE"}
                          </span>
                        `}
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SERVICE</div>
                    <div class="kia-tile-val">${O}</div>
                    <div class="kia-tile-sub">Upcoming</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">DTC CODES</div>
                    <div
                      class="kia-tile-val"
                      style="color:${Number.isFinite(M) ? M > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(M) ? String(M) : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${j(
    Number.isFinite(M) ? M > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${Number.isFinite(M) ? M > 0 ? "FAULT" : "CLEAR" : "N/A"}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SYNC</div>
                    <div class="kia-tile-val">${z}</div>
                    <div class="kia-tile-sub">Telemetry</div>
                  </div>
                </div>
              </section>
            </div>
          ` : J === "iccu" ? Ca(a, e) : d`
              <!-- Tab 3 Col 1: Doors & Body Closures -->
              <div class="kia-studio-col">
                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">DOORS &amp; CLOSURES</span>
                    <span class="kia-badge ${K > 0 ? "danger" : "emerald"}">
                      ${K > 0 ? `${K} OPEN` : "ALL SECURED"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    ${U.map(
    (f) => d`
                        <div class="perim-cell ${f.open ? "alert" : ""}">
                          <span style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;">
                            <ha-icon
                              icon="mdi:car-door"
                              style="--mdc-icon-size:15px;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${f.l}
                          </span>
                          <span style="font-size:10px;font-weight:800;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                            ${f.open ? "OPEN" : "OK"}
                          </span>
                        </div>
                      `
  )}
                  </div>

                  ${N.length > 0 ? d`
                        <div style="display:grid;grid-template-columns:repeat(${N.length},minmax(0,1fr));gap:8px;margin-top:8px;">
                          ${N.map(
    (f) => d`
                              <div class="perim-cell ${f.open ? "alert" : ""}">
                                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;">
                                  <ha-icon icon=${f.ic} style="--mdc-icon-size:14px"></ha-icon>
                                  ${f.l}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${f.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                                  ${f.open ? "OPEN" : "OK"}
                                </span>
                              </div>
                            `
  )}
                        </div>
                      ` : y}
                </section>
              </div>

              <!-- Tab 3 Col 2: Windows (Interactive or Read-Only) + TPMS Pressures -->
              <div class="kia-studio-col">
                ${e.capabilities.windows ? d`
                      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                        <div class="kia-card-hdr" style="margin-bottom:0;">
                          <span class="kia-eyebrow">WINDOWS CONTROL</span>
                          <span class="kia-badge ${F}">${I}</span>
                        </div>

                        <div class="kia-grid-3" style="gap:7px;">
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${Z ? "active-emerald" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => me("all", "0")}
                          >
                            Close All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${P ? "active-amber" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => me("all", "2")}
                          >
                            Vent All
                          </button>
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn ${m ? "active-danger" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => me("all", "1", "Open All 4 Windows?")}
                          >
                            Open All
                          </button>
                        </div>

                        <div class="kia-grid-4" style="gap:7px;">
                          ${G.map((f) => {
    const ne = f.val === 1 ? "OPEN" : f.val === 2 ? "VENT" : "CLOSED", ge = f.val === 1 ? "var(--kia-accent-danger)" : f.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)";
    return d`
                              <button
                                type="button"
                                class="kia-btn win-tile ${q === f.key ? "selected" : ""}"
                                @click=${() => {
      var pe;
      g(a, "selection"), Si.set(a, f.key), (pe = a.requestUpdate) == null || pe.call(a);
    }}
                              >
                                <span class="win-tile-code">${f.code}</span>
                                <span class="win-tile-state" style="color:${ge};">${ne}</span>
                              </button>
                            `;
  })}
                        </div>

                        <div class="win-drawer">
                          <span style="font-size:11.5px;font-weight:700;color:var(--kia-text-primary);white-space:nowrap;">
                            ${H.name}
                          </span>
                          <div class="win-drawer-btns">
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${H.val === 0 ? "active-emerald" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => me(H.key, "0")}
                            >
                              Close
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${H.val === 2 ? "active-amber" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => me(H.key, "2")}
                            >
                              Vent
                            </button>
                            <button
                              type="button"
                              class="kia-btn kia-pill-btn ${H.val === 1 ? "active-danger" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => me(H.key, "1")}
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      </section>
                    ` : y}

                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">${e.capabilities.windows ? "TIRE PRESSURE (TPMS)" : "WINDOWS & TPMS"}</span>
                    <span class="kia-badge ${x > K ? w > 0 ? "danger" : "amber" : "emerald"}">
                      ${o > 0 ? `${o} LOW TIRE` : w + X > 0 ? `${w + X} WINDOW` : "NOMINAL"}
                    </span>
                  </div>

                  ${e.capabilities.windows ? y : d`
                        <div class="kia-grid-4" style="gap:7px;margin-bottom:8px;">
                          ${G.map((f) => {
    const ne = f.val === 1 ? "OPEN" : f.val === 2 ? "VENT" : "CLOSED", ge = f.val === 1 ? "var(--kia-accent-danger)" : f.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", pe = f.val === 1 || f.val === 2;
    return d`
                              <div
                                class="tpms-cell"
                                style="flex-direction:column;gap:3px;padding:10px 4px;${pe ? `border-color:color-mix(in srgb,${ge} 44%,transparent);` : ""}"
                              >
                                <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                                  <ha-icon
                                    icon="mdi:window-closed-variant"
                                    style="--mdc-icon-size:13px;color:${pe ? ge : "var(--kia-text-secondary)"}"
                                  ></ha-icon>
                                  ${f.code}
                                </span>
                                <span style="font-size:10px;font-weight:800;color:${ge};">${ne}</span>
                              </div>
                            `;
  })}
                        </div>
                      `}

                  <div style="display:grid;grid-template-columns:repeat(${Math.max(1, C.length)},minmax(0,1fr));gap:7px;">
                    ${C.map(
    (f) => d`
                        <div class="tpms-cell kia-num ${f.low ? "alert" : ""}" style="flex-direction:column;gap:3px;padding:10px 5px;">
                          <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;">
                            <ha-icon
                              icon="mdi:tire"
                              style="--mdc-icon-size:13px;color:${f.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${f.label}
                          </span>
                          <span style="font-size:10.5px;font-weight:800;color:${f.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                            ${f.pressure !== null ? `${f.pressure} ${f.unit}` : f.low ? "LOW" : "OK"}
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
function Ca(a, e) {
  const t = e.health12v, i = t.status.toLowerCase(), r = i.includes("attention") || i.includes("low") || i.includes("watch") ? "danger" : i.includes("elevated") ? "amber" : "emerald", s = t.soc === null ? "var(--kia-text-muted)" : t.soc < t.low_threshold ? "var(--kia-accent-danger)" : t.soc < t.low_threshold + 10 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", n = t.topups_today >= 3 ? "var(--kia-accent-amber)" : t.topups_today >= 1 ? "var(--kia-accent-sky)" : "var(--kia-text-primary)", c = t.topups_7d >= 14 ? "var(--kia-accent-danger)" : t.topups_7d >= 8 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", l = t.history.filter((m) => Number.isFinite(m[1]) && m[1] > 0), v = new Set(l.map((m) => m[0])).size, u = l.length >= 2 && v >= 2, p = l.map((m) => m[1]), b = p.length ? Math.min(...p) : t.low_threshold, _ = Math.max(0, Math.min(40, t.low_threshold - 10, b - 5)), L = 100, A = Math.max(10, L - _), E = 32, M = 272, R = 10, T = 82, h = (m) => Number((T - (Math.max(_, Math.min(L, m)) - _) / A * (T - R)).toFixed(1)), O = h(t.low_threshold);
  let z = "", D = "", W = M, U = h(t.soc ?? 80), N = t.soc ?? 0;
  if (u) {
    const m = l[0][0], P = l[l.length - 1][0], V = Math.max(1, P - m), I = l.map((F) => {
      const K = (F[0] - m) / V, o = Number((E + K * (M - E)).toFixed(1)), x = h(F[1]);
      return [o, x];
    });
    z = I.map((F, K) => `${K === 0 ? "M" : "L"} ${F[0]} ${F[1]}`).join(" "), D = `${z} L ${I[I.length - 1][0]} ${T} L ${I[0][0]} ${T} Z`, W = I[I.length - 1][0], U = I[I.length - 1][1], N = l[l.length - 1][1];
  }
  const C = t.daily_counts.slice(-7), $ = [...Array(Math.max(0, 7 - C.length)).fill(0), ...C], G = Math.max(4, ...$), q = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"], H = t.last_topup ? Ot(t.last_topup) : "None logged", w = e.wakeGuardEnabled, X = e.apiCallsToday, Z = e.wakeGuardBlock;
  return d`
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
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${s}">
              ${t.soc !== null ? `${t.soc}%` : "—"}
            </div>
            <div class="kia-tile-sub">Warn &lt; ${t.low_threshold}%</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">TOP-UPS TODAY</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${n}">${t.topups_today}×</div>
            <div class="kia-tile-sub">Parked HV</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">7-DAY CYCLES</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${c}">${t.topups_7d}×</div>
            <div class="kia-tile-sub">ICCU Load</div>
          </div>
        </div>

        <div class="iccu-chart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:700;letter-spacing:0.05em;color:var(--kia-text-muted);text-transform:uppercase;">
              12V SOC TREND (7D)
            </span>
            <span class="kia-num" style="font-size:10px;font-weight:700;color:var(--kia-text-secondary);">
              ${u ? `${l.length} samples · Now ${Math.round(N)}%` : "Collecting trend"}
            </span>
          </div>
          ${u ? re`
                <svg viewBox="0 0 280 104" style="width:100%;height:104px;display:block;overflow:visible;" role="img" aria-label="7-day 12V battery state of charge trend">
                  <defs>
                    <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.30" />
                      <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                    </linearGradient>
                  </defs>
                  <!-- Subtle horizontal gridlines + left Y-axis ticks -->
                  <line x1=${E} y1=${R} x2=${M} y2=${R} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <line x1=${E} y1=${T} x2=${M} y2=${T} stroke="var(--kia-border-soft)" stroke-width="1" />
                  <text x=${E - 4} y=${R + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">100%</text>
                  <text x=${E - 4} y=${O + 3} text-anchor="end" fill="var(--kia-accent-amber)" font-size="9" font-weight="700">${t.low_threshold}%</text>
                  <text x=${E - 4} y=${T + 3} text-anchor="end" fill="var(--kia-text-muted)" font-size="9" font-weight="600">${Math.round(_)}%</text>

                  <!-- Alert floor line -->
                  <line
                    x1=${E}
                    y1=${O}
                    x2=${M}
                    y2=${O}
                    stroke="var(--kia-accent-amber)"
                    stroke-width="1.2"
                    stroke-dasharray="4 3"
                    opacity="0.80"
                  />
                  <path d=${D} fill="url(#kia-12v-grad)" />
                  <path
                    d=${z}
                    fill="none"
                    stroke=${s}
                    stroke-width="2.3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx=${W} cy=${U} r="4" fill=${s} />

                  <!-- Bottom X-axis time ticks -->
                  <text x=${E} y="98" text-anchor="start" fill="var(--kia-text-muted)" font-size="9" font-weight="600">7d</text>
                  <text x=${(E + M) / 2} y="98" text-anchor="middle" fill="var(--kia-text-muted)" font-size="9" font-weight="600">3d</text>
                  <text x=${M} y="98" text-anchor="end" fill="var(--kia-text-secondary)" font-size="9" font-weight="700">Now</text>
                </svg>
              ` : d`
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 8px;text-align:center;">
                  <div class="kia-num" style="font-size:13px;font-weight:700;color:${s};">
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
              12V Wake Guard · <span class="kia-num" style="color:var(--kia-accent-sky);">${X}</span> calls today
            </div>
            <div style="font-size:10.5px;font-weight:500;color:${Z ? "var(--kia-accent-amber)" : "var(--kia-text-muted)"};margin-top:2px;">
              ${Z || "Blocks redundant wakes when 12V drops below alert floor"}
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn ${w ? "active-emerald" : ""}"
            aria-pressed=${w}
            style="height:32px;padding:0 11px;font-size:10.5px;flex-shrink:0;"
            @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "12v_wake_guard", !w);
  }}
          >
            ${w ? "Guard ON" : "Guard OFF"}
          </button>
        </div>
      </section>
    </div>

    <!-- Tab 2 Col 2: 7-Day Parked HV Top-Up Cycles + ICCU Threshold Guide -->
    <div class="kia-studio-col">
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">HV TOP-UP CYCLES (7D)</span>
          <span style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);white-space:nowrap;">Last: ${H}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:86px;padding-top:4px;">
          ${$.map((m, P) => {
    const V = m > 0 ? Math.max(18, Math.round(m / G * 100)) : 8, I = m >= 4 ? "var(--kia-accent-danger)" : m >= 2 ? "var(--kia-accent-amber)" : m > 0 ? "var(--kia-accent-sky)" : "var(--kia-border-soft)";
    return d`
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:10px;font-weight:700;color:${m > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${m}
                </span>
                <div style="width:100%;height:50px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:70%;max-width:22px;height:${V}%;border-radius:6px 6px 3px 3px;background:${I};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:10px;font-weight:600;color:${P === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${q[P]}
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
function Sa(a, e) {
  var pe, ht, bt, et;
  const t = e.prefix, i = e.currency, r = { $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" }[i] || i, s = e.str(`device_tracker.${t}_location`).toLowerCase() === "home", n = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), c = e.cockpitEntity("sensor", "evse_status", `sensor.${t}_evse_status`), l = n ? e.num(n, 0) : 0, v = (c ? e.str(c, "") : "").toLowerCase(), u = ["charging", "in_use", "on", "active", "delivering"].includes(v) || l > 0.5, p = e.charging || s && u, b = a, _ = b._anTab || "overview", L = (ue) => {
    var $e;
    g(a, "light"), b._anTab = ue, ($e = b.requestUpdate) == null || $e.call(b);
  }, A = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), E = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), M = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), R = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), T = String((R ? (ht = (pe = e.raw(R)) == null ? void 0 : pe.attributes) == null ? void 0 : ht.source : void 0) || "").toUpperCase(), h = T === "EVSE" || T === "CPH50", O = p && (T === "DCFC" || e.num(`sensor.${t}_ev_charging_power`, 0) > 25), z = p && s && u || !p && h, D = O || !p && T === "DCFC", W = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), U = W > 0.5 ? W : e.distUnit === "km" ? 4.5 : 2.8, N = e.electricityRate > 0 ? e.electricityRate : 0.14, C = e.dcRate > 0 ? e.dcRate : 0.48, $ = (e.batteryKwh > 20 ? e.batteryKwh : 99.8) * 0.7, G = 100 / U * N, q = $ * N, H = $ * C, w = Math.max(0, H - q), X = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), Z = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), m = Math.round(e.num(O ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), P = O ? e.dcRate : e.electricityRate, V = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), I = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), F = (V ? (bt = e.raw(V)) == null ? void 0 : bt.attributes : void 0) || {}, K = (I ? (et = e.raw(I)) == null ? void 0 : et.attributes : void 0) || {}, o = Number(F.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), x = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), te = Number(F.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), ie = Number(F.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), S = Number(K.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), B = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), ae = Number(K.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), J = x > 0.5 && B > 0 ? B / x : NaN, Q = e.sessionHistory.slice(0, 12), j = e.lifetimeEnergy, me = j.total > 0.1 ? Math.min(100, Math.round(j.home / j.total * 100)) : 0, f = [];
  l > 0.05 && f.push(`${l.toFixed(1)} kW`), v ? f.push(v.replace(/_/g, " ")) : f.push("Ready");
  const ne = [];
  n && ne.push({ entity: n, name: "Charger" }), e.raw(`sensor.${t}_ev_charging_power`) && ne.push({ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" });
  const ge = {
    type: "history-graph",
    title: "",
    hours_to_show: 6,
    entities: ne.length > 0 ? ne : [{ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" }]
  };
  return d`
    <div class="kia-studio">
      <!-- Phone-only 2-Tab Switcher (Tablet shows both columns side-by-side) -->
      <div
        class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2"
        role="tablist"
        aria-label="Analytics sections"
        @keydown=${Nt}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${_ === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${_ === "overview"}
          @click=${() => L("overview")}
        >
          Overview
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${_ === "history" ? "active" : ""}"
          role="tab"
          aria-selected=${_ === "history"}
          @click=${() => L("history")}
        >
          History${Q.length > 0 ? ` (${Q.length})` : ""}
        </button>
      </div>

      <!-- Column 1 (Overview): Live/Last Session + Weekly/Monthly/YTD + Lifetime HA Energy + Cost Insights -->
      <div class="kia-studio-col kia-tablet-reveal ${_ !== "overview" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">${p ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
            <div style="display:flex;align-items:center;gap:5px;">
              ${z ? d`<span class="kia-badge sky">EVSE</span>` : D ? d`<span class="kia-badge sky">DCFC</span>` : y}
              <span class="kia-badge ${p ? "emerald" : ""}">${p ? "LIVE" : "COMPLETED"}</span>
            </div>
          </div>

          <div class="kia-grid-4" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EFF</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${W > 0 ? W.toFixed(1) : "—"}
              </div>
              <div class="kia-tile-sub">${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ENERGY</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-emerald)">
                ${A.toFixed(1)}
              </div>
              <div class="kia-tile-sub">kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">COST</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                ${i}${E.toFixed(2)}
              </div>
              <div class="kia-tile-sub">${r}</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ADDED</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-text-primary)">
                +${Math.round(M)}
              </div>
              <div class="kia-tile-sub">${e.distUnit === "km" ? "km" : "miles"}</div>
            </div>
          </div>

          ${e.evseEnabled || n || c ? d`
                <div class="evse-bar">
                  <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                    <span
                      style="width:6px;height:6px;border-radius:999px;background:${u ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                    ></span>
                    ${e.evseName}
                  </span>
                  <span style="color:var(--kia-text-primary);">${f.join(" · ")}</span>
                </div>
              ` : y}

          ${X > 0 ? d`
                <div class="session-ftr">
                  <span>
                    To ${m}% ${O ? "DC " : ""}Cap${P > 0 ? ` · ${i}${P.toFixed(O ? 2 : 3)}/kWh` : ""}
                  </span>
                  <span style="color:var(--kia-text-primary);white-space:nowrap;">
                    +${X.toFixed(1)} kWh · ${i}${Z.toFixed(2)}
                  </span>
                </div>
              ` : y}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
            <span class="kia-badge emerald">
              ${ie > 0 ? `${ie} SESSION${ie === 1 ? "" : "S"} · MO` : "LEDGER READY"}
            </span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS WEEK</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${o.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${i}${S.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS MONTH</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${x.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${i}${B.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">YEAR TO DATE</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">
                ${te.toFixed(1)}<span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-secondary);font-weight:700;">
                ${i}${ae.toFixed(2)}
              </div>
            </div>
          </div>

          ${j.total > 0 ? d`
                <div style="margin-top:11px;padding-top:10px;border-top:1px solid var(--kia-border-soft);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;letter-spacing:0.6px;color:var(--kia-text-muted);text-transform:uppercase;">
                      LIFETIME · HA ENERGY READY
                    </span>
                    <span class="kia-num" style="font-size:11px;font-weight:800;color:var(--kia-text-primary);">
                      ${j.total.toFixed(1)} kWh · ${i}${j.cost.toFixed(2)}
                    </span>
                  </div>
                  <div style="height:6px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;display:flex;">
                    <div
                      style="width:${me}%;background:var(--kia-accent-emerald);height:100%;"
                      title="Home AC ${j.home.toFixed(1)} kWh"
                    ></div>
                    <div
                      style="width:${Math.max(0, 100 - me)}%;background:var(--kia-accent-sky);height:100%;"
                      title="DC Fast ${j.dcfc.toFixed(1)} kWh"
                    ></div>
                  </div>
                  <div
                    class="kia-num"
                    style="display:flex;justify-content:space-between;margin-top:5px;font-size:10px;font-weight:600;color:var(--kia-text-muted);"
                  >
                    <span>Home AC: ${j.home.toFixed(1)} kWh (${me}%)</span>
                    <span>DC Fast: ${j.dcfc.toFixed(1)} kWh</span>
                  </div>
                </div>
              ` : y}

          ${Number.isFinite(J) ? d`
                <div class="session-ftr">
                  <span>Monthly Blended Rate</span>
                  <span style="color:var(--kia-text-primary);">${i}${J.toFixed(3)}/kWh</span>
                </div>
              ` : y}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">COST &amp; EFFICIENCY INSIGHTS</span>
            <span class="kia-badge emerald">SAVE ${i}${w.toFixed(0)} AT HOME</span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">PER 100 ${e.distUnit.toUpperCase()}</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${i}${G.toFixed(2)}</div>
              <div class="kia-tile-sub">@ ${U.toFixed(1)} ${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">HOME 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${i}${q.toFixed(2)}</div>
              <div class="kia-tile-sub">${i}${N.toFixed(3)}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">DC FAST 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-text-primary)">${i}${H.toFixed(2)}</div>
              <div class="kia-tile-sub">${i}${C.toFixed(2)}/kWh</div>
            </div>
          </div>
        </section>
      </div>

      <!-- Column 2 (History): Persistent Session History Ledger + Atelier-Framed 6-Hour Charge Power Graph -->
      <div class="kia-studio-col kia-tablet-reveal ${_ !== "history" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">CHARGING SESSION HISTORY</span>
            <span class="kia-badge ${Q.length > 0 ? "sky" : ""}">
              ${Q.length > 0 ? `LAST ${Q.length}` : "READY"}
            </span>
          </div>
          ${Q.length > 0 ? d`
                <div class="sess-ledger">
                  ${Q.map((ue) => {
    const $e = String(ue.source || "VEHICLE").toUpperCase(), Qt = $e === "DCFC" ? "sky" : $e === "EVSE" ? "emerald" : "", Tt = Number(ue.kwh || 0), vt = Number(ue.cost || 0), le = Number(ue.start_soc), we = Number(ue.end_soc), de = Number.isFinite(le) && Number.isFinite(we) && we > 0 ? `${Math.round(le)}% → ${Math.round(we)}%` : "", ee = Number(ue.peak_kw || 0), Ce = String(ue.location || "").trim(), tt = ue.ended_at ? Ot(ue.ended_at) : "", zt = [de, ee > 0.5 ? `${ee.toFixed(1)} kW` : "", Ce, tt].filter(Boolean);
    return d`
                      <div class="sess-row">
                        <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
                          <div style="display:flex;align-items:center;gap:6px;">
                            <span class="kia-badge ${Qt}" style="padding:2px 7px;font-size:10px;">${$e}</span>
                            <span
                              style="font-size:12px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                            >
                              ${de || Ce || "Completed Session"}
                            </span>
                          </div>
                          <div
                            style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                          >
                            ${zt.filter((Pt) => Pt !== de).join(" · ") || "Logged automatically"}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div style="font-size:13px;font-weight:800;color:var(--kia-text-primary);">
                            +${Tt.toFixed(1)} kWh
                          </div>
                          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);">
                            ${i}${vt.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    `;
  })}
                </div>
              ` : d`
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
            <span class="kia-badge sky">${p ? "LIVE CURVE" : "6H HISTORY"}</span>
          </div>
          <kia-ha-card-embed
            frameless
            style="min-height:196px;"
            .hass=${e.hass}
            .cardConfig=${ge}
            fallbackText="6-Hour Charge Power graph unavailable."
          ></kia-ha-card-embed>
        </section>
      </div>
    </div>
  `;
}
function Ea(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.skipNextDeparture, s = e.departureSlots, n = e.nextDeparture, c = e.departureComfortMode, l = a, v = Math.max(0, s.findIndex((S) => S.enabled)), u = typeof l._depSlotIdx == "number" ? l._depSlotIdx : v, p = Math.min(Math.max(0, u), Math.max(0, s.length - 1)), b = s[p] || {
    name: "Commute",
    enabled: !0,
    time: e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`),
    days: [0, 1, 2, 3, 4]
  }, _ = (S) => {
    var B;
    g(a, "light"), l._depSlotIdx = S, (B = l.requestUpdate) == null || B.call(l);
  }, L = (S, B) => {
    e.callCockpit("update_config", { departure_slots: S }), B && e.setEntityValue("time", "departure_ready_by", B, `input_datetime.${t}_ready_by`);
  }, A = (S) => {
    const B = s.map((ae, J) => J === p ? { ...ae, ...S } : ae);
    L(B, p === 0 && S.time ? S.time : void 0);
  }, E = e.cockpitEntity("time", "departure_ready_by", `input_datetime.${t}_ready_by`), M = b.time || e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), R = be(M), T = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), h = Math.round(ve(a, `dep_lead:${t}`, T)), O = e.departureTemp, z = Math.round(ve(a, `dep_temp:${t}`, O)), D = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), W = Math.round(ve(a, `dep_buf:${t}`, D)), U = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), N = ve(a, `dep_home_kw:${t}`, U), C = Math.min(100, Math.max(0, e.num(`sensor.${t}_ev_battery_level`, 0))), $ = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), G = Math.max(20, e.batteryKwh), q = C > 0 && C < $ ? ($ - C) / 100 * G : 0, H = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), w = Math.max(0, Number.isFinite(H) ? H : q), X = w > 0.2 ? Math.round(w / N * 60) : 0, Z = w > 0.2 ? be(wt(M, -(W + X))) : "At Cap", m = be(wt(M, -h)), P = ["M", "T", "W", "T", "F", "S", "S"], V = b.days.length === 5 && [0, 1, 2, 3, 4].every((S) => b.days.includes(S)), I = b.days.length === 7, F = b.days.length === 2 && b.days.includes(5) && b.days.includes(6), K = I ? "Every Day" : V ? "Mon–Fri" : F ? "Sat–Sun" : b.days.length === 0 ? "No days" : b.days.map((S) => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][S] || "").join(", "), o = i ? r || n.skipped ? "NEXT SKIPPED" : n.ready_by ? `${n.weekday ? `${n.weekday.toUpperCase()} ` : ""}${be(n.ready_by)}` : `${K.toUpperCase()} · ARMED` : "STANDBY", x = e.outdoorTemp, te = [
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" }
  ], ie = [
    { val: "Auto by Weather", lbl: "Auto Weather", ic: "mdi:weather-partly-cloudy" },
    { val: "Winter Preset", lbl: "Winter", ic: "mdi:snowflake" },
    { val: "Summer Preset", lbl: "Summer", ic: "mdi:white-balance-sunny" },
    { val: "Cabin Only", lbl: "Cabin Only", ic: "mdi:fan" }
  ];
  return d`
    <div class="kia-studio">
      <!-- Column 1: Hero Toggle + Skip Next + Multi-Slot Schedule Editor + 3-Step Timeline -->
      <div class="kia-studio-col">
        <button
          type="button"
          class="kia-btn dep-hero-toggle ${i ? "active" : ""}"
          aria-pressed=${i}
          @click=${() => {
    g(a, "medium"), e.setEntityValue("switch", "departure_planner", !i, `input_boolean.${t}_departure_enabled`);
  }}
        >
          <div class="dep-icon-box">
            <ha-icon icon="mdi:clock-check-outline" style="--mdc-icon-size:21px"></ha-icon>
          </div>
          <div style="min-width:0;">
            <div style="font-size:15.5px;font-weight:800;">Departure Planner</div>
            <div
              style="font-size:11px;font-weight:600;margin-top:2px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${i ? r ? "Armed · Next departure skipped once" : "Active · Multi-slot cabin & charge automation" : "Tap to enable scheduled preconditioning & charge finish"}
            </div>
          </div>
          <span class="kia-badge ${i ? r ? "amber" : "emerald" : ""}">
            ${i ? r ? "SKIP 1×" : "ON" : "OFF"}
          </span>
        </button>

        ${i ? d`
              <button
                type="button"
                class="kia-btn kia-pill-btn ${r ? "active-amber" : ""}"
                style="height:38px;border-radius:14px;width:100%;font-size:11.5px;"
                aria-pressed=${r}
                @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "skip_next_departure", !r), Fe(
      a,
      r ? "Next departure restored." : "Next departure will be skipped once.",
      r ? "success" : "warning"
    );
  }}
              >
                <ha-icon icon=${r ? "mdi:calendar-remove" : "mdi:skip-next-circle-outline"} style="--mdc-icon-size:16px"></ha-icon>
                ${r ? "Skipping Next Departure · Tap to Resume" : "Skip Next Departure Only (1×)"}
              </button>
            ` : y}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="kia-eyebrow">DEPARTURE SCHEDULES</span>
            <span class="kia-badge ${i ? r ? "amber" : "emerald" : ""}">${o}</span>
          </div>

          <!-- 3-Slot Selector -->
          <div class="kia-grid-3" style="gap:7px;">
            ${s.map(
    (S, B) => d`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${B === p ? "active-sky" : ""}"
                  style="height:44px;border-radius:13px;flex-direction:column;gap:1px;padding:4px;"
                  aria-pressed=${B === p}
                  @click=${() => _(B)}
                >
                  <span style="font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">
                    <span
                      style="width:5px;height:5px;border-radius:999px;background:${S.enabled ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"};"
                    ></span>
                    ${S.name}
                  </span>
                  <span class="kia-num" style="font-size:10px;font-weight:600;opacity:0.82;">${be(S.time)}</span>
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
    g(a, "light"), A({ enabled: !b.enabled });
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
    g(a, "light"), A({ time: wt(M, -15) });
  }}
            >
              -15m
            </button>
            <button
              type="button"
              class="kia-btn kia-num"
              style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:17px;font-weight:900;color:var(--kia-text-primary);width:100%;"
              @click=${() => {
    p === 0 && (g(a, "light"), $a(a, E));
  }}
            >
              ${R}
            </button>
            <button
              type="button"
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
    g(a, "light"), A({ time: wt(M, 15) });
  }}
            >
              +15m
            </button>
          </div>

          <!-- 7-Day Schedule Pill Strip -->
          <div class="day-strip" role="group" aria-label="Schedule days">
            ${P.map((S, B) => {
    const ae = b.days.includes(B);
    return d`
                <button
                  type="button"
                  class="kia-btn day-pill ${ae ? "active" : ""}"
                  aria-pressed=${ae}
                  @click=${() => {
      g(a, "light");
      const J = ae ? b.days.filter((Q) => Q !== B) : [...b.days, B].sort((Q, j) => Q - j);
      A({ days: J });
    }}
                >
                  ${S}
                </button>
              `;
  })}
          </div>

          <div class="kia-grid-3" style="gap:7px;">
            ${te.map(
    (S) => d`
                <button
                  type="button"
                  class="kia-btn dep-chip ${M.startsWith(S.val.slice(0, 5)) ? "active" : ""}"
                  @click=${() => {
      g(a, "light"), A({ time: S.val });
    }}
                >
                  ${S.lbl}
                </button>
              `
  )}
          </div>
        </section>

        <!-- Crisp 3-Step Departure Timeline Strip -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">DEPARTURE TIMELINE</span>
            <span class="kia-badge ${b.enabled && i ? "emerald" : ""}">${b.name.toUpperCase()}</span>
          </div>
          <div class="dep-timeline">
            <div class="dep-step">
              <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:17px;color:var(--kia-accent-emerald);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">EST. CHARGE</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${Z}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-emerald);margin-top:2px;">
                ${w > 0.2 ? `+${w.toFixed(1)} kWh` : "Ready"}
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:fan" style="--mdc-icon-size:17px;color:var(--kia-accent-sky);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">PRECONDITION</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${m}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-sky);margin-top:2px;">
                ${z}${e.tempUnit} · -${h}m
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:flag-checkered" style="--mdc-icon-size:17px;color:var(--kia-accent-purple);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap">READY BY</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${R}</div>
              <div style="font-size:10px;font-weight:700;color:var(--kia-accent-purple);margin-top:2px;">
                ${K}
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
              ${Number.isFinite(x) ? `OUTSIDE ${Math.round(x)}${e.tempUnit}` : c.toUpperCase()}
            </span>
          </div>
          <div class="kia-grid-2" style="gap:7px;">
            ${ie.map((S) => {
    const B = c === S.val;
    return d`
                <button
                  type="button"
                  class="kia-btn kia-pill-btn ${B ? "active-sky" : ""}"
                  style="height:38px;border-radius:12px;font-size:11px;"
                  aria-pressed=${B}
                  @click=${() => {
      g(a, "light"), e.setEntityValue("select", "departure_comfort_mode", S.val);
    }}
                >
                  <ha-icon icon=${S.ic} style="--mdc-icon-size:15px"></ha-icon>
                  ${S.lbl}
                </button>
              `;
  })}
          </div>
          <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-muted);line-height:1.4;">
            ${c === "Auto by Weather" ? "Automatically applies Winter preset in freezing weather, Summer preset in hot weather, or Cabin Only in mild weather." : c === "Winter Preset" ? "Always runs your saved Winter climate preset (defrost, heated wheel & seats) before departure." : c === "Summer Preset" ? "Always runs your saved Summer climate preset (cabin cooling & seat ventilation) before departure." : "Preconditions cabin temperature only without seat or wheel presets."}
          </div>
          ${e.workdayEntity || e.calendarEntity ? d`
                <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                  ${e.workdayEntity ? d`<span class="kia-badge">WORKDAY GUARD</span>` : y}
                  ${e.calendarEntity ? d`<span class="kia-badge sky">CALENDAR LINKED</span>` : y}
                </div>
              ` : y}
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
    const S = e.isFahrenheit ? 62 : 17, B = Math.max(S, z - 1);
    ce(a, `dep_temp:${t}`, B), g(a, "light"), e.callCockpit("step_departure_temp", { delta: -1 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-orange);white-space:nowrap;padding:0 4px;"
              >
                ${z}${e.tempUnit}
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase departure cabin temperature"
                @click=${() => {
    const S = e.isFahrenheit ? 82 : 27, B = Math.min(S, z + 1);
    ce(a, `dep_temp:${t}`, B), g(a, "light"), e.callCockpit("step_departure_temp", { delta: 1 });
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
    const S = Math.max(5, h - 5);
    ce(a, `dep_lead:${t}`, S), g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", S, `input_number.${t}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-sky);white-space:nowrap;padding:0 4px;"
              >
                ${h} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase climate preconditioning lead"
                @click=${() => {
    const S = Math.min(60, h + 5);
    ce(a, `dep_lead:${t}`, S), g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", S, `input_number.${t}_departure_lead`);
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
    const S = Math.max(0, W - 5);
    ce(a, `dep_buf:${t}`, S), g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", S, `input_number.${t}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:15px;font-weight:900;color:var(--kia-accent-emerald);"
              >
                ${W} min
              </div>
              <button
                type="button"
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                aria-label="Increase charge finish buffer"
                @click=${() => {
    const S = Math.min(60, W + 5);
    ce(a, `dep_buf:${t}`, S), g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", S, `input_number.${t}_departure_buffer`);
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
    const S = Math.max(1.4, Number((N - 0.4).toFixed(1)));
    ce(a, `dep_home_kw:${t}`, S), g(a, "light"), e.setEntityValue("number", "home_charge_rate", S, `input_number.${t}_home_charge_kw`);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                </button>
                <span class="kia-step-val" style="font-size:12px;">${N.toFixed(1)} kW</span>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase home charger power"
                  @click=${() => {
    const S = Math.min(19.2, Number((N + 0.4).toFixed(1)));
    ce(a, `dep_home_kw:${t}`, S), g(a, "light"), e.setEntityValue("number", "home_charge_rate", S, `input_number.${t}_home_charge_kw`);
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
function Aa(a, e) {
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), r = (i == null ? void 0 : i.attributes) || {}, s = e.geocodedLocation, n = Number(r.latitude), c = Number(r.longitude), l = Number.isFinite(n) && Number.isFinite(c), v = l ? `https://maps.apple.com/?daddr=${n},${c}&dirflg=w` : "", u = l ? `https://www.google.com/maps/dir/?api=1&destination=${n},${c}` : "", p = e.parkedDuration, b = p.toLowerCase() === "driving", _ = p ? b ? "DRIVING" : p.toLowerCase() === "just parked" ? "JUST PARKED" : `PARKED · ${p}` : "", L = Ot(e.str(`sensor.${t}_last_updated_at`) || (i == null ? void 0 : i.last_updated)), E = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: `device_tracker.${t}_location` }]
  };
  return d`
    <div class="kia-studio">
      <!-- Column 1: Closer 1:1 Interactive Native Home Assistant Map (zoom 17) -->
      <div class="kia-studio-col">
        <kia-ha-card-embed
          style="--kia-embed-radius:20px;"
          .hass=${e.hass}
          .cardConfig=${E}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>
      </div>

      <!-- Column 2: Parked Status + Quick Find Actions + Navigation + Telemetry & GPS Refresh -->
      <div class="kia-studio-col">
        <section class="kia-card" style="padding:15px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;width:100%;">
            <div style="min-width:0;text-align:left;">
              <div style="font-size:14.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${s.primaryTitle}
              </div>
              <div class="loc-sub-clamp">${s.subtitle}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
              <span class="kia-badge ${e.locked ? "emerald" : "amber"}">${e.locked ? "SECURED" : "UNLOCKED"}</span>
              ${_ ? d`<span class="kia-badge ${b ? "sky" : ""}">${_}</span>` : y}
            </div>
          </div>
        </section>

        ${e.capabilities.hazard_lights || e.capabilities.horn_lights ? d`
              <div class=${e.capabilities.hazard_lights && e.capabilities.horn_lights ? "kia-grid-2" : ""}>
                ${e.capabilities.hazard_lights ? d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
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
                    ` : y}
                ${e.capabilities.horn_lights ? d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
                        @click=${() => {
    Re(a, {
      title: "Sound Horn & Flash Lights?",
      message: `Trigger remote horn and hazard lights on ${e.liveVehicleName} to help locate it nearby.`,
      confirmLabel: "Horn & Lights",
      tone: "amber",
      onConfirm: () => {
        g(a, "heavy"), e.callCockpit("safe_action", {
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
                    ` : y}
              </div>
            ` : y}

        ${l ? d`
              <div class="kia-grid-2">
                <a
                  class="kia-btn kia-pill-btn active-sky map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${v}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:apple" style="--mdc-icon-size:17px"></ha-icon>
                  Apple Maps
                </a>
                <a
                  class="kia-btn kia-pill-btn active-emerald map-link"
                  style="height:44px;border-radius:999px;font-size:12px;"
                  href=${u}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:17px"></ha-icon>
                  Google Maps
                </a>
              </div>
            ` : y}

        <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kia-card-hdr" style="margin-bottom:0;">
            <span class="kia-eyebrow">TELEMETRY &amp; GPS</span>
            <span class="kia-badge ${l ? "emerald" : ""}">${l ? "GPS FIX" : "NO FIX"}</span>
          </div>
          <div class="kia-grid-2" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">LAST SYNC</div>
              <div class="kia-tile-val" style="font-size:14px;color:var(--kia-text-primary);">${L}</div>
              <div class="kia-tile-sub">Kia Connect</div>
            </div>
            <div class="kia-tile" style="padding:10px 8px;">
              <div class="kia-tile-cap">STATUS</div>
              <div class="kia-tile-val" style="font-size:14px;color:${b ? "var(--kia-accent-sky)" : "var(--kia-text-primary)"};">
                ${b ? "Driving" : p || "Parked"}
              </div>
              <div class="kia-tile-sub">${e.locked ? "Doors locked" : "Doors unlocked"}</div>
            </div>
          </div>
          <button
            type="button"
            class="kia-btn kia-pill-btn"
            style="height:42px;border-radius:999px;width:100%;font-size:12px;"
            @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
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
function Ma(a, e) {
  const t = e.prefix, i = e.liveVehicleName, r = e.heroImage, s = e.themeMode, n = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), c = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), l = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), v = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), u = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), p = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), b = e.currency, _ = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), L = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), A = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), E = ve(a, `cfg_home_kw:${t}`, A), M = Math.min(100, Math.max(0, Math.round(e.num(`sensor.${t}_ev_battery_level`, 74)))), R = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), T = a, h = T._cfgTab || "appearance", O = (o) => {
    var x;
    g(a, "light"), T._cfgTab = o, (x = T.requestUpdate) == null || x.call(T);
  }, z = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ], D = 731, W = 324, U = u > 5 ? u : 27.6, N = p > 10 ? p : 46, C = U / 100 * D, $ = N / 100 * W, G = l.toLowerCase() === "right", q = G ? 12 : -12, H = G ? D - 74 : 74, w = G ? H - 12 : H + 12, X = G ? `M ${w} 196 C ${w - 18} 256, ${Math.min(D - 110, C + 52)} ${Math.max($ + 76, 232)}, ${C + 20} ${$ + 32} C ${C + 12} ${$ + 16}, ${C + 6} ${$ + 6}, ${C} ${$}` : `M ${w} 196 C ${w + 18} 256, ${Math.max(110, C - 52)} ${Math.max($ + 76, 232)}, ${C - 20} ${$ + 32} C ${C - 12} ${$ + 16}, ${C - 6} ${$ + 6}, ${C} ${$}`, Z = G ? `M ${D + 8} 242 C ${D - 64} 256, ${Math.min(D - 90, C + 72)} 240, ${C + 30} ${$ + 34} C ${C + 18} ${$ + 18}, ${C + 9} ${$ + 6}, ${C} ${$}` : `M -8 242 C 64 256, ${Math.max(90, C - 72)} 240, ${C - 30} ${$ + 34} C ${C - 18} ${$ + 18}, ${C - 9} ${$ + 6}, ${C} ${$}`, m = (o) => re`
    <path d=${o} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${o} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${o} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${o} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `, P = s === "Light" ? "ALABASTER" : s === "Dark" ? "MIDNIGHT" : "AUTO · LIVE", V = e.socBarStyle === "Minimalist" ? "linear-gradient(90deg,light-dark(#64748b,#94a3b8),light-dark(#1e293b,#f1f5f9))" : e.socBarStyle === "Mint-Emerald" ? "linear-gradient(90deg,light-dark(#0d9488,#2dd4bf),light-dark(#10b981,#34d399))" : "linear-gradient(90deg,light-dark(#15803d,#16a34a),light-dark(#22c55e,#4ade80))", I = (o) => d`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${i}</span>
        ${o ? d`
              <span class="kia-badge amber kia-num">
                Port ${U.toFixed(1)}%, ${N.toFixed(1)}% · ${G ? "Right" : "Left"}
              </span>
            ` : d`<span class="kia-badge sky">${P}</span>`}
      </div>
      <div class="cfg-preview-stage">
        <img
          class="cfg-preview-img"
          src=${r}
          alt=${i}
          @error=${(x) => {
    const te = x.target;
    te.src.endsWith(ke) || (te.src = ke);
  }}
        />
        <svg class="cfg-preview-svg" viewBox="0 0 731 324">
          ${n === "Wallbox" ? re`
                <rect x=${H - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                <rect x=${H - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                <rect x=${H - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                <circle cx=${H} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                <circle cx=${H} cy="143" r="4" fill="#86efac" />
                ${m(X)}
                <path d="M ${C + q} ${$ + 11} L ${C + q * 0.25} ${$ + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
              ` : n === "Tether" ? re`
                  ${m(Z)}
                  <path d="M ${C + q} ${$ + 11} L ${C + q * 0.25} ${$ + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                ` : re`
                  <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                  <g transform="translate(${C} ${$})">
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                  </g>
                `}
          <circle cx=${C} cy=${$} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
          <circle cx=${C} cy=${$} r="2.8" fill="#86efac" />
          ${o ? re`
                <line
                  x1=${C}
                  y1="0"
                  x2=${C}
                  y2=${W}
                  stroke-width=${v ? 1.5 : 0.9}
                  stroke-dasharray="5 5"
                  opacity=${v ? 0.85 : 0.38}
                  stroke="var(--kia-accent-amber)"
                />
                <line
                  x1="0"
                  y1=${$}
                  x2=${D}
                  y2=${$}
                  stroke-width=${v ? 1.5 : 0.9}
                  stroke-dasharray="5 5"
                  opacity=${v ? 0.85 : 0.38}
                  stroke="var(--kia-accent-amber)"
                />
                <circle
                  cx=${C}
                  cy=${$}
                  r="18"
                  fill="none"
                  stroke-width=${v ? 2 : 1.2}
                  opacity=${v ? 0.95 : 0.48}
                  stroke="var(--kia-accent-amber)"
                />
              ` : y}
        </svg>
      </div>
    </section>
  `, F = e.evseCustomEntities, K = e.smartCharge;
  return d`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div
        class="kia-tab-bar studio-span-2"
        role="tablist"
        aria-label="Configuration sections"
        @keydown=${Nt}
      >
        <button
          type="button"
          class="kia-btn kia-tab-btn ${h === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${h === "appearance"}
          @click=${() => O("appearance")}
        >
          Appearance
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${h === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${h === "vehicle"}
          @click=${() => O("vehicle")}
        >
          Vehicle
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${h === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${h === "charger"}
          @click=${() => O("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${h === "appearance" ? d`
            <div class="kia-studio-col">
              ${I(!1)}

              <!-- Live SoC Bar & Layout Preview (balances Col 1 against Col 2 on tablet) -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">SOC BAR &amp; LAYOUT PREVIEW</span>
                  <span class="kia-badge">${e.socBarStyle.toUpperCase()}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;">
                    <span class="kia-num" style="font-size:20px;font-weight:900;color:var(--kia-text-primary);">${M}%</span>
                    <span class="kia-num" style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);">AC Limit ${R}%</span>
                  </div>
                  <div
                    style="position:relative;height:9px;border-radius:999px;background:var(--kia-surface-pill-track);overflow:hidden;"
                  >
                    <div style="width:${M}%;height:100%;border-radius:999px;background:${V};"></div>
                    <div
                      style="position:absolute;top:0;bottom:0;left:${Math.min(98, R)}%;width:2px;background:var(--kia-text-primary);opacity:0.75;"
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
                  <span class="kia-badge sky">${P}</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { m: "Auto", ic: "mdi:theme-light-dark" },
    { m: "Dark", ic: "mdi:weather-night" },
    { m: "Light", ic: "mdi:white-balance-sunny" }
  ].map(
    (o) => d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${s === o.m ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${s === o.m}
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "theme_mode", o.m, `input_select.${t}_theme_mode`);
    }}
                      >
                        <ha-icon icon=${o.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${o.m}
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
  ].map((o) => {
    const x = e.socBarStyle === o.val;
    return d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn"
                        style="height:36px;font-size:10.5px;padding:0 4px;${x ? o.activeStyle : ""}"
                        aria-pressed=${x}
                        @click=${() => {
      g(a, "light"), e.callCockpit("update_config", { soc_bar_style: o.val });
    }}
                      >
                        ${o.val}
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
  ].map((o) => {
    const x = e.tabletLayout === o.val;
    return d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${x ? "active-sky" : ""}"
                        style="height:36px;font-size:10px;padding:0 3px;"
                        aria-pressed=${x}
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "tablet_layout", o.val), e.callCockpit("update_config", { tablet_layout: o.val });
    }}
                      >
                        ${o.lbl}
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
    (o) => d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${c === o.cs ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        aria-pressed=${c === o.cs}
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "closure_indicator_style", o.cs, `input_select.${t}_closure_style`);
    }}
                      >
                        <ha-icon icon=${o.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${o.cs}
                      </button>
                    `
  )}
                </div>

                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                  ${["$", "€", "£", "C$", "A$"].map(
    (o) => d`
                      <button
                        type="button"
                        class="kia-btn kia-pill-btn ${b === o ? "active-emerald" : ""}"
                        style="height:34px;padding:0;font-size:11.5px;"
                        aria-pressed=${b === o}
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "currency_symbol", o, `input_select.${t}_currency`);
    }}
                      >
                        ${o}
                      </button>
                    `
  )}
                </div>
              </section>
            </div>
          ` : h === "vehicle" ? d`
              <div class="kia-studio-col">
                ${I(!0)}

                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;">
                      <span>Port Horizontal (X)</span>
                      <span class="kia-num">${U.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="95"
                      step="0.2"
                      aria-label="Port Horizontal X Offset"
                      .value=${String(U)}
                      @change=${(o) => {
    const x = Number(o.target.value);
    e.setEntityValue("number", "charge_port_x_offset", x, `input_number.${t}_port_x`);
  }}
                    />
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;margin-top:4px;">
                      <span>Port Vertical (Y)</span>
                      <span class="kia-num">${N.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="0.2"
                      aria-label="Port Vertical Y Offset"
                      .value=${String(N)}
                      @change=${(o) => {
    const x = Number(o.target.value);
    e.setEntityValue("number", "charge_port_y_offset", x, `input_number.${t}_port_y`);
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
    (o) => d`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${n === o.st ? "active-emerald" : ""}"
                          style="height:36px;font-size:11px;"
                          aria-pressed=${n === o.st}
                          @click=${() => {
      g(a, "light"), e.setEntityValue("select", "charge_animation_style", o.st, `input_select.${t}_charge_anim_style`);
    }}
                        >
                          <ha-icon icon=${o.ic} style="--mdc-icon-size:15px"></ha-icon>
                          ${o.st}
                        </button>
                      `
  )}
                  </div>

                  <div class="kia-grid-3" style="gap:7px;">
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${l === "Left" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${l === "Left"}
                      @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Left
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${l === "Right" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${l === "Right"}
                      @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Right
                    </button>
                    <button
                      type="button"
                      class="kia-btn kia-pill-btn ${v ? "active-amber" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      aria-pressed=${v}
                      @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !v, `input_boolean.${t}_calibrate_port`);
  }}
                    >
                      <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:15px"></ha-icon>
                      Crosshair
                    </button>
                  </div>

                  <div class="kia-grid-4" style="gap:7px;">
                    ${z.map(
    (o) => d`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${i.toLowerCase() === o.label.toLowerCase() ? "active-sky" : ""}"
                          style="height:34px;font-size:10.5px;padding:0 4px;"
                          @click=${() => {
      g(a, "medium"), e.callCockpit("apply_model_preset", { model: o.id });
    }}
                        >
                          ${o.label}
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
                        .value=${i}
                        @change=${(o) => {
    const x = o.target.value.trim();
    x && e.callCockpit("update_config", { vehicle_name: x });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-hero">Hero Image Path</label>
                      <input
                        id="kia-cfg-hero"
                        type="text"
                        .value=${r}
                        placeholder=${ke}
                        @change=${(o) => {
    const x = o.target.value.trim();
    x && e.callCockpit("update_config", { hero_image: x });
  }}
                      />
                    </div>
                  </div>
                </section>
              </div>
            ` : d`
              <div class="kia-studio-col">
                <!-- Pack, Energy Rates & Alerts -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                    <button
                      type="button"
                      class="kia-btn kia-badge ${_ ? "emerald" : ""}"
                      aria-pressed=${_}
                      @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "alerts", !_, `input_boolean.${t}_notifications`);
  }}
                    >
                      ${_ ? "Push Alerts ON" : "Push Alerts OFF"}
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
                        @change=${(o) => {
    const x = Number(o.target.value);
    Number.isFinite(x) && e.callCockpit("update_config", { battery_kwh: x });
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
                        @change=${(o) => {
    const x = Number(o.target.value);
    Number.isFinite(x) && e.callCockpit("update_config", { electricity_rate: x });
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
                        @change=${(o) => {
    const x = Number(o.target.value);
    Number.isFinite(x) && e.callCockpit("update_config", { dc_rate: x });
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
    const o = Math.max(1.4, Number((E - 0.2).toFixed(1)));
    ce(a, `cfg_home_kw:${t}`, o), g(a, "light"), e.setEntityValue("number", "home_charge_rate", o, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val kia-num" style="font-size:12px;">${E.toFixed(1)} kW</span>
                          <button
                            type="button"
                            class="kia-btn kia-step-btn"
                            aria-label="Increase home charger power"
                            @click=${() => {
    const o = Math.min(19.2, Number((E + 0.2).toFixed(1)));
    ce(a, `cfg_home_kw:${t}`, o), g(a, "light"), e.setEntityValue("number", "home_charge_rate", o, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div class="kia-grid-4" style="gap:6px;">
                      ${[7.2, 9.6, 11.5, 19.2].map(
    (o) => d`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${Math.abs(E - o) < 0.09 ? "active-sky" : ""}"
                            style="height:32px;font-size:10.5px;padding:0 2px;"
                            @click=${() => {
      ce(a, `cfg_home_kw:${t}`, o), g(a, "light"), e.setEntityValue("number", "home_charge_rate", o, `input_number.${t}_home_charge_kw`);
    }}
                          >
                            ${o} kW
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills -->
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:11.5px;font-weight:800;">Low 12V Warning Threshold</span>
                      <span class="kia-badge amber kia-num">${L}%</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                      ${[50, 55, 60, 65, 70].map(
    (o) => d`
                          <button
                            type="button"
                            class="kia-btn kia-pill-btn kia-num ${L === o ? "active-amber" : ""}"
                            style="height:34px;font-size:11px;padding:0;"
                            aria-pressed=${L === o}
                            @click=${() => {
      g(a, "light"), e.setEntityValue("number", "low_12v_warning_threshold", o, `input_number.${t}_low_12v`);
    }}
                          >
                            ${o}%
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
                        .value=${K.tariffEntity}
                        placeholder="sensor.electricity_price"
                        @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { tariff_entity: x });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-solar">Solar Surplus Sensor</label>
                      <input
                        id="kia-cfg-solar"
                        type="text"
                        .value=${K.solarEntity}
                        placeholder="sensor.solar_export_kw"
                        @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { solar_surplus_entity: x });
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
                        @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { weather_entity: x });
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
                        @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { workday_entity: x });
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
                      @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { calendar_entity: x });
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
    g(a, "medium"), e.callCockpit("auto_detect_evse"), Fe(a, "Scanning Home Assistant for compatible EVSE entities…", "info");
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
    g(a, "light"), e.callCockpit("update_config", { evse_enabled: !e.evseEnabled });
  }}
                    >
                      <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:16px"></ha-icon>
                      ${e.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
                    </button>
                  </div>

                  ${e.evseEnabled ? d`
                        <div class="cfg-input-grid">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-brand">Charger Brand</label>
                            <select
                              id="kia-cfg-evse-brand"
                              .value=${e.evsePreset}
                              @change=${(o) => {
    const x = o.target.value;
    e.callCockpit("update_config", { evse_preset: x });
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
    (o) => d`<option value=${o.id} ?selected=${e.evsePreset === o.id}>${o.lbl}</option>`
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
                              @change=${(o) => {
    const x = o.target.value.trim().toLowerCase();
    e.callCockpit("update_config", { evse_prefix: x });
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
                            @change=${(o) => {
    const x = o.target.value.trim();
    x && e.callCockpit("update_config", { evse_name: x });
  }}
                          />
                        </div>

                        ${e.evsePreset === "custom" ? d`
                              <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-pow">Power Sensor</label>
                                  <input
                                    id="kia-cfg-evse-pow"
                                    type="text"
                                    .value=${F.power}
                                    placeholder="sensor.evse_power"
                                    @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_power_entity: x });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-eng">Energy Sensor</label>
                                  <input
                                    id="kia-cfg-evse-eng"
                                    type="text"
                                    .value=${F.energy}
                                    placeholder="sensor.evse_energy"
                                    @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_energy_entity: x });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-st">Status Sensor</label>
                                  <input
                                    id="kia-cfg-evse-st"
                                    type="text"
                                    .value=${F.status}
                                    placeholder="sensor.evse_status"
                                    @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_status_entity: x });
  }}
                                  />
                                </div>
                                <div class="cfg-field">
                                  <label for="kia-cfg-evse-cost">Cost Sensor</label>
                                  <input
                                    id="kia-cfg-evse-cost"
                                    type="text"
                                    .value=${F.cost}
                                    placeholder="sensor.evse_cost"
                                    @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_cost_entity: x });
  }}
                                  />
                                </div>
                              </div>
                            ` : y}

                        <div class="cfg-input-grid" style="padding-top:6px;border-top:1px solid var(--kia-border-soft);">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-ctrl">EVSE Control Switch</label>
                            <input
                              id="kia-cfg-evse-ctrl"
                              type="text"
                              .value=${F.control}
                              placeholder="switch.evse_charging"
                              @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_control_entity: x });
  }}
                            />
                          </div>
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-amp">EVSE Amps Entity</label>
                            <input
                              id="kia-cfg-evse-amp"
                              type="text"
                              .value=${F.amp}
                              placeholder="number.evse_max_amps"
                              @change=${(o) => {
    const x = o.target.value.trim();
    e.callCockpit("update_config", { evse_amp_entity: x });
  }}
                            />
                          </div>
                        </div>
                      ` : y}
                </section>
              </div>
            `}
    </div>
  `;
}
var Na = Object.defineProperty, Oa = Object.getOwnPropertyDescriptor, Xt = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Oa(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Na(e, t, r), r;
};
const Ta = ["EV9", "EV6", "Niro EV", "EV3"], za = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let ut = class extends De {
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
    if (!this.config) return d``;
    const a = gt(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/kia_ev_cockpit/assets/ev9.png", r = this.config.theme_mode || "Auto", s = this.config.layout || "auto", n = this.config.view || "cockpit";
    return d`
      <form class="ed-form" @submit=${(c) => c.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${a.length > 0 ? d`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${a.map(
      (c) => d`
                        <button
                          type="button"
                          class="kia-btn kia-pill-btn ${e === c.prefix ? "active-sky" : ""}"
                          @click=${() => this._update({
        vehicle_prefix: c.prefix,
        vehicle_name: c.name,
        hero_image: c.heroImage
      })}
                        >
                          <ha-icon icon="mdi:car-electric" style="--mdc-icon-size:14px"></ha-icon>
                          ${c.name} (${c.prefix})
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
              @input=${(c) => this._update({
      vehicle_prefix: c.target.value.trim().toLowerCase()
    })}
            />
            <span id="kia-prefix-help" class="hint">
              Matches <code>sensor.&lt;prefix&gt;_ev_battery_level</code> (for example, <code>ev9</code> or <code>ev6</code>).
            </span>
          </div>

          <div class="field">
            <label class="field-lbl" for="kia-name">Vehicle Display Name</label>
            <div class="kia-grid-4" style="margin-bottom:4px;">
              ${Ta.map(
      (c) => d`
                  <button
                    type="button"
                    class="kia-btn kia-pill-btn ${t === c ? "active-sky" : ""}"
                    style="height:34px;font-size:11px;"
                    @click=${() => this._update({ vehicle_name: c })}
                  >
                    ${c}
                  </button>
                `
    )}
            </div>
            <input
              id="kia-name"
              name="vehicle_name"
              type="text"
              .value=${t}
              @input=${(c) => this._update({ vehicle_name: c.target.value })}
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
              @input=${(c) => this._update({ hero_image: c.target.value.trim() })}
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
              @change=${(c) => this._update({ view: c.target.value })}
            >
              ${za.map(
      (c) => d`<option value=${c.value} ?selected=${n === c.value}>${c.label}</option>`
    )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${["Auto", "Light", "Dark"].map(
      (c) => d`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="theme_mode"
                      value=${c}
                      .checked=${r === c}
                      @change=${() => this._update({ theme_mode: c })}
                    />
                    <span>${c}</span>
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
      (c) => d`
                  <label class="radio-pill">
                    <input
                      type="radio"
                      name="layout"
                      value=${c.id}
                      .checked=${s === c.id}
                      @change=${() => this._update({ layout: c.id })}
                    />
                    <span>${c.label}</span>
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
ut.styles = [
  Li,
  Ue`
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
Xt([
  _e({ attribute: !1 })
], ut.prototype, "hass", 2);
Xt([
  _e({ attribute: !1 })
], ut.prototype, "config", 2);
ut = Xt([
  qt("kia-ev-cockpit-editor")
], ut);
var Pa = Object.defineProperty, La = Object.getOwnPropertyDescriptor, Je = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? La(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Pa(e, t, r), r;
};
let Ye = null;
function Da() {
  if (Ye) return Ye;
  const a = window.loadCardHelpers;
  return typeof a != "function" ? (Ye = Promise.resolve(null), Ye) : (Ye = a().catch(() => null), Ye);
}
let Ae = class extends De {
  constructor() {
    super(...arguments), this.fallbackText = "Loading Home Assistant card…", this.fillHeight = !1, this._failed = !1, this._card = null, this._configKey = "", this._buildSeq = 0;
  }
  updated(a) {
    const e = this.cardConfig ? JSON.stringify(this.cardConfig) : "";
    if (a.has("cardConfig") && e !== this._configKey || a.has("fillHeight")) {
      this._configKey = e, this._mountCard();
      return;
    }
    a.has("hass") && this._card && this.hass && (this._card.hass = this.hass);
  }
  async _mountCard() {
    const a = this.renderRoot.querySelector(".embed-host");
    if (!a || !this.cardConfig) return;
    const e = ++this._buildSeq, t = await Da();
    if (e === this._buildSeq) {
      if (!t) {
        this._failed = !0;
        return;
      }
      try {
        const i = await Promise.resolve(t.createCardElement(this.cardConfig));
        if (e !== this._buildSeq) return;
        this.fillHeight && (i.layout = "grid"), this.hass && (i.hass = this.hass), a.replaceChildren(i), this._card = i, this._failed = !1, this.fillHeight && requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      } catch {
        this._failed = !0;
      }
    }
  }
  render() {
    return d`
      <div class="embed-host">
        ${this._failed ? d`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
};
Ae.styles = Ue`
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
Je([
  _e({ attribute: !1 })
], Ae.prototype, "hass", 2);
Je([
  _e({ attribute: !1 })
], Ae.prototype, "cardConfig", 2);
Je([
  _e({ type: String })
], Ae.prototype, "fallbackText", 2);
Je([
  _e({ type: Boolean, attribute: "fill-height", reflect: !0 })
], Ae.prototype, "fillHeight", 2);
Je([
  Ze()
], Ae.prototype, "_failed", 2);
Ae = Je([
  qt("kia-ha-card-embed")
], Ae);
var Ra = Object.defineProperty, Fa = Object.getOwnPropertyDescriptor, Me = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? Fa(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && Ra(e, t, r), r;
};
const Va = {
  cockpit: "Kia EV Cockpit",
  climate: "Climate & Comfort",
  charging: "Charging Studio",
  diagnostics: "Diagnostics & Health",
  analytics: "Energy Analytics",
  departure: "Departure Planner",
  location: "Location & Find",
  config: "Configuration"
}, Ua = Ue`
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
  @container (min-width: 840px) {
    .kia-subview-bar {
      max-width: 920px;
      margin-bottom: 12px;
      padding: 7px 11px;
    }
  }
`;
let xe = class extends De {
  constructor() {
    super(...arguments), this._localView = null, this._confirmReq = null, this._toast = null, this._vehicleOverride = null, this._isWideAuto = typeof window < "u" && window.innerWidth >= 1280, this._ignorePopUntil = 0, this._lastFeedbackTs = 0, this._pressedOutsideDialog = !1, this._onKiaNavigate = (a) => {
      var c, l, v;
      const e = a, t = (c = e.detail) == null ? void 0 : c.view;
      if (!t) return;
      const i = ((l = this.config) == null ? void 0 : l.view) || "cockpit";
      if (!((((v = this.config) == null ? void 0 : v.navigation_mode) !== "subview" || this._vehicleOverride !== null) && i === "cockpit")) return;
      if (e.preventDefault(), t === "cockpit") {
        this._localView = null;
        return;
      }
      this._ignorePopUntil = 0;
      const s = window.history.state || {}, n = typeof s.kiaCockpitView == "string";
      this._localView = t;
      try {
        const u = { ...s, kiaCockpitView: t };
        n ? window.history.replaceState(u, "") : window.history.pushState(u, "");
      } catch {
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }, this._onKiaConfirm = (a) => {
      const e = a.detail;
      e && (this._confirmReq = e, this.updateComplete.then(() => {
        var i;
        const t = (i = this.shadowRoot) == null ? void 0 : i.querySelector("dialog.kia-confirm-dialog");
        t && !t.open && (t.returnValue = "", t.showModal());
      }));
    }, this._onKiaToast = (a) => {
      const e = a.detail;
      e != null && e.text && this._presentToast(e);
    }, this._onKiaSwitchVehicle = (a) => {
      const e = a.detail;
      e != null && e.prefix && (this._vehicleOverride = e, this._lastFeedbackTs = 0, this._presentToast({ text: `Switched to ${e.name}`, tone: "info" }));
    }, this._dismissToast = () => {
      this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), this._toast = null;
    }, this._onDialogClose = (a) => {
      const e = a.currentTarget, t = e.returnValue;
      e.returnValue = "";
      const i = this._confirmReq;
      this._confirmReq = null, t === "confirm" && i && (g(this, "medium"), i.onConfirm());
    }, this._onDialogPointerDown = (a) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      const e = a.currentTarget;
      this._pressedOutsideDialog = this._isOutsideDialog(a, e);
    }, this._onDialogPointerUp = (a) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      const e = a.currentTarget;
      this._pressedOutsideDialog && this._isOutsideDialog(a, e) && e.close("cancel"), this._pressedOutsideDialog = !1;
    }, this._onPopState = (a) => {
      var i, r, s;
      const e = ((i = this.config) == null ? void 0 : i.view) || "cockpit";
      if (((r = this.config) == null ? void 0 : r.navigation_mode) === "subview" && this._vehicleOverride === null || e !== "cockpit") return;
      if (Date.now() < this._ignorePopUntil) {
        this._ignorePopUntil = 0;
        return;
      }
      const t = (s = a.state) == null ? void 0 : s.kiaCockpitView;
      this._localView = t && t !== "cockpit" ? t : null;
    }, this._goBack = () => {
      var a;
      g(this, "light"), this._localView = null, (a = window.history.state) != null && a.kiaCockpitView && (this._ignorePopUntil = Date.now() + 450, window.history.back());
    };
  }
  _presentToast(a) {
    this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), this._toast = a, this._toastTimer = window.setTimeout(() => {
      var t, i;
      const e = (t = this.shadowRoot) == null ? void 0 : t.querySelector(".kia-toast");
      e && ((i = this.shadowRoot) != null && i.activeElement) && e.contains(this.shadowRoot.activeElement) || (this._toast = null, this._toastTimer = void 0);
    }, 4500);
  }
  _isOutsideDialog(a, e) {
    const t = e.getBoundingClientRect();
    return a.clientX < t.left || a.clientX > t.right || a.clientY < t.top || a.clientY > t.bottom;
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("kia-navigate", this._onKiaNavigate), this.addEventListener("kia-confirm", this._onKiaConfirm), this.addEventListener("kia-toast", this._onKiaToast), this.addEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle), window.addEventListener("popstate", this._onPopState), typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver((a) => {
      var i, r;
      const t = (((r = (i = a[0]) == null ? void 0 : i.contentRect) == null ? void 0 : r.width) ?? this.clientWidth) >= 1280;
      t !== this._isWideAuto && (this._isWideAuto = t);
    }), this._resizeObserver.observe(this));
  }
  disconnectedCallback() {
    var a;
    this.removeEventListener("kia-navigate", this._onKiaNavigate), this.removeEventListener("kia-confirm", this._onKiaConfirm), this.removeEventListener("kia-toast", this._onKiaToast), this.removeEventListener("kia-switch-vehicle", this._onKiaSwitchVehicle), window.removeEventListener("popstate", this._onPopState), (a = this._resizeObserver) == null || a.disconnect(), this._resizeObserver = void 0, this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), super.disconnectedCallback();
  }
  /** Expose the zero-YAML Visual Card Editor in Home Assistant's Lovelace UI. */
  static getConfigElement() {
    return document.createElement("kia-ev-cockpit-editor");
  }
  /** Auto-populate sensible defaults from live HA entities when adding the card via UI. */
  static getStubConfig(a) {
    const e = gt(a)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: (e == null ? void 0 : e.prefix) || "ev9",
      vehicle_name: (e == null ? void 0 : e.name) || "EV9",
      hero_image: (e == null ? void 0 : e.heroImage) || ke,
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
      hero_image: ke,
      theme_mode: "Auto",
      layout: "auto",
      view: "cockpit",
      navigation_mode: "in_card",
      ...a
    }, this._localView = null, this._vehicleOverride = null, this._syncThemeAttr(this.config.theme_mode || "Auto");
  }
  getCardSize() {
    var a;
    return ((a = this.config) == null ? void 0 : a.view) === "cockpit" ? 7 : 5;
  }
  _effectiveConfig() {
    const a = this.config || { type: "custom:kia-ev-cockpit-card" };
    return this._vehicleOverride ? {
      ...a,
      vehicle_prefix: this._vehicleOverride.prefix,
      vehicle_name: this._vehicleOverride.name,
      hero_image: this._vehicleOverride.heroImage
    } : a;
  }
  updated(a) {
    if (!this.hass || !this.config) return;
    const e = new $i(this.hass, this._effectiveConfig());
    this._syncThemeAttr(e.themeMode);
    const t = e.commandFeedback;
    if (t.ts > 0 && t.ts !== this._lastFeedbackTs) {
      const i = this._lastFeedbackTs === 0;
      this._lastFeedbackTs = t.ts, !i && t.error && this._presentToast({ text: t.error, tone: t.error.includes("Wake") ? "warning" : "error" });
    }
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return d``;
    const a = this._effectiveConfig(), e = new $i(this.hass, a), t = a.view || "cockpit", i = this._localView || t, r = this._localView !== null && this._localView !== "cockpit";
    let s;
    switch (i) {
      case "climate":
        s = xa(this, e);
        break;
      case "charging":
        s = ya(this, e);
        break;
      case "diagnostics":
        s = wa(this, e);
        break;
      case "analytics":
        s = Sa(this, e);
        break;
      case "departure":
        s = Ea(this, e);
        break;
      case "location":
        s = Aa(this, e);
        break;
      case "config":
        s = Ma(this, e);
        break;
      case "cockpit":
      default:
        s = ka(this, e, this._isWideAuto);
        break;
    }
    const n = this._confirmReq, c = !!(this._toast && !n);
    return d`
      <div>
        ${r ? d`
              <div class="kia-subview-bar">
                <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
                  <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
                  Back
                </button>
                <span class="kia-subview-title">${Va[i]}</span>
                <span class="kia-badge sky" style="flex-shrink:0;">${e.liveVehicleName}</span>
              </div>
            ` : y}
        ${s}

        <!-- Native <dialog> Atelier Confirmation Sheet (replaces blocking window.confirm) -->
        <dialog
          class="kia-confirm-dialog"
          closedby="any"
          aria-labelledby="kia-confirm-title"
          @close=${this._onDialogClose}
          @pointerdown=${this._onDialogPointerDown}
          @pointerup=${this._onDialogPointerUp}
        >
          ${n ? d`
                <h2 id="kia-confirm-title" class="kia-confirm-title">${n.title}</h2>
                <p class="kia-confirm-msg">${n.message}</p>
                <form method="dialog" class="kia-confirm-actions">
                  <button type="submit" value="cancel" class="kia-btn kia-confirm-btn" autofocus>Cancel</button>
                  <button
                    type="submit"
                    value="confirm"
                    class="kia-btn kia-confirm-btn tone-${n.tone || "sky"}"
                  >
                    ${n.confirmLabel}
                  </button>
                </form>
              ` : y}
        </dialog>

        <!-- Accessible Non-Blocking Status Toast Region (suppressed while modal dialog is open) -->
        <div class="kia-toast-region" role="region" aria-label="Status notifications">
          ${c && this._toast ? d`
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
              ` : y}
        </div>
      </div>
    `;
  }
};
xe.styles = [
  Li,
  ga,
  fa,
  _a,
  Ua
];
Me([
  _e({ attribute: !1 })
], xe.prototype, "hass", 2);
Me([
  _e({ attribute: !1 })
], xe.prototype, "config", 2);
Me([
  Ze()
], xe.prototype, "_localView", 2);
Me([
  Ze()
], xe.prototype, "_confirmReq", 2);
Me([
  Ze()
], xe.prototype, "_toast", 2);
Me([
  Ze()
], xe.prototype, "_vehicleOverride", 2);
Me([
  Ze()
], xe.prototype, "_isWideAuto", 2);
xe = Me([
  qt("kia-ev-cockpit-card")
], xe);
const Ia = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class Ha extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = gt(e == null ? void 0 : e.hass), r = t.vehicle_prefix ? {
      prefix: t.vehicle_prefix.trim().toLowerCase(),
      name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
      heroImage: t.hero_image || ke
    } : i[0] || {
      prefix: "ev9",
      name: t.vehicle_name || "EV9",
      heroImage: t.hero_image || ke
    }, s = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: r.prefix,
      vehicle_name: t.vehicle_name || r.name,
      hero_image: t.hero_image || r.heroImage,
      theme_mode: t.theme_mode || "Auto",
      layout: t.layout || "auto",
      navigation_mode: "subview"
    }, n = t.vehicle_prefix ? [] : i.filter((l) => l.prefix !== r.prefix), c = [
      {
        title: s.vehicle_name,
        path: "cockpit",
        icon: "mdi:car-electric",
        panel: !0,
        cards: [{ ...s, view: "cockpit" }]
      },
      ...n.map((l) => ({
        title: l.name,
        path: `cockpit-${l.prefix}`,
        icon: "mdi:car-electric",
        panel: !0,
        cards: [
          {
            type: "custom:kia-ev-cockpit-card",
            vehicle_prefix: l.prefix,
            vehicle_name: l.name,
            hero_image: l.heroImage,
            theme_mode: t.theme_mode || "Auto",
            layout: t.layout || "auto",
            view: "cockpit",
            navigation_mode: "in_card"
          }
        ]
      })),
      ...Ia.map((l) => ({
        title: l.title,
        path: l.path,
        icon: l.icon,
        subview: !0,
        panel: !0,
        cards: [{ ...s, view: l.path }]
      }))
    ];
    return {
      title: `${s.vehicle_name} Cockpit`,
      views: c
    };
  }
}
class Wa extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = gt(e == null ? void 0 : e.hass)[0];
    return {
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase(),
          vehicle_name: t.vehicle_name || (i == null ? void 0 : i.name) || "EV9",
          hero_image: t.hero_image || (i == null ? void 0 : i.heroImage) || ke,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: t.view || "cockpit",
          navigation_mode: "in_card"
        }
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", Ha);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", Wa);
const At = window;
At.customCards = At.customCards || [];
At.customCards.some((a) => a.type === "kia-ev-cockpit-card") || At.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor, 7-subview dashboard strategy & standalone single-card mode.",
  preview: !0
});
export {
  xe as KiaEvCockpitCard
};
