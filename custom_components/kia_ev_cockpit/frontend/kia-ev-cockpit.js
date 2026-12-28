/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const vt = globalThis, St = vt.ShadowRoot && (vt.ShadyCSS === void 0 || vt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ot = Symbol(), Ht = /* @__PURE__ */ new WeakMap();
let Jt = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Ot) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (St && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Ht.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Ht.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ge = (a) => new Jt(typeof a == "string" ? a : a + "", void 0, Ot), ht = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((i, s, n) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[n + 1], a[0]);
  return new Jt(e, a, Ot);
}, he = (a, t) => {
  if (St) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = vt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, a.appendChild(i);
  }
}, Vt = St ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ge(e);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _e, defineProperty: fe, getOwnPropertyDescriptor: $e, getOwnPropertyNames: ye, getOwnPropertySymbols: xe, getPrototypeOf: we } = Object, F = globalThis, It = F.trustedTypes, Ce = It ? It.emptyScript : "", xt = F.reactiveElementPolyfillSupport, it = (a, t) => a, kt = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? Ce : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, t) {
  let e = a;
  switch (t) {
    case Boolean:
      e = a !== null;
      break;
    case Number:
      e = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(a);
      } catch {
        e = null;
      }
  }
  return e;
} }, Nt = (a, t) => !_e(a, t), Wt = { attribute: !0, type: String, converter: kt, reflect: !1, useDefault: !1, hasChanged: Nt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), F.litPropertyMetadata ?? (F.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Wt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && fe(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: n } = $e(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: s, set(r) {
      const c = s == null ? void 0 : s.call(this);
      n == null || n.call(this, r), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Wt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(it("elementProperties"))) return;
    const t = we(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(it("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(it("properties"))) {
      const e = this.properties, i = [...ye(e), ...xe(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(Vt(s));
    } else t !== void 0 && e.push(Vt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return he(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var n;
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const r = (((n = i.converter) == null ? void 0 : n.toAttribute) !== void 0 ? i.converter : kt).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var n, r;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const c = i.getPropertyOptions(s), o = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((n = c.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? c.converter : kt;
      this._$Em = s;
      const p = o.fromAttribute(e, c.type);
      this[s] = p ?? ((r = this._$Ej) == null ? void 0 : r.get(s)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, n) {
    var r;
    if (t !== void 0) {
      const c = this.constructor;
      if (s === !1 && (n = this[t]), i ?? (i = c.getPropertyOptions(t)), !((i.hasChanged ?? Nt)(n, e) || i.useDefault && i.reflect && n === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(c._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: n }, r) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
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
        const { wrapped: c } = r, o = this[n];
        c !== !0 || this._$AL.has(n) || o === void 0 || this.C(n, void 0, r, o);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((s) => {
        var n;
        return (n = s.hostUpdate) == null ? void 0 : n.call(s);
      }), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostUpdated) == null ? void 0 : s.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[it("elementProperties")] = /* @__PURE__ */ new Map(), K[it("finalized")] = /* @__PURE__ */ new Map(), xt == null || xt({ ReactiveElement: K }), (F.reactiveElementVersions ?? (F.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const at = globalThis, jt = (a) => a, bt = at.trustedTypes, Bt = bt ? bt.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, te = "$lit$", U = `lit$${Math.random().toFixed(9).slice(2)}$`, ee = "?" + U, Ee = `<${ee}>`, j = document, nt = () => j.createComment(""), rt = (a) => a === null || typeof a != "object" && typeof a != "function", Pt = Array.isArray, Ae = (a) => Pt(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", wt = `[ 	
\f\r]`, et = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Gt = /-->/g, Kt = />/g, V = RegExp(`>|${wt}(?:([^\\s"'>=/]+)(${wt}*=${wt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Yt = /'/g, Xt = /"/g, ie = /^(?:script|style|textarea|title)$/i, ae = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), b = ae(1), Y = ae(2), q = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), qt = /* @__PURE__ */ new WeakMap(), I = j.createTreeWalker(j, 129);
function se(a, t) {
  if (!Pt(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bt !== void 0 ? Bt.createHTML(t) : t;
}
const Se = (a, t) => {
  const e = a.length - 1, i = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = et;
  for (let c = 0; c < e; c++) {
    const o = a[c];
    let p, d, u = -1, k = 0;
    for (; k < o.length && (r.lastIndex = k, d = r.exec(o), d !== null); ) k = r.lastIndex, r === et ? d[1] === "!--" ? r = Gt : d[1] !== void 0 ? r = Kt : d[2] !== void 0 ? (ie.test(d[2]) && (s = RegExp("</" + d[2], "g")), r = V) : d[3] !== void 0 && (r = V) : r === V ? d[0] === ">" ? (r = s ?? et, u = -1) : d[1] === void 0 ? u = -2 : (u = r.lastIndex - d[2].length, p = d[1], r = d[3] === void 0 ? V : d[3] === '"' ? Xt : Yt) : r === Xt || r === Yt ? r = V : r === Gt || r === Kt ? r = et : (r = V, s = void 0);
    const _ = r === V && a[c + 1].startsWith("/>") ? " " : "";
    n += r === et ? o + Ee : u >= 0 ? (i.push(p), o.slice(0, u) + te + o.slice(u) + U + _) : o + U + (u === -2 ? c : _);
  }
  return [se(a, n + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class ot {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const c = t.length - 1, o = this.parts, [p, d] = Se(t, e);
    if (this.el = ot.createElement(p, i), I.currentNode = this.el.content, e === 2 || e === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = I.nextNode()) !== null && o.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(te)) {
          const k = d[r++], _ = s.getAttribute(u).split(U), m = /([.?@])?(.*)/.exec(k);
          o.push({ type: 1, index: n, name: m[2], strings: _, ctor: m[1] === "." ? Ne : m[1] === "?" ? Pe : m[1] === "@" ? Me : _t }), s.removeAttribute(u);
        } else u.startsWith(U) && (o.push({ type: 6, index: n }), s.removeAttribute(u));
        if (ie.test(s.tagName)) {
          const u = s.textContent.split(U), k = u.length - 1;
          if (k > 0) {
            s.textContent = bt ? bt.emptyScript : "";
            for (let _ = 0; _ < k; _++) s.append(u[_], nt()), I.nextNode(), o.push({ type: 2, index: ++n });
            s.append(u[k], nt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ee) o.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(U, u + 1)) !== -1; ) o.push({ type: 7, index: n }), u += U.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const i = j.createElement("template");
    return i.innerHTML = t, i;
  }
}
function Q(a, t, e = a, i) {
  var r, c;
  if (t === q) return t;
  let s = i !== void 0 ? (r = e._$Co) == null ? void 0 : r[i] : e._$Cl;
  const n = rt(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== n && ((c = s == null ? void 0 : s._$AO) == null || c.call(s, !1), n === void 0 ? s = void 0 : (s = new n(a), s._$AT(a, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = Q(a, s._$AS(a, t.values), s, i)), t;
}
class Oe {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? j).importNode(e, !0);
    I.currentNode = s;
    let n = I.nextNode(), r = 0, c = 0, o = i[0];
    for (; o !== void 0; ) {
      if (r === o.index) {
        let p;
        o.type === 2 ? p = new dt(n, n.nextSibling, this, t) : o.type === 1 ? p = new o.ctor(n, o.name, o.strings, this, t) : o.type === 6 && (p = new ze(n, this, t)), this._$AV.push(p), o = i[++c];
      }
      r !== (o == null ? void 0 : o.index) && (n = I.nextNode(), r++);
    }
    return I.currentNode = j, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class dt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = Q(this, t, e), rt(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== q && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ae(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && rt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(j.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = ot.createElement(se(i.h, i.h[0]), this.options)), i);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === s) this._$AH.p(e);
    else {
      const r = new Oe(s, this), c = r.u(this.options);
      r.p(e), this.T(c), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = qt.get(t.strings);
    return e === void 0 && qt.set(t.strings, e = new ot(t)), e;
  }
  k(t) {
    Pt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const n of t) s === e.length ? e.push(i = new dt(this.O(nt()), this.O(nt()), this, this.options)) : i = e[s], i._$AI(n), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = jt(t).nextSibling;
      jt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class _t {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = h;
  }
  _$AI(t, e = this, i, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = Q(this, t, e, 0), r = !rt(t) || t !== this._$AH && t !== q, r && (this._$AH = t);
    else {
      const c = t;
      let o, p;
      for (t = n[0], o = 0; o < n.length - 1; o++) p = Q(this, c[i + o], e, o), p === q && (p = this._$AH[o]), r || (r = !rt(p) || p !== this._$AH[o]), p === h ? t = h : t !== h && (t += (p ?? "") + n[o + 1]), this._$AH[o] = p;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ne extends _t {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class Pe extends _t {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class Me extends _t {
  constructor(t, e, i, s, n) {
    super(t, e, i, s, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Q(this, t, e, 0) ?? h) === q) return;
    const i = this._$AH, s = t === h && i !== h || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, n = t !== h && (i === h || s);
    s && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ze {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Q(this, t);
  }
}
const Ct = at.litHtmlPolyfillSupport;
Ct == null || Ct(ot, dt), (at.litHtmlVersions ?? (at.litHtmlVersions = [])).push("3.3.3");
const Te = (a, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const n = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = s = new dt(t.insertBefore(nt(), n), n, void 0, e ?? {});
  }
  return s._$AI(a), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis;
class st extends K {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Te(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return q;
  }
}
var Zt;
st._$litElement$ = !0, st.finalized = !0, (Zt = W.litElementHydrateSupport) == null || Zt.call(W, { LitElement: st });
const Et = W.litElementPolyfillSupport;
Et == null || Et({ LitElement: st });
(W.litElementVersions ?? (W.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Re = (a) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(a, t);
  }) : customElements.define(a, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Le = { attribute: !0, type: String, converter: kt, reflect: !1, hasChanged: Nt }, Ue = (a = Le, t, e) => {
  const { kind: i, metadata: s } = e;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), i === "setter" && ((a = Object.create(a)).wrapped = !0), n.set(e.name, a), i === "accessor") {
    const { name: r } = e;
    return { set(c) {
      const o = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(r, o, a, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, a, c), c;
    } };
  }
  if (i === "setter") {
    const { name: r } = e;
    return function(c) {
      const o = this[r];
      t.call(this, c), this.requestUpdate(r, o, a, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ne(a) {
  return (t, e) => typeof e == "object" ? Ue(a, t, e) : ((i, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, i), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(a, t, e);
}
const Fe = ht`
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
function l(a, t = "light") {
  a.dispatchEvent(
    new CustomEvent("haptic", {
      detail: t,
      bubbles: !0,
      composed: !0
    })
  );
}
function A(a) {
  const i = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${a}`;
  window.location.pathname !== i && (window.history.pushState(null, "", i), window.dispatchEvent(new Event("location-changed")));
}
function X(a, t, e, i = "light") {
  let s, n = !1, r = !1, c = 0, o = 0;
  const p = () => {
    s !== void 0 && (window.clearTimeout(s), s = void 0);
  };
  return {
    onPointerDown: (d) => {
      d.button !== 0 && d.pointerType === "mouse" || (n = !1, r = !1, c = d.clientX, o = d.clientY, p(), e && (s = window.setTimeout(() => {
        r || (n = !0, l(a, "medium"), e());
      }, 480)));
    },
    onPointerMove: (d) => {
      Math.hypot(d.clientX - c, d.clientY - o) > 12 && (r = !0, p());
    },
    onPointerUp: () => {
      p(), !n && !r && (l(a, i), t());
    },
    onPointerCancel: () => {
      p(), r = !0;
    },
    onContextMenu: (d) => {
      e && d.preventDefault();
    }
  };
}
class Qt {
  constructor(t, e) {
    this.hass = t, this.config = e, this.entityCache = /* @__PURE__ */ new Map(), this.prefix = (e.vehicle_prefix || "ev9").trim().toLowerCase(), this.vehicleName = (e.vehicle_name || "EV9").trim();
    const i = this.vehicleName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    this.deviceSlug = `kia_${i || this.prefix}_cockpit`;
  }
  get tempUnit() {
    var t, e;
    return ((e = (t = this.hass.config) == null ? void 0 : t.unit_system) == null ? void 0 : e.temperature) || "°F";
  }
  get isFahrenheit() {
    return this.tempUnit === "°F";
  }
  get distUnit() {
    var t, e;
    return ((e = (t = this.hass.config) == null ? void 0 : t.unit_system) == null ? void 0 : e.length) || "mi";
  }
  raw(t) {
    return this.hass.states[t];
  }
  has(t) {
    var i;
    const e = (i = this.hass.states[t]) == null ? void 0 : i.state;
    return e !== void 0 && !["unknown", "unavailable", "none", ""].includes(e.toLowerCase());
  }
  str(t, e = "") {
    return this.has(t) ? this.hass.states[t].state : e;
  }
  num(t, e = NaN) {
    if (!this.has(t)) return e;
    const i = Number(this.hass.states[t].state);
    return Number.isFinite(i) ? i : e;
  }
  isOn(t) {
    var e;
    return ((e = this.hass.states[t]) == null ? void 0 : e.state) === "on";
  }
  /**
   * Resolve a native v4 cockpit entity (e.g., `number.kia_ev9_cockpit_target_cabin_temperature`),
   * searching renamed vehicle cockpit slugs and falling back to v3.x helper entity IDs.
   */
  cockpitEntity(t, e, i) {
    const s = `${t}:${e}`;
    if (this.entityCache.has(s)) return this.entityCache.get(s);
    const n = `${t}.${this.deviceSlug}_${e}`;
    if (this.hass.states[n])
      return this.entityCache.set(s, n), n;
    const r = `${t}.kia_`, c = `_cockpit_${e}`;
    for (const o of Object.keys(this.hass.states))
      if (o.startsWith(r) && o.endsWith(c))
        return this.entityCache.set(s, o), o;
    return i && this.hass.states[i] ? (this.entityCache.set(s, i), i) : (this.entityCache.set(s, null), null);
  }
  cockpitStr(t, e, i, s) {
    const n = this.cockpitEntity(t, e, s);
    return n ? this.str(n, i) : i;
  }
  cockpitNum(t, e, i, s) {
    const n = this.cockpitEntity(t, e, s);
    return n ? this.num(n, i) : i;
  }
  cockpitOn(t, e, i) {
    const s = this.cockpitEntity(t, e, i);
    return s ? this.isOn(s) : !1;
  }
  /** Resolved theme mode ("Auto" | "Light" | "Dark"). */
  get themeMode() {
    const t = this.cockpitStr("select", "theme_mode", this.config.theme_mode || "Auto", `input_select.${this.prefix}_theme_mode`);
    return t === "Light" || t === "Dark" ? t : "Auto";
  }
  /** Resolved currency symbol. */
  get currency() {
    return this.cockpitStr("select", "currency", "$", `input_select.${this.prefix}_currency`);
  }
  /** Resolved target cabin temperature (staged native number -> fallback vehicle climate). */
  get targetTemp() {
    var c;
    const t = this.isFahrenheit, e = t ? 62 : 17, i = t ? 82 : 27, s = this.cockpitNum("number", "target_cabin_temperature", NaN, `input_number.${this.prefix}_target_temp`);
    if (Number.isFinite(s) && s >= e && s <= i) return Math.round(s);
    const n = this.raw(`climate.${this.prefix}_climate_control`), r = Number((c = n == null ? void 0 : n.attributes) == null ? void 0 : c.temperature);
    return Number.isFinite(r) && r >= e && r <= i ? Math.round(r) : t ? 72 : 22;
  }
  /** Current cabin ambient temperature, or NaN if vehicle reports null/unavailable. */
  get currentCabinTemp() {
    var i, s;
    const t = (s = (i = this.raw(`climate.${this.prefix}_climate_control`)) == null ? void 0 : i.attributes) == null ? void 0 : s.current_temperature;
    if (t == null || t === "") return NaN;
    const e = Number(t);
    return Number.isFinite(e) ? e : NaN;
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
    const t = this.cockpitEntity("binary_sensor", "hybrid_comfort_available", `binary_sensor.${this.prefix}_hybrid_comfort_available`);
    return t ? this.isOn(t) : this.has(`select.${this.prefix}_seat_driver_with_climate`);
  }
  get pendingAction() {
    return this.cockpitStr("sensor", "pending_action", "", `input_text.${this.prefix}_pending_action`).trim();
  }
  /** Call a native kia_ev_cockpit service with vehicle prefix automatically attached. */
  async callCockpit(t, e = {}) {
    await this.hass.callService("kia_ev_cockpit", t, {
      kia_prefix: this.prefix,
      ...e
    });
  }
  /** Update a native v4 entity (switch, select, number, time). */
  async setEntityValue(t, e, i, s) {
    const n = this.cockpitEntity(t, e, s);
    if (!n) return;
    const r = n.split(".")[0];
    r === "switch" || r === "input_boolean" ? await this.hass.callService(r, i ? "turn_on" : "turn_off", { entity_id: n }) : r === "select" || r === "input_select" ? await this.hass.callService(r, "select_option", { entity_id: n, option: String(i) }) : r === "number" || r === "input_number" ? await this.hass.callService(r, "set_value", { entity_id: n, value: Number(i) }) : r === "time" ? await this.hass.callService("time", "set_value", { entity_id: n, time: String(i) }) : r === "input_datetime" && await this.hass.callService("input_datetime", "set_datetime", { entity_id: n, time: String(i) });
  }
}
function re(a) {
  if (!a) return "Offline";
  const t = new Date(a).getTime();
  if (!Number.isFinite(t)) return "—";
  const e = Math.max(0, Math.round((Date.now() - t) / 6e4));
  return e < 1 ? "Just now" : e < 60 ? `${e}m ago` : e < 1440 ? `${Math.floor(e / 60)}h ago` : `${Math.floor(e / 1440)}d ago`;
}
function ct(a, t = "07:30") {
  return !a || a.length < 5 ? t : a.slice(0, 5);
}
function At(a, t) {
  const e = (a || "07:30").split(":"), i = Number(e[0]) || 0, s = Number(e[1]) || 0, n = (i * 60 + s + t + 1440) % 1440;
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}:00`;
}
const De = ht`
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
  }

  @layer responsive {
    @container (min-width: 720px) {
      .cockpit-grid {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
      }
      .bento-card {
        min-height: 148px;
      }
    }
  }
`;
function He(a, t, e, i, s) {
  const n = s ? "#22c55e" : "#38bdf8", r = i === "Right" ? 96 : 4, c = i === "Right" ? Math.min(92, t + 18) : Math.max(8, t - 18);
  if (a === "Beacon")
    return Y`
      <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
        <circle cx="${t}" cy="${e * 0.56}" r="3.4" fill="${n}" opacity="0.92"></circle>
        <circle
          cx="${t}"
          cy="${e * 0.56}"
          r="6.2"
          fill="none"
          stroke="${n}"
          stroke-width="1.2"
          style="transform-origin:${t}px ${e * 0.56}px;animation:kia-pulse-ring 1.8s ease-out infinite;"
        ></circle>
      </svg>
    `;
  const o = a === "Wallbox" ? 12 : 48, p = e * 0.56;
  return Y`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      ${a === "Wallbox" ? Y`<rect x="${i === "Right" ? 91 : 2}" y="6" width="7" height="12" rx="2" fill="rgba(15,23,42,0.75)" stroke="${n}" stroke-width="0.9"></rect>` : h}
      <path
        d="M ${r} ${o} Q ${c} ${(o + p) / 2 + 8} ${t} ${p}"
        fill="none"
        stroke="${n}"
        stroke-width="1.6"
        stroke-opacity="0.35"
        stroke-linecap="round"
      ></path>
      ${s ? Y`
              <path
                d="M ${r} ${o} Q ${c} ${(o + p) / 2 + 8} ${t} ${p}"
                fill="none"
                stroke="${n}"
                stroke-width="1.8"
                stroke-dasharray="4 6"
                stroke-linecap="round"
                style="animation:kia-dash-flow 1.1s linear infinite;"
              ></path>
            ` : h}
      <circle cx="${t}" cy="${p}" r="2.6" fill="${n}"></circle>
    </svg>
  `;
}
function Ve(a) {
  const t = a ? "#fb923c" : "#38bdf8";
  return Y`
    <svg class="hero-overlay" viewBox="0 0 100 56" preserveAspectRatio="none">
      <path d="M 34 22 Q 44 16 54 22 T 72 22" fill="none" stroke="${t}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.7" style="animation:kia-dash-flow 1.5s linear infinite;"></path>
      <path d="M 30 29 Q 42 23 54 29 T 74 29" fill="none" stroke="${t}" stroke-width="1.2" stroke-dasharray="3 5" stroke-opacity="0.55" style="animation:kia-dash-flow 1.9s linear infinite;"></path>
    </svg>
  `;
}
function Ie(a, t) {
  var Ft, Dt;
  const e = t.prefix, i = t.num(`sensor.${e}_ev_battery_level`), s = Number.isFinite(i), n = s ? Math.max(0, Math.min(100, Math.round(i))) : 0, r = t.num(`sensor.${e}_ev_range`), c = Number.isFinite(r) ? String(Math.round(r)) : "—", o = t.str(`device_tracker.${e}_location`, "Offline"), p = re(t.str(`sensor.${e}_last_updated_at`)), d = t.charging, u = t.pluggedIn, k = t.hvacOn, _ = t.locked, m = t.isOn(`binary_sensor.${e}_defrost`) || t.isOn(`binary_sensor.${e}_defroster`), $ = t.pendingAction, f = t.targetTemp, g = t.currentCabinTemp, y = k ? Number.isFinite(g) ? f >= g + 0.5 : f >= (t.isFahrenheit ? 72 : 22) : !1, E = t.num(`sensor.${e}_ev_charging_power`, 0), S = t.cockpitNum("sensor", "evse_power", 0, `sensor.${e}_evse_power`), N = d ? Math.max(E, S) : S > 0.5 ? S : 0, C = d && E > 25, D = t.num(`number.${e}_ac_charging_limit`, 80), x = t.num(`number.${e}_dc_charging_limit`, 80), w = C ? `number.${e}_dc_charging_limit` : `number.${e}_ac_charging_limit`, v = Math.round(C ? x : D), O = t.cockpitNum("sensor", "session_energy", 0, `sensor.${e}_session_kwh`), T = t.cockpitNum("sensor", "session_cost", 0, `sensor.${e}_session_cost`), R = t.cockpitNum("sensor", "session_range_added", 0, `sensor.${e}_session_range_added`), M = t.cockpitEntity("sensor", "session_energy", `sensor.${e}_session_kwh`), B = String(
    (M ? (Dt = (Ft = t.raw(M)) == null ? void 0 : Ft.attributes) == null ? void 0 : Dt.source : void 0) || t.str(`input_text.${e}_last_session_source`, "Vehicle")
  ), H = t.cockpitNum("sensor", "monthly_energy", 0, `sensor.${e}_monthly_kwh`), G = t.cockpitNum("sensor", "monthly_cost", 0, `sensor.${e}_monthly_cost`), L = t.cockpitOn("switch", "departure_planner", `input_boolean.${e}_departure_enabled`), oe = t.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${e}_departure_weekdays`), ce = ct(
    t.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${e}_ready_by`)
  ), le = Math.round(
    t.cockpitNum("number", "departure_target_temp", 70, `input_number.${e}_departure_temp`)
  ), de = t.config.hero_image || "/local/ev9/hero.png", pe = t.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${e}_charge_anim_style`), zt = t.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${e}_closure_style`), Tt = t.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${e}_port_x`), Rt = t.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${e}_port_y`), ue = t.cockpitStr("select", "charge_port_side", "Left", `input_select.${e}_port_side`), me = t.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${e}_calibrate_port`), pt = [
    { lbl: "FL", open: t.isOn(`binary_sensor.${e}_front_left_door`), x: 42, y: 40 },
    { lbl: "FR", open: t.isOn(`binary_sensor.${e}_front_right_door`), x: 58, y: 40 },
    { lbl: "RL", open: t.isOn(`binary_sensor.${e}_back_left_door`), x: 36, y: 58 },
    { lbl: "RR", open: t.isOn(`binary_sensor.${e}_back_right_door`), x: 64, y: 58 },
    { lbl: "HOOD", open: t.isOn(`binary_sensor.${e}_hood`), x: 74, y: 34 },
    { lbl: "TRUNK", open: t.isOn(`binary_sensor.${e}_trunk`), x: 22, y: 42 },
    { lbl: "ROOF", open: t.isOn(`binary_sensor.${e}_sunroof`), x: 50, y: 26 }
  ].filter((P) => P.open), ve = (P) => {
    const mt = t.str(P, "Off");
    return mt !== "Off" && mt !== "";
  }, ft = t.hybridAvailable ? [
    `select.${e}_seat_driver_with_climate`,
    `select.${e}_seat_passenger_with_climate`,
    `select.${e}_seat_left_rear_with_climate`,
    `select.${e}_seat_right_rear_with_climate`,
    `select.${e}_steering_wheel_heat_with_climate`
  ].filter(ve).length + (t.isOn(`switch.${e}_front_defrost_with_climate`) ? 1 : 0) + (t.isOn(`switch.${e}_rear_defrost_with_climate`) ? 1 : 0) : 0, ut = t.num(`sensor.${e}_car_battery_level`), Lt = t.num(`sensor.${e}_odometer`), $t = t.cockpitNum("sensor", "driving_efficiency", NaN, `sensor.${e}_efficiency`), ke = d ? "radial-gradient(circle, rgba(34,197,94,0.85), transparent 72%)" : k ? y ? "radial-gradient(circle, rgba(251,146,60,0.85), transparent 72%)" : "radial-gradient(circle, rgba(56,189,248,0.85), transparent 72%)" : "radial-gradient(circle, rgba(56,189,248,0.45), transparent 72%)", yt = d || n >= 50 ? "var(--kia-accent-emerald)" : n >= 25 ? "var(--kia-accent-amber)" : "var(--kia-accent-danger)", Z = X(
    a,
    () => {
      if (_) {
        if (!window.confirm(`Unlock ${t.vehicleName} doors?`)) return;
        t.callCockpit("safe_action", {
          target_action: "lock.unlock",
          target_entity: `lock.${e}_door_lock`
        });
      } else
        t.callCockpit("safe_action", {
          target_action: "lock.lock",
          target_entity: `lock.${e}_door_lock`
        });
    },
    () => A("diagnostics"),
    "medium"
  ), z = X(
    a,
    () => void t.callCockpit(k ? "hybrid_climate_stop" : "hybrid_climate_start"),
    () => A("climate")
  ), J = X(
    a,
    () => void t.callCockpit("safe_action", {
      target_action: d ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${e}_ev_charging`
    }),
    () => A("charging")
  ), tt = X(
    a,
    () => void t.callCockpit("toggle_defrost"),
    () => A("climate")
  ), Ut = (P) => {
    l(a, "light");
    const mt = Math.max(50, Math.min(100, v + P));
    t.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: w,
      action_data: { value: mt }
    });
  }, be = k ? Number.isFinite(g) ? `${Math.round(g)}${t.tempUnit} → ${f}${t.tempUnit}` : y ? "Warming cabin" : "Cooling cabin" : ft > 0 ? `${ft} preset${ft === 1 ? "" : "s"} armed` : "Tap to precondition";
  return b`
    <div class="kia-shell">
      <div class="cockpit-grid">
        <!-- Left Column: Hero Showcase + Calm Dock -->
        <div class="cockpit-col">
          <section class="hero-card" part="hero">
            <div class="hero-top">
              <div class="hero-title-wrap">
                <span class="hero-title">${t.vehicleName}</span>
                ${_ ? b`<span class="kia-badge emerald"><ha-icon icon="mdi:lock" style="--mdc-icon-size:11px"></ha-icon>Secured</span>` : b`<span class="kia-badge amber"><ha-icon icon="mdi:lock-open-variant" style="--mdc-icon-size:11px"></ha-icon>Unlocked</span>`}
              </div>
              <div class="hero-chips">
                <button
                  class="kia-btn kia-badge sky"
                  @click=${() => {
    l(a, "light"), A("location");
  }}
                >
                  <ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size:12px"></ha-icon>
                  ${o}
                </button>
                <button
                  class="kia-btn kia-badge"
                  title="Force refresh telemetry"
                  @click=${() => {
    l(a, "medium"), t.callCockpit("refresh_vehicle");
  }}
                >
                  <ha-icon icon="mdi:refresh" style="--mdc-icon-size:12px"></ha-icon>
                  ${p}
                </button>
              </div>
            </div>

            <div class="hero-stage">
              <div class="hero-halo" style="background:${ke}"></div>
              ${$ ? b`
                    <div class="pending-banner">
                      <ha-icon icon="mdi:cloud-sync-outline" style="--mdc-icon-size:13px"></ha-icon>
                      ${$}
                    </div>
                  ` : h}
              <img class="hero-img" src=${de} alt=${t.vehicleName} />
              ${k ? Ve(y) : h}
              ${u || d ? He(pe, Tt, Rt, ue, d) : h}
              ${me ? b`<div class="crosshair-dot" style="left:${Tt}%;top:${Rt}%;"></div>` : h}
              ${pt.length > 0 && zt === "Silhouette Pins" ? pt.map(
    (P) => b`<span class="closure-pin" style="left:${P.x}%;top:${P.y}%;">${P.lbl}</span>`
  ) : h}
              ${pt.length > 0 && zt !== "Silhouette Pins" ? b`
                    <div class="closure-pill-bar">
                      <ha-icon icon="mdi:car-door-lock-open" style="--mdc-icon-size:13px"></ha-icon>
                      Open: ${pt.map((P) => P.lbl).join(", ")}
                    </div>
                  ` : h}
            </div>

            <div class="hero-metrics">
              <div>
                <span class="hero-range">${c}</span>
                <span class="hero-range-unit">${t.distUnit}</span>
              </div>
              <span class="hero-soc" style="color:${yt}">${s ? `${n}%` : "—"}</span>
            </div>

            <div class="soc-bar-wrap">
              <div
                class="soc-bar-fill"
                style="width:${n}%;background:linear-gradient(90deg, ${yt}, color-mix(in srgb, ${yt} 78%, #ffffff));"
              ></div>
              <div class="soc-cap-tick" style="left:${v}%;" title="Charge limit ${v}%"></div>
            </div>

            <div class="hero-foot">
              <span>
                ${d ? b`<strong style="color:var(--kia-accent-emerald)">Charging · ${N.toFixed(1)} kW</strong>` : u ? "Plugged In · Standby" : "Ready to Drive"}
              </span>
              <span>${C ? "DC" : "AC"} Cap ${v}%</span>
            </div>
          </section>

          <!-- Calm Dock Quick Controls -->
          <div class="dock-grid" part="dock">
            <button
              class="kia-btn dock-btn ${_ ? "on-emerald" : "on-amber"}"
              @pointerdown=${Z.onPointerDown}
              @pointermove=${Z.onPointerMove}
              @pointerup=${Z.onPointerUp}
              @pointercancel=${Z.onPointerCancel}
              @contextmenu=${Z.onContextMenu}
            >
              <ha-icon
                icon=${_ ? "mdi:lock" : "mdi:lock-open-variant"}
                style="--mdc-icon-size:21px;color:${_ ? "var(--kia-accent-emerald)" : "var(--kia-accent-amber)"}"
              ></ha-icon>
              <span class="dock-lbl">${_ ? "Locked" : "Unlocked"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${k ? y ? "on-orange" : "on-sky" : ""}"
              @pointerdown=${z.onPointerDown}
              @pointermove=${z.onPointerMove}
              @pointerup=${z.onPointerUp}
              @pointercancel=${z.onPointerCancel}
              @contextmenu=${z.onContextMenu}
            >
              <ha-icon
                icon=${k ? y ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                style="--mdc-icon-size:21px;color:${k ? y ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${k ? y ? "Heating" : "Cooling" : "Climate"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${d ? "on-emerald" : u ? "on-sky" : ""}"
              @pointerdown=${J.onPointerDown}
              @pointermove=${J.onPointerMove}
              @pointerup=${J.onPointerUp}
              @pointercancel=${J.onPointerCancel}
              @contextmenu=${J.onContextMenu}
            >
              <ha-icon
                icon=${d ? "mdi:lightning-bolt" : u ? "mdi:ev-plug-type1" : "mdi:battery-charging"}
                style="--mdc-icon-size:21px;color:${d ? "var(--kia-accent-emerald)" : u ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
              ></ha-icon>
              <span class="dock-lbl">${d ? "Charging" : u ? "Plugged" : "Charge"}</span>
            </button>

            <button
              class="kia-btn dock-btn ${m ? "on-orange" : ""}"
              @pointerdown=${tt.onPointerDown}
              @pointermove=${tt.onPointerMove}
              @pointerup=${tt.onPointerUp}
              @pointercancel=${tt.onPointerCancel}
              @contextmenu=${tt.onContextMenu}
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
            <div class="bento-card ${k ? y ? "warm" : "cool" : ""}">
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
                    style="background:${k ? y ? "var(--kia-accent-orange)" : "var(--kia-accent-sky)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon=${k ? y ? "mdi:fire" : "mdi:snowflake" : "mdi:fan"}
                      style="--mdc-icon-size:19px;color:${k ? "#ffffff" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${k ? y ? "orange" : "sky" : ""}">
                    ${k ? y ? "HEAT" : "A/C" : "OFF"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Climate</div>
                  <div class="bento-sub">${be}</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease target temperature"
                  @click=${() => {
    l(a, "light"), t.callCockpit("step_target_temp", { delta: -1 });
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
                  ${f}${t.tempUnit}
                </button>
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Increase target temperature"
                  @click=${() => {
    l(a, "light"), t.callCockpit("step_target_temp", { delta: 1 });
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
                    ${d ? `${N.toFixed(1)} kW` : u ? "PLUGGED" : "IDLE"}
                  </span>
                </div>
                <div>
                  <div class="bento-title">Charging</div>
                  <div class="bento-sub">${C ? "DC Fast Cap" : "AC Home Cap"} · Tap for TOU</div>
                </div>
              </button>

              <div class="kia-stepper">
                <button
                  class="kia-btn kia-step-btn"
                  aria-label="Decrease charge limit"
                  @click=${() => Ut(-10)}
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
                  @click=${() => Ut(10)}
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
                  <span class="kia-badge sky">${B.toUpperCase()}</span>
                </div>
                <div>
                  <div class="bento-title">${O.toFixed(1)} kWh</div>
                  <div class="bento-sub">
                    ${t.currency}${T.toFixed(2)} · +${Math.round(R)} ${t.distUnit}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Month</span>
                <span style="font-size:11px;font-weight:900;color:var(--kia-text-primary)">
                  ${H.toFixed(0)} kWh · ${t.currency}${G.toFixed(2)}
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
                    style="background:${L ? "color-mix(in srgb, var(--kia-accent-sky) 16%, transparent)" : "var(--kia-inset)"}"
                  >
                    <ha-icon
                      icon="mdi:clock-outline"
                      style="--mdc-icon-size:19px;color:${L ? "var(--kia-accent-sky)" : "var(--kia-text-secondary)"}"
                    ></ha-icon>
                  </div>
                  <span class="kia-badge ${L ? "emerald" : ""}">${L ? "ARMED" : "OFF"}</span>
                </div>
                <div>
                  <div class="bento-title">Departure</div>
                  <div class="bento-sub">
                    ${L ? `${oe ? "Weekdays" : "Daily"} · ${le}${t.tempUnit}` : "Tap to schedule"}
                  </div>
                </div>
              </div>
              <div class="bento-stat-row">
                <span style="font-size:10px;font-weight:700;color:var(--kia-text-muted)">Ready By</span>
                <span style="font-size:12px;font-weight:900;color:var(--kia-text-primary)">${ce}</span>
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
                style="color:${Number.isFinite(ut) && ut < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
              >
                ${Number.isFinite(ut) ? `${Math.round(ut)}%` : "—"}
              </span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("diagnostics");
  }}
            >
              <span class="vital-cap">Odometer</span>
              <span class="vital-val">${Number.isFinite(Lt) ? Math.round(Lt).toLocaleString() : "—"}</span>
            </button>

            <button
              class="kia-btn vital-pill"
              @click=${() => {
    l(a, "light"), A("analytics");
  }}
            >
              <span class="vital-cap">Efficiency</span>
              <span class="vital-val">
                ${Number.isFinite($t) && $t > 0 ? `${$t.toFixed(1)}` : "—"}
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
      </div>
    </div>
  `;
}
const We = ht`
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
function je(a, t) {
  const e = t.prefix, i = t.hvacOn, s = t.targetTemp, n = t.currentCabinTemp, r = t.pendingAction, c = t.hybridAvailable, o = t.cockpitOn("switch", "climate_preset_save_mode", `input_boolean.${e}_preset_save_mode`), p = [
    { name: "Driver", sel: `select.${e}_seat_driver_with_climate`, live: `sensor.${e}_seat_driver` },
    { name: "Passenger", sel: `select.${e}_seat_passenger_with_climate`, live: `sensor.${e}_seat_passenger` },
    { name: "Rear Left", sel: `select.${e}_seat_left_rear_with_climate`, live: `sensor.${e}_seat_left_rear` },
    { name: "Rear Right", sel: `select.${e}_seat_right_rear_with_climate`, live: `sensor.${e}_seat_right_rear` }
  ], d = `select.${e}_steering_wheel_heat_with_climate`, u = t.str(d, "Off"), k = `switch.${e}_front_defrost_with_climate`, _ = `switch.${e}_rear_defrost_with_climate`, m = t.isOn(k), $ = t.isOn(_), f = (x) => x !== "Off" && x !== "", g = p.filter((x) => f(t.str(x.sel, "Off"))).length + (f(u) ? 1 : 0) + (m ? 1 : 0) + ($ ? 1 : 0), y = X(
    a,
    () => void t.callCockpit("apply_comfort_preset", { preset: "winter" }),
    () => void t.callCockpit("save_comfort_preset", { preset: "winter" })
  ), E = X(
    a,
    () => void t.callCockpit("apply_comfort_preset", { preset: "summer" }),
    () => void t.callCockpit("save_comfort_preset", { preset: "summer" })
  ), S = i ? Number.isFinite(n) ? `HVAC Active · Cabin ${Math.round(n)}${t.tempUnit}` : "HVAC Running" : Number.isFinite(n) ? `Standby · Cabin ${Math.round(n)}${t.tempUnit}` : "Target Setpoint", N = o ? { cls: "amber", text: "TAP WINTER OR SUMMER TO SAVE" } : i ? { cls: "emerald", text: g > 0 ? `ACTIVE · ${g} ARMED` : "CLIMATE ACTIVE" } : g > 0 ? { cls: "orange", text: `${g} ARMED` } : { cls: "sky", text: "HYBRID READY" }, C = t.isOn(`binary_sensor.${e}_defrost`) || t.isOn(`binary_sensor.${e}_defroster`), D = t.isOn(`binary_sensor.${e}_steering_wheel_heater`) || t.isOn(`binary_sensor.${e}_steering_wheel_heater_2`);
  return b`
    <div class="kia-studio">
      <!-- Compact 60px Cabin Temperature Stepper -->
      <section class="kia-card temp-bar">
        <div style="min-width:0;line-height:1.2;">
          <div class="kia-eyebrow">CABIN TEMPERATURE</div>
          <div
            style="font-size:11px;font-weight:700;margin-top:3px;color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-secondary)"}"
          >
            ${S}
          </div>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Decrease cabin temperature"
          @click=${() => {
    l(a, "light"), t.callCockpit("step_target_temp", { delta: -1 });
  }}
        >
          <ha-icon icon="mdi:minus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
        <div class="temp-readout">
          ${s}<span style="font-size:13px;font-weight:800;color:var(--kia-text-secondary)">${t.tempUnit}</span>
        </div>
        <button
          class="kia-btn temp-step-circle"
          aria-label="Increase cabin temperature"
          @click=${() => {
    l(a, "light"), t.callCockpit("step_target_temp", { delta: 1 });
  }}
        >
          <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px"></ha-icon>
        </button>
      </section>

      <!-- Hybrid Cabin Seats & Comfort Presets -->
      ${c ? b`
            <section class="kia-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="kia-card-hdr" style="margin-bottom:0;">
                <span class="kia-eyebrow">CABIN SEATS &amp; COMFORT</span>
                <span class="kia-badge ${N.cls}">${N.text}</span>
              </div>

              <!-- 4 Equal Preset Pills (Winter / Summer / Save / Clear) -->
              <div class="kia-grid-4">
                <button
                  class="kia-btn kia-pill-btn ${o ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${y.onPointerDown}
                  @pointermove=${y.onPointerMove}
                  @pointerup=${y.onPointerUp}
                  @pointercancel=${y.onPointerCancel}
                  @contextmenu=${y.onContextMenu}
                >
                  <ha-icon
                    icon=${o ? "mdi:content-save-outline" : "mdi:snowflake-melt"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-orange)"
                  ></ha-icon>
                  Winter
                </button>

                <button
                  class="kia-btn kia-pill-btn ${o ? "active-sky" : ""}"
                  style="height:34px;font-size:10px;"
                  @pointerdown=${E.onPointerDown}
                  @pointermove=${E.onPointerMove}
                  @pointerup=${E.onPointerUp}
                  @pointercancel=${E.onPointerCancel}
                  @contextmenu=${E.onContextMenu}
                >
                  <ha-icon
                    icon=${o ? "mdi:content-save-outline" : "mdi:weather-sunny"}
                    style="--mdc-icon-size:13px;color:var(--kia-accent-sky)"
                  ></ha-icon>
                  Summer
                </button>

                <button
                  class="kia-btn kia-pill-btn ${o ? "active-amber" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), t.setEntityValue(
      "switch",
      "climate_preset_save_mode",
      !o,
      `input_boolean.${e}_preset_save_mode`
    );
  }}
                >
                  <ha-icon
                    icon=${o ? "mdi:close" : "mdi:content-save-edit-outline"}
                    style="--mdc-icon-size:13px;color:${o ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}"
                  ></ha-icon>
                  ${o ? "Cancel" : "Save"}
                </button>

                <button
                  class="kia-btn kia-pill-btn"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), t.callCockpit("apply_comfort_preset", { preset: "clear" });
  }}
                >
                  <ha-icon icon="mdi:close-circle-outline" style="--mdc-icon-size:13px"></ha-icon>
                  Clear
                </button>
              </div>

              <!-- 2x2 Seat Grid -->
              <div class="kia-grid-2">
                ${p.map((x) => {
    const w = t.str(x.sel, "Off"), v = t.str(x.live, "Off"), O = f(v), T = w.includes("Heat"), R = w.includes("Cool"), M = w.startsWith("High") ? 3 : w.startsWith("Medium") ? 2 : w.startsWith("Low") ? 1 : 0, B = M === 0 ? "OFF" : `${M === 3 ? "HI" : M === 2 ? "MED" : "LO"} ${T ? "HEAT" : "COOL"}`, H = T ? "var(--kia-accent-orange)" : R ? "var(--kia-accent-sky)" : "var(--kia-text-muted)";
    return b`
                    <div class="seat-box ${T ? "heat" : R ? "cool" : ""}">
                      <button
                        class="kia-btn seat-top-btn"
                        title="Tap to turn ${x.name} off"
                        @click=${() => {
      l(a, "light"), t.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "off" });
    }}
                      >
                        <div>
                          <div style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;">
                            ${O ? b`<span style="width:5px;height:5px;border-radius:50%;background:var(--kia-accent-emerald);display:inline-block;"></span>` : h}
                            ${x.name}
                          </div>
                          <div class="seat-bars">
                            ${[1, 2, 3].map(
      (G) => b`<span class="seat-bar" style="background:${G <= M ? H : "var(--kia-border)"}"></span>`
    )}
                          </div>
                        </div>
                        <span style="font-size:9.5px;font-weight:900;color:${H};white-space:nowrap;">${B}</span>
                      </button>

                      <div class="kia-grid-2" style="gap:6px;">
                        <button
                          class="kia-btn seat-act ${R ? "active-sky" : ""}"
                          @click=${() => {
      l(a, "light"), t.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "cool" });
    }}
                        >
                          <ha-icon icon="mdi:snowflake" style="--mdc-icon-size:13px"></ha-icon>
                          Cool
                        </button>
                        <button
                          class="kia-btn seat-act ${T ? "active-orange" : ""}"
                          @click=${() => {
      l(a, "light"), t.callCockpit("cycle_seat_climate", { seat_entity: x.sel, mode: "heat" });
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
    l(a, "light"), t.callCockpit("cycle_steering_heat");
  }}
                >
                  <ha-icon icon="mdi:steering" style="--mdc-icon-size:14px"></ha-icon>
                  Wheel: ${u}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${m ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), t.hass.callService("switch", m ? "turn_off" : "turn_on", { entity_id: k });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-front" style="--mdc-icon-size:14px"></ha-icon>
                  Front ${m ? "On" : "Off"}
                </button>

                <button
                  class="kia-btn kia-pill-btn ${$ ? "active-orange" : ""}"
                  style="height:34px;font-size:10px;"
                  @click=${() => {
    l(a, "light"), t.hass.callService("switch", $ ? "turn_off" : "turn_on", { entity_id: _ });
  }}
                >
                  <ha-icon icon="mdi:car-defrost-rear" style="--mdc-icon-size:14px"></ha-icon>
                  Rear ${$ ? "On" : "Off"}
                </button>
              </div>

              <!-- Start / Apply & Stop CTA Row -->
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    l(a, "medium"), t.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon
                    icon=${r.startsWith("Starting Climate") ? "mdi:cloud-sync-outline" : "mdi:play-circle-outline"}
                    style="--mdc-icon-size:17px"
                  ></ha-icon>
                  ${r.startsWith("Starting Climate") ? r : i ? g > 0 ? `Apply ${s}${t.tempUnit} · ${g} Preset${g === 1 ? "" : "s"}` : `Apply ${s}${t.tempUnit} Climate` : g > 0 ? `Start ${s}${t.tempUnit} · ${g} Preset${g === 1 ? "" : "s"}` : `Start Cabin ${s}${t.tempUnit}`}
                </button>

                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    l(a, "medium"), t.callCockpit("hybrid_climate_stop");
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
          ` : b`
            <section class="kia-card">
              <div class="cta-row">
                <button
                  class="kia-btn cta-start"
                  @click=${() => {
    l(a, "medium"), t.callCockpit("hybrid_climate_start");
  }}
                >
                  <ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:17px"></ha-icon>
                  Start Cabin ${s}${t.tempUnit}
                </button>
                <button
                  class="kia-btn cta-stop"
                  @click=${() => {
    l(a, "medium"), t.callCockpit("hybrid_climate_stop");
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
            <div class="telem-val">${Number.isFinite(n) ? `${Math.round(n)}${t.tempUnit}` : "—"}</div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">HVAC</div>
            <div class="telem-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-muted)"}">
              ${i ? "Active" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Defrost</div>
            <div class="telem-val" style="color:${C ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${C ? "On" : "Off"}
            </div>
          </div>
          <div class="telem-pill">
            <div class="telem-lbl">Wheel</div>
            <div class="telem-val" style="color:${D ? "var(--kia-accent-orange)" : "var(--kia-text-muted)"}">
              ${D ? "Warm" : "Off"}
            </div>
          </div>
          ${p.map((x) => {
    const w = t.str(x.live, "Off"), v = f(w);
    return b`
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
function Be(a, t) {
  const e = t.prefix, i = t.charging, s = t.pluggedIn, n = t.num(`sensor.${e}_ev_charging_power`, 0), r = t.cockpitNum("sensor", "evse_power", 0, `sensor.${e}_evse_power`), c = i ? Math.max(n, r) : r, o = Math.round(t.num(`number.${e}_ac_charging_limit`, 80)), p = Math.round(t.num(`number.${e}_dc_charging_limit`, 80)), d = t.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${e}_energy_to_limit`), u = t.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${e}_cost_to_limit`), k = t.cockpitStr("select", "ac_charging_current", "100%", `input_select.${e}_ac_current_level`), _ = t.cockpitStr("select", "off_peak_charging_mode", "Off", `input_select.${e}_off_peak_mode`), m = ct(
    t.cockpitStr("time", "off_peak_window_start", "00:00:00", `input_datetime.${e}_off_peak_start`),
    "00:00"
  ), $ = ct(
    t.cockpitStr("time", "off_peak_window_end", "06:00:00", `input_datetime.${e}_off_peak_end`),
    "06:00"
  ), f = (g, y) => {
    l(a, "light");
    const E = Math.max(50, Math.min(100, y));
    t.callCockpit("safe_action", {
      target_action: "number.set_value",
      target_entity: g,
      action_data: { value: E }
    });
  };
  return b`
    <div class="kia-studio">
      <!-- Charging Status & Start/Stop Control -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">ENERGY &amp; CHARGING</span>
          <span class="kia-badge ${i ? "emerald" : s ? "sky" : ""}">
            ${i ? `${c.toFixed(1)} kW LIVE` : s ? "PLUGGED IN" : "UNPLUGGED"}
          </span>
        </div>

        <div class="kia-grid-2" style="margin-bottom:9px;">
          <div class="kia-tile">
            <div class="kia-tile-cap">TO ACTIVE CAP</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">+${d.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">Est. ${t.currency}${u.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">LIVE POWER</div>
            <div class="kia-tile-val" style="color:${i ? "var(--kia-accent-emerald)" : "var(--kia-text-primary)"}">
              ${c.toFixed(1)} kW
            </div>
            <div class="kia-tile-sub">${i ? "Active Delivery" : s ? "Standby" : "Disconnected"}</div>
          </div>
        </div>

        <div class="kia-grid-2">
          <button
            class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
            @click=${() => {
    l(a, "medium"), t.callCockpit("safe_action", {
      target_action: i ? "switch.turn_off" : "switch.turn_on",
      target_entity: `switch.${e}_ev_charging`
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
    l(a, "light"), t.callCockpit("charge_port_action", { action_type: "open" });
  }}
            >
              Open Port
            </button>
            <button
              class="kia-btn kia-pill-btn"
              @click=${() => {
    l(a, "light"), t.callCockpit("charge_port_action", { action_type: "close" });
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
              @click=${() => f(`number.${e}_ac_charging_limit`, 80)}
            >
              AC 80%
            </button>
            <button
              class="kia-btn kia-badge emerald"
              @click=${() => f(`number.${e}_ac_charging_limit`, 100)}
            >
              AC 100%
            </button>
          </div>
        </div>

        <div class="kia-grid-2">
          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">AC HOME LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${e}_ac_charging_limit`, o - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${o}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${e}_ac_charging_limit`, o + 10)}>
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
            </div>
          </div>

          <div class="kia-tile" style="padding:10px;">
            <div class="kia-tile-cap" style="margin-bottom:7px;">DC FAST LIMIT</div>
            <div class="kia-stepper">
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${e}_dc_charging_limit`, p - 10)}>
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}%</span>
              <button class="kia-btn kia-step-btn" @click=${() => f(`number.${e}_dc_charging_limit`, p + 10)}>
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
          <span class="kia-badge sky">${k}</span>
        </div>
        <div class="kia-grid-3">
          ${["100%", "90%", "60%"].map(
    (g) => b`
              <button
                class="kia-btn kia-pill-btn ${k === g ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), t.callCockpit("set_charge_current", { level: g });
    }}
              >
                ${g}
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
    (g) => b`
              <button
                class="kia-btn kia-pill-btn ${_ === g ? "active-emerald" : ""}"
                style="font-size:10px;padding:0 6px;"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "off_peak_charging_mode", g, `input_select.${e}_off_peak_mode`);
    }}
              >
                ${g === "Prefer Off-Peak" ? "Prefer TOU" : g}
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
    l(a, "light"), t.callCockpit("shift_off_peak_time", { boundary: "start", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${m}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.callCockpit("shift_off_peak_time", { boundary: "start", minutes: 30 });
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
    l(a, "light"), t.callCockpit("shift_off_peak_time", { boundary: "end", minutes: -30 });
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${$}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.callCockpit("shift_off_peak_time", { boundary: "end", minutes: 30 });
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
    l(a, "medium"), t.callCockpit("apply_off_peak_schedule", { mode: _ });
  }}
        >
          <ha-icon icon="mdi:calendar-check-outline" style="--mdc-icon-size:16px"></ha-icon>
          Apply Off-Peak Schedule to Vehicle
        </button>
      </section>
    </div>
  `;
}
const Ge = ht`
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
function Ke(a, t) {
  const e = t.prefix, i = t.locked, s = t.num(`sensor.${e}_ev_battery_level`), n = t.num(`sensor.${e}_ev_range`), r = Number.isFinite(s) && s > 0, c = Number.isFinite(n) && n >= 0, o = t.charging && t.num(`sensor.${e}_ev_charging_power`, 0) > 25, p = Math.round(t.num(o ? `number.${e}_dc_charging_limit` : `number.${e}_ac_charging_limit`, 80)), d = r && c ? Math.max(Math.round(n), Math.round(n * (100 / s))) : NaN, u = Number.isFinite(d) ? Math.round(d * (p / 100)) : NaN, k = t.cockpitNum("sensor", "energy_to_limit", 0, `sensor.${e}_energy_to_limit`), _ = t.cockpitNum("sensor", "cost_to_limit", 0, `sensor.${e}_cost_to_limit`), m = t.num(`sensor.${e}_odometer`), $ = t.num(`sensor.${e}_car_battery_level`), f = t.num(`sensor.${e}_dtc_count`), g = t.num(`sensor.${e}_ev_state_of_health_battery`), y = t.str(`sensor.${e}_next_service`, "—"), E = re(t.str(`sensor.${e}_last_updated_at`)), S = Number.isFinite(f) && f > 0 || Number.isFinite($) && $ < 65, N = [
    { l: "Front Left", e: `binary_sensor.${e}_front_left_door` },
    { l: "Front Right", e: `binary_sensor.${e}_front_right_door` },
    { l: "Rear Left", e: `binary_sensor.${e}_back_left_door` },
    { l: "Rear Right", e: `binary_sensor.${e}_back_right_door` }
  ].map((v) => ({ l: v.l, open: t.isOn(v.e) })), C = [
    { l: "Frunk", e: `binary_sensor.${e}_hood`, ic: "mdi:car" },
    { l: "Trunk", e: `binary_sensor.${e}_trunk`, ic: "mdi:car" },
    { l: "Sunroof", e: `binary_sensor.${e}_sunroof`, ic: "mdi:window-closed-variant" }
  ].filter((v) => t.has(v.e)).map((v) => ({ l: v.l, open: t.isOn(v.e), ic: v.ic })), x = t.has(`binary_sensor.${e}_tire_pressure_front_left`) && t.has(`binary_sensor.${e}_tire_pressure_front_right`) ? [
    { l: "FL", low: t.isOn(`binary_sensor.${e}_tire_pressure_front_left`) },
    { l: "FR", low: t.isOn(`binary_sensor.${e}_tire_pressure_front_right`) },
    { l: "RL", low: t.isOn(`binary_sensor.${e}_tire_pressure_rear_left`) },
    { l: "RR", low: t.isOn(`binary_sensor.${e}_tire_pressure_rear_right`) }
  ] : [{ l: "ALL 4 TIRES", low: t.isOn(`binary_sensor.${e}_tire_pressure_all`) }], w = N.filter((v) => v.open).length + C.filter((v) => v.open).length + x.filter((v) => v.low).length;
  return b`
    <div class="kia-studio">
      <!-- Lock / Unlock Pair -->
      <div class="kia-grid-2">
        <button
          class="kia-btn kia-pill-btn ${i ? "active-emerald" : ""}"
          style="height:40px;border-radius:999px;"
          @click=${() => {
    l(a, "medium"), t.callCockpit("safe_action", {
      target_action: "lock.lock",
      target_entity: `lock.${e}_door_lock`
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
    window.confirm(`Unlock ${t.vehicleName} doors?`) && (l(a, "medium"), t.callCockpit("safe_action", {
      target_action: "lock.unlock",
      target_entity: `lock.${e}_door_lock`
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
              ${Number.isFinite(u) ? u : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${t.distUnit}</span>
            </div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">FULL CAPACITY</div>
            <div class="kia-tile-val" style="font-size:19px;">
              ${Number.isFinite(d) ? d : "—"} <span style="font-size:11px;font-weight:600;color:var(--kia-text-muted)">${t.distUnit}</span>
            </div>
          </div>
        </div>
        ${k > 0 ? b`
              <div
                style="margin-top:9px;padding-top:8px;border-top:1px solid var(--kia-border-soft);display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--kia-text-secondary);"
              >
                <span>Needed to ${p}% Cap</span>
                <span class="kia-num" style="color:var(--kia-text-primary)">
                  +${k.toFixed(1)} kWh · ${t.currency}${_.toFixed(2)}
                </span>
              </div>
            ` : h}
      </section>

      <!-- Vehicle Vitals (Balanced 3x2) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE VITALS</span>
          <span class="kia-badge ${S ? "amber" : "emerald"}">${S ? "CHECK" : "ALL CLEAR"}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ODOMETER</div>
            <div class="kia-tile-val">${Number.isFinite(m) ? Math.round(m).toLocaleString() : "—"}</div>
            <div class="kia-tile-sub">${t.distUnit}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">12V AUX</div>
            <div class="kia-tile-val" style="color:${Number.isFinite($) && $ < 65 ? "var(--kia-accent-amber)" : "var(--kia-accent-emerald)"}">
              ${Number.isFinite($) ? `${Math.round($)}%` : "—"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite($) ? $ < 65 ? "Check" : "Nominal" : "Offline"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">${Number.isFinite(g) ? "PACK SOH" : "PORT"}</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">
              ${Number.isFinite(g) ? `${Math.round(g)}%` : t.pluggedIn ? "Plugged" : "Idle"}
            </div>
            <div class="kia-tile-sub">${Number.isFinite(g) ? "Health" : t.pluggedIn ? "Connected" : "Ready"}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">SERVICE</div>
            <div class="kia-tile-val">${y}</div>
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
            <div class="kia-tile-val" style="color:var(--kia-accent-purple)">${E}</div>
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
          ${N.map(
    (v) => b`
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

        ${C.length > 0 ? b`
              <div
                style="display:grid;grid-template-columns:repeat(${C.length},minmax(0,1fr));gap:6px;margin-top:6px;"
              >
                ${C.map(
    (v) => b`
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
            ` : h}

        <div
          style="display:grid;grid-template-columns:repeat(${x.length},minmax(0,1fr));gap:6px;margin-top:6px;"
        >
          ${x.map(
    (v) => b`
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
function Ye(a, t) {
  var T, R, M, B, H, G, L;
  const e = t.prefix, i = t.cockpitNum("sensor", "session_energy", 0, `sensor.${e}_session_kwh`), s = t.cockpitNum("sensor", "session_cost", 0, `sensor.${e}_session_cost`), n = t.cockpitNum("sensor", "session_range_added", 0, `sensor.${e}_session_range_added`), r = t.cockpitEntity("sensor", "session_energy", `sensor.${e}_session_kwh`), c = String((r ? (R = (T = t.raw(r)) == null ? void 0 : T.attributes) == null ? void 0 : R.source : void 0) || "Vehicle"), o = !!(r && ((B = (M = t.raw(r)) == null ? void 0 : M.attributes) != null && B.active)) || t.charging, p = t.cockpitEntity("sensor", "monthly_energy", `sensor.${e}_monthly_kwh`), d = t.cockpitEntity("sensor", "monthly_cost", `sensor.${e}_monthly_cost`), u = (p ? (H = t.raw(p)) == null ? void 0 : H.attributes : void 0) || {}, k = (d ? (G = t.raw(d)) == null ? void 0 : G.attributes : void 0) || {}, _ = Number(u.week_kwh ?? t.num(`input_number.${e}_week_kwh`, 0)), m = t.cockpitNum("sensor", "monthly_energy", 0, `sensor.${e}_monthly_kwh`), $ = Number(u.year_kwh ?? t.num(`input_number.${e}_year_kwh`, 0)), f = Number(u.month_sessions ?? t.num(`input_number.${e}_month_sessions`, 0)), g = Number(k.week_cost ?? t.num(`input_number.${e}_week_cost`, 0)), y = t.cockpitNum("sensor", "monthly_cost", 0, `sensor.${e}_monthly_cost`), E = Number(k.year_cost ?? t.num(`input_number.${e}_year_cost`, 0)), S = t.cockpitEntity("sensor", "driving_efficiency", `sensor.${e}_efficiency`), N = S ? t.num(S, 0) : 0, C = (S ? (L = t.raw(S)) == null ? void 0 : L.attributes : void 0) || {}, D = Number(C.charge_efficiency ?? 0.9), x = Number(C.electricity_rate ?? 0.15), w = Math.max(
    t.num(`sensor.${e}_ev_charging_power`, 0),
    t.cockpitNum("sensor", "evse_power", 0, `sensor.${e}_evse_power`)
  ), v = w > 25 ? 240 : 12, O = Math.max(0, Math.min(100, w / v * 100));
  return b`
    <div class="kia-studio">
      <!-- Live / Last Session Summary -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">${o ? "LIVE CHARGING SESSION" : "LAST CHARGING SESSION"}</span>
          <span class="kia-badge ${o ? "emerald" : "sky"}">${c.toUpperCase()}</span>
        </div>
        <div class="kia-grid-3">
          <div class="kia-tile">
            <div class="kia-tile-cap">ENERGY</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${i.toFixed(1)} kWh</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">COST</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-emerald)">${t.currency}${s.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">RANGE ADDED</div>
            <div class="kia-tile-val">+${Math.round(n)} ${t.distUnit}</div>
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
          <div class="power-bar-fill" style="width:${O}%;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;font-weight:700;color:var(--kia-text-muted);">
          <span>0 kW</span>
          <span>${w > 25 ? "DC Fast Curve (0–240 kW)" : "AC Level 2 Scale (0–12 kW)"}</span>
          <span>${v} kW</span>
        </div>
        <svg viewBox="0 0 280 42" style="width:100%;height:42px;margin-top:6px;display:block;">
          ${Y`
            <defs>
              <linearGradient id="kiaKwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M 0 38 L 40 ${38 - O * 0.25} L 120 ${38 - O * 0.32} L 200 ${38 - O * 0.34} L 280 ${38 - O * 0.32} L 280 42 L 0 42 Z" fill="url(#kiaKwFill)" />
            <path d="M 0 38 L 40 ${38 - O * 0.25} L 120 ${38 - O * 0.32} L 200 ${38 - O * 0.34} L 280 ${38 - O * 0.32}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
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
            <div class="kia-tile-sub">${t.currency}${g.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">THIS MONTH</div>
            <div class="kia-tile-val" style="color:var(--kia-accent-sky)">${m.toFixed(1)} kWh</div>
            <div class="kia-tile-sub">${t.currency}${y.toFixed(2)}</div>
          </div>
          <div class="kia-tile">
            <div class="kia-tile-cap">YEAR TO DATE</div>
            <div class="kia-tile-val">${$.toFixed(0)} kWh</div>
            <div class="kia-tile-sub">${t.currency}${E.toFixed(2)}</div>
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
          <div class="kia-tile-sub">${t.distUnit}/kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">HOME RATE</div>
          <div class="kia-tile-val">${t.currency}${x.toFixed(3)}</div>
          <div class="kia-tile-sub">per kWh</div>
        </div>
        <div class="kia-card kia-tile">
          <div class="kia-tile-cap">AC EFFICIENCY</div>
          <div class="kia-tile-val">${Math.round(D * 100)}%</div>
          <div class="kia-tile-sub">Wall → Pack</div>
        </div>
      </div>
    </div>
  `;
}
function Xe(a, t) {
  const e = t.prefix, i = t.cockpitOn("switch", "departure_planner", `input_boolean.${e}_departure_enabled`), s = t.cockpitOn("switch", "departure_weekdays_only", `input_boolean.${e}_departure_weekdays`), n = t.cockpitStr("time", "departure_ready_by", "07:30:00", `input_datetime.${e}_ready_by`), r = ct(n), c = Math.round(t.cockpitNum("number", "departure_preconditioning_lead", 15, `input_number.${e}_departure_lead`)), o = Math.round(t.cockpitNum("number", "departure_target_temp", 70, `input_number.${e}_departure_temp`)), p = Math.round(t.cockpitNum("number", "departure_charge_buffer", 15, `input_number.${e}_departure_buffer`)), d = t.cockpitNum("number", "home_charge_rate", 9.6, `input_number.${e}_home_charge_kw`), u = ct(At(n, -c));
  return b`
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
    l(a, "medium"), t.setEntityValue("switch", "departure_planner", !i, `input_boolean.${e}_departure_enabled`);
  }}
          >
            <ha-icon icon=${i ? "mdi:check-circle-outline" : "mdi:clock-outline"} style="--mdc-icon-size:15px"></ha-icon>
            ${i ? "Planner Enabled" : "Enable Planner"}
          </button>

          <button
            class="kia-btn kia-pill-btn ${s ? "active-sky" : ""}"
            @click=${() => {
    l(a, "light"), t.setEntityValue("switch", "departure_weekdays_only", !s, `input_boolean.${e}_departure_weekdays`);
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
    l(a, "light"), t.setEntityValue("time", "departure_ready_by", At(n, -15), `input_datetime.${e}_ready_by`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${r}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.setEntityValue("time", "departure_ready_by", At(n, 15), `input_datetime.${e}_ready_by`);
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
    l(a, "light"), t.setEntityValue("number", "departure_target_temp", Math.max(62, o - 1), `input_number.${e}_departure_temp`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${o}${t.tempUnit}</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.setEntityValue("number", "departure_target_temp", Math.min(82, o + 1), `input_number.${e}_departure_temp`);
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
    l(a, "light"), t.setEntityValue("number", "departure_preconditioning_lead", Math.max(5, c - 5), `input_number.${e}_departure_lead`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${c}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.setEntityValue("number", "departure_preconditioning_lead", Math.min(60, c + 5), `input_number.${e}_departure_lead`);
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
    l(a, "light"), t.setEntityValue("number", "departure_charge_buffer", Math.max(0, p - 5), `input_number.${e}_departure_buffer`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:15px"></ha-icon>
              </button>
              <span class="kia-step-val">${p}m</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.setEntityValue("number", "departure_charge_buffer", Math.min(60, p + 5), `input_number.${e}_departure_buffer`);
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
    l(a, "light"), t.setEntityValue("number", "home_charge_rate", Math.max(1.4, Number((d - 0.4).toFixed(1))), `input_number.${e}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:minus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
              <span class="kia-step-val" style="font-size:11.5px;">${d.toFixed(1)} kW</span>
              <button
                class="kia-btn kia-step-btn"
                @click=${() => {
    l(a, "light"), t.setEntityValue("number", "home_charge_rate", Math.min(19.2, Number((d + 0.4).toFixed(1))), `input_number.${e}_home_charge_kw`);
  }}
              >
                <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              </button>
            </div>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--kia-text-secondary);text-align:center;padding:4px 0;">
          Preconditioning starts at <strong style="color:var(--kia-accent-sky)">${u}</strong>
          (${o}${t.tempUnit}) · Charging finishes ${p}m before
          <strong style="color:var(--kia-accent-emerald)">${r}</strong>.
        </div>
      </section>
    </div>
  `;
}
function qe(a, t) {
  var p, d;
  const e = t.prefix, i = t.raw(`device_tracker.${e}_location`), s = (i == null ? void 0 : i.state) || "Offline", n = Number((p = i == null ? void 0 : i.attributes) == null ? void 0 : p.latitude), r = Number((d = i == null ? void 0 : i.attributes) == null ? void 0 : d.longitude), c = Number.isFinite(n) && Number.isFinite(r), o = c ? `https://maps.google.com/?q=${n},${r}` : "";
  return b`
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
              ${c ? `${n.toFixed(4)}, ${r.toFixed(4)}` : "Unavailable"}
            </div>
          </div>
        </div>

        ${c ? b`
              <a
                class="kia-btn kia-pill-btn active-sky map-link"
                href=${o}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon icon="mdi:map-search-outline" style="--mdc-icon-size:16px"></ha-icon>
                Open Directions in Maps
              </a>
            ` : h}

        <div class="kia-grid-3">
          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
    l(a, "medium"), t.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${e}_start_hazard_lights`
    });
  }}
          >
            <ha-icon icon="mdi:car-light-alert" style="--mdc-icon-size:15px;color:var(--kia-accent-amber)"></ha-icon>
            Flash
          </button>

          <button
            class="kia-btn kia-pill-btn"
            @click=${() => {
    l(a, "medium"), t.callCockpit("safe_action", {
      target_action: "button.press",
      target_entity: `button.${e}_start_horn_and_lights`
    });
  }}
          >
            <ha-icon icon="mdi:bullhorn-outline" style="--mdc-icon-size:15px;color:var(--kia-accent-orange)"></ha-icon>
            Horn
          </button>

          <button
            class="kia-btn kia-pill-btn active-sky"
            @click=${() => {
    l(a, "medium"), t.callCockpit("refresh_vehicle");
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
function Qe(a, t) {
  const e = t.prefix, i = t.themeMode, s = t.cockpitStr("select", "charge_animation_style", "Wallbox", `input_select.${e}_charge_anim_style`), n = t.cockpitStr("select", "closure_indicator_style", "Silhouette Pins", `input_select.${e}_closure_style`), r = t.cockpitStr("select", "charge_port_side", "Left", `input_select.${e}_port_side`), c = t.cockpitOn("switch", "calibrate_charge_port_crosshair", `input_boolean.${e}_calibrate_port`), o = t.cockpitNum("number", "charge_port_x_offset", 27.6, `input_number.${e}_port_x`), p = t.cockpitNum("number", "charge_port_y_offset", 46, `input_number.${e}_port_y`), d = t.currency, u = t.cockpitOn("switch", "alerts", `input_boolean.${e}_notifications`), k = Math.round(t.cockpitNum("number", "low_12v_warning_threshold", 60, `input_number.${e}_low_12v`)), _ = [
    { id: "ev9", label: "EV9" },
    { id: "ev6", label: "EV6" },
    { id: "niro_ev", label: "Niro EV" },
    { id: "ev3", label: "EV3" }
  ];
  return b`
    <div class="kia-studio">
      <!-- Vehicle Model Pickers (4 equal buttons, model names only) -->
      <section class="kia-card">
        <div class="kia-card-hdr">
          <span class="kia-eyebrow">VEHICLE MODEL</span>
          <span class="kia-badge sky">${t.vehicleName}</span>
        </div>
        <div class="kia-grid-4">
          ${_.map(
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${t.vehicleName.toLowerCase() === m.label.toLowerCase() ? "active-sky" : ""}"
                @click=${() => {
      l(a, "medium"), t.callCockpit("apply_model_preset", { model: m.id });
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
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${i === m ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "theme_mode", m, `input_select.${e}_theme_mode`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>

        <div class="kia-grid-3">
          ${["Wallbox", "Tether", "Beacon"].map(
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${s === m ? "active-emerald" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "charge_animation_style", m, `input_select.${e}_charge_anim_style`);
    }}
              >
                ${m}
              </button>
            `
  )}
        </div>

        <div class="kia-grid-2">
          ${["Silhouette Pins", "Universal Pill"].map(
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${n === m ? "active-sky" : ""}"
                style="font-size:10.5px;"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "closure_indicator_style", m, `input_select.${e}_closure_style`);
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
            class="kia-btn kia-badge ${c ? "amber" : ""}"
            @click=${() => {
    l(a, "light"), t.setEntityValue("switch", "calibrate_charge_port_crosshair", !c, `input_boolean.${e}_calibrate_port`);
  }}
          >
            ${c ? "Crosshair ON" : "Crosshair OFF"}
          </button>
        </div>

        <div class="kia-grid-2">
          ${["Left", "Right"].map(
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${r === m ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "charge_port_side", m, `input_select.${e}_port_side`);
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
            <span class="kia-num">${o.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.4"
            .value=${String(o)}
            @change=${(m) => {
    const $ = Number(m.target.value);
    t.setEntityValue("number", "charge_port_x_offset", $, `input_number.${e}_port_x`);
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
    const $ = Number(m.target.value);
    t.setEntityValue("number", "charge_port_y_offset", $, `input_number.${e}_port_y`);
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
    l(a, "light"), t.setEntityValue("switch", "alerts", !u, `input_boolean.${e}_notifications`);
  }}
          >
            ${u ? "Alerts ON" : "Alerts OFF"}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
          ${["$", "€", "£", "C$", "A$"].map(
    (m) => b`
              <button
                class="kia-btn kia-pill-btn ${d === m ? "active-sky" : ""}"
                @click=${() => {
      l(a, "light"), t.setEntityValue("select", "currency", m, `input_select.${e}_currency`);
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
            <span class="kia-num">${k}%</span>
          </div>
          <input
            type="range"
            min="30"
            max="80"
            step="5"
            .value=${String(k)}
            @change=${(m) => {
    const $ = Number(m.target.value);
    t.setEntityValue("number", "low_12v_warning_threshold", $, `input_number.${e}_low_12v`);
  }}
          />
        </div>
      </section>
    </div>
  `;
}
var Ze = Object.defineProperty, Je = Object.getOwnPropertyDescriptor, Mt = (a, t, e, i) => {
  for (var s = i > 1 ? void 0 : i ? Je(t, e) : t, n = a.length - 1, r; n >= 0; n--)
    (r = a[n]) && (s = (i ? r(t, e, s) : r(s)) || s);
  return i && s && Ze(t, e, s), s;
};
let lt = class extends st {
  setConfig(a) {
    this.config = {
      vehicle_prefix: "ev9",
      vehicle_name: "EV9",
      hero_image: "/local/ev9/hero.png",
      theme_mode: "Auto",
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
    const t = new Qt(this.hass, this.config);
    this._syncThemeAttr(t.themeMode);
  }
  _syncThemeAttr(a) {
    a === "Light" || a === "Dark" ? this.getAttribute("theme-mode") !== a && this.setAttribute("theme-mode", a) : this.hasAttribute("theme-mode") && this.removeAttribute("theme-mode");
  }
  render() {
    if (!this.hass || !this.config) return b``;
    const a = new Qt(this.hass, this.config);
    switch (this.config.view || "cockpit") {
      case "climate":
        return je(this, a);
      case "charging":
        return Be(this, a);
      case "diagnostics":
        return Ke(this, a);
      case "analytics":
        return Ye(this, a);
      case "departure":
        return Xe(this, a);
      case "location":
        return qe(this, a);
      case "config":
        return Qe(this, a);
      case "cockpit":
      default:
        return Ie(this, a);
    }
  }
};
lt.styles = [
  Fe,
  De,
  We,
  Ge
];
Mt([
  ne({ attribute: !1 })
], lt.prototype, "hass", 2);
Mt([
  ne({ attribute: !1 })
], lt.prototype, "config", 2);
lt = Mt([
  Re("kia-ev-cockpit-card")
], lt);
const ti = [
  { title: "Climate & Comfort Systems", path: "climate", icon: "mdi:fan" },
  { title: "Energy & Charging Studio", path: "charging", icon: "mdi:ev-station" },
  { title: "Vehicle Diagnostics & Health", path: "diagnostics", icon: "mdi:car-info" },
  { title: "Energy & Charging Analytics", path: "analytics", icon: "mdi:chart-areaspline" },
  { title: "Departure Planner", path: "departure", icon: "mdi:clock-outline" },
  { title: "Vehicle Location & Quick Find", path: "location", icon: "mdi:map-marker-outline" },
  { title: "Dashboard Configuration", path: "config", icon: "mdi:tune-variant" }
];
class ei extends HTMLElement {
  static async generateDashboard(t) {
    const e = (t == null ? void 0 : t.config) ?? {}, i = {
      type: "custom:kia-ev-cockpit-card",
      vehicle_prefix: e.vehicle_prefix || "ev9",
      vehicle_name: e.vehicle_name || "EV9",
      hero_image: e.hero_image || "/local/ev9/hero.png",
      theme_mode: e.theme_mode || "Auto"
    };
    return {
      title: `${e.vehicle_name || "Kia EV"} Cockpit`,
      views: [
        {
          title: "Cockpit",
          path: "cockpit",
          panel: !0,
          cards: [{ ...i, view: "cockpit" }]
        },
        ...ti.map((s) => ({
          title: s.title,
          path: s.path,
          icon: s.icon,
          subview: !0,
          panel: !0,
          cards: [{ ...i, view: s.path }]
        }))
      ]
    };
  }
}
customElements.get("ll-strategy-dashboard-kia-ev-cockpit") || customElements.define("ll-strategy-dashboard-kia-ev-cockpit", ei);
const gt = window;
gt.customCards = gt.customCards || [];
gt.customCards.some((a) => a.type === "kia-ev-cockpit-card") || gt.customCards.push({
  type: "kia-ev-cockpit-card",
  name: "Kia EV Cockpit",
  description: "Zero-YAML Adaptive Atelier Cockpit for Kia EVs (EV9, EV6, EV3, Niro EV) with 7 native HA subviews.",
  preview: !0
});
export {
  lt as KiaEvCockpitCard
};
