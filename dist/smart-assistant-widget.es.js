/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ht(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ee = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {}, Bt = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [], ve = () => {
}, yr = () => !1, Nn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), dn = (e) => e.startsWith("onUpdate:"), oe = Object.assign, Js = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Yi = Object.prototype.hasOwnProperty, W = (e, t) => Yi.call(e, t), A = Array.isArray, Vt = (e) => wn(e) === "[object Map]", Er = (e) => wn(e) === "[object Set]", No = (e) => wn(e) === "[object Date]", M = (e) => typeof e == "function", le = (e) => typeof e == "string", rt = (e) => typeof e == "symbol", z = (e) => e !== null && typeof e == "object", Gs = (e) => (z(e) || M(e)) && M(e.then) && M(e.catch), xr = Object.prototype.toString, wn = (e) => xr.call(e), Xs = (e) => wn(e).slice(8, -1), is = (e) => wn(e) === "[object Object]", Qs = (e) => le(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, on = /* @__PURE__ */ ht(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ji = /* @__PURE__ */ ht(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
), ls = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Gi = /-\w/g, Ne = ls(
  (e) => e.replace(Gi, (t) => t.slice(1).toUpperCase())
), Xi = /\B([A-Z])/g, Pe = ls(
  (e) => e.replace(Xi, "-$1").toLowerCase()
), cs = ls((e) => e.charAt(0).toUpperCase() + e.slice(1)), Nt = ls(
  (e) => e ? `on${cs(e)}` : ""
), nt = (e, t) => !Object.is(e, t), jt = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, qn = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Zs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Ts = (e) => {
  const t = le(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let wo;
const On = () => wo || (wo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function as(e) {
  if (A(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = le(s) ? tl(s) : as(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (le(e) || z(e))
    return e;
}
const Qi = /;(?![^(]*\))/g, Zi = /:([^]+)/, el = /\/\*[^]*?\*\//g;
function tl(e) {
  const t = {};
  return e.replace(el, "").split(Qi).forEach((n) => {
    if (n) {
      const s = n.split(Zi);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Dt(e) {
  let t = "";
  if (le(e))
    t = e;
  else if (A(e))
    for (let n = 0; n < e.length; n++) {
      const s = Dt(e[n]);
      s && (t += s + " ");
    }
  else if (z(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const nl = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", sl = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", ol = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", rl = /* @__PURE__ */ ht(nl), il = /* @__PURE__ */ ht(sl), ll = /* @__PURE__ */ ht(ol), cl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", al = /* @__PURE__ */ ht(cl);
function Nr(e) {
  return !!e || e === "";
}
function ul(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = eo(e[s], t[s]);
  return n;
}
function eo(e, t) {
  if (e === t) return !0;
  let n = No(e), s = No(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = rt(e), s = rt(t), n || s)
    return e === t;
  if (n = A(e), s = A(t), n || s)
    return n && s ? ul(e, t) : !1;
  if (n = z(e), s = z(t), n || s) {
    if (!n || !s)
      return !1;
    const o = Object.keys(e).length, r = Object.keys(t).length;
    if (o !== r)
      return !1;
    for (const i in e) {
      const l = e.hasOwnProperty(i), c = t.hasOwnProperty(i);
      if (l && !c || !l && c || !eo(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
const wr = (e) => !!(e && e.__v_isRef === !0), we = (e) => le(e) ? e : e == null ? "" : A(e) || z(e) && (e.toString === xr || !M(e.toString)) ? wr(e) ? we(e.value) : JSON.stringify(e, Or, 2) : String(e), Or = (e, t) => wr(t) ? Or(e, t.value) : Vt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[bs(s, r) + " =>"] = o, n),
    {}
  )
} : Er(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bs(n))
} : rt(t) ? bs(t) : z(t) && !A(t) && !is(t) ? String(t) : t, bs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    rt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ue(e, ...t) {
  console.warn(`[Vue warn] ${e}`, ...t);
}
let Ie;
class fl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = Ie, !t && Ie && (this.index = (Ie.scopes || (Ie.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ie;
      try {
        return Ie = this, t();
      } finally {
        Ie = n;
      }
    } else process.env.NODE_ENV !== "production" && Ue("cannot run an inactive effect scope.");
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ie, Ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ie = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const o = this.parent.scopes.pop();
        o && o !== this && (this.parent.scopes[this.index] = o, o.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function dl() {
  return Ie;
}
let Z;
const vs = /* @__PURE__ */ new WeakSet();
class Sr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ie && Ie.active && Ie.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, vs.has(this) && (vs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Vr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Oo(this), Cr(this);
    const t = Z, n = Be;
    Z = this, Be = !0;
    try {
      return this.fn();
    } finally {
      process.env.NODE_ENV !== "production" && Z !== this && Ue(
        "Active effect was not restored correctly - this is likely a Vue internal bug."
      ), Ar(this), Z = t, Be = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        so(t);
      this.deps = this.depsTail = void 0, Oo(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? vs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ks(this) && this.run();
  }
  get dirty() {
    return ks(this);
  }
}
let Dr = 0, rn, ln;
function Vr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ln, ln = e;
    return;
  }
  e.next = rn, rn = e;
}
function to() {
  Dr++;
}
function no() {
  if (--Dr > 0)
    return;
  if (ln) {
    let t = ln;
    for (ln = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; rn; ) {
    let t = rn;
    for (rn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Cr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ar(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), so(s), pl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function ks(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Tr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Tr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pn) || (e.globalVersion = pn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ks(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Z, s = Be;
  Z = e, Be = !0;
  try {
    Cr(e);
    const o = e.fn(e._value);
    (t.version === 0 || nt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    Z = n, Be = s, Ar(e), e.flags &= -3;
  }
}
function so(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = o), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      so(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function pl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Be = !0;
const kr = [];
function Ke() {
  kr.push(Be), Be = !1;
}
function We() {
  const e = kr.pop();
  Be = e === void 0 ? !0 : e;
}
function Oo(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Z;
    Z = void 0;
    try {
      t();
    } finally {
      Z = n;
    }
  }
}
let pn = 0;
class hl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class oo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  track(t) {
    if (!Z || !Be || Z === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Z)
      n = this.activeLink = new hl(Z, this), Z.deps ? (n.prevDep = Z.depsTail, Z.depsTail.nextDep = n, Z.depsTail = n) : Z.deps = Z.depsTail = n, Ir(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Z.depsTail, n.nextDep = void 0, Z.depsTail.nextDep = n, Z.depsTail = n, Z.deps === n && (Z.deps = s);
    }
    return process.env.NODE_ENV !== "production" && Z.onTrack && Z.onTrack(
      oe(
        {
          effect: Z
        },
        t
      )
    ), n;
  }
  trigger(t) {
    this.version++, pn++, this.notify(t);
  }
  notify(t) {
    to();
    try {
      if (process.env.NODE_ENV !== "production")
        for (let n = this.subsHead; n; n = n.nextSub)
          n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(
            oe(
              {
                effect: n.sub
              },
              t
            )
          );
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      no();
    }
  }
}
function Ir(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Ir(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
  }
}
const Is = /* @__PURE__ */ new WeakMap(), Ct = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Object iterate" : ""
), Ms = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""
), hn = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Array iterate" : ""
);
function be(e, t, n) {
  if (Be && Z) {
    let s = Is.get(e);
    s || Is.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new oo()), o.map = s, o.key = n), process.env.NODE_ENV !== "production" ? o.track({
      target: e,
      type: t,
      key: n
    }) : o.track();
  }
}
function st(e, t, n, s, o, r) {
  const i = Is.get(e);
  if (!i) {
    pn++;
    return;
  }
  const l = (c) => {
    c && (process.env.NODE_ENV !== "production" ? c.trigger({
      target: e,
      type: t,
      key: n,
      newValue: s,
      oldValue: o,
      oldTarget: r
    }) : c.trigger());
  };
  if (to(), t === "clear")
    i.forEach(l);
  else {
    const c = A(e), d = c && Qs(n);
    if (c && n === "length") {
      const u = Number(s);
      i.forEach((f, h) => {
        (h === "length" || h === hn || !rt(h) && h >= u) && l(f);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && l(i.get(n)), d && l(i.get(hn)), t) {
        case "add":
          c ? d && l(i.get("length")) : (l(i.get(Ct)), Vt(e) && l(i.get(Ms)));
          break;
        case "delete":
          c || (l(i.get(Ct)), Vt(e) && l(i.get(Ms)));
          break;
        case "set":
          Vt(e) && l(i.get(Ct));
          break;
      }
  }
  no();
}
function Mt(e) {
  const t = /* @__PURE__ */ F(e);
  return t === e ? t : (be(t, "iterate", hn), /* @__PURE__ */ Te(e) ? t : t.map(qe));
}
function us(e) {
  return be(e = /* @__PURE__ */ F(e), "iterate", hn), e;
}
function tt(e, t) {
  return /* @__PURE__ */ ze(e) ? zt(/* @__PURE__ */ bt(e) ? qe(t) : t) : qe(t);
}
const gl = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, (e) => tt(this, e));
  },
  concat(...e) {
    return Mt(this).concat(
      ...e.map((t) => A(t) ? Mt(t) : t)
    );
  },
  entries() {
    return ys(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
  },
  every(e, t) {
    return lt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return lt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => tt(this, s)),
      arguments
    );
  },
  find(e, t) {
    return lt(
      this,
      "find",
      e,
      t,
      (n) => tt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return lt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return lt(
      this,
      "findLast",
      e,
      t,
      (n) => tt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return lt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return lt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Es(this, "includes", e);
  },
  indexOf(...e) {
    return Es(this, "indexOf", e);
  },
  join(e) {
    return Mt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Es(this, "lastIndexOf", e);
  },
  map(e, t) {
    return lt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Qt(this, "pop");
  },
  push(...e) {
    return Qt(this, "push", e);
  },
  reduce(e, ...t) {
    return So(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return So(this, "reduceRight", e, t);
  },
  shift() {
    return Qt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return lt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Qt(this, "splice", e);
  },
  toReversed() {
    return Mt(this).toReversed();
  },
  toSorted(e) {
    return Mt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Mt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Qt(this, "unshift", e);
  },
  values() {
    return ys(this, "values", (e) => tt(this, e));
  }
};
function ys(e, t, n) {
  const s = us(e), o = s[t]();
  return s !== e && !/* @__PURE__ */ Te(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const ml = Array.prototype;
function lt(e, t, n, s, o, r) {
  const i = us(e), l = i !== e && !/* @__PURE__ */ Te(e), c = i[t];
  if (c !== ml[t]) {
    const f = c.apply(e, r);
    return l ? qe(f) : f;
  }
  let d = n;
  i !== e && (l ? d = function(f, h) {
    return n.call(this, tt(e, f), h, e);
  } : n.length > 2 && (d = function(f, h) {
    return n.call(this, f, h, e);
  }));
  const u = c.call(i, d, s);
  return l && o ? o(u) : u;
}
function So(e, t, n, s) {
  const o = us(e), r = o !== e && !/* @__PURE__ */ Te(e);
  let i = n, l = !1;
  o !== e && (r ? (l = s.length === 0, i = function(d, u, f) {
    return l && (l = !1, d = tt(e, d)), n.call(this, d, tt(e, u), f, e);
  }) : n.length > 3 && (i = function(d, u, f) {
    return n.call(this, d, u, f, e);
  }));
  const c = o[t](i, ...s);
  return l ? tt(e, c) : c;
}
function Es(e, t, n) {
  const s = /* @__PURE__ */ F(e);
  be(s, "iterate", hn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && /* @__PURE__ */ Yn(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), s[t](...n)) : o;
}
function Qt(e, t, n = []) {
  Ke(), to();
  const s = (/* @__PURE__ */ F(e))[t].apply(e, n);
  return no(), We(), s;
}
const _l = /* @__PURE__ */ ht("__proto__,__v_isRef,__isVue"), Mr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(rt)
);
function bl(e) {
  rt(e) || (e = String(e));
  const t = /* @__PURE__ */ F(this);
  return be(t, "has", e), t.hasOwnProperty(e);
}
class $r {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (o ? r ? Hr : Lr : r ? Fr : jr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const i = A(t);
    if (!o) {
      let c;
      if (i && (c = gl[n]))
        return c;
      if (n === "hasOwnProperty")
        return bl;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ he(t) ? t : s
    );
    if ((rt(n) ? Mr.has(n) : _l(n)) || (o || be(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ he(l)) {
      const c = i && Qs(n) ? l : l.value;
      return o && z(c) ? /* @__PURE__ */ Ps(c) : c;
    }
    return z(l) ? o ? /* @__PURE__ */ Ps(l) : /* @__PURE__ */ gn(l) : l;
  }
}
class Pr extends $r {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    const i = A(t) && Qs(n);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ ze(r);
      if (!/* @__PURE__ */ Te(s) && !/* @__PURE__ */ ze(s) && (r = /* @__PURE__ */ F(r), s = /* @__PURE__ */ F(s)), !i && /* @__PURE__ */ he(r) && !/* @__PURE__ */ he(s))
        return d ? (process.env.NODE_ENV !== "production" && Ue(
          `Set operation on key "${String(n)}" failed: target is readonly.`,
          t[n]
        ), !0) : (r.value = s, !0);
    }
    const l = i ? Number(n) < t.length : W(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ he(t) ? t : o
    );
    return t === /* @__PURE__ */ F(o) && (l ? nt(s, r) && st(t, "set", n, s, r) : st(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = W(t, n), o = t[n], r = Reflect.deleteProperty(t, n);
    return r && s && st(t, "delete", n, void 0, o), r;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!rt(n) || !Mr.has(n)) && be(t, "has", n), s;
  }
  ownKeys(t) {
    return be(
      t,
      "iterate",
      A(t) ? "length" : Ct
    ), Reflect.ownKeys(t);
  }
}
class Rr extends $r {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return process.env.NODE_ENV !== "production" && Ue(
      `Set operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
  deleteProperty(t, n) {
    return process.env.NODE_ENV !== "production" && Ue(
      `Delete operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
}
const vl = /* @__PURE__ */ new Pr(), yl = /* @__PURE__ */ new Rr(), El = /* @__PURE__ */ new Pr(!0), xl = /* @__PURE__ */ new Rr(!0), $s = (e) => e, Mn = (e) => Reflect.getPrototypeOf(e);
function Nl(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = /* @__PURE__ */ F(o), i = Vt(r), l = e === "entries" || e === Symbol.iterator && i, c = e === "keys" && i, d = o[e](...s), u = n ? $s : t ? zt : qe;
    return !t && be(
      r,
      "iterate",
      c ? Ms : Ct
    ), oe(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: f, done: h } = d.next();
          return h ? { value: f, done: h } : {
            value: l ? [u(f[0]), u(f[1])] : u(f),
            done: h
          };
        }
      }
    );
  };
}
function $n(e) {
  return function(...t) {
    if (process.env.NODE_ENV !== "production") {
      const n = t[0] ? `on key "${t[0]}" ` : "";
      Ue(
        `${cs(e)} operation ${n}failed: target is readonly.`,
        /* @__PURE__ */ F(this)
      );
    }
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function wl(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, i = /* @__PURE__ */ F(r), l = /* @__PURE__ */ F(o);
      e || (nt(o, l) && be(i, "get", o), be(i, "get", l));
      const { has: c } = Mn(i), d = t ? $s : e ? zt : qe;
      if (c.call(i, o))
        return d(r.get(o));
      if (c.call(i, l))
        return d(r.get(l));
      r !== i && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && be(/* @__PURE__ */ F(o), "iterate", Ct), o.size;
    },
    has(o) {
      const r = this.__v_raw, i = /* @__PURE__ */ F(r), l = /* @__PURE__ */ F(o);
      return e || (nt(o, l) && be(i, "has", o), be(i, "has", l)), o === l ? r.has(o) : r.has(o) || r.has(l);
    },
    forEach(o, r) {
      const i = this, l = i.__v_raw, c = /* @__PURE__ */ F(l), d = t ? $s : e ? zt : qe;
      return !e && be(c, "iterate", Ct), l.forEach((u, f) => o.call(r, d(u), d(f), i));
    }
  };
  return oe(
    n,
    e ? {
      add: $n("add"),
      set: $n("set"),
      delete: $n("delete"),
      clear: $n("clear")
    } : {
      add(o) {
        const r = /* @__PURE__ */ F(this), i = Mn(r), l = /* @__PURE__ */ F(o), c = !t && !/* @__PURE__ */ Te(o) && !/* @__PURE__ */ ze(o) ? l : o;
        return i.has.call(r, c) || nt(o, c) && i.has.call(r, o) || nt(l, c) && i.has.call(r, l) || (r.add(c), st(r, "add", c, c)), this;
      },
      set(o, r) {
        !t && !/* @__PURE__ */ Te(r) && !/* @__PURE__ */ ze(r) && (r = /* @__PURE__ */ F(r));
        const i = /* @__PURE__ */ F(this), { has: l, get: c } = Mn(i);
        let d = l.call(i, o);
        d ? process.env.NODE_ENV !== "production" && Do(i, l, o) : (o = /* @__PURE__ */ F(o), d = l.call(i, o));
        const u = c.call(i, o);
        return i.set(o, r), d ? nt(r, u) && st(i, "set", o, r, u) : st(i, "add", o, r), this;
      },
      delete(o) {
        const r = /* @__PURE__ */ F(this), { has: i, get: l } = Mn(r);
        let c = i.call(r, o);
        c ? process.env.NODE_ENV !== "production" && Do(r, i, o) : (o = /* @__PURE__ */ F(o), c = i.call(r, o));
        const d = l ? l.call(r, o) : void 0, u = r.delete(o);
        return c && st(r, "delete", o, void 0, d), u;
      },
      clear() {
        const o = /* @__PURE__ */ F(this), r = o.size !== 0, i = process.env.NODE_ENV !== "production" ? Vt(o) ? new Map(o) : new Set(o) : void 0, l = o.clear();
        return r && st(
          o,
          "clear",
          void 0,
          void 0,
          i
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((o) => {
    n[o] = Nl(o, e, t);
  }), n;
}
function fs(e, t) {
  const n = wl(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    W(n, o) && o in s ? n : s,
    o,
    r
  );
}
const Ol = {
  get: /* @__PURE__ */ fs(!1, !1)
}, Sl = {
  get: /* @__PURE__ */ fs(!1, !0)
}, Dl = {
  get: /* @__PURE__ */ fs(!0, !1)
}, Vl = {
  get: /* @__PURE__ */ fs(!0, !0)
};
function Do(e, t, n) {
  const s = /* @__PURE__ */ F(n);
  if (s !== n && t.call(e, s)) {
    const o = Xs(e);
    Ue(
      `Reactive ${o} contains both the raw and reactive versions of the same object${o === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const jr = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Al(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Cl(Xs(e));
}
// @__NO_SIDE_EFFECTS__
function gn(e) {
  return /* @__PURE__ */ ze(e) ? e : ds(
    e,
    !1,
    vl,
    Ol,
    jr
  );
}
// @__NO_SIDE_EFFECTS__
function Tl(e) {
  return ds(
    e,
    !1,
    El,
    Sl,
    Fr
  );
}
// @__NO_SIDE_EFFECTS__
function Ps(e) {
  return ds(
    e,
    !0,
    yl,
    Dl,
    Lr
  );
}
// @__NO_SIDE_EFFECTS__
function ot(e) {
  return ds(
    e,
    !0,
    xl,
    Vl,
    Hr
  );
}
function ds(e, t, n, s, o) {
  if (!z(e))
    return process.env.NODE_ENV !== "production" && Ue(
      `value cannot be made ${t ? "readonly" : "reactive"}: ${String(
        e
      )}`
    ), e;
  if (e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Al(e);
  if (r === 0)
    return e;
  const i = o.get(e);
  if (i)
    return i;
  const l = new Proxy(
    e,
    r === 2 ? s : n
  );
  return o.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function bt(e) {
  return /* @__PURE__ */ ze(e) ? /* @__PURE__ */ bt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Te(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Yn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ F(t) : e;
}
function kl(e) {
  return !W(e, "__v_skip") && Object.isExtensible(e) && qn(e, "__v_skip", !0), e;
}
const qe = (e) => z(e) ? /* @__PURE__ */ gn(e) : e, zt = (e) => z(e) ? /* @__PURE__ */ Ps(e) : e;
// @__NO_SIDE_EFFECTS__
function he(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ut(e) {
  return Il(e, !1);
}
function Il(e, t) {
  return /* @__PURE__ */ he(e) ? e : new Ml(e, t);
}
class Ml {
  constructor(t, n) {
    this.dep = new oo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ F(t), this._value = n ? t : qe(t), this.__v_isShallow = n;
  }
  get value() {
    return process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Te(t) || /* @__PURE__ */ ze(t);
    t = s ? t : /* @__PURE__ */ F(t), nt(t, n) && (this._rawValue = t, this._value = s ? t : qe(t), process.env.NODE_ENV !== "production" ? this.dep.trigger({
      target: this,
      type: "set",
      key: "value",
      newValue: t,
      oldValue: n
    }) : this.dep.trigger());
  }
}
function Ot(e) {
  return /* @__PURE__ */ he(e) ? e.value : e;
}
const $l = {
  get: (e, t, n) => t === "__v_raw" ? e : Ot(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return /* @__PURE__ */ he(o) && !/* @__PURE__ */ he(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Br(e) {
  return /* @__PURE__ */ bt(e) ? e : new Proxy(e, $l);
}
class Pl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new oo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Z !== this)
      return Vr(this, !0), !0;
    process.env.NODE_ENV;
  }
  get value() {
    const t = process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    return Tr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter ? this.setter(t) : process.env.NODE_ENV !== "production" && Ue("Write operation failed: computed value is readonly");
  }
}
// @__NO_SIDE_EFFECTS__
function Rl(e, t, n = !1) {
  let s, o;
  M(e) ? s = e : (s = e.get, o = e.set);
  const r = new Pl(s, o, n);
  return process.env.NODE_ENV, r;
}
const Pn = {}, Jn = /* @__PURE__ */ new WeakMap();
let wt;
function jl(e, t = !1, n = wt) {
  if (n) {
    let s = Jn.get(n);
    s || Jn.set(n, s = []), s.push(e);
  } else process.env.NODE_ENV !== "production" && !t && Ue(
    "onWatcherCleanup() was called when there was no active watcher to associate with."
  );
}
function Fl(e, t, n = ee) {
  const { immediate: s, deep: o, once: r, scheduler: i, augmentJob: l, call: c } = n, d = (C) => {
    (n.onWarn || Ue)(
      "Invalid watch source: ",
      C,
      "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types."
    );
  }, u = (C) => o ? C : /* @__PURE__ */ Te(C) || o === !1 || o === 0 ? pt(C, 1) : pt(C);
  let f, h, m, V, S = !1, q = !1;
  if (/* @__PURE__ */ he(e) ? (h = () => e.value, S = /* @__PURE__ */ Te(e)) : /* @__PURE__ */ bt(e) ? (h = () => u(e), S = !0) : A(e) ? (q = !0, S = e.some((C) => /* @__PURE__ */ bt(C) || /* @__PURE__ */ Te(C)), h = () => e.map((C) => {
    if (/* @__PURE__ */ he(C))
      return C.value;
    if (/* @__PURE__ */ bt(C))
      return u(C);
    if (M(C))
      return c ? c(C, 2) : C();
    process.env.NODE_ENV !== "production" && d(C);
  })) : M(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (m) {
      Ke();
      try {
        m();
      } finally {
        We();
      }
    }
    const C = wt;
    wt = f;
    try {
      return c ? c(e, 3, [V]) : e(V);
    } finally {
      wt = C;
    }
  } : (h = ve, process.env.NODE_ENV !== "production" && d(e)), t && o) {
    const C = h, X = o === !0 ? 1 / 0 : o;
    h = () => pt(C(), X);
  }
  const G = dl(), B = () => {
    f.stop(), G && G.active && Js(G.effects, f);
  };
  if (r && t) {
    const C = t;
    t = (...X) => {
      C(...X), B();
    };
  }
  let L = q ? new Array(e.length).fill(Pn) : Pn;
  const ae = (C) => {
    if (!(!(f.flags & 1) || !f.dirty && !C))
      if (t) {
        const X = f.run();
        if (o || S || (q ? X.some((ge, ie) => nt(ge, L[ie])) : nt(X, L))) {
          m && m();
          const ge = wt;
          wt = f;
          try {
            const ie = [
              X,
              // pass undefined as the old value when it's changed for the first time
              L === Pn ? void 0 : q && L[0] === Pn ? [] : L,
              V
            ];
            L = X, c ? c(t, 3, ie) : (
              // @ts-expect-error
              t(...ie)
            );
          } finally {
            wt = ge;
          }
        }
      } else
        f.run();
  };
  return l && l(ae), f = new Sr(h), f.scheduler = i ? () => i(ae, !1) : ae, V = (C) => jl(C, !1, f), m = f.onStop = () => {
    const C = Jn.get(f);
    if (C) {
      if (c)
        c(C, 4);
      else
        for (const X of C) X();
      Jn.delete(f);
    }
  }, process.env.NODE_ENV !== "production" && (f.onTrack = n.onTrack, f.onTrigger = n.onTrigger), t ? s ? ae(!0) : L = f.run() : i ? i(ae.bind(null, !0), !0) : f.run(), B.pause = f.pause.bind(f), B.resume = f.resume.bind(f), B.stop = B, B;
}
function pt(e, t = 1 / 0, n) {
  if (t <= 0 || !z(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ he(e))
    pt(e.value, t, n);
  else if (A(e))
    for (let s = 0; s < e.length; s++)
      pt(e[s], t, n);
  else if (Er(e) || Vt(e))
    e.forEach((s) => {
      pt(s, t, n);
    });
  else if (is(e)) {
    for (const s in e)
      pt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && pt(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const At = [];
function jn(e) {
  At.push(e);
}
function Fn() {
  At.pop();
}
let xs = !1;
function E(e, ...t) {
  if (xs) return;
  xs = !0, Ke();
  const n = At.length ? At[At.length - 1].component : null, s = n && n.appContext.config.warnHandler, o = Ll();
  if (s)
    Yt(
      s,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        e + t.map((r) => {
          var i, l;
          return (l = (i = r.toString) == null ? void 0 : i.call(r)) != null ? l : JSON.stringify(r);
        }).join(""),
        n && n.proxy,
        o.map(
          ({ vnode: r }) => `at <${Tn(n, r.type)}>`
        ).join(`
`),
        o
      ]
    );
  else {
    const r = [`[Vue warn]: ${e}`, ...t];
    o.length && r.push(`
`, ...Hl(o)), console.warn(...r);
  }
  We(), xs = !1;
}
function Ll() {
  let e = At[At.length - 1];
  if (!e)
    return [];
  const t = [];
  for (; e; ) {
    const n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    const s = e.component && e.component.parent;
    e = s && s.vnode;
  }
  return t;
}
function Hl(e) {
  const t = [];
  return e.forEach((n, s) => {
    t.push(...s === 0 ? [] : [`
`], ...Bl(n));
  }), t;
}
function Bl({ vnode: e, recurseCount: t }) {
  const n = t > 0 ? `... (${t} recursive calls)` : "", s = e.component ? e.component.parent == null : !1, o = ` at <${Tn(
    e.component,
    e.type,
    s
  )}`, r = ">" + n;
  return e.props ? [o, ...Ul(e.props), r] : [o + r];
}
function Ul(e) {
  const t = [], n = Object.keys(e);
  return n.slice(0, 3).forEach((s) => {
    t.push(...Ur(s, e[s]));
  }), n.length > 3 && t.push(" ..."), t;
}
function Ur(e, t, n) {
  return le(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ he(t) ? (t = Ur(e, /* @__PURE__ */ F(t.value), !0), n ? t : [`${e}=Ref<`, t, ">"]) : M(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ F(t), n ? t : [`${e}=`, t]);
}
function Kl(e, t) {
  process.env.NODE_ENV !== "production" && e !== void 0 && (typeof e != "number" ? E(`${t} is not a valid number - got ${JSON.stringify(e)}.`) : isNaN(e) && E(`${t} is NaN - the duration expression might be incorrect.`));
}
const ro = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function Yt(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    Sn(o, t, n);
  }
}
function Ye(e, t, n, s) {
  if (M(e)) {
    const o = Yt(e, t, n, s);
    return o && Gs(o) && o.catch((r) => {
      Sn(r, t, n);
    }), o;
  }
  if (A(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(Ye(e[r], t, n, s));
    return o;
  } else process.env.NODE_ENV !== "production" && E(
    `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`
  );
}
function Sn(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: i } = t && t.appContext.config || ee;
  if (t) {
    let l = t.parent;
    const c = t.proxy, d = process.env.NODE_ENV !== "production" ? ro[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const u = l.ec;
      if (u) {
        for (let f = 0; f < u.length; f++)
          if (u[f](e, c, d) === !1)
            return;
      }
      l = l.parent;
    }
    if (r) {
      Ke(), Yt(r, null, 10, [
        e,
        c,
        d
      ]), We();
      return;
    }
  }
  Wl(e, n, o, s, i);
}
function Wl(e, t, n, s = !0, o = !1) {
  if (process.env.NODE_ENV !== "production") {
    const r = ro[t];
    if (n && jn(n), E(`Unhandled error${r ? ` during execution of ${r}` : ""}`), n && Fn(), s)
      throw e;
    console.error(e);
  } else {
    if (o)
      throw e;
    console.error(e);
  }
}
const De = [];
let Ze = -1;
const Ut = [];
let _t = null, Ft = 0;
const Kr = /* @__PURE__ */ Promise.resolve();
let Gn = null;
const zl = 100;
function cn(e) {
  const t = Gn || Kr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ql(e) {
  let t = Ze + 1, n = De.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = De[s], r = mn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ps(e) {
  if (!(e.flags & 1)) {
    const t = mn(e), n = De[De.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= mn(n) ? De.push(e) : De.splice(ql(t), 0, e), e.flags |= 1, Wr();
  }
}
function Wr() {
  Gn || (Gn = Kr.then(Yr));
}
function zr(e) {
  A(e) ? Ut.push(...e) : _t && e.id === -1 ? _t.splice(Ft + 1, 0, e) : e.flags & 1 || (Ut.push(e), e.flags |= 1), Wr();
}
function Vo(e, t, n = Ze + 1) {
  for (process.env.NODE_ENV !== "production" && (t = t || /* @__PURE__ */ new Map()); n < De.length; n++) {
    const s = De[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || process.env.NODE_ENV !== "production" && io(t, s))
        continue;
      De.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function qr(e) {
  if (Ut.length) {
    const t = [...new Set(Ut)].sort(
      (n, s) => mn(n) - mn(s)
    );
    if (Ut.length = 0, _t) {
      _t.push(...t);
      return;
    }
    for (_t = t, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()), Ft = 0; Ft < _t.length; Ft++) {
      const n = _t[Ft];
      process.env.NODE_ENV !== "production" && io(e, n) || (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2);
    }
    _t = null, Ft = 0;
  }
}
const mn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Yr(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map());
  const t = process.env.NODE_ENV !== "production" ? (n) => io(e, n) : ve;
  try {
    for (Ze = 0; Ze < De.length; Ze++) {
      const n = De[Ze];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n))
          continue;
        n.flags & 4 && (n.flags &= -2), Yt(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; Ze < De.length; Ze++) {
      const n = De[Ze];
      n && (n.flags &= -2);
    }
    Ze = -1, De.length = 0, qr(e), Gn = null, (De.length || Ut.length) && Yr(e);
  }
}
function io(e, t) {
  const n = e.get(t) || 0;
  if (n > zl) {
    const s = t.i, o = s && Ri(s.type);
    return Sn(
      `Maximum recursive updates exceeded${o ? ` in component <${o}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return e.set(t, n + 1), !1;
}
let Me = !1;
const Co = (e) => {
  try {
    return Me;
  } finally {
    Me = e;
  }
}, Ln = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (On().__VUE_HMR_RUNTIME__ = {
  createRecord: Ns(Jr),
  rerender: Ns(Gl),
  reload: Ns(Xl)
});
const It = /* @__PURE__ */ new Map();
function Yl(e) {
  const t = e.type.__hmrId;
  let n = It.get(t);
  n || (Jr(t, e.type), n = It.get(t)), n.instances.add(e);
}
function Jl(e) {
  It.get(e.type.__hmrId).instances.delete(e);
}
function Jr(e, t) {
  return It.has(e) ? !1 : (It.set(e, {
    initialDef: Xn(t),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function Xn(e) {
  return ji(e) ? e.__vccOpts : e;
}
function Gl(e, t) {
  const n = It.get(e);
  n && (n.initialDef.render = t, [...n.instances].forEach((s) => {
    t && (s.render = t, Xn(s.type).render = t), s.renderCache = [], Me = !0, s.job.flags & 8 || s.update(), Me = !1;
  }));
}
function Xl(e, t) {
  const n = It.get(e);
  if (!n) return;
  t = Xn(t), Ao(n.initialDef, t);
  const s = [...n.instances];
  for (let o = 0; o < s.length; o++) {
    const r = s[o], i = Xn(r.type);
    let l = Ln.get(i);
    l || (i !== n.initialDef && Ao(i, t), Ln.set(i, l = /* @__PURE__ */ new Set())), l.add(r), r.appContext.propsCache.delete(r.type), r.appContext.emitsCache.delete(r.type), r.appContext.optionsCache.delete(r.type), r.ceReload ? (l.add(r), r.ceReload(t.styles), l.delete(r)) : r.parent ? ps(() => {
      r.job.flags & 8 || (Me = !0, r.parent.update(), Me = !1, l.delete(r));
    }) : r.appContext.reload ? r.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    ), r.root.ce && r !== r.root && r.root.ce._removeChildStyle(i);
  }
  zr(() => {
    Ln.clear();
  });
}
function Ao(e, t) {
  oe(e, t);
  for (const n in e)
    n !== "__file" && !(n in t) && delete e[n];
}
function Ns(e) {
  return (t, n) => {
    try {
      return e(t, n);
    } catch (s) {
      console.error(s), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let He, nn = [], Rs = !1;
function Dn(e, ...t) {
  He ? He.emit(e, ...t) : Rs || nn.push({ event: e, args: t });
}
function lo(e, t) {
  var n, s;
  He = e, He ? (He.enabled = !0, nn.forEach(({ event: o, args: r }) => He.emit(o, ...r)), nn = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((s = (n = window.navigator) == null ? void 0 : n.userAgent) != null && s.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((r) => {
    lo(r, t);
  }), setTimeout(() => {
    He || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Rs = !0, nn = []);
  }, 3e3)) : (Rs = !0, nn = []);
}
function Ql(e, t) {
  Dn("app:init", e, t, {
    Fragment: Ve,
    Text: Cn,
    Comment: pe,
    Static: Un
  });
}
function Zl(e) {
  Dn("app:unmount", e);
}
const ec = /* @__PURE__ */ co(
  "component:added"
  /* COMPONENT_ADDED */
), Gr = /* @__PURE__ */ co(
  "component:updated"
  /* COMPONENT_UPDATED */
), tc = /* @__PURE__ */ co(
  "component:removed"
  /* COMPONENT_REMOVED */
), nc = (e) => {
  He && typeof He.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !He.cleanupBuffer(e) && tc(e);
};
// @__NO_SIDE_EFFECTS__
function co(e) {
  return (t) => {
    Dn(
      e,
      t.appContext.app,
      t.uid,
      t.parent ? t.parent.uid : void 0,
      t
    );
  };
}
const sc = /* @__PURE__ */ Xr(
  "perf:start"
  /* PERFORMANCE_START */
), oc = /* @__PURE__ */ Xr(
  "perf:end"
  /* PERFORMANCE_END */
);
function Xr(e) {
  return (t, n, s) => {
    Dn(e, t.appContext.app, t.uid, t, n, s);
  };
}
function rc(e, t, n) {
  Dn(
    "component:emit",
    e.appContext.app,
    e,
    t,
    n
  );
}
let Ce = null, Qr = null;
function Qn(e) {
  const t = Ce;
  return Ce = e, Qr = e && e.type.__scopeId || null, t;
}
function Zr(e, t = Ce, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && ss(-1);
    const r = Qn(t);
    let i;
    try {
      i = e(...o);
    } finally {
      Qn(r), s._d && ss(1);
    }
    return process.env.NODE_ENV !== "production" && Gr(t), i;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function ei(e) {
  Ji(e) && E("Do not use built-in directive ids as custom directive id: " + e);
}
function ic(e, t) {
  if (Ce === null)
    return process.env.NODE_ENV !== "production" && E("withDirectives can only be used inside render functions."), e;
  const n = ms(Ce), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, i, l, c = ee] = t[o];
    r && (M(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && pt(i), s.push({
      dir: r,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function vt(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let i = 0; i < o.length; i++) {
    const l = o[i];
    r && (l.oldValue = r[i].value);
    let c = l.dir[s];
    c && (Ke(), Ye(c, n, 8, [
      e.el,
      l,
      e,
      t
    ]), We());
  }
}
function lc(e, t) {
  if (process.env.NODE_ENV !== "production" && (!_e || _e.isMounted) && E("provide() can only be used inside setup()."), _e) {
    let n = _e.provides;
    const s = _e.parent && _e.parent.provides;
    s === n && (n = _e.provides = Object.create(s)), n[e] = t;
  }
}
function Hn(e, t, n = !1) {
  const s = _o();
  if (s || Wt) {
    let o = Wt ? Wt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && M(t) ? t.call(s && s.proxy) : t;
    process.env.NODE_ENV !== "production" && E(`injection "${String(e)}" not found.`);
  } else process.env.NODE_ENV !== "production" && E("inject() can only be used inside setup() or functional components.");
}
const cc = /* @__PURE__ */ Symbol.for("v-scx"), ac = () => {
  {
    const e = Hn(cc);
    return e || process.env.NODE_ENV !== "production" && E(
      "Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."
    ), e;
  }
};
function Kt(e, t, n) {
  return process.env.NODE_ENV !== "production" && !M(t) && E(
    "`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."
  ), ti(e, t, n);
}
function ti(e, t, n = ee) {
  const { immediate: s, deep: o, flush: r, once: i } = n;
  process.env.NODE_ENV !== "production" && !t && (s !== void 0 && E(
    'watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'
  ), o !== void 0 && E(
    'watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'
  ), i !== void 0 && E(
    'watch() "once" option is only respected when using the watch(source, callback, options?) signature.'
  ));
  const l = oe({}, n);
  process.env.NODE_ENV !== "production" && (l.onWarn = E);
  const c = t && s || !t && r !== "post";
  let d;
  if (vn) {
    if (r === "sync") {
      const m = ac();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!c) {
      const m = () => {
      };
      return m.stop = ve, m.resume = ve, m.pause = ve, m;
    }
  }
  const u = _e;
  l.call = (m, V, S) => Ye(m, u, V, S);
  let f = !1;
  r === "post" ? l.scheduler = (m) => {
    ke(m, u && u.suspense);
  } : r !== "sync" && (f = !0, l.scheduler = (m, V) => {
    V ? m() : ps(m);
  }), l.augmentJob = (m) => {
    t && (m.flags |= 4), f && (m.flags |= 2, u && (m.id = u.uid, m.i = u));
  };
  const h = Fl(e, t, l);
  return vn && (d ? d.push(h) : c && h()), h;
}
function uc(e, t, n) {
  const s = this.proxy, o = le(e) ? e.includes(".") ? ni(s, e) : () => s[e] : e.bind(s, s);
  let r;
  M(t) ? r = t : (r = t.handler, n = t);
  const i = An(this), l = ti(o, r.bind(s), n);
  return i(), l;
}
function ni(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let o = 0; o < n.length && s; o++)
      s = s[n[o]];
    return s;
  };
}
const fc = /* @__PURE__ */ Symbol("_vte"), si = (e) => e.__isTeleport, et = /* @__PURE__ */ Symbol("_leaveCb"), Zt = /* @__PURE__ */ Symbol("_enterCb");
function dc() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ao(() => {
    e.isMounted = !0;
  }), uo(() => {
    e.isUnmounting = !0;
  }), e;
}
const je = [Function, Array], oi = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: je,
  onEnter: je,
  onAfterEnter: je,
  onEnterCancelled: je,
  // leave
  onBeforeLeave: je,
  onLeave: je,
  onAfterLeave: je,
  onLeaveCancelled: je,
  // appear
  onBeforeAppear: je,
  onAppear: je,
  onAfterAppear: je,
  onAppearCancelled: je
}, ri = (e) => {
  const t = e.subTree;
  return t.component ? ri(t.component) : t;
}, pc = {
  name: "BaseTransition",
  props: oi,
  setup(e, { slots: t }) {
    const n = _o(), s = dc();
    return () => {
      const o = t.default && ci(t.default(), !0);
      if (!o || !o.length)
        return;
      const r = ii(o), i = /* @__PURE__ */ F(e), { mode: l } = i;
      if (process.env.NODE_ENV !== "production" && l && l !== "in-out" && l !== "out-in" && l !== "default" && E(`invalid <transition> mode: ${l}`), s.isLeaving)
        return ws(r);
      const c = To(r);
      if (!c)
        return ws(r);
      let d = js(
        c,
        i,
        s,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (f) => d = f
      );
      c.type !== pe && _n(c, d);
      let u = n.subTree && To(n.subTree);
      if (u && u.type !== pe && !St(u, c) && ri(n).type !== pe) {
        let f = js(
          u,
          i,
          s,
          n
        );
        if (_n(u, f), l === "out-in" && c.type !== pe)
          return s.isLeaving = !0, f.afterLeave = () => {
            s.isLeaving = !1, n.job.flags & 8 || n.update(), delete f.afterLeave, u = void 0;
          }, ws(r);
        l === "in-out" && c.type !== pe ? f.delayLeave = (h, m, V) => {
          const S = li(
            s,
            u
          );
          S[String(u.key)] = u, h[et] = () => {
            m(), h[et] = void 0, delete d.delayedLeave, u = void 0;
          }, d.delayedLeave = () => {
            V(), delete d.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return r;
    };
  }
};
function ii(e) {
  let t = e[0];
  if (e.length > 1) {
    let n = !1;
    for (const s of e)
      if (s.type !== pe) {
        if (process.env.NODE_ENV !== "production" && n) {
          E(
            "<transition> can only be used on a single element or component. Use <transition-group> for lists."
          );
          break;
        }
        if (t = s, n = !0, process.env.NODE_ENV === "production") break;
      }
  }
  return t;
}
const hc = pc;
function li(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function js(e, t, n, s, o) {
  const {
    appear: r,
    mode: i,
    persisted: l = !1,
    onBeforeEnter: c,
    onEnter: d,
    onAfterEnter: u,
    onEnterCancelled: f,
    onBeforeLeave: h,
    onLeave: m,
    onAfterLeave: V,
    onLeaveCancelled: S,
    onBeforeAppear: q,
    onAppear: G,
    onAfterAppear: B,
    onAppearCancelled: L
  } = t, ae = String(e.key), C = li(n, e), X = (k, Y) => {
    k && Ye(
      k,
      s,
      9,
      Y
    );
  }, ge = (k, Y) => {
    const se = Y[1];
    X(k, Y), A(k) ? k.every((D) => D.length <= 1) && se() : k.length <= 1 && se();
  }, ie = {
    mode: i,
    persisted: l,
    beforeEnter(k) {
      let Y = c;
      if (!n.isMounted)
        if (r)
          Y = q || c;
        else
          return;
      k[et] && k[et](
        !0
        /* cancelled */
      );
      const se = C[ae];
      se && St(e, se) && se.el[et] && se.el[et](), X(Y, [k]);
    },
    enter(k) {
      if (!Me && C[ae] === e) return;
      let Y = d, se = u, D = f;
      if (!n.isMounted)
        if (r)
          Y = G || d, se = B || u, D = L || f;
        else
          return;
      let re = !1;
      k[Zt] = (ce) => {
        re || (re = !0, ce ? X(D, [k]) : X(se, [k]), ie.delayedLeave && ie.delayedLeave(), k[Zt] = void 0);
      };
      const ye = k[Zt].bind(null, !1);
      Y ? ge(Y, [k, ye]) : ye();
    },
    leave(k, Y) {
      const se = String(e.key);
      if (k[Zt] && k[Zt](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return Y();
      X(h, [k]);
      let D = !1;
      k[et] = (ye) => {
        D || (D = !0, Y(), ye ? X(S, [k]) : X(V, [k]), k[et] = void 0, C[se] === e && delete C[se]);
      };
      const re = k[et].bind(null, !1);
      C[se] = e, m ? ge(m, [k, re]) : re();
    },
    clone(k) {
      const Y = js(
        k,
        t,
        n,
        s,
        o
      );
      return o && o(Y), Y;
    }
  };
  return ie;
}
function ws(e) {
  if (Vn(e))
    return e = it(e), e.children = null, e;
}
function To(e) {
  if (!Vn(e))
    return si(e.type) && e.children ? ii(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && M(n.default))
      return n.default();
  }
}
function _n(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, _n(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ci(e, t = !1, n) {
  let s = [], o = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    const l = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === Ve ? (i.patchFlag & 128 && o++, s = s.concat(
      ci(i.children, t, l)
    )) : (t || i.type !== pe) && s.push(l != null ? it(i, { key: l }) : i);
  }
  if (o > 1)
    for (let r = 0; r < s.length; r++)
      s[r].patchFlag = -2;
  return s;
}
// @__NO_SIDE_EFFECTS__
function ai(e, t) {
  return M(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    oe({ name: e.name }, t, { setup: e })
  ) : e;
}
function ui(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const ko = /* @__PURE__ */ new WeakSet();
function Io(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Zn = /* @__PURE__ */ new WeakMap();
function an(e, t, n, s, o = !1) {
  if (A(e)) {
    e.forEach(
      (S, q) => an(
        S,
        t && (A(t) ? t[q] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (un(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && an(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? ms(s.component) : s.el, i = o ? null : r, { i: l, r: c } = e;
  if (process.env.NODE_ENV !== "production" && !l) {
    E(
      "Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function."
    );
    return;
  }
  const d = t && t.r, u = l.refs === ee ? l.refs = {} : l.refs, f = l.setupState, h = /* @__PURE__ */ F(f), m = f === ee ? yr : (S) => process.env.NODE_ENV !== "production" && (W(h, S) && !/* @__PURE__ */ he(h[S]) && E(
    `Template ref "${S}" used on a non-ref value. It will not work in the production build.`
  ), ko.has(h[S])) || Io(u, S) ? !1 : W(h, S), V = (S, q) => !(process.env.NODE_ENV !== "production" && ko.has(S) || q && Io(u, q));
  if (d != null && d !== c) {
    if (Mo(t), le(d))
      u[d] = null, m(d) && (f[d] = null);
    else if (/* @__PURE__ */ he(d)) {
      const S = t;
      V(d, S.k) && (d.value = null), S.k && (u[S.k] = null);
    }
  }
  if (M(c))
    Yt(c, l, 12, [i, u]);
  else {
    const S = le(c), q = /* @__PURE__ */ he(c);
    if (S || q) {
      const G = () => {
        if (e.f) {
          const B = S ? m(c) ? f[c] : u[c] : V(c) || !e.k ? c.value : u[e.k];
          if (o)
            A(B) && Js(B, r);
          else if (A(B))
            B.includes(r) || B.push(r);
          else if (S)
            u[c] = [r], m(c) && (f[c] = u[c]);
          else {
            const L = [r];
            V(c, e.k) && (c.value = L), e.k && (u[e.k] = L);
          }
        } else S ? (u[c] = i, m(c) && (f[c] = i)) : q ? (V(c, e.k) && (c.value = i), e.k && (u[e.k] = i)) : process.env.NODE_ENV !== "production" && E("Invalid template ref type:", c, `(${typeof c})`);
      };
      if (i) {
        const B = () => {
          G(), Zn.delete(e);
        };
        B.id = -1, Zn.set(e, B), ke(B, n);
      } else
        Mo(e), G();
    } else process.env.NODE_ENV !== "production" && E("Invalid template ref type:", c, `(${typeof c})`);
  }
}
function Mo(e) {
  const t = Zn.get(e);
  t && (t.flags |= 8, Zn.delete(e));
}
On().requestIdleCallback;
On().cancelIdleCallback;
const un = (e) => !!e.type.__asyncLoader, Vn = (e) => e.type.__isKeepAlive;
function gc(e, t) {
  fi(e, "a", t);
}
function mc(e, t) {
  fi(e, "da", t);
}
function fi(e, t, n = _e) {
  const s = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (hs(t, s, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Vn(o.parent.vnode) && _c(s, t, n, o), o = o.parent;
  }
}
function _c(e, t, n, s) {
  const o = hs(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  di(() => {
    Js(s[t], o);
  }, n);
}
function hs(e, t, n = _e, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      Ke();
      const l = An(n), c = Ye(t, n, e, i);
      return l(), We(), c;
    });
    return s ? o.unshift(r) : o.push(r), r;
  } else if (process.env.NODE_ENV !== "production") {
    const o = Nt(ro[e].replace(/ hook$/, ""));
    E(
      `${o} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
const gt = (e) => (t, n = _e) => {
  (!vn || e === "sp") && hs(e, (...s) => t(...s), n);
}, bc = gt("bm"), ao = gt("m"), vc = gt(
  "bu"
), yc = gt("u"), uo = gt(
  "bum"
), di = gt("um"), Ec = gt(
  "sp"
), xc = gt("rtg"), Nc = gt("rtc");
function wc(e, t = _e) {
  hs("ec", e, t);
}
const Oc = /* @__PURE__ */ Symbol.for("v-ndc");
function Rn(e, t, n, s) {
  let o;
  const r = n, i = A(e);
  if (i || le(e)) {
    const l = i && /* @__PURE__ */ bt(e);
    let c = !1, d = !1;
    l && (c = !/* @__PURE__ */ Te(e), d = /* @__PURE__ */ ze(e), e = us(e)), o = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      o[u] = t(
        c ? d ? zt(qe(e[u])) : qe(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (process.env.NODE_ENV !== "production" && (!Number.isInteger(e) || e < 0))
      E(
        `The v-for range expects a positive integer value but got ${e}.`
      ), o = [];
    else {
      o = new Array(e);
      for (let l = 0; l < e; l++)
        o[l] = t(l + 1, l, void 0, r);
    }
  else if (z(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (l, c) => t(l, c, void 0, r)
      );
    else {
      const l = Object.keys(e);
      o = new Array(l.length);
      for (let c = 0, d = l.length; c < d; c++) {
        const u = l[c];
        o[c] = t(e[u], u, c, r);
      }
    }
  else
    o = [];
  return o;
}
const Fs = (e) => e ? $i(e) ? ms(e) : Fs(e.parent) : null, Tt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ oe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(e.props) : e.props,
    $attrs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(e.attrs) : e.attrs,
    $slots: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(e.slots) : e.slots,
    $refs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(e.refs) : e.refs,
    $parent: (e) => Fs(e.parent),
    $root: (e) => Fs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => gi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ps(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = cn.bind(e.proxy)),
    $watch: (e) => uc.bind(e)
  })
), fo = (e) => e === "_" || e === "$", Os = (e, t) => e !== ee && !e.__isScriptSetup && W(e, t), pi = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: i, type: l, appContext: c } = e;
    if (process.env.NODE_ENV !== "production" && t === "__isVue")
      return !0;
    if (t[0] !== "$") {
      const h = i[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return s[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Os(s, t))
          return i[t] = 1, s[t];
        if (o !== ee && W(o, t))
          return i[t] = 2, o[t];
        if (W(r, t))
          return i[t] = 3, r[t];
        if (n !== ee && W(n, t))
          return i[t] = 4, n[t];
        Ls && (i[t] = 0);
      }
    }
    const d = Tt[t];
    let u, f;
    if (d)
      return t === "$attrs" ? (be(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && ts()) : process.env.NODE_ENV !== "production" && t === "$slots" && be(e, "get", t), d(e);
    if (
      // css module (injected by vue-loader)
      (u = l.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== ee && W(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      f = c.config.globalProperties, W(f, t)
    )
      return f[t];
    process.env.NODE_ENV !== "production" && Ce && (!le(t) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    t.indexOf("__v") !== 0) && (o !== ee && fo(t[0]) && W(o, t) ? E(
      `Property ${JSON.stringify(
        t
      )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
    ) : e === Ce && E(
      `Property ${JSON.stringify(t)} was accessed during render but is not defined on instance.`
    ));
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return Os(o, t) ? (o[t] = n, !0) : process.env.NODE_ENV !== "production" && o.__isScriptSetup && W(o, t) ? (E(`Cannot mutate <script setup> binding "${t}" from Options API.`), !1) : s !== ee && W(s, t) ? (s[t] = n, !0) : W(e.props, t) ? (process.env.NODE_ENV !== "production" && E(`Attempting to mutate prop "${t}". Props are readonly.`), !1) : t[0] === "$" && t.slice(1) in e ? (process.env.NODE_ENV !== "production" && E(
      `Attempting to mutate public property "${t}". Properties starting with $ are reserved and readonly.`
    ), !1) : (process.env.NODE_ENV !== "production" && t in e.appContext.config.globalProperties ? Object.defineProperty(r, t, {
      enumerable: !0,
      configurable: !0,
      value: n
    }) : r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, props: r, type: i }
  }, l) {
    let c;
    return !!(n[l] || e !== ee && l[0] !== "$" && W(e, l) || Os(t, l) || W(r, l) || W(s, l) || W(Tt, l) || W(o.config.globalProperties, l) || (c = i.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : W(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
process.env.NODE_ENV !== "production" && (pi.ownKeys = (e) => (E(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(e)));
function Sc(e) {
  const t = {};
  return Object.defineProperty(t, "_", {
    configurable: !0,
    enumerable: !1,
    get: () => e
  }), Object.keys(Tt).forEach((n) => {
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !1,
      get: () => Tt[n](e),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: ve
    });
  }), t;
}
function Dc(e) {
  const {
    ctx: t,
    propsOptions: [n]
  } = e;
  n && Object.keys(n).forEach((s) => {
    Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[s],
      set: ve
    });
  });
}
function Vc(e) {
  const { ctx: t, setupState: n } = e;
  Object.keys(/* @__PURE__ */ F(n)).forEach((s) => {
    if (!n.__isScriptSetup) {
      if (fo(s[0])) {
        E(
          `setup() return property ${JSON.stringify(
            s
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(t, s, {
        enumerable: !0,
        configurable: !0,
        get: () => n[s],
        set: ve
      });
    }
  });
}
function $o(e) {
  return A(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Cc() {
  const e = /* @__PURE__ */ Object.create(null);
  return (t, n) => {
    e[n] ? E(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
  };
}
let Ls = !0;
function Ac(e) {
  const t = gi(e), n = e.proxy, s = e.ctx;
  Ls = !1, t.beforeCreate && Po(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: r,
    methods: i,
    watch: l,
    provide: c,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: h,
    beforeUpdate: m,
    updated: V,
    activated: S,
    deactivated: q,
    beforeDestroy: G,
    beforeUnmount: B,
    destroyed: L,
    unmounted: ae,
    render: C,
    renderTracked: X,
    renderTriggered: ge,
    errorCaptured: ie,
    serverPrefetch: k,
    // public API
    expose: Y,
    inheritAttrs: se,
    // assets
    components: D,
    directives: re,
    filters: ye
  } = t, ce = process.env.NODE_ENV !== "production" ? Cc() : null;
  if (process.env.NODE_ENV !== "production") {
    const [U] = e.propsOptions;
    if (U)
      for (const H in U)
        ce("Props", H);
  }
  if (d && Tc(d, s, ce), i)
    for (const U in i) {
      const H = i[U];
      M(H) ? (process.env.NODE_ENV !== "production" ? Object.defineProperty(s, U, {
        value: H.bind(n),
        configurable: !0,
        enumerable: !0,
        writable: !0
      }) : s[U] = H.bind(n), process.env.NODE_ENV !== "production" && ce("Methods", U)) : process.env.NODE_ENV !== "production" && E(
        `Method "${U}" has type "${typeof H}" in the component definition. Did you reference the function correctly?`
      );
    }
  if (o) {
    process.env.NODE_ENV !== "production" && !M(o) && E(
      "The data option must be a function. Plain object usage is no longer supported."
    );
    const U = o.call(n, n);
    if (process.env.NODE_ENV !== "production" && Gs(U) && E(
      "data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."
    ), !z(U))
      process.env.NODE_ENV !== "production" && E("data() should return an object.");
    else if (e.data = /* @__PURE__ */ gn(U), process.env.NODE_ENV !== "production")
      for (const H in U)
        ce("Data", H), fo(H[0]) || Object.defineProperty(s, H, {
          configurable: !0,
          enumerable: !0,
          get: () => U[H],
          set: ve
        });
  }
  if (Ls = !0, r)
    for (const U in r) {
      const H = r[U], Ee = M(H) ? H.bind(n, n) : M(H.get) ? H.get.bind(n, n) : ve;
      process.env.NODE_ENV !== "production" && Ee === ve && E(`Computed property "${U}" has no getter.`);
      const $ = !M(H) && M(H.set) ? H.set.bind(n) : process.env.NODE_ENV !== "production" ? () => {
        E(
          `Write operation failed: computed property "${U}" is readonly.`
        );
      } : ve, K = Ht({
        get: Ee,
        set: $
      });
      Object.defineProperty(s, U, {
        enumerable: !0,
        configurable: !0,
        get: () => K.value,
        set: (j) => K.value = j
      }), process.env.NODE_ENV !== "production" && ce("Computed", U);
    }
  if (l)
    for (const U in l)
      hi(l[U], s, n, U);
  if (c) {
    const U = M(c) ? c.call(n) : c;
    Reflect.ownKeys(U).forEach((H) => {
      lc(H, U[H]);
    });
  }
  u && Po(u, e, "c");
  function me(U, H) {
    A(H) ? H.forEach((Ee) => U(Ee.bind(n))) : H && U(H.bind(n));
  }
  if (me(bc, f), me(ao, h), me(vc, m), me(yc, V), me(gc, S), me(mc, q), me(wc, ie), me(Nc, X), me(xc, ge), me(uo, B), me(di, ae), me(Ec, k), A(Y))
    if (Y.length) {
      const U = e.exposed || (e.exposed = {});
      Y.forEach((H) => {
        Object.defineProperty(U, H, {
          get: () => n[H],
          set: (Ee) => n[H] = Ee,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  C && e.render === ve && (e.render = C), se != null && (e.inheritAttrs = se), D && (e.components = D), re && (e.directives = re), k && ui(e);
}
function Tc(e, t, n = ve) {
  A(e) && (e = Hs(e));
  for (const s in e) {
    const o = e[s];
    let r;
    z(o) ? "default" in o ? r = Hn(
      o.from || s,
      o.default,
      !0
    ) : r = Hn(o.from || s) : r = Hn(o), /* @__PURE__ */ he(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[s] = r, process.env.NODE_ENV !== "production" && n("Inject", s);
  }
}
function Po(e, t, n) {
  Ye(
    A(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function hi(e, t, n, s) {
  let o = s.includes(".") ? ni(n, s) : () => n[s];
  if (le(e)) {
    const r = t[e];
    M(r) ? Kt(o, r) : process.env.NODE_ENV !== "production" && E(`Invalid watch handler specified by key "${e}"`, r);
  } else if (M(e))
    Kt(o, e.bind(n));
  else if (z(e))
    if (A(e))
      e.forEach((r) => hi(r, t, n, s));
    else {
      const r = M(e.handler) ? e.handler.bind(n) : t[e.handler];
      M(r) ? Kt(o, r, e) : process.env.NODE_ENV !== "production" && E(`Invalid watch handler specified by key "${e.handler}"`, r);
    }
  else process.env.NODE_ENV !== "production" && E(`Invalid watch option: "${s}"`, e);
}
function gi(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: o,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !o.length && !n && !s ? c = t : (c = {}, o.length && o.forEach(
    (d) => es(c, d, i, !0)
  ), es(c, t, i)), z(t) && r.set(t, c), c;
}
function es(e, t, n, s = !1) {
  const { mixins: o, extends: r } = t;
  r && es(e, r, n, !0), o && o.forEach(
    (i) => es(e, i, n, !0)
  );
  for (const i in t)
    if (s && i === "expose")
      process.env.NODE_ENV !== "production" && E(
        '"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.'
      );
    else {
      const l = kc[i] || n && n[i];
      e[i] = l ? l(e[i], t[i]) : t[i];
    }
  return e;
}
const kc = {
  data: Ro,
  props: jo,
  emits: jo,
  // objects
  methods: sn,
  computed: sn,
  // lifecycle
  beforeCreate: Se,
  created: Se,
  beforeMount: Se,
  mounted: Se,
  beforeUpdate: Se,
  updated: Se,
  beforeDestroy: Se,
  beforeUnmount: Se,
  destroyed: Se,
  unmounted: Se,
  activated: Se,
  deactivated: Se,
  errorCaptured: Se,
  serverPrefetch: Se,
  // assets
  components: sn,
  directives: sn,
  // watch
  watch: Mc,
  // provide / inject
  provide: Ro,
  inject: Ic
};
function Ro(e, t) {
  return t ? e ? function() {
    return oe(
      M(e) ? e.call(this, this) : e,
      M(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ic(e, t) {
  return sn(Hs(e), Hs(t));
}
function Hs(e) {
  if (A(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Se(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function sn(e, t) {
  return e ? oe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function jo(e, t) {
  return e ? A(e) && A(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : oe(
    /* @__PURE__ */ Object.create(null),
    $o(e),
    $o(t ?? {})
  ) : t;
}
function Mc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = oe(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Se(e[s], t[s]);
  return n;
}
function mi() {
  return {
    app: null,
    config: {
      isNativeTag: yr,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let $c = 0;
function Pc(e, t) {
  return function(s, o = null) {
    M(s) || (s = oe({}, s)), o != null && !z(o) && (process.env.NODE_ENV !== "production" && E("root props passed to app.mount() must be an object."), o = null);
    const r = mi(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const d = r.app = {
      _uid: $c++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: Jo,
      get config() {
        return r.config;
      },
      set config(u) {
        process.env.NODE_ENV !== "production" && E(
          "app.config cannot be replaced. Modify individual options instead."
        );
      },
      use(u, ...f) {
        return i.has(u) ? process.env.NODE_ENV !== "production" && E("Plugin has already been applied to target app.") : u && M(u.install) ? (i.add(u), u.install(d, ...f)) : M(u) ? (i.add(u), u(d, ...f)) : process.env.NODE_ENV !== "production" && E(
          'A plugin must either be a function or an object with an "install" function.'
        ), d;
      },
      mixin(u) {
        return r.mixins.includes(u) ? process.env.NODE_ENV !== "production" && E(
          "Mixin has already been applied to target app" + (u.name ? `: ${u.name}` : "")
        ) : r.mixins.push(u), d;
      },
      component(u, f) {
        return process.env.NODE_ENV !== "production" && zs(u, r.config), f ? (process.env.NODE_ENV !== "production" && r.components[u] && E(`Component "${u}" has already been registered in target app.`), r.components[u] = f, d) : r.components[u];
      },
      directive(u, f) {
        return process.env.NODE_ENV !== "production" && ei(u), f ? (process.env.NODE_ENV !== "production" && r.directives[u] && E(`Directive "${u}" has already been registered in target app.`), r.directives[u] = f, d) : r.directives[u];
      },
      mount(u, f, h) {
        if (c)
          process.env.NODE_ENV !== "production" && E(
            "App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`"
          );
        else {
          process.env.NODE_ENV !== "production" && u.__vue_app__ && E(
            "There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first."
          );
          const m = d._ceVNode || Ae(s, o);
          return m.appContext = r, h === !0 ? h = "svg" : h === !1 && (h = void 0), process.env.NODE_ENV !== "production" && (r.reload = () => {
            const V = it(m);
            V.el = null, e(V, u, h);
          }), e(m, u, h), c = !0, d._container = u, u.__vue_app__ = d, process.env.NODE_ENV !== "production" && (d._instance = m.component, Ql(d, Jo)), ms(m.component);
        }
      },
      onUnmount(u) {
        process.env.NODE_ENV !== "production" && typeof u != "function" && E(
          `Expected function as first argument to app.onUnmount(), but got ${typeof u}`
        ), l.push(u);
      },
      unmount() {
        c ? (Ye(
          l,
          d._instance,
          16
        ), e(null, d._container), process.env.NODE_ENV !== "production" && (d._instance = null, Zl(d)), delete d._container.__vue_app__) : process.env.NODE_ENV !== "production" && E("Cannot unmount an app that is not mounted.");
      },
      provide(u, f) {
        return process.env.NODE_ENV !== "production" && u in r.provides && (W(r.provides, u) ? E(
          `App already provides property with key "${String(u)}". It will be overwritten with the new value.`
        ) : E(
          `App already provides property with key "${String(u)}" inherited from its parent element. It will be overwritten with the new value.`
        )), r.provides[u] = f, d;
      },
      runWithContext(u) {
        const f = Wt;
        Wt = d;
        try {
          return u();
        } finally {
          Wt = f;
        }
      }
    };
    return d;
  };
}
let Wt = null;
const Rc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ne(t)}Modifiers`] || e[`${Pe(t)}Modifiers`];
function jc(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ee;
  if (process.env.NODE_ENV !== "production") {
    const {
      emitsOptions: u,
      propsOptions: [f]
    } = e;
    if (u)
      if (!(t in u))
        (!f || !(Nt(Ne(t)) in f)) && E(
          `Component emitted event "${t}" but it is neither declared in the emits option nor as an "${Nt(Ne(t))}" prop.`
        );
      else {
        const h = u[t];
        M(h) && (h(...n) || E(
          `Invalid event arguments: event validation failed for event "${t}".`
        ));
      }
  }
  let o = n;
  const r = t.startsWith("update:"), i = r && Rc(s, t.slice(7));
  if (i && (i.trim && (o = n.map((u) => le(u) ? u.trim() : u)), i.number && (o = n.map(Zs))), process.env.NODE_ENV !== "production" && rc(e, t, o), process.env.NODE_ENV !== "production") {
    const u = t.toLowerCase();
    u !== t && s[Nt(u)] && E(
      `Event "${u}" is emitted in component ${Tn(
        e,
        e.type
      )} but the handler is registered for "${t}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${Pe(
        t
      )}" instead of "${t}".`
    );
  }
  let l, c = s[l = Nt(t)] || // also try camelCase event handler (#2249)
  s[l = Nt(Ne(t))];
  !c && r && (c = s[l = Nt(Pe(t))]), c && Ye(
    c,
    e,
    6,
    o
  );
  const d = s[l + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Ye(
      d,
      e,
      6,
      o
    );
  }
}
const Fc = /* @__PURE__ */ new WeakMap();
function _i(e, t, n = !1) {
  const s = n ? Fc : t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let i = {}, l = !1;
  if (!M(e)) {
    const c = (d) => {
      const u = _i(d, t, !0);
      u && (l = !0, oe(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (z(e) && s.set(e, null), null) : (A(r) ? r.forEach((c) => i[c] = null) : oe(i, r), z(e) && s.set(e, i), i);
}
function gs(e, t) {
  return !e || !Nn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), W(e, t[0].toLowerCase() + t.slice(1)) || W(e, Pe(t)) || W(e, t));
}
let Bs = !1;
function ts() {
  Bs = !0;
}
function Fo(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: o,
    propsOptions: [r],
    slots: i,
    attrs: l,
    emit: c,
    render: d,
    renderCache: u,
    props: f,
    data: h,
    setupState: m,
    ctx: V,
    inheritAttrs: S
  } = e, q = Qn(e);
  let G, B;
  process.env.NODE_ENV !== "production" && (Bs = !1);
  try {
    if (n.shapeFlag & 4) {
      const C = o || s, X = process.env.NODE_ENV !== "production" && m.__isScriptSetup ? new Proxy(C, {
        get(ge, ie, k) {
          return E(
            `Property '${String(
              ie
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          ), Reflect.get(ge, ie, k);
        }
      }) : C;
      G = Le(
        d.call(
          X,
          C,
          u,
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(f) : f,
          m,
          h,
          V
        )
      ), B = l;
    } else {
      const C = t;
      process.env.NODE_ENV !== "production" && l === f && ts(), G = Le(
        C.length > 1 ? C(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(f) : f,
          process.env.NODE_ENV !== "production" ? {
            get attrs() {
              return ts(), /* @__PURE__ */ ot(l);
            },
            slots: i,
            emit: c
          } : { attrs: l, slots: i, emit: c }
        ) : C(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(f) : f,
          null
        )
      ), B = t.props ? l : Lc(l);
    }
  } catch (C) {
    fn.length = 0, Sn(C, e, 1), G = Ae(pe);
  }
  let L = G, ae;
  if (process.env.NODE_ENV !== "production" && G.patchFlag > 0 && G.patchFlag & 2048 && ([L, ae] = bi(G)), B && S !== !1) {
    const C = Object.keys(B), { shapeFlag: X } = L;
    if (C.length) {
      if (X & 7)
        r && C.some(dn) && (B = Hc(
          B,
          r
        )), L = it(L, B, !1, !0);
      else if (process.env.NODE_ENV !== "production" && !Bs && L.type !== pe) {
        const ge = Object.keys(l), ie = [], k = [];
        for (let Y = 0, se = ge.length; Y < se; Y++) {
          const D = ge[Y];
          Nn(D) ? dn(D) || ie.push(D[2].toLowerCase() + D.slice(3)) : k.push(D);
        }
        k.length && E(
          `Extraneous non-props attributes (${k.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
        ), ie.length && E(
          `Extraneous non-emits event listeners (${ie.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
        );
      }
    }
  }
  return n.dirs && (process.env.NODE_ENV !== "production" && !Lo(L) && E(
    "Runtime directive used on component with non-element root node. The directives will not function as intended."
  ), L = it(L, null, !1, !0), L.dirs = L.dirs ? L.dirs.concat(n.dirs) : n.dirs), n.transition && (process.env.NODE_ENV !== "production" && !Lo(L) && E(
    "Component inside <Transition> renders non-element root node that cannot be animated."
  ), _n(L, n.transition)), process.env.NODE_ENV !== "production" && ae ? ae(L) : G = L, Qn(q), G;
}
const bi = (e) => {
  const t = e.children, n = e.dynamicChildren, s = po(t, !1);
  if (s) {
    if (process.env.NODE_ENV !== "production" && s.patchFlag > 0 && s.patchFlag & 2048)
      return bi(s);
  } else return [e, void 0];
  const o = t.indexOf(s), r = n ? n.indexOf(s) : -1, i = (l) => {
    t[o] = l, n && (r > -1 ? n[r] = l : l.patchFlag > 0 && (e.dynamicChildren = [...n, l]));
  };
  return [Le(s), i];
};
function po(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (qt(o)) {
      if (o.type !== pe || o.children === "v-if") {
        if (n)
          return;
        if (n = o, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048)
          return po(n.children);
      }
    } else
      return;
  }
  return n;
}
const Lc = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Nn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Hc = (e, t) => {
  const n = {};
  for (const s in e)
    (!dn(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
}, Lo = (e) => e.shapeFlag & 7 || e.type === pe;
function Bc(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: i, children: l, patchFlag: c } = t, d = r.emitsOptions;
  if (process.env.NODE_ENV !== "production" && (o || l) && Me || t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return s ? Ho(s, i, d) : !!i;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const h = u[f];
        if (vi(i, s, h) && !gs(d, h))
          return !0;
      }
    }
  } else
    return (o || l) && (!l || !l.$stable) ? !0 : s === i ? !1 : s ? i ? Ho(s, i, d) : !0 : !!i;
  return !1;
}
function Ho(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (vi(t, e, r) && !gs(n, r))
      return !0;
  }
  return !1;
}
function vi(e, t, n) {
  const s = e[n], o = t[n];
  return n === "style" && z(s) && z(o) ? !eo(s, o) : s !== o;
}
function Uc({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.suspense.vnode.el = o.el = s, e = o), o === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const yi = {}, Ei = () => Object.create(yi), xi = (e) => Object.getPrototypeOf(e) === yi;
function Kc(e, t, n, s = !1) {
  const o = {}, r = Ei();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ni(e, t, o, r);
  for (const i in e.propsOptions[0])
    i in o || (o[i] = void 0);
  process.env.NODE_ENV !== "production" && Oi(t || {}, o, e), n ? e.props = s ? o : /* @__PURE__ */ Tl(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Wc(e) {
  for (; e; ) {
    if (e.type.__hmrId) return !0;
    e = e.parent;
  }
}
function zc(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, l = /* @__PURE__ */ F(o), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !(process.env.NODE_ENV !== "production" && Wc(e)) && (s || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let h = u[f];
        if (gs(e.emitsOptions, h))
          continue;
        const m = t[h];
        if (c)
          if (W(r, h))
            m !== r[h] && (r[h] = m, d = !0);
          else {
            const V = Ne(h);
            o[V] = Us(
              c,
              l,
              V,
              m,
              e,
              !1
            );
          }
        else
          m !== r[h] && (r[h] = m, d = !0);
      }
    }
  } else {
    Ni(e, t, o, r) && (d = !0);
    let u;
    for (const f in l)
      (!t || // for camelCase
      !W(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Pe(f)) === f || !W(t, u))) && (c ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[f] = Us(
        c,
        l,
        f,
        void 0,
        e,
        !0
      )) : delete o[f]);
    if (r !== l)
      for (const f in r)
        (!t || !W(t, f)) && (delete r[f], d = !0);
  }
  d && st(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && Oi(t || {}, o, e);
}
function Ni(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let c in t) {
      if (on(c))
        continue;
      const d = t[c];
      let u;
      o && W(o, u = Ne(c)) ? !r || !r.includes(u) ? n[u] = d : (l || (l = {}))[u] = d : gs(e.emitsOptions, c) || (!(c in s) || d !== s[c]) && (s[c] = d, i = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ F(n), d = l || ee;
    for (let u = 0; u < r.length; u++) {
      const f = r[u];
      n[f] = Us(
        o,
        c,
        f,
        d[f],
        e,
        !W(d, f)
      );
    }
  }
  return i;
}
function Us(e, t, n, s, o, r) {
  const i = e[n];
  if (i != null) {
    const l = W(i, "default");
    if (l && s === void 0) {
      const c = i.default;
      if (i.type !== Function && !i.skipFactory && M(c)) {
        const { propsDefaults: d } = o;
        if (n in d)
          s = d[n];
        else {
          const u = An(o);
          s = d[n] = c.call(
            null,
            t
          ), u();
        }
      } else
        s = c;
      o.ce && o.ce._setProp(n, s);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !l ? s = !1 : i[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Pe(n)) && (s = !0));
  }
  return s;
}
const qc = /* @__PURE__ */ new WeakMap();
function wi(e, t, n = !1) {
  const s = n ? qc : t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, i = {}, l = [];
  let c = !1;
  if (!M(e)) {
    const u = (f) => {
      c = !0;
      const [h, m] = wi(f, t, !0);
      oe(i, h), m && l.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !c)
    return z(e) && s.set(e, Bt), Bt;
  if (A(r))
    for (let u = 0; u < r.length; u++) {
      process.env.NODE_ENV !== "production" && !le(r[u]) && E("props must be strings when using array syntax.", r[u]);
      const f = Ne(r[u]);
      Bo(f) && (i[f] = ee);
    }
  else if (r) {
    process.env.NODE_ENV !== "production" && !z(r) && E("invalid props options", r);
    for (const u in r) {
      const f = Ne(u);
      if (Bo(f)) {
        const h = r[u], m = i[f] = A(h) || M(h) ? { type: h } : oe({}, h), V = m.type;
        let S = !1, q = !0;
        if (A(V))
          for (let G = 0; G < V.length; ++G) {
            const B = V[G], L = M(B) && B.name;
            if (L === "Boolean") {
              S = !0;
              break;
            } else L === "String" && (q = !1);
          }
        else
          S = M(V) && V.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = S, m[
          1
          /* shouldCastTrue */
        ] = q, (S || W(m, "default")) && l.push(f);
      }
    }
  }
  const d = [i, l];
  return z(e) && s.set(e, d), d;
}
function Bo(e) {
  return e[0] !== "$" && !on(e) ? !0 : (process.env.NODE_ENV !== "production" && E(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function Yc(e) {
  return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function Oi(e, t, n) {
  const s = /* @__PURE__ */ F(t), o = n.propsOptions[0], r = Object.keys(e).map((i) => Ne(i));
  for (const i in o) {
    let l = o[i];
    l != null && Jc(
      i,
      s[i],
      l,
      process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(s) : s,
      !r.includes(i)
    );
  }
}
function Jc(e, t, n, s, o) {
  const { type: r, required: i, validator: l, skipCheck: c } = n;
  if (i && o) {
    E('Missing required prop: "' + e + '"');
    return;
  }
  if (!(t == null && !i)) {
    if (r != null && r !== !0 && !c) {
      let d = !1;
      const u = A(r) ? r : [r], f = [];
      for (let h = 0; h < u.length && !d; h++) {
        const { valid: m, expectedType: V } = Xc(t, u[h]);
        f.push(V || ""), d = m;
      }
      if (!d) {
        E(Qc(e, t, f));
        return;
      }
    }
    l && !l(t, s) && E('Invalid prop: custom validator check failed for prop "' + e + '".');
  }
}
const Gc = /* @__PURE__ */ ht(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function Xc(e, t) {
  let n;
  const s = Yc(t);
  if (s === "null")
    n = e === null;
  else if (Gc(s)) {
    const o = typeof e;
    n = o === s.toLowerCase(), !n && o === "object" && (n = e instanceof t);
  } else s === "Object" ? n = z(e) : s === "Array" ? n = A(e) : n = e instanceof t;
  return {
    valid: n,
    expectedType: s
  };
}
function Qc(e, t, n) {
  if (n.length === 0)
    return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
  let s = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(cs).join(" | ")}`;
  const o = n[0], r = Xs(t), i = Uo(t, o), l = Uo(t, r);
  return n.length === 1 && Ko(o) && !Zc(o, r) && (s += ` with value ${i}`), s += `, got ${r} `, Ko(r) && (s += `with value ${l}.`), s;
}
function Uo(e, t) {
  return t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function Ko(e) {
  return ["string", "number", "boolean"].some((n) => e.toLowerCase() === n);
}
function Zc(...e) {
  return e.some((t) => t.toLowerCase() === "boolean");
}
const ho = (e) => e === "_" || e === "_ctx" || e === "$stable", go = (e) => A(e) ? e.map(Le) : [Le(e)], ea = (e, t, n) => {
  if (t._n)
    return t;
  const s = Zr((...o) => (process.env.NODE_ENV !== "production" && _e && !(n === null && Ce) && !(n && n.root !== _e.root) && E(
    `Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
  ), go(t(...o))), n);
  return s._c = !1, s;
}, Si = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (ho(o)) continue;
    const r = e[o];
    if (M(r))
      t[o] = ea(o, r, s);
    else if (r != null) {
      process.env.NODE_ENV !== "production" && E(
        `Non-function value encountered for slot "${o}". Prefer function slots for better performance.`
      );
      const i = go(r);
      t[o] = () => i;
    }
  }
}, Di = (e, t) => {
  process.env.NODE_ENV !== "production" && !Vn(e.vnode) && E(
    "Non-function value encountered for default slot. Prefer function slots for better performance."
  );
  const n = go(t);
  e.slots.default = () => n;
}, Ks = (e, t, n) => {
  for (const s in t)
    (n || !ho(s)) && (e[s] = t[s]);
}, ta = (e, t, n) => {
  const s = e.slots = Ei();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Ks(s, t, n), n && qn(s, "_", o, !0)) : Si(t, s);
  } else t && Di(e, t);
}, na = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, i = ee;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? process.env.NODE_ENV !== "production" && Me ? (Ks(o, t, n), st(e, "set", "$slots")) : n && l === 1 ? r = !1 : Ks(o, t, n) : (r = !t.$stable, Si(t, o)), i = t;
  } else t && (Di(e, t), i = { default: 1 });
  if (r)
    for (const l in o)
      !ho(l) && i[l] == null && delete o[l];
};
let en, ft;
function $t(e, t) {
  e.appContext.config.performance && ns() && ft.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && sc(e, t, ns() ? ft.now() : Date.now());
}
function Pt(e, t) {
  if (e.appContext.config.performance && ns()) {
    const n = `vue-${t}-${e.uid}`, s = n + ":end", o = `<${Tn(e, e.type)}> ${t}`;
    ft.mark(s), ft.measure(o, n, s), ft.clearMeasures(o), ft.clearMarks(n), ft.clearMarks(s);
  }
  process.env.NODE_ENV !== "production" && oc(e, t, ns() ? ft.now() : Date.now());
}
function ns() {
  return en !== void 0 || (typeof window < "u" && window.performance ? (en = !0, ft = window.performance) : en = !1), en;
}
function sa() {
  const e = [];
  if (process.env.NODE_ENV !== "production" && e.length) {
    const t = e.length > 1;
    console.warn(
      `Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
    );
  }
}
const ke = ca;
function oa(e) {
  return ra(e);
}
function ra(e, t) {
  sa();
  const n = On();
  n.__VUE__ = !0, process.env.NODE_ENV !== "production" && lo(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
  const {
    insert: s,
    remove: o,
    patchProp: r,
    createElement: i,
    createText: l,
    createComment: c,
    setText: d,
    setElementText: u,
    parentNode: f,
    nextSibling: h,
    setScopeId: m = ve,
    insertStaticContent: V
  } = e, S = (a, p, g, y = null, _ = null, b = null, w = void 0, N = null, x = process.env.NODE_ENV !== "production" && Me ? !1 : !!p.dynamicChildren) => {
    if (a === p)
      return;
    a && !St(a, p) && (y = In(a), te(a, _, b, !0), a = null), p.patchFlag === -2 && (x = !1, p.dynamicChildren = null);
    const { type: v, ref: I, shapeFlag: O } = p;
    switch (v) {
      case Cn:
        q(a, p, g, y);
        break;
      case pe:
        G(a, p, g, y);
        break;
      case Un:
        a == null ? B(p, g, y, w) : process.env.NODE_ENV !== "production" && L(a, p, g, w);
        break;
      case Ve:
        re(
          a,
          p,
          g,
          y,
          _,
          b,
          w,
          N,
          x
        );
        break;
      default:
        O & 1 ? X(
          a,
          p,
          g,
          y,
          _,
          b,
          w,
          N,
          x
        ) : O & 6 ? ye(
          a,
          p,
          g,
          y,
          _,
          b,
          w,
          N,
          x
        ) : O & 64 || O & 128 ? v.process(
          a,
          p,
          g,
          y,
          _,
          b,
          w,
          N,
          x,
          Gt
        ) : process.env.NODE_ENV !== "production" && E("Invalid VNode type:", v, `(${typeof v})`);
    }
    I != null && _ ? an(I, a && a.ref, b, p || a, !p) : I == null && a && a.ref != null && an(a.ref, null, b, a, !0);
  }, q = (a, p, g, y) => {
    if (a == null)
      s(
        p.el = l(p.children),
        g,
        y
      );
    else {
      const _ = p.el = a.el;
      p.children !== a.children && d(_, p.children);
    }
  }, G = (a, p, g, y) => {
    a == null ? s(
      p.el = c(p.children || ""),
      g,
      y
    ) : p.el = a.el;
  }, B = (a, p, g, y) => {
    [a.el, a.anchor] = V(
      a.children,
      p,
      g,
      y,
      a.el,
      a.anchor
    );
  }, L = (a, p, g, y) => {
    if (p.children !== a.children) {
      const _ = h(a.anchor);
      C(a), [p.el, p.anchor] = V(
        p.children,
        g,
        _,
        y
      );
    } else
      p.el = a.el, p.anchor = a.anchor;
  }, ae = ({ el: a, anchor: p }, g, y) => {
    let _;
    for (; a && a !== p; )
      _ = h(a), s(a, g, y), a = _;
    s(p, g, y);
  }, C = ({ el: a, anchor: p }) => {
    let g;
    for (; a && a !== p; )
      g = h(a), o(a), a = g;
    o(p);
  }, X = (a, p, g, y, _, b, w, N, x) => {
    if (p.type === "svg" ? w = "svg" : p.type === "math" && (w = "mathml"), a == null)
      ge(
        p,
        g,
        y,
        _,
        b,
        w,
        N,
        x
      );
    else {
      const v = a.el && a.el._isVueCE ? a.el : null;
      try {
        v && v._beginPatch(), Y(
          a,
          p,
          _,
          b,
          w,
          N,
          x
        );
      } finally {
        v && v._endPatch();
      }
    }
  }, ge = (a, p, g, y, _, b, w, N) => {
    let x, v;
    const { props: I, shapeFlag: O, transition: T, dirs: R } = a;
    if (x = a.el = i(
      a.type,
      b,
      I && I.is,
      I
    ), O & 8 ? u(x, a.children) : O & 16 && k(
      a.children,
      x,
      null,
      y,
      _,
      Ss(a, b),
      w,
      N
    ), R && vt(a, null, y, "created"), ie(x, a, a.scopeId, w, y), I) {
      for (const Q in I)
        Q !== "value" && !on(Q) && r(x, Q, null, I[Q], b, y);
      "value" in I && r(x, "value", null, I.value, b), (v = I.onVnodeBeforeMount) && Qe(v, y, a);
    }
    process.env.NODE_ENV !== "production" && (qn(x, "__vnode", a, !0), qn(x, "__vueParentComponent", y, !0)), R && vt(a, null, y, "beforeMount");
    const J = ia(_, T);
    if (J && T.beforeEnter(x), s(x, p, g), (v = I && I.onVnodeMounted) || J || R) {
      const Q = process.env.NODE_ENV !== "production" && Me;
      ke(() => {
        let ne;
        process.env.NODE_ENV !== "production" && (ne = Co(Q));
        try {
          v && Qe(v, y, a), J && T.enter(x), R && vt(a, null, y, "mounted");
        } finally {
          process.env.NODE_ENV !== "production" && Co(ne);
        }
      }, _);
    }
  }, ie = (a, p, g, y, _) => {
    if (g && m(a, g), y)
      for (let b = 0; b < y.length; b++)
        m(a, y[b]);
    if (_) {
      let b = _.subTree;
      if (process.env.NODE_ENV !== "production" && b.patchFlag > 0 && b.patchFlag & 2048 && (b = po(b.children) || b), p === b || Ai(b.type) && (b.ssContent === p || b.ssFallback === p)) {
        const w = _.vnode;
        ie(
          a,
          w,
          w.scopeId,
          w.slotScopeIds,
          _.parent
        );
      }
    }
  }, k = (a, p, g, y, _, b, w, N, x = 0) => {
    for (let v = x; v < a.length; v++) {
      const I = a[v] = N ? dt(a[v]) : Le(a[v]);
      S(
        null,
        I,
        p,
        g,
        y,
        _,
        b,
        w,
        N
      );
    }
  }, Y = (a, p, g, y, _, b, w) => {
    const N = p.el = a.el;
    process.env.NODE_ENV !== "production" && (N.__vnode = p);
    let { patchFlag: x, dynamicChildren: v, dirs: I } = p;
    x |= a.patchFlag & 16;
    const O = a.props || ee, T = p.props || ee;
    let R;
    if (g && yt(g, !1), (R = T.onVnodeBeforeUpdate) && Qe(R, g, p, a), I && vt(p, a, g, "beforeUpdate"), g && yt(g, !0), process.env.NODE_ENV !== "production" && Me && (x = 0, w = !1, v = null), (O.innerHTML && T.innerHTML == null || O.textContent && T.textContent == null) && u(N, ""), v ? (se(
      a.dynamicChildren,
      v,
      N,
      g,
      y,
      Ss(p, _),
      b
    ), process.env.NODE_ENV !== "production" && Bn(a, p)) : w || Ee(
      a,
      p,
      N,
      null,
      g,
      y,
      Ss(p, _),
      b,
      !1
    ), x > 0) {
      if (x & 16)
        D(N, O, T, g, _);
      else if (x & 2 && O.class !== T.class && r(N, "class", null, T.class, _), x & 4 && r(N, "style", O.style, T.style, _), x & 8) {
        const J = p.dynamicProps;
        for (let Q = 0; Q < J.length; Q++) {
          const ne = J[Q], fe = O[ne], xe = T[ne];
          (xe !== fe || ne === "value") && r(N, ne, fe, xe, _, g);
        }
      }
      x & 1 && a.children !== p.children && u(N, p.children);
    } else !w && v == null && D(N, O, T, g, _);
    ((R = T.onVnodeUpdated) || I) && ke(() => {
      R && Qe(R, g, p, a), I && vt(p, a, g, "updated");
    }, y);
  }, se = (a, p, g, y, _, b, w) => {
    for (let N = 0; N < p.length; N++) {
      const x = a[N], v = p[N], I = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        x.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === Ve || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !St(x, v) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? f(x.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      S(
        x,
        v,
        I,
        null,
        y,
        _,
        b,
        w,
        !0
      );
    }
  }, D = (a, p, g, y, _) => {
    if (p !== g) {
      if (p !== ee)
        for (const b in p)
          !on(b) && !(b in g) && r(
            a,
            b,
            p[b],
            null,
            _,
            y
          );
      for (const b in g) {
        if (on(b)) continue;
        const w = g[b], N = p[b];
        w !== N && b !== "value" && r(a, b, N, w, _, y);
      }
      "value" in g && r(a, "value", p.value, g.value, _);
    }
  }, re = (a, p, g, y, _, b, w, N, x) => {
    const v = p.el = a ? a.el : l(""), I = p.anchor = a ? a.anchor : l("");
    let { patchFlag: O, dynamicChildren: T, slotScopeIds: R } = p;
    process.env.NODE_ENV !== "production" && // #5523 dev root fragment may inherit directives
    (Me || O & 2048) && (O = 0, x = !1, T = null), R && (N = N ? N.concat(R) : R), a == null ? (s(v, g, y), s(I, g, y), k(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      g,
      I,
      _,
      b,
      w,
      N,
      x
    )) : O > 0 && O & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === T.length ? (se(
      a.dynamicChildren,
      T,
      g,
      _,
      b,
      w,
      N
    ), process.env.NODE_ENV !== "production" ? Bn(a, p) : (
      // #2080 if the stable fragment has a key, it's a <template v-for> that may
      //  get moved around. Make sure all root level vnodes inherit el.
      // #2134 or if it's a component root, it may also get moved around
      // as the component is being moved.
      (p.key != null || _ && p === _.subTree) && Bn(
        a,
        p,
        !0
        /* shallow */
      )
    )) : Ee(
      a,
      p,
      g,
      I,
      _,
      b,
      w,
      N,
      x
    );
  }, ye = (a, p, g, y, _, b, w, N, x) => {
    p.slotScopeIds = N, a == null ? p.shapeFlag & 512 ? _.ctx.activate(
      p,
      g,
      y,
      w,
      x
    ) : ce(
      p,
      g,
      y,
      _,
      b,
      w,
      x
    ) : me(a, p, x);
  }, ce = (a, p, g, y, _, b, w) => {
    const N = a.component = _a(
      a,
      y,
      _
    );
    if (process.env.NODE_ENV !== "production" && N.type.__hmrId && Yl(N), process.env.NODE_ENV !== "production" && (jn(a), $t(N, "mount")), Vn(a) && (N.ctx.renderer = Gt), process.env.NODE_ENV !== "production" && $t(N, "init"), va(N, !1, w), process.env.NODE_ENV !== "production" && Pt(N, "init"), process.env.NODE_ENV !== "production" && Me && (a.el = null), N.asyncDep) {
      if (_ && _.registerDep(N, U, w), !a.el) {
        const x = N.subTree = Ae(pe);
        G(null, x, p, g), a.placeholder = x.el;
      }
    } else
      U(
        N,
        a,
        p,
        g,
        _,
        b,
        w
      );
    process.env.NODE_ENV !== "production" && (Fn(), Pt(N, "mount"));
  }, me = (a, p, g) => {
    const y = p.component = a.component;
    if (Bc(a, p, g))
      if (y.asyncDep && !y.asyncResolved) {
        process.env.NODE_ENV !== "production" && jn(p), H(y, p, g), process.env.NODE_ENV !== "production" && Fn();
        return;
      } else
        y.next = p, y.update();
    else
      p.el = a.el, y.vnode = p;
  }, U = (a, p, g, y, _, b, w) => {
    const N = () => {
      if (a.isMounted) {
        let { next: O, bu: T, u: R, parent: J, vnode: Q } = a;
        {
          const Ge = Vi(a);
          if (Ge) {
            O && (O.el = Q.el, H(a, O, w)), Ge.asyncDep.then(() => {
              ke(() => {
                a.isUnmounted || v();
              }, _);
            });
            return;
          }
        }
        let ne = O, fe;
        process.env.NODE_ENV !== "production" && jn(O || a.vnode), yt(a, !1), O ? (O.el = Q.el, H(a, O, w)) : O = Q, T && jt(T), (fe = O.props && O.props.onVnodeBeforeUpdate) && Qe(fe, J, O, Q), yt(a, !0), process.env.NODE_ENV !== "production" && $t(a, "render");
        const xe = Fo(a);
        process.env.NODE_ENV !== "production" && Pt(a, "render");
        const Je = a.subTree;
        a.subTree = xe, process.env.NODE_ENV !== "production" && $t(a, "patch"), S(
          Je,
          xe,
          // parent may have changed if it's in a teleport
          f(Je.el),
          // anchor may have changed if it's in a fragment
          In(Je),
          a,
          _,
          b
        ), process.env.NODE_ENV !== "production" && Pt(a, "patch"), O.el = xe.el, ne === null && Uc(a, xe.el), R && ke(R, _), (fe = O.props && O.props.onVnodeUpdated) && ke(
          () => Qe(fe, J, O, Q),
          _
        ), process.env.NODE_ENV !== "production" && Gr(a), process.env.NODE_ENV !== "production" && Fn();
      } else {
        let O;
        const { el: T, props: R } = p, { bm: J, m: Q, parent: ne, root: fe, type: xe } = a, Je = un(p);
        yt(a, !1), J && jt(J), !Je && (O = R && R.onVnodeBeforeMount) && Qe(O, ne, p), yt(a, !0);
        {
          fe.ce && fe.ce._hasShadowRoot() && fe.ce._injectChildStyle(
            xe,
            a.parent ? a.parent.type : void 0
          ), process.env.NODE_ENV !== "production" && $t(a, "render");
          const Ge = a.subTree = Fo(a);
          process.env.NODE_ENV !== "production" && Pt(a, "render"), process.env.NODE_ENV !== "production" && $t(a, "patch"), S(
            null,
            Ge,
            g,
            y,
            a,
            _,
            b
          ), process.env.NODE_ENV !== "production" && Pt(a, "patch"), p.el = Ge.el;
        }
        if (Q && ke(Q, _), !Je && (O = R && R.onVnodeMounted)) {
          const Ge = p;
          ke(
            () => Qe(O, ne, Ge),
            _
          );
        }
        (p.shapeFlag & 256 || ne && un(ne.vnode) && ne.vnode.shapeFlag & 256) && a.a && ke(a.a, _), a.isMounted = !0, process.env.NODE_ENV !== "production" && ec(a), p = g = y = null;
      }
    };
    a.scope.on();
    const x = a.effect = new Sr(N);
    a.scope.off();
    const v = a.update = x.run.bind(x), I = a.job = x.runIfDirty.bind(x);
    I.i = a, I.id = a.uid, x.scheduler = () => ps(I), yt(a, !0), process.env.NODE_ENV !== "production" && (x.onTrack = a.rtc ? (O) => jt(a.rtc, O) : void 0, x.onTrigger = a.rtg ? (O) => jt(a.rtg, O) : void 0), v();
  }, H = (a, p, g) => {
    p.component = a;
    const y = a.vnode.props;
    a.vnode = p, a.next = null, zc(a, p.props, y, g), na(a, p.children, g), Ke(), Vo(a), We();
  }, Ee = (a, p, g, y, _, b, w, N, x = !1) => {
    const v = a && a.children, I = a ? a.shapeFlag : 0, O = p.children, { patchFlag: T, shapeFlag: R } = p;
    if (T > 0) {
      if (T & 128) {
        K(
          v,
          O,
          g,
          y,
          _,
          b,
          w,
          N,
          x
        );
        return;
      } else if (T & 256) {
        $(
          v,
          O,
          g,
          y,
          _,
          b,
          w,
          N,
          x
        );
        return;
      }
    }
    R & 8 ? (I & 16 && Jt(v, _, b), O !== v && u(g, O)) : I & 16 ? R & 16 ? K(
      v,
      O,
      g,
      y,
      _,
      b,
      w,
      N,
      x
    ) : Jt(v, _, b, !0) : (I & 8 && u(g, ""), R & 16 && k(
      O,
      g,
      y,
      _,
      b,
      w,
      N,
      x
    ));
  }, $ = (a, p, g, y, _, b, w, N, x) => {
    a = a || Bt, p = p || Bt;
    const v = a.length, I = p.length, O = Math.min(v, I);
    let T;
    for (T = 0; T < O; T++) {
      const R = p[T] = x ? dt(p[T]) : Le(p[T]);
      S(
        a[T],
        R,
        g,
        null,
        _,
        b,
        w,
        N,
        x
      );
    }
    v > I ? Jt(
      a,
      _,
      b,
      !0,
      !1,
      O
    ) : k(
      p,
      g,
      y,
      _,
      b,
      w,
      N,
      x,
      O
    );
  }, K = (a, p, g, y, _, b, w, N, x) => {
    let v = 0;
    const I = p.length;
    let O = a.length - 1, T = I - 1;
    for (; v <= O && v <= T; ) {
      const R = a[v], J = p[v] = x ? dt(p[v]) : Le(p[v]);
      if (St(R, J))
        S(
          R,
          J,
          g,
          null,
          _,
          b,
          w,
          N,
          x
        );
      else
        break;
      v++;
    }
    for (; v <= O && v <= T; ) {
      const R = a[O], J = p[T] = x ? dt(p[T]) : Le(p[T]);
      if (St(R, J))
        S(
          R,
          J,
          g,
          null,
          _,
          b,
          w,
          N,
          x
        );
      else
        break;
      O--, T--;
    }
    if (v > O) {
      if (v <= T) {
        const R = T + 1, J = R < I ? p[R].el : y;
        for (; v <= T; )
          S(
            null,
            p[v] = x ? dt(p[v]) : Le(p[v]),
            g,
            J,
            _,
            b,
            w,
            N,
            x
          ), v++;
      }
    } else if (v > T)
      for (; v <= O; )
        te(a[v], _, b, !0), v++;
    else {
      const R = v, J = v, Q = /* @__PURE__ */ new Map();
      for (v = J; v <= T; v++) {
        const Oe = p[v] = x ? dt(p[v]) : Le(p[v]);
        Oe.key != null && (process.env.NODE_ENV !== "production" && Q.has(Oe.key) && E(
          "Duplicate keys found during update:",
          JSON.stringify(Oe.key),
          "Make sure keys are unique."
        ), Q.set(Oe.key, v));
      }
      let ne, fe = 0;
      const xe = T - J + 1;
      let Je = !1, Ge = 0;
      const Xt = new Array(xe);
      for (v = 0; v < xe; v++) Xt[v] = 0;
      for (v = R; v <= O; v++) {
        const Oe = a[v];
        if (fe >= xe) {
          te(Oe, _, b, !0);
          continue;
        }
        let Xe;
        if (Oe.key != null)
          Xe = Q.get(Oe.key);
        else
          for (ne = J; ne <= T; ne++)
            if (Xt[ne - J] === 0 && St(Oe, p[ne])) {
              Xe = ne;
              break;
            }
        Xe === void 0 ? te(Oe, _, b, !0) : (Xt[Xe - J] = v + 1, Xe >= Ge ? Ge = Xe : Je = !0, S(
          Oe,
          p[Xe],
          g,
          null,
          _,
          b,
          w,
          N,
          x
        ), fe++);
      }
      const yo = Je ? la(Xt) : Bt;
      for (ne = yo.length - 1, v = xe - 1; v >= 0; v--) {
        const Oe = J + v, Xe = p[Oe], Eo = p[Oe + 1], xo = Oe + 1 < I ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Eo.el || Ci(Eo)
        ) : y;
        Xt[v] === 0 ? S(
          null,
          Xe,
          g,
          xo,
          _,
          b,
          w,
          N,
          x
        ) : Je && (ne < 0 || v !== yo[ne] ? j(Xe, g, xo, 2) : ne--);
      }
    }
  }, j = (a, p, g, y, _ = null) => {
    const { el: b, type: w, transition: N, children: x, shapeFlag: v } = a;
    if (v & 6) {
      j(a.component.subTree, p, g, y);
      return;
    }
    if (v & 128) {
      a.suspense.move(p, g, y);
      return;
    }
    if (v & 64) {
      w.move(a, p, g, Gt);
      return;
    }
    if (w === Ve) {
      s(b, p, g);
      for (let O = 0; O < x.length; O++)
        j(x[O], p, g, y);
      s(a.anchor, p, g);
      return;
    }
    if (w === Un) {
      ae(a, p, g);
      return;
    }
    if (y !== 2 && v & 1 && N)
      if (y === 0)
        N.beforeEnter(b), s(b, p, g), ke(() => N.enter(b), _);
      else {
        const { leave: O, delayLeave: T, afterLeave: R } = N, J = () => {
          a.ctx.isUnmounted ? o(b) : s(b, p, g);
        }, Q = () => {
          b._isLeaving && b[et](
            !0
            /* cancelled */
          ), O(b, () => {
            J(), R && R();
          });
        };
        T ? T(b, J, Q) : Q();
      }
    else
      s(b, p, g);
  }, te = (a, p, g, y = !1, _ = !1) => {
    const {
      type: b,
      props: w,
      ref: N,
      children: x,
      dynamicChildren: v,
      shapeFlag: I,
      patchFlag: O,
      dirs: T,
      cacheIndex: R,
      memo: J
    } = a;
    if (O === -2 && (_ = !1), N != null && (Ke(), an(N, null, g, a, !0), We()), R != null && (p.renderCache[R] = void 0), I & 256) {
      p.ctx.deactivate(a);
      return;
    }
    const Q = I & 1 && T, ne = !un(a);
    let fe;
    if (ne && (fe = w && w.onVnodeBeforeUnmount) && Qe(fe, p, a), I & 6)
      qi(a.component, g, y);
    else {
      if (I & 128) {
        a.suspense.unmount(g, y);
        return;
      }
      Q && vt(a, null, p, "beforeUnmount"), I & 64 ? a.type.remove(
        a,
        p,
        g,
        Gt,
        y
      ) : v && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !v.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== Ve || O > 0 && O & 64) ? Jt(
        v,
        p,
        g,
        !1,
        !0
      ) : (b === Ve && O & 384 || !_ && I & 16) && Jt(x, p, g), y && $e(a);
    }
    const xe = J != null && R == null;
    (ne && (fe = w && w.onVnodeUnmounted) || Q || xe) && ke(() => {
      fe && Qe(fe, p, a), Q && vt(a, null, p, "unmounted"), xe && (a.el = null);
    }, g);
  }, $e = (a) => {
    const { type: p, el: g, anchor: y, transition: _ } = a;
    if (p === Ve) {
      process.env.NODE_ENV !== "production" && a.patchFlag > 0 && a.patchFlag & 2048 && _ && !_.persisted ? a.children.forEach((w) => {
        w.type === pe ? o(w.el) : $e(w);
      }) : kn(g, y);
      return;
    }
    if (p === Un) {
      C(a);
      return;
    }
    const b = () => {
      o(g), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (a.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: w, delayLeave: N } = _, x = () => w(g, b);
      N ? N(a.el, b, x) : x();
    } else
      b();
  }, kn = (a, p) => {
    let g;
    for (; a !== p; )
      g = h(a), o(a), a = g;
    o(p);
  }, qi = (a, p, g) => {
    process.env.NODE_ENV !== "production" && a.type.__hmrId && Jl(a);
    const { bum: y, scope: _, job: b, subTree: w, um: N, m: x, a: v } = a;
    Wo(x), Wo(v), y && jt(y), _.stop(), b && (b.flags |= 8, te(w, a, p, g)), N && ke(N, p), ke(() => {
      a.isUnmounted = !0;
    }, p), process.env.NODE_ENV !== "production" && nc(a);
  }, Jt = (a, p, g, y = !1, _ = !1, b = 0) => {
    for (let w = b; w < a.length; w++)
      te(a[w], p, g, y, _);
  }, In = (a) => {
    if (a.shapeFlag & 6)
      return In(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const p = h(a.anchor || a.el), g = p && p[fc];
    return g ? h(g) : p;
  };
  let _s = !1;
  const vo = (a, p, g) => {
    let y;
    a == null ? p._vnode && (te(p._vnode, null, null, !0), y = p._vnode.component) : S(
      p._vnode || null,
      a,
      p,
      null,
      null,
      null,
      g
    ), p._vnode = a, _s || (_s = !0, Vo(y), qr(), _s = !1);
  }, Gt = {
    p: S,
    um: te,
    m: j,
    r: $e,
    mt: ce,
    mc: k,
    pc: Ee,
    pbc: se,
    n: In,
    o: e
  };
  return {
    render: vo,
    hydrate: void 0,
    createApp: Pc(vo)
  };
}
function Ss({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function yt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ia(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Bn(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (A(s) && A(o))
    for (let r = 0; r < s.length; r++) {
      const i = s[r];
      let l = o[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = o[r] = dt(o[r]), l.el = i.el), !n && l.patchFlag !== -2 && Bn(i, l)), l.type === Cn && (l.patchFlag === -1 && (l = o[r] = dt(l)), l.el = i.el), l.type === pe && !l.el && (l.el = i.el), process.env.NODE_ENV !== "production" && l.el && (l.el.__vnode = l);
    }
}
function la(e) {
  const t = e.slice(), n = [0];
  let s, o, r, i, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const d = e[s];
    if (d !== 0) {
      if (o = n[n.length - 1], e[o] < d) {
        t[s] = o, n.push(s);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        l = r + i >> 1, e[n[l]] < d ? r = l + 1 : i = l;
      d < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
  return n;
}
function Vi(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Vi(t);
}
function Wo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Ci(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Ci(t.subTree) : null;
}
const Ai = (e) => e.__isSuspense;
function ca(e, t) {
  t && t.pendingBranch ? A(e) ? t.effects.push(...e) : t.effects.push(e) : zr(e);
}
const Ve = /* @__PURE__ */ Symbol.for("v-fgt"), Cn = /* @__PURE__ */ Symbol.for("v-txt"), pe = /* @__PURE__ */ Symbol.for("v-cmt"), Un = /* @__PURE__ */ Symbol.for("v-stc"), fn = [];
let Re = null;
function ue(e = !1) {
  fn.push(Re = e ? null : []);
}
function aa() {
  fn.pop(), Re = fn[fn.length - 1] || null;
}
let bn = 1;
function ss(e, t = !1) {
  bn += e, e < 0 && Re && t && (Re.hasOnce = !0);
}
function Ti(e) {
  return e.dynamicChildren = bn > 0 ? Re || Bt : null, aa(), bn > 0 && Re && Re.push(e), e;
}
function de(e, t, n, s, o, r) {
  return Ti(
    P(
      e,
      t,
      n,
      s,
      o,
      r,
      !0
    )
  );
}
function ua(e, t, n, s, o) {
  return Ti(
    Ae(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function qt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function St(e, t) {
  if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
    const n = Ln.get(t.type);
    if (n && n.has(e.component))
      return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
  }
  return e.type === t.type && e.key === t.key;
}
const fa = (...e) => Ii(
  ...e
), ki = ({ key: e }) => e ?? null, Kn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? le(e) || /* @__PURE__ */ he(e) || M(e) ? { i: Ce, r: e, k: t, f: !!n } : e : null);
function P(e, t = null, n = null, s = 0, o = null, r = e === Ve ? 0 : 1, i = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ki(t),
    ref: t && Kn(t),
    scopeId: Qr,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: Ce
  };
  return l ? (mo(c, n), r & 128 && e.normalize(c)) : n && (c.shapeFlag |= le(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && E("VNode created with invalid key (NaN). VNode type:", c.type), bn > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  Re && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Re.push(c), c;
}
const Ae = process.env.NODE_ENV !== "production" ? fa : Ii;
function Ii(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === Oc) && (process.env.NODE_ENV !== "production" && !e && E(`Invalid vnode type when creating vnode: ${e}.`), e = pe), qt(e)) {
    const l = it(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && mo(l, n), bn > 0 && !r && Re && (l.shapeFlag & 6 ? Re[Re.indexOf(e)] = l : Re.push(l)), l.patchFlag = -2, l;
  }
  if (ji(e) && (e = e.__vccOpts), t) {
    t = da(t);
    let { class: l, style: c } = t;
    l && !le(l) && (t.class = Dt(l)), z(c) && (/* @__PURE__ */ Yn(c) && !A(c) && (c = oe({}, c)), t.style = as(c));
  }
  const i = le(e) ? 1 : Ai(e) ? 128 : si(e) ? 64 : z(e) ? 4 : M(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && i & 4 && /* @__PURE__ */ Yn(e) && (e = /* @__PURE__ */ F(e), E(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    e
  )), P(
    e,
    t,
    n,
    s,
    o,
    i,
    r,
    !0
  );
}
function da(e) {
  return e ? /* @__PURE__ */ Yn(e) || xi(e) ? oe({}, e) : e : null;
}
function it(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: i, children: l, transition: c } = e, d = t ? ha(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && ki(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? A(r) ? r.concat(Kn(t)) : [r, Kn(t)] : Kn(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && i === -1 && A(l) ? l.map(Mi) : l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Ve ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && it(e.ssContent),
    ssFallback: e.ssFallback && it(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && s && _n(
    u,
    c.clone(u)
  ), u;
}
function Mi(e) {
  const t = it(e);
  return A(e.children) && (t.children = e.children.map(Mi)), t;
}
function pa(e = " ", t = 0) {
  return Ae(Cn, null, e, t);
}
function Rt(e = "", t = !1) {
  return t ? (ue(), ua(pe, null, e)) : Ae(pe, null, e);
}
function Le(e) {
  return e == null || typeof e == "boolean" ? Ae(pe) : A(e) ? Ae(
    Ve,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : qt(e) ? dt(e) : Ae(Cn, null, String(e));
}
function dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : it(e);
}
function mo(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (A(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), mo(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !xi(t) ? t._ctx = Ce : o === 3 && Ce && (Ce.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else M(t) ? (t = { default: t, _ctx: Ce }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [pa(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ha(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Dt([t.class, s.class]));
      else if (o === "style")
        t.style = as([t.style, s.style]);
      else if (Nn(o)) {
        const r = t[o], i = s[o];
        i && r !== i && !(A(r) && r.includes(i)) ? t[o] = r ? [].concat(r, i) : i : i == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !dn(o) && (t[o] = i);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function Qe(e, t, n, s = null) {
  Ye(e, t, 7, [
    n,
    s
  ]);
}
const ga = mi();
let ma = 0;
function _a(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || ga, r = {
    uid: ma++,
    vnode: e,
    type: s,
    parent: t,
    appContext: o,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new fl(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(o.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: wi(s, o),
    emitsOptions: _i(s, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ee,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: ee,
    data: ee,
    props: ee,
    attrs: ee,
    slots: ee,
    refs: ee,
    setupState: ee,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return process.env.NODE_ENV !== "production" ? r.ctx = Sc(r) : r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = jc.bind(null, r), e.ce && e.ce(r), r;
}
let _e = null;
const _o = () => _e || Ce;
let os, Ws;
{
  const e = On(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((i) => i(r)) : o[0](r);
    };
  };
  os = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => _e = n
  ), Ws = t(
    "__VUE_SSR_SETTERS__",
    (n) => vn = n
  );
}
const An = (e) => {
  const t = _e;
  return os(e), e.scope.on(), () => {
    e.scope.off(), os(t);
  };
}, zo = () => {
  _e && _e.scope.off(), os(null);
}, ba = /* @__PURE__ */ ht("slot,component");
function zs(e, { isNativeTag: t }) {
  (ba(e) || t(e)) && E(
    "Do not use built-in or reserved HTML elements as component id: " + e
  );
}
function $i(e) {
  return e.vnode.shapeFlag & 4;
}
let vn = !1;
function va(e, t = !1, n = !1) {
  t && Ws(t);
  const { props: s, children: o } = e.vnode, r = $i(e);
  Kc(e, s, r, t), ta(e, o, n || t);
  const i = r ? ya(e, t) : void 0;
  return t && Ws(!1), i;
}
function ya(e, t) {
  const n = e.type;
  if (process.env.NODE_ENV !== "production") {
    if (n.name && zs(n.name, e.appContext.config), n.components) {
      const o = Object.keys(n.components);
      for (let r = 0; r < o.length; r++)
        zs(o[r], e.appContext.config);
    }
    if (n.directives) {
      const o = Object.keys(n.directives);
      for (let r = 0; r < o.length; r++)
        ei(o[r]);
    }
    n.compilerOptions && Ea() && E(
      '"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.'
    );
  }
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, pi), process.env.NODE_ENV !== "production" && Dc(e);
  const { setup: s } = n;
  if (s) {
    Ke();
    const o = e.setupContext = s.length > 1 ? Na(e) : null, r = An(e), i = Yt(
      s,
      e,
      0,
      [
        process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ot(e.props) : e.props,
        o
      ]
    ), l = Gs(i);
    if (We(), r(), (l || e.sp) && !un(e) && ui(e), l) {
      if (i.then(zo, zo), t)
        return i.then((c) => {
          qo(e, c, t);
        }).catch((c) => {
          Sn(c, e, 0);
        });
      if (e.asyncDep = i, process.env.NODE_ENV !== "production" && !e.suspense) {
        const c = Tn(e, n);
        E(
          `Component <${c}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
        );
      }
    } else
      qo(e, i, t);
  } else
    Pi(e, t);
}
function qo(e, t, n) {
  M(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : z(t) ? (process.env.NODE_ENV !== "production" && qt(t) && E(
    "setup() should not return VNodes directly - return a render function instead."
  ), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = Br(t), process.env.NODE_ENV !== "production" && Vc(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && E(
    `setup() should return an object. Received: ${t === null ? "null" : typeof t}`
  ), Pi(e, n);
}
const Ea = () => !0;
function Pi(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ve);
  {
    const o = An(e);
    Ke();
    try {
      Ac(e);
    } finally {
      We(), o();
    }
  }
  process.env.NODE_ENV !== "production" && !s.render && e.render === ve && !t && (s.template ? E(
    'Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".'
  ) : E("Component is missing template or render function: ", s));
}
const Yo = process.env.NODE_ENV !== "production" ? {
  get(e, t) {
    return ts(), be(e, "get", ""), e[t];
  },
  set() {
    return E("setupContext.attrs is readonly."), !1;
  },
  deleteProperty() {
    return E("setupContext.attrs is readonly."), !1;
  }
} : {
  get(e, t) {
    return be(e, "get", ""), e[t];
  }
};
function xa(e) {
  return new Proxy(e.slots, {
    get(t, n) {
      return be(e, "get", "$slots"), t[n];
    }
  });
}
function Na(e) {
  const t = (n) => {
    if (process.env.NODE_ENV !== "production" && (e.exposed && E("expose() should be called only once per setup()."), n != null)) {
      let s = typeof n;
      s === "object" && (A(n) ? s = "array" : /* @__PURE__ */ he(n) && (s = "ref")), s !== "object" && E(
        `expose() should be passed a plain object, received ${s}.`
      );
    }
    e.exposed = n || {};
  };
  if (process.env.NODE_ENV !== "production") {
    let n, s;
    return Object.freeze({
      get attrs() {
        return n || (n = new Proxy(e.attrs, Yo));
      },
      get slots() {
        return s || (s = xa(e));
      },
      get emit() {
        return (o, ...r) => e.emit(o, ...r);
      },
      expose: t
    });
  } else
    return {
      attrs: new Proxy(e.attrs, Yo),
      slots: e.slots,
      emit: e.emit,
      expose: t
    };
}
function ms(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Br(kl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Tt)
        return Tt[n](e);
    },
    has(t, n) {
      return n in t || n in Tt;
    }
  })) : e.proxy;
}
const wa = /(?:^|[-_])\w/g, Oa = (e) => e.replace(wa, (t) => t.toUpperCase()).replace(/[-_]/g, "");
function Ri(e, t = !0) {
  return M(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Tn(e, t, n = !1) {
  let s = Ri(t);
  if (!s && t.__file) {
    const o = t.__file.match(/([^/\\]+)\.\w+$/);
    o && (s = o[1]);
  }
  if (!s && e) {
    const o = (r) => {
      for (const i in r)
        if (r[i] === t)
          return i;
    };
    s = o(e.components) || e.parent && o(
      e.parent.type.components
    ) || o(e.appContext.components);
  }
  return s ? Oa(s) : n ? "App" : "Anonymous";
}
function ji(e) {
  return M(e) && "__vccOpts" in e;
}
const Ht = (e, t) => {
  const n = /* @__PURE__ */ Rl(e, t, vn);
  if (process.env.NODE_ENV !== "production") {
    const s = _o();
    s && s.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function Sa(e, t, n) {
  try {
    ss(-1);
    const s = arguments.length;
    return s === 2 ? z(t) && !A(t) ? qt(t) ? Ae(e, null, [t]) : Ae(e, t) : Ae(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && qt(n) && (n = [n]), Ae(e, t, n));
  } finally {
    ss(1);
  }
}
function Da() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const e = { style: "color:#3ba776" }, t = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, s = { style: "color:#eb2f96" }, o = {
    __vue_custom_formatter: !0,
    header(f) {
      if (!z(f))
        return null;
      if (f.__isVue)
        return ["div", e, "VueInstance"];
      if (/* @__PURE__ */ he(f)) {
        Ke();
        const h = f.value;
        return We(), [
          "div",
          {},
          ["span", e, u(f)],
          "<",
          l(h),
          ">"
        ];
      } else {
        if (/* @__PURE__ */ bt(f))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ Te(f) ? "ShallowReactive" : "Reactive"],
            "<",
            l(f),
            `>${/* @__PURE__ */ ze(f) ? " (readonly)" : ""}`
          ];
        if (/* @__PURE__ */ ze(f))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ Te(f) ? "ShallowReadonly" : "Readonly"],
            "<",
            l(f),
            ">"
          ];
      }
      return null;
    },
    hasBody(f) {
      return f && f.__isVue;
    },
    body(f) {
      if (f && f.__isVue)
        return [
          "div",
          {},
          ...r(f.$)
        ];
    }
  };
  function r(f) {
    const h = [];
    f.type.props && f.props && h.push(i("props", /* @__PURE__ */ F(f.props))), f.setupState !== ee && h.push(i("setup", f.setupState)), f.data !== ee && h.push(i("data", /* @__PURE__ */ F(f.data)));
    const m = c(f, "computed");
    m && h.push(i("computed", m));
    const V = c(f, "inject");
    return V && h.push(i("injected", V)), h.push([
      "div",
      {},
      [
        "span",
        {
          style: s.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: f }]
    ]), h;
  }
  function i(f, h) {
    return h = oe({}, h), Object.keys(h).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        f
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(h).map((m) => [
          "div",
          {},
          ["span", s, m + ": "],
          l(h[m], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function l(f, h = !0) {
    return typeof f == "number" ? ["span", t, f] : typeof f == "string" ? ["span", n, JSON.stringify(f)] : typeof f == "boolean" ? ["span", s, f] : z(f) ? ["object", { object: h ? /* @__PURE__ */ F(f) : f }] : ["span", n, String(f)];
  }
  function c(f, h) {
    const m = f.type;
    if (M(m))
      return;
    const V = {};
    for (const S in f.ctx)
      d(m, S, h) && (V[S] = f.ctx[S]);
    return V;
  }
  function d(f, h, m) {
    const V = f[m];
    if (A(V) && V.includes(h) || z(V) && h in V || f.extends && d(f.extends, h, m) || f.mixins && f.mixins.some((S) => d(S, h, m)))
      return !0;
  }
  function u(f) {
    return /* @__PURE__ */ Te(f) ? "ShallowRef" : f.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(o) : window.devtoolsFormatters = [o];
}
const Jo = "3.5.32", Fe = process.env.NODE_ENV !== "production" ? E : ve;
process.env.NODE_ENV;
process.env.NODE_ENV;
/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let qs;
const Go = typeof window < "u" && window.trustedTypes;
if (Go)
  try {
    qs = /* @__PURE__ */ Go.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch (e) {
    process.env.NODE_ENV !== "production" && Fe(`Error creating trusted types policy: ${e}`);
  }
const Fi = qs ? (e) => qs.createHTML(e) : (e) => e, Va = "http://www.w3.org/2000/svg", Ca = "http://www.w3.org/1998/Math/MathML", at = typeof document < "u" ? document : null, Xo = at && /* @__PURE__ */ at.createElement("template"), Aa = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? at.createElementNS(Va, e) : t === "mathml" ? at.createElementNS(Ca, e) : n ? at.createElement(e, { is: n }) : at.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => at.createTextNode(e),
  createComment: (e) => at.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => at.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, o, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === r || !(o = o.nextSibling)); )
        ;
    else {
      Xo.innerHTML = Fi(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Xo.content;
      if (s === "svg" || s === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, mt = "transition", tn = "animation", yn = /* @__PURE__ */ Symbol("_vtc"), Li = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Ta = /* @__PURE__ */ oe(
  {},
  oi,
  Li
), ka = (e) => (e.displayName = "Transition", e.props = Ta, e), Ia = /* @__PURE__ */ ka(
  (e, { slots: t }) => Sa(hc, Ma(e), t)
), Et = (e, t = []) => {
  A(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Qo = (e) => e ? A(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Ma(e) {
  const t = {};
  for (const D in e)
    D in Li || (t[D] = e[D]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: o,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: c = r,
    appearActiveClass: d = i,
    appearToClass: u = l,
    leaveFromClass: f = `${n}-leave-from`,
    leaveActiveClass: h = `${n}-leave-active`,
    leaveToClass: m = `${n}-leave-to`
  } = e, V = $a(o), S = V && V[0], q = V && V[1], {
    onBeforeEnter: G,
    onEnter: B,
    onEnterCancelled: L,
    onLeave: ae,
    onLeaveCancelled: C,
    onBeforeAppear: X = G,
    onAppear: ge = B,
    onAppearCancelled: ie = L
  } = t, k = (D, re, ye, ce) => {
    D._enterCancelled = ce, xt(D, re ? u : l), xt(D, re ? d : i), ye && ye();
  }, Y = (D, re) => {
    D._isLeaving = !1, xt(D, f), xt(D, m), xt(D, h), re && re();
  }, se = (D) => (re, ye) => {
    const ce = D ? ge : B, me = () => k(re, D, ye);
    Et(ce, [re, me]), Zo(() => {
      xt(re, D ? c : r), ct(re, D ? u : l), Qo(ce) || er(re, s, S, me);
    });
  };
  return oe(t, {
    onBeforeEnter(D) {
      Et(G, [D]), ct(D, r), ct(D, i);
    },
    onBeforeAppear(D) {
      Et(X, [D]), ct(D, c), ct(D, d);
    },
    onEnter: se(!1),
    onAppear: se(!0),
    onLeave(D, re) {
      D._isLeaving = !0;
      const ye = () => Y(D, re);
      ct(D, f), D._enterCancelled ? (ct(D, h), sr(D)) : (sr(D), ct(D, h)), Zo(() => {
        D._isLeaving && (xt(D, f), ct(D, m), Qo(ae) || er(D, s, q, ye));
      }), Et(ae, [D, ye]);
    },
    onEnterCancelled(D) {
      k(D, !1, void 0, !0), Et(L, [D]);
    },
    onAppearCancelled(D) {
      k(D, !0, void 0, !0), Et(ie, [D]);
    },
    onLeaveCancelled(D) {
      Y(D), Et(C, [D]);
    }
  });
}
function $a(e) {
  if (e == null)
    return null;
  if (z(e))
    return [Ds(e.enter), Ds(e.leave)];
  {
    const t = Ds(e);
    return [t, t];
  }
}
function Ds(e) {
  const t = Ts(e);
  return process.env.NODE_ENV !== "production" && Kl(t, "<transition> explicit duration"), t;
}
function ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[yn] || (e[yn] = /* @__PURE__ */ new Set())).add(t);
}
function xt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[yn];
  n && (n.delete(t), n.size || (e[yn] = void 0));
}
function Zo(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Pa = 0;
function er(e, t, n, s) {
  const o = e._endId = ++Pa, r = () => {
    o === e._endId && s();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: i, timeout: l, propCount: c } = Ra(e, t);
  if (!i)
    return s();
  const d = i + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(d, h), r();
  }, h = (m) => {
    m.target === e && ++u >= c && f();
  };
  setTimeout(() => {
    u < c && f();
  }, l + 1), e.addEventListener(d, h);
}
function Ra(e, t) {
  const n = window.getComputedStyle(e), s = (V) => (n[V] || "").split(", "), o = s(`${mt}Delay`), r = s(`${mt}Duration`), i = tr(o, r), l = s(`${tn}Delay`), c = s(`${tn}Duration`), d = tr(l, c);
  let u = null, f = 0, h = 0;
  t === mt ? i > 0 && (u = mt, f = i, h = r.length) : t === tn ? d > 0 && (u = tn, f = d, h = c.length) : (f = Math.max(i, d), u = f > 0 ? i > d ? mt : tn : null, h = u ? u === mt ? r.length : c.length : 0);
  const m = u === mt && /\b(?:transform|all)(?:,|$)/.test(
    s(`${mt}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: h,
    hasTransform: m
  };
}
function tr(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => nr(n) + nr(e[s])));
}
function nr(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function sr(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ja(e, t, n) {
  const s = e[yn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const or = /* @__PURE__ */ Symbol("_vod"), Fa = /* @__PURE__ */ Symbol("_vsh"), La = /* @__PURE__ */ Symbol(process.env.NODE_ENV !== "production" ? "CSS_VAR_TEXT" : ""), Ha = /(?:^|;)\s*display\s*:/;
function Ba(e, t, n) {
  const s = e.style, o = le(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (le(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          n[l] == null && Wn(s, l, "");
        }
      else
        for (const i in t)
          n[i] == null && Wn(s, i, "");
    for (const i in n)
      i === "display" && (r = !0), Wn(s, i, n[i]);
  } else if (o) {
    if (t !== n) {
      const i = s[La];
      i && (n += ";" + i), s.cssText = n, r = Ha.test(n);
    }
  } else t && e.removeAttribute("style");
  or in e && (e[or] = r ? s.display : "", e[Fa] && (s.display = "none"));
}
const Ua = /[^\\];\s*$/, rr = /\s*!important$/;
function Wn(e, t, n) {
  if (A(n))
    n.forEach((s) => Wn(e, t, s));
  else if (n == null && (n = ""), process.env.NODE_ENV !== "production" && Ua.test(n) && Fe(
    `Unexpected semicolon at the end of '${t}' style value: '${n}'`
  ), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Ka(e, t);
    rr.test(n) ? e.setProperty(
      Pe(s),
      n.replace(rr, ""),
      "important"
    ) : e[s] = n;
  }
}
const ir = ["Webkit", "Moz", "ms"], Vs = {};
function Ka(e, t) {
  const n = Vs[t];
  if (n)
    return n;
  let s = Ne(t);
  if (s !== "filter" && s in e)
    return Vs[t] = s;
  s = cs(s);
  for (let o = 0; o < ir.length; o++) {
    const r = ir[o] + s;
    if (r in e)
      return Vs[t] = r;
  }
  return t;
}
const lr = "http://www.w3.org/1999/xlink";
function cr(e, t, n, s, o, r = al(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(lr, t.slice(6, t.length)) : e.setAttributeNS(lr, t, n) : n == null || r && !Nr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : rt(n) ? String(n) : n
  );
}
function ar(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Fi(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Nr(n) : n == null && l === "string" ? (n = "", i = !0) : l === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch (l) {
    process.env.NODE_ENV !== "production" && !i && Fe(
      `Failed setting prop "${t}" on <${r.toLowerCase()}>: value ${n} is invalid.`,
      l
    );
  }
  i && e.removeAttribute(o || t);
}
function Lt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Wa(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ur = /* @__PURE__ */ Symbol("_vei");
function za(e, t, n, s, o = null) {
  const r = e[ur] || (e[ur] = {}), i = r[t];
  if (s && i)
    i.value = process.env.NODE_ENV !== "production" ? dr(s, t) : s;
  else {
    const [l, c] = qa(t);
    if (s) {
      const d = r[t] = Ga(
        process.env.NODE_ENV !== "production" ? dr(s, t) : s,
        o
      );
      Lt(e, l, d, c);
    } else i && (Wa(e, l, i, c), r[t] = void 0);
  }
}
const fr = /(?:Once|Passive|Capture)$/;
function qa(e) {
  let t;
  if (fr.test(e)) {
    t = {};
    let s;
    for (; s = e.match(fr); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Pe(e.slice(2)), t];
}
let Cs = 0;
const Ya = /* @__PURE__ */ Promise.resolve(), Ja = () => Cs || (Ya.then(() => Cs = 0), Cs = Date.now());
function Ga(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    Ye(
      Xa(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Ja(), n;
}
function dr(e, t) {
  return M(e) || A(e) ? e : (Fe(
    `Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`
  ), ve);
}
function Xa(e, t) {
  if (A(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (o) => !o._stopped && s && s(o)
    );
  } else
    return t;
}
const pr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Qa = (e, t, n, s, o, r) => {
  const i = o === "svg";
  t === "class" ? ja(e, s, i) : t === "style" ? Ba(e, n, s) : Nn(t) ? dn(t) || za(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Za(e, t, s, i)) ? (ar(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && cr(e, t, s, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (eu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !le(s))) ? ar(e, Ne(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), cr(e, t, s, i));
};
function Za(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && pr(t) && M(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return pr(t) && le(n) ? !1 : t in e;
}
function eu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Ne(t);
  return Array.isArray(n) ? n.some((o) => Ne(o) === s) : Object.keys(n).some((o) => Ne(o) === s);
}
const hr = {};
// @__NO_SIDE_EFFECTS__
function tu(e, t, n) {
  let s = /* @__PURE__ */ ai(e, t);
  is(s) && (s = oe({}, s, t));
  class o extends bo {
    constructor(i) {
      super(s, i, n);
    }
  }
  return o.def = s, o;
}
const nu = typeof HTMLElement < "u" ? HTMLElement : class {
};
class bo extends nu {
  constructor(t, n = {}, s = vr) {
    super(), this._def = t, this._props = n, this._createApp = s, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && s !== vr ? this._root = this.shadowRoot : (process.env.NODE_ENV !== "production" && this.shadowRoot && Fe(
      "Custom element has pre-rendered declarative shadow root but is not defined as hydratable. Use `defineSSRCustomElement`."
    ), t.shadowRoot !== !1 ? (this.attachShadow(
      oe({}, t.shadowRootOptions, {
        mode: "open"
      })
    ), this._root = this.shadowRoot) : this._root = this);
  }
  connectedCallback() {
    if (!this.isConnected) return;
    !this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
    let t = this;
    for (; t = t && // #12479 should check assignedSlot first to get correct parent
    (t.assignedSlot || t.parentNode || t.host); )
      if (t instanceof bo) {
        this._parent = t;
        break;
      }
    this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
      this._pendingResolve = void 0, this._resolveDef();
    }) : this._resolveDef());
  }
  _setParent(t = this._parent) {
    t && (this._instance.parent = t._instance, this._inheritParentContext(t));
  }
  _inheritParentContext(t = this._parent) {
    t && this._app && Object.setPrototypeOf(
      this._app._context.provides,
      t._instance.provides
    );
  }
  disconnectedCallback() {
    this._connected = !1, cn(() => {
      this._connected || (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
    });
  }
  _processMutations(t) {
    for (const n of t)
      this._setAttr(n.attributeName);
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    if (this._pendingResolve)
      return;
    for (let s = 0; s < this.attributes.length; s++)
      this._setAttr(this.attributes[s].name);
    this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
    const t = (s, o = !1) => {
      this._resolved = !0, this._pendingResolve = void 0;
      const { props: r, styles: i } = s;
      let l;
      if (r && !A(r))
        for (const c in r) {
          const d = r[c];
          (d === Number || d && d.type === Number) && (c in this._props && (this._props[c] = Ts(this._props[c])), (l || (l = /* @__PURE__ */ Object.create(null)))[Ne(c)] = !0);
        }
      this._numberProps = l, this._resolveProps(s), this.shadowRoot ? this._applyStyles(i) : process.env.NODE_ENV !== "production" && i && Fe(
        "Custom element style injection is not supported when using shadowRoot: false"
      ), this._mount(s);
    }, n = this._def.__asyncLoader;
    n ? this._pendingResolve = n().then((s) => {
      s.configureApp = this._def.configureApp, t(this._def = s, !0);
    }) : t(this._def);
  }
  _mount(t) {
    process.env.NODE_ENV !== "production" && !t.name && (t.name = "VueElement"), this._app = this._createApp(t), this._inheritParentContext(), t.configureApp && t.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
    const n = this._instance && this._instance.exposed;
    if (n)
      for (const s in n)
        W(this, s) ? process.env.NODE_ENV !== "production" && Fe(`Exposed property "${s}" already exists on custom element.`) : Object.defineProperty(this, s, {
          // unwrap ref to be consistent with public instance behavior
          get: () => Ot(n[s])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, s = A(n) ? n : Object.keys(n || {});
    for (const o of Object.keys(this))
      o[0] !== "_" && s.includes(o) && this._setProp(o, this[o]);
    for (const o of s.map(Ne))
      Object.defineProperty(this, o, {
        get() {
          return this._getProp(o);
        },
        set(r) {
          this._setProp(o, r, !0, !this._patching);
        }
      });
  }
  _setAttr(t) {
    if (t.startsWith("data-v-")) return;
    const n = this.hasAttribute(t);
    let s = n ? this.getAttribute(t) : hr;
    const o = Ne(t);
    n && this._numberProps && this._numberProps[o] && (s = Ts(s)), this._setProp(o, s, !1, !0);
  }
  /**
   * @internal
   */
  _getProp(t) {
    return this._props[t];
  }
  /**
   * @internal
   */
  _setProp(t, n, s = !0, o = !1) {
    if (n !== this._props[t] && (this._dirty = !0, n === hr ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), o && this._instance && this._update(), s)) {
      const r = this._ob;
      r && (this._processMutations(r.takeRecords()), r.disconnect()), n === !0 ? this.setAttribute(Pe(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(Pe(t), n + "") : n || this.removeAttribute(Pe(t)), r && r.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), iu(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = Ae(this._def, oe(t, this._props));
    return this._instance || (n.ce = (s) => {
      this._instance = s, s.ce = this, s.isCE = !0, process.env.NODE_ENV !== "production" && (s.ceReload = (r) => {
        this._styles && (this._styles.forEach((i) => this._root.removeChild(i)), this._styles.length = 0), this._styleAnchors.delete(this._def), this._applyStyles(r), this._instance = null, this._update();
      });
      const o = (r, i) => {
        this.dispatchEvent(
          new CustomEvent(
            r,
            is(i[0]) ? oe({ detail: i }, i[0]) : { detail: i }
          )
        );
      };
      s.emit = (r, ...i) => {
        o(r, i), Pe(r) !== r && o(Pe(r), i);
      }, this._setParent();
    }), n;
  }
  _applyStyles(t, n, s) {
    if (!t) return;
    if (n) {
      if (n === this._def || this._styleChildren.has(n))
        return;
      this._styleChildren.add(n);
    }
    const o = this._nonce, r = this.shadowRoot, i = s ? this._getStyleAnchor(s) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(r);
    let l = null;
    for (let c = t.length - 1; c >= 0; c--) {
      const d = document.createElement("style");
      if (o && d.setAttribute("nonce", o), d.textContent = t[c], r.insertBefore(d, l || i), l = d, c === 0 && (s || this._styleAnchors.set(this._def, d), n && this._styleAnchors.set(n, d)), process.env.NODE_ENV !== "production")
        if (n) {
          if (n.__hmrId) {
            this._childStyles || (this._childStyles = /* @__PURE__ */ new Map());
            let u = this._childStyles.get(n.__hmrId);
            u || this._childStyles.set(n.__hmrId, u = []), u.push(d);
          }
        } else
          (this._styles || (this._styles = [])).push(d);
    }
  }
  _getStyleAnchor(t) {
    if (!t)
      return null;
    const n = this._styleAnchors.get(t);
    return n && n.parentNode === this.shadowRoot ? n : (n && this._styleAnchors.delete(t), null);
  }
  _getRootStyleInsertionAnchor(t) {
    for (let n = 0; n < t.childNodes.length; n++) {
      const s = t.childNodes[n];
      if (!(s instanceof HTMLStyleElement))
        return s;
    }
    return null;
  }
  /**
   * Only called when shadowRoot is false
   */
  _parseSlots() {
    const t = this._slots = {};
    let n;
    for (; n = this.firstChild; ) {
      const s = n.nodeType === 1 && n.getAttribute("slot") || "default";
      (t[s] || (t[s] = [])).push(n), this.removeChild(n);
    }
  }
  /**
   * Only called when shadowRoot is false
   */
  _renderSlots() {
    const t = this._getSlots(), n = this._instance.type.__scopeId;
    for (let s = 0; s < t.length; s++) {
      const o = t[s], r = o.getAttribute("name") || "default", i = this._slots[r], l = o.parentNode;
      if (i)
        for (const c of i) {
          if (n && c.nodeType === 1) {
            const d = n + "-s", u = document.createTreeWalker(c, 1);
            c.setAttribute(d, "");
            let f;
            for (; f = u.nextNode(); )
              f.setAttribute(d, "");
          }
          l.insertBefore(c, o);
        }
      else
        for (; o.firstChild; ) l.insertBefore(o.firstChild, o);
      l.removeChild(o);
    }
  }
  /**
   * @internal
   */
  _getSlots() {
    const t = [this];
    this._teleportTargets && t.push(...this._teleportTargets);
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      const o = s.querySelectorAll("slot");
      for (let r = 0; r < o.length; r++)
        n.add(o[r]);
    }
    return Array.from(n);
  }
  /**
   * @internal
   */
  _injectChildStyle(t, n) {
    this._applyStyles(t.styles, t, n);
  }
  /**
   * @internal
   */
  _beginPatch() {
    this._patching = !0, this._dirty = !1;
  }
  /**
   * @internal
   */
  _endPatch() {
    this._patching = !1, this._dirty && this._instance && this._update();
  }
  /**
   * @internal
   */
  _hasShadowRoot() {
    return this._def.shadowRoot !== !1;
  }
  /**
   * @internal
   */
  _removeChildStyle(t) {
    if (process.env.NODE_ENV !== "production" && (this._styleChildren.delete(t), this._styleAnchors.delete(t), this._childStyles && t.__hmrId)) {
      const n = this._childStyles.get(t.__hmrId);
      n && (n.forEach((s) => this._root.removeChild(s)), n.length = 0);
    }
  }
}
const gr = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return A(t) ? (n) => jt(t, n) : t;
};
function su(e) {
  e.target.composing = !0;
}
function mr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const As = /* @__PURE__ */ Symbol("_assign");
function _r(e, t, n) {
  return t && (e = e.trim()), n && (e = Zs(e)), e;
}
const ou = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[As] = gr(o);
    const r = s || o.props && o.props.type === "number";
    Lt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[As](_r(e.value, n, r));
    }), (n || r) && Lt(e, "change", () => {
      e.value = _r(e.value, n, r);
    }), t || (Lt(e, "compositionstart", su), Lt(e, "compositionend", mr), Lt(e, "change", mr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, i) {
    if (e[As] = gr(i), e.composing) return;
    const l = (r || e.type === "number") && !/^0\d/.test(e.value) ? Zs(e.value) : e.value, c = t ?? "";
    if (l === c)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === c) || (e.value = c);
  }
}, ru = /* @__PURE__ */ oe({ patchProp: Qa }, Aa);
let br;
function Hi() {
  return br || (br = oa(ru));
}
const iu = (...e) => {
  Hi().render(...e);
}, vr = (...e) => {
  const t = Hi().createApp(...e);
  process.env.NODE_ENV !== "production" && (cu(t), au(t));
  const { mount: n } = t;
  return t.mount = (s) => {
    const o = uu(s);
    if (!o) return;
    const r = t._component;
    !M(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const i = n(o, !1, lu(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), i;
  }, t;
};
function lu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function cu(e) {
  Object.defineProperty(e.config, "isNativeTag", {
    value: (t) => rl(t) || il(t) || ll(t),
    writable: !1
  });
}
function au(e) {
  {
    const t = e.config.isCustomElement;
    Object.defineProperty(e.config, "isCustomElement", {
      get() {
        return t;
      },
      set() {
        Fe(
          "The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead."
        );
      }
    });
    const n = e.config.compilerOptions, s = 'The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader\'s `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc';
    Object.defineProperty(e.config, "compilerOptions", {
      get() {
        return Fe(s), n;
      },
      set() {
        Fe(s);
      }
    });
  }
}
function uu(e) {
  if (le(e)) {
    const t = document.querySelector(e);
    return process.env.NODE_ENV !== "production" && !t && Fe(
      `Failed to mount app: mount target selector "${e}" returned null.`
    ), t;
  }
  return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && Fe(
    'mounting on a ShadowRoot with `{mode: "closed"}` may lead to unpredictable bugs'
  ), e;
}
/**
* vue v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function fu() {
  Da();
}
process.env.NODE_ENV !== "production" && fu();
async function* du(e, t = 2) {
  const n = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: e,
      agentCount: t
    })
  });
  if (!n.ok || !n.body)
    throw new Error(`Chat request failed: ${n.status}`);
  const s = n.body.getReader(), o = new TextDecoder();
  let r = "";
  for (; ; ) {
    const { done: l, value: c } = await s.read();
    if (l)
      break;
    r += o.decode(c, { stream: !0 });
    const d = r.split(`
`);
    r = d.pop() ?? "";
    for (const u of d) {
      const f = u.trim();
      f && (console.log("Processing line:", f), yield JSON.parse(f));
    }
  }
  const i = r.trim();
  i && (yield JSON.parse(i));
}
function kt(e = "msg") {
  return `${e}_${Math.random().toString(36).slice(2, 10)}`;
}
const Bi = "smart-assistant-current-session-id", Ui = "smart-assistant-history-sessions", pu = "新对话", hu = 30;
function gu(e) {
  const t = mu(e), n = /* @__PURE__ */ ut(t.messages), s = /* @__PURE__ */ ut(!1), o = /* @__PURE__ */ ut(t.sessionId), r = Ht(
    () => rs().filter((d) => d.messages.some((u) => u.role === "user")).sort((d, u) => u.updatedAt - d.updatedAt).map((d) => {
      const u = [...d.messages].reverse().find((f) => f.content.trim().length > 0);
      return {
        id: d.id,
        title: bu(d.messages),
        preview: (u == null ? void 0 : u.content.trim()) || "暂无内容",
        createdAt: d.createdAt,
        updatedAt: d.updatedAt,
        messageCount: d.messages.length
      };
    })
  );
  Kt(
    n,
    (d) => {
      zn(o.value, d, e);
    },
    { deep: !0 }
  );
  async function i(d) {
    const u = d.trim();
    if (!u || s.value)
      return;
    n.value.push({
      id: kt(),
      role: "user",
      content: u,
      createdAt: Date.now()
    });
    const f = /* @__PURE__ */ gn({
      id: kt(),
      role: "assistant",
      content: "",
      createdAt: Date.now(),
      streaming: !0,
      answers: []
    });
    n.value.push(f), s.value = !0;
    function h(m, V) {
      let S = f.answers.find((q) => q.agentId === m);
      return S || (S = /* @__PURE__ */ gn({
        id: kt(),
        agentId: m,
        agentName: V,
        think: "",
        content: "",
        source: [],
        streaming: !0
      }), f.answers.push(S)), S;
    }
    try {
      for await (const m of du(u)) {
        if (m.type === "chunk") {
          const V = m.agentId ?? "default", S = m.agentName ?? "AI", q = h(V, S);
          m.field === "think" && m.content ? q.think += m.content : m.content && (q.content += m.content), m.source && (q.source = m.source);
        }
        if (m.type === "done" && m.agentId) {
          const V = f.answers.find((S) => S.agentId === m.agentId);
          V && (V.streaming = !1);
        }
        m.type === "done" && !m.agentId && (f.streaming = !1);
      }
    } catch {
      f.answers.length === 0 && (f.content = "服务暂时不可用，请确认后端服务已经启动。");
    } finally {
      f.streaming = !1;
      for (const m of f.answers ?? [])
        m.streaming = !1;
      s.value = !1, zn(o.value, n.value, e);
    }
  }
  function l(d) {
    if (s.value)
      return;
    const u = rs().find((f) => f.id === d);
    u && (o.value = u.id, En(u.id), n.value = xn(u.messages, e));
  }
  function c() {
    if (s.value)
      return;
    const d = Ys(e);
    o.value = d.id, En(d.id), n.value = xn(d.messages, e), zn(d.id, d.messages, e);
  }
  return {
    currentSessionId: o,
    messages: n,
    pending: s,
    sendMessage: i,
    sessionHistory: r,
    openSession: l,
    startNewSession: c
  };
}
function mu(e) {
  if (typeof window > "u") {
    const i = Ys(e);
    return {
      sessionId: i.id,
      messages: i.messages
    };
  }
  const t = rs(), n = window.localStorage.getItem(Bi), s = t.find((i) => i.id === n);
  if (s)
    return {
      sessionId: s.id,
      messages: xn(s.messages, e)
    };
  const o = [...t].sort((i, l) => l.updatedAt - i.updatedAt)[0];
  if (o)
    return En(o.id), {
      sessionId: o.id,
      messages: xn(o.messages, e)
    };
  const r = Ys(e);
  return zn(r.id, r.messages, e), En(r.id), {
    sessionId: r.id,
    messages: r.messages
  };
}
function rs() {
  if (typeof window > "u")
    return [];
  try {
    const e = window.localStorage.getItem(Ui);
    if (!e)
      return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map(_u).filter((n) => n !== null) : [];
  } catch {
    return [];
  }
}
function zn(e, t, n) {
  var s, o;
  if (!(typeof window > "u"))
    try {
      const r = rs(), i = Date.now(), l = xn(t, n), c = r.findIndex((h) => h.id === e), d = c >= 0 ? r[c] : {
        id: e,
        createdAt: ((s = l[0]) == null ? void 0 : s.createdAt) ?? i,
        updatedAt: i,
        messages: []
      }, u = {
        id: e,
        createdAt: d.createdAt,
        updatedAt: ((o = l.at(-1)) == null ? void 0 : o.createdAt) ?? i,
        messages: l
      };
      c >= 0 ? r.splice(c, 1, u) : r.unshift(u);
      const f = r.sort((h, m) => m.updatedAt - h.updatedAt).slice(0, hu);
      window.localStorage.setItem(Ui, JSON.stringify(f)), En(e);
    } catch {
    }
}
function En(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(Bi, e);
    } catch {
    }
}
function Ys(e) {
  const t = Ki(e);
  return {
    id: kt(),
    createdAt: t.createdAt,
    updatedAt: t.createdAt,
    messages: [t]
  };
}
function Ki(e) {
  return {
    id: kt(),
    role: "assistant",
    content: e,
    createdAt: Date.now()
  };
}
function xn(e, t) {
  const n = e.map(Wi).filter((s) => s !== null);
  return n.length > 0 ? n : [Ki(t)];
}
function _u(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  if (typeof t.id != "string" || typeof t.createdAt != "number" || typeof t.updatedAt != "number" || !Array.isArray(t.messages))
    return null;
  const n = t.messages.map(Wi).filter((s) => s !== null);
  return n.length === 0 ? null : {
    id: t.id,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
    messages: n
  };
}
function Wi(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  if (t.role !== "assistant" && t.role !== "user" || typeof t.content != "string" || typeof t.createdAt != "number")
    return null;
  const n = Array.isArray(t.answers) ? t.answers.filter(
    (s) => s !== null && typeof s == "object" && typeof s.agentId == "string" && typeof s.content == "string"
  ).map((s) => ({
    id: typeof s.id == "string" ? s.id : kt(),
    agentId: s.agentId,
    agentName: typeof s.agentName == "string" ? s.agentName : "AI",
    think: typeof s.think == "string" ? s.think : "",
    content: s.content,
    source: Array.isArray(s.source) ? s.source : [],
    streaming: !1
  })) : [];
  return {
    id: typeof t.id == "string" ? t.id : kt(),
    role: t.role,
    content: t.content,
    createdAt: t.createdAt,
    streaming: !1,
    answers: n.length > 0 ? n : void 0
  };
}
function bu(e) {
  var n;
  const t = (n = e.find((s) => s.role === "user")) == null ? void 0 : n.content.trim();
  return t ? t.length > 24 ? `${t.slice(0, 24).trim()}...` : t : pu;
}
const vu = { class: "assistant-root" }, yu = { class: "header-copy" }, Eu = { class: "eyebrow" }, xu = { class: "header-actions" }, Nu = ["data-pending"], wu = ["title"], Ou = {
  key: 0,
  class: "history-panel"
}, Su = {
  key: 0,
  class: "history-list"
}, Du = ["onClick"], Vu = { class: "history-item-top" }, Cu = { class: "history-time" }, Au = {
  key: 0,
  class: "history-badge"
}, Tu = { class: "history-meta" }, ku = {
  key: 1,
  class: "history-empty"
}, Iu = {
  key: 1,
  class: "hero-panel"
}, Mu = { class: "quick-actions" }, $u = ["onClick"], Pu = ["data-message-id"], Ru = { class: "avatar" }, ju = { class: "bubble-area" }, Fu = ["data-agent-id"], Lu = { class: "agent-card-header" }, Hu = { class: "agent-tag" }, Bu = {
  key: 0,
  class: "agent-streaming-badge"
}, Uu = { class: "agent-card-body" }, Ku = {
  key: 0,
  class: "cursor",
  "aria-hidden": "true"
}, Wu = {
  key: 1,
  class: "bubble"
}, zu = {
  key: 0,
  class: "cursor",
  "aria-hidden": "true"
}, qu = { class: "composer" }, Yu = ["placeholder"], Ju = { class: "composer-actions" }, Gu = { class: "composer-tip" }, Xu = ["disabled"], Qu = /* @__PURE__ */ ai({
  __name: "SmartAssistant.ce",
  props: {
    title: { default: "智能助手", type: String },
    greeting: { default: "你好，我是你的页面智能助手。你可以直接输入问题，我会用流式输出的方式一边生成一边回复。", type: String },
    placeholder: { default: "请输入你的问题...", type: String }
  },
  setup(e) {
    const t = e, n = [
      "帮我总结这个页面的核心能力",
      "把它切换成更沉浸的讲解方式",
      "给我一个落地的接入方案"
    ], s = /* @__PURE__ */ ut(""), o = /* @__PURE__ */ ut("dock"), r = /* @__PURE__ */ ut(!1), i = /* @__PURE__ */ ut(null), l = /* @__PURE__ */ ut(null), c = /* @__PURE__ */ ut({ x: 0, y: 0 }), d = {
      active: !1,
      pointerId: -1,
      offsetX: 0,
      offsetY: 0
    }, {
      currentSessionId: u,
      messages: f,
      pending: h,
      sendMessage: m,
      sessionHistory: V,
      openSession: S,
      startNewSession: q
    } = gu(t.greeting), G = Ht(() => s.value.trim().length > 0 && !h.value), B = Ht(
      () => f.value.length <= 1 && s.value.trim().length === 0 && !h.value
    ), L = Ht(
      () => V.value.map(($) => ({
        ...$,
        active: $.id === u.value
      }))
    ), ae = Ht(() => o.value === "immersive" ? "沉浸式" : o.value === "collab" ? "协作式" : "待命中");
    function C() {
      o.value = "collab", requestAnimationFrame(() => {
        ce(), Ee("smooth");
      });
    }
    function X() {
      o.value = o.value === "immersive" ? "collab" : "immersive", requestAnimationFrame(() => {
        ce(), Ee("auto");
      });
    }
    function ge() {
      r.value = !1, o.value = "dock";
    }
    function ie() {
      r.value = !r.value;
    }
    async function k() {
      const $ = s.value.trim();
      $ && (s.value = "", o.value === "dock" && (o.value = "collab"), await m($));
    }
    function Y($) {
      s.value = $, k();
    }
    function se($) {
      r.value = !1, S($.id), cn(() => Ee("auto"));
    }
    function D() {
      r.value = !1, q(), cn(() => Ee("auto"));
    }
    function re($) {
      return new Date($).toLocaleString("zh-CN", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    function ye($) {
      $.key === "Enter" && !$.shiftKey && ($.preventDefault(), k());
    }
    function ce() {
      if (o.value !== "collab")
        return;
      const $ = i.value, K = ($ == null ? void 0 : $.offsetWidth) ?? 460, j = ($ == null ? void 0 : $.offsetHeight) ?? 720, te = 24, $e = Math.max(te, window.innerWidth - K - te), kn = Math.max(te, window.innerHeight - j - te);
      if (c.value.x === 0 && c.value.y === 0) {
        c.value = {
          x: $e,
          y: kn
        };
        return;
      }
      c.value = {
        x: Math.min(Math.max(te, c.value.x), $e),
        y: Math.min(Math.max(te, c.value.y), kn)
      };
    }
    function me($) {
      var te;
      if (o.value !== "collab")
        return;
      const K = i.value;
      if (!K)
        return;
      const j = $.target;
      j != null && j.closest("button, textarea") || (d.active = !0, d.pointerId = $.pointerId, d.offsetX = $.clientX - c.value.x, d.offsetY = $.clientY - c.value.y, (te = K.setPointerCapture) == null || te.call(K, $.pointerId));
    }
    function U($) {
      if (!d.active || d.pointerId !== $.pointerId)
        return;
      const K = i.value, j = (K == null ? void 0 : K.offsetWidth) ?? 460, te = (K == null ? void 0 : K.offsetHeight) ?? 720, $e = 16;
      c.value = {
        x: Math.min(
          Math.max($e, $.clientX - d.offsetX),
          Math.max($e, window.innerWidth - j - $e)
        ),
        y: Math.min(
          Math.max($e, $.clientY - d.offsetY),
          Math.max($e, window.innerHeight - te - $e)
        )
      };
    }
    function H($) {
      $ && d.pointerId !== $.pointerId || (d.active = !1, d.pointerId = -1);
    }
    function Ee($) {
      const K = l.value;
      K && K.scrollTo({
        top: K.scrollHeight,
        behavior: $
      });
    }
    return Kt(
      () => f.value.map(($) => {
        const K = ($.answers ?? []).map((j) => `${j.agentId}:${j.content}:${j.streaming}`).join(";");
        return `${$.id}:${$.content}|${K}`;
      }).join("||"),
      () => {
        cn(() => Ee("smooth"));
      }
    ), Kt(
      () => o.value,
      ($) => {
        $ !== "dock" && requestAnimationFrame(() => {
          ce(), Ee("auto");
        });
      }
    ), ao(() => {
      ce(), window.addEventListener("resize", ce), window.addEventListener("pointermove", U), window.addEventListener("pointerup", H), window.addEventListener("pointercancel", H);
    }), uo(() => {
      window.removeEventListener("resize", ce), window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", H), window.removeEventListener("pointercancel", H);
    }), ($, K) => (ue(), de("div", vu, [
      Ae(Ia, {
        name: "assistant-shell",
        mode: "out-in",
        appear: ""
      }, {
        default: Zr(() => [
          o.value === "dock" ? (ue(), de("button", {
            key: "dock",
            class: "dock-orb",
            type: "button",
            onClick: C
          }, [...K[1] || (K[1] = [
            P("span", { class: "dock-orb-core" }, null, -1),
            P("span", { class: "dock-orb-ring" }, null, -1),
            P("span", { class: "dock-copy" }, [
              P("strong", null, "AI"),
              P("small", null, "点击进入协作模式")
            ], -1)
          ])])) : (ue(), de("section", {
            key: "panel",
            ref_key: "panelRef",
            ref: i,
            class: Dt(["widget-shell", [`mode-${o.value}`, { "has-hero": B.value }]]),
            style: as(
              o.value === "collab" ? {
                transform: `translate3d(${c.value.x}px, ${c.value.y}px, 0)`
              } : void 0
            )
          }, [
            P("header", {
              class: "widget-header",
              onPointerdown: me
            }, [
              P("div", yu, [
                P("span", Eu, we(ae.value), 1),
                P("h1", null, we(e.title), 1),
                K[2] || (K[2] = P("p", null, "可拖动、可切换模式、流式输出实时生成", -1))
              ]),
              P("div", xu, [
                P("span", {
                  class: "status",
                  "data-pending": Ot(h)
                }, we(Ot(h) ? "正在生成" : "在线"), 9, Nu),
                P("button", {
                  class: "icon-button",
                  type: "button",
                  title: "历史记录",
                  onClick: ie
                }, " 历史 "),
                P("button", {
                  class: "icon-button",
                  type: "button",
                  title: o.value === "immersive" ? "切回协作模式" : "切换沉浸模式",
                  onClick: X
                }, we(o.value === "immersive" ? "协作" : "沉浸"), 9, wu),
                P("button", {
                  class: "icon-button ghost",
                  type: "button",
                  title: "收起",
                  onClick: ge
                }, " 收起 ")
              ])
            ], 32),
            r.value ? (ue(), de("aside", Ou, [
              P("div", { class: "history-header" }, [
                K[3] || (K[3] = P("div", null, [
                  P("p", { class: "history-kicker" }, "History"),
                  P("h2", null, "历史会话")
                ], -1)),
                P("div", { class: "history-actions" }, [
                  P("button", {
                    class: "icon-button",
                    type: "button",
                    title: "新建对话",
                    onClick: D
                  }, " 新对话 "),
                  P("button", {
                    class: "icon-button ghost",
                    type: "button",
                    title: "关闭历史记录",
                    onClick: ie
                  }, " 关闭 ")
                ])
              ]),
              L.value.length > 0 ? (ue(), de("div", Su, [
                (ue(!0), de(Ve, null, Rn(L.value, (j) => (ue(), de("button", {
                  key: j.id,
                  class: Dt(["history-item", { active: j.active }]),
                  type: "button",
                  onClick: (te) => se(j)
                }, [
                  P("div", Vu, [
                    P("span", Cu, we(re(j.updatedAt)), 1),
                    j.active ? (ue(), de("span", Au, "当前")) : Rt("", !0)
                  ]),
                  P("strong", null, we(j.title), 1),
                  P("small", null, we(j.preview), 1),
                  P("span", Tu, we(j.messageCount) + " 条消息", 1)
                ], 10, Du))), 128))
              ])) : (ue(), de("div", ku, " 还没有可查看的历史会话，先问我一个问题试试。 "))
            ])) : Rt("", !0),
            B.value ? (ue(), de("section", Iu, [
              K[4] || (K[4] = P("div", { class: "hero-copy" }, [
                P("p", { class: "hero-kicker" }, "Smart Copilot"),
                P("h2", null, "从悬浮助手切到沉浸对话，让整个体验连成一体。"),
                P("p", { class: "hero-text" }, " 协作模式适合边看页面边提问，沉浸模式适合长回答和深度讲解。 ")
              ], -1)),
              P("div", Mu, [
                (ue(), de(Ve, null, Rn(n, (j) => P("button", {
                  key: j,
                  class: "quick-action",
                  type: "button",
                  onClick: (te) => Y(j)
                }, we(j), 9, $u)), 64))
              ])
            ])) : Rt("", !0),
            P("main", {
              ref_key: "messagesRef",
              ref: l,
              class: "messages"
            }, [
              (ue(!0), de(Ve, null, Rn(Ot(f), (j) => (ue(), de("article", {
                key: j.id,
                class: Dt(["message", `role-${j.role}`]),
                "data-message-id": j.id
              }, [
                P("div", Ru, we(j.role === "assistant" ? "AI" : "你"), 1),
                P("div", ju, [
                  j.answers && j.answers.length > 0 ? (ue(), de("div", {
                    key: 0,
                    class: Dt(["agent-cards", `agent-count-${j.answers.length}`])
                  }, [
                    (ue(!0), de(Ve, null, Rn(j.answers, (te) => (ue(), de("div", {
                      key: te.id,
                      class: "agent-card",
                      "data-agent-id": te.agentId
                    }, [
                      P("div", Lu, [
                        P("span", Hu, we(te.agentName), 1),
                        te.streaming ? (ue(), de("span", Bu, "生成中")) : Rt("", !0)
                      ]),
                      P("div", Uu, [
                        P("p", null, we(te.content), 1),
                        te.streaming ? (ue(), de("span", Ku)) : Rt("", !0)
                      ])
                    ], 8, Fu))), 128))
                  ], 2)) : (ue(), de("div", Wu, [
                    P("p", null, we(j.content), 1),
                    j.streaming ? (ue(), de("span", zu)) : Rt("", !0)
                  ]))
                ])
              ], 10, Pu))), 128))
            ], 512),
            P("footer", qu, [
              ic(P("textarea", {
                "onUpdate:modelValue": K[0] || (K[0] = (j) => s.value = j),
                class: "composer-input",
                placeholder: e.placeholder,
                rows: "5",
                onKeydown: ye
              }, null, 40, Yu), [
                [ou, s.value]
              ]),
              P("div", Ju, [
                P("p", Gu, we(Ot(h) ? "内容正在逐字流入中..." : "Enter 发送，Shift + Enter 换行"), 1),
                P("button", {
                  class: "send-button",
                  disabled: !G.value,
                  onClick: k
                }, we(Ot(h) ? "生成中..." : "发送"), 9, Xu)
              ])
            ])
          ], 6))
        ]),
        _: 1
      })
    ]));
  }
}), Zu = ':host{--sa-font-family: "PingFang SC", "Microsoft YaHei", "Segoe UI", "Helvetica Neue", sans-serif;--sa-bg-1: #09111f;--sa-bg-2: #132238;--sa-panel-border: rgba(148, 163, 184, .18);--sa-text: #ecf7ff;--sa-text-soft: #9ab0c9;--sa-brand: #6ee7f9;--sa-brand-warm: #f9c66e;--sa-assistant-bubble: rgba(10, 18, 32, .88);--sa-user-bubble: linear-gradient(135deg, #fff6d8, #ffe8a3);--sa-shadow: 0 28px 120px rgba(1, 8, 20, .34);display:block;font-family:var(--sa-font-family);color:var(--sa-text)}*,*:before,*:after{box-sizing:border-box}.assistant-root{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9999;pointer-events:none}.dock-orb,.widget-shell{pointer-events:auto}.dock-orb{position:absolute;right:24px;bottom:24px;display:flex;align-items:center;gap:14px;min-width:92px;padding:12px 16px 12px 12px;border:0;border-radius:999px;color:var(--sa-text);cursor:pointer;background:radial-gradient(circle at 25% 25%,rgba(249,198,110,.42),transparent 34%),linear-gradient(135deg,#112238f5,#08111ff5);box-shadow:var(--sa-shadow);transition:transform .22s ease,box-shadow .22s ease}.dock-orb:hover{transform:translateY(-2px) scale(1.01);box-shadow:0 30px 90px #040c1c6b}.dock-orb-core,.dock-orb-ring{position:absolute;inset:10px auto 10px 10px;width:48px;border-radius:999px}.dock-orb-core{background:radial-gradient(circle at 30% 30%,#fef3c7,#6ee7f9 48%,#2563eb);box-shadow:inset 0 0 18px #ffffff5c,0 0 30px #22c3ee6b}.dock-orb-ring{border:1px solid rgba(255,255,255,.28);animation:pulse 2.6s ease-out infinite}.dock-copy{display:grid;margin-left:50px;text-align:left}.dock-copy strong{font-size:15px}.dock-copy small{color:var(--sa-text-soft)}.assistant-shell-enter-active,.assistant-shell-leave-active{will-change:opacity,transform,filter}.assistant-shell-enter-active.dock-orb{animation:dock-orb-enter .34s cubic-bezier(.22,1,.36,1)}.assistant-shell-leave-active.dock-orb{animation:dock-orb-leave .26s cubic-bezier(.4,0,1,1)}.assistant-shell-enter-active.widget-shell{overflow:hidden;animation:assistant-panel-enter .42s cubic-bezier(.2,.9,.2,1)}.assistant-shell-leave-active.widget-shell{overflow:hidden;animation:assistant-panel-leave .24s cubic-bezier(.4,0,1,1)}.widget-shell{position:absolute;display:grid;align-items:stretch;width:min(460px,calc(100vw - 24px));height:min(720px,calc(100dvh - 24px));min-height:0;max-height:calc(100dvh - 24px);border:1px solid var(--sa-panel-border);border-radius:30px;overflow:hidden;background:radial-gradient(circle at top right,rgba(110,231,249,.18),transparent 26%),radial-gradient(circle at bottom left,rgba(249,198,110,.12),transparent 28%),linear-gradient(180deg,#132238fa,#09111ffa);box-shadow:var(--sa-shadow);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}.widget-shell>*{min-width:0}.widget-shell.mode-collab{grid-template-rows:auto minmax(0,1fr) auto}.widget-shell.mode-collab.has-hero{grid-template-rows:auto auto minmax(0,1fr) auto}.widget-shell.mode-immersive{top:24px;right:24px;bottom:24px;left:24px;width:auto;max-width:min(1120px,calc(100vw - 48px));height:calc(100dvh - 48px);min-height:0;max-height:calc(100dvh - 48px);margin:auto;grid-template-columns:minmax(280px,360px) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto}.widget-shell.mode-immersive .widget-header,.widget-shell.mode-immersive .composer{grid-column:1 / -1}.widget-shell.mode-immersive .hero-panel{border-right:1px solid rgba(148,163,184,.14);border-bottom:none}.widget-shell.mode-collab .widget-header{grid-row:1}.widget-shell.mode-collab .hero-panel,.widget-shell.mode-collab .messages{grid-row:2}.widget-shell.mode-collab.has-hero .messages,.widget-shell.mode-collab .composer{grid-row:3}.widget-shell.mode-collab.has-hero .composer{grid-row:4}.widget-shell.mode-immersive .messages{padding-top:24px}.widget-shell.mode-immersive:not(.has-hero) .messages{grid-column:1 / -1}.widget-shell.mode-immersive .message.role-assistant .bubble-area{max-width:100%}.widget-shell.mode-immersive .message.role-assistant{justify-items:stretch}.widget-shell.mode-immersive .message.role-assistant .bubble{max-width:100%}.widget-shell.mode-immersive .agent-cards.agent-count-2{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.widget-shell.mode-collab .agent-cards.agent-count-2{grid-template-columns:1fr}.widget-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:22px 22px 18px;border-bottom:1px solid rgba(148,163,184,.12);background:linear-gradient(180deg,rgba(255,255,255,.05),transparent);cursor:grab}.widget-header:active{cursor:grabbing}.header-copy,.header-actions,.history-actions{display:flex;gap:12px}.header-copy{flex-direction:column}.header-copy h1,.header-copy p{margin:0}.header-copy h1{font-size:24px;line-height:1.15}.header-copy p{color:var(--sa-text-soft);font-size:13px}.header-actions,.history-actions{align-items:center;flex-wrap:wrap;justify-content:flex-end}.eyebrow,.hero-kicker,.history-kicker{margin:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--sa-brand)}.status,.icon-button,.quick-action,.send-button,.history-item,.history-badge{border-radius:999px}.status{padding:7px 12px;font-size:12px;color:#dbeafe;background:#070e1abd;border:1px solid rgba(110,231,249,.16)}.status[data-pending=true]{color:#082f49;background:linear-gradient(135deg,#fce7a5,#6ee7f9)}.icon-button{border:1px solid rgba(148,163,184,.16);padding:9px 12px;font:inherit;color:var(--sa-text);background:#ffffff0f;cursor:pointer}.icon-button.ghost{color:var(--sa-text-soft)}.history-panel{position:absolute;top:86px;right:18px;z-index:8;display:grid;gap:14px;width:min(320px,calc(100% - 36px));max-height:min(520px,calc(100% - 120px));padding:18px;border:1px solid rgba(148,163,184,.14);border-radius:24px;background:#070e1af5;box-shadow:0 28px 80px #01081457;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}.history-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.history-header h2{margin:6px 0 0;font-size:20px}.history-list{display:grid;gap:10px;overflow:auto;min-height:0;padding-right:4px}.history-item{display:grid;gap:6px;width:100%;padding:14px 15px;border:1px solid rgba(148,163,184,.12);border-radius:18px;text-align:left;color:var(--sa-text);background:#ffffff0a;cursor:pointer}.history-item.active{border-color:#6ee7f980;background:#6ee7f914}.history-item-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.history-item strong,.history-item small,.history-meta{display:block}.history-item strong{font-size:14px;line-height:1.5}.history-item small,.history-meta{color:var(--sa-text-soft);line-height:1.5}.history-time{color:var(--sa-brand-warm);font-size:12px}.history-badge{padding:2px 8px;font-size:11px;color:#082f49;background:linear-gradient(135deg,#fce7a5,#6ee7f9)}.history-meta{font-size:12px}.history-empty{padding:12px 0 4px;color:var(--sa-text-soft);line-height:1.7}.hero-panel{display:grid;gap:20px;align-content:start;padding:24px 22px 20px;border-bottom:1px solid rgba(148,163,184,.12);background:linear-gradient(180deg,rgba(255,255,255,.04),transparent),radial-gradient(circle at top left,rgba(110,231,249,.08),transparent 42%)}.hero-copy{display:grid;gap:10px}.hero-copy h2,.hero-copy p{margin:0}.hero-copy h2{font-size:28px;line-height:1.15;letter-spacing:-.03em}.hero-text{font-size:14px;line-height:1.7;color:var(--sa-text-soft)}.quick-actions{display:flex;flex-wrap:wrap;gap:10px}.quick-action{border:1px solid rgba(249,198,110,.2);padding:10px 14px;font:inherit;color:var(--sa-text);background:#ffffff0d;cursor:pointer}.messages{display:flex;flex-direction:column;gap:16px;min-height:0;height:100%;padding:20px 22px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(110,231,249,.34) transparent}.message{display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;align-items:start;max-width:100%}.role-user.message{grid-template-columns:minmax(0,1fr) 40px}.role-user{justify-items:end}.role-assistant{justify-items:start}.role-user .avatar{order:2}.role-user .bubble{order:1;margin-left:auto}.bubble-area{display:flex;flex-direction:column;gap:10px;min-width:0;width:100%}.agent-cards{display:grid;gap:10px;width:100%}.agent-cards.agent-count-2{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.agent-card{display:flex;flex-direction:column;gap:8px;padding:14px 15px;border-radius:18px;border:1px solid rgba(148,163,184,.12);background:var(--sa-assistant-bubble);min-width:0}.agent-card[data-agent-id=planner]{border-color:#6ee7f940}.agent-card[data-agent-id=reviewer]{border-color:#f9c66e40}.agent-card-header{display:flex;align-items:center;gap:8px}.agent-tag{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.02em}.agent-card[data-agent-id=planner] .agent-tag{color:#082f49;background:linear-gradient(135deg,#6ee7f9b3,#38bdf8b3)}.agent-card[data-agent-id=reviewer] .agent-tag{color:#4a2d00;background:linear-gradient(135deg,#f9c66eb3,#fce7a5b3)}.agent-streaming-badge{padding:2px 8px;border-radius:999px;font-size:11px;color:#082f49;background:linear-gradient(135deg,#fce7a5,#6ee7f9);animation:badge-pulse 1.6s ease-in-out infinite}.agent-card-body{line-height:1.78;font-size:14px}.agent-card-body p{margin:0;white-space:pre-wrap;word-break:break-word}.avatar{display:grid;place-items:center;width:40px;height:40px;border-radius:15px;font-size:13px;font-weight:700;background:#ffffff14}.role-user .avatar{color:#5f3700;background:#fff3c7f0}.bubble{position:relative;width:fit-content;max-width:min(100%,85%);padding:15px 16px;border-radius:22px;line-height:1.78;font-size:14px;border:1px solid rgba(148,163,184,.12)}.role-user .bubble{color:#4a2d00;background:var(--sa-user-bubble)}.role-assistant .bubble{background:var(--sa-assistant-bubble)}.bubble p{margin:0;white-space:pre-wrap;word-break:break-word}.cursor{display:inline-block;width:10px;height:1.05em;margin-left:4px;vertical-align:text-bottom;border-radius:999px;background:linear-gradient(180deg,#fce7a5,#6ee7f9);animation:blink .9s steps(2,jump-none) infinite}.composer{display:grid;gap:12px;align-content:start;min-height:0;padding:18px 22px 22px;border-top:1px solid rgba(148,163,184,.12);background:#040b1675;box-shadow:0 -18px 40px #040b1629;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}.composer-input{width:100%;min-height:132px;max-height:min(220px,32dvh);resize:none;overflow:auto;border:1px solid rgba(148,163,184,.16);border-radius:22px;padding:15px 16px;font:inherit;line-height:1.7;color:var(--sa-text);background:#08111fdb;outline:none;scrollbar-width:thin;scrollbar-color:rgba(249,198,110,.32) transparent}.composer-input::placeholder{color:var(--sa-text-soft)}.composer-input:focus{border-color:#6ee7f973;box-shadow:0 0 0 4px #6ee7f91a}.composer-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.composer-tip{margin:0;color:var(--sa-text-soft);font-size:12px}.send-button{min-width:118px;border:0;padding:12px 18px;font:inherit;font-weight:700;color:#082f49;cursor:pointer;background:linear-gradient(135deg,#fce7a5,#6ee7f9 52%,#38bdf8)}.send-button:disabled{opacity:.6;cursor:not-allowed}.messages::-webkit-scrollbar,.composer-input::-webkit-scrollbar,.history-list::-webkit-scrollbar{width:10px;height:10px}.messages::-webkit-scrollbar-track,.composer-input::-webkit-scrollbar-track,.history-list::-webkit-scrollbar-track{background:transparent}.messages::-webkit-scrollbar-thumb,.composer-input::-webkit-scrollbar-thumb,.history-list::-webkit-scrollbar-thumb{border:3px solid transparent;border-radius:999px;background-clip:padding-box}.messages::-webkit-scrollbar-thumb,.history-list::-webkit-scrollbar-thumb{background-color:#6ee7f957}.composer-input::-webkit-scrollbar-thumb{background-color:#f9c66e52}@keyframes blink{50%{opacity:.18}}@keyframes badge-pulse{0%,to{opacity:1}50%{opacity:.55}}@keyframes dock-orb-enter{0%{opacity:0;transform:translateY(10px) scale(.9);filter:saturate(.8)}to{opacity:1;transform:translateY(0) scale(1);filter:saturate(1)}}@keyframes dock-orb-leave{0%{opacity:1;transform:translateY(0) scale(1);filter:saturate(1)}to{opacity:0;transform:translateY(8px) scale(.82);filter:saturate(.9)}}@keyframes assistant-panel-enter{0%{opacity:0;filter:brightness(1.08) saturate(.92)}to{opacity:1;filter:brightness(1) saturate(1)}}@keyframes assistant-panel-leave{0%{opacity:1;filter:brightness(1) saturate(1)}to{opacity:0;filter:brightness(1.04) saturate(.94)}}@keyframes pulse{70%{transform:scale(1.18);opacity:0}to{opacity:0}}@media (max-width: 900px){.widget-shell.mode-immersive{top:12px;right:12px;bottom:12px;left:12px;max-width:calc(100vw - 24px);grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr) auto}.widget-shell.mode-immersive .hero-panel{border-right:none;border-bottom:1px solid rgba(148,163,184,.12)}}@media (max-width: 640px){.dock-orb{right:16px;bottom:16px}.widget-shell,.widget-shell.mode-collab,.widget-shell.mode-immersive{top:0;right:0;bottom:0;left:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;min-height:100dvh;border-radius:0;transform:none!important}.history-panel{top:74px;right:12px;width:calc(100% - 24px);max-height:calc(100% - 96px)}.widget-header,.hero-panel,.messages,.composer{padding-left:16px;padding-right:16px}.header-actions,.composer-actions,.history-actions{align-items:stretch;flex-direction:column}.send-button{width:100%}.agent-cards.agent-count-2{grid-template-columns:1fr}}', ef = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, o] of t)
    n[s] = o;
  return n;
}, tf = /* @__PURE__ */ ef(Qu, [["styles", [Zu]]]), zi = "smart-assistant-widget";
function nf(e = zi) {
  customElements.get(e) || customElements.define(e, /* @__PURE__ */ tu(tf));
}
function of(e = {}) {
  nf();
  const t = typeof e.container == "string" ? document.querySelector(e.container) : e.container ?? document.body;
  if (!t)
    throw new Error("Target container was not found.");
  const n = document.createElement(zi);
  return e.title && n.setAttribute("title", e.title), e.greeting && n.setAttribute("greeting", e.greeting), e.placeholder && n.setAttribute("placeholder", e.placeholder), t.appendChild(n), n;
}
export {
  zi as SMART_ASSISTANT_TAG,
  of as mountSmartAssistant,
  nf as registerSmartAssistant
};
