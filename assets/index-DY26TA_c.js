(function () {
   const r = document.createElement("link").relList;
   if (r && r.supports && r.supports("modulepreload")) return;
   for (const l of document.querySelectorAll('link[rel="modulepreload"]')) a(l);
   new MutationObserver(l => {
      for (const c of l)
         if (c.type === "childList")
            for (const f of c.addedNodes) f.tagName === "LINK" && f.rel === "modulepreload" && a(f)
   }).observe(document, {
      childList: !0,
      subtree: !0
   });

   function o(l) {
      const c = {};
      return l.integrity && (c.integrity = l.integrity), l.referrerPolicy && (c.referrerPolicy = l.referrerPolicy), l.crossOrigin === "use-credentials" ? c.credentials = "include" : l.crossOrigin === "anonymous" ? c.credentials = "omit" : c.credentials = "same-origin", c
   }

   function a(l) {
      if (l.ep) return;
      l.ep = !0;
      const c = o(l);
      fetch(l.href, c)
   }
})();

function tv(n) {
   return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n
}
var Ml = {
      exports: {}
   },
   Ni = {},
   Dl = {
      exports: {}
   },
   fe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ch;

function nv() {
   if (ch) return fe;
   ch = 1;
   var n = Symbol.for("react.element"),
      r = Symbol.for("react.portal"),
      o = Symbol.for("react.fragment"),
      a = Symbol.for("react.strict_mode"),
      l = Symbol.for("react.profiler"),
      c = Symbol.for("react.provider"),
      f = Symbol.for("react.context"),
      h = Symbol.for("react.forward_ref"),
      p = Symbol.for("react.suspense"),
      m = Symbol.for("react.memo"),
      y = Symbol.for("react.lazy"),
      x = Symbol.iterator;

   function w(P) {
      return P === null || typeof P != "object" ? null : (P = x && P[x] || P["@@iterator"], typeof P == "function" ? P : null)
   }
   var C = {
         isMounted: function () {
            return !1
         },
         enqueueForceUpdate: function () {},
         enqueueReplaceState: function () {},
         enqueueSetState: function () {}
      },
      E = Object.assign,
      N = {};

   function M(P, I, te) {
      this.props = P, this.context = I, this.refs = N, this.updater = te || C
   }
   M.prototype.isReactComponent = {}, M.prototype.setState = function (P, I) {
      if (typeof P != "object" && typeof P != "function" && P != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, P, I, "setState")
   }, M.prototype.forceUpdate = function (P) {
      this.updater.enqueueForceUpdate(this, P, "forceUpdate")
   };

   function j() {}
   j.prototype = M.prototype;

   function V(P, I, te) {
      this.props = P, this.context = I, this.refs = N, this.updater = te || C
   }
   var _ = V.prototype = new j;
   _.constructor = V, E(_, M.prototype), _.isPureReactComponent = !0;
   var W = Array.isArray,
      $ = Object.prototype.hasOwnProperty,
      J = {
         current: null
      },
      oe = {
         key: !0,
         ref: !0,
         __self: !0,
         __source: !0
      };

   function z(P, I, te) {
      var ie, he = {},
         pe = null,
         ce = null;
      if (I != null)
         for (ie in I.ref !== void 0 && (ce = I.ref), I.key !== void 0 && (pe = "" + I.key), I) $.call(I, ie) && !oe.hasOwnProperty(ie) && (he[ie] = I[ie]);
      var ye = arguments.length - 2;
      if (ye === 1) he.children = te;
      else if (1 < ye) {
         for (var xe = Array(ye), Ke = 0; Ke < ye; Ke++) xe[Ke] = arguments[Ke + 2];
         he.children = xe
      }
      if (P && P.defaultProps)
         for (ie in ye = P.defaultProps, ye) he[ie] === void 0 && (he[ie] = ye[ie]);
      return {
         $$typeof: n,
         type: P,
         key: pe,
         ref: ce,
         props: he,
         _owner: J.current
      }
   }

   function ae(P, I) {
      return {
         $$typeof: n,
         type: P.type,
         key: I,
         ref: P.ref,
         props: P.props,
         _owner: P._owner
      }
   }

   function me(P) {
      return typeof P == "object" && P !== null && P.$$typeof === n
   }

   function _e(P) {
      var I = {
         "=": "=0",
         ":": "=2"
      };
      return "$" + P.replace(/[=:]/g, function (te) {
         return I[te]
      })
   }
   var Ue = /\/+/g;

   function $e(P, I) {
      return typeof P == "object" && P !== null && P.key != null ? _e("" + P.key) : I.toString(36)
   }

   function We(P, I, te, ie, he) {
      var pe = typeof P;
      (pe === "undefined" || pe === "boolean") && (P = null);
      var ce = !1;
      if (P === null) ce = !0;
      else switch (pe) {
         case "string":
         case "number":
            ce = !0;
            break;
         case "object":
            switch (P.$$typeof) {
               case n:
               case r:
                  ce = !0
            }
      }
      if (ce) return ce = P, he = he(ce), P = ie === "" ? "." + $e(ce, 0) : ie, W(he) ? (te = "", P != null && (te = P.replace(Ue, "$&/") + "/"), We(he, I, te, "", function (Ke) {
         return Ke
      })) : he != null && (me(he) && (he = ae(he, te + (!he.key || ce && ce.key === he.key ? "" : ("" + he.key).replace(Ue, "$&/") + "/") + P)), I.push(he)), 1;
      if (ce = 0, ie = ie === "" ? "." : ie + ":", W(P))
         for (var ye = 0; ye < P.length; ye++) {
            pe = P[ye];
            var xe = ie + $e(pe, ye);
            ce += We(pe, I, te, xe, he)
         } else if (xe = w(P), typeof xe == "function")
            for (P = xe.call(P), ye = 0; !(pe = P.next()).done;) pe = pe.value, xe = ie + $e(pe, ye++), ce += We(pe, I, te, xe, he);
         else if (pe === "object") throw I = String(P), Error("Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(P).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead.");
      return ce
   }

   function He(P, I, te) {
      if (P == null) return P;
      var ie = [],
         he = 0;
      return We(P, ie, "", "", function (pe) {
         return I.call(te, pe, he++)
      }), ie
   }

   function Se(P) {
      if (P._status === -1) {
         var I = P._result;
         I = I(), I.then(function (te) {
            (P._status === 0 || P._status === -1) && (P._status = 1, P._result = te)
         }, function (te) {
            (P._status === 0 || P._status === -1) && (P._status = 2, P._result = te)
         }), P._status === -1 && (P._status = 0, P._result = I)
      }
      if (P._status === 1) return P._result.default;
      throw P._result
   }
   var ue = {
         current: null
      },
      L = {
         transition: null
      },
      ee = {
         ReactCurrentDispatcher: ue,
         ReactCurrentBatchConfig: L,
         ReactCurrentOwner: J
      };

   function H() {
      throw Error("act(...) is not supported in production builds of React.")
   }
   return fe.Children = {
      map: He,
      forEach: function (P, I, te) {
         He(P, function () {
            I.apply(this, arguments)
         }, te)
      },
      count: function (P) {
         var I = 0;
         return He(P, function () {
            I++
         }), I
      },
      toArray: function (P) {
         return He(P, function (I) {
            return I
         }) || []
      },
      only: function (P) {
         if (!me(P)) throw Error("React.Children.only expected to receive a single React element child.");
         return P
      }
   }, fe.Component = M, fe.Fragment = o, fe.Profiler = l, fe.PureComponent = V, fe.StrictMode = a, fe.Suspense = p, fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, fe.act = H, fe.cloneElement = function (P, I, te) {
      if (P == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + P + ".");
      var ie = E({}, P.props),
         he = P.key,
         pe = P.ref,
         ce = P._owner;
      if (I != null) {
         if (I.ref !== void 0 && (pe = I.ref, ce = J.current), I.key !== void 0 && (he = "" + I.key), P.type && P.type.defaultProps) var ye = P.type.defaultProps;
         for (xe in I) $.call(I, xe) && !oe.hasOwnProperty(xe) && (ie[xe] = I[xe] === void 0 && ye !== void 0 ? ye[xe] : I[xe])
      }
      var xe = arguments.length - 2;
      if (xe === 1) ie.children = te;
      else if (1 < xe) {
         ye = Array(xe);
         for (var Ke = 0; Ke < xe; Ke++) ye[Ke] = arguments[Ke + 2];
         ie.children = ye
      }
      return {
         $$typeof: n,
         type: P.type,
         key: he,
         ref: pe,
         props: ie,
         _owner: ce
      }
   }, fe.createContext = function (P) {
      return P = {
         $$typeof: f,
         _currentValue: P,
         _currentValue2: P,
         _threadCount: 0,
         Provider: null,
         Consumer: null,
         _defaultValue: null,
         _globalName: null
      }, P.Provider = {
         $$typeof: c,
         _context: P
      }, P.Consumer = P
   }, fe.createElement = z, fe.createFactory = function (P) {
      var I = z.bind(null, P);
      return I.type = P, I
   }, fe.createRef = function () {
      return {
         current: null
      }
   }, fe.forwardRef = function (P) {
      return {
         $$typeof: h,
         render: P
      }
   }, fe.isValidElement = me, fe.lazy = function (P) {
      return {
         $$typeof: y,
         _payload: {
            _status: -1,
            _result: P
         },
         _init: Se
      }
   }, fe.memo = function (P, I) {
      return {
         $$typeof: m,
         type: P,
         compare: I === void 0 ? null : I
      }
   }, fe.startTransition = function (P) {
      var I = L.transition;
      L.transition = {};
      try {
         P()
      } finally {
         L.transition = I
      }
   }, fe.unstable_act = H, fe.useCallback = function (P, I) {
      return ue.current.useCallback(P, I)
   }, fe.useContext = function (P) {
      return ue.current.useContext(P)
   }, fe.useDebugValue = function () {}, fe.useDeferredValue = function (P) {
      return ue.current.useDeferredValue(P)
   }, fe.useEffect = function (P, I) {
      return ue.current.useEffect(P, I)
   }, fe.useId = function () {
      return ue.current.useId()
   }, fe.useImperativeHandle = function (P, I, te) {
      return ue.current.useImperativeHandle(P, I, te)
   }, fe.useInsertionEffect = function (P, I) {
      return ue.current.useInsertionEffect(P, I)
   }, fe.useLayoutEffect = function (P, I) {
      return ue.current.useLayoutEffect(P, I)
   }, fe.useMemo = function (P, I) {
      return ue.current.useMemo(P, I)
   }, fe.useReducer = function (P, I, te) {
      return ue.current.useReducer(P, I, te)
   }, fe.useRef = function (P) {
      return ue.current.useRef(P)
   }, fe.useState = function (P) {
      return ue.current.useState(P)
   }, fe.useSyncExternalStore = function (P, I, te) {
      return ue.current.useSyncExternalStore(P, I, te)
   }, fe.useTransition = function () {
      return ue.current.useTransition()
   }, fe.version = "18.3.1", fe
}
var dh;

function Ru() {
   return dh || (dh = 1, Dl.exports = nv()), Dl.exports
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fh;

function rv() {
   if (fh) return Ni;
   fh = 1;
   var n = Ru(),
      r = Symbol.for("react.element"),
      o = Symbol.for("react.fragment"),
      a = Object.prototype.hasOwnProperty,
      l = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
      c = {
         key: !0,
         ref: !0,
         __self: !0,
         __source: !0
      };

   function f(h, p, m) {
      var y, x = {},
         w = null,
         C = null;
      m !== void 0 && (w = "" + m), p.key !== void 0 && (w = "" + p.key), p.ref !== void 0 && (C = p.ref);
      for (y in p) a.call(p, y) && !c.hasOwnProperty(y) && (x[y] = p[y]);
      if (h && h.defaultProps)
         for (y in p = h.defaultProps, p) x[y] === void 0 && (x[y] = p[y]);
      return {
         $$typeof: r,
         type: h,
         key: w,
         ref: C,
         props: x,
         _owner: l.current
      }
   }
   return Ni.Fragment = o, Ni.jsx = f, Ni.jsxs = f, Ni
}
var hh;

function iv() {
   return hh || (hh = 1, Ml.exports = rv()), Ml.exports
}
var v = iv(),
   b = Ru(),
   fs = {},
   Ll = {
      exports: {}
   },
   ht = {},
   Vl = {
      exports: {}
   },
   _l = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ph;

function ov() {
   return ph || (ph = 1, function (n) {
      function r(L, ee) {
         var H = L.length;
         L.push(ee);
         e: for (; 0 < H;) {
            var P = H - 1 >>> 1,
               I = L[P];
            if (0 < l(I, ee)) L[P] = ee, L[H] = I, H = P;
            else break e
         }
      }

      function o(L) {
         return L.length === 0 ? null : L[0]
      }

      function a(L) {
         if (L.length === 0) return null;
         var ee = L[0],
            H = L.pop();
         if (H !== ee) {
            L[0] = H;
            e: for (var P = 0, I = L.length, te = I >>> 1; P < te;) {
               var ie = 2 * (P + 1) - 1,
                  he = L[ie],
                  pe = ie + 1,
                  ce = L[pe];
               if (0 > l(he, H)) pe < I && 0 > l(ce, he) ? (L[P] = ce, L[pe] = H, P = pe) : (L[P] = he, L[ie] = H, P = ie);
               else if (pe < I && 0 > l(ce, H)) L[P] = ce, L[pe] = H, P = pe;
               else break e
            }
         }
         return ee
      }

      function l(L, ee) {
         var H = L.sortIndex - ee.sortIndex;
         return H !== 0 ? H : L.id - ee.id
      }
      if (typeof performance == "object" && typeof performance.now == "function") {
         var c = performance;
         n.unstable_now = function () {
            return c.now()
         }
      } else {
         var f = Date,
            h = f.now();
         n.unstable_now = function () {
            return f.now() - h
         }
      }
      var p = [],
         m = [],
         y = 1,
         x = null,
         w = 3,
         C = !1,
         E = !1,
         N = !1,
         M = typeof setTimeout == "function" ? setTimeout : null,
         j = typeof clearTimeout == "function" ? clearTimeout : null,
         V = typeof setImmediate < "u" ? setImmediate : null;
      typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

      function _(L) {
         for (var ee = o(m); ee !== null;) {
            if (ee.callback === null) a(m);
            else if (ee.startTime <= L) a(m), ee.sortIndex = ee.expirationTime, r(p, ee);
            else break;
            ee = o(m)
         }
      }

      function W(L) {
         if (N = !1, _(L), !E)
            if (o(p) !== null) E = !0, Se($);
            else {
               var ee = o(m);
               ee !== null && ue(W, ee.startTime - L)
            }
      }

      function $(L, ee) {
         E = !1, N && (N = !1, j(z), z = -1), C = !0;
         var H = w;
         try {
            for (_(ee), x = o(p); x !== null && (!(x.expirationTime > ee) || L && !_e());) {
               var P = x.callback;
               if (typeof P == "function") {
                  x.callback = null, w = x.priorityLevel;
                  var I = P(x.expirationTime <= ee);
                  ee = n.unstable_now(), typeof I == "function" ? x.callback = I : x === o(p) && a(p), _(ee)
               } else a(p);
               x = o(p)
            }
            if (x !== null) var te = !0;
            else {
               var ie = o(m);
               ie !== null && ue(W, ie.startTime - ee), te = !1
            }
            return te
         } finally {
            x = null, w = H, C = !1
         }
      }
      var J = !1,
         oe = null,
         z = -1,
         ae = 5,
         me = -1;

      function _e() {
         return !(n.unstable_now() - me < ae)
      }

      function Ue() {
         if (oe !== null) {
            var L = n.unstable_now();
            me = L;
            var ee = !0;
            try {
               ee = oe(!0, L)
            } finally {
               ee ? $e() : (J = !1, oe = null)
            }
         } else J = !1
      }
      var $e;
      if (typeof V == "function") $e = function () {
         V(Ue)
      };
      else if (typeof MessageChannel < "u") {
         var We = new MessageChannel,
            He = We.port2;
         We.port1.onmessage = Ue, $e = function () {
            He.postMessage(null)
         }
      } else $e = function () {
         M(Ue, 0)
      };

      function Se(L) {
         oe = L, J || (J = !0, $e())
      }

      function ue(L, ee) {
         z = M(function () {
            L(n.unstable_now())
         }, ee)
      }
      n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function (L) {
         L.callback = null
      }, n.unstable_continueExecution = function () {
         E || C || (E = !0, Se($))
      }, n.unstable_forceFrameRate = function (L) {
         0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ae = 0 < L ? Math.floor(1e3 / L) : 5
      }, n.unstable_getCurrentPriorityLevel = function () {
         return w
      }, n.unstable_getFirstCallbackNode = function () {
         return o(p)
      }, n.unstable_next = function (L) {
         switch (w) {
            case 1:
            case 2:
            case 3:
               var ee = 3;
               break;
            default:
               ee = w
         }
         var H = w;
         w = ee;
         try {
            return L()
         } finally {
            w = H
         }
      }, n.unstable_pauseExecution = function () {}, n.unstable_requestPaint = function () {}, n.unstable_runWithPriority = function (L, ee) {
         switch (L) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
               break;
            default:
               L = 3
         }
         var H = w;
         w = L;
         try {
            return ee()
         } finally {
            w = H
         }
      }, n.unstable_scheduleCallback = function (L, ee, H) {
         var P = n.unstable_now();
         switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? P + H : P) : H = P, L) {
            case 1:
               var I = -1;
               break;
            case 2:
               I = 250;
               break;
            case 5:
               I = 1073741823;
               break;
            case 4:
               I = 1e4;
               break;
            default:
               I = 5e3
         }
         return I = H + I, L = {
            id: y++,
            callback: ee,
            priorityLevel: L,
            startTime: H,
            expirationTime: I,
            sortIndex: -1
         }, H > P ? (L.sortIndex = H, r(m, L), o(p) === null && L === o(m) && (N ? (j(z), z = -1) : N = !0, ue(W, H - P))) : (L.sortIndex = I, r(p, L), E || C || (E = !0, Se($))), L
      }, n.unstable_shouldYield = _e, n.unstable_wrapCallback = function (L) {
         var ee = w;
         return function () {
            var H = w;
            w = ee;
            try {
               return L.apply(this, arguments)
            } finally {
               w = H
            }
         }
      }
   }(_l)), _l
}
var mh;

function sv() {
   return mh || (mh = 1, Vl.exports = ov()), Vl.exports
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gh;

function av() {
   if (gh) return ht;
   gh = 1;
   var n = Ru(),
      r = sv();

   function o(e) {
      for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, i = 1; i < arguments.length; i++) t += "&args[]=" + encodeURIComponent(arguments[i]);
      return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
   }
   var a = new Set,
      l = {};

   function c(e, t) {
      f(e, t), f(e + "Capture", t)
   }

   function f(e, t) {
      for (l[e] = t, e = 0; e < t.length; e++) a.add(t[e])
   }
   var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
      p = Object.prototype.hasOwnProperty,
      m = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
      y = {},
      x = {};

   function w(e) {
      return p.call(x, e) ? !0 : p.call(y, e) ? !1 : m.test(e) ? x[e] = !0 : (y[e] = !0, !1)
   }

   function C(e, t, i, s) {
      if (i !== null && i.type === 0) return !1;
      switch (typeof t) {
         case "function":
         case "symbol":
            return !0;
         case "boolean":
            return s ? !1 : i !== null ? !i.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
         default:
            return !1
      }
   }

   function E(e, t, i, s) {
      if (t === null || typeof t > "u" || C(e, t, i, s)) return !0;
      if (s) return !1;
      if (i !== null) switch (i.type) {
         case 3:
            return !t;
         case 4:
            return t === !1;
         case 5:
            return isNaN(t);
         case 6:
            return isNaN(t) || 1 > t
      }
      return !1
   }

   function N(e, t, i, s, u, d, g) {
      this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = u, this.mustUseProperty = i, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = g
   }
   var M = {};
   "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
      M[e] = new N(e, 0, !1, e, null, !1, !1)
   }), [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"]
   ].forEach(function (e) {
      var t = e[0];
      M[t] = new N(t, 1, !1, e[1], null, !1, !1)
   }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
      M[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1)
   }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
      M[e] = new N(e, 2, !1, e, null, !1, !1)
   }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
      M[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1)
   }), ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      M[e] = new N(e, 3, !0, e, null, !1, !1)
   }), ["capture", "download"].forEach(function (e) {
      M[e] = new N(e, 4, !1, e, null, !1, !1)
   }), ["cols", "rows", "size", "span"].forEach(function (e) {
      M[e] = new N(e, 6, !1, e, null, !1, !1)
   }), ["rowSpan", "start"].forEach(function (e) {
      M[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1)
   });
   var j = /[\-:]([a-z])/g;

   function V(e) {
      return e[1].toUpperCase()
   }
   "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
      var t = e.replace(j, V);
      M[t] = new N(t, 1, !1, e, null, !1, !1)
   }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
      var t = e.replace(j, V);
      M[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
   }), ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(j, V);
      M[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
   }), ["tabIndex", "crossOrigin"].forEach(function (e) {
      M[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1)
   }), M.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function (e) {
      M[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0)
   });

   function _(e, t, i, s) {
      var u = M.hasOwnProperty(t) ? M[t] : null;
      (u !== null ? u.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (E(t, i, u, s) && (i = null), s || u === null ? w(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : u.mustUseProperty ? e[u.propertyName] = i === null ? u.type === 3 ? !1 : "" : i : (t = u.attributeName, s = u.attributeNamespace, i === null ? e.removeAttribute(t) : (u = u.type, i = u === 3 || u === 4 && i === !0 ? "" : "" + i, s ? e.setAttributeNS(s, t, i) : e.setAttribute(t, i))))
   }
   var W = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      $ = Symbol.for("react.element"),
      J = Symbol.for("react.portal"),
      oe = Symbol.for("react.fragment"),
      z = Symbol.for("react.strict_mode"),
      ae = Symbol.for("react.profiler"),
      me = Symbol.for("react.provider"),
      _e = Symbol.for("react.context"),
      Ue = Symbol.for("react.forward_ref"),
      $e = Symbol.for("react.suspense"),
      We = Symbol.for("react.suspense_list"),
      He = Symbol.for("react.memo"),
      Se = Symbol.for("react.lazy"),
      ue = Symbol.for("react.offscreen"),
      L = Symbol.iterator;

   function ee(e) {
      return e === null || typeof e != "object" ? null : (e = L && e[L] || e["@@iterator"], typeof e == "function" ? e : null)
   }
   var H = Object.assign,
      P;

   function I(e) {
      if (P === void 0) try {
         throw Error()
      } catch (i) {
         var t = i.stack.trim().match(/\n( *(at )?)/);
         P = t && t[1] || ""
      }
      return `
` + P + e
   }
   var te = !1;

   function ie(e, t) {
      if (!e || te) return "";
      te = !0;
      var i = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
         if (t)
            if (t = function () {
                  throw Error()
               }, Object.defineProperty(t.prototype, "props", {
                  set: function () {
                     throw Error()
                  }
               }), typeof Reflect == "object" && Reflect.construct) {
               try {
                  Reflect.construct(t, [])
               } catch (D) {
                  var s = D
               }
               Reflect.construct(e, [], t)
            } else {
               try {
                  t.call()
               } catch (D) {
                  s = D
               }
               e.call(t.prototype)
            }
         else {
            try {
               throw Error()
            } catch (D) {
               s = D
            }
            e()
         }
      } catch (D) {
         if (D && s && typeof D.stack == "string") {
            for (var u = D.stack.split(`
`), d = s.stack.split(`
`), g = u.length - 1, k = d.length - 1; 1 <= g && 0 <= k && u[g] !== d[k];) k--;
            for (; 1 <= g && 0 <= k; g--, k--)
               if (u[g] !== d[k]) {
                  if (g !== 1 || k !== 1)
                     do
                        if (g--, k--, 0 > k || u[g] !== d[k]) {
                           var S = `
` + u[g].replace(" at new ", " at ");
                           return e.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", e.displayName)), S
                        } while (1 <= g && 0 <= k);
                  break
               }
         }
      } finally {
         te = !1, Error.prepareStackTrace = i
      }
      return (e = e ? e.displayName || e.name : "") ? I(e) : ""
   }

   function he(e) {
      switch (e.tag) {
         case 5:
            return I(e.type);
         case 16:
            return I("Lazy");
         case 13:
            return I("Suspense");
         case 19:
            return I("SuspenseList");
         case 0:
         case 2:
         case 15:
            return e = ie(e.type, !1), e;
         case 11:
            return e = ie(e.type.render, !1), e;
         case 1:
            return e = ie(e.type, !0), e;
         default:
            return ""
      }
   }

   function pe(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
         case oe:
            return "Fragment";
         case J:
            return "Portal";
         case ae:
            return "Profiler";
         case z:
            return "StrictMode";
         case $e:
            return "Suspense";
         case We:
            return "SuspenseList"
      }
      if (typeof e == "object") switch (e.$$typeof) {
         case _e:
            return (e.displayName || "Context") + ".Consumer";
         case me:
            return (e._context.displayName || "Context") + ".Provider";
         case Ue:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
         case He:
            return t = e.displayName || null, t !== null ? t : pe(e.type) || "Memo";
         case Se:
            t = e._payload, e = e._init;
            try {
               return pe(e(t))
            } catch {}
      }
      return null
   }

   function ce(e) {
      var t = e.type;
      switch (e.tag) {
         case 24:
            return "Cache";
         case 9:
            return (t.displayName || "Context") + ".Consumer";
         case 10:
            return (t._context.displayName || "Context") + ".Provider";
         case 18:
            return "DehydratedFragment";
         case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
         case 7:
            return "Fragment";
         case 5:
            return t;
         case 4:
            return "Portal";
         case 3:
            return "Root";
         case 6:
            return "Text";
         case 16:
            return pe(t);
         case 8:
            return t === z ? "StrictMode" : "Mode";
         case 22:
            return "Offscreen";
         case 12:
            return "Profiler";
         case 21:
            return "Scope";
         case 13:
            return "Suspense";
         case 19:
            return "SuspenseList";
         case 25:
            return "TracingMarker";
         case 1:
         case 0:
         case 17:
         case 2:
         case 14:
         case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
      }
      return null
   }

   function ye(e) {
      switch (typeof e) {
         case "boolean":
         case "number":
         case "string":
         case "undefined":
            return e;
         case "object":
            return e;
         default:
            return ""
      }
   }

   function xe(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
   }

   function Ke(e) {
      var t = xe(e) ? "checked" : "value",
         i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
         s = "" + e[t];
      if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
         var u = i.get,
            d = i.set;
         return Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
               return u.call(this)
            },
            set: function (g) {
               s = "" + g, d.call(this, g)
            }
         }), Object.defineProperty(e, t, {
            enumerable: i.enumerable
         }), {
            getValue: function () {
               return s
            },
            setValue: function (g) {
               s = "" + g
            },
            stopTracking: function () {
               e._valueTracker = null, delete e[t]
            }
         }
      }
   }

   function cn(e) {
      e._valueTracker || (e._valueTracker = Ke(e))
   }

   function _n(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var i = t.getValue(),
         s = "";
      return e && (s = xe(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== i ? (t.setValue(e), !0) : !1
   }

   function no(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
         return e.activeElement || e.body
      } catch {
         return e.body
      }
   }

   function Fs(e, t) {
      var i = t.checked;
      return H({}, t, {
         defaultChecked: void 0,
         defaultValue: void 0,
         value: void 0,
         checked: i ?? e._wrapperState.initialChecked
      })
   }

   function gc(e, t) {
      var i = t.defaultValue == null ? "" : t.defaultValue,
         s = t.checked != null ? t.checked : t.defaultChecked;
      i = ye(t.value != null ? t.value : i), e._wrapperState = {
         initialChecked: s,
         initialValue: i,
         controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
      }
   }

   function yc(e, t) {
      t = t.checked, t != null && _(e, "checked", t, !1)
   }

   function zs(e, t) {
      yc(e, t);
      var i = ye(t.value),
         s = t.type;
      if (i != null) s === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
      else if (s === "submit" || s === "reset") {
         e.removeAttribute("value");
         return
      }
      t.hasOwnProperty("value") ? Bs(e, t.type, i) : t.hasOwnProperty("defaultValue") && Bs(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
   }

   function vc(e, t, i) {
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
         var s = t.type;
         if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
         t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t
      }
      i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i)
   }

   function Bs(e, t, i) {
      (t !== "number" || no(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i))
   }
   var $r = Array.isArray;

   function rr(e, t, i, s) {
      if (e = e.options, t) {
         t = {};
         for (var u = 0; u < i.length; u++) t["$" + i[u]] = !0;
         for (i = 0; i < e.length; i++) u = t.hasOwnProperty("$" + e[i].value), e[i].selected !== u && (e[i].selected = u), u && s && (e[i].defaultSelected = !0)
      } else {
         for (i = "" + ye(i), t = null, u = 0; u < e.length; u++) {
            if (e[u].value === i) {
               e[u].selected = !0, s && (e[u].defaultSelected = !0);
               return
            }
            t !== null || e[u].disabled || (t = e[u])
         }
         t !== null && (t.selected = !0)
      }
   }

   function Us(e, t) {
      if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
      return H({}, t, {
         value: void 0,
         defaultValue: void 0,
         children: "" + e._wrapperState.initialValue
      })
   }

   function xc(e, t) {
      var i = t.value;
      if (i == null) {
         if (i = t.children, t = t.defaultValue, i != null) {
            if (t != null) throw Error(o(92));
            if ($r(i)) {
               if (1 < i.length) throw Error(o(93));
               i = i[0]
            }
            t = i
         }
         t == null && (t = ""), i = t
      }
      e._wrapperState = {
         initialValue: ye(i)
      }
   }

   function wc(e, t) {
      var i = ye(t.value),
         s = ye(t.defaultValue);
      i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), s != null && (e.defaultValue = "" + s)
   }

   function kc(e) {
      var t = e.textContent;
      t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
   }

   function Sc(e) {
      switch (e) {
         case "svg":
            return "http://www.w3.org/2000/svg";
         case "math":
            return "http://www.w3.org/1998/Math/MathML";
         default:
            return "http://www.w3.org/1999/xhtml"
      }
   }

   function $s(e, t) {
      return e == null || e === "http://www.w3.org/1999/xhtml" ? Sc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
   }
   var ro, Tc = function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, i, s, u) {
         MSApp.execUnsafeLocalFunction(function () {
            return e(t, i, s, u)
         })
      } : e
   }(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
      else {
         for (ro = ro || document.createElement("div"), ro.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ro.firstChild; e.firstChild;) e.removeChild(e.firstChild);
         for (; t.firstChild;) e.appendChild(t.firstChild)
      }
   });

   function Wr(e, t) {
      if (t) {
         var i = e.firstChild;
         if (i && i === e.lastChild && i.nodeType === 3) {
            i.nodeValue = t;
            return
         }
      }
      e.textContent = t
   }
   var Hr = {
         animationIterationCount: !0,
         aspectRatio: !0,
         borderImageOutset: !0,
         borderImageSlice: !0,
         borderImageWidth: !0,
         boxFlex: !0,
         boxFlexGroup: !0,
         boxOrdinalGroup: !0,
         columnCount: !0,
         columns: !0,
         flex: !0,
         flexGrow: !0,
         flexPositive: !0,
         flexShrink: !0,
         flexNegative: !0,
         flexOrder: !0,
         gridArea: !0,
         gridRow: !0,
         gridRowEnd: !0,
         gridRowSpan: !0,
         gridRowStart: !0,
         gridColumn: !0,
         gridColumnEnd: !0,
         gridColumnSpan: !0,
         gridColumnStart: !0,
         fontWeight: !0,
         lineClamp: !0,
         lineHeight: !0,
         opacity: !0,
         order: !0,
         orphans: !0,
         tabSize: !0,
         widows: !0,
         zIndex: !0,
         zoom: !0,
         fillOpacity: !0,
         floodOpacity: !0,
         stopOpacity: !0,
         strokeDasharray: !0,
         strokeDashoffset: !0,
         strokeMiterlimit: !0,
         strokeOpacity: !0,
         strokeWidth: !0
      },
      oy = ["Webkit", "ms", "Moz", "O"];
   Object.keys(Hr).forEach(function (e) {
      oy.forEach(function (t) {
         t = t + e.charAt(0).toUpperCase() + e.substring(1), Hr[t] = Hr[e]
      })
   });

   function Cc(e, t, i) {
      return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || Hr.hasOwnProperty(e) && Hr[e] ? ("" + t).trim() : t + "px"
   }

   function bc(e, t) {
      e = e.style;
      for (var i in t)
         if (t.hasOwnProperty(i)) {
            var s = i.indexOf("--") === 0,
               u = Cc(i, t[i], s);
            i === "float" && (i = "cssFloat"), s ? e.setProperty(i, u) : e[i] = u
         }
   }
   var sy = H({
      menuitem: !0
   }, {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0
   });

   function Ws(e, t) {
      if (t) {
         if (sy[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
         if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(o(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61))
         }
         if (t.style != null && typeof t.style != "object") throw Error(o(62))
      }
   }

   function Hs(e, t) {
      if (e.indexOf("-") === -1) return typeof t.is == "string";
      switch (e) {
         case "annotation-xml":
         case "color-profile":
         case "font-face":
         case "font-face-src":
         case "font-face-uri":
         case "font-face-format":
         case "font-face-name":
         case "missing-glyph":
            return !1;
         default:
            return !0
      }
   }
   var Ks = null;

   function Gs(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
   }
   var Ys = null,
      ir = null,
      or = null;

   function Ec(e) {
      if (e = hi(e)) {
         if (typeof Ys != "function") throw Error(o(280));
         var t = e.stateNode;
         t && (t = Po(t), Ys(e.stateNode, e.type, t))
      }
   }

   function Pc(e) {
      ir ? or ? or.push(e) : or = [e] : ir = e
   }

   function Nc() {
      if (ir) {
         var e = ir,
            t = or;
         if (or = ir = null, Ec(e), t)
            for (e = 0; e < t.length; e++) Ec(t[e])
      }
   }

   function Rc(e, t) {
      return e(t)
   }

   function jc() {}
   var Xs = !1;

   function Ac(e, t, i) {
      if (Xs) return e(t, i);
      Xs = !0;
      try {
         return Rc(e, t, i)
      } finally {
         Xs = !1, (ir !== null || or !== null) && (jc(), Nc())
      }
   }

   function Kr(e, t) {
      var i = e.stateNode;
      if (i === null) return null;
      var s = Po(i);
      if (s === null) return null;
      i = s[t];
      e: switch (t) {
         case "onClick":
         case "onClickCapture":
         case "onDoubleClick":
         case "onDoubleClickCapture":
         case "onMouseDown":
         case "onMouseDownCapture":
         case "onMouseMove":
         case "onMouseMoveCapture":
         case "onMouseUp":
         case "onMouseUpCapture":
         case "onMouseEnter":
            (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
            break e;
         default:
            e = !1
      }
      if (e) return null;
      if (i && typeof i != "function") throw Error(o(231, t, typeof i));
      return i
   }
   var Zs = !1;
   if (h) try {
      var Gr = {};
      Object.defineProperty(Gr, "passive", {
         get: function () {
            Zs = !0
         }
      }), window.addEventListener("test", Gr, Gr), window.removeEventListener("test", Gr, Gr)
   } catch {
      Zs = !1
   }

   function ay(e, t, i, s, u, d, g, k, S) {
      var D = Array.prototype.slice.call(arguments, 3);
      try {
         t.apply(i, D)
      } catch (F) {
         this.onError(F)
      }
   }
   var Yr = !1,
      io = null,
      oo = !1,
      Qs = null,
      ly = {
         onError: function (e) {
            Yr = !0, io = e
         }
      };

   function uy(e, t, i, s, u, d, g, k, S) {
      Yr = !1, io = null, ay.apply(ly, arguments)
   }

   function cy(e, t, i, s, u, d, g, k, S) {
      if (uy.apply(this, arguments), Yr) {
         if (Yr) {
            var D = io;
            Yr = !1, io = null
         } else throw Error(o(198));
         oo || (oo = !0, Qs = D)
      }
   }

   function In(e) {
      var t = e,
         i = e;
      if (e.alternate)
         for (; t.return;) t = t.return;
      else {
         e = t;
         do t = e, (t.flags & 4098) !== 0 && (i = t.return), e = t.return; while (e)
      }
      return t.tag === 3 ? i : null
   }

   function Mc(e) {
      if (e.tag === 13) {
         var t = e.memoizedState;
         if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
      }
      return null
   }

   function Dc(e) {
      if (In(e) !== e) throw Error(o(188))
   }

   function dy(e) {
      var t = e.alternate;
      if (!t) {
         if (t = In(e), t === null) throw Error(o(188));
         return t !== e ? null : e
      }
      for (var i = e, s = t;;) {
         var u = i.return;
         if (u === null) break;
         var d = u.alternate;
         if (d === null) {
            if (s = u.return, s !== null) {
               i = s;
               continue
            }
            break
         }
         if (u.child === d.child) {
            for (d = u.child; d;) {
               if (d === i) return Dc(u), e;
               if (d === s) return Dc(u), t;
               d = d.sibling
            }
            throw Error(o(188))
         }
         if (i.return !== s.return) i = u, s = d;
         else {
            for (var g = !1, k = u.child; k;) {
               if (k === i) {
                  g = !0, i = u, s = d;
                  break
               }
               if (k === s) {
                  g = !0, s = u, i = d;
                  break
               }
               k = k.sibling
            }
            if (!g) {
               for (k = d.child; k;) {
                  if (k === i) {
                     g = !0, i = d, s = u;
                     break
                  }
                  if (k === s) {
                     g = !0, s = d, i = u;
                     break
                  }
                  k = k.sibling
               }
               if (!g) throw Error(o(189))
            }
         }
         if (i.alternate !== s) throw Error(o(190))
      }
      if (i.tag !== 3) throw Error(o(188));
      return i.stateNode.current === i ? e : t
   }

   function Lc(e) {
      return e = dy(e), e !== null ? Vc(e) : null
   }

   function Vc(e) {
      if (e.tag === 5 || e.tag === 6) return e;
      for (e = e.child; e !== null;) {
         var t = Vc(e);
         if (t !== null) return t;
         e = e.sibling
      }
      return null
   }
   var _c = r.unstable_scheduleCallback,
      Ic = r.unstable_cancelCallback,
      fy = r.unstable_shouldYield,
      hy = r.unstable_requestPaint,
      De = r.unstable_now,
      py = r.unstable_getCurrentPriorityLevel,
      qs = r.unstable_ImmediatePriority,
      Oc = r.unstable_UserBlockingPriority,
      so = r.unstable_NormalPriority,
      my = r.unstable_LowPriority,
      Fc = r.unstable_IdlePriority,
      ao = null,
      Ot = null;

   function gy(e) {
      if (Ot && typeof Ot.onCommitFiberRoot == "function") try {
         Ot.onCommitFiberRoot(ao, e, void 0, (e.current.flags & 128) === 128)
      } catch {}
   }
   var jt = Math.clz32 ? Math.clz32 : xy,
      yy = Math.log,
      vy = Math.LN2;

   function xy(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (yy(e) / vy | 0) | 0
   }
   var lo = 64,
      uo = 4194304;

   function Xr(e) {
      switch (e & -e) {
         case 1:
            return 1;
         case 2:
            return 2;
         case 4:
            return 4;
         case 8:
            return 8;
         case 16:
            return 16;
         case 32:
            return 32;
         case 64:
         case 128:
         case 256:
         case 512:
         case 1024:
         case 2048:
         case 4096:
         case 8192:
         case 16384:
         case 32768:
         case 65536:
         case 131072:
         case 262144:
         case 524288:
         case 1048576:
         case 2097152:
            return e & 4194240;
         case 4194304:
         case 8388608:
         case 16777216:
         case 33554432:
         case 67108864:
            return e & 130023424;
         case 134217728:
            return 134217728;
         case 268435456:
            return 268435456;
         case 536870912:
            return 536870912;
         case 1073741824:
            return 1073741824;
         default:
            return e
      }
   }

   function co(e, t) {
      var i = e.pendingLanes;
      if (i === 0) return 0;
      var s = 0,
         u = e.suspendedLanes,
         d = e.pingedLanes,
         g = i & 268435455;
      if (g !== 0) {
         var k = g & ~u;
         k !== 0 ? s = Xr(k) : (d &= g, d !== 0 && (s = Xr(d)))
      } else g = i & ~u, g !== 0 ? s = Xr(g) : d !== 0 && (s = Xr(d));
      if (s === 0) return 0;
      if (t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, d = t & -t, u >= d || u === 16 && (d & 4194240) !== 0)) return t;
      if ((s & 4) !== 0 && (s |= i & 16), t = e.entangledLanes, t !== 0)
         for (e = e.entanglements, t &= s; 0 < t;) i = 31 - jt(t), u = 1 << i, s |= e[i], t &= ~u;
      return s
   }

   function wy(e, t) {
      switch (e) {
         case 1:
         case 2:
         case 4:
            return t + 250;
         case 8:
         case 16:
         case 32:
         case 64:
         case 128:
         case 256:
         case 512:
         case 1024:
         case 2048:
         case 4096:
         case 8192:
         case 16384:
         case 32768:
         case 65536:
         case 131072:
         case 262144:
         case 524288:
         case 1048576:
         case 2097152:
            return t + 5e3;
         case 4194304:
         case 8388608:
         case 16777216:
         case 33554432:
         case 67108864:
            return -1;
         case 134217728:
         case 268435456:
         case 536870912:
         case 1073741824:
            return -1;
         default:
            return -1
      }
   }

   function ky(e, t) {
      for (var i = e.suspendedLanes, s = e.pingedLanes, u = e.expirationTimes, d = e.pendingLanes; 0 < d;) {
         var g = 31 - jt(d),
            k = 1 << g,
            S = u[g];
         S === -1 ? ((k & i) === 0 || (k & s) !== 0) && (u[g] = wy(k, t)) : S <= t && (e.expiredLanes |= k), d &= ~k
      }
   }

   function Js(e) {
      return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
   }

   function zc() {
      var e = lo;
      return lo <<= 1, (lo & 4194240) === 0 && (lo = 64), e
   }

   function ea(e) {
      for (var t = [], i = 0; 31 > i; i++) t.push(e);
      return t
   }

   function Zr(e, t, i) {
      e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = i
   }

   function Sy(e, t) {
      var i = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
      var s = e.eventTimes;
      for (e = e.expirationTimes; 0 < i;) {
         var u = 31 - jt(i),
            d = 1 << u;
         t[u] = 0, s[u] = -1, e[u] = -1, i &= ~d
      }
   }

   function ta(e, t) {
      var i = e.entangledLanes |= t;
      for (e = e.entanglements; i;) {
         var s = 31 - jt(i),
            u = 1 << s;
         u & t | e[s] & t && (e[s] |= t), i &= ~u
      }
   }
   var we = 0;

   function Bc(e) {
      return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
   }
   var Uc, na, $c, Wc, Hc, ra = !1,
      fo = [],
      dn = null,
      fn = null,
      hn = null,
      Qr = new Map,
      qr = new Map,
      pn = [],
      Ty = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

   function Kc(e, t) {
      switch (e) {
         case "focusin":
         case "focusout":
            dn = null;
            break;
         case "dragenter":
         case "dragleave":
            fn = null;
            break;
         case "mouseover":
         case "mouseout":
            hn = null;
            break;
         case "pointerover":
         case "pointerout":
            Qr.delete(t.pointerId);
            break;
         case "gotpointercapture":
         case "lostpointercapture":
            qr.delete(t.pointerId)
      }
   }

   function Jr(e, t, i, s, u, d) {
      return e === null || e.nativeEvent !== d ? (e = {
         blockedOn: t,
         domEventName: i,
         eventSystemFlags: s,
         nativeEvent: d,
         targetContainers: [u]
      }, t !== null && (t = hi(t), t !== null && na(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e)
   }

   function Cy(e, t, i, s, u) {
      switch (t) {
         case "focusin":
            return dn = Jr(dn, e, t, i, s, u), !0;
         case "dragenter":
            return fn = Jr(fn, e, t, i, s, u), !0;
         case "mouseover":
            return hn = Jr(hn, e, t, i, s, u), !0;
         case "pointerover":
            var d = u.pointerId;
            return Qr.set(d, Jr(Qr.get(d) || null, e, t, i, s, u)), !0;
         case "gotpointercapture":
            return d = u.pointerId, qr.set(d, Jr(qr.get(d) || null, e, t, i, s, u)), !0
      }
      return !1
   }

   function Gc(e) {
      var t = On(e.target);
      if (t !== null) {
         var i = In(t);
         if (i !== null) {
            if (t = i.tag, t === 13) {
               if (t = Mc(i), t !== null) {
                  e.blockedOn = t, Hc(e.priority, function () {
                     $c(i)
                  });
                  return
               }
            } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
               e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
               return
            }
         }
      }
      e.blockedOn = null
   }

   function ho(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
         var i = oa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
         if (i === null) {
            i = e.nativeEvent;
            var s = new i.constructor(i.type, i);
            Ks = s, i.target.dispatchEvent(s), Ks = null
         } else return t = hi(i), t !== null && na(t), e.blockedOn = i, !1;
         t.shift()
      }
      return !0
   }

   function Yc(e, t, i) {
      ho(e) && i.delete(t)
   }

   function by() {
      ra = !1, dn !== null && ho(dn) && (dn = null), fn !== null && ho(fn) && (fn = null), hn !== null && ho(hn) && (hn = null), Qr.forEach(Yc), qr.forEach(Yc)
   }

   function ei(e, t) {
      e.blockedOn === t && (e.blockedOn = null, ra || (ra = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, by)))
   }

   function ti(e) {
      function t(u) {
         return ei(u, e)
      }
      if (0 < fo.length) {
         ei(fo[0], e);
         for (var i = 1; i < fo.length; i++) {
            var s = fo[i];
            s.blockedOn === e && (s.blockedOn = null)
         }
      }
      for (dn !== null && ei(dn, e), fn !== null && ei(fn, e), hn !== null && ei(hn, e), Qr.forEach(t), qr.forEach(t), i = 0; i < pn.length; i++) s = pn[i], s.blockedOn === e && (s.blockedOn = null);
      for (; 0 < pn.length && (i = pn[0], i.blockedOn === null);) Gc(i), i.blockedOn === null && pn.shift()
   }
   var sr = W.ReactCurrentBatchConfig,
      po = !0;

   function Ey(e, t, i, s) {
      var u = we,
         d = sr.transition;
      sr.transition = null;
      try {
         we = 1, ia(e, t, i, s)
      } finally {
         we = u, sr.transition = d
      }
   }

   function Py(e, t, i, s) {
      var u = we,
         d = sr.transition;
      sr.transition = null;
      try {
         we = 4, ia(e, t, i, s)
      } finally {
         we = u, sr.transition = d
      }
   }

   function ia(e, t, i, s) {
      if (po) {
         var u = oa(e, t, i, s);
         if (u === null) Sa(e, t, s, mo, i), Kc(e, s);
         else if (Cy(u, e, t, i, s)) s.stopPropagation();
         else if (Kc(e, s), t & 4 && -1 < Ty.indexOf(e)) {
            for (; u !== null;) {
               var d = hi(u);
               if (d !== null && Uc(d), d = oa(e, t, i, s), d === null && Sa(e, t, s, mo, i), d === u) break;
               u = d
            }
            u !== null && s.stopPropagation()
         } else Sa(e, t, s, null, i)
      }
   }
   var mo = null;

   function oa(e, t, i, s) {
      if (mo = null, e = Gs(s), e = On(e), e !== null)
         if (t = In(e), t === null) e = null;
         else if (i = t.tag, i === 13) {
         if (e = Mc(t), e !== null) return e;
         e = null
      } else if (i === 3) {
         if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
         e = null
      } else t !== e && (e = null);
      return mo = e, null
   }

   function Xc(e) {
      switch (e) {
         case "cancel":
         case "click":
         case "close":
         case "contextmenu":
         case "copy":
         case "cut":
         case "auxclick":
         case "dblclick":
         case "dragend":
         case "dragstart":
         case "drop":
         case "focusin":
         case "focusout":
         case "input":
         case "invalid":
         case "keydown":
         case "keypress":
         case "keyup":
         case "mousedown":
         case "mouseup":
         case "paste":
         case "pause":
         case "play":
         case "pointercancel":
         case "pointerdown":
         case "pointerup":
         case "ratechange":
         case "reset":
         case "resize":
         case "seeked":
         case "submit":
         case "touchcancel":
         case "touchend":
         case "touchstart":
         case "volumechange":
         case "change":
         case "selectionchange":
         case "textInput":
         case "compositionstart":
         case "compositionend":
         case "compositionupdate":
         case "beforeblur":
         case "afterblur":
         case "beforeinput":
         case "blur":
         case "fullscreenchange":
         case "focus":
         case "hashchange":
         case "popstate":
         case "select":
         case "selectstart":
            return 1;
         case "drag":
         case "dragenter":
         case "dragexit":
         case "dragleave":
         case "dragover":
         case "mousemove":
         case "mouseout":
         case "mouseover":
         case "pointermove":
         case "pointerout":
         case "pointerover":
         case "scroll":
         case "toggle":
         case "touchmove":
         case "wheel":
         case "mouseenter":
         case "mouseleave":
         case "pointerenter":
         case "pointerleave":
            return 4;
         case "message":
            switch (py()) {
               case qs:
                  return 1;
               case Oc:
                  return 4;
               case so:
               case my:
                  return 16;
               case Fc:
                  return 536870912;
               default:
                  return 16
            }
         default:
            return 16
      }
   }
   var mn = null,
      sa = null,
      go = null;

   function Zc() {
      if (go) return go;
      var e, t = sa,
         i = t.length,
         s, u = "value" in mn ? mn.value : mn.textContent,
         d = u.length;
      for (e = 0; e < i && t[e] === u[e]; e++);
      var g = i - e;
      for (s = 1; s <= g && t[i - s] === u[d - s]; s++);
      return go = u.slice(e, 1 < s ? 1 - s : void 0)
   }

   function yo(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
   }

   function vo() {
      return !0
   }

   function Qc() {
      return !1
   }

   function mt(e) {
      function t(i, s, u, d, g) {
         this._reactName = i, this._targetInst = u, this.type = s, this.nativeEvent = d, this.target = g, this.currentTarget = null;
         for (var k in e) e.hasOwnProperty(k) && (i = e[k], this[k] = i ? i(d) : d[k]);
         return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? vo : Qc, this.isPropagationStopped = Qc, this
      }
      return H(t.prototype, {
         preventDefault: function () {
            this.defaultPrevented = !0;
            var i = this.nativeEvent;
            i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = vo)
         },
         stopPropagation: function () {
            var i = this.nativeEvent;
            i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = vo)
         },
         persist: function () {},
         isPersistent: vo
      }), t
   }
   var ar = {
         eventPhase: 0,
         bubbles: 0,
         cancelable: 0,
         timeStamp: function (e) {
            return e.timeStamp || Date.now()
         },
         defaultPrevented: 0,
         isTrusted: 0
      },
      aa = mt(ar),
      ni = H({}, ar, {
         view: 0,
         detail: 0
      }),
      Ny = mt(ni),
      la, ua, ri, xo = H({}, ni, {
         screenX: 0,
         screenY: 0,
         clientX: 0,
         clientY: 0,
         pageX: 0,
         pageY: 0,
         ctrlKey: 0,
         shiftKey: 0,
         altKey: 0,
         metaKey: 0,
         getModifierState: da,
         button: 0,
         buttons: 0,
         relatedTarget: function (e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
         },
         movementX: function (e) {
            return "movementX" in e ? e.movementX : (e !== ri && (ri && e.type === "mousemove" ? (la = e.screenX - ri.screenX, ua = e.screenY - ri.screenY) : ua = la = 0, ri = e), la)
         },
         movementY: function (e) {
            return "movementY" in e ? e.movementY : ua
         }
      }),
      qc = mt(xo),
      Ry = H({}, xo, {
         dataTransfer: 0
      }),
      jy = mt(Ry),
      Ay = H({}, ni, {
         relatedTarget: 0
      }),
      ca = mt(Ay),
      My = H({}, ar, {
         animationName: 0,
         elapsedTime: 0,
         pseudoElement: 0
      }),
      Dy = mt(My),
      Ly = H({}, ar, {
         clipboardData: function (e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
         }
      }),
      Vy = mt(Ly),
      _y = H({}, ar, {
         data: 0
      }),
      Jc = mt(_y),
      Iy = {
         Esc: "Escape",
         Spacebar: " ",
         Left: "ArrowLeft",
         Up: "ArrowUp",
         Right: "ArrowRight",
         Down: "ArrowDown",
         Del: "Delete",
         Win: "OS",
         Menu: "ContextMenu",
         Apps: "ContextMenu",
         Scroll: "ScrollLock",
         MozPrintableKey: "Unidentified"
      },
      Oy = {
         8: "Backspace",
         9: "Tab",
         12: "Clear",
         13: "Enter",
         16: "Shift",
         17: "Control",
         18: "Alt",
         19: "Pause",
         20: "CapsLock",
         27: "Escape",
         32: " ",
         33: "PageUp",
         34: "PageDown",
         35: "End",
         36: "Home",
         37: "ArrowLeft",
         38: "ArrowUp",
         39: "ArrowRight",
         40: "ArrowDown",
         45: "Insert",
         46: "Delete",
         112: "F1",
         113: "F2",
         114: "F3",
         115: "F4",
         116: "F5",
         117: "F6",
         118: "F7",
         119: "F8",
         120: "F9",
         121: "F10",
         122: "F11",
         123: "F12",
         144: "NumLock",
         145: "ScrollLock",
         224: "Meta"
      },
      Fy = {
         Alt: "altKey",
         Control: "ctrlKey",
         Meta: "metaKey",
         Shift: "shiftKey"
      };

   function zy(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = Fy[e]) ? !!t[e] : !1
   }

   function da() {
      return zy
   }
   var By = H({}, ni, {
         key: function (e) {
            if (e.key) {
               var t = Iy[e.key] || e.key;
               if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = yo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Oy[e.keyCode] || "Unidentified" : ""
         },
         code: 0,
         location: 0,
         ctrlKey: 0,
         shiftKey: 0,
         altKey: 0,
         metaKey: 0,
         repeat: 0,
         locale: 0,
         getModifierState: da,
         charCode: function (e) {
            return e.type === "keypress" ? yo(e) : 0
         },
         keyCode: function (e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
         },
         which: function (e) {
            return e.type === "keypress" ? yo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
         }
      }),
      Uy = mt(By),
      $y = H({}, xo, {
         pointerId: 0,
         width: 0,
         height: 0,
         pressure: 0,
         tangentialPressure: 0,
         tiltX: 0,
         tiltY: 0,
         twist: 0,
         pointerType: 0,
         isPrimary: 0
      }),
      ed = mt($y),
      Wy = H({}, ni, {
         touches: 0,
         targetTouches: 0,
         changedTouches: 0,
         altKey: 0,
         metaKey: 0,
         ctrlKey: 0,
         shiftKey: 0,
         getModifierState: da
      }),
      Hy = mt(Wy),
      Ky = H({}, ar, {
         propertyName: 0,
         elapsedTime: 0,
         pseudoElement: 0
      }),
      Gy = mt(Ky),
      Yy = H({}, xo, {
         deltaX: function (e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
         },
         deltaY: function (e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
         },
         deltaZ: 0,
         deltaMode: 0
      }),
      Xy = mt(Yy),
      Zy = [9, 13, 27, 32],
      fa = h && "CompositionEvent" in window,
      ii = null;
   h && "documentMode" in document && (ii = document.documentMode);
   var Qy = h && "TextEvent" in window && !ii,
      td = h && (!fa || ii && 8 < ii && 11 >= ii),
      nd = " ",
      rd = !1;

   function id(e, t) {
      switch (e) {
         case "keyup":
            return Zy.indexOf(t.keyCode) !== -1;
         case "keydown":
            return t.keyCode !== 229;
         case "keypress":
         case "mousedown":
         case "focusout":
            return !0;
         default:
            return !1
      }
   }

   function od(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
   }
   var lr = !1;

   function qy(e, t) {
      switch (e) {
         case "compositionend":
            return od(t);
         case "keypress":
            return t.which !== 32 ? null : (rd = !0, nd);
         case "textInput":
            return e = t.data, e === nd && rd ? null : e;
         default:
            return null
      }
   }

   function Jy(e, t) {
      if (lr) return e === "compositionend" || !fa && id(e, t) ? (e = Zc(), go = sa = mn = null, lr = !1, e) : null;
      switch (e) {
         case "paste":
            return null;
         case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
               if (t.char && 1 < t.char.length) return t.char;
               if (t.which) return String.fromCharCode(t.which)
            }
            return null;
         case "compositionend":
            return td && t.locale !== "ko" ? null : t.data;
         default:
            return null
      }
   }
   var e0 = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
   };

   function sd(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!e0[e.type] : t === "textarea"
   }

   function ad(e, t, i, s) {
      Pc(s), t = Co(t, "onChange"), 0 < t.length && (i = new aa("onChange", "change", null, i, s), e.push({
         event: i,
         listeners: t
      }))
   }
   var oi = null,
      si = null;

   function t0(e) {
      bd(e, 0)
   }

   function wo(e) {
      var t = hr(e);
      if (_n(t)) return e
   }

   function n0(e, t) {
      if (e === "change") return t
   }
   var ld = !1;
   if (h) {
      var ha;
      if (h) {
         var pa = "oninput" in document;
         if (!pa) {
            var ud = document.createElement("div");
            ud.setAttribute("oninput", "return;"), pa = typeof ud.oninput == "function"
         }
         ha = pa
      } else ha = !1;
      ld = ha && (!document.documentMode || 9 < document.documentMode)
   }

   function cd() {
      oi && (oi.detachEvent("onpropertychange", dd), si = oi = null)
   }

   function dd(e) {
      if (e.propertyName === "value" && wo(si)) {
         var t = [];
         ad(t, si, e, Gs(e)), Ac(t0, t)
      }
   }

   function r0(e, t, i) {
      e === "focusin" ? (cd(), oi = t, si = i, oi.attachEvent("onpropertychange", dd)) : e === "focusout" && cd()
   }

   function i0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") return wo(si)
   }

   function o0(e, t) {
      if (e === "click") return wo(t)
   }

   function s0(e, t) {
      if (e === "input" || e === "change") return wo(t)
   }

   function a0(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
   }
   var At = typeof Object.is == "function" ? Object.is : a0;

   function ai(e, t) {
      if (At(e, t)) return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
      var i = Object.keys(e),
         s = Object.keys(t);
      if (i.length !== s.length) return !1;
      for (s = 0; s < i.length; s++) {
         var u = i[s];
         if (!p.call(t, u) || !At(e[u], t[u])) return !1
      }
      return !0
   }

   function fd(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e
   }

   function hd(e, t) {
      var i = fd(e);
      e = 0;
      for (var s; i;) {
         if (i.nodeType === 3) {
            if (s = e + i.textContent.length, e <= t && s >= t) return {
               node: i,
               offset: t - e
            };
            e = s
         }
         e: {
            for (; i;) {
               if (i.nextSibling) {
                  i = i.nextSibling;
                  break e
               }
               i = i.parentNode
            }
            i = void 0
         }
         i = fd(i)
      }
   }

   function pd(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? pd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
   }

   function md() {
      for (var e = window, t = no(); t instanceof e.HTMLIFrameElement;) {
         try {
            var i = typeof t.contentWindow.location.href == "string"
         } catch {
            i = !1
         }
         if (i) e = t.contentWindow;
         else break;
         t = no(e.document)
      }
      return t
   }

   function ma(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
   }

   function l0(e) {
      var t = md(),
         i = e.focusedElem,
         s = e.selectionRange;
      if (t !== i && i && i.ownerDocument && pd(i.ownerDocument.documentElement, i)) {
         if (s !== null && ma(i)) {
            if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
            else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
               e = e.getSelection();
               var u = i.textContent.length,
                  d = Math.min(s.start, u);
               s = s.end === void 0 ? d : Math.min(s.end, u), !e.extend && d > s && (u = s, s = d, d = u), u = hd(i, d);
               var g = hd(i, s);
               u && g && (e.rangeCount !== 1 || e.anchorNode !== u.node || e.anchorOffset !== u.offset || e.focusNode !== g.node || e.focusOffset !== g.offset) && (t = t.createRange(), t.setStart(u.node, u.offset), e.removeAllRanges(), d > s ? (e.addRange(t), e.extend(g.node, g.offset)) : (t.setEnd(g.node, g.offset), e.addRange(t)))
            }
         }
         for (t = [], e = i; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
         });
         for (typeof i.focus == "function" && i.focus(), i = 0; i < t.length; i++) e = t[i], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
      }
   }
   var u0 = h && "documentMode" in document && 11 >= document.documentMode,
      ur = null,
      ga = null,
      li = null,
      ya = !1;

   function gd(e, t, i) {
      var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
      ya || ur == null || ur !== no(s) || (s = ur, "selectionStart" in s && ma(s) ? s = {
         start: s.selectionStart,
         end: s.selectionEnd
      } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = {
         anchorNode: s.anchorNode,
         anchorOffset: s.anchorOffset,
         focusNode: s.focusNode,
         focusOffset: s.focusOffset
      }), li && ai(li, s) || (li = s, s = Co(ga, "onSelect"), 0 < s.length && (t = new aa("onSelect", "select", null, t, i), e.push({
         event: t,
         listeners: s
      }), t.target = ur)))
   }

   function ko(e, t) {
      var i = {};
      return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i
   }
   var cr = {
         animationend: ko("Animation", "AnimationEnd"),
         animationiteration: ko("Animation", "AnimationIteration"),
         animationstart: ko("Animation", "AnimationStart"),
         transitionend: ko("Transition", "TransitionEnd")
      },
      va = {},
      yd = {};
   h && (yd = document.createElement("div").style, "AnimationEvent" in window || (delete cr.animationend.animation, delete cr.animationiteration.animation, delete cr.animationstart.animation), "TransitionEvent" in window || delete cr.transitionend.transition);

   function So(e) {
      if (va[e]) return va[e];
      if (!cr[e]) return e;
      var t = cr[e],
         i;
      for (i in t)
         if (t.hasOwnProperty(i) && i in yd) return va[e] = t[i];
      return e
   }
   var vd = So("animationend"),
      xd = So("animationiteration"),
      wd = So("animationstart"),
      kd = So("transitionend"),
      Sd = new Map,
      Td = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

   function gn(e, t) {
      Sd.set(e, t), c(t, [e])
   }
   for (var xa = 0; xa < Td.length; xa++) {
      var wa = Td[xa],
         c0 = wa.toLowerCase(),
         d0 = wa[0].toUpperCase() + wa.slice(1);
      gn(c0, "on" + d0)
   }
   gn(vd, "onAnimationEnd"), gn(xd, "onAnimationIteration"), gn(wd, "onAnimationStart"), gn("dblclick", "onDoubleClick"), gn("focusin", "onFocus"), gn("focusout", "onBlur"), gn(kd, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), c("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), c("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), c("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), c("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
   var ui = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
      f0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(ui));

   function Cd(e, t, i) {
      var s = e.type || "unknown-event";
      e.currentTarget = i, cy(s, t, void 0, e), e.currentTarget = null
   }

   function bd(e, t) {
      t = (t & 4) !== 0;
      for (var i = 0; i < e.length; i++) {
         var s = e[i],
            u = s.event;
         s = s.listeners;
         e: {
            var d = void 0;
            if (t)
               for (var g = s.length - 1; 0 <= g; g--) {
                  var k = s[g],
                     S = k.instance,
                     D = k.currentTarget;
                  if (k = k.listener, S !== d && u.isPropagationStopped()) break e;
                  Cd(u, k, D), d = S
               } else
                  for (g = 0; g < s.length; g++) {
                     if (k = s[g], S = k.instance, D = k.currentTarget, k = k.listener, S !== d && u.isPropagationStopped()) break e;
                     Cd(u, k, D), d = S
                  }
         }
      }
      if (oo) throw e = Qs, oo = !1, Qs = null, e
   }

   function Te(e, t) {
      var i = t[Na];
      i === void 0 && (i = t[Na] = new Set);
      var s = e + "__bubble";
      i.has(s) || (Ed(t, e, 2, !1), i.add(s))
   }

   function ka(e, t, i) {
      var s = 0;
      t && (s |= 4), Ed(i, e, s, t)
   }
   var To = "_reactListening" + Math.random().toString(36).slice(2);

   function ci(e) {
      if (!e[To]) {
         e[To] = !0, a.forEach(function (i) {
            i !== "selectionchange" && (f0.has(i) || ka(i, !1, e), ka(i, !0, e))
         });
         var t = e.nodeType === 9 ? e : e.ownerDocument;
         t === null || t[To] || (t[To] = !0, ka("selectionchange", !1, t))
      }
   }

   function Ed(e, t, i, s) {
      switch (Xc(t)) {
         case 1:
            var u = Ey;
            break;
         case 4:
            u = Py;
            break;
         default:
            u = ia
      }
      i = u.bind(null, t, i, e), u = void 0, !Zs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), s ? u !== void 0 ? e.addEventListener(t, i, {
         capture: !0,
         passive: u
      }) : e.addEventListener(t, i, !0) : u !== void 0 ? e.addEventListener(t, i, {
         passive: u
      }) : e.addEventListener(t, i, !1)
   }

   function Sa(e, t, i, s, u) {
      var d = s;
      if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (;;) {
         if (s === null) return;
         var g = s.tag;
         if (g === 3 || g === 4) {
            var k = s.stateNode.containerInfo;
            if (k === u || k.nodeType === 8 && k.parentNode === u) break;
            if (g === 4)
               for (g = s.return; g !== null;) {
                  var S = g.tag;
                  if ((S === 3 || S === 4) && (S = g.stateNode.containerInfo, S === u || S.nodeType === 8 && S.parentNode === u)) return;
                  g = g.return
               }
            for (; k !== null;) {
               if (g = On(k), g === null) return;
               if (S = g.tag, S === 5 || S === 6) {
                  s = d = g;
                  continue e
               }
               k = k.parentNode
            }
         }
         s = s.return
      }
      Ac(function () {
         var D = d,
            F = Gs(i),
            B = [];
         e: {
            var O = Sd.get(e);
            if (O !== void 0) {
               var K = aa,
                  Y = e;
               switch (e) {
                  case "keypress":
                     if (yo(i) === 0) break e;
                  case "keydown":
                  case "keyup":
                     K = Uy;
                     break;
                  case "focusin":
                     Y = "focus", K = ca;
                     break;
                  case "focusout":
                     Y = "blur", K = ca;
                     break;
                  case "beforeblur":
                  case "afterblur":
                     K = ca;
                     break;
                  case "click":
                     if (i.button === 2) break e;
                  case "auxclick":
                  case "dblclick":
                  case "mousedown":
                  case "mousemove":
                  case "mouseup":
                  case "mouseout":
                  case "mouseover":
                  case "contextmenu":
                     K = qc;
                     break;
                  case "drag":
                  case "dragend":
                  case "dragenter":
                  case "dragexit":
                  case "dragleave":
                  case "dragover":
                  case "dragstart":
                  case "drop":
                     K = jy;
                     break;
                  case "touchcancel":
                  case "touchend":
                  case "touchmove":
                  case "touchstart":
                     K = Hy;
                     break;
                  case vd:
                  case xd:
                  case wd:
                     K = Dy;
                     break;
                  case kd:
                     K = Gy;
                     break;
                  case "scroll":
                     K = Ny;
                     break;
                  case "wheel":
                     K = Xy;
                     break;
                  case "copy":
                  case "cut":
                  case "paste":
                     K = Vy;
                     break;
                  case "gotpointercapture":
                  case "lostpointercapture":
                  case "pointercancel":
                  case "pointerdown":
                  case "pointermove":
                  case "pointerout":
                  case "pointerover":
                  case "pointerup":
                     K = ed
               }
               var Q = (t & 4) !== 0,
                  Le = !Q && e === "scroll",
                  R = Q ? O !== null ? O + "Capture" : null : O;
               Q = [];
               for (var T = D, A; T !== null;) {
                  A = T;
                  var U = A.stateNode;
                  if (A.tag === 5 && U !== null && (A = U, R !== null && (U = Kr(T, R), U != null && Q.push(di(T, U, A)))), Le) break;
                  T = T.return
               }
               0 < Q.length && (O = new K(O, Y, null, i, F), B.push({
                  event: O,
                  listeners: Q
               }))
            }
         }
         if ((t & 7) === 0) {
            e: {
               if (O = e === "mouseover" || e === "pointerover", K = e === "mouseout" || e === "pointerout", O && i !== Ks && (Y = i.relatedTarget || i.fromElement) && (On(Y) || Y[Yt])) break e;
               if ((K || O) && (O = F.window === F ? F : (O = F.ownerDocument) ? O.defaultView || O.parentWindow : window, K ? (Y = i.relatedTarget || i.toElement, K = D, Y = Y ? On(Y) : null, Y !== null && (Le = In(Y), Y !== Le || Y.tag !== 5 && Y.tag !== 6) && (Y = null)) : (K = null, Y = D), K !== Y)) {
                  if (Q = qc, U = "onMouseLeave", R = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (Q = ed, U = "onPointerLeave", R = "onPointerEnter", T = "pointer"), Le = K == null ? O : hr(K), A = Y == null ? O : hr(Y), O = new Q(U, T + "leave", K, i, F), O.target = Le, O.relatedTarget = A, U = null, On(F) === D && (Q = new Q(R, T + "enter", Y, i, F), Q.target = A, Q.relatedTarget = Le, U = Q), Le = U, K && Y) t: {
                     for (Q = K, R = Y, T = 0, A = Q; A; A = dr(A)) T++;
                     for (A = 0, U = R; U; U = dr(U)) A++;
                     for (; 0 < T - A;) Q = dr(Q),
                     T--;
                     for (; 0 < A - T;) R = dr(R),
                     A--;
                     for (; T--;) {
                        if (Q === R || R !== null && Q === R.alternate) break t;
                        Q = dr(Q), R = dr(R)
                     }
                     Q = null
                  }
                  else Q = null;
                  K !== null && Pd(B, O, K, Q, !1), Y !== null && Le !== null && Pd(B, Le, Y, Q, !0)
               }
            }
            e: {
               if (O = D ? hr(D) : window, K = O.nodeName && O.nodeName.toLowerCase(), K === "select" || K === "input" && O.type === "file") var q = n0;
               else if (sd(O))
                  if (ld) q = s0;
                  else {
                     q = i0;
                     var ne = r0
                  }
               else(K = O.nodeName) && K.toLowerCase() === "input" && (O.type === "checkbox" || O.type === "radio") && (q = o0);
               if (q && (q = q(e, D))) {
                  ad(B, q, i, F);
                  break e
               }
               ne && ne(e, O, D),
               e === "focusout" && (ne = O._wrapperState) && ne.controlled && O.type === "number" && Bs(O, "number", O.value)
            }
            switch (ne = D ? hr(D) : window, e) {
               case "focusin":
                  (sd(ne) || ne.contentEditable === "true") && (ur = ne, ga = D, li = null);
                  break;
               case "focusout":
                  li = ga = ur = null;
                  break;
               case "mousedown":
                  ya = !0;
                  break;
               case "contextmenu":
               case "mouseup":
               case "dragend":
                  ya = !1, gd(B, i, F);
                  break;
               case "selectionchange":
                  if (u0) break;
               case "keydown":
               case "keyup":
                  gd(B, i, F)
            }
            var re;
            if (fa) e: {
               switch (e) {
                  case "compositionstart":
                     var le = "onCompositionStart";
                     break e;
                  case "compositionend":
                     le = "onCompositionEnd";
                     break e;
                  case "compositionupdate":
                     le = "onCompositionUpdate";
                     break e
               }
               le = void 0
            }
            else lr ? id(e, i) && (le = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (le = "onCompositionStart");le && (td && i.locale !== "ko" && (lr || le !== "onCompositionStart" ? le === "onCompositionEnd" && lr && (re = Zc()) : (mn = F, sa = "value" in mn ? mn.value : mn.textContent, lr = !0)), ne = Co(D, le), 0 < ne.length && (le = new Jc(le, e, null, i, F), B.push({
               event: le,
               listeners: ne
            }), re ? le.data = re : (re = od(i), re !== null && (le.data = re)))),
            (re = Qy ? qy(e, i) : Jy(e, i)) && (D = Co(D, "onBeforeInput"), 0 < D.length && (F = new Jc("onBeforeInput", "beforeinput", null, i, F), B.push({
               event: F,
               listeners: D
            }), F.data = re))
         }
         bd(B, t)
      })
   }

   function di(e, t, i) {
      return {
         instance: e,
         listener: t,
         currentTarget: i
      }
   }

   function Co(e, t) {
      for (var i = t + "Capture", s = []; e !== null;) {
         var u = e,
            d = u.stateNode;
         u.tag === 5 && d !== null && (u = d, d = Kr(e, i), d != null && s.unshift(di(e, d, u)), d = Kr(e, t), d != null && s.push(di(e, d, u))), e = e.return
      }
      return s
   }

   function dr(e) {
      if (e === null) return null;
      do e = e.return; while (e && e.tag !== 5);
      return e || null
   }

   function Pd(e, t, i, s, u) {
      for (var d = t._reactName, g = []; i !== null && i !== s;) {
         var k = i,
            S = k.alternate,
            D = k.stateNode;
         if (S !== null && S === s) break;
         k.tag === 5 && D !== null && (k = D, u ? (S = Kr(i, d), S != null && g.unshift(di(i, S, k))) : u || (S = Kr(i, d), S != null && g.push(di(i, S, k)))), i = i.return
      }
      g.length !== 0 && e.push({
         event: t,
         listeners: g
      })
   }
   var h0 = /\r\n?/g,
      p0 = /\u0000|\uFFFD/g;

   function Nd(e) {
      return (typeof e == "string" ? e : "" + e).replace(h0, `
`).replace(p0, "")
   }

   function bo(e, t, i) {
      if (t = Nd(t), Nd(e) !== t && i) throw Error(o(425))
   }

   function Eo() {}
   var Ta = null,
      Ca = null;

   function ba(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
   }
   var Ea = typeof setTimeout == "function" ? setTimeout : void 0,
      m0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
      Rd = typeof Promise == "function" ? Promise : void 0,
      g0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Rd < "u" ? function (e) {
         return Rd.resolve(null).then(e).catch(y0)
      } : Ea;

   function y0(e) {
      setTimeout(function () {
         throw e
      })
   }

   function Pa(e, t) {
      var i = t,
         s = 0;
      do {
         var u = i.nextSibling;
         if (e.removeChild(i), u && u.nodeType === 8)
            if (i = u.data, i === "/$") {
               if (s === 0) {
                  e.removeChild(u), ti(t);
                  return
               }
               s--
            } else i !== "$" && i !== "$?" && i !== "$!" || s++;
         i = u
      } while (i);
      ti(t)
   }

   function yn(e) {
      for (; e != null; e = e.nextSibling) {
         var t = e.nodeType;
         if (t === 1 || t === 3) break;
         if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
         }
      }
      return e
   }

   function jd(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
         if (e.nodeType === 8) {
            var i = e.data;
            if (i === "$" || i === "$!" || i === "$?") {
               if (t === 0) return e;
               t--
            } else i === "/$" && t++
         }
         e = e.previousSibling
      }
      return null
   }
   var fr = Math.random().toString(36).slice(2),
      Ft = "__reactFiber$" + fr,
      fi = "__reactProps$" + fr,
      Yt = "__reactContainer$" + fr,
      Na = "__reactEvents$" + fr,
      v0 = "__reactListeners$" + fr,
      x0 = "__reactHandles$" + fr;

   function On(e) {
      var t = e[Ft];
      if (t) return t;
      for (var i = e.parentNode; i;) {
         if (t = i[Yt] || i[Ft]) {
            if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
               for (e = jd(e); e !== null;) {
                  if (i = e[Ft]) return i;
                  e = jd(e)
               }
            return t
         }
         e = i, i = e.parentNode
      }
      return null
   }

   function hi(e) {
      return e = e[Ft] || e[Yt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
   }

   function hr(e) {
      if (e.tag === 5 || e.tag === 6) return e.stateNode;
      throw Error(o(33))
   }

   function Po(e) {
      return e[fi] || null
   }
   var Ra = [],
      pr = -1;

   function vn(e) {
      return {
         current: e
      }
   }

   function Ce(e) {
      0 > pr || (e.current = Ra[pr], Ra[pr] = null, pr--)
   }

   function ke(e, t) {
      pr++, Ra[pr] = e.current, e.current = t
   }
   var xn = {},
      Je = vn(xn),
      lt = vn(!1),
      Fn = xn;

   function mr(e, t) {
      var i = e.type.contextTypes;
      if (!i) return xn;
      var s = e.stateNode;
      if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
      var u = {},
         d;
      for (d in i) u[d] = t[d];
      return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = u), u
   }

   function ut(e) {
      return e = e.childContextTypes, e != null
   }

   function No() {
      Ce(lt), Ce(Je)
   }

   function Ad(e, t, i) {
      if (Je.current !== xn) throw Error(o(168));
      ke(Je, t), ke(lt, i)
   }

   function Md(e, t, i) {
      var s = e.stateNode;
      if (t = t.childContextTypes, typeof s.getChildContext != "function") return i;
      s = s.getChildContext();
      for (var u in s)
         if (!(u in t)) throw Error(o(108, ce(e) || "Unknown", u));
      return H({}, i, s)
   }

   function Ro(e) {
      return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xn, Fn = Je.current, ke(Je, e), ke(lt, lt.current), !0
   }

   function Dd(e, t, i) {
      var s = e.stateNode;
      if (!s) throw Error(o(169));
      i ? (e = Md(e, t, Fn), s.__reactInternalMemoizedMergedChildContext = e, Ce(lt), Ce(Je), ke(Je, e)) : Ce(lt), ke(lt, i)
   }
   var Xt = null,
      jo = !1,
      ja = !1;

   function Ld(e) {
      Xt === null ? Xt = [e] : Xt.push(e)
   }

   function w0(e) {
      jo = !0, Ld(e)
   }

   function wn() {
      if (!ja && Xt !== null) {
         ja = !0;
         var e = 0,
            t = we;
         try {
            var i = Xt;
            for (we = 1; e < i.length; e++) {
               var s = i[e];
               do s = s(!0); while (s !== null)
            }
            Xt = null, jo = !1
         } catch (u) {
            throw Xt !== null && (Xt = Xt.slice(e + 1)), _c(qs, wn), u
         } finally {
            we = t, ja = !1
         }
      }
      return null
   }
   var gr = [],
      yr = 0,
      Ao = null,
      Mo = 0,
      wt = [],
      kt = 0,
      zn = null,
      Zt = 1,
      Qt = "";

   function Bn(e, t) {
      gr[yr++] = Mo, gr[yr++] = Ao, Ao = e, Mo = t
   }

   function Vd(e, t, i) {
      wt[kt++] = Zt, wt[kt++] = Qt, wt[kt++] = zn, zn = e;
      var s = Zt;
      e = Qt;
      var u = 32 - jt(s) - 1;
      s &= ~(1 << u), i += 1;
      var d = 32 - jt(t) + u;
      if (30 < d) {
         var g = u - u % 5;
         d = (s & (1 << g) - 1).toString(32), s >>= g, u -= g, Zt = 1 << 32 - jt(t) + u | i << u | s, Qt = d + e
      } else Zt = 1 << d | i << u | s, Qt = e
   }

   function Aa(e) {
      e.return !== null && (Bn(e, 1), Vd(e, 1, 0))
   }

   function Ma(e) {
      for (; e === Ao;) Ao = gr[--yr], gr[yr] = null, Mo = gr[--yr], gr[yr] = null;
      for (; e === zn;) zn = wt[--kt], wt[kt] = null, Qt = wt[--kt], wt[kt] = null, Zt = wt[--kt], wt[kt] = null
   }
   var gt = null,
      yt = null,
      be = !1,
      Mt = null;

   function _d(e, t) {
      var i = bt(5, null, null, 0);
      i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i)
   }

   function Id(e, t) {
      switch (e.tag) {
         case 5:
            var i = e.type;
            return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, gt = e, yt = yn(t.firstChild), !0) : !1;
         case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, gt = e, yt = null, !0) : !1;
         case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (i = zn !== null ? {
               id: Zt,
               overflow: Qt
            } : null, e.memoizedState = {
               dehydrated: t,
               treeContext: i,
               retryLane: 1073741824
            }, i = bt(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, gt = e, yt = null, !0) : !1;
         default:
            return !1
      }
   }

   function Da(e) {
      return (e.mode & 1) !== 0 && (e.flags & 128) === 0
   }

   function La(e) {
      if (be) {
         var t = yt;
         if (t) {
            var i = t;
            if (!Id(e, t)) {
               if (Da(e)) throw Error(o(418));
               t = yn(i.nextSibling);
               var s = gt;
               t && Id(e, t) ? _d(s, i) : (e.flags = e.flags & -4097 | 2, be = !1, gt = e)
            }
         } else {
            if (Da(e)) throw Error(o(418));
            e.flags = e.flags & -4097 | 2, be = !1, gt = e
         }
      }
   }

   function Od(e) {
      for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
      gt = e
   }

   function Do(e) {
      if (e !== gt) return !1;
      if (!be) return Od(e), be = !0, !1;
      var t;
      if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ba(e.type, e.memoizedProps)), t && (t = yt)) {
         if (Da(e)) throw Fd(), Error(o(418));
         for (; t;) _d(e, t), t = yn(t.nextSibling)
      }
      if (Od(e), e.tag === 13) {
         if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
         e: {
            for (e = e.nextSibling, t = 0; e;) {
               if (e.nodeType === 8) {
                  var i = e.data;
                  if (i === "/$") {
                     if (t === 0) {
                        yt = yn(e.nextSibling);
                        break e
                     }
                     t--
                  } else i !== "$" && i !== "$!" && i !== "$?" || t++
               }
               e = e.nextSibling
            }
            yt = null
         }
      } else yt = gt ? yn(e.stateNode.nextSibling) : null;
      return !0
   }

   function Fd() {
      for (var e = yt; e;) e = yn(e.nextSibling)
   }

   function vr() {
      yt = gt = null, be = !1
   }

   function Va(e) {
      Mt === null ? Mt = [e] : Mt.push(e)
   }
   var k0 = W.ReactCurrentBatchConfig;

   function pi(e, t, i) {
      if (e = i.ref, e !== null && typeof e != "function" && typeof e != "object") {
         if (i._owner) {
            if (i = i._owner, i) {
               if (i.tag !== 1) throw Error(o(309));
               var s = i.stateNode
            }
            if (!s) throw Error(o(147, e));
            var u = s,
               d = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function (g) {
               var k = u.refs;
               g === null ? delete k[d] : k[d] = g
            }, t._stringRef = d, t)
         }
         if (typeof e != "string") throw Error(o(284));
         if (!i._owner) throw Error(o(290, e))
      }
      return e
   }

   function Lo(e, t) {
      throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
   }

   function zd(e) {
      var t = e._init;
      return t(e._payload)
   }

   function Bd(e) {
      function t(R, T) {
         if (e) {
            var A = R.deletions;
            A === null ? (R.deletions = [T], R.flags |= 16) : A.push(T)
         }
      }

      function i(R, T) {
         if (!e) return null;
         for (; T !== null;) t(R, T), T = T.sibling;
         return null
      }

      function s(R, T) {
         for (R = new Map; T !== null;) T.key !== null ? R.set(T.key, T) : R.set(T.index, T), T = T.sibling;
         return R
      }

      function u(R, T) {
         return R = Nn(R, T), R.index = 0, R.sibling = null, R
      }

      function d(R, T, A) {
         return R.index = A, e ? (A = R.alternate, A !== null ? (A = A.index, A < T ? (R.flags |= 2, T) : A) : (R.flags |= 2, T)) : (R.flags |= 1048576, T)
      }

      function g(R) {
         return e && R.alternate === null && (R.flags |= 2), R
      }

      function k(R, T, A, U) {
         return T === null || T.tag !== 6 ? (T = El(A, R.mode, U), T.return = R, T) : (T = u(T, A), T.return = R, T)
      }

      function S(R, T, A, U) {
         var q = A.type;
         return q === oe ? F(R, T, A.props.children, U, A.key) : T !== null && (T.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Se && zd(q) === T.type) ? (U = u(T, A.props), U.ref = pi(R, T, A), U.return = R, U) : (U = is(A.type, A.key, A.props, null, R.mode, U), U.ref = pi(R, T, A), U.return = R, U)
      }

      function D(R, T, A, U) {
         return T === null || T.tag !== 4 || T.stateNode.containerInfo !== A.containerInfo || T.stateNode.implementation !== A.implementation ? (T = Pl(A, R.mode, U), T.return = R, T) : (T = u(T, A.children || []), T.return = R, T)
      }

      function F(R, T, A, U, q) {
         return T === null || T.tag !== 7 ? (T = Xn(A, R.mode, U, q), T.return = R, T) : (T = u(T, A), T.return = R, T)
      }

      function B(R, T, A) {
         if (typeof T == "string" && T !== "" || typeof T == "number") return T = El("" + T, R.mode, A), T.return = R, T;
         if (typeof T == "object" && T !== null) {
            switch (T.$$typeof) {
               case $:
                  return A = is(T.type, T.key, T.props, null, R.mode, A), A.ref = pi(R, null, T), A.return = R, A;
               case J:
                  return T = Pl(T, R.mode, A), T.return = R, T;
               case Se:
                  var U = T._init;
                  return B(R, U(T._payload), A)
            }
            if ($r(T) || ee(T)) return T = Xn(T, R.mode, A, null), T.return = R, T;
            Lo(R, T)
         }
         return null
      }

      function O(R, T, A, U) {
         var q = T !== null ? T.key : null;
         if (typeof A == "string" && A !== "" || typeof A == "number") return q !== null ? null : k(R, T, "" + A, U);
         if (typeof A == "object" && A !== null) {
            switch (A.$$typeof) {
               case $:
                  return A.key === q ? S(R, T, A, U) : null;
               case J:
                  return A.key === q ? D(R, T, A, U) : null;
               case Se:
                  return q = A._init, O(R, T, q(A._payload), U)
            }
            if ($r(A) || ee(A)) return q !== null ? null : F(R, T, A, U, null);
            Lo(R, A)
         }
         return null
      }

      function K(R, T, A, U, q) {
         if (typeof U == "string" && U !== "" || typeof U == "number") return R = R.get(A) || null, k(T, R, "" + U, q);
         if (typeof U == "object" && U !== null) {
            switch (U.$$typeof) {
               case $:
                  return R = R.get(U.key === null ? A : U.key) || null, S(T, R, U, q);
               case J:
                  return R = R.get(U.key === null ? A : U.key) || null, D(T, R, U, q);
               case Se:
                  var ne = U._init;
                  return K(R, T, A, ne(U._payload), q)
            }
            if ($r(U) || ee(U)) return R = R.get(A) || null, F(T, R, U, q, null);
            Lo(T, U)
         }
         return null
      }

      function Y(R, T, A, U) {
         for (var q = null, ne = null, re = T, le = T = 0, Xe = null; re !== null && le < A.length; le++) {
            re.index > le ? (Xe = re, re = null) : Xe = re.sibling;
            var ve = O(R, re, A[le], U);
            if (ve === null) {
               re === null && (re = Xe);
               break
            }
            e && re && ve.alternate === null && t(R, re), T = d(ve, T, le), ne === null ? q = ve : ne.sibling = ve, ne = ve, re = Xe
         }
         if (le === A.length) return i(R, re), be && Bn(R, le), q;
         if (re === null) {
            for (; le < A.length; le++) re = B(R, A[le], U), re !== null && (T = d(re, T, le), ne === null ? q = re : ne.sibling = re, ne = re);
            return be && Bn(R, le), q
         }
         for (re = s(R, re); le < A.length; le++) Xe = K(re, R, le, A[le], U), Xe !== null && (e && Xe.alternate !== null && re.delete(Xe.key === null ? le : Xe.key), T = d(Xe, T, le), ne === null ? q = Xe : ne.sibling = Xe, ne = Xe);
         return e && re.forEach(function (Rn) {
            return t(R, Rn)
         }), be && Bn(R, le), q
      }

      function Q(R, T, A, U) {
         var q = ee(A);
         if (typeof q != "function") throw Error(o(150));
         if (A = q.call(A), A == null) throw Error(o(151));
         for (var ne = q = null, re = T, le = T = 0, Xe = null, ve = A.next(); re !== null && !ve.done; le++, ve = A.next()) {
            re.index > le ? (Xe = re, re = null) : Xe = re.sibling;
            var Rn = O(R, re, ve.value, U);
            if (Rn === null) {
               re === null && (re = Xe);
               break
            }
            e && re && Rn.alternate === null && t(R, re), T = d(Rn, T, le), ne === null ? q = Rn : ne.sibling = Rn, ne = Rn, re = Xe
         }
         if (ve.done) return i(R, re), be && Bn(R, le), q;
         if (re === null) {
            for (; !ve.done; le++, ve = A.next()) ve = B(R, ve.value, U), ve !== null && (T = d(ve, T, le), ne === null ? q = ve : ne.sibling = ve, ne = ve);
            return be && Bn(R, le), q
         }
         for (re = s(R, re); !ve.done; le++, ve = A.next()) ve = K(re, R, le, ve.value, U), ve !== null && (e && ve.alternate !== null && re.delete(ve.key === null ? le : ve.key), T = d(ve, T, le), ne === null ? q = ve : ne.sibling = ve, ne = ve);
         return e && re.forEach(function (ev) {
            return t(R, ev)
         }), be && Bn(R, le), q
      }

      function Le(R, T, A, U) {
         if (typeof A == "object" && A !== null && A.type === oe && A.key === null && (A = A.props.children), typeof A == "object" && A !== null) {
            switch (A.$$typeof) {
               case $:
                  e: {
                     for (var q = A.key, ne = T; ne !== null;) {
                        if (ne.key === q) {
                           if (q = A.type, q === oe) {
                              if (ne.tag === 7) {
                                 i(R, ne.sibling), T = u(ne, A.props.children), T.return = R, R = T;
                                 break e
                              }
                           } else if (ne.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Se && zd(q) === ne.type) {
                              i(R, ne.sibling), T = u(ne, A.props), T.ref = pi(R, ne, A), T.return = R, R = T;
                              break e
                           }
                           i(R, ne);
                           break
                        } else t(R, ne);
                        ne = ne.sibling
                     }
                     A.type === oe ? (T = Xn(A.props.children, R.mode, U, A.key), T.return = R, R = T) : (U = is(A.type, A.key, A.props, null, R.mode, U), U.ref = pi(R, T, A), U.return = R, R = U)
                  }
                  return g(R);
               case J:
                  e: {
                     for (ne = A.key; T !== null;) {
                        if (T.key === ne)
                           if (T.tag === 4 && T.stateNode.containerInfo === A.containerInfo && T.stateNode.implementation === A.implementation) {
                              i(R, T.sibling), T = u(T, A.children || []), T.return = R, R = T;
                              break e
                           } else {
                              i(R, T);
                              break
                           }
                        else t(R, T);
                        T = T.sibling
                     }
                     T = Pl(A, R.mode, U),
                     T.return = R,
                     R = T
                  }
                  return g(R);
               case Se:
                  return ne = A._init, Le(R, T, ne(A._payload), U)
            }
            if ($r(A)) return Y(R, T, A, U);
            if (ee(A)) return Q(R, T, A, U);
            Lo(R, A)
         }
         return typeof A == "string" && A !== "" || typeof A == "number" ? (A = "" + A, T !== null && T.tag === 6 ? (i(R, T.sibling), T = u(T, A), T.return = R, R = T) : (i(R, T), T = El(A, R.mode, U), T.return = R, R = T), g(R)) : i(R, T)
      }
      return Le
   }
   var xr = Bd(!0),
      Ud = Bd(!1),
      Vo = vn(null),
      _o = null,
      wr = null,
      _a = null;

   function Ia() {
      _a = wr = _o = null
   }

   function Oa(e) {
      var t = Vo.current;
      Ce(Vo), e._currentValue = t
   }

   function Fa(e, t, i) {
      for (; e !== null;) {
         var s = e.alternate;
         if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === i) break;
         e = e.return
      }
   }

   function kr(e, t) {
      _o = e, _a = wr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (ct = !0), e.firstContext = null)
   }

   function St(e) {
      var t = e._currentValue;
      if (_a !== e)
         if (e = {
               context: e,
               memoizedValue: t,
               next: null
            }, wr === null) {
            if (_o === null) throw Error(o(308));
            wr = e, _o.dependencies = {
               lanes: 0,
               firstContext: e
            }
         } else wr = wr.next = e;
      return t
   }
   var Un = null;

   function za(e) {
      Un === null ? Un = [e] : Un.push(e)
   }

   function $d(e, t, i, s) {
      var u = t.interleaved;
      return u === null ? (i.next = i, za(t)) : (i.next = u.next, u.next = i), t.interleaved = i, qt(e, s)
   }

   function qt(e, t) {
      e.lanes |= t;
      var i = e.alternate;
      for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null;) e.childLanes |= t, i = e.alternate, i !== null && (i.childLanes |= t), i = e, e = e.return;
      return i.tag === 3 ? i.stateNode : null
   }
   var kn = !1;

   function Ba(e) {
      e.updateQueue = {
         baseState: e.memoizedState,
         firstBaseUpdate: null,
         lastBaseUpdate: null,
         shared: {
            pending: null,
            interleaved: null,
            lanes: 0
         },
         effects: null
      }
   }

   function Wd(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
         baseState: e.baseState,
         firstBaseUpdate: e.firstBaseUpdate,
         lastBaseUpdate: e.lastBaseUpdate,
         shared: e.shared,
         effects: e.effects
      })
   }

   function Jt(e, t) {
      return {
         eventTime: e,
         lane: t,
         tag: 0,
         payload: null,
         callback: null,
         next: null
      }
   }

   function Sn(e, t, i) {
      var s = e.updateQueue;
      if (s === null) return null;
      if (s = s.shared, (ge & 2) !== 0) {
         var u = s.pending;
         return u === null ? t.next = t : (t.next = u.next, u.next = t), s.pending = t, qt(e, i)
      }
      return u = s.interleaved, u === null ? (t.next = t, za(s)) : (t.next = u.next, u.next = t), s.interleaved = t, qt(e, i)
   }

   function Io(e, t, i) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
         var s = t.lanes;
         s &= e.pendingLanes, i |= s, t.lanes = i, ta(e, i)
      }
   }

   function Hd(e, t) {
      var i = e.updateQueue,
         s = e.alternate;
      if (s !== null && (s = s.updateQueue, i === s)) {
         var u = null,
            d = null;
         if (i = i.firstBaseUpdate, i !== null) {
            do {
               var g = {
                  eventTime: i.eventTime,
                  lane: i.lane,
                  tag: i.tag,
                  payload: i.payload,
                  callback: i.callback,
                  next: null
               };
               d === null ? u = d = g : d = d.next = g, i = i.next
            } while (i !== null);
            d === null ? u = d = t : d = d.next = t
         } else u = d = t;
         i = {
            baseState: s.baseState,
            firstBaseUpdate: u,
            lastBaseUpdate: d,
            shared: s.shared,
            effects: s.effects
         }, e.updateQueue = i;
         return
      }
      e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t
   }

   function Oo(e, t, i, s) {
      var u = e.updateQueue;
      kn = !1;
      var d = u.firstBaseUpdate,
         g = u.lastBaseUpdate,
         k = u.shared.pending;
      if (k !== null) {
         u.shared.pending = null;
         var S = k,
            D = S.next;
         S.next = null, g === null ? d = D : g.next = D, g = S;
         var F = e.alternate;
         F !== null && (F = F.updateQueue, k = F.lastBaseUpdate, k !== g && (k === null ? F.firstBaseUpdate = D : k.next = D, F.lastBaseUpdate = S))
      }
      if (d !== null) {
         var B = u.baseState;
         g = 0, F = D = S = null, k = d;
         do {
            var O = k.lane,
               K = k.eventTime;
            if ((s & O) === O) {
               F !== null && (F = F.next = {
                  eventTime: K,
                  lane: 0,
                  tag: k.tag,
                  payload: k.payload,
                  callback: k.callback,
                  next: null
               });
               e: {
                  var Y = e,
                     Q = k;
                  switch (O = t, K = i, Q.tag) {
                     case 1:
                        if (Y = Q.payload, typeof Y == "function") {
                           B = Y.call(K, B, O);
                           break e
                        }
                        B = Y;
                        break e;
                     case 3:
                        Y.flags = Y.flags & -65537 | 128;
                     case 0:
                        if (Y = Q.payload, O = typeof Y == "function" ? Y.call(K, B, O) : Y, O == null) break e;
                        B = H({}, B, O);
                        break e;
                     case 2:
                        kn = !0
                  }
               }
               k.callback !== null && k.lane !== 0 && (e.flags |= 64, O = u.effects, O === null ? u.effects = [k] : O.push(k))
            } else K = {
               eventTime: K,
               lane: O,
               tag: k.tag,
               payload: k.payload,
               callback: k.callback,
               next: null
            }, F === null ? (D = F = K, S = B) : F = F.next = K, g |= O;
            if (k = k.next, k === null) {
               if (k = u.shared.pending, k === null) break;
               O = k, k = O.next, O.next = null, u.lastBaseUpdate = O, u.shared.pending = null
            }
         } while (!0);
         if (F === null && (S = B), u.baseState = S, u.firstBaseUpdate = D, u.lastBaseUpdate = F, t = u.shared.interleaved, t !== null) {
            u = t;
            do g |= u.lane, u = u.next; while (u !== t)
         } else d === null && (u.shared.lanes = 0);
         Hn |= g, e.lanes = g, e.memoizedState = B
      }
   }

   function Kd(e, t, i) {
      if (e = t.effects, t.effects = null, e !== null)
         for (t = 0; t < e.length; t++) {
            var s = e[t],
               u = s.callback;
            if (u !== null) {
               if (s.callback = null, s = i, typeof u != "function") throw Error(o(191, u));
               u.call(s)
            }
         }
   }
   var mi = {},
      zt = vn(mi),
      gi = vn(mi),
      yi = vn(mi);

   function $n(e) {
      if (e === mi) throw Error(o(174));
      return e
   }

   function Ua(e, t) {
      switch (ke(yi, t), ke(gi, e), ke(zt, mi), e = t.nodeType, e) {
         case 9:
         case 11:
            t = (t = t.documentElement) ? t.namespaceURI : $s(null, "");
            break;
         default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = $s(t, e)
      }
      Ce(zt), ke(zt, t)
   }

   function Sr() {
      Ce(zt), Ce(gi), Ce(yi)
   }

   function Gd(e) {
      $n(yi.current);
      var t = $n(zt.current),
         i = $s(t, e.type);
      t !== i && (ke(gi, e), ke(zt, i))
   }

   function $a(e) {
      gi.current === e && (Ce(zt), Ce(gi))
   }
   var Ee = vn(0);

   function Fo(e) {
      for (var t = e; t !== null;) {
         if (t.tag === 13) {
            var i = t.memoizedState;
            if (i !== null && (i = i.dehydrated, i === null || i.data === "$?" || i.data === "$!")) return t
         } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if ((t.flags & 128) !== 0) return t
         } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
         }
         if (t === e) break;
         for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
         }
         t.sibling.return = t.return, t = t.sibling
      }
      return null
   }
   var Wa = [];

   function Ha() {
      for (var e = 0; e < Wa.length; e++) Wa[e]._workInProgressVersionPrimary = null;
      Wa.length = 0
   }
   var zo = W.ReactCurrentDispatcher,
      Ka = W.ReactCurrentBatchConfig,
      Wn = 0,
      Pe = null,
      Fe = null,
      Ge = null,
      Bo = !1,
      vi = !1,
      xi = 0,
      S0 = 0;

   function et() {
      throw Error(o(321))
   }

   function Ga(e, t) {
      if (t === null) return !1;
      for (var i = 0; i < t.length && i < e.length; i++)
         if (!At(e[i], t[i])) return !1;
      return !0
   }

   function Ya(e, t, i, s, u, d) {
      if (Wn = d, Pe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zo.current = e === null || e.memoizedState === null ? E0 : P0, e = i(s, u), vi) {
         d = 0;
         do {
            if (vi = !1, xi = 0, 25 <= d) throw Error(o(301));
            d += 1, Ge = Fe = null, t.updateQueue = null, zo.current = N0, e = i(s, u)
         } while (vi)
      }
      if (zo.current = Wo, t = Fe !== null && Fe.next !== null, Wn = 0, Ge = Fe = Pe = null, Bo = !1, t) throw Error(o(300));
      return e
   }

   function Xa() {
      var e = xi !== 0;
      return xi = 0, e
   }

   function Bt() {
      var e = {
         memoizedState: null,
         baseState: null,
         baseQueue: null,
         queue: null,
         next: null
      };
      return Ge === null ? Pe.memoizedState = Ge = e : Ge = Ge.next = e, Ge
   }

   function Tt() {
      if (Fe === null) {
         var e = Pe.alternate;
         e = e !== null ? e.memoizedState : null
      } else e = Fe.next;
      var t = Ge === null ? Pe.memoizedState : Ge.next;
      if (t !== null) Ge = t, Fe = e;
      else {
         if (e === null) throw Error(o(310));
         Fe = e, e = {
            memoizedState: Fe.memoizedState,
            baseState: Fe.baseState,
            baseQueue: Fe.baseQueue,
            queue: Fe.queue,
            next: null
         }, Ge === null ? Pe.memoizedState = Ge = e : Ge = Ge.next = e
      }
      return Ge
   }

   function wi(e, t) {
      return typeof t == "function" ? t(e) : t
   }

   function Za(e) {
      var t = Tt(),
         i = t.queue;
      if (i === null) throw Error(o(311));
      i.lastRenderedReducer = e;
      var s = Fe,
         u = s.baseQueue,
         d = i.pending;
      if (d !== null) {
         if (u !== null) {
            var g = u.next;
            u.next = d.next, d.next = g
         }
         s.baseQueue = u = d, i.pending = null
      }
      if (u !== null) {
         d = u.next, s = s.baseState;
         var k = g = null,
            S = null,
            D = d;
         do {
            var F = D.lane;
            if ((Wn & F) === F) S !== null && (S = S.next = {
               lane: 0,
               action: D.action,
               hasEagerState: D.hasEagerState,
               eagerState: D.eagerState,
               next: null
            }), s = D.hasEagerState ? D.eagerState : e(s, D.action);
            else {
               var B = {
                  lane: F,
                  action: D.action,
                  hasEagerState: D.hasEagerState,
                  eagerState: D.eagerState,
                  next: null
               };
               S === null ? (k = S = B, g = s) : S = S.next = B, Pe.lanes |= F, Hn |= F
            }
            D = D.next
         } while (D !== null && D !== d);
         S === null ? g = s : S.next = k, At(s, t.memoizedState) || (ct = !0), t.memoizedState = s, t.baseState = g, t.baseQueue = S, i.lastRenderedState = s
      }
      if (e = i.interleaved, e !== null) {
         u = e;
         do d = u.lane, Pe.lanes |= d, Hn |= d, u = u.next; while (u !== e)
      } else u === null && (i.lanes = 0);
      return [t.memoizedState, i.dispatch]
   }

   function Qa(e) {
      var t = Tt(),
         i = t.queue;
      if (i === null) throw Error(o(311));
      i.lastRenderedReducer = e;
      var s = i.dispatch,
         u = i.pending,
         d = t.memoizedState;
      if (u !== null) {
         i.pending = null;
         var g = u = u.next;
         do d = e(d, g.action), g = g.next; while (g !== u);
         At(d, t.memoizedState) || (ct = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), i.lastRenderedState = d
      }
      return [d, s]
   }

   function Yd() {}

   function Xd(e, t) {
      var i = Pe,
         s = Tt(),
         u = t(),
         d = !At(s.memoizedState, u);
      if (d && (s.memoizedState = u, ct = !0), s = s.queue, qa(qd.bind(null, i, s, e), [e]), s.getSnapshot !== t || d || Ge !== null && Ge.memoizedState.tag & 1) {
         if (i.flags |= 2048, ki(9, Qd.bind(null, i, s, u, t), void 0, null), Ye === null) throw Error(o(349));
         (Wn & 30) !== 0 || Zd(i, t, u)
      }
      return u
   }

   function Zd(e, t, i) {
      e.flags |= 16384, e = {
         getSnapshot: t,
         value: i
      }, t = Pe.updateQueue, t === null ? (t = {
         lastEffect: null,
         stores: null
      }, Pe.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e))
   }

   function Qd(e, t, i, s) {
      t.value = i, t.getSnapshot = s, Jd(t) && ef(e)
   }

   function qd(e, t, i) {
      return i(function () {
         Jd(t) && ef(e)
      })
   }

   function Jd(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
         var i = t();
         return !At(e, i)
      } catch {
         return !0
      }
   }

   function ef(e) {
      var t = qt(e, 1);
      t !== null && _t(t, e, 1, -1)
   }

   function tf(e) {
      var t = Bt();
      return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
         pending: null,
         interleaved: null,
         lanes: 0,
         dispatch: null,
         lastRenderedReducer: wi,
         lastRenderedState: e
      }, t.queue = e, e = e.dispatch = b0.bind(null, Pe, e), [t.memoizedState, e]
   }

   function ki(e, t, i, s) {
      return e = {
         tag: e,
         create: t,
         destroy: i,
         deps: s,
         next: null
      }, t = Pe.updateQueue, t === null ? (t = {
         lastEffect: null,
         stores: null
      }, Pe.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (s = i.next, i.next = e, e.next = s, t.lastEffect = e)), e
   }

   function nf() {
      return Tt().memoizedState
   }

   function Uo(e, t, i, s) {
      var u = Bt();
      Pe.flags |= e, u.memoizedState = ki(1 | t, i, void 0, s === void 0 ? null : s)
   }

   function $o(e, t, i, s) {
      var u = Tt();
      s = s === void 0 ? null : s;
      var d = void 0;
      if (Fe !== null) {
         var g = Fe.memoizedState;
         if (d = g.destroy, s !== null && Ga(s, g.deps)) {
            u.memoizedState = ki(t, i, d, s);
            return
         }
      }
      Pe.flags |= e, u.memoizedState = ki(1 | t, i, d, s)
   }

   function rf(e, t) {
      return Uo(8390656, 8, e, t)
   }

   function qa(e, t) {
      return $o(2048, 8, e, t)
   }

   function of (e, t) {
      return $o(4, 2, e, t)
   }

   function sf(e, t) {
      return $o(4, 4, e, t)
   }

   function af(e, t) {
      if (typeof t == "function") return e = e(), t(e),
         function () {
            t(null)
         };
      if (t != null) return e = e(), t.current = e,
         function () {
            t.current = null
         }
   }

   function lf(e, t, i) {
      return i = i != null ? i.concat([e]) : null, $o(4, 4, af.bind(null, t, e), i)
   }

   function Ja() {}

   function uf(e, t) {
      var i = Tt();
      t = t === void 0 ? null : t;
      var s = i.memoizedState;
      return s !== null && t !== null && Ga(t, s[1]) ? s[0] : (i.memoizedState = [e, t], e)
   }

   function cf(e, t) {
      var i = Tt();
      t = t === void 0 ? null : t;
      var s = i.memoizedState;
      return s !== null && t !== null && Ga(t, s[1]) ? s[0] : (e = e(), i.memoizedState = [e, t], e)
   }

   function df(e, t, i) {
      return (Wn & 21) === 0 ? (e.baseState && (e.baseState = !1, ct = !0), e.memoizedState = i) : (At(i, t) || (i = zc(), Pe.lanes |= i, Hn |= i, e.baseState = !0), t)
   }

   function T0(e, t) {
      var i = we;
      we = i !== 0 && 4 > i ? i : 4, e(!0);
      var s = Ka.transition;
      Ka.transition = {};
      try {
         e(!1), t()
      } finally {
         we = i, Ka.transition = s
      }
   }

   function ff() {
      return Tt().memoizedState
   }

   function C0(e, t, i) {
      var s = En(e);
      if (i = {
            lane: s,
            action: i,
            hasEagerState: !1,
            eagerState: null,
            next: null
         }, hf(e)) pf(t, i);
      else if (i = $d(e, t, i, s), i !== null) {
         var u = st();
         _t(i, e, s, u), mf(i, t, s)
      }
   }

   function b0(e, t, i) {
      var s = En(e),
         u = {
            lane: s,
            action: i,
            hasEagerState: !1,
            eagerState: null,
            next: null
         };
      if (hf(e)) pf(t, u);
      else {
         var d = e.alternate;
         if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
            var g = t.lastRenderedState,
               k = d(g, i);
            if (u.hasEagerState = !0, u.eagerState = k, At(k, g)) {
               var S = t.interleaved;
               S === null ? (u.next = u, za(t)) : (u.next = S.next, S.next = u), t.interleaved = u;
               return
            }
         } catch {} finally {}
         i = $d(e, t, u, s), i !== null && (u = st(), _t(i, e, s, u), mf(i, t, s))
      }
   }

   function hf(e) {
      var t = e.alternate;
      return e === Pe || t !== null && t === Pe
   }

   function pf(e, t) {
      vi = Bo = !0;
      var i = e.pending;
      i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t
   }

   function mf(e, t, i) {
      if ((i & 4194240) !== 0) {
         var s = t.lanes;
         s &= e.pendingLanes, i |= s, t.lanes = i, ta(e, i)
      }
   }
   var Wo = {
         readContext: St,
         useCallback: et,
         useContext: et,
         useEffect: et,
         useImperativeHandle: et,
         useInsertionEffect: et,
         useLayoutEffect: et,
         useMemo: et,
         useReducer: et,
         useRef: et,
         useState: et,
         useDebugValue: et,
         useDeferredValue: et,
         useTransition: et,
         useMutableSource: et,
         useSyncExternalStore: et,
         useId: et,
         unstable_isNewReconciler: !1
      },
      E0 = {
         readContext: St,
         useCallback: function (e, t) {
            return Bt().memoizedState = [e, t === void 0 ? null : t], e
         },
         useContext: St,
         useEffect: rf,
         useImperativeHandle: function (e, t, i) {
            return i = i != null ? i.concat([e]) : null, Uo(4194308, 4, af.bind(null, t, e), i)
         },
         useLayoutEffect: function (e, t) {
            return Uo(4194308, 4, e, t)
         },
         useInsertionEffect: function (e, t) {
            return Uo(4, 2, e, t)
         },
         useMemo: function (e, t) {
            var i = Bt();
            return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e
         },
         useReducer: function (e, t, i) {
            var s = Bt();
            return t = i !== void 0 ? i(t) : t, s.memoizedState = s.baseState = t, e = {
               pending: null,
               interleaved: null,
               lanes: 0,
               dispatch: null,
               lastRenderedReducer: e,
               lastRenderedState: t
            }, s.queue = e, e = e.dispatch = C0.bind(null, Pe, e), [s.memoizedState, e]
         },
         useRef: function (e) {
            var t = Bt();
            return e = {
               current: e
            }, t.memoizedState = e
         },
         useState: tf,
         useDebugValue: Ja,
         useDeferredValue: function (e) {
            return Bt().memoizedState = e
         },
         useTransition: function () {
            var e = tf(!1),
               t = e[0];
            return e = T0.bind(null, e[1]), Bt().memoizedState = e, [t, e]
         },
         useMutableSource: function () {},
         useSyncExternalStore: function (e, t, i) {
            var s = Pe,
               u = Bt();
            if (be) {
               if (i === void 0) throw Error(o(407));
               i = i()
            } else {
               if (i = t(), Ye === null) throw Error(o(349));
               (Wn & 30) !== 0 || Zd(s, t, i)
            }
            u.memoizedState = i;
            var d = {
               value: i,
               getSnapshot: t
            };
            return u.queue = d, rf(qd.bind(null, s, d, e), [e]), s.flags |= 2048, ki(9, Qd.bind(null, s, d, i, t), void 0, null), i
         },
         useId: function () {
            var e = Bt(),
               t = Ye.identifierPrefix;
            if (be) {
               var i = Qt,
                  s = Zt;
               i = (s & ~(1 << 32 - jt(s) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = xi++, 0 < i && (t += "H" + i.toString(32)), t += ":"
            } else i = S0++, t = ":" + t + "r" + i.toString(32) + ":";
            return e.memoizedState = t
         },
         unstable_isNewReconciler: !1
      },
      P0 = {
         readContext: St,
         useCallback: uf,
         useContext: St,
         useEffect: qa,
         useImperativeHandle: lf,
         useInsertionEffect: of ,
         useLayoutEffect: sf,
         useMemo: cf,
         useReducer: Za,
         useRef: nf,
         useState: function () {
            return Za(wi)
         },
         useDebugValue: Ja,
         useDeferredValue: function (e) {
            var t = Tt();
            return df(t, Fe.memoizedState, e)
         },
         useTransition: function () {
            var e = Za(wi)[0],
               t = Tt().memoizedState;
            return [e, t]
         },
         useMutableSource: Yd,
         useSyncExternalStore: Xd,
         useId: ff,
         unstable_isNewReconciler: !1
      },
      N0 = {
         readContext: St,
         useCallback: uf,
         useContext: St,
         useEffect: qa,
         useImperativeHandle: lf,
         useInsertionEffect: of ,
         useLayoutEffect: sf,
         useMemo: cf,
         useReducer: Qa,
         useRef: nf,
         useState: function () {
            return Qa(wi)
         },
         useDebugValue: Ja,
         useDeferredValue: function (e) {
            var t = Tt();
            return Fe === null ? t.memoizedState = e : df(t, Fe.memoizedState, e)
         },
         useTransition: function () {
            var e = Qa(wi)[0],
               t = Tt().memoizedState;
            return [e, t]
         },
         useMutableSource: Yd,
         useSyncExternalStore: Xd,
         useId: ff,
         unstable_isNewReconciler: !1
      };

   function Dt(e, t) {
      if (e && e.defaultProps) {
         t = H({}, t), e = e.defaultProps;
         for (var i in e) t[i] === void 0 && (t[i] = e[i]);
         return t
      }
      return t
   }

   function el(e, t, i, s) {
      t = e.memoizedState, i = i(s, t), i = i == null ? t : H({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i)
   }
   var Ho = {
      isMounted: function (e) {
         return (e = e._reactInternals) ? In(e) === e : !1
      },
      enqueueSetState: function (e, t, i) {
         e = e._reactInternals;
         var s = st(),
            u = En(e),
            d = Jt(s, u);
         d.payload = t, i != null && (d.callback = i), t = Sn(e, d, u), t !== null && (_t(t, e, u, s), Io(t, e, u))
      },
      enqueueReplaceState: function (e, t, i) {
         e = e._reactInternals;
         var s = st(),
            u = En(e),
            d = Jt(s, u);
         d.tag = 1, d.payload = t, i != null && (d.callback = i), t = Sn(e, d, u), t !== null && (_t(t, e, u, s), Io(t, e, u))
      },
      enqueueForceUpdate: function (e, t) {
         e = e._reactInternals;
         var i = st(),
            s = En(e),
            u = Jt(i, s);
         u.tag = 2, t != null && (u.callback = t), t = Sn(e, u, s), t !== null && (_t(t, e, s, i), Io(t, e, s))
      }
   };

   function gf(e, t, i, s, u, d, g) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, g) : t.prototype && t.prototype.isPureReactComponent ? !ai(i, s) || !ai(u, d) : !0
   }

   function yf(e, t, i) {
      var s = !1,
         u = xn,
         d = t.contextType;
      return typeof d == "object" && d !== null ? d = St(d) : (u = ut(t) ? Fn : Je.current, s = t.contextTypes, d = (s = s != null) ? mr(e, u) : xn), t = new t(i, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ho, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = d), t
   }

   function vf(e, t, i, s) {
      e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, s), t.state !== e && Ho.enqueueReplaceState(t, t.state, null)
   }

   function tl(e, t, i, s) {
      var u = e.stateNode;
      u.props = i, u.state = e.memoizedState, u.refs = {}, Ba(e);
      var d = t.contextType;
      typeof d == "object" && d !== null ? u.context = St(d) : (d = ut(t) ? Fn : Je.current, u.context = mr(e, d)), u.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (el(e, t, d, i), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && Ho.enqueueReplaceState(u, u.state, null), Oo(e, i, u, s), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308)
   }

   function Tr(e, t) {
      try {
         var i = "",
            s = t;
         do i += he(s), s = s.return; while (s);
         var u = i
      } catch (d) {
         u = `
Error generating stack: ` + d.message + `
` + d.stack
      }
      return {
         value: e,
         source: t,
         stack: u,
         digest: null
      }
   }

   function nl(e, t, i) {
      return {
         value: e,
         source: null,
         stack: i ?? null,
         digest: t ?? null
      }
   }

   function rl(e, t) {
      try {
         console.error(t.value)
      } catch (i) {
         setTimeout(function () {
            throw i
         })
      }
   }
   var R0 = typeof WeakMap == "function" ? WeakMap : Map;

   function xf(e, t, i) {
      i = Jt(-1, i), i.tag = 3, i.payload = {
         element: null
      };
      var s = t.value;
      return i.callback = function () {
         qo || (qo = !0, vl = s), rl(e, t)
      }, i
   }

   function wf(e, t, i) {
      i = Jt(-1, i), i.tag = 3;
      var s = e.type.getDerivedStateFromError;
      if (typeof s == "function") {
         var u = t.value;
         i.payload = function () {
            return s(u)
         }, i.callback = function () {
            rl(e, t)
         }
      }
      var d = e.stateNode;
      return d !== null && typeof d.componentDidCatch == "function" && (i.callback = function () {
         rl(e, t), typeof s != "function" && (Cn === null ? Cn = new Set([this]) : Cn.add(this));
         var g = t.stack;
         this.componentDidCatch(t.value, {
            componentStack: g !== null ? g : ""
         })
      }), i
   }

   function kf(e, t, i) {
      var s = e.pingCache;
      if (s === null) {
         s = e.pingCache = new R0;
         var u = new Set;
         s.set(t, u)
      } else u = s.get(t), u === void 0 && (u = new Set, s.set(t, u));
      u.has(i) || (u.add(i), e = $0.bind(null, e, t, i), t.then(e, e))
   }

   function Sf(e) {
      do {
         var t;
         if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
         e = e.return
      } while (e !== null);
      return null
   }

   function Tf(e, t, i, s, u) {
      return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = Jt(-1, 1), t.tag = 2, Sn(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e)
   }
   var j0 = W.ReactCurrentOwner,
      ct = !1;

   function ot(e, t, i, s) {
      t.child = e === null ? Ud(t, null, i, s) : xr(t, e.child, i, s)
   }

   function Cf(e, t, i, s, u) {
      i = i.render;
      var d = t.ref;
      return kr(t, u), s = Ya(e, t, i, s, d, u), i = Xa(), e !== null && !ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, en(e, t, u)) : (be && i && Aa(t), t.flags |= 1, ot(e, t, s, u), t.child)
   }

   function bf(e, t, i, s, u) {
      if (e === null) {
         var d = i.type;
         return typeof d == "function" && !bl(d) && d.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = d, Ef(e, t, d, s, u)) : (e = is(i.type, null, s, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e)
      }
      if (d = e.child, (e.lanes & u) === 0) {
         var g = d.memoizedProps;
         if (i = i.compare, i = i !== null ? i : ai, i(g, s) && e.ref === t.ref) return en(e, t, u)
      }
      return t.flags |= 1, e = Nn(d, s), e.ref = t.ref, e.return = t, t.child = e
   }

   function Ef(e, t, i, s, u) {
      if (e !== null) {
         var d = e.memoizedProps;
         if (ai(d, s) && e.ref === t.ref)
            if (ct = !1, t.pendingProps = s = d, (e.lanes & u) !== 0)(e.flags & 131072) !== 0 && (ct = !0);
            else return t.lanes = e.lanes, en(e, t, u)
      }
      return il(e, t, i, s, u)
   }

   function Pf(e, t, i) {
      var s = t.pendingProps,
         u = s.children,
         d = e !== null ? e.memoizedState : null;
      if (s.mode === "hidden")
         if ((t.mode & 1) === 0) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
         }, ke(br, vt), vt |= i;
         else {
            if ((i & 1073741824) === 0) return e = d !== null ? d.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
               baseLanes: e,
               cachePool: null,
               transitions: null
            }, t.updateQueue = null, ke(br, vt), vt |= e, null;
            t.memoizedState = {
               baseLanes: 0,
               cachePool: null,
               transitions: null
            }, s = d !== null ? d.baseLanes : i, ke(br, vt), vt |= s
         }
      else d !== null ? (s = d.baseLanes | i, t.memoizedState = null) : s = i, ke(br, vt), vt |= s;
      return ot(e, t, u, i), t.child
   }

   function Nf(e, t) {
      var i = t.ref;
      (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152)
   }

   function il(e, t, i, s, u) {
      var d = ut(i) ? Fn : Je.current;
      return d = mr(t, d), kr(t, u), i = Ya(e, t, i, s, d, u), s = Xa(), e !== null && !ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, en(e, t, u)) : (be && s && Aa(t), t.flags |= 1, ot(e, t, i, u), t.child)
   }

   function Rf(e, t, i, s, u) {
      if (ut(i)) {
         var d = !0;
         Ro(t)
      } else d = !1;
      if (kr(t, u), t.stateNode === null) Go(e, t), yf(t, i, s), tl(t, i, s, u), s = !0;
      else if (e === null) {
         var g = t.stateNode,
            k = t.memoizedProps;
         g.props = k;
         var S = g.context,
            D = i.contextType;
         typeof D == "object" && D !== null ? D = St(D) : (D = ut(i) ? Fn : Je.current, D = mr(t, D));
         var F = i.getDerivedStateFromProps,
            B = typeof F == "function" || typeof g.getSnapshotBeforeUpdate == "function";
         B || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (k !== s || S !== D) && vf(t, g, s, D), kn = !1;
         var O = t.memoizedState;
         g.state = O, Oo(t, s, g, u), S = t.memoizedState, k !== s || O !== S || lt.current || kn ? (typeof F == "function" && (el(t, i, F, s), S = t.memoizedState), (k = kn || gf(t, i, k, s, O, S, D)) ? (B || typeof g.UNSAFE_componentWillMount != "function" && typeof g.componentWillMount != "function" || (typeof g.componentWillMount == "function" && g.componentWillMount(), typeof g.UNSAFE_componentWillMount == "function" && g.UNSAFE_componentWillMount()), typeof g.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof g.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = S), g.props = s, g.state = S, g.context = D, s = k) : (typeof g.componentDidMount == "function" && (t.flags |= 4194308), s = !1)
      } else {
         g = t.stateNode, Wd(e, t), k = t.memoizedProps, D = t.type === t.elementType ? k : Dt(t.type, k), g.props = D, B = t.pendingProps, O = g.context, S = i.contextType, typeof S == "object" && S !== null ? S = St(S) : (S = ut(i) ? Fn : Je.current, S = mr(t, S));
         var K = i.getDerivedStateFromProps;
         (F = typeof K == "function" || typeof g.getSnapshotBeforeUpdate == "function") || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (k !== B || O !== S) && vf(t, g, s, S), kn = !1, O = t.memoizedState, g.state = O, Oo(t, s, g, u);
         var Y = t.memoizedState;
         k !== B || O !== Y || lt.current || kn ? (typeof K == "function" && (el(t, i, K, s), Y = t.memoizedState), (D = kn || gf(t, i, D, s, O, Y, S) || !1) ? (F || typeof g.UNSAFE_componentWillUpdate != "function" && typeof g.componentWillUpdate != "function" || (typeof g.componentWillUpdate == "function" && g.componentWillUpdate(s, Y, S), typeof g.UNSAFE_componentWillUpdate == "function" && g.UNSAFE_componentWillUpdate(s, Y, S)), typeof g.componentDidUpdate == "function" && (t.flags |= 4), typeof g.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof g.componentDidUpdate != "function" || k === e.memoizedProps && O === e.memoizedState || (t.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && O === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Y), g.props = s, g.state = Y, g.context = S, s = D) : (typeof g.componentDidUpdate != "function" || k === e.memoizedProps && O === e.memoizedState || (t.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && O === e.memoizedState || (t.flags |= 1024), s = !1)
      }
      return ol(e, t, i, s, d, u)
   }

   function ol(e, t, i, s, u, d) {
      Nf(e, t);
      var g = (t.flags & 128) !== 0;
      if (!s && !g) return u && Dd(t, i, !1), en(e, t, d);
      s = t.stateNode, j0.current = t;
      var k = g && typeof i.getDerivedStateFromError != "function" ? null : s.render();
      return t.flags |= 1, e !== null && g ? (t.child = xr(t, e.child, null, d), t.child = xr(t, null, k, d)) : ot(e, t, k, d), t.memoizedState = s.state, u && Dd(t, i, !0), t.child
   }

   function jf(e) {
      var t = e.stateNode;
      t.pendingContext ? Ad(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ad(e, t.context, !1), Ua(e, t.containerInfo)
   }

   function Af(e, t, i, s, u) {
      return vr(), Va(u), t.flags |= 256, ot(e, t, i, s), t.child
   }
   var sl = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0
   };

   function al(e) {
      return {
         baseLanes: e,
         cachePool: null,
         transitions: null
      }
   }

   function Mf(e, t, i) {
      var s = t.pendingProps,
         u = Ee.current,
         d = !1,
         g = (t.flags & 128) !== 0,
         k;
      if ((k = g) || (k = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), k ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), ke(Ee, u & 1), e === null) return La(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (g = s.children, e = s.fallback, d ? (s = t.mode, d = t.child, g = {
         mode: "hidden",
         children: g
      }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = g) : d = os(g, s, 0, null), e = Xn(e, s, i, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = al(i), t.memoizedState = sl, e) : ll(t, g));
      if (u = e.memoizedState, u !== null && (k = u.dehydrated, k !== null)) return A0(e, t, g, s, k, u, i);
      if (d) {
         d = s.fallback, g = t.mode, u = e.child, k = u.sibling;
         var S = {
            mode: "hidden",
            children: s.children
         };
         return (g & 1) === 0 && t.child !== u ? (s = t.child, s.childLanes = 0, s.pendingProps = S, t.deletions = null) : (s = Nn(u, S), s.subtreeFlags = u.subtreeFlags & 14680064), k !== null ? d = Nn(k, d) : (d = Xn(d, g, i, null), d.flags |= 2), d.return = t, s.return = t, s.sibling = d, t.child = s, s = d, d = t.child, g = e.child.memoizedState, g = g === null ? al(i) : {
            baseLanes: g.baseLanes | i,
            cachePool: null,
            transitions: g.transitions
         }, d.memoizedState = g, d.childLanes = e.childLanes & ~i, t.memoizedState = sl, s
      }
      return d = e.child, e = d.sibling, s = Nn(d, {
         mode: "visible",
         children: s.children
      }), (t.mode & 1) === 0 && (s.lanes = i), s.return = t, s.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = s, t.memoizedState = null, s
   }

   function ll(e, t) {
      return t = os({
         mode: "visible",
         children: t
      }, e.mode, 0, null), t.return = e, e.child = t
   }

   function Ko(e, t, i, s) {
      return s !== null && Va(s), xr(t, e.child, null, i), e = ll(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
   }

   function A0(e, t, i, s, u, d, g) {
      if (i) return t.flags & 256 ? (t.flags &= -257, s = nl(Error(o(422))), Ko(e, t, g, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = s.fallback, u = t.mode, s = os({
         mode: "visible",
         children: s.children
      }, u, 0, null), d = Xn(d, u, g, null), d.flags |= 2, s.return = t, d.return = t, s.sibling = d, t.child = s, (t.mode & 1) !== 0 && xr(t, e.child, null, g), t.child.memoizedState = al(g), t.memoizedState = sl, d);
      if ((t.mode & 1) === 0) return Ko(e, t, g, null);
      if (u.data === "$!") {
         if (s = u.nextSibling && u.nextSibling.dataset, s) var k = s.dgst;
         return s = k, d = Error(o(419)), s = nl(d, s, void 0), Ko(e, t, g, s)
      }
      if (k = (g & e.childLanes) !== 0, ct || k) {
         if (s = Ye, s !== null) {
            switch (g & -g) {
               case 4:
                  u = 2;
                  break;
               case 16:
                  u = 8;
                  break;
               case 64:
               case 128:
               case 256:
               case 512:
               case 1024:
               case 2048:
               case 4096:
               case 8192:
               case 16384:
               case 32768:
               case 65536:
               case 131072:
               case 262144:
               case 524288:
               case 1048576:
               case 2097152:
               case 4194304:
               case 8388608:
               case 16777216:
               case 33554432:
               case 67108864:
                  u = 32;
                  break;
               case 536870912:
                  u = 268435456;
                  break;
               default:
                  u = 0
            }
            u = (u & (s.suspendedLanes | g)) !== 0 ? 0 : u, u !== 0 && u !== d.retryLane && (d.retryLane = u, qt(e, u), _t(s, e, u, -1))
         }
         return Cl(), s = nl(Error(o(421))), Ko(e, t, g, s)
      }
      return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = W0.bind(null, e), u._reactRetry = t, null) : (e = d.treeContext, yt = yn(u.nextSibling), gt = t, be = !0, Mt = null, e !== null && (wt[kt++] = Zt, wt[kt++] = Qt, wt[kt++] = zn, Zt = e.id, Qt = e.overflow, zn = t), t = ll(t, s.children), t.flags |= 4096, t)
   }

   function Df(e, t, i) {
      e.lanes |= t;
      var s = e.alternate;
      s !== null && (s.lanes |= t), Fa(e.return, t, i)
   }

   function ul(e, t, i, s, u) {
      var d = e.memoizedState;
      d === null ? e.memoizedState = {
         isBackwards: t,
         rendering: null,
         renderingStartTime: 0,
         last: s,
         tail: i,
         tailMode: u
      } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = i, d.tailMode = u)
   }

   function Lf(e, t, i) {
      var s = t.pendingProps,
         u = s.revealOrder,
         d = s.tail;
      if (ot(e, t, s.children, i), s = Ee.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
      else {
         if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && Df(e, i, t);
            else if (e.tag === 19) Df(e, i, t);
            else if (e.child !== null) {
               e.child.return = e, e = e.child;
               continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
               if (e.return === null || e.return === t) break e;
               e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
         }
         s &= 1
      }
      if (ke(Ee, s), (t.mode & 1) === 0) t.memoizedState = null;
      else switch (u) {
         case "forwards":
            for (i = t.child, u = null; i !== null;) e = i.alternate, e !== null && Fo(e) === null && (u = i), i = i.sibling;
            i = u, i === null ? (u = t.child, t.child = null) : (u = i.sibling, i.sibling = null), ul(t, !1, u, i, d);
            break;
         case "backwards":
            for (i = null, u = t.child, t.child = null; u !== null;) {
               if (e = u.alternate, e !== null && Fo(e) === null) {
                  t.child = u;
                  break
               }
               e = u.sibling, u.sibling = i, i = u, u = e
            }
            ul(t, !0, i, null, d);
            break;
         case "together":
            ul(t, !1, null, null, void 0);
            break;
         default:
            t.memoizedState = null
      }
      return t.child
   }

   function Go(e, t) {
      (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
   }

   function en(e, t, i) {
      if (e !== null && (t.dependencies = e.dependencies), Hn |= t.lanes, (i & t.childLanes) === 0) return null;
      if (e !== null && t.child !== e.child) throw Error(o(153));
      if (t.child !== null) {
         for (e = t.child, i = Nn(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null;) e = e.sibling, i = i.sibling = Nn(e, e.pendingProps), i.return = t;
         i.sibling = null
      }
      return t.child
   }

   function M0(e, t, i) {
      switch (t.tag) {
         case 3:
            jf(t), vr();
            break;
         case 5:
            Gd(t);
            break;
         case 1:
            ut(t.type) && Ro(t);
            break;
         case 4:
            Ua(t, t.stateNode.containerInfo);
            break;
         case 10:
            var s = t.type._context,
               u = t.memoizedProps.value;
            ke(Vo, s._currentValue), s._currentValue = u;
            break;
         case 13:
            if (s = t.memoizedState, s !== null) return s.dehydrated !== null ? (ke(Ee, Ee.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? Mf(e, t, i) : (ke(Ee, Ee.current & 1), e = en(e, t, i), e !== null ? e.sibling : null);
            ke(Ee, Ee.current & 1);
            break;
         case 19:
            if (s = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
               if (s) return Lf(e, t, i);
               t.flags |= 128
            }
            if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ke(Ee, Ee.current), s) break;
            return null;
         case 22:
         case 23:
            return t.lanes = 0, Pf(e, t, i)
      }
      return en(e, t, i)
   }
   var Vf, cl, _f, If;
   Vf = function (e, t) {
      for (var i = t.child; i !== null;) {
         if (i.tag === 5 || i.tag === 6) e.appendChild(i.stateNode);
         else if (i.tag !== 4 && i.child !== null) {
            i.child.return = i, i = i.child;
            continue
         }
         if (i === t) break;
         for (; i.sibling === null;) {
            if (i.return === null || i.return === t) return;
            i = i.return
         }
         i.sibling.return = i.return, i = i.sibling
      }
   }, cl = function () {}, _f = function (e, t, i, s) {
      var u = e.memoizedProps;
      if (u !== s) {
         e = t.stateNode, $n(zt.current);
         var d = null;
         switch (i) {
            case "input":
               u = Fs(e, u), s = Fs(e, s), d = [];
               break;
            case "select":
               u = H({}, u, {
                  value: void 0
               }), s = H({}, s, {
                  value: void 0
               }), d = [];
               break;
            case "textarea":
               u = Us(e, u), s = Us(e, s), d = [];
               break;
            default:
               typeof u.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Eo)
         }
         Ws(i, s);
         var g;
         i = null;
         for (D in u)
            if (!s.hasOwnProperty(D) && u.hasOwnProperty(D) && u[D] != null)
               if (D === "style") {
                  var k = u[D];
                  for (g in k) k.hasOwnProperty(g) && (i || (i = {}), i[g] = "")
               } else D !== "dangerouslySetInnerHTML" && D !== "children" && D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && D !== "autoFocus" && (l.hasOwnProperty(D) ? d || (d = []) : (d = d || []).push(D, null));
         for (D in s) {
            var S = s[D];
            if (k = u != null ? u[D] : void 0, s.hasOwnProperty(D) && S !== k && (S != null || k != null))
               if (D === "style")
                  if (k) {
                     for (g in k) !k.hasOwnProperty(g) || S && S.hasOwnProperty(g) || (i || (i = {}), i[g] = "");
                     for (g in S) S.hasOwnProperty(g) && k[g] !== S[g] && (i || (i = {}), i[g] = S[g])
                  } else i || (d || (d = []), d.push(D, i)), i = S;
            else D === "dangerouslySetInnerHTML" ? (S = S ? S.__html : void 0, k = k ? k.__html : void 0, S != null && k !== S && (d = d || []).push(D, S)) : D === "children" ? typeof S != "string" && typeof S != "number" || (d = d || []).push(D, "" + S) : D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && (l.hasOwnProperty(D) ? (S != null && D === "onScroll" && Te("scroll", e), d || k === S || (d = [])) : (d = d || []).push(D, S))
         }
         i && (d = d || []).push("style", i);
         var D = d;
         (t.updateQueue = D) && (t.flags |= 4)
      }
   }, If = function (e, t, i, s) {
      i !== s && (t.flags |= 4)
   };

   function Si(e, t) {
      if (!be) switch (e.tailMode) {
         case "hidden":
            t = e.tail;
            for (var i = null; t !== null;) t.alternate !== null && (i = t), t = t.sibling;
            i === null ? e.tail = null : i.sibling = null;
            break;
         case "collapsed":
            i = e.tail;
            for (var s = null; i !== null;) i.alternate !== null && (s = i), i = i.sibling;
            s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null
      }
   }

   function tt(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
         i = 0,
         s = 0;
      if (t)
         for (var u = e.child; u !== null;) i |= u.lanes | u.childLanes, s |= u.subtreeFlags & 14680064, s |= u.flags & 14680064, u.return = e, u = u.sibling;
      else
         for (u = e.child; u !== null;) i |= u.lanes | u.childLanes, s |= u.subtreeFlags, s |= u.flags, u.return = e, u = u.sibling;
      return e.subtreeFlags |= s, e.childLanes = i, t
   }

   function D0(e, t, i) {
      var s = t.pendingProps;
      switch (Ma(t), t.tag) {
         case 2:
         case 16:
         case 15:
         case 0:
         case 11:
         case 7:
         case 8:
         case 12:
         case 9:
         case 14:
            return tt(t), null;
         case 1:
            return ut(t.type) && No(), tt(t), null;
         case 3:
            return s = t.stateNode, Sr(), Ce(lt), Ce(Je), Ha(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Do(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Mt !== null && (kl(Mt), Mt = null))), cl(e, t), tt(t), null;
         case 5:
            $a(t);
            var u = $n(yi.current);
            if (i = t.type, e !== null && t.stateNode != null) _f(e, t, i, s, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
               if (!s) {
                  if (t.stateNode === null) throw Error(o(166));
                  return tt(t), null
               }
               if (e = $n(zt.current), Do(t)) {
                  s = t.stateNode, i = t.type;
                  var d = t.memoizedProps;
                  switch (s[Ft] = t, s[fi] = d, e = (t.mode & 1) !== 0, i) {
                     case "dialog":
                        Te("cancel", s), Te("close", s);
                        break;
                     case "iframe":
                     case "object":
                     case "embed":
                        Te("load", s);
                        break;
                     case "video":
                     case "audio":
                        for (u = 0; u < ui.length; u++) Te(ui[u], s);
                        break;
                     case "source":
                        Te("error", s);
                        break;
                     case "img":
                     case "image":
                     case "link":
                        Te("error", s), Te("load", s);
                        break;
                     case "details":
                        Te("toggle", s);
                        break;
                     case "input":
                        gc(s, d), Te("invalid", s);
                        break;
                     case "select":
                        s._wrapperState = {
                           wasMultiple: !!d.multiple
                        }, Te("invalid", s);
                        break;
                     case "textarea":
                        xc(s, d), Te("invalid", s)
                  }
                  Ws(i, d), u = null;
                  for (var g in d)
                     if (d.hasOwnProperty(g)) {
                        var k = d[g];
                        g === "children" ? typeof k == "string" ? s.textContent !== k && (d.suppressHydrationWarning !== !0 && bo(s.textContent, k, e), u = ["children", k]) : typeof k == "number" && s.textContent !== "" + k && (d.suppressHydrationWarning !== !0 && bo(s.textContent, k, e), u = ["children", "" + k]) : l.hasOwnProperty(g) && k != null && g === "onScroll" && Te("scroll", s)
                     } switch (i) {
                     case "input":
                        cn(s), vc(s, d, !0);
                        break;
                     case "textarea":
                        cn(s), kc(s);
                        break;
                     case "select":
                     case "option":
                        break;
                     default:
                        typeof d.onClick == "function" && (s.onclick = Eo)
                  }
                  s = u, t.updateQueue = s, s !== null && (t.flags |= 4)
               } else {
                  g = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Sc(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = g.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = g.createElement(i, {
                     is: s.is
                  }) : (e = g.createElement(i), i === "select" && (g = e, s.multiple ? g.multiple = !0 : s.size && (g.size = s.size))) : e = g.createElementNS(e, i), e[Ft] = t, e[fi] = s, Vf(e, t, !1, !1), t.stateNode = e;
                  e: {
                     switch (g = Hs(i, s), i) {
                        case "dialog":
                           Te("cancel", e), Te("close", e), u = s;
                           break;
                        case "iframe":
                        case "object":
                        case "embed":
                           Te("load", e), u = s;
                           break;
                        case "video":
                        case "audio":
                           for (u = 0; u < ui.length; u++) Te(ui[u], e);
                           u = s;
                           break;
                        case "source":
                           Te("error", e), u = s;
                           break;
                        case "img":
                        case "image":
                        case "link":
                           Te("error", e), Te("load", e), u = s;
                           break;
                        case "details":
                           Te("toggle", e), u = s;
                           break;
                        case "input":
                           gc(e, s), u = Fs(e, s), Te("invalid", e);
                           break;
                        case "option":
                           u = s;
                           break;
                        case "select":
                           e._wrapperState = {
                              wasMultiple: !!s.multiple
                           }, u = H({}, s, {
                              value: void 0
                           }), Te("invalid", e);
                           break;
                        case "textarea":
                           xc(e, s), u = Us(e, s), Te("invalid", e);
                           break;
                        default:
                           u = s
                     }
                     Ws(i, u),
                     k = u;
                     for (d in k)
                        if (k.hasOwnProperty(d)) {
                           var S = k[d];
                           d === "style" ? bc(e, S) : d === "dangerouslySetInnerHTML" ? (S = S ? S.__html : void 0, S != null && Tc(e, S)) : d === "children" ? typeof S == "string" ? (i !== "textarea" || S !== "") && Wr(e, S) : typeof S == "number" && Wr(e, "" + S) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (l.hasOwnProperty(d) ? S != null && d === "onScroll" && Te("scroll", e) : S != null && _(e, d, S, g))
                        } switch (i) {
                        case "input":
                           cn(e), vc(e, s, !1);
                           break;
                        case "textarea":
                           cn(e), kc(e);
                           break;
                        case "option":
                           s.value != null && e.setAttribute("value", "" + ye(s.value));
                           break;
                        case "select":
                           e.multiple = !!s.multiple, d = s.value, d != null ? rr(e, !!s.multiple, d, !1) : s.defaultValue != null && rr(e, !!s.multiple, s.defaultValue, !0);
                           break;
                        default:
                           typeof u.onClick == "function" && (e.onclick = Eo)
                     }
                     switch (i) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                           s = !!s.autoFocus;
                           break e;
                        case "img":
                           s = !0;
                           break e;
                        default:
                           s = !1
                     }
                  }
                  s && (t.flags |= 4)
               }
               t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return tt(t), null;
         case 6:
            if (e && t.stateNode != null) If(e, t, e.memoizedProps, s);
            else {
               if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
               if (i = $n(yi.current), $n(zt.current), Do(t)) {
                  if (s = t.stateNode, i = t.memoizedProps, s[Ft] = t, (d = s.nodeValue !== i) && (e = gt, e !== null)) switch (e.tag) {
                     case 3:
                        bo(s.nodeValue, i, (e.mode & 1) !== 0);
                        break;
                     case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && bo(s.nodeValue, i, (e.mode & 1) !== 0)
                  }
                  d && (t.flags |= 4)
               } else s = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(s), s[Ft] = t, t.stateNode = s
            }
            return tt(t), null;
         case 13:
            if (Ce(Ee), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
               if (be && yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Fd(), vr(), t.flags |= 98560, d = !1;
               else if (d = Do(t), s !== null && s.dehydrated !== null) {
                  if (e === null) {
                     if (!d) throw Error(o(318));
                     if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
                     d[Ft] = t
                  } else vr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                  tt(t), d = !1
               } else Mt !== null && (kl(Mt), Mt = null), d = !0;
               if (!d) return t.flags & 65536 ? t : null
            }
            return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ee.current & 1) !== 0 ? ze === 0 && (ze = 3) : Cl())), t.updateQueue !== null && (t.flags |= 4), tt(t), null);
         case 4:
            return Sr(), cl(e, t), e === null && ci(t.stateNode.containerInfo), tt(t), null;
         case 10:
            return Oa(t.type._context), tt(t), null;
         case 17:
            return ut(t.type) && No(), tt(t), null;
         case 19:
            if (Ce(Ee), d = t.memoizedState, d === null) return tt(t), null;
            if (s = (t.flags & 128) !== 0, g = d.rendering, g === null)
               if (s) Si(d, !1);
               else {
                  if (ze !== 0 || e !== null && (e.flags & 128) !== 0)
                     for (e = t.child; e !== null;) {
                        if (g = Fo(e), g !== null) {
                           for (t.flags |= 128, Si(d, !1), s = g.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = i, i = t.child; i !== null;) d = i, e = s, d.flags &= 14680066, g = d.alternate, g === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = g.childLanes, d.lanes = g.lanes, d.child = g.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = g.memoizedProps, d.memoizedState = g.memoizedState, d.updateQueue = g.updateQueue, d.type = g.type, e = g.dependencies, d.dependencies = e === null ? null : {
                              lanes: e.lanes,
                              firstContext: e.firstContext
                           }), i = i.sibling;
                           return ke(Ee, Ee.current & 1 | 2), t.child
                        }
                        e = e.sibling
                     }
                  d.tail !== null && De() > Er && (t.flags |= 128, s = !0, Si(d, !1), t.lanes = 4194304)
               }
            else {
               if (!s)
                  if (e = Fo(g), e !== null) {
                     if (t.flags |= 128, s = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), Si(d, !0), d.tail === null && d.tailMode === "hidden" && !g.alternate && !be) return tt(t), null
                  } else 2 * De() - d.renderingStartTime > Er && i !== 1073741824 && (t.flags |= 128, s = !0, Si(d, !1), t.lanes = 4194304);
               d.isBackwards ? (g.sibling = t.child, t.child = g) : (i = d.last, i !== null ? i.sibling = g : t.child = g, d.last = g)
            }
            return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = De(), t.sibling = null, i = Ee.current, ke(Ee, s ? i & 1 | 2 : i & 1), t) : (tt(t), null);
         case 22:
         case 23:
            return Tl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (vt & 1073741824) !== 0 && (tt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : tt(t), null;
         case 24:
            return null;
         case 25:
            return null
      }
      throw Error(o(156, t.tag))
   }

   function L0(e, t) {
      switch (Ma(t), t.tag) {
         case 1:
            return ut(t.type) && No(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
         case 3:
            return Sr(), Ce(lt), Ce(Je), Ha(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
         case 5:
            return $a(t), null;
         case 13:
            if (Ce(Ee), e = t.memoizedState, e !== null && e.dehydrated !== null) {
               if (t.alternate === null) throw Error(o(340));
               vr()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
         case 19:
            return Ce(Ee), null;
         case 4:
            return Sr(), null;
         case 10:
            return Oa(t.type._context), null;
         case 22:
         case 23:
            return Tl(), null;
         case 24:
            return null;
         default:
            return null
      }
   }
   var Yo = !1,
      nt = !1,
      V0 = typeof WeakSet == "function" ? WeakSet : Set,
      G = null;

   function Cr(e, t) {
      var i = e.ref;
      if (i !== null)
         if (typeof i == "function") try {
            i(null)
         } catch (s) {
            Ae(e, t, s)
         } else i.current = null
   }

   function dl(e, t, i) {
      try {
         i()
      } catch (s) {
         Ae(e, t, s)
      }
   }
   var Of = !1;

   function _0(e, t) {
      if (Ta = po, e = md(), ma(e)) {
         if ("selectionStart" in e) var i = {
            start: e.selectionStart,
            end: e.selectionEnd
         };
         else e: {
            i = (i = e.ownerDocument) && i.defaultView || window;
            var s = i.getSelection && i.getSelection();
            if (s && s.rangeCount !== 0) {
               i = s.anchorNode;
               var u = s.anchorOffset,
                  d = s.focusNode;
               s = s.focusOffset;
               try {
                  i.nodeType, d.nodeType
               } catch {
                  i = null;
                  break e
               }
               var g = 0,
                  k = -1,
                  S = -1,
                  D = 0,
                  F = 0,
                  B = e,
                  O = null;
               t: for (;;) {
                  for (var K; B !== i || u !== 0 && B.nodeType !== 3 || (k = g + u), B !== d || s !== 0 && B.nodeType !== 3 || (S = g + s), B.nodeType === 3 && (g += B.nodeValue.length), (K = B.firstChild) !== null;) O = B, B = K;
                  for (;;) {
                     if (B === e) break t;
                     if (O === i && ++D === u && (k = g), O === d && ++F === s && (S = g), (K = B.nextSibling) !== null) break;
                     B = O, O = B.parentNode
                  }
                  B = K
               }
               i = k === -1 || S === -1 ? null : {
                  start: k,
                  end: S
               }
            } else i = null
         }
         i = i || {
            start: 0,
            end: 0
         }
      } else i = null;
      for (Ca = {
            focusedElem: e,
            selectionRange: i
         }, po = !1, G = t; G !== null;)
         if (t = G, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, G = e;
         else
            for (; G !== null;) {
               t = G;
               try {
                  var Y = t.alternate;
                  if ((t.flags & 1024) !== 0) switch (t.tag) {
                     case 0:
                     case 11:
                     case 15:
                        break;
                     case 1:
                        if (Y !== null) {
                           var Q = Y.memoizedProps,
                              Le = Y.memoizedState,
                              R = t.stateNode,
                              T = R.getSnapshotBeforeUpdate(t.elementType === t.type ? Q : Dt(t.type, Q), Le);
                           R.__reactInternalSnapshotBeforeUpdate = T
                        }
                        break;
                     case 3:
                        var A = t.stateNode.containerInfo;
                        A.nodeType === 1 ? A.textContent = "" : A.nodeType === 9 && A.documentElement && A.removeChild(A.documentElement);
                        break;
                     case 5:
                     case 6:
                     case 4:
                     case 17:
                        break;
                     default:
                        throw Error(o(163))
                  }
               } catch (U) {
                  Ae(t, t.return, U)
               }
               if (e = t.sibling, e !== null) {
                  e.return = t.return, G = e;
                  break
               }
               G = t.return
            }
      return Y = Of, Of = !1, Y
   }

   function Ti(e, t, i) {
      var s = t.updateQueue;
      if (s = s !== null ? s.lastEffect : null, s !== null) {
         var u = s = s.next;
         do {
            if ((u.tag & e) === e) {
               var d = u.destroy;
               u.destroy = void 0, d !== void 0 && dl(t, i, d)
            }
            u = u.next
         } while (u !== s)
      }
   }

   function Xo(e, t) {
      if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
         var i = t = t.next;
         do {
            if ((i.tag & e) === e) {
               var s = i.create;
               i.destroy = s()
            }
            i = i.next
         } while (i !== t)
      }
   }

   function fl(e) {
      var t = e.ref;
      if (t !== null) {
         var i = e.stateNode;
         switch (e.tag) {
            case 5:
               e = i;
               break;
            default:
               e = i
         }
         typeof t == "function" ? t(e) : t.current = e
      }
   }

   function Ff(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, Ff(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ft], delete t[fi], delete t[Na], delete t[v0], delete t[x0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
   }

   function zf(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 4
   }

   function Bf(e) {
      e: for (;;) {
         for (; e.sibling === null;) {
            if (e.return === null || zf(e.return)) return null;
            e = e.return
         }
         for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
         }
         if (!(e.flags & 2)) return e.stateNode
      }
   }

   function hl(e, t, i) {
      var s = e.tag;
      if (s === 5 || s === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Eo));
      else if (s !== 4 && (e = e.child, e !== null))
         for (hl(e, t, i), e = e.sibling; e !== null;) hl(e, t, i), e = e.sibling
   }

   function pl(e, t, i) {
      var s = e.tag;
      if (s === 5 || s === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
      else if (s !== 4 && (e = e.child, e !== null))
         for (pl(e, t, i), e = e.sibling; e !== null;) pl(e, t, i), e = e.sibling
   }
   var Ze = null,
      Lt = !1;

   function Tn(e, t, i) {
      for (i = i.child; i !== null;) Uf(e, t, i), i = i.sibling
   }

   function Uf(e, t, i) {
      if (Ot && typeof Ot.onCommitFiberUnmount == "function") try {
         Ot.onCommitFiberUnmount(ao, i)
      } catch {}
      switch (i.tag) {
         case 5:
            nt || Cr(i, t);
         case 6:
            var s = Ze,
               u = Lt;
            Ze = null, Tn(e, t, i), Ze = s, Lt = u, Ze !== null && (Lt ? (e = Ze, i = i.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(i) : e.removeChild(i)) : Ze.removeChild(i.stateNode));
            break;
         case 18:
            Ze !== null && (Lt ? (e = Ze, i = i.stateNode, e.nodeType === 8 ? Pa(e.parentNode, i) : e.nodeType === 1 && Pa(e, i), ti(e)) : Pa(Ze, i.stateNode));
            break;
         case 4:
            s = Ze, u = Lt, Ze = i.stateNode.containerInfo, Lt = !0, Tn(e, t, i), Ze = s, Lt = u;
            break;
         case 0:
         case 11:
         case 14:
         case 15:
            if (!nt && (s = i.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
               u = s = s.next;
               do {
                  var d = u,
                     g = d.destroy;
                  d = d.tag, g !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && dl(i, t, g), u = u.next
               } while (u !== s)
            }
            Tn(e, t, i);
            break;
         case 1:
            if (!nt && (Cr(i, t), s = i.stateNode, typeof s.componentWillUnmount == "function")) try {
               s.props = i.memoizedProps, s.state = i.memoizedState, s.componentWillUnmount()
            } catch (k) {
               Ae(i, t, k)
            }
            Tn(e, t, i);
            break;
         case 21:
            Tn(e, t, i);
            break;
         case 22:
            i.mode & 1 ? (nt = (s = nt) || i.memoizedState !== null, Tn(e, t, i), nt = s) : Tn(e, t, i);
            break;
         default:
            Tn(e, t, i)
      }
   }

   function $f(e) {
      var t = e.updateQueue;
      if (t !== null) {
         e.updateQueue = null;
         var i = e.stateNode;
         i === null && (i = e.stateNode = new V0), t.forEach(function (s) {
            var u = H0.bind(null, e, s);
            i.has(s) || (i.add(s), s.then(u, u))
         })
      }
   }

   function Vt(e, t) {
      var i = t.deletions;
      if (i !== null)
         for (var s = 0; s < i.length; s++) {
            var u = i[s];
            try {
               var d = e,
                  g = t,
                  k = g;
               e: for (; k !== null;) {
                  switch (k.tag) {
                     case 5:
                        Ze = k.stateNode, Lt = !1;
                        break e;
                     case 3:
                        Ze = k.stateNode.containerInfo, Lt = !0;
                        break e;
                     case 4:
                        Ze = k.stateNode.containerInfo, Lt = !0;
                        break e
                  }
                  k = k.return
               }
               if (Ze === null) throw Error(o(160));
               Uf(d, g, u), Ze = null, Lt = !1;
               var S = u.alternate;
               S !== null && (S.return = null), u.return = null
            } catch (D) {
               Ae(u, t, D)
            }
         }
      if (t.subtreeFlags & 12854)
         for (t = t.child; t !== null;) Wf(t, e), t = t.sibling
   }

   function Wf(e, t) {
      var i = e.alternate,
         s = e.flags;
      switch (e.tag) {
         case 0:
         case 11:
         case 14:
         case 15:
            if (Vt(t, e), Ut(e), s & 4) {
               try {
                  Ti(3, e, e.return), Xo(3, e)
               } catch (Q) {
                  Ae(e, e.return, Q)
               }
               try {
                  Ti(5, e, e.return)
               } catch (Q) {
                  Ae(e, e.return, Q)
               }
            }
            break;
         case 1:
            Vt(t, e), Ut(e), s & 512 && i !== null && Cr(i, i.return);
            break;
         case 5:
            if (Vt(t, e), Ut(e), s & 512 && i !== null && Cr(i, i.return), e.flags & 32) {
               var u = e.stateNode;
               try {
                  Wr(u, "")
               } catch (Q) {
                  Ae(e, e.return, Q)
               }
            }
            if (s & 4 && (u = e.stateNode, u != null)) {
               var d = e.memoizedProps,
                  g = i !== null ? i.memoizedProps : d,
                  k = e.type,
                  S = e.updateQueue;
               if (e.updateQueue = null, S !== null) try {
                  k === "input" && d.type === "radio" && d.name != null && yc(u, d), Hs(k, g);
                  var D = Hs(k, d);
                  for (g = 0; g < S.length; g += 2) {
                     var F = S[g],
                        B = S[g + 1];
                     F === "style" ? bc(u, B) : F === "dangerouslySetInnerHTML" ? Tc(u, B) : F === "children" ? Wr(u, B) : _(u, F, B, D)
                  }
                  switch (k) {
                     case "input":
                        zs(u, d);
                        break;
                     case "textarea":
                        wc(u, d);
                        break;
                     case "select":
                        var O = u._wrapperState.wasMultiple;
                        u._wrapperState.wasMultiple = !!d.multiple;
                        var K = d.value;
                        K != null ? rr(u, !!d.multiple, K, !1) : O !== !!d.multiple && (d.defaultValue != null ? rr(u, !!d.multiple, d.defaultValue, !0) : rr(u, !!d.multiple, d.multiple ? [] : "", !1))
                  }
                  u[fi] = d
               } catch (Q) {
                  Ae(e, e.return, Q)
               }
            }
            break;
         case 6:
            if (Vt(t, e), Ut(e), s & 4) {
               if (e.stateNode === null) throw Error(o(162));
               u = e.stateNode, d = e.memoizedProps;
               try {
                  u.nodeValue = d
               } catch (Q) {
                  Ae(e, e.return, Q)
               }
            }
            break;
         case 3:
            if (Vt(t, e), Ut(e), s & 4 && i !== null && i.memoizedState.isDehydrated) try {
               ti(t.containerInfo)
            } catch (Q) {
               Ae(e, e.return, Q)
            }
            break;
         case 4:
            Vt(t, e), Ut(e);
            break;
         case 13:
            Vt(t, e), Ut(e), u = e.child, u.flags & 8192 && (d = u.memoizedState !== null, u.stateNode.isHidden = d, !d || u.alternate !== null && u.alternate.memoizedState !== null || (yl = De())), s & 4 && $f(e);
            break;
         case 22:
            if (F = i !== null && i.memoizedState !== null, e.mode & 1 ? (nt = (D = nt) || F, Vt(t, e), nt = D) : Vt(t, e), Ut(e), s & 8192) {
               if (D = e.memoizedState !== null, (e.stateNode.isHidden = D) && !F && (e.mode & 1) !== 0)
                  for (G = e, F = e.child; F !== null;) {
                     for (B = G = F; G !== null;) {
                        switch (O = G, K = O.child, O.tag) {
                           case 0:
                           case 11:
                           case 14:
                           case 15:
                              Ti(4, O, O.return);
                              break;
                           case 1:
                              Cr(O, O.return);
                              var Y = O.stateNode;
                              if (typeof Y.componentWillUnmount == "function") {
                                 s = O, i = O.return;
                                 try {
                                    t = s, Y.props = t.memoizedProps, Y.state = t.memoizedState, Y.componentWillUnmount()
                                 } catch (Q) {
                                    Ae(s, i, Q)
                                 }
                              }
                              break;
                           case 5:
                              Cr(O, O.return);
                              break;
                           case 22:
                              if (O.memoizedState !== null) {
                                 Gf(B);
                                 continue
                              }
                        }
                        K !== null ? (K.return = O, G = K) : Gf(B)
                     }
                     F = F.sibling
                  }
               e: for (F = null, B = e;;) {
                  if (B.tag === 5) {
                     if (F === null) {
                        F = B;
                        try {
                           u = B.stateNode, D ? (d = u.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (k = B.stateNode, S = B.memoizedProps.style, g = S != null && S.hasOwnProperty("display") ? S.display : null, k.style.display = Cc("display", g))
                        } catch (Q) {
                           Ae(e, e.return, Q)
                        }
                     }
                  } else if (B.tag === 6) {
                     if (F === null) try {
                        B.stateNode.nodeValue = D ? "" : B.memoizedProps
                     } catch (Q) {
                        Ae(e, e.return, Q)
                     }
                  } else if ((B.tag !== 22 && B.tag !== 23 || B.memoizedState === null || B === e) && B.child !== null) {
                     B.child.return = B, B = B.child;
                     continue
                  }
                  if (B === e) break e;
                  for (; B.sibling === null;) {
                     if (B.return === null || B.return === e) break e;
                     F === B && (F = null), B = B.return
                  }
                  F === B && (F = null), B.sibling.return = B.return, B = B.sibling
               }
            }
            break;
         case 19:
            Vt(t, e), Ut(e), s & 4 && $f(e);
            break;
         case 21:
            break;
         default:
            Vt(t, e), Ut(e)
      }
   }

   function Ut(e) {
      var t = e.flags;
      if (t & 2) {
         try {
            e: {
               for (var i = e.return; i !== null;) {
                  if (zf(i)) {
                     var s = i;
                     break e
                  }
                  i = i.return
               }
               throw Error(o(160))
            }
            switch (s.tag) {
               case 5:
                  var u = s.stateNode;
                  s.flags & 32 && (Wr(u, ""), s.flags &= -33);
                  var d = Bf(e);
                  pl(e, d, u);
                  break;
               case 3:
               case 4:
                  var g = s.stateNode.containerInfo,
                     k = Bf(e);
                  hl(e, k, g);
                  break;
               default:
                  throw Error(o(161))
            }
         }
         catch (S) {
            Ae(e, e.return, S)
         }
         e.flags &= -3
      }
      t & 4096 && (e.flags &= -4097)
   }

   function I0(e, t, i) {
      G = e, Hf(e)
   }

   function Hf(e, t, i) {
      for (var s = (e.mode & 1) !== 0; G !== null;) {
         var u = G,
            d = u.child;
         if (u.tag === 22 && s) {
            var g = u.memoizedState !== null || Yo;
            if (!g) {
               var k = u.alternate,
                  S = k !== null && k.memoizedState !== null || nt;
               k = Yo;
               var D = nt;
               if (Yo = g, (nt = S) && !D)
                  for (G = u; G !== null;) g = G, S = g.child, g.tag === 22 && g.memoizedState !== null ? Yf(u) : S !== null ? (S.return = g, G = S) : Yf(u);
               for (; d !== null;) G = d, Hf(d), d = d.sibling;
               G = u, Yo = k, nt = D
            }
            Kf(e)
         } else(u.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = u, G = d) : Kf(e)
      }
   }

   function Kf(e) {
      for (; G !== null;) {
         var t = G;
         if ((t.flags & 8772) !== 0) {
            var i = t.alternate;
            try {
               if ((t.flags & 8772) !== 0) switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                     nt || Xo(5, t);
                     break;
                  case 1:
                     var s = t.stateNode;
                     if (t.flags & 4 && !nt)
                        if (i === null) s.componentDidMount();
                        else {
                           var u = t.elementType === t.type ? i.memoizedProps : Dt(t.type, i.memoizedProps);
                           s.componentDidUpdate(u, i.memoizedState, s.__reactInternalSnapshotBeforeUpdate)
                        } var d = t.updateQueue;
                     d !== null && Kd(t, d, s);
                     break;
                  case 3:
                     var g = t.updateQueue;
                     if (g !== null) {
                        if (i = null, t.child !== null) switch (t.child.tag) {
                           case 5:
                              i = t.child.stateNode;
                              break;
                           case 1:
                              i = t.child.stateNode
                        }
                        Kd(t, g, i)
                     }
                     break;
                  case 5:
                     var k = t.stateNode;
                     if (i === null && t.flags & 4) {
                        i = k;
                        var S = t.memoizedProps;
                        switch (t.type) {
                           case "button":
                           case "input":
                           case "select":
                           case "textarea":
                              S.autoFocus && i.focus();
                              break;
                           case "img":
                              S.src && (i.src = S.src)
                        }
                     }
                     break;
                  case 6:
                     break;
                  case 4:
                     break;
                  case 12:
                     break;
                  case 13:
                     if (t.memoizedState === null) {
                        var D = t.alternate;
                        if (D !== null) {
                           var F = D.memoizedState;
                           if (F !== null) {
                              var B = F.dehydrated;
                              B !== null && ti(B)
                           }
                        }
                     }
                     break;
                  case 19:
                  case 17:
                  case 21:
                  case 22:
                  case 23:
                  case 25:
                     break;
                  default:
                     throw Error(o(163))
               }
               nt || t.flags & 512 && fl(t)
            } catch (O) {
               Ae(t, t.return, O)
            }
         }
         if (t === e) {
            G = null;
            break
         }
         if (i = t.sibling, i !== null) {
            i.return = t.return, G = i;
            break
         }
         G = t.return
      }
   }

   function Gf(e) {
      for (; G !== null;) {
         var t = G;
         if (t === e) {
            G = null;
            break
         }
         var i = t.sibling;
         if (i !== null) {
            i.return = t.return, G = i;
            break
         }
         G = t.return
      }
   }

   function Yf(e) {
      for (; G !== null;) {
         var t = G;
         try {
            switch (t.tag) {
               case 0:
               case 11:
               case 15:
                  var i = t.return;
                  try {
                     Xo(4, t)
                  } catch (S) {
                     Ae(t, i, S)
                  }
                  break;
               case 1:
                  var s = t.stateNode;
                  if (typeof s.componentDidMount == "function") {
                     var u = t.return;
                     try {
                        s.componentDidMount()
                     } catch (S) {
                        Ae(t, u, S)
                     }
                  }
                  var d = t.return;
                  try {
                     fl(t)
                  } catch (S) {
                     Ae(t, d, S)
                  }
                  break;
               case 5:
                  var g = t.return;
                  try {
                     fl(t)
                  } catch (S) {
                     Ae(t, g, S)
                  }
            }
         } catch (S) {
            Ae(t, t.return, S)
         }
         if (t === e) {
            G = null;
            break
         }
         var k = t.sibling;
         if (k !== null) {
            k.return = t.return, G = k;
            break
         }
         G = t.return
      }
   }
   var O0 = Math.ceil,
      Zo = W.ReactCurrentDispatcher,
      ml = W.ReactCurrentOwner,
      Ct = W.ReactCurrentBatchConfig,
      ge = 0,
      Ye = null,
      Ie = null,
      Qe = 0,
      vt = 0,
      br = vn(0),
      ze = 0,
      Ci = null,
      Hn = 0,
      Qo = 0,
      gl = 0,
      bi = null,
      dt = null,
      yl = 0,
      Er = 1 / 0,
      tn = null,
      qo = !1,
      vl = null,
      Cn = null,
      Jo = !1,
      bn = null,
      es = 0,
      Ei = 0,
      xl = null,
      ts = -1,
      ns = 0;

   function st() {
      return (ge & 6) !== 0 ? De() : ts !== -1 ? ts : ts = De()
   }

   function En(e) {
      return (e.mode & 1) === 0 ? 1 : (ge & 2) !== 0 && Qe !== 0 ? Qe & -Qe : k0.transition !== null ? (ns === 0 && (ns = zc()), ns) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Xc(e.type)), e)
   }

   function _t(e, t, i, s) {
      if (50 < Ei) throw Ei = 0, xl = null, Error(o(185));
      Zr(e, i, s), ((ge & 2) === 0 || e !== Ye) && (e === Ye && ((ge & 2) === 0 && (Qo |= i), ze === 4 && Pn(e, Qe)), ft(e, s), i === 1 && ge === 0 && (t.mode & 1) === 0 && (Er = De() + 500, jo && wn()))
   }

   function ft(e, t) {
      var i = e.callbackNode;
      ky(e, t);
      var s = co(e, e === Ye ? Qe : 0);
      if (s === 0) i !== null && Ic(i), e.callbackNode = null, e.callbackPriority = 0;
      else if (t = s & -s, e.callbackPriority !== t) {
         if (i != null && Ic(i), t === 1) e.tag === 0 ? w0(Zf.bind(null, e)) : Ld(Zf.bind(null, e)), g0(function () {
            (ge & 6) === 0 && wn()
         }), i = null;
         else {
            switch (Bc(s)) {
               case 1:
                  i = qs;
                  break;
               case 4:
                  i = Oc;
                  break;
               case 16:
                  i = so;
                  break;
               case 536870912:
                  i = Fc;
                  break;
               default:
                  i = so
            }
            i = ih(i, Xf.bind(null, e))
         }
         e.callbackPriority = t, e.callbackNode = i
      }
   }

   function Xf(e, t) {
      if (ts = -1, ns = 0, (ge & 6) !== 0) throw Error(o(327));
      var i = e.callbackNode;
      if (Pr() && e.callbackNode !== i) return null;
      var s = co(e, e === Ye ? Qe : 0);
      if (s === 0) return null;
      if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = rs(e, s);
      else {
         t = s;
         var u = ge;
         ge |= 2;
         var d = qf();
         (Ye !== e || Qe !== t) && (tn = null, Er = De() + 500, Gn(e, t));
         do try {
            B0();
            break
         } catch (k) {
            Qf(e, k)
         }
         while (!0);
         Ia(), Zo.current = d, ge = u, Ie !== null ? t = 0 : (Ye = null, Qe = 0, t = ze)
      }
      if (t !== 0) {
         if (t === 2 && (u = Js(e), u !== 0 && (s = u, t = wl(e, u))), t === 1) throw i = Ci, Gn(e, 0), Pn(e, s), ft(e, De()), i;
         if (t === 6) Pn(e, s);
         else {
            if (u = e.current.alternate, (s & 30) === 0 && !F0(u) && (t = rs(e, s), t === 2 && (d = Js(e), d !== 0 && (s = d, t = wl(e, d))), t === 1)) throw i = Ci, Gn(e, 0), Pn(e, s), ft(e, De()), i;
            switch (e.finishedWork = u, e.finishedLanes = s, t) {
               case 0:
               case 1:
                  throw Error(o(345));
               case 2:
                  Yn(e, dt, tn);
                  break;
               case 3:
                  if (Pn(e, s), (s & 130023424) === s && (t = yl + 500 - De(), 10 < t)) {
                     if (co(e, 0) !== 0) break;
                     if (u = e.suspendedLanes, (u & s) !== s) {
                        st(), e.pingedLanes |= e.suspendedLanes & u;
                        break
                     }
                     e.timeoutHandle = Ea(Yn.bind(null, e, dt, tn), t);
                     break
                  }
                  Yn(e, dt, tn);
                  break;
               case 4:
                  if (Pn(e, s), (s & 4194240) === s) break;
                  for (t = e.eventTimes, u = -1; 0 < s;) {
                     var g = 31 - jt(s);
                     d = 1 << g, g = t[g], g > u && (u = g), s &= ~d
                  }
                  if (s = u, s = De() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * O0(s / 1960)) - s, 10 < s) {
                     e.timeoutHandle = Ea(Yn.bind(null, e, dt, tn), s);
                     break
                  }
                  Yn(e, dt, tn);
                  break;
               case 5:
                  Yn(e, dt, tn);
                  break;
               default:
                  throw Error(o(329))
            }
         }
      }
      return ft(e, De()), e.callbackNode === i ? Xf.bind(null, e) : null
   }

   function wl(e, t) {
      var i = bi;
      return e.current.memoizedState.isDehydrated && (Gn(e, t).flags |= 256), e = rs(e, t), e !== 2 && (t = dt, dt = i, t !== null && kl(t)), e
   }

   function kl(e) {
      dt === null ? dt = e : dt.push.apply(dt, e)
   }

   function F0(e) {
      for (var t = e;;) {
         if (t.flags & 16384) {
            var i = t.updateQueue;
            if (i !== null && (i = i.stores, i !== null))
               for (var s = 0; s < i.length; s++) {
                  var u = i[s],
                     d = u.getSnapshot;
                  u = u.value;
                  try {
                     if (!At(d(), u)) return !1
                  } catch {
                     return !1
                  }
               }
         }
         if (i = t.child, t.subtreeFlags & 16384 && i !== null) i.return = t, t = i;
         else {
            if (t === e) break;
            for (; t.sibling === null;) {
               if (t.return === null || t.return === e) return !0;
               t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
         }
      }
      return !0
   }

   function Pn(e, t) {
      for (t &= ~gl, t &= ~Qo, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
         var i = 31 - jt(t),
            s = 1 << i;
         e[i] = -1, t &= ~s
      }
   }

   function Zf(e) {
      if ((ge & 6) !== 0) throw Error(o(327));
      Pr();
      var t = co(e, 0);
      if ((t & 1) === 0) return ft(e, De()), null;
      var i = rs(e, t);
      if (e.tag !== 0 && i === 2) {
         var s = Js(e);
         s !== 0 && (t = s, i = wl(e, s))
      }
      if (i === 1) throw i = Ci, Gn(e, 0), Pn(e, t), ft(e, De()), i;
      if (i === 6) throw Error(o(345));
      return e.finishedWork = e.current.alternate, e.finishedLanes = t, Yn(e, dt, tn), ft(e, De()), null
   }

   function Sl(e, t) {
      var i = ge;
      ge |= 1;
      try {
         return e(t)
      } finally {
         ge = i, ge === 0 && (Er = De() + 500, jo && wn())
      }
   }

   function Kn(e) {
      bn !== null && bn.tag === 0 && (ge & 6) === 0 && Pr();
      var t = ge;
      ge |= 1;
      var i = Ct.transition,
         s = we;
      try {
         if (Ct.transition = null, we = 1, e) return e()
      } finally {
         we = s, Ct.transition = i, ge = t, (ge & 6) === 0 && wn()
      }
   }

   function Tl() {
      vt = br.current, Ce(br)
   }

   function Gn(e, t) {
      e.finishedWork = null, e.finishedLanes = 0;
      var i = e.timeoutHandle;
      if (i !== -1 && (e.timeoutHandle = -1, m0(i)), Ie !== null)
         for (i = Ie.return; i !== null;) {
            var s = i;
            switch (Ma(s), s.tag) {
               case 1:
                  s = s.type.childContextTypes, s != null && No();
                  break;
               case 3:
                  Sr(), Ce(lt), Ce(Je), Ha();
                  break;
               case 5:
                  $a(s);
                  break;
               case 4:
                  Sr();
                  break;
               case 13:
                  Ce(Ee);
                  break;
               case 19:
                  Ce(Ee);
                  break;
               case 10:
                  Oa(s.type._context);
                  break;
               case 22:
               case 23:
                  Tl()
            }
            i = i.return
         }
      if (Ye = e, Ie = e = Nn(e.current, null), Qe = vt = t, ze = 0, Ci = null, gl = Qo = Hn = 0, dt = bi = null, Un !== null) {
         for (t = 0; t < Un.length; t++)
            if (i = Un[t], s = i.interleaved, s !== null) {
               i.interleaved = null;
               var u = s.next,
                  d = i.pending;
               if (d !== null) {
                  var g = d.next;
                  d.next = u, s.next = g
               }
               i.pending = s
            } Un = null
      }
      return e
   }

   function Qf(e, t) {
      do {
         var i = Ie;
         try {
            if (Ia(), zo.current = Wo, Bo) {
               for (var s = Pe.memoizedState; s !== null;) {
                  var u = s.queue;
                  u !== null && (u.pending = null), s = s.next
               }
               Bo = !1
            }
            if (Wn = 0, Ge = Fe = Pe = null, vi = !1, xi = 0, ml.current = null, i === null || i.return === null) {
               ze = 1, Ci = t, Ie = null;
               break
            }
            e: {
               var d = e,
                  g = i.return,
                  k = i,
                  S = t;
               if (t = Qe, k.flags |= 32768, S !== null && typeof S == "object" && typeof S.then == "function") {
                  var D = S,
                     F = k,
                     B = F.tag;
                  if ((F.mode & 1) === 0 && (B === 0 || B === 11 || B === 15)) {
                     var O = F.alternate;
                     O ? (F.updateQueue = O.updateQueue, F.memoizedState = O.memoizedState, F.lanes = O.lanes) : (F.updateQueue = null, F.memoizedState = null)
                  }
                  var K = Sf(g);
                  if (K !== null) {
                     K.flags &= -257, Tf(K, g, k, d, t), K.mode & 1 && kf(d, D, t), t = K, S = D;
                     var Y = t.updateQueue;
                     if (Y === null) {
                        var Q = new Set;
                        Q.add(S), t.updateQueue = Q
                     } else Y.add(S);
                     break e
                  } else {
                     if ((t & 1) === 0) {
                        kf(d, D, t), Cl();
                        break e
                     }
                     S = Error(o(426))
                  }
               } else if (be && k.mode & 1) {
                  var Le = Sf(g);
                  if (Le !== null) {
                     (Le.flags & 65536) === 0 && (Le.flags |= 256), Tf(Le, g, k, d, t), Va(Tr(S, k));
                     break e
                  }
               }
               d = S = Tr(S, k),
               ze !== 4 && (ze = 2),
               bi === null ? bi = [d] : bi.push(d),
               d = g;do {
                  switch (d.tag) {
                     case 3:
                        d.flags |= 65536, t &= -t, d.lanes |= t;
                        var R = xf(d, S, t);
                        Hd(d, R);
                        break e;
                     case 1:
                        k = S;
                        var T = d.type,
                           A = d.stateNode;
                        if ((d.flags & 128) === 0 && (typeof T.getDerivedStateFromError == "function" || A !== null && typeof A.componentDidCatch == "function" && (Cn === null || !Cn.has(A)))) {
                           d.flags |= 65536, t &= -t, d.lanes |= t;
                           var U = wf(d, k, t);
                           Hd(d, U);
                           break e
                        }
                  }
                  d = d.return
               } while (d !== null)
            }
            eh(i)
         } catch (q) {
            t = q, Ie === i && i !== null && (Ie = i = i.return);
            continue
         }
         break
      } while (!0)
   }

   function qf() {
      var e = Zo.current;
      return Zo.current = Wo, e === null ? Wo : e
   }

   function Cl() {
      (ze === 0 || ze === 3 || ze === 2) && (ze = 4), Ye === null || (Hn & 268435455) === 0 && (Qo & 268435455) === 0 || Pn(Ye, Qe)
   }

   function rs(e, t) {
      var i = ge;
      ge |= 2;
      var s = qf();
      (Ye !== e || Qe !== t) && (tn = null, Gn(e, t));
      do try {
         z0();
         break
      } catch (u) {
         Qf(e, u)
      }
      while (!0);
      if (Ia(), ge = i, Zo.current = s, Ie !== null) throw Error(o(261));
      return Ye = null, Qe = 0, ze
   }

   function z0() {
      for (; Ie !== null;) Jf(Ie)
   }

   function B0() {
      for (; Ie !== null && !fy();) Jf(Ie)
   }

   function Jf(e) {
      var t = rh(e.alternate, e, vt);
      e.memoizedProps = e.pendingProps, t === null ? eh(e) : Ie = t, ml.current = null
   }

   function eh(e) {
      var t = e;
      do {
         var i = t.alternate;
         if (e = t.return, (t.flags & 32768) === 0) {
            if (i = D0(i, t, vt), i !== null) {
               Ie = i;
               return
            }
         } else {
            if (i = L0(i, t), i !== null) {
               i.flags &= 32767, Ie = i;
               return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
               ze = 6, Ie = null;
               return
            }
         }
         if (t = t.sibling, t !== null) {
            Ie = t;
            return
         }
         Ie = t = e
      } while (t !== null);
      ze === 0 && (ze = 5)
   }

   function Yn(e, t, i) {
      var s = we,
         u = Ct.transition;
      try {
         Ct.transition = null, we = 1, U0(e, t, i, s)
      } finally {
         Ct.transition = u, we = s
      }
      return null
   }

   function U0(e, t, i, s) {
      do Pr(); while (bn !== null);
      if ((ge & 6) !== 0) throw Error(o(327));
      i = e.finishedWork;
      var u = e.finishedLanes;
      if (i === null) return null;
      if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(o(177));
      e.callbackNode = null, e.callbackPriority = 0;
      var d = i.lanes | i.childLanes;
      if (Sy(e, d), e === Ye && (Ie = Ye = null, Qe = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || Jo || (Jo = !0, ih(so, function () {
            return Pr(), null
         })), d = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || d) {
         d = Ct.transition, Ct.transition = null;
         var g = we;
         we = 1;
         var k = ge;
         ge |= 4, ml.current = null, _0(e, i), Wf(i, e), l0(Ca), po = !!Ta, Ca = Ta = null, e.current = i, I0(i), hy(), ge = k, we = g, Ct.transition = d
      } else e.current = i;
      if (Jo && (Jo = !1, bn = e, es = u), d = e.pendingLanes, d === 0 && (Cn = null), gy(i.stateNode), ft(e, De()), t !== null)
         for (s = e.onRecoverableError, i = 0; i < t.length; i++) u = t[i], s(u.value, {
            componentStack: u.stack,
            digest: u.digest
         });
      if (qo) throw qo = !1, e = vl, vl = null, e;
      return (es & 1) !== 0 && e.tag !== 0 && Pr(), d = e.pendingLanes, (d & 1) !== 0 ? e === xl ? Ei++ : (Ei = 0, xl = e) : Ei = 0, wn(), null
   }

   function Pr() {
      if (bn !== null) {
         var e = Bc(es),
            t = Ct.transition,
            i = we;
         try {
            if (Ct.transition = null, we = 16 > e ? 16 : e, bn === null) var s = !1;
            else {
               if (e = bn, bn = null, es = 0, (ge & 6) !== 0) throw Error(o(331));
               var u = ge;
               for (ge |= 4, G = e.current; G !== null;) {
                  var d = G,
                     g = d.child;
                  if ((G.flags & 16) !== 0) {
                     var k = d.deletions;
                     if (k !== null) {
                        for (var S = 0; S < k.length; S++) {
                           var D = k[S];
                           for (G = D; G !== null;) {
                              var F = G;
                              switch (F.tag) {
                                 case 0:
                                 case 11:
                                 case 15:
                                    Ti(8, F, d)
                              }
                              var B = F.child;
                              if (B !== null) B.return = F, G = B;
                              else
                                 for (; G !== null;) {
                                    F = G;
                                    var O = F.sibling,
                                       K = F.return;
                                    if (Ff(F), F === D) {
                                       G = null;
                                       break
                                    }
                                    if (O !== null) {
                                       O.return = K, G = O;
                                       break
                                    }
                                    G = K
                                 }
                           }
                        }
                        var Y = d.alternate;
                        if (Y !== null) {
                           var Q = Y.child;
                           if (Q !== null) {
                              Y.child = null;
                              do {
                                 var Le = Q.sibling;
                                 Q.sibling = null, Q = Le
                              } while (Q !== null)
                           }
                        }
                        G = d
                     }
                  }
                  if ((d.subtreeFlags & 2064) !== 0 && g !== null) g.return = d, G = g;
                  else e: for (; G !== null;) {
                     if (d = G, (d.flags & 2048) !== 0) switch (d.tag) {
                        case 0:
                        case 11:
                        case 15:
                           Ti(9, d, d.return)
                     }
                     var R = d.sibling;
                     if (R !== null) {
                        R.return = d.return, G = R;
                        break e
                     }
                     G = d.return
                  }
               }
               var T = e.current;
               for (G = T; G !== null;) {
                  g = G;
                  var A = g.child;
                  if ((g.subtreeFlags & 2064) !== 0 && A !== null) A.return = g, G = A;
                  else e: for (g = T; G !== null;) {
                     if (k = G, (k.flags & 2048) !== 0) try {
                        switch (k.tag) {
                           case 0:
                           case 11:
                           case 15:
                              Xo(9, k)
                        }
                     } catch (q) {
                        Ae(k, k.return, q)
                     }
                     if (k === g) {
                        G = null;
                        break e
                     }
                     var U = k.sibling;
                     if (U !== null) {
                        U.return = k.return, G = U;
                        break e
                     }
                     G = k.return
                  }
               }
               if (ge = u, wn(), Ot && typeof Ot.onPostCommitFiberRoot == "function") try {
                  Ot.onPostCommitFiberRoot(ao, e)
               } catch {}
               s = !0
            }
            return s
         } finally {
            we = i, Ct.transition = t
         }
      }
      return !1
   }

   function th(e, t, i) {
      t = Tr(i, t), t = xf(e, t, 1), e = Sn(e, t, 1), t = st(), e !== null && (Zr(e, 1, t), ft(e, t))
   }

   function Ae(e, t, i) {
      if (e.tag === 3) th(e, e, i);
      else
         for (; t !== null;) {
            if (t.tag === 3) {
               th(t, e, i);
               break
            } else if (t.tag === 1) {
               var s = t.stateNode;
               if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (Cn === null || !Cn.has(s))) {
                  e = Tr(i, e), e = wf(t, e, 1), t = Sn(t, e, 1), e = st(), t !== null && (Zr(t, 1, e), ft(t, e));
                  break
               }
            }
            t = t.return
         }
   }

   function $0(e, t, i) {
      var s = e.pingCache;
      s !== null && s.delete(t), t = st(), e.pingedLanes |= e.suspendedLanes & i, Ye === e && (Qe & i) === i && (ze === 4 || ze === 3 && (Qe & 130023424) === Qe && 500 > De() - yl ? Gn(e, 0) : gl |= i), ft(e, t)
   }

   function nh(e, t) {
      t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = uo, uo <<= 1, (uo & 130023424) === 0 && (uo = 4194304)));
      var i = st();
      e = qt(e, t), e !== null && (Zr(e, t, i), ft(e, i))
   }

   function W0(e) {
      var t = e.memoizedState,
         i = 0;
      t !== null && (i = t.retryLane), nh(e, i)
   }

   function H0(e, t) {
      var i = 0;
      switch (e.tag) {
         case 13:
            var s = e.stateNode,
               u = e.memoizedState;
            u !== null && (i = u.retryLane);
            break;
         case 19:
            s = e.stateNode;
            break;
         default:
            throw Error(o(314))
      }
      s !== null && s.delete(t), nh(e, i)
   }
   var rh;
   rh = function (e, t, i) {
      if (e !== null)
         if (e.memoizedProps !== t.pendingProps || lt.current) ct = !0;
         else {
            if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return ct = !1, M0(e, t, i);
            ct = (e.flags & 131072) !== 0
         }
      else ct = !1, be && (t.flags & 1048576) !== 0 && Vd(t, Mo, t.index);
      switch (t.lanes = 0, t.tag) {
         case 2:
            var s = t.type;
            Go(e, t), e = t.pendingProps;
            var u = mr(t, Je.current);
            kr(t, i), u = Ya(null, t, s, e, u, i);
            var d = Xa();
            return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ut(s) ? (d = !0, Ro(t)) : d = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, Ba(t), u.updater = Ho, t.stateNode = u, u._reactInternals = t, tl(t, s, e, i), t = ol(null, t, s, !0, d, i)) : (t.tag = 0, be && d && Aa(t), ot(null, t, u, i), t = t.child), t;
         case 16:
            s = t.elementType;
            e: {
               switch (Go(e, t), e = t.pendingProps, u = s._init, s = u(s._payload), t.type = s, u = t.tag = G0(s), e = Dt(s, e), u) {
                  case 0:
                     t = il(null, t, s, e, i);
                     break e;
                  case 1:
                     t = Rf(null, t, s, e, i);
                     break e;
                  case 11:
                     t = Cf(null, t, s, e, i);
                     break e;
                  case 14:
                     t = bf(null, t, s, Dt(s.type, e), i);
                     break e
               }
               throw Error(o(306, s, ""))
            }
            return t;
         case 0:
            return s = t.type, u = t.pendingProps, u = t.elementType === s ? u : Dt(s, u), il(e, t, s, u, i);
         case 1:
            return s = t.type, u = t.pendingProps, u = t.elementType === s ? u : Dt(s, u), Rf(e, t, s, u, i);
         case 3:
            e: {
               if (jf(t), e === null) throw Error(o(387));s = t.pendingProps,
               d = t.memoizedState,
               u = d.element,
               Wd(e, t),
               Oo(t, s, null, i);
               var g = t.memoizedState;
               if (s = g.element, d.isDehydrated)
                  if (d = {
                        element: s,
                        isDehydrated: !1,
                        cache: g.cache,
                        pendingSuspenseBoundaries: g.pendingSuspenseBoundaries,
                        transitions: g.transitions
                     }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
                     u = Tr(Error(o(423)), t), t = Af(e, t, s, i, u);
                     break e
                  } else if (s !== u) {
                  u = Tr(Error(o(424)), t), t = Af(e, t, s, i, u);
                  break e
               } else
                  for (yt = yn(t.stateNode.containerInfo.firstChild), gt = t, be = !0, Mt = null, i = Ud(t, null, s, i), t.child = i; i;) i.flags = i.flags & -3 | 4096, i = i.sibling;
               else {
                  if (vr(), s === u) {
                     t = en(e, t, i);
                     break e
                  }
                  ot(e, t, s, i)
               }
               t = t.child
            }
            return t;
         case 5:
            return Gd(t), e === null && La(t), s = t.type, u = t.pendingProps, d = e !== null ? e.memoizedProps : null, g = u.children, ba(s, u) ? g = null : d !== null && ba(s, d) && (t.flags |= 32), Nf(e, t), ot(e, t, g, i), t.child;
         case 6:
            return e === null && La(t), null;
         case 13:
            return Mf(e, t, i);
         case 4:
            return Ua(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = xr(t, null, s, i) : ot(e, t, s, i), t.child;
         case 11:
            return s = t.type, u = t.pendingProps, u = t.elementType === s ? u : Dt(s, u), Cf(e, t, s, u, i);
         case 7:
            return ot(e, t, t.pendingProps, i), t.child;
         case 8:
            return ot(e, t, t.pendingProps.children, i), t.child;
         case 12:
            return ot(e, t, t.pendingProps.children, i), t.child;
         case 10:
            e: {
               if (s = t.type._context, u = t.pendingProps, d = t.memoizedProps, g = u.value, ke(Vo, s._currentValue), s._currentValue = g, d !== null)
                  if (At(d.value, g)) {
                     if (d.children === u.children && !lt.current) {
                        t = en(e, t, i);
                        break e
                     }
                  } else
                     for (d = t.child, d !== null && (d.return = t); d !== null;) {
                        var k = d.dependencies;
                        if (k !== null) {
                           g = d.child;
                           for (var S = k.firstContext; S !== null;) {
                              if (S.context === s) {
                                 if (d.tag === 1) {
                                    S = Jt(-1, i & -i), S.tag = 2;
                                    var D = d.updateQueue;
                                    if (D !== null) {
                                       D = D.shared;
                                       var F = D.pending;
                                       F === null ? S.next = S : (S.next = F.next, F.next = S), D.pending = S
                                    }
                                 }
                                 d.lanes |= i, S = d.alternate, S !== null && (S.lanes |= i), Fa(d.return, i, t), k.lanes |= i;
                                 break
                              }
                              S = S.next
                           }
                        } else if (d.tag === 10) g = d.type === t.type ? null : d.child;
                        else if (d.tag === 18) {
                           if (g = d.return, g === null) throw Error(o(341));
                           g.lanes |= i, k = g.alternate, k !== null && (k.lanes |= i), Fa(g, i, t), g = d.sibling
                        } else g = d.child;
                        if (g !== null) g.return = d;
                        else
                           for (g = d; g !== null;) {
                              if (g === t) {
                                 g = null;
                                 break
                              }
                              if (d = g.sibling, d !== null) {
                                 d.return = g.return, g = d;
                                 break
                              }
                              g = g.return
                           }
                        d = g
                     }
               ot(e, t, u.children, i),
               t = t.child
            }
            return t;
         case 9:
            return u = t.type, s = t.pendingProps.children, kr(t, i), u = St(u), s = s(u), t.flags |= 1, ot(e, t, s, i), t.child;
         case 14:
            return s = t.type, u = Dt(s, t.pendingProps), u = Dt(s.type, u), bf(e, t, s, u, i);
         case 15:
            return Ef(e, t, t.type, t.pendingProps, i);
         case 17:
            return s = t.type, u = t.pendingProps, u = t.elementType === s ? u : Dt(s, u), Go(e, t), t.tag = 1, ut(s) ? (e = !0, Ro(t)) : e = !1, kr(t, i), yf(t, s, u), tl(t, s, u, i), ol(null, t, s, !0, e, i);
         case 19:
            return Lf(e, t, i);
         case 22:
            return Pf(e, t, i)
      }
      throw Error(o(156, t.tag))
   };

   function ih(e, t) {
      return _c(e, t)
   }

   function K0(e, t, i, s) {
      this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
   }

   function bt(e, t, i, s) {
      return new K0(e, t, i, s)
   }

   function bl(e) {
      return e = e.prototype, !(!e || !e.isReactComponent)
   }

   function G0(e) {
      if (typeof e == "function") return bl(e) ? 1 : 0;
      if (e != null) {
         if (e = e.$$typeof, e === Ue) return 11;
         if (e === He) return 14
      }
      return 2
   }

   function Nn(e, t) {
      var i = e.alternate;
      return i === null ? (i = bt(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : {
         lanes: t.lanes,
         firstContext: t.firstContext
      }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i
   }

   function is(e, t, i, s, u, d) {
      var g = 2;
      if (s = e, typeof e == "function") bl(e) && (g = 1);
      else if (typeof e == "string") g = 5;
      else e: switch (e) {
         case oe:
            return Xn(i.children, u, d, t);
         case z:
            g = 8, u |= 8;
            break;
         case ae:
            return e = bt(12, i, t, u | 2), e.elementType = ae, e.lanes = d, e;
         case $e:
            return e = bt(13, i, t, u), e.elementType = $e, e.lanes = d, e;
         case We:
            return e = bt(19, i, t, u), e.elementType = We, e.lanes = d, e;
         case ue:
            return os(i, u, d, t);
         default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
               case me:
                  g = 10;
                  break e;
               case _e:
                  g = 9;
                  break e;
               case Ue:
                  g = 11;
                  break e;
               case He:
                  g = 14;
                  break e;
               case Se:
                  g = 16, s = null;
                  break e
            }
            throw Error(o(130, e == null ? e : typeof e, ""))
      }
      return t = bt(g, i, t, u), t.elementType = e, t.type = s, t.lanes = d, t
   }

   function Xn(e, t, i, s) {
      return e = bt(7, e, s, t), e.lanes = i, e
   }

   function os(e, t, i, s) {
      return e = bt(22, e, s, t), e.elementType = ue, e.lanes = i, e.stateNode = {
         isHidden: !1
      }, e
   }

   function El(e, t, i) {
      return e = bt(6, e, null, t), e.lanes = i, e
   }

   function Pl(e, t, i) {
      return t = bt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = {
         containerInfo: e.containerInfo,
         pendingChildren: null,
         implementation: e.implementation
      }, t
   }

   function Y0(e, t, i, s, u) {
      this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ea(0), this.expirationTimes = ea(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ea(0), this.identifierPrefix = s, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null
   }

   function Nl(e, t, i, s, u, d, g, k, S) {
      return e = new Y0(e, t, i, k, S), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = bt(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = {
         element: s,
         isDehydrated: i,
         cache: null,
         transitions: null,
         pendingSuspenseBoundaries: null
      }, Ba(d), e
   }

   function X0(e, t, i) {
      var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
         $$typeof: J,
         key: s == null ? null : "" + s,
         children: e,
         containerInfo: t,
         implementation: i
      }
   }

   function oh(e) {
      if (!e) return xn;
      e = e._reactInternals;
      e: {
         if (In(e) !== e || e.tag !== 1) throw Error(o(170));
         var t = e;do {
            switch (t.tag) {
               case 3:
                  t = t.stateNode.context;
                  break e;
               case 1:
                  if (ut(t.type)) {
                     t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                     break e
                  }
            }
            t = t.return
         } while (t !== null);
         throw Error(o(171))
      }
      if (e.tag === 1) {
         var i = e.type;
         if (ut(i)) return Md(e, i, t)
      }
      return t
   }

   function sh(e, t, i, s, u, d, g, k, S) {
      return e = Nl(i, s, !0, e, u, d, g, k, S), e.context = oh(null), i = e.current, s = st(), u = En(i), d = Jt(s, u), d.callback = t ?? null, Sn(i, d, u), e.current.lanes = u, Zr(e, u, s), ft(e, s), e
   }

   function ss(e, t, i, s) {
      var u = t.current,
         d = st(),
         g = En(u);
      return i = oh(i), t.context === null ? t.context = i : t.pendingContext = i, t = Jt(d, g), t.payload = {
         element: e
      }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = Sn(u, t, g), e !== null && (_t(e, u, g, d), Io(e, u, g)), g
   }

   function as(e) {
      if (e = e.current, !e.child) return null;
      switch (e.child.tag) {
         case 5:
            return e.child.stateNode;
         default:
            return e.child.stateNode
      }
   }

   function ah(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
         var i = e.retryLane;
         e.retryLane = i !== 0 && i < t ? i : t
      }
   }

   function Rl(e, t) {
      ah(e, t), (e = e.alternate) && ah(e, t)
   }

   function Z0() {
      return null
   }
   var lh = typeof reportError == "function" ? reportError : function (e) {
      console.error(e)
   };

   function jl(e) {
      this._internalRoot = e
   }
   ls.prototype.render = jl.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      ss(e, t, null, null)
   }, ls.prototype.unmount = jl.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
         this._internalRoot = null;
         var t = e.containerInfo;
         Kn(function () {
            ss(null, e, null, null)
         }), t[Yt] = null
      }
   };

   function ls(e) {
      this._internalRoot = e
   }
   ls.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
         var t = Wc();
         e = {
            blockedOn: null,
            target: e,
            priority: t
         };
         for (var i = 0; i < pn.length && t !== 0 && t < pn[i].priority; i++);
         pn.splice(i, 0, e), i === 0 && Gc(e)
      }
   };

   function Al(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
   }

   function us(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
   }

   function uh() {}

   function Q0(e, t, i, s, u) {
      if (u) {
         if (typeof s == "function") {
            var d = s;
            s = function () {
               var D = as(g);
               d.call(D)
            }
         }
         var g = sh(t, s, e, 0, null, !1, !1, "", uh);
         return e._reactRootContainer = g, e[Yt] = g.current, ci(e.nodeType === 8 ? e.parentNode : e), Kn(), g
      }
      for (; u = e.lastChild;) e.removeChild(u);
      if (typeof s == "function") {
         var k = s;
         s = function () {
            var D = as(S);
            k.call(D)
         }
      }
      var S = Nl(e, 0, !1, null, null, !1, !1, "", uh);
      return e._reactRootContainer = S, e[Yt] = S.current, ci(e.nodeType === 8 ? e.parentNode : e), Kn(function () {
         ss(t, S, i, s)
      }), S
   }

   function cs(e, t, i, s, u) {
      var d = i._reactRootContainer;
      if (d) {
         var g = d;
         if (typeof u == "function") {
            var k = u;
            u = function () {
               var S = as(g);
               k.call(S)
            }
         }
         ss(t, g, e, u)
      } else g = Q0(i, t, e, u, s);
      return as(g)
   }
   Uc = function (e) {
      switch (e.tag) {
         case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
               var i = Xr(t.pendingLanes);
               i !== 0 && (ta(t, i | 1), ft(t, De()), (ge & 6) === 0 && (Er = De() + 500, wn()))
            }
            break;
         case 13:
            Kn(function () {
               var s = qt(e, 1);
               if (s !== null) {
                  var u = st();
                  _t(s, e, 1, u)
               }
            }), Rl(e, 1)
      }
   }, na = function (e) {
      if (e.tag === 13) {
         var t = qt(e, 134217728);
         if (t !== null) {
            var i = st();
            _t(t, e, 134217728, i)
         }
         Rl(e, 134217728)
      }
   }, $c = function (e) {
      if (e.tag === 13) {
         var t = En(e),
            i = qt(e, t);
         if (i !== null) {
            var s = st();
            _t(i, e, t, s)
         }
         Rl(e, t)
      }
   }, Wc = function () {
      return we
   }, Hc = function (e, t) {
      var i = we;
      try {
         return we = e, t()
      } finally {
         we = i
      }
   }, Ys = function (e, t, i) {
      switch (t) {
         case "input":
            if (zs(e, i), t = i.name, i.type === "radio" && t != null) {
               for (i = e; i.parentNode;) i = i.parentNode;
               for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
                  var s = i[t];
                  if (s !== e && s.form === e.form) {
                     var u = Po(s);
                     if (!u) throw Error(o(90));
                     _n(s), zs(s, u)
                  }
               }
            }
            break;
         case "textarea":
            wc(e, i);
            break;
         case "select":
            t = i.value, t != null && rr(e, !!i.multiple, t, !1)
      }
   }, Rc = Sl, jc = Kn;
   var q0 = {
         usingClientEntryPoint: !1,
         Events: [hi, hr, Po, Pc, Nc, Sl]
      },
      Pi = {
         findFiberByHostInstance: On,
         bundleType: 0,
         version: "18.3.1",
         rendererPackageName: "react-dom"
      },
      J0 = {
         bundleType: Pi.bundleType,
         version: Pi.version,
         rendererPackageName: Pi.rendererPackageName,
         rendererConfig: Pi.rendererConfig,
         overrideHookState: null,
         overrideHookStateDeletePath: null,
         overrideHookStateRenamePath: null,
         overrideProps: null,
         overridePropsDeletePath: null,
         overridePropsRenamePath: null,
         setErrorHandler: null,
         setSuspenseHandler: null,
         scheduleUpdate: null,
         currentDispatcherRef: W.ReactCurrentDispatcher,
         findHostInstanceByFiber: function (e) {
            return e = Lc(e), e === null ? null : e.stateNode
         },
         findFiberByHostInstance: Pi.findFiberByHostInstance || Z0,
         findHostInstancesForRefresh: null,
         scheduleRefresh: null,
         scheduleRoot: null,
         setRefreshHandler: null,
         getCurrentFiber: null,
         reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
      };
   if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var ds = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!ds.isDisabled && ds.supportsFiber) try {
         ao = ds.inject(J0), Ot = ds
      } catch {}
   }
   return ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = q0, ht.createPortal = function (e, t) {
      var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Al(t)) throw Error(o(200));
      return X0(e, t, null, i)
   }, ht.createRoot = function (e, t) {
      if (!Al(e)) throw Error(o(299));
      var i = !1,
         s = "",
         u = lh;
      return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = Nl(e, 1, !1, null, null, i, !1, s, u), e[Yt] = t.current, ci(e.nodeType === 8 ? e.parentNode : e), new jl(t)
   }, ht.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
      return e = Lc(t), e = e === null ? null : e.stateNode, e
   }, ht.flushSync = function (e) {
      return Kn(e)
   }, ht.hydrate = function (e, t, i) {
      if (!us(t)) throw Error(o(200));
      return cs(null, e, t, !0, i)
   }, ht.hydrateRoot = function (e, t, i) {
      if (!Al(e)) throw Error(o(405));
      var s = i != null && i.hydratedSources || null,
         u = !1,
         d = "",
         g = lh;
      if (i != null && (i.unstable_strictMode === !0 && (u = !0), i.identifierPrefix !== void 0 && (d = i.identifierPrefix), i.onRecoverableError !== void 0 && (g = i.onRecoverableError)), t = sh(t, null, e, 1, i ?? null, u, !1, d, g), e[Yt] = t.current, ci(e), s)
         for (e = 0; e < s.length; e++) i = s[e], u = i._getVersion, u = u(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, u] : t.mutableSourceEagerHydrationData.push(i, u);
      return new ls(t)
   }, ht.render = function (e, t, i) {
      if (!us(t)) throw Error(o(200));
      return cs(null, e, t, !1, i)
   }, ht.unmountComponentAtNode = function (e) {
      if (!us(e)) throw Error(o(40));
      return e._reactRootContainer ? (Kn(function () {
         cs(null, null, e, !1, function () {
            e._reactRootContainer = null, e[Yt] = null
         })
      }), !0) : !1
   }, ht.unstable_batchedUpdates = Sl, ht.unstable_renderSubtreeIntoContainer = function (e, t, i, s) {
      if (!us(i)) throw Error(o(200));
      if (e == null || e._reactInternals === void 0) throw Error(o(38));
      return cs(e, t, i, !1, s)
   }, ht.version = "18.3.1-next-f1338f8080-20240426", ht
}
var yh;

function lv() {
   if (yh) return Ll.exports;
   yh = 1;

   function n() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
         __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
      } catch (r) {
         console.error(r)
      }
   }
   return n(), Ll.exports = av(), Ll.exports
}
var vh;

function uv() {
   if (vh) return fs;
   vh = 1;
   var n = lv();
   return fs.createRoot = n.createRoot, fs.hydrateRoot = n.hydrateRoot, fs
}
var cv = uv();
const dv = tv(cv);

function fv({
   children: n
}) {
   return v.jsx("div", {
      children: n
   })
}
const Kp = b.createContext({});

function hv(n) {
   const r = b.useRef(null);
   return r.current === null && (r.current = n()), r.current
}
const ju = typeof window < "u",
   pv = ju ? b.useLayoutEffect : b.useEffect,
   Au = b.createContext(null);

function Mu(n, r) {
   n.indexOf(r) === -1 && n.push(r)
}

function Du(n, r) {
   const o = n.indexOf(r);
   o > -1 && n.splice(o, 1)
}
const sn = (n, r, o) => o > r ? r : o < n ? n : o;
let Lu = () => {};
const an = {},
   Gp = n => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);

function Yp(n) {
   return typeof n == "object" && n !== null
}
const Xp = n => /^0[^.\s]+$/u.test(n);

function Vu(n) {
   let r;
   return () => (r === void 0 && (r = n()), r)
}
const Nt = n => n,
   mv = (n, r) => o => r(n(o)),
   Xi = (...n) => n.reduce(mv),
   Bi = (n, r, o) => {
      const a = r - n;
      return a === 0 ? 1 : (o - n) / a
   };
class _u {
   constructor() {
      this.subscriptions = []
   }
   add(r) {
      return Mu(this.subscriptions, r), () => Du(this.subscriptions, r)
   }
   notify(r, o, a) {
      const l = this.subscriptions.length;
      if (l)
         if (l === 1) this.subscriptions[0](r, o, a);
         else
            for (let c = 0; c < l; c++) {
               const f = this.subscriptions[c];
               f && f(r, o, a)
            }
   }
   getSize() {
      return this.subscriptions.length
   }
   clear() {
      this.subscriptions.length = 0
   }
}
const $t = n => n * 1e3,
   Wt = n => n / 1e3;

function Zp(n, r) {
   return r ? n * (1e3 / r) : 0
}
const Qp = (n, r, o) => (((1 - 3 * o + 3 * r) * n + (3 * o - 6 * r)) * n + 3 * r) * n,
   gv = 1e-7,
   yv = 12;

function vv(n, r, o, a, l) {
   let c, f, h = 0;
   do f = r + (o - r) / 2, c = Qp(f, a, l) - n, c > 0 ? o = f : r = f; while (Math.abs(c) > gv && ++h < yv);
   return f
}

function Zi(n, r, o, a) {
   if (n === r && o === a) return Nt;
   const l = c => vv(c, 0, 1, n, o);
   return c => c === 0 || c === 1 ? c : Qp(l(c), r, a)
}
const qp = n => r => r <= .5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2,
   Jp = n => r => 1 - n(1 - r),
   em = Zi(.33, 1.53, .69, .99),
   Iu = Jp(em),
   tm = qp(Iu),
   nm = n => (n *= 2) < 1 ? .5 * Iu(n) : .5 * (2 - Math.pow(2, -10 * (n - 1))),
   Ou = n => 1 - Math.sin(Math.acos(n)),
   rm = Jp(Ou),
   im = qp(Ou),
   xv = Zi(.42, 0, 1, 1),
   wv = Zi(0, 0, .58, 1),
   om = Zi(.42, 0, .58, 1),
   kv = n => Array.isArray(n) && typeof n[0] != "number",
   sm = n => Array.isArray(n) && typeof n[0] == "number",
   Sv = {
      linear: Nt,
      easeIn: xv,
      easeInOut: om,
      easeOut: wv,
      circIn: Ou,
      circInOut: im,
      circOut: rm,
      backIn: Iu,
      backInOut: tm,
      backOut: em,
      anticipate: nm
   },
   Tv = n => typeof n == "string",
   xh = n => {
      if (sm(n)) {
         Lu(n.length === 4);
         const [r, o, a, l] = n;
         return Zi(r, o, a, l)
      } else if (Tv(n)) return Sv[n];
      return n
   },
   hs = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"],
   wh = {
      value: null
   };

function Cv(n, r) {
   let o = new Set,
      a = new Set,
      l = !1,
      c = !1;
   const f = new WeakSet;
   let h = {
         delta: 0,
         timestamp: 0,
         isProcessing: !1
      },
      p = 0;

   function m(x) {
      f.has(x) && (y.schedule(x), n()), p++, x(h)
   }
   const y = {
      schedule: (x, w = !1, C = !1) => {
         const N = C && l ? o : a;
         return w && f.add(x), N.has(x) || N.add(x), x
      },
      cancel: x => {
         a.delete(x), f.delete(x)
      },
      process: x => {
         if (h = x, l) {
            c = !0;
            return
         }
         l = !0, [o, a] = [a, o], o.forEach(m), r && wh.value && wh.value.frameloop[r].push(p), p = 0, o.clear(), l = !1, c && (c = !1, y.process(x))
      }
   };
   return y
}
const bv = 40;

function am(n, r) {
   let o = !1,
      a = !0;
   const l = {
         delta: 0,
         timestamp: 0,
         isProcessing: !1
      },
      c = () => o = !0,
      f = hs.reduce((_, W) => (_[W] = Cv(c, r ? W : void 0), _), {}),
      {
         setup: h,
         read: p,
         resolveKeyframes: m,
         preUpdate: y,
         update: x,
         preRender: w,
         render: C,
         postRender: E
      } = f,
      N = () => {
         const _ = an.useManualTiming ? l.timestamp : performance.now();
         o = !1, an.useManualTiming || (l.delta = a ? 1e3 / 60 : Math.max(Math.min(_ - l.timestamp, bv), 1)), l.timestamp = _, l.isProcessing = !0, h.process(l), p.process(l), m.process(l), y.process(l), x.process(l), w.process(l), C.process(l), E.process(l), l.isProcessing = !1, o && r && (a = !1, n(N))
      },
      M = () => {
         o = !0, a = !0, l.isProcessing || n(N)
      };
   return {
      schedule: hs.reduce((_, W) => {
         const $ = f[W];
         return _[W] = (J, oe = !1, z = !1) => (o || M(), $.schedule(J, oe, z)), _
      }, {}),
      cancel: _ => {
         for (let W = 0; W < hs.length; W++) f[hs[W]].cancel(_)
      },
      state: l,
      steps: f
   }
}
const {
   schedule: Re,
   cancel: Mn,
   state: qe,
   steps: Il
} = am(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Nt, !0);
let xs;

function Ev() {
   xs = void 0
}
const pt = {
      now: () => (xs === void 0 && pt.set(qe.isProcessing || an.useManualTiming ? qe.timestamp : performance.now()), xs),
      set: n => {
         xs = n, queueMicrotask(Ev)
      }
   },
   lm = n => r => typeof r == "string" && r.startsWith(n),
   Fu = lm("--"),
   Pv = lm("var(--"),
   zu = n => Pv(n) ? Nv.test(n.split("/*")[0].trim()) : !1,
   Nv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
   _r = {
      test: n => typeof n == "number",
      parse: parseFloat,
      transform: n => n
   },
   Ui = {
      ..._r,
      transform: n => sn(0, 1, n)
   },
   ps = {
      ..._r,
      default: 1
   },
   Li = n => Math.round(n * 1e5) / 1e5,
   Bu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function Rv(n) {
   return n == null
}
const jv = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
   Uu = (n, r) => o => !!(typeof o == "string" && jv.test(o) && o.startsWith(n) || r && !Rv(o) && Object.prototype.hasOwnProperty.call(o, r)),
   um = (n, r, o) => a => {
      if (typeof a != "string") return a;
      const [l, c, f, h] = a.match(Bu);
      return {
         [n]: parseFloat(l),
         [r]: parseFloat(c),
         [o]: parseFloat(f),
         alpha: h !== void 0 ? parseFloat(h) : 1
      }
   },
   Av = n => sn(0, 255, n),
   Ol = {
      ..._r,
      transform: n => Math.round(Av(n))
   },
   Jn = {
      test: Uu("rgb", "red"),
      parse: um("red", "green", "blue"),
      transform: ({
         red: n,
         green: r,
         blue: o,
         alpha: a = 1
      }) => "rgba(" + Ol.transform(n) + ", " + Ol.transform(r) + ", " + Ol.transform(o) + ", " + Li(Ui.transform(a)) + ")"
   };

function Mv(n) {
   let r = "",
      o = "",
      a = "",
      l = "";
   return n.length > 5 ? (r = n.substring(1, 3), o = n.substring(3, 5), a = n.substring(5, 7), l = n.substring(7, 9)) : (r = n.substring(1, 2), o = n.substring(2, 3), a = n.substring(3, 4), l = n.substring(4, 5), r += r, o += o, a += a, l += l), {
      red: parseInt(r, 16),
      green: parseInt(o, 16),
      blue: parseInt(a, 16),
      alpha: l ? parseInt(l, 16) / 255 : 1
   }
}
const nu = {
      test: Uu("#"),
      parse: Mv,
      transform: Jn.transform
   },
   Qi = n => ({
      test: r => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
      parse: parseFloat,
      transform: r => `${r}${n}`
   }),
   An = Qi("deg"),
   Ht = Qi("%"),
   se = Qi("px"),
   Dv = Qi("vh"),
   Lv = Qi("vw"),
   kh = {
      ...Ht,
      parse: n => Ht.parse(n) / 100,
      transform: n => Ht.transform(n * 100)
   },
   Rr = {
      test: Uu("hsl", "hue"),
      parse: um("hue", "saturation", "lightness"),
      transform: ({
         hue: n,
         saturation: r,
         lightness: o,
         alpha: a = 1
      }) => "hsla(" + Math.round(n) + ", " + Ht.transform(Li(r)) + ", " + Ht.transform(Li(o)) + ", " + Li(Ui.transform(a)) + ")"
   },
   Oe = {
      test: n => Jn.test(n) || nu.test(n) || Rr.test(n),
      parse: n => Jn.test(n) ? Jn.parse(n) : Rr.test(n) ? Rr.parse(n) : nu.parse(n),
      transform: n => typeof n == "string" ? n : n.hasOwnProperty("red") ? Jn.transform(n) : Rr.transform(n),
      getAnimatableNone: n => {
         const r = Oe.parse(n);
         return r.alpha = 0, Oe.transform(r)
      }
   },
   Vv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function _v(n) {
   var r, o;
   return isNaN(n) && typeof n == "string" && (((r = n.match(Bu)) == null ? void 0 : r.length) || 0) + (((o = n.match(Vv)) == null ? void 0 : o.length) || 0) > 0
}
const cm = "number",
   dm = "color",
   Iv = "var",
   Ov = "var(",
   Sh = "${}",
   Fv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function $i(n) {
   const r = n.toString(),
      o = [],
      a = {
         color: [],
         number: [],
         var: []
      },
      l = [];
   let c = 0;
   const h = r.replace(Fv, p => (Oe.test(p) ? (a.color.push(c), l.push(dm), o.push(Oe.parse(p))) : p.startsWith(Ov) ? (a.var.push(c), l.push(Iv), o.push(p)) : (a.number.push(c), l.push(cm), o.push(parseFloat(p))), ++c, Sh)).split(Sh);
   return {
      values: o,
      split: h,
      indexes: a,
      types: l
   }
}

function fm(n) {
   return $i(n).values
}

function hm(n) {
   const {
      split: r,
      types: o
   } = $i(n), a = r.length;
   return l => {
      let c = "";
      for (let f = 0; f < a; f++)
         if (c += r[f], l[f] !== void 0) {
            const h = o[f];
            h === cm ? c += Li(l[f]) : h === dm ? c += Oe.transform(l[f]) : c += l[f]
         } return c
   }
}
const zv = n => typeof n == "number" ? 0 : Oe.test(n) ? Oe.getAnimatableNone(n) : n;

function Bv(n) {
   const r = fm(n);
   return hm(n)(r.map(zv))
}
const Dn = {
   test: _v,
   parse: fm,
   createTransformer: hm,
   getAnimatableNone: Bv
};

function Fl(n, r, o) {
   return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? n + (r - n) * 6 * o : o < 1 / 2 ? r : o < 2 / 3 ? n + (r - n) * (2 / 3 - o) * 6 : n
}

function Uv({
   hue: n,
   saturation: r,
   lightness: o,
   alpha: a
}) {
   n /= 360, r /= 100, o /= 100;
   let l = 0,
      c = 0,
      f = 0;
   if (!r) l = c = f = o;
   else {
      const h = o < .5 ? o * (1 + r) : o + r - o * r,
         p = 2 * o - h;
      l = Fl(p, h, n + 1 / 3), c = Fl(p, h, n), f = Fl(p, h, n - 1 / 3)
   }
   return {
      red: Math.round(l * 255),
      green: Math.round(c * 255),
      blue: Math.round(f * 255),
      alpha: a
   }
}

function Ps(n, r) {
   return o => o > 0 ? r : n
}
const Ne = (n, r, o) => n + (r - n) * o,
   zl = (n, r, o) => {
      const a = n * n,
         l = o * (r * r - a) + a;
      return l < 0 ? 0 : Math.sqrt(l)
   },
   $v = [nu, Jn, Rr],
   Wv = n => $v.find(r => r.test(n));

function Th(n) {
   const r = Wv(n);
   if (!r) return !1;
   let o = r.parse(n);
   return r === Rr && (o = Uv(o)), o
}
const Ch = (n, r) => {
      const o = Th(n),
         a = Th(r);
      if (!o || !a) return Ps(n, r);
      const l = {
         ...o
      };
      return c => (l.red = zl(o.red, a.red, c), l.green = zl(o.green, a.green, c), l.blue = zl(o.blue, a.blue, c), l.alpha = Ne(o.alpha, a.alpha, c), Jn.transform(l))
   },
   ru = new Set(["none", "hidden"]);

function Hv(n, r) {
   return ru.has(n) ? o => o <= 0 ? n : r : o => o >= 1 ? r : n
}

function Kv(n, r) {
   return o => Ne(n, r, o)
}

function $u(n) {
   return typeof n == "number" ? Kv : typeof n == "string" ? zu(n) ? Ps : Oe.test(n) ? Ch : Xv : Array.isArray(n) ? pm : typeof n == "object" ? Oe.test(n) ? Ch : Gv : Ps
}

function pm(n, r) {
   const o = [...n],
      a = o.length,
      l = n.map((c, f) => $u(c)(c, r[f]));
   return c => {
      for (let f = 0; f < a; f++) o[f] = l[f](c);
      return o
   }
}

function Gv(n, r) {
   const o = {
         ...n,
         ...r
      },
      a = {};
   for (const l in o) n[l] !== void 0 && r[l] !== void 0 && (a[l] = $u(n[l])(n[l], r[l]));
   return l => {
      for (const c in a) o[c] = a[c](l);
      return o
   }
}

function Yv(n, r) {
   const o = [],
      a = {
         color: 0,
         var: 0,
         number: 0
      };
   for (let l = 0; l < r.values.length; l++) {
      const c = r.types[l],
         f = n.indexes[c][a[c]],
         h = n.values[f] ?? 0;
      o[l] = h, a[c]++
   }
   return o
}
const Xv = (n, r) => {
   const o = Dn.createTransformer(r),
      a = $i(n),
      l = $i(r);
   return a.indexes.var.length === l.indexes.var.length && a.indexes.color.length === l.indexes.color.length && a.indexes.number.length >= l.indexes.number.length ? ru.has(n) && !l.values.length || ru.has(r) && !a.values.length ? Hv(n, r) : Xi(pm(Yv(a, l), l.values), o) : Ps(n, r)
};

function mm(n, r, o) {
   return typeof n == "number" && typeof r == "number" && typeof o == "number" ? Ne(n, r, o) : $u(n)(n, r)
}
const Zv = n => {
      const r = ({
         timestamp: o
      }) => n(o);
      return {
         start: (o = !0) => Re.update(r, o),
         stop: () => Mn(r),
         now: () => qe.isProcessing ? qe.timestamp : pt.now()
      }
   },
   gm = (n, r, o = 10) => {
      let a = "";
      const l = Math.max(Math.round(r / o), 2);
      for (let c = 0; c < l; c++) a += Math.round(n(c / (l - 1)) * 1e4) / 1e4 + ", ";
      return `linear(${a.substring(0,a.length-2)})`
   },
   Ns = 2e4;

function Wu(n) {
   let r = 0;
   const o = 50;
   let a = n.next(r);
   for (; !a.done && r < Ns;) r += o, a = n.next(r);
   return r >= Ns ? 1 / 0 : r
}

function Qv(n, r = 100, o) {
   const a = o({
         ...n,
         keyframes: [0, r]
      }),
      l = Math.min(Wu(a), Ns);
   return {
      type: "keyframes",
      ease: c => a.next(l * c).value / r,
      duration: Wt(l)
   }
}
const qv = 5;

function ym(n, r, o) {
   const a = Math.max(r - qv, 0);
   return Zp(o - n(a), r - a)
}
const Me = {
      stiffness: 100,
      damping: 10,
      mass: 1,
      velocity: 0,
      duration: 800,
      bounce: .3,
      visualDuration: .3,
      restSpeed: {
         granular: .01,
         default: 2
      },
      restDelta: {
         granular: .005,
         default: .5
      },
      minDuration: .01,
      maxDuration: 10,
      minDamping: .05,
      maxDamping: 1
   },
   Bl = .001;

function Jv({
   duration: n = Me.duration,
   bounce: r = Me.bounce,
   velocity: o = Me.velocity,
   mass: a = Me.mass
}) {
   let l, c, f = 1 - r;
   f = sn(Me.minDamping, Me.maxDamping, f), n = sn(Me.minDuration, Me.maxDuration, Wt(n)), f < 1 ? (l = m => {
      const y = m * f,
         x = y * n,
         w = y - o,
         C = iu(m, f),
         E = Math.exp(-x);
      return Bl - w / C * E
   }, c = m => {
      const x = m * f * n,
         w = x * o + o,
         C = Math.pow(f, 2) * Math.pow(m, 2) * n,
         E = Math.exp(-x),
         N = iu(Math.pow(m, 2), f);
      return (-l(m) + Bl > 0 ? -1 : 1) * ((w - C) * E) / N
   }) : (l = m => {
      const y = Math.exp(-m * n),
         x = (m - o) * n + 1;
      return -Bl + y * x
   }, c = m => {
      const y = Math.exp(-m * n),
         x = (o - m) * (n * n);
      return y * x
   });
   const h = 5 / n,
      p = tx(l, c, h);
   if (n = $t(n), isNaN(p)) return {
      stiffness: Me.stiffness,
      damping: Me.damping,
      duration: n
   }; {
      const m = Math.pow(p, 2) * a;
      return {
         stiffness: m,
         damping: f * 2 * Math.sqrt(a * m),
         duration: n
      }
   }
}
const ex = 12;

function tx(n, r, o) {
   let a = o;
   for (let l = 1; l < ex; l++) a = a - n(a) / r(a);
   return a
}

function iu(n, r) {
   return n * Math.sqrt(1 - r * r)
}
const nx = ["duration", "bounce"],
   rx = ["stiffness", "damping", "mass"];

function bh(n, r) {
   return r.some(o => n[o] !== void 0)
}

function ix(n) {
   let r = {
      velocity: Me.velocity,
      stiffness: Me.stiffness,
      damping: Me.damping,
      mass: Me.mass,
      isResolvedFromDuration: !1,
      ...n
   };
   if (!bh(n, rx) && bh(n, nx))
      if (n.visualDuration) {
         const o = n.visualDuration,
            a = 2 * Math.PI / (o * 1.2),
            l = a * a,
            c = 2 * sn(.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(l);
         r = {
            ...r,
            mass: Me.mass,
            stiffness: l,
            damping: c
         }
      } else {
         const o = Jv(n);
         r = {
            ...r,
            ...o,
            mass: Me.mass
         }, r.isResolvedFromDuration = !0
      } return r
}

function Rs(n = Me.visualDuration, r = Me.bounce) {
   const o = typeof n != "object" ? {
      visualDuration: n,
      keyframes: [0, 1],
      bounce: r
   } : n;
   let {
      restSpeed: a,
      restDelta: l
   } = o;
   const c = o.keyframes[0],
      f = o.keyframes[o.keyframes.length - 1],
      h = {
         done: !1,
         value: c
      },
      {
         stiffness: p,
         damping: m,
         mass: y,
         duration: x,
         velocity: w,
         isResolvedFromDuration: C
      } = ix({
         ...o,
         velocity: -Wt(o.velocity || 0)
      }),
      E = w || 0,
      N = m / (2 * Math.sqrt(p * y)),
      M = f - c,
      j = Wt(Math.sqrt(p / y)),
      V = Math.abs(M) < 5;
   a || (a = V ? Me.restSpeed.granular : Me.restSpeed.default), l || (l = V ? Me.restDelta.granular : Me.restDelta.default);
   let _;
   if (N < 1) {
      const $ = iu(j, N);
      _ = J => {
         const oe = Math.exp(-N * j * J);
         return f - oe * ((E + N * j * M) / $ * Math.sin($ * J) + M * Math.cos($ * J))
      }
   } else if (N === 1) _ = $ => f - Math.exp(-j * $) * (M + (E + j * M) * $);
   else {
      const $ = j * Math.sqrt(N * N - 1);
      _ = J => {
         const oe = Math.exp(-N * j * J),
            z = Math.min($ * J, 300);
         return f - oe * ((E + N * j * M) * Math.sinh(z) + $ * M * Math.cosh(z)) / $
      }
   }
   const W = {
      calculatedDuration: C && x || null,
      next: $ => {
         const J = _($);
         if (C) h.done = $ >= x;
         else {
            let oe = $ === 0 ? E : 0;
            N < 1 && (oe = $ === 0 ? $t(E) : ym(_, $, J));
            const z = Math.abs(oe) <= a,
               ae = Math.abs(f - J) <= l;
            h.done = z && ae
         }
         return h.value = h.done ? f : J, h
      },
      toString: () => {
         const $ = Math.min(Wu(W), Ns),
            J = gm(oe => W.next($ * oe).value, $, 30);
         return $ + "ms " + J
      },
      toTransition: () => {}
   };
   return W
}
Rs.applyToOptions = n => {
   const r = Qv(n, 100, Rs);
   return n.ease = r.ease, n.duration = $t(r.duration), n.type = "keyframes", n
};

function ou({
   keyframes: n,
   velocity: r = 0,
   power: o = .8,
   timeConstant: a = 325,
   bounceDamping: l = 10,
   bounceStiffness: c = 500,
   modifyTarget: f,
   min: h,
   max: p,
   restDelta: m = .5,
   restSpeed: y
}) {
   const x = n[0],
      w = {
         done: !1,
         value: x
      },
      C = z => h !== void 0 && z < h || p !== void 0 && z > p,
      E = z => h === void 0 ? p : p === void 0 || Math.abs(h - z) < Math.abs(p - z) ? h : p;
   let N = o * r;
   const M = x + N,
      j = f === void 0 ? M : f(M);
   j !== M && (N = j - x);
   const V = z => -N * Math.exp(-z / a),
      _ = z => j + V(z),
      W = z => {
         const ae = V(z),
            me = _(z);
         w.done = Math.abs(ae) <= m, w.value = w.done ? j : me
      };
   let $, J;
   const oe = z => {
      C(w.value) && ($ = z, J = Rs({
         keyframes: [w.value, E(w.value)],
         velocity: ym(_, z, w.value),
         damping: l,
         stiffness: c,
         restDelta: m,
         restSpeed: y
      }))
   };
   return oe(0), {
      calculatedDuration: null,
      next: z => {
         let ae = !1;
         return !J && $ === void 0 && (ae = !0, W(z), oe(z)), $ !== void 0 && z >= $ ? J.next(z - $) : (!ae && W(z), w)
      }
   }
}

function ox(n, r, o) {
   const a = [],
      l = o || an.mix || mm,
      c = n.length - 1;
   for (let f = 0; f < c; f++) {
      let h = l(n[f], n[f + 1]);
      if (r) {
         const p = Array.isArray(r) ? r[f] || Nt : r;
         h = Xi(p, h)
      }
      a.push(h)
   }
   return a
}

function sx(n, r, {
   clamp: o = !0,
   ease: a,
   mixer: l
} = {}) {
   const c = n.length;
   if (Lu(c === r.length), c === 1) return () => r[0];
   if (c === 2 && r[0] === r[1]) return () => r[1];
   const f = n[0] === n[1];
   n[0] > n[c - 1] && (n = [...n].reverse(), r = [...r].reverse());
   const h = ox(r, a, l),
      p = h.length,
      m = y => {
         if (f && y < n[0]) return r[0];
         let x = 0;
         if (p > 1)
            for (; x < n.length - 2 && !(y < n[x + 1]); x++);
         const w = Bi(n[x], n[x + 1], y);
         return h[x](w)
      };
   return o ? y => m(sn(n[0], n[c - 1], y)) : m
}

function ax(n, r) {
   const o = n[n.length - 1];
   for (let a = 1; a <= r; a++) {
      const l = Bi(0, r, a);
      n.push(Ne(o, 1, l))
   }
}

function lx(n) {
   const r = [0];
   return ax(r, n.length - 1), r
}

function ux(n, r) {
   return n.map(o => o * r)
}

function cx(n, r) {
   return n.map(() => r || om).splice(0, n.length - 1)
}

function Vi({
   duration: n = 300,
   keyframes: r,
   times: o,
   ease: a = "easeInOut"
}) {
   const l = kv(a) ? a.map(xh) : xh(a),
      c = {
         done: !1,
         value: r[0]
      },
      f = ux(o && o.length === r.length ? o : lx(r), n),
      h = sx(f, r, {
         ease: Array.isArray(l) ? l : cx(r, l)
      });
   return {
      calculatedDuration: n,
      next: p => (c.value = h(p), c.done = p >= n, c)
   }
}
const dx = n => n !== null;

function Hu(n, {
   repeat: r,
   repeatType: o = "loop"
}, a, l = 1) {
   const c = n.filter(dx),
      h = l < 0 || r && o !== "loop" && r % 2 === 1 ? 0 : c.length - 1;
   return !h || a === void 0 ? c[h] : a
}
const fx = {
   decay: ou,
   inertia: ou,
   tween: Vi,
   keyframes: Vi,
   spring: Rs
};

function vm(n) {
   typeof n.type == "string" && (n.type = fx[n.type])
}
class Ku {
   constructor() {
      this.updateFinished()
   }
   get finished() {
      return this._finished
   }
   updateFinished() {
      this._finished = new Promise(r => {
         this.resolve = r
      })
   }
   notifyFinished() {
      this.resolve()
   }
   then(r, o) {
      return this.finished.then(r, o)
   }
}
const hx = n => n / 100;
class Gu extends Ku {
   constructor(r) {
      super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
         var a, l;
         const {
            motionValue: o
         } = this.options;
         o && o.updatedAt !== pt.now() && this.tick(pt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (l = (a = this.options).onStop) == null || l.call(a))
      }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause()
   }
   initAnimation() {
      const {
         options: r
      } = this;
      vm(r);
      const {
         type: o = Vi,
         repeat: a = 0,
         repeatDelay: l = 0,
         repeatType: c,
         velocity: f = 0
      } = r;
      let {
         keyframes: h
      } = r;
      const p = o || Vi;
      p !== Vi && typeof h[0] != "number" && (this.mixKeyframes = Xi(hx, mm(h[0], h[1])), h = [0, 100]);
      const m = p({
         ...r,
         keyframes: h
      });
      c === "mirror" && (this.mirroredGenerator = p({
         ...r,
         keyframes: [...h].reverse(),
         velocity: -f
      })), m.calculatedDuration === null && (m.calculatedDuration = Wu(m));
      const {
         calculatedDuration: y
      } = m;
      this.calculatedDuration = y, this.resolvedDuration = y + l, this.totalDuration = this.resolvedDuration * (a + 1) - l, this.generator = m
   }
   updateTime(r) {
      const o = Math.round(r - this.startTime) * this.playbackSpeed;
      this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o
   }
   tick(r, o = !1) {
      const {
         generator: a,
         totalDuration: l,
         mixKeyframes: c,
         mirroredGenerator: f,
         resolvedDuration: h,
         calculatedDuration: p
      } = this;
      if (this.startTime === null) return a.next(0);
      const {
         delay: m = 0,
         keyframes: y,
         repeat: x,
         repeatType: w,
         repeatDelay: C,
         type: E,
         onUpdate: N,
         finalKeyframe: M
      } = this.options;
      this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - l / this.speed, this.startTime)), o ? this.currentTime = r : this.updateTime(r);
      const j = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1),
         V = this.playbackSpeed >= 0 ? j < 0 : j > l;
      this.currentTime = Math.max(j, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = l);
      let _ = this.currentTime,
         W = a;
      if (x) {
         const z = Math.min(this.currentTime, l) / h;
         let ae = Math.floor(z),
            me = z % 1;
         !me && z >= 1 && (me = 1), me === 1 && ae--, ae = Math.min(ae, x + 1), !!(ae % 2) && (w === "reverse" ? (me = 1 - me, C && (me -= C / h)) : w === "mirror" && (W = f)), _ = sn(0, 1, me) * h
      }
      const $ = V ? {
         done: !1,
         value: y[0]
      } : W.next(_);
      c && ($.value = c($.value));
      let {
         done: J
      } = $;
      !V && p !== null && (J = this.playbackSpeed >= 0 ? this.currentTime >= l : this.currentTime <= 0);
      const oe = this.holdTime === null && (this.state === "finished" || this.state === "running" && J);
      return oe && E !== ou && ($.value = Hu(y, this.options, M, this.speed)), N && N($.value), oe && this.finish(), $
   }
   then(r, o) {
      return this.finished.then(r, o)
   }
   get duration() {
      return Wt(this.calculatedDuration)
   }
   get time() {
      return Wt(this.currentTime)
   }
   set time(r) {
      var o;
      r = $t(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), (o = this.driver) == null || o.start(!1)
   }
   get speed() {
      return this.playbackSpeed
   }
   set speed(r) {
      this.updateTime(pt.now());
      const o = this.playbackSpeed !== r;
      this.playbackSpeed = r, o && (this.time = Wt(this.currentTime))
   }
   play() {
      var l, c;
      if (this.isStopped) return;
      const {
         driver: r = Zv,
         startTime: o
      } = this.options;
      this.driver || (this.driver = r(f => this.tick(f))), (c = (l = this.options).onPlay) == null || c.call(l);
      const a = this.driver.now();
      this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = o ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
   }
   pause() {
      this.state = "paused", this.updateTime(pt.now()), this.holdTime = this.currentTime
   }
   complete() {
      this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
   }
   finish() {
      var r, o;
      this.notifyFinished(), this.teardown(), this.state = "finished", (o = (r = this.options).onComplete) == null || o.call(r)
   }
   cancel() {
      var r, o;
      this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (o = (r = this.options).onCancel) == null || o.call(r)
   }
   teardown() {
      this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
   }
   stopDriver() {
      this.driver && (this.driver.stop(), this.driver = void 0)
   }
   sample(r) {
      return this.startTime = 0, this.tick(r, !0)
   }
   attachTimeline(r) {
      var o;
      return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (o = this.driver) == null || o.stop(), r.observe(this)
   }
}

function px(n) {
   for (let r = 1; r < n.length; r++) n[r] ?? (n[r] = n[r - 1])
}
const er = n => n * 180 / Math.PI,
   su = n => {
      const r = er(Math.atan2(n[1], n[0]));
      return au(r)
   },
   mx = {
      x: 4,
      y: 5,
      translateX: 4,
      translateY: 5,
      scaleX: 0,
      scaleY: 3,
      scale: n => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
      rotate: su,
      rotateZ: su,
      skewX: n => er(Math.atan(n[1])),
      skewY: n => er(Math.atan(n[2])),
      skew: n => (Math.abs(n[1]) + Math.abs(n[2])) / 2
   },
   au = n => (n = n % 360, n < 0 && (n += 360), n),
   Eh = su,
   Ph = n => Math.sqrt(n[0] * n[0] + n[1] * n[1]),
   Nh = n => Math.sqrt(n[4] * n[4] + n[5] * n[5]),
   gx = {
      x: 12,
      y: 13,
      z: 14,
      translateX: 12,
      translateY: 13,
      translateZ: 14,
      scaleX: Ph,
      scaleY: Nh,
      scale: n => (Ph(n) + Nh(n)) / 2,
      rotateX: n => au(er(Math.atan2(n[6], n[5]))),
      rotateY: n => au(er(Math.atan2(-n[2], n[0]))),
      rotateZ: Eh,
      rotate: Eh,
      skewX: n => er(Math.atan(n[4])),
      skewY: n => er(Math.atan(n[1])),
      skew: n => (Math.abs(n[1]) + Math.abs(n[4])) / 2
   };

function lu(n) {
   return n.includes("scale") ? 1 : 0
}

function uu(n, r) {
   if (!n || n === "none") return lu(r);
   const o = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
   let a, l;
   if (o) a = gx, l = o;
   else {
      const h = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
      a = mx, l = h
   }
   if (!l) return lu(r);
   const c = a[r],
      f = l[1].split(",").map(vx);
   return typeof c == "function" ? c(f) : f[c]
}
const yx = (n, r) => {
   const {
      transform: o = "none"
   } = getComputedStyle(n);
   return uu(o, r)
};

function vx(n) {
   return parseFloat(n.trim())
}
const Ir = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
   Or = new Set(Ir),
   Rh = n => n === _r || n === se,
   xx = new Set(["x", "y", "z"]),
   wx = Ir.filter(n => !xx.has(n));

function kx(n) {
   const r = [];
   return wx.forEach(o => {
      const a = n.getValue(o);
      a !== void 0 && (r.push([o, a.get()]), a.set(o.startsWith("scale") ? 1 : 0))
   }), r
}
const tr = {
   width: ({
      x: n
   }, {
      paddingLeft: r = "0",
      paddingRight: o = "0"
   }) => n.max - n.min - parseFloat(r) - parseFloat(o),
   height: ({
      y: n
   }, {
      paddingTop: r = "0",
      paddingBottom: o = "0"
   }) => n.max - n.min - parseFloat(r) - parseFloat(o),
   top: (n, {
      top: r
   }) => parseFloat(r),
   left: (n, {
      left: r
   }) => parseFloat(r),
   bottom: ({
      y: n
   }, {
      top: r
   }) => parseFloat(r) + (n.max - n.min),
   right: ({
      x: n
   }, {
      left: r
   }) => parseFloat(r) + (n.max - n.min),
   x: (n, {
      transform: r
   }) => uu(r, "x"),
   y: (n, {
      transform: r
   }) => uu(r, "y")
};
tr.translateX = tr.x;
tr.translateY = tr.y;
const nr = new Set;
let cu = !1,
   du = !1,
   fu = !1;

function xm() {
   if (du) {
      const n = Array.from(nr).filter(a => a.needsMeasurement),
         r = new Set(n.map(a => a.element)),
         o = new Map;
      r.forEach(a => {
         const l = kx(a);
         l.length && (o.set(a, l), a.render())
      }), n.forEach(a => a.measureInitialState()), r.forEach(a => {
         a.render();
         const l = o.get(a);
         l && l.forEach(([c, f]) => {
            var h;
            (h = a.getValue(c)) == null || h.set(f)
         })
      }), n.forEach(a => a.measureEndState()), n.forEach(a => {
         a.suspendedScrollY !== void 0 && window.scrollTo(0, a.suspendedScrollY)
      })
   }
   du = !1, cu = !1, nr.forEach(n => n.complete(fu)), nr.clear()
}

function wm() {
   nr.forEach(n => {
      n.readKeyframes(), n.needsMeasurement && (du = !0)
   })
}

function Sx() {
   fu = !0, wm(), xm(), fu = !1
}
class Yu {
   constructor(r, o, a, l, c, f = !1) {
      this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = o, this.name = a, this.motionValue = l, this.element = c, this.isAsync = f
   }
   scheduleResolve() {
      this.state = "scheduled", this.isAsync ? (nr.add(this), cu || (cu = !0, Re.read(wm), Re.resolveKeyframes(xm))) : (this.readKeyframes(), this.complete())
   }
   readKeyframes() {
      const {
         unresolvedKeyframes: r,
         name: o,
         element: a,
         motionValue: l
      } = this;
      if (r[0] === null) {
         const c = l == null ? void 0 : l.get(),
            f = r[r.length - 1];
         if (c !== void 0) r[0] = c;
         else if (a && o) {
            const h = a.readValue(o, f);
            h != null && (r[0] = h)
         }
         r[0] === void 0 && (r[0] = f), l && c === void 0 && l.set(r[0])
      }
      px(r)
   }
   setFinalKeyframe() {}
   measureInitialState() {}
   renderEndStyles() {}
   measureEndState() {}
   complete(r = !1) {
      this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, r), nr.delete(this)
   }
   cancel() {
      this.state === "scheduled" && (nr.delete(this), this.state = "pending")
   }
   resume() {
      this.state === "pending" && this.scheduleResolve()
   }
}
const Tx = n => n.startsWith("--");

function Cx(n, r, o) {
   Tx(r) ? n.style.setProperty(r, o) : n.style[r] = o
}
const bx = Vu(() => window.ScrollTimeline !== void 0),
   Ex = {};

function Px(n, r) {
   const o = Vu(n);
   return () => Ex[r] ?? o()
}
const km = Px(() => {
      try {
         document.createElement("div").animate({
            opacity: 0
         }, {
            easing: "linear(0, 1)"
         })
      } catch {
         return !1
      }
      return !0
   }, "linearEasing"),
   Di = ([n, r, o, a]) => `cubic-bezier(${n}, ${r}, ${o}, ${a})`,
   jh = {
      linear: "linear",
      ease: "ease",
      easeIn: "ease-in",
      easeOut: "ease-out",
      easeInOut: "ease-in-out",
      circIn: Di([0, .65, .55, 1]),
      circOut: Di([.55, 0, 1, .45]),
      backIn: Di([.31, .01, .66, -.59]),
      backOut: Di([.33, 1.53, .69, .99])
   };

function Sm(n, r) {
   if (n) return typeof n == "function" ? km() ? gm(n, r) : "ease-out" : sm(n) ? Di(n) : Array.isArray(n) ? n.map(o => Sm(o, r) || jh.easeOut) : jh[n]
}

function Nx(n, r, o, {
   delay: a = 0,
   duration: l = 300,
   repeat: c = 0,
   repeatType: f = "loop",
   ease: h = "easeOut",
   times: p
} = {}, m = void 0) {
   const y = {
      [r]: o
   };
   p && (y.offset = p);
   const x = Sm(h, l);
   Array.isArray(x) && (y.easing = x);
   const w = {
      delay: a,
      duration: l,
      easing: Array.isArray(x) ? "linear" : x,
      fill: "both",
      iterations: c + 1,
      direction: f === "reverse" ? "alternate" : "normal"
   };
   return m && (w.pseudoElement = m), n.animate(y, w)
}

function Tm(n) {
   return typeof n == "function" && "applyToOptions" in n
}

function Rx({
   type: n,
   ...r
}) {
   return Tm(n) && km() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r)
}
class jx extends Ku {
   constructor(r) {
      if (super(), this.finishedTime = null, this.isStopped = !1, !r) return;
      const {
         element: o,
         name: a,
         keyframes: l,
         pseudoElement: c,
         allowFlatten: f = !1,
         finalKeyframe: h,
         onComplete: p
      } = r;
      this.isPseudoElement = !!c, this.allowFlatten = f, this.options = r, Lu(typeof r.type != "string");
      const m = Rx(r);
      this.animation = Nx(o, a, l, m, c), m.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
         if (this.finishedTime = this.time, !c) {
            const y = Hu(l, this.options, h, this.speed);
            this.updateMotionValue ? this.updateMotionValue(y) : Cx(o, a, y), this.animation.cancel()
         }
         p == null || p(), this.notifyFinished()
      }
   }
   play() {
      this.isStopped || (this.animation.play(), this.state === "finished" && this.updateFinished())
   }
   pause() {
      this.animation.pause()
   }
   complete() {
      var r, o;
      (o = (r = this.animation).finish) == null || o.call(r)
   }
   cancel() {
      try {
         this.animation.cancel()
      } catch {}
   }
   stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      const {
         state: r
      } = this;
      r === "idle" || r === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
   }
   commitStyles() {
      var r, o;
      this.isPseudoElement || (o = (r = this.animation).commitStyles) == null || o.call(r)
   }
   get duration() {
      var o, a;
      const r = ((a = (o = this.animation.effect) == null ? void 0 : o.getComputedTiming) == null ? void 0 : a.call(o).duration) || 0;
      return Wt(Number(r))
   }
   get time() {
      return Wt(Number(this.animation.currentTime) || 0)
   }
   set time(r) {
      this.finishedTime = null, this.animation.currentTime = $t(r)
   }
   get speed() {
      return this.animation.playbackRate
   }
   set speed(r) {
      r < 0 && (this.finishedTime = null), this.animation.playbackRate = r
   }
   get state() {
      return this.finishedTime !== null ? "finished" : this.animation.playState
   }
   get startTime() {
      return Number(this.animation.startTime)
   }
   set startTime(r) {
      this.animation.startTime = r
   }
   attachTimeline({
      timeline: r,
      observe: o
   }) {
      var a;
      return this.allowFlatten && ((a = this.animation.effect) == null || a.updateTiming({
         easing: "linear"
      })), this.animation.onfinish = null, r && bx() ? (this.animation.timeline = r, Nt) : o(this)
   }
}
const Cm = {
   anticipate: nm,
   backInOut: tm,
   circInOut: im
};

function Ax(n) {
   return n in Cm
}

function Mx(n) {
   typeof n.ease == "string" && Ax(n.ease) && (n.ease = Cm[n.ease])
}
const Ah = 10;
class Dx extends jx {
   constructor(r) {
      Mx(r), vm(r), super(r), r.startTime && (this.startTime = r.startTime), this.options = r
   }
   updateMotionValue(r) {
      const {
         motionValue: o,
         onUpdate: a,
         onComplete: l,
         element: c,
         ...f
      } = this.options;
      if (!o) return;
      if (r !== void 0) {
         o.set(r);
         return
      }
      const h = new Gu({
            ...f,
            autoplay: !1
         }),
         p = $t(this.finishedTime ?? this.time);
      o.setWithVelocity(h.sample(p - Ah).value, h.sample(p).value, Ah), h.stop()
   }
}
const Mh = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && (Dn.test(n) || n === "0") && !n.startsWith("url("));

function Lx(n) {
   const r = n[0];
   if (n.length === 1) return !0;
   for (let o = 0; o < n.length; o++)
      if (n[o] !== r) return !0
}

function Vx(n, r, o, a) {
   const l = n[0];
   if (l === null) return !1;
   if (r === "display" || r === "visibility") return !0;
   const c = n[n.length - 1],
      f = Mh(l, r),
      h = Mh(c, r);
   return !f || !h ? !1 : Lx(n) || (o === "spring" || Tm(o)) && a
}

function bm(n) {
   return Yp(n) && "offsetHeight" in n
}
const _x = new Set(["opacity", "clipPath", "filter", "transform"]),
   Ix = Vu(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function Ox(n) {
   var m;
   const {
      motionValue: r,
      name: o,
      repeatDelay: a,
      repeatType: l,
      damping: c,
      type: f
   } = n;
   if (!bm((m = r == null ? void 0 : r.owner) == null ? void 0 : m.current)) return !1;
   const {
      onUpdate: h,
      transformTemplate: p
   } = r.owner.getProps();
   return Ix() && o && _x.has(o) && (o !== "transform" || !p) && !h && !a && l !== "mirror" && c !== 0 && f !== "inertia"
}
const Fx = 40;
class zx extends Ku {
   constructor({
      autoplay: r = !0,
      delay: o = 0,
      type: a = "keyframes",
      repeat: l = 0,
      repeatDelay: c = 0,
      repeatType: f = "loop",
      keyframes: h,
      name: p,
      motionValue: m,
      element: y,
      ...x
   }) {
      var E;
      super(), this.stop = () => {
         var N, M;
         this._animation && (this._animation.stop(), (N = this.stopTimeline) == null || N.call(this)), (M = this.keyframeResolver) == null || M.cancel()
      }, this.createdAt = pt.now();
      const w = {
            autoplay: r,
            delay: o,
            type: a,
            repeat: l,
            repeatDelay: c,
            repeatType: f,
            name: p,
            motionValue: m,
            element: y,
            ...x
         },
         C = (y == null ? void 0 : y.KeyframeResolver) || Yu;
      this.keyframeResolver = new C(h, (N, M, j) => this.onKeyframesResolved(N, M, w, !j), p, m, y), (E = this.keyframeResolver) == null || E.scheduleResolve()
   }
   onKeyframesResolved(r, o, a, l) {
      this.keyframeResolver = void 0;
      const {
         name: c,
         type: f,
         velocity: h,
         delay: p,
         isHandoff: m,
         onUpdate: y
      } = a;
      this.resolvedAt = pt.now(), Vx(r, c, f, h) || ((an.instantAnimations || !p) && (y == null || y(Hu(r, a, o))), r[0] = r[r.length - 1], a.duration = 0, a.repeat = 0);
      const w = {
            startTime: l ? this.resolvedAt ? this.resolvedAt - this.createdAt > Fx ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: o,
            ...a,
            keyframes: r
         },
         C = !m && Ox(w) ? new Dx({
            ...w,
            element: w.motionValue.owner.current
         }) : new Gu(w);
      C.finished.then(() => this.notifyFinished()).catch(Nt), this.pendingTimeline && (this.stopTimeline = C.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = C
   }
   get finished() {
      return this._animation ? this.animation.finished : this._finished
   }
   then(r, o) {
      return this.finished.finally(r).then(() => {})
   }
   get animation() {
      var r;
      return this._animation || ((r = this.keyframeResolver) == null || r.resume(), Sx()), this._animation
   }
   get duration() {
      return this.animation.duration
   }
   get time() {
      return this.animation.time
   }
   set time(r) {
      this.animation.time = r
   }
   get speed() {
      return this.animation.speed
   }
   get state() {
      return this.animation.state
   }
   set speed(r) {
      this.animation.speed = r
   }
   get startTime() {
      return this.animation.startTime
   }
   attachTimeline(r) {
      return this._animation ? this.stopTimeline = this.animation.attachTimeline(r) : this.pendingTimeline = r, () => this.stop()
   }
   play() {
      this.animation.play()
   }
   pause() {
      this.animation.pause()
   }
   complete() {
      this.animation.complete()
   }
   cancel() {
      var r;
      this._animation && this.animation.cancel(), (r = this.keyframeResolver) == null || r.cancel()
   }
}
const Bx = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function Ux(n) {
   const r = Bx.exec(n);
   if (!r) return [, ];
   const [, o, a, l] = r;
   return [`--${o??a}`, l]
}

function Em(n, r, o = 1) {
   const [a, l] = Ux(n);
   if (!a) return;
   const c = window.getComputedStyle(r).getPropertyValue(a);
   if (c) {
      const f = c.trim();
      return Gp(f) ? parseFloat(f) : f
   }
   return zu(l) ? Em(l, r, o + 1) : l
}

function Xu(n, r) {
   return (n == null ? void 0 : n[r]) ?? (n == null ? void 0 : n.default) ?? n
}
const Pm = new Set(["width", "height", "top", "left", "right", "bottom", ...Ir]),
   $x = {
      test: n => n === "auto",
      parse: n => n
   },
   Nm = n => r => r.test(n),
   Rm = [_r, se, Ht, An, Lv, Dv, $x],
   Dh = n => Rm.find(Nm(n));

function Wx(n) {
   return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || Xp(n) : !0
}
const Hx = new Set(["brightness", "contrast", "saturate", "opacity"]);

function Kx(n) {
   const [r, o] = n.slice(0, -1).split("(");
   if (r === "drop-shadow") return n;
   const [a] = o.match(Bu) || [];
   if (!a) return n;
   const l = o.replace(a, "");
   let c = Hx.has(r) ? 1 : 0;
   return a !== o && (c *= 100), r + "(" + c + l + ")"
}
const Gx = /\b([a-z-]*)\(.*?\)/gu,
   hu = {
      ...Dn,
      getAnimatableNone: n => {
         const r = n.match(Gx);
         return r ? r.map(Kx).join(" ") : n
      }
   },
   Lh = {
      ..._r,
      transform: Math.round
   },
   Yx = {
      rotate: An,
      rotateX: An,
      rotateY: An,
      rotateZ: An,
      scale: ps,
      scaleX: ps,
      scaleY: ps,
      scaleZ: ps,
      skew: An,
      skewX: An,
      skewY: An,
      distance: se,
      translateX: se,
      translateY: se,
      translateZ: se,
      x: se,
      y: se,
      z: se,
      perspective: se,
      transformPerspective: se,
      opacity: Ui,
      originX: kh,
      originY: kh,
      originZ: se
   },
   Zu = {
      borderWidth: se,
      borderTopWidth: se,
      borderRightWidth: se,
      borderBottomWidth: se,
      borderLeftWidth: se,
      borderRadius: se,
      radius: se,
      borderTopLeftRadius: se,
      borderTopRightRadius: se,
      borderBottomRightRadius: se,
      borderBottomLeftRadius: se,
      width: se,
      maxWidth: se,
      height: se,
      maxHeight: se,
      top: se,
      right: se,
      bottom: se,
      left: se,
      padding: se,
      paddingTop: se,
      paddingRight: se,
      paddingBottom: se,
      paddingLeft: se,
      margin: se,
      marginTop: se,
      marginRight: se,
      marginBottom: se,
      marginLeft: se,
      backgroundPositionX: se,
      backgroundPositionY: se,
      ...Yx,
      zIndex: Lh,
      fillOpacity: Ui,
      strokeOpacity: Ui,
      numOctaves: Lh
   },
   Xx = {
      ...Zu,
      color: Oe,
      backgroundColor: Oe,
      outlineColor: Oe,
      fill: Oe,
      stroke: Oe,
      borderColor: Oe,
      borderTopColor: Oe,
      borderRightColor: Oe,
      borderBottomColor: Oe,
      borderLeftColor: Oe,
      filter: hu,
      WebkitFilter: hu
   },
   jm = n => Xx[n];

function Am(n, r) {
   let o = jm(n);
   return o !== hu && (o = Dn), o.getAnimatableNone ? o.getAnimatableNone(r) : void 0
}
const Zx = new Set(["auto", "none", "0"]);

function Qx(n, r, o) {
   let a = 0,
      l;
   for (; a < n.length && !l;) {
      const c = n[a];
      typeof c == "string" && !Zx.has(c) && $i(c).values.length && (l = n[a]), a++
   }
   if (l && o)
      for (const c of r) n[c] = Am(o, l)
}
class qx extends Yu {
   constructor(r, o, a, l, c) {
      super(r, o, a, l, c, !0)
   }
   readKeyframes() {
      const {
         unresolvedKeyframes: r,
         element: o,
         name: a
      } = this;
      if (!o || !o.current) return;
      super.readKeyframes();
      for (let p = 0; p < r.length; p++) {
         let m = r[p];
         if (typeof m == "string" && (m = m.trim(), zu(m))) {
            const y = Em(m, o.current);
            y !== void 0 && (r[p] = y), p === r.length - 1 && (this.finalKeyframe = m)
         }
      }
      if (this.resolveNoneKeyframes(), !Pm.has(a) || r.length !== 2) return;
      const [l, c] = r, f = Dh(l), h = Dh(c);
      if (f !== h)
         if (Rh(f) && Rh(h))
            for (let p = 0; p < r.length; p++) {
               const m = r[p];
               typeof m == "string" && (r[p] = parseFloat(m))
            } else tr[a] && (this.needsMeasurement = !0)
   }
   resolveNoneKeyframes() {
      const {
         unresolvedKeyframes: r,
         name: o
      } = this, a = [];
      for (let l = 0; l < r.length; l++)(r[l] === null || Wx(r[l])) && a.push(l);
      a.length && Qx(r, a, o)
   }
   measureInitialState() {
      const {
         element: r,
         unresolvedKeyframes: o,
         name: a
      } = this;
      if (!r || !r.current) return;
      a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = tr[a](r.measureViewportBox(), window.getComputedStyle(r.current)), o[0] = this.measuredOrigin;
      const l = o[o.length - 1];
      l !== void 0 && r.getValue(a, l).jump(l, !1)
   }
   measureEndState() {
      var h;
      const {
         element: r,
         name: o,
         unresolvedKeyframes: a
      } = this;
      if (!r || !r.current) return;
      const l = r.getValue(o);
      l && l.jump(this.measuredOrigin, !1);
      const c = a.length - 1,
         f = a[c];
      a[c] = tr[o](r.measureViewportBox(), window.getComputedStyle(r.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), (h = this.removedTransforms) != null && h.length && this.removedTransforms.forEach(([p, m]) => {
         r.getValue(p).set(m)
      }), this.resolveNoneKeyframes()
   }
}

function Jx(n, r, o) {
   if (n instanceof EventTarget) return [n];
   if (typeof n == "string") {
      let a = document;
      const l = (o == null ? void 0 : o[n]) ?? a.querySelectorAll(n);
      return l ? Array.from(l) : []
   }
   return Array.from(n)
}
const Mm = (n, r) => r && typeof n == "number" ? r.transform(n) : n,
   Vh = 30,
   e1 = n => !isNaN(parseFloat(n));
class t1 {
   constructor(r, o = {}) {
      this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a, l = !0) => {
         var f, h;
         const c = pt.now();
         if (this.updatedAt !== c && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && ((f = this.events.change) == null || f.notify(this.current), this.dependents))
            for (const p of this.dependents) p.dirty();
         l && ((h = this.events.renderRequest) == null || h.notify(this.current))
      }, this.hasAnimated = !1, this.setCurrent(r), this.owner = o.owner
   }
   setCurrent(r) {
      this.current = r, this.updatedAt = pt.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = e1(this.current))
   }
   setPrevFrameValue(r = this.current) {
      this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt
   }
   onChange(r) {
      return this.on("change", r)
   }
   on(r, o) {
      this.events[r] || (this.events[r] = new _u);
      const a = this.events[r].add(o);
      return r === "change" ? () => {
         a(), Re.read(() => {
            this.events.change.getSize() || this.stop()
         })
      } : a
   }
   clearListeners() {
      for (const r in this.events) this.events[r].clear()
   }
   attach(r, o) {
      this.passiveEffect = r, this.stopPassiveEffect = o
   }
   set(r, o = !0) {
      !o || !this.passiveEffect ? this.updateAndNotify(r, o) : this.passiveEffect(r, this.updateAndNotify)
   }
   setWithVelocity(r, o, a) {
      this.set(o), this.prev = void 0, this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt - a
   }
   jump(r, o = !0) {
      this.updateAndNotify(r), this.prev = r, this.prevUpdatedAt = this.prevFrameValue = void 0, o && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
   }
   dirty() {
      var r;
      (r = this.events.change) == null || r.notify(this.current)
   }
   addDependent(r) {
      this.dependents || (this.dependents = new Set), this.dependents.add(r)
   }
   removeDependent(r) {
      this.dependents && this.dependents.delete(r)
   }
   get() {
      return this.current
   }
   getPrevious() {
      return this.prev
   }
   getVelocity() {
      const r = pt.now();
      if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > Vh) return 0;
      const o = Math.min(this.updatedAt - this.prevUpdatedAt, Vh);
      return Zp(parseFloat(this.current) - parseFloat(this.prevFrameValue), o)
   }
   start(r) {
      return this.stop(), new Promise(o => {
         this.hasAnimated = !0, this.animation = r(o), this.events.animationStart && this.events.animationStart.notify()
      }).then(() => {
         this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
      })
   }
   stop() {
      this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
   }
   isAnimating() {
      return !!this.animation
   }
   clearAnimation() {
      delete this.animation
   }
   destroy() {
      var r, o;
      (r = this.dependents) == null || r.clear(), (o = this.events.destroy) == null || o.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
   }
}

function Lr(n, r) {
   return new t1(n, r)
}
const {
   schedule: Qu
} = am(queueMicrotask, !1), It = {
   x: !1,
   y: !1
};

function Dm() {
   return It.x || It.y
}

function n1(n) {
   return n === "x" || n === "y" ? It[n] ? null : (It[n] = !0, () => {
      It[n] = !1
   }) : It.x || It.y ? null : (It.x = It.y = !0, () => {
      It.x = It.y = !1
   })
}

function Lm(n, r) {
   const o = Jx(n),
      a = new AbortController,
      l = {
         passive: !0,
         ...r,
         signal: a.signal
      };
   return [o, l, () => a.abort()]
}

function _h(n) {
   return !(n.pointerType === "touch" || Dm())
}

function r1(n, r, o = {}) {
   const [a, l, c] = Lm(n, o), f = h => {
      if (!_h(h)) return;
      const {
         target: p
      } = h, m = r(p, h);
      if (typeof m != "function" || !p) return;
      const y = x => {
         _h(x) && (m(x), p.removeEventListener("pointerleave", y))
      };
      p.addEventListener("pointerleave", y, l)
   };
   return a.forEach(h => {
      h.addEventListener("pointerenter", f, l)
   }), c
}
const Vm = (n, r) => r ? n === r ? !0 : Vm(n, r.parentElement) : !1,
   qu = n => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1,
   i1 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function o1(n) {
   return i1.has(n.tagName) || n.tabIndex !== -1
}
const ws = new WeakSet;

function Ih(n) {
   return r => {
      r.key === "Enter" && n(r)
   }
}

function Ul(n, r) {
   n.dispatchEvent(new PointerEvent("pointer" + r, {
      isPrimary: !0,
      bubbles: !0
   }))
}
const s1 = (n, r) => {
   const o = n.currentTarget;
   if (!o) return;
   const a = Ih(() => {
      if (ws.has(o)) return;
      Ul(o, "down");
      const l = Ih(() => {
            Ul(o, "up")
         }),
         c = () => Ul(o, "cancel");
      o.addEventListener("keyup", l, r), o.addEventListener("blur", c, r)
   });
   o.addEventListener("keydown", a, r), o.addEventListener("blur", () => o.removeEventListener("keydown", a), r)
};

function Oh(n) {
   return qu(n) && !Dm()
}

function a1(n, r, o = {}) {
   const [a, l, c] = Lm(n, o), f = h => {
      const p = h.currentTarget;
      if (!Oh(h)) return;
      ws.add(p);
      const m = r(p, h),
         y = (C, E) => {
            window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", w), ws.has(p) && ws.delete(p), Oh(C) && typeof m == "function" && m(C, {
               success: E
            })
         },
         x = C => {
            y(C, p === window || p === document || o.useGlobalTarget || Vm(p, C.target))
         },
         w = C => {
            y(C, !1)
         };
      window.addEventListener("pointerup", x, l), window.addEventListener("pointercancel", w, l)
   };
   return a.forEach(h => {
      (o.useGlobalTarget ? window : h).addEventListener("pointerdown", f, l), bm(h) && (h.addEventListener("focus", m => s1(m, l)), !o1(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0))
   }), c
}

function _m(n) {
   return Yp(n) && "ownerSVGElement" in n
}

function l1(n) {
   return _m(n) && n.tagName === "svg"
}
const it = n => !!(n && n.getVelocity),
   u1 = [...Rm, Oe, Dn],
   c1 = n => u1.find(Nm(n)),
   Im = b.createContext({
      transformPagePoint: n => n,
      isStatic: !1,
      reducedMotion: "never"
   });

function d1(n = !0) {
   const r = b.useContext(Au);
   if (r === null) return [!0, null];
   const {
      isPresent: o,
      onExitComplete: a,
      register: l
   } = r, c = b.useId();
   b.useEffect(() => {
      if (n) return l(c)
   }, [n]);
   const f = b.useCallback(() => n && a && a(c), [c, a, n]);
   return !o && a ? [!1, f] : [!0]
}
const Om = b.createContext({
      strict: !1
   }),
   Fh = {
      animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
      exit: ["exit"],
      drag: ["drag", "dragControls"],
      focus: ["whileFocus"],
      hover: ["whileHover", "onHoverStart", "onHoverEnd"],
      tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
      pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
      inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
      layout: ["layout", "layoutId"]
   },
   Vr = {};
for (const n in Fh) Vr[n] = {
   isEnabled: r => Fh[n].some(o => !!r[o])
};

function f1(n) {
   for (const r in n) Vr[r] = {
      ...Vr[r],
      ...n[r]
   }
}
const h1 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

function js(n) {
   return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || h1.has(n)
}
let Fm = n => !js(n);

function p1(n) {
   typeof n == "function" && (Fm = r => r.startsWith("on") ? !js(r) : n(r))
}
try {
   p1(require("@emotion/is-prop-valid").default)
} catch {}

function m1(n, r, o) {
   const a = {};
   for (const l in n) l === "values" && typeof n.values == "object" || (Fm(l) || o === !0 && js(l) || !r && !js(l) || n.draggable && l.startsWith("onDrag")) && (a[l] = n[l]);
   return a
}

function g1(n) {
   if (typeof Proxy > "u") return n;
   const r = new Map,
      o = (...a) => n(...a);
   return new Proxy(o, {
      get: (a, l) => l === "create" ? n : (r.has(l) || r.set(l, n(l)), r.get(l))
   })
}
const Ds = b.createContext({});

function Ls(n) {
   return n !== null && typeof n == "object" && typeof n.start == "function"
}

function Wi(n) {
   return typeof n == "string" || Array.isArray(n)
}
const Ju = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
   ec = ["initial", ...Ju];

function Vs(n) {
   return Ls(n.animate) || ec.some(r => Wi(n[r]))
}

function zm(n) {
   return !!(Vs(n) || n.variants)
}

function y1(n, r) {
   if (Vs(n)) {
      const {
         initial: o,
         animate: a
      } = n;
      return {
         initial: o === !1 || Wi(o) ? o : void 0,
         animate: Wi(a) ? a : void 0
      }
   }
   return n.inherit !== !1 ? r : {}
}

function v1(n) {
   const {
      initial: r,
      animate: o
   } = y1(n, b.useContext(Ds));
   return b.useMemo(() => ({
      initial: r,
      animate: o
   }), [zh(r), zh(o)])
}

function zh(n) {
   return Array.isArray(n) ? n.join(" ") : n
}
const x1 = Symbol.for("motionComponentSymbol");

function jr(n) {
   return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current")
}

function w1(n, r, o) {
   return b.useCallback(a => {
      a && n.onMount && n.onMount(a), r && (a ? r.mount(a) : r.unmount()), o && (typeof o == "function" ? o(a) : jr(o) && (o.current = a))
   }, [r])
}
const tc = n => n.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
   k1 = "framerAppearId",
   Bm = "data-" + tc(k1),
   Um = b.createContext({});

function S1(n, r, o, a, l) {
   var N, M;
   const {
      visualElement: c
   } = b.useContext(Ds), f = b.useContext(Om), h = b.useContext(Au), p = b.useContext(Im).reducedMotion, m = b.useRef(null);
   a = a || f.renderer, !m.current && a && (m.current = a(n, {
      visualState: r,
      parent: c,
      props: o,
      presenceContext: h,
      blockInitialAnimation: h ? h.initial === !1 : !1,
      reducedMotionConfig: p
   }));
   const y = m.current,
      x = b.useContext(Um);
   y && !y.projection && l && (y.type === "html" || y.type === "svg") && T1(m.current, o, l, x);
   const w = b.useRef(!1);
   b.useInsertionEffect(() => {
      y && w.current && y.update(o, h)
   });
   const C = o[Bm],
      E = b.useRef(!!C && !((N = window.MotionHandoffIsComplete) != null && N.call(window, C)) && ((M = window.MotionHasOptimisedAnimation) == null ? void 0 : M.call(window, C)));
   return pv(() => {
      y && (w.current = !0, window.MotionIsMounted = !0, y.updateFeatures(), Qu.render(y.render), E.current && y.animationState && y.animationState.animateChanges())
   }), b.useEffect(() => {
      y && (!E.current && y.animationState && y.animationState.animateChanges(), E.current && (queueMicrotask(() => {
         var j;
         (j = window.MotionHandoffMarkAsComplete) == null || j.call(window, C)
      }), E.current = !1))
   }), y
}

function T1(n, r, o, a) {
   const {
      layoutId: l,
      layout: c,
      drag: f,
      dragConstraints: h,
      layoutScroll: p,
      layoutRoot: m,
      layoutCrossfade: y
   } = r;
   n.projection = new o(n.latestValues, r["data-framer-portal-id"] ? void 0 : $m(n.parent)), n.projection.setOptions({
      layoutId: l,
      layout: c,
      alwaysMeasureLayout: !!f || h && jr(h),
      visualElement: n,
      animationType: typeof c == "string" ? c : "both",
      initialPromotionConfig: a,
      crossfade: y,
      layoutScroll: p,
      layoutRoot: m
   })
}

function $m(n) {
   if (n) return n.options.allowProjection !== !1 ? n.projection : $m(n.parent)
}

function C1({
   preloadedFeatures: n,
   createVisualElement: r,
   useRender: o,
   useVisualState: a,
   Component: l
}) {
   n && f1(n);

   function c(h, p) {
      let m;
      const y = {
            ...b.useContext(Im),
            ...h,
            layoutId: b1(h)
         },
         {
            isStatic: x
         } = y,
         w = v1(h),
         C = a(h, x);
      if (!x && ju) {
         E1();
         const E = P1(y);
         m = E.MeasureLayout, w.visualElement = S1(l, C, y, r, E.ProjectionNode)
      }
      return v.jsxs(Ds.Provider, {
         value: w,
         children: [m && w.visualElement ? v.jsx(m, {
            visualElement: w.visualElement,
            ...y
         }) : null, o(l, h, w1(C, w.visualElement, p), C, x, w.visualElement)]
      })
   }
   c.displayName = `motion.${typeof l=="string"?l:`create(${l.displayName??l.name??""})`}`;
   const f = b.forwardRef(c);
   return f[x1] = l, f
}

function b1({
   layoutId: n
}) {
   const r = b.useContext(Kp).id;
   return r && n !== void 0 ? r + "-" + n : n
}

function E1(n, r) {
   b.useContext(Om).strict
}

function P1(n) {
   const {
      drag: r,
      layout: o
   } = Vr;
   if (!r && !o) return {};
   const a = {
      ...r,
      ...o
   };
   return {
      MeasureLayout: r != null && r.isEnabled(n) || o != null && o.isEnabled(n) ? a.MeasureLayout : void 0,
      ProjectionNode: a.ProjectionNode
   }
}
const Hi = {};

function N1(n) {
   for (const r in n) Hi[r] = n[r], Fu(r) && (Hi[r].isCSSVariable = !0)
}

function Wm(n, {
   layout: r,
   layoutId: o
}) {
   return Or.has(n) || n.startsWith("origin") || (r || o !== void 0) && (!!Hi[n] || n === "opacity")
}
const R1 = {
      x: "translateX",
      y: "translateY",
      z: "translateZ",
      transformPerspective: "perspective"
   },
   j1 = Ir.length;

function A1(n, r, o) {
   let a = "",
      l = !0;
   for (let c = 0; c < j1; c++) {
      const f = Ir[c],
         h = n[f];
      if (h === void 0) continue;
      let p = !0;
      if (typeof h == "number" ? p = h === (f.startsWith("scale") ? 1 : 0) : p = parseFloat(h) === 0, !p || o) {
         const m = Mm(h, Zu[f]);
         if (!p) {
            l = !1;
            const y = R1[f] || f;
            a += `${y}(${m}) `
         }
         o && (r[f] = m)
      }
   }
   return a = a.trim(), o ? a = o(r, l ? "" : a) : l && (a = "none"), a
}

function nc(n, r, o) {
   const {
      style: a,
      vars: l,
      transformOrigin: c
   } = n;
   let f = !1,
      h = !1;
   for (const p in r) {
      const m = r[p];
      if (Or.has(p)) {
         f = !0;
         continue
      } else if (Fu(p)) {
         l[p] = m;
         continue
      } else {
         const y = Mm(m, Zu[p]);
         p.startsWith("origin") ? (h = !0, c[p] = y) : a[p] = y
      }
   }
   if (r.transform || (f || o ? a.transform = A1(r, n.transform, o) : a.transform && (a.transform = "none")), h) {
      const {
         originX: p = "50%",
         originY: m = "50%",
         originZ: y = 0
      } = c;
      a.transformOrigin = `${p} ${m} ${y}`
   }
}
const rc = () => ({
   style: {},
   transform: {},
   transformOrigin: {},
   vars: {}
});

function Hm(n, r, o) {
   for (const a in r) !it(r[a]) && !Wm(a, o) && (n[a] = r[a])
}

function M1({
   transformTemplate: n
}, r) {
   return b.useMemo(() => {
      const o = rc();
      return nc(o, r, n), Object.assign({}, o.vars, o.style)
   }, [r])
}

function D1(n, r) {
   const o = n.style || {},
      a = {};
   return Hm(a, o, n), Object.assign(a, M1(n, r)), a
}

function L1(n, r) {
   const o = {},
      a = D1(n, r);
   return n.drag && n.dragListener !== !1 && (o.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag==="x"?"y":"x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (o.tabIndex = 0), o.style = a, o
}
const V1 = {
      offset: "stroke-dashoffset",
      array: "stroke-dasharray"
   },
   _1 = {
      offset: "strokeDashoffset",
      array: "strokeDasharray"
   };

function I1(n, r, o = 1, a = 0, l = !0) {
   n.pathLength = 1;
   const c = l ? V1 : _1;
   n[c.offset] = se.transform(-a);
   const f = se.transform(r),
      h = se.transform(o);
   n[c.array] = `${f} ${h}`
}

function Km(n, {
   attrX: r,
   attrY: o,
   attrScale: a,
   pathLength: l,
   pathSpacing: c = 1,
   pathOffset: f = 0,
   ...h
}, p, m, y) {
   if (nc(n, h, m), p) {
      n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
      return
   }
   n.attrs = n.style, n.style = {};
   const {
      attrs: x,
      style: w
   } = n;
   x.transform && (w.transform = x.transform, delete x.transform), (w.transform || x.transformOrigin) && (w.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), w.transform && (w.transformBox = (y == null ? void 0 : y.transformBox) ?? "fill-box", delete x.transformBox), r !== void 0 && (x.x = r), o !== void 0 && (x.y = o), a !== void 0 && (x.scale = a), l !== void 0 && I1(x, l, c, f, !1)
}
const Gm = () => ({
      ...rc(),
      attrs: {}
   }),
   Ym = n => typeof n == "string" && n.toLowerCase() === "svg";

function O1(n, r, o, a) {
   const l = b.useMemo(() => {
      const c = Gm();
      return Km(c, r, Ym(a), n.transformTemplate, n.style), {
         ...c.attrs,
         style: {
            ...c.style
         }
      }
   }, [r]);
   if (n.style) {
      const c = {};
      Hm(c, n.style, n), l.style = {
         ...c,
         ...l.style
      }
   }
   return l
}
const F1 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function ic(n) {
   return typeof n != "string" || n.includes("-") ? !1 : !!(F1.indexOf(n) > -1 || /[A-Z]/u.test(n))
}

function z1(n = !1) {
   return (o, a, l, {
      latestValues: c
   }, f) => {
      const p = (ic(o) ? O1 : L1)(a, c, f, o),
         m = m1(a, typeof o == "string", n),
         y = o !== b.Fragment ? {
            ...m,
            ...p,
            ref: l
         } : {},
         {
            children: x
         } = a,
         w = b.useMemo(() => it(x) ? x.get() : x, [x]);
      return b.createElement(o, {
         ...y,
         children: w
      })
   }
}

function Bh(n) {
   const r = [{}, {}];
   return n == null || n.values.forEach((o, a) => {
      r[0][a] = o.get(), r[1][a] = o.getVelocity()
   }), r
}

function oc(n, r, o, a) {
   if (typeof r == "function") {
      const [l, c] = Bh(a);
      r = r(o !== void 0 ? o : n.custom, l, c)
   }
   if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
      const [l, c] = Bh(a);
      r = r(o !== void 0 ? o : n.custom, l, c)
   }
   return r
}

function ks(n) {
   return it(n) ? n.get() : n
}

function B1({
   scrapeMotionValuesFromProps: n,
   createRenderState: r
}, o, a, l) {
   return {
      latestValues: U1(o, a, l, n),
      renderState: r()
   }
}
const Xm = n => (r, o) => {
   const a = b.useContext(Ds),
      l = b.useContext(Au),
      c = () => B1(n, r, a, l);
   return o ? c() : hv(c)
};

function U1(n, r, o, a) {
   const l = {},
      c = a(n, {});
   for (const w in c) l[w] = ks(c[w]);
   let {
      initial: f,
      animate: h
   } = n;
   const p = Vs(n),
      m = zm(n);
   r && m && !p && n.inherit !== !1 && (f === void 0 && (f = r.initial), h === void 0 && (h = r.animate));
   let y = o ? o.initial === !1 : !1;
   y = y || f === !1;
   const x = y ? h : f;
   if (x && typeof x != "boolean" && !Ls(x)) {
      const w = Array.isArray(x) ? x : [x];
      for (let C = 0; C < w.length; C++) {
         const E = oc(n, w[C]);
         if (E) {
            const {
               transitionEnd: N,
               transition: M,
               ...j
            } = E;
            for (const V in j) {
               let _ = j[V];
               if (Array.isArray(_)) {
                  const W = y ? _.length - 1 : 0;
                  _ = _[W]
               }
               _ !== null && (l[V] = _)
            }
            for (const V in N) l[V] = N[V]
         }
      }
   }
   return l
}

function sc(n, r, o) {
   var c;
   const {
      style: a
   } = n, l = {};
   for (const f in a)(it(a[f]) || r.style && it(r.style[f]) || Wm(f, n) || ((c = o == null ? void 0 : o.getValue(f)) == null ? void 0 : c.liveStyle) !== void 0) && (l[f] = a[f]);
   return l
}
const $1 = {
   useVisualState: Xm({
      scrapeMotionValuesFromProps: sc,
      createRenderState: rc
   })
};

function Zm(n, r, o) {
   const a = sc(n, r, o);
   for (const l in n)
      if (it(n[l]) || it(r[l])) {
         const c = Ir.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
         a[c] = n[l]
      } return a
}
const W1 = {
   useVisualState: Xm({
      scrapeMotionValuesFromProps: Zm,
      createRenderState: Gm
   })
};

function H1(n, r) {
   return function (a, {
      forwardMotionProps: l
   } = {
      forwardMotionProps: !1
   }) {
      const f = {
         ...ic(a) ? W1 : $1,
         preloadedFeatures: n,
         useRender: z1(l),
         createVisualElement: r,
         Component: a
      };
      return C1(f)
   }
}

function Ki(n, r, o) {
   const a = n.getProps();
   return oc(a, r, o !== void 0 ? o : a.custom, n)
}
const pu = n => Array.isArray(n);

function K1(n, r, o) {
   n.hasValue(r) ? n.getValue(r).set(o) : n.addValue(r, Lr(o))
}

function G1(n) {
   return pu(n) ? n[n.length - 1] || 0 : n
}

function Y1(n, r) {
   const o = Ki(n, r);
   let {
      transitionEnd: a = {},
      transition: l = {},
      ...c
   } = o || {};
   c = {
      ...c,
      ...a
   };
   for (const f in c) {
      const h = G1(c[f]);
      K1(n, f, h)
   }
}

function X1(n) {
   return !!(it(n) && n.add)
}

function mu(n, r) {
   const o = n.getValue("willChange");
   if (X1(o)) return o.add(r);
   if (!o && an.WillChange) {
      const a = new an.WillChange("auto");
      n.addValue("willChange", a), a.add(r)
   }
}

function Qm(n) {
   return n.props[Bm]
}
const Z1 = n => n !== null;

function Q1(n, {
   repeat: r,
   repeatType: o = "loop"
}, a) {
   const l = n.filter(Z1),
      c = r && o !== "loop" && r % 2 === 1 ? 0 : l.length - 1;
   return l[c]
}
const q1 = {
      type: "spring",
      stiffness: 500,
      damping: 25,
      restSpeed: 10
   },
   J1 = n => ({
      type: "spring",
      stiffness: 550,
      damping: n === 0 ? 2 * Math.sqrt(550) : 30,
      restSpeed: 10
   }),
   ew = {
      type: "keyframes",
      duration: .8
   },
   tw = {
      type: "keyframes",
      ease: [.25, .1, .35, 1],
      duration: .3
   },
   nw = (n, {
      keyframes: r
   }) => r.length > 2 ? ew : Or.has(n) ? n.startsWith("scale") ? J1(r[1]) : q1 : tw;

function rw({
   when: n,
   delay: r,
   delayChildren: o,
   staggerChildren: a,
   staggerDirection: l,
   repeat: c,
   repeatType: f,
   repeatDelay: h,
   from: p,
   elapsed: m,
   ...y
}) {
   return !!Object.keys(y).length
}
const ac = (n, r, o, a = {}, l, c) => f => {
   const h = Xu(a, n) || {},
      p = h.delay || a.delay || 0;
   let {
      elapsed: m = 0
   } = a;
   m = m - $t(p);
   const y = {
      keyframes: Array.isArray(o) ? o : [null, o],
      ease: "easeOut",
      velocity: r.getVelocity(),
      ...h,
      delay: -m,
      onUpdate: w => {
         r.set(w), h.onUpdate && h.onUpdate(w)
      },
      onComplete: () => {
         f(), h.onComplete && h.onComplete()
      },
      name: n,
      motionValue: r,
      element: c ? void 0 : l
   };
   rw(h) || Object.assign(y, nw(n, y)), y.duration && (y.duration = $t(y.duration)), y.repeatDelay && (y.repeatDelay = $t(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
   let x = !1;
   if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (y.duration = 0, y.delay === 0 && (x = !0)), (an.instantAnimations || an.skipAnimations) && (x = !0, y.duration = 0, y.delay = 0), y.allowFlatten = !h.type && !h.ease, x && !c && r.get() !== void 0) {
      const w = Q1(y.keyframes, h);
      if (w !== void 0) {
         Re.update(() => {
            y.onUpdate(w), y.onComplete()
         });
         return
      }
   }
   return h.isSync ? new Gu(y) : new zx(y)
};

function iw({
   protectedKeys: n,
   needsAnimating: r
}, o) {
   const a = n.hasOwnProperty(o) && r[o] !== !0;
   return r[o] = !1, a
}

function qm(n, r, {
   delay: o = 0,
   transitionOverride: a,
   type: l
} = {}) {
   let {
      transition: c = n.getDefaultTransition(),
      transitionEnd: f,
      ...h
   } = r;
   a && (c = a);
   const p = [],
      m = l && n.animationState && n.animationState.getState()[l];
   for (const y in h) {
      const x = n.getValue(y, n.latestValues[y] ?? null),
         w = h[y];
      if (w === void 0 || m && iw(m, y)) continue;
      const C = {
            delay: o,
            ...Xu(c || {}, y)
         },
         E = x.get();
      if (E !== void 0 && !x.isAnimating && !Array.isArray(w) && w === E && !C.velocity) continue;
      let N = !1;
      if (window.MotionHandoffAnimation) {
         const j = Qm(n);
         if (j) {
            const V = window.MotionHandoffAnimation(j, y, Re);
            V !== null && (C.startTime = V, N = !0)
         }
      }
      mu(n, y), x.start(ac(y, x, w, n.shouldReduceMotion && Pm.has(y) ? {
         type: !1
      } : C, n, N));
      const M = x.animation;
      M && p.push(M)
   }
   return f && Promise.all(p).then(() => {
      Re.update(() => {
         f && Y1(n, f)
      })
   }), p
}

function gu(n, r, o = {}) {
   var p;
   const a = Ki(n, r, o.type === "exit" ? (p = n.presenceContext) == null ? void 0 : p.custom : void 0);
   let {
      transition: l = n.getDefaultTransition() || {}
   } = a || {};
   o.transitionOverride && (l = o.transitionOverride);
   const c = a ? () => Promise.all(qm(n, a, o)) : () => Promise.resolve(),
      f = n.variantChildren && n.variantChildren.size ? (m = 0) => {
         const {
            delayChildren: y = 0,
            staggerChildren: x,
            staggerDirection: w
         } = l;
         return ow(n, r, y + m, x, w, o)
      } : () => Promise.resolve(),
      {
         when: h
      } = l;
   if (h) {
      const [m, y] = h === "beforeChildren" ? [c, f] : [f, c];
      return m().then(() => y())
   } else return Promise.all([c(), f(o.delay)])
}

function ow(n, r, o = 0, a = 0, l = 1, c) {
   const f = [],
      h = (n.variantChildren.size - 1) * a,
      p = l === 1 ? (m = 0) => m * a : (m = 0) => h - m * a;
   return Array.from(n.variantChildren).sort(sw).forEach((m, y) => {
      m.notify("AnimationStart", r), f.push(gu(m, r, {
         ...c,
         delay: o + p(y)
      }).then(() => m.notify("AnimationComplete", r)))
   }), Promise.all(f)
}

function sw(n, r) {
   return n.sortNodePosition(r)
}

function aw(n, r, o = {}) {
   n.notify("AnimationStart", r);
   let a;
   if (Array.isArray(r)) {
      const l = r.map(c => gu(n, c, o));
      a = Promise.all(l)
   } else if (typeof r == "string") a = gu(n, r, o);
   else {
      const l = typeof r == "function" ? Ki(n, r, o.custom) : r;
      a = Promise.all(qm(n, l, o))
   }
   return a.then(() => {
      n.notify("AnimationComplete", r)
   })
}

function Jm(n, r) {
   if (!Array.isArray(r)) return !1;
   const o = r.length;
   if (o !== n.length) return !1;
   for (let a = 0; a < o; a++)
      if (r[a] !== n[a]) return !1;
   return !0
}
const lw = ec.length;

function eg(n) {
   if (!n) return;
   if (!n.isControllingVariants) {
      const o = n.parent ? eg(n.parent) || {} : {};
      return n.props.initial !== void 0 && (o.initial = n.props.initial), o
   }
   const r = {};
   for (let o = 0; o < lw; o++) {
      const a = ec[o],
         l = n.props[a];
      (Wi(l) || l === !1) && (r[a] = l)
   }
   return r
}
const uw = [...Ju].reverse(),
   cw = Ju.length;

function dw(n) {
   return r => Promise.all(r.map(({
      animation: o,
      options: a
   }) => aw(n, o, a)))
}

function fw(n) {
   let r = dw(n),
      o = Uh(),
      a = !0;
   const l = p => (m, y) => {
      var w;
      const x = Ki(n, y, p === "exit" ? (w = n.presenceContext) == null ? void 0 : w.custom : void 0);
      if (x) {
         const {
            transition: C,
            transitionEnd: E,
            ...N
         } = x;
         m = {
            ...m,
            ...N,
            ...E
         }
      }
      return m
   };

   function c(p) {
      r = p(n)
   }

   function f(p) {
      const {
         props: m
      } = n, y = eg(n.parent) || {}, x = [], w = new Set;
      let C = {},
         E = 1 / 0;
      for (let M = 0; M < cw; M++) {
         const j = uw[M],
            V = o[j],
            _ = m[j] !== void 0 ? m[j] : y[j],
            W = Wi(_),
            $ = j === p ? V.isActive : null;
         $ === !1 && (E = M);
         let J = _ === y[j] && _ !== m[j] && W;
         if (J && a && n.manuallyAnimateOnMount && (J = !1), V.protectedKeys = {
               ...C
            }, !V.isActive && $ === null || !_ && !V.prevProp || Ls(_) || typeof _ == "boolean") continue;
         const oe = hw(V.prevProp, _);
         let z = oe || j === p && V.isActive && !J && W || M > E && W,
            ae = !1;
         const me = Array.isArray(_) ? _ : [_];
         let _e = me.reduce(l(j), {});
         $ === !1 && (_e = {});
         const {
            prevResolvedValues: Ue = {}
         } = V, $e = {
            ...Ue,
            ..._e
         }, We = ue => {
            z = !0, w.has(ue) && (ae = !0, w.delete(ue)), V.needsAnimating[ue] = !0;
            const L = n.getValue(ue);
            L && (L.liveStyle = !1)
         };
         for (const ue in $e) {
            const L = _e[ue],
               ee = Ue[ue];
            if (C.hasOwnProperty(ue)) continue;
            let H = !1;
            pu(L) && pu(ee) ? H = !Jm(L, ee) : H = L !== ee, H ? L != null ? We(ue) : w.add(ue) : L !== void 0 && w.has(ue) ? We(ue) : V.protectedKeys[ue] = !0
         }
         V.prevProp = _, V.prevResolvedValues = _e, V.isActive && (C = {
            ...C,
            ..._e
         }), a && n.blockInitialAnimation && (z = !1), z && (!(J && oe) || ae) && x.push(...me.map(ue => ({
            animation: ue,
            options: {
               type: j
            }
         })))
      }
      if (w.size) {
         const M = {};
         if (typeof m.initial != "boolean") {
            const j = Ki(n, Array.isArray(m.initial) ? m.initial[0] : m.initial);
            j && j.transition && (M.transition = j.transition)
         }
         w.forEach(j => {
            const V = n.getBaseTarget(j),
               _ = n.getValue(j);
            _ && (_.liveStyle = !0), M[j] = V ?? null
         }), x.push({
            animation: M
         })
      }
      let N = !!x.length;
      return a && (m.initial === !1 || m.initial === m.animate) && !n.manuallyAnimateOnMount && (N = !1), a = !1, N ? r(x) : Promise.resolve()
   }

   function h(p, m) {
      var x;
      if (o[p].isActive === m) return Promise.resolve();
      (x = n.variantChildren) == null || x.forEach(w => {
         var C;
         return (C = w.animationState) == null ? void 0 : C.setActive(p, m)
      }), o[p].isActive = m;
      const y = f(p);
      for (const w in o) o[w].protectedKeys = {};
      return y
   }
   return {
      animateChanges: f,
      setActive: h,
      setAnimateFunction: c,
      getState: () => o,
      reset: () => {
         o = Uh(), a = !0
      }
   }
}

function hw(n, r) {
   return typeof r == "string" ? r !== n : Array.isArray(r) ? !Jm(r, n) : !1
}

function Zn(n = !1) {
   return {
      isActive: n,
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {}
   }
}

function Uh() {
   return {
      animate: Zn(!0),
      whileInView: Zn(),
      whileHover: Zn(),
      whileTap: Zn(),
      whileDrag: Zn(),
      whileFocus: Zn(),
      exit: Zn()
   }
}
class Ln {
   constructor(r) {
      this.isMounted = !1, this.node = r
   }
   update() {}
}
class pw extends Ln {
   constructor(r) {
      super(r), r.animationState || (r.animationState = fw(r))
   }
   updateAnimationControlsSubscription() {
      const {
         animate: r
      } = this.node.getProps();
      Ls(r) && (this.unmountControls = r.subscribe(this.node))
   }
   mount() {
      this.updateAnimationControlsSubscription()
   }
   update() {
      const {
         animate: r
      } = this.node.getProps(), {
         animate: o
      } = this.node.prevProps || {};
      r !== o && this.updateAnimationControlsSubscription()
   }
   unmount() {
      var r;
      this.node.animationState.reset(), (r = this.unmountControls) == null || r.call(this)
   }
}
let mw = 0;
class gw extends Ln {
   constructor() {
      super(...arguments), this.id = mw++
   }
   update() {
      if (!this.node.presenceContext) return;
      const {
         isPresent: r,
         onExitComplete: o
      } = this.node.presenceContext, {
         isPresent: a
      } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || r === a) return;
      const l = this.node.animationState.setActive("exit", !r);
      o && !r && l.then(() => {
         o(this.id)
      })
   }
   mount() {
      const {
         register: r,
         onExitComplete: o
      } = this.node.presenceContext || {};
      o && o(this.id), r && (this.unmount = r(this.id))
   }
   unmount() {}
}
const yw = {
   animation: {
      Feature: pw
   },
   exit: {
      Feature: gw
   }
};

function Gi(n, r, o, a = {
   passive: !0
}) {
   return n.addEventListener(r, o, a), () => n.removeEventListener(r, o)
}

function qi(n) {
   return {
      point: {
         x: n.pageX,
         y: n.pageY
      }
   }
}
const vw = n => r => qu(r) && n(r, qi(r));

function _i(n, r, o, a) {
   return Gi(n, r, vw(o), a)
}

function tg({
   top: n,
   left: r,
   right: o,
   bottom: a
}) {
   return {
      x: {
         min: r,
         max: o
      },
      y: {
         min: n,
         max: a
      }
   }
}

function xw({
   x: n,
   y: r
}) {
   return {
      top: r.min,
      right: n.max,
      bottom: r.max,
      left: n.min
   }
}

function ww(n, r) {
   if (!r) return n;
   const o = r({
         x: n.left,
         y: n.top
      }),
      a = r({
         x: n.right,
         y: n.bottom
      });
   return {
      top: o.y,
      left: o.x,
      bottom: a.y,
      right: a.x
   }
}
const ng = 1e-4,
   kw = 1 - ng,
   Sw = 1 + ng,
   rg = .01,
   Tw = 0 - rg,
   Cw = 0 + rg;

function at(n) {
   return n.max - n.min
}

function bw(n, r, o) {
   return Math.abs(n - r) <= o
}

function $h(n, r, o, a = .5) {
   n.origin = a, n.originPoint = Ne(r.min, r.max, n.origin), n.scale = at(o) / at(r), n.translate = Ne(o.min, o.max, n.origin) - n.originPoint, (n.scale >= kw && n.scale <= Sw || isNaN(n.scale)) && (n.scale = 1), (n.translate >= Tw && n.translate <= Cw || isNaN(n.translate)) && (n.translate = 0)
}

function Ii(n, r, o, a) {
   $h(n.x, r.x, o.x, a ? a.originX : void 0), $h(n.y, r.y, o.y, a ? a.originY : void 0)
}

function Wh(n, r, o) {
   n.min = o.min + r.min, n.max = n.min + at(r)
}

function Ew(n, r, o) {
   Wh(n.x, r.x, o.x), Wh(n.y, r.y, o.y)
}

function Hh(n, r, o) {
   n.min = r.min - o.min, n.max = n.min + at(r)
}

function Oi(n, r, o) {
   Hh(n.x, r.x, o.x), Hh(n.y, r.y, o.y)
}
const Kh = () => ({
      translate: 0,
      scale: 1,
      origin: 0,
      originPoint: 0
   }),
   Ar = () => ({
      x: Kh(),
      y: Kh()
   }),
   Gh = () => ({
      min: 0,
      max: 0
   }),
   Ve = () => ({
      x: Gh(),
      y: Gh()
   });

function Pt(n) {
   return [n("x"), n("y")]
}

function $l(n) {
   return n === void 0 || n === 1
}

function yu({
   scale: n,
   scaleX: r,
   scaleY: o
}) {
   return !$l(n) || !$l(r) || !$l(o)
}

function qn(n) {
   return yu(n) || ig(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY
}

function ig(n) {
   return Yh(n.x) || Yh(n.y)
}

function Yh(n) {
   return n && n !== "0%"
}

function As(n, r, o) {
   const a = n - o,
      l = r * a;
   return o + l
}

function Xh(n, r, o, a, l) {
   return l !== void 0 && (n = As(n, l, a)), As(n, o, a) + r
}

function vu(n, r = 0, o = 1, a, l) {
   n.min = Xh(n.min, r, o, a, l), n.max = Xh(n.max, r, o, a, l)
}

function og(n, {
   x: r,
   y: o
}) {
   vu(n.x, r.translate, r.scale, r.originPoint), vu(n.y, o.translate, o.scale, o.originPoint)
}
const Zh = .999999999999,
   Qh = 1.0000000000001;

function Pw(n, r, o, a = !1) {
   const l = o.length;
   if (!l) return;
   r.x = r.y = 1;
   let c, f;
   for (let h = 0; h < l; h++) {
      c = o[h], f = c.projectionDelta;
      const {
         visualElement: p
      } = c.options;
      p && p.props.style && p.props.style.display === "contents" || (a && c.options.layoutScroll && c.scroll && c !== c.root && Dr(n, {
         x: -c.scroll.offset.x,
         y: -c.scroll.offset.y
      }), f && (r.x *= f.x.scale, r.y *= f.y.scale, og(n, f)), a && qn(c.latestValues) && Dr(n, c.latestValues))
   }
   r.x < Qh && r.x > Zh && (r.x = 1), r.y < Qh && r.y > Zh && (r.y = 1)
}

function Mr(n, r) {
   n.min = n.min + r, n.max = n.max + r
}

function qh(n, r, o, a, l = .5) {
   const c = Ne(n.min, n.max, l);
   vu(n, r, o, c, a)
}

function Dr(n, r) {
   qh(n.x, r.x, r.scaleX, r.scale, r.originX), qh(n.y, r.y, r.scaleY, r.scale, r.originY)
}

function sg(n, r) {
   return tg(ww(n.getBoundingClientRect(), r))
}

function Nw(n, r, o) {
   const a = sg(n, o),
      {
         scroll: l
      } = r;
   return l && (Mr(a.x, l.offset.x), Mr(a.y, l.offset.y)), a
}
const ag = ({
      current: n
   }) => n ? n.ownerDocument.defaultView : null,
   Jh = (n, r) => Math.abs(n - r);

function Rw(n, r) {
   const o = Jh(n.x, r.x),
      a = Jh(n.y, r.y);
   return Math.sqrt(o ** 2 + a ** 2)
}
class lg {
   constructor(r, o, {
      transformPagePoint: a,
      contextWindow: l,
      dragSnapToOrigin: c = !1
   } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            const x = Hl(this.lastMoveEventInfo, this.history),
               w = this.startEvent !== null,
               C = Rw(x.offset, {
                  x: 0,
                  y: 0
               }) >= 3;
            if (!w && !C) return;
            const {
               point: E
            } = x, {
               timestamp: N
            } = qe;
            this.history.push({
               ...E,
               timestamp: N
            });
            const {
               onStart: M,
               onMove: j
            } = this.handlers;
            w || (M && M(this.lastMoveEvent, x), this.startEvent = this.lastMoveEvent), j && j(this.lastMoveEvent, x)
         }, this.handlePointerMove = (x, w) => {
            this.lastMoveEvent = x, this.lastMoveEventInfo = Wl(w, this.transformPagePoint), Re.update(this.updatePoint, !0)
         }, this.handlePointerUp = (x, w) => {
            this.end();
            const {
               onEnd: C,
               onSessionEnd: E,
               resumeAnimation: N
            } = this.handlers;
            if (this.dragSnapToOrigin && N && N(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            const M = Hl(x.type === "pointercancel" ? this.lastMoveEventInfo : Wl(w, this.transformPagePoint), this.history);
            this.startEvent && C && C(x, M), E && E(x, M)
         }, !qu(r)) return;
      this.dragSnapToOrigin = c, this.handlers = o, this.transformPagePoint = a, this.contextWindow = l || window;
      const f = qi(r),
         h = Wl(f, this.transformPagePoint),
         {
            point: p
         } = h,
         {
            timestamp: m
         } = qe;
      this.history = [{
         ...p,
         timestamp: m
      }];
      const {
         onSessionStart: y
      } = o;
      y && y(r, Hl(h, this.history)), this.removeListeners = Xi(_i(this.contextWindow, "pointermove", this.handlePointerMove), _i(this.contextWindow, "pointerup", this.handlePointerUp), _i(this.contextWindow, "pointercancel", this.handlePointerUp))
   }
   updateHandlers(r) {
      this.handlers = r
   }
   end() {
      this.removeListeners && this.removeListeners(), Mn(this.updatePoint)
   }
}

function Wl(n, r) {
   return r ? {
      point: r(n.point)
   } : n
}

function ep(n, r) {
   return {
      x: n.x - r.x,
      y: n.y - r.y
   }
}

function Hl({
   point: n
}, r) {
   return {
      point: n,
      delta: ep(n, ug(r)),
      offset: ep(n, jw(r)),
      velocity: Aw(r, .1)
   }
}

function jw(n) {
   return n[0]
}

function ug(n) {
   return n[n.length - 1]
}

function Aw(n, r) {
   if (n.length < 2) return {
      x: 0,
      y: 0
   };
   let o = n.length - 1,
      a = null;
   const l = ug(n);
   for (; o >= 0 && (a = n[o], !(l.timestamp - a.timestamp > $t(r)));) o--;
   if (!a) return {
      x: 0,
      y: 0
   };
   const c = Wt(l.timestamp - a.timestamp);
   if (c === 0) return {
      x: 0,
      y: 0
   };
   const f = {
      x: (l.x - a.x) / c,
      y: (l.y - a.y) / c
   };
   return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f
}

function Mw(n, {
   min: r,
   max: o
}, a) {
   return r !== void 0 && n < r ? n = a ? Ne(r, n, a.min) : Math.max(n, r) : o !== void 0 && n > o && (n = a ? Ne(o, n, a.max) : Math.min(n, o)), n
}

function tp(n, r, o) {
   return {
      min: r !== void 0 ? n.min + r : void 0,
      max: o !== void 0 ? n.max + o - (n.max - n.min) : void 0
   }
}

function Dw(n, {
   top: r,
   left: o,
   bottom: a,
   right: l
}) {
   return {
      x: tp(n.x, o, l),
      y: tp(n.y, r, a)
   }
}

function np(n, r) {
   let o = r.min - n.min,
      a = r.max - n.max;
   return r.max - r.min < n.max - n.min && ([o, a] = [a, o]), {
      min: o,
      max: a
   }
}

function Lw(n, r) {
   return {
      x: np(n.x, r.x),
      y: np(n.y, r.y)
   }
}

function Vw(n, r) {
   let o = .5;
   const a = at(n),
      l = at(r);
   return l > a ? o = Bi(r.min, r.max - a, n.min) : a > l && (o = Bi(n.min, n.max - l, r.min)), sn(0, 1, o)
}

function _w(n, r) {
   const o = {};
   return r.min !== void 0 && (o.min = r.min - n.min), r.max !== void 0 && (o.max = r.max - n.min), o
}
const xu = .35;

function Iw(n = xu) {
   return n === !1 ? n = 0 : n === !0 && (n = xu), {
      x: rp(n, "left", "right"),
      y: rp(n, "top", "bottom")
   }
}

function rp(n, r, o) {
   return {
      min: ip(n, r),
      max: ip(n, o)
   }
}

function ip(n, r) {
   return typeof n == "number" ? n : n[r] || 0
}
const Ow = new WeakMap;
class Fw {
   constructor(r) {
      this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
         x: 0,
         y: 0
      }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ve(), this.visualElement = r
   }
   start(r, {
      snapToCursor: o = !1
   } = {}) {
      const {
         presenceContext: a
      } = this.visualElement;
      if (a && a.isPresent === !1) return;
      const l = y => {
            const {
               dragSnapToOrigin: x
            } = this.getProps();
            x ? this.pauseAnimation() : this.stopAnimation(), o && this.snapToCursor(qi(y).point)
         },
         c = (y, x) => {
            const {
               drag: w,
               dragPropagation: C,
               onDragStart: E
            } = this.getProps();
            if (w && !C && (this.openDragLock && this.openDragLock(), this.openDragLock = n1(w), !this.openDragLock)) return;
            this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Pt(M => {
               let j = this.getAxisMotionValue(M).get() || 0;
               if (Ht.test(j)) {
                  const {
                     projection: V
                  } = this.visualElement;
                  if (V && V.layout) {
                     const _ = V.layout.layoutBox[M];
                     _ && (j = at(_) * (parseFloat(j) / 100))
                  }
               }
               this.originPoint[M] = j
            }), E && Re.postRender(() => E(y, x)), mu(this.visualElement, "transform");
            const {
               animationState: N
            } = this.visualElement;
            N && N.setActive("whileDrag", !0)
         },
         f = (y, x) => {
            const {
               dragPropagation: w,
               dragDirectionLock: C,
               onDirectionLock: E,
               onDrag: N
            } = this.getProps();
            if (!w && !this.openDragLock) return;
            const {
               offset: M
            } = x;
            if (C && this.currentDirection === null) {
               this.currentDirection = zw(M), this.currentDirection !== null && E && E(this.currentDirection);
               return
            }
            this.updateAxis("x", x.point, M), this.updateAxis("y", x.point, M), this.visualElement.render(), N && N(y, x)
         },
         h = (y, x) => this.stop(y, x),
         p = () => Pt(y => {
            var x;
            return this.getAnimationState(y) === "paused" && ((x = this.getAxisMotionValue(y).animation) == null ? void 0 : x.play())
         }),
         {
            dragSnapToOrigin: m
         } = this.getProps();
      this.panSession = new lg(r, {
         onSessionStart: l,
         onStart: c,
         onMove: f,
         onSessionEnd: h,
         resumeAnimation: p
      }, {
         transformPagePoint: this.visualElement.getTransformPagePoint(),
         dragSnapToOrigin: m,
         contextWindow: ag(this.visualElement)
      })
   }
   stop(r, o) {
      const a = this.isDragging;
      if (this.cancel(), !a) return;
      const {
         velocity: l
      } = o;
      this.startAnimation(l);
      const {
         onDragEnd: c
      } = this.getProps();
      c && Re.postRender(() => c(r, o))
   }
   cancel() {
      this.isDragging = !1;
      const {
         projection: r,
         animationState: o
      } = this.visualElement;
      r && (r.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
      const {
         dragPropagation: a
      } = this.getProps();
      !a && this.openDragLock && (this.openDragLock(), this.openDragLock = null), o && o.setActive("whileDrag", !1)
   }
   updateAxis(r, o, a) {
      const {
         drag: l
      } = this.getProps();
      if (!a || !ms(r, l, this.currentDirection)) return;
      const c = this.getAxisMotionValue(r);
      let f = this.originPoint[r] + a[r];
      this.constraints && this.constraints[r] && (f = Mw(f, this.constraints[r], this.elastic[r])), c.set(f)
   }
   resolveConstraints() {
      var c;
      const {
         dragConstraints: r,
         dragElastic: o
      } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (c = this.visualElement.projection) == null ? void 0 : c.layout, l = this.constraints;
      r && jr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = Dw(a.layoutBox, r) : this.constraints = !1, this.elastic = Iw(o), l !== this.constraints && a && this.constraints && !this.hasMutatedConstraints && Pt(f => {
         this.constraints !== !1 && this.getAxisMotionValue(f) && (this.constraints[f] = _w(a.layoutBox[f], this.constraints[f]))
      })
   }
   resolveRefConstraints() {
      const {
         dragConstraints: r,
         onMeasureDragConstraints: o
      } = this.getProps();
      if (!r || !jr(r)) return !1;
      const a = r.current,
         {
            projection: l
         } = this.visualElement;
      if (!l || !l.layout) return !1;
      const c = Nw(a, l.root, this.visualElement.getTransformPagePoint());
      let f = Lw(l.layout.layoutBox, c);
      if (o) {
         const h = o(xw(f));
         this.hasMutatedConstraints = !!h, h && (f = tg(h))
      }
      return f
   }
   startAnimation(r) {
      const {
         drag: o,
         dragMomentum: a,
         dragElastic: l,
         dragTransition: c,
         dragSnapToOrigin: f,
         onDragTransitionEnd: h
      } = this.getProps(), p = this.constraints || {}, m = Pt(y => {
         if (!ms(y, o, this.currentDirection)) return;
         let x = p && p[y] || {};
         f && (x = {
            min: 0,
            max: 0
         });
         const w = l ? 200 : 1e6,
            C = l ? 40 : 1e7,
            E = {
               type: "inertia",
               velocity: a ? r[y] : 0,
               bounceStiffness: w,
               bounceDamping: C,
               timeConstant: 750,
               restDelta: 1,
               restSpeed: 10,
               ...c,
               ...x
            };
         return this.startAxisValueAnimation(y, E)
      });
      return Promise.all(m).then(h)
   }
   startAxisValueAnimation(r, o) {
      const a = this.getAxisMotionValue(r);
      return mu(this.visualElement, r), a.start(ac(r, a, 0, o, this.visualElement, !1))
   }
   stopAnimation() {
      Pt(r => this.getAxisMotionValue(r).stop())
   }
   pauseAnimation() {
      Pt(r => {
         var o;
         return (o = this.getAxisMotionValue(r).animation) == null ? void 0 : o.pause()
      })
   }
   getAnimationState(r) {
      var o;
      return (o = this.getAxisMotionValue(r).animation) == null ? void 0 : o.state
   }
   getAxisMotionValue(r) {
      const o = `_drag${r.toUpperCase()}`,
         a = this.visualElement.getProps(),
         l = a[o];
      return l || this.visualElement.getValue(r, (a.initial ? a.initial[r] : void 0) || 0)
   }
   snapToCursor(r) {
      Pt(o => {
         const {
            drag: a
         } = this.getProps();
         if (!ms(o, a, this.currentDirection)) return;
         const {
            projection: l
         } = this.visualElement, c = this.getAxisMotionValue(o);
         if (l && l.layout) {
            const {
               min: f,
               max: h
            } = l.layout.layoutBox[o];
            c.set(r[o] - Ne(f, h, .5))
         }
      })
   }
   scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      const {
         drag: r,
         dragConstraints: o
      } = this.getProps(), {
         projection: a
      } = this.visualElement;
      if (!jr(o) || !a || !this.constraints) return;
      this.stopAnimation();
      const l = {
         x: 0,
         y: 0
      };
      Pt(f => {
         const h = this.getAxisMotionValue(f);
         if (h && this.constraints !== !1) {
            const p = h.get();
            l[f] = Vw({
               min: p,
               max: p
            }, this.constraints[f])
         }
      });
      const {
         transformTemplate: c
      } = this.visualElement.getProps();
      this.visualElement.current.style.transform = c ? c({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.resolveConstraints(), Pt(f => {
         if (!ms(f, r, null)) return;
         const h = this.getAxisMotionValue(f),
            {
               min: p,
               max: m
            } = this.constraints[f];
         h.set(Ne(p, m, l[f]))
      })
   }
   addListeners() {
      if (!this.visualElement.current) return;
      Ow.set(this.visualElement, this);
      const r = this.visualElement.current,
         o = _i(r, "pointerdown", p => {
            const {
               drag: m,
               dragListener: y = !0
            } = this.getProps();
            m && y && this.start(p)
         }),
         a = () => {
            const {
               dragConstraints: p
            } = this.getProps();
            jr(p) && p.current && (this.constraints = this.resolveRefConstraints())
         },
         {
            projection: l
         } = this.visualElement,
         c = l.addEventListener("measure", a);
      l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), Re.read(a);
      const f = Gi(window, "resize", () => this.scalePositionWithinConstraints()),
         h = l.addEventListener("didUpdate", ({
            delta: p,
            hasLayoutChanged: m
         }) => {
            this.isDragging && m && (Pt(y => {
               const x = this.getAxisMotionValue(y);
               x && (this.originPoint[y] += p[y].translate, x.set(x.get() + p[y].translate))
            }), this.visualElement.render())
         });
      return () => {
         f(), o(), c(), h && h()
      }
   }
   getProps() {
      const r = this.visualElement.getProps(),
         {
            drag: o = !1,
            dragDirectionLock: a = !1,
            dragPropagation: l = !1,
            dragConstraints: c = !1,
            dragElastic: f = xu,
            dragMomentum: h = !0
         } = r;
      return {
         ...r,
         drag: o,
         dragDirectionLock: a,
         dragPropagation: l,
         dragConstraints: c,
         dragElastic: f,
         dragMomentum: h
      }
   }
}

function ms(n, r, o) {
   return (r === !0 || r === n) && (o === null || o === n)
}

function zw(n, r = 10) {
   let o = null;
   return Math.abs(n.y) > r ? o = "y" : Math.abs(n.x) > r && (o = "x"), o
}
class Bw extends Ln {
   constructor(r) {
      super(r), this.removeGroupControls = Nt, this.removeListeners = Nt, this.controls = new Fw(r)
   }
   mount() {
      const {
         dragControls: r
      } = this.node.getProps();
      r && (this.removeGroupControls = r.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Nt
   }
   unmount() {
      this.removeGroupControls(), this.removeListeners()
   }
}
const op = n => (r, o) => {
   n && Re.postRender(() => n(r, o))
};
class Uw extends Ln {
   constructor() {
      super(...arguments), this.removePointerDownListener = Nt
   }
   onPointerDown(r) {
      this.session = new lg(r, this.createPanHandlers(), {
         transformPagePoint: this.node.getTransformPagePoint(),
         contextWindow: ag(this.node)
      })
   }
   createPanHandlers() {
      const {
         onPanSessionStart: r,
         onPanStart: o,
         onPan: a,
         onPanEnd: l
      } = this.node.getProps();
      return {
         onSessionStart: op(r),
         onStart: op(o),
         onMove: a,
         onEnd: (c, f) => {
            delete this.session, l && Re.postRender(() => l(c, f))
         }
      }
   }
   mount() {
      this.removePointerDownListener = _i(this.node.current, "pointerdown", r => this.onPointerDown(r))
   }
   update() {
      this.session && this.session.updateHandlers(this.createPanHandlers())
   }
   unmount() {
      this.removePointerDownListener(), this.session && this.session.end()
   }
}
const Ss = {
   hasAnimatedSinceResize: !0,
   hasEverUpdated: !1
};

function sp(n, r) {
   return r.max === r.min ? 0 : n / (r.max - r.min) * 100
}
const Ri = {
      correct: (n, r) => {
         if (!r.target) return n;
         if (typeof n == "string")
            if (se.test(n)) n = parseFloat(n);
            else return n;
         const o = sp(n, r.target.x),
            a = sp(n, r.target.y);
         return `${o}% ${a}%`
      }
   },
   $w = {
      correct: (n, {
         treeScale: r,
         projectionDelta: o
      }) => {
         const a = n,
            l = Dn.parse(n);
         if (l.length > 5) return a;
         const c = Dn.createTransformer(n),
            f = typeof l[0] != "number" ? 1 : 0,
            h = o.x.scale * r.x,
            p = o.y.scale * r.y;
         l[0 + f] /= h, l[1 + f] /= p;
         const m = Ne(h, p, .5);
         return typeof l[2 + f] == "number" && (l[2 + f] /= m), typeof l[3 + f] == "number" && (l[3 + f] /= m), c(l)
      }
   };
class Ww extends b.Component {
   componentDidMount() {
      const {
         visualElement: r,
         layoutGroup: o,
         switchLayoutGroup: a,
         layoutId: l
      } = this.props, {
         projection: c
      } = r;
      N1(Hw), c && (o.group && o.group.add(c), a && a.register && l && a.register(c), c.root.didUpdate(), c.addEventListener("animationComplete", () => {
         this.safeToRemove()
      }), c.setOptions({
         ...c.options,
         onExitComplete: () => this.safeToRemove()
      })), Ss.hasEverUpdated = !0
   }
   getSnapshotBeforeUpdate(r) {
      const {
         layoutDependency: o,
         visualElement: a,
         drag: l,
         isPresent: c
      } = this.props, {
         projection: f
      } = a;
      return f && (f.isPresent = c, l || r.layoutDependency !== o || o === void 0 || r.isPresent !== c ? f.willUpdate() : this.safeToRemove(), r.isPresent !== c && (c ? f.promote() : f.relegate() || Re.postRender(() => {
         const h = f.getStack();
         (!h || !h.members.length) && this.safeToRemove()
      }))), null
   }
   componentDidUpdate() {
      const {
         projection: r
      } = this.props.visualElement;
      r && (r.root.didUpdate(), Qu.postRender(() => {
         !r.currentAnimation && r.isLead() && this.safeToRemove()
      }))
   }
   componentWillUnmount() {
      const {
         visualElement: r,
         layoutGroup: o,
         switchLayoutGroup: a
      } = this.props, {
         projection: l
      } = r;
      l && (l.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(l), a && a.deregister && a.deregister(l))
   }
   safeToRemove() {
      const {
         safeToRemove: r
      } = this.props;
      r && r()
   }
   render() {
      return null
   }
}

function cg(n) {
   const [r, o] = d1(), a = b.useContext(Kp);
   return v.jsx(Ww, {
      ...n,
      layoutGroup: a,
      switchLayoutGroup: b.useContext(Um),
      isPresent: r,
      safeToRemove: o
   })
}
const Hw = {
   borderRadius: {
      ...Ri,
      applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
   },
   borderTopLeftRadius: Ri,
   borderTopRightRadius: Ri,
   borderBottomLeftRadius: Ri,
   borderBottomRightRadius: Ri,
   boxShadow: $w
};

function Kw(n, r, o) {
   const a = it(n) ? n : Lr(n);
   return a.start(ac("", a, r, o)), a.animation
}
const Gw = (n, r) => n.depth - r.depth;
class Yw {
   constructor() {
      this.children = [], this.isDirty = !1
   }
   add(r) {
      Mu(this.children, r), this.isDirty = !0
   }
   remove(r) {
      Du(this.children, r), this.isDirty = !0
   }
   forEach(r) {
      this.isDirty && this.children.sort(Gw), this.isDirty = !1, this.children.forEach(r)
   }
}

function Xw(n, r) {
   const o = pt.now(),
      a = ({
         timestamp: l
      }) => {
         const c = l - o;
         c >= r && (Mn(a), n(c - r))
      };
   return Re.setup(a, !0), () => Mn(a)
}
const dg = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
   Zw = dg.length,
   ap = n => typeof n == "string" ? parseFloat(n) : n,
   lp = n => typeof n == "number" || se.test(n);

function Qw(n, r, o, a, l, c) {
   l ? (n.opacity = Ne(0, o.opacity ?? 1, qw(a)), n.opacityExit = Ne(r.opacity ?? 1, 0, Jw(a))) : c && (n.opacity = Ne(r.opacity ?? 1, o.opacity ?? 1, a));
   for (let f = 0; f < Zw; f++) {
      const h = `border${dg[f]}Radius`;
      let p = up(r, h),
         m = up(o, h);
      if (p === void 0 && m === void 0) continue;
      p || (p = 0), m || (m = 0), p === 0 || m === 0 || lp(p) === lp(m) ? (n[h] = Math.max(Ne(ap(p), ap(m), a), 0), (Ht.test(m) || Ht.test(p)) && (n[h] += "%")) : n[h] = m
   }(r.rotate || o.rotate) && (n.rotate = Ne(r.rotate || 0, o.rotate || 0, a))
}

function up(n, r) {
   return n[r] !== void 0 ? n[r] : n.borderRadius
}
const qw = fg(0, .5, rm),
   Jw = fg(.5, .95, Nt);

function fg(n, r, o) {
   return a => a < n ? 0 : a > r ? 1 : o(Bi(n, r, a))
}

function cp(n, r) {
   n.min = r.min, n.max = r.max
}

function Et(n, r) {
   cp(n.x, r.x), cp(n.y, r.y)
}

function dp(n, r) {
   n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin
}

function fp(n, r, o, a, l) {
   return n -= r, n = As(n, 1 / o, a), l !== void 0 && (n = As(n, 1 / l, a)), n
}

function ek(n, r = 0, o = 1, a = .5, l, c = n, f = n) {
   if (Ht.test(r) && (r = parseFloat(r), r = Ne(f.min, f.max, r / 100) - f.min), typeof r != "number") return;
   let h = Ne(c.min, c.max, a);
   n === c && (h -= r), n.min = fp(n.min, r, o, h, l), n.max = fp(n.max, r, o, h, l)
}

function hp(n, r, [o, a, l], c, f) {
   ek(n, r[o], r[a], r[l], r.scale, c, f)
}
const tk = ["x", "scaleX", "originX"],
   nk = ["y", "scaleY", "originY"];

function pp(n, r, o, a) {
   hp(n.x, r, tk, o ? o.x : void 0, a ? a.x : void 0), hp(n.y, r, nk, o ? o.y : void 0, a ? a.y : void 0)
}

function mp(n) {
   return n.translate === 0 && n.scale === 1
}

function hg(n) {
   return mp(n.x) && mp(n.y)
}

function gp(n, r) {
   return n.min === r.min && n.max === r.max
}

function rk(n, r) {
   return gp(n.x, r.x) && gp(n.y, r.y)
}

function yp(n, r) {
   return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max)
}

function pg(n, r) {
   return yp(n.x, r.x) && yp(n.y, r.y)
}

function vp(n) {
   return at(n.x) / at(n.y)
}

function xp(n, r) {
   return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint
}
class ik {
   constructor() {
      this.members = []
   }
   add(r) {
      Mu(this.members, r), r.scheduleRender()
   }
   remove(r) {
      if (Du(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
         const o = this.members[this.members.length - 1];
         o && this.promote(o)
      }
   }
   relegate(r) {
      const o = this.members.findIndex(l => r === l);
      if (o === 0) return !1;
      let a;
      for (let l = o; l >= 0; l--) {
         const c = this.members[l];
         if (c.isPresent !== !1) {
            a = c;
            break
         }
      }
      return a ? (this.promote(a), !0) : !1
   }
   promote(r, o) {
      const a = this.lead;
      if (r !== a && (this.prevLead = a, this.lead = r, r.show(), a)) {
         a.instance && a.scheduleRender(), r.scheduleRender(), r.resumeFrom = a, o && (r.resumeFrom.preserveOpacity = !0), a.snapshot && (r.snapshot = a.snapshot, r.snapshot.latestValues = a.animationValues || a.latestValues), r.root && r.root.isUpdating && (r.isLayoutDirty = !0);
         const {
            crossfade: l
         } = r.options;
         l === !1 && a.hide()
      }
   }
   exitAnimationComplete() {
      this.members.forEach(r => {
         const {
            options: o,
            resumingFrom: a
         } = r;
         o.onExitComplete && o.onExitComplete(), a && a.options.onExitComplete && a.options.onExitComplete()
      })
   }
   scheduleRender() {
      this.members.forEach(r => {
         r.instance && r.scheduleRender(!1)
      })
   }
   removeLeadSnapshot() {
      this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
   }
}

function ok(n, r, o) {
   let a = "";
   const l = n.x.translate / r.x,
      c = n.y.translate / r.y,
      f = (o == null ? void 0 : o.z) || 0;
   if ((l || c || f) && (a = `translate3d(${l}px, ${c}px, ${f}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1/r.x}, ${1/r.y}) `), o) {
      const {
         transformPerspective: m,
         rotate: y,
         rotateX: x,
         rotateY: w,
         skewX: C,
         skewY: E
      } = o;
      m && (a = `perspective(${m}px) ${a}`), y && (a += `rotate(${y}deg) `), x && (a += `rotateX(${x}deg) `), w && (a += `rotateY(${w}deg) `), C && (a += `skewX(${C}deg) `), E && (a += `skewY(${E}deg) `)
   }
   const h = n.x.scale * r.x,
      p = n.y.scale * r.y;
   return (h !== 1 || p !== 1) && (a += `scale(${h}, ${p})`), a || "none"
}
const Kl = ["", "X", "Y", "Z"],
   sk = {
      visibility: "hidden"
   },
   ak = 1e3;
let lk = 0;

function Gl(n, r, o, a) {
   const {
      latestValues: l
   } = r;
   l[n] && (o[n] = l[n], r.setStaticValue(n, 0), a && (a[n] = 0))
}

function mg(n) {
   if (n.hasCheckedOptimisedAppear = !0, n.root === n) return;
   const {
      visualElement: r
   } = n.options;
   if (!r) return;
   const o = Qm(r);
   if (window.MotionHasOptimisedAnimation(o, "transform")) {
      const {
         layout: l,
         layoutId: c
      } = n.options;
      window.MotionCancelOptimisedAnimation(o, "transform", Re, !(l || c))
   }
   const {
      parent: a
   } = n;
   a && !a.hasCheckedOptimisedAppear && mg(a)
}

function gg({
   attachResizeListener: n,
   defaultParent: r,
   measureScroll: o,
   checkIsScrollRoot: a,
   resetTransform: l
}) {
   return class {
      constructor(f = {}, h = r == null ? void 0 : r()) {
         this.id = lk++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
            x: 1,
            y: 1
         }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
         }, this.updateProjection = () => {
            this.projectionUpdateScheduled = !1, this.nodes.forEach(dk), this.nodes.forEach(mk), this.nodes.forEach(gk), this.nodes.forEach(fk)
         }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = f, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
         for (let p = 0; p < this.path.length; p++) this.path[p].shouldResetTransform = !0;
         this.root === this && (this.nodes = new Yw)
      }
      addEventListener(f, h) {
         return this.eventHandlers.has(f) || this.eventHandlers.set(f, new _u), this.eventHandlers.get(f).add(h)
      }
      notifyListeners(f, ...h) {
         const p = this.eventHandlers.get(f);
         p && p.notify(...h)
      }
      hasListeners(f) {
         return this.eventHandlers.has(f)
      }
      mount(f) {
         if (this.instance) return;
         this.isSVG = _m(f) && !l1(f), this.instance = f;
         const {
            layoutId: h,
            layout: p,
            visualElement: m
         } = this.options;
         if (m && !m.current && m.mount(f), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (p || h) && (this.isLayoutDirty = !0), n) {
            let y;
            const x = () => this.root.updateBlockedByResize = !1;
            n(f, () => {
               this.root.updateBlockedByResize = !0, y && y(), y = Xw(x, 250), Ss.hasAnimatedSinceResize && (Ss.hasAnimatedSinceResize = !1, this.nodes.forEach(Sp))
            })
         }
         h && this.root.registerSharedNode(h, this), this.options.animate !== !1 && m && (h || p) && this.addEventListener("didUpdate", ({
            delta: y,
            hasLayoutChanged: x,
            hasRelativeLayoutChanged: w,
            layout: C
         }) => {
            if (this.isTreeAnimationBlocked()) {
               this.target = void 0, this.relativeTarget = void 0;
               return
            }
            const E = this.options.transition || m.getDefaultTransition() || kk,
               {
                  onLayoutAnimationStart: N,
                  onLayoutAnimationComplete: M
               } = m.getProps(),
               j = !this.targetLayout || !pg(this.targetLayout, C),
               V = !x && w;
            if (this.options.layoutRoot || this.resumeFrom || V || x && (j || !this.currentAnimation)) {
               this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
               const _ = {
                  ...Xu(E, "layout"),
                  onPlay: N,
                  onComplete: M
               };
               (m.shouldReduceMotion || this.options.layoutRoot) && (_.delay = 0, _.type = !1), this.startAnimation(_), this.setAnimationOrigin(y, V)
            } else x || Sp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
            this.targetLayout = C
         })
      }
      unmount() {
         this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
         const f = this.getStack();
         f && f.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Mn(this.updateProjection)
      }
      blockUpdate() {
         this.updateManuallyBlocked = !0
      }
      unblockUpdate() {
         this.updateManuallyBlocked = !1
      }
      isUpdateBlocked() {
         return this.updateManuallyBlocked || this.updateBlockedByResize
      }
      isTreeAnimationBlocked() {
         return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
      }
      startUpdate() {
         this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(yk), this.animationId++)
      }
      getTransformTemplate() {
         const {
            visualElement: f
         } = this.options;
         return f && f.getProps().transformTemplate
      }
      willUpdate(f = !0) {
         if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
            this.options.onExitComplete && this.options.onExitComplete();
            return
         }
         if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && mg(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
         this.isLayoutDirty = !0;
         for (let y = 0; y < this.path.length; y++) {
            const x = this.path[y];
            x.shouldResetTransform = !0, x.updateScroll("snapshot"), x.options.layoutRoot && x.willUpdate(!1)
         }
         const {
            layoutId: h,
            layout: p
         } = this.options;
         if (h === void 0 && !p) return;
         const m = this.getTransformTemplate();
         this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0, this.updateSnapshot(), f && this.notifyListeners("willUpdate")
      }
      update() {
         if (this.updateScheduled = !1, this.isUpdateBlocked()) {
            this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(wp);
            return
         }
         if (this.animationId <= this.animationCommitId) {
            this.nodes.forEach(kp);
            return
         }
         this.isUpdating || this.nodes.forEach(kp), this.animationCommitId = this.animationId, this.isUpdating = !1, this.nodes.forEach(pk), this.nodes.forEach(uk), this.nodes.forEach(ck), this.clearAllSnapshots();
         const h = pt.now();
         qe.delta = sn(0, 1e3 / 60, h - qe.timestamp), qe.timestamp = h, qe.isProcessing = !0, Il.update.process(qe), Il.preRender.process(qe), Il.render.process(qe), qe.isProcessing = !1
      }
      didUpdate() {
         this.updateScheduled || (this.updateScheduled = !0, Qu.read(this.scheduleUpdate))
      }
      clearAllSnapshots() {
         this.nodes.forEach(hk), this.sharedNodes.forEach(vk)
      }
      scheduleUpdateProjection() {
         this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Re.preRender(this.updateProjection, !1, !0))
      }
      scheduleCheckAfterUnmount() {
         Re.postRender(() => {
            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
         })
      }
      updateSnapshot() {
         this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !at(this.snapshot.measuredBox.x) && !at(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
      }
      updateLayout() {
         if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
         if (this.resumeFrom && !this.resumeFrom.instance)
            for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
         const f = this.layout;
         this.layout = this.measure(!1), this.layoutCorrected = Ve(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
         const {
            visualElement: h
         } = this.options;
         h && h.notify("LayoutMeasure", this.layout.layoutBox, f ? f.layoutBox : void 0)
      }
      updateScroll(f = "measure") {
         let h = !!(this.options.layoutScroll && this.instance);
         if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === f && (h = !1), h && this.instance) {
            const p = a(this.instance);
            this.scroll = {
               animationId: this.root.animationId,
               phase: f,
               isRoot: p,
               offset: o(this.instance),
               wasRoot: this.scroll ? this.scroll.isRoot : p
            }
         }
      }
      resetTransform() {
         if (!l) return;
         const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
            h = this.projectionDelta && !hg(this.projectionDelta),
            p = this.getTransformTemplate(),
            m = p ? p(this.latestValues, "") : void 0,
            y = m !== this.prevTransformTemplateValue;
         f && this.instance && (h || qn(this.latestValues) || y) && (l(this.instance, m), this.shouldResetTransform = !1, this.scheduleRender())
      }
      measure(f = !0) {
         const h = this.measurePageBox();
         let p = this.removeElementScroll(h);
         return f && (p = this.removeTransform(p)), Sk(p), {
            animationId: this.root.animationId,
            measuredBox: h,
            layoutBox: p,
            latestValues: {},
            source: this.id
         }
      }
      measurePageBox() {
         var m;
         const {
            visualElement: f
         } = this.options;
         if (!f) return Ve();
         const h = f.measureViewportBox();
         if (!(((m = this.scroll) == null ? void 0 : m.wasRoot) || this.path.some(Tk))) {
            const {
               scroll: y
            } = this.root;
            y && (Mr(h.x, y.offset.x), Mr(h.y, y.offset.y))
         }
         return h
      }
      removeElementScroll(f) {
         var p;
         const h = Ve();
         if (Et(h, f), (p = this.scroll) != null && p.wasRoot) return h;
         for (let m = 0; m < this.path.length; m++) {
            const y = this.path[m],
               {
                  scroll: x,
                  options: w
               } = y;
            y !== this.root && x && w.layoutScroll && (x.wasRoot && Et(h, f), Mr(h.x, x.offset.x), Mr(h.y, x.offset.y))
         }
         return h
      }
      applyTransform(f, h = !1) {
         const p = Ve();
         Et(p, f);
         for (let m = 0; m < this.path.length; m++) {
            const y = this.path[m];
            !h && y.options.layoutScroll && y.scroll && y !== y.root && Dr(p, {
               x: -y.scroll.offset.x,
               y: -y.scroll.offset.y
            }), qn(y.latestValues) && Dr(p, y.latestValues)
         }
         return qn(this.latestValues) && Dr(p, this.latestValues), p
      }
      removeTransform(f) {
         const h = Ve();
         Et(h, f);
         for (let p = 0; p < this.path.length; p++) {
            const m = this.path[p];
            if (!m.instance || !qn(m.latestValues)) continue;
            yu(m.latestValues) && m.updateSnapshot();
            const y = Ve(),
               x = m.measurePageBox();
            Et(y, x), pp(h, m.latestValues, m.snapshot ? m.snapshot.layoutBox : void 0, y)
         }
         return qn(this.latestValues) && pp(h, this.latestValues), h
      }
      setTargetDelta(f) {
         this.targetDelta = f, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
      }
      setOptions(f) {
         this.options = {
            ...this.options,
            ...f,
            crossfade: f.crossfade !== void 0 ? f.crossfade : !0
         }
      }
      clearMeasurements() {
         this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
      }
      forceRelativeParentToResolveTarget() {
         this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== qe.timestamp && this.relativeParent.resolveTargetDelta(!0)
      }
      resolveTargetDelta(f = !1) {
         var w;
         const h = this.getLead();
         this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
         const p = !!this.resumingFrom || this !== h;
         if (!(f || p && this.isSharedProjectionDirty || this.isProjectionDirty || (w = this.parent) != null && w.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
         const {
            layout: y,
            layoutId: x
         } = this.options;
         if (!(!this.layout || !(y || x))) {
            if (this.resolvedRelativeTargetAt = qe.timestamp, !this.targetDelta && !this.relativeTarget) {
               const C = this.getClosestProjectingParent();
               C && C.layout && this.animationProgress !== 1 ? (this.relativeParent = C, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ve(), this.relativeTargetOrigin = Ve(), Oi(this.relativeTargetOrigin, this.layout.layoutBox, C.layout.layoutBox), Et(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
            }
            if (!(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ve(), this.targetWithTransforms = Ve()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Ew(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Et(this.target, this.layout.layoutBox), og(this.target, this.targetDelta)) : Et(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget)) {
               this.attemptToResolveRelativeTarget = !1;
               const C = this.getClosestProjectingParent();
               C && !!C.resumingFrom == !!this.resumingFrom && !C.options.layoutScroll && C.target && this.animationProgress !== 1 ? (this.relativeParent = C, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ve(), this.relativeTargetOrigin = Ve(), Oi(this.relativeTargetOrigin, this.target, C.target), Et(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
            }
         }
      }
      getClosestProjectingParent() {
         if (!(!this.parent || yu(this.parent.latestValues) || ig(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
      }
      isProjecting() {
         return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
      }
      calcProjection() {
         var E;
         const f = this.getLead(),
            h = !!this.resumingFrom || this !== f;
         let p = !0;
         if ((this.isProjectionDirty || (E = this.parent) != null && E.isProjectionDirty) && (p = !1), h && (this.isSharedProjectionDirty || this.isTransformDirty) && (p = !1), this.resolvedRelativeTargetAt === qe.timestamp && (p = !1), p) return;
         const {
            layout: m,
            layoutId: y
         } = this.options;
         if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || y)) return;
         Et(this.layoutCorrected, this.layout.layoutBox);
         const x = this.treeScale.x,
            w = this.treeScale.y;
         Pw(this.layoutCorrected, this.treeScale, this.path, h), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = Ve());
         const {
            target: C
         } = f;
         if (!C) {
            this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
            return
         }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (dp(this.prevProjectionDelta.x, this.projectionDelta.x), dp(this.prevProjectionDelta.y, this.projectionDelta.y)), Ii(this.projectionDelta, this.layoutCorrected, C, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== w || !xp(this.projectionDelta.x, this.prevProjectionDelta.x) || !xp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", C))
      }
      hide() {
         this.isVisible = !1
      }
      show() {
         this.isVisible = !0
      }
      scheduleRender(f = !0) {
         var h;
         if ((h = this.options.visualElement) == null || h.scheduleRender(), f) {
            const p = this.getStack();
            p && p.scheduleRender()
         }
         this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
      }
      createProjectionDeltas() {
         this.prevProjectionDelta = Ar(), this.projectionDelta = Ar(), this.projectionDeltaWithTransform = Ar()
      }
      setAnimationOrigin(f, h = !1) {
         const p = this.snapshot,
            m = p ? p.latestValues : {},
            y = {
               ...this.latestValues
            },
            x = Ar();
         (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
         const w = Ve(),
            C = p ? p.source : void 0,
            E = this.layout ? this.layout.source : void 0,
            N = C !== E,
            M = this.getStack(),
            j = !M || M.members.length <= 1,
            V = !!(N && !j && this.options.crossfade === !0 && !this.path.some(wk));
         this.animationProgress = 0;
         let _;
         this.mixTargetDelta = W => {
            const $ = W / 1e3;
            Tp(x.x, f.x, $), Tp(x.y, f.y, $), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Oi(w, this.layout.layoutBox, this.relativeParent.layout.layoutBox), xk(this.relativeTarget, this.relativeTargetOrigin, w, $), _ && rk(this.relativeTarget, _) && (this.isProjectionDirty = !1), _ || (_ = Ve()), Et(_, this.relativeTarget)), N && (this.animationValues = y, Qw(y, m, this.latestValues, $, V, j)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = $
         }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
      }
      startAnimation(f) {
         var h, p, m;
         this.notifyListeners("animationStart"), (h = this.currentAnimation) == null || h.stop(), (m = (p = this.resumingFrom) == null ? void 0 : p.currentAnimation) == null || m.stop(), this.pendingAnimation && (Mn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Re.update(() => {
            Ss.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Lr(0)), this.currentAnimation = Kw(this.motionValue, [0, 1e3], {
               ...f,
               velocity: 0,
               isSync: !0,
               onUpdate: y => {
                  this.mixTargetDelta(y), f.onUpdate && f.onUpdate(y)
               },
               onStop: () => {},
               onComplete: () => {
                  f.onComplete && f.onComplete(), this.completeAnimation()
               }
            }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
         })
      }
      completeAnimation() {
         this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
         const f = this.getStack();
         f && f.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
      }
      finishAnimation() {
         this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ak), this.currentAnimation.stop()), this.completeAnimation()
      }
      applyTransformsToTarget() {
         const f = this.getLead();
         let {
            targetWithTransforms: h,
            target: p,
            layout: m,
            latestValues: y
         } = f;
         if (!(!h || !p || !m)) {
            if (this !== f && this.layout && m && yg(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
               p = this.target || Ve();
               const x = at(this.layout.layoutBox.x);
               p.x.min = f.target.x.min, p.x.max = p.x.min + x;
               const w = at(this.layout.layoutBox.y);
               p.y.min = f.target.y.min, p.y.max = p.y.min + w
            }
            Et(h, p), Dr(h, y), Ii(this.projectionDeltaWithTransform, this.layoutCorrected, h, y)
         }
      }
      registerSharedNode(f, h) {
         this.sharedNodes.has(f) || this.sharedNodes.set(f, new ik), this.sharedNodes.get(f).add(h);
         const m = h.options.initialPromotionConfig;
         h.promote({
            transition: m ? m.transition : void 0,
            preserveFollowOpacity: m && m.shouldPreserveFollowOpacity ? m.shouldPreserveFollowOpacity(h) : void 0
         })
      }
      isLead() {
         const f = this.getStack();
         return f ? f.lead === this : !0
      }
      getLead() {
         var h;
         const {
            layoutId: f
         } = this.options;
         return f ? ((h = this.getStack()) == null ? void 0 : h.lead) || this : this
      }
      getPrevLead() {
         var h;
         const {
            layoutId: f
         } = this.options;
         return f ? (h = this.getStack()) == null ? void 0 : h.prevLead : void 0
      }
      getStack() {
         const {
            layoutId: f
         } = this.options;
         if (f) return this.root.sharedNodes.get(f)
      }
      promote({
         needsReset: f,
         transition: h,
         preserveFollowOpacity: p
      } = {}) {
         const m = this.getStack();
         m && m.promote(this, p), f && (this.projectionDelta = void 0, this.needsReset = !0), h && this.setOptions({
            transition: h
         })
      }
      relegate() {
         const f = this.getStack();
         return f ? f.relegate(this) : !1
      }
      resetSkewAndRotation() {
         const {
            visualElement: f
         } = this.options;
         if (!f) return;
         let h = !1;
         const {
            latestValues: p
         } = f;
         if ((p.z || p.rotate || p.rotateX || p.rotateY || p.rotateZ || p.skewX || p.skewY) && (h = !0), !h) return;
         const m = {};
         p.z && Gl("z", f, m, this.animationValues);
         for (let y = 0; y < Kl.length; y++) Gl(`rotate${Kl[y]}`, f, m, this.animationValues), Gl(`skew${Kl[y]}`, f, m, this.animationValues);
         f.render();
         for (const y in m) f.setStaticValue(y, m[y]), this.animationValues && (this.animationValues[y] = m[y]);
         f.scheduleRender()
      }
      getProjectionStyles(f) {
         if (!this.instance || this.isSVG) return;
         if (!this.isVisible) return sk;
         const h = {
               visibility: ""
            },
            p = this.getTransformTemplate();
         if (this.needsReset) return this.needsReset = !1, h.opacity = "", h.pointerEvents = ks(f == null ? void 0 : f.pointerEvents) || "", h.transform = p ? p(this.latestValues, "") : "none", h;
         const m = this.getLead();
         if (!this.projectionDelta || !this.layout || !m.target) {
            const C = {};
            return this.options.layoutId && (C.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, C.pointerEvents = ks(f == null ? void 0 : f.pointerEvents) || ""), this.hasProjected && !qn(this.latestValues) && (C.transform = p ? p({}, "") : "none", this.hasProjected = !1), C
         }
         const y = m.animationValues || m.latestValues;
         this.applyTransformsToTarget(), h.transform = ok(this.projectionDeltaWithTransform, this.treeScale, y), p && (h.transform = p(y, h.transform));
         const {
            x,
            y: w
         } = this.projectionDelta;
         h.transformOrigin = `${x.origin*100}% ${w.origin*100}% 0`, m.animationValues ? h.opacity = m === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : h.opacity = m === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
         for (const C in Hi) {
            if (y[C] === void 0) continue;
            const {
               correct: E,
               applyTo: N,
               isCSSVariable: M
            } = Hi[C], j = h.transform === "none" ? y[C] : E(y[C], m);
            if (N) {
               const V = N.length;
               for (let _ = 0; _ < V; _++) h[N[_]] = j
            } else M ? this.options.visualElement.renderState.vars[C] = j : h[C] = j
         }
         return this.options.layoutId && (h.pointerEvents = m === this ? ks(f == null ? void 0 : f.pointerEvents) || "" : "none"), h
      }
      clearSnapshot() {
         this.resumeFrom = this.snapshot = void 0
      }
      resetTree() {
         this.root.nodes.forEach(f => {
            var h;
            return (h = f.currentAnimation) == null ? void 0 : h.stop()
         }), this.root.nodes.forEach(wp), this.root.sharedNodes.clear()
      }
   }
}

function uk(n) {
   n.updateLayout()
}

function ck(n) {
   var o;
   const r = ((o = n.resumeFrom) == null ? void 0 : o.snapshot) || n.snapshot;
   if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
      const {
         layoutBox: a,
         measuredBox: l
      } = n.layout, {
         animationType: c
      } = n.options, f = r.source !== n.layout.source;
      c === "size" ? Pt(x => {
         const w = f ? r.measuredBox[x] : r.layoutBox[x],
            C = at(w);
         w.min = a[x].min, w.max = w.min + C
      }) : yg(c, r.layoutBox, a) && Pt(x => {
         const w = f ? r.measuredBox[x] : r.layoutBox[x],
            C = at(a[x]);
         w.max = w.min + C, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[x].max = n.relativeTarget[x].min + C)
      });
      const h = Ar();
      Ii(h, a, r.layoutBox);
      const p = Ar();
      f ? Ii(p, n.applyTransform(l, !0), r.measuredBox) : Ii(p, a, r.layoutBox);
      const m = !hg(h);
      let y = !1;
      if (!n.resumeFrom) {
         const x = n.getClosestProjectingParent();
         if (x && !x.resumeFrom) {
            const {
               snapshot: w,
               layout: C
            } = x;
            if (w && C) {
               const E = Ve();
               Oi(E, r.layoutBox, w.layoutBox);
               const N = Ve();
               Oi(N, a, C.layoutBox), pg(E, N) || (y = !0), x.options.layoutRoot && (n.relativeTarget = N, n.relativeTargetOrigin = E, n.relativeParent = x)
            }
         }
      }
      n.notifyListeners("didUpdate", {
         layout: a,
         snapshot: r,
         delta: p,
         layoutDelta: h,
         hasLayoutChanged: m,
         hasRelativeLayoutChanged: y
      })
   } else if (n.isLead()) {
      const {
         onExitComplete: a
      } = n.options;
      a && a()
   }
   n.options.transition = void 0
}

function dk(n) {
   n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty))
}

function fk(n) {
   n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1
}

function hk(n) {
   n.clearSnapshot()
}

function wp(n) {
   n.clearMeasurements()
}

function kp(n) {
   n.isLayoutDirty = !1
}

function pk(n) {
   const {
      visualElement: r
   } = n.options;
   r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform()
}

function Sp(n) {
   n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0
}

function mk(n) {
   n.resolveTargetDelta()
}

function gk(n) {
   n.calcProjection()
}

function yk(n) {
   n.resetSkewAndRotation()
}

function vk(n) {
   n.removeLeadSnapshot()
}

function Tp(n, r, o) {
   n.translate = Ne(r.translate, 0, o), n.scale = Ne(r.scale, 1, o), n.origin = r.origin, n.originPoint = r.originPoint
}

function Cp(n, r, o, a) {
   n.min = Ne(r.min, o.min, a), n.max = Ne(r.max, o.max, a)
}

function xk(n, r, o, a) {
   Cp(n.x, r.x, o.x, a), Cp(n.y, r.y, o.y, a)
}

function wk(n) {
   return n.animationValues && n.animationValues.opacityExit !== void 0
}
const kk = {
      duration: .45,
      ease: [.4, 0, .1, 1]
   },
   bp = n => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n),
   Ep = bp("applewebkit/") && !bp("chrome/") ? Math.round : Nt;

function Pp(n) {
   n.min = Ep(n.min), n.max = Ep(n.max)
}

function Sk(n) {
   Pp(n.x), Pp(n.y)
}

function yg(n, r, o) {
   return n === "position" || n === "preserve-aspect" && !bw(vp(r), vp(o), .2)
}

function Tk(n) {
   var r;
   return n !== n.root && ((r = n.scroll) == null ? void 0 : r.wasRoot)
}
const Ck = gg({
      attachResizeListener: (n, r) => Gi(n, "resize", r),
      measureScroll: () => ({
         x: document.documentElement.scrollLeft || document.body.scrollLeft,
         y: document.documentElement.scrollTop || document.body.scrollTop
      }),
      checkIsScrollRoot: () => !0
   }),
   Yl = {
      current: void 0
   },
   vg = gg({
      measureScroll: n => ({
         x: n.scrollLeft,
         y: n.scrollTop
      }),
      defaultParent: () => {
         if (!Yl.current) {
            const n = new Ck({});
            n.mount(window), n.setOptions({
               layoutScroll: !0
            }), Yl.current = n
         }
         return Yl.current
      },
      resetTransform: (n, r) => {
         n.style.transform = r !== void 0 ? r : "none"
      },
      checkIsScrollRoot: n => window.getComputedStyle(n).position === "fixed"
   }),
   bk = {
      pan: {
         Feature: Uw
      },
      drag: {
         Feature: Bw,
         ProjectionNode: vg,
         MeasureLayout: cg
      }
   };

function Np(n, r, o) {
   const {
      props: a
   } = n;
   n.animationState && a.whileHover && n.animationState.setActive("whileHover", o === "Start");
   const l = "onHover" + o,
      c = a[l];
   c && Re.postRender(() => c(r, qi(r)))
}
class Ek extends Ln {
   mount() {
      const {
         current: r
      } = this.node;
      r && (this.unmount = r1(r, (o, a) => (Np(this.node, a, "Start"), l => Np(this.node, l, "End"))))
   }
   unmount() {}
}
class Pk extends Ln {
   constructor() {
      super(...arguments), this.isActive = !1
   }
   onFocus() {
      let r = !1;
      try {
         r = this.node.current.matches(":focus-visible")
      } catch {
         r = !0
      }!r || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
   }
   onBlur() {
      !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
   }
   mount() {
      this.unmount = Xi(Gi(this.node.current, "focus", () => this.onFocus()), Gi(this.node.current, "blur", () => this.onBlur()))
   }
   unmount() {}
}

function Rp(n, r, o) {
   const {
      props: a
   } = n;
   if (n.current instanceof HTMLButtonElement && n.current.disabled) return;
   n.animationState && a.whileTap && n.animationState.setActive("whileTap", o === "Start");
   const l = "onTap" + (o === "End" ? "" : o),
      c = a[l];
   c && Re.postRender(() => c(r, qi(r)))
}
class Nk extends Ln {
   mount() {
      const {
         current: r
      } = this.node;
      r && (this.unmount = a1(r, (o, a) => (Rp(this.node, a, "Start"), (l, {
         success: c
      }) => Rp(this.node, l, c ? "End" : "Cancel")), {
         useGlobalTarget: this.node.props.globalTapTarget
      }))
   }
   unmount() {}
}
const wu = new WeakMap,
   Xl = new WeakMap,
   Rk = n => {
      const r = wu.get(n.target);
      r && r(n)
   },
   jk = n => {
      n.forEach(Rk)
   };

function Ak({
   root: n,
   ...r
}) {
   const o = n || document;
   Xl.has(o) || Xl.set(o, {});
   const a = Xl.get(o),
      l = JSON.stringify(r);
   return a[l] || (a[l] = new IntersectionObserver(jk, {
      root: n,
      ...r
   })), a[l]
}

function Mk(n, r, o) {
   const a = Ak(r);
   return wu.set(n, o), a.observe(n), () => {
      wu.delete(n), a.unobserve(n)
   }
}
const Dk = {
   some: 0,
   all: 1
};
class Lk extends Ln {
   constructor() {
      super(...arguments), this.hasEnteredView = !1, this.isInView = !1
   }
   startObserver() {
      this.unmount();
      const {
         viewport: r = {}
      } = this.node.getProps(), {
         root: o,
         margin: a,
         amount: l = "some",
         once: c
      } = r, f = {
         root: o ? o.current : void 0,
         rootMargin: a,
         threshold: typeof l == "number" ? l : Dk[l]
      }, h = p => {
         const {
            isIntersecting: m
         } = p;
         if (this.isInView === m || (this.isInView = m, c && !m && this.hasEnteredView)) return;
         m && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", m);
         const {
            onViewportEnter: y,
            onViewportLeave: x
         } = this.node.getProps(), w = m ? y : x;
         w && w(p)
      };
      return Mk(this.node.current, f, h)
   }
   mount() {
      this.startObserver()
   }
   update() {
      if (typeof IntersectionObserver > "u") return;
      const {
         props: r,
         prevProps: o
      } = this.node;
      ["amount", "margin", "root"].some(Vk(r, o)) && this.startObserver()
   }
   unmount() {}
}

function Vk({
   viewport: n = {}
}, {
   viewport: r = {}
} = {}) {
   return o => n[o] !== r[o]
}
const _k = {
      inView: {
         Feature: Lk
      },
      tap: {
         Feature: Nk
      },
      focus: {
         Feature: Pk
      },
      hover: {
         Feature: Ek
      }
   },
   Ik = {
      layout: {
         ProjectionNode: vg,
         MeasureLayout: cg
      }
   },
   ku = {
      current: null
   },
   xg = {
      current: !1
   };

function Ok() {
   if (xg.current = !0, !!ju)
      if (window.matchMedia) {
         const n = window.matchMedia("(prefers-reduced-motion)"),
            r = () => ku.current = n.matches;
         n.addListener(r), r()
      } else ku.current = !1
}
const Fk = new WeakMap;

function zk(n, r, o) {
   for (const a in r) {
      const l = r[a],
         c = o[a];
      if (it(l)) n.addValue(a, l);
      else if (it(c)) n.addValue(a, Lr(l, {
         owner: n
      }));
      else if (c !== l)
         if (n.hasValue(a)) {
            const f = n.getValue(a);
            f.liveStyle === !0 ? f.jump(l) : f.hasAnimated || f.set(l)
         } else {
            const f = n.getStaticValue(a);
            n.addValue(a, Lr(f !== void 0 ? f : l, {
               owner: n
            }))
         }
   }
   for (const a in o) r[a] === void 0 && n.removeValue(a);
   return r
}
const jp = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class Bk {
   scrapeMotionValuesFromProps(r, o, a) {
      return {}
   }
   constructor({
      parent: r,
      props: o,
      presenceContext: a,
      reducedMotionConfig: l,
      blockInitialAnimation: c,
      visualState: f
   }, h = {}) {
      this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = Yu, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
         this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
         const w = pt.now();
         this.renderScheduledAt < w && (this.renderScheduledAt = w, Re.render(this.render, !1, !0))
      };
      const {
         latestValues: p,
         renderState: m
      } = f;
      this.latestValues = p, this.baseTarget = {
         ...p
      }, this.initialValues = o.initial ? {
         ...p
      } : {}, this.renderState = m, this.parent = r, this.props = o, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = l, this.options = h, this.blockInitialAnimation = !!c, this.isControllingVariants = Vs(o), this.isVariantNode = zm(o), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(r && r.current);
      const {
         willChange: y,
         ...x
      } = this.scrapeMotionValuesFromProps(o, {}, this);
      for (const w in x) {
         const C = x[w];
         p[w] !== void 0 && it(C) && C.set(p[w], !1)
      }
   }
   mount(r) {
      this.current = r, Fk.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((o, a) => this.bindToMotionValue(a, o)), xg.current || Ok(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : ku.current, this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
   }
   unmount() {
      this.projection && this.projection.unmount(), Mn(this.notifyUpdate), Mn(this.render), this.valueSubscriptions.forEach(r => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
      for (const r in this.events) this.events[r].clear();
      for (const r in this.features) {
         const o = this.features[r];
         o && (o.unmount(), o.isMounted = !1)
      }
      this.current = null
   }
   bindToMotionValue(r, o) {
      this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)();
      const a = Or.has(r);
      a && this.onBindTransform && this.onBindTransform();
      const l = o.on("change", h => {
            this.latestValues[r] = h, this.props.onUpdate && Re.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0)
         }),
         c = o.on("renderRequest", this.scheduleRender);
      let f;
      window.MotionCheckAppearSync && (f = window.MotionCheckAppearSync(this, r, o)), this.valueSubscriptions.set(r, () => {
         l(), c(), f && f(), o.owner && o.stop()
      })
   }
   sortNodePosition(r) {
      return !this.current || !this.sortInstanceNodePosition || this.type !== r.type ? 0 : this.sortInstanceNodePosition(this.current, r.current)
   }
   updateFeatures() {
      let r = "animation";
      for (r in Vr) {
         const o = Vr[r];
         if (!o) continue;
         const {
            isEnabled: a,
            Feature: l
         } = o;
         if (!this.features[r] && l && a(this.props) && (this.features[r] = new l(this)), this.features[r]) {
            const c = this.features[r];
            c.isMounted ? c.update() : (c.mount(), c.isMounted = !0)
         }
      }
   }
   triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props)
   }
   measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ve()
   }
   getStaticValue(r) {
      return this.latestValues[r]
   }
   setStaticValue(r, o) {
      this.latestValues[r] = o
   }
   update(r, o) {
      (r.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = r, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
      for (let a = 0; a < jp.length; a++) {
         const l = jp[a];
         this.propEventSubscriptions[l] && (this.propEventSubscriptions[l](), delete this.propEventSubscriptions[l]);
         const c = "on" + l,
            f = r[c];
         f && (this.propEventSubscriptions[l] = this.on(l, f))
      }
      this.prevMotionValues = zk(this, this.scrapeMotionValuesFromProps(r, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
   }
   getProps() {
      return this.props
   }
   getVariant(r) {
      return this.props.variants ? this.props.variants[r] : void 0
   }
   getDefaultTransition() {
      return this.props.transition
   }
   getTransformPagePoint() {
      return this.props.transformPagePoint
   }
   getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
   }
   addVariantChild(r) {
      const o = this.getClosestVariantNode();
      if (o) return o.variantChildren && o.variantChildren.add(r), () => o.variantChildren.delete(r)
   }
   addValue(r, o) {
      const a = this.values.get(r);
      o !== a && (a && this.removeValue(r), this.bindToMotionValue(r, o), this.values.set(r, o), this.latestValues[r] = o.get())
   }
   removeValue(r) {
      this.values.delete(r);
      const o = this.valueSubscriptions.get(r);
      o && (o(), this.valueSubscriptions.delete(r)), delete this.latestValues[r], this.removeValueFromRenderState(r, this.renderState)
   }
   hasValue(r) {
      return this.values.has(r)
   }
   getValue(r, o) {
      if (this.props.values && this.props.values[r]) return this.props.values[r];
      let a = this.values.get(r);
      return a === void 0 && o !== void 0 && (a = Lr(o === null ? void 0 : o, {
         owner: this
      }), this.addValue(r, a)), a
   }
   readValue(r, o) {
      let a = this.latestValues[r] !== void 0 || !this.current ? this.latestValues[r] : this.getBaseTargetFromProps(this.props, r) ?? this.readValueFromInstance(this.current, r, this.options);
      return a != null && (typeof a == "string" && (Gp(a) || Xp(a)) ? a = parseFloat(a) : !c1(a) && Dn.test(o) && (a = Am(r, o)), this.setBaseTarget(r, it(a) ? a.get() : a)), it(a) ? a.get() : a
   }
   setBaseTarget(r, o) {
      this.baseTarget[r] = o
   }
   getBaseTarget(r) {
      var c;
      const {
         initial: o
      } = this.props;
      let a;
      if (typeof o == "string" || typeof o == "object") {
         const f = oc(this.props, o, (c = this.presenceContext) == null ? void 0 : c.custom);
         f && (a = f[r])
      }
      if (o && a !== void 0) return a;
      const l = this.getBaseTargetFromProps(this.props, r);
      return l !== void 0 && !it(l) ? l : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r]
   }
   on(r, o) {
      return this.events[r] || (this.events[r] = new _u), this.events[r].add(o)
   }
   notify(r, ...o) {
      this.events[r] && this.events[r].notify(...o)
   }
}
class wg extends Bk {
   constructor() {
      super(...arguments), this.KeyframeResolver = qx
   }
   sortInstanceNodePosition(r, o) {
      return r.compareDocumentPosition(o) & 2 ? 1 : -1
   }
   getBaseTargetFromProps(r, o) {
      return r.style ? r.style[o] : void 0
   }
   removeValueFromRenderState(r, {
      vars: o,
      style: a
   }) {
      delete o[r], delete a[r]
   }
   handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      const {
         children: r
      } = this.props;
      it(r) && (this.childSubscription = r.on("change", o => {
         this.current && (this.current.textContent = `${o}`)
      }))
   }
}

function kg(n, {
   style: r,
   vars: o
}, a, l) {
   Object.assign(n.style, r, l && l.getProjectionStyles(a));
   for (const c in o) n.style.setProperty(c, o[c])
}

function Uk(n) {
   return window.getComputedStyle(n)
}
class $k extends wg {
   constructor() {
      super(...arguments), this.type = "html", this.renderInstance = kg
   }
   readValueFromInstance(r, o) {
      var a;
      if (Or.has(o)) return (a = this.projection) != null && a.isProjecting ? lu(o) : yx(r, o); {
         const l = Uk(r),
            c = (Fu(o) ? l.getPropertyValue(o) : l[o]) || 0;
         return typeof c == "string" ? c.trim() : c
      }
   }
   measureInstanceViewportBox(r, {
      transformPagePoint: o
   }) {
      return sg(r, o)
   }
   build(r, o, a) {
      nc(r, o, a.transformTemplate)
   }
   scrapeMotionValuesFromProps(r, o, a) {
      return sc(r, o, a)
   }
}
const Sg = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);

function Wk(n, r, o, a) {
   kg(n, r, void 0, a);
   for (const l in r.attrs) n.setAttribute(Sg.has(l) ? l : tc(l), r.attrs[l])
}
class Hk extends wg {
   constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ve
   }
   getBaseTargetFromProps(r, o) {
      return r[o]
   }
   readValueFromInstance(r, o) {
      if (Or.has(o)) {
         const a = jm(o);
         return a && a.default || 0
      }
      return o = Sg.has(o) ? o : tc(o), r.getAttribute(o)
   }
   scrapeMotionValuesFromProps(r, o, a) {
      return Zm(r, o, a)
   }
   build(r, o, a) {
      Km(r, o, this.isSVGTag, a.transformTemplate, a.style)
   }
   renderInstance(r, o, a, l) {
      Wk(r, o, a, l)
   }
   mount(r) {
      this.isSVGTag = Ym(r.tagName), super.mount(r)
   }
}
const Kk = (n, r) => ic(n) ? new Hk(r) : new $k(r, {
      allowProjection: n !== b.Fragment
   }),
   Gk = H1({
      ...yw,
      ..._k,
      ...bk,
      ...Ik
   }, Kk),
   rt = g1(Gk);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yk = n => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
   Tg = (...n) => n.filter((r, o, a) => !!r && r.trim() !== "" && a.indexOf(r) === o).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Xk = {
   xmlns: "http://www.w3.org/2000/svg",
   width: 24,
   height: 24,
   viewBox: "0 0 24 24",
   fill: "none",
   stroke: "currentColor",
   strokeWidth: 2,
   strokeLinecap: "round",
   strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zk = b.forwardRef(({
   color: n = "currentColor",
   size: r = 24,
   strokeWidth: o = 2,
   absoluteStrokeWidth: a,
   className: l = "",
   children: c,
   iconNode: f,
   ...h
}, p) => b.createElement("svg", {
   ref: p,
   ...Xk,
   width: r,
   height: r,
   stroke: n,
   strokeWidth: a ? Number(o) * 24 / Number(r) : o,
   className: Tg("lucide", l),
   ...h
}, [...f.map(([m, y]) => b.createElement(m, y)), ...Array.isArray(c) ? c : [c]]));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rt = (n, r) => {
   const o = b.forwardRef(({
      className: a,
      ...l
   }, c) => b.createElement(Zk, {
      ref: c,
      iconNode: r,
      className: Tg(`lucide-${Yk(n)}`, a),
      ...l
   }));
   return o.displayName = `${n}`, o
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qk = [
      ["path", {
         d: "m6 9 6 6 6-6",
         key: "qrunsl"
      }]
   ],
   qk = Rt("ChevronDown", Qk);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jk = [
      ["circle", {
         cx: "12",
         cy: "12",
         r: "10",
         key: "1mglay"
      }],
      ["polyline", {
         points: "12 6 12 12 16 14",
         key: "68esgv"
      }]
   ],
   eS = Rt("Clock", Jk);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tS = [
      ["polyline", {
         points: "16 18 22 12 16 6",
         key: "z7tu5w"
      }],
      ["polyline", {
         points: "8 6 2 12 8 18",
         key: "1eg1df"
      }]
   ],
   nS = Rt("Code", tS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rS = [
      ["path", {
         d: "M10 2v2",
         key: "7u0qdc"
      }],
      ["path", {
         d: "M14 2v2",
         key: "6buw04"
      }],
      ["path", {
         d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
         key: "pwadti"
      }],
      ["path", {
         d: "M6 2v2",
         key: "colzsn"
      }]
   ],
   iS = Rt("Coffee", rS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oS = [
      ["line", {
         x1: "3",
         x2: "15",
         y1: "22",
         y2: "22",
         key: "xegly4"
      }],
      ["line", {
         x1: "4",
         x2: "14",
         y1: "9",
         y2: "9",
         key: "xcnuvu"
      }],
      ["path", {
         d: "M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18",
         key: "16j0yd"
      }],
      ["path", {
         d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",
         key: "7cu91f"
      }]
   ],
   sS = Rt("Fuel", oS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aS = [
      ["line", {
         x1: "6",
         x2: "10",
         y1: "11",
         y2: "11",
         key: "1gktln"
      }],
      ["line", {
         x1: "8",
         x2: "8",
         y1: "9",
         y2: "13",
         key: "qnk9ow"
      }],
      ["line", {
         x1: "15",
         x2: "15.01",
         y1: "12",
         y2: "12",
         key: "krot7o"
      }],
      ["line", {
         x1: "18",
         x2: "18.01",
         y1: "10",
         y2: "10",
         key: "1lcuu1"
      }],
      ["path", {
         d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
         key: "mfqc10"
      }]
   ],
   lS = Rt("Gamepad2", aS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uS = [
      ["path", {
         d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
         key: "tonef"
      }],
      ["path", {
         d: "M9 18c-4.51 2-5-2-7-2",
         key: "9comsn"
      }]
   ],
   cS = Rt("Github", uS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dS = [
  [
    "path",
    {
      d: "M7.202 15.967a8 8 0 0 1-3.552-1.26c-.898-.585-1.101-.826-1.101-1.306 0-.965 1.062-2.656 2.879-4.583C6.459 7.723 7.897 6.44 8.052 6.475c.302.068 2.718 2.423 3.622 3.531 1.43 1.753 2.088 3.189 1.754 3.829-.254.486-1.83 1.437-2.987 1.802-.954.301-2.207.429-3.239.33m-5.866-3.57C.589 11.253.212 10.127.03 8.497c-.06-.539-.038-.846.137-1.95.218-1.377 1.002-2.97 1.945-3.95.401-.417.437-.427.926-.263.595.2 1.23.638 2.213 1.528l.574.519-.313.385C4.056 6.553 2.52 9.086 1.94 10.653c-.315.852-.442 1.707-.306 2.063.091.24.007.15-.3-.319Zm13.101.195c.074-.36-.019-1.02-.238-1.687-.473-1.443-2.055-4.128-3.508-5.953l-.457-.575.494-.454c.646-.593 1.095-.948 1.58-1.25.381-.237.927-.448 1.161-.448.145 0 .654.528 1.065 1.104a8.4 8.4 0 0 1 1.343 3.102c.153.728.166 2.286.024 3.012a9.5 9.5 0 0 1-.6 1.893c-.179.393-.624 1.156-.82 1.404-.1.128-.1.127-.043-.148ZM7.335 1.952c-.67-.34-1.704-.705-2.276-.803a4 4 0 0 0-.759-.043c-.471.024-.45 0 .306-.358A7.8 7.8 0 0 1 6.47.128c.8-.169 2.306-.17 3.094-.005.85.18 1.853.552 2.418.9l.168.103-.385-.02c-.766-.038-1.88.27-3.078.853-.361.176-.676.316-.699.312a12 12 0 0 1-.654-.319Z",
      transform: "scale(1.5)",    // 16px -> 24px
      fill: "currentColor",
      stroke: "none",
      key: "xbox"
    }
  ]
],
fS = Rt("Xbox", dS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xform = { transform: "translate(0,1) scale(0.95)" };

const hS = [
  [
    "path",
    {
      ...xform,
      d: "M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.07.07 0 0 0-.075.035c-.21.375-.444.864-.608 1.248a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.248.077.077 0 0 0-.076-.035 19.736 19.736 0 0 0-4.885 1.515.064.064 0 0 0-.03.025C.533 9.036-.32 13.579.099 18.057a.082.082 0 0 0 .031.055 19.9 19.9 0 0 0 5.993 3.033.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.993a.076.076 0 0 0-.041-.106 13.166 13.166 0 0 1-1.885-.893.077.077 0 0 1-.008-.127c.127-.095.254-.19.377-.287a.073.073 0 0 1 .077-.01c3.927 1.796 8.18 1.796 12.061 0a.072.072 0 0 1 .078.009c.123.098.25.193.378.288a.077.077 0 0 1-.006.126 12.6 12.6 0 0 1-1.886.893.076.076 0 0 0-.04.107c.36.698.772 1.362 1.225 1.992a.076.076 0 0 0 .084.028 19.876 19.876 0 0 0 6.002-3.033.077.077 0 0 0 .03-.054c.5-5.177-.838-9.665-3.549-13.663a.062.062 0 0 0-.03-.025zM8.02 15.331c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.156-2.418 1.21 0 2.174 1.094 2.156 2.418 0 1.334-.955 2.42-2.156 2.42zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.954-2.418 2.157-2.418 1.21 0 2.173 1.094 2.155 2.418 0 1.334-.945 2.42-2.155 2.42z",
      fill: "white",
      stroke: "none",
      key: "discord-logo"
    }
  ]
];

const pS = Rt("Discord", hS);



/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mS = [
      ["rect", {
         width: "20",
         height: "8",
         x: "2",
         y: "2",
         rx: "2",
         ry: "2",
         key: "ngkwjq"
      }],
      ["rect", {
         width: "20",
         height: "8",
         x: "2",
         y: "14",
         rx: "2",
         ry: "2",
         key: "iecqi9"
      }],
      ["line", {
         x1: "6",
         x2: "6.01",
         y1: "6",
         y2: "6",
         key: "16zg32"
      }],
      ["line", {
         x1: "6",
         x2: "6.01",
         y1: "18",
         y2: "18",
         key: "nzw8ys"
      }]
   ],
   gS = Rt("Server", mS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yS = [
      ["path", {
         d: "M18 6 6 18",
         key: "1bl5f8"
      }],
      ["path", {
         d: "m6 6 12 12",
         key: "d8bk6v"
      }]
   ],
   vS = Rt("X", yS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xS = [
      ["path", {
         d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
         key: "1xq2db"
      }]
   ],
   wS = Rt("Zap", xS);

function Ap(n, r) {
   if (typeof n == "function") return n(r);
   n != null && (n.current = r)
}

function kS(...n) {
   return r => {
      let o = !1;
      const a = n.map(l => {
         const c = Ap(l, r);
         return !o && typeof c == "function" && (o = !0), c
      });
      if (o) return () => {
         for (let l = 0; l < a.length; l++) {
            const c = a[l];
            typeof c == "function" ? c() : Ap(n[l], null)
         }
      }
   }
}

function SS(n) {
   const r = CS(n),
      o = b.forwardRef((a, l) => {
         const {
            children: c,
            ...f
         } = a, h = b.Children.toArray(c), p = h.find(ES);
         if (p) {
            const m = p.props.children,
               y = h.map(x => x === p ? b.Children.count(m) > 1 ? b.Children.only(null) : b.isValidElement(m) ? m.props.children : null : x);
            return v.jsx(r, {
               ...f,
               ref: l,
               children: b.isValidElement(m) ? b.cloneElement(m, void 0, y) : null
            })
         }
         return v.jsx(r, {
            ...f,
            ref: l,
            children: c
         })
      });
   return o.displayName = `${n}.Slot`, o
}
var TS = SS("Slot");

function CS(n) {
   const r = b.forwardRef((o, a) => {
      const {
         children: l,
         ...c
      } = o;
      if (b.isValidElement(l)) {
         const f = NS(l),
            h = PS(c, l.props);
         return l.type !== b.Fragment && (h.ref = a ? kS(a, f) : f), b.cloneElement(l, h)
      }
      return b.Children.count(l) > 1 ? b.Children.only(null) : null
   });
   return r.displayName = `${n}.SlotClone`, r
}
var bS = Symbol("radix.slottable");

function ES(n) {
   return b.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === bS
}

function PS(n, r) {
   const o = {
      ...r
   };
   for (const a in r) {
      const l = n[a],
         c = r[a];
      /^on[A-Z]/.test(a) ? l && c ? o[a] = (...h) => {
         const p = c(...h);
         return l(...h), p
      } : l && (o[a] = l) : a === "style" ? o[a] = {
         ...l,
         ...c
      } : a === "className" && (o[a] = [l, c].filter(Boolean).join(" "))
   }
   return {
      ...n,
      ...o
   }
}

function NS(n) {
   var a, l;
   let r = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get,
      o = r && "isReactWarning" in r && r.isReactWarning;
   return o ? n.ref : (r = (l = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : l.get, o = r && "isReactWarning" in r && r.isReactWarning, o ? n.props.ref : n.props.ref || n.ref)
}

function Cg(n) {
   var r, o, a = "";
   if (typeof n == "string" || typeof n == "number") a += n;
   else if (typeof n == "object")
      if (Array.isArray(n)) {
         var l = n.length;
         for (r = 0; r < l; r++) n[r] && (o = Cg(n[r])) && (a && (a += " "), a += o)
      } else
         for (o in n) n[o] && (a && (a += " "), a += o);
   return a
}

function bg() {
   for (var n, r, o = 0, a = "", l = arguments.length; o < l; o++)(n = arguments[o]) && (r = Cg(n)) && (a && (a += " "), a += r);
   return a
}
const Mp = n => typeof n == "boolean" ? `${n}` : n === 0 ? "0" : n,
   Dp = bg,
   lc = (n, r) => o => {
      var a;
      if ((r == null ? void 0 : r.variants) == null) return Dp(n, o == null ? void 0 : o.class, o == null ? void 0 : o.className);
      const {
         variants: l,
         defaultVariants: c
      } = r, f = Object.keys(l).map(m => {
         const y = o == null ? void 0 : o[m],
            x = c == null ? void 0 : c[m];
         if (y === null) return null;
         const w = Mp(y) || Mp(x);
         return l[m][w]
      }), h = o && Object.entries(o).reduce((m, y) => {
         let [x, w] = y;
         return w === void 0 || (m[x] = w), m
      }, {}), p = r == null || (a = r.compoundVariants) === null || a === void 0 ? void 0 : a.reduce((m, y) => {
         let {
            class: x,
            className: w,
            ...C
         } = y;
         return Object.entries(C).every(E => {
            let [N, M] = E;
            return Array.isArray(M) ? M.includes({
               ...c,
               ...h
            } [N]) : {
               ...c,
               ...h
            } [N] === M
         }) ? [...m, x, w] : m
      }, []);
      return Dp(n, f, p, o == null ? void 0 : o.class, o == null ? void 0 : o.className)
   },
   uc = "-",
   RS = n => {
      const r = AS(n),
         {
            conflictingClassGroups: o,
            conflictingClassGroupModifiers: a
         } = n;
      return {
         getClassGroupId: f => {
            const h = f.split(uc);
            return h[0] === "" && h.length !== 1 && h.shift(), Eg(h, r) || jS(f)
         },
         getConflictingClassGroupIds: (f, h) => {
            const p = o[f] || [];
            return h && a[f] ? [...p, ...a[f]] : p
         }
      }
   },
   Eg = (n, r) => {
      var f;
      if (n.length === 0) return r.classGroupId;
      const o = n[0],
         a = r.nextPart.get(o),
         l = a ? Eg(n.slice(1), a) : void 0;
      if (l) return l;
      if (r.validators.length === 0) return;
      const c = n.join(uc);
      return (f = r.validators.find(({
         validator: h
      }) => h(c))) == null ? void 0 : f.classGroupId
   },
   Lp = /^\[(.+)\]$/,
   jS = n => {
      if (Lp.test(n)) {
         const r = Lp.exec(n)[1],
            o = r == null ? void 0 : r.substring(0, r.indexOf(":"));
         if (o) return "arbitrary.." + o
      }
   },
   AS = n => {
      const {
         theme: r,
         classGroups: o
      } = n, a = {
         nextPart: new Map,
         validators: []
      };
      for (const l in o) Su(o[l], a, l, r);
      return a
   },
   Su = (n, r, o, a) => {
      n.forEach(l => {
         if (typeof l == "string") {
            const c = l === "" ? r : Vp(r, l);
            c.classGroupId = o;
            return
         }
         if (typeof l == "function") {
            if (MS(l)) {
               Su(l(a), r, o, a);
               return
            }
            r.validators.push({
               validator: l,
               classGroupId: o
            });
            return
         }
         Object.entries(l).forEach(([c, f]) => {
            Su(f, Vp(r, c), o, a)
         })
      })
   },
   Vp = (n, r) => {
      let o = n;
      return r.split(uc).forEach(a => {
         o.nextPart.has(a) || o.nextPart.set(a, {
            nextPart: new Map,
            validators: []
         }), o = o.nextPart.get(a)
      }), o
   },
   MS = n => n.isThemeGetter,
   DS = n => {
      if (n < 1) return {
         get: () => {},
         set: () => {}
      };
      let r = 0,
         o = new Map,
         a = new Map;
      const l = (c, f) => {
         o.set(c, f), r++, r > n && (r = 0, a = o, o = new Map)
      };
      return {
         get(c) {
            let f = o.get(c);
            if (f !== void 0) return f;
            if ((f = a.get(c)) !== void 0) return l(c, f), f
         },
         set(c, f) {
            o.has(c) ? o.set(c, f) : l(c, f)
         }
      }
   },
   Tu = "!",
   Cu = ":",
   LS = Cu.length,
   VS = n => {
      const {
         prefix: r,
         experimentalParseClassName: o
      } = n;
      let a = l => {
         const c = [];
         let f = 0,
            h = 0,
            p = 0,
            m;
         for (let E = 0; E < l.length; E++) {
            let N = l[E];
            if (f === 0 && h === 0) {
               if (N === Cu) {
                  c.push(l.slice(p, E)), p = E + LS;
                  continue
               }
               if (N === "/") {
                  m = E;
                  continue
               }
            }
            N === "[" ? f++ : N === "]" ? f-- : N === "(" ? h++ : N === ")" && h--
         }
         const y = c.length === 0 ? l : l.substring(p),
            x = _S(y),
            w = x !== y,
            C = m && m > p ? m - p : void 0;
         return {
            modifiers: c,
            hasImportantModifier: w,
            baseClassName: x,
            maybePostfixModifierPosition: C
         }
      };
      if (r) {
         const l = r + Cu,
            c = a;
         a = f => f.startsWith(l) ? c(f.substring(l.length)) : {
            isExternal: !0,
            modifiers: [],
            hasImportantModifier: !1,
            baseClassName: f,
            maybePostfixModifierPosition: void 0
         }
      }
      if (o) {
         const l = a;
         a = c => o({
            className: c,
            parseClassName: l
         })
      }
      return a
   },
   _S = n => n.endsWith(Tu) ? n.substring(0, n.length - 1) : n.startsWith(Tu) ? n.substring(1) : n,
   IS = n => {
      const r = Object.fromEntries(n.orderSensitiveModifiers.map(a => [a, !0]));
      return a => {
         if (a.length <= 1) return a;
         const l = [];
         let c = [];
         return a.forEach(f => {
            f[0] === "[" || r[f] ? (l.push(...c.sort(), f), c = []) : c.push(f)
         }), l.push(...c.sort()), l
      }
   },
   OS = n => ({
      cache: DS(n.cacheSize),
      parseClassName: VS(n),
      sortModifiers: IS(n),
      ...RS(n)
   }),
   FS = /\s+/,
   zS = (n, r) => {
      const {
         parseClassName: o,
         getClassGroupId: a,
         getConflictingClassGroupIds: l,
         sortModifiers: c
      } = r, f = [], h = n.trim().split(FS);
      let p = "";
      for (let m = h.length - 1; m >= 0; m -= 1) {
         const y = h[m],
            {
               isExternal: x,
               modifiers: w,
               hasImportantModifier: C,
               baseClassName: E,
               maybePostfixModifierPosition: N
            } = o(y);
         if (x) {
            p = y + (p.length > 0 ? " " + p : p);
            continue
         }
         let M = !!N,
            j = a(M ? E.substring(0, N) : E);
         if (!j) {
            if (!M) {
               p = y + (p.length > 0 ? " " + p : p);
               continue
            }
            if (j = a(E), !j) {
               p = y + (p.length > 0 ? " " + p : p);
               continue
            }
            M = !1
         }
         const V = c(w).join(":"),
            _ = C ? V + Tu : V,
            W = _ + j;
         if (f.includes(W)) continue;
         f.push(W);
         const $ = l(j, M);
         for (let J = 0; J < $.length; ++J) {
            const oe = $[J];
            f.push(_ + oe)
         }
         p = y + (p.length > 0 ? " " + p : p)
      }
      return p
   };

function BS() {
   let n = 0,
      r, o, a = "";
   for (; n < arguments.length;)(r = arguments[n++]) && (o = Pg(r)) && (a && (a += " "), a += o);
   return a
}
const Pg = n => {
   if (typeof n == "string") return n;
   let r, o = "";
   for (let a = 0; a < n.length; a++) n[a] && (r = Pg(n[a])) && (o && (o += " "), o += r);
   return o
};

function US(n, ...r) {
   let o, a, l, c = f;

   function f(p) {
      const m = r.reduce((y, x) => x(y), n());
      return o = OS(m), a = o.cache.get, l = o.cache.set, c = h, h(p)
   }

   function h(p) {
      const m = a(p);
      if (m) return m;
      const y = zS(p, o);
      return l(p, y), y
   }
   return function () {
      return c(BS.apply(null, arguments))
   }
}
const Be = n => {
      const r = o => o[n] || [];
      return r.isThemeGetter = !0, r
   },
   Ng = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
   Rg = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
   $S = /^\d+\/\d+$/,
   WS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
   HS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
   KS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
   GS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
   YS = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
   Nr = n => $S.test(n),
   de = n => !!n && !Number.isNaN(Number(n)),
   jn = n => !!n && Number.isInteger(Number(n)),
   Zl = n => n.endsWith("%") && de(n.slice(0, -1)),
   nn = n => WS.test(n),
   XS = () => !0,
   ZS = n => HS.test(n) && !KS.test(n),
   jg = () => !1,
   QS = n => GS.test(n),
   qS = n => YS.test(n),
   JS = n => !X(n) && !Z(n),
   eT = n => Fr(n, Dg, jg),
   X = n => Ng.test(n),
   Qn = n => Fr(n, Lg, ZS),
   Ql = n => Fr(n, oT, de),
   _p = n => Fr(n, Ag, jg),
   tT = n => Fr(n, Mg, qS),
   gs = n => Fr(n, Vg, QS),
   Z = n => Rg.test(n),
   ji = n => zr(n, Lg),
   nT = n => zr(n, sT),
   Ip = n => zr(n, Ag),
   rT = n => zr(n, Dg),
   iT = n => zr(n, Mg),
   ys = n => zr(n, Vg, !0),
   Fr = (n, r, o) => {
      const a = Ng.exec(n);
      return a ? a[1] ? r(a[1]) : o(a[2]) : !1
   },
   zr = (n, r, o = !1) => {
      const a = Rg.exec(n);
      return a ? a[1] ? r(a[1]) : o : !1
   },
   Ag = n => n === "position" || n === "percentage",
   Mg = n => n === "image" || n === "url",
   Dg = n => n === "length" || n === "size" || n === "bg-size",
   Lg = n => n === "length",
   oT = n => n === "number",
   sT = n => n === "family-name",
   Vg = n => n === "shadow",
   aT = () => {
      const n = Be("color"),
         r = Be("font"),
         o = Be("text"),
         a = Be("font-weight"),
         l = Be("tracking"),
         c = Be("leading"),
         f = Be("breakpoint"),
         h = Be("container"),
         p = Be("spacing"),
         m = Be("radius"),
         y = Be("shadow"),
         x = Be("inset-shadow"),
         w = Be("text-shadow"),
         C = Be("drop-shadow"),
         E = Be("blur"),
         N = Be("perspective"),
         M = Be("aspect"),
         j = Be("ease"),
         V = Be("animate"),
         _ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
         W = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
         $ = () => [...W(), Z, X],
         J = () => ["auto", "hidden", "clip", "visible", "scroll"],
         oe = () => ["auto", "contain", "none"],
         z = () => [Z, X, p],
         ae = () => [Nr, "full", "auto", ...z()],
         me = () => [jn, "none", "subgrid", Z, X],
         _e = () => ["auto", {
            span: ["full", jn, Z, X]
         }, jn, Z, X],
         Ue = () => [jn, "auto", Z, X],
         $e = () => ["auto", "min", "max", "fr", Z, X],
         We = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
         He = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
         Se = () => ["auto", ...z()],
         ue = () => [Nr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...z()],
         L = () => [n, Z, X],
         ee = () => [...W(), Ip, _p, {
            position: [Z, X]
         }],
         H = () => ["no-repeat", {
            repeat: ["", "x", "y", "space", "round"]
         }],
         P = () => ["auto", "cover", "contain", rT, eT, {
            size: [Z, X]
         }],
         I = () => [Zl, ji, Qn],
         te = () => ["", "none", "full", m, Z, X],
         ie = () => ["", de, ji, Qn],
         he = () => ["solid", "dashed", "dotted", "double"],
         pe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
         ce = () => [de, Zl, Ip, _p],
         ye = () => ["", "none", E, Z, X],
         xe = () => ["none", de, Z, X],
         Ke = () => ["none", de, Z, X],
         cn = () => [de, Z, X],
         _n = () => [Nr, "full", ...z()];
      return {
         cacheSize: 500,
         theme: {
            animate: ["spin", "ping", "pulse", "bounce"],
            aspect: ["video"],
            blur: [nn],
            breakpoint: [nn],
            color: [XS],
            container: [nn],
            "drop-shadow": [nn],
            ease: ["in", "out", "in-out"],
            font: [JS],
            "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
            "inset-shadow": [nn],
            leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
            perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
            radius: [nn],
            shadow: [nn],
            spacing: ["px", de],
            text: [nn],
            "text-shadow": [nn],
            tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
         },
         classGroups: {
            aspect: [{
               aspect: ["auto", "square", Nr, X, Z, M]
            }],
            container: ["container"],
            columns: [{
               columns: [de, X, Z, h]
            }],
            "break-after": [{
               "break-after": _()
            }],
            "break-before": [{
               "break-before": _()
            }],
            "break-inside": [{
               "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
               "box-decoration": ["slice", "clone"]
            }],
            box: [{
               box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            sr: ["sr-only", "not-sr-only"],
            float: [{
               float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
               clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
               object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
               object: $()
            }],
            overflow: [{
               overflow: J()
            }],
            "overflow-x": [{
               "overflow-x": J()
            }],
            "overflow-y": [{
               "overflow-y": J()
            }],
            overscroll: [{
               overscroll: oe()
            }],
            "overscroll-x": [{
               "overscroll-x": oe()
            }],
            "overscroll-y": [{
               "overscroll-y": oe()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
               inset: ae()
            }],
            "inset-x": [{
               "inset-x": ae()
            }],
            "inset-y": [{
               "inset-y": ae()
            }],
            start: [{
               start: ae()
            }],
            end: [{
               end: ae()
            }],
            top: [{
               top: ae()
            }],
            right: [{
               right: ae()
            }],
            bottom: [{
               bottom: ae()
            }],
            left: [{
               left: ae()
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
               z: [jn, "auto", Z, X]
            }],
            basis: [{
               basis: [Nr, "full", "auto", h, ...z()]
            }],
            "flex-direction": [{
               flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
               flex: ["nowrap", "wrap", "wrap-reverse"]
            }],
            flex: [{
               flex: [de, Nr, "auto", "initial", "none", X]
            }],
            grow: [{
               grow: ["", de, Z, X]
            }],
            shrink: [{
               shrink: ["", de, Z, X]
            }],
            order: [{
               order: [jn, "first", "last", "none", Z, X]
            }],
            "grid-cols": [{
               "grid-cols": me()
            }],
            "col-start-end": [{
               col: _e()
            }],
            "col-start": [{
               "col-start": Ue()
            }],
            "col-end": [{
               "col-end": Ue()
            }],
            "grid-rows": [{
               "grid-rows": me()
            }],
            "row-start-end": [{
               row: _e()
            }],
            "row-start": [{
               "row-start": Ue()
            }],
            "row-end": [{
               "row-end": Ue()
            }],
            "grid-flow": [{
               "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
               "auto-cols": $e()
            }],
            "auto-rows": [{
               "auto-rows": $e()
            }],
            gap: [{
               gap: z()
            }],
            "gap-x": [{
               "gap-x": z()
            }],
            "gap-y": [{
               "gap-y": z()
            }],
            "justify-content": [{
               justify: [...We(), "normal"]
            }],
            "justify-items": [{
               "justify-items": [...He(), "normal"]
            }],
            "justify-self": [{
               "justify-self": ["auto", ...He()]
            }],
            "align-content": [{
               content: ["normal", ...We()]
            }],
            "align-items": [{
               items: [...He(), {
                  baseline: ["", "last"]
               }]
            }],
            "align-self": [{
               self: ["auto", ...He(), {
                  baseline: ["", "last"]
               }]
            }],
            "place-content": [{
               "place-content": We()
            }],
            "place-items": [{
               "place-items": [...He(), "baseline"]
            }],
            "place-self": [{
               "place-self": ["auto", ...He()]
            }],
            p: [{
               p: z()
            }],
            px: [{
               px: z()
            }],
            py: [{
               py: z()
            }],
            ps: [{
               ps: z()
            }],
            pe: [{
               pe: z()
            }],
            pt: [{
               pt: z()
            }],
            pr: [{
               pr: z()
            }],
            pb: [{
               pb: z()
            }],
            pl: [{
               pl: z()
            }],
            m: [{
               m: Se()
            }],
            mx: [{
               mx: Se()
            }],
            my: [{
               my: Se()
            }],
            ms: [{
               ms: Se()
            }],
            me: [{
               me: Se()
            }],
            mt: [{
               mt: Se()
            }],
            mr: [{
               mr: Se()
            }],
            mb: [{
               mb: Se()
            }],
            ml: [{
               ml: Se()
            }],
            "space-x": [{
               "space-x": z()
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
               "space-y": z()
            }],
            "space-y-reverse": ["space-y-reverse"],
            size: [{
               size: ue()
            }],
            w: [{
               w: [h, "screen", ...ue()]
            }],
            "min-w": [{
               "min-w": [h, "screen", "none", ...ue()]
            }],
            "max-w": [{
               "max-w": [h, "screen", "none", "prose", {
                  screen: [f]
               }, ...ue()]
            }],
            h: [{
               h: ["screen", "lh", ...ue()]
            }],
            "min-h": [{
               "min-h": ["screen", "lh", "none", ...ue()]
            }],
            "max-h": [{
               "max-h": ["screen", "lh", ...ue()]
            }],
            "font-size": [{
               text: ["base", o, ji, Qn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
               font: [a, Z, Ql]
            }],
            "font-stretch": [{
               "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Zl, X]
            }],
            "font-family": [{
               font: [nT, X, r]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
               tracking: [l, Z, X]
            }],
            "line-clamp": [{
               "line-clamp": [de, "none", Z, Ql]
            }],
            leading: [{
               leading: [c, ...z()]
            }],
            "list-image": [{
               "list-image": ["none", Z, X]
            }],
            "list-style-position": [{
               list: ["inside", "outside"]
            }],
            "list-style-type": [{
               list: ["disc", "decimal", "none", Z, X]
            }],
            "text-alignment": [{
               text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "placeholder-color": [{
               placeholder: L()
            }],
            "text-color": [{
               text: L()
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
               decoration: [...he(), "wavy"]
            }],
            "text-decoration-thickness": [{
               decoration: [de, "from-font", "auto", Z, Qn]
            }],
            "text-decoration-color": [{
               decoration: L()
            }],
            "underline-offset": [{
               "underline-offset": [de, "auto", Z, X]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
               text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
               indent: z()
            }],
            "vertical-align": [{
               align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Z, X]
            }],
            whitespace: [{
               whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
               break: ["normal", "words", "all", "keep"]
            }],
            wrap: [{
               wrap: ["break-word", "anywhere", "normal"]
            }],
            hyphens: [{
               hyphens: ["none", "manual", "auto"]
            }],
            content: [{
               content: ["none", Z, X]
            }],
            "bg-attachment": [{
               bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
               "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-origin": [{
               "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
               bg: ee()
            }],
            "bg-repeat": [{
               bg: H()
            }],
            "bg-size": [{
               bg: P()
            }],
            "bg-image": [{
               bg: ["none", {
                  linear: [{
                     to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                  }, jn, Z, X],
                  radial: ["", Z, X],
                  conic: [jn, Z, X]
               }, iT, tT]
            }],
            "bg-color": [{
               bg: L()
            }],
            "gradient-from-pos": [{
               from: I()
            }],
            "gradient-via-pos": [{
               via: I()
            }],
            "gradient-to-pos": [{
               to: I()
            }],
            "gradient-from": [{
               from: L()
            }],
            "gradient-via": [{
               via: L()
            }],
            "gradient-to": [{
               to: L()
            }],
            rounded: [{
               rounded: te()
            }],
            "rounded-s": [{
               "rounded-s": te()
            }],
            "rounded-e": [{
               "rounded-e": te()
            }],
            "rounded-t": [{
               "rounded-t": te()
            }],
            "rounded-r": [{
               "rounded-r": te()
            }],
            "rounded-b": [{
               "rounded-b": te()
            }],
            "rounded-l": [{
               "rounded-l": te()
            }],
            "rounded-ss": [{
               "rounded-ss": te()
            }],
            "rounded-se": [{
               "rounded-se": te()
            }],
            "rounded-ee": [{
               "rounded-ee": te()
            }],
            "rounded-es": [{
               "rounded-es": te()
            }],
            "rounded-tl": [{
               "rounded-tl": te()
            }],
            "rounded-tr": [{
               "rounded-tr": te()
            }],
            "rounded-br": [{
               "rounded-br": te()
            }],
            "rounded-bl": [{
               "rounded-bl": te()
            }],
            "border-w": [{
               border: ie()
            }],
            "border-w-x": [{
               "border-x": ie()
            }],
            "border-w-y": [{
               "border-y": ie()
            }],
            "border-w-s": [{
               "border-s": ie()
            }],
            "border-w-e": [{
               "border-e": ie()
            }],
            "border-w-t": [{
               "border-t": ie()
            }],
            "border-w-r": [{
               "border-r": ie()
            }],
            "border-w-b": [{
               "border-b": ie()
            }],
            "border-w-l": [{
               "border-l": ie()
            }],
            "divide-x": [{
               "divide-x": ie()
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
               "divide-y": ie()
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "border-style": [{
               border: [...he(), "hidden", "none"]
            }],
            "divide-style": [{
               divide: [...he(), "hidden", "none"]
            }],
            "border-color": [{
               border: L()
            }],
            "border-color-x": [{
               "border-x": L()
            }],
            "border-color-y": [{
               "border-y": L()
            }],
            "border-color-s": [{
               "border-s": L()
            }],
            "border-color-e": [{
               "border-e": L()
            }],
            "border-color-t": [{
               "border-t": L()
            }],
            "border-color-r": [{
               "border-r": L()
            }],
            "border-color-b": [{
               "border-b": L()
            }],
            "border-color-l": [{
               "border-l": L()
            }],
            "divide-color": [{
               divide: L()
            }],
            "outline-style": [{
               outline: [...he(), "none", "hidden"]
            }],
            "outline-offset": [{
               "outline-offset": [de, Z, X]
            }],
            "outline-w": [{
               outline: ["", de, ji, Qn]
            }],
            "outline-color": [{
               outline: L()
            }],
            shadow: [{
               shadow: ["", "none", y, ys, gs]
            }],
            "shadow-color": [{
               shadow: L()
            }],
            "inset-shadow": [{
               "inset-shadow": ["none", x, ys, gs]
            }],
            "inset-shadow-color": [{
               "inset-shadow": L()
            }],
            "ring-w": [{
               ring: ie()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
               ring: L()
            }],
            "ring-offset-w": [{
               "ring-offset": [de, Qn]
            }],
            "ring-offset-color": [{
               "ring-offset": L()
            }],
            "inset-ring-w": [{
               "inset-ring": ie()
            }],
            "inset-ring-color": [{
               "inset-ring": L()
            }],
            "text-shadow": [{
               "text-shadow": ["none", w, ys, gs]
            }],
            "text-shadow-color": [{
               "text-shadow": L()
            }],
            opacity: [{
               opacity: [de, Z, X]
            }],
            "mix-blend": [{
               "mix-blend": [...pe(), "plus-darker", "plus-lighter"]
            }],
            "bg-blend": [{
               "bg-blend": pe()
            }],
            "mask-clip": [{
               "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
            }, "mask-no-clip"],
            "mask-composite": [{
               mask: ["add", "subtract", "intersect", "exclude"]
            }],
            "mask-image-linear-pos": [{
               "mask-linear": [de]
            }],
            "mask-image-linear-from-pos": [{
               "mask-linear-from": ce()
            }],
            "mask-image-linear-to-pos": [{
               "mask-linear-to": ce()
            }],
            "mask-image-linear-from-color": [{
               "mask-linear-from": L()
            }],
            "mask-image-linear-to-color": [{
               "mask-linear-to": L()
            }],
            "mask-image-t-from-pos": [{
               "mask-t-from": ce()
            }],
            "mask-image-t-to-pos": [{
               "mask-t-to": ce()
            }],
            "mask-image-t-from-color": [{
               "mask-t-from": L()
            }],
            "mask-image-t-to-color": [{
               "mask-t-to": L()
            }],
            "mask-image-r-from-pos": [{
               "mask-r-from": ce()
            }],
            "mask-image-r-to-pos": [{
               "mask-r-to": ce()
            }],
            "mask-image-r-from-color": [{
               "mask-r-from": L()
            }],
            "mask-image-r-to-color": [{
               "mask-r-to": L()
            }],
            "mask-image-b-from-pos": [{
               "mask-b-from": ce()
            }],
            "mask-image-b-to-pos": [{
               "mask-b-to": ce()
            }],
            "mask-image-b-from-color": [{
               "mask-b-from": L()
            }],
            "mask-image-b-to-color": [{
               "mask-b-to": L()
            }],
            "mask-image-l-from-pos": [{
               "mask-l-from": ce()
            }],
            "mask-image-l-to-pos": [{
               "mask-l-to": ce()
            }],
            "mask-image-l-from-color": [{
               "mask-l-from": L()
            }],
            "mask-image-l-to-color": [{
               "mask-l-to": L()
            }],
            "mask-image-x-from-pos": [{
               "mask-x-from": ce()
            }],
            "mask-image-x-to-pos": [{
               "mask-x-to": ce()
            }],
            "mask-image-x-from-color": [{
               "mask-x-from": L()
            }],
            "mask-image-x-to-color": [{
               "mask-x-to": L()
            }],
            "mask-image-y-from-pos": [{
               "mask-y-from": ce()
            }],
            "mask-image-y-to-pos": [{
               "mask-y-to": ce()
            }],
            "mask-image-y-from-color": [{
               "mask-y-from": L()
            }],
            "mask-image-y-to-color": [{
               "mask-y-to": L()
            }],
            "mask-image-radial": [{
               "mask-radial": [Z, X]
            }],
            "mask-image-radial-from-pos": [{
               "mask-radial-from": ce()
            }],
            "mask-image-radial-to-pos": [{
               "mask-radial-to": ce()
            }],
            "mask-image-radial-from-color": [{
               "mask-radial-from": L()
            }],
            "mask-image-radial-to-color": [{
               "mask-radial-to": L()
            }],
            "mask-image-radial-shape": [{
               "mask-radial": ["circle", "ellipse"]
            }],
            "mask-image-radial-size": [{
               "mask-radial": [{
                  closest: ["side", "corner"],
                  farthest: ["side", "corner"]
               }]
            }],
            "mask-image-radial-pos": [{
               "mask-radial-at": W()
            }],
            "mask-image-conic-pos": [{
               "mask-conic": [de]
            }],
            "mask-image-conic-from-pos": [{
               "mask-conic-from": ce()
            }],
            "mask-image-conic-to-pos": [{
               "mask-conic-to": ce()
            }],
            "mask-image-conic-from-color": [{
               "mask-conic-from": L()
            }],
            "mask-image-conic-to-color": [{
               "mask-conic-to": L()
            }],
            "mask-mode": [{
               mask: ["alpha", "luminance", "match"]
            }],
            "mask-origin": [{
               "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
            }],
            "mask-position": [{
               mask: ee()
            }],
            "mask-repeat": [{
               mask: H()
            }],
            "mask-size": [{
               mask: P()
            }],
            "mask-type": [{
               "mask-type": ["alpha", "luminance"]
            }],
            "mask-image": [{
               mask: ["none", Z, X]
            }],
            filter: [{
               filter: ["", "none", Z, X]
            }],
            blur: [{
               blur: ye()
            }],
            brightness: [{
               brightness: [de, Z, X]
            }],
            contrast: [{
               contrast: [de, Z, X]
            }],
            "drop-shadow": [{
               "drop-shadow": ["", "none", C, ys, gs]
            }],
            "drop-shadow-color": [{
               "drop-shadow": L()
            }],
            grayscale: [{
               grayscale: ["", de, Z, X]
            }],
            "hue-rotate": [{
               "hue-rotate": [de, Z, X]
            }],
            invert: [{
               invert: ["", de, Z, X]
            }],
            saturate: [{
               saturate: [de, Z, X]
            }],
            sepia: [{
               sepia: ["", de, Z, X]
            }],
            "backdrop-filter": [{
               "backdrop-filter": ["", "none", Z, X]
            }],
            "backdrop-blur": [{
               "backdrop-blur": ye()
            }],
            "backdrop-brightness": [{
               "backdrop-brightness": [de, Z, X]
            }],
            "backdrop-contrast": [{
               "backdrop-contrast": [de, Z, X]
            }],
            "backdrop-grayscale": [{
               "backdrop-grayscale": ["", de, Z, X]
            }],
            "backdrop-hue-rotate": [{
               "backdrop-hue-rotate": [de, Z, X]
            }],
            "backdrop-invert": [{
               "backdrop-invert": ["", de, Z, X]
            }],
            "backdrop-opacity": [{
               "backdrop-opacity": [de, Z, X]
            }],
            "backdrop-saturate": [{
               "backdrop-saturate": [de, Z, X]
            }],
            "backdrop-sepia": [{
               "backdrop-sepia": ["", de, Z, X]
            }],
            "border-collapse": [{
               border: ["collapse", "separate"]
            }],
            "border-spacing": [{
               "border-spacing": z()
            }],
            "border-spacing-x": [{
               "border-spacing-x": z()
            }],
            "border-spacing-y": [{
               "border-spacing-y": z()
            }],
            "table-layout": [{
               table: ["auto", "fixed"]
            }],
            caption: [{
               caption: ["top", "bottom"]
            }],
            transition: [{
               transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Z, X]
            }],
            "transition-behavior": [{
               transition: ["normal", "discrete"]
            }],
            duration: [{
               duration: [de, "initial", Z, X]
            }],
            ease: [{
               ease: ["linear", "initial", j, Z, X]
            }],
            delay: [{
               delay: [de, Z, X]
            }],
            animate: [{
               animate: ["none", V, Z, X]
            }],
            backface: [{
               backface: ["hidden", "visible"]
            }],
            perspective: [{
               perspective: [N, Z, X]
            }],
            "perspective-origin": [{
               "perspective-origin": $()
            }],
            rotate: [{
               rotate: xe()
            }],
            "rotate-x": [{
               "rotate-x": xe()
            }],
            "rotate-y": [{
               "rotate-y": xe()
            }],
            "rotate-z": [{
               "rotate-z": xe()
            }],
            scale: [{
               scale: Ke()
            }],
            "scale-x": [{
               "scale-x": Ke()
            }],
            "scale-y": [{
               "scale-y": Ke()
            }],
            "scale-z": [{
               "scale-z": Ke()
            }],
            "scale-3d": ["scale-3d"],
            skew: [{
               skew: cn()
            }],
            "skew-x": [{
               "skew-x": cn()
            }],
            "skew-y": [{
               "skew-y": cn()
            }],
            transform: [{
               transform: [Z, X, "", "none", "gpu", "cpu"]
            }],
            "transform-origin": [{
               origin: $()
            }],
            "transform-style": [{
               transform: ["3d", "flat"]
            }],
            translate: [{
               translate: _n()
            }],
            "translate-x": [{
               "translate-x": _n()
            }],
            "translate-y": [{
               "translate-y": _n()
            }],
            "translate-z": [{
               "translate-z": _n()
            }],
            "translate-none": ["translate-none"],
            accent: [{
               accent: L()
            }],
            appearance: [{
               appearance: ["none", "auto"]
            }],
            "caret-color": [{
               caret: L()
            }],
            "color-scheme": [{
               scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
            }],
            cursor: [{
               cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Z, X]
            }],
            "field-sizing": [{
               "field-sizing": ["fixed", "content"]
            }],
            "pointer-events": [{
               "pointer-events": ["auto", "none"]
            }],
            resize: [{
               resize: ["none", "", "y", "x"]
            }],
            "scroll-behavior": [{
               scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
               "scroll-m": z()
            }],
            "scroll-mx": [{
               "scroll-mx": z()
            }],
            "scroll-my": [{
               "scroll-my": z()
            }],
            "scroll-ms": [{
               "scroll-ms": z()
            }],
            "scroll-me": [{
               "scroll-me": z()
            }],
            "scroll-mt": [{
               "scroll-mt": z()
            }],
            "scroll-mr": [{
               "scroll-mr": z()
            }],
            "scroll-mb": [{
               "scroll-mb": z()
            }],
            "scroll-ml": [{
               "scroll-ml": z()
            }],
            "scroll-p": [{
               "scroll-p": z()
            }],
            "scroll-px": [{
               "scroll-px": z()
            }],
            "scroll-py": [{
               "scroll-py": z()
            }],
            "scroll-ps": [{
               "scroll-ps": z()
            }],
            "scroll-pe": [{
               "scroll-pe": z()
            }],
            "scroll-pt": [{
               "scroll-pt": z()
            }],
            "scroll-pr": [{
               "scroll-pr": z()
            }],
            "scroll-pb": [{
               "scroll-pb": z()
            }],
            "scroll-pl": [{
               "scroll-pl": z()
            }],
            "snap-align": [{
               snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
               snap: ["normal", "always"]
            }],
            "snap-type": [{
               snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
               snap: ["mandatory", "proximity"]
            }],
            touch: [{
               touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
               "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
               "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
               select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
               "will-change": ["auto", "scroll", "contents", "transform", Z, X]
            }],
            fill: [{
               fill: ["none", ...L()]
            }],
            "stroke-w": [{
               stroke: [de, ji, Qn, Ql]
            }],
            stroke: [{
               stroke: ["none", ...L()]
            }],
            "forced-color-adjust": [{
               "forced-color-adjust": ["auto", "none"]
            }]
         },
         conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            translate: ["translate-x", "translate-y", "translate-none"],
            "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
         },
         conflictingClassGroupModifiers: {
            "font-size": ["leading"]
         },
         orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
      }
   },
   lT = US(aT);

function xt(...n) {
   return lT(bg(n))
}
const uT = lc("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
      variants: {
         variant: {
            default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
            outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
         },
         size: {
            default: "h-9 px-4 py-2",
            sm: "h-8 rounded-md px-3 text-xs",
            lg: "h-10 rounded-md px-8",
            icon: "h-9 w-9"
         }
      },
      defaultVariants: {
         variant: "default",
         size: "default"
      }
   }),
   cc = b.forwardRef(({
      className: n,
      variant: r,
      size: o,
      asChild: a = !1,
      ...l
   }, c) => {
      const f = a ? TS : "button";
      return v.jsx(f, {
         className: xt(uT({
            variant: r,
            size: o,
            className: n
         })),
         ref: c,
         ...l
      })
   });
cc.displayName = "Button";

function cT() {
   const n = () => {
      var r;
      (r = document.getElementById("projects")) == null || r.scrollIntoView({
         behavior: "smooth"
      })
   };
   return v.jsxs("section", {
      className: "min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden",
      children: [v.jsxs("div", {
         className: "absolute inset-0",
         children: [v.jsx("div", {
            className: "absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse"
         }), v.jsx("div", {
            className: "absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"
         }), v.jsx("div", {
            className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"
         })]
      }), v.jsx("div", {
         className: "relative z-10 flex items-center justify-center min-h-screen px-4",
         children: v.jsxs("div", {
            className: "text-center max-w-4xl mx-auto",
            children: [v.jsxs(rt.div, {
               initial: {
                  opacity: 0,
                  y: 30
               },
               animate: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .8,
                  ease: "easeOut"
               },
               className: "mb-8",
               children: [v.jsx("h1", {
                  className: "text-6xl md:text-8xl font-black bg-gradient-to-r from-red-400 via-orange-400 to-green-400 bg-clip-text text-transparent mb-4",
                  children: "GASSTATION56"
               }), v.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-slate-300 text-lg md:text-xl",
                  children: [v.jsx("div", {
                     className: "w-12 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"
                  }), v.jsx("span", {
                     className: "font-mono",
                     children: "7/11 MINECRAFT DEV"
                  }), v.jsx("div", {
                     className: "w-12 h-0.5 bg-gradient-to-r from-orange-500 to-green-500"
                  })]
               })]
            }), v.jsx(rt.p, {
               initial: {
                  opacity: 0,
                  y: 20
               },
               animate: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .8,
                  delay: .2
               },
               className: "text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed max-w-3xl mx-auto",
               children: "Passionate Minecraft enthusiast building innovative servers and addons. Known for Evill Economy Skyblock and crafting advanced Bedrock experiences with JavaScript mastery."
            }), v.jsxs(rt.div, {
               initial: {
                  opacity: 0,
                  scale: .8
               },
               animate: {
                  opacity: 1,
                  scale: 1
               },
               transition: {
                  duration: .6,
                  delay: .4
               },
               className: "flex items-center justify-center gap-8 mb-12",
               children: [v.jsxs("div", {
                  className: "flex items-center gap-2 text-slate-300",
                  children: [v.jsx(gS, {
                     className: "w-6 h-6 text-red-400"
                  }), v.jsx("span", {
                     className: "font-medium",
                     children: "Server Management"
                  })]
               }), v.jsxs("div", {
                  className: "flex items-center gap-2 text-slate-300",
                  children: [v.jsx(nS, {
                     className: "w-6 h-6 text-orange-400"
                  }), v.jsx("span", {
                     className: "font-medium",
                     children: "JavaScript"
                  })]
               }), v.jsxs("div", {
                  className: "flex items-center gap-2 text-slate-300",
                  children: [v.jsx(lS, {
                     className: "w-6 h-6 text-green-400"
                  }), v.jsx("span", {
                     className: "font-medium",
                     children: "Bedrock Addons"
                  })]
               })]
            }), v.jsx(rt.div, {
               initial: {
                  opacity: 0,
                  y: 20
               },
               animate: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .6,
                  delay: .6
               },
               children: v.jsx(cc, {
                  onClick: n,
                  size: "lg",
                  className: "bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-red-500/25 transition-all duration-300",
                  children: "Explore My Work"
               })
            }), v.jsx(rt.div, {
               initial: {
                  opacity: 0
               },
               animate: {
                  opacity: 1
               },
               transition: {
                  duration: .6,
                  delay: 1
               },
               className: "absolute bottom-8 left-1/2 transform -translate-x-1/2",
               children: v.jsx(qk, {
                  className: "w-8 h-8 text-slate-400 animate-bounce"
               })
            })]
         })
      })]
   })
}
const _s = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("rounded-xl border bg-card text-card-foreground shadow", n),
   ...r
}));
_s.displayName = "Card";
const dT = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("flex flex-col space-y-1.5 p-6", n),
   ...r
}));
dT.displayName = "CardHeader";
const fT = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("font-semibold leading-none tracking-tight", n),
   ...r
}));
fT.displayName = "CardTitle";
const hT = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("text-sm text-muted-foreground", n),
   ...r
}));
hT.displayName = "CardDescription";
const pT = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("p-6 pt-0", n),
   ...r
}));
pT.displayName = "CardContent";
const mT = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("flex items-center p-6 pt-0", n),
   ...r
}));
mT.displayName = "CardFooter";
const gT = lc("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
   variants: {
      variant: {
         default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
         secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
         destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
         outline: "text-foreground"
      }
   },
   defaultVariants: {
      variant: "default"
   }
});

function Fi({
   className: n,
   variant: r,
   ...o
}) {
   return v.jsx("div", {
      className: xt(gT({
         variant: r
      }), n),
      ...o
   })
}

function yT() {
   const n = [{
      icon: sS,
      title: "Fuel for Innovation",
      description: "Every project gets the premium treatment with 24/7 dedication and fresh ideas",
      color: "from-red-500 to-orange-500"
   }, {
      icon: iS,
      title: "Always Open",
      description: "Like a true gas station, development never stops - constant updates and support",
      color: "from-orange-500 to-yellow-500"
   }, {
      icon: eS,
      title: "Quick Service",
      description: "Fast deployment and efficient solutions that keep your servers running smooth",
      color: "from-yellow-500 to-green-500"
   }, {
      icon: wS,
      title: "High Performance",
      description: "Optimized code that delivers maximum efficiency for your Minecraft experience",
      color: "from-green-500 to-blue-500"
   }];
   return v.jsxs("section", {
      className: "py-20 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden",
      children: [v.jsxs("div", {
         className: "absolute inset-0",
         children: [v.jsx("div", {
            className: "absolute top-10 left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"
         }), v.jsx("div", {
            className: "absolute top-40 right-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"
         }), v.jsx("div", {
            className: "absolute bottom-20 left-1/3 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"
         })]
      }), v.jsxs("div", {
         className: "relative z-10 max-w-7xl mx-auto px-4",
         children: [v.jsxs(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8
            },
            viewport: {
               once: !0
            },
            className: "text-center mb-16",
            children: [v.jsx("div", {
               className: "inline-block mb-6",
               children: v.jsx("div", {
                  className: "bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider shadow-lg",
                  children: "⛽ 7/11 DEVELOPER ⛽"
               })
            }), v.jsxs("h2", {
               className: "text-4xl md:text-5xl font-black text-white mb-6",
               children: ["The ", v.jsx("span", {
                  className: "bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent",
                  children: "Mechanic"
               }), " Behind the Code"]
            }), v.jsxs("div", {
               className: "max-w-4xl mx-auto",
               children: [v.jsxs("p", {
                  className: "text-xl text-slate-400 leading-relaxed mb-8",
                  children: ["A passionate Minecraft enthusiast with a unique ", v.jsx("strong", {
                     className: "text-red-400",
                     children: "7/11 gas station"
                  }), " that fuels creativity. Known for building and managing popular servers like ", v.jsx("strong", {
                     className: "text-orange-400",
                     children: "Evill Economy Skyblock"
                  }), ", working tirelessly to keep content fresh with constant updates and innovations."]
               }), v.jsxs("div", {
                  className: "grid md:grid-cols-3 gap-6 mb-12",
                  children: [v.jsxs("div", {
                     className: "bg-slate-800/50 border border-red-500/30 rounded-lg p-4 backdrop-blur-sm",
                     children: [v.jsx("div", {
                        className: "text-red-400 font-bold text-2xl",
                        children: "24/7"
                     }), v.jsx("div", {
                        className: "text-slate-300 text-sm",
                        children: "Always Open"
                     })]
                  }), v.jsxs("div", {
                     className: "bg-slate-800/50 border border-orange-500/30 rounded-lg p-4 backdrop-blur-sm",
                     children: [v.jsx("div", {
                        className: "text-orange-400 font-bold text-2xl",
                        children: "PREMIUM"
                     }), v.jsx("div", {
                        className: "text-slate-300 text-sm",
                        children: "Quality Service"
                     })]
                  }), v.jsxs("div", {
                     className: "bg-slate-800/50 border border-green-500/30 rounded-lg p-4 backdrop-blur-sm",
                     children: [v.jsx("div", {
                        className: "text-green-400 font-bold text-2xl",
                        children: "FRESH"
                     }), v.jsx("div", {
                        className: "text-slate-300 text-sm",
                        children: "Daily Updates"
                     })]
                  })]
               })]
            })]
         }), v.jsx("div", {
            className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16",
            children: n.map((r, o) => v.jsx(rt.div, {
               initial: {
                  opacity: 0,
                  y: 30
               },
               whileInView: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .6,
                  delay: o * .1
               },
               viewport: {
                  once: !0
               },
               children: v.jsxs(_s, {
                  className: "bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group h-full relative overflow-hidden",
                  children: [v.jsx("div", {
                     className: `absolute inset-0 bg-gradient-to-r ${r.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg`
                  }), v.jsxs("div", {
                     className: "relative p-6 text-center",
                     children: [v.jsx("div", {
                        className: `w-16 h-16 rounded-xl bg-gradient-to-r ${r.color} mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`,
                        children: v.jsx(r.icon, {
                           className: "w-8 h-8 text-white"
                        })
                     }), v.jsx("h3", {
                        className: "text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors",
                        children: r.title
                     }), v.jsx("p", {
                        className: "text-slate-400 text-sm leading-relaxed",
                        children: r.description
                     })]
                  })]
               })
            }, r.title))
         }), v.jsx(rt.div, {
            initial: {
               opacity: 0,
               scale: .9
            },
            whileInView: {
               opacity: 1,
               scale: 1
            },
            transition: {
               duration: .8,
               delay: .4
            },
            viewport: {
               once: !0
            },
            className: "text-center",
            children: v.jsx("div", {
               className: "relative max-w-3xl mx-auto",
               children: v.jsxs("div", {
                  className: "bg-slate-900 border-4 border-red-500 rounded-2xl p-8 relative overflow-hidden shadow-2xl",
                  children: [v.jsx("div", {
                     className: "absolute inset-0 bg-gradient-to-r from-red-500/20 via-orange-500/20 to-green-500/20 animate-pulse"
                  }), v.jsxs("div", {
                     className: "relative z-10",
                     children: [v.jsxs("div", {
                        className: "flex items-center justify-center gap-4 mb-6",
                        children: [v.jsx("div", {
                           className: "w-4 h-4 bg-red-500 rounded-full animate-pulse"
                        }), v.jsx("div", {
                           className: "w-4 h-4 bg-orange-500 rounded-full animate-pulse delay-300"
                        }), v.jsx("div", {
                           className: "w-4 h-4 bg-green-500 rounded-full animate-pulse delay-600"
                        })]
                     }), v.jsx("h3", {
                        className: "text-3xl font-black text-white mb-4 tracking-wide",
                        children: "🏪 GASSTATION56 DEVELOPMENT 🏪"
                     }), v.jsx("p", {
                        className: "text-xl text-slate-300 mb-6 font-mono",
                        children: '"Where Innovation Never Sleeps"'
                     }), v.jsxs("div", {
                        className: "flex flex-wrap justify-center gap-3",
                        children: [v.jsx(Fi, {
                           className: "bg-red-500/20 text-red-400 border-red-500/30 px-4 py-2 text-lg",
                           children: "⛽ Full Service"
                        }), v.jsx(Fi, {
                           className: "bg-orange-500/20 text-orange-400 border-orange-500/30 px-4 py-2 text-lg",
                           children: "🔧 Expert Maintenance"
                        }), v.jsx(Fi, {
                           className: "bg-green-500/20 text-green-400 border-green-500/30 px-4 py-2 text-lg",
                           children: "⚡ Quick Turnaround"
                        })]
                     }), v.jsx("div", {
                        className: "mt-6 text-slate-400 font-mono text-sm",
                        children: "EST. 2023 • SERVING THE MINECRAFT COMMUNITY"
                     })]
                  })]
               })
            })
         })]
      })]
   })
}

function vT() {
   return v.jsxs("section", {
      id: "chicken-showcase",
      className: "py-20 bg-slate-900 relative overflow-hidden",
      children: [v.jsx("div", {
         className: "absolute inset-0 bg-gradient-to-b from-slate-800/20 to-transparent"
      }), v.jsxs("div", {
         className: "relative z-10 max-w-7xl mx-auto px-4",
         children: [v.jsxs(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8
            },
            viewport: {
               once: !0
            },
            className: "text-center mb-16",
            children: [v.jsxs("h2", {
               className: "text-4xl md:text-5xl font-black text-white mb-6",
               children: ["Interactive ", v.jsx("span", {
                  className: "bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent",
                  children: "3D Chicken"
               })]
            }), v.jsx("p", {
               className: "text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed",
               children: "A fun 3D Minecraft-style chicken built with pure CSS and JavaScript. Try the controls to interact with it!"
            })]
         }), v.jsxs(rt.div, {
            initial: {
               opacity: 0,
               scale: .8
            },
            whileInView: {
               opacity: 1,
               scale: 1
            },
            transition: {
               duration: .8,
               delay: .2
            },
            viewport: {
               once: !0
            },
            className: "relative",
            children: [v.jsx("style", {
               jsx: !0,
               children: `
            .chicken-container {
              font-family: 'Silkscreen', cursive;
              min-height: 600px;
              position: relative;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            
            .chicken-container h1 {
              color: white;
              font-size: 4rem;
              position: absolute;
              transition: all 0.1s ease-out;
              top: -12rem; 
              left: -10rem;
            }

            #hat:checked ~ #chicken h1 {
              top: -18rem;
            }
            
            #controls {
              position: absolute;
              top: 2rem;
              right: 2rem;
              z-index: 99999;
            }
            
            #rotate-label, #hat-label, #link {
              background: #3c874c;
              color: white;
              text-align: center;
              text-decoration: none;
              margin-bottom: 2rem;
              display: block;
              padding: 0.5rem;
              font-size: 1.5rem;
              box-shadow: 0 4px 0 #204c2d, 0 -4px #64ca55, 4px 0 #316c42, -4px 0 #316c42, 0 -7px black, 0 7px black, 7px 0 black, -7px 0 black, -7px 3px black, -7px -3px black, 7px 3px black, 7px -3px black, -3px 7px black, 3px 7px black, -3px -7px black, 3px -7px black;
              transform: scale(1);
              cursor: pointer;
            }

            .c14, .c15, .c16 { display: none; }
            #hat:checked ~ #chicken .c14, #hat:checked ~ #chicken .c15, #hat:checked ~ #chicken .c16 {
              display: block;
            }

            #rotate-label:hover, #hat-label:hover, #link:hover {
              background: #439356;
            }
            #rotate-label:active, #hat-label:active, #link:active {
              background: #439356;
              box-shadow: 0 4px 0 #204c2d, 0 -4px #64ca55, 4px 0 #316c42, -4px 0 #316c42, 0 -7px white, 0 7px white, 7px 0 white, -7px 0 white, -7px 3px white, -7px -3px white, 7px 3px white, 7px -3px white, -3px 7px white, 3px 7px white, -3px -7px white, 3px -7px white;
              transform: scale(1.05);
            }
            input[type="checkbox"] {
              display: none;
            }
            .chicken-container h1:before {
              content: "CHICKEN";
              position: absolute;
              font-size: 5rem;
              left: -2rem;
              top: -0.75rem;
              opacity: 0.05;
            }
            #chicken {
              transform: rotateX(-15deg) rotateY(20deg);
              transform-style: preserve-3d;
              position: relative;
              left: -22rem;
              top: -1rem;
              transform-origin: 6rem 6rem;
              transform-style: preserve-3d;
              transition: all 0.1s ease-out;
              cursor: pointer;
            }

            #chicken:hover > h1 {
              transform: scale(1.1);
            }

            #chicken > div {
              height: 6rem;
              width: 6rem;
              position: relative;
              transform-style: preserve-3d;
             }
            #poke-label {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              z-index: 9999;
              cursor: pointer;
            }
            #shadow {
              background: radial-gradient(circle, rgb(37 45 51) 0%, rgba(9,9,121,0) 70%);
              width: 30rem;
              height: 30rem;
              position: absolute;
              top: 24rem;
              left: 4rem;
              transform-style: preserve-3d;
              perspective: 500px;
              transform: rotateX(70deg);
              z-index: -1;
              filter: color-burn;
            }
            #chicken .c1 {
              position: absolute;
              top: 18rem;
            }

            #chicken .c2 {
              position: absolute;
              top: 6rem;
            }

            #chicken .c3 {
              position: absolute;
              transform: translateZ(2rem) translateY(2rem);
            }

            #chicken .c4 {
              position: absolute;
              top: 5rem;
              transform: translateZ(6rem);
            }

            #chicken .c5 {
              position: absolute;
              top: 8.2rem;
              transform: translateZ(4.5rem);
            }
            #chicken .c6 {
              position: absolute;
              top: 3.8rem;
              transform: translateZ(2.05rem);
            }
            #chicken .c7 {
              position: absolute;
              top: 3.8rem;
              left: 5rem;
              transform: translateZ(2.05rem);
            }
            #chicken .c8 {
              position: absolute;
              top: 16rem;
              left: 5rem;
              transform: translateZ(-4rem);
            }
            #chicken .c9 {
              position: absolute;
              top: 16rem;
              left: 0rem;
              transform: translateZ(-4rem);
            }
            #chicken .c10 {
              position: absolute;
              top: 22rem;
              left: -1rem;
              transform: translateZ(-2rem);
            }
            #chicken .c11 {
              position: absolute;
              top: 22rem;
              left: 4rem;
              transform: translateZ(-2rem);
            }
            #chicken .c12 {
              position: absolute;
              top: 6rem;
              left: calc(-3rem - 3px);
            }
            #chicken .c13 {
              position: absolute;
              top: 6rem;
              left: calc(8rem + 3px);
            }
            #chicken .c14 {
              position: absolute;
              top: 0;
              left: 0;
              pointer-events: none;       /* optional */
              transform: translateZ(4rem) translateY(0rem);
            }
            #chicken .c15 {
              position: absolute;
              top: 0;
              left: 0;
              pointer-events: none;
              transform: translateZ(3rem) translateY(-2rem);
            }
            #chicken .c16 {
              position: absolute;
              top: 0;
              left: 0;
              pointer-events: none;
              transform: translateZ(3rem) translateY(-6rem);
            }

            .cube {
              position: relative;
              height: 6em;
              width: 6em;
              transform-style: preserve-3d;
            }

            .cube > div, .cube:after, .cube:before {
              content: '';
              position: absolute;
              height: 100%;
              width: 100%;
              transform-style: preserve-3d;
              background: white;
            }

            .cube.beak > div, .cube.beak:after, .cube.beak:before, 
            .cube.leg > div, .cube.leg:after, .cube.leg:before, 
            .cube.foot > div, .cube.foot:after, .cube.foot:before {
              background: #d8a51c;
            }

            .cube.hat-banner > div, .cube.hat-banner:after, .cube.hat-banner:before { 
              background: #e63131;
            }
            .cube.hat-banner .left {
              background: #bf2f2f;
            }
            .cube.hat-rim > div, .cube.hat-rim:after, .cube.hat-rim:before,
            .cube.hat-top > div, .cube.hat-top:after, .cube.hat-top:before{
              background: #060607;
            }
            .cube.hat-rim .left,
            .cube.hat-top .left {
              background: black;
            }
            .cube.beak:before {
              background: #ecb729;
            }
            .cube.beak .left, .cube.foot .left, .cube.leg .left {
              background: #b68c1a;
            }
            .cube.foot:before {
              background: #aa8522;
            }
            .cube.comb > div, .cube.comb:after, .cube.comb:before {
              background: #de2c42;
            }
            .cube.comb .left {
              background: #a1192a;
            }
            .cube.eye > div, .cube.eye:after, .cube.eye:before {
              background: black;
            }

            .cube:before {
              transform: rotateX(-90deg);
              transform-origin: 0 0;
            }

            .cube:after {
              transform: translateZ(-6rem);
              transform-origin: 0 50%;
            }

            .cube .left {
              transform: rotateY(90deg);
              transform-origin: 0 0;
              background: #ddd;
            }

            .cube .right {    
              transform-origin: 100% 0;
              background: #ddd;
              transform: rotateY(-90deg);
            }

            .cube .bottom {
              transform: rotateX(90deg);
              transform-origin: 100% 100%;
            }

            .cube.body {
              width: 10rem;
              height: 10rem;
              left: -2rem;
            }
            .cube.head {
              width: 6rem;
              height: 8rem;
            }
            .cube.beak {
              width: 5.8rem;
              left: 0.1rem;
              height: 1.5rem;
            }
            .cube.beak.bottom-beak {
              top: 1.52rem;
            }
            .cube.comb {
              width: 2rem;
              left: 2rem;
              height: 2rem;
            }
            .cube.eye {
              width: 1rem;
              height: 1rem;
            }
            .cube.leg {
              width: 1rem;
              height: 6rem;
            }
            .cube.wing {
              width: 1rem;
              height: 8rem;
            }
            .cube.foot {
              width: 3rem;
              height: 1rem;
            }

            .cube.head:before {
              height: 6rem;
            }
            .cube.wing .left, .cube.wing .right {
              height: 8rem;
              width: 10rem;
            }
            .cube.wing .right {    
              transform-origin: 1rem 0;
              transform: rotateY(90deg) translateX(1rem);
            }
            .cube.hat-rim {
              height: 2rem;
              width: 10rem;
              left: -2rem;
            }
            .cube.hat-banner {
              height: 2rem;
              width: 8rem;
              left: -1rem;
            }

            .cube.hat-top {
              height: 4rem;
              width: 8rem;
              left: -1rem;
            }
            .cube.hat-top:before {
              height: 8rem;
              width: 8rem;
            }
            .cube.wing:before {
              height: 10rem;
              width: 1rem;
            }
            .cube.hat-rim:before, .cube.hat-rim .bottom {
              height: 10rem;
              width: 10rem;
            }
            .cube.hat-banner:before, .cube.hat-banner .bottom {
              height: 8rem;
              width: 8rem;
            }
            .cube.hat-rim .bottom {
              transform: translateY(-9rem) rotatex(90deg);
            }
            .cube.hat-banner .bottom {
              transform: translateY(-8rem) rotatex(90deg);
            }
            .cube.wing .bottom {
              height: 10rem;
              width: 1rem;
              transform-origin: 0rem 8rem;
              transform: rotateX(90deg) translateY(-2rem);
            }
            .cube.leg:before, .cube.leg .bottom {
              display: none;
            }
            .cube.beak:before {
              height: 6rem;
            }
            .cube.foot:before {
              height: 3rem;
            }
            .cube.foot:after { transform: translateZ(-3rem); }
            .cube.leg:after { transform: translateZ(-1rem); }
            .cube.leg:after { transform: translateZ(-1rem); }
            .cube.eye:after { transform: translateZ(-1rem); }
            .cube.body:after, .cube.wing:after { transform: translateZ(-10rem); }
            .cube.hat-rim:after { transform: translateZ(-10rem); }
            .cube.hat-banner:after { transform: translateZ(-8rem); }
            .cube.hat-top:after { transform: translateZ(-8rem); }

            .flutter {
              animation: flutter 2s infinite;
              transform-origin: 0 0;
            }
            .anti-flutter {
              animation: anti-flutter 2s infinite;
              transform-origin: 1rem 0;
            }

            #rotate:checked ~ #chicken {
              animation: rotate 2s 1 forwards;
            }
            #rotate ~ #chicken {
              animation: anti-rotate 2s 1 forwards;
            }

            #poke:checked ~ #chicken .quack {
              animation: quack 0.4s 1 forwards;
            }
            #poke:checked ~ #chicken .quack-anti {
              animation: quack-anti 0.4s 1 forwards;
            }

            #poke ~ #chicken .quack {
              animation: quack-clone 0.4s 1 forwards;
            }
            #poke ~ #chicken .quack-anti {
              animation: quack-anti-clone 0.4s 1 forwards;
            }

            @keyframes flutter {
              0% {
                transform: rotateZ(0deg);
              }
              15% {
                transform: rotateZ(-35deg);
              }
              30% {
                transform: rotateZ(-15deg);
              }
              45% {
                transform: rotateZ(-70deg);
              }
              60% {
                transform: rotateZ(0deg);
              }
            }

            @keyframes anti-flutter {
              0% {
                transform: rotateZ(0deg);
              }
              15% {
                transform: rotateZ(35deg);
              }
              30% {
                transform: rotateZ(15deg);
              }
              45% {
                transform: rotateZ(70deg);
              }
              60% {
                transform: rotateZ(0deg);
              }
            }
            @keyframes rotate {
              0% { 
                transform: rotateX(-15deg) rotateY(20deg);
              }
              100% {
                transform: rotateX(-15deg) rotateY(380deg);
              }
            }
            @keyframes anti-rotate {
              0% { 
                transform: rotateX(-15deg) rotateY(380deg);
              }
              100% {
                transform: rotateX(-15deg) rotateY(20deg);
              }
            }
            @keyframes quack {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              50% {
                transform: rotateX(5deg) translateZ(7rem);
              }
              100% {
                transform: rotateX(0) translateZ(6rem);
              }
            }
            @keyframes quack-anti {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              50% {
                transform: rotateX(-5deg) translateZ(7rem);;
              }
              100% {
                transform: rotateX(0) translateZ(6rem);;
              }
            }
            @keyframes quack-clone {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              50% {
                transform: rotateX(5deg) translateZ(7rem);
              }
              100% {
                transform: rotateX(0) translateZ(6rem);
              }
            }
            @keyframes quack-anti-clone {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              50% {
                transform: rotateX(-5deg) translateZ(7rem);;
              }
              100% {
                transform: rotateX(0) translateZ(6rem);;
              }
            }

            @media screen and (max-width: 700px) {
              @keyframes rotate {
                0% {
                  transform: rotateX(-15deg) rotateY(20deg);
                } 
                100% {
                  transform: rotateX(-15deg) rotateY(20deg);
                } 
              }
              @keyframes anti-rotate {
                0% {
                  transform: rotateX(-15deg) rotateY(20deg);
                } 
                100% {
                  transform: rotateX(-15deg) rotateY(20deg);
                } 
              }
              #rotate-label {
                display: none;
              }

              #poke ~ #chicken .quack {
                animation: none;
              }
              #poke ~ #chicken .quack-anti {
                animation: none;
              }
              
            @keyframes quack {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              100% {
                transform: rotateX(0) translateZ(6rem);
              }
            }
            @keyframes quack-anti {
              0% {
                transform: rotateX(0deg) translateZ(6rem);
              }
              100% {
                transform: rotateX(0) translateZ(6rem);;
              }
            }
            }
          `
            }), v.jsx("link", {
               rel: "preconnect",
               href: "https://fonts.googleapis.com"
            }), v.jsx("link", {
               rel: "preconnect",
               href: "https://fonts.gstatic.com",
               crossOrigin: !0
            }), v.jsx("link", {
               href: "https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&display=swap",
               rel: "stylesheet"
            }), v.jsxs("div", {
               className: "chicken-container",
               children: [v.jsx("input", {
                  type: "checkbox",
                  id: "rotate",
                  name: "rotate"
               }), v.jsx("input", {
                  type: "checkbox",
                  id: "poke",
                  name: "poke"
               }), v.jsx("input", {
                  type: "checkbox",
                  id: "hat",
                  name: "hat"
               }), v.jsx("label", {
                  id: "poke-label",
                  htmlFor: "poke"
               }), v.jsxs("div", {
                  id: "controls",
                  children: [v.jsx("div", {
                     children: v.jsx("label", {
                        id: "rotate-label",
                        htmlFor: "rotate",
                        children: "Rotate"
                     })
                  }), v.jsx("div", {
                     children: v.jsx("label", {
                        id: "hat-label",
                        htmlFor: "hat",
                        children: "Hat"
                     })
                  }), v.jsx("div", {
                     children: v.jsx("a", {
                        target: "_blank",
                        id: "link",
                        href: "https://www.youtube.com/watch?v=nIq4z2fnzFU",
                        children: "WOOF"
                     })
                  })]
               }), v.jsxs("div", {
                  id: "chicken",
                  children: [v.jsx("h1", {
                     children: "CHICKEN"
                  }), v.jsx("div", {
                     className: "c2",
                     children: v.jsxs("div", {
                        className: "cube body",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c3",
                     children: v.jsxs("div", {
                        className: "cube head",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c4 quack",
                     children: v.jsxs("div", {
                        className: "cube beak top-beak",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c4 quack-anti",
                     children: v.jsxs("div", {
                        className: "cube beak bottom-beak",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c5",
                     children: v.jsxs("div", {
                        className: "cube comb",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c6",
                     children: v.jsxs("div", {
                        className: "cube eye",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c7",
                     children: v.jsxs("div", {
                        className: "cube eye",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c8",
                     children: v.jsxs("div", {
                        className: "cube leg",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c9",
                     children: v.jsxs("div", {
                        className: "cube leg",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c10",
                     children: v.jsxs("div", {
                        className: "cube foot",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c11",
                     children: v.jsxs("div", {
                        className: "cube foot",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c12 anti-flutter",
                     children: v.jsxs("div", {
                        className: "cube wing",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c13 flutter",
                     children: v.jsxs("div", {
                        className: "cube wing",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c14",
                     children: v.jsxs("div", {
                        className: "cube hat-rim",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c15",
                     children: v.jsxs("div", {
                        className: "cube hat-banner",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  }), v.jsx("div", {
                     className: "c16",
                     children: v.jsxs("div", {
                        className: "cube hat-top",
                        children: [v.jsx("div", {
                           className: "front"
                        }), v.jsx("div", {
                           className: "bottom"
                        }), v.jsx("div", {
                           className: "left"
                        }), v.jsx("div", {
                           className: "right"
                        })]
                     })
                  })]
               }), v.jsx("div", {
                  id: "shadow"
               })]
            })]
         })]
      })]
   })
}

function xT() {
   const n = [{
      title: "Programming Languages",
      icon: "💻",
      color: "from-red-500 to-orange-500",
      skills: ["JavaScript", "Typescript", "Json", "HTML", "CSS"]
   }, {
      title: "Minecraft Development",
      icon: "⛏️",
      color: "from-orange-500 to-yellow-500",
      skills: ["Bedrock Addons", "Server Management", "Behavior Packs", "Resource Packs"]
   }, {
      title: "Server Technologies",
      icon: "🏪",
      color: "from-yellow-500 to-green-500",
      skills: ["PaperMC", "Spigot", "Bukkit", "BungeeCord", "Velocity"]
   }, {
      title: "Development Tools",
      icon: "🛠️",
      color: "from-green-500 to-blue-500",
      skills: ["Git", "Docker", "Linux", "Node.js", "MongoDB"]
   }, {
      title: "Creative Skills",
      icon: "🎨",
      color: "from-blue-500 to-purple-500",
      skills: ["UI/UX Design", "3D Modeling", "Texture Design", "Building", "Redstone Engineering"]
   }];
   return v.jsxs("section", {
      className: "py-20 bg-gradient-to-b from-slate-900 to-slate-800 relative",
      children: [v.jsxs("div", {
         className: "absolute inset-0",
         children: [v.jsx("div", {
            className: "absolute top-10 right-20 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"
         }), v.jsx("div", {
            className: "absolute bottom-10 left-20 w-80 h-80 bg-green-500/5 rounded-full blur-3xl"
         })]
      }), v.jsxs("div", {
         className: "relative z-10 max-w-7xl mx-auto px-4",
         children: [v.jsxs(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8
            },
            viewport: {
               once: !0
            },
            className: "text-center mb-16",
            children: [v.jsxs("h2", {
               className: "text-4xl md:text-5xl font-black text-white mb-6",
               children: ["Technical ", v.jsx("span", {
                  className: "bg-gradient-to-r from-orange-400 to-green-400 bg-clip-text text-transparent",
                  children: "Expertise"
               })]
            }), v.jsx("p", {
               className: "text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed",
               children: "Years of experience crafting innovative Minecraft experiences with modern development practices."
            })]
         }), v.jsx("div", {
            className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
            children: n.map((r, o) => v.jsx(rt.div, {
               initial: {
                  opacity: 0,
                  y: 30
               },
               whileInView: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .6,
                  delay: o * .1
               },
               viewport: {
                  once: !0
               },
               children: v.jsx(_s, {
                  className: "bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group h-full",
                  children: v.jsxs("div", {
                     className: "p-6",
                     children: [v.jsxs("div", {
                        className: "flex items-center gap-3 mb-6",
                        children: [v.jsx("div", {
                           className: `w-12 h-12 rounded-xl bg-gradient-to-r ${r.color} flex items-center justify-center text-2xl shadow-lg`,
                           children: r.icon
                        }), v.jsx("h3", {
                           className: "text-xl font-bold text-white group-hover:text-orange-400 transition-colors",
                           children: r.title
                        })]
                     }), v.jsx("div", {
                        className: "flex flex-wrap gap-2",
                        children: r.skills.map((a, l) => v.jsx(Fi, {
                           variant: "outline",
                           className: "border-slate-600 text-slate-300 bg-slate-700/30 hover:bg-slate-700/50 transition-colors",
                           children: a
                        }, l))
                     })]
                  })
               })
            }, r.title))
         }), v.jsx(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8,
               delay: .6
            },
            viewport: {
               once: !0
            },
            className: "text-center mt-16",
            children: v.jsxs("div", {
               className: "bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8",
               children: [v.jsxs("div", {
                  className: "minecraft-head-container flex-shrink-0",
                  children: [v.jsx("style", {
                     jsx: !0,
                     children: `
                .minecraft-head-container {
                  perspective: 1000px;
                  perspective-origin: 50% 0;
                  height: 235px;
                  width: 250px;
                  position: relative;
                  transform: scale(0.8);
                }

                .faces {
                  margin-top: 20px;
                  margin-left: 40px;
                  width: 170px;
                  height: 170px;
                  position: absolute;
                  transform-style: preserve-3d;
                  animation: spin 5s linear infinite;
                }

                .minecraft-head-container .inner {
                  width: 160px;
                  height: 160px;
                  background-size: 1280px 640px;
                  top: 5px;
                  left: 5px;
                }

                .minecraft-head-container .outer {
                  width: 170px;
                  height: 170px;
                  background-size: 1360px 680px;
                }

                .faces > div {
                  position: absolute;
                  background-image: url('https://textures.minecraft.net/texture/b732c4aeb233f9e6cf332221e2f3611958c11583e3644038483ef49c11a648');
                  background-repeat: no-repeat;
                  image-rendering: -moz-crisp-edges;
                  image-rendering: -o-crisp-edges;
                  image-rendering: -webkit-optimize-contrast;
                  -ms-interpolation-mode: nearest-neighbor;
                  image-rendering: pixelated;
                }

                .inner.front  { transform: rotateY(   0deg ) translateZ( 80px ); background-position: -160px -160px; }
                .inner.back   { transform: rotateY( 180deg ) translateZ( 80px ); background-position: -480px -160px; }
                .inner.right  { transform: rotateY(  90deg ) translateZ( 80px ); background-position: -320px -160px; }
                .inner.left   { transform: rotateY( -90deg ) translateZ( 80px ); background-position: 0px -160px; }
                .inner.top    { transform: rotateX(  90deg ) translateZ( 80px ); background-position: -160px 0px; }
                .inner.bottom { transform: rotateX( -90deg ) translateZ( 80px ); background-position: -320px 0px; }

                .outer.front  { transform: rotateY(   0deg ) translateZ( 85px ); background-position: -850px -170px; }
                .outer.back   { transform: rotateY( 180deg ) translateZ( 85px ); background-position: -1190px -170px; }
                .outer.right  { transform: rotateY(  90deg ) translateZ( 85px ); background-position: -1020px -170px; }
                .outer.left   { transform: rotateY( -90deg ) translateZ( 85px ); background-position: -680px -170px; }
                .outer.top    { transform: rotateX(  90deg ) translateZ( 85px ); background-position: -850px 0px; }
                .outer.bottom { transform: rotateX( -90deg ) translateZ( 85px ); background-position: -1020px 0px; }

                @keyframes spin {
                  from { transform: rotateY(0deg); }
                  to { transform: rotateY(360deg); }
                }
              `
                  }), v.jsxs("div", {
                     className: "faces",
                     children: [v.jsx("div", {
                        className: "inner back"
                     }), v.jsx("div", {
                        className: "inner right"
                     }), v.jsx("div", {
                        className: "inner top"
                     }), v.jsx("div", {
                        className: "inner bottom"
                     }), v.jsx("div", {
                        className: "inner front"
                     }), v.jsx("div", {
                        className: "inner left"
                     }), v.jsx("div", {
                        className: "outer back"
                     }), v.jsx("div", {
                        className: "outer right"
                     }), v.jsx("div", {
                        className: "outer top"
                     }), v.jsx("div", {
                        className: "outer bottom"
                     }), v.jsx("div", {
                        className: "outer front"
                     }), v.jsx("div", {
                        className: "outer left"
                     })]
                  })]
               }), v.jsxs("div", {
                  className: "text-center md:text-left",
                  children: [v.jsx("h3", {
                     className: "text-2xl font-bold text-white mb-4",
                     children: "Looking for a Developer?"
                  }), v.jsx("p", {
                     className: "text-slate-300 mb-6",
                     children: "Whether you need custom Minecraft server development, Bedrock addons, or technical consultation, I'm here to bring your vision to life."
                  }), v.jsx("div", {
                     className: "flex items-center justify-center md:justify-start gap-4",
                     children: v.jsx(Fi, {
                        className: "bg-green-500/20 text-green-400 border-green-500/30 px-4 py-2",
                        children: "Available for Projects"
                     })
                  })]
               })]
            })
         })]
      })]
   })
}

function wT() {
   const n = [{
      icon: pS,
      title: "Discord",
      description: "Best way to reach me for quick questions.",
      action: "Message on Discord",
      btnClass: "bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-bold border-0 rounded-md shadow-md hover:from-indigo-600 hover:to-blue-700 hover:scale-105 hover:shadow-lg transition-transform duration-200",
      color: "from-indigo-500 to-purple-500",
      onClick: () => {
         window.open("https://discord.com/users/802766237066199050", "_blank")
      }
   }, {
      icon: cS,
      title: "GitHub",
      description: "Nothing posted yet, but tons of projects in the works!",
      action: "View GitHub",
      color: "from-zinc-500 to-zinc-700",
      btnClass: "bg-gradient-to-r from-zinc-900 to-zinc-700 text-white font-bold border-0 rounded-md shadow-md hover:from-zinc-800 hover:to-zinc-600 hover:text-yellow-300 hover:scale-105 hover:shadow-lg transition-transform duration-200",
      onClick: () => {
         window.open("https://github.com/gasstation56", "_blank")
      }
   }, {
      icon: fS,
      title: "Xbox",
      description: "Another way to reach me but may not answer very often.",
      action: "View Xbox",
      btnClass: "bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold border-0 rounded-md shadow-md hover:from-green-600 hover:to-emerald-700 hover:scale-105 hover:shadow-lg transition-transform duration-200",
      color: "from-green-500 to-green-500",
      onClick: () => {
         window.open("https://account.xbox.com/en-us/profile?gamertag=GasStation56", "_blank")
      }
   }];
   return v.jsxs("section", {
      id: "contact",
      className: "py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative",
      children: [v.jsxs("div", {
         className: "absolute inset-0",
         children: [v.jsx("div", {
            className: "absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"
         }), v.jsx("div", {
            className: "absolute bottom-20 right-10 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"
         })]
      }), v.jsxs("div", {
         className: "relative z-10 max-w-4xl mx-auto px-4",
         children: [v.jsxs(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8
            },
            viewport: {
               once: !0
            },
            className: "text-center mb-16",
            children: [v.jsxs("h2", {
               className: "text-4xl md:text-5xl font-black text-white mb-6",
               children: ["Let's ", v.jsx("span", {
                  className: "bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent",
                  children: "Connect"
               })]
            }), v.jsx("p", {
               className: "text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed",
               children: "Ready to collaborate on your next Minecraft project? Let's build something amazing together."
            })]
         }), v.jsx("div", {
            className: "grid md:grid-cols-3 gap-6 mb-12",
            children: n.map((r, o) => v.jsx(rt.div, {
               initial: {
                  opacity: 0,
                  y: 30
               },
               whileInView: {
                  opacity: 1,
                  y: 0
               },
               transition: {
                  duration: .6,
                  delay: o * .1
               },
               viewport: {
                  once: !0
               },
               children: v.jsx(_s, {
                  className: "bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group cursor-pointer h-full",
                  children: v.jsxs("div", {
                     className: "p-6 text-center",
                     children: [v.jsx("div", {
                        className: `w-16 h-16 rounded-2xl bg-gradient-to-r ${r.title==="xbox" ? "from-emerald-500 to-emerald-600" : r.color} mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`,
                        children: v.jsx(r.icon, {
                           className: "w-8 h-8 text-white"
                        })
                     }), v.jsx("h3", {
                        className: "text-xl font-bold text-white mb-2",
                        children: r.title
                     }), v.jsx("p", {
                        className: "text-slate-400 mb-4 text-sm leading-relaxed",
                        children: r.description
                     }), v.jsx("button", {
                        type: "button",
                        className: `${r.btnClass} w-full focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-0`,
                        onClick: r.onClick,
                        children: r.action
                     })]
                  })
               })
            }, r.title))
         }), v.jsx(rt.div, {
            initial: {
               opacity: 0,
               y: 30
            },
            whileInView: {
               opacity: 1,
               y: 0
            },
            transition: {
               duration: .8,
               delay: .4
            },
            viewport: {
               once: !0
            },
            className: "text-center",
            children: v.jsxs("div", {
               className: "bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-8",
               children: [v.jsx("h3", {
                  className: "text-2xl font-bold text-white mb-4",
                  children: "Open to Opportunities"
               }), v.jsx("p", {
                  className: "text-slate-300 mb-6 max-w-lg mx-auto",
                  children: "Whether you're looking for server development, custom addons, or just want to chat about Minecraft development, I'm always excited to connect!"
               }), v.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-slate-400",
                  children: [v.jsx("div", {
                     className: "w-8 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"
                  }), v.jsx("span", {
                     className: "font-mono text-sm",
                     children: "GASSTATION56.DEV"
                  }), v.jsx("div", {
                     className: "w-8 h-0.5 bg-gradient-to-r from-orange-500 to-green-500"
                  })]
               })]
            })
         })]
      })]
   })
}

function bu() {
   return v.jsxs("div", {
      className: "min-h-screen bg-slate-900",
      children: [v.jsx(cT, {}), v.jsx(yT, {}), v.jsx(vT, {}), v.jsx(xT, {}), v.jsx(wT, {})]
   })
}
var Ai = {},
   Op;

function ST() {
   if (Op) return Ai;
   Op = 1, Object.defineProperty(Ai, "__esModule", {
      value: !0
   }), Ai.parse = f, Ai.serialize = m;
   const n = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
      r = /^[\u0021-\u003A\u003C-\u007E]*$/,
      o = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
      a = /^[\u0020-\u003A\u003D-\u007E]*$/,
      l = Object.prototype.toString,
      c = (() => {
         const w = function () {};
         return w.prototype = Object.create(null), w
      })();

   function f(w, C) {
      const E = new c,
         N = w.length;
      if (N < 2) return E;
      const M = (C == null ? void 0 : C.decode) || y;
      let j = 0;
      do {
         const V = w.indexOf("=", j);
         if (V === -1) break;
         const _ = w.indexOf(";", j),
            W = _ === -1 ? N : _;
         if (V > W) {
            j = w.lastIndexOf(";", V - 1) + 1;
            continue
         }
         const $ = h(w, j, V),
            J = p(w, V, $),
            oe = w.slice($, J);
         if (E[oe] === void 0) {
            let z = h(w, V + 1, W),
               ae = p(w, W, z);
            const me = M(w.slice(z, ae));
            E[oe] = me
         }
         j = W + 1
      } while (j < N);
      return E
   }

   function h(w, C, E) {
      do {
         const N = w.charCodeAt(C);
         if (N !== 32 && N !== 9) return C
      } while (++C < E);
      return E
   }

   function p(w, C, E) {
      for (; C > E;) {
         const N = w.charCodeAt(--C);
         if (N !== 32 && N !== 9) return C + 1
      }
      return E
   }

   function m(w, C, E) {
      const N = (E == null ? void 0 : E.encode) || encodeURIComponent;
      if (!n.test(w)) throw new TypeError(`argument name is invalid: ${w}`);
      const M = N(C);
      if (!r.test(M)) throw new TypeError(`argument val is invalid: ${C}`);
      let j = w + "=" + M;
      if (!E) return j;
      if (E.maxAge !== void 0) {
         if (!Number.isInteger(E.maxAge)) throw new TypeError(`option maxAge is invalid: ${E.maxAge}`);
         j += "; Max-Age=" + E.maxAge
      }
      if (E.domain) {
         if (!o.test(E.domain)) throw new TypeError(`option domain is invalid: ${E.domain}`);
         j += "; Domain=" + E.domain
      }
      if (E.path) {
         if (!a.test(E.path)) throw new TypeError(`option path is invalid: ${E.path}`);
         j += "; Path=" + E.path
      }
      if (E.expires) {
         if (!x(E.expires) || !Number.isFinite(E.expires.valueOf())) throw new TypeError(`option expires is invalid: ${E.expires}`);
         j += "; Expires=" + E.expires.toUTCString()
      }
      if (E.httpOnly && (j += "; HttpOnly"), E.secure && (j += "; Secure"), E.partitioned && (j += "; Partitioned"), E.priority) switch (typeof E.priority == "string" ? E.priority.toLowerCase() : void 0) {
         case "low":
            j += "; Priority=Low";
            break;
         case "medium":
            j += "; Priority=Medium";
            break;
         case "high":
            j += "; Priority=High";
            break;
         default:
            throw new TypeError(`option priority is invalid: ${E.priority}`)
      }
      if (E.sameSite) switch (typeof E.sameSite == "string" ? E.sameSite.toLowerCase() : E.sameSite) {
         case !0:
         case "strict":
            j += "; SameSite=Strict";
            break;
         case "lax":
            j += "; SameSite=Lax";
            break;
         case "none":
            j += "; SameSite=None";
            break;
         default:
            throw new TypeError(`option sameSite is invalid: ${E.sameSite}`)
      }
      return j
   }

   function y(w) {
      if (w.indexOf("%") === -1) return w;
      try {
         return decodeURIComponent(w)
      } catch {
         return w
      }
   }

   function x(w) {
      return l.call(w) === "[object Date]"
   }
   return Ai
}
ST();
var Fp = "popstate";

function TT(n = {}) {
   function r(a, l) {
      let {
         pathname: c,
         search: f,
         hash: h
      } = a.location;
      return Eu("", {
         pathname: c,
         search: f,
         hash: h
      }, l.state && l.state.usr || null, l.state && l.state.key || "default")
   }

   function o(a, l) {
      return typeof l == "string" ? l : Yi(l)
   }
   return bT(r, o, null, n)
}

function je(n, r) {
   if (n === !1 || n === null || typeof n > "u") throw new Error(r)
}

function Kt(n, r) {
   if (!n) {
      typeof console < "u" && console.warn(r);
      try {
         throw new Error(r)
      } catch {}
   }
}

function CT() {
   return Math.random().toString(36).substring(2, 10)
}

function zp(n, r) {
   return {
      usr: n.state,
      key: n.key,
      idx: r
   }
}

function Eu(n, r, o = null, a) {
   return {
      pathname: typeof n == "string" ? n : n.pathname,
      search: "",
      hash: "",
      ...typeof r == "string" ? Br(r) : r,
      state: o,
      key: r && r.key || a || CT()
   }
}

function Yi({
   pathname: n = "/",
   search: r = "",
   hash: o = ""
}) {
   return r && r !== "?" && (n += r.charAt(0) === "?" ? r : "?" + r), o && o !== "#" && (n += o.charAt(0) === "#" ? o : "#" + o), n
}

function Br(n) {
   let r = {};
   if (n) {
      let o = n.indexOf("#");
      o >= 0 && (r.hash = n.substring(o), n = n.substring(0, o));
      let a = n.indexOf("?");
      a >= 0 && (r.search = n.substring(a), n = n.substring(0, a)), n && (r.pathname = n)
   }
   return r
}

function bT(n, r, o, a = {}) {
   let {
      window: l = document.defaultView,
      v5Compat: c = !1
   } = a, f = l.history, h = "POP", p = null, m = y();
   m == null && (m = 0, f.replaceState({
      ...f.state,
      idx: m
   }, ""));

   function y() {
      return (f.state || {
         idx: null
      }).idx
   }

   function x() {
      h = "POP";
      let M = y(),
         j = M == null ? null : M - m;
      m = M, p && p({
         action: h,
         location: N.location,
         delta: j
      })
   }

   function w(M, j) {
      h = "PUSH";
      let V = Eu(N.location, M, j);
      m = y() + 1;
      let _ = zp(V, m),
         W = N.createHref(V);
      try {
         f.pushState(_, "", W)
      } catch ($) {
         if ($ instanceof DOMException && $.name === "DataCloneError") throw $;
         l.location.assign(W)
      }
      c && p && p({
         action: h,
         location: N.location,
         delta: 1
      })
   }

   function C(M, j) {
      h = "REPLACE";
      let V = Eu(N.location, M, j);
      m = y();
      let _ = zp(V, m),
         W = N.createHref(V);
      f.replaceState(_, "", W), c && p && p({
         action: h,
         location: N.location,
         delta: 0
      })
   }

   function E(M) {
      return ET(M)
   }
   let N = {
      get action() {
         return h
      },
      get location() {
         return n(l, f)
      },
      listen(M) {
         if (p) throw new Error("A history only accepts one active listener");
         return l.addEventListener(Fp, x), p = M, () => {
            l.removeEventListener(Fp, x), p = null
         }
      },
      createHref(M) {
         return r(l, M)
      },
      createURL: E,
      encodeLocation(M) {
         let j = E(M);
         return {
            pathname: j.pathname,
            search: j.search,
            hash: j.hash
         }
      },
      push: w,
      replace: C,
      go(M) {
         return f.go(M)
      }
   };
   return N
}

function ET(n, r = !1) {
   let o = "http://localhost";
   typeof window < "u" && (o = window.location.origin !== "null" ? window.location.origin : window.location.href), je(o, "No window.location.(origin|href) available to create URL");
   let a = typeof n == "string" ? n : Yi(n);
   return a = a.replace(/ $/, "%20"), !r && a.startsWith("//") && (a = o + a), new URL(a, o)
}

function _g(n, r, o = "/") {
   return PT(n, r, o, !1)
}

function PT(n, r, o, a) {
   let l = typeof r == "string" ? Br(r) : r,
      c = ln(l.pathname || "/", o);
   if (c == null) return null;
   let f = Ig(n);
   NT(f);
   let h = null;
   for (let p = 0; h == null && p < f.length; ++p) {
      let m = FT(c);
      h = IT(f[p], m, a)
   }
   return h
}

function Ig(n, r = [], o = [], a = "") {
   let l = (c, f, h) => {
      let p = {
         relativePath: h === void 0 ? c.path || "" : h,
         caseSensitive: c.caseSensitive === !0,
         childrenIndex: f,
         route: c
      };
      p.relativePath.startsWith("/") && (je(p.relativePath.startsWith(a), `Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), p.relativePath = p.relativePath.slice(a.length));
      let m = on([a, p.relativePath]),
         y = o.concat(p);
      c.children && c.children.length > 0 && (je(c.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${m}".`), Ig(c.children, r, y, m)), !(c.path == null && !c.index) && r.push({
         path: m,
         score: VT(m, c.index),
         routesMeta: y
      })
   };
   return n.forEach((c, f) => {
      var h;
      if (c.path === "" || !((h = c.path) != null && h.includes("?"))) l(c, f);
      else
         for (let p of Og(c.path)) l(c, f, p)
   }), r
}

function Og(n) {
   let r = n.split("/");
   if (r.length === 0) return [];
   let [o, ...a] = r, l = o.endsWith("?"), c = o.replace(/\?$/, "");
   if (a.length === 0) return l ? [c, ""] : [c];
   let f = Og(a.join("/")),
      h = [];
   return h.push(...f.map(p => p === "" ? c : [c, p].join("/"))), l && h.push(...f), h.map(p => n.startsWith("/") && p === "" ? "/" : p)
}

function NT(n) {
   n.sort((r, o) => r.score !== o.score ? o.score - r.score : _T(r.routesMeta.map(a => a.childrenIndex), o.routesMeta.map(a => a.childrenIndex)))
}
var RT = /^:[\w-]+$/,
   jT = 3,
   AT = 2,
   MT = 1,
   DT = 10,
   LT = -2,
   Bp = n => n === "*";

function VT(n, r) {
   let o = n.split("/"),
      a = o.length;
   return o.some(Bp) && (a += LT), r && (a += AT), o.filter(l => !Bp(l)).reduce((l, c) => l + (RT.test(c) ? jT : c === "" ? MT : DT), a)
}

function _T(n, r) {
   return n.length === r.length && n.slice(0, -1).every((a, l) => a === r[l]) ? n[n.length - 1] - r[r.length - 1] : 0
}

function IT(n, r, o = !1) {
   let {
      routesMeta: a
   } = n, l = {}, c = "/", f = [];
   for (let h = 0; h < a.length; ++h) {
      let p = a[h],
         m = h === a.length - 1,
         y = c === "/" ? r : r.slice(c.length) || "/",
         x = Ms({
            path: p.relativePath,
            caseSensitive: p.caseSensitive,
            end: m
         }, y),
         w = p.route;
      if (!x && m && o && !a[a.length - 1].route.index && (x = Ms({
            path: p.relativePath,
            caseSensitive: p.caseSensitive,
            end: !1
         }, y)), !x) return null;
      Object.assign(l, x.params), f.push({
         params: l,
         pathname: on([c, x.pathname]),
         pathnameBase: $T(on([c, x.pathnameBase])),
         route: w
      }), x.pathnameBase !== "/" && (c = on([c, x.pathnameBase]))
   }
   return f
}

function Ms(n, r) {
   typeof n == "string" && (n = {
      path: n,
      caseSensitive: !1,
      end: !0
   });
   let [o, a] = OT(n.path, n.caseSensitive, n.end), l = r.match(o);
   if (!l) return null;
   let c = l[0],
      f = c.replace(/(.)\/+$/, "$1"),
      h = l.slice(1);
   return {
      params: a.reduce((m, {
         paramName: y,
         isOptional: x
      }, w) => {
         if (y === "*") {
            let E = h[w] || "";
            f = c.slice(0, c.length - E.length).replace(/(.)\/+$/, "$1")
         }
         const C = h[w];
         return x && !C ? m[y] = void 0 : m[y] = (C || "").replace(/%2F/g, "/"), m
      }, {}),
      pathname: c,
      pathnameBase: f,
      pattern: n
   }
}

function OT(n, r = !1, o = !0) {
   Kt(n === "*" || !n.endsWith("*") || n.endsWith("/*"), `Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);
   let a = [],
      l = "^" + n.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (f, h, p) => (a.push({
         paramName: h,
         isOptional: p != null
      }), p ? "/?([^\\/]+)?" : "/([^\\/]+)"));
   return n.endsWith("*") ? (a.push({
      paramName: "*"
   }), l += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : o ? l += "\\/*$" : n !== "" && n !== "/" && (l += "(?:(?=\\/|$))"), [new RegExp(l, r ? void 0 : "i"), a]
}

function FT(n) {
   try {
      return n.split("/").map(r => decodeURIComponent(r).replace(/\//g, "%2F")).join("/")
   } catch (r) {
      return Kt(!1, `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`), n
   }
}

function ln(n, r) {
   if (r === "/") return n;
   if (!n.toLowerCase().startsWith(r.toLowerCase())) return null;
   let o = r.endsWith("/") ? r.length - 1 : r.length,
      a = n.charAt(o);
   return a && a !== "/" ? null : n.slice(o) || "/"
}

function zT(n, r = "/") {
   let {
      pathname: o,
      search: a = "",
      hash: l = ""
   } = typeof n == "string" ? Br(n) : n;
   return {
      pathname: o ? o.startsWith("/") ? o : BT(o, r) : r,
      search: WT(a),
      hash: HT(l)
   }
}

function BT(n, r) {
   let o = r.replace(/\/+$/, "").split("/");
   return n.split("/").forEach(l => {
      l === ".." ? o.length > 1 && o.pop() : l !== "." && o.push(l)
   }), o.length > 1 ? o.join("/") : "/"
}

function ql(n, r, o, a) {
   return `Cannot include a '${n}' character in a manually specified \`to.${r}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}

function UT(n) {
   return n.filter((r, o) => o === 0 || r.route.path && r.route.path.length > 0)
}

function Fg(n) {
   let r = UT(n);
   return r.map((o, a) => a === r.length - 1 ? o.pathname : o.pathnameBase)
}

function zg(n, r, o, a = !1) {
   let l;
   typeof n == "string" ? l = Br(n) : (l = {
      ...n
   }, je(!l.pathname || !l.pathname.includes("?"), ql("?", "pathname", "search", l)), je(!l.pathname || !l.pathname.includes("#"), ql("#", "pathname", "hash", l)), je(!l.search || !l.search.includes("#"), ql("#", "search", "hash", l)));
   let c = n === "" || l.pathname === "",
      f = c ? "/" : l.pathname,
      h;
   if (f == null) h = o;
   else {
      let x = r.length - 1;
      if (!a && f.startsWith("..")) {
         let w = f.split("/");
         for (; w[0] === "..";) w.shift(), x -= 1;
         l.pathname = w.join("/")
      }
      h = x >= 0 ? r[x] : "/"
   }
   let p = zT(l, h),
      m = f && f !== "/" && f.endsWith("/"),
      y = (c || f === ".") && o.endsWith("/");
   return !p.pathname.endsWith("/") && (m || y) && (p.pathname += "/"), p
}
var on = n => n.join("/").replace(/\/\/+/g, "/"),
   $T = n => n.replace(/\/+$/, "").replace(/^\/*/, "/"),
   WT = n => !n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n,
   HT = n => !n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n;

function KT(n) {
   return n != null && typeof n.status == "number" && typeof n.statusText == "string" && typeof n.internal == "boolean" && "data" in n
}
var Bg = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Bg);
var GT = ["GET", ...Bg];
new Set(GT);
var Ur = b.createContext(null);
Ur.displayName = "DataRouter";
var Is = b.createContext(null);
Is.displayName = "DataRouterState";
var Ug = b.createContext({
   isTransitioning: !1
});
Ug.displayName = "ViewTransition";
var YT = b.createContext(new Map);
YT.displayName = "Fetchers";
var XT = b.createContext(null);
XT.displayName = "Await";
var Gt = b.createContext(null);
Gt.displayName = "Navigation";
var Ji = b.createContext(null);
Ji.displayName = "Location";
var un = b.createContext({
   outlet: null,
   matches: [],
   isDataRoute: !1
});
un.displayName = "Route";
var dc = b.createContext(null);
dc.displayName = "RouteError";

function ZT(n, {
   relative: r
} = {}) {
   je(eo(), "useHref() may be used only in the context of a <Router> component.");
   let {
      basename: o,
      navigator: a
   } = b.useContext(Gt), {
      hash: l,
      pathname: c,
      search: f
   } = to(n, {
      relative: r
   }), h = c;
   return o !== "/" && (h = c === "/" ? o : on([o, c])), a.createHref({
      pathname: h,
      search: f,
      hash: l
   })
}

function eo() {
   return b.useContext(Ji) != null
}

function Vn() {
   return je(eo(), "useLocation() may be used only in the context of a <Router> component."), b.useContext(Ji).location
}
var $g = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";

function Wg(n) {
   b.useContext(Gt).static || b.useLayoutEffect(n)
}

function QT() {
   let {
      isDataRoute: n
   } = b.useContext(un);
   return n ? cC() : qT()
}

function qT() {
   je(eo(), "useNavigate() may be used only in the context of a <Router> component.");
   let n = b.useContext(Ur),
      {
         basename: r,
         navigator: o
      } = b.useContext(Gt),
      {
         matches: a
      } = b.useContext(un),
      {
         pathname: l
      } = Vn(),
      c = JSON.stringify(Fg(a)),
      f = b.useRef(!1);
   return Wg(() => {
      f.current = !0
   }), b.useCallback((p, m = {}) => {
      if (Kt(f.current, $g), !f.current) return;
      if (typeof p == "number") {
         o.go(p);
         return
      }
      let y = zg(p, JSON.parse(c), l, m.relative === "path");
      n == null && r !== "/" && (y.pathname = y.pathname === "/" ? r : on([r, y.pathname])), (m.replace ? o.replace : o.push)(y, m.state, m)
   }, [r, o, c, l, n])
}
b.createContext(null);

function to(n, {
   relative: r
} = {}) {
   let {
      matches: o
   } = b.useContext(un), {
      pathname: a
   } = Vn(), l = JSON.stringify(Fg(o));
   return b.useMemo(() => zg(n, JSON.parse(l), a, r === "path"), [n, l, a, r])
}

function JT(n, r) {
   return Hg(n, r)
}

function Hg(n, r, o, a) {
   var j;
   je(eo(), "useRoutes() may be used only in the context of a <Router> component.");
   let {
      navigator: l
   } = b.useContext(Gt), {
      matches: c
   } = b.useContext(un), f = c[c.length - 1], h = f ? f.params : {}, p = f ? f.pathname : "/", m = f ? f.pathnameBase : "/", y = f && f.route; {
      let V = y && y.path || "";
      Kg(p, !y || V.endsWith("*") || V.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${V}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${V}"> to <Route path="${V==="/"?"*":`${V}/*`}">.`)
   }
   let x = Vn(),
      w;
   if (r) {
      let V = typeof r == "string" ? Br(r) : r;
      je(m === "/" || ((j = V.pathname) == null ? void 0 : j.startsWith(m)), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${V.pathname}" was given in the \`location\` prop.`), w = V
   } else w = x;
   let C = w.pathname || "/",
      E = C;
   if (m !== "/") {
      let V = m.replace(/^\//, "").split("/");
      E = "/" + C.replace(/^\//, "").split("/").slice(V.length).join("/")
   }
   let N = _g(n, {
      pathname: E
   });
   Kt(y || N != null, `No routes matched location "${w.pathname}${w.search}${w.hash}" `), Kt(N == null || N[N.length - 1].route.element !== void 0 || N[N.length - 1].route.Component !== void 0 || N[N.length - 1].route.lazy !== void 0, `Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
   let M = iC(N && N.map(V => Object.assign({}, V, {
      params: Object.assign({}, h, V.params),
      pathname: on([m, l.encodeLocation ? l.encodeLocation(V.pathname).pathname : V.pathname]),
      pathnameBase: V.pathnameBase === "/" ? m : on([m, l.encodeLocation ? l.encodeLocation(V.pathnameBase).pathname : V.pathnameBase])
   })), c, o, a);
   return r && M ? b.createElement(Ji.Provider, {
      value: {
         location: {
            pathname: "/",
            search: "",
            hash: "",
            state: null,
            key: "default",
            ...w
         },
         navigationType: "POP"
      }
   }, M) : M
}

function eC() {
   let n = uC(),
      r = KT(n) ? `${n.status} ${n.statusText}` : n instanceof Error ? n.message : JSON.stringify(n),
      o = n instanceof Error ? n.stack : null,
      a = "rgba(200,200,200, 0.5)",
      l = {
         padding: "0.5rem",
         backgroundColor: a
      },
      c = {
         padding: "2px 4px",
         backgroundColor: a
      },
      f = null;
   return console.error("Error handled by React Router default ErrorBoundary:", n), f = b.createElement(b.Fragment, null, b.createElement("p", null, "💿 Hey developer 👋"), b.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", b.createElement("code", {
      style: c
   }, "ErrorBoundary"), " or", " ", b.createElement("code", {
      style: c
   }, "errorElement"), " prop on your route.")), b.createElement(b.Fragment, null, b.createElement("h2", null, "Unexpected Application Error!"), b.createElement("h3", {
      style: {
         fontStyle: "italic"
      }
   }, r), o ? b.createElement("pre", {
      style: l
   }, o) : null, f)
}
var tC = b.createElement(eC, null),
   nC = class extends b.Component {
      constructor(n) {
         super(n), this.state = {
            location: n.location,
            revalidation: n.revalidation,
            error: n.error
         }
      }
      static getDerivedStateFromError(n) {
         return {
            error: n
         }
      }
      static getDerivedStateFromProps(n, r) {
         return r.location !== n.location || r.revalidation !== "idle" && n.revalidation === "idle" ? {
            error: n.error,
            location: n.location,
            revalidation: n.revalidation
         } : {
            error: n.error !== void 0 ? n.error : r.error,
            location: r.location,
            revalidation: n.revalidation || r.revalidation
         }
      }
      componentDidCatch(n, r) {
         console.error("React Router caught the following error during render", n, r)
      }
      render() {
         return this.state.error !== void 0 ? b.createElement(un.Provider, {
            value: this.props.routeContext
         }, b.createElement(dc.Provider, {
            value: this.state.error,
            children: this.props.component
         })) : this.props.children
      }
   };

function rC({
   routeContext: n,
   match: r,
   children: o
}) {
   let a = b.useContext(Ur);
   return a && a.static && a.staticContext && (r.route.errorElement || r.route.ErrorBoundary) && (a.staticContext._deepestRenderedBoundaryId = r.route.id), b.createElement(un.Provider, {
      value: n
   }, o)
}

function iC(n, r = [], o = null, a = null) {
   if (n == null) {
      if (!o) return null;
      if (o.errors) n = o.matches;
      else if (r.length === 0 && !o.initialized && o.matches.length > 0) n = o.matches;
      else return null
   }
   let l = n,
      c = o == null ? void 0 : o.errors;
   if (c != null) {
      let p = l.findIndex(m => m.route.id && (c == null ? void 0 : c[m.route.id]) !== void 0);
      je(p >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`), l = l.slice(0, Math.min(l.length, p + 1))
   }
   let f = !1,
      h = -1;
   if (o)
      for (let p = 0; p < l.length; p++) {
         let m = l[p];
         if ((m.route.HydrateFallback || m.route.hydrateFallbackElement) && (h = p), m.route.id) {
            let {
               loaderData: y,
               errors: x
            } = o, w = m.route.loader && !y.hasOwnProperty(m.route.id) && (!x || x[m.route.id] === void 0);
            if (m.route.lazy || w) {
               f = !0, h >= 0 ? l = l.slice(0, h + 1) : l = [l[0]];
               break
            }
         }
      }
   return l.reduceRight((p, m, y) => {
      let x, w = !1,
         C = null,
         E = null;
      o && (x = c && m.route.id ? c[m.route.id] : void 0, C = m.route.errorElement || tC, f && (h < 0 && y === 0 ? (Kg("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), w = !0, E = null) : h === y && (w = !0, E = m.route.hydrateFallbackElement || null)));
      let N = r.concat(l.slice(0, y + 1)),
         M = () => {
            let j;
            return x ? j = C : w ? j = E : m.route.Component ? j = b.createElement(m.route.Component, null) : m.route.element ? j = m.route.element : j = p, b.createElement(rC, {
               match: m,
               routeContext: {
                  outlet: p,
                  matches: N,
                  isDataRoute: o != null
               },
               children: j
            })
         };
      return o && (m.route.ErrorBoundary || m.route.errorElement || y === 0) ? b.createElement(nC, {
         location: o.location,
         revalidation: o.revalidation,
         component: C,
         error: x,
         children: M(),
         routeContext: {
            outlet: null,
            matches: N,
            isDataRoute: !0
         }
      }) : M()
   }, null)
}

function fc(n) {
   return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function oC(n) {
   let r = b.useContext(Ur);
   return je(r, fc(n)), r
}

function sC(n) {
   let r = b.useContext(Is);
   return je(r, fc(n)), r
}

function aC(n) {
   let r = b.useContext(un);
   return je(r, fc(n)), r
}

function hc(n) {
   let r = aC(n),
      o = r.matches[r.matches.length - 1];
   return je(o.route.id, `${n} can only be used on routes that contain a unique "id"`), o.route.id
}

function lC() {
   return hc("useRouteId")
}

function uC() {
   var a;
   let n = b.useContext(dc),
      r = sC("useRouteError"),
      o = hc("useRouteError");
   return n !== void 0 ? n : (a = r.errors) == null ? void 0 : a[o]
}

function cC() {
   let {
      router: n
   } = oC("useNavigate"), r = hc("useNavigate"), o = b.useRef(!1);
   return Wg(() => {
      o.current = !0
   }), b.useCallback(async (l, c = {}) => {
      Kt(o.current, $g), o.current && (typeof l == "number" ? n.navigate(l) : await n.navigate(l, {
         fromRouteId: r,
         ...c
      }))
   }, [n, r])
}
var Up = {};

function Kg(n, r, o) {
   !r && !Up[n] && (Up[n] = !0, Kt(!1, o))
}
b.memo(dC);

function dC({
   routes: n,
   future: r,
   state: o
}) {
   return Hg(n, void 0, o, r)
}

function Pu(n) {
   je(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")
}

function fC({
   basename: n = "/",
   children: r = null,
   location: o,
   navigationType: a = "POP",
   navigator: l,
   static: c = !1
}) {
   je(!eo(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
   let f = n.replace(/^\/*/, "/"),
      h = b.useMemo(() => ({
         basename: f,
         navigator: l,
         static: c,
         future: {}
      }), [f, l, c]);
   typeof o == "string" && (o = Br(o));
   let {
      pathname: p = "/",
      search: m = "",
      hash: y = "",
      state: x = null,
      key: w = "default"
   } = o, C = b.useMemo(() => {
      let E = ln(p, f);
      return E == null ? null : {
         location: {
            pathname: E,
            search: m,
            hash: y,
            state: x,
            key: w
         },
         navigationType: a
      }
   }, [f, p, m, y, x, w, a]);
   return Kt(C != null, `<Router basename="${f}"> is not able to match the URL "${p}${m}${y}" because it does not start with the basename, so the <Router> won't render anything.`), C == null ? null : b.createElement(Gt.Provider, {
      value: h
   }, b.createElement(Ji.Provider, {
      children: r,
      value: C
   }))
}

function hC({
   children: n,
   location: r
}) {
   return JT(Nu(n), r)
}

function Nu(n, r = []) {
   let o = [];
   return b.Children.forEach(n, (a, l) => {
      if (!b.isValidElement(a)) return;
      let c = [...r, l];
      if (a.type === b.Fragment) {
         o.push.apply(o, Nu(a.props.children, c));
         return
      }
      je(a.type === Pu, `[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), je(!a.props.index || !a.props.children, "An index route cannot have child routes.");
      let f = {
         id: a.props.id || c.join("-"),
         caseSensitive: a.props.caseSensitive,
         element: a.props.element,
         Component: a.props.Component,
         index: a.props.index,
         path: a.props.path,
         loader: a.props.loader,
         action: a.props.action,
         hydrateFallbackElement: a.props.hydrateFallbackElement,
         HydrateFallback: a.props.HydrateFallback,
         errorElement: a.props.errorElement,
         ErrorBoundary: a.props.ErrorBoundary,
         hasErrorBoundary: a.props.hasErrorBoundary === !0 || a.props.ErrorBoundary != null || a.props.errorElement != null,
         shouldRevalidate: a.props.shouldRevalidate,
         handle: a.props.handle,
         lazy: a.props.lazy
      };
      a.props.children && (f.children = Nu(a.props.children, c)), o.push(f)
   }), o
}
var Ts = "get",
   Cs = "application/x-www-form-urlencoded";

function Os(n) {
   return n != null && typeof n.tagName == "string"
}

function pC(n) {
   return Os(n) && n.tagName.toLowerCase() === "button"
}

function mC(n) {
   return Os(n) && n.tagName.toLowerCase() === "form"
}

function gC(n) {
   return Os(n) && n.tagName.toLowerCase() === "input"
}

function yC(n) {
   return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey)
}

function vC(n, r) {
   return n.button === 0 && (!r || r === "_self") && !yC(n)
}
var vs = null;

function xC() {
   if (vs === null) try {
      new FormData(document.createElement("form"), 0), vs = !1
   } catch {
      vs = !0
   }
   return vs
}
var wC = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);

function Jl(n) {
   return n != null && !wC.has(n) ? (Kt(!1, `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Cs}"`), null) : n
}

function kC(n, r) {
   let o, a, l, c, f;
   if (mC(n)) {
      let h = n.getAttribute("action");
      a = h ? ln(h, r) : null, o = n.getAttribute("method") || Ts, l = Jl(n.getAttribute("enctype")) || Cs, c = new FormData(n)
   } else if (pC(n) || gC(n) && (n.type === "submit" || n.type === "image")) {
      let h = n.form;
      if (h == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
      let p = n.getAttribute("formaction") || h.getAttribute("action");
      if (a = p ? ln(p, r) : null, o = n.getAttribute("formmethod") || h.getAttribute("method") || Ts, l = Jl(n.getAttribute("formenctype")) || Jl(h.getAttribute("enctype")) || Cs, c = new FormData(h, n), !xC()) {
         let {
            name: m,
            type: y,
            value: x
         } = n;
         if (y === "image") {
            let w = m ? `${m}.` : "";
            c.append(`${w}x`, "0"), c.append(`${w}y`, "0")
         } else m && c.append(m, x)
      }
   } else {
      if (Os(n)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
      o = Ts, a = null, l = Cs, f = n
   }
   return c && l === "text/plain" && (f = c, c = void 0), {
      action: a,
      method: o.toLowerCase(),
      encType: l,
      formData: c,
      body: f
   }
}

function pc(n, r) {
   if (n === !1 || n === null || typeof n > "u") throw new Error(r)
}
async function SC(n, r) {
   if (n.id in r) return r[n.id];
   try {
      let o = await import(n.module);
      return r[n.id] = o, o
   } catch (o) {
      return console.error(`Error loading route module \`${n.module}\`, reloading page...`), console.error(o), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {})
   }
}

function TC(n) {
   return n == null ? !1 : n.href == null ? n.rel === "preload" && typeof n.imageSrcSet == "string" && typeof n.imageSizes == "string" : typeof n.rel == "string" && typeof n.href == "string"
}
async function CC(n, r, o) {
   let a = await Promise.all(n.map(async l => {
      let c = r.routes[l.route.id];
      if (c) {
         let f = await SC(c, o);
         return f.links ? f.links() : []
      }
      return []
   }));
   return NC(a.flat(1).filter(TC).filter(l => l.rel === "stylesheet" || l.rel === "preload").map(l => l.rel === "stylesheet" ? {
      ...l,
      rel: "prefetch",
      as: "style"
   } : {
      ...l,
      rel: "prefetch"
   }))
}

function $p(n, r, o, a, l, c) {
   let f = (p, m) => o[m] ? p.route.id !== o[m].route.id : !0,
      h = (p, m) => {
         var y;
         return o[m].pathname !== p.pathname || ((y = o[m].route.path) == null ? void 0 : y.endsWith("*")) && o[m].params["*"] !== p.params["*"]
      };
   return c === "assets" ? r.filter((p, m) => f(p, m) || h(p, m)) : c === "data" ? r.filter((p, m) => {
      var x;
      let y = a.routes[p.route.id];
      if (!y || !y.hasLoader) return !1;
      if (f(p, m) || h(p, m)) return !0;
      if (p.route.shouldRevalidate) {
         let w = p.route.shouldRevalidate({
            currentUrl: new URL(l.pathname + l.search + l.hash, window.origin),
            currentParams: ((x = o[0]) == null ? void 0 : x.params) || {},
            nextUrl: new URL(n, window.origin),
            nextParams: p.params,
            defaultShouldRevalidate: !0
         });
         if (typeof w == "boolean") return w
      }
      return !0
   }) : []
}

function bC(n, r, {
   includeHydrateFallback: o
} = {}) {
   return EC(n.map(a => {
      let l = r.routes[a.route.id];
      if (!l) return [];
      let c = [l.module];
      return l.clientActionModule && (c = c.concat(l.clientActionModule)), l.clientLoaderModule && (c = c.concat(l.clientLoaderModule)), o && l.hydrateFallbackModule && (c = c.concat(l.hydrateFallbackModule)), l.imports && (c = c.concat(l.imports)), c
   }).flat(1))
}

function EC(n) {
   return [...new Set(n)]
}

function PC(n) {
   let r = {},
      o = Object.keys(n).sort();
   for (let a of o) r[a] = n[a];
   return r
}

function NC(n, r) {
   let o = new Set;
   return new Set(r), n.reduce((a, l) => {
      let c = JSON.stringify(PC(l));
      return o.has(c) || (o.add(c), a.push({
         key: c,
         link: l
      })), a
   }, [])
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var RC = new Set([100, 101, 204, 205]);

function jC(n, r) {
   let o = typeof n == "string" ? new URL(n, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : n;
   return o.pathname === "/" ? o.pathname = "_root.data" : r && ln(o.pathname, r) === "/" ? o.pathname = `${r.replace(/\/$/,"")}/_root.data` : o.pathname = `${o.pathname.replace(/\/$/,"")}.data`, o
}

function Gg() {
   let n = b.useContext(Ur);
   return pc(n, "You must render this element inside a <DataRouterContext.Provider> element"), n
}

function AC() {
   let n = b.useContext(Is);
   return pc(n, "You must render this element inside a <DataRouterStateContext.Provider> element"), n
}
var mc = b.createContext(void 0);
mc.displayName = "FrameworkContext";

function Yg() {
   let n = b.useContext(mc);
   return pc(n, "You must render this element inside a <HydratedRouter> element"), n
}

function MC(n, r) {
   let o = b.useContext(mc),
      [a, l] = b.useState(!1),
      [c, f] = b.useState(!1),
      {
         onFocus: h,
         onBlur: p,
         onMouseEnter: m,
         onMouseLeave: y,
         onTouchStart: x
      } = r,
      w = b.useRef(null);
   b.useEffect(() => {
      if (n === "render" && f(!0), n === "viewport") {
         let N = j => {
               j.forEach(V => {
                  f(V.isIntersecting)
               })
            },
            M = new IntersectionObserver(N, {
               threshold: .5
            });
         return w.current && M.observe(w.current), () => {
            M.disconnect()
         }
      }
   }, [n]), b.useEffect(() => {
      if (a) {
         let N = setTimeout(() => {
            f(!0)
         }, 100);
         return () => {
            clearTimeout(N)
         }
      }
   }, [a]);
   let C = () => {
         l(!0)
      },
      E = () => {
         l(!1), f(!1)
      };
   return o ? n !== "intent" ? [c, w, {}] : [c, w, {
      onFocus: Mi(h, C),
      onBlur: Mi(p, E),
      onMouseEnter: Mi(m, C),
      onMouseLeave: Mi(y, E),
      onTouchStart: Mi(x, C)
   }] : [!1, w, {}]
}

function Mi(n, r) {
   return o => {
      n && n(o), o.defaultPrevented || r(o)
   }
}

function DC({
   page: n,
   ...r
}) {
   let {
      router: o
   } = Gg(), a = b.useMemo(() => _g(o.routes, n, o.basename), [o.routes, n, o.basename]);
   return a ? b.createElement(VC, {
      page: n,
      matches: a,
      ...r
   }) : null
}

function LC(n) {
   let {
      manifest: r,
      routeModules: o
   } = Yg(), [a, l] = b.useState([]);
   return b.useEffect(() => {
      let c = !1;
      return CC(n, r, o).then(f => {
         c || l(f)
      }), () => {
         c = !0
      }
   }, [n, r, o]), a
}

function VC({
   page: n,
   matches: r,
   ...o
}) {
   let a = Vn(),
      {
         manifest: l,
         routeModules: c
      } = Yg(),
      {
         basename: f
      } = Gg(),
      {
         loaderData: h,
         matches: p
      } = AC(),
      m = b.useMemo(() => $p(n, r, p, l, a, "data"), [n, r, p, l, a]),
      y = b.useMemo(() => $p(n, r, p, l, a, "assets"), [n, r, p, l, a]),
      x = b.useMemo(() => {
         if (n === a.pathname + a.search + a.hash) return [];
         let E = new Set,
            N = !1;
         if (r.forEach(j => {
               var _;
               let V = l.routes[j.route.id];
               !V || !V.hasLoader || (!m.some(W => W.route.id === j.route.id) && j.route.id in h && ((_ = c[j.route.id]) != null && _.shouldRevalidate) || V.hasClientLoader ? N = !0 : E.add(j.route.id))
            }), E.size === 0) return [];
         let M = jC(n, f);
         return N && E.size > 0 && M.searchParams.set("_routes", r.filter(j => E.has(j.route.id)).map(j => j.route.id).join(",")), [M.pathname + M.search]
      }, [f, h, a, l, m, r, n, c]),
      w = b.useMemo(() => bC(y, l), [y, l]),
      C = LC(y);
   return b.createElement(b.Fragment, null, x.map(E => b.createElement("link", {
      key: E,
      rel: "prefetch",
      as: "fetch",
      href: E,
      ...o
   })), w.map(E => b.createElement("link", {
      key: E,
      rel: "modulepreload",
      href: E,
      ...o
   })), C.map(({
      key: E,
      link: N
   }) => b.createElement("link", {
      key: E,
      ...N
   })))
}

function _C(...n) {
   return r => {
      n.forEach(o => {
         typeof o == "function" ? o(r) : o != null && (o.current = r)
      })
   }
}
var Xg = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
   Xg && (window.__reactRouterVersion = "7.6.3")
} catch {}

function IC({
   basename: n,
   children: r,
   window: o
}) {
   let a = b.useRef();
   a.current == null && (a.current = TT({
      window: o,
      v5Compat: !0
   }));
   let l = a.current,
      [c, f] = b.useState({
         action: l.action,
         location: l.location
      }),
      h = b.useCallback(p => {
         b.startTransition(() => f(p))
      }, [f]);
   return b.useLayoutEffect(() => l.listen(h), [l, h]), b.createElement(fC, {
      basename: n,
      children: r,
      location: c.location,
      navigationType: c.action,
      navigator: l
   })
}
var Zg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
   Qg = b.forwardRef(function ({
      onClick: r,
      discover: o = "render",
      prefetch: a = "none",
      relative: l,
      reloadDocument: c,
      replace: f,
      state: h,
      target: p,
      to: m,
      preventScrollReset: y,
      viewTransition: x,
      ...w
   }, C) {
      let {
         basename: E
      } = b.useContext(Gt), N = typeof m == "string" && Zg.test(m), M, j = !1;
      if (typeof m == "string" && N && (M = m, Xg)) try {
         let ae = new URL(window.location.href),
            me = m.startsWith("//") ? new URL(ae.protocol + m) : new URL(m),
            _e = ln(me.pathname, E);
         me.origin === ae.origin && _e != null ? m = _e + me.search + me.hash : j = !0
      } catch {
         Kt(!1, `<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
      }
      let V = ZT(m, {
            relative: l
         }),
         [_, W, $] = MC(a, w),
         J = BC(m, {
            replace: f,
            state: h,
            target: p,
            preventScrollReset: y,
            relative: l,
            viewTransition: x
         });

      function oe(ae) {
         r && r(ae), ae.defaultPrevented || J(ae)
      }
      let z = b.createElement("a", {
         ...w,
         ...$,
         href: M || V,
         onClick: j || c ? r : oe,
         ref: _C(C, W),
         target: p,
         "data-discover": !N && o === "render" ? "true" : void 0
      });
      return _ && !N ? b.createElement(b.Fragment, null, z, b.createElement(DC, {
         page: V
      })) : z
   });
Qg.displayName = "Link";
var OC = b.forwardRef(function ({
   "aria-current": r = "page",
   caseSensitive: o = !1,
   className: a = "",
   end: l = !1,
   style: c,
   to: f,
   viewTransition: h,
   children: p,
   ...m
}, y) {
   let x = to(f, {
         relative: m.relative
      }),
      w = Vn(),
      C = b.useContext(Is),
      {
         navigator: E,
         basename: N
      } = b.useContext(Gt),
      M = C != null && KC(x) && h === !0,
      j = E.encodeLocation ? E.encodeLocation(x).pathname : x.pathname,
      V = w.pathname,
      _ = C && C.navigation && C.navigation.location ? C.navigation.location.pathname : null;
   o || (V = V.toLowerCase(), _ = _ ? _.toLowerCase() : null, j = j.toLowerCase()), _ && N && (_ = ln(_, N) || _);
   const W = j !== "/" && j.endsWith("/") ? j.length - 1 : j.length;
   let $ = V === j || !l && V.startsWith(j) && V.charAt(W) === "/",
      J = _ != null && (_ === j || !l && _.startsWith(j) && _.charAt(j.length) === "/"),
      oe = {
         isActive: $,
         isPending: J,
         isTransitioning: M
      },
      z = $ ? r : void 0,
      ae;
   typeof a == "function" ? ae = a(oe) : ae = [a, $ ? "active" : null, J ? "pending" : null, M ? "transitioning" : null].filter(Boolean).join(" ");
   let me = typeof c == "function" ? c(oe) : c;
   return b.createElement(Qg, {
      ...m,
      "aria-current": z,
      className: ae,
      ref: y,
      style: me,
      to: f,
      viewTransition: h
   }, typeof p == "function" ? p(oe) : p)
});
OC.displayName = "NavLink";
var FC = b.forwardRef(({
   discover: n = "render",
   fetcherKey: r,
   navigate: o,
   reloadDocument: a,
   replace: l,
   state: c,
   method: f = Ts,
   action: h,
   onSubmit: p,
   relative: m,
   preventScrollReset: y,
   viewTransition: x,
   ...w
}, C) => {
   let E = WC(),
      N = HC(h, {
         relative: m
      }),
      M = f.toLowerCase() === "get" ? "get" : "post",
      j = typeof h == "string" && Zg.test(h),
      V = _ => {
         if (p && p(_), _.defaultPrevented) return;
         _.preventDefault();
         let W = _.nativeEvent.submitter,
            $ = (W == null ? void 0 : W.getAttribute("formmethod")) || f;
         E(W || _.currentTarget, {
            fetcherKey: r,
            method: $,
            navigate: o,
            replace: l,
            state: c,
            relative: m,
            preventScrollReset: y,
            viewTransition: x
         })
      };
   return b.createElement("form", {
      ref: C,
      method: M,
      action: N,
      onSubmit: a ? p : V,
      ...w,
      "data-discover": !j && n === "render" ? "true" : void 0
   })
});
FC.displayName = "Form";

function zC(n) {
   return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function qg(n) {
   let r = b.useContext(Ur);
   return je(r, zC(n)), r
}

function BC(n, {
   target: r,
   replace: o,
   state: a,
   preventScrollReset: l,
   relative: c,
   viewTransition: f
} = {}) {
   let h = QT(),
      p = Vn(),
      m = to(n, {
         relative: c
      });
   return b.useCallback(y => {
      if (vC(y, r)) {
         y.preventDefault();
         let x = o !== void 0 ? o : Yi(p) === Yi(m);
         h(n, {
            replace: x,
            state: a,
            preventScrollReset: l,
            relative: c,
            viewTransition: f
         })
      }
   }, [p, h, m, o, a, r, n, l, c, f])
}
var UC = 0,
   $C = () => `__${String(++UC)}__`;

function WC() {
   let {
      router: n
   } = qg("useSubmit"), {
      basename: r
   } = b.useContext(Gt), o = lC();
   return b.useCallback(async (a, l = {}) => {
      let {
         action: c,
         method: f,
         encType: h,
         formData: p,
         body: m
      } = kC(a, r);
      if (l.navigate === !1) {
         let y = l.fetcherKey || $C();
         await n.fetch(y, o, l.action || c, {
            preventScrollReset: l.preventScrollReset,
            formData: p,
            body: m,
            formMethod: l.method || f,
            formEncType: l.encType || h,
            flushSync: l.flushSync
         })
      } else await n.navigate(l.action || c, {
         preventScrollReset: l.preventScrollReset,
         formData: p,
         body: m,
         formMethod: l.method || f,
         formEncType: l.encType || h,
         replace: l.replace,
         state: l.state,
         fromRouteId: o,
         flushSync: l.flushSync,
         viewTransition: l.viewTransition
      })
   }, [n, r, o])
}

function HC(n, {
   relative: r
} = {}) {
   let {
      basename: o
   } = b.useContext(Gt), a = b.useContext(un);
   je(a, "useFormAction must be used inside a RouteContext");
   let [l] = a.matches.slice(-1), c = {
      ...to(n || ".", {
         relative: r
      })
   }, f = Vn();
   if (n == null) {
      c.search = f.search;
      let h = new URLSearchParams(c.search),
         p = h.getAll("index");
      if (p.some(y => y === "")) {
         h.delete("index"), p.filter(x => x).forEach(x => h.append("index", x));
         let y = h.toString();
         c.search = y ? `?${y}` : ""
      }
   }
   return (!n || n === ".") && l.route.index && (c.search = c.search ? c.search.replace(/^\?/, "?index&") : "?index"), o !== "/" && (c.pathname = c.pathname === "/" ? o : on([o, c.pathname])), Yi(c)
}

function KC(n, r = {}) {
   let o = b.useContext(Ug);
   je(o != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
   let {
      basename: a
   } = qg("useViewTransitionState"), l = to(n, {
      relative: r.relative
   });
   if (!o.isTransitioning) return !1;
   let c = ln(o.currentLocation.pathname, a) || o.currentLocation.pathname,
      f = ln(o.nextLocation.pathname, a) || o.nextLocation.pathname;
   return Ms(l.pathname, f) != null || Ms(l.pathname, c) != null
} [...RC];
const Wp = {
   Portfolio: bu
};

function GC(n) {
   n.endsWith("/") && (n = n.slice(0, -1));
   let r = n.split("/").pop();
   return r.includes("?") && (r = r.split("?")[0]), Object.keys(Wp).find(a => a.toLowerCase() === r.toLowerCase()) || Object.keys(Wp)[0]
}

function YC() {
   const n = Vn(),
      r = GC(n.pathname);
   return v.jsx(fv, {
      currentPageName: r,
      children: v.jsxs(hC, {
         children: [v.jsx(Pu, {
            path: "/",
            element: v.jsx(bu, {})
         }), v.jsx(Pu, {
            path: "/Portfolio",
            element: v.jsx(bu, {})
         })]
      })
   })
}

function XC() {
   return v.jsx(IC, {
      children: v.jsx(YC, {})
   })
}
const ZC = 20,
   QC = 1e6,
   rn = {
      ADD_TOAST: "ADD_TOAST",
      UPDATE_TOAST: "UPDATE_TOAST",
      DISMISS_TOAST: "DISMISS_TOAST",
      REMOVE_TOAST: "REMOVE_TOAST"
   };
let eu = 0;

function qC() {
   return eu = (eu + 1) % Number.MAX_VALUE, eu.toString()
}
const tu = new Map,
   Hp = n => {
      if (tu.has(n)) return;
      const r = setTimeout(() => {
         tu.delete(n), zi({
            type: rn.REMOVE_TOAST,
            toastId: n
         })
      }, QC);
      tu.set(n, r)
   },
   JC = (n, r) => {
      switch (r.type) {
         case rn.ADD_TOAST:
            return {
               ...n, toasts: [r.toast, ...n.toasts].slice(0, ZC)
            };
         case rn.UPDATE_TOAST:
            return {
               ...n, toasts: n.toasts.map(o => o.id === r.toast.id ? {
                  ...o,
                  ...r.toast
               } : o)
            };
         case rn.DISMISS_TOAST: {
            const {
               toastId: o
            } = r;
            return o ? Hp(o) : n.toasts.forEach(a => {
               Hp(a.id)
            }), {
               ...n,
               toasts: n.toasts.map(a => a.id === o || o === void 0 ? {
                  ...a,
                  open: !1
               } : a)
            }
         }
         case rn.REMOVE_TOAST:
            return r.toastId === void 0 ? {
               ...n,
               toasts: []
            } : {
               ...n,
               toasts: n.toasts.filter(o => o.id !== r.toastId)
            }
      }
   },
   bs = [];
let Es = {
   toasts: []
};

function zi(n) {
   Es = JC(Es, n), bs.forEach(r => {
      r(Es)
   })
}

function eb({
   ...n
}) {
   const r = qC(),
      o = l => zi({
         type: rn.UPDATE_TOAST,
         toast: {
            ...l,
            id: r
         }
      }),
      a = () => zi({
         type: rn.DISMISS_TOAST,
         toastId: r
      });
   return zi({
      type: rn.ADD_TOAST,
      toast: {
         ...n,
         id: r,
         open: !0,
         onOpenChange: l => {
            l || a()
         }
      }
   }), {
      id: r,
      dismiss: a,
      update: o
   }
}

function tb() {
   const [n, r] = b.useState(Es);
   return b.useEffect(() => (bs.push(r), () => {
      const o = bs.indexOf(r);
      o > -1 && bs.splice(o, 1)
   }), [n]), {
      ...n,
      toast: eb,
      dismiss: o => zi({
         type: rn.DISMISS_TOAST,
         toastId: o
      })
   }
}
const Jg = b.forwardRef(({
   ...n
}, r) => v.jsx("div", {
   ref: r,
   className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
   ...n
}));
Jg.displayName = "ToastProvider";
const ey = b.forwardRef(({
   ...n
}, r) => v.jsx("div", {
   ref: r,
   className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
   ...n
}));
ey.displayName = "ToastViewport";
const nb = lc("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
      variants: {
         variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
         }
      },
      defaultVariants: {
         variant: "default"
      }
   }),
   ty = b.forwardRef(({
      className: n,
      variant: r,
      ...o
   }, a) => v.jsx("div", {
      ref: a,
      className: xt(nb({
         variant: r
      }), n),
      ...o
   }));
ty.displayName = "Toast";
const rb = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", n),
   ...r
}));
rb.displayName = "ToastAction";
const ny = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("button", {
   ref: o,
   className: xt("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", n),
   "toast-close": "",
   ...r,
   children: v.jsx(vS, {
      className: "h-4 w-4"
   })
}));
ny.displayName = "ToastClose";
const ry = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("text-sm font-semibold", n),
   ...r
}));
ry.displayName = "ToastTitle";
const iy = b.forwardRef(({
   className: n,
   ...r
}, o) => v.jsx("div", {
   ref: o,
   className: xt("text-sm opacity-90", n),
   ...r
}));
iy.displayName = "ToastDescription";

function ib() {
   const {
      toasts: n
   } = tb();
   return v.jsxs(Jg, {
      children: [n.map(function ({
         id: r,
         title: o,
         description: a,
         action: l,
         ...c
      }) {
         return v.jsxs(ty, {
            ...c,
            children: [v.jsxs("div", {
               className: "grid gap-1",
               children: [o && v.jsx(ry, {
                  children: o
               }), a && v.jsx(iy, {
                  children: a
               })]
            }), l, v.jsx(ny, {})]
         }, r)
      }), v.jsx(ey, {})]
   })
}

function ob() {
   return v.jsxs(v.Fragment, {
      children: [v.jsx(XC, {}), v.jsx(ib, {})]
   })
}
dv.createRoot(document.getElementById("root")).render(v.jsx(ob, {}));