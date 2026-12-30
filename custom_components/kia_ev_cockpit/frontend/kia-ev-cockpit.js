/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ot = globalThis, wt = ot.ShadowRoot && (ot.ShadyCSS === void 0 || ot.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ct = Symbol(), Ut = /* @__PURE__ */ new WeakMap();
let si = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Ct) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (wt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Ut.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Ut.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ci = (a) => new si(typeof a == "string" ? a : a + "", void 0, Ct), Ne = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, r, s) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[s + 1], a[0]);
  return new si(t, a, Ct);
}, Ei = (a, e) => {
  if (wt) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), r = ot.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = t.cssText, a.appendChild(i);
  }
}, Ht = wt ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Ci(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Si, defineProperty: Ai, getOwnPropertyDescriptor: Oi, getOwnPropertyNames: Ni, getOwnPropertySymbols: Mi, getPrototypeOf: Ti } = Object, ve = globalThis, It = ve.trustedTypes, Pi = It ? It.emptyScript : "", xt = ve.reactiveElementPolyfillSupport, Ye = (a, e) => a, ct = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Pi : null;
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
} }, Et = (a, e) => !Si(a, e), Wt = { attribute: !0, type: String, converter: ct, reflect: !1, useDefault: !1, hasChanged: Et };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ve.litPropertyMetadata ?? (ve.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ve = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Wt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, t);
      r !== void 0 && Ai(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: r, set: s } = Oi(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? Wt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ye("elementProperties"))) return;
    const e = Ti(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ye("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ye("properties"))) {
      const t = this.properties, i = [...Ni(t), ...Mi(t)];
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
      for (const r of i) t.unshift(Ht(r));
    } else e !== void 0 && t.push(Ht(e));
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
    return Ei(e, this.constructor.elementStyles), e;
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
      const n = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : ct).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var s, n;
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((s = o.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? o.converter : ct;
      this._$Em = r;
      const v = l.fromAttribute(t, o.type);
      this[r] = v ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? v, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, r = !1, s) {
    var n;
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (s = this[e]), i ?? (i = o.getPropertyOptions(e)), !((i.hasChanged ?? Et)(s, t) || i.useDefault && i.reflect && s === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(o._$Eu(e, i)))) return;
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
        const { wrapped: o } = n, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, n, l);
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
Ve.elementStyles = [], Ve.shadowRootOptions = { mode: "open" }, Ve[Ye("elementProperties")] = /* @__PURE__ */ new Map(), Ve[Ye("finalized")] = /* @__PURE__ */ new Map(), xt == null || xt({ ReactiveElement: Ve }), (ve.reactiveElementVersions ?? (ve.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qe = globalThis, Bt = (a) => a, lt = qe.trustedTypes, jt = lt ? lt.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, ni = "$lit$", me = `lit$${Math.random().toFixed(9).slice(2)}$`, oi = "?" + me, zi = `<${oi}>`, Oe = document, Xe = () => Oe.createComment(""), Qe = (a) => a === null || typeof a != "object" && typeof a != "function", St = Array.isArray, Li = (a) => St(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", yt = `[ 	
\f\r]`, Ke = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Kt = /-->/g, Gt = />/g, _e = RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Yt = /'/g, qt = /"/g, ci = /^(?:script|style|textarea|title)$/i, li = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), u = li(1), G = li(2), Ue = Symbol.for("lit-noChange"), $ = Symbol.for("lit-nothing"), Xt = /* @__PURE__ */ new WeakMap(), Ce = Oe.createTreeWalker(Oe, 129);
function di(a, e) {
  if (!St(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return jt !== void 0 ? jt.createHTML(e) : e;
}
const Ri = (a, e) => {
  const t = a.length - 1, i = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = Ke;
  for (let o = 0; o < t; o++) {
    const l = a[o];
    let v, p, d = -1, w = 0;
    for (; w < l.length && (n.lastIndex = w, p = n.exec(l), p !== null); ) w = n.lastIndex, n === Ke ? p[1] === "!--" ? n = Kt : p[1] !== void 0 ? n = Gt : p[2] !== void 0 ? (ci.test(p[2]) && (r = RegExp("</" + p[2], "g")), n = _e) : p[3] !== void 0 && (n = _e) : n === _e ? p[0] === ">" ? (n = r ?? Ke, d = -1) : p[1] === void 0 ? d = -2 : (d = n.lastIndex - p[2].length, v = p[1], n = p[3] === void 0 ? _e : p[3] === '"' ? qt : Yt) : n === qt || n === Yt ? n = _e : n === Kt || n === Gt ? n = Ke : (n = _e, r = void 0);
    const k = n === _e && a[o + 1].startsWith("/>") ? " " : "";
    s += n === Ke ? l + zi : d >= 0 ? (i.push(v), l.slice(0, d) + ni + l.slice(d) + me + k) : l + me + (d === -2 ? o : k);
  }
  return [di(a, s + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ze {
  constructor({ strings: e, _$litType$: t }, i) {
    let r;
    this.parts = [];
    let s = 0, n = 0;
    const o = e.length - 1, l = this.parts, [v, p] = Ri(e, t);
    if (this.el = Ze.createElement(v, i), Ce.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (r = Ce.nextNode()) !== null && l.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const d of r.getAttributeNames()) if (d.endsWith(ni)) {
          const w = p[n++], k = r.getAttribute(d).split(me), M = /([.?@])?(.*)/.exec(w);
          l.push({ type: 1, index: s, name: M[2], strings: k, ctor: M[1] === "." ? Fi : M[1] === "?" ? Vi : M[1] === "@" ? Ui : pt }), r.removeAttribute(d);
        } else d.startsWith(me) && (l.push({ type: 6, index: s }), r.removeAttribute(d));
        if (ci.test(r.tagName)) {
          const d = r.textContent.split(me), w = d.length - 1;
          if (w > 0) {
            r.textContent = lt ? lt.emptyScript : "";
            for (let k = 0; k < w; k++) r.append(d[k], Xe()), Ce.nextNode(), l.push({ type: 2, index: ++s });
            r.append(d[w], Xe());
          }
        }
      } else if (r.nodeType === 8) if (r.data === oi) l.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = r.data.indexOf(me, d + 1)) !== -1; ) l.push({ type: 7, index: s }), d += me.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = Oe.createElement("template");
    return i.innerHTML = e, i;
  }
}
function He(a, e, t = a, i) {
  var n, o;
  if (e === Ue) return e;
  let r = i !== void 0 ? (n = t._$Co) == null ? void 0 : n[i] : t._$Cl;
  const s = Qe(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== s && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), s === void 0 ? r = void 0 : (r = new s(a), r._$AT(a, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = r : t._$Cl = r), r !== void 0 && (e = He(a, r._$AS(a, e.values), r, i)), e;
}
class Di {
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
    const { el: { content: t }, parts: i } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? Oe).importNode(t, !0);
    Ce.currentNode = r;
    let s = Ce.nextNode(), n = 0, o = 0, l = i[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let v;
        l.type === 2 ? v = new et(s, s.nextSibling, this, e) : l.type === 1 ? v = new l.ctor(s, l.name, l.strings, this, e) : l.type === 6 && (v = new Hi(s, this, e)), this._$AV.push(v), l = i[++o];
      }
      n !== (l == null ? void 0 : l.index) && (s = Ce.nextNode(), n++);
    }
    return Ce.currentNode = Oe, r;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class et {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, r) {
    this.type = 2, this._$AH = $, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = He(this, e, t), Qe(e) ? e === $ || e == null || e === "" ? (this._$AH !== $ && this._$AR(), this._$AH = $) : e !== this._$AH && e !== Ue && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Li(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== $ && Qe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Oe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var s;
    const { values: t, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ze.createElement(di(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === r) this._$AH.p(t);
    else {
      const n = new Di(r, this), o = n.u(this.options);
      n.p(t), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = Xt.get(e.strings);
    return t === void 0 && Xt.set(e.strings, t = new Ze(e)), t;
  }
  k(e) {
    St(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, r = 0;
    for (const s of e) r === t.length ? t.push(i = new et(this.O(Xe()), this.O(Xe()), this, this.options)) : i = t[r], i._$AI(s), r++;
    r < t.length && (this._$AR(i && i._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = Bt(e).nextSibling;
      Bt(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, r, s) {
    this.type = 1, this._$AH = $, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = $;
  }
  _$AI(e, t = this, i, r) {
    const s = this.strings;
    let n = !1;
    if (s === void 0) e = He(this, e, t, 0), n = !Qe(e) || e !== this._$AH && e !== Ue, n && (this._$AH = e);
    else {
      const o = e;
      let l, v;
      for (e = s[0], l = 0; l < s.length - 1; l++) v = He(this, o[i + l], t, l), v === Ue && (v = this._$AH[l]), n || (n = !Qe(v) || v !== this._$AH[l]), v === $ ? e = $ : e !== $ && (e += (v ?? "") + s[l + 1]), this._$AH[l] = v;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === $ ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Fi extends pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === $ ? void 0 : e;
  }
}
class Vi extends pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== $);
  }
}
class Ui extends pt {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = He(this, e, t, 0) ?? $) === Ue) return;
    const i = this._$AH, r = e === $ && i !== $ || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== $ && (i === $ || r);
    r && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Hi {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    He(this, e);
  }
}
const _t = qe.litHtmlPolyfillSupport;
_t == null || _t(Ze, et), (qe.litHtmlVersions ?? (qe.litHtmlVersions = [])).push("3.3.3");
const Ii = (a, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const s = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = r = new et(e.insertBefore(Xe(), s), s, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Se = globalThis;
class Ae extends Ve {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ii(t, this.renderRoot, this.renderOptions);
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
    return Ue;
  }
}
var ri;
Ae._$litElement$ = !0, Ae.finalized = !0, (ri = Se.litElementHydrateSupport) == null || ri.call(Se, { LitElement: Ae });
const $t = Se.litElementPolyfillSupport;
$t == null || $t({ LitElement: Ae });
(Se.litElementVersions ?? (Se.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const At = (a) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(a, e);
  }) : customElements.define(a, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wi = { attribute: !0, type: String, converter: ct, reflect: !1, hasChanged: Et }, Bi = (a = Wi, e, t) => {
  const { kind: i, metadata: r } = t;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), s.set(t.name, a), i === "accessor") {
    const { name: n } = t;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(n, l, a, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, a, o), o;
    } };
  }
  if (i === "setter") {
    const { name: n } = t;
    return function(o) {
      const l = this[n];
      e.call(this, o), this.requestUpdate(n, l, a, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ue(a) {
  return (e, t) => typeof t == "object" ? Bi(a, e, t) : ((i, r, s) => {
    const n = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, i), n ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(a, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function pi(a) {
  return ue({ ...a, state: !0, attribute: !1 });
}
const ui = Ne`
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
      gap: 13px;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
      padding: 10px 12px 18px;
      color: var(--kia-text-primary);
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
      height: 35px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--kia-text-secondary);
      font-size: 10.5px;
      font-weight: 800;
      white-space: nowrap;
      padding: 0 4px;
      gap: 4px;
    }

    .kia-tab-btn.active {
      background: var(--kia-surface-card);
      border-color: color-mix(in srgb, var(--kia-accent-sky) 44%, transparent);
      color: var(--kia-accent-sky);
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
      height: 17px;
      padding: 0 5px;
      border-radius: 999px;
      font-size: 9.5px;
      font-weight: 900;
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
`, re = "/kia_ev_cockpit/assets/ev9.png";
function ut(a) {
  if (!(a != null && a.states)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const [i, r] of Object.entries(a.states))
    if (r && i.startsWith("binary_sensor.kia_") && i.endsWith("_cockpit_hybrid_comfort_available")) {
      const s = r.attributes || {}, n = String(s.kia_prefix || "").trim().toLowerCase();
      n && e.set(n, {
        prefix: n,
        name: String(s.vehicle_name || n.toUpperCase()),
        heroImage: String(s.hero_image || re)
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
        heroImage: re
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
function Y(a, e) {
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
const Qt = /* @__PURE__ */ new WeakMap();
function Ge(a) {
  if (!a)
    return { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 };
  let e = Qt.get(a);
  return e || (e = { active: !1, held: !1, startX: 0, startY: 0, suppressClickUntil: 0 }, Qt.set(a, e)), e;
}
function $e(a) {
  a.timer !== void 0 && (window.clearTimeout(a.timer), a.timer = void 0), a.cleanup && (a.cleanup(), a.cleanup = void 0);
}
function we(a, e, t, i = "light") {
  return {
    onPointerDown: (r) => {
      if (r.button !== 0 && r.pointerType === "mouse") return;
      const s = Ge(r.currentTarget);
      if ($e(s), s.active = !0, s.held = !1, s.startX = r.clientX, s.startY = r.clientY, t) {
        const n = () => {
          $e(s), s.active = !1, s.held && (s.suppressClickUntil = Date.now() + 650, s.held = !1);
        };
        window.addEventListener("pointerup", n, { capture: !0, passive: !0 }), window.addEventListener("pointercancel", n, { capture: !0, passive: !0 }), window.addEventListener("touchend", n, { capture: !0, passive: !0 }), window.addEventListener("touchcancel", n, { capture: !0, passive: !0 }), s.cleanup = () => {
          window.removeEventListener("pointerup", n, { capture: !0 }), window.removeEventListener("pointercancel", n, { capture: !0 }), window.removeEventListener("touchend", n, { capture: !0 }), window.removeEventListener("touchcancel", n, { capture: !0 });
        }, s.timer = window.setTimeout(() => {
          $e(s), s.active && (s.held = !0, s.active = !1, s.suppressClickUntil = Date.now() + 650, g(a, "medium"), t());
        }, 550);
      }
    },
    onPointerMove: (r) => {
      const s = Ge(r.currentTarget);
      s.active && Math.hypot(r.clientX - s.startX, r.clientY - s.startY) > 12 && (s.active = !1, $e(s));
    },
    onPointerUp: (r) => {
      const s = Ge(r.currentTarget);
      $e(s), s.active = !1, s.held && (s.suppressClickUntil = Date.now() + 650, s.held = !1);
    },
    onPointerCancel: (r) => {
      const s = Ge(r.currentTarget);
      $e(s), s.active = !1, s.held = !1;
    },
    onClick: (r) => {
      const s = Ge(r.currentTarget);
      if ($e(s), s.active = !1, s.held || Date.now() < s.suppressClickUntil) {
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
class Zt {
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
    for (const l of Object.keys(this.hass.states))
      if (l.startsWith(n) && l.endsWith(o))
        return this.entityCache.set(r, l), l;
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
  /** Resolved hero image URL (live backend store -> card config -> bundled default). */
  get heroImage() {
    return (typeof this.cockpitMeta.hero_image == "string" ? this.cockpitMeta.hero_image.trim() : "") || this.config.hero_image || re;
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
    var T;
    const e = this.raw(`device_tracker.${this.prefix}_location`), t = ((e == null ? void 0 : e.state) || "").trim(), i = t.toLowerCase(), r = (e == null ? void 0 : e.attributes) || {}, s = this.raw(`sensor.${this.prefix}_geocoded_location`), n = ((T = s == null ? void 0 : s.attributes) == null ? void 0 : T.address) || {}, o = (..._) => {
      for (const O of _)
        if (typeof O == "string" && O.trim()) return O.trim();
      return "";
    }, l = o(n.city, n.town, n.village, n.hamlet, n.municipality, n.suburb, r.city, r.locality), v = typeof n["ISO3166-2-lvl4"] == "string" ? (n["ISO3166-2-lvl4"].split("-")[1] || "").trim() : "", p = o(v, n.state, r.state, r.region), d = l && p ? `${l}, ${p}` : l || p, w = o(n.amenity, n.shop, n.building, n.leisure), k = o(n.road), M = !e || ["unavailable", "unknown", ""].includes(i), x = M ? "Offline" : i === "home" ? "Home" : i === "not_home" || i === "away" ? d || "Away" : t.replace(/\b\w/g, (_) => _.toUpperCase()), A = M ? "Location Offline" : i === "home" ? "Parked at Home" : i === "not_home" || i === "away" ? w || d || "Away" : t.replace(/\b\w/g, (_) => _.toUpperCase()), C = [];
    k && C.push(k), d && A !== d && C.push(d);
    let f = C.join(" · ");
    return !f && s && !["unavailable", "unknown", ""].includes(s.state.toLowerCase()) && (f = s.state.split(",").slice(0, 3).join(", ").trim()), f || (f = "GPS telemetry active"), { shortLabel: x, primaryTitle: A, subtitle: f, cityState: d, road: k };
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
    var o, l, v, p;
    const e = this.cockpitMeta.tpms, t = this.rawVehicleStatus, i = t.tirePressureDetail || {}, r = t.tirePressure || {}, s = [
      { code: "fl", label: "FL", row: "row1", side: "Left", sumKey: "frontLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_front_left` },
      { code: "fr", label: "FR", row: "row1", side: "Right", sumKey: "frontRight", bs: `binary_sensor.${this.prefix}_tire_pressure_front_right` },
      { code: "rl", label: "RL", row: "row2", side: "Left", sumKey: "rearLeft", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_left` },
      { code: "rr", label: "RR", row: "row2", side: "Right", sumKey: "rearRight", bs: `binary_sensor.${this.prefix}_tire_pressure_rear_right` }
    ];
    return !!((o = e == null ? void 0 : e.fl) != null && o.pressure || (p = (v = (l = i.row1) == null ? void 0 : l.Left) == null ? void 0 : v.tire) != null && p.pressure) || this.has(s[0].bs) && this.has(s[1].bs) || r.frontLeft !== void 0 ? s.map((d) => {
      var _, O;
      const w = e == null ? void 0 : e[d.code], k = (O = (_ = i[d.row]) == null ? void 0 : _[d.side]) == null ? void 0 : O.tire, M = (w == null ? void 0 : w.pressure) ?? (k == null ? void 0 : k.pressure), x = Number(M), A = String((w == null ? void 0 : w.unit) || (k == null ? void 0 : k.unit) || (k == null ? void 0 : k.pressureUnit) || "").trim();
      let C = A || "PSI", f = null;
      Number.isFinite(x) && x > 0 && (A || (C = x < 10 ? "bar" : x > 120 ? "kPa" : "PSI"), f = C.toLowerCase() === "bar" ? Number(x.toFixed(1)) : Math.round(x));
      const T = !!(w != null && w.low) || !!(k != null && k.pressureLow) || !!r[d.sumKey] || this.isOn(d.bs);
      return { label: d.label, pressure: f, unit: C, low: T };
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
      const n = Array.isArray(e.daily_counts) ? e.daily_counts.map((l) => Number(l) || 0) : [0, 0, 0, 0, 0, 0, 0], o = Array.isArray(e.history) ? e.history.filter((l) => Array.isArray(l) && l.length === 2) : [];
      return {
        status: String(e.status || "Healthy"),
        soc: typeof e.soc == "number" ? e.soc : i,
        low_threshold: Number(e.low_threshold || 60),
        topups_today: Number(e.topups_today || 0),
        topups_7d: Number(e.topups_7d || 0),
        last_topup: String(e.last_topup || ""),
        daily_counts: n.slice(-7),
        history: o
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
    var k, M;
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
      const x = !!this.raw(`binary_sensor.${this.prefix}_cap_hazard_lights`), A = this.isOn(`binary_sensor.${this.prefix}_cap_hazard_horn`);
      return {
        windows: this.isOn(`binary_sensor.${this.prefix}_cap_windows`),
        charge_port: this.isOn(`binary_sensor.${this.prefix}_cap_charge_port`),
        charging_current: this.isOn(`binary_sensor.${this.prefix}_cap_charging_current`),
        off_peak: this.isOn(`binary_sensor.${this.prefix}_cap_off_peak`),
        hazard_lights: x ? this.isOn(`binary_sensor.${this.prefix}_cap_hazard_lights`) : A,
        horn_lights: x ? this.isOn(`binary_sensor.${this.prefix}_cap_horn_lights`) : A
      };
    }
    const t = this.raw(`sensor.${this.prefix}_data`), i = (k = t == null ? void 0 : t.attributes) == null ? void 0 : k.vehicle_data, r = !!(i && typeof i == "object" && ("lastVehicleInfo" in i || "vinKey" in i)), s = this.raw(`sensor.${this.prefix}_geocoded_location`), n = ((M = s == null ? void 0 : s.attributes) == null ? void 0 : M.address) || {}, o = String(n.country_code || "").trim().toLowerCase(), l = o === "ca", v = o === "us" || r, p = o === "br", d = !!(i && typeof i == "object" && !r && ("vehicleStatus" in i || "State" in i)) || this.has(`binary_sensor.${this.prefix}_front_left_window`), w = !r && !l && (v || d);
    return {
      windows: !v && !l && d,
      charge_port: !v && !l && !p && d,
      charging_current: !v && !l && d,
      off_peak: !v && (l || d),
      hazard_lights: w,
      horn_lights: w && !p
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
function gi(a) {
  if (!a) return "Offline";
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return "—";
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return t < 1 ? "Just now" : t < 60 ? `${t}m ago` : t < 1440 ? `${Math.floor(t / 60)}h ago` : `${Math.floor(t / 1440)}d ago`;
}
function Ee(a, e = !1, t = "7:30 AM") {
  if (!a) return t;
  const i = a.split(":"), r = Number(i[0]), s = Number(i[1]);
  if (!Number.isFinite(r) || !Number.isFinite(s)) return t;
  const n = r >= 12 ? e ? "p" : " PM" : e ? "a" : " AM";
  return `${r % 12 || 12}:${String(s).padStart(2, "0")}${n}`;
}
function nt(a, e) {
  const t = (a || "07:30").split(":"), i = Number(t[0]) || 0, r = Number(t[1]) || 0, s = (i * 60 + r + e + 1440) % 1440;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:00`;
}
const ji = Ne`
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
      grid-template-columns: 1.36fr 0.85fr 0.88fr 1.06fr 0.62fr;
      gap: 5px;
      width: 100%;
    }

    .v5-tile {
      background: light-dark(#f9fafb, rgba(7, 12, 20, 0.54));
      border: 1px solid light-dark(rgba(17, 24, 39, 0.08), rgba(255, 255, 255, 0.06));
      border-radius: 11px;
      padding: 7px 6px;
      text-align: left;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }

    .v5-cap {
      font-size: 7.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      line-height: 1;
      white-space: nowrap;
    }

    .v5-val {
      font-size: 12.5px;
      font-weight: 900;
      margin-top: 3px;
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .v5-unit {
      font-size: 9.5px;
      font-weight: 700;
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
      min-width: 0;
    }

    /* Landscape Tablet & Wide Desktop (>= 840px):
       Base (Auto 840-1279px & 2-Col Split): Balanced 50/50 Flagship Cockpit with Bigger Hero & Taller Centered Map */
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
      .cockpit-grid:not([data-layout="compact"]) .hero-stage {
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

      /* Mode 2: Hero Focus (~58% / 42% asymmetric showcase — commanding EV9 centerpiece + sleek right rail) */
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
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="hero"] .hero-stage {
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

      /* Mode 3: User-Selected 3-Col Wide (unlocked from 840px+ — Hero-weighted 1.24 / 1.12 / 0.88 + Panoramic Map) */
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
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .hero-stage {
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
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-grid {
        gap: 4px;
      }
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="wide3"] .v5-tile {
        padding: 6px 3px;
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
      .cockpit-grid:not([data-layout="compact"])[data-tablet-layout="auto"] .hero-stage {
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
function Jt(a, e = !1) {
  return u`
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
function ei(a = 14) {
  return u`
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
function Ki(a, e, t, i, r, s, n, o) {
  const p = e / 100 * 731, d = t / 100 * 324, w = i ? 12 : -12, k = r ? n ? "#38bdf8" : "#22c55e" : "#38bdf8", M = n ? "#7dd3fc" : r ? "#86efac" : "#7dd3fc", x = i ? 657 : 74, A = i ? x - 12 : x + 12, C = i ? `M ${A} 196 C ${A - 18} 256, ${Math.min(621, p + 52)} ${Math.max(d + 76, 232)}, ${p + 20} ${d + 32} C ${p + 12} ${d + 16}, ${p + 6} ${d + 6}, ${p} ${d}` : `M ${A} 196 C ${A + 18} 256, ${Math.max(110, p - 52)} ${Math.max(d + 76, 232)}, ${p - 20} ${d + 32} C ${p - 12} ${d + 16}, ${p - 6} ${d + 6}, ${p} ${d}`, f = i ? `M 739 242 C 667 256, ${Math.min(641, p + 72)} 240, ${p + 30} ${d + 34} C ${p + 18} ${d + 18}, ${p + 9} ${d + 6}, ${p} ${d}` : `M -8 242 C 64 256, ${Math.max(90, p - 72)} 240, ${p - 30} ${d + 34} C ${p - 18} ${d + 18}, ${p - 9} ${d + 6}, ${p} ${d}`, T = (_) => G`
    <path d="${_}" fill="none" stroke-width="7.2" stroke-linecap="round" stroke="#1e293b"></path>
    <path d="${_}" fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220"></path>
    <path d="${_}" fill="none" stroke-width="1.9" stroke-opacity="${r ? 0.42 : 0.28}" stroke-linecap="round" stroke="${k}"></path>
    ${r ? G`
            <path d="${_}" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm1" stroke="${k}"></path>
            <path d="${_}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.90" stroke-linecap="round" class="kia-cm1"></path>
            <path d="${_}" fill="none" stroke-width="2.5" stroke-linecap="round" filter="url(#kiaCG)" class="kia-cm2" stroke="${M}"></path>
          ` : $}
  `;
  return G`
    <svg viewBox="0 0 731 324" class="hero-svg-overlay ${n ? "kia-dc" : ""}">
      <defs>
        <filter id="kiaCG" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b"></feGaussianBlur>
          <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <radialGradient id="kiaPH" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-opacity="${r ? 0.75 : 0.35}" stop-color="${k}"></stop>
          <stop offset="55%" stop-opacity="${r ? 0.24 : 0.1}" stop-color="${k}"></stop>
          <stop offset="100%" stop-opacity="0" stop-color="${k}"></stop>
        </radialGradient>
      </defs>
      ${r || s ? G`
              ${a === "Wallbox" ? G`
                      <rect x="${x - 28}" y="274" width="56" height="5.5" rx="2.75" fill="#475569"></rect>
                      <rect x="${x - 7}" y="196" width="14" height="79" rx="3" fill="#1e293b" stroke="rgba(255,255,255,0.12)" stroke-width="1"></rect>
                      <rect x="${x - 25}" y="114" width="50" height="86" rx="14" fill="#111a28" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"></rect>
                      <rect x="${x - 19}" y="121" width="38" height="44" rx="10" fill="#070c14" stroke="rgba(255,255,255,0.08)" stroke-width="1"></rect>
                      <circle cx="${x}" cy="143" r="11" fill="none" stroke-width="2.6" opacity="${r ? 0.95 : 0.6}" filter="url(#kiaCG)" stroke="${k}"></circle>
                      <circle cx="${x}" cy="143" r="4" fill="${M}"></circle>
                      ${T(C)}
                      <path d="M ${p + w} ${d + 11} L ${p + w * 0.25} ${d + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155"></path>
                    ` : a === "Tether" ? G`
                        ${T(f)}
                        <path d="M ${p + w} ${d + 11} L ${p + w * 0.25} ${d + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155"></path>
                      ` : G`<ellipse cx="365" cy="274" rx="220" ry="16" opacity="${r ? 0.19 : 0.08}" fill="${k}"></ellipse>`}
              <circle cx="${p}" cy="${d}" r="22" fill="url(#kiaPH)"></circle>
              ${r ? G`
                      <circle cx="${p}" cy="${d}" r="24" fill="none" stroke-width="1.6" class="kia-rp1" stroke="${k}"></circle>
                      <circle cx="${p}" cy="${d}" r="24" fill="none" stroke-width="1.4" class="kia-rp2" stroke="${M}"></circle>
                    ` : $}
              <circle cx="${p}" cy="${d}" r="6.5" stroke-width="2" filter="url(#kiaCG)" fill="#09111d" stroke="${k}"></circle>
              <circle cx="${p}" cy="${d}" r="2.8" fill="${M}"></circle>
            ` : $}
      ${o ? G`
              <g>
                <line x1="${p}" y1="0" x2="${p}" y2="${324}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <line x1="0" y1="${d}" x2="${731}" y2="${d}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.88"></line>
                <circle cx="${p}" cy="${d}" r="18" fill="none" stroke="#fbbf24" stroke-width="2"></circle>
                <rect x="${Math.min(613, Math.max(8, p + 22))}" y="${Math.max(10, d - 24)}" width="110" height="22" rx="11" fill="rgba(10,15,24,0.92)" stroke="#fbbf24" stroke-width="1.2"></rect>
                <text x="${Math.min(668, Math.max(63, p + 77))}" y="${Math.max(25, d - 9)}" font-size="11" font-weight="800" text-anchor="middle" font-family="monospace" fill="#fde047">${e.toFixed(1)}%, ${t.toFixed(1)}%</text>
              </g>
            ` : $}
    </svg>
  `;
}
function Gi(a) {
  if (!a) return { text: "—", stale: !0 };
  const e = new Date(a).getTime();
  if (!Number.isFinite(e)) return { text: "—", stale: !0 };
  const t = Math.max(0, Math.round((Date.now() - e) / 6e4));
  return { text: t < 1 ? "now" : t < 60 ? `${t}m` : t < 1440 ? `${Math.floor(t / 60)}h` : `${Math.floor(t / 1440)}d`, stale: t >= 30 };
}
function Yi(a) {
  if (!a || !a.includes(":")) return "7:30 AM";
  const [e, t] = a.split(":").map(Number), i = /* @__PURE__ */ new Date();
  return i.setHours(e || 0, t || 0, 0, 0), i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function qi(a, e) {
  const t = e.prefix, i = e.num(`sensor.${t}_ev_battery_level`), r = Number.isFinite(i) && i >= 0, s = r ? Math.max(0, Math.min(100, Math.round(i))) : 0, n = e.num(`sensor.${t}_ev_range`), l = Number.isFinite(n) && n >= 0 ? String(Math.round(n)) : "—", v = e.raw(`device_tracker.${t}_location`), p = ((v == null ? void 0 : v.state) || "").trim(), d = p.toLowerCase(), w = !v || ["unavailable", "unknown", ""].includes(d);
  let k = w ? "Offline" : "Away", M = "color:var(--kia-text-secondary);background:var(--kia-inset);border:1px solid var(--kia-border);", x = "var(--kia-text-secondary)";
  w ? (M = "color:var(--kia-accent-danger);background:color-mix(in srgb,var(--kia-accent-danger) 14%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-danger) 38%,transparent);", x = "var(--kia-accent-danger)") : ["not_home", "away", "none"].includes(d) ? k = e.geocodedLocation.shortLabel : (k = p.replace(/\b\w/g, (m) => m.toUpperCase()), d === "home" ? (k = "Home", M = "color:var(--kia-accent-sky);background:color-mix(in srgb,var(--kia-accent-sky) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-sky) 34%,transparent);", x = "var(--kia-accent-sky)") : ["work", "office"].includes(d) ? (M = "color:var(--kia-accent-purple);background:color-mix(in srgb,var(--kia-accent-purple) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-purple) 36%,transparent);", x = "var(--kia-accent-purple)") : (M = "color:var(--kia-accent-amber);background:color-mix(in srgb,var(--kia-accent-amber) 13%,transparent);border:1px solid color-mix(in srgb,var(--kia-accent-amber) 36%,transparent);", x = "var(--kia-accent-amber)"));
  const A = e.str(`sensor.${t}_last_updated_at`) || e.str(`sensor.${t}_data_last_updated_at`), C = Gi(A), f = e.charging || e.isOn(`switch.${t}_ev_charging`), T = e.pluggedIn, _ = e.hvacOn, O = e.locked, V = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`), z = e.pendingAction, E = e.targetTemp, y = e.currentCabinTemp, P = e.isWarming, H = e.num(`sensor.${t}_ev_charging_power`, 0), R = e.cockpitNum("sensor", "evse_power", 0, `sensor.${t}_evse_power`), F = f ? Math.max(H, R) : R > 0.5 ? R : 0, N = f && H > 25, L = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_ac_charging_limit`, 80)))), D = Math.max(50, Math.min(100, Math.round(e.num(`number.${t}_dc_charging_limit`, 100)))), h = N ? D : L, U = N ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, c = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), S = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), j = e.num(
    `sensor.${t}_ev_battery_charge_remaining_time`,
    e.num(`sensor.${t}_charging_time_left`, e.num(`sensor.${t}_ev_time_to_full_charge`, NaN))
  );
  let q = "", X = "";
  if (f && Number.isFinite(j) && j > 0) {
    const m = Math.round(j), I = Math.floor(m / 60), ye = m % 60;
    q = (I > 0 ? `${I}h ${ye}m` : `${ye}m`) + " left";
    const Ft = new Date(Date.now() + m * 6e4).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    X = ` · ${I > 0 ? `${I}h ${ye}m` : `${ye}m`} to ${h}% (${Ft})`;
  }
  const Z = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), Q = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), ke = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), J = e.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${t}_efficiency`), B = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), ce = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), le = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), de = Yi(le), ee = Math.round(
    e.cockpitNum("number", "departure_target_temp", 70, `input_number.${t}_departure_temp`)
  ), ge = e.heroImage, he = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), te = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), b = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), se = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), fe = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`).toLowerCase() === "right", Nt = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), ae = [];
  e.isOn(`binary_sensor.${t}_sunroof`) && ae.push({ ax: 46, ay: 29, px: 43, py: 4, dir: "up", label: "SUNROOF", col: "var(--kia-accent-amber)", crit: !1 }), e.isOn(`binary_sensor.${t}_back_left_door`) && ae.push({ ax: 52.5, ay: 31, px: 60, py: 19, dir: "up", label: "RL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_front_left_door`) && ae.push({ ax: 63, ay: 43, px: 84, py: 28, dir: "up", label: "FL DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_hood`) && ae.push({ ax: 67, ay: 46, px: 87, py: 41, dir: "up", label: "FRUNK", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_front_right_door`) && ae.push({ ax: 43, ay: 57, px: 50, py: 85, dir: "down", label: "FR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_back_right_door`) && ae.push({ ax: 37, ay: 56, px: 22, py: 85, dir: "down", label: "RR DOOR", col: "var(--kia-accent-danger)", crit: !0 }), e.isOn(`binary_sensor.${t}_trunk`) && ae.push({ ax: 32, ay: 45, px: 13, py: 39, dir: "up", label: "TRUNK", col: "var(--kia-accent-danger)", crit: !0 });
  const tt = e.windows, ne = [
    { k: "FL", v: tt.fl, ax: 59.5, ay: 35.5, px: 80, py: 15 },
    { k: "FR", v: tt.fr, ax: 43, ay: 35, px: 42, py: 15 },
    { k: "RL", v: tt.rl, ax: 50, ay: 30, px: 61, py: 6 },
    { k: "RR", v: tt.rr, ax: 38, ay: 37, px: 19, py: 17 }
  ].filter((m) => m.v === 1 || m.v === 2);
  if (ne.length === 4 && ne.every((m) => m.v === 1))
    ae.push({
      ax: 48,
      ay: 33,
      px: 50,
      py: 13,
      dir: "up",
      label: "ALL 4 WIN · OPEN",
      col: "var(--kia-accent-danger)",
      crit: !0
    });
  else if (ne.length === 4 && ne.every((m) => m.v === 2))
    ae.push({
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
    for (const m of ne)
      ae.push({
        ax: m.ax,
        ay: m.ay,
        px: m.px,
        py: m.py,
        dir: "up",
        label: `${m.k} WIN · ${m.v === 1 ? "OPEN" : "VENT"}`,
        col: m.v === 1 ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)",
        crit: m.v === 1
      });
  const W = [];
  for (const m of ae) {
    const I = { ...m };
    for (let ye = 0; ye < 6 && W.find((Vt) => Math.abs(Vt.px - I.px) < 23 && Math.abs(Vt.py - I.py) < 11.5); ye++)
      I.dir === "down" ? I.py = Math.min(95, I.py + 12) : I.py >= 14 ? I.py = Math.max(3, I.py - 12) : I.px = I.px < 50 ? Math.max(12, I.px - 14) : Math.min(88, I.px + 14);
    W.push(I);
  }
  const Be = W.some((m) => m.crit), ht = W.length > 0 && te !== "Universal Pill", hi = `${ht && W.some((m) => m.dir === "up") ? "12px" : "-6px"} 0 ${ht && W.some((m) => m.dir === "down") ? "8px" : "-2px"} 0`, mi = (m) => {
    const I = e.str(m, "Off");
    return I !== "Off" && I !== "";
  }, it = e.hybridAvailable ? [
    `select.${t}_seat_driver_with_climate`,
    `select.${t}_seat_passenger_with_climate`,
    `select.${t}_seat_left_rear_with_climate`,
    `select.${t}_seat_right_rear_with_climate`,
    `select.${t}_steering_wheel_heat_with_climate`
  ].filter(mi).length + (e.isOn(`switch.${t}_front_defrost_with_climate`) ? 1 : 0) + (e.isOn(`switch.${t}_rear_defrost_with_climate`) ? 1 : 0) : 0, oe = e.num(`sensor.${t}_car_battery_level`), Mt = e.num(`sensor.${t}_odometer`), Me = e.num(`sensor.${t}_dtc_count`), mt = e.str(`sensor.${t}_next_service`, "—"), Tt = W.length > 0 || Number.isFinite(Me) && Me > 0 || Number.isFinite(oe) && oe < 65, Pt = e.socBarStyle;
  let K = "var(--kia-text-secondary)";
  r && (N ? K = "var(--kia-accent-sky)" : f ? K = "var(--kia-accent-emerald)" : Pt === "Minimalist" ? s <= 15 ? K = "var(--kia-accent-danger)" : s <= 30 ? K = "var(--kia-accent-amber)" : K = "light-dark(#334155, #e2e8f0)" : Pt === "Mint-Emerald" ? s <= 20 ? K = "var(--kia-accent-danger)" : s <= 40 ? K = "var(--kia-accent-amber)" : s <= 65 ? K = "light-dark(#0d9488, #2dd4bf)" : K = "var(--kia-accent-emerald)" : s <= 20 ? K = "var(--kia-accent-danger)" : s <= 40 ? K = "var(--kia-accent-amber)" : K = "var(--kia-accent-emerald)");
  const vi = W.length ? Be ? "radial-gradient(ellipse at 50% 60%, rgba(244,63,94,0.36) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.34) 0%, transparent 72%)" : f ? N ? "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.44) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.42) 0%, transparent 72%)" : _ ? P ? "radial-gradient(ellipse at 50% 60%, rgba(255,123,41,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.40) 0%, transparent 72%)" : "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.28) 0%, transparent 72%)", bi = W.length ? Be ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)" : f ? N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : _ && P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)", ie = [];
  if (e.isOn(`binary_sensor.${t}_front_left_door`) && ie.push("FL Door"), e.isOn(`binary_sensor.${t}_front_right_door`) && ie.push("FR Door"), e.isOn(`binary_sensor.${t}_back_left_door`) && ie.push("RL Door"), e.isOn(`binary_sensor.${t}_back_right_door`) && ie.push("RR Door"), e.isOn(`binary_sensor.${t}_hood`) && ie.push("Frunk"), e.isOn(`binary_sensor.${t}_trunk`) && ie.push("Trunk"), e.isOn(`binary_sensor.${t}_sunroof`) && ie.push("Sunroof"), ne.length === 4 && ne.every((m) => m.v === 1))
    ie.push("4 Windows Open");
  else if (ne.length === 4 && ne.every((m) => m.v === 2))
    ie.push("4 Windows Vented");
  else
    for (const m of ne)
      ie.push(`${m.k} Win ${m.v === 1 ? "Open" : "Vented"}`);
  let xe = `To ${L}% AC cap · Tap for caps`, vt = "", Te = "var(--kia-text-secondary)";
  r ? ie.length > 0 ? (xe = `Perimeter alert · ${ie.join(", ")}`, Te = Be ? "var(--kia-accent-danger)" : "var(--kia-accent-amber)") : f ? (xe = `${N ? "DC Fast" : "Charging"}${F > 0 ? ` · ${F.toFixed(1)} kW` : ""}${X}`, Te = N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)") : _ ? (xe = `${P ? "Warming cabin" : "Cooling cabin"} to ${E}${e.tempUnit}`, Te = P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)") : !O && e.has(`lock.${t}_door_lock`) ? (xe = "Doors unlocked · Tap Lock or Car", Te = "var(--kia-accent-amber)") : c > 0 && (xe = `${T ? "Plugged in · " : ""}To ${L}% AC cap`, vt = `+${c.toFixed(1)} kWh · ${e.currency}${S.toFixed(2)}`) : (xe = "Telemetry offline · Tap Sync above", Te = "var(--kia-accent-danger)");
  const Pe = we(
    a,
    () => Y("diagnostics", a),
    () => void e.callCockpit("refresh_vehicle")
  ), je = z.startsWith("Lock") || z.startsWith("Unlock"), at = z.startsWith("Flash"), rt = z.startsWith("Horn"), st = z.startsWith("Defrost"), ze = we(
    a,
    () => {
      const m = O ? `Unlock ${e.vehicleName} doors?` : `Lock ${e.vehicleName} doors?`;
      window.confirm(m) && e.callCockpit("safe_action", {
        target_action: O ? "lock.unlock" : "lock.lock",
        target_entity: `lock.${t}_door_lock`
      });
    },
    () => Y("diagnostics", a),
    "medium"
  ), Le = we(
    a,
    () => void e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights`
    }),
    () => Y("location", a)
  ), Re = we(
    a,
    () => {
      window.confirm(`Sound ${e.liveVehicleName} horn and flash lights?`) && e.callCockpit("safe_action", {
        target_action: "button.press",
        target_entity: `button.${t}_start_hazard_lights_and_horn`
      });
    },
    () => Y("location", a),
    "medium"
  ), De = we(
    a,
    () => void e.callCockpit("toggle_defrost"),
    () => Y("climate", a),
    "medium"
  ), ki = () => {
    const m = f ? `Stop active ${e.liveVehicleName} charging session?` : `Start ${e.liveVehicleName} charging?`;
    window.confirm(m) && (g(a, "medium"), e.callCockpit("safe_action", {
      target_action: f ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    }));
  }, fi = () => {
    g(a, "medium"), e.callCockpit(_ ? "hybrid_climate_stop" : "hybrid_climate_start");
  }, xi = () => {
    g(a, "medium"), e.setEntityValue(
      "switch",
      "departure_planner",
      !B,
      `input_boolean.${t}_departure_enabled`
    );
  }, zt = (m) => {
    g(a, "light");
    const I = Math.max(50, Math.min(100, h + m));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: U,
      action_data: { value: I }
    });
  }, yi = f ? F > 0 ? `${F.toFixed(1)} kW${q ? ` · ${q}` : " active"}` : q || "Charging active" : T ? c > 0 ? `Ready · +${c.toFixed(1)} kWh` : "Ready · Tap icon to charge" : c > 0 ? `Unplugged · +${c.toFixed(1)} kWh` : "Unplugged", _i = _ ? Number.isFinite(y) ? `${Math.round(y)}${e.tempUnit} → ${E}${e.tempUnit}` : P ? "Warming cabin" : "Cooling cabin" : it > 0 ? `${it} comfort preset${it === 1 ? "" : "s"} armed` : "Tap icon to precondition", bt = P ? "#ff7b29" : "#38bdf8", $i = W.length === 1 ? W[0].label.includes("OPEN") || W[0].label.includes("VENT") ? W[0].label : `${W[0].label} OPEN` : `${W.length} ${Be ? "OPEN" : "VENT"}`, Lt = e.capabilities.hazard_lights, Rt = e.capabilities.horn_lights, Dt = 2 + (Lt ? 1 : 0) + (Rt ? 1 : 0), kt = e.tabletLayout, ft = kt === "2-Col Split" ? "split" : kt === "Hero Focus" ? "hero" : kt === "3-Col Wide" ? "wide3" : "auto", wi = e.config.layout === "wide" || ft === "wide3" ? "150%" : ft === "hero" ? "55%" : "48%";
  return u`
    <div class="kia-shell">
      <div class="cockpit-grid" data-layout=${e.config.layout || "auto"} data-tablet-layout=${ft}>
        <!-- Hero Showcase Card -->
        <section class="hero-card area-hero" part="hero">
            <!-- Hero Top Bar: EV9 + Zone | Sync/Pending | Gear -->
            <div class="hero-hdr">
              <button
                class="kia-btn hero-hdr-left"
                @click=${() => {
    g(a, "light"), Y("location", a);
  }}
              >
                <span class="hero-vname">${e.liveVehicleName}</span>
                <span class="hero-zone-pill" style=${M}>
                  <span class="hero-zone-dot" style="background:${x};"></span>
                  <span>${k}</span>
                </span>
                ${te === "Universal Pill" && W.length > 0 ? u`
                      <span class="kia-badge ${Be ? "danger" : "amber"}">
                        ${$i}
                      </span>
                    ` : $}
              </button>

              <div style="display:inline-flex;align-items:center;gap:6px;justify-self:end;">
                ${!z && Number.isFinite(oe) && oe > 0 && oe < 65 ? u`<span class="kia-badge amber kia-num">12V ${Math.round(oe)}%</span>` : $}
                <button
                  class="kia-btn hero-sync-btn ${z ? "busy" : C.stale ? "stale" : ""}"
                  title="Force refresh telemetry"
                  @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
                >
                  ${z ? u`${Jt("var(--kia-accent-sky)", !0)}<span>${z}</span>` : u`${Jt(C.stale ? "var(--kia-accent-amber)" : "var(--kia-accent-purple)")}<span>${C.text}</span>`}
                </button>
              </div>

              <button
                class="kia-btn hero-cfg-btn"
                aria-label="Dashboard Configuration"
                @click=${() => {
    g(a, "light"), Y("config", a);
  }}
              >
                <ha-icon icon="mdi:cog-outline" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>

            <!-- Hero Car Stage (Tap -> Diagnostics, Hold -> Force Refresh) -->
            <button
              class="kia-btn hero-car-btn"
              @click=${Pe.onClick}
              @pointerdown=${Pe.onPointerDown}
              @pointermove=${Pe.onPointerMove}
              @pointerup=${Pe.onPointerUp}
              @pointercancel=${Pe.onPointerCancel}
              @contextmenu=${Pe.onContextMenu}
            >
              <div class="hero-floor-aura" style="background:${vi}"></div>
              <div
                class="hero-floor-line"
                style="background:linear-gradient(90deg,transparent,color-mix(in srgb,${bi} 52%,transparent),transparent);"
              ></div>
              <div class="hero-car-wrap" style="margin:${hi};">
                <img
                  class="hero-img"
                  src=${ge}
                  alt=${e.vehicleName}
                  style="filter:drop-shadow(0 16px 20px light-dark(rgba(17,24,39,0.32),rgba(0,0,0,0.92)))${_ ? ` drop-shadow(0 0 12px ${P ? "rgba(255,123,41,0.36)" : "rgba(56,189,248,0.36)"})` : ""};"
                />
                ${_ ? G`
                      <svg viewBox="0 0 731 324" class="hero-svg-overlay">
                        <path d="M 330 84 Q 345 64 330 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air1" stroke="${bt}"></path>
                        <path d="M 372 78 Q 388 58 372 38" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air2" stroke="${bt}"></path>
                        <path d="M 414 84 Q 429 64 414 44" fill="none" stroke-width="2.4" stroke-linecap="round" class="kia-air3" stroke="${bt}"></path>
                      </svg>
                    ` : $}
                ${f || T || Nt ? Ki(he, b, se, fe, f, T, N, Nt) : $}
                ${ht ? u`
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="hero-svg-overlay">
                        ${W.map(
    (m) => G`
                            <line x1="${m.ax}" y1="${m.ay}" x2="${m.px}" y2="${m.py}" stroke="${m.col}" stroke-width="0.6" opacity="0.9"></line>
                            <circle cx="${m.ax}" cy="${m.ay}" r="1.2" fill="${m.col}"></circle>
                          `
  )}
                      </svg>
                      ${W.map(
    (m) => u`
                          <div
                            class="hero-pin-lbl"
                            style="left:${m.px}%;top:${m.py}%;transform:${m.dir === "down" ? "translate(-50%,0%)" : "translate(-50%,-100%)"};"
                          >
                            <div class="hero-pin-chip" style="border:1px solid ${m.col};font-size:9px;">${m.label}</div>
                          </div>
                        `
  )}
                    ` : $}
              </div>
            </button>

            <!-- Hero Bottom Metrics & Dual AC/DC Track (Tap -> Charging Studio) -->
            <button
              class="kia-btn hero-bar-btn"
              @click=${() => {
    g(a, "light"), Y("charging", a);
  }}
            >
              <div class="hero-bar-top">
                <div class="hero-range-group">
                  <div style="display:inline-flex;align-items:baseline;gap:4px;">
                    <span class="hero-range-val">${l}</span>
                    <span class="hero-range-unit">${e.distUnit}</span>
                  </div>
                  <span class="hero-vdiv"></span>
                  <div style="display:inline-flex;align-items:baseline;gap:1px;">
                    <span class="hero-soc-val" style="color:${K}">${r ? s : "—"}</span>
                    <span style="font-size:12px;font-weight:800;color:${K};">%</span>
                  </div>
                </div>

                <div class="hero-cap-pills">
                  <span class="kia-badge emerald">AC ${L}%</span>
                  <span class="kia-badge sky">DC ${D}%</span>
                  ${ei(14)}
                </div>
              </div>

              <div class="soc-track">
                <div class="soc-band-dc" style="width:${D}%;"></div>
                <div class="soc-band-ac" style="width:${L}%;"></div>
                <div
                  class="soc-fill"
                  style="width:${s}%;background:linear-gradient(90deg,color-mix(in srgb,${K} 80%,transparent),${K});"
                ></div>
                ${L === D ? u`<div class="soc-mark" style="left:${L}%;width:4px;background:linear-gradient(180deg,var(--kia-accent-emerald) 50%,var(--kia-accent-sky) 50%);"></div>` : u`
                      <div class="soc-mark" style="left:${L}%;background:var(--kia-accent-emerald);"></div>
                      <div class="soc-mark" style="left:${D}%;background:var(--kia-accent-sky);"></div>
                    `}
              </div>

              <div class="hero-foot-row">
                <span style="color:${Te};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${xe}</span>
                ${vt ? u`<span style="color:var(--kia-text-secondary);white-space:nowrap;flex-shrink:0;">${vt}</span>` : $}
              </div>
            </button>
          </section>

          <!-- Adaptive Quick Controls: 4-Col (Flash+Horn) / 3-Col (Flash-only e.g. Brazil) / 2-Col (Locked | Defrost on Kia USA & CA) -->
          <div
            class="qc-grid area-dock"
            part="dock"
            style=${Dt === 4 ? "" : `grid-template-columns:repeat(${Dt},minmax(0,1fr));`}
          >
            <button
              class="kia-btn qc-btn ${je ? "busy" : O ? "" : "unlocked"}"
              @click=${ze.onClick}
              @pointerdown=${ze.onPointerDown}
              @pointermove=${ze.onPointerMove}
              @pointerup=${ze.onPointerUp}
              @pointercancel=${ze.onPointerCancel}
              @contextmenu=${ze.onContextMenu}
            >
              <ha-icon
                icon=${je ? "mdi:cloud-sync-outline" : O ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${je ? "var(--kia-accent-sky)" : O ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${je ? "var(--kia-accent-sky)" : O ? "var(--kia-text-secondary)" : "var(--kia-accent-amber)"}"
              >
                ${je ? z : O ? "Locked" : "Open"}
              </span>
            </button>

            ${Lt ? u`
                  <button
                    class="kia-btn qc-btn ${at ? "busy" : ""}"
                    @click=${Le.onClick}
                    @pointerdown=${Le.onPointerDown}
                    @pointermove=${Le.onPointerMove}
                    @pointerup=${Le.onPointerUp}
                    @pointercancel=${Le.onPointerCancel}
                    @contextmenu=${Le.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:alarm-light-outline"
                      style="--mdc-icon-size:21px;color:${at ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${at ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${at ? "Flashing…" : "Flash"}
                    </span>
                  </button>
                ` : $}

            ${Rt ? u`
                  <button
                    class="kia-btn qc-btn ${rt ? "busy" : ""}"
                    @click=${Re.onClick}
                    @pointerdown=${Re.onPointerDown}
                    @pointermove=${Re.onPointerMove}
                    @pointerup=${Re.onPointerUp}
                    @pointercancel=${Re.onPointerCancel}
                    @contextmenu=${Re.onContextMenu}
                  >
                    <ha-icon
                      icon="mdi:bullhorn-outline"
                      style="--mdc-icon-size:21px;color:${rt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="qc-lbl" style="color:${rt ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${rt ? "Sending…" : "Horn"}
                    </span>
                  </button>
                ` : $}

            <button
              class="kia-btn qc-btn ${st ? "busy" : V ? "active-sky" : ""}"
              @click=${De.onClick}
              @pointerdown=${De.onPointerDown}
              @pointermove=${De.onPointerMove}
              @pointerup=${De.onPointerUp}
              @pointercancel=${De.onPointerCancel}
              @contextmenu=${De.onContextMenu}
            >
              <ha-icon
                icon="mdi:car-defrost-front"
                style="--mdc-icon-size:21px;color:${V || st ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span
                class="qc-lbl"
                style="color:${V || st ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              >
                ${st ? z : "Defrost"}
              </span>
            </button>
          </div>
        <!-- 2x2 Atelier Bento Grid (Option A: 1-Tap full card -> Studio; Tap icon box -> Quick Action) -->
        <div class="bento-grid area-bentos">
            <!-- 1. Charging Bento (Top-Left) -->
            <div class="bento-card ${f ? N ? "cool" : "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Charging Studio"
                @click=${() => {
    g(a, "light"), Y("charging", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${f ? "Stop charging" : "Start charging"}
                    title=${f ? "Tap to stop charging" : "Tap to start charging"}
                    style="background:${f ? N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}"
                    @click=${(m) => {
    m.stopPropagation(), ki();
  }}
                  >
                    <ha-icon
                      icon="mdi:ev-station"
                      style="--mdc-icon-size:19px;color:${f ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${e.oneShot100 ? "amber" : f ? N ? "sky" : "emerald" : T ? "sky" : ""}">
                    ${e.oneShot100 ? "100% 1×" : f ? N ? "DC FAST" : "AC L2" : T ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub" style="color:${f ? N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)" : ""}">
                    ${yi}
                  </div>
                </div>
              </div>

              <div
                class="bento-pill-track"
                style="border-color:${N ? "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)" : "color-mix(in srgb,var(--kia-accent-emerald) 24%,transparent)"}"
              >
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${(m) => {
    m.stopPropagation(), zt(-10);
  }}
                >
                  <ha-icon
                    icon="mdi:minus"
                    style="--mdc-icon-size:17px;color:${N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  style="font-size:12px;color:${N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  @click=${(m) => {
    m.stopPropagation(), g(a, "light"), Y("charging", a);
  }}
                >
                  ${N ? "DC" : "AC"} ${h}%
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase charge limit"
                  @click=${(m) => {
    m.stopPropagation(), zt(10);
  }}
                >
                  <ha-icon
                    icon="mdi:plus"
                    style="--mdc-icon-size:17px;color:${N ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                </button>
              </div>
            </div>

            <!-- 2. Climate Bento (Top-Right — 1-Tap full card -> Climate Studio; Tap icon box -> Start/Stop) -->
            <div class="bento-card ${_ ? P ? "warm" : "cool" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Climate Studio"
                @click=${() => {
    g(a, "light"), Y("climate", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${_ ? "Stop climate" : "Start climate"}
                    title=${_ ? "Tap to stop climate" : "Tap to start climate"}
                    style="background:${_ ? P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : ""}"
                    @click=${(m) => {
    m.stopPropagation(), fi();
  }}
                  >
                    <ha-icon
                      icon=${_ ? P ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${_ ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${_ ? P ? "orange" : "sky" : ""}">
                    ${_ ? P ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div
                    class="bento-sub"
                    style="color:${_ ? P ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : it > 0 ? "var(--kia-accent-orange)" : ""}"
                  >
                    ${_i}
                  </div>
                </div>
              </div>

              <div class="bento-pill-track">
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${(m) => {
    m.stopPropagation(), g(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-val"
                  @click=${(m) => {
    m.stopPropagation(), g(a, "light"), Y("climate", a);
  }}
                >
                  ${E}${e.tempUnit}
                </button>
                <button
                  type="button"
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${(m) => {
    m.stopPropagation(), g(a, "light"), e.callCockpit("step_target_temp", { delta: 1 });
  }}
                >
                  <ha-icon icon="mdi:plus" style="--mdc-icon-size:17px"></ha-icon>
                </button>
              </div>
            </div>

            <!-- 3. Last Charge / Session Bento (Bottom-Left) -->
            <button
              type="button"
              class="kia-btn bento-card bottom-row ${f ? "live-emerald" : ""}"
              style="align-items:stretch;"
              @click=${() => {
    g(a, "light"), Y("analytics", a);
  }}
            >
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <div
                    class="bento-icon-box"
                    style="background:${f ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-sky) 14%,transparent)"};border:1px solid ${f ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-sky) 30%,transparent)"};"
                  >
                    <ha-icon
                      icon="mdi:chart-timeline-variant"
                      style="--mdc-icon-size:19px;color:${f ? "#ffffff" : "var(--kia-accent-sky)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${f ? "emerald" : ""}">${f ? "LIVE" : "DONE"}</span>
                </div>
                <div>
                  <div class="bento-title">${f ? "Live Session" : "Last Charge"}</div>
                  <div class="bento-sub">
                    <span style="color:var(--kia-accent-emerald);font-weight:700;">${Z.toFixed(1)} kWh</span>
                    ·
                    <span style="color:var(--kia-accent-purple);font-weight:700;">+${Math.round(ke)} ${e.distUnit}</span>
                  </div>
                </div>
              </div>

              <div class="bento-split-pill">
                <div style="display:flex;align-items:baseline;justify-content:center;gap:2px;min-width:0;">
                  <span style="font-size:11.5px;font-weight:800;color:var(--kia-accent-sky);">
                    ${Number.isFinite(J) && J > 0 ? J.toFixed(1) : "—"}
                  </span>
                  ${Number.isFinite(J) && J > 0 ? u`<span style="font-size:8.5px;font-weight:700;color:var(--kia-text-secondary);">${e.distUnit}/kWh</span>` : $}
                </div>
                <div style="width:1px;height:16px;background:var(--kia-border);"></div>
                <div style="text-align:center;font-size:11.5px;font-weight:800;color:var(--kia-accent-amber);">
                  ${e.currency}${Q.toFixed(2)}
                </div>
              </div>
            </button>

            <!-- 4. Departure Bento (Bottom-Right — 1-Tap full card -> Departure; Tap icon box -> Toggle ON/OFF) -->
            <div class="bento-card bottom-row ${B ? "live-emerald" : ""}">
              <button
                type="button"
                class="bento-hit-area"
                aria-label="Open Departure Planner"
                @click=${() => {
    g(a, "light"), Y("departure", a);
  }}
              ></button>
              <div class="bento-top-btn">
                <div class="bento-hdr">
                  <button
                    type="button"
                    class="kia-btn bento-icon-box"
                    aria-label=${B ? "Disable departure planner" : "Enable departure planner"}
                    title=${B ? "Tap to disable departure" : "Tap to enable departure"}
                    style="background:${B ? "var(--kia-accent-emerald)" : "color-mix(in srgb,var(--kia-accent-purple) 14%,transparent)"};border:1px solid ${B ? "color-mix(in srgb,var(--kia-accent-emerald) 60%,transparent)" : "color-mix(in srgb,var(--kia-accent-purple) 30%,transparent)"};"
                    @click=${(m) => {
    m.stopPropagation(), xi();
  }}
                  >
                    <ha-icon
                      icon="mdi:clock-check-outline"
                      style="--mdc-icon-size:19px;color:${B ? "#ffffff" : "var(--kia-accent-purple)"}"
                    ></ha-icon>
                  </button>
                  <span class="kia-badge ${B ? "emerald" : ""}">${B ? "ON" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub" style="color:${B ? "var(--kia-accent-emerald)" : ""}">
                    ${B ? `${ce ? "Weekdays" : "Daily"} · ${ee}${e.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>

              <div class="bento-dep-pill">
                ${B ? u`
                      <span style="display:inline-flex;align-items:center;gap:6px;color:var(--kia-accent-emerald);font-size:11.5px;font-weight:800;">
                        <span style="width:6px;height:6px;border-radius:999px;background:var(--kia-accent-emerald);"></span>
                        ${de}
                      </span>
                    ` : u`<span style="color:var(--kia-text-secondary);font-size:11.5px;font-weight:700;">Not Set</span>`}
                ${ei(13)}
              </div>
            </div>
          </div>

          <!-- Tablet / Desktop 5-Tile Vehicle Vitals & Perimeter Card (1:1 v3.1 vitals.yaml, tap -> Diagnostics) -->
          <button
            type="button"
            class="kia-btn vitals-card area-vitals"
            @click=${() => {
    g(a, "light"), Y("diagnostics", a);
  }}
          >
            <div class="kia-card-hdr" style="margin-bottom:8px;width:100%;">
              <span class="kia-eyebrow">VEHICLE VITALS &amp; PERIMETER</span>
              <span class="kia-badge ${Tt ? "amber" : "emerald"}">
                ${W.length > 0 ? `${W.length} PERIMETER` : Tt ? "CHECK" : "ALL CLEAR"}
              </span>
            </div>
            <div class="vitals-5">
              <div class="v5-tile">
                <div class="v5-cap">ODOMETER</div>
                <div class="v5-val">
                  ${Number.isFinite(Mt) ? u`${Math.round(Mt).toLocaleString()}<span class="v5-unit"> ${e.distUnit}</span>` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">12V AUX</div>
                <div class="v5-val" style="color:${Number.isFinite(oe) && oe < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(oe) ? `${Math.round(oe)}%` : "—"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">PORT</div>
                <div class="v5-val" style="color:${T ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                  ${T ? "Plugged" : "Idle"}
                </div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">SERVICE</div>
                <div class="v5-val">${Number.isFinite(Number(mt)) ? Math.round(Number(mt)).toLocaleString() : mt}</div>
              </div>
              <div class="v5-tile">
                <div class="v5-cap">DTC</div>
                <div class="v5-val" style="color:${Number.isFinite(Me) && Me > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                  ${Number.isFinite(Me) ? String(Me) : "—"}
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
    aspect_ratio: wi,
    entities: [{ entity: `device_tracker.${t}_location` }]
  }}
              fallbackText="Vehicle map unavailable."
            ></kia-ha-card-embed>
          </div>
      </div>
    </div>
  `;
}
const Xi = Ne`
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
      font-weight: 900;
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
      gap: 8px;
      margin-top: 2px;
    }

    .cta-start {
      height: 42px;
      padding: 0 14px;
      border-radius: 12px;
      font-size: 12px;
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
      height: 42px;
      padding: 0 16px;
      border-radius: 12px;
      font-size: 12px;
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
      font-size: 10.5px;
      font-weight: 700;
      color: var(--kia-text-primary);
    }

    .telem-row-left span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .telem-row-val {
      font-size: 10px;
      font-weight: 900;
      flex-shrink: 0;
    }

    /* Charging Studio exact v3.1 controls + Live Charge Estimate progress bar */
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
`, ti = /* @__PURE__ */ new WeakMap();
function Qi(a, e) {
  const t = e.prefix, i = e.hvacOn, r = e.targetTemp, s = e.currentCabinTemp, n = e.outdoorTemp, o = e.pendingAction, l = e.hybridInstalled, v = e.hybridAvailable, p = e.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${t}_preset_save_mode`), d = ti.get(a) || "controls", w = (h) => {
    var U;
    g(a, "light"), ti.set(a, h), (U = a.requestUpdate) == null || U.call(a);
  }, k = [
    { name: "Driver", sel: `select.${t}_seat_driver_with_climate`, live: `sensor.${t}_seat_driver` },
    { name: "Passenger", sel: `select.${t}_seat_passenger_with_climate`, live: `sensor.${t}_seat_passenger` },
    { name: "Rear Left", sel: `select.${t}_seat_left_rear_with_climate`, live: `sensor.${t}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${t}_seat_right_rear_with_climate`, live: `sensor.${t}_seat_right_rear` }
  ], M = `select.${t}_steering_wheel_heat_with_climate`, x = e.str(M, "Off"), A = `switch.${t}_front_defrost_with_climate`, C = `switch.${t}_rear_defrost_with_climate`, f = e.isOn(A), T = e.isOn(C), _ = (h) => h !== "Off" && h !== "", O = k.filter((h) => _(e.str(h.sel, "Off"))).length + (_(x) ? 1 : 0) + (f ? 1 : 0) + (T ? 1 : 0), V = we(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "winter" })
  ), z = we(
    a,
    () => void e.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void e.callCockpit("save_comfort_preset", { preset: "summer" })
  ), E = e.cockpitMeta, y = (h, U) => {
    const c = { ...U, ...h && typeof h == "object" ? h : {} };
    return r === Number(c.t) && e.str(k[0].sel, "Off") === String(c.d) && e.str(k[1].sel, "Off") === String(c.p) && e.str(k[2].sel, "Off") === String(c.lr) && e.str(k[3].sel, "Off") === String(c.rr) && x === String(c.w) && (f ? 1 : 0) === Number(c.fd) && (T ? 1 : 0) === Number(c.rd);
  }, P = y(E.preset_winter, {
    t: e.isFahrenheit ? 74 : 23,
    d: "High Heat",
    p: "Off",
    lr: "Off",
    rr: "Off",
    w: "High",
    fd: 1,
    rd: 1
  }), H = y(E.preset_summer, {
    t: e.isFahrenheit ? 68 : 20,
    d: "High Cool",
    p: "High Cool",
    lr: "Off",
    rr: "Off",
    w: "Off",
    fd: 0,
    rd: 0
  }), R = i ? Number.isFinite(s) ? `HVAC Active · Cabin ${Math.round(s)}${e.tempUnit}` : "HVAC Running" : Number.isFinite(s) ? `Standby · Cabin ${Math.round(s)}${e.tempUnit}` : "Target Setpoint", F = p ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : v ? i ? { cls: "emerald", text: O > 0 ? `ACTIVE · ${O} ARMED` : "CLIMATE ACTIVE" } : O > 0 ? { cls: "orange", text: `${O} ARMED` } : { cls: "sky", text: "HYBRID READY" } : { cls: "amber", text: "HYBRID OFFLINE · RELOAD HA_KIA_HYUNDAI" }, N = [];
  if ((e.has(`switch.${t}_climate`) || e.has(`binary_sensor.${t}_hvac`)) && N.push({
    lbl: "Cabin HVAC",
    val: i ? "ON" : "OFF",
    icon: "mdi:fan",
    col: i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
    active: i
  }), e.has(`binary_sensor.${t}_air_conditioner`)) {
    const h = e.isOn(`binary_sensor.${t}_air_conditioner`);
    N.push({
      lbl: "A/C Comp.",
      val: h ? "ON" : "OFF",
      icon: "mdi:snowflake",
      col: h ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: h
    });
  }
  if (e.has(`binary_sensor.${t}_ev_battery_precondition`)) {
    const h = e.isOn(`binary_sensor.${t}_ev_battery_precondition`);
    N.push({
      lbl: "Battery Precond",
      val: h ? "ON" : "OFF",
      icon: "mdi:battery-heart-variant",
      col: h ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)",
      active: h
    });
  }
  if (e.has(`binary_sensor.${t}_defrost`) || e.has(`binary_sensor.${t}_defroster`)) {
    const h = e.isOn(`binary_sensor.${t}_defrost`) || e.isOn(`binary_sensor.${t}_defroster`);
    N.push({
      lbl: "Front Defrost",
      val: h ? "ON" : "OFF",
      icon: "mdi:car-defrost-front",
      col: h ? "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: h
    });
  }
  if (e.has(`binary_sensor.${t}_back_window_heater`) || e.has(`binary_sensor.${t}_rear_window_heater`)) {
    const h = e.isOn(`binary_sensor.${t}_back_window_heater`) || e.isOn(`binary_sensor.${t}_rear_window_heater`);
    N.push({
      lbl: "Rear Defrost",
      val: h ? "ON" : "OFF",
      icon: "mdi:car-defrost-rear",
      col: h ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: h
    });
  }
  if (e.has(`binary_sensor.${t}_side_mirror_heater`)) {
    const h = e.isOn(`binary_sensor.${t}_side_mirror_heater`);
    N.push({
      lbl: "Side Mirrors",
      val: h ? "ON" : "OFF",
      icon: "mdi:car-side",
      col: h ? "var(--kia-accent-amber)" : "var(--kia-text-muted)",
      active: h
    });
  }
  if (e.has(`binary_sensor.${t}_steering_wheel_heater`) || e.has(`binary_sensor.${t}_steering_wheel_heater_2`)) {
    const h = e.isOn(`binary_sensor.${t}_steering_wheel_heater`) || e.isOn(`binary_sensor.${t}_steering_wheel_heater_2`);
    N.push({
      lbl: "Wheel Heater",
      val: h ? "ON" : "OFF",
      icon: "mdi:steering",
      col: h ? "var(--kia-accent-orange)" : "var(--kia-text-muted)",
      active: h
    });
  }
  const L = k.filter((h) => e.has(h.live));
  if (L.length > 0) {
    const h = L.map((c) => e.str(c.live, "Off")).filter(_), U = h.some((c) => c.includes("Heat"));
    N.push({
      lbl: "Seat Climate",
      val: h.length > 0 ? `${h.length} ON` : "OFF",
      icon: "mdi:car-seat",
      col: h.length > 0 ? U ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-muted)",
      active: h.length > 0
    });
  }
  const D = N.filter((h) => h.active).length;
  return u`
    <div class="kia-studio">
      <!-- 2-Tab Switcher on Phone (hidden on >= 840px tablet where both columns show side-by-side) -->
      <div class="kia-tab-bar cols-2 kia-mobile-tabs studio-span-2" role="tablist" aria-label="Climate sections">
        <button
          type="button"
          class="kia-btn kia-tab-btn ${d === "controls" ? "active" : ""}"
          role="tab"
          aria-selected=${d === "controls"}
          @click=${() => w("controls")}
        >
          Controls
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${d === "telemetry" ? "active" : ""}"
          role="tab"
          aria-selected=${d === "telemetry"}
          @click=${() => w("telemetry")}
        >
          Telemetry
          ${D > 0 ? u`<span class="kia-tab-count">${D}</span>` : $}
        </button>
      </div>

      <!-- Column 1: Cabin Temperature & Seats / Presets Controls -->
      <div class="kia-studio-col kia-tablet-reveal ${d !== "controls" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card temp-bar">
          <div style="min-width:0;line-height:1.2;">
            <div class="kia-eyebrow">CABIN TEMPERATURE</div>
            <div
              style="font-size:11.5px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
            >
              ${R}
            </div>
          </div>
          <button
            class="kia-btn temp-step-circle"
            aria-label="Decrease cabin temperature"
            @click=${() => {
    g(a, "light"), e.callCockpit("step_target_temp", { delta: -1 });
  }}
          >
            <ha-icon icon="mdi:minus" style="--mdc-icon-size:19px"></ha-icon>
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
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:19px"></ha-icon>
          </button>
        </section>

        <!-- Hybrid Cabin Seats & Comfort Presets -->
        ${l ? u`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                  <span class="kia-badge ${F.cls}">${F.text}</span>
                </div>

                <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
                <div class="kia-grid-4" style="gap:7px;">
                  <button
                    class="kia-btn kia-pill-btn ${p || P ? "active-orange" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${V.onClick}
                    @pointerdown=${V.onPointerDown}
                    @pointermove=${V.onPointerMove}
                    @pointerup=${V.onPointerUp}
                    @pointercancel=${V.onPointerCancel}
                    @contextmenu=${V.onContextMenu}
                  >
                    <ha-icon
                      icon=${p ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-orange)"
                    ></ha-icon>
                    Winter
                  </button>

                  <button
                    class="kia-btn kia-pill-btn ${p || H ? "active-sky" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${z.onClick}
                    @pointerdown=${z.onPointerDown}
                    @pointermove=${z.onPointerMove}
                    @pointerup=${z.onPointerUp}
                    @pointercancel=${z.onPointerCancel}
                    @contextmenu=${z.onContextMenu}
                  >
                    <ha-icon
                      icon=${p ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                      style="--mdc-icon-size:14px;color:var(--kia-accent-sky)"
                    ></ha-icon>
                    Summer
                  </button>

                  <button
                    class="kia-btn kia-pill-btn ${p ? "active-amber" : ""}"
                    style="height:38px;font-size:10.5px;padding:0 4px;"
                    @click=${() => {
    g(a, "light"), e.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !p,
      `input_boolean.${t}_preset_save_mode`
    );
  }}
                  >
                    <ha-icon
                      icon=${p ? "mdi:close" : "mdi:content-save-edit-outline"}
                      style="--mdc-icon-size:14px;color:${p ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                    ></ha-icon>
                    ${p ? "Cancel" : "Save"}
                  </button>

                  <button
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
                  ${k.map((h) => {
    const U = e.str(h.sel, "Off"), c = e.str(h.live, "Off"), S = _(c), j = U.includes("Heat"), q = U.includes("Cool"), X = U.startsWith("High") ? 3 : U.startsWith("Medium") ? 2 : U.startsWith("Low") ? 1 : 0, Z = X === 0 ? "OFF" : `${X === 3 ? "HI" : X === 2 ? "MED" : "LO"} ${j ? "HEAT" : "COOL"}`, Q = j ? "var(--kia-accent-orange)" : q ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return u`
                      <div class="seat-box ${j ? "heat" : q ? "cool" : ""}">
                        <button
                          class="kia-btn seat-top-btn"
                          title="Tap to turn ${h.name} off"
                          @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: h.sel, mode: "off" });
    }}
                        >
                          <div>
                            <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:800;">
                              ${S ? u`<span style="width:5.5px;height:5.5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : $}
                              ${h.name}
                            </div>
                            <div class="seat-bars">
                              ${[1, 2, 3].map(
      (ke) => u`<span class="seat-bar" style="background:${ke <= X ? Q : "var(--kia-border)"}"></span>`
    )}
                            </div>
                          </div>
                          <span style="font-size:9.5px;font-weight:900;color:${Q};white-space:nowrap;">${Z}</span>
                        </button>

                        <div class="kia-grid-2" style="gap:6px;">
                          <button
                            class="kia-btn seat-act ${q ? "active-sky" : ""}"
                            @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: h.sel, mode: "cool" });
    }}
                          >
                            <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:14px;color:${q ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Cool
                          </button>
                          <button
                            class="kia-btn seat-act ${j ? "active-orange" : ""}"
                            @click=${() => {
      g(a, "light"), e.callCockpit("cycle_seat_climate", { seat_entity: h.sel, mode: "heat" });
    }}
                          >
                            <ha-icon icon="mdi:fire" style="--mdc-icon-size:14px;color:${j ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"></ha-icon>
                            Heat
                          </button>
                        </div>
                      </div>
                    `;
  })}
                </div>

                <!-- 3-col Aux Comfort Cards -->
                <div class="kia-grid-3" style="gap:8px;">
                  <button
                    class="kia-btn aux-tile ${_(x) ? "active-orange" : ""}"
                    @click=${() => {
    g(a, "light"), e.callCockpit("cycle_steering_heat");
  }}
                  >
                    <ha-icon
                      icon="mdi:steering"
                      style="--mdc-icon-size:18px;color:${_(x) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="aux-lbl">Wheel</span>
                    <span class="aux-st" style="color:${_(x) ? "var(--kia-accent-orange)" : "var(--kia-text-secondary)"}">
                      ${_(x) ? x.toUpperCase() : "OFF"}
                    </span>
                  </button>

                  <button
                    class="kia-btn aux-tile ${f ? "active-sky" : ""}"
                    @click=${() => {
    g(a, "light"), e.hass.callService("switch", f ? "turn_off" : "turn_on", { entity_id: A });
  }}
                  >
                    <ha-icon
                      icon="mdi:car-defrost-front"
                      style="--mdc-icon-size:18px;color:${f ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="aux-lbl">Front</span>
                    <span class="aux-st" style="color:${f ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}">
                      ${f ? "ON" : "OFF"}
                    </span>
                  </button>

                  <button
                    class="kia-btn aux-tile ${T ? "active-amber" : ""}"
                    @click=${() => {
    g(a, "light"), e.hass.callService("switch", T ? "turn_off" : "turn_on", { entity_id: C });
  }}
                  >
                    <ha-icon
                      icon="mdi:car-defrost-rear"
                      style="--mdc-icon-size:18px;color:${T ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                    <span class="aux-lbl">Rear+Mir</span>
                    <span class="aux-st" style="color:${T ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}">
                      ${T ? "ON" : "OFF"}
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
                      icon=${o.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                    ${o.startsWith("Starting Climate") ? o : i ? O > 0 ? `Apply ${r}${e.tempUnit} · ${O} Preset${O === 1 ? "" : "s"}` : `Apply ${r}${e.tempUnit} Climate` : O > 0 ? `Start ${r}${e.tempUnit} · ${O} Preset${O === 1 ? "" : "s"}` : `Start Cabin ${r}${e.tempUnit}`}
                  </button>

                  <button
                    class="kia-btn cta-stop ${i || o.startsWith("Stopping Climate") ? "active" : ""}"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_stop");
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
            ` : u`
              <section class="kia-card">
                <div class="cta-row">
                  <button
                    class="kia-btn cta-start"
                    @click=${() => {
    g(a, "medium"), e.callCockpit("hybrid_climate_start");
  }}
                  >
                    <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:18px"></ha-icon>
                    Start Cabin ${r}${e.tempUnit}
                  </button>
                  <button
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

      <!-- Column 2: Thermal Snapshot + Live Cabin Telemetry -->
      <div class="kia-studio-col kia-tablet-reveal ${d !== "telemetry" ? "kia-tab-panel-hidden" : ""}">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">THERMAL SNAPSHOT</span>
            <span class="kia-badge ${i ? "emerald" : ""}">${i ? "RUNNING" : "STANDBY"}</span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">SETPOINT</div>
              <div class="kia-tile-val" style="font-size:18px;color:var(--kia-accent-orange)">
                ${r}${e.tempUnit}
              </div>
              <div class="kia-tile-sub">Target</div>
            </div>
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">CABIN</div>
              <div class="kia-tile-val" style="font-size:18px;">
                ${Number.isFinite(s) ? `${Math.round(s)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Interior</div>
            </div>
            <div class="kia-tile" style="padding:11px 8px;">
              <div class="kia-tile-cap">OUTSIDE</div>
              <div class="kia-tile-val" style="font-size:18px;color:var(--kia-accent-sky)">
                ${Number.isFinite(n) ? `${Math.round(n)}${e.tempUnit}` : "—"}
              </div>
              <div class="kia-tile-sub">Ambient</div>
            </div>
          </div>
        </section>

        ${N.length > 0 ? u`
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">LIVE CABIN TELEMETRY</span>
                  <span class="kia-badge ${D > 0 ? "emerald" : ""}">
                    ${D > 0 ? `${D} ACTIVE` : "ALL OFF"}
                  </span>
                </div>
                <div class="kia-grid-2" style="gap:9px;">
                  ${N.map(
    (h) => u`
                      <div
                        class="telem-row-cell"
                        style=${h.active ? `border-color:color-mix(in srgb,${h.col} 38%,transparent)` : ""}
                      >
                        <div class="telem-row-left">
                          <ha-icon
                            icon=${h.icon}
                            style="--mdc-icon-size:15px;color:${h.active ? h.col : "var(--kia-text-secondary)"}"
                          ></ha-icon>
                          <span>${h.lbl}</span>
                        </div>
                        <span class="telem-row-val" style="color:${h.col}">${h.val}</span>
                      </div>
                    `
  )}
                </div>
              </section>
            ` : $}
      </div>
    </div>
  `;
}
function Zi(a, e) {
  const t = e.prefix, i = e.charging, r = e.pluggedIn, s = Math.min(100, Math.max(0, Math.round(e.num(`sensor.${t}_ev_battery_level`, 0)))), n = e.num(`sensor.${t}_ev_charging_power`, 0), o = i && n > 25, l = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), v = Math.round(e.num(`number.${t}_dc_charging_limit`, 80)), p = o ? v : l, d = Math.max(20, e.cockpitNum("number", "battery_capacity", 99.8, `input_number.${t}_battery_kwh`)), w = Math.max(0, e.cockpitNum("number", "home_electricity_rate", 0.15, `input_number.${t}_elec_rate`)), k = Math.max(0, e.cockpitNum("number", "dc_fast_rate", 0.48, `input_number.${t}_dc_rate`)), M = s > 0 && s < p ? (p - s) / 100 * d : 0, x = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), A = Math.max(0, Number.isFinite(x) ? x : M), C = e.cockpitNum("sensor", "cost_to_limit", NaN, `sensor.${t}_cost_to_limit`), f = Math.max(0, Number.isFinite(C) ? C : A * (o ? k : w)), T = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), _ = e.num(`sensor.${t}_ev_estimated_current_charge_duration`, 0), O = i && _ > 0 ? Math.round(_) : A > 0.1 ? Math.round(A / (i && n > 1 ? n : T) * 60) : 0, V = O <= 0 ? "At Cap" : O < 60 ? `${O}m` : `${Math.floor(O / 60)}h ${O % 60}m`, z = o ? "var(--kia-accent-sky)" : "var(--kia-accent-emerald)", E = e.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${t}_off_peak_mode`), y = e.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${t}_off_peak_start`), P = e.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${t}_off_peak_end`), H = E !== "Off", R = H ? `${Ee(y, !0)}–${Ee(P, !0)}` : "DISABLED", F = (c, S) => {
    g(a, "light");
    const j = Math.max(50, Math.min(100, S));
    e.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: c,
      action_data: { value: j }
    });
  }, N = [50, 60, 70, 80, 90, 100], L = e.oneShot100, D = L ? e.oneShotSavedLimit : l < 100 ? l : e.oneShotSavedLimit, h = e.capabilities.charge_port, U = e.capabilities.charging_current;
  return u`
    <div class="kia-studio">
      <!-- Column 1: Action Pills + Live Charge Progress / Estimate + 100% Tonight Only -->
      <div class="kia-studio-col">
        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            style="height:42px;border-radius:999px;font-size:12px;"
            @click=${() => {
    const c = i ? `Stop active ${e.liveVehicleName} charging session?` : `Start ${e.liveVehicleName} charging?`;
    window.confirm(c) && (g(a, "medium"), e.callCockpit("safe_action", {
      target_action: i ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${t}_ev_charging`
    }));
  }}
          >
            <ha-icon
              icon=${i ? "mdi:stop-circle-outline" : "mdi:lightning-bolt"}
              style="--mdc-icon-size:17px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"}"
            ></ha-icon>
            ${i ? "Charging On" : "Start Charge"}
          </button>

          <button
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

        <!-- Live Charge Progress & Estimate Card (folds read-only Charge Port badge when !charge_port) -->
        <section class="kia-card">
          <div class="kia-card-hdr" style="margin-bottom:10px;">
            <span class="kia-eyebrow">${i ? o ? "DC FAST PROGRESS" : "AC CHARGE PROGRESS" : "CHARGE ESTIMATE"}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              ${!h && e.chargePortOpen !== null ? u`
                    <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}" style="font-size:9px;">
                      ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                    </span>
                  ` : $}
              <span class="kia-num" style="font-size:11px;font-weight:900;color:var(--kia-text-primary);">
                ${s}% <span style="color:var(--kia-text-muted);font-weight:700;">→</span> ${p}%
              </span>
            </div>
          </div>

          <div class="chg-prog-track">
            <div class="chg-prog-cap" style="width:${p}%"></div>
            <div class="chg-prog-fill" style="width:${s}%;background:${z};"></div>
          </div>

          <div class="kia-grid-3" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">TO CAP</div>
              <div class="kia-tile-val" style="font-size:14px;color:${z};">
                ${A > 0.1 ? `+${A.toFixed(1)} kWh` : "At Cap"}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EST. COST</div>
              <div class="kia-tile-val" style="font-size:14px;color:var(--kia-accent-amber);">
                ${A > 0.1 ? `${e.currency}${f.toFixed(2)}` : `${e.currency}0.00`}
              </div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">${i ? "ETA" : `EST. @ ${T.toFixed(0)}KW`}</div>
              <div class="kia-tile-val" style="font-size:14px;">${V}</div>
            </div>
          </div>
        </section>

        <!-- 100% Tonight Only One-Shot Charge Override -->
        <button
          type="button"
          class="kia-btn kia-card"
          style="width:100%;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;${L ? "background:linear-gradient(155deg,light-dark(#fffbeb,rgba(245,158,11,0.20)) 0%,light-dark(#ffffff,rgba(18,15,10,0.95)) 85%);border:1.5px solid var(--kia-accent-amber);" : ""}"
          @click=${() => {
    g(a, "medium"), e.callCockpit("toggle_one_shot_100");
  }}
        >
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div
              style="width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${L ? "color-mix(in srgb,var(--kia-accent-amber) 18%,transparent)" : "var(--kia-surface-pill-track)"};border:1px solid ${L ? "color-mix(in srgb,var(--kia-accent-amber) 45%,transparent)" : "var(--kia-border-soft)"};"
            >
              <ha-icon
                icon="mdi:battery-charging-100"
                style="--mdc-icon-size:18px;color:${L ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              ></ha-icon>
            </div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:800;color:var(--kia-text-primary);line-height:1.15;">
                100% Tonight Only
              </div>
              <div
                style="font-size:10.5px;font-weight:600;color:${L ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"};margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
              >
                ${L ? `AC bumped to 100% · Auto-resets to ${D}%` : `Road-trip top-off · Auto-resets to ${D}% after charge`}
              </div>
            </div>
          </div>
          <span class="kia-badge ${L ? "amber" : ""}" style="flex-shrink:0;">
            ${L ? "ARMED · CANCEL" : "ONE-SHOT"}
          </span>
        </button>
      </div>

      <!-- Column 2: AC Home Cap + DC Fast Cap + Regional Port/Current/TOU -->
      <div class="kia-studio-col">
        <!-- AC HOME CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-emerald)">AC HOME CAP</span>
            <span class="kia-badge emerald">${l}%</span>
          </div>
          <div class="cap-grid-6">
            ${N.map(
    (c) => u`
                <button
                  class="kia-btn cap-btn ${l === c ? "active-emerald" : ""}"
                  @click=${() => F(`number.${t}_ac_charging_limit`, c)}
                >
                  ${c}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- DC FAST CAP -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow" style="color:var(--kia-accent-sky)">DC FAST CAP</span>
            <span class="kia-badge sky">${v}%</span>
          </div>
          <div class="cap-grid-6">
            ${N.map(
    (c) => u`
                <button
                  class="kia-btn cap-btn ${v === c ? "active-sky" : ""}"
                  @click=${() => F(`number.${t}_dc_charging_limit`, c)}
                >
                  ${c}%
                </button>
              `
  )}
          </div>
        </section>

        <!-- CHARGE PORT & AC CURRENT (only shown when region supports controls; non-controllable port status is folded above) -->
        ${h || U ? u`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">
                    ${h && U ? "CHARGE PORT & AC CURRENT" : h ? "CHARGE PORT DOOR" : "AC CHARGING CURRENT"}
                  </span>
                  ${e.pendingAction.includes("Port") ? u`<span class="kia-badge sky">${e.pendingAction.toUpperCase()}</span>` : e.chargePortOpen !== null ? u`
                          <span class="kia-badge ${e.chargePortOpen ? "amber" : "emerald"}">
                            ${e.chargePortOpen ? "PORT OPEN" : "PORT CLOSED"}
                          </span>
                        ` : $}
                </div>
                ${h ? u`
                      <div class="kia-grid-2" style="gap:7px;">
                        <button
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
                    ` : $}
                ${U ? u`
                      <div class="kia-grid-3" style="gap:7px;">
                        ${[
    { val: "60%", lbl: "Min 60%", cls: "active-amber" },
    { val: "90%", lbl: "Reduced 90%", cls: "active-sky" },
    { val: "100%", lbl: "Max 100%", cls: "active-emerald" }
  ].map(
    (c) => u`
                            <button
                              class="kia-btn kia-pill-btn ${e.liveChargingCurrent === c.val ? c.cls : ""}"
                              style="height:38px;font-size:11px;padding:0 4px;"
                              @click=${() => {
      g(a, "light"), e.callCockpit("set_charge_current", { level: c.val });
    }}
                            >
                              ${c.lbl}
                            </button>
                          `
  )}
                      </div>
                    ` : $}
              </section>
            ` : $}

        <!-- OFF-PEAK TOU SCHEDULE (region-gated) -->
        ${e.capabilities.off_peak ? u`
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">OFF-PEAK TOU SCHEDULE</span>
                  <span class="kia-badge ${H ? "emerald" : ""}">${R}</span>
                </div>

                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { val: "Off", cls: "active-sky" },
    { val: "Off-Peak Only", cls: "active-emerald" },
    { val: "Prefer Off-Peak", cls: "active-emerald" }
  ].map(
    (c) => u`
                      <button
                        class="kia-btn kia-pill-btn ${E === c.val ? c.cls : ""}"
                        style="height:36px;font-size:10.5px;padding:0 4px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "off_peak_charging_mode", c.val, `input_select.${t}_off_peak_mode`);
    }}
                      >
                        ${c.val}
                      </button>
                    `
  )}
                </div>

                <div class="kia-grid-2" style="gap:7px;">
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
                        ${Ee(y)}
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
                        ${Ee(P)}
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
                  ${E === "Off" ? "Disable Off-Peak Schedule on Vehicle" : `Apply ${E} to Vehicle`}
                </button>
              </section>
            ` : $}
      </div>
    </div>
  `;
}
const Ji = Ne`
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
      font-size: 9px;
      font-weight: 800;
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
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--kia-text-muted);
      text-transform: uppercase;
    }

    .cfg-field input,
    .cfg-field select {
      font: inherit;
      font-size: 12.5px;
      font-weight: 700;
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
      font-weight: 700;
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
      font-weight: 700;
      color: var(--kia-text-secondary);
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
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .dep-chip.active {
      background: color-mix(in srgb, var(--kia-accent-purple) 20%, transparent);
      border-color: color-mix(in srgb, var(--kia-accent-purple) 55%, transparent);
      color: var(--kia-accent-purple);
    }

    .dep-timeline {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .dep-step {
      background: var(--kia-inset-alt);
      border: 1px solid var(--kia-border-soft);
      border-radius: 13px;
      padding: 11px 6px;
      text-align: center;
      font-variant-numeric: tabular-nums;
      min-width: 0;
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
function ea(a, e) {
  e && a.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: e },
      bubbles: !0,
      composed: !0
    })
  );
}
const ii = /* @__PURE__ */ new WeakMap(), ai = /* @__PURE__ */ new WeakMap();
function ta(a, e) {
  const t = e.prefix, i = e.locked, r = e.num(`sensor.${t}_ev_battery_level`), s = e.num(`sensor.${t}_ev_range`), n = Number.isFinite(r) && r > 0, o = Number.isFinite(s) && s >= 0, l = e.charging && e.num(`sensor.${t}_ev_charging_power`, 0) > 25, v = Math.round(e.num(l ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), p = n && o ? Math.max(Math.round(s), Math.round(s * (100 / r))) : NaN, d = Number.isFinite(p) ? Math.round(p * (v / 100)) : NaN, w = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), k = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), M = e.num(`sensor.${t}_odometer`), x = e.num(`sensor.${t}_car_battery_level`), A = e.num(`sensor.${t}_12v_battery_voltage_est`), C = e.num(`sensor.${t}_dtc_count`), f = e.num(`sensor.${t}_ev_state_of_health_battery`), T = e.str(`sensor.${t}_next_service`, ""), _ = Number(T), O = T ? Number.isFinite(_) ? `${Math.round(_).toLocaleString()} ${e.distUnit}` : T : "—", V = gi(e.str(`sensor.${t}_last_updated_at`)), z = Number.isFinite(C) && C > 0 || Number.isFinite(x) && x < 65, E = Number.isFinite(x) ? x < 65 ? "Check" : Number.isFinite(A) ? `${A.toFixed(1)}V` : "Nominal" : "Offline", y = [
    { l: "Front Left", e: `binary_sensor.${t}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${t}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${t}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${t}_back_right_door` }
  ].map((b) => ({ l: b.l, open: e.isOn(b.e) })), P = [
    { l: "Frunk", e: `binary_sensor.${t}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${t}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${t}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((b) => e.has(b.e)).map((b) => ({ l: b.l, open: e.isOn(b.e), ic: b.ic })), H = e.tpmsTires, R = e.windows, F = [
    { key: "fl", code: "FL", name: "Front Left", val: R.fl },
    { key: "fr", code: "FR", name: "Front Right", val: R.fr },
    { key: "rl", code: "RL", name: "Rear Left", val: R.rl },
    { key: "rr", code: "RR", name: "Rear Right", val: R.rr }
  ], N = ii.get(a) || "fl", L = F.find((b) => b.key === N) || F[0], D = F.filter((b) => b.val === 1).length, h = F.filter((b) => b.val === 2).length, U = D === 0 && h === 0, c = D === 4, S = h === 4, j = /^(Closing|Opening|Venting)\b/.test(e.pendingAction) ? e.pendingAction : "", q = j ? j.toUpperCase() : U ? "ALL CLOSED" : c ? "ALL 4 OPEN" : S ? "ALL 4 VENTED" : `${D + h} ${D > 0 ? "OPEN" : "VENTED"}`, X = j ? "sky" : U ? "emerald" : D > 0 ? "danger" : "amber", Z = y.filter((b) => b.open).length + P.filter((b) => b.open).length, Q = H.filter((b) => b.low).length, ke = Z + Q + D + h, J = Number.isFinite(C) && C > 0 ? "danger" : "", B = e.health12v, ce = B.status.toLowerCase(), le = ce.includes("attention") || ce.includes("low") || ce.includes("watch") || B.soc !== null && B.soc < B.low_threshold ? "danger" : ce.includes("elevated") ? "amber" : "", de = Z > 0 || D > 0 ? "danger" : h > 0 || Q > 0 ? "amber" : "", ee = ai.get(a) || "overview", ge = (b) => {
    var se;
    g(a, "light"), ai.set(a, b), (se = a.requestUpdate) == null || se.call(a);
  }, he = (b) => `color:${b};background:color-mix(in srgb,${b} 13%,transparent);border:1px solid color-mix(in srgb,${b} 34%,transparent);`, te = (b, se, pe) => {
    pe && !window.confirm(pe) || (g(a, "medium"), e.callCockpit("set_windows_action", { scope: b, mode: se }));
  };
  return u`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Alert-Aware Switcher -->
      <div class="kia-tab-bar studio-span-2" role="tablist" aria-label="Diagnostics sections">
        <button
          type="button"
          class="kia-btn kia-tab-btn ${ee === "overview" ? "active" : ""}"
          role="tab"
          aria-selected=${ee === "overview"}
          @click=${() => ge("overview")}
        >
          Overview
          ${J ? u`<span class="kia-tab-dot ${J}"></span>` : $}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${ee === "iccu" ? "active" : ""}"
          role="tab"
          aria-selected=${ee === "iccu"}
          @click=${() => ge("iccu")}
        >
          12V &amp; ICCU
          ${le ? u`<span class="kia-tab-dot ${le}"></span>` : $}
        </button>
        <button
          type="button"
          class="kia-btn kia-tab-btn ${ee === "perimeter" ? "active" : ""}"
          role="tab"
          aria-selected=${ee === "perimeter"}
          @click=${() => ge("perimeter")}
        >
          Perimeter &amp; Tires
          ${de ? u`<span class="kia-tab-dot ${de}"></span>` : $}
        </button>
      </div>

      ${ee === "overview" ? u`
            <!-- Tab 1 Col 1: Lock/Unlock + Range & Limit Projections -->
            <div class="kia-studio-col">
              <div class="kia-grid-2">
                <button
                  class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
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
                  class="kia-btn kia-pill-btn ${i ? "" : "active-amber"}"
                  style="height:44px;border-radius:999px;font-size:12px;"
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

              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">RANGE &amp; LIMIT PROJECTIONS</span>
                  <span class="kia-badge emerald">CAP ${v}%</span>
                </div>
                <div class="kia-grid-2" style="gap:10px;">
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">TARGET (${v}%)</div>
                    <div class="kia-tile-val" style="font-size:21px;color:var(--kia-accent-emerald)">
                      ${Number.isFinite(d) ? d : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                  <div class="kia-tile" style="padding:13px 10px;">
                    <div class="kia-tile-cap">FULL CAPACITY</div>
                    <div class="kia-tile-val" style="font-size:21px;">
                      ${Number.isFinite(p) ? p : "—"}
                      <span style="font-size:11.5px;font-weight:600;color:var(--kia-text-muted)">${e.distUnit}</span>
                    </div>
                  </div>
                </div>
                ${w > 0 ? u`
                      <div class="session-ftr">
                        <span>Needed to ${v}% Cap</span>
                        <span style="color:var(--kia-text-primary)">
                          +${w.toFixed(1)} kWh · ${e.currency}${k.toFixed(2)}
                        </span>
                      </div>
                    ` : $}
              </section>
            </div>

            <!-- Tab 1 Col 2: Vehicle Vitals (Balanced 3x2) -->
            <div class="kia-studio-col">
              <section class="kia-card">
                <div class="kia-card-hdr">
                  <span class="kia-eyebrow">VEHICLE VITALS</span>
                  <span class="kia-badge ${z ? "amber" : "emerald"}">${z ? "CHECK" : "ALL CLEAR"}</span>
                </div>
                <div class="kia-grid-3" style="gap:9px;">
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">ODOMETER</div>
                    <div class="kia-tile-val">
                      ${Number.isFinite(M) ? `${Math.round(M).toLocaleString()} ${e.distUnit}` : "—"}
                    </div>
                    <div class="kia-tile-sub">Cumulative</div>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">12V AUX</div>
                    <div
                      class="kia-tile-val"
                      style="color:${Number.isFinite(x) ? x < 55 ? "var(--kia-accent-danger)" : x < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(x) ? `${Math.round(x)}%` : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${he(
    Number.isFinite(x) ? x < 55 ? "var(--kia-accent-danger)" : x < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${E}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">${Number.isFinite(f) ? "PACK SOH" : "CHARGE PORT"}</div>
                    <div class="kia-tile-val" style="color:${Number.isFinite(f) || e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)"}">
                      ${Number.isFinite(f) ? `${Math.round(f)}%` : e.pluggedIn ? "Plugged" : "Unplugged"}
                    </div>
                    ${Number.isFinite(f) ? u`<div class="kia-tile-sub">Battery Health</div>` : u`
                          <span
                            class="vital-pill"
                            style=${he(e.pluggedIn ? "var(--kia-accent-sky)" : "var(--kia-text-muted)")}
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
                      style="color:${Number.isFinite(C) ? C > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}"
                    >
                      ${Number.isFinite(C) ? String(C) : "—"}
                    </div>
                    <span
                      class="vital-pill"
                      style=${he(
    Number.isFinite(C) ? C > 0 ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)" : "var(--kia-text-muted)"
  )}
                    >
                      ${Number.isFinite(C) ? C > 0 ? "FAULT" : "CLEAR" : "N/A"}
                    </span>
                  </div>
                  <div class="kia-tile" style="padding:11px 7px;">
                    <div class="kia-tile-cap">SYNC</div>
                    <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${V}</div>
                    <div class="kia-tile-sub">Telemetry</div>
                  </div>
                </div>
              </section>
            </div>
          ` : ee === "iccu" ? ia(e) : u`
              <!-- Tab 3 Col 1: Doors & Body Closures -->
              <div class="kia-studio-col">
                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">DOORS &amp; CLOSURES</span>
                    <span class="kia-badge ${Z > 0 ? "danger" : "emerald"}">
                      ${Z > 0 ? `${Z} OPEN` : "ALL SECURED"}
                    </span>
                  </div>

                  <div class="kia-grid-2" style="gap:8px;">
                    ${y.map(
    (b) => u`
                        <div class="perim-cell ${b.open ? "alert" : ""}">
                          <span style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;">
                            <ha-icon
                              icon="mdi:car-door"
                              style="--mdc-icon-size:15px;color:${b.open ? "var(--kia-accent-danger)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${b.l}
                          </span>
                          <span style="font-size:10px;font-weight:900;color:${b.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                            ${b.open ? "OPEN" : "OK"}
                          </span>
                        </div>
                      `
  )}
                  </div>

                  ${P.length > 0 ? u`
                        <div style="display:grid;grid-template-columns:repeat(${P.length},minmax(0,1fr));gap:8px;margin-top:8px;">
                          ${P.map(
    (b) => u`
                              <div class="perim-cell ${b.open ? "alert" : ""}">
                                <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;">
                                  <ha-icon icon=${b.ic} style="--mdc-icon-size:14px"></ha-icon>
                                  ${b.l}
                                </span>
                                <span style="font-size:9.5px;font-weight:900;color:${b.open ? "var(--kia-accent-danger)" : "var(--kia-accent-emerald)"}">
                                  ${b.open ? "OPEN" : "OK"}
                                </span>
                              </div>
                            `
  )}
                        </div>
                      ` : $}
                </section>
              </div>

              <!-- Tab 3 Col 2: Windows (Interactive or Read-Only) + TPMS Pressures -->
              <div class="kia-studio-col">
                ${e.capabilities.windows ? u`
                      <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                        <div class="kia-card-hdr" style="margin-bottom:0;">
                          <span class="kia-eyebrow">WINDOWS CONTROL</span>
                          <span class="kia-badge ${X}">${q}</span>
                        </div>

                        <div class="kia-grid-3" style="gap:7px;">
                          <button
                            class="kia-btn kia-pill-btn ${U ? "active-emerald" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => te("all", "0")}
                          >
                            Close All
                          </button>
                          <button
                            class="kia-btn kia-pill-btn ${S ? "active-amber" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => te("all", "2")}
                          >
                            Vent All
                          </button>
                          <button
                            class="kia-btn kia-pill-btn ${c ? "active-danger" : ""}"
                            style="height:36px;font-size:11px;"
                            @click=${() => te("all", "1", `Open all 4 ${e.liveVehicleName} windows?`)}
                          >
                            Open All
                          </button>
                        </div>

                        <div class="kia-grid-4" style="gap:7px;">
                          ${F.map((b) => {
    const se = b.val === 1 ? "OPEN" : b.val === 2 ? "VENT" : "CLOSED", pe = b.val === 1 ? "var(--kia-accent-danger)" : b.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)";
    return u`
                              <button
                                type="button"
                                class="kia-btn win-tile ${N === b.key ? "selected" : ""}"
                                @click=${() => {
      var fe;
      g(a, "selection"), ii.set(a, b.key), (fe = a.requestUpdate) == null || fe.call(a);
    }}
                              >
                                <span class="win-tile-code">${b.code}</span>
                                <span class="win-tile-state" style="color:${pe};">${se}</span>
                              </button>
                            `;
  })}
                        </div>

                        <div class="win-drawer">
                          <span style="font-size:11.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;">
                            ${L.name}
                          </span>
                          <div class="win-drawer-btns">
                            <button
                              class="kia-btn kia-pill-btn ${L.val === 0 ? "active-emerald" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => te(L.key, "0")}
                            >
                              Close
                            </button>
                            <button
                              class="kia-btn kia-pill-btn ${L.val === 2 ? "active-amber" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => te(L.key, "2")}
                            >
                              Vent
                            </button>
                            <button
                              class="kia-btn kia-pill-btn ${L.val === 1 ? "active-danger" : ""}"
                              style="height:30px;font-size:10.5px;border-radius:8px;padding:0 6px;"
                              @click=${() => te(L.key, "1")}
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      </section>
                    ` : $}

                <section class="kia-card">
                  <div class="kia-card-hdr">
                    <span class="kia-eyebrow">${e.capabilities.windows ? "TIRE PRESSURE (TPMS)" : "WINDOWS & TPMS"}</span>
                    <span class="kia-badge ${ke > Z ? D > 0 ? "danger" : "amber" : "emerald"}">
                      ${Q > 0 ? `${Q} LOW TIRE` : D + h > 0 ? `${D + h} WINDOW` : "NOMINAL"}
                    </span>
                  </div>

                  ${e.capabilities.windows ? $ : u`
                        <div class="kia-grid-4" style="gap:7px;margin-bottom:8px;">
                          ${F.map((b) => {
    const se = b.val === 1 ? "OPEN" : b.val === 2 ? "VENT" : "CLOSED", pe = b.val === 1 ? "var(--kia-accent-danger)" : b.val === 2 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", fe = b.val === 1 || b.val === 2;
    return u`
                              <div
                                class="tpms-cell"
                                style="flex-direction:column;gap:3px;padding:10px 4px;${fe ? `border-color:color-mix(in srgb,${pe} 44%,transparent);` : ""}"
                              >
                                <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:800;">
                                  <ha-icon
                                    icon="mdi:window-closed-variant"
                                    style="--mdc-icon-size:13px;color:${fe ? pe : "var(--kia-text-secondary)"}"
                                  ></ha-icon>
                                  ${b.code}
                                </span>
                                <span style="font-size:9.5px;font-weight:900;color:${pe};">${se}</span>
                              </div>
                            `;
  })}
                        </div>
                      `}

                  <div style="display:grid;grid-template-columns:repeat(${Math.max(1, H.length)},minmax(0,1fr));gap:7px;">
                    ${H.map(
    (b) => u`
                        <div class="tpms-cell kia-num ${b.low ? "alert" : ""}" style="flex-direction:column;gap:3px;padding:10px 5px;">
                          <span style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:800;">
                            <ha-icon
                              icon="mdi:tire"
                              style="--mdc-icon-size:13px;color:${b.low ? "var(--kia-accent-amber)" : "var(--kia-text-secondary)"}"
                            ></ha-icon>
                            ${b.label}
                          </span>
                          <span style="font-size:10.5px;font-weight:900;color:${b.low ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
                            ${b.pressure !== null ? `${b.pressure} ${b.unit}` : b.low ? "LOW" : "OK"}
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
function ia(a) {
  const e = a.health12v, t = e.status.toLowerCase(), i = t.includes("attention") || t.includes("low") || t.includes("watch") ? "danger" : t.includes("elevated") ? "amber" : "emerald", r = e.soc === null ? "var(--kia-text-muted)" : e.soc < e.low_threshold ? "var(--kia-accent-danger)" : e.soc < e.low_threshold + 10 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", s = e.topups_today >= 3 ? "var(--kia-accent-amber)" : e.topups_today >= 1 ? "var(--kia-accent-sky)" : "var(--kia-text-primary)", n = e.topups_7d >= 14 ? "var(--kia-accent-danger)" : e.topups_7d >= 8 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)", o = e.history.filter((y) => Number.isFinite(y[1]) && y[1] > 0), l = o.length >= 2 ? o : e.soc !== null ? [
    [0, e.soc],
    [1, e.soc]
  ] : [], v = l.map((y) => y[1]), p = v.length ? Math.min(...v) : e.low_threshold, d = Math.max(0, Math.min(40, e.low_threshold - 10, p - 5)), w = 100, k = Math.max(10, w - d), M = (y) => Number((86 - (Math.max(d, Math.min(w, y)) - d) / k * 74).toFixed(1)), x = M(e.low_threshold);
  let A = "", C = "", f = 274, T = M(e.soc ?? 80);
  if (l.length >= 2) {
    const y = l[0][0], P = l[l.length - 1][0], H = P > y ? P - y : l.length - 1, R = l.map((F, N) => {
      const L = P > y ? (F[0] - y) / H : N / (l.length - 1), D = Number((6 + L * 268).toFixed(1)), h = M(F[1]);
      return [D, h];
    });
    A = R.map((F, N) => `${N === 0 ? "M" : "L"} ${F[0]} ${F[1]}`).join(" "), C = `${A} L ${R[R.length - 1][0]} 90 L ${R[0][0]} 90 Z`, f = R[R.length - 1][0], T = R[R.length - 1][1];
  }
  const _ = e.daily_counts.slice(-7), O = [...Array(Math.max(0, 7 - _.length)).fill(0), ..._], V = Math.max(4, ...O), z = ["D-6", "D-5", "D-4", "D-3", "D-2", "Yest", "Today"], E = e.last_topup ? gi(e.last_topup) : "None logged";
  return u`
    <!-- Tab 2 Col 1: 12V & ICCU Health KPIs + Taller 96px 7-Day SVG Sparkline -->
    <div class="kia-studio-col">
      <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">12V &amp; ICCU HEALTH</span>
          <span class="kia-badge ${i}">${e.status.toUpperCase()}</span>
        </div>

        <div class="kia-grid-3" style="gap:8px;">
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">12V SOC</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${r}">
              ${e.soc !== null ? `${e.soc}%` : "—"}
            </div>
            <div class="kia-tile-sub">Warn &lt; ${e.low_threshold}%</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">TOP-UPS TODAY</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${s}">${e.topups_today}×</div>
            <div class="kia-tile-sub">Parked HV</div>
          </div>
          <div class="kia-tile" style="padding:11px 7px;">
            <div class="kia-tile-cap">7-DAY CYCLES</div>
            <div class="kia-tile-val kia-num" style="font-size:17px;color:${n}">${e.topups_7d}×</div>
            <div class="kia-tile-sub">ICCU Load</div>
          </div>
        </div>

        <div class="iccu-chart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:9.5px;font-weight:800;letter-spacing:0.06em;color:var(--kia-text-muted);text-transform:uppercase;">
              12V SOC TREND (7D)
            </span>
            <span class="kia-num" style="font-size:10px;font-weight:700;color:var(--kia-text-secondary);">
              ${o.length >= 2 ? `${o.length} samples` : "Tracking live"}
            </span>
          </div>
          ${l.length >= 2 ? G`
                <svg viewBox="0 0 280 96" style="width:100%;height:96px;display:block;overflow:visible;">
                  <defs>
                    <linearGradient id="kia-12v-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.34" />
                      <stop offset="100%" stop-color="var(--kia-accent-emerald)" stop-opacity="0.02" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="6"
                    y1=${x}
                    x2="274"
                    y2=${x}
                    stroke="var(--kia-accent-amber)"
                    stroke-width="1.2"
                    stroke-dasharray="4 3"
                    opacity="0.78"
                  />
                  <text
                    x="274"
                    y=${Math.max(12, x - 4)}
                    text-anchor="end"
                    fill="var(--kia-accent-amber)"
                    font-size="8.5"
                    font-weight="800"
                  >
                    Alert ${e.low_threshold}%
                  </text>
                  <path d=${C} fill="url(#kia-12v-grad)" />
                  <path
                    d=${A}
                    fill="none"
                    stroke=${r}
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx=${f} cy=${T} r="4" fill=${r} />
                </svg>
              ` : u`
                <div style="font-size:11px;font-weight:600;color:var(--kia-text-muted);text-align:center;padding:24px 0;">
                  Waiting for 12V telemetry samples…
                </div>
              `}
        </div>
      </section>
    </div>

    <!-- Tab 2 Col 2: 7-Day Parked HV Top-Up Cycles + ICCU Threshold Guide -->
    <div class="kia-studio-col">
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">PARKED HV TOP-UP CYCLES (7D)</span>
          <span style="font-size:10px;font-weight:700;color:var(--kia-text-secondary);">Last: ${E}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:86px;padding-top:4px;">
          ${O.map((y, P) => {
    const H = y > 0 ? Math.max(18, Math.round(y / V * 100)) : 8, R = y >= 4 ? "var(--kia-accent-danger)" : y >= 2 ? "var(--kia-accent-amber)" : y > 0 ? "var(--kia-accent-sky)" : "var(--kia-border-soft)";
    return u`
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;">
                <span class="kia-num" style="font-size:9px;font-weight:800;color:${y > 0 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${y}
                </span>
                <div style="width:100%;height:52px;display:flex;align-items:flex-end;justify-content:center;">
                  <div
                    style="width:70%;max-width:22px;height:${H}%;border-radius:6px 6px 3px 3px;background:${R};transition:height 0.25s ease;"
                  ></div>
                </div>
                <span style="font-size:9px;font-weight:700;color:${P === 6 ? "var(--kia-text-primary)" : "var(--kia-text-muted)"};">
                  ${z[P]}
                </span>
              </div>
            `;
  })}
        </div>
      </section>

      <section class="kia-card" style="display:flex;flex-direction:column;gap:11px;">
        <div class="kia-card-hdr" style="margin-bottom:0;">
          <span class="kia-eyebrow">ICCU THRESHOLD GUIDE</span>
          <span class="kia-badge amber kia-num">ALERT &lt; ${e.low_threshold}%</span>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-emerald);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:800;">Healthy (0–1 parked top-ups/day)</div>
            <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Normal E-GMP standby draw. Aux 12V holds steady above your ${e.low_threshold}% floor.
            </div>
          </div>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-amber);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:800;">Elevated Top-Ups (2–3/day or 8+/wk)</div>
            <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Frequent HV-to-12V maintenance cycles — check active third-party polling or dashcam draw.
            </div>
          </div>
        </div>
        <div class="iccu-guide-row">
          <span class="iccu-guide-dot" style="background:var(--kia-accent-danger);"></span>
          <div>
            <div style="font-size:11.5px;font-weight:800;">Watch 12V (4+/day or below ${e.low_threshold}%)</div>
            <div style="font-size:10.5px;font-weight:600;color:var(--kia-text-secondary);margin-top:2px;line-height:1.35;">
              Repeated deep drops can indicate a weak 12V AGM battery or ICCU charging issue.
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
function aa(a, e) {
  var ge, he, te, b;
  const t = e.prefix, i = e.currency, r = { $: "USD", "€": "EUR", "£": "GBP", C$: "CAD", A$: "AUD" }[i] || i, s = e.str(`device_tracker.${t}_location`).toLowerCase() === "home", n = e.cockpitEntity("sensor", "evse_power", `sensor.${t}_evse_power`), o = e.cockpitEntity("sensor", "evse_status", `sensor.${t}_evse_status`), l = n ? e.num(n, 0) : 0, v = (o ? e.str(o, "") : "").toLowerCase(), p = ["charging", "in_use", "on", "active", "delivering"].includes(v) || l > 0.5, d = e.charging || s && p, w = e.cockpitNum("sensor", "session_energy", 0, `sensor.${t}_session_kwh`), k = e.cockpitNum("sensor", "session_cost", 0, `sensor.${t}_session_cost`), M = e.cockpitNum("sensor", "session_range_added", 0, `sensor.${t}_session_range_added`), x = e.cockpitEntity("sensor", "session_energy", `sensor.${t}_session_kwh`), A = String((x ? (he = (ge = e.raw(x)) == null ? void 0 : ge.attributes) == null ? void 0 : he.source : void 0) || "").toUpperCase(), C = A === "EVSE" || A === "CPH50", f = d && (A === "DCFC" || e.num(`sensor.${t}_ev_charging_power`, 0) > 25), T = d && s && p || !d && C, _ = f || !d && A === "DCFC", O = e.cockpitNum("sensor", "driving_efficiency", 0, `sensor.${t}_efficiency`), V = O > 0.5 ? O : e.distUnit === "km" ? 4.5 : 2.8, z = e.electricityRate > 0 ? e.electricityRate : 0.14, E = e.dcRate > 0 ? e.dcRate : 0.48, y = (e.batteryKwh > 20 ? e.batteryKwh : 99.8) * 0.7, P = 100 / V * z, H = y * z, R = y * E, F = Math.max(0, R - H), N = e.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${t}_energy_to_limit`), L = e.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${t}_cost_to_limit`), D = Math.round(e.num(f ? `number.${t}_dc_charging_limit` : `number.${t}_ac_charging_limit`, 80)), h = f ? e.dcRate : e.electricityRate, U = e.cockpitEntity("sensor", "monthly_energy", `sensor.${t}_monthly_kwh`), c = e.cockpitEntity("sensor", "monthly_cost", `sensor.${t}_monthly_cost`), S = (U ? (te = e.raw(U)) == null ? void 0 : te.attributes : void 0) || {}, j = (c ? (b = e.raw(c)) == null ? void 0 : b.attributes : void 0) || {}, q = Number(S.week_kwh ?? e.num(`input_number.${t}_week_kwh`, 0)), X = e.cockpitNum("sensor", "monthly_energy", 0, `sensor.${t}_monthly_kwh`), Z = Number(S.year_kwh ?? e.num(`input_number.${t}_year_kwh`, 0)), Q = Number(S.month_sessions ?? e.num(`input_number.${t}_month_sessions`, 0)), ke = Number(j.week_cost ?? e.num(`input_number.${t}_week_cost`, 0)), J = e.cockpitNum("sensor", "monthly_cost", 0, `sensor.${t}_monthly_cost`), B = Number(j.year_cost ?? e.num(`input_number.${t}_year_cost`, 0)), ce = X > 0.5 && J > 0 ? J / X : NaN, le = [];
  l > 0.05 && le.push(`${l.toFixed(1)} kW`), v ? le.push(v.replace(/_/g, " ")) : le.push("Ready");
  const de = [];
  n && de.push({ entity: n, name: "Charger" }), e.raw(`sensor.${t}_ev_charging_power`) && de.push({ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" });
  const ee = {
    type: "history-graph",
    title: "",
    hours_to_show: 6,
    entities: de.length > 0 ? de : [{ entity: `sensor.${t}_ev_charging_power`, name: "Vehicle" }]
  };
  return u`
    <div class="kia-studio">
      <!-- Column 1: Live/Last Charge Session + Weekly/Monthly/YTD Ledger -->
      <div class="kia-studio-col">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">${d ? "LIVE CHARGE SESSION" : "LAST CHARGE SESSION"}</span>
            <div style="display:flex;align-items:center;gap:5px;">
              ${T ? u`<span class="kia-badge sky">EVSE</span>` : _ ? u`<span class="kia-badge sky">DCFC</span>` : $}
              <span class="kia-badge ${d ? "emerald" : ""}">${d ? "LIVE" : "COMPLETED"}</span>
            </div>
          </div>

          <div class="kia-grid-4" style="gap:8px;">
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">EFF</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-sky)">
                ${O > 0 ? O.toFixed(1) : "—"}
              </div>
              <div class="kia-tile-sub">${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ENERGY</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-emerald)">
                ${w.toFixed(1)}
              </div>
              <div class="kia-tile-sub">kWh</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">COST</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-amber)">
                ${i}${k.toFixed(2)}
              </div>
              <div class="kia-tile-sub">${r}</div>
            </div>
            <div class="kia-tile" style="padding:10px 6px;">
              <div class="kia-tile-cap">ADDED</div>
              <div class="kia-tile-val" style="font-size:16px;color:var(--kia-accent-purple)">
                +${Math.round(M)}
              </div>
              <div class="kia-tile-sub">${e.distUnit === "km" ? "km" : "miles"}</div>
            </div>
          </div>

          ${e.evseEnabled || n || o ? u`
                <div class="evse-bar">
                  <span style="color:var(--kia-text-secondary);display:inline-flex;align-items:center;gap:6px;">
                    <span
                      style="width:6px;height:6px;border-radius:999px;background:${p ? "var(--kia-accent-emerald)" : "var(--kia-accent-sky)"};"
                    ></span>
                    ${e.evseName}
                  </span>
                  <span style="color:var(--kia-text-primary);">${le.join(" · ")}</span>
                </div>
              ` : $}

          ${N > 0 ? u`
                <div class="session-ftr">
                  <span>
                    To ${D}% ${f ? "DC " : ""}Cap${h > 0 ? ` · ${i}${h.toFixed(f ? 2 : 3)}/kWh` : ""}
                  </span>
                  <span style="color:var(--kia-text-primary);white-space:nowrap;">
                    +${N.toFixed(1)} kWh · ${i}${L.toFixed(2)}
                  </span>
                </div>
              ` : $}
        </section>

        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">ENERGY &amp; COST LEDGER</span>
            <span class="kia-badge emerald">
              ${Q > 0 ? `${Q} SESSION${Q === 1 ? "" : "S"} · MO` : "LEDGER READY"}
            </span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS WEEK</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
                ${q.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
                ${i}${ke.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">THIS MONTH</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">
                ${X.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
                ${i}${J.toFixed(2)}
              </div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">YEAR TO DATE</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-amber)">
                ${Z.toFixed(1)}<span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted)"> kWh</span>
              </div>
              <div class="kia-tile-sub" style="color:var(--kia-text-primary);font-weight:800;">
                ${i}${B.toFixed(2)}
              </div>
            </div>
          </div>
          ${Number.isFinite(ce) ? u`
                <div class="session-ftr">
                  <span>Monthly Blended Rate</span>
                  <span style="color:var(--kia-text-primary);">${i}${ce.toFixed(3)}/kWh</span>
                </div>
              ` : $}
        </section>
      </div>

      <!-- Column 2: Cost & Efficiency Insight Strip + Atelier-Framed 6-Hour Charge Power Graph -->
      <div class="kia-studio-col">
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">COST &amp; EFFICIENCY INSIGHTS</span>
            <span class="kia-badge emerald">SAVE ${i}${F.toFixed(0)} AT HOME</span>
          </div>
          <div class="kia-grid-3" style="gap:9px;">
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">PER 100 ${e.distUnit.toUpperCase()}</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${i}${P.toFixed(2)}</div>
              <div class="kia-tile-sub">@ ${V.toFixed(1)} ${e.distUnit}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">HOME 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${i}${H.toFixed(2)}</div>
              <div class="kia-tile-sub">${i}${z.toFixed(3)}/kWh</div>
            </div>
            <div class="kia-tile" style="padding:11px 7px;">
              <div class="kia-tile-cap">DC FAST 10→80%</div>
              <div class="kia-tile-val" style="color:var(--kia-accent-amber)">${i}${R.toFixed(2)}</div>
              <div class="kia-tile-sub">${i}${E.toFixed(2)}/kWh</div>
            </div>
          </div>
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
            .cardConfig=${ee}
            fallbackText="6-Hour Charge Power graph unavailable."
          ></kia-ha-card-embed>
        </section>
      </div>
    </div>
  `;
}
function ra(a, e) {
  const t = e.prefix, i = e.cockpitOn("switch", "departure_planner", `input_boolean.${t}_departure_enabled`), r = e.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${t}_departure_weekdays`), s = e.cockpitEntity("time", "departure_ready_by", `input_datetime.${t}_ready_by`), n = e.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${t}_ready_by`), o = Ee(n), l = Math.round(e.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${t}_departure_lead`)), v = Math.round(
    e.cockpitNum("number", "departure_target_temp", e.isFahrenheit ? 70 : 21, `input_number.${t}_departure_temp`)
  ), p = Math.round(e.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${t}_departure_buffer`)), d = Math.max(1.4, e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`)), w = Math.min(100, Math.max(0, e.num(`sensor.${t}_ev_battery_level`, 0))), k = Math.round(e.num(`number.${t}_ac_charging_limit`, 80)), M = Math.max(20, e.cockpitNum("number", "battery_capacity", 99.8, `input_number.${t}_battery_kwh`)), x = w > 0 && w < k ? (k - w) / 100 * M : 0, A = e.cockpitNum("sensor", "energy_to_limit", NaN, `sensor.${t}_energy_to_limit`), C = Math.max(0, Number.isFinite(A) ? A : x), f = C > 0.2 ? Math.round(C / d * 60) : 0, T = C > 0.2 ? Ee(nt(n, -(p + f))) : "At Cap", _ = Ee(nt(n, -l));
  return u`
    <div class="kia-studio">
      <!-- Column 1: Hero Toggle + Ready By + 3-Step Departure Timeline -->
      <div class="kia-studio-col">
        <button
          class="kia-btn dep-hero-toggle ${i ? "active" : ""}"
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
              ${i ? "Active · Cabin & charge auto-scheduled" : "Tap to enable scheduled preconditioning & charge finish"}
            </div>
          </div>
          <span class="kia-badge ${i ? "emerald" : ""}">${i ? "ON" : "OFF"}</span>
        </button>

        <section class="kia-card" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="kia-eyebrow">READY BY</span>
            <div style="display:flex;gap:6px;">
              <button
                class="kia-btn dep-chip ${r ? "active" : ""}"
                style="height:28px;padding:0 11px;font-size:10px;"
                @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !0, `input_boolean.${t}_departure_weekdays`);
  }}
              >
                Weekdays
              </button>
              <button
                class="kia-btn dep-chip ${r ? "" : "active-sky"}"
                style="height:28px;padding:0 11px;font-size:10px;${r ? "" : "background:color-mix(in srgb,var(--kia-accent-sky) 18%,transparent);border-color:color-mix(in srgb,var(--kia-accent-sky) 50%,transparent);color:var(--kia-accent-sky);"}"
                @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "departure_weekdays_only", !1, `input_boolean.${t}_departure_weekdays`);
  }}
              >
                Daily
              </button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:56px 1fr 56px;gap:8px;align-items:center;">
            <button
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
    g(a, "light"), e.setEntityValue("time", "departure_ready_by", nt(n, -15), `input_datetime.${t}_ready_by`);
  }}
            >
              -15m
            </button>
            <button
              class="kia-btn kia-num"
              style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);font-size:17px;font-weight:900;color:var(--kia-text-primary);width:100%;"
              @click=${() => {
    g(a, "light"), ea(a, s);
  }}
            >
              ${o}
            </button>
            <button
              class="kia-btn kia-pill-btn"
              style="height:40px;border-radius:999px;font-size:11.5px;"
              @click=${() => {
    g(a, "light"), e.setEntityValue("time", "departure_ready_by", nt(n, 15), `input_datetime.${t}_ready_by`);
  }}
            >
              +15m
            </button>
          </div>

          <div class="kia-grid-3" style="gap:7px;">
            ${[
    { lbl: "6:30 AM", val: "06:30:00" },
    { lbl: "7:30 AM", val: "07:30:00" },
    { lbl: "8:00 AM", val: "08:00:00" }
  ].map(
    (V) => u`
                <button
                  class="kia-btn dep-chip ${n.startsWith(V.val.slice(0, 5)) ? "active" : ""}"
                  @click=${() => {
      g(a, "light"), e.setEntityValue("time", "departure_ready_by", V.val, `input_datetime.${t}_ready_by`);
    }}
                >
                  ${V.lbl}
                </button>
              `
  )}
          </div>
        </section>

        <!-- Crisp 3-Step Departure Timeline Strip (replaces wrapped prose footer) -->
        <section class="kia-card">
          <div class="kia-card-hdr">
            <span class="kia-eyebrow">DEPARTURE TIMELINE</span>
            <span class="kia-badge ${i ? "emerald" : ""}">
              ${i ? r ? "WEEKDAYS · ARMED" : "DAILY · ARMED" : "STANDBY"}
            </span>
          </div>
          <div class="dep-timeline">
            <div class="dep-step">
              <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:17px;color:var(--kia-accent-emerald);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap" style="font-size:8.5px;">EST. CHARGE</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${T}</div>
              <div style="font-size:9.5px;font-weight:700;color:var(--kia-accent-emerald);margin-top:2px;">
                ${C > 0.2 ? `+${C.toFixed(1)} kWh` : "Ready"}
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:fan" style="--mdc-icon-size:17px;color:var(--kia-accent-sky);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap" style="font-size:8.5px;">PRECONDITION</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${_}</div>
              <div style="font-size:9.5px;font-weight:700;color:var(--kia-accent-sky);margin-top:2px;">
                ${v}${e.tempUnit} · -${l}m
              </div>
            </div>
            <div class="dep-step">
              <ha-icon icon="mdi:flag-checkered" style="--mdc-icon-size:17px;color:var(--kia-accent-purple);margin-bottom:4px;"></ha-icon>
              <div class="kia-tile-cap" style="font-size:8.5px;">READY BY</div>
              <div style="font-size:13px;font-weight:900;margin-top:3px;white-space:nowrap;">${o}</div>
              <div style="font-size:9.5px;font-weight:700;color:var(--kia-accent-purple);margin-top:2px;">
                ${r ? "Mon–Fri" : "Every Day"}
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Column 2: Cabin Temp + Climate Lead + Charge Finish Buffer & Home Charger Power -->
      <div class="kia-studio-col">
        <div class="kia-grid-2" style="gap:10px;">
          <section class="kia-card" style="padding:14px 11px;">
            <div class="kia-tile-cap" style="margin-bottom:10px;">CABIN TEMP</div>
            <div style="display:grid;grid-template-columns:34px minmax(0,1fr) 34px;gap:5px;align-items:center;">
              <button
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Decrease departure cabin temperature"
                @click=${() => {
    g(a, "light"), e.callCockpit("step_departure_temp", { delta: -1 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-orange);white-space:nowrap;padding:0 4px;"
              >
                ${v}${e.tempUnit}
              </div>
              <button
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                aria-label="Increase departure cabin temperature"
                @click=${() => {
    g(a, "light"), e.callCockpit("step_departure_temp", { delta: 1 });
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
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, l - 5), `input_number.${t}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:16px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:34px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:13.5px;font-weight:900;color:var(--kia-accent-sky);white-space:nowrap;padding:0 4px;"
              >
                ${l} min
              </div>
              <button
                class="kia-btn kia-step-btn"
                style="width:34px;height:34px;"
                @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, l + 5), `input_number.${t}_departure_lead`);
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
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.max(0, p - 5), `input_number.${t}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:17px"></ha-icon>
              </button>
              <div
                class="kia-num"
                style="height:40px;border-radius:999px;background:var(--kia-surface-pill-track);border:1px solid var(--kia-border-soft);display:grid;place-items:center;font-size:15px;font-weight:900;color:var(--kia-accent-emerald);"
              >
                ${p} min
              </div>
              <button
                class="kia-btn kia-step-btn"
                style="width:40px;height:40px;"
                @click=${() => {
    g(a, "light"), e.setEntityValue("number", "departure_charge_buffer", Math.min(60, p + 5), `input_number.${t}_departure_buffer`);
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
                  class="kia-btn kia-step-btn"
                  @click=${() => {
    g(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((d - 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
  }}
                >
                  <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                </button>
                <span class="kia-step-val" style="font-size:12px;">${d.toFixed(1)} kW</span>
                <button
                  class="kia-btn kia-step-btn"
                  @click=${() => {
    g(a, "light"), e.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((d + 0.4).toFixed(1))), `input_number.${t}_home_charge_kw`);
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
function sa(a, e) {
  const t = e.prefix, i = e.raw(`device_tracker.${t}_location`), r = (i == null ? void 0 : i.attributes) || {}, s = e.geocodedLocation, n = Number(r.latitude), o = Number(r.longitude), l = Number.isFinite(n) && Number.isFinite(o), v = l ? `https://maps.apple.com/?daddr=${n},${o}&dirflg=w` : "", p = l ? `https://www.google.com/maps/dir/?api=1&destination=${n},${o}` : "", d = e.parkedDuration, w = d.toLowerCase() === "driving", k = d ? w ? "DRIVING" : d.toLowerCase() === "just parked" ? "JUST PARKED" : `PARKED · ${d}` : "", x = {
    type: "map",
    theme_mode: e.themeMode === "Dark" ? "dark" : e.themeMode === "Light" ? "light" : "auto",
    default_zoom: 17,
    aspect_ratio: "1:1",
    entities: [{ entity: `device_tracker.${t}_location` }]
  };
  return u`
    <div class="kia-studio">
      <!-- Column 1: Closer 1:1 Interactive Native Home Assistant Map (zoom 17) -->
      <div class="kia-studio-col">
        <kia-ha-card-embed
          style="--kia-embed-radius:20px;"
          .hass=${e.hass}
          .cardConfig=${x}
          fallbackText="Interactive Home Assistant map unavailable."
        ></kia-ha-card-embed>
      </div>

      <!-- Column 2: Parked Status + Quick Find Actions + Navigation + GPS Refresh -->
      <div class="kia-studio-col">
        <section class="kia-card" style="padding:15px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;">
            <div style="min-width:0;text-align:left;">
              <div style="font-size:14.5px;font-weight:800;color:var(--kia-text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${s.primaryTitle}
              </div>
              <div
                style="font-size:11.5px;font-weight:600;color:var(--kia-text-secondary);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
              >
                ${s.subtitle}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
              <span class="kia-badge ${e.locked ? "emerald" : "amber"}">${e.locked ? "SECURED" : "UNLOCKED"}</span>
              ${k ? u`<span class="kia-badge ${w ? "sky" : ""}" style="font-size:9px;">${k}</span>` : $}
            </div>
          </div>
        </section>

        ${e.capabilities.hazard_lights || e.capabilities.horn_lights ? u`
              <div class=${e.capabilities.hazard_lights && e.capabilities.horn_lights ? "kia-grid-2" : ""}>
                ${e.capabilities.hazard_lights ? u`
                      <button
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
                    ` : $}
                ${e.capabilities.horn_lights ? u`
                      <button
                        class="kia-btn kia-pill-btn"
                        style="height:44px;border-radius:999px;width:100%;font-size:12px;"
                        @click=${() => {
    window.confirm(`Sound ${e.liveVehicleName} horn and flash lights?`) && (g(a, "heavy"), e.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${t}_start_hazard_lights_and_horn`
    }));
  }}
                      >
                        <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:18px;color:var(--kia-accent-amber)"></ha-icon>
                        Horn &amp; Lights
                      </button>
                    ` : $}
              </div>
            ` : $}

        ${l ? u`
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
                  href=${p}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ha-icon icon="mdi:google-maps" style="--mdc-icon-size:17px"></ha-icon>
                  Google Maps
                </a>
              </div>
            ` : $}

        <button
          class="kia-btn kia-pill-btn"
          style="height:44px;border-radius:999px;width:100%;font-size:12px;"
          @click=${() => {
    g(a, "medium"), e.callCockpit("refresh_vehicle");
  }}
        >
          <ha-icon icon="mdi:refresh" style="--mdc-icon-size:17px;color:var(--kia-accent-sky)"></ha-icon>
          Refresh GPS
        </button>
      </div>
    </div>
  `;
}
function na(a, e) {
  const t = e.prefix, i = e.liveVehicleName, r = e.heroImage, s = e.themeMode, n = e.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${t}_charge_anim_style`), o = e.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${t}_closure_style`), l = e.cockpitStr("select", "charge_port_side", "Left", `input_select.${t}_port_side`), v = e.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${t}_calibrate_port`), p = e.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${t}_port_x`), d = e.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${t}_port_y`), w = e.currency, k = e.cockpitOn("switch", "alerts", `input_boolean.${t}_notifications`), M = Math.round(e.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${t}_low_12v`)), x = e.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${t}_home_charge_kw`), A = a, C = A._cfgTab || "appearance", f = (c) => {
    var S;
    g(a, "light"), A._cfgTab = c, (S = A.requestUpdate) == null || S.call(A);
  }, T = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ], _ = 731, O = 324, V = p > 5 ? p : 27.6, z = d > 10 ? d : 46, E = V / 100 * _, y = z / 100 * O, P = l.toLowerCase() === "right", H = P ? 12 : -12, R = P ? _ - 74 : 74, F = P ? R - 12 : R + 12, N = P ? `M ${F} 196 C ${F - 18} 256, ${Math.min(_ - 110, E + 52)} ${Math.max(y + 76, 232)}, ${E + 20} ${y + 32} C ${E + 12} ${y + 16}, ${E + 6} ${y + 6}, ${E} ${y}` : `M ${F} 196 C ${F + 18} 256, ${Math.max(110, E - 52)} ${Math.max(y + 76, 232)}, ${E - 20} ${y + 32} C ${E - 12} ${y + 16}, ${E - 6} ${y + 6}, ${E} ${y}`, L = P ? `M ${_ + 8} 242 C ${_ - 64} 256, ${Math.min(_ - 90, E + 72)} 240, ${E + 30} ${y + 34} C ${E + 18} ${y + 18}, ${E + 9} ${y + 6}, ${E} ${y}` : `M -8 242 C 64 256, ${Math.max(90, E - 72)} 240, ${E - 30} ${y + 34} C ${E - 18} ${y + 18}, ${E - 9} ${y + 6}, ${E} ${y}`, D = (c) => G`
    <path d=${c} fill="none" stroke-width="7.2" stroke-linecap="round" stroke="var(--kia-text-muted)" stroke-opacity="0.55" />
    <path d=${c} fill="none" stroke-width="5" stroke-linecap="round" stroke="#0b1220" stroke-opacity="0.72" />
    <path d=${c} fill="none" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke="var(--kia-accent-emerald)" />
    <path d=${c} fill="none" stroke-width="3.6" stroke-linecap="round" class="pv-cm" stroke="var(--kia-accent-emerald)" />
  `, h = s === "Light" ? "ALABASTER" : s === "Dark" ? "MIDNIGHT" : "AUTO · LIVE", U = u`
    <section class="cfg-preview-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
        <span class="kia-eyebrow">LIVE HERO PREVIEW · ${i}</span>
        <span class="kia-badge amber kia-num">
          Port ${V.toFixed(1)}%, ${z.toFixed(1)}% · ${P ? "Right" : "Left"}
        </span>
      </div>
      <div class="cfg-preview-stage">
        <img
          class="cfg-preview-img"
          src=${r}
          alt=${i}
          @error=${(c) => {
    const S = c.target;
    S.src.endsWith(re) || (S.src = re);
  }}
        />
        <svg class="cfg-preview-svg" viewBox="0 0 731 324">
          ${n === "Wallbox" ? G`
                <rect x=${R - 28} y="274" width="56" height="5.5" rx="2.75" fill="#475569" />
                <rect x=${R - 7} y="196" width="14" height="79" rx="3" fill="#1e293b" />
                <rect x=${R - 25} y="114" width="50" height="86" rx="14" stroke-width="1.4" fill="#111a28" stroke="rgba(255,255,255,0.22)" />
                <circle cx=${R} cy="143" r="11" stroke-width="2.6" fill="none" stroke="var(--kia-accent-emerald)" />
                <circle cx=${R} cy="143" r="4" fill="#86efac" />
                ${D(N)}
                <path d="M ${E + H} ${y + 11} L ${E + H * 0.25} ${y + 2}" stroke-width="7.5" stroke-linecap="round" stroke="#334155" />
              ` : n === "Tether" ? G`
                  ${D(L)}
                  <path d="M ${E + H} ${y + 11} L ${E + H * 0.25} ${y + 2}" stroke-width="8" stroke-linecap="round" stroke="#334155" />
                ` : G`
                  <ellipse cx="365" cy="274" rx="210" ry="14" opacity="0.22" fill="var(--kia-accent-emerald)" />
                  <g transform="translate(${E} ${y})">
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="2.2" class="pv-b1" stroke="var(--kia-accent-emerald)" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke-width="1.6" class="pv-b2" stroke="#86efac" />
                  </g>
                `}
          <circle cx=${E} cy=${y} r="6.5" stroke-width="2" fill="#09111d" stroke="var(--kia-accent-emerald)" />
          <circle cx=${E} cy=${y} r="2.8" fill="#86efac" />
          <line
            x1=${E}
            y1="0"
            x2=${E}
            y2=${O}
            stroke-width=${v ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${v ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <line
            x1="0"
            y1=${y}
            x2=${_}
            y2=${y}
            stroke-width=${v ? 1.5 : 0.9}
            stroke-dasharray="5 5"
            opacity=${v ? 0.85 : 0.38}
            stroke="var(--kia-accent-amber)"
          />
          <circle
            cx=${E}
            cy=${y}
            r="18"
            fill="none"
            stroke-width=${v ? 2 : 1.2}
            opacity=${v ? 0.95 : 0.48}
            stroke="var(--kia-accent-amber)"
          />
        </svg>
      </div>
    </section>
  `;
  return u`
    <div class="kia-studio">
      <!-- Pinned 3-Tab Studio Switcher -->
      <div class="kia-tab-bar studio-span-2" role="tablist" aria-label="Configuration sections">
        <button
          class="kia-btn kia-tab-btn ${C === "appearance" ? "active" : ""}"
          role="tab"
          aria-selected=${C === "appearance"}
          @click=${() => f("appearance")}
        >
          Appearance
        </button>
        <button
          class="kia-btn kia-tab-btn ${C === "vehicle" ? "active" : ""}"
          role="tab"
          aria-selected=${C === "vehicle"}
          @click=${() => f("vehicle")}
        >
          Vehicle
        </button>
        <button
          class="kia-btn kia-tab-btn ${C === "charger" ? "active" : ""}"
          role="tab"
          aria-selected=${C === "charger"}
          @click=${() => f("charger")}
        >
          Charger &amp; Rates
        </button>
      </div>

      ${C === "appearance" ? u`
            <div class="kia-studio-col">
              ${U}
            </div>

            <div class="kia-studio-col">
              <!-- Appearance & Theme -->
              <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="kia-card-hdr" style="margin-bottom:0;">
                  <span class="kia-eyebrow">APPEARANCE &amp; THEME</span>
                  <span class="kia-badge sky">${h}</span>
                </div>
                <div class="kia-grid-3" style="gap:7px;">
                  ${[
    { m: "Auto", ic: "mdi:theme-light-dark" },
    { m: "Dark", ic: "mdi:weather-night" },
    { m: "Light", ic: "mdi:white-balance-sunny" }
  ].map(
    (c) => u`
                      <button
                        class="kia-btn kia-pill-btn ${s === c.m ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "theme_mode", c.m, `input_select.${t}_theme_mode`);
    }}
                      >
                        <ha-icon icon=${c.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${c.m}
                      </button>
                    `
  )}
                </div>

                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span class="kia-eyebrow">SOC BAR STYLE</span>
                  <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted);">Blue = DC Fast</span>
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
  ].map((c) => {
    const S = e.socBarStyle === c.val;
    return u`
                      <button
                        class="kia-btn kia-pill-btn"
                        style="height:36px;font-size:10.5px;padding:0 4px;${S ? c.activeStyle : ""}"
                        @click=${() => {
      g(a, "light"), e.callCockpit("update_config", { soc_bar_style: c.val });
    }}
                      >
                        ${c.val}
                      </button>
                    `;
  })}
                </div>

                <div
                  style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--kia-border-soft);"
                >
                  <span class="kia-eyebrow">TABLET / WIDE LAYOUT</span>
                  <span style="font-size:9.5px;font-weight:700;color:var(--kia-text-muted);">Phone stays 1-col</span>
                </div>
                <div class="kia-grid-4" style="gap:6px;">
                  ${[
    { val: "Auto", lbl: "Auto" },
    { val: "2-Col Split", lbl: "2-Col Split" },
    { val: "Hero Focus", lbl: "Hero Focus" },
    { val: "3-Col Wide", lbl: "3-Col Wide" }
  ].map((c) => {
    const S = e.tabletLayout === c.val;
    return u`
                      <button
                        class="kia-btn kia-pill-btn ${S ? "active-sky" : ""}"
                        style="height:36px;font-size:10px;padding:0 3px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "tablet_layout", c.val), e.callCockpit("update_config", { tablet_layout: c.val });
    }}
                      >
                        ${c.lbl}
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
    (c) => u`
                      <button
                        class="kia-btn kia-pill-btn ${o === c.cs ? "active-sky" : ""}"
                        style="height:36px;font-size:11px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "closure_indicator_style", c.cs, `input_select.${t}_closure_style`);
    }}
                      >
                        <ha-icon icon=${c.ic} style="--mdc-icon-size:15px"></ha-icon>
                        ${c.cs}
                      </button>
                    `
  )}
                </div>

                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                  ${["$", "€", "£", "C$", "A$"].map(
    (c) => u`
                      <button
                        class="kia-btn kia-pill-btn ${w === c ? "active-emerald" : ""}"
                        style="height:34px;padding:0;font-size:11.5px;"
                        @click=${() => {
      g(a, "light"), e.setEntityValue("select", "currency_symbol", c, `input_select.${t}_currency`);
    }}
                      >
                        ${c}
                      </button>
                    `
  )}
                </div>
              </section>
            </div>
          ` : C === "vehicle" ? u`
              <div class="kia-studio-col">
                ${U}

                <section class="kia-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:7px;">
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;">
                      <span>Port Horizontal (X)</span>
                      <span class="kia-num">${V.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="95"
                      step="0.2"
                      .value=${String(V)}
                      @change=${(c) => {
    const S = Number(c.target.value);
    e.setEntityValue("number", "charge_port_x_offset", S, `input_number.${t}_port_x`);
  }}
                    />
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;margin-top:4px;">
                      <span>Port Vertical (Y)</span>
                      <span class="kia-num">${z.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="0.2"
                      .value=${String(z)}
                      @change=${(c) => {
    const S = Number(c.target.value);
    e.setEntityValue("number", "charge_port_y_offset", S, `input_number.${t}_port_y`);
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
    (c) => u`
                        <button
                          class="kia-btn kia-pill-btn ${n === c.st ? "active-emerald" : ""}"
                          style="height:36px;font-size:11px;"
                          @click=${() => {
      g(a, "light"), e.setEntityValue("select", "charge_animation_style", c.st, `input_select.${t}_charge_anim_style`);
    }}
                        >
                          <ha-icon icon=${c.ic} style="--mdc-icon-size:15px"></ha-icon>
                          ${c.st}
                        </button>
                      `
  )}
                  </div>

                  <div class="kia-grid-3" style="gap:7px;">
                    <button
                      class="kia-btn kia-pill-btn ${l === "Left" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Left", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-left" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Left
                    </button>
                    <button
                      class="kia-btn kia-pill-btn ${l === "Right" ? "active-sky" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      @click=${() => {
    g(a, "light"), e.setEntityValue("select", "charge_port_side", "Right", `input_select.${t}_port_side`);
  }}
                    >
                      <ha-icon icon="mdi:arrow-right" style="--mdc-icon-size:15px"></ha-icon>
                      Cable Right
                    </button>
                    <button
                      class="kia-btn kia-pill-btn ${v ? "active-amber" : ""}"
                      style="height:36px;font-size:10.5px;padding:0 4px;"
                      @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "calibrate_charge_port_crosshair", !v, `input_boolean.${t}_calibrate_port`);
  }}
                    >
                      <ha-icon icon="mdi:crosshairs-gps" style="--mdc-icon-size:15px"></ha-icon>
                      Crosshair
                    </button>
                  </div>

                  <div class="kia-grid-4" style="gap:7px;">
                    ${T.map(
    (c) => u`
                        <button
                          class="kia-btn kia-pill-btn ${i.toLowerCase() === c.label.toLowerCase() ? "active-sky" : ""}"
                          style="height:34px;font-size:10.5px;padding:0 4px;"
                          @click=${() => {
      g(a, "medium"), e.callCockpit("apply_model_preset", { model: c.id });
    }}
                        >
                          ${c.label}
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
                        @change=${(c) => {
    const S = c.target.value.trim();
    S && e.callCockpit("update_config", { vehicle_name: S });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-hero">Hero Image Path</label>
                      <input
                        id="kia-cfg-hero"
                        type="text"
                        .value=${r}
                        placeholder=${re}
                        @change=${(c) => {
    const S = c.target.value.trim();
    S && e.callCockpit("update_config", { hero_image: S });
  }}
                      />
                    </div>
                  </div>
                </section>
              </div>
            ` : u`
              <div class="kia-studio-col">
                <!-- Pack, Energy Rates & Alerts -->
                <section class="kia-card" style="display:flex;flex-direction:column;gap:10px;">
                  <div class="kia-card-hdr" style="margin-bottom:0;">
                    <span class="kia-eyebrow">PACK, RATES &amp; ALERTS</span>
                    <button
                      class="kia-btn kia-badge ${k ? "emerald" : ""}"
                      @click=${() => {
    g(a, "light"), e.setEntityValue("switch", "alerts", !k, `input_boolean.${t}_notifications`);
  }}
                    >
                      ${k ? "Push Alerts ON" : "Push Alerts OFF"}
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
                        @change=${(c) => {
    const S = Number(c.target.value);
    Number.isFinite(S) && e.callCockpit("update_config", { battery_kwh: S });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-acrate">AC Rate (${w})</label>
                      <input
                        id="kia-cfg-acrate"
                        type="number"
                        step="0.005"
                        min="0"
                        max="2"
                        .value=${String(e.electricityRate)}
                        @change=${(c) => {
    const S = Number(c.target.value);
    Number.isFinite(S) && e.callCockpit("update_config", { electricity_rate: S });
  }}
                      />
                    </div>
                    <div class="cfg-field">
                      <label for="kia-cfg-dcrate">DC Rate (${w})</label>
                      <input
                        id="kia-cfg-dcrate"
                        type="number"
                        step="0.01"
                        min="0"
                        max="3"
                        .value=${String(e.dcRate)}
                        @change=${(c) => {
    const S = Number(c.target.value);
    Number.isFinite(S) && e.callCockpit("update_config", { dc_rate: S });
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
                            class="kia-btn kia-step-btn"
                            aria-label="Decrease home charger power"
                            @click=${() => {
    g(a, "light");
    const c = Math.max(1.4, Number((x - 0.2).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", c, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                          <span class="kia-step-val kia-num" style="font-size:12px;">${x.toFixed(1)} kW</span>
                          <button
                            class="kia-btn kia-step-btn"
                            aria-label="Increase home charger power"
                            @click=${() => {
    g(a, "light");
    const c = Math.min(19.2, Number((x + 0.2).toFixed(1)));
    e.setEntityValue("number", "home_charge_rate", c, `input_number.${t}_home_charge_kw`);
  }}
                          >
                            <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div class="kia-grid-4" style="gap:6px;">
                      ${[7.2, 9.6, 11.5, 19.2].map(
    (c) => u`
                          <button
                            class="kia-btn kia-pill-btn kia-num ${Math.abs(x - c) < 0.09 ? "active-sky" : ""}"
                            style="height:32px;font-size:10.5px;padding:0 2px;"
                            @click=${() => {
      g(a, "light"), e.setEntityValue("number", "home_charge_rate", c, `input_number.${t}_home_charge_kw`);
    }}
                          >
                            ${c} kW
                          </button>
                        `
  )}
                    </div>
                  </div>

                  <!-- Low 12V Warning Threshold: 1-Tap 5% Preset Pills -->
                  <div class="cfg-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:11.5px;font-weight:800;">Low 12V Warning Threshold</span>
                      <span class="kia-badge amber kia-num">${M}%</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                      ${[50, 55, 60, 65, 70].map(
    (c) => u`
                          <button
                            class="kia-btn kia-pill-btn kia-num ${M === c ? "active-amber" : ""}"
                            style="height:34px;font-size:11px;padding:0;"
                            @click=${() => {
      g(a, "light"), e.setEntityValue("number", "low_12v_warning_threshold", c, `input_number.${t}_low_12v`);
    }}
                          >
                            ${c}%
                          </button>
                        `
  )}
                    </div>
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
                      class="kia-btn kia-pill-btn active-sky"
                      style="height:40px;border-radius:12px;"
                      @click=${() => {
    g(a, "medium"), e.callCockpit("auto_detect_evse");
  }}
                    >
                      <ha-icon icon="mdi:radar" style="--mdc-icon-size:16px"></ha-icon>
                      Auto-Detect
                    </button>

                    <button
                      class="kia-btn kia-pill-btn ${e.evseEnabled ? "active-emerald" : ""}"
                      style="height:40px;border-radius:12px;"
                      @click=${() => {
    g(a, "light"), e.callCockpit("update_config", { evse_enabled: !e.evseEnabled });
  }}
                    >
                      <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:16px"></ha-icon>
                      ${e.evseEnabled ? "EVSE Enabled" : "Enable EVSE"}
                    </button>
                  </div>

                  ${e.evseEnabled ? u`
                        <div class="cfg-input-grid">
                          <div class="cfg-field">
                            <label for="kia-cfg-evse-brand">Charger Brand</label>
                            <select
                              id="kia-cfg-evse-brand"
                              .value=${e.evsePreset}
                              @change=${(c) => {
    const S = c.target.value;
    e.callCockpit("update_config", { evse_preset: S });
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
    (c) => u`<option value=${c.id} ?selected=${e.evsePreset === c.id}>${c.lbl}</option>`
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
                              @change=${(c) => {
    const S = c.target.value.trim().toLowerCase();
    e.callCockpit("update_config", { evse_prefix: S });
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
                            @change=${(c) => {
    const S = c.target.value.trim();
    S && e.callCockpit("update_config", { evse_name: S });
  }}
                          />
                        </div>
                      ` : $}
                </section>
              </div>
            `}
    </div>
  `;
}
var oa = Object.defineProperty, ca = Object.getOwnPropertyDescriptor, Ot = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? ca(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && oa(e, t, r), r;
};
const la = ["EV9", "EV6", "Niro EV", "EV3"], da = [
  { value: "cockpit", label: "Main Adaptive Cockpit" },
  { value: "climate", label: "Studio: Climate & Comfort" },
  { value: "charging", label: "Studio: Energy & Charging" },
  { value: "diagnostics", label: "Studio: Diagnostics & Health" },
  { value: "analytics", label: "Studio: Session & Ledger Analytics" },
  { value: "departure", label: "Studio: Departure Planner" },
  { value: "location", label: "Studio: Location & Quick Find" },
  { value: "config", label: "Studio: Live Configuration" }
];
let Je = class extends Ae {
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
    if (!this.config) return u``;
    const a = ut(this.hass), e = this.config.vehicle_prefix || "ev9", t = this.config.vehicle_name || "EV9", i = this.config.hero_image || "/kia_ev_cockpit/assets/ev9.png", r = this.config.theme_mode || "Auto", s = this.config.layout || "auto", n = this.config.view || "cockpit";
    return u`
      <form class="ed-form" @submit=${(o) => o.preventDefault()}>
        <fieldset>
          <legend>Vehicle Identity</legend>

          ${a.length > 0 ? u`
                <div class="field">
                  <span class="field-lbl">Detected Vehicles</span>
                  <div class="chip-row">
                    ${a.map(
      (o) => u`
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
              ` : $}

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
              ${la.map(
      (o) => u`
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
              ${da.map(
      (o) => u`<option value=${o.value} ?selected=${n === o.value}>${o.label}</option>`
    )}
            </select>
          </div>

          <div class="field">
            <span class="field-lbl">Theme Override</span>
            <div class="radio-grid" role="radiogroup" aria-label="Theme Override">
              ${["Auto", "Light", "Dark"].map(
      (o) => u`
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
      (o) => u`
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
Je.styles = [
  ui,
  Ne`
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
Ot([
  ue({ attribute: !1 })
], Je.prototype, "hass", 2);
Ot([
  ue({ attribute: !1 })
], Je.prototype, "config", 2);
Je = Ot([
  At("kia-ev-cockpit-editor")
], Je);
var pa = Object.defineProperty, ua = Object.getOwnPropertyDescriptor, We = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? ua(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && pa(e, t, r), r;
};
let Fe = null;
function ga() {
  if (Fe) return Fe;
  const a = window.loadCardHelpers;
  return typeof a != "function" ? (Fe = Promise.resolve(null), Fe) : (Fe = a().catch(() => null), Fe);
}
let be = class extends Ae {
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
    const e = ++this._buildSeq, t = await ga();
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
    return u`
      <div class="embed-host">
        ${this._failed ? u`<div class="embed-fallback">${this.fallbackText}</div>` : null}
      </div>
    `;
  }
};
be.styles = Ne`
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
We([
  ue({ attribute: !1 })
], be.prototype, "hass", 2);
We([
  ue({ attribute: !1 })
], be.prototype, "cardConfig", 2);
We([
  ue({ type: String })
], be.prototype, "fallbackText", 2);
We([
  ue({ type: Boolean, attribute: "fill-height", reflect: !0 })
], be.prototype, "fillHeight", 2);
We([
  pi()
], be.prototype, "_failed", 2);
be = We([
  At("kia-ha-card-embed")
], be);
var ha = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, gt = (a, e, t, i) => {
  for (var r = i > 1 ? void 0 : i ? ma(e, t) : e, s = a.length - 1, n; s >= 0; s--)
    (n = a[s]) && (r = (i ? n(e, t, r) : n(r)) || r);
  return i && r && ha(e, t, r), r;
};
const va = {
  cockpit: "Kia EV Cockpit",
  climate: "Climate & Comfort",
  charging: "Charging Studio",
  diagnostics: "Diagnostics & Health",
  analytics: "Energy Analytics",
  departure: "Departure Planner",
  location: "Location & Find",
  config: "Configuration"
}, ba = Ne`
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
  @container (min-width: 840px) {
    .kia-subview-bar {
      max-width: 920px;
      margin-bottom: 12px;
      padding: 7px 11px;
    }
  }
`;
let Ie = class extends Ae {
  constructor() {
    super(...arguments), this._localView = null, this._ignorePopUntil = 0, this._onKiaNavigate = (a) => {
      var o, l, v;
      const e = a, t = (o = e.detail) == null ? void 0 : o.view;
      if (!t) return;
      const i = ((l = this.config) == null ? void 0 : l.view) || "cockpit";
      if (!(((v = this.config) == null ? void 0 : v.navigation_mode) !== "subview" && i === "cockpit")) return;
      if (e.preventDefault(), t === "cockpit") {
        this._localView = null;
        return;
      }
      this._ignorePopUntil = 0;
      const s = window.history.state || {}, n = typeof s.kiaCockpitView == "string";
      this._localView = t;
      try {
        const p = { ...s, kiaCockpitView: t };
        n ? window.history.replaceState(p, "") : window.history.pushState(p, "");
      } catch {
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }, this._onPopState = (a) => {
      var i, r, s;
      const e = ((i = this.config) == null ? void 0 : i.view) || "cockpit";
      if (((r = this.config) == null ? void 0 : r.navigation_mode) === "subview" || e !== "cockpit") return;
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
    const e = ut(a)[0];
    return {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: (e == null ? void 0 : e.prefix) || "ev9",
      vehicle_name: (e == null ? void 0 : e.name) || "EV9",
      hero_image: (e == null ? void 0 : e.heroImage) || re,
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
      hero_image: re,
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
    const e = new Zt(this.hass, this.config);
    this._syncThemeAttr(e.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return u``;
    const a = new Zt(this.hass, this.config), e = this.config.view || "cockpit", t = this._localView || e, i = this._localView !== null && this._localView !== "cockpit";
    let r;
    switch (t) {
      case "climate":
        r = Qi(this, a);
        break;
      case "charging":
        r = Zi(this, a);
        break;
      case "diagnostics":
        r = ta(this, a);
        break;
      case "analytics":
        r = aa(this, a);
        break;
      case "departure":
        r = ra(this, a);
        break;
      case "location":
        r = sa(this, a);
        break;
      case "config":
        r = na(this, a);
        break;
      case "cockpit":
      default:
        r = qi(this, a);
        break;
    }
    return i ? u`
      <div>
        <div class="kia-subview-bar">
          <button type="button" class="kia-btn kia-back-btn" @click=${this._goBack}>
            <ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:17px"></ha-icon>
            Back
          </button>
          <span class="kia-subview-title">${va[t]}</span>
          <span class="kia-badge sky" style="flex-shrink:0;">${a.liveVehicleName}</span>
        </div>
        ${r}
      </div>
    ` : r;
  }
};
Ie.styles = [
  ui,
  ji,
  Xi,
  Ji,
  ba
];
gt([
  ue({ attribute: !1 })
], Ie.prototype, "hass", 2);
gt([
  ue({ attribute: !1 })
], Ie.prototype, "config", 2);
gt([
  pi()
], Ie.prototype, "_localView", 2);
Ie = gt([
  At("kia-ev-cockpit-card")
], Ie);
const ka = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class fa extends HTMLElement {
  static async generateDashboard(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = ut(e == null ? void 0 : e.hass), r = t.vehicle_prefix ? {
      prefix: t.vehicle_prefix.trim().toLowerCase(),
      name: t.vehicle_name || t.vehicle_prefix.toUpperCase(),
      heroImage: t.hero_image || re
    } : i[0] || {
      prefix: "ev9",
      name: t.vehicle_name || "EV9",
      heroImage: t.hero_image || re
    }, s = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: r.prefix,
      vehicle_name: t.vehicle_name || r.name,
      hero_image: t.hero_image || r.heroImage,
      theme_mode: t.theme_mode || "Auto",
      layout: t.layout || "auto",
      navigation_mode: "subview"
    }, n = t.vehicle_prefix ? [] : i.filter((l) => l.prefix !== r.prefix), o = [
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
      ...ka.map((l) => ({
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
      views: o
    };
  }
}
class xa extends HTMLElement {
  static async generateView(e) {
    const t = (e == null ? void 0 : e.config) ?? {}, i = ut(e == null ? void 0 : e.hass)[0];
    return {
      panel: !0,
      cards: [
        {
          type: "custom:kia-ev-cockpit-card",
          vehicle_prefix: (t.vehicle_prefix || (i == null ? void 0 : i.prefix) || "ev9").trim().toLowerCase(),
          vehicle_name: t.vehicle_name || (i == null ? void 0 : i.name) || "EV9",
          hero_image: t.hero_image || (i == null ? void 0 : i.heroImage) || re,
          theme_mode: t.theme_mode || "Auto",
          layout: t.layout || "auto",
          view: t.view || "cockpit",
          navigation_mode: "in_card"
        }
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", fa);
customElements.get("ll-strategy-view-kia-ev-cockpit") || customElements.define("ll-strategy-view-kia-ev-cockpit", xa);
const dt = window;
dt.customCards = dt.customCards || [];
dt.customCards.some((a) => a.type === "kia-ev-cockpit-card") || dt.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with visual editor, 7-subview dashboard strategy & standalone single-card mode.",
  preview: !0
});
export {
  Ie as KiaEvCockpitCard
};
