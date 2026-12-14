var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t), (e = null)),
    t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            }));
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  );
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var l = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.for(`react.view_transition`),
      m = Symbol.iterator;
    function h(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (m && e[m]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var g = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      _ = Object.assign,
      v = {};
    function y(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    ((y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function b() {}
    b.prototype = y.prototype;
    function x(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    var ee = (x.prototype = new b());
    ((ee.constructor = x), _(ee, y.prototype), (ee.isPureReactComponent = !0));
    var te = Array.isArray;
    function ne() {}
    var S = { H: null, A: null, T: null, S: null },
      re = Object.prototype.hasOwnProperty;
    function C(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function ie(e, t) {
      return C(e.type, t, e.props);
    }
    function ae(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function oe(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var se = /\/+/g;
    function ce(e, t) {
      return typeof e == `object` && e && e.key != null
        ? oe(`` + e.key)
        : t.toString(36);
    }
    function le(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(ne, ne)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function ue(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), ue(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + ce(e, 0) : a),
          te(o)
            ? ((i = ``),
              c != null && (i = c.replace(se, `$&/`) + `/`),
              ue(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (ae(o) &&
                (o = ie(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(se, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (te(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + ce(a, u)), (c += ue(a, r, i, s, o)));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done; )
          ((a = a.value), (s = l + ce(a, u++)), (c += ue(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return ue(le(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function de(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        ue(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function fe(e) {
      if (e._status === -1) {
        var t = e._result,
          n = t();
        (n.then(
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = t),
              n.status === void 0 && ((n.status = `fulfilled`), (n.value = t)));
          },
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = t),
              n.status === void 0 && ((n.status = `rejected`), (n.reason = t)));
          },
        ),
          e._status === -1 && ((e._status = 0), (e._result = n)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var pe =
      typeof reportError == `function`
        ? reportError
        : function (e) {
            if (
              typeof window == `object` &&
              typeof window.ErrorEvent == `function`
            ) {
              var t = new window.ErrorEvent(`error`, {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == `object` && e && typeof e.message == `string`
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == `object` &&
              typeof process.emit == `function`
            ) {
              process.emit(`uncaughtException`, e);
              return;
            }
            console.error(e);
          };
    function me(e) {
      var t = S.T,
        n = {};
      ((n.types = t === null ? null : t.types), (S.T = n));
      try {
        var r = e(),
          i = S.S;
        (i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(ne, pe));
      } catch (e) {
        pe(e);
      } finally {
        (t !== null && n.types !== null && (t.types = n.types), (S.T = t));
      }
    }
    function he(e) {
      var t = S.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else me(he.bind(null, e));
    }
    var ge = {
      map: de,
      forEach: function (e, t, n) {
        de(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          de(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          de(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!ae(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`,
          );
        return e;
      },
    };
    ((e.Activity = f),
      (e.Children = ge),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return S.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = he),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = _({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !re.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return C(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            re.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return C(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = ae),
      (e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: { _status: -1, _result: e },
          _init: fe,
        };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = me),
      (e.unstable_useCacheRefresh = function () {
        return S.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return S.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return S.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return S.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return S.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return S.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return S.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return S.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return S.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return S.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return S.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return S.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return S.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return S.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return S.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return S.H.useRef(e);
      }),
      (e.useState = function (e) {
        return S.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return S.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return S.H.useTransition();
      }),
      (e.version = `19.3.0`));
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) ((m = !0), ee || ((ee = !0), ie()));
        else {
          var t = n(l);
          t !== null && se(x, t.startTime - e);
        }
      }
    }
    var ee = !1,
      te = -1,
      ne = 5,
      S = -1;
    function re() {
      return g ? !0 : !(e.unstable_now() - S < ne);
    }
    function C() {
      if (((g = !1), ee)) {
        var t = e.unstable_now();
        S = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(te), (te = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && re());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && se(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? ie() : (ee = !1);
        }
      }
    }
    var ie;
    if (typeof y == `function`)
      ie = function () {
        y(C);
      };
    else if (typeof MessageChannel < `u`) {
      var ae = new MessageChannel(),
        oe = ae.port2;
      ((ae.port1.onmessage = C),
        (ie = function () {
          oe.postMessage(null);
        }));
    } else
      ie = function () {
        _(C, 0);
      };
    function se(t, n) {
      te = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (ne = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(te), (te = -1)) : (h = !0), se(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), ee || ((ee = !0), ie()))),
          r
        );
      }),
      (e.unstable_shouldYield = re),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  f = o((e, t) => {
    t.exports = d();
  }),
  p = o((e) => {
    var t = u();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var i = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      a = Symbol.for(`react.portal`),
      o = Symbol.for(`react.recoverable`),
      s = Symbol.for(`react.optimistic_key`);
    function c(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: a,
        key: r == null ? null : r === s ? s : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
      (e.browser = function (e) {
        return { $$typeof: o, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var r =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(n(299));
        return c(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = l.T,
          n = i.p;
        try {
          if (((l.T = null), (i.p = 2), e)) return e();
        } finally {
          ((l.T = t), (i.p = n), i.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          i.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && i.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            a = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? i.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                {
                  crossOrigin: r,
                  integrity: a,
                  fetchPriority: o,
                },
              )
            : n === `script` &&
              i.d.X(e, {
                crossOrigin: r,
                integrity: a,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              i.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? i.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          i.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            i.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else i.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        i.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return l.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return l.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.0`));
  }),
  m = o((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = p()));
  }),
  h = o((e) => {
    var t = f(),
      n = u(),
      r = m();
    function i(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function a(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function o(e) {
      for (var t = e, n = t; n && !n.alternate; )
        ((t = n), t.flags & 4098 && (e = t.return), (n = t.return));
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function s(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function c(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = o(e)), t === null)) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (((r = a.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s; ) {
            if (s === n) return (l(a), e);
            if (s === r) return (l(a), t);
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) ((n = a), (r = s));
        else {
          for (var c = !1, u = a.child; u; ) {
            if (u === n) {
              ((c = !0), (n = a), (r = s));
              break;
            }
            if (u === r) {
              ((c = !0), (r = a), (n = s));
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u; ) {
              if (u === n) {
                ((c = !0), (n = s), (r = a));
                break;
              }
              if (u === r) {
                ((c = !0), (r = s), (n = a));
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = p(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function h(e, t, n, r, i, a) {
      for (; e !== null; ) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            h(e.child, t, n, r, i, a))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function g(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function _(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
      )
        e = e.return;
      return t;
    }
    function v(e) {
      var t = [null, null],
        n = g(e);
      return (n === null || y(t, e, n.child, { foundSelf: !1 }), t);
    }
    function y(e, t, n, r) {
      for (; n !== null; ) {
        if (n === t) r.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (r.foundSelf) return ((e[1] = n), !0);
          e[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          y(e, t, n.child, r)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function b(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(i(559));
      }
    }
    var x = null,
      ee = null;
    function te(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function ne(e, t, n) {
      return e === n ? ((ee = e), !1) : e === t && (ee !== null && (x = e), !0);
    }
    function S(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function re(e, t, n) {
      for (var r = 0, i = e; i; i = n(i)) r++;
      i = 0;
      for (var a = t; a; a = n(a)) i++;
      for (; 0 < r - i; ) ((e = n(e)), r--);
      for (; 0 < i - r; ) ((t = n(t)), i--);
      for (; r--; ) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        ((e = n(e)), (t = n(t)));
      }
      return null;
    }
    var C = Object.assign,
      ie = Symbol.for(`react.element`),
      ae = Symbol.for(`react.transitional.element`),
      oe = Symbol.for(`react.portal`),
      se = Symbol.for(`react.fragment`),
      ce = Symbol.for(`react.strict_mode`),
      le = Symbol.for(`react.profiler`),
      ue = Symbol.for(`react.consumer`),
      de = Symbol.for(`react.context`),
      fe = Symbol.for(`react.forward_ref`),
      pe = Symbol.for(`react.suspense`),
      me = Symbol.for(`react.suspense_list`),
      he = Symbol.for(`react.memo`),
      ge = Symbol.for(`react.lazy`),
      _e = Symbol.for(`react.activity`),
      ve = Symbol.for(`react.legacy_hidden`),
      ye = Symbol.for(`react.memo_cache_sentinel`),
      be = Symbol.for(`react.view_transition`),
      xe = Symbol.for(`react.recoverable`),
      Se = Symbol.iterator;
    function Ce(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (Se && e[Se]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var we = Symbol.for(`react.client.reference`);
    function Te(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === we ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case se:
          return `Fragment`;
        case le:
          return `Profiler`;
        case ce:
          return `StrictMode`;
        case pe:
          return `Suspense`;
        case me:
          return `SuspenseList`;
        case _e:
          return `Activity`;
        case be:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case oe:
            return `Portal`;
          case de:
            return e.displayName || `Context`;
          case ue:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case fe:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case he:
            return (
              (t = e.displayName || null),
              t === null ? Te(e.type) || `Memo` : t
            );
          case ge:
            ((t = e._payload), (e = e._init));
            try {
              return Te(e(t));
            } catch {}
        }
      return null;
    }
    var Ee = Array.isArray,
      w = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      T = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      De = { pending: !1, data: null, method: null, action: null },
      Oe = [],
      ke = -1;
    function Ae(e) {
      return { current: e };
    }
    function E(e) {
      0 > ke || ((e.current = Oe[ke]), (Oe[ke] = null), ke--);
    }
    function D(e, t) {
      (ke++, (Oe[ke] = e.current), (e.current = t));
    }
    var je = Ae(null),
      Me = Ae(null),
      Ne = Ae(null),
      Pe = Ae(null);
    function Fe(e, t) {
      switch ((D(Ne, t), D(Me, e), D(je, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = up(t)), (e = dp(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (E(je), D(je, e));
    }
    function Ie() {
      (E(je), E(Me), E(Ne));
    }
    function Le(e) {
      var t = e.memoizedState;
      (t !== null && ((sh._currentValue = t.memoizedState), D(Pe, e)),
        (t = je.current));
      var n = dp(t, e.type);
      t !== n && (D(Me, e), D(je, n));
    }
    function Re(e) {
      (Me.current === e && (E(je), E(Me)),
        Pe.current === e && (E(Pe), (sh._currentValue = De)));
    }
    var ze, Be;
    function Ve(e) {
      if (ze === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((ze = (t && t[1]) || ``),
            (Be =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        ze +
        e +
        Be
      );
    }
    var He = !1;
    function Ue(e, t) {
      if (!e || He) return ``;
      He = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  n = !1;
                  try {
                    var i = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      `props`,
                    );
                    (Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (n = !0),
                      new e());
                  } finally {
                    n &&
                      (i === void 0
                        ? delete e.prototype.props
                        : Object.defineProperty(e.prototype, "props", i));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (
            ;
            i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);
          )
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((He = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Ve(n) : ``;
    }
    function We(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ve(e.type);
        case 16:
          return Ve(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Ve(`Suspense Fallback`)
            : Ve(`Suspense`);
        case 19:
          return Ve(`SuspenseList`);
        case 0:
        case 15:
          return Ue(e.type, !1);
        case 11:
          return Ue(e.type.render, !1);
        case 1:
          return Ue(e.type, !0);
        case 31:
          return Ve(`Activity`);
        case 30:
          return Ve(`ViewTransition`);
        default:
          return ``;
      }
    }
    function Ge(e) {
      try {
        var t = ``,
          n = null;
        do ((t += We(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Ke = Object.prototype.hasOwnProperty,
      qe = t.unstable_scheduleCallback,
      Je = t.unstable_cancelCallback,
      Ye = t.unstable_shouldYield,
      Xe = t.unstable_requestPaint,
      Ze = t.unstable_now,
      Qe = t.unstable_getCurrentPriorityLevel,
      $e = t.unstable_ImmediatePriority,
      et = t.unstable_UserBlockingPriority,
      O = t.unstable_NormalPriority,
      tt = t.unstable_LowPriority,
      k = t.unstable_IdlePriority,
      nt = t.log,
      rt = t.unstable_setDisableYieldValue,
      it = null,
      at = null;
    function ot(e) {
      if (
        (typeof nt == `function` && rt(e),
        at && typeof at.setStrictMode == `function`)
      )
        try {
          at.setStrictMode(it, e);
        } catch {}
    }
    var st = Math.clz32 ? Math.clz32 : ut,
      ct = Math.log,
      lt = Math.LN2;
    function ut(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((ct(e) / lt) | 0)) | 0);
    }
    var dt = 256,
      ft = 262144,
      pt = 4194304;
    function mt(e) {
      var t = e & 42;
      if (t !== 0) return t;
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
          return 64;
        case 128:
          return 128;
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
          return e & -e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function ht(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = mt(n)))
                : (i = mt(o))
              : (i = mt(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = mt(n)))
                  : (i = mt(o)))
              : (i = mt(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function gt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function _t(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n; ) {
          var r = 31 - st(n),
            i = 1 << r;
          ((t |= e[r]), (n &= ~i));
        }
      return t;
    }
    function vt(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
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
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function yt() {
      var e = pt;
      return ((pt <<= 1), !(pt & 62914560) && (pt = 4194304), e);
    }
    function bt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function xt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function St(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - st(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && Ct(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function Ct(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - st(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function wt(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - st(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function Tt(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : Et(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function Et(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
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
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Dt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function Ot() {
      var e = T.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function kt(e, t) {
      var n = T.p;
      try {
        return ((T.p = e), t());
      } finally {
        T.p = n;
      }
    }
    var At = Math.random().toString(36).slice(2),
      jt = `__reactFiber$` + At,
      Mt = `__reactProps$` + At,
      Nt = `__reactContainer$` + At,
      Pt = `__reactEvents$` + At,
      Ft = `__reactListeners$` + At,
      It = `__reactHandles$` + At,
      Lt = `__reactResources$` + At,
      Rt = `__reactMarker$` + At,
      zt = `__reactLoad$` + At;
    function Bt(e) {
      (delete e[jt], delete e[Mt], delete e[Ft], delete e[It]);
    }
    function Vt(e) {
      var t;
      if ((t = e[jt])) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[Nt] || n[jt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null; ) {
              if ((n = e[jt])) return n;
              e = fm(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Ht(e) {
      if ((e = e[jt] || e[Nt])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Ut(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function Wt(e) {
      var t = e[Lt];
      return (
        (t ||= e[Lt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Gt(e) {
      e[Rt] = !0;
    }
    function Kt(e) {
      e[zt] = void 0;
    }
    var qt = new Set(),
      Jt = {};
    function Yt(e, t) {
      (Xt(e, t), Xt(e + `Capture`, t));
    }
    function Xt(e, t) {
      for (Jt[e] = t, e = 0; e < t.length; e++) qt.add(t[e]);
    }
    var Zt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      Qt = {},
      $t = {};
    function en(e) {
      return Ke.call($t, e)
        ? !0
        : Ke.call(Qt, e)
          ? !1
          : Zt.test(e)
            ? ($t[e] = !0)
            : ((Qt[e] = !0), !1);
    }
    var A = !1;
    function tn() {
      var e = A;
      return ((A = !1), e);
    }
    function nn(e, t, n) {
      if (en(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, n);
        }
      }
    }
    function rn(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, n);
      }
    }
    function an(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, r);
      }
    }
    function on(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function sn(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function cn(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function ln(e) {
      if (!e._valueTracker) {
        var t = sn(e) ? `checked` : `value`;
        e._valueTracker = cn(e, t, `` + e[t]);
      }
    }
    function un(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = sn(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var dn = /[\n"\\]/g;
    function fn(e) {
      return e.replace(dn, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function pn(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + on(t))
            : e.value !== `` + on(t) && (e.value = `` + on(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : hn(e, on(n))
          : o === `number` && e.value == t
            ? hn(e, on(e.value))
            : hn(e, on(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + on(s))
          : e.removeAttribute(`name`));
    }
    function mn(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          ln(e);
          return;
        }
        ((n = n == null ? `` : `` + on(n)),
          (t = t == null ? n : `` + on(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        ln(e));
    }
    function hn(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function gn(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + on(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function _n(e, t, n) {
      if (
        t != null &&
        ((t = `` + on(t)), t !== e.value && (e.value = t), n == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + on(n);
    }
    function vn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (Ee(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = on(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        ln(e));
    }
    function yn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var bn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function xn(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || bn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function Sn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``),
            (A = !0));
        for (var a in t)
          ((r = t[a]),
            t.hasOwnProperty(a) && n[a] !== r && (xn(e, a, r), (A = !0)));
      } else for (var o in t) t.hasOwnProperty(o) && xn(e, o, t[o]);
    }
    function Cn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var wn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`maskType`, `mask-type`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      Tn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function En(e) {
      return Tn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function Dn() {}
    var On = null;
    function kn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var An = null,
      jn = null;
    function Mn(e) {
      var t = Ht(e);
      if (t && (e = t.stateNode)) {
        var n = e[Mt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (pn(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + fn(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[Mt] || null;
                  if (!a) throw Error(i(90));
                  pn(
                    r,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && un(r));
            }
            break a;
          case `textarea`:
            _n(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && gn(e, !!n.multiple, t, !1));
        }
      }
    }
    var Nn = !1;
    function Pn(e, t, n) {
      if (Nn) return e(t, n);
      Nn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((Nn = !1),
          (An !== null || jn !== null) &&
            (zd(), An && ((t = An), (e = jn), (jn = An = null), Mn(t), e)))
        )
          for (t = 0; t < e.length; t++) Mn(e[t]);
      }
    }
    function Fn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[Mt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var In = !(
        typeof window > `u` ||
        window.document === void 0 ||
        window.document.createElement === void 0
      ),
      Ln = !1;
    if (In)
      try {
        var Rn = {};
        (Object.defineProperty(Rn, "passive", {
          get: function () {
            Ln = !0;
          },
        }),
          window.addEventListener(`test`, Rn, Rn),
          window.removeEventListener(`test`, Rn, Rn));
      } catch {
        Ln = !1;
      }
    var zn = null,
      Bn = null,
      Vn = null;
    function Hn() {
      if (Vn) return Vn;
      var e,
        t = Bn,
        n = t.length,
        r,
        i = `value` in zn ? zn.value : zn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Vn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Un(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Wn() {
      return !0;
    }
    function Gn() {
      return !1;
    }
    function Kn(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? Wn
            : Gn),
          (this.isPropagationStopped = Gn),
          this
        );
      }
      return (
        C(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Wn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Wn));
          },
          persist: function () {},
          isPersistent: Wn,
        }),
        t
      );
    }
    var qn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Jn = Kn(qn),
      Yn = C({}, qn, { view: 0, detail: 0 }),
      Xn = Kn(Yn),
      Zn,
      Qn,
      $n,
      er = C({}, Yn, {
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
        getModifierState: dr,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== $n &&
                ($n && e.type === `mousemove`
                  ? ((Zn = e.screenX - $n.screenX),
                    (Qn = e.screenY - $n.screenY))
                  : (Qn = Zn = 0),
                ($n = e)),
              Zn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Qn;
        },
      }),
      tr = Kn(er),
      nr = Kn(C({}, er, { dataTransfer: 0 })),
      rr = Kn(C({}, Yn, { relatedTarget: 0 })),
      ir = Kn(
        C({}, qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      ar = Kn(
        C({}, qn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      or = Kn(C({}, qn, { data: 0 })),
      sr = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      cr = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      lr = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function ur(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = lr[e])
          ? !!t[e]
          : !1;
    }
    function dr() {
      return ur;
    }
    var fr = Kn(
        C({}, Yn, {
          key: function (e) {
            if (e.key) {
              var t = sr[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Un(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? cr[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: dr,
          charCode: function (e) {
            return e.type === `keypress` ? Un(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Un(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      pr = Kn(
        C({}, er, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      mr = Kn(C({}, qn, { submitter: 0 })),
      hr = Kn(
        C({}, Yn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: dr,
        }),
      ),
      gr = Kn(C({}, qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      _r = Kn(
        C({}, er, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      vr = Kn(C({}, qn, { newState: 0, oldState: 0, source: 0 })),
      yr = [9, 13, 27, 32],
      br = In && `CompositionEvent` in window,
      xr = null;
    In && `documentMode` in document && (xr = document.documentMode);
    var Sr = In && `TextEvent` in window && !xr,
      Cr = In && (!br || (xr && 8 < xr && 11 >= xr)),
      wr = ` `,
      Tr = !1;
    function Er(e, t) {
      switch (e) {
        case `keyup`:
          return yr.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function Dr(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var Or = !1;
    function kr(e, t) {
      switch (e) {
        case `compositionend`:
          return Dr(t);
        case `keypress`:
          return t.which === 32 ? ((Tr = !0), wr) : null;
        case `textInput`:
          return ((e = t.data), e === wr && Tr ? null : e);
        default:
          return null;
      }
    }
    function Ar(e, t) {
      if (Or)
        return e === `compositionend` || (!br && Er(e, t))
          ? ((e = Hn()), (Vn = Bn = zn = null), (Or = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return Cr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var jr = {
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
      week: !0,
    };
    function Mr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!jr[e.type] : t === `textarea`;
    }
    function Nr(e, t, n, r) {
      (An ? (jn ? jn.push(r) : (jn = [r])) : (An = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new Jn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var Pr = null,
      Fr = null;
    function Ir(e) {
      Vf(e, 0);
    }
    function Lr(e) {
      if (un(Ut(e))) return e;
    }
    function Rr(e, t) {
      if (e === `change`) return t;
    }
    var zr = !1;
    if (In) {
      var Br;
      if (In) {
        var Vr = `oninput` in document;
        if (!Vr) {
          var Hr = document.createElement(`div`);
          (Hr.setAttribute(`oninput`, `return;`),
            (Vr = typeof Hr.oninput == `function`));
        }
        Br = Vr;
      } else Br = !1;
      zr = Br && (!document.documentMode || 9 < document.documentMode);
    }
    function Ur() {
      Pr && (Pr.detachEvent(`onpropertychange`, Wr), (Fr = Pr = null));
    }
    function Wr(e) {
      if (e.propertyName === `value` && Lr(Fr)) {
        var t = [];
        (Nr(t, Fr, e, kn(e)), Pn(Ir, t));
      }
    }
    function Gr(e, t, n) {
      e === `focusin`
        ? (Ur(), (Pr = t), (Fr = n), Pr.attachEvent(`onpropertychange`, Wr))
        : e === `focusout` && Ur();
    }
    function Kr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return Lr(Fr);
    }
    function qr(e, t) {
      if (e === `click`) return Lr(t);
    }
    function Jr(e, t) {
      if (e === `input` || e === `change`) return Lr(t);
    }
    function Yr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Xr = typeof Object.is == `function` ? Object.is : Yr;
    function Zr(e, t) {
      if (Xr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Ke.call(t, i) || !Xr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Qr(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function $r(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function ei(e, t) {
      var n = $r(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = $r(n);
      }
    }
    function ti(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? ti(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function ni(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Qr(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Qr(e.document);
      }
      return t;
    }
    function ri(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var ii = In && `documentMode` in document && 11 >= document.documentMode,
      ai = null,
      oi = null,
      si = null,
      ci = !1;
    function li(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      ci ||
        ai == null ||
        ai !== Qr(r) ||
        ((r = ai),
        `selectionStart` in r && ri(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (si && Zr(si, r)) ||
          ((si = r),
          (r = Jf(oi, `onSelect`)),
          0 < r.length &&
            ((t = new Jn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = ai))));
    }
    function ui(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var di = {
        animationend: ui(`Animation`, `AnimationEnd`),
        animationiteration: ui(`Animation`, `AnimationIteration`),
        animationstart: ui(`Animation`, `AnimationStart`),
        transitionrun: ui(`Transition`, `TransitionRun`),
        transitionstart: ui(`Transition`, `TransitionStart`),
        transitioncancel: ui(`Transition`, `TransitionCancel`),
        transitionend: ui(`Transition`, `TransitionEnd`),
      },
      fi = {},
      pi = {};
    In &&
      ((pi = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete di.animationend.animation,
        delete di.animationiteration.animation,
        delete di.animationstart.animation),
      `TransitionEvent` in window || delete di.transitionend.transition);
    function mi(e) {
      if (fi[e]) return fi[e];
      if (!di[e]) return e;
      var t = di[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in pi) return (fi[e] = t[n]);
      return e;
    }
    var hi = mi(`animationend`),
      gi = mi(`animationiteration`),
      _i = mi(`animationstart`),
      vi = mi(`transitionrun`),
      yi = mi(`transitionstart`),
      bi = mi(`transitioncancel`),
      xi = mi(`transitionend`),
      Si = new Map(),
      Ci =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    Ci.push(`scrollEnd`);
    function wi(e, t) {
      (Si.set(e, t), Yt(t, [e]));
    }
    var Ti = 0;
    function Ei(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = bd.identifierPrefix;
      var n = Ti++;
      return ((e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e));
    }
    function Di(e) {
      if (e == null || typeof e == `string`) return e;
      var t = null,
        n = Od;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = e[n[r]];
          if (i != null) {
            if (i === `none`) return `none`;
            t = t == null ? i : t + (` ` + i);
          }
        }
      return t ?? e.default;
    }
    function Oi(e, t) {
      return (
        (e = Di(e)),
        (t = Di(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var ki =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      Ai = [],
      ji = 0,
      Mi = 0;
    function Ni() {
      for (var e = ji, t = (Mi = ji = 0); t < e; ) {
        var n = Ai[t];
        Ai[t++] = null;
        var r = Ai[t];
        Ai[t++] = null;
        var i = Ai[t];
        Ai[t++] = null;
        var a = Ai[t];
        if (((Ai[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && Li(n, i, a);
      }
    }
    function Pi(e, t, n, r) {
      ((Ai[ji++] = e),
        (Ai[ji++] = t),
        (Ai[ji++] = n),
        (Ai[ji++] = r),
        (Mi |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function Fi(e, t, n, r) {
      return (Pi(e, t, n, r), Ri(e));
    }
    function Ii(e, t) {
      return (Pi(e, null, null, t), Ri(e));
    }
    function Li(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - st(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function Ri(e) {
      if (50 < kd) throw ((kd = 0), (Ad = null), Error(i(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var zi = {};
    function Bi(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Vi(e, t, n, r) {
      return new Bi(e, t, n, r);
    }
    function Hi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function Ui(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Vi(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 1206910976),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Wi(e, t) {
      e.flags &= 1206910978;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Gi(e, t, n, r, a, o) {
      var s = 0;
      if (((r = e), typeof r == `function`)) Hi(r) && (s = 1);
      else if (typeof r == `string`)
        s = qm(e, n, je.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (r) {
          case _e:
            return (
              (e = Vi(31, n, t, a)),
              (e.elementType = _e),
              (e.lanes = o),
              e
            );
          case se:
            return Ki(n.children, a, o, t);
          case ce:
            ((s = 8), (a |= 24));
            break;
          case le:
            return (
              (e = Vi(12, n, t, a | 2)),
              (e.elementType = le),
              (e.lanes = o),
              e
            );
          case pe:
            return (
              (e = Vi(13, n, t, a)),
              (e.elementType = pe),
              (e.lanes = o),
              e
            );
          case me:
            return (
              (e = Vi(19, n, t, a)),
              (e.elementType = me),
              (e.lanes = o),
              e
            );
          case ve:
          case be:
            return (
              (e = a | 32),
              (e = Vi(30, n, t, e)),
              (e.elementType = be),
              (e.lanes = o),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof r == `object` && r)
              switch (r.$$typeof) {
                case de:
                  s = 10;
                  break a;
                case ue:
                  s = 9;
                  break a;
                case fe:
                  s = 11;
                  break a;
                case he:
                  s = 14;
                  break a;
                case ge:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(i(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = Vi(s, n, t, a)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Ki(e, t, n, r) {
      return ((e = Vi(7, e, r, t)), (e.lanes = n), e);
    }
    function qi(e, t, n) {
      return ((e = Vi(6, e, null, t)), (e.lanes = n), e);
    }
    function Ji(e) {
      var t = Vi(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Yi(e, t, n) {
      return (
        (t = Vi(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Xi = new WeakMap();
    function Zi(e, t) {
      if (typeof e == `object` && e) {
        var n = Xi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ge(t) }), Xi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ge(t) };
    }
    var Qi = [],
      $i = 0,
      ea = null,
      ta = 0,
      na = [],
      ra = 0,
      ia = null,
      aa = 1,
      oa = ``;
    function sa(e, t) {
      ((Qi[$i++] = ta), (Qi[$i++] = ea), (ea = e), (ta = t));
    }
    function ca(e, t, n) {
      ((na[ra++] = aa), (na[ra++] = oa), (na[ra++] = ia), (ia = e));
      var r = aa;
      e = oa;
      var i = 32 - st(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - st(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (aa = (1 << (32 - st(t) + i)) | (n << i) | r),
          (oa = a + e));
      } else ((aa = (1 << a) | (n << i) | r), (oa = e));
    }
    function la(e) {
      e.return !== null && (sa(e, 1), ca(e, 1, 0));
    }
    function ua(e) {
      for (; e === ea; )
        ((ea = Qi[--$i]), (Qi[$i] = null), (ta = Qi[--$i]), (Qi[$i] = null));
      for (; e === ia; )
        ((ia = na[--ra]),
          (na[ra] = null),
          (oa = na[--ra]),
          (na[ra] = null),
          (aa = na[--ra]),
          (na[ra] = null));
    }
    function da(e, t) {
      ((na[ra++] = aa),
        (na[ra++] = oa),
        (na[ra++] = ia),
        (aa = t.id),
        (oa = t.overflow),
        (ia = e));
    }
    var fa = null,
      j = null,
      M = !1,
      pa = null,
      ma = !1,
      ha = Error(i(519));
    function ga(e) {
      throw (
        Sa(
          Zi(
            Error(
              i(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        ha
      );
    }
    function _a(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[jt] = e), (t[Mt] = r), n)) {
        case `dialog`:
          (Q(`cancel`, t), Q(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < zf.length; n++) Q(zf[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Q(`error`, t), Q(`load`, t));
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          (Q(`invalid`, t),
            mn(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          (Q(`invalid`, t), vn(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        ep(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = Dn),
            (t = !0))
          : (t = !1),
        t || ga(e, !0));
    }
    function va(e) {
      for (fa = e.return; fa; )
        switch (fa.tag) {
          case 5:
          case 31:
          case 13:
            ma = !1;
            return;
          case 27:
          case 3:
            ma = !0;
            return;
          default:
            fa = fa.return;
        }
    }
    function ya(e) {
      if (e !== fa) return !1;
      if (!M) return (va(e), (M = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && j && ga(e),
        va(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        j = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        j = dm(e);
      } else
        t === 27
          ? ((t = j), Sp(e.type) ? ((e = um), (um = null), (j = e)) : (j = t))
          : (j = fa ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function ba() {
      ((j = fa = null), (M = !1));
    }
    function xa() {
      var e = pa;
      return (
        e !== null &&
          (pd === null ? (pd = e) : pd.push.apply(pd, e), (pa = null)),
        e
      );
    }
    function Sa(e) {
      pa === null ? (pa = [e]) : pa.push(e);
    }
    var Ca = Ae(null),
      wa = null,
      Ta = null;
    function Ea(e, t, n) {
      (D(Ca, t._currentValue), (t._currentValue = n));
    }
    function Da(e) {
      ((e._currentValue = Ca.current), E(Ca));
    }
    function Oa(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function ka(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null; ) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  Oa(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (((s = a.return), s === null)) throw Error(i(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            Oa(s, n, e),
            (s = null));
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (s = a.alternate),
              s !== null && (s.lanes |= n),
              Oa(a.return, n, e),
              (s = a.child),
              (s = s === null ? null : s.sibling))
            : (s = a.child);
        if (s !== null) s.return = a;
        else
          for (s = a; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((a = s.sibling), a !== null)) {
              ((a.return = s.return), (s = a));
              break;
            }
            s = s.return;
          }
        a = s;
      }
    }
    function Aa(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null; ) {
        if (!o) {
          if (a.flags & 524288) o = !0;
          else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = a.type;
            Xr(a.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (a === Pe.current) {
          if (((s = a.alternate), s === null)) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        a = a.return;
      }
      return (e !== null && ka(t, e, n, r), (t.flags |= 262144), e !== null);
    }
    function ja(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Xr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Ma(e) {
      ((wa = e),
        (Ta = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function Na(e) {
      return Fa(wa, e);
    }
    function Pa(e, t) {
      return (wa === null && Ma(e), Fa(e, t));
    }
    function Fa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), Ta === null)) {
        if (e === null) throw Error(i(308));
        ((Ta = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else Ta = Ta.next = t;
      return n;
    }
    var Ia =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      La = t.unstable_scheduleCallback,
      Ra = t.unstable_NormalPriority,
      N = {
        $$typeof: de,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function za() {
      return { controller: new Ia(), data: new Map(), refCount: 0 };
    }
    function Ba(e) {
      (e.refCount--,
        e.refCount === 0 &&
          La(Ra, function () {
            e.controller.abort();
          }));
    }
    function Va(e, t) {
      if (e.pendingLanes & 4194048) {
        var n = e.transitionTypes;
        for (
          n === null && (n = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var r = t[e];
          n.indexOf(r) === -1 && n.push(r);
        }
      }
    }
    var Ha = null;
    function Ua(e) {
      var t = e.transitionTypes;
      return ((e.transitionTypes = null), t);
    }
    var Wa = null,
      Ga = 0,
      Ka = 0,
      qa = null;
    function Ja(e, t) {
      if (Wa === null) {
        var n = (Wa = []);
        ((Ga = 0),
          (Ka = Pf()),
          (qa = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (Ga++, t.then(Ya, Ya), t);
    }
    function Ya() {
      if (--Ga === 0 && ((Ha = null), Wa !== null)) {
        qa !== null && (qa.status = `fulfilled`);
        var e = Wa;
        ((Wa = null), (Ka = 0), (qa = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Xa(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Za = w.S;
    w.S = function (e, t) {
      if (
        ((gd = Ze()),
        typeof t == `object` && t && typeof t.then == `function` && Ja(e, t),
        Ha !== null)
      )
        for (var n = bf; n !== null; ) (Va(n, Ha), (n = n.next));
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null; ) (Va(r, n), (r = r.next));
        if (Ka !== 0) {
          ((r = Ha), r === null && (r = Ha = []));
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      Za !== null && Za(e, t);
    };
    var Qa = Ae(null);
    function $a() {
      var e = Qa.current;
      return e === null ? G.pooledCache : e;
    }
    function eo(e, t) {
      t === null ? D(Qa, Qa.current) : D(Qa, t.pool);
    }
    function to() {
      var e = $a();
      return e === null ? null : { parent: N._currentValue, pool: e };
    }
    var no = Error(i(460)),
      ro = Error(i(474)),
      io = Error(i(542)),
      ao = { then: function () {} };
    function oo(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function so(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(Dn, Dn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            (e = t.reason),
            fo(e),
            e === void 0 && !(`reason` in t) ? Error(i(600)) : e
          );
        default:
          if (typeof t.status == `string`) t.then(Dn, Dn);
          else {
            if (((e = G), e !== null && 100 < e.shellSuspendCounter))
              throw Error(i(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), fo(e), e);
          }
          throw ((lo = t), no);
      }
    }
    function co(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((lo = e), no)
          : e;
      }
    }
    var lo = null;
    function uo() {
      if (lo === null) throw Error(i(459));
      var e = lo;
      return ((lo = null), e);
    }
    function fo(e) {
      if (e === no || e === io) throw Error(i(483));
    }
    var po = null,
      mo = 0;
    function ho(e) {
      var t = mo;
      return ((mo += 1), po === null && (po = []), so(po, e, t));
    }
    function go(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function _o(e, t) {
      throw t.$$typeof === ie
        ? Error(i(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            i(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function vo(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function a(e, t) {
        return ((e = Ui(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 134217730), n)
                : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 134217730), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = qi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === se
          ? ((e = d(e, t, n.props.children, r, n.key)), go(e, n), e)
          : t !== null &&
              (t.elementType === i ||
                (typeof i == `object` &&
                  i &&
                  i.$$typeof === ge &&
                  co(i) === t.type))
            ? ((t = a(t, n.props)), go(t, n), (t.return = e), t)
            : ((t = Gi(n.type, n.key, n.props, null, e.mode, r)),
              go(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Yi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7
          ? ((t = Ki(n, e.mode, r, i)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = qi(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case ae:
              return (
                (n = Gi(t.type, t.key, t.props, null, e.mode, n)),
                go(n, t),
                (n.return = e),
                n
              );
            case oe:
              return ((t = Yi(t, e.mode, n)), (t.return = e), t);
            case ge:
              return ((t = co(t)), f(e, t, n));
          }
          if (Ee(t) || Ce(t))
            return ((t = Ki(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, ho(t), n);
          if (t.$$typeof === de) return f(e, Pa(e, t), n);
          _o(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case ae:
              return n.key === i ? l(e, t, n, r) : null;
            case oe:
              return n.key === i ? u(e, t, n, r) : null;
            case ge:
              return ((n = co(n)), p(e, t, n, r));
          }
          if (Ee(n) || Ce(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, ho(n), r);
          if (n.$$typeof === de) return p(e, t, Pa(e, n), r);
          _o(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case ae:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case oe:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case ge:
              return ((r = co(r)), m(e, t, n, r, i));
          }
          if (Ee(r) || Ce(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, ho(r), i);
          if (r.$$typeof === de) return m(e, t, n, Pa(t, r), i);
          _o(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), M && sa(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (M && sa(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          M && sa(i, h),
          l
        );
      }
      function g(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(a, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(a, h), M && sa(a, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(a, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (M && sa(a, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, a, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(a, e);
            }),
          M && sa(a, g),
          u
        );
      }
      function _(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === se &&
            o.key === null &&
            o.props.ref === void 0 &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case ae:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === se)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = a(r, o.props.children)),
                          go(c, o),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === ge &&
                        co(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.props)),
                        go(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                o.type === se
                  ? ((c = Ki(o.props.children, e.mode, c, o.key)),
                    go(c, o),
                    (c.return = e),
                    (e = c))
                  : ((c = Gi(o.type, o.key, o.props, null, e.mode, c)),
                    go(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case oe:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                ((c = Yi(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case ge:
              return ((o = co(o)), _(e, r, o, c));
          }
          if (Ee(o)) return h(e, r, o, c);
          if (Ce(o)) {
            if (((l = Ce(o)), typeof l != `function`)) throw Error(i(150));
            return ((o = l.call(o)), g(e, r, o, c));
          }
          if (typeof o.then == `function`) return _(e, r, ho(o), c);
          if (o.$$typeof === de) return _(e, r, Pa(e, o), c);
          _o(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = a(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = qi(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          mo = 0;
          var i = _(e, t, n, r);
          return ((po = null), i);
        } catch (t) {
          if (t === no || t === io) throw t;
          var a = Vi(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var yo = vo(!0),
      bo = vo(!1),
      xo = !1;
    function So(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Co(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function wo(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function To(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), W & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = Ri(e)),
          Li(e, null, n),
          t
        );
      }
      return (Pi(e, r, t, n), Ri(e));
    }
    function Eo(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), wt(e, n));
      }
    }
    function Do(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    var Oo = !1;
    function ko() {
      if (Oo) {
        var e = qa;
        if (e !== null) throw e;
      }
    }
    function Ao(e, t, n, r) {
      Oo = !1;
      var i = e.updateQueue;
      xo = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (q & f) === f : (r & f) === f) {
            (f !== 0 && f === Ka && (Oo = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var m = e,
                h = s;
              f = t;
              var g = n;
              switch (h.tag) {
                case 1:
                  if (((m = h.payload), typeof m == `function`)) {
                    d = m.call(g, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = h.payload),
                    (f = typeof m == `function` ? m.call(g, d, f) : m),
                    f == null)
                  )
                    break a;
                  d = C({}, d, f);
                  break a;
                case 2:
                  xo = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f)));
          } else
            ((p = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (sd |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function jo(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function Mo(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) jo(n[e], t);
    }
    var No = Ae(null),
      Po = Ae(0);
    function Fo(e, t) {
      ((e = od), D(Po, e), D(No, t), (od = e | t.baseLanes));
    }
    function Io() {
      (D(Po, od), D(No, No.current));
    }
    function Lo() {
      ((od = Po.current), E(No), E(Po));
    }
    var Ro = Ae(null),
      zo = null;
    function Bo(e) {
      var t = e.alternate;
      (D(Go, Go.current & 1),
        D(Ro, e),
        zo === null &&
          (t === null || No.current !== null || t.memoizedState !== null) &&
          (zo = e));
    }
    function Vo(e) {
      (D(Go, Go.current), D(Ro, e), zo === null && (zo = e));
    }
    function Ho(e) {
      e.tag === 22
        ? (D(Go, Go.current), D(Ro, e), zo === null && (zo = e))
        : Uo();
    }
    function Uo() {
      (D(Go, Go.current), D(Ro, Ro.current));
    }
    function Wo(e) {
      (E(Ro), zo === e && (zo = null), E(Go));
    }
    var Go = Ae(0);
    function Ko(e, t) {
      (D(Ro, Ro.current), D(Go, t));
    }
    function qo(e) {
      (E(Go), E(Ro), zo === e && (zo = null));
    }
    function Jo(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== `independent`
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Yo = 0,
      P = null,
      F = null,
      I = null,
      Xo = !1,
      Zo = !1,
      Qo = !1,
      $o = 0,
      es = 0,
      ts = null,
      ns = 0;
    function L() {
      throw Error(i(321));
    }
    function rs(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Xr(e[n], t[n])) return !1;
      return !0;
    }
    function is(e, t, n, r, i, a) {
      return (
        (Yo = a),
        (P = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (w.H = e === null || e.memoizedState === null ? bc : xc),
        (Qo = !1),
        (a = n(r, i)),
        (Qo = !1),
        Zo && (a = os(t, n, r, i)),
        as(e),
        a
      );
    }
    function as(e) {
      w.H = yc;
      var t = F !== null && F.next !== null;
      if (((Yo = 0), (I = F = P = null), (Xo = !1), (es = 0), (ts = null), t))
        throw Error(i(300));
      e === null ||
        z ||
        ((e = e.dependencies), e !== null && ja(e) && (z = !0));
    }
    function os(e, t, n, r) {
      P = e;
      var a = 0;
      do {
        if ((Zo && (ts = null), (es = 0), (Zo = !1), 25 <= a))
          throw Error(i(301));
        if (((a += 1), (I = F = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((w.H = Sc), (o = t(n, r)));
      } while (Zo);
      return o;
    }
    function ss() {
      var e = w.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? ps(t) : t),
        (e = e.useState()[0]),
        (F === null ? null : F.memoizedState) !== e && (P.flags |= 1024),
        t
      );
    }
    function cs() {
      var e = $o !== 0;
      return (($o = 0), e);
    }
    function ls(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function us(e) {
      if (Xo) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Xo = !1;
      }
      ((Yo = 0), (I = F = P = null), (Zo = !1), (es = $o = 0), (ts = null));
    }
    function ds() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (I === null ? (P.memoizedState = I = e) : (I = I.next = e), I);
    }
    function R() {
      if (F === null) {
        var e = P.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = F.next;
      var t = I === null ? P.memoizedState : I.next;
      if (t !== null) ((I = t), (F = e));
      else {
        if (e === null)
          throw P.alternate === null ? Error(i(467)) : Error(i(310));
        ((F = e),
          (e = {
            memoizedState: F.memoizedState,
            baseState: F.baseState,
            baseQueue: F.baseQueue,
            queue: F.queue,
            next: null,
          }),
          I === null ? (P.memoizedState = I = e) : (I = I.next = e));
      }
      return I;
    }
    function fs() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function ps(e) {
      var t = es;
      return (
        (es += 1),
        ts === null && (ts = []),
        (e = so(ts, e, t)),
        (t = P),
        (I === null ? t.memoizedState : I.next) === null &&
          ((t = t.alternate),
          (w.H = t === null || t.memoizedState === null ? bc : xc)),
        e
      );
    }
    function ms(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return ps(e);
        if (e.$$typeof === xe) return;
        if (e.$$typeof === de) return Na(e);
      }
      throw Error(i(438, String(e)));
    }
    function hs(e) {
      var t = null,
        n = P.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = P.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = fs()), (P.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ye;
      return (t.index++, n);
    }
    function gs(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function _s(e) {
      return vs(R(), F, e);
    }
    function vs(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          ((a.next = o.next), (o.next = s));
        }
        ((t.baseQueue = a = o), (r.pending = null));
      }
      if (((o = e.baseState), a === null)) e.memoizedState = o;
      else {
        t = a.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (Yo & f) === f : (q & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === Ka && (d = !0));
            else if ((Yo & p) === p) {
              ((u = u.next), p === Ka && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (P.lanes |= p),
                (sd |= p));
            ((f = u.action),
              Qo && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (P.lanes |= f),
              (sd |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Xr(o, e.memoizedState) && ((z = !0), d && ((n = qa), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function ys(e) {
      var t = R(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = (a = a.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== a);
        (Xr(o, t.memoizedState) || (z = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function bs(e, t, n) {
      var r = P,
        a = R(),
        o = M;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Xr((F || a).memoizedState, n);
      if (
        (s && ((a.memoizedState = n), (z = !0)),
        (a = a.queue),
        Gs(Cs.bind(null, r, a, e), [e]),
        (e =
          a.getSnapshot !== t ||
          s ||
          (I !== null && !!(I.memoizedState.tag & 1))),
        Bs(e ? 9 : 8, { destroy: void 0 }, Ss.bind(null, r, a, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), G === null)) throw Error(i(349));
        o || Yo & 127 || xs(r, t, n);
      }
      return n;
    }
    function xs(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = P.updateQueue),
        t === null
          ? ((t = fs()), (P.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function Ss(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), ws(t) && Ts(e));
    }
    function Cs(e, t, n) {
      return n(function () {
        ws(t) && Ts(e);
      });
    }
    function ws(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Xr(e, n);
      } catch {
        return !0;
      }
    }
    function Ts(e) {
      var t = Ii(e, 2);
      t !== null && Pd(t, e, 2);
    }
    function Es(e) {
      var t = ds();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Qo)) {
          ot(!0);
          try {
            n();
          } finally {
            ot(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gs,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Ds(e, t, n, r) {
      return ((e.baseState = n), vs(e, F, typeof r == `function` ? r : gs));
    }
    function Os(e, t, n, r, a) {
      if (gc(e)) throw Error(i(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (w.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), ks(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function ks(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = w.T,
          o = {};
        ((o.types = a === null ? null : a.types), (w.T = o));
        try {
          var s = n(i, r),
            c = w.S;
          (c !== null && c(o, s), As(e, t, s));
        } catch (n) {
          Ms(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (w.T = a));
        }
      } else
        try {
          ((a = n(i, r)), As(e, t, a));
        } catch (n) {
          Ms(e, t, n);
        }
    }
    function As(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              js(e, t, n);
            },
            function (n) {
              return Ms(e, t, n);
            },
          )
        : js(e, t, n);
    }
    function js(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        Ns(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), ks(e, n))));
    }
    function Ms(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), Ns(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function Ns(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Ps(e, t) {
      return t;
    }
    function Fs(e, t) {
      if (M) {
        var n = G.formState;
        if (n !== null) {
          a: {
            var r = P;
            if (M) {
              if (j) {
                b: {
                  for (var i = j, a = ma; i.nodeType !== 8; ) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((j = lm(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              ga(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = ds()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ps,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = pc.bind(null, P, r)),
        (r.dispatch = n),
        (r = Es(!1)),
        (a = hc.bind(null, P, !1, r.queue)),
        (r = ds()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Os.bind(null, P, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function Is(e) {
      return Ls(R(), F, e);
    }
    function Ls(e, t, n) {
      if (
        ((t = vs(e, t, Ps)[0]),
        (e = _s(gs)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = ps(t);
        } catch (e) {
          throw e === no ? io : e;
        }
      else r = t;
      t = R();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((P.flags |= 2048),
          Bs(9, { destroy: void 0 }, Rs.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function Rs(e, t) {
      e.action = t;
    }
    function zs(e) {
      var t = R(),
        n = F;
      if (n !== null) return Ls(t, n, e);
      (R(), (t = t.memoizedState), (n = R()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function Bs(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = P.updateQueue),
        t === null && ((t = fs()), (P.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function Vs() {
      return R().memoizedState;
    }
    function Hs(e, t, n, r) {
      var i = ds();
      ((P.flags |= e),
        (i.memoizedState = Bs(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function Us(e, t, n, r) {
      var i = R();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      F !== null && r !== null && rs(r, F.memoizedState.deps)
        ? (i.memoizedState = Bs(t, a, n, r))
        : ((P.flags |= e), (i.memoizedState = Bs(1 | t, a, n, r)));
    }
    function Ws(e, t) {
      Hs(8390656, 8, e, t);
    }
    function Gs(e, t) {
      Us(2048, 8, e, t);
    }
    function Ks(e) {
      P.flags |= 4;
      var t = P.updateQueue;
      if (t === null) ((t = fs()), (P.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function qs(e) {
      var t = R().memoizedState;
      return (
        Ks({ ref: t, nextImpl: e }),
        function () {
          if (W & 2) throw Error(i(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Js(e, t) {
      return Us(4, 2, e, t);
    }
    function Ys(e, t) {
      return Us(4, 4, e, t);
    }
    function Xs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Zs(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        Us(4, 4, Xs.bind(null, t, e), n));
    }
    function Qs() {}
    function $s(e, t) {
      var n = R();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && rs(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function ec(e, t) {
      var n = R();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && rs(t, r[1])) return r[0];
      if (((r = e()), Qo)) {
        ot(!0);
        try {
          e();
        } finally {
          ot(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function tc(e, t, n) {
      return n === void 0 || (Yo & 1073741824 && !(q & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Md()), (P.lanes |= e), (sd |= e), n);
    }
    function nc(e, t, n, r) {
      return Xr(n, t)
        ? n
        : No.current === null
          ? !(Yo & 106) || (Yo & 1073741824 && !(q & 261930))
            ? ((z = !0), (e.memoizedState = n))
            : ((e = Md()), (P.lanes |= e), (sd |= e), t)
          : ((e = tc(e, n, r)), Xr(e, t) || (z = !0), e);
    }
    function rc(e, t, n, r, i) {
      var a = T.p;
      T.p = a !== 0 && 8 > a ? a : 8;
      var o = w.T,
        s = {};
      ((s.types = o === null ? null : o.types), (w.T = s), hc(e, !1, t, n));
      try {
        var c = i(),
          l = w.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? mc(e, t, Xa(c, r), jd(e))
            : mc(e, t, r, jd(e)));
      } catch (n) {
        mc(e, t, { then: function () {}, status: `rejected`, reason: n }, jd());
      } finally {
        ((T.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (w.T = o));
      }
    }
    function ic() {}
    function ac(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = oc(e).queue;
      rc(
        e,
        a,
        t,
        De,
        n === null
          ? ic
          : function () {
              return (sc(e), n(r));
            },
      );
    }
    function oc(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: De,
        baseState: De,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gs,
          lastRenderedState: De,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: gs,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function sc(e) {
      var t = oc(e);
      (t.next === null && (t = e.alternate.memoizedState),
        mc(e, t.next.queue, {}, jd()));
    }
    function cc() {
      return Na(sh);
    }
    function lc() {
      return R().memoizedState;
    }
    function uc() {
      return R().memoizedState;
    }
    function dc(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = jd();
            e = wo(n);
            var r = To(t, e, n);
            (r !== null && (Pd(r, t, n), Eo(r, t, n)),
              (t = { cache: za() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function fc(e, t, n) {
      var r = jd();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        gc(e)
          ? _c(t, n)
          : ((n = Fi(e, t, n, r)), n !== null && (Pd(n, e, r), vc(n, t, r))));
    }
    function pc(e, t, n) {
      mc(e, t, n, jd());
    }
    function mc(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (gc(e)) _c(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Xr(s, o)))
              return (Pi(e, t, i, 0), G === null && Ni(), !1);
          } catch {}
        if (((n = Fi(e, t, i, r)), n !== null))
          return (Pd(n, e, r), vc(n, t, r), !0);
      }
      return !1;
    }
    function hc(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        gc(e))
      ) {
        if (t) throw Error(i(479));
      } else ((t = Fi(e, n, r, 2)), t !== null && Pd(t, e, 2));
    }
    function gc(e) {
      var t = e.alternate;
      return e === P || (t !== null && t === P);
    }
    function _c(e, t) {
      Zo = Xo = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function vc(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), wt(e, n));
      }
    }
    var yc = {
        readContext: Na,
        use: ms,
        useCallback: L,
        useContext: L,
        useEffect: L,
        useImperativeHandle: L,
        useLayoutEffect: L,
        useInsertionEffect: L,
        useMemo: L,
        useReducer: L,
        useRef: L,
        useState: L,
        useDebugValue: L,
        useDeferredValue: L,
        useTransition: L,
        useSyncExternalStore: L,
        useId: L,
        useHostTransitionStatus: L,
        useFormState: L,
        useActionState: L,
        useOptimistic: L,
        useMemoCache: L,
        useCacheRefresh: L,
        useEffectEvent: L,
      },
      bc = {
        readContext: Na,
        use: ms,
        useCallback: function (e, t) {
          return ((ds().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Na,
        useEffect: Ws,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            Hs(4194308, 4, Xs.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return Hs(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Hs(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = ds();
          t = t === void 0 ? null : t;
          var r = e();
          if (Qo) {
            ot(!0);
            try {
              e();
            } finally {
              ot(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = ds();
          if (n !== void 0) {
            var i = n(t);
            if (Qo) {
              ot(!0);
              try {
                n(t);
              } finally {
                ot(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = fc.bind(null, P, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = ds();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = Es(e);
          var t = e.queue,
            n = pc.bind(null, P, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Qs,
        useDeferredValue: function (e, t) {
          return tc(ds(), e, t);
        },
        useTransition: function () {
          var e = Es(!1);
          return (
            (e = rc.bind(null, P, e.queue, !0, !1)),
            (ds().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = P,
            a = ds();
          if (M) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), G === null)) throw Error(i(349));
            q & 127 || xs(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            Ws(Cs.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            Bs(9, { destroy: void 0 }, Ss.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = ds(),
            t = G.identifierPrefix;
          if (M) {
            var n = oa,
              r = aa;
            ((n = (r & ~(1 << (32 - st(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = $o++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = ns++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: cc,
        useFormState: Fs,
        useActionState: Fs,
        useOptimistic: function (e) {
          var t = ds();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = hc.bind(null, P, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: hs,
        useCacheRefresh: function () {
          return (ds().memoizedState = dc.bind(null, P));
        },
        useEffectEvent: function (e) {
          var t = ds(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (W & 2) throw Error(i(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      xc = {
        readContext: Na,
        use: ms,
        useCallback: $s,
        useContext: Na,
        useEffect: Gs,
        useImperativeHandle: Zs,
        useInsertionEffect: Js,
        useLayoutEffect: Ys,
        useMemo: ec,
        useReducer: _s,
        useRef: Vs,
        useState: function () {
          return _s(gs);
        },
        useDebugValue: Qs,
        useDeferredValue: function (e, t) {
          return nc(R(), F.memoizedState, e, t);
        },
        useTransition: function () {
          var e = _s(gs)[0],
            t = R().memoizedState;
          return [typeof e == `boolean` ? e : ps(e), t];
        },
        useSyncExternalStore: bs,
        useId: lc,
        useHostTransitionStatus: cc,
        useFormState: Is,
        useActionState: Is,
        useOptimistic: function (e, t) {
          return Ds(R(), F, e, t);
        },
        useMemoCache: hs,
        useCacheRefresh: uc,
        useEffectEvent: qs,
      },
      Sc = {
        readContext: Na,
        use: ms,
        useCallback: $s,
        useContext: Na,
        useEffect: Gs,
        useImperativeHandle: Zs,
        useInsertionEffect: Js,
        useLayoutEffect: Ys,
        useMemo: ec,
        useReducer: ys,
        useRef: Vs,
        useState: function () {
          return ys(gs);
        },
        useDebugValue: Qs,
        useDeferredValue: function (e, t) {
          var n = R();
          return F === null ? tc(n, e, t) : nc(n, F.memoizedState, e, t);
        },
        useTransition: function () {
          var e = ys(gs)[0],
            t = R().memoizedState;
          return [typeof e == `boolean` ? e : ps(e), t];
        },
        useSyncExternalStore: bs,
        useId: lc,
        useHostTransitionStatus: cc,
        useFormState: zs,
        useActionState: zs,
        useOptimistic: function (e, t) {
          var n = R();
          return F === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : Ds(n, F, e, t);
        },
        useMemoCache: hs,
        useCacheRefresh: uc,
        useEffectEvent: qs,
      };
    function Cc(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : C({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var wc = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = wo(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = To(e, i, r)),
          t !== null && (Pd(t, e, r), Eo(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = wo(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = To(e, i, r)),
          t !== null && (Pd(t, e, r), Eo(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = jd(),
          r = wo(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = To(e, r, n)),
          t !== null && (Pd(t, e, n), Eo(t, e, n)));
      },
    };
    function Tc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Zr(n, r) || !Zr(i, a)
            : !0
      );
    }
    function Ec(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && wc.enqueueReplaceState(t, t.state, null));
    }
    function Dc(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = C({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Oc(e) {
      ki(e);
    }
    function kc(e) {
      console.error(e);
    }
    function Ac(e) {
      ki(e);
    }
    function jc(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Mc(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Nc(e, t, n) {
      return (
        (n = wo(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          jc(e, t);
        }),
        n
      );
    }
    function Pc(e) {
      return ((e = wo(e)), (e.tag = 3), e);
    }
    function Fc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Mc(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (Mc(t, n, r),
            typeof i != `function` &&
              (yd === null ? (yd = new Set([this])) : yd.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function Ic(e, t, n, r, a) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && Aa(t, n, a, !0),
          (n = Ro.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                zo === null ? Kd() : n.alternate === null && Y === 0 && (Y = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                r === ao
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === ao
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    mf(e, r, a)),
                !1
              );
          }
          throw Error(i(435, n.tag));
        }
        return (mf(e, r, a), Kd(), !1);
      }
      if (M)
        return (
          (t = Ro.current),
          t === null
            ? (r !== ha && ((t = Error(i(423), { cause: r })), Sa(Zi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (a &= -a),
              (e.lanes |= a),
              (r = Zi(r, n)),
              (a = Nc(e.stateNode, r, a)),
              Do(e, a),
              Y !== 4 && (Y = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = a),
              r !== ha && ((e = Error(i(422), { cause: r })), Sa(Zi(e, n)))),
          !1
        );
      var o = Error(i(520), { cause: r });
      if (
        ((o = Zi(o, n)),
        fd === null ? (fd = [o]) : fd.push(o),
        Y !== 4 && (Y = 2),
        t === null)
      )
        return !0;
      ((r = Zi(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = a & -a),
              (n.lanes |= e),
              (e = Nc(n.stateNode, r, e)),
              Do(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (yd === null || !yd.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = Pc(a)),
                Fc(a, e, n, r),
                Do(n, a),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Lc = Error(i(461)),
      z = !1;
    function B(e, t, n, r) {
      t.child = e === null ? bo(t, null, n, r) : yo(t, e.child, n, r);
    }
    function Rc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        Ma(t),
        (r = is(e, t, n, o, a, i)),
        (s = cs()),
        e !== null && !z
          ? (ls(e, t, i), fl(e, t, i))
          : (M && s && la(t), (t.flags |= 1), B(e, t, r, i), t.child)
      );
    }
    function zc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Hi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), Bc(e, t, a, r, i))
          : ((e = Gi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !pl(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Zr : n),
          n(o, r) && e.ref === t.ref)
        )
          return fl(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Ui(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Bc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Zr(a, r) && e.ref === t.ref) {
          if (((z = !1), (t.pendingProps = r = a), pl(e, i)))
            e.flags & 131072 && (z = !0);
          else return ((t.lanes = e.lanes), fl(e, t, i));
        }
      }
      return Jc(e, t, n, r, i);
    }
    function Vc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return Uc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && eo(t, a === null ? null : a.cachePool),
            a === null ? Io() : Fo(t, a),
            Ho(t));
        else
          return (
            (r = t.lanes = 536870912),
            Uc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && eo(t, null), Io(), Uo())
          : (eo(t, a.cachePool), Fo(t, a), Uo(), (t.memoizedState = null));
      return (B(e, t, i, n), t.child);
    }
    function Hc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Uc(e, t, n, r, i) {
      var a = $a();
      return (
        (a = a === null ? null : { parent: N._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && eo(t, null),
        Io(),
        Ho(t),
        e !== null && Aa(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function Wc(e, t) {
      return (
        (t = rl({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Gc(e, t, n) {
      return (
        yo(t, e.child, null, n),
        (e = Wc(t, t.pendingProps)),
        (e.flags |= 2),
        Wo(t),
        (t.memoizedState = null),
        e
      );
    }
    function Kc(e, t, n) {
      var r = t.pendingProps,
        a = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (M) {
          if (r.mode === `hidden`)
            return (
              (e = Wc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Hc(null, e)
            );
          if (
            (Vo(t),
            (e = j)
              ? ((e = am(e, ma)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ia === null ? null : { id: aa, overflow: oa },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Ji(e)),
                  (n.return = t),
                  (t.child = n),
                  (fa = t),
                  (j = null)))
              : (e = null),
            e === null)
          )
            throw ga(t);
          return ((t.lanes = 536870912), null);
        }
        return Wc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((Vo(t), a)) {
          if (t.flags & 256) ((t.flags &= -257), (t = Gc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(i(558));
        } else if (
          (z || Aa(e, t, n, !1), (a = (n & e.childLanes) !== 0), z || a)
        ) {
          if (No.current === null) {
            if (
              ((r = G),
              r !== null && ((s = Tt(r, n)), s !== 0 && s !== o.retryLane))
            )
              throw ((o.retryLane = s), Ii(e, s), Pd(r, e, s), Lc);
            Kd();
          }
          t = Gc(e, t, n);
        } else
          ((e = o.treeContext),
            (j = lm(s.nextSibling)),
            (fa = t),
            (M = !0),
            (pa = null),
            (ma = !1),
            e !== null && da(t, e),
            (t = Wc(t, r)),
            (t.flags |= 134221824));
        return t;
      }
      return (
        (e = Ui(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function qc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Jc(e, t, n, r, i) {
      return (
        Ma(t),
        (n = is(e, t, n, r, void 0, i)),
        (r = cs()),
        e !== null && !z
          ? (ls(e, t, i), fl(e, t, i))
          : (M && r && la(t), (t.flags |= 1), B(e, t, n, i), t.child)
      );
    }
    function Yc(e, t, n, r, i, a) {
      return (
        Ma(t),
        (t.updateQueue = null),
        (n = os(t, r, n, i)),
        as(e),
        (r = cs()),
        e !== null && !z
          ? (ls(e, t, a), fl(e, t, a))
          : (M && r && la(t), (t.flags |= 1), B(e, t, n, a), t.child)
      );
    }
    function Xc(e, t, n, r, i) {
      if ((Ma(t), t.stateNode === null)) {
        var a = zi,
          o = n.contextType;
        (typeof o == `object` && o && (a = Na(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = wc),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          So(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? Na(o) : zi),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Cc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && wc.enqueueReplaceState(a, a.state, null),
            Ao(t, r, a, i),
            ko(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Dc(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = zi), typeof u == `object` && u && (o = Na(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Ec(t, a, r, o)),
          (xo = !1));
        var f = t.memoizedState;
        ((a.state = f),
          Ao(t, r, a, i),
          ko(),
          (l = t.memoizedState),
          s || f !== l || xo
            ? (typeof d == `function` &&
                (Cc(t, n, d, r), (l = t.memoizedState)),
              (c = xo || Tc(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          Co(e, t),
          (o = t.memoizedProps),
          (u = Dc(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = zi),
          typeof l == `object` && l && (c = Na(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Ec(t, a, r, c)),
          (xo = !1),
          (f = t.memoizedState),
          (a.state = f),
          Ao(t, r, a, i),
          ko());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        xo ||
        (e !== null && e.dependencies !== null && ja(e.dependencies))
          ? (typeof s == `function` && (Cc(t, n, s, r), (p = t.memoizedState)),
            (u =
              xo ||
              Tc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && ja(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        qc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = yo(t, e.child, null, i)),
                (t.child = yo(t, null, n, i)))
              : B(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = fl(e, t, i)),
        e
      );
    }
    function Zc(e, t, n, r) {
      return (ba(), (t.flags |= 256), B(e, t, n, r), t.child);
    }
    var Qc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function $c(e) {
      return { baseLanes: e, cachePool: to() };
    }
    function el(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= ud), e);
    }
    function tl(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Go.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (M) {
          if (
            (i ? Bo(t) : Uo(),
            (e = j)
              ? ((e = am(e, ma)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ia === null ? null : { id: aa, overflow: oa },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Ji(e)),
                  (n.return = t),
                  (t.child = n),
                  (fa = t),
                  (j = null)))
              : (e = null),
            e === null)
          )
            throw ga(t);
          return ((t.lanes = sm(e) ? 32 : 536870912), null);
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (Uo(),
              (i = t.mode),
              (a = rl({ mode: `hidden`, children: a }, i)),
              (r = Ki(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = $c(n)),
              (r.childLanes = el(e, o, n)),
              (t.memoizedState = Qc),
              Hc(null, r))
            : (Bo(t), nl(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return al(e, t, a, o, r, c, s, n);
      }
      return i
        ? (Uo(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = Ui(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 1206910976),
          c === null
            ? ((i = Ki(i, a, n, null)), (i.flags |= 2))
            : (i = Ui(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          Hc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = $c(n))
            : ((a = i.cachePool),
              a === null
                ? (a = to())
                : ((s = N._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = el(e, o, n)),
          (t.memoizedState = Qc),
          Hc(e.child, r))
        : (Bo(t),
          (n = e.child),
          (e = n.sibling),
          (n = Ui(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function nl(e, t) {
      return (
        (t = rl({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function rl(e, t) {
      return ((e = Vi(22, e, null, t)), (e.lanes = 0), e);
    }
    function il(e, t, n) {
      return (
        yo(t, e.child, null, n),
        (e = nl(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function al(e, t, n, r, a, o, s, c) {
      if (n)
        return t.flags & 256
          ? (Bo(t), (t.flags &= -257), il(e, t, c))
          : t.memoizedState === null
            ? (Uo(),
              (o = a.fallback),
              (s = t.mode),
              (a = rl({ mode: `visible`, children: a.children }, s)),
              (o = Ki(o, s, c, null)),
              (o.flags |= 2),
              (a.return = t),
              (o.return = t),
              (a.sibling = o),
              (t.child = a),
              yo(t, e.child, null, c),
              (a = t.child),
              (a.memoizedState = $c(c)),
              (a.childLanes = el(e, r, c)),
              (t.memoizedState = Qc),
              Hc(null, a))
            : (Uo(), (t.child = e.child), (t.flags |= 128), null);
      if ((Bo(t), sm(o))) {
        if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((a = Error(i(419))),
            (a.stack = ``),
            (a.digest = r),
            Sa({ value: a, source: null, stack: null })),
          il(e, t, c)
        );
      }
      if ((z || Aa(e, t, c, !1), (r = (c & e.childLanes) !== 0), z || r)) {
        if (No.current !== null) return il(e, t, c);
        if (
          ((r = G),
          r !== null && ((a = Tt(r, c)), a !== 0 && a !== s.retryLane))
        )
          throw ((s.retryLane = a), Ii(e, a), Pd(r, e, a), Lc);
        return (om(o) || Kd(), il(e, t, c));
      }
      return om(o)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = s.treeContext),
          (j = lm(o.nextSibling)),
          (fa = t),
          (M = !0),
          (pa = null),
          (ma = !1),
          e !== null && da(t, e),
          (t = nl(t, a.children)),
          (t.flags |= 134221824),
          t);
    }
    function ol(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), Oa(e.return, t, n));
    }
    function sl(e) {
      for (var t = null; e !== null; ) {
        var n = e.alternate;
        (n !== null && Jo(n) === null && (t = e), (e = e.sibling));
      }
      return t;
    }
    function cl(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function ll(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var n = t.sibling;
        ((t.sibling = e.child), (e.child = t), (t = n));
      }
    }
    function ul(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Go.current;
      if (t.flags & 128) return (Ko(t, o), null);
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        Ko(t, o),
        i === `backwards` && e !== null
          ? (ll(e), B(e, t, r, n), ll(e))
          : B(e, t, r, n),
        (r = M ? ta : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && ol(e, n, t);
          else if (e.tag === 19) ol(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `backwards`:
          ((n = sl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), ll(t)),
            cl(t, !0, i, null, a, r));
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && Jo(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          cl(t, !0, n, null, a, r);
          break;
        case `together`:
          cl(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          ((n = sl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            cl(t, !1, i, n, a, r));
      }
      return t.child;
    }
    function dl(e, t, n) {
      var r = t.pendingProps;
      return (Ea(t, t.type, r.value), B(e, t, r.children, n), t.child);
    }
    function fl(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (sd |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((Aa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Ui(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = Ui(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function pl(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && ja(e)))
      );
    }
    function ml(e, t, n) {
      switch (t.tag) {
        case 3:
          (Fe(t, t.stateNode.containerInfo),
            Ea(t, N, e.memoizedState.cache),
            ba());
          break;
        case 27:
        case 5:
          Le(t);
          break;
        case 4:
          Fe(t, t.stateNode.containerInfo);
          break;
        case 10:
          Ea(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Vo(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return (Bo(t), (t.flags |= 128), null);
            r = Aa(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? tl(e, t, n)
              : (Bo(t), (e = fl(e, t, n)), e === null ? null : e.sibling);
          }
          Bo(t);
          break;
        case 19:
          if (t.flags & 128) return ul(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            (r ||= (Aa(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return ul(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Ko(t, Go.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Vc(e, t, n, t.pendingProps));
        case 24:
          Ea(t, N, e.memoizedState.cache);
      }
      return fl(e, t, n);
    }
    function hl(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) z = !0;
        else {
          if (!pl(e, n) && !(t.flags & 128)) return ((z = !1), ml(e, t, n));
          z = !!(e.flags & 131072);
        }
      } else ((z = !1), M && t.flags & 1048576 && ca(t, ta, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = co(t.elementType)), (t.type = e), typeof e == `function`))
              Hi(e)
                ? ((r = Dc(e, r)), (t.tag = 1), (t = Xc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Jc(null, t, e, r, n)));
            else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === fe) {
                  ((t.tag = 11), (t = Rc(null, t, e, r, n)));
                  break a;
                }
                if (a === he) {
                  ((t.tag = 14), (t = zc(null, t, e, r, n)));
                  break a;
                }
                if (a === de) {
                  ((t.tag = 10), (t.type = e), (t = dl(null, t, n)));
                  break a;
                }
              }
              throw ((t = Te(e) || e), Error(i(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Jc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (a = Dc(r, t.pendingProps)), Xc(e, t, r, a, n));
        case 3:
          a: {
            if ((Fe(t, t.stateNode.containerInfo), e === null))
              throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((a = o.element), Co(e, t), Ao(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Ea(t, N, r),
              r !== o.cache && ka(t, [N], n, !0),
              ko(),
              (r = s.element),
              o.isDehydrated)
            ) {
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Zc(e, t, r, n);
                break a;
              }
              if (r !== a) {
                ((a = Zi(Error(i(424)), t)), Sa(a), (t = Zc(e, t, r, n)));
                break a;
              }
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
              }
              for (
                j = lm(e.firstChild),
                  fa = t,
                  M = !0,
                  pa = null,
                  ma = !0,
                  n = bo(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
            } else {
              if ((ba(), r === a)) {
                t = fl(e, t, n);
                break a;
              }
              B(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            qc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : M || (t.stateNode = fp(t.type, t.pendingProps, Ne.current, t))
              : (t.memoizedState = Nm(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Le(t),
            e === null &&
              M &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, Ne.current)),
              (fa = t),
              (ma = !0),
              (a = j),
              Sp(t.type) ? ((um = a), (j = lm(r.firstChild))) : (j = a)),
            B(e, t, t.pendingProps.children, n),
            qc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              M &&
              ((a = r = j) &&
                ((r = rm(r, t.type, t.pendingProps, ma)),
                r === null
                  ? (a = !1)
                  : ((t.stateNode = r),
                    (fa = t),
                    (j = lm(r.firstChild)),
                    (ma = !1),
                    (a = !0))),
              a || ga(t)),
            Le(t),
            (a = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            pp(a, o) ? (r = null) : s !== null && pp(a, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((a = is(e, t, ss, null, null, n)), (sh._currentValue = a)),
            qc(e, t),
            B(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              M &&
              ((e = n = j) &&
                ((n = im(n, t.pendingProps, ma)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (fa = t), (j = null), (e = !0))),
              e || ga(t)),
            null
          );
        case 13:
          return tl(e, t, n);
        case 4:
          return (
            Fe(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = yo(t, null, r, n)) : B(e, t, r, n),
            t.child
          );
        case 11:
          return Rc(e, t, t.type, t.pendingProps, n);
        case 7:
          return ((r = t.pendingProps), qc(e, t), B(e, t, r, n), t.child);
        case 8:
          return (B(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (B(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return dl(e, t, n);
        case 9:
          return (
            (a = t.type._context),
            (r = t.pendingProps.children),
            Ma(t),
            (a = Na(a)),
            (r = r(a)),
            (t.flags |= 1),
            B(e, t, r, n),
            t.child
          );
        case 14:
          return zc(e, t, t.type, t.pendingProps, n);
        case 15:
          return Bc(e, t, t.type, t.pendingProps, n);
        case 19:
          return ul(e, t, n);
        case 31:
          return Kc(e, t, n);
        case 22:
          return Vc(e, t, n, t.pendingProps);
        case 24:
          return (
            Ma(t),
            (r = Na(N)),
            e === null
              ? ((a = $a()),
                a === null &&
                  ((a = G),
                  (o = za()),
                  (a.pooledCache = o),
                  o.refCount++,
                  o !== null && (a.pooledCacheLanes |= n),
                  (a = o)),
                (t.memoizedState = { parent: r, cache: a }),
                So(t),
                Ea(t, N, a))
              : ((e.lanes & n) !== 0 && (Co(e, t), Ao(t, null, null, n), ko()),
                (a = e.memoizedState),
                (o = t.memoizedState),
                a.parent === r
                  ? ((r = o.cache),
                    Ea(t, N, r),
                    r !== a.cache && ka(t, [N], n, !0))
                  : ((a = { parent: r, cache: r }),
                    (t.memoizedState = a),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = a),
                    Ea(t, N, r))),
            B(e, t, t.pendingProps.children, n),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (r = t.pendingProps),
            r.name != null && r.name !== `auto`
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : M && la(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : qc(e, t),
            B(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function gl(e) {
      e.flags |= 4;
    }
    function _l(e, t, n, r, i) {
      var a;
      if (
        ((a = !!(e.mode & 32)) &&
          (a =
            n === null
              ? Jm(t, r)
              : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
        a)
      ) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Ud()) e.flags |= 8192;
          else throw ((lo = ao), ro);
        }
      } else e.flags &= -16777217;
    }
    function vl(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Ud()) e.flags |= 8192;
        else throw ((lo = ao), ro);
      }
    }
    function yl(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : yt()), (e.lanes |= t), (dd |= t)));
    }
    function bl(e, t) {
      if (!M)
        switch (e.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n = e.tail, r = null; n !== null; )
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
            break;
          default:
            for (t = e.tail, n = null; t !== null; )
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
        }
    }
    function V(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 1206910976),
            (r |= i.flags & 1206910976),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function xl(e, t, n) {
      var r = t.pendingProps;
      switch ((ua(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (V(t), null);
        case 1:
          return (V(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Da(N),
            Ie(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (ya(t)
                ? gl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), xa())),
            V(t),
            null
          );
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (gl(t),
                o === null ? (V(t), _l(t, a, null, r, n)) : (V(t), vl(t, o)))
              : o
                ? o === e.memoizedState
                  ? (V(t), (t.flags &= -16777217))
                  : (gl(t), V(t), vl(t, o))
                : ((e = e.memoizedProps),
                  e !== r && gl(t),
                  V(t),
                  _l(t, a, e, r, n)),
            null
          );
        case 27:
          if (
            (Re(t),
            (n = Ne.current),
            (a = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && gl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (V(t), (t.subtreeFlags &= -33554433), null);
            }
            ((e = je.current),
              ya(t) ? _a(t, e) : ((e = hm(a, r, n)), (t.stateNode = e), gl(t)));
          }
          return (V(t), (t.subtreeFlags &= -33554433), null);
        case 5:
          if ((Re(t), (a = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && gl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (V(t), (t.subtreeFlags &= -33554433), null);
            }
            if (((o = je.current), ya(t))) _a(t, o);
            else {
              var s = lp(Ne.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    a,
                  );
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        a,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(a, { is: r.is })
                          : s.createElement(a);
                  }
              }
              ((o[jt] = t), (o[Mt] = r));
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((np(o, a, r), a)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && gl(t);
            }
          }
          return (
            V(t),
            (t.subtreeFlags &= -33554433),
            _l(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && gl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(i(166));
            if (((e = Ne.current), ya(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (a = fa),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    r = a.memoizedProps;
                }
              ((e[jt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || ga(t, !0));
            } else
              ((e = lp(e).createTextNode(r)), (e[jt] = t), (t.stateNode = e));
          }
          return (V(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = ya(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(i(557));
                e[jt] = t;
              } else
                (ba(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (e = !1));
            } else
              ((n = xa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (Wo(t), t) : (Wo(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return (V(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((a = ya(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (
                  ((a = t.memoizedState),
                  (a = a === null ? null : a.dehydrated),
                  !a)
                )
                  throw Error(i(317));
                a[jt] = t;
              } else
                (ba(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (a = !1));
            } else
              ((a = xa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (a = !0));
            if (!a) return t.flags & 256 ? (Wo(t), t) : (Wo(t), null);
          }
          return (
            Wo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (a = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (a = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== a && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                yl(t, t.updateQueue),
                V(t),
                null)
          );
        case 4:
          return (
            Ie(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            V(t),
            null
          );
        case 10:
          return (Da(t.type), V(t), null);
        case 19:
          if ((qo(t), (r = t.memoizedState), r === null)) return (V(t), null);
          if (((a = !!(t.flags & 128)), (o = r.rendering), o === null)) {
            if (a) bl(r, !1);
            else {
              if (Y !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = Jo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        bl(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        yl(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (Wi(n, e), (n = n.sibling));
                    return (
                      Ko(t, (Go.current & 1) | 2),
                      M && sa(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Ze() > _d &&
                ((t.flags |= 128), (a = !0), bl(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!a) {
              if (((e = Jo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (a = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  yl(t, e),
                  bl(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !o.alternate &&
                    !M)
                )
                  return (V(t), null);
              } else
                2 * Ze() - r.renderingStartTime > _d &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (a = !0), bl(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          if (r.tail !== null) {
            e = r.tail;
            a: {
              for (n = e; n !== null; ) {
                if (n.alternate !== null) {
                  n = !1;
                  break a;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Ze()),
              (e.sibling = null),
              (o = Go.current),
              (o = a ? (o & 1) | 2 : o & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || M
                ? Ko(t, o)
                : ((n = o), D(Ro, t), D(Go, n), zo === null && (zo = t)),
              M && sa(t, r.treeForkCount),
              e
            );
          }
          return (V(t), null);
        case 22:
        case 23:
          return (
            Wo(t),
            Lo(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (V(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : V(t),
            (n = t.updateQueue),
            n !== null && yl(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && E(Qa),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Da(N),
            V(t),
            null
          );
        case 25:
          return null;
        case 30:
          return ((t.flags |= 33554432), V(t), null);
      }
      throw Error(i(156, t.tag));
    }
    function Sl(e, t) {
      switch ((ua(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Da(N),
            Ie(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (Re(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Wo(t), t.alternate === null)) throw Error(i(340));
            ba();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Wo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(i(340));
            ba();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            qo(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return (Ie(), null);
        case 10:
          return (Da(t.type), null);
        case 22:
        case 23:
          return (
            Wo(t),
            Lo(),
            e !== null && E(Qa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (Da(N), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Cl(e, t) {
      switch ((ua(t), t.tag)) {
        case 3:
          (Da(N), Ie());
          break;
        case 26:
        case 27:
        case 5:
          Re(t);
          break;
        case 4:
          Ie();
          break;
        case 31:
          t.memoizedState !== null && Wo(t);
          break;
        case 13:
          Wo(t);
          break;
        case 19:
          qo(t);
          break;
        case 10:
          Da(t.type);
          break;
        case 22:
        case 23:
          (Wo(t), Lo(), e !== null && E(Qa));
          break;
        case 24:
          Da(N);
      }
    }
    function wl(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Tl(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function El(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          Mo(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function Dl(e, t, n) {
      ((n.props = Dc(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Ol(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              var i = e.stateNode,
                a = Ei(e.memoizedProps, i);
              ((i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)),
                (r = i.ref));
              break;
            case 7:
              if (e.stateNode === null) {
                var o = new Fp(e);
                (h(e.child, !1, Qp, o, void 0, void 0), (e.stateNode = o));
              }
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function kl(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Z(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Z(e, t, n);
          }
        else n.current = null;
      }
    }
    function Al(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function jl(e) {
      for (
        var t = e.return;
        t !== null && (Pl(t) && em(e.stateNode, t.stateNode), !Nl(t));
      )
        t = t.return;
    }
    function Ml(e) {
      for (
        var t = e.return;
        t !== null && (Pl(t) && tm(e.stateNode, t.stateNode), !Nl(t));
      )
        t = t.return;
    }
    function Nl(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Pl(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Fl(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Il(e, t, n) {
      try {
        var r = e.stateNode;
        (ip(r, e.type, n, t), (r[Mt] = t));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Ll(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function Rl(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Ll(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Sp(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function zl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(i, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(i),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = Dn)),
          Al(e, r),
          (A = !0));
      else if (
        i !== 4 &&
        (i === 27 &&
          (Al(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (zl(e, t, n, r), e = e.sibling; e !== null; )
          (zl(e, t, n, r), (e = e.sibling));
    }
    function Bl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          Al(e, r),
          (A = !0));
      else if (
        i !== 4 &&
        (i === 27 && (Al(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Bl(e, t, n, r), e = e.sibling; e !== null; )
          (Bl(e, t, n, r), (e = e.sibling));
    }
    function Vl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        (np(t, r, n), (t[jt] = e), (t[Mt] = n));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var Hl = !1,
      Ul = null;
    function Wl(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (Hl = !0);
    }
    var Gl = null;
    function Kl() {
      var e = Gl;
      return ((Gl = null), e);
    }
    var ql = 0;
    function Jl(e, t, n, r, i) {
      return ((ql = 0), Yl(e.child, t, n, r, i));
    }
    function Yl(e, t, n, r, i) {
      for (var a = !1; e !== null; ) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            (r.push(s), s.view && (a = !0));
          } else a || (Op(o).view && (a = !0));
          ((Hl = !0), Tp(o, ql === 0 ? t : t + `_` + ql, n), ql++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && i) || (Yl(e.child, t, n, r, i) && (a = !0)));
        e = e.sibling;
      }
      return a;
    }
    function Xl(e, t) {
      for (; e !== null; )
        (e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && t) || Xl(e.child, t)),
          (e = e.sibling));
    }
    function Zl(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Zl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(i(544));
            var n = t.name;
            ((t = Oi(t.default, t.share)),
              t !== `none` && (Jl(e, n, t, null, !1) || Xl(e.child, !1)));
          }
          e = e.sibling;
        }
    }
    function Ql(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = Ei(r, n),
          a = Oi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? Zl(e)
          : Jl(e, i, a, null, !1)
            ? (Zl(e), n.paired || t || Nd(e, r.onEnter))
            : Xl(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (Ql(e, t), (e = e.sibling));
      else Zl(e);
    }
    function $l(e) {
      if (Ul !== null && Ul.size !== 0) {
        var t = Ul;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = Oi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (Jl(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Nd(e, n.onShare))
                          : Xl(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              $l(e);
            }
            e = e.sibling;
          }
      }
    }
    function eu(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = Ei(t, e.stateNode),
          r = Ul === null ? void 0 : Ul.get(n),
          i = Oi(t.default, r === void 0 ? t.exit : t.share);
        (i !== `none` &&
          (Jl(e, n, i, null, !1)
            ? r === void 0
              ? Nd(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                Ul.delete(n),
                Nd(e, t.onShare))
            : Xl(e.child, !1)),
          Ul !== null && $l(e));
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (eu(e), (e = e.sibling));
      else Ul !== null && $l(e);
    }
    function tu(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = Ei(t, e.stateNode);
          ((t = Oi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && Jl(e, n, t, (e.memoizedState = []), !1));
        } else e.subtreeFlags & 33554432 && tu(e);
        e = e.sibling;
      }
    }
    function nu(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Xl(e.child, !1));
            }
            nu(e);
          }
          e = e.sibling;
        }
    }
    function ru(e) {
      if (e.tag === 30) ((e.stateNode.paired = null), Xl(e.child, !1), nu(e));
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (ru(e), (e = e.sibling));
      else nu(e);
    }
    function iu(e) {
      for (e = e.child; e !== null; )
        (e.tag === 30 ? Xl(e.child, !1) : e.subtreeFlags & 33554432 && iu(e),
          (e = e.sibling));
    }
    function au(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null; ) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && ql < a.length) {
            var l = a[ql],
              u = Op(c);
            (l.view || u.view) && (s = !0);
            var d;
            if ((d = !(e.flags & 4))) {
              if (u.clip) d = !0;
              else {
                d = l.rect;
                var f = u.rect;
                d =
                  d.y !== f.y ||
                  d.x !== f.x ||
                  d.height !== f.height ||
                  d.width !== f.width;
              }
            }
            (d && (e.flags |= 4),
              u.abs
                ? (u = !l.abs)
                : ((l = l.rect),
                  (u = u.rect),
                  (u = l.height !== u.height || l.width !== u.width)),
              u && (e.flags |= 32));
          } else e.flags |= 32;
          (e.flags & 4 && Tp(c, ql === 0 ? n : n + `_` + ql, i),
            (s && e.flags & 4) ||
              (Gl === null && (Gl = []),
              Gl.push(c, ql === 0 ? r : r + `_` + ql, t.memoizedProps)),
            ql++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : au(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function ou(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = Ei(n, r),
            a = Oi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else ((o = e.memoizedState), (e.memoizedState = null));
          r = e;
          var s = e.child;
          ((ql = 0),
            (i = au(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Nd(e, n.onUpdate)));
        } else e.subtreeFlags & 33554432 && ou(e, t);
        e = e.sibling;
      }
    }
    var su = !1,
      H = !1,
      cu = !1,
      lu = !1,
      uu = typeof WeakSet == `function` ? WeakSet : Set,
      du = null,
      fu = !1,
      pu = !1,
      mu = !1,
      hu = !1;
    function gu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = ni(e)), ri(e))) {
        if (`selectionStart` in e)
          var r = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            r = ((r = e.ownerDocument) && r.defaultView) || window;
            var i = r.getSelection && r.getSelection();
            if (i && i.rangeCount !== 0) {
              r = i.anchorNode;
              var a = i.anchorOffset,
                o = i.focusNode;
              i = i.focusOffset;
              try {
                (r.nodeType, o.nodeType);
              } catch {
                r = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === r && ++u === a && (c = s),
                    p === o && ++d === i && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              r = c === -1 || l === -1 ? null : { start: c, end: l };
            } else r = null;
          }
        r ||= { start: 0, end: 0 };
      } else r = null;
      for (
        cp = { focusedElem: e, selectionRange: r },
          gh = !1,
          n = (n & 335544064) === n,
          du = t,
          t = n ? 9270 : 1024;
        du !== null;
      ) {
        if (((e = du), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && eu(r[a]);
        if (e.alternate === null && e.flags & 2) (n && Wl(e), _u(n));
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              (r !== null && r.memoizedState === null && n && eu(r), _u(n));
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              (n && Wl(e), _u(n));
              continue;
            }
          }
          ((r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (du = r))
              : (n && tu(e), _u(n)));
        }
      }
      Ul = null;
    }
    function _u(e) {
      for (; du !== null; ) {
        var t = du,
          n = e,
          r = t.alternate,
          a = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (a & 1024 && r !== null) {
              ((n = void 0), (a = r.memoizedProps), (r = r.memoizedState));
              var o = t.stateNode;
              try {
                var s = Dc(t.type, a);
                ((n = o.getSnapshotBeforeUpdate(s, r)),
                  (o.__reactInternalSnapshotBeforeUpdate = n));
              } catch (e) {
                Z(t, t.return, e);
              }
            }
            break;
          case 3:
            if (a & 1024) {
              if (((r = t.stateNode.containerInfo), (n = r.nodeType), n === 9))
                nm(r);
              else if (n === 1)
                switch (r.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    nm(r);
                    break;
                  default:
                    r.textContent = ``;
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n &&
              r !== null &&
              ((n = Ei(r.memoizedProps, r.stateNode)),
              (a = t.memoizedProps),
              (a = Oi(a.default, a.update)),
              a !== `none` && Jl(r, n, a, (r.memoizedState = []), !0));
            break;
          default:
            if (a & 1024) throw Error(i(163));
        }
        if (((r = t.sibling), r !== null)) {
          ((r.return = t.return), (du = r));
          break;
        }
        du = t.return;
      }
    }
    function vu(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Lu(e, n), r & 4 && wl(5, n));
          break;
        case 1:
          if ((Lu(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = Dc(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                Z(n, n.return, e);
              }
            }
          }
          (r & 64 && El(n), r & 512 && Ol(n, n.return));
          break;
        case 3:
          if ((Lu(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              Mo(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Vl(n);
        case 26:
        case 5:
          (Lu(e, n), t === null && r & 4 && Fl(n), r & 512 && Ol(n, n.return));
          break;
        case 12:
          Lu(e, n);
          break;
        case 31:
          (Lu(e, n), r & 4 && Eu(e, n));
          break;
        case 13:
          (Lu(e, n),
            r & 4 && Du(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || su), !r)) {
            var a = (t !== null && t.memoizedState !== null) || H;
            ((t = su),
              (i = H),
              (su = r),
              (H = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), zu(e, n, r))
                : Lu(e, n),
              (su = t),
              (H = i));
          }
          break;
        case 30:
          (Lu(e, n), r & 512 && Ol(n, n.return));
          break;
        case 7:
          r & 512 && Ol(n, n.return);
        default:
          Lu(e, n);
      }
    }
    function yu(e, t) {
      for (e = e.child; e !== null; ) (bu(e, t), (e = e.sibling));
    }
    function bu(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              var r = n.style;
              typeof r.setProperty == `function`
                ? r.setProperty(`display`, `none`, `important`)
                : (r.display = `none`);
            } else {
              var i = e.stateNode,
                a = e.memoizedProps.style,
                o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
              i.style.display =
                o == null || typeof o == `boolean` ? `` : (`` + o).trim();
            }
          } catch (t) {
            Z(e, e.return, t);
          }
          xu(e, t);
          break;
        case 6:
          try {
            ((e.stateNode.nodeValue = t ? `` : e.memoizedProps), (A = !0));
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? wp(s, !0) : wp(e.stateNode, !1);
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && yu(e, t);
          break;
        default:
          yu(e, t);
      }
    }
    function xu(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          a: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                bu(n, r);
                break a;
              case 22:
                n.memoizedState === null && xu(n, r);
                break a;
              default:
                xu(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function Su(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Su(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Bt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var U = null,
      Cu = !1;
    function wu(e, t, n) {
      for (n = n.child; n !== null; ) (Tu(e, t, n), (n = n.sibling));
    }
    function Tu(e, t, n) {
      if (at && typeof at.onCommitFiberUnmount == `function`)
        try {
          at.onCommitFiberUnmount(it, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (H || kl(n, t),
            wu(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !H &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (H || kl(n, t), Ml(n));
          var r = U,
            i = Cu;
          (Sp(n.type) && ((U = n.stateNode), (Cu = !1)),
            wu(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (U = r),
            (Cu = i));
          break;
        case 5:
          (H || kl(n, t), Ml(n));
        case 6:
          if (
            (n.tag === 6 && Ml(n),
            (r = U),
            (i = Cu),
            (U = null),
            wu(e, t, n),
            (U = r),
            (Cu = i),
            U !== null)
          ) {
            if (Cu)
              try {
                ((U.nodeType === 9
                  ? U.body
                  : U.nodeName === `HTML`
                    ? U.ownerDocument.body
                    : U
                ).removeChild(n.stateNode),
                  (A = !0));
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                (U.removeChild(n.stateNode), (A = !0));
              } catch (e) {
                Z(n, t, e);
              }
          }
          break;
        case 18:
          U !== null &&
            (Cu
              ? ((e = U),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Hh(e))
              : Cp(U, n.stateNode));
          break;
        case 4:
          ((r = U),
            (i = Cu),
            (U = n.stateNode.containerInfo),
            (Cu = !0),
            wu(e, t, n),
            (U = r),
            (Cu = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Tl(2, n, t), H || Tl(4, n, t), wu(e, t, n));
          break;
        case 1:
          (H ||
            (kl(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Dl(n, t, r)),
            wu(e, t, n));
          break;
        case 21:
          wu(e, t, n);
          break;
        case 22:
          ((H = (r = H) || n.memoizedState !== null), wu(e, t, n), (H = r));
          break;
        case 30:
          (kl(n, t), wu(e, t, n));
          break;
        case 7:
          (H || kl(n, t), wu(e, t, n));
          break;
        default:
          wu(e, t, n);
      }
    }
    function Eu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function Du(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
    }
    function Ou(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new uu()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new uu()),
            t
          );
        default:
          throw Error(i(435, e.tag));
      }
    }
    function ku(e, t) {
      var n = Ou(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function Au(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var a = 0; a < r.length; a++) {
          var o = r[a],
            s = e,
            c = t,
            l = c;
          a: for (; l !== null; ) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  ((U = l.stateNode), (Cu = !1));
                  break a;
                }
                break;
              case 5:
                ((U = l.stateNode), (Cu = !1));
                break a;
              case 3:
              case 4:
                ((U = l.stateNode.containerInfo), (Cu = !0));
                break a;
            }
            l = l.return;
          }
          if (U === null) throw Error(i(160));
          (Tu(s, c, o),
            (U = null),
            (Cu = !1),
            (s = o.alternate),
            s !== null && (s.return = null),
            (o.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (Mu(t, e, n), (t = t.sibling));
    }
    var ju = null;
    function Mu(e, t, n) {
      var r = e.alternate,
        a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var o = 0; o < r.length; o++) {
              var s = r[o];
              s.ref.impl = s.nextImpl;
            }
          (Au(t, e, n),
            Nu(e),
            a & 4 && (Tl(3, e, e.return), wl(3, e), Tl(5, e, e.return)));
          break;
        case 1:
          (Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            a & 64 &&
              su &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t))))));
          break;
        case 26:
          if (
            ((o = ju),
            Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            a & 4)
          ) {
            if (
              ((a = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (su)
                    e.stateNode = fp(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e,
                    );
                  else {
                    a: {
                      ((t = e.type),
                        (n = e.memoizedProps),
                        (a = o.ownerDocument || o));
                      b: switch (t) {
                        case `title`:
                          ((r = a.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[Rt] ||
                              r[jt] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = a.createElement(t)),
                              a.head.insertBefore(
                                r,
                                a.querySelector(`head > title`),
                              )),
                            np(r, t, n),
                            (r[jt] = e),
                            Gt(r),
                            (t = r));
                          break a;
                        case `link`:
                          if (
                            (o = Gm(`link`, `href`, a).get(t + (n.href || ``)))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`href`) ===
                                  (n.href == null || n.href === ``
                                    ? null
                                    : n.href) &&
                                  r.getAttribute(`rel`) ===
                                    (n.rel == null ? null : n.rel) &&
                                  r.getAttribute(`title`) ===
                                    (n.title == null ? null : n.title) &&
                                  r.getAttribute(`crossorigin`) ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        case `meta`:
                          if (
                            (o = Gm(`meta`, `content`, a).get(
                              t + (n.content || ``),
                            ))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`content`) ===
                                  (n.content == null ? null : `` + n.content) &&
                                  r.getAttribute(`name`) ===
                                    (n.name == null ? null : n.name) &&
                                  r.getAttribute(`property`) ===
                                    (n.property == null ? null : n.property) &&
                                  r.getAttribute(`http-equiv`) ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  r.getAttribute(`charset`) ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        default:
                          throw Error(i(468, t));
                      }
                      ((r[jt] = e), Gt(r), (t = r));
                    }
                    e.stateNode = t;
                  }
                } else su || Km(o, e.type, e.stateNode);
              } else e.stateNode = Bm(o, n, e.memoizedProps);
            } else
              a === n
                ? n === null &&
                  e.stateNode !== null &&
                  Il(e, e.memoizedProps, r.memoizedProps)
                : (a === null
                    ? ((t = r.stateNode),
                      t === null || H || t.parentNode.removeChild(t))
                    : a.count--,
                  n === null
                    ? su || Km(o, e.type, e.stateNode)
                    : Bm(o, n, e.memoizedProps));
          }
          break;
        case 27:
          (Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            r !== null && a & 4 && Il(e, e.memoizedProps, r.memoizedProps));
          break;
        case 5:
          if (
            ((o = cu),
            (cu = !1),
            Au(t, e, n),
            (cu = o),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              (yn(t, ``), (A = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          (a & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Il(e, t, r === null ? t : r.memoizedProps)),
            a & 1024 && (lu = !0));
          break;
        case 6:
          if ((Au(t, e, n), Nu(e), a & 4)) {
            if (e.stateNode === null) throw Error(i(162));
            ((t = e.memoizedProps), (n = e.stateNode));
            try {
              ((n.nodeValue = t), (A = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((A = !1),
            (Wm = null),
            (o = ju),
            (ju = bm(t.containerInfo)),
            Au(t, e, n),
            (ju = o),
            Nu(e),
            a & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          (lu && ((lu = !1), Pu(e)), (A = !1));
          break;
        case 4:
          ((a = cu),
            (cu = su),
            (r = tn()),
            (o = ju),
            (ju = bm(e.stateNode.containerInfo)),
            Au(t, e, n),
            Nu(e),
            (ju = o),
            A && pu && (mu = !0),
            (A = r),
            (cu = a));
          break;
        case 12:
          (Au(t, e, n), Nu(e));
          break;
        case 31:
          (Au(t, e, n),
            Nu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 13:
          (Au(t, e, n),
            Nu(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (hd = Ze()),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 22:
          ((o = e.memoizedState !== null),
            (s = r !== null && r.memoizedState !== null));
          var c = su,
            l = H,
            u = cu;
          ((su = c || o),
            (cu = u || o),
            (H = l || s),
            Au(t, e, n),
            (H = l),
            (cu = u),
            (su = c),
            Nu(e),
            a & 8192 &&
              ((t = e.stateNode),
              (t._visibility = o ? t._visibility & -2 : t._visibility | 1),
              !o ||
                r === null ||
                s ||
                su ||
                H ||
                ((t = s || H),
                (n = su),
                (r = H),
                (su = o || su),
                (H = t),
                Ru(e, 2),
                (su = n),
                (H = r)),
              (!o && cu) || yu(e, o)),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), ku(e, n)))));
          break;
        case 19:
          (Au(t, e, n),
            Nu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 30:
          (a & 512 && (H || r === null || kl(r, r.return)),
            (a = tn()),
            (o = pu),
            (s = (n & 335544064) === n),
            (c = e.memoizedProps),
            (pu = s && Oi(c.default, c.update) !== `none`),
            Au(t, e, n),
            Nu(e),
            s && r !== null && A && (e.flags |= 4),
            (pu = o),
            (A = a));
          break;
        case 21:
          break;
        case 7:
          (a & 512 && (H || r === null || kl(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e));
        default:
          (Au(t, e, n), Nu(e));
      }
    }
    function Nu(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (Ll(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var a = e.return; a !== null; ) {
            if (Pl(a)) {
              var o = a.stateNode;
              r === null ? (r = [o]) : r.push(o);
            }
            if (Nl(a)) break;
            a = a.return;
          }
          var s = r;
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              Bl(e, Rl(e), c, s);
              break;
            case 5:
              var l = n.stateNode;
              (n.flags & 32 && (yn(l, ``), (n.flags &= -33)),
                Bl(e, Rl(e), l, s));
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              zl(e, Rl(e), u, s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Pu(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (Pu(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling));
        }
    }
    function Fu(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) (Iu(t, e), (t = t.sibling));
      else ou(t, !1);
    }
    function Iu(e, t) {
      var n = e.alternate;
      if (n === null) Ql(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((hu = fu = !1), Kl(), Fu(t, e), !fu && !mu)) {
              if (((e = Gl), e !== null))
                for (var r = 0; r < e.length; r += 3) {
                  n = e[r];
                  var i = e[r + 1];
                  (Ep(n, e[r + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                        {
                          duration: 0,
                          fill: `forwards`,
                          pseudoElement: `::view-transition-group(` + i + `)`,
                        },
                      ));
                }
              ((e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === `` &&
                  ((e.style.viewTransitionName = `none`),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(root)`,
                    },
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition`,
                    },
                  )),
                (hu = !0));
            }
            Gl = null;
            break;
          case 5:
            Fu(t, e);
            break;
          case 4:
            ((r = fu), (fu = !1), Fu(t, e), fu && (mu = !0), (fu = r));
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? Fu(t, e) : Ql(e, !1));
            break;
          case 30:
            ((r = fu), (i = Kl()), (fu = !1), Fu(t, e), fu && (e.flags |= 4));
            var a = e.memoizedProps,
              o = e.stateNode;
            ((t = Ei(a, o)), (o = Ei(n.memoizedProps, o)));
            var s = Oi(a.default, a.update);
            (s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (ql = 0),
                (t = au(e, n, t, o, s, a, !0)),
                ql !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Nd(e, e.memoizedProps.onUpdate), (Gl = i))
                : i !== null && (i.push.apply(i, Gl), (Gl = i)),
              (fu = e.flags & 32 ? !0 : r));
            break;
          default:
            Fu(t, e);
        }
    }
    function Lu(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          (vu(e, t.alternate, t), (t = t.sibling));
    }
    function Ru(e, t) {
      for (e = e.child; e !== null; ) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Tl(4, n, n.return), Ru(n, r));
            break;
          case 1:
            kl(n, n.return);
            var i = n.stateNode;
            (typeof i.componentWillUnmount == `function` && Dl(n, n.return, i),
              Ru(n, r));
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (kl(n, n.return), (n.tag !== 5 && n.tag !== 27) || Ml(n), Ru(n, r));
            break;
          case 6:
            Ml(n);
            break;
          case 26:
            (kl(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                H ||
                i.parentNode.removeChild(i),
              Ru(n, r));
            break;
          case 22:
            n.memoizedState === null && Ru(n, r);
            break;
          case 30:
            (kl(n, n.return), Ru(n, r));
            break;
          case 7:
            kl(n, n.return);
          default:
            Ru(n, r);
        }
        e = e.sibling;
      }
    }
    function zu(e, t, n) {
      for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags,
          s = !!(n & 1);
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (zu(i, a, n), wl(4, a));
            break;
          case 1:
            if (
              (zu(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                Z(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var c = r.stateNode;
              try {
                var l = i.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < l.length;
                    i++
                  )
                    jo(l[i], c);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            (s && o & 64 && El(a), Ol(a, a.return));
            break;
          case 27:
            n & 2 && Vl(a);
          case 5:
            ((a.tag !== 5 && a.tag !== 27) || jl(a),
              zu(i, a, n),
              s && r === null && o & 4 && Fl(a),
              Ol(a, a.return));
            break;
          case 6:
            jl(a);
            break;
          case 26:
            ((c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                su ||
                Km(bm(c.ownerDocument), a.type, c),
              zu(i, a, n),
              s && r === null && o & 4 && Fl(a),
              Ol(a, a.return));
            break;
          case 12:
            zu(i, a, n);
            break;
          case 31:
            (zu(i, a, n), s && o & 4 && Eu(i, a));
            break;
          case 13:
            (zu(i, a, n), s && o & 4 && Du(i, a));
            break;
          case 22:
            (a.memoizedState === null && zu(i, a, n), Ol(a, a.return));
            break;
          case 30:
            (zu(i, a, n), Ol(a, a.return));
            break;
          case 7:
            Ol(a, a.return);
          default:
            zu(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Bu(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && Ba(n)));
    }
    function Vu(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Ba(e)));
    }
    function Hu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null; ) (Uu(e, t, n, r), (t = t.sibling));
      else i && iu(t);
    }
    function Uu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        ru(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Hu(e, t, n, r), a & 2048 && wl(9, t));
          break;
        case 1:
          Hu(e, t, n, r);
          break;
        case 3:
          (Hu(e, t, n, r),
            i &&
              hu &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e),
              e.style.viewTransitionName === `root` &&
                (e.style.viewTransitionName = ``),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === `none` &&
                (e.style.viewTransitionName = ``)),
            a & 2048 &&
              ((a = null),
              t.alternate !== null && (a = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== a && (t.refCount++, a != null && Ba(a))));
          break;
        case 12:
          if (a & 2048) {
            (Hu(e, t, n, r), (a = t.stateNode));
            try {
              var o = t.memoizedProps,
                s = o.id,
                c = o.onPostCommit;
              typeof c == `function` &&
                c(
                  s,
                  t.alternate === null ? `mount` : `update`,
                  a.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              Z(t, t.return, e);
            }
          } else Hu(e, t, n, r);
          break;
        case 31:
          Hu(e, t, n, r);
          break;
        case 13:
          Hu(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((o = t.stateNode),
            (s = t.alternate),
            t.memoizedState === null
              ? (i && s !== null && s.memoizedState !== null && ru(t),
                o._visibility & 2
                  ? Hu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Wu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && ru(s),
                o._visibility & 2 ? Hu(e, t, n, r) : Gu(e, t)),
            a & 2048 && Bu(s, t));
          break;
        case 24:
          (Hu(e, t, n, r), a & 2048 && Vu(t.alternate, t));
          break;
        case 30:
          (i &&
            ((a = t.alternate),
            a !== null && (Xl(a.child, !0), Xl(t.child, !0))),
            Hu(e, t, n, r));
          break;
        default:
          Hu(e, t, n, r);
      }
    }
    function Wu(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null; ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Wu(a, o, s, c, i), wl(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Wu(a, o, s, c, i))
              : u._visibility & 2
                ? Wu(a, o, s, c, i)
                : Gu(a, o),
              i && l & 2048 && Bu(o.alternate, o));
            break;
          case 24:
            (Wu(a, o, s, c, i), i && l & 2048 && Vu(o.alternate, o));
            break;
          default:
            Wu(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Gu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Gu(n, r), i & 2048 && Bu(r.alternate, r));
              break;
            case 24:
              (Gu(n, r), i & 2048 && Vu(r.alternate, r));
              break;
            default:
              Gu(n, r);
          }
          t = t.sibling;
        }
    }
    var Ku = 8192;
    function qu(e, t, n) {
      if (e.subtreeFlags & Ku)
        for (e = e.child; e !== null; ) (Ju(e, t, n), (e = e.sibling));
    }
    function Ju(e, t, n) {
      switch (e.tag) {
        case 26:
          (qu(e, t, n),
            e.flags & Ku &&
              (e.memoizedState === null
                ? ((e = e.stateNode), (t & 335544128) === t && Zm(n, e))
                : Qm(n, ju, e.memoizedState, e.memoizedProps)));
          break;
        case 5:
          (qu(e, t, n),
            e.flags & Ku &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e)));
          break;
        case 3:
        case 4:
          var r = ju;
          ((ju = bm(e.stateNode.containerInfo)), qu(e, t, n), (ju = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Ku), (Ku = 16777216), qu(e, t, n), (Ku = r))
              : qu(e, t, n));
          break;
        case 30:
          if (
            (e.flags & Ku) !== 0 &&
            ((r = e.memoizedProps.name), r != null && r !== `auto`)
          ) {
            var i = e.stateNode;
            ((i.paired = null), Ul === null && (Ul = new Map()), Ul.set(r, i));
          }
          qu(e, t, n);
          break;
        default:
          qu(e, t, n);
      }
    }
    function Yu(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Xu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((du = r), $u(r, e));
          }
        Yu(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) (Zu(e), (e = e.sibling));
    }
    function Zu(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Xu(e), e.flags & 2048 && Tl(9, e, e.return));
          break;
        case 3:
          Xu(e);
          break;
        case 12:
          Xu(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Qu(e))
            : Xu(e);
          break;
        default:
          Xu(e);
      }
    }
    function Qu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((du = r), $u(r, e));
          }
        Yu(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Tl(8, t, t.return), Qu(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Qu(t)));
            break;
          default:
            Qu(t);
        }
        e = e.sibling;
      }
    }
    function $u(e, t) {
      for (; du !== null; ) {
        var n = du;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Tl(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            Ba(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (du = r));
        else
          a: for (n = e; du !== null; ) {
            r = du;
            var i = r.sibling,
              a = r.return;
            if ((Su(r), r === n)) {
              du = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (du = i));
              break a;
            }
            du = a;
          }
      }
    }
    var ed = {
        getCacheForType: function (e) {
          var t = Na(N),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return Na(N).controller.signal;
        },
      },
      td = typeof WeakMap == `function` ? WeakMap : Map,
      W = 0,
      G = null,
      K = null,
      q = 0,
      J = 0,
      nd = null,
      rd = !1,
      id = !1,
      ad = !1,
      od = 0,
      Y = 0,
      sd = 0,
      cd = 0,
      ld = 0,
      ud = 0,
      dd = 0,
      fd = null,
      pd = null,
      md = !1,
      hd = 0,
      gd = 0,
      _d = 1 / 0,
      vd = null,
      yd = null,
      X = 0,
      bd = null,
      xd = null,
      Sd = 0,
      Cd = 0,
      wd = null,
      Td = null,
      Ed = null,
      Dd = null,
      Od = null,
      kd = 0,
      Ad = null;
    function jd() {
      return W & 2 && q !== 0 ? q & -q : w.T === null ? Ot() : Pf();
    }
    function Md() {
      if (ud === 0) {
        if (!(q & 536870912) || M) {
          var e = ft;
          ((ft <<= 1), !(ft & 3932160) && (ft = 262144), (ud = e));
        } else ud = 536870912;
      }
      return ((e = Ro.current), e !== null && (e.flags |= 32), ud);
    }
    function Nd(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        (r === null && (r = n.ref = Pp(Ei(e.memoizedProps, n))),
          Dd === null && (Dd = []),
          Dd.push(t.bind(null, r)));
      }
    }
    function Pd(e, t, n) {
      (((e === G && (J === 2 || J === 9)) || e.cancelPendingCommit !== null) &&
        (Vd(e, 0), Rd(e, q, ud, !1)),
        xt(e, n),
        (!(W & 2) || e !== G) &&
          (e === G && (!(W & 2) && (cd |= n), Y === 4 && Rd(e, q, ud, !1)),
          Ef(e)));
    }
    function Fd(e, t, n) {
      if (W & 6) throw Error(i(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || gt(e, t),
        a = r ? Yd(e, t) : qd(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          id && !r && Rd(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !Ld(n))) {
          ((a = qd(e, t, !1)), (o = !1));
          continue;
        }
        if (a === 2) {
          if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
          if (s !== 0) {
            t = s;
            a: {
              var c = e;
              a = fd;
              var l = c.current.memoizedState.isDehydrated;
              if (
                (l && (Vd(c, s).flags |= 256),
                (s = qd(c, s, !1)),
                s !== 2 && s !== 6)
              ) {
                if (ad && !l) {
                  ((c.errorRecoveryDisabledLanes |= o), (cd |= o), (a = 4));
                  break a;
                }
                ((o = pd),
                  (pd = a),
                  o !== null &&
                    (pd === null ? (pd = o) : pd.push.apply(pd, o)));
              }
              a = s;
            }
            if (((o = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          (Vd(e, 0), Rd(e, t, 0, !0));
          break;
        }
        a: {
          switch (((r = e), (o = a), o)) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              Rd(r, t, ud, !rd);
              break a;
            case 2:
              pd = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((t & 62914560) === t && ((a = hd + 300 - Ze()), 10 < a)) {
            if ((Rd(r, t, ud, !rd), ht(r, 0, !0) !== 0)) break a;
            ((Sd = t),
              (r.timeoutHandle = gp(
                Id.bind(
                  null,
                  r,
                  n,
                  pd,
                  vd,
                  md,
                  t,
                  ud,
                  cd,
                  dd,
                  rd,
                  o,
                  `Throttled`,
                  -0,
                  0,
                ),
                a,
              )));
            break a;
          }
          Id(r, n, pd, vd, md, t, ud, cd, dd, rd, o, null, -0, 0);
        }
        break;
      } while (1);
      Ef(e);
    }
    function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      e.timeoutHandle = -1;
      var m = t.subtreeFlags,
        h = (a & 335544064) === a;
      if (
        ((d = null),
        (h || m & 8192 || (m & 16785408) == 16785408) &&
          ((d = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Dn,
          }),
          (Ul = null),
          Ju(t, a, d),
          h &&
            ((m = d),
            (h = e.containerInfo),
            (h = (h.nodeType === 9 ? h : h.ownerDocument)
              .__reactViewTransition),
            h != null &&
              (m.count++,
              (m.waitingForViewTransition = !0),
              (m = nh.bind(m)),
              h.finished.then(m, m))),
          (m =
            (a & 62914560) === a
              ? hd - Ze()
              : (a & 4194048) === a
                ? gd - Ze()
                : 0),
          (m = eh(d, m)),
          m !== null))
      ) {
        ((Sd = a),
          (e.cancelPendingCommit = m(
            nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
          )),
          Rd(e, a, o, !l));
        return;
      }
      nf(e, t, a, n, r, i, o, s, c, l, u, d);
    }
    function Ld(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Xr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Rd(e, t, n, r) {
      ((t = _t(e, t)),
        (t &= ~ld),
        (t &= ~cd),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i; ) {
        var a = 31 - st(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && Ct(e, n, t);
    }
    function zd() {
      return W & 6 ? !0 : (Df(0, !1), !1);
    }
    function Bd() {
      if (K !== null) {
        if (J === 0) var e = K.return;
        else ((e = K), (Ta = wa = null), us(e), (po = null), (mo = 0), (e = K));
        for (; e !== null; ) (Cl(e.alternate, e), (e = e.return));
        K = null;
      }
    }
    function Vd(e, t) {
      var n = e.timeoutHandle;
      return (
        n !== -1 && ((e.timeoutHandle = -1), _p(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (Sd = 0),
        Bd(),
        (G = e),
        (K = n = Ui(e.current, null)),
        (q = t),
        (J = 0),
        (nd = null),
        (rd = !1),
        (id = gt(e, t)),
        (ad = !1),
        (dd = ud = ld = cd = sd = Y = 0),
        (pd = fd = null),
        (md = !1),
        (od = _t(e, t)),
        Ni(),
        n
      );
    }
    function Hd(e, t) {
      ((P = null),
        (w.H = yc),
        t === no || t === io
          ? ((t = uo()), (J = 3))
          : t === ro
            ? ((t = uo()), (J = 4))
            : (J =
                t === Lc
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (nd = t),
        K === null && ((Y = 1), jc(e, Zi(t, e.current))));
    }
    function Ud() {
      var e = Ro.current;
      return e === null
        ? !0
        : (q & 4194048) === q
          ? zo === null
          : (q & 62914560) === q || q & 536870912
            ? e === zo
            : !1;
    }
    function Wd() {
      var e = w.H;
      return ((w.H = yc), e === null ? yc : e);
    }
    function Gd() {
      var e = w.A;
      return ((w.A = ed), e);
    }
    function Kd() {
      ((Y = 4),
        rd || ((q & 4194048) !== q && Ro.current !== null) || (id = !0),
        (!(sd & 134217727) && !(cd & 134217727)) ||
          G === null ||
          Rd(G, q, ud, !1));
    }
    function qd(e, t, n) {
      var r = W;
      W |= 2;
      var i = Wd(),
        a = Gd();
      ((G !== e || q !== t) && ((vd = null), Vd(e, t)), (t = !1));
      var o = Y;
      a: do
        try {
          if (J !== 0 && K !== null) {
            var s = K,
              c = nd;
            switch (J) {
              case 8:
                (Bd(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                Ro.current === null && (t = !0);
                var l = J;
                if (((J = 0), (nd = null), $d(e, s, c, l), n && id)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = J), (J = 0), (nd = null), $d(e, s, c, l));
            }
          }
          (Jd(), (o = Y));
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (Ta = wa = null),
        (W = r),
        (w.H = i),
        (w.A = a),
        K === null && ((G = null), (q = 0), Ni()),
        o
      );
    }
    function Jd() {
      for (; K !== null; ) Zd(K);
    }
    function Yd(e, t) {
      var n = W;
      W |= 2;
      var r = Wd(),
        a = Gd();
      G !== e || q !== t
        ? ((vd = null), (_d = Ze() + 500), Vd(e, t))
        : (id = gt(e, t));
      a: do
        try {
          if (J !== 0 && K !== null) {
            t = K;
            var o = nd;
            b: switch (J) {
              case 1:
                ((J = 0), (nd = null), $d(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (oo(o)) {
                  ((J = 0), (nd = null), Qd(t));
                  break;
                }
                ((t = function () {
                  ((J !== 2 && J !== 9) || G !== e || (J = 7), Ef(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                J = 7;
                break a;
              case 4:
                J = 5;
                break a;
              case 7:
                oo(o)
                  ? ((J = 0), (nd = null), Qd(t))
                  : ((J = 0), (nd = null), $d(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (K.tag) {
                  case 26:
                    s = K.memoizedState;
                  case 5:
                  case 27:
                    var c = K;
                    if (s ? Ym(s) : c.stateNode.complete) {
                      ((J = 0), (nd = null));
                      var l = c.sibling;
                      if (l !== null) K = l;
                      else {
                        var u = c.return;
                        u === null ? (K = null) : ((K = u), ef(u));
                      }
                      break b;
                    }
                }
                ((J = 0), (nd = null), $d(e, t, o, 5));
                break;
              case 6:
                ((J = 0), (nd = null), $d(e, t, o, 6));
                break;
              case 8:
                (Bd(), (Y = 6));
                break a;
              default:
                throw Error(i(462));
            }
          }
          Xd();
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        (Ta = wa = null),
        (w.H = r),
        (w.A = a),
        (W = n),
        K === null ? ((G = null), (q = 0), Ni(), Y) : 0
      );
    }
    function Xd() {
      for (; K !== null && !Ye(); ) Zd(K);
    }
    function Zd(e) {
      var t = hl(e.alternate, e, od);
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (K = t));
    }
    function Qd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Yc(n, t, t.pendingProps, t.type, void 0, q);
          break;
        case 11:
          t = Yc(n, t, t.pendingProps, t.type.render, t.ref, q);
          break;
        case 5:
          us(t);
          var r = t;
          r === fa &&
            (M
              ? (va(r), r.tag === 5 && r.stateNode != null && (j = r.stateNode))
              : (va(r), (M = !0)));
        default:
          (Cl(n, t), (t = K = Wi(t, od)), (t = hl(n, t, od)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (K = t));
    }
    function $d(e, t, n, r) {
      ((Ta = wa = null), us(t), (po = null), (mo = 0));
      var i = t.return;
      try {
        if (Ic(e, i, t, n, q)) {
          ((Y = 1), jc(e, Zi(n, e.current)), (K = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((K = i), t);
        ((Y = 1), jc(e, Zi(n, e.current)), (K = null));
        return;
      }
      t.flags & 32768
        ? (M || r === 1
            ? (e = !0)
            : id || q & 536870912
              ? (e = !1)
              : ((rd = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = Ro.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          tf(t, e))
        : ef(t);
    }
    function ef(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          tf(t, rd);
          return;
        }
        e = t.return;
        var n = xl(t.alternate, t, od);
        if (n !== null) {
          K = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          K = t;
          return;
        }
        K = t = e;
      } while (t !== null);
      Y === 0 && (Y = 5);
    }
    function tf(e, t) {
      do {
        var n = Sl(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (K = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          K = e;
          return;
        }
        K = e = n;
      } while (e !== null);
      ((Y = 6), (K = null));
    }
    function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do df();
      while (X !== 0);
      if (W & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        (e === G && ((K = G = null), (q = 0)),
          (xd = t),
          (bd = e),
          (Sd = n),
          (wd = a),
          (Td = r),
          rf(e, t, n, s, c, l, f));
      }
    }
    function rf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Cd = s),
        (s |= Mi),
        St(e, n, s, r, i, a),
        (Dd = null),
        (n & 335544064) === n
          ? ((Od = Ua(e)), (r = 10262))
          : ((Od = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(O, function () {
              return (ff(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Hl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        ((r = w.T), (w.T = null), (i = T.p), (T.p = 2), (a = W), (W |= 4));
        try {
          gu(e, t, n);
        } finally {
          ((W = a), (T.p = i), (w.T = r));
        }
      }
      ((X = 1),
        Hl
          ? (Ed = Mp(
              o,
              e.containerInfo,
              Od,
              sf,
              cf,
              of,
              lf,
              ff,
              af,
              null,
              null,
            ))
          : (sf(), cf(), lf()));
    }
    function af(e) {
      if (X !== 0) {
        var t = bd.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function of() {
      X === 3 && ((X = 0), Iu(xd, bd), (X = 4));
    }
    function sf() {
      if (X === 1) {
        X = 0;
        var e = bd,
          t = xd,
          n = Sd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          ((r = w.T), (w.T = null));
          var i = T.p;
          T.p = 2;
          var a = W;
          W |= 4;
          try {
            ((pu = mu = !1), Mu(t, e, n), (n = cp));
            var o = ni(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              ti(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && ri(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = ei(s, h),
                      v = ei(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((gh = !!sp), (cp = sp = null));
          } finally {
            ((W = a), (T.p = i), (w.T = r));
          }
        }
        ((e.current = t), (X = 2));
      }
    }
    function cf() {
      if (X === 2) {
        X = 0;
        var e = bd,
          t = xd,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = w.T), (w.T = null));
          var r = T.p;
          T.p = 2;
          var i = W;
          W |= 4;
          try {
            vu(e, t.alternate, t);
          } finally {
            ((W = i), (T.p = r), (w.T = n));
          }
        }
        X = 3;
      }
    }
    function lf() {
      if (X === 4 || X === 3) {
        X = 0;
        var e = Ed;
        ((Ed = null), Xe());
        var t = bd,
          n = xd,
          r = Sd,
          i = Td,
          a = (r & 335544064) === r ? 10262 : 10256;
        if (
          ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
            ? (X = 5)
            : ((X = 0), (xd = bd = null), uf(t, t.pendingLanes)),
          (a = t.pendingLanes),
          a === 0 && (yd = null),
          Dt(r),
          (n = n.stateNode),
          at && typeof at.onCommitFiberRoot == `function`)
        )
          try {
            at.onCommitFiberRoot(it, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          ((n = w.T), (a = T.p), (T.p = 2), (w.T = null));
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            ((w.T = n), (T.p = a));
          }
        }
        if (
          ((i = Dd),
          (o = Od),
          (Od = null),
          i !== null && ((Dd = null), o === null && (o = []), e !== null))
        )
          for (c = 0; c < i.length; c++)
            ((n = (0, i[c])(o)), n !== void 0 && e.finished.finally(n));
        (Sd & 3 && df(),
          Ef(t),
          (a = t.pendingLanes),
          r & 261930 && a & 42
            ? t === Ad
              ? kd++
              : ((kd = 0), (Ad = t))
            : ((kd = 0), (Ad = null)),
          Df(0, !1));
      }
    }
    function uf(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Ba(t)));
    }
    function df() {
      return (
        Ed !== null && (Ed.skipTransition(), (Ed = null)),
        sf(),
        cf(),
        lf(),
        ff()
      );
    }
    function ff() {
      if (X !== 5) return !1;
      var e = bd,
        t = Cd;
      Cd = 0;
      var n = Dt(Sd),
        r = w.T,
        a = T.p;
      try {
        ((T.p = 32 > n ? 32 : n), (w.T = null), (n = wd), (wd = null));
        var o = bd,
          s = Sd;
        if (((X = 0), (xd = bd = null), (Sd = 0), W & 6)) throw Error(i(331));
        var c = W;
        if (
          ((W |= 4),
          Zu(o.current),
          Uu(o, o.current, s, n),
          (W = c),
          Df(0, !1),
          at && typeof at.onPostCommitFiberRoot == `function`)
        )
          try {
            at.onPostCommitFiberRoot(it, o);
          } catch {}
        return !0;
      } finally {
        ((T.p = a), (w.T = r), uf(e, t));
      }
    }
    function pf(e, t, n) {
      ((t = Zi(n, t)),
        (t = Nc(e.stateNode, t, 2)),
        (e = To(e, t, 2)),
        e !== null && (xt(e, 2), Ef(e)));
    }
    function Z(e, t, n) {
      if (e.tag === 3) pf(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            pf(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (yd === null || !yd.has(r)))
            ) {
              ((e = Zi(n, e)),
                (n = Pc(2)),
                (r = To(t, n, 2)),
                r !== null && (Fc(n, r, t, e), xt(r, 2), Ef(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function mf(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new td();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((ad = !0), i.add(n), (e = hf.bind(null, e, t, n)), t.then(e, e));
    }
    function hf(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        G === e &&
          (q & n) === n &&
          (Y === 4 || (Y === 3 && (q & 62914560) === q && 300 > Ze() - hd)
            ? W & 2
              ? (ld |= n)
              : Vd(e, 0)
            : (ld |= n),
          dd === q && (dd = 0)),
        Ef(e));
    }
    function gf(e, t) {
      (t === 0 && (t = yt()), (e = Ii(e, t)), e !== null && (xt(e, t), Ef(e)));
    }
    function _f(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), gf(e, n));
    }
    function vf(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      (r !== null && r.delete(t), gf(e, n));
    }
    function yf(e, t) {
      return qe(e, t);
    }
    var bf = null,
      xf = null,
      Sf = !1,
      Cf = !1,
      wf = !1,
      Tf = 0;
    function Ef(e) {
      (e !== xf &&
        e.next === null &&
        (xf === null ? (bf = xf = e) : (xf = xf.next = e)),
        (Cf = !0),
        Sf || ((Sf = !0), Nf()));
    }
    function Df(e, t) {
      if (!wf && Cf) {
        wf = !0;
        do
          for (var n = !1, r = bf; r !== null; ) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - st(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                ((a = q),
                  (a = ht(
                    r,
                    r === G ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || gt(r, a) || ((n = !0), Mf(r, a)));
            }
            r = r.next;
          }
        while (n);
        wf = !1;
      }
    }
    function Of() {
      kf();
    }
    function kf() {
      Cf = Sf = !1;
      var e = 0;
      Tf !== 0 && hp() && (e = Tf);
      for (var t = Ze(), n = null, r = bf; r !== null; ) {
        var i = r.next,
          a = Af(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (bf = i) : (n.next = i),
            i === null && (xf = n))
          : ((n = r), (e !== 0 || a & 3) && (Cf = !0)),
          (r = i));
      }
      ((X !== 0 && X !== 5) || Df(e, !1), Tf !== 0 && (Tf = 0));
    }
    function Af(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - st(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = vt(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = G),
        (n = q),
        (n = ht(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (J === 2 || J === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && Je(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || gt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && Je(r), Dt(n))) {
          case 2:
          case 8:
            n = et;
            break;
          case 32:
            n = O;
            break;
          case 268435456:
            n = k;
            break;
          default:
            n = O;
        }
        return (
          (r = jf.bind(null, e)),
          (n = qe(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && Je(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function jf(e, t) {
      if (X !== 0 && X !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (df() && e.callbackNode !== n) return null;
      var r = q;
      return (
        (r = ht(
          e,
          e === G ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (Fd(e, r, t),
            Af(e, Ze()),
            e.callbackNode != null && e.callbackNode === n
              ? jf.bind(null, e)
              : null)
      );
    }
    function Mf(e, t) {
      if (df()) return null;
      Fd(e, t, !0);
    }
    function Nf() {
      bp(function () {
        W & 6 ? qe($e, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = Ka;
        (e === 0 && ((e = dt), (dt <<= 1), !(dt & 261888) && (dt = 256)),
          (Tf = e));
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : En(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[Mt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[Mt] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Jn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    ac(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = new FormData(i, o)),
                    ac(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var Lf = 0; Lf < Ci.length; Lf++) {
      var Rf = Ci[Lf];
      wi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    (wi(hi, `onAnimationEnd`),
      wi(gi, `onAnimationIteration`),
      wi(_i, `onAnimationStart`),
      wi(`dblclick`, `onDoubleClick`),
      wi(`focusin`, `onFocus`),
      wi(`focusout`, `onBlur`),
      wi(vi, `onTransitionRun`),
      wi(yi, `onTransitionStart`),
      wi(bi, `onTransitionCancel`),
      wi(xi, `onTransitionEnd`),
      Xt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Xt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Xt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Xt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Yt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Yt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Yt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Yt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Yt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Yt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var zf =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      Bf = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(zf),
      );
    function Vf(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ki(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ki(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[Pt];
      n === void 0 && (n = t[Pt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Gf(t, e, 2, !1), n.add(r));
    }
    function Hf(e, t, n) {
      var r = 0;
      (t && (r |= 4), Gf(n, e, r, t));
    }
    var Uf = `_reactListening` + Math.random().toString(36).slice(2);
    function Wf(e) {
      if (!e[Uf]) {
        ((e[Uf] = !0),
          qt.forEach(function (t) {
            t !== `selectionchange` &&
              (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Uf] || ((t[Uf] = !0), Hf(`selectionchange`, !1, t));
      }
    }
    function Gf(e, t, n, r) {
      switch (Ch(t)) {
        case 2:
          var i = _h;
          break;
        case 8:
          i = vh;
          break;
        default:
          i = yh;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !Ln ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Kf(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var s = r.tag;
          if (s === 3 || s === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (s === 4)
              for (s = r.return; s !== null; ) {
                var l = s.tag;
                if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; c !== null; ) {
              if (((s = Vt(c)), s === null)) return;
              if (((l = s.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = s;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      Pn(function () {
        var r = a,
          i = kn(n),
          s = [];
        a: {
          var c = Si.get(e);
          if (c !== void 0) {
            var l = Jn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Un(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = fr;
                break;
              case `focusin`:
                ((u = `focus`), (l = rr));
                break;
              case `focusout`:
                ((u = `blur`), (l = rr));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = rr;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = tr;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = nr;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = hr;
                break;
              case hi:
              case gi:
              case _i:
                l = ir;
                break;
              case xi:
                l = gr;
                break;
              case `scroll`:
              case `scrollend`:
                l = Xn;
                break;
              case `wheel`:
                l = _r;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = ar;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = pr;
                break;
              case `submit`:
                l = mr;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = vr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = Fn(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              s.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((l = e === `mouseover` || e === `pointerover`),
              (c = e === `mouseout` || e === `pointerout`),
              l &&
                n !== On &&
                (u = n.relatedTarget || n.fromElement) &&
                (Vt(u) || u[Nt]))
            )
              break a;
            (c || l) &&
              ((u =
                i.window === i
                  ? i
                  : (l = i.ownerDocument)
                    ? l.defaultView || l.parentWindow
                    : window),
              c
                ? ((l = n.relatedTarget || n.toElement),
                  (c = r),
                  (l = l ? Vt(l) : null),
                  l !== null &&
                    ((f = o(l)),
                    (d = l.tag),
                    l !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (l = null))
                : ((c = null), (l = r)),
              c !== l &&
                ((d = tr),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = pr),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = c == null ? u : Ut(c)),
                (h = l == null ? u : Ut(l)),
                (u = new d(g, m + `leave`, c, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Vt(i) === r &&
                  ((d = new d(p, m + `enter`, l, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = c && l ? re(c, l, Yf) : null),
                c !== null && Xf(s, u, c, d, !1),
                l !== null && f !== null && Xf(s, f, l, d, !0)));
          }
          a: {
            if (
              ((c = r ? Ut(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var _ = Rr;
            else if (Mr(c)) {
              if (zr) _ = Jr;
              else {
                _ = Kr;
                var v = Gr;
              }
            } else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && Cn(r.elementType) && (_ = Rr)
                  : (_ = qr));
            if ((_ &&= _(e, r))) {
              Nr(s, _, n, i);
              break a;
            }
            v && v(e, c, r);
          }
          switch (((v = r ? Ut(r) : window), e)) {
            case `focusin`:
              (Mr(v) || v.contentEditable === `true`) &&
                ((ai = v), (oi = r), (si = null));
              break;
            case `focusout`:
              si = oi = ai = null;
              break;
            case `mousedown`:
              ci = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((ci = !1), li(s, n, i));
              break;
            case `selectionchange`:
              if (ii) break;
            case `keydown`:
            case `keyup`:
              li(s, n, i);
          }
          var y;
          if (br)
            b: {
              switch (e) {
                case `compositionstart`:
                  var b = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  b = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  b = `onCompositionUpdate`;
                  break b;
              }
              b = void 0;
            }
          else
            Or
              ? Er(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          (b &&
            (Cr &&
              n.locale !== `ko` &&
              (Or || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && Or && (y = Hn())
                : ((zn = i),
                  (Bn = `value` in zn ? zn.value : zn.textContent),
                  (Or = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new or(b, e, null, n, i)),
              s.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = Dr(n)), y !== null && (b.data = y)))),
            (y = Sr ? kr(e, n) : Ar(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new or(`onBeforeInput`, `beforeinput`, null, n, i)),
                s.push({ event: v, listeners: b }),
                (v.data = y))),
            If(s, e, r, n, i));
        }
        Vf(s, t);
      });
    }
    function qf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Jf(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = Fn(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = Fn(e, t)),
            i != null && r.push(qf(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Yf(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xf(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = Fn(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = Fn(n, a)), l != null && o.push(qf(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Zf = /\r\n?/g,
      Qf = /\u0000|\uFFFD/g;
    function $f(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Zf,
          `
`,
        )
        .replace(Qf, ``);
    }
    function ep(e, t) {
      return ((t = $f(t)), $f(e) === t);
    }
    function $(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || yn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && yn(e, `` + r);
          else return;
          break;
        case `className`:
          rn(e, `class`, r);
          break;
        case `tabIndex`:
          rn(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          rn(e, n, r);
          break;
        case `style`:
          Sn(e, r, o);
          return;
        case `data`:
          if (t !== `object`) {
            rn(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = En(r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, a.name, a, null),
                  $(e, t, `formEncType`, a.formEncType, a, null),
                  $(e, t, `formMethod`, a.formMethod, a, null),
                  $(e, t, `formTarget`, a.formTarget, a, null))
                : ($(e, t, `encType`, a.encType, a, null),
                  $(e, t, `method`, a.method, a, null),
                  $(e, t, `target`, a.target, a, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = En(r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = Dn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = En(r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `credentialless`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), nn(e, `popover`, r));
          break;
        case `xlinkActuate`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          an(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          an(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          an(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          an(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          nn(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)
          )
            ((n = wn.get(n) || n), nn(e, n, r));
          else return;
      }
      A = !0;
    }
    function tp(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          Sn(e, r, o);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) yn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) yn(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = Dn);
          return;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          return;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (!Jt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((a = n.endsWith(`Capture`)),
                (o = n.slice(2, a ? n.length - 7 : void 0)),
                (t = e[Mt] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(o, t, a),
                typeof r == `function`)
              ) {
                (typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(o, r, a));
                break a;
              }
              ((A = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                    ? e.setAttribute(n, ``)
                    : nn(e, n, r));
            }
          return;
      }
      A = !0;
    }
    function np(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Q(`error`, e), Q(`load`, e));
          var r = !1,
            a = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    a = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(i(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          (a && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (o = s = a = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    a = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(i(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          mn(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in (Q(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(a) && ((c = n[a]), c != null))
              switch (a) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, a, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && gn(e, !!r, n, !0) : gn(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (Q(`invalid`, e), (o = a = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  a = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(i(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          vn(e, r, a, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < zf.length; r++) Q(zf[r], e);
          break;
        case `image`:
          (Q(`error`, e), Q(`load`, e));
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Q(`error`, e), Q(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(i(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (Cn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && tp(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    var rp = {};
    function ip(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var a = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  (m !== f && (A = !0), (o = m));
                  break;
                case `name`:
                  (m !== f && (A = !0), (a = m));
                  break;
                case `checked`:
                  (m !== f && (A = !0), (u = m));
                  break;
                case `defaultChecked`:
                  (m !== f && (A = !0), (d = m));
                  break;
                case `value`:
                  (m !== f && (A = !0), (s = m));
                  break;
                case `defaultValue`:
                  (m !== f && (A = !0), (c = m));
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(i(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          pn(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (a in r)
            if (
              ((o = r[a]),
              (l = n[a]),
              r.hasOwnProperty(a) && (o != null || l != null))
            )
              switch (a) {
                case `value`:
                  (o !== l && (A = !0), (p = o));
                  break;
                case `defaultValue`:
                  (o !== l && (A = !0), (c = o));
                  break;
                case `multiple`:
                  (o !== l && (A = !0), (s = o));
                default:
                  o !== l && $(e, t, a, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? gn(e, !!n, n ? [] : ``, !1) : gn(e, !!n, t, !0))
              : gn(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((a = n[c]),
              n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, a);
              }
          for (s in r)
            if (
              ((a = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (a != null || o != null))
            )
              switch (s) {
                case `value`:
                  (a !== o && (A = !0), (p = a));
                  break;
                case `defaultValue`:
                  (a !== o && (A = !0), (m = a));
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (a != null) throw Error(i(91));
                  break;
                default:
                  a !== o && $(e, t, s, a, r, o);
              }
          _n(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  (p !== m && (A = !0),
                    (e.selected =
                      p && typeof p != `function` && typeof p != `symbol`));
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(i(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (Cn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  tp(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  tp(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function ap(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function op() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && ap(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                ap(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var sp = null,
      cp = null;
    function lp(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function up(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function dp(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function fp(e, t, n, r) {
      return (
        (n = lp(n).createElement(e)),
        (n[jt] = r),
        (n[Mt] = t),
        np(n, e, t),
        Gt(n),
        n
      );
    }
    function pp(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var mp = null;
    function hp() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== mp && ((mp = e), !0)
        : ((mp = null), !1);
    }
    var gp = typeof setTimeout == `function` ? setTimeout : void 0,
      _p = typeof clearTimeout == `function` ? clearTimeout : void 0,
      vp = typeof Promise == `function` ? Promise : void 0,
      yp =
        typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp,
      bp =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : vp === void 0
            ? gp
            : function (e) {
                return vp.resolve(null).then(e).catch(xp);
              };
    function xp(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Sp(e) {
      return e === `head`;
    }
    function Cp(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Hh(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) _m(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), _m(n));
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[Rt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && _m(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Hh(t);
    }
    function wp(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function Tp(e, t, n) {
      if (
        ((t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``)),
        (e.style.viewTransitionName = t),
        n != null && (e.style.viewTransitionClass = n),
        (n = getComputedStyle(e)),
        n.display === `inline`)
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var r = 1;
        else
          for (var i = (r = 0); i < t.length; i++) {
            var a = t[i];
            0 < a.width && 0 < a.height && r++;
          }
        r === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? `inline-block` : `block`),
          (e.marginTop = `-` + n.paddingTop),
          (e.marginBottom = `-` + n.paddingBottom));
      }
    }
    function Ep(e, t) {
      ((e = e.style), (t = t.style));
      var n =
        t == null
          ? null
          : t.hasOwnProperty(`viewTransitionName`)
            ? t.viewTransitionName
            : t.hasOwnProperty(`view-transition-name`)
              ? t[`view-transition-name`]
              : null;
      ((e.viewTransitionName =
        n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        (n =
          t == null
            ? null
            : t.hasOwnProperty(`viewTransitionClass`)
              ? t.viewTransitionClass
              : t.hasOwnProperty(`view-transition-class`)
                ? t[`view-transition-class`]
                : null),
        (e.viewTransitionClass =
          n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        e.display === `inline-block` &&
          (t == null
            ? (e.display = e.margin = ``)
            : ((n = t.display),
              (e.display = n == null || typeof n == `boolean` ? `` : n),
              (n = t.margin),
              n == null
                ? ((n = t.hasOwnProperty(`marginTop`)
                    ? t.marginTop
                    : t[`margin-top`]),
                  (e.marginTop = n == null || typeof n == `boolean` ? `` : n),
                  (t = t.hasOwnProperty(`marginBottom`)
                    ? t.marginBottom
                    : t[`margin-bottom`]),
                  (e.marginBottom =
                    t == null || typeof t == `boolean` ? `` : t))
                : (e.margin = n))));
    }
    function Dp(e, t, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === `absolute` || t.position === `fixed`,
          clip:
            t.clipPath !== `none` ||
            t.overflow !== `visible` ||
            t.filter !== `none` ||
            t.mask !== `none` ||
            t.mask !== `none` ||
            t.borderRadius !== `0px`,
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= n.innerHeight &&
            e.left <= n.innerWidth,
        }
      );
    }
    function Op(e) {
      return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
    }
    function kp(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var n = getComputedStyle(e);
      return Dp(t, n, e);
    }
    function Ap(e) {
      return e.documentElement.clientHeight;
    }
    function jp(e) {
      (this.addEventListener(`load`, e), this.addEventListener(`error`, e));
    }
    function Mp(e, t, n, r, i, a, o, s, c) {
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var u = l.startViewTransition({
          update: function () {
            var t = l.defaultView,
              n = t.navigation && t.navigation.transition,
              o = l.fonts.status;
            r();
            var s = [];
            if (
              (o === `loaded` &&
                (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)),
              (o = s.length),
              e !== null)
            )
              for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
                var f = c[d];
                if (!f.complete) {
                  var p = f.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < t.innerHeight &&
                    p.left < t.innerWidth
                  ) {
                    if (((u += Xm(f)), u > $m)) {
                      s.length = o;
                      break;
                    }
                    ((f = new Promise(jp.bind(f))), s.push(f));
                  }
                }
              }
            if (0 < s.length)
              return (
                (t = Promise.race([
                  Promise.all(s),
                  new Promise(function (e) {
                    return setTimeout(e, 500);
                  }),
                ]).then(i, i)),
                (n ? Promise.allSettled([n.finished, t]) : t).then(a, a)
              );
            if ((i(), n)) return n.finished.then(a, a);
            a();
          },
          types: n,
        });
        l.__reactViewTransition = u;
        var d = [];
        return (
          u.ready.then(
            function () {
              for (
                var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0;
                t < e.length;
                t++
              ) {
                var n = e[t],
                  r = n.effect,
                  i = r.pseudoElement;
                if (i != null && i.startsWith(`::view-transition`)) {
                  (d.push(n), (n = r.getKeyframes()));
                  for (var a = (i = void 0), s = !0, c = 0; c < n.length; c++) {
                    var u = n[c],
                      f = u.width;
                    if (i === void 0) i = f;
                    else if (i !== f) {
                      s = !1;
                      break;
                    }
                    if (((f = u.height), a === void 0)) a = f;
                    else if (a !== f) {
                      s = !1;
                      break;
                    }
                    (delete u.width,
                      delete u.height,
                      u.transform === `none` && delete u.transform);
                  }
                  s &&
                    i !== void 0 &&
                    a !== void 0 &&
                    (r.setKeyframes(n),
                    (s = getComputedStyle(r.target, r.pseudoElement)),
                    s.width !== i || s.height !== a) &&
                    ((s = n[0]),
                    (s.width = i),
                    (s.height = a),
                    (s = n[n.length - 1]),
                    (s.width = i),
                    (s.height = a),
                    r.setKeyframes(n));
                }
              }
              o();
            },
            function (e) {
              l.__reactViewTransition === u && (l.__reactViewTransition = null);
              try {
                if (typeof e == `object` && e)
                  switch (e.name) {
                    case `InvalidStateError`:
                      (e.message ===
                        `View transition was skipped because document visibility state is hidden.` ||
                        e.message ===
                          `Skipping view transition because document visibility state has become hidden.` ||
                        e.message ===
                          `Skipping view transition because viewport size changed.` ||
                        e.message ===
                          `Transition was aborted because of invalid state`) &&
                        (e = null);
                  }
                e !== null && c(e);
              } finally {
                (r(), i(), o());
              }
            },
          ),
          u.finished.finally(function () {
            for (var e = 0; e < d.length; e++) d[e].cancel();
            (l.__reactViewTransition === u && (l.__reactViewTransition = null),
              s());
          }),
          u
        );
      } catch {
        return (r(), i(), o(), null);
      }
    }
    function Np(e, t) {
      ((this._scope = document.documentElement),
        (this._selector = `::view-transition-` + e + `(` + t + `)`));
    }
    ((Np.prototype.animate = function (e, t) {
      return (
        (t = typeof t == `number` ? { duration: t } : C({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (Np.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            n = e.getAnimations({ subtree: !0 }),
            r = [],
            i = 0;
          i < n.length;
          i++
        ) {
          var a = n[i].effect;
          a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
        }
        return r;
      }),
      (Np.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }));
    function Pp(e) {
      return {
        name: e,
        group: new Np(`group`, e),
        imagePair: new Np(`image-pair`, e),
        old: new Np(`old`, e),
        new: new Np(`new`, e),
      };
    }
    function Fp(e) {
      ((this._fragmentFiber = e),
        (this._observers = this._eventListeners = null));
    }
    Fp.prototype.addEventListener = function (e, t, n) {
      var r = null,
        i = null;
      if (
        !(
          n != null &&
          typeof n != `boolean` &&
          ((r = n.signal || null), r !== null && r.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var a = this._eventListeners;
        if (Bp(a, e, t, n) === -1) {
          var o = this,
            s = t;
          (n != null &&
            typeof n != `boolean` &&
            !0 === n.once &&
            (s = function (r) {
              (o.removeEventListener(e, t, n),
                typeof t == `function` ? t.call(this, r) : t.handleEvent(r));
            }),
            r !== null &&
              ((i = o.removeEventListener.bind(o, e, t, n)),
              r.addEventListener(`abort`, i, { once: !0 }),
              (i = r.removeEventListener.bind(r, `abort`, i))),
            (r = Rp(n)),
            a.push({
              type: e,
              listener: t,
              optionsOrUseCapture: n,
              attachedListener: s,
              cleanup: i,
            }),
            h(this._fragmentFiber.child, !1, Ip, e, s, r));
        }
        this._eventListeners = a;
      }
    };
    function Ip(e, t, n, r) {
      return (b(e).addEventListener(t, n, r), !1);
    }
    Fp.prototype.removeEventListener = function (e, t, n) {
      var r = this._eventListeners;
      if (r !== null && ((t = Bp(r, e, t, n)), t !== -1)) {
        var i = r[t];
        n = i.attachedListener;
        var a = i.cleanup;
        ((i = Rp(i.optionsOrUseCapture)),
          h(this._fragmentFiber.child, !1, Lp, e, n, i),
          r.splice(t, 1),
          a !== null && a());
      }
    };
    function Lp(e, t, n, r) {
      return (b(e).removeEventListener(t, n, r), !1);
    }
    function Rp(e) {
      return e != null &&
        typeof e != `boolean` &&
        (!0 === e.once || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function zp(e) {
      return e == null
        ? `c=0`
        : typeof e == `boolean`
          ? `c=` + (e ? `1` : `0`)
          : `c=` + (e.capture ? `1` : `0`);
    }
    function Bp(e, t, n, r) {
      if (e.length === 0) return -1;
      r = zp(r);
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r)
          return i;
      }
      return -1;
    }
    ((Fp.prototype.dispatchEvent = function (e) {
      var t = g(this._fragmentFiber);
      if (t === null) return !0;
      t = b(t);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !e.bubbles) {
        var r =
          t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
        if (n)
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.addEventListener(
              a.type,
              a.attachedListener,
              Rp(a.optionsOrUseCapture),
            );
          }
        if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
          for (i = 0; i < n.length; i++)
            ((a = n[i]),
              r.removeEventListener(
                a.type,
                a.attachedListener,
                Rp(a.optionsOrUseCapture),
              ));
        return (t.removeChild(r), e);
      }
      return t.dispatchEvent(e);
    }),
      (Fp.prototype.focus = function (e) {
        h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
      }));
    function Vp(e, t) {
      return e.tag !== 6 && ((e = b(e)), pm(e, t));
    }
    Fp.prototype.focusLast = function (e) {
      var t = [];
      h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
      for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
    };
    function Hp(e, t) {
      return (t.push(e), !1);
    }
    Fp.prototype.blur = function () {
      var e = g(this._fragmentFiber);
      e !== null &&
        ((e = b(e)),
        (e = lp(e).activeElement),
        e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
    };
    function Up(e, t) {
      return (
        e.tag !== 6 &&
        ((e = b(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1)
      );
    }
    Fp.prototype.observeUsing = function (e) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
    };
    function Wp(e, t) {
      return e.tag !== 6 && ((e = b(e)), t.observe(e), !1);
    }
    Fp.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        (t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0));
        for (var n = (t = 0); n < Kp.length; n++) {
          var r = Kp[n];
          r.fragmentInstance === this && r.observer === e
            ? e.unobserve(r.instance)
            : (Kp[t++] = r);
        }
        Kp.length = t;
      }
    };
    function Gp(e, t) {
      return e.tag !== 6 && ((e = b(e)), t.unobserve(e), !1);
    }
    var Kp = [],
      qp = !1;
    function Jp(e, t, n) {
      (Kp.push({ fragmentInstance: e, observer: t, instance: n }),
        qp ||
          ((qp = !0),
          mm(function () {
            qp = !1;
            var e = Kp;
            Kp = [];
            for (var t = 0; t < e.length; t++) {
              var n = e[t];
              n.observer.unobserve(n.instance);
            }
          })));
    }
    Fp.prototype.getClientRects = function () {
      var e = [];
      return (h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e);
    };
    function Yp(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        (n.selectNodeContents(e), t.push.apply(t, n.getClientRects()));
      } else ((e = b(e)), t.push.apply(t, e.getClientRects()));
      return !1;
    }
    ((Fp.prototype.getRootNode = function (e) {
      var t = g(this._fragmentFiber);
      return t === null ? this : b(t).getRootNode(e);
    }),
      (Fp.prototype.compareDocumentPosition = function (e) {
        var t = g(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
        var r = b(t);
        if (n.length === 0) {
          if (((n = r), _(this._fragmentFiber))) {
            a: {
              for (t = this._fragmentFiber.return; t !== null; ) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break a;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (n = t);
          }
          t = this._fragmentFiber;
          var i = (r = n.compareDocumentPosition(e));
          return (
            n === e
              ? (i = Node.DOCUMENT_POSITION_CONTAINS)
              : r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((n = v(t)[1]),
                n === null
                  ? (i = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = b(n).compareDocumentPosition(e)),
                    (i =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        ((t = b(n[0])), (i = b(n[n.length - 1])));
        var a = _(this._fragmentFiber) ? t.parentElement : r;
        if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        ((r =
          a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (a =
            a.compareDocumentPosition(i) &
            Node.DOCUMENT_POSITION_CONTAINED_BY));
        var o = t.compareDocumentPosition(e),
          s = i.compareDocumentPosition(e),
          c =
            o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            s & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (s =
            r &&
            a &&
            o & Node.DOCUMENT_POSITION_FOLLOWING &&
            s & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (r && t === e) || (a && i === e) || c || s
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!r && t === e) || (!a && i === e)
                ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                : o),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      }));
    function Xp(e, t, n, r, i) {
      var a = Vt(i);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!a))
          a: {
            for (; a !== null; ) {
              if (a.tag === 7 && (a === t || a.alternate === t)) {
                n = !0;
                break a;
              }
              a = a.return;
            }
            n = !1;
          }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a === null)
          return (
            (a = i.ownerDocument),
            i === a || i === a.documentElement || i === a.body
          );
        a: {
          for (a = t, t = g(t); a !== null; ) {
            if (
              !(
                (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
                (a !== t && a.alternate !== t)
              )
            ) {
              a = !0;
              break a;
            }
            a = a.return;
          }
          a = !1;
        }
        return a;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!a) &&
            !(t = a === n) &&
            ((t = re(n, a, S)),
            t === null
              ? (t = !1)
              : (h(t, !0, te, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((t = !!a) &&
              !(t = a === r) &&
              ((t = re(r, a, S)),
              t === null
                ? (t = !1)
                : (h(t, !0, ne, a, r),
                  (a = x),
                  (ee = x = null),
                  (t = a !== null))),
            t)
          : !1;
    }
    function Zp(e, t) {
      var n = e.ownerDocument.createRange();
      (n.selectNodeContents(e),
        (e = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight,
        ));
    }
    Fp.prototype.scrollIntoView = function (e) {
      if (typeof e == `object`) throw Error(i(566));
      var t = [];
      h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
      var n = !1 !== e;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        if (
          ((r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1]),
          r === null)
        )
          return;
        if (r.tag === 6) {
          ((e = b(r)), Zp(e, n));
          return;
        }
        if (((r = b(r)), r.nodeType !== 9)) {
          if (r.nodeType === 11) {
            ((n = `host` in r ? r.host : null),
              n !== null && n.scrollIntoView(e));
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length); ) {
        var a = t[r];
        (a.tag === 6 ? ((a = b(a)), Zp(a, n)) : b(a).scrollIntoView(e),
          (r += n ? -1 : 1));
      }
    };
    function Qp(e, t) {
      return ((e = b(e)), $p(e, t), !1);
    }
    function $p(e, t) {
      ((e.reactFragments ??= new Set()), e.reactFragments.add(t));
    }
    function em(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.addEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            for (var r = 0, i = 0; i < Kp.length; i++) {
              var a = Kp[i];
              (a.fragmentInstance !== t ||
                a.observer !== n ||
                a.instance !== e) &&
                (Kp[r++] = a);
            }
            ((Kp.length = r), n.observe(e));
          }),
        $p(e, t));
    }
    function tm(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.removeEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nm(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (nm(n), Bt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function rm(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[Rt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lm(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function im(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function am(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function om(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sm(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cm(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function lm(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var um = null;
    function dm(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lm(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function fm(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pm(e, t) {
      function n() {
        r = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var r = !1;
      try {
        (e.ownerDocument.addEventListener(`focus`, n, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t));
      } finally {
        e.ownerDocument.removeEventListener(`focus`, n, !0);
      }
      return r;
    }
    function mm(e) {
      yp(function () {
        yp(function (t) {
          return e(t);
        });
      });
    }
    function hm(e, t, n) {
      switch (((t = lp(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(i(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(i(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      (n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === Dn && (e.onclick = null),
        Bt(e));
    }
    function _m(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Bt(e);
    }
    var vm = new Map(),
      ym = new Set();
    function bm(e) {
      if (typeof e.getRootNode == `function`) {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var xm = T.d;
    T.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = zd();
      return e || t;
    }
    function Cm(e) {
      var t = Ht(e);
      t !== null && t.tag === 5 && t.type === `form` ? sc(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = fn(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              Gt(t),
              r.head.appendChild(t))));
      }
    }
    function Em(e) {
      (xm.D(e), Tm(`dns-prefetch`, e, null));
    }
    function Dm(e, t) {
      (xm.C(e, t), Tm(`preconnect`, e, t));
    }
    function Om(e, t, n) {
      xm.L(e, t, n);
      var r = wm;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + fn(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + fn(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + fn(n.imageSizes) + `"]`))
          : (i += `[href="` + fn(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Pm(e);
            break;
          case `script`:
            a = Rm(e);
        }
        if (
          !(
            vm.has(a) ||
            ((e = C(
              {
                rel: `preload`,
                href: t === `image` && n && n.imageSrcSet ? void 0 : e,
                as: t,
              },
              n,
            )),
            vm.set(a, e),
            r.querySelector(i) !== null ||
              (t === `style` && r.querySelector(Fm(a))) ||
              (t === `script` && r.querySelector(zm(a))))
          )
        ) {
          var o = r.createElement(`link`);
          (np(o, `link`, e),
            t === `style` &&
              ((o[zt] = !0),
              (o.onload = o.onerror =
                function () {
                  Kt(o);
                })),
            Gt(o),
            r.head.appendChild(o));
        }
      }
    }
    function km(e, t) {
      xm.m(e, t);
      var n = wm;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            fn(r) +
            `"][href="` +
            fn(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Rm(e);
        }
        if (
          !vm.has(a) &&
          ((e = C({ rel: `modulepreload`, href: e }, t)),
          vm.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(zm(a))) return;
          }
          ((r = n.createElement(`link`)),
            np(r, `link`, e),
            Gt(r),
            n.head.appendChild(r));
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Wt(r).hoistableStyles,
          a = Pm(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            ((e = C({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n));
            var c = (o = r.createElement(`link`));
            (Gt(c),
              np(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Vm(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function jm(e, t) {
      xm.X(e, t);
      var n = wm;
      if (n && e) {
        var r = Wt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = C({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Gt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Mm(e, t) {
      xm.M(e, t);
      var n = wm;
      if (n && e) {
        var r = Wt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = C({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Gt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var a = (a = Ne.current) ? bm(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Wt(a).hoistableStyles),
              (r = t.get(n)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                t.set(n, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Pm(n.href);
            var o = Wt(a).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((a = a.ownerDocument || a),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = a.querySelector(Fm(e)))
                  ? o._p || ((s.instance = o), (s.state.loading = 5))
                  : ((o = vm.get(e)),
                    o ||
                      ((o = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, o)),
                    Lm(a, e, o, s.state))),
              t && r === null)
            )
              throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((n = Rm(n)),
                (t = Wt(a).hoistableScripts),
                (r = t.get(n)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(n, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(i(444, e));
      }
    }
    function Pm(e) {
      return `href="` + fn(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return C({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[zt]) {
          r.loading = 1;
          return;
        }
      } else
        ((t = e.createElement(`link`)),
          (t[zt] = !0),
          (t.onload = t.onerror = Kt.bind(null, t)),
          np(t, `link`, n),
          Gt(t),
          e.head.appendChild(t));
      ((r.preload = t),
        t.addEventListener(`load`, function () {
          return (r.loading |= 1);
        }),
        t.addEventListener(`error`, function () {
          return (r.loading |= 2);
        }));
    }
    function Rm(e) {
      return `[src="` + fn(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + fn(n.href) + `"]`);
            if (r) return ((t.instance = r), Gt(r), r);
            var a = C({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Gt(r),
              np(r, `style`, a),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            a = Pm(n.href);
            var o = e.querySelector(Fm(a));
            if (o) return ((t.state.loading |= 4), (t.instance = o), Gt(o), o);
            ((r = Im(n)),
              (a = vm.get(a)) && Hm(r, a),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Gt(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              np(o, `link`, r),
              (t.state.loading |= 4),
              Vm(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Rm(n.src)),
              (a = e.querySelector(zm(o)))
                ? ((t.instance = a), Gt(a), a)
                : ((r = n),
                  (a = vm.get(o)) && ((r = C({}, n)), Um(r, a)),
                  (e = e.ownerDocument || e),
                  (a = e.createElement(`script`)),
                  Gt(a),
                  np(a, `link`, r),
                  e.head.appendChild(a),
                  (t.instance = a))
            );
          case `void`:
            return null;
          default:
            throw Error(i(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Vm(r, n.precedence, e));
      return t.instance;
    }
    function Vm(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Hm(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Um(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Wm = null;
    function Gm(e, t, n) {
      if (Wm === null) {
        var r = new Map(),
          i = (Wm = new Map());
        i.set(n, r);
      } else ((i = Wm), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[Rt] ||
            a[jt] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Km(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function qm(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled),
                typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Jm(e, t) {
      return (
        e === `img` &&
        t.src != null &&
        t.src !== `` &&
        t.onLoad == null &&
        t.loading !== `lazy`
      );
    }
    function Ym(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Xm(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Zm(e, t) {
      typeof t.decode == `function` &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Xm(t)), e.suspenseyImages.push(t)),
        (e = rh.bind(e)),
        t.decode().then(e, e));
    }
    function Qm(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Pm(r.href),
            a = t.querySelector(Fm(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = nh.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Gt(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            Gt(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            np(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = nh.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var $m = 0;
    function eh(e, t) {
      return (
        e.stylesheets && e.count === 0 && ah(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && ah(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > $m ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function th(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) ah(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          ((e.unsuspend = null), t());
        }
      }
    }
    function nh() {
      (this.count--, th(this));
    }
    function rh() {
      (this.imgCount--, th(this));
    }
    var ih = null;
    function ah(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (ih = new Map()),
          t.forEach(oh, e),
          (ih = null),
          nh.call(e)));
    }
    function oh(e, t) {
      if (!(t.state.loading & 4)) {
        var n = ih.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), ih.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = nh.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var sh = {
      $$typeof: de,
      Provider: null,
      Consumer: null,
      _currentValue: De,
      _currentValue2: De,
      _threadCount: 0,
    };
    function ch(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = bt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = bt(0)),
        (this.hiddenUpdates = bt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ch(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = Vi(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = za()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        So(a),
        e
      );
    }
    function uh(e) {
      return e ? ((e = zi), e) : zi;
    }
    function dh(e, t, n, r, i, a) {
      ((i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = wo(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = To(e, r, t)),
        n !== null && (Pd(n, e, t), Eo(n, e, t)));
    }
    function fh(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ph(e, t) {
      (fh(e, t), (e = e.alternate) && fh(e, t));
    }
    function mh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Ii(e, 67108864);
        (t !== null && Pd(t, e, 67108864), ph(e, 67108864));
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = jd();
        t = Et(t);
        var n = Ii(e, t);
        (n !== null && Pd(n, e, t), ph(e, t));
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = w.T;
      w.T = null;
      var a = T.p;
      try {
        ((T.p = 2), yh(e, t, n, r));
      } finally {
        ((T.p = a), (w.T = i));
      }
    }
    function vh(e, t, n, r) {
      var i = w.T;
      w.T = null;
      var a = T.p;
      try {
        ((T.p = 8), yh(e, t, n, r));
      } finally {
        ((T.p = a), (w.T = i));
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) (Kf(e, t, r, xh, n), Mh(e, r));
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null; ) {
            var a = Ht(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = mt(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - st(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (Ef(a), !(W & 6) && ((_d = Ze() + 500), Df(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = Ii(a, 2)), s !== null && Pd(s, a, 2), zd(), ph(a, 2));
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return ((e = kn(e)), Sh(e));
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Vt(e)), e !== null)) {
        var t = o(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = s(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((xh = e), null);
    }
    function Ch(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `fullscreenerror`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `resize`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Qe()) {
            case $e:
              return 2;
            case et:
              return 8;
            case O:
            case tt:
              return 32;
            case k:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var wh = !1,
      Th = null,
      Eh = null,
      Dh = null,
      Oh = new Map(),
      kh = new Map(),
      Ah = [],
      jh =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Mh(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          Th = null;
          break;
        case `dragenter`:
        case `dragleave`:
          Eh = null;
          break;
        case `mouseover`:
        case `mouseout`:
          Dh = null;
          break;
        case `pointerover`:
        case `pointerout`:
          Oh.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          kh.delete(t.pointerId);
      }
    }
    function Nh(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Ht(t)), t !== null && mh(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ph(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((Th = Nh(Th, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((Eh = Nh(Eh, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((Dh = Nh(Dh, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Fh(e) {
      var t = Vt(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = s(n)), t !== null)) {
              ((e.blockedOn = t),
                kt(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                kt(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ih(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = bh(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((On = r), n.target.dispatchEvent(r), (On = null));
        } else return ((t = Ht(n)), t !== null && mh(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Lh(e, t, n) {
      Ih(e) && n.delete(t);
    }
    function Rh() {
      ((wh = !1),
        Th !== null && Ih(Th) && (Th = null),
        Eh !== null && Ih(Eh) && (Eh = null),
        Dh !== null && Ih(Dh) && (Dh = null),
        Oh.forEach(Lh),
        kh.forEach(Lh));
    }
    function zh(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        wh ||
          ((wh = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
    }
    var Bh = null;
    function Vh(e) {
      Bh !== e &&
        ((Bh = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Bh === e && (Bh = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (Sh(r || n) === null) continue;
              break;
            }
            var a = Ht(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              ac(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Hh(e) {
      function t(t) {
        return zh(t, e);
      }
      (Th !== null && zh(Th, e),
        Eh !== null && zh(Eh, e),
        Dh !== null && zh(Dh, e),
        Oh.forEach(t),
        kh.forEach(t));
      for (var n = 0; n < Ah.length; n++) {
        var r = Ah[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Ah.length && ((n = Ah[0]), n.blockedOn === null); )
        (Fh(n), n.blockedOn === null && Ah.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[Mt] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[Mt] || null))) s = o.formAction;
              else if (Sh(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Vh(n));
          }
        }
    }
    function Uh() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Wh(e) {
      this._internalRoot = e;
    }
    ((Gh.prototype.render = Wh.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(i(409));
        var n = t.current;
        dh(n, jd(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (dh(e.current, 2, null, e, null, null), zd(), (t[Nt] = null));
          }
        }));
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = Ot();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        (Ah.splice(n, 0, e), n === 0 && Fh(e));
      }
    };
    var Kh = n.version;
    if (Kh !== `19.3.0`) throw Error(i(527, Kh, `19.3.0`));
    T.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : p(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.0`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: w,
      reconcilerVersion: `19.3.0`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          ((it = Jh.inject(qh)), (at = Jh));
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!a(e)) throw Error(i(299));
      var n = !1,
        r = ``,
        o = Oc,
        s = kc,
        c = Ac;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh)),
        (e[Nt] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  g = o((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = h()));
  }),
  _ = c(u(), 1),
  v = c(g(), 1),
  y = {
    p14d13600: `M793.593 862.845C796.137 867.607 797.221 872.773 798.726 877.913C799.551 880.732 800.974 883.501 800.812 886.509C800.596 890.491 798.401 893.702 795.056 895.696C790.353 898.501 784.39 899.933 779.252 901.79C773.554 903.849 767.829 905.837 762.118 907.857C750.953 911.807 739.841 916.296 728.512 919.74C719.592 922.451 713.098 913.663 708.986 907C705.921 902.035 703.316 896.732 701.03 891.365C699.315 887.337 702.615 881.394 706.848 880.576C713.821 879.227 720.774 877.761 727.703 876.199C739.835 873.466 751.462 868.833 763.198 864.781C766.93 863.493 770.663 862.204 774.395 860.916C778.892 859.363 784.564 856.496 789.269 858.594C796.405 861.777 795.116 870.966 788.854 874.057C784.005 876.45 778.715 877.987 773.612 879.749C761.055 884.084 748.51 889.31 735.583 892.425C727.731 894.318 719.773 895.79 711.819 897.182C713.758 893.585 715.697 889.989 717.636 886.393C718.927 889.521 720.448 892.561 722.091 895.517C723.374 897.825 724.773 900.05 726.334 902.18C726.476 902.374 727.71 903.898 726.897 902.948C726.111 902.03 727.284 903.346 727.478 903.515C727.913 903.894 728.347 904.241 728.796 904.601C728.028 903.986 727.507 903.87 728.705 904.326C726.545 904.209 724.385 904.091 722.224 903.973C733.492 900.09 744.759 896.208 756.028 892.328C761.66 890.389 767.283 888.419 772.928 886.515C775.487 885.653 778.054 884.813 780.618 883.963C781.9 883.538 783.185 883.119 784.465 882.688C785.17 882.464 785.871 882.227 786.567 881.975C787.872 881.332 787.666 881.562 785.948 882.667C785.504 883.95 785.061 885.233 784.618 886.516C784.975 884.53 783.056 880.638 782.554 878.575C781.621 874.735 780.887 870.872 780.221 866.977C778.833 858.864 789.892 855.92 793.593 862.845Z`,
    p19043600: `M807 1326.94C786.175 1325.2 765.346 1323.47 744.481 1322.24C683.199 1318.63 621.634 1319.39 560.47 1324.51C558.493 1324.68 556.171 1325.06 555.312 1326.77C554.649 1328.09 555.17 1329.65 555.698 1331.02C564.891 1354.98 574.083 1378.93 583.276 1402.89C584.503 1406.08 585.904 1409.5 588.88 1411.38C590.937 1412.67 593.465 1413.05 595.905 1413.39C658.891 1422.18 721.877 1430.97 784.863 1439.76C787.168 1440.08 789.804 1440.32 791.549 1438.84C793.066 1437.56 793.35 1435.44 793.534 1433.52`,
    p1a7c7980: `M895.809 641.685C888.639 642.163 881.382 640.212 874.311 639.086C867.417 637.989 860.492 637.105 853.555 636.334C841.543 635 829.476 634.182 817.395 633.878C793.432 633.274 769.172 634.961 745.524 638.926C738.948 640.028 732.393 641.244 725.872 642.639C722.396 643.382 718.929 644.171 715.474 645.005C710.979 646.091 706.958 647.401 702.272 646.884C698.687 646.488 695.568 644.17 694.455 640.664C693.449 637.493 694.035 632.981 696.99 630.886C699.262 629.274 701.279 627.847 703.973 627.07C705.429 626.65 706.93 626.334 708.403 625.982C711.362 625.274 714.329 624.602 717.303 623.964C723.253 622.689 729.233 621.554 735.235 620.561C748.633 618.344 762.158 616.747 775.708 615.871C800.799 614.25 826.163 614.87 851.126 617.918C858.849 618.861 866.545 620.038 874.194 621.47C882.904 623.1 891.973 624.53 899.797 628.846C902.453 630.31 903.579 633.993 902.713 636.803C901.735 639.974 898.905 641.48 895.809 641.686V641.685Z`,
    p1cf4df00: `M0.000114646 1375.9L0.000168315 148.096C123.339 148.096 177.145 91.2951 177.145 7.74324e-06L1137.86 4.97372e-05C1137.86 103.114 1205.8 148.096 1315 148.096L1315 1375.9C1191.66 1375.9 1137.86 1432.71 1137.86 1524L177.145 1524C177.145 1420.89 109.072 1375.9 0.000114646 1375.9ZM48.3324 187.298L48.3324 1336.7C140.056 1345.92 213.01 1406.91 224.033 1483.59L1090.97 1483.59C1101.99 1406.91 1174.94 1345.92 1266.67 1336.7L1266.67 187.298C1174.94 178.083 1101.99 117.092 1090.97 40.4086L224.033 40.4086C213.013 117.092 140.058 178.083 48.3324 187.298Z`,
    p22972700: `M762 1440C742.781 1406.78 717.251 1353.22 698.033 1320C677.323 1345.91 643.479 1407.94 626 1436.14C662.897 1438.79 725.717 1432.77 762 1440`,
    p23d2cc00: `M44 37.0001H1272.35V1482H44V37.0001Z`,
    p25dab1a0: `M484.376 907.752L440.508 914.742C324.287 719.466 217.241 539.639 136.071 345.635C190.87 291.202 386.27 174.634 756.819 196.466C1008.26 211.281 1112.47 294.119 1114.67 301.044C1116.43 306.582 1060.42 463.78 1060.42 463.78C1028.3 433.048 1009.17 388.304 995.964 331.159C899.277 435.434 470.875 396.919 430.263 359.924C465.713 408.012 482.159 442.163 482.387 501.905C482.614 561.646 441.798 624.919 382.389 631.215C408.707 694.599 458.059 844.368 484.377 907.751`,
    p2686ef80: `M977.036 829.941C983.266 824.869 999.45 821.768 1012.44 825.957C1034.24 832.987 1038.6 852.087 1039.67 859.684C1042.03 876.543 1031.62 894.528 1015.24 900.016C998.864 905.504 979.717 899.183 968.339 886.261C964.481 881.879 959.822 867.823 960.005 864.385C960.801 849.478 966.486 836.672 977.036 829.941Z`,
    p28a73f40: `M866.917 860.268C864.926 859.628 868.116 860.655 868.45 860.763C870.11 861.302 871.771 861.828 873.415 862.417C876.121 863.387 878.792 864.427 881.461 865.492C886.031 867.314 890.598 869.143 895.16 870.982C903.095 874.179 911.036 877.37 918.892 880.758C924.688 883.258 932.123 885.421 931.605 893.259C931.093 901.012 927.392 909.174 924.859 916.448C923.435 920.539 918.033 922.744 914.128 920.981C893.018 911.454 871.57 902.636 849.786 894.768C845.206 893.114 844.377 887.281 845.884 883.379C848.642 876.241 852.874 869.753 855.632 862.615C857.294 858.312 863.212 856.85 867.072 858.767C871.515 860.974 872.593 865.898 870.92 870.208C868.162 877.311 863.933 883.762 861.175 890.865C859.874 887.069 858.573 883.273 857.273 879.477C878.695 887.251 899.745 895.927 920.327 905.717C916.749 907.228 913.172 908.739 909.596 910.25C910.868 906.781 912.124 903.303 913.275 899.792C913.855 898.024 914.416 896.248 914.918 894.456C915.048 893.993 915.555 891.16 915.228 893.414C915.255 893.228 915.59 892.265 915.451 892.075C913.878 889.934 920.927 900.179 918.54 898.249C917.368 897.301 919.602 899.032 919.455 898.702C919.272 898.292 917.593 897.81 917.212 897.634C914.71 896.478 912.179 895.382 909.65 894.288C893.265 887.2 876.333 880.957 860.491 872.729C857.413 871.13 856.806 866.468 858.289 863.705C859.979 860.557 863.488 859.166 866.918 860.269L866.917 860.268Z`,
    p28c1b600: `M544.037 829.941C550.266 824.869 566.45 821.768 579.439 825.957C601.239 832.987 605.599 852.087 606.666 859.684C609.033 876.543 598.616 894.528 582.24 900.016C565.864 905.504 546.717 899.183 535.34 886.261C531.481 881.879 526.822 867.823 527.005 864.385C527.801 849.478 533.486 836.672 544.037 829.941Z`,
    p2ea59080: `M807.946 1320L924 1352.46L898.867 1482H508.569L462 1371.28L560.161 1326.53L599.634 1412.98L794.64 1419.77L807.946 1320Z`,
    p377aa380: `M898.895 646.918C899.365 641.572 900.092 636.195 902.24 631.24C904.542 625.928 907.655 621.207 911.206 616.651C917.312 608.817 924.14 601.226 932.018 595.12C946.365 583.999 963.62 578.056 981.711 577.114C1016.86 575.286 1049.92 595.533 1064.4 627.49C1071.65 643.484 1074.56 660.781 1072.2 678.219C1069.7 696.688 1060.84 714.409 1047.44 727.413C1034.94 739.543 1018.82 748.335 1001.62 751.522C982.837 755.003 964.123 752.234 946.812 744.291C926.02 734.751 909.36 717.083 900.742 695.952C896.628 685.865 894.443 675.114 894.055 664.24C893.883 659.444 894.114 654.633 894.756 649.877C895.559 643.925 896.688 636.997 899.678 631.67C901.947 627.629 905.892 624.964 910.699 626.341C915.045 627.586 918.251 631.82 917.522 636.489C916.155 645.24 914.243 651.846 914.123 660.913C914.02 668.697 915.022 676.447 917.164 683.935C921.344 698.554 929.664 711.365 941.879 720.575C953.824 729.581 968.524 735.18 983.163 735.693C997.615 736.199 1011.27 732.284 1023.33 724.584C1035.64 716.727 1045.48 705.412 1050.87 691.512C1056.24 677.659 1056.89 662.884 1053.51 649.162C1046.85 622.134 1025.48 600.174 997.748 595.697C981.651 593.098 965.699 595.74 951.929 603.29C944.133 607.565 937.817 613.422 931.49 620.302C923.667 628.81 915.144 638.254 912.581 649.78C910.824 657.68 898.209 654.703 898.895 646.918V646.918Z`,
    p38a03a80: `M547.867 662.918C548.335 657.572 549.058 652.195 551.194 647.24C553.483 641.928 556.579 637.207 560.11 632.651C566.181 624.817 572.971 617.226 580.805 611.12C595.072 599.999 612.231 594.056 630.221 593.114C665.169 591.286 698.048 611.533 712.446 643.49C719.653 659.484 722.548 676.781 720.201 694.219C717.716 712.688 708.906 730.409 695.581 743.413C683.153 755.543 667.125 764.335 650.021 767.522C631.34 771.003 612.731 768.234 595.517 760.291C574.841 750.751 558.275 733.083 549.704 711.952C545.614 701.865 543.44 691.114 543.054 680.24C542.884 675.445 543.113 670.633 543.752 665.877C544.55 659.925 545.672 652.997 548.646 647.67C550.902 643.629 554.825 640.964 559.606 642.341C563.927 643.586 567.115 647.82 566.39 652.489C565.031 661.24 563.13 667.845 563.01 676.913C562.908 684.697 563.904 692.447 566.033 699.935C570.19 714.554 578.464 727.365 590.61 736.574C602.489 745.58 617.107 751.18 631.663 751.692C646.035 752.199 659.611 748.284 671.607 740.584C683.847 732.726 693.632 721.412 698.991 707.511C704.332 693.658 704.978 678.883 701.617 665.162C694.996 638.133 673.749 616.174 646.167 611.696C630.16 609.097 614.297 611.739 600.605 619.289C592.851 623.565 586.571 629.421 580.28 636.302C572.5 644.809 564.025 654.254 561.476 665.779C559.729 673.68 547.185 670.702 547.866 662.917L547.867 662.918Z`,
    p3e703800: `M546.568 669.963C530.176 668.875 514.033 665.97 497.798 663.494C484.03 661.394 470.239 659.439 456.429 657.63C442.652 655.825 428.859 654.14 415.049 652.606C401.142 651.06 387.128 649.245 373.143 648.608C371.581 648.536 370.015 648.501 368.451 648.544C367.678 648.565 366.897 648.596 366.126 648.664C364.865 648.773 365.503 648.718 364.751 648.882C363.572 649.14 361.721 649.604 361.033 649.924C361.714 649.608 359.907 650.582 359.726 650.692C358.416 651.486 361.223 649.299 359.194 651.161C359.149 651.202 358.078 652.301 358.734 651.554C359.444 650.744 358.007 652.647 357.874 652.831C357.643 653.152 357.115 654.498 357.735 652.984C357.502 653.552 357.32 654.132 357.125 654.712C357.871 652.494 356.869 654.553 357.147 654.717C357.128 655.01 357.108 655.303 357.089 655.597C356.972 654.501 356.965 654.325 357.07 655.068C357.083 655.49 357.238 655.927 357.33 656.335C356.732 653.699 358.379 660.611 358.361 660.508C359.721 668.379 350.318 673.914 343.939 669.348C334.894 662.874 335.667 651.267 340.705 642.686C344.106 636.893 349.709 633.065 355.97 630.92C362.511 628.679 369.711 628.762 376.516 629.365C385.326 630.144 394.123 631.155 402.915 632.114C432.687 635.363 462.362 639.411 491.91 644.287C511.264 647.48 530.67 650.576 549.418 656.402C557.11 658.792 554.407 670.484 546.57 669.963L546.568 669.963Z`,
    p3fc16900: `M813.683 1469C810.695 1399.93 807.706 1330.87 804.718 1261.8C803.628 1236.61 802.727 1210.37 812.986 1187.34C823.071 1164.7 842.665 1148.01 861 1131.33C893.047 1102.19 923.017 1070.77 950.607 1037.38C967.749 1016.63 984.122 994.874 995.054 970.282C1008.82 939.306 1013.4 905.159 1017.84 871.551C1040.76 697.705 1063.73 522.46 1051.69 347.523C1051.04 338.141 1050.08 328.185 1044.37 320.716C1036.36 310.253 1021.78 307.951 1008.67 306.688C750.186 281.786 487.756 349.078 231 310.211C295.99 488.53 350.207 670.774 393.259 855.62C387.3 824.887 344.063 813.21 317.785 830.22C291.506 847.231 281.858 881.962 284.511 913.155C287.416 947.308 304.374 981.868 334.487 998.236C364.601 1014.6 407.919 1006.96 424.852 977.16C494.617 1129.81 550.782 1288.67 592.463 1451.25C670.352 1449.36 748.426 1455.17 825.178 1468.57`,
    p3ffb3200: `M485.701 916.294C488.196 915.868 485.458 916.335 484.887 916.433C483.288 916.706 481.689 916.979 480.091 917.252C475.122 918.1 470.154 918.946 465.185 919.791C457.442 921.107 449.708 922.464 441.974 923.833C439.012 924.358 435.165 923.118 433.418 920.543C420.68 901.776 409.542 881.764 397.876 862.319C386.663 843.629 375.512 824.901 364.32 806.198C342.137 769.133 320.158 731.988 298.782 694.448C257.977 622.784 218.682 550.221 182.585 476.06C162.255 434.29 142.894 392.083 124.953 349.229C123.438 345.61 124.72 340.45 127.454 337.739C143.768 321.564 162.731 307.943 182.167 295.796C211.404 277.522 242.657 262.408 274.591 249.483C316.646 232.46 360.278 219.431 404.526 209.497C462.077 196.578 520.684 188.669 579.53 184.902C651.2 180.313 723.517 181.33 795.045 187.739C854.741 193.087 914.277 202.945 971.846 219.833C1008.62 230.621 1044.98 243.867 1078.75 262.127C1089.09 267.713 1099.24 273.773 1108.82 280.585C1113.79 284.119 1119.53 288.063 1123.18 293.062C1128.47 300.304 1125.11 308.531 1122.8 316.23C1117.84 332.797 1112.32 349.195 1106.76 365.572C1095.78 397.941 1084.47 430.197 1073.04 462.408C1072.33 464.415 1071.61 466.422 1070.9 468.428C1068.52 475.108 1058.29 477.601 1053.15 472.651C1024.54 445.085 1006.77 409.029 994.926 371.517C991.127 359.487 987.905 347.284 985.036 335.001C991.592 336.255 998.148 337.51 1004.7 338.765C980.288 365.022 944.442 378.779 910.599 388.002C866.46 400.03 820.516 405.461 774.944 408.224C726.626 411.155 678.097 410.84 629.777 408.114C587.121 405.709 544.383 401.698 502.276 394.321C487.316 391.701 472.373 388.675 457.763 384.491C447.773 381.629 437.081 378.516 428.236 372.888C426.145 371.557 424.055 370.134 422.209 368.47C428.22 363.558 434.23 358.646 440.241 353.735C454.605 373.247 467.878 393.401 477.668 415.631C486.905 436.607 491.757 459.151 493.427 481.964C495.148 505.473 493.64 528.977 485.907 551.386C478.435 573.039 466.81 593.361 450.544 609.64C432.133 628.064 408.733 640.106 382.772 642.989C386.407 637.945 390.043 632.902 393.679 627.858C407.473 661.151 419.386 695.232 431.261 729.243C445.695 770.583 459.905 811.996 474.93 853.127C481.268 870.477 487.743 887.783 494.818 904.848C496.998 910.106 492.506 916.978 487.279 918.192C480.976 919.656 476.262 916.266 473.935 910.653C459.669 876.245 447.353 841.005 434.695 805.986C420.227 765.961 405.664 725.969 390.943 686.035C384.585 668.786 378.144 651.553 371.098 634.572C367.964 627.018 375.231 620.197 382.005 619.441C383.278 619.299 384.547 619.132 385.816 618.955C383.31 619.305 386.837 618.753 387.53 618.613C389.994 618.113 392.439 617.51 394.853 616.807C397.248 616.11 399.614 615.317 401.946 614.431C402.961 614.045 403.954 613.589 404.974 613.218C406.574 612.636 403.249 614.071 404.772 613.311C405.465 612.966 406.179 612.662 406.877 612.324C411.341 610.163 415.638 607.662 419.737 604.871C421.67 603.555 423.529 602.149 425.394 600.74C426.771 599.699 423.892 602.019 425.199 600.888C425.672 600.478 426.162 600.089 426.639 599.684C427.714 598.769 428.772 597.836 429.813 596.883C433.544 593.468 437.048 589.807 440.326 585.956C441.877 584.134 443.374 582.266 444.821 580.361C445.06 580.047 446.297 578.395 445.324 579.71C444.413 580.94 445.378 579.629 445.52 579.427C446.443 578.11 447.357 576.789 448.241 575.446C453.879 566.875 458.42 557.728 462.219 548.212C462.885 546.543 461.556 550.118 462.134 548.417C462.345 547.799 462.578 547.189 462.793 546.572C463.17 545.494 463.535 544.411 463.887 543.325C464.742 540.686 465.521 538.023 466.226 535.34C467.549 530.303 468.606 525.195 469.379 520.045C469.571 518.761 469.746 517.476 469.904 516.188C470.004 515.363 470.288 512.539 470.079 514.879C470.323 512.147 470.49 509.408 470.57 506.667C470.743 500.763 470.574 494.838 470.285 488.941C470.011 483.331 469.562 477.728 468.895 472.151C468.568 469.416 468.171 466.692 467.753 463.97C468.12 466.355 467.494 462.524 467.39 461.968C467.147 460.665 466.889 459.364 466.618 458.067C464.521 448.025 461.565 438.17 457.767 428.639C457.238 427.312 456.694 425.991 456.134 424.676C455.873 424.061 454.157 420.255 455.243 422.602C454.024 419.968 452.768 417.353 451.449 414.767C448.724 409.427 445.778 404.202 442.675 399.072C435.797 387.702 428.156 376.812 420.284 366.113C416.827 361.414 418.7 354.334 422.895 350.909C427.44 347.198 433.925 347.418 438.316 351.378C438.823 351.835 439.376 352.229 439.892 352.671C441.324 353.9 436.556 350.48 438.493 351.665C438.863 351.89 439.22 352.141 439.589 352.37C441.205 353.371 442.895 354.25 444.61 355.066C446.663 356.044 448.763 356.922 450.883 357.742C451.388 357.938 451.911 358.105 452.407 358.32C448.456 356.607 450.998 357.802 452.005 358.155C453.363 358.63 454.727 359.087 456.096 359.528C469.273 363.772 482.853 366.776 496.432 369.403C514.334 372.866 532.386 375.542 550.479 377.778C560.898 379.066 571.337 380.197 581.788 381.195C587.265 381.718 592.746 382.203 598.23 382.654C601.558 382.927 596.264 382.501 599.567 382.761C601.032 382.877 602.496 382.99 603.961 383.1C606.916 383.323 609.873 383.536 612.83 383.739C660.051 386.981 707.489 387.865 754.785 385.858C778.474 384.852 802.142 383.099 825.687 380.286C836.652 378.976 847.589 377.432 858.478 375.598C861.064 375.163 863.647 374.71 866.227 374.24C867.62 373.987 869.012 373.727 870.404 373.464C868.505 373.824 870.106 373.521 870.582 373.426C871.383 373.268 872.185 373.111 872.985 372.95C878.157 371.914 883.314 370.801 888.45 369.599C907.001 365.26 925.384 359.823 942.933 352.357C944.856 351.539 946.768 350.695 948.667 349.823C949.685 349.356 950.696 348.876 951.709 348.397C952.037 348.242 952.371 348.053 952.709 347.915C949.123 349.374 951.676 348.416 952.506 347.999C956.17 346.16 959.775 344.204 963.3 342.111C969.856 338.216 976.012 333.809 981.846 328.904C982.939 327.985 979.366 331.193 981.691 329.024C982.312 328.445 982.938 327.872 983.55 327.283C984.809 326.073 986.032 324.827 987.224 323.551C992.603 317.792 1004.82 318.329 1006.89 327.315C1011.59 347.663 1017.27 367.832 1024.95 387.271C1028.41 396.043 1032.3 404.64 1036.68 412.995C1035.69 411.1 1037.14 413.842 1037.46 414.407C1037.94 415.286 1038.43 416.162 1038.93 417.033C1040.08 419.048 1041.26 421.045 1042.48 423.019C1044.78 426.762 1047.21 430.428 1049.77 434C1052.66 438.033 1055.73 441.941 1058.96 445.706C1059.68 446.549 1060.42 447.385 1061.16 448.213C1061.72 448.841 1063.97 451.245 1062.34 449.54C1064.09 451.364 1065.86 453.156 1067.69 454.908C1061.77 456.315 1055.85 457.723 1049.93 459.131C1058.66 434.626 1067.26 410.076 1075.76 385.49C1082.02 367.361 1088.24 349.213 1094.21 330.986C1095.47 327.126 1096.73 323.26 1097.96 319.388C1098.45 317.831 1098.94 316.272 1099.43 314.711C1099.85 313.355 1101.42 307.872 1100.08 312.624C1101.18 308.71 1102.35 304.839 1103.2 300.862C1103.57 299.167 1102.92 298.995 1103.26 302.455C1103.36 303.427 1104.09 306.472 1105.09 307.291C1104.75 307.016 1104.29 306.328 1104.06 305.962C1106.49 309.727 1105.55 307.531 1104.07 306.161C1103.14 305.297 1102.17 304.471 1101.19 303.663C1098.47 301.423 1095.62 299.332 1092.73 297.317C1090.9 296.041 1089.05 294.797 1087.18 293.581C1086.69 293.265 1086.2 292.952 1085.72 292.639C1085.42 292.447 1085.11 292.259 1084.81 292.066C1083.5 291.214 1086.76 293.285 1086.51 293.132C1085.26 292.385 1084.04 291.6 1082.8 290.849C1054.93 273.985 1024.51 261.289 993.753 250.769C988.429 248.948 983.082 247.194 977.712 245.515C979.177 245.973 977.829 245.552 977.559 245.469C976.773 245.229 975.988 244.987 975.202 244.747C973.878 244.344 972.552 243.945 971.226 243.55C968.244 242.662 965.256 241.794 962.262 240.944C949.863 237.425 937.372 234.234 924.814 231.335C895.539 224.577 865.906 219.401 836.119 215.498C765.859 206.292 694.549 203.796 623.755 206.059C563.528 207.985 503.36 213.898 444.108 224.976C442.563 225.265 441.019 225.56 439.474 225.853C438.987 225.945 437.304 226.274 439.638 225.819C438.721 225.997 437.805 226.177 436.889 226.358C433.56 227.016 430.235 227.69 426.914 228.381C420.711 229.673 414.521 231.023 408.345 232.435C396.257 235.198 384.223 238.197 372.256 241.445C350.737 247.287 329.433 253.934 308.456 261.497C290.181 268.085 272.151 275.368 254.483 283.448C252.574 284.322 250.669 285.204 248.769 286.096C248.393 286.273 248.018 286.451 247.642 286.627C245.517 287.619 250.209 285.397 248.102 286.409C246.997 286.94 245.89 287.468 244.785 288.003C241.021 289.826 237.275 291.687 233.55 293.589C226.403 297.239 219.33 301.037 212.35 304.999C200.414 311.774 188.737 319.022 177.478 326.874C172.784 330.148 168.164 333.527 163.641 337.033C161.543 338.659 159.467 340.313 157.415 341.997C156.959 342.371 156.505 342.749 156.049 343.124C153.964 344.841 158.46 341.063 156.639 342.626C155.703 343.429 154.762 344.227 153.833 345.039C150.702 347.776 147.644 350.599 144.691 353.528C145.524 349.698 146.358 345.868 147.191 342.038C178.395 416.549 213.336 489.409 250.832 560.947C289.142 634.037 330.382 705.454 371.166 777.172C396.663 822.008 423.144 866.286 448.913 910.963C445.643 909.188 442.373 907.412 439.103 905.637C453.812 903.576 468.501 901.383 483.195 899.212C487.416 898.588 491.335 902.884 491.834 906.669C492.346 910.561 490.028 915.553 485.703 916.292L485.701 916.294Z`,
    p69bb400: `M787.176 865.786C789.062 870.873 790.331 878.411 792.217 883.498C792.65 884.668 793.084 885.969 792.624 887.127C792.085 888.482 790.555 889.104 789.179 889.584C767.799 897.047 746.419 904.51 725.038 911.973C718.016 909.685 709.333 888.879 709.333 888.879C709.333 888.879 732.772 884.567 739.753 882.157C755.561 876.7 771.369 871.243 787.176 865.786Z`,
    peac6f80: `M863.275 866.411C882.303 874.168 922.804 890.714 923.447 891.817C924.301 893.281 919.21 907.808 917.227 913.348C896.394 903.676 875.134 894.922 853.53 887.121C855.297 882.383 861.508 871.148 863.275 866.411Z`,
  },
  b = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  x = o((e, t) => {
    t.exports = b();
  })();
function ee() {
  return (0, x.jsx)(`div`, {
    className: `relative size-full`,
    children: (0, x.jsx)(`svg`, {
      className: `absolute block inset-0 size-full`,
      fill: `none`,
      height: `1524`,
      preserveAspectRatio: `none`,
      viewBox: `0 0 1315 1524`,
      width: `1315`,
      children: (0, x.jsxs)(`g`, {
        id: `Group 1`,
        children: [
          (0, x.jsxs)(`g`, {
            id: `Group`,
            children: [
              (0, x.jsx)(`path`, {
                d: y.p23d2cc00,
                fill: `var(--color-paper)`,
                id: `Vector`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p3fc16900,
                fill: `var(--illus-skin)`,
                id: `Vector_2`,
              }),
              (0, x.jsxs)(`g`, {
                id: `Group_2`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: y.p25dab1a0,
                    fill: `var(--color-night)`,
                    id: `Vector_3`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: y.p3ffb3200,
                    fill: `var(--color-night)`,
                    id: `Vector_4`,
                  }),
                ],
              }),
              (0, x.jsx)(`path`, {
                d: y.p19043600,
                fill: `var(--illus-highlight)`,
                id: `Vector_5`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p22972700,
                fill: `var(--illus-hair-dark)`,
                id: `Vector_6`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p2ea59080,
                fill: `var(--color-night)`,
                id: `Vector_7`,
                stroke: `var(--color-night)`,
                strokeMiterlimit: `10`,
              }),
              (0, x.jsxs)(`g`, {
                id: `Group_3`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: y.peac6f80,
                    fill: `var(--color-night)`,
                    id: `Vector_8`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: y.p28a73f40,
                    fill: `var(--color-night)`,
                    id: `Vector_9`,
                  }),
                ],
              }),
              (0, x.jsxs)(`g`, {
                id: `Group_4`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: y.p69bb400,
                    fill: `var(--color-night)`,
                    id: `Vector_10`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: y.p14d13600,
                    fill: `var(--color-night)`,
                    id: `Vector_11`,
                  }),
                ],
              }),
              (0, x.jsx)(`path`, {
                d: y.p377aa380,
                fill: `var(--color-night)`,
                id: `Vector_12`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p38a03a80,
                fill: `var(--color-night)`,
                id: `Vector_13`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p1a7c7980,
                fill: `var(--color-night)`,
                id: `Vector_14`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p3e703800,
                fill: `var(--color-night)`,
                id: `Vector_15`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p28c1b600,
                fill: `var(--illus-hair)`,
                fillOpacity: `0.52`,
                id: `Vector_16`,
              }),
              (0, x.jsx)(`path`, {
                d: y.p2686ef80,
                fill: `var(--illus-hair)`,
                fillOpacity: `0.52`,
                id: `Vector_17`,
              }),
            ],
          }),
          (0, x.jsx)(`path`, {
            d: y.p1cf4df00,
            fill: `var(--color-night)`,
            id: `Vector_18`,
          }),
        ],
      }),
    }),
  });
}
var te = `img/wallet.png`,
  ne = {
    A_5_front: `img/note-A-5-front.jpg`,
    A_10_front: `img/note-A-10-front.jpg`,
    A_20_front: `img/note-A-20-front.jpg`,
    A_50_front: `img/note-A-50-front.jpg`,
    A_100_front: `img/note-A-100-front.jpg`,
    A_200_front: `img/note-A-200-front.jpg`,
    A_5_back: `img/note-A-5-back.jpg`,
    A_10_back: `img/note-A-10-back.jpg`,
    A_20_back: `img/note-A-20-back.jpg`,
    A_50_back: `img/note-A-50-back.jpg`,
    A_100_back: `img/note-A-100-back.jpg`,
    A_200_back: `img/note-A-200-back.jpg`,
    B_5_front: `img/note-B-5-front.jpg`,
    B_10_front: `img/note-B-10-front.jpg`,
    B_20_front: `img/note-B-20-front.jpg`,
    B_50_front: `img/note-B-50-front.jpg`,
    B_100_front: `img/note-B-100-front.jpg`,
    B_200_front: `img/note-B-200-front.jpg`,
    B_5_back: `img/note-B-5-back.jpg`,
    B_10_back: `img/note-B-10-back.jpg`,
    B_20_back: `img/note-B-20-back.jpg`,
    B_50_back: `img/note-B-50-back.jpg`,
    B_100_back: `img/note-B-100-back.jpg`,
    B_200_back: `img/note-B-200-back.jpg`,
    C_5_front: `img/note-C-5-front.jpg`,
    C_10_front: `img/note-C-10-front.jpg`,
    C_20_front: `img/note-C-20-front.jpg`,
    C_50_front: `img/note-C-50-front.jpg`,
    C_100_front: `img/note-C-100-front.jpg`,
    C_200_front: `img/note-C-200-front.jpg`,
    C_5_back: `img/note-C-5-back.jpg`,
    C_10_back: `img/note-C-10-back.jpg`,
    C_20_back: `img/note-C-20-back.jpg`,
    C_50_back: `img/note-C-50-back.jpg`,
    C_100_back: `img/note-C-100-back.jpg`,
    C_200_back: `img/note-C-200-back.jpg`,
    D_5_front: `img/note-D-5-front.jpg`,
    D_10_front: `img/note-D-10-front.jpg`,
    D_20_front: `img/note-D-20-front.jpg`,
    D_50_front: `img/note-D-50-front.jpg`,
    D_100_front: `img/note-D-100-front.jpg`,
    D_200_front: `img/note-D-200-front.jpg`,
    D_5_back: `img/note-D-5-back.jpg`,
    D_10_back: `img/note-D-10-back.jpg`,
    D_20_back: `img/note-D-20-back.jpg`,
    D_50_back: `img/note-D-50-back.jpg`,
    D_100_back: `img/note-D-100-back.jpg`,
    D_200_back: `img/note-D-200-back.jpg`,
    E_5_front: `img/note-E-5-front.jpg`,
    E_10_front: `img/note-E-10-front.jpg`,
    E_20_front: `img/note-E-20-front.jpg`,
    E_50_front: `img/note-E-50-front.jpg`,
    E_100_front: `img/note-E-100-front.jpg`,
    E_200_front: `img/note-E-200-front.jpg`,
    E_5_back: `img/note-E-5-back.jpg`,
    E_10_back: `img/note-E-10-back.jpg`,
    E_20_back: `img/note-E-20-back.jpg`,
    E_50_back: `img/note-E-50-back.jpg`,
    E_100_back: `img/note-E-100-back.jpg`,
    E_200_back: `img/note-E-200-back.jpg`,
    F_5_front: `img/note-F-5-front.jpg`,
    F_10_front: `img/note-F-10-front.jpg`,
    F_20_front: `img/note-F-20-front.jpg`,
    F_50_front: `img/note-F-50-front.jpg`,
    F_100_front: `img/note-F-100-front.jpg`,
    F_200_front: `img/note-F-200-front.jpg`,
    F_5_back: `img/note-F-5-back.jpg`,
    F_10_back: `img/note-F-10-back.jpg`,
    F_20_back: `img/note-F-20-back.jpg`,
    F_50_back: `img/note-F-50-back.jpg`,
    F_100_back: `img/note-F-100-back.jpg`,
    F_200_back: `img/note-F-200-back.jpg`,
    G_5_front: `img/note-G-5-front.jpg`,
    G_10_front: `img/note-G-10-front.jpg`,
    G_20_front: `img/note-G-20-front.jpg`,
    G_50_front: `img/note-G-50-front.jpg`,
    G_100_front: `img/note-G-100-front.jpg`,
    G_200_front: `img/note-G-200-front.jpg`,
    G_5_back: `img/note-G-5-back.jpg`,
    G_10_back: `img/note-G-10-back.jpg`,
    G_20_back: `img/note-G-20-back.jpg`,
    G_50_back: `img/note-G-50-back.jpg`,
    G_100_back: `img/note-G-100-back.jpg`,
    G_200_back: `img/note-G-200-back.jpg`,
    H_5_front: `img/note-H-5-front.jpg`,
    H_10_front: `img/note-H-10-front.jpg`,
    H_20_front: `img/note-H-20-front.jpg`,
    H_50_front: `img/note-H-50-front.jpg`,
    H_100_front: `img/note-H-100-front.jpg`,
    H_200_front: `img/note-H-200-front.jpg`,
    H_5_back: `img/note-H-5-back.jpg`,
    H_10_back: `img/note-H-10-back.jpg`,
    H_20_back: `img/note-H-20-back.jpg`,
    H_50_back: `img/note-H-50-back.jpg`,
    H_100_back: `img/note-H-100-back.jpg`,
    H_200_back: `img/note-H-200-back.jpg`,
    I_5_front: `img/note-I-5-front.jpg`,
    I_10_front: `img/note-I-10-front.jpg`,
    I_20_front: `img/note-I-20-front.jpg`,
    I_50_front: `img/note-I-50-front.jpg`,
    I_100_front: `img/note-I-100-front.jpg`,
    I_200_front: `img/note-I-200-front.jpg`,
    I_5_back: `img/note-I-5-back.jpg`,
    I_10_back: `img/note-I-10-back.jpg`,
    I_20_back: `img/note-I-20-back.jpg`,
    I_50_back: `img/note-I-50-back.jpg`,
    I_100_back: `img/note-I-100-back.jpg`,
    I_200_back: `img/note-I-200-back.jpg`,
    J_5_front: `img/note-J-5-front.jpg`,
    J_10_front: `img/note-J-10-front.jpg`,
    J_20_front: `img/note-J-20-front.jpg`,
    J_50_front: `img/note-J-50-front.jpg`,
    J_100_front: `img/note-J-100-front.jpg`,
    J_200_front: `img/note-J-200-front.jpg`,
    J_5_back: `img/note-J-5-back.jpg`,
    J_10_back: `img/note-J-10-back.jpg`,
    J_20_back: `img/note-J-20-back.jpg`,
    J_50_back: `img/note-J-50-back.jpg`,
    J_100_back: `img/note-J-100-back.jpg`,
    J_200_back: `img/note-J-200-back.jpg`,
  },
  S = 640;
function re() {
  let [e, t] = (0, _.useState)(
    () => typeof window < `u` && window.innerWidth < S,
  );
  return (
    (0, _.useEffect)(() => {
      let e = window.matchMedia(`(max-width: 639px)`),
        n = () => t(e.matches);
      return (
        n(),
        e.addEventListener(`change`, n),
        () => e.removeEventListener(`change`, n)
      );
    }, []),
    e
  );
}
var C = [1950, 1960, 1970, 1980, 1990, 2e3, 2010, 2020, 2026],
  ie = [
    {
      key: `pane`,
      table: {
        1950: 0.06,
        1960: 0.069,
        1970: 0.093,
        1980: 0.444,
        1990: 1.188,
        2e3: 2.072,
        2010: 2.69,
        2020: 2.97,
        2026: 3.9,
      },
    },
    {
      key: `benzina`,
      table: {
        1950: 0.06,
        1960: 0.062,
        1970: 0.076,
        1980: 0.369,
        1990: 0.763,
        2e3: 1.123,
        2010: 1.364,
        2020: 1.49,
        2026: 2.05,
      },
    },
    {
      key: `cinema`,
      table: {
        1950: 0.05,
        1960: 0.084,
        1970: 0.179,
        1980: 0.857,
        1990: 3.461,
        2e3: 5.246,
        2010: 6.17,
        2020: 6.54,
        2026: 7.3,
      },
    },
    {
      key: `giornale`,
      table: {
        1950: 0.01,
        1960: 0.015,
        1970: 0.026,
        1980: 0.155,
        1990: 0.516,
        2e3: 0.775,
        2010: 1.2,
        2020: 1.5,
        2026: 1.7,
      },
    },
  ],
  ae = [
    {
      key: `pane`,
      table: {
        1950: 2.72,
        1960: 2.22,
        1970: 2.04,
        1980: 2.62,
        1990: 2.79,
        2e3: 3.4,
        2010: 3.6,
        2020: 3.63,
        2026: 3.9,
      },
    },
    {
      key: `benzina`,
      table: {
        1950: 2.72,
        1960: 1.99,
        1970: 1.67,
        1980: 2.18,
        1990: 1.79,
        2e3: 1.84,
        2010: 1.83,
        2020: 1.82,
        2026: 2.05,
      },
    },
    {
      key: `cinema`,
      table: {
        1950: 2.27,
        1960: 2.7,
        1970: 3.93,
        1980: 5.06,
        1990: 8.14,
        2e3: 8.6,
        2010: 8.26,
        2020: 7.99,
        2026: 7.3,
      },
    },
    {
      key: `giornale`,
      table: {
        1950: 0.45,
        1960: 0.48,
        1970: 0.57,
        1980: 0.92,
        1990: 1.21,
        2e3: 1.27,
        2010: 1.61,
        2020: 1.83,
        2026: 1.7,
      },
    },
  ],
  oe = [
    {
      key: `pane`,
      table: {
        1950: 37,
        1960: 27,
        1970: 14,
        1980: 18,
        1990: 20,
        2e3: 20.1,
        2010: 20.1,
        2020: 19.9,
        2026: 22.9,
      },
    },
    {
      key: `benzina`,
      table: {
        1950: 37,
        1960: 25,
        1970: 12,
        1980: 15,
        1990: 13,
        2e3: 10.9,
        2010: 10.2,
        2020: 10,
        2026: 12.1,
      },
    },
    {
      key: `cinema`,
      table: {
        1950: 31,
        1960: 33,
        1970: 28,
        1980: 35,
        1990: 58,
        2e3: 50.9,
        2010: 46.1,
        2020: 43.9,
        2026: 42.9,
      },
    },
    {
      key: `giornale`,
      table: {
        1950: 6,
        1960: 6,
        1970: 4,
        1980: 6,
        1990: 9,
        2e3: 7.5,
        2010: 9,
        2020: 10.1,
        2026: 10,
      },
    },
  ],
  se = ie,
  ce = [
    [500, `Aretusa`, 1966, 1986],
    [1e3, `Giuseppe Verdi`, 1962, 1986],
    [1e3, `Marco Polo`, 1982, 1995],
    [1e3, `Maria Montessori`, 1990, 2001],
    [2e3, `Galileo Galilei`, 1973, 1990],
    [2e3, `Guglielmo Marconi`, 1990, 2001],
    [5e3, `Cristoforo Colombo`, 1971, 1982],
    [5e3, `Vincenzo Bellini`, 1985, 2001],
    [1e4, `Michelangelo`, 1962, 1983],
    [1e4, `Alessandro Volta`, 1984, 2001],
    [1e4, `Andrea del Castagno`, 1976, 1988],
    [2e4, `Tiziano`, 1974, 1985],
    [5e4, `Leonardo da Vinci`, 1967, 1978],
    [5e4, `Volto di donna`, 1977, 1986],
    [5e4, `Gian Lorenzo Bernini`, 1984, 2001],
    [1e5, `Alessandro Manzoni`, 1967, 1982],
    [1e5, `Sandro Botticelli`, 1978, 1988],
    [1e5, `Caravaggio`, 1983, 2001],
    [5e5, `Raffaello`, 1997, 2001],
    [1e3, `figure allegoriche`, 1946, 1968],
    [5e3, `Colonne d'Ercole`, 1947, 1968],
    [1e4, `Repubbliche marinare`, 1948, 1968],
  ],
  le = [
    [5, `architettura classica`, 2002, 2025],
    [10, `architettura romanica`, 2002, 2025],
    [20, `architettura gotica`, 2002, 2025],
    [50, `rinascimento`, 2002, 2025],
    [100, `barocco e rococò`, 2002, 2025],
    [200, `architettura del ferro e del vetro`, 2002, 2025],
    [500, `architettura moderna del XX secolo`, 2002, 2019],
  ],
  ue = {
    500: `var(--note-lira-500)`,
    1e3: `var(--illus-note-default)`,
    2e3: `var(--note-lira-2000)`,
    5e3: `var(--note-lira-5000)`,
    1e4: `var(--note-lira-10000)`,
    2e4: `var(--note-lira-20000)`,
    5e4: `var(--note-lira-50000)`,
    1e5: `var(--note-lira-100000)`,
    5e5: `var(--note-lira-500000)`,
  },
  de = {
    5: `var(--note-euro-5)`,
    10: `var(--note-euro-10)`,
    20: `var(--note-euro-20)`,
    50: `var(--note-euro-50)`,
    100: `var(--note-euro-100)`,
    200: `var(--note-euro-200)`,
    500: `var(--note-euro-500)`,
  },
  fe = {
    5: [`Picchio muraiolo`, `Parlamento europeo`],
    10: [`Martin pescatore`, `Commissione europea`],
    20: [`Gruccione`, `Banca centrale europea`],
    50: [`Cicogna bianca`, `Corte di giustizia UE`],
    100: [`Avocetta`, `Consiglio europeo e Consiglio dell'UE`],
    200: [`Sula bassana`, `Corte dei conti europea`],
  },
  pe = {
    5: `var(--note-icon-5)`,
    10: `var(--note-icon-10)`,
    20: `var(--note-icon-20)`,
    50: `var(--note-icon-50)`,
    100: `var(--note-icon-100)`,
    200: `var(--note-icon-200)`,
  },
  me = `var(--color-negative)`,
  he = `var(--color-positive)`,
  ge = {
    1946: 122.716,
    1947: 198.875,
    1948: 210.569,
    1949: 213.655,
    1950: 210.786,
    1951: 231.26,
    1952: 241.085,
    1953: 245.779,
    1954: 252.387,
    1955: 259.472,
    1956: 272.383,
    1957: 277.643,
    1958: 290.945,
    1959: 289.728,
    1960: 297.422,
    1961: 306.116,
    1962: 321.728,
    1963: 345.911,
    1964: 366.421,
    1965: 382.339,
    1966: 389.992,
    1967: 397.792,
    1968: 402.862,
    1969: 414.172,
    1970: 435.231,
    1971: 456.993,
    1972: 482.671,
    1973: 532.723,
    1974: 636.308,
    1975: 745.551,
    1976: 868.721,
    1977: 1025.96,
    1978: 1153.661,
    1979: 1335.224,
    1980: 1617.559,
    1981: 1920.043,
    1982: 2233.849,
    1983: 2568.684,
    1984: 2840.434,
    1985: 3084.685,
    1986: 3272.851,
    1987: 3424,
    1988: 3593.658,
    1989: 3831.179,
    1990: 4064.881,
    1991: 4325.401,
    1992: 4559.372,
    1993: 4750.866,
    1994: 4937.8,
    1995: 5202.243,
    1996: 5405.13,
    1997: 5498.771,
    1998: 5597.613,
    1999: 5686.052,
    2e3: 5831.714,
    2001: 5987.782,
    2002: 6133.444,
    2003: 6284.31,
    2004: 6409.163,
    2005: 6518.41,
    2006: 6648.467,
    2007: 6762.916,
    2008: 6981.41,
    2009: 7033.433,
    2010: 7142.68,
    2011: 7335.532,
    2012: 7556.955,
    2013: 7642.667,
    2014: 7656.953,
    2015: 7649.81,
    2016: 7642.16,
    2017: 7726.308,
    2018: 7810.456,
    2019: 7848.705,
    2020: 7825.756,
    2021: 7971.102,
    2022: 8613.686,
    2023: 9080.324,
    2024: 9156.822,
    2025: 9286.869,
    2026: 9556.188,
  };
function _e(e) {
  let t = Math.max(1946, Math.min(2026, Math.round(e)));
  if (ge[t] !== void 0) return ge[t];
  let n = 1946,
    r = 2026;
  for (let e = 1946; e < 2026; e++)
    if (t >= e && t <= e + 1) {
      ((n = e), (r = e + 1));
      break;
    }
  let i = (t - n) / (r - n);
  return Math.exp(Math.log(ge[n]) + i * (Math.log(ge[r]) - Math.log(ge[n])));
}
function ve(e, t) {
  let n = Math.max(C[0], Math.min(C[C.length - 1], t));
  if (e[n] !== void 0) return e[n];
  let r = C[0],
    i = C[C.length - 1];
  for (let e = 0; e < C.length - 1; e++)
    if (n >= C[e] && n <= C[e + 1]) {
      ((r = C[e]), (i = C[e + 1]));
      break;
    }
  let a = (n - r) / (i - r);
  return Math.exp(Math.log(e[r]) + a * (Math.log(e[i]) - Math.log(e[r])));
}
function ye(e, t) {
  return _e(t) / _e(e);
}
function be(e, t) {
  return e.toLocaleString(`it-IT`, {
    maximumFractionDigits: t === void 0 ? 0 : t,
  });
}
function xe(e) {
  if (e > 2001)
    return le
      .filter((t) => t[2] <= e && t[3] >= e)
      .map((e, t) => ({
        id: `e` + e[0] + t,
        value: e[0],
        valueStr: be(e[0]),
        subject: e[1],
        currency: `euro`,
        color: de[e[0]] || `var(--illus-note-default)`,
      }));
  let t = ce.filter((t) => t[2] <= e && t[3] >= e).sort((e, t) => e[0] - t[0]),
    n = {},
    r = [];
  for (let e of t) n[e[0]] || ((n[e[0]] = !0), r.push(e));
  return r.map((e, t) => ({
    id: `l` + e[0] + t,
    value: e[0],
    valueStr: be(e[0]),
    subject: e[1],
    currency: `lire`,
    color: ue[e[0]] || `var(--illus-note-default)`,
  }));
}
function Se(e) {
  return [];
}
function Ce() {
  return (0, x.jsxs)(`svg`, {
    viewBox: `0 0 64 64`,
    width: `100%`,
    height: `100%`,
    style: { display: `block` },
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, x.jsx)(`path`, {
        d: `M8 38 C8 20 18 12 32 12 C46 12 56 20 56 38 L56 52 Q56 56 32 56 Q8 56 8 52 Z`,
        fill: `var(--illus-coin)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
        strokeLinejoin: `round`,
      }),
      (0, x.jsx)(`path`, {
        d: `M8 48 Q8 56 32 56 Q56 56 56 48`,
        fill: `var(--illus-coin-shadow)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
      }),
      (0, x.jsx)(`path`, {
        d: `M20 15 Q19 26 20 34`,
        fill: `none`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        opacity: `0.4`,
      }),
      (0, x.jsx)(`path`, {
        d: `M32 12 Q31 24 32 34`,
        fill: `none`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        opacity: `0.4`,
      }),
      (0, x.jsx)(`path`, {
        d: `M44 15 Q43 26 44 34`,
        fill: `none`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        opacity: `0.4`,
      }),
      (0, x.jsx)(`path`, {
        d: `M16 22 Q22 16 30 16`,
        fill: `none`,
        stroke: `var(--color-white-35)`,
        strokeWidth: `3`,
        strokeLinecap: `round`,
      }),
    ],
  });
}
function we() {
  return (0, x.jsxs)(`svg`, {
    viewBox: `0 0 64 64`,
    width: `100%`,
    height: `100%`,
    style: { display: `block` },
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, x.jsx)(`rect`, {
        x: `10`,
        y: `16`,
        width: `32`,
        height: `44`,
        rx: `4`,
        fill: `var(--illus-water)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`rect`, {
        x: `10`,
        y: `10`,
        width: `32`,
        height: `12`,
        rx: `5`,
        fill: `var(--illus-water-deep)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`rect`, {
        x: `16`,
        y: `22`,
        width: `20`,
        height: `12`,
        rx: `2`,
        fill: `var(--illus-water-light)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
      }),
      (0, x.jsx)(`text`, {
        x: `26`,
        y: `32`,
        textAnchor: `middle`,
        fontFamily: `var(--font-display)`,
        fontWeight: `var(--fw-black)`,
        fontSize: `var(--fs-chart-unit)`,
        fill: `var(--color-ink)`,
        children: `€/L`,
      }),
      (0, x.jsx)(`path`, {
        d: `M42 20 L54 14 L54 22 L46 24`,
        fill: `none`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2.5`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
      (0, x.jsx)(`path`, {
        d: `M42 36 Q50 40 50 50 Q50 56 44 56`,
        fill: `none`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
      }),
      (0, x.jsx)(`rect`, {
        x: `8`,
        y: `56`,
        width: `36`,
        height: `5`,
        rx: `2`,
        fill: `var(--illus-water-dark)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
      }),
      (0, x.jsx)(`path`, {
        d: `M14 14 L14 40`,
        fill: `none`,
        stroke: `var(--color-white-25)`,
        strokeWidth: `3`,
        strokeLinecap: `round`,
      }),
    ],
  });
}
function Te() {
  return (0, x.jsxs)(`svg`, {
    viewBox: `0 0 64 64`,
    width: `100%`,
    height: `100%`,
    style: { display: `block` },
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, x.jsx)(`rect`, {
        x: `6`,
        y: `24`,
        width: `52`,
        height: `36`,
        rx: `4`,
        fill: `var(--color-paper-light)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`rect`, {
        x: `6`,
        y: `14`,
        width: `52`,
        height: `14`,
        rx: `3`,
        fill: `var(--color-ink)`,
      }),
      (0, x.jsx)(`clipPath`, {
        id: `clipClap`,
        children: (0, x.jsx)(`rect`, {
          x: `6`,
          y: `14`,
          width: `52`,
          height: `14`,
          rx: `3`,
        }),
      }),
      (0, x.jsx)(`g`, {
        clipPath: `url(#clipClap)`,
        children: [0, 1, 2, 3, 4, 5].map((e) =>
          (0, x.jsx)(
            `polygon`,
            {
              points: `${6 + e * 10},14 ${6 + e * 10 + 7},14 ${6 + e * 10},28 ${6 + e * 10 - 7},28`,
              fill: e % 2 == 0 ? `var(--illus-coin-gold)` : `var(--color-ink)`,
            },
            e,
          ),
        ),
      }),
      (0, x.jsx)(`line`, {
        x1: `6`,
        y1: `28`,
        x2: `58`,
        y2: `28`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `14`,
        y1: `38`,
        x2: `50`,
        y2: `38`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        opacity: `0.3`,
      }),
      (0, x.jsx)(`line`, {
        x1: `14`,
        y1: `44`,
        x2: `44`,
        y2: `44`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `14`,
        y1: `50`,
        x2: `38`,
        y2: `50`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.2`,
      }),
    ],
  });
}
function Ee() {
  return (0, x.jsxs)(`svg`, {
    viewBox: `0 0 64 64`,
    width: `100%`,
    height: `100%`,
    style: { display: `block` },
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, x.jsx)(`rect`, {
        x: `6`,
        y: `8`,
        width: `52`,
        height: `52`,
        rx: `3`,
        fill: `var(--color-paper-light)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`rect`, {
        x: `6`,
        y: `8`,
        width: `52`,
        height: `13`,
        rx: `3`,
        fill: `var(--color-ink)`,
      }),
      (0, x.jsx)(`line`, {
        x1: `6`,
        y1: `21`,
        x2: `58`,
        y2: `21`,
        stroke: `var(--color-ink)`,
        strokeWidth: `2`,
      }),
      (0, x.jsx)(`text`, {
        x: `32`,
        y: `19`,
        textAnchor: `middle`,
        fontFamily: `var(--font-body)`,
        fontStyle: `italic`,
        fontWeight: `var(--fw-bold)`,
        fontSize: `var(--fs-chart-note)`,
        fill: `var(--color-paper-light)`,
        children: `La Gazzetta`,
      }),
      (0, x.jsx)(`rect`, {
        x: `10`,
        y: `25`,
        width: `44`,
        height: `7`,
        rx: `1`,
        fill: `var(--color-ink)`,
        opacity: `0.7`,
      }),
      (0, x.jsx)(`line`, {
        x1: `10`,
        y1: `37`,
        x2: `28`,
        y2: `37`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.3`,
      }),
      (0, x.jsx)(`line`, {
        x1: `10`,
        y1: `41`,
        x2: `28`,
        y2: `41`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.3`,
      }),
      (0, x.jsx)(`line`, {
        x1: `10`,
        y1: `45`,
        x2: `28`,
        y2: `45`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.3`,
      }),
      (0, x.jsx)(`line`, {
        x1: `10`,
        y1: `49`,
        x2: `24`,
        y2: `49`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        opacity: `0.3`,
      }),
      (0, x.jsx)(`rect`, {
        x: `32`,
        y: `35`,
        width: `22`,
        height: `18`,
        rx: `2`,
        fill: `var(--illus-paper-aged)`,
        stroke: `var(--color-ink)`,
        strokeWidth: `1.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `32`,
        y1: `8`,
        x2: `32`,
        y2: `60`,
        stroke: `var(--color-ink)`,
        strokeWidth: `0.8`,
        opacity: `0.15`,
      }),
    ],
  });
}
var w = [Ce, we, Te, Ee],
  T = [
    `chili di pane`,
    `litri di benzina`,
    `biglietti del cinema`,
    `quotidiani`,
  ],
  De = [`pane`, `benzina`, `cinema`, `giornale`];
function Oe({ years: e, data: t, anchors: n, color: r, fmtY: i, label: a }) {
  let o = Math.max(...t) * 1.15,
    s = e[0],
    c = e[e.length - 1],
    l = (e) => 6 + (c === s ? 0 : ((e - s) / (c - s)) * 628),
    u = (e) => 196 - (o === 0 ? 0 : (e / o) * 166),
    d = e.map((e, n) => `${l(e)},${u(t[n])}`).join(` `),
    f = `${l(s)},${u(0)} ${d} ${l(c)},${u(0)}`,
    p = `grad-${a.replace(/[^a-zA-Z0-9]+/g, ``)}`;
  return (0, x.jsxs)(`div`, {
    style: { marginBottom: 8 },
    children: [
      (0, x.jsx)(`div`, {
        style: {
          fontFamily: `var(--font-display)`,
          fontSize: `var(--fs-label-lg)`,
          fontWeight: `var(--fw-extrabold)`,
          letterSpacing: `var(--tracking-caps-md)`,
          textTransform: `uppercase`,
          opacity: `var(--text-muted)`,
          marginBottom: 12,
        },
        children: a,
      }),
      (0, x.jsxs)(`svg`, {
        width: `100%`,
        viewBox: `0 0 640 230`,
        preserveAspectRatio: `none`,
        style: {
          overflow: `visible`,
          display: `block`,
          width: `100%`,
          height: `auto`,
          aspectRatio: `640 / 230`,
        },
        children: [
          (0, x.jsx)(`defs`, {
            children: (0, x.jsxs)(`linearGradient`, {
              id: p,
              x1: `0`,
              y1: `0`,
              x2: `0`,
              y2: `1`,
              children: [
                (0, x.jsx)(`stop`, {
                  offset: `0%`,
                  stopColor: r,
                  stopOpacity: `0.55`,
                }),
                (0, x.jsx)(`stop`, {
                  offset: `100%`,
                  stopColor: r,
                  stopOpacity: `0.02`,
                }),
              ],
            }),
          }),
          (0, x.jsx)(`polygon`, { points: f, fill: `url(#${p})` }),
          (0, x.jsx)(`polyline`, {
            points: d,
            fill: `none`,
            stroke: r,
            strokeWidth: `4`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
          }),
          n.map((n) => {
            let a = e.indexOf(n);
            if (a === -1) return null;
            let o = t[a],
              s = l(n),
              c = u(o);
            return (0, x.jsxs)(
              `g`,
              {
                children: [
                  (0, x.jsx)(`circle`, {
                    cx: s,
                    cy: c,
                    r: `6`,
                    fill: `var(--color-paper)`,
                    stroke: r,
                    strokeWidth: `3`,
                  }),
                  (0, x.jsx)(`text`, {
                    x: s,
                    y: Math.max(14, c - 16),
                    textAnchor: `middle`,
                    fill: `var(--color-ink)`,
                    fontSize: `var(--fs-chart-axis)`,
                    fontWeight: `var(--fw-extrabold)`,
                    fontFamily: `var(--font-display)`,
                    children: i(o),
                  }),
                  (0, x.jsx)(`text`, {
                    x: s,
                    y: 222,
                    textAnchor: `middle`,
                    fill: `var(--color-ink)`,
                    fontSize: `var(--fs-chart-tick)`,
                    fontWeight: `var(--fw-bold)`,
                    opacity: `0.62`,
                    fontFamily: `var(--font-display)`,
                    children: n,
                  }),
                ],
              },
              n,
            );
          }),
        ],
      }),
    ],
  });
}
function ke({ year: e, onClose: t }) {
  let n = Array.from({ length: 77 }, (e, t) => 1950 + t),
    r = n.map((e) => _e(e)),
    i = re();
  return (0, x.jsx)(`div`, {
    className: `modal-overlay`,
    onClick: t,
    style: { zIndex: 1e5, overflowY: `auto`, padding: i ? `0` : `40px 0` },
    children: (0, x.jsxs)(`div`, {
      onClick: (e) => e.stopPropagation(),
      style: {
        background: `var(--color-paper)`,
        color: `var(--color-ink)`,
        maxWidth: `var(--layout-modal)`,
        margin: `0 auto`,
        width: `100%`,
        minHeight: i ? `100%` : void 0,
        border: i ? `none` : `var(--border-hairline) solid var(--color-ink-12)`,
        boxShadow: i ? `none` : `var(--shadow-stage)`,
      },
      children: [
        (0, x.jsxs)(`div`, {
          style: {
            borderBottom: `var(--border-hairline) solid var(--color-ink-10)`,
            padding: i ? `18px 20px` : `28px 40px`,
            display: `flex`,
            justifyContent: `space-between`,
            alignItems: `center`,
            position: i ? `sticky` : `static`,
            top: 0,
            background: `var(--color-paper)`,
            zIndex: 1,
          },
          children: [
            (0, x.jsx)(`span`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `var(--fs-label)`,
                fontWeight: `var(--fw-bold)`,
                letterSpacing: `var(--tracking-caps-2xl)`,
                textTransform: `uppercase`,
                opacity: `var(--text-muted)`,
              },
              children: `Approfondimento`,
            }),
            (0, x.jsx)(`button`, {
              onClick: t,
              style: {
                background: `none`,
                border: `var(--border-hairline) solid var(--color-ink-15)`,
                padding: i ? `10px 16px` : `6px 16px`,
                cursor: `pointer`,
                fontFamily: `var(--font-display)`,
                fontSize: `var(--fs-label)`,
                fontWeight: `var(--fw-bold)`,
                letterSpacing: `var(--tracking-caps-md)`,
                textTransform: `uppercase`,
                color: `var(--color-ink)`,
                opacity: `var(--text-muted)`,
                minHeight: i ? 44 : void 0,
              },
              children: `Chiudi ×`,
            }),
          ],
        }),
        (0, x.jsxs)(`div`, {
          style: { padding: i ? `24px 20px 32px` : `40px 40px 48px` },
          children: [
            (0, x.jsx)(`h2`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontWeight: `var(--fw-black)`,
                fontSize: `var(--fs-h4)`,
                letterSpacing: `var(--tracking-tight)`,
                lineHeight: `var(--leading-display-2xl)`,
                marginBottom: 8,
              },
              children: `L'illusione dei prezzi`,
            }),
            (0, x.jsx)(`h3`, {
              style: {
                fontFamily: `var(--font-body)`,
                fontStyle: `italic`,
                fontWeight: `var(--fw-regular)`,
                fontSize: `var(--fs-card-title)`,
                opacity: `var(--text-muted)`,
                marginTop: 0,
                marginBottom: 32,
              },
              children: `Cos'è davvero l'inflazione?`,
            }),
            (0, x.jsxs)(`div`, {
              style: {
                display: `flex`,
                flexDirection: `column`,
                gap: `var(--space-5)`,
              },
              children: [
                (0, x.jsxs)(`p`, {
                  style: {
                    fontFamily: `var(--font-body)`,
                    fontSize: `var(--fs-body)`,
                    lineHeight: `var(--leading-loose)`,
                    opacity: `var(--text-emphasis)`,
                  },
                  children: [
                    `Se metti sul tavolo una banconota da 50 euro del 2000 e una del 2026, ti sembreranno identiche. Stessa filigrana, stesso colore. Eppure, il loro `,
                    (0, x.jsx)(`strong`, { children: `potere d'acquisto` }),
                    ` è completamente diverso.`,
                  ],
                }),
                (0, x.jsx)(`p`, {
                  style: {
                    fontFamily: `var(--font-body)`,
                    fontSize: `var(--fs-body)`,
                    lineHeight: `var(--leading-loose)`,
                    opacity: `var(--text-emphasis)`,
                  },
                  children: `L'inflazione non è altro che questo: l'erosione del potere d'acquisto nel corso del tempo. Con la stessa banconota l'anno successivo puoi comprare meno cose.`,
                }),
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-extrabold)`,
                        fontSize: `var(--fs-body-sm)`,
                        marginBottom: 8,
                      },
                      children: `🍞 L'esempio pratico`,
                    }),
                    (0, x.jsx)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-soft)`,
                      },
                      children: `Nel 2010 per comprare un chilo di pane servivano 2,69 €. Oggi, nel 2026 — passando anche per la fiammata del 2022, quando l'energia spinse l'inflazione all'8% in un solo anno, la più alta da decenni — lo stesso chilo costa 3,90 €: circa il 45% in più. La quantità di pane è la stessa ma la tua banconota vale meno.`,
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-extrabold)`,
                        fontSize: `var(--fs-body-sm)`,
                        marginBottom: 8,
                      },
                      children: `🛒 Come si misura? Il "Carrello della spesa" dell'ISTAT`,
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-soft)`,
                      },
                      children: [
                        `Per capire se i prezzi stanno salendo l'ISTAT non guarda un singolo prodotto ma usa un gigantesco carrello virtuale chiamato `,
                        (0, x.jsx)(`strong`, { children: `Paniere` }),
                        `. Dentro ci mette tutto quello che le famiglie italiane comprano di solito: pane, benzina, affitti, ma anche smartphone, visite mediche e abbonamenti a internet. Ogni mese l'ISTAT calcola lo scontrino di questo carrello: se il totale sale rispetto all'anno prima significa che c'è inflazione.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-extrabold)`,
                        fontSize: `var(--fs-body-sm)`,
                        marginBottom: 8,
                      },
                      children: `⚖️ Il paradosso del "Costo Reale"`,
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-soft)`,
                      },
                      children: [
                        `Spesso i numeri sul cartellino o in vetrina (il `,
                        (0, x.jsx)(`em`, { children: `prezzo nominale` }),
                        `) ci ingannano, perché ignorano l'andamento del costo generale della vita. Prendi il cinema: nel 2010 costava circa 6,17 euro. Oggi costa in media 7,30 euro. Il prezzo è salito del 18%. Ma nello stesso periodo il costo della vita generale è aumentato di circa il 34%: il cinema, quindi, è rincarato molto meno della media dei prezzi. Il prezzo sul cartellino è salito, ma in termini `,
                        (0, x.jsx)(`em`, { children: `reali` }),
                        ` — cioè rispetto al livello generale dei prezzi — pesa oggi circa il 12% in meno rispetto al 2010.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsx)(`div`, {
                  style: { margin: `8px 0 4px` },
                  children: (0, x.jsx)(Oe, {
                    years: n,
                    data: r,
                    anchors: C,
                    color: `var(--chart-line)`,
                    fmtY: (e) =>
                      e.toLocaleString(`it-IT`, { maximumFractionDigits: 0 }),
                    label: `Indice dei prezzi ISTAT (FOI, base 1913=1) — quanto costa vivere, nel tempo`,
                  }),
                }),
                (0, x.jsxs)(`div`, {
                  style: {
                    background: `var(--color-ink-04)`,
                    border: `var(--border-hairline) solid var(--color-ink-10)`,
                    padding: `22px 24px`,
                    borderRadius: `var(--radius-sm)`,
                  },
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-extrabold)`,
                        fontSize: `var(--fs-body-sm)`,
                        marginBottom: 10,
                      },
                      children: `Come funziona, in pratica`,
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-strong)`,
                        marginBottom: 10,
                      },
                      children: [
                        `Immagina di andare a fare la spesa oggi e spendere `,
                        (0, x.jsx)(`strong`, { children: `10 €` }),
                        ` con un'inflazione ferma al `,
                        (0, x.jsx)(`strong`, { children: `5% l'anno` }),
                        `. Facendo la stessa identica spesa fra un anno costerà `,
                        (0, x.jsx)(`strong`, { children: `10,50 €` }),
                        `. A causa del 5% di inflazione annuo potrai comprare solo il 95% di quello che compravi prima a parità di spesa.`,
                      ],
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-strong)`,
                      },
                      children: [
                        `Dopo 10 anni, alla stessa inflazione del 5%, quella spesa da 10 € costerà circa `,
                        (0, x.jsx)(`strong`, { children: `16,30 €` }),
                        `. Il tuo potere d'acquisto, se lo stipendio non è cresciuto altrettanto, si è ridotto di `,
                        (0, x.jsx)(`strong`, { children: `quasi il 40%` }),
                        `.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-extrabold)`,
                        fontSize: `var(--fs-body-sm)`,
                        marginBottom: 8,
                      },
                      children: `Ma l'inflazione è sempre un male assoluto? No!`,
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-relaxed)`,
                        opacity: `var(--text-soft)`,
                      },
                      children: [
                        `La Banca Centrale Europea (BCE) punta ad avere un'inflazione stabile e leggera, intorno al `,
                        (0, x.jsx)(`strong`, { children: `2%` }),
                        `. Un pizzico di inflazione è come l'olio nel motore dell'economia: spinge le persone a comprare e investire oggi, sapendo che domani le cose costeranno leggermente di più. Al contrario, quando i prezzi scendono per troppo tempo (la temuta `,
                        (0, x.jsx)(`em`, { children: `deflazione` }),
                        `), l'economia si blocca: tutti rimandano gli acquisti sperando in sconti infiniti, le fabbriche rallentano e si rischia la recessione.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsx)(`p`, {
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: `var(--fs-micro)`,
                    opacity: `var(--text-muted)`,
                    marginTop: 8,
                  },
                  children: `Vuoi vedere come si comporta un singolo prodotto nel tempo (prezzo nominale, prezzo reale, minuti di lavoro)? Torna alla sezione "Cosa compreresti oggi con quei soldi" e apri "Vedi i grafici" su una card.`,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var Ae = {
    cinema: {
      title: `🎬 Il Cinema`,
      desc: `Nel dopoguerra un biglietto, calcolato con i soldi di oggi, costava pochissimo; poi, decennio dopo decennio, andare al cinema è diventato sempre più caro, fino al picco degli anni Novanta-Duemila. Da lì, il prezzo reale ha ripreso a scendere, anche per la concorrenza dello streaming: oggi, a 7,30 €, il biglietto medio costa in termini reali meno di quanto costasse nel 2000, e anche meno degli anni Novanta.`,
    },
    benzina: {
      title: `⛽ La Benzina`,
      desc: `La linea della benzina è la fotografia della storia mondiale. Negli anni del boom economico l'energia costava pochissimo: nel 1970 un litro valeva l'equivalente di 1,67 € di oggi. Poi, improvvisamente, la linea si impenna per la crisi petrolifera. Nel 1980 fare il pieno è un salasso: la benzina tocca il suo record storico con un costo reale equivalente a quasi 2,20 euro al litro. Un prezzo persino più alto dei periodi più cari che stiamo vivendo oggi (2,05 €).`,
    },
    pane: {
      title: `🥖 Il Pane"`,
      desc: `Nel 1950, appena dopo la guerra, il pane pesava relativamente molto sul bilancio familiare (2,72 € equivalenti ad oggi). Poi, negli anni del boom economico il suo prezzo reale scende fino al minimo storico del 1970 (sotto i 2,10 €). Dal 1980 in poi si registra una salita quasi ininterrotta: compriamo meno pane ma vogliamo prodotti più ricercati (farine integrali, lievito madre) e i costi dell'energia per i forni sono esplosi. Oggi, a 3,90 € al chilo, il pane ha il costo reale più alto della sua storia.`,
    },
    giornale: {
      title: `📰 Il Quotidiano`,
      desc: `Chi comprava il giornale nel 1950 pagava 20 lire: rivalutate a oggi, appena 50 centesimi. Da lì la linea sale quasi ininterrottamente, ma non perché stampare sia diventato più caro in sé: le copie vendute in edicola sono crollate di circa l'80% negli ultimi quindici anni, complice l'informazione gratuita online. I costi fissi di carta, stampa e distribuzione restano, e si spalmano su sempre meno lettori: il prezzo di copertina sale proprio per compensare chi il giornale non lo compra più.`,
    },
  },
  E = {
    pane: `var(--chart-series-1)`,
    benzina: `var(--chart-series-2)`,
    cinema: `var(--chart-series-3)`,
    giornale: `var(--chart-series-4)`,
  },
  D = {
    cinema: {
      certain: !0,
      text: `Dato certificato su fonte primaria su tutta la serie: tavole ufficiali ISTAT/SIAE (1950-2009), indice NIC-Cinema ISTAT (2010-2020), Cinetel/ANICA (2026) — stessa metodologia (incassi ÷ biglietti venduti) su tutto l'arco temporale.`,
    },
    benzina: {
      certain: !0,
      text: `Dato certificato dal 1960 al 2026: Tavole UNEM (ex Unione Petrolifera)/Ministero dello Sviluppo Economico fino al 2018, poi indice NIC-Benzina ISTAT e Osservatorio prezzi carburanti MIMIT per il 2026. Il 1950 non è mostrato: nessuna fonte ufficiale copre gli anni prima del 1960.`,
    },
    pane: {
      certain: !0,
      text: `Dato certificato dal 1950 al 2020 dalla tavola ufficiale ISTAT ("L'Italia in 150 anni", prezzi al consumo, più indice NIC-Pane 2016-2025). Il valore 2026 (3,90 €) è una proiezione dagli stessi indici ISTAT/NIC, più rappresentativa della media nazionale rispetto al singolo dato di mercato disponibile (4,99 €, di fascia alta).`,
    },
    giornale: {
      certain: !0,
      text: `Prezzo di copertina dal 1950 al 2026, verificabile sugli archivi storici dei quotidiani (es. Corriere della Sera).`,
    },
  },
  je = `Il prezzo reale si ottiene moltiplicando il prezzo nominale per il coefficiente ufficiale dell'inflazione generale (indice ISTAT FOI, base 1913=1) tra l'anno storico e il 2026 — lo stesso indice e lo stesso metodo usati in tutto il resto del sito, verificabile su Rivaluta ISTAT.`,
  Me = `I minuti di lavoro si ottengono dividendo il prezzo per una stima del salario netto orario medio, poi moltiplicando per 60. Per questo l'analisi qui parte dal 2000, anche quando il prezzo da solo avrebbe una serie più lunga: prima di quell'anno l'ISTAT non pubblica alcuna serie scaricabile sui salari, e il dato resterebbe una stima non verificabile.`,
  Ne = { cinema: 1950, pane: 1950, giornale: 1950, benzina: 1960 },
  Pe = 2e3;
function Fe({ productKey: e, onClose: t }) {
  let [n, r] = (0, _.useState)(`nominale`),
    i = De.indexOf(e),
    a = Ae[e],
    o = E[e] ?? `var(--note-lira-10000)`,
    s = re(),
    c = n === `nominale` ? ie : n === `lavoro` ? oe : ae,
    l = n === `lavoro` ? (e) => `${Math.round(e)}'` : (e) => `€${e.toFixed(2)}`,
    u = n === `lavoro` ? Pe : (Ne[e] ?? Pe),
    d = C.filter((e) => e >= u),
    f = Array.from({ length: 2026 - u + 1 }, (e, t) => u + t),
    p = f.map((e) => ve(c[i].table, e));
  return (0, x.jsx)(`div`, {
    className: `modal-overlay`,
    onClick: t,
    style: { zIndex: 1e5, overflowY: `auto`, padding: s ? `0` : `40px 0` },
    children: (0, x.jsxs)(`div`, {
      onClick: (e) => e.stopPropagation(),
      style: {
        background: `var(--color-paper)`,
        color: `var(--color-ink)`,
        maxWidth: `var(--layout-modal-sm)`,
        margin: `0 auto`,
        width: `100%`,
        minHeight: s ? `100%` : void 0,
        border: s ? `none` : `var(--border-hairline) solid var(--color-ink-12)`,
        boxShadow: s ? `none` : `var(--shadow-stage)`,
      },
      children: [
        (0, x.jsxs)(`div`, {
          style: {
            borderBottom: `var(--border-hairline) solid var(--color-ink-10)`,
            padding: s ? `18px 20px` : `24px 36px`,
            display: `flex`,
            justifyContent: `space-between`,
            alignItems: `center`,
            gap: `var(--space-4)`,
            position: s ? `sticky` : `static`,
            top: 0,
            background: `var(--color-paper)`,
            zIndex: 1,
          },
          children: [
            (0, x.jsx)(`span`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `var(--fs-body-sm)`,
                fontWeight: `var(--fw-extrabold)`,
              },
              children: a.title,
            }),
            (0, x.jsx)(`button`, {
              onClick: t,
              style: {
                background: `none`,
                border: `var(--border-hairline) solid var(--color-ink-15)`,
                padding: s ? `10px 16px` : `6px 16px`,
                cursor: `pointer`,
                fontFamily: `var(--font-display)`,
                fontSize: `var(--fs-label)`,
                fontWeight: `var(--fw-bold)`,
                letterSpacing: `var(--tracking-caps-md)`,
                textTransform: `uppercase`,
                color: `var(--color-ink)`,
                opacity: `var(--text-muted)`,
                flexShrink: 0,
                minHeight: s ? 44 : void 0,
              },
              children: `Chiudi ×`,
            }),
          ],
        }),
        (0, x.jsxs)(`div`, {
          style: { padding: s ? `22px 20px 28px` : `32px 36px 40px` },
          children: [
            (0, x.jsx)(`p`, {
              style: {
                fontFamily: `var(--font-body)`,
                fontSize: `var(--fs-body-sm)`,
                lineHeight: `var(--leading-relaxed)`,
                opacity: `var(--text-soft)`,
                marginBottom: 28,
              },
              children: a.desc,
            }),
            (0, x.jsxs)(`div`, {
              style: {
                display: `flex`,
                gap: `var(--space-2-5)`,
                marginBottom: 28,
                flexWrap: `wrap`,
              },
              children: [
                (0, x.jsx)(`button`, {
                  onClick: () => r(`nominale`),
                  style: {
                    padding: s ? `11px 16px` : `9px 16px`,
                    background: n === `nominale` ? `var(--color-ink)` : `transparent`,
                    color: n === `nominale` ? `var(--color-paper)` : `var(--color-ink)`,
                    border: `var(--border-hairline) solid var(--color-ink)`,
                    fontWeight: `var(--fw-bold)`,
                    cursor: `pointer`,
                    borderRadius: `var(--radius-sm)`,
                    fontSize: `var(--fs-control)`,
                  },
                  children: `Prezzo nominale`,
                }),
                (0, x.jsx)(`button`, {
                  onClick: () => r(`reale`),
                  style: {
                    padding: s ? `11px 16px` : `9px 16px`,
                    background: n === `reale` ? `var(--color-ink)` : `transparent`,
                    color: n === `reale` ? `var(--color-paper)` : `var(--color-ink)`,
                    border: `var(--border-hairline) solid var(--color-ink)`,
                    fontWeight: `var(--fw-bold)`,
                    cursor: `pointer`,
                    borderRadius: `var(--radius-sm)`,
                    fontSize: `var(--fs-control)`,
                  },
                  children: `Prezzo reale 2026`,
                }),
                (0, x.jsx)(`button`, {
                  onClick: () => r(`lavoro`),
                  style: {
                    padding: s ? `11px 16px` : `9px 16px`,
                    background: n === `lavoro` ? `var(--color-ink)` : `transparent`,
                    color: n === `lavoro` ? `var(--color-paper)` : `var(--color-ink)`,
                    border: `var(--border-hairline) solid var(--color-ink)`,
                    fontWeight: `var(--fw-bold)`,
                    cursor: `pointer`,
                    borderRadius: `var(--radius-sm)`,
                    fontSize: `var(--fs-control)`,
                  },
                  children: `Minuti di lavoro`,
                }),
              ],
            }),
            (0, x.jsx)(Oe, {
              years: f,
              data: p,
              anchors: d,
              color: o,
              fmtY: l,
              label: T[i],
            }),
            (() => {
              let t = D[e],
                r = n === `lavoro`,
                i =
                  n === `lavoro`
                    ? `Prezzo e salario certificati (${u}-2026)`
                    : `Prezzo certificato su fonte primaria (${u}-2026)`;
              return (0, x.jsxs)(`div`, {
                style: {
                  marginTop: 20,
                  borderTop: `var(--border-hairline) solid var(--color-ink-12)`,
                  paddingTop: 18,
                },
                children: [
                  (0, x.jsxs)(`div`, {
                    style: {
                      display: `inline-block`,
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-label-xs)`,
                      fontWeight: `var(--fw-extrabold)`,
                      letterSpacing: `var(--tracking-wide)`,
                      color: `var(--color-ink)`,
                      background: `color-mix(in srgb, ${he} 16%, transparent)`,
                      padding: `5px 10px`,
                      borderRadius: `var(--radius-sm)`,
                      marginBottom: 12,
                    },
                    children: [t.certain ? `✅` : `⚠️`, ` `, i],
                  }),
                  (0, x.jsxs)(`p`, {
                    style: {
                      fontFamily: `var(--font-body)`,
                      fontSize: `var(--fs-caption)`,
                      lineHeight: `var(--leading-body)`,
                      opacity: `var(--text-emphasis)`,
                      margin: 0,
                    },
                    children: [
                      (0, x.jsx)(`strong`, { children: `Prezzo — ` }),
                      t.text,
                    ],
                  }),
                  n === `reale` &&
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-caption)`,
                        lineHeight: `var(--leading-body)`,
                        opacity: `var(--text-emphasis)`,
                        marginTop: 10,
                      },
                      children: [
                        (0, x.jsx)(`strong`, { children: `Metodo — ` }),
                        je,
                      ],
                    }),
                  r &&
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-caption)`,
                        lineHeight: `var(--leading-body)`,
                        opacity: `var(--text-emphasis)`,
                        marginTop: 10,
                      },
                      children: [
                        (0, x.jsx)(`strong`, { children: `Salario — ` }),
                        Me,
                      ],
                    }),
                ],
              });
            })(),
          ],
        }),
      ],
    }),
  });
}
function Ie({ value: e, currency: t, color: n, subject: r }) {
  let i = `var(--illus-coin)`,
    a = `var(--illus-skin)`,
    o = `var(--illus-skin-shadow)`,
    s = `var(--color-ink)`,
    c = t === `lire`,
    l = c
      ? e >= 1e6
        ? `${e / 1e6}M`
        : e >= 1e3
          ? `${e / 1e3}k`
          : String(e)
      : String(e),
    u = c ? `₤` : `€`,
    d = l.length > 4 ? 22 : l.length > 3 ? 26 : 32;
  return (0, x.jsxs)(`svg`, {
    viewBox: `0 0 240 124`,
    width: `100%`,
    height: `100%`,
    style: { display: `block` },
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, x.jsx)(`rect`, {
        x: `0`,
        y: `0`,
        width: `240`,
        height: `124`,
        fill: `var(--illus-frame)`,
      }),
      (0, x.jsx)(`rect`, {
        x: `0`,
        y: `0`,
        width: `240`,
        height: `9`,
        fill: n,
      }),
      (0, x.jsx)(`rect`, {
        x: `0`,
        y: `115`,
        width: `240`,
        height: `9`,
        fill: n,
      }),
      (0, x.jsx)(`rect`, {
        x: `96`,
        y: `9`,
        width: `7`,
        height: `106`,
        fill: i,
      }),
      (0, x.jsx)(`rect`, {
        x: `103`,
        y: `9`,
        width: `78`,
        height: `106`,
        fill: n,
        opacity: `0.18`,
      }),
      (0, x.jsx)(`rect`, {
        x: `181`,
        y: `9`,
        width: `7`,
        height: `106`,
        fill: i,
      }),
      (0, x.jsx)(`rect`, {
        x: `118`,
        y: `76`,
        width: `63`,
        height: `39`,
        rx: `2`,
        fill: n,
        opacity: `0.9`,
      }),
      (0, x.jsx)(`rect`, {
        x: `140`,
        y: `65`,
        width: `21`,
        height: `16`,
        fill: a,
      }),
      (0, x.jsx)(`ellipse`, {
        cx: `150`,
        cy: `55`,
        rx: `20`,
        ry: `22`,
        fill: a,
      }),
      (0, x.jsx)(`ellipse`, {
        cx: `150`,
        cy: `38`,
        rx: `20`,
        ry: `10`,
        fill: o,
      }),
      (0, x.jsx)(`rect`, {
        x: `130`,
        y: `38`,
        width: `40`,
        height: `12`,
        fill: o,
      }),
      (0, x.jsx)(`rect`, {
        x: `130`,
        y: `38`,
        width: `6`,
        height: `22`,
        rx: `3`,
        fill: o,
      }),
      (0, x.jsx)(`ellipse`, { cx: `130`, cy: `57`, rx: `4`, ry: `5`, fill: a }),
      (0, x.jsx)(`text`, {
        x: `11`,
        y: 44 + (32 - d) * 0.5,
        fontFamily: `var(--font-display)`,
        fontWeight: `var(--fw-black)`,
        fontSize: d,
        fill: s,
        letterSpacing: `-1`,
        children: l,
      }),
      (0, x.jsxs)(`text`, {
        x: `11`,
        y: `60`,
        fontFamily: `var(--font-display)`,
        fontWeight: `var(--fw-extrabold)`,
        fontSize: `var(--fs-note-face-label)`,
        fill: s,
        opacity: `0.7`,
        letterSpacing: `1`,
        children: [u, ` `, t.toUpperCase()],
      }),
      r &&
        (0, x.jsx)(`text`, {
          x: `11`,
          y: `76`,
          fontFamily: `var(--font-body)`,
          fontStyle: `italic`,
          fontSize: `var(--fs-note-face-name)`,
          fill: s,
          opacity: `0.62`,
          children: r,
        }),
      (0, x.jsx)(`rect`, {
        x: `109`,
        y: `26`,
        width: `20`,
        height: `3`,
        rx: `1`,
        fill: s,
        opacity: `0.35`,
      }),
      (0, x.jsx)(`rect`, {
        x: `109`,
        y: `32`,
        width: `15`,
        height: `3`,
        rx: `1`,
        fill: s,
        opacity: `0.35`,
      }),
      (0, x.jsx)(`rect`, {
        x: `109`,
        y: `38`,
        width: `20`,
        height: `3`,
        rx: `1`,
        fill: s,
        opacity: `0.35`,
      }),
      (0, x.jsx)(`rect`, {
        x: `109`,
        y: `44`,
        width: `11`,
        height: `3`,
        rx: `1`,
        fill: s,
        opacity: `0.35`,
      }),
      (0, x.jsx)(`circle`, {
        cx: `140`,
        cy: `32`,
        r: `9`,
        fill: n,
        opacity: `0.5`,
      }),
      (0, x.jsx)(`circle`, {
        cx: `140`,
        cy: `32`,
        r: `5`,
        fill: n,
        opacity: `0.4`,
      }),
      (0, x.jsx)(`text`, {
        x: `188`,
        y: `110`,
        fontFamily: `var(--font-display)`,
        fontWeight: `var(--fw-black)`,
        fontSize: `var(--fs-note-face-value)`,
        fill: s,
        opacity: `0.7`,
        children: l,
      }),
      (0, x.jsx)(`rect`, {
        x: `12`,
        y: `88`,
        width: `5`,
        height: `5`,
        fill: s,
        opacity: `0.25`,
      }),
      (0, x.jsx)(`rect`, {
        x: `20`,
        y: `88`,
        width: `5`,
        height: `5`,
        fill: s,
        opacity: `0.25`,
      }),
      (0, x.jsx)(`rect`, {
        x: `12`,
        y: `96`,
        width: `5`,
        height: `5`,
        fill: s,
        opacity: `0.25`,
      }),
      (0, x.jsx)(`rect`, {
        x: `20`,
        y: `96`,
        width: `5`,
        height: `5`,
        fill: s,
        opacity: `0.25`,
      }),
      (0, x.jsx)(`rect`, {
        x: `16`,
        y: `92`,
        width: `5`,
        height: `5`,
        fill: s,
        opacity: `0.15`,
      }),
      (0, x.jsx)(`line`, {
        x1: `0`,
        y1: `51`,
        x2: `7`,
        y2: `51`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `0`,
        y1: `57`,
        x2: `7`,
        y2: `57`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `0`,
        y1: `63`,
        x2: `7`,
        y2: `63`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `233`,
        y1: `51`,
        x2: `240`,
        y2: `51`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `233`,
        y1: `57`,
        x2: `240`,
        y2: `57`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`line`, {
        x1: `233`,
        y1: `63`,
        x2: `240`,
        y2: `63`,
        stroke: s,
        strokeWidth: `1`,
        opacity: `0.2`,
      }),
      (0, x.jsx)(`rect`, {
        x: `0.5`,
        y: `0.5`,
        width: `239`,
        height: `123`,
        fill: `none`,
        stroke: n,
        strokeWidth: `1`,
        opacity: `0.25`,
      }),
    ],
  });
}
function Le({
  year: e,
  avail: t,
  selected: n,
  setSelected: r,
  total: i,
  totalLabel: a,
  totalNote: o,
  catchPulse: s,
  accent: c,
}) {
  return (0, x.jsxs)(`div`, {
    style: {
      display: `flex`,
      flexDirection: `column`,
      alignItems: `center`,
      gap: `var(--space-4)`,
      padding: `32px 20px 28px`,
    },
    children: [
      (0, x.jsxs)(`div`, {
        style: { position: `relative` },
        children: [
          (0, x.jsxs)(`svg`, {
            viewBox: `0 0 200 70`,
            width: `140`,
            style: { display: `block`, overflow: `visible` },
            xmlns: `http://www.w3.org/2000/svg`,
            children: [
              (0, x.jsx)(`path`, {
                d: `M14 6 Q10 6 8 10 L8 46 Q8 52 14 52 L78 52 Q82 62 72 68 Q86 58 92 52 L186 52 Q192 52 192 46 L192 10 Q192 6 186 6 Z`,
                fill: `var(--color-paper)`,
                stroke: `var(--color-ink)`,
                strokeWidth: `2.2`,
                strokeLinejoin: `round`,
              }),
              (0, x.jsx)(`path`, {
                d: `M18 10 Q14 10 14 14 L14 22 Q50 20 100 22 Q150 20 186 22 L186 14 Q186 10 182 10 Z`,
                fill: `var(--color-white)`,
                opacity: `0.18`,
              }),
            ],
          }),
          (0, x.jsxs)(`div`, {
            style: {
              position: `absolute`,
              right: -8,
              bottom: 21,
              width: 150,
              height: 16,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
              fontFamily: `var(--font-display)`,
              fontSize: `var(--fs-bubble)`,
              fontWeight: `var(--fw-extrabold)`,
              color: `var(--color-ink)`,
              letterSpacing: `var(--tracking-normal)`,
              lineHeight: `var(--leading-tight)`,
              textAlign: `center`,
              padding: `0 12px`,
              boxSizing: `border-box`,
            },
            children: [`Nel `, e, ` avevo in tasca...`],
          }),
        ],
      }),
      (0, x.jsx)(
        `div`,
        {
          style: {
            width: 104,
            height: 130,
            animation: `bobbing 5s ease-in-out infinite, catchBounce 0.5s ease`,
            flexShrink: 0,
          },
          children: (0, x.jsx)(ee, {}),
        },
        s,
      ),
      (0, x.jsxs)(`div`, {
        style: {
          display: `flex`,
          flexDirection: `column`,
          gap: `var(--space-1)`,
          alignItems: `center`,
          textAlign: `center`,
        },
        children: [
          (0, x.jsx)(
            `div`,
            {
              style: {
                fontFamily: `var(--font-display)`,
                fontWeight: `var(--fw-black)`,
                fontSize: `var(--fs-total-mobile)`,
                lineHeight: `var(--leading-flat)`,
                letterSpacing: `var(--tracking-tight)`,
                color: i > 0 ? c : `var(--color-ink-50)`,
                animation: `totalPop 0.4s ease`,
                display: `inline-block`,
              },
              children: a,
            },
            s,
          ),
          (0, x.jsx)(`div`, {
            style: {
              fontFamily: `var(--font-body)`,
              fontStyle: `italic`,
              fontSize: `var(--fs-body-xs)`,
              lineHeight: `var(--leading-label)`,
              opacity: `var(--text-soft)`,
              maxWidth: `var(--measure-sm)`,
              minHeight: 84,
              color: `var(--color-ink)`,
            },
            children: o,
          }),
        ],
      }),
      (0, x.jsxs)(`div`, {
        style: {
          display: `flex`,
          alignItems: `center`,
          gap: `var(--space-2)`,
          opacity: `var(--text-subtle)`,
          marginTop: 4,
        },
        children: [
          (0, x.jsx)(`img`, {
            src: te,
            alt: ``,
            style: { width: 40, height: 26, objectFit: `contain` },
          }),
          (0, x.jsx)(`span`, {
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: `var(--fs-label-sm)`,
              fontWeight: `var(--fw-bold)`,
              letterSpacing: `var(--tracking-caps-md)`,
              textTransform: `uppercase`,
              color: `var(--color-ink)`,
            },
            children: `Il tuo portafoglio`,
          }),
        ],
      }),
      (0, x.jsx)(`div`, {
        style: {
          display: `grid`,
          gridTemplateColumns: `repeat(2, 1fr)`,
          gap: `3vw`,
          width: `100%`,
          padding: `1vh 0`,
        },
        children: t.map((e) => {
          let t = n.includes(e.id);
          return (0, x.jsxs)(
            `div`,
            {
              onClick: () =>
                r((t) =>
                  t.includes(e.id) ? t.filter((t) => t !== e.id) : [...t, e.id],
                ),
              style: {
                width: `100%`,
                aspectRatio: `240 / 124`,
                borderRadius: `var(--radius-lg)`,
                overflow: `hidden`,
                cursor: `pointer`,
                position: `relative`,
                border: t ? `var(--border-thick) solid ${c}` : `var(--border-thick) solid transparent`,
                boxShadow: t
                  ? `0 10px 22px var(--color-shadow-24)`
                  : `0 2px 6px var(--color-shadow-14)`,
                transform: t ? `translateY(-4px)` : `translateY(0)`,
                transition: `transform var(--motion-ui) ease, box-shadow var(--motion-ui) ease, border-color var(--motion-ui) ease`,
              },
              children: [
                (0, x.jsx)(Ie, {
                  value: e.value,
                  currency: e.currency,
                  color: e.color,
                  subject: e.subject,
                }),
                t &&
                  (0, x.jsx)(`div`, {
                    style: {
                      position: `absolute`,
                      top: 5,
                      right: 5,
                      width: 20,
                      height: 20,
                      borderRadius: `var(--radius-full)`,
                      background: c,
                      color: `var(--color-ink)`,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                      fontSize: `var(--fs-badge)`,
                      fontWeight: `var(--fw-black)`,
                      boxShadow: `var(--shadow-badge-sm)`,
                    },
                    children: `✓`,
                  }),
              ],
            },
            e.id,
          );
        }),
      }),
    ],
  });
}
var Re = [5, 10, 20, 50, 100, 200],
  ze = [
    {
      id: `A`,
      concept: `cultura`,
      designer: `Studio Joost Grootens`,
      label: `Finalista A`,
      colors: {
        5: `var(--finalist-a-5)`,
        10: `var(--finalist-a-10)`,
        20: `var(--finalist-a-20)`,
        50: `var(--finalist-a-50)`,
        100: `var(--finalist-a-100)`,
        200: `var(--finalist-a-200)`,
      },
    },
    {
      id: `B`,
      concept: `fiumi`,
      designer: `PunktFormStrich`,
      label: `Finalista B`,
      colors: {
        5: `var(--finalist-b-5)`,
        10: `var(--finalist-b-10)`,
        20: `var(--finalist-b-20)`,
        50: `var(--finalist-b-50)`,
        100: `var(--finalist-b-100)`,
        200: `var(--finalist-b-200)`,
      },
    },
    {
      id: `C`,
      concept: `cultura`,
      designer: `Neue Gestaltung GmbH`,
      label: `Finalista C`,
      colors: {
        5: `var(--finalist-c-5)`,
        10: `var(--finalist-c-10)`,
        20: `var(--finalist-c-20)`,
        50: `var(--finalist-c-50)`,
        100: `var(--finalist-c-100)`,
        200: `var(--finalist-c-200)`,
      },
    },
    {
      id: `D`,
      concept: `fiumi`,
      designer: `Rudy Guedj e François Girard-Meunier`,
      label: `Finalista D`,
      colors: {
        5: `var(--finalist-d-5)`,
        10: `var(--finalist-d-10)`,
        20: `var(--finalist-d-20)`,
        50: `var(--finalist-d-50)`,
        100: `var(--finalist-d-100)`,
        200: `var(--finalist-d-200)`,
      },
    },
    {
      id: `E`,
      concept: `cultura`,
      designer: `Myrsini Vardopoulou`,
      label: `Finalista E`,
      colors: {
        5: `var(--finalist-e-5)`,
        10: `var(--finalist-e-10)`,
        20: `var(--finalist-e-20)`,
        50: `var(--finalist-e-50)`,
        100: `var(--finalist-e-100)`,
        200: `var(--finalist-e-200)`,
      },
    },
    {
      id: `F`,
      concept: `cultura`,
      designer: `Jan Robert Dünnweller`,
      label: `Finalista F`,
      colors: {
        5: `var(--finalist-f-5)`,
        10: `var(--finalist-f-10)`,
        20: `var(--finalist-f-20)`,
        50: `var(--finalist-f-50)`,
        100: `var(--finalist-f-100)`,
        200: `var(--finalist-f-200)`,
      },
    },
    {
      id: `G`,
      concept: `cultura`,
      designer: `Rubio & del Amo e Cruz más Cruz`,
      label: `Finalista G`,
      colors: {
        5: `var(--finalist-g-5)`,
        10: `var(--finalist-g-10)`,
        20: `var(--finalist-g-20)`,
        50: `var(--finalist-g-50)`,
        100: `var(--finalist-g-100)`,
        200: `var(--finalist-g-200)`,
      },
    },
    {
      id: `H`,
      concept: `fiumi`,
      designer: `Atelier Goppel-Toperngpong`,
      label: `Finalista H`,
      colors: {
        5: `var(--finalist-h-5)`,
        10: `var(--finalist-h-10)`,
        20: `var(--finalist-h-20)`,
        50: `var(--finalist-b-50)`,
        100: `var(--finalist-h-100)`,
        200: `var(--finalist-h-200)`,
      },
    },
    {
      id: `I`,
      concept: `fiumi`,
      designer: `Isabelle Daëron`,
      label: `Finalista I`,
      colors: {
        5: `var(--finalist-i-5)`,
        10: `var(--finalist-i-10)`,
        20: `var(--finalist-i-20)`,
        50: `var(--finalist-i-50)`,
        100: `var(--finalist-i-100)`,
        200: `var(--finalist-i-200)`,
      },
    },
    {
      id: `J`,
      concept: `fiumi`,
      designer: `Ville Tietäväinen`,
      label: `Finalista J`,
      colors: {
        5: `var(--finalist-j-5)`,
        10: `var(--finalist-j-10)`,
        20: `var(--finalist-j-20)`,
        50: `var(--finalist-j-50)`,
        100: `var(--finalist-j-100)`,
        200: `var(--finalist-j-200)`,
      },
    },
  ];
function Be() {
  let [e, t] = (0, _.useState)(1980),
    [n, r] = (0, _.useState)(() => Se(1980)),
    [i, a] = (0, _.useState)(null),
    [o, s] = (0, _.useState)(!1),
    [c, l] = (0, _.useState)(0),
    u = (0, _.useRef)(1980),
    d = (0, _.useRef)(n.length);
  ((0, _.useEffect)(() => {
    u.current !== e && ((u.current = e), r(Se(e)));
  }, [e]),
    (0, _.useEffect)(() => {
      (n.length > d.current && l((e) => e + 1), (d.current = n.length));
    }, [n]));
  let f = e <= 2001,
    p = xe(e);
  (p.filter((e) => n.includes(e.id)), p.filter((e) => !n.includes(e.id)));
  let m = [0, 75, 127, 190, 253, 323],
    h = p.filter((e) => n.includes(e.id)),
    g = h.length,
    v = p.map((e, t) => {
      let r = n.includes(e.id),
        a = 340 + (m[t] ?? t * 65),
        o = a + 130,
        s = h.indexOf(e),
        c = Math.min(38, 200 / Math.max(1, g - 1)),
        l = r ? 150 - o + (s - (g - 1) / 2) * c : 0,
        u = r ? Math.max(0, (5 - t) * 10) : 0,
        d = r ? 106 + u : 100,
        f = Math.max(1, p.length - 1),
        _ = r ? Math.round(50 + (t / f) * 44) : 0,
        v = `translateX(${Math.round(l)}px) translateY(${Math.round(d)}px) rotateZ(${_}deg) scale(${r ? 0.44 : 1})`,
        y = r ? 5 + s : 50 + t,
        // il sollevamento in hover vive su un wrapper separato, cosi' puo'
        // avere una durata propria (--motion-note-hover) senza rallentare il
        // volo della banconota dentro/fuori dal portafoglio
        _hov = !r && i === e.id;
      return { ...e, inside: r, hovered: _hov, noteLeft: a, z: y, transform: v };
    }),
    y = v.filter((e) => e.inside).reduce((e, t) => e + t.value, 0),
    b = f ? y / 1936.27 : y,
    ne = f ? `${be(y)} lire` : `${be(y)} €`,
    S = ye(e, 2026),
    C = y * S,
    _ex = f ? C / 1936.27 : C,
    _exS =
      _ex < 10
        ? _ex.toLocaleString(`it-IT`, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
        : be(_ex),
    ie = Math.max(5, Math.round(_ex / 5) * 5),
    ae = y === 0 ? `0 €` : `${_exS} €`,
    oe =
      y === 0
        ? `Il portafoglio è vuoto. Clicca una banconota per metterla dentro.`
        : `Se nel ${e} spendevi ${ne} per una spesa alimentare, per le bollette o per un servizio, oggi per comprare esattamente le stesse cose ti servirebbero circa ${_exS} €.`,
    ce = (S - 1) * 100,
    le = `${ce >= 0 ? `+` : ``}${ce.toLocaleString(`it-IT`, { maximumFractionDigits: 0 })}%`,
    ue =
      y === 0
        ? `Scegli qualche banconota per vedere il confronto con i prezzi di oggi.`
        : (0, x.jsxs)(x.Fragment, {
            children: [
              `Quello che nel `,
              e,
              ` compravi con `,
              ne,
              ` oggi costa circa `,
              _exS,
              ` €: è l'effetto dell'`,
              (0, x.jsx)(`strong`, { children: `inflazione` }),
              `, che da allora è stata del `,
              (0, x.jsx)(`strong`, { children: le }),
              `.`,
            ],
          });
  function de(e) {
    return y === 0
      ? `—`
      : e.toLocaleString(`it-IT`, { maximumFractionDigits: +(e < 10) });
  }
  function ge(e, t) {
    return Object.fromEntries(se.map((n) => [n.key, de(t / ve(n.table, e))]));
  }
  function _e(e, t) {
    return Object.fromEntries(se.map((n) => [n.key, t / ve(n.table, e)]));
  }
  let Ce = ge(e, b),
    we = ge(2026, _ex),
    Te = _e(e, b),
    Ee = _e(2026, _ex),
    Oe = y === 0 ? 0 : ie,
    Ae = {};
  for (let e of [200, 100, 50, 20, 10, 5])
    for (; Oe >= e; ) ((Ae[e] = (Ae[e] || 0) + 1), (Oe -= e));
  let E = Object.keys(Ae)
      .map(Number)
      .sort((e, t) => t - e),
    D = E.slice(0, 4).map((e, t) => ({
      v: e,
      count: Ae[e] > 1 ? `× ${Ae[e]}` : ``,
      color: pe[e],
      bird: fe[e][0],
      inst: fe[e][1],
      transform: `rotateY(${-10 + t * 6}deg) rotateX(6deg) translateZ(${t * 6}px)`,
    })),
    je = E.length > 4 ? `Mostrati i tagli principali dell'importo.` : ``,
    [Me, Ne] = (0, _.useState)(null),
    [Pe, Be] = (0, _.useState)(`A`),
    [Ue, We] = (0, _.useState)(!1),
    [Ge, Ke] = (0, _.useState)({}),
    [qe, Je] = (0, _.useState)(!1),
    [Ye, Xe] = (0, _.useState)(!1),
    [_sIP, _setIP] = (0, _.useState)(!1),
    [_hpF, _setHpF] = (0, _.useState)(!1),
    [_hpB, _setHpB] = (0, _.useState)(!1),
    [_navH, _setNavH] = (0, _.useState)(0),
    _ipDis = (0, _.useRef)(!1),
    _ecbRef = (0, _.useRef)(null),
    _navRef = (0, _.useRef)(null),
    Ze = (0, _.useRef)(null),
    Qe = (0, _.useRef)(null);
  (0, _.useEffect)(() => {
    if (!_navRef.current) return;
    let e = new ResizeObserver((e) => {
      for (let t of e) _setNavH(t.contentRect.height);
    });
    return (e.observe(_navRef.current), () => e.disconnect());
  }, []);
  (0, _.useEffect)(() => {
    let e = () => {
      if (Qe.current) {
        let e = Qe.current.getBoundingClientRect();
        Xe(e.bottom < 0);
      }
      let e = Ze.current;
      if (!e) return;
      let t = e.getBoundingClientRect(),
        n = e.offsetHeight - window.innerHeight,
        r = n > 0 ? Math.max(0, Math.min(1, -t.top / n)) : 0;
      Je(r > 0.4);
      let _r1 = _ecbRef.current
          ? _ecbRef.current.getBoundingClientRect()
          : null,
        _r2 = _r1 ? _r1.top < window.innerHeight * 0.85 : !1;
      t.bottom > 0 && r > 0.4 && !_r2
        ? _ipDis.current || _setIP(!0)
        : ((_ipDis.current = !1), _setIP(!1));
    };
    return (
      window.addEventListener(`scroll`, e, { passive: !0 }),
      () => window.removeEventListener(`scroll`, e)
    );
  }, []);
  let $e = ze.find((e) => e.id === Pe) ?? ze[0],
    et = () => {
      let e = !Ue;
      We(e);
      let t = {};
      // con 0 € in griglia ci sono i sei tagli della serie (Re), non i tagli
      // dell'importo (E): il ribaltamento deve valere su quelli mostrati
      ((E.length > 0 ? E : Re).forEach((n) => {
        t[n] = e;
      }),
        Ke(t));
    },
    O = `var(--color-accent)`,
    _ac2 = `var(--color-accent-ink)`,
    tt = (0, _.useRef)(null),
    k = re();
  return (0, x.jsxs)(`main`, {
    style: {
      background: `var(--color-paper)`,
      color: `var(--color-ink)`,
      fontFamily: `var(--font-body)`,
      minHeight: `100%`,
      overflowX: `clip`,
    },
    children: [
      (0, x.jsxs)(`div`, {
        ref: _navRef,
        style: {
          position: `fixed`,
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1e3,
          transform: Ye ? `translateY(0)` : `translateY(-100%)`,
          transition: `transform var(--motion-ui) var(--ease-standard)`,
          background: `var(--color-paper-94)`,
          backdropFilter: `blur(12px)`,
          borderBottom: `var(--border-hairline) solid var(--color-ink-10)`,
          padding: k ? `10px 14px` : `8px 24px`,
          display: `flex`,
          flexWrap: k ? `wrap` : `nowrap`,
          alignItems: `center`,
          gap: k ? `8px 10px` : 16,
        },
        children: [
          (0, x.jsx)(`span`, {
            style: {
              fontFamily: `var(--font-display)`,
              fontWeight: `var(--fw-black)`,
              fontSize: `var(--fs-nav-year)`,
              letterSpacing: `var(--tracking-tight)`,
              color: O,
              flexShrink: 0,
            },
            children: e,
          }),
          (0, x.jsx)(`input`, {
            type: `range`,
            min: 1960,
            max: 2025,
            step: 1,
            value: e,
            onChange: (e) => t(Number(e.target.value)),
            style: {
              flex: k ? 1 : `0 0 auto`,
              width: k ? void 0 : 280,
              minWidth: k ? 70 : void 0,
            },
          }),
          !k &&
            (0, x.jsx)(`div`, {
              style: {
                width: 1,
                height: 24,
                background: `var(--color-ink-12)`,
                flexShrink: 0,
              },
            }),
          (0, x.jsxs)(`div`, {
            style: {
              display: k ? `grid` : `flex`,
              alignItems: `center`,
              gap: `var(--space-1-5)`,
              flexWrap: k ? void 0 : `nowrap`,
              gridTemplateColumns: k ? `repeat(5, 1fr)` : void 0,
              width: k ? `100%` : void 0,
            },
            children: [
              v.map((e) => {
                let t = e.inside,
                  n =
                    e.currency === `lire` && e.value >= 1e3
                      ? `${e.value / 1e3}k`
                      : String(e.value);
                return (0, x.jsx)(
                  `button`,
                  {
                    onClick: () =>
                      r((t) =>
                        t.includes(e.id)
                          ? t.filter((t) => t !== e.id)
                          : [...t, e.id],
                      ),
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontWeight: `var(--fw-extrabold)`,
                      fontSize: `var(--fs-label-sm)`,
                      letterSpacing: `var(--tracking-slight)`,
                      textAlign: `center`,
                      padding: `4px 10px`,
                      borderRadius: `var(--radius-sm)`,
                      cursor: `pointer`,
                      border: `var(--border-thin) solid ${t ? O : `var(--color-ink-20)`}`,
                      background: t ? O : `transparent`,
                      color: t ? `var(--color-ink)` : `var(--color-ink-72)`,
                      transition: `all var(--motion-ui-fast) ease`,
                      flexShrink: k ? void 0 : 0,
                    },
                    children: n,
                  },
                  e.id,
                );
              }),
              k &&
                (0, x.jsx)(`span`, {
                  style: {
                    gridColumn: `auto / -1`,
                    justifySelf: `end`,
                    fontFamily: `var(--font-display)`,
                    fontWeight: `var(--fw-bold)`,
                    fontSize: `var(--fs-label-sm)`,
                    letterSpacing: `var(--tracking-caps-sm)`,
                    textTransform: `uppercase`,
                    color: `var(--color-ink-72)`,
                    whiteSpace: `nowrap`,
                  },
                  children: ne,
                }),
            ],
          }),
          !k &&
            (0, x.jsx)(`span`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontWeight: `var(--fw-bold)`,
                fontSize: `var(--fs-label-sm)`,
                letterSpacing: `var(--tracking-caps-sm)`,
                textTransform: `uppercase`,
                color: `var(--color-ink-72)`,
                flexShrink: 0,
                whiteSpace: `nowrap`,
              },
              children: ne,
            }),
        ],
      }),
      (0, x.jsx)(`section`, {
        style: {
          minHeight: `100svh`,
          display: `flex`,
          flexDirection: `column`,
        },
        children: (0, x.jsxs)(`div`, {
          style: {
            flex: 1,
            display: `flex`,
            flexDirection: `column`,
            justifyContent: `center`,
            padding: `6vh 5vw 5vh`,
            gap: `6vh`,
          },
          children: [
            (0, x.jsxs)(`h1`, {
              style: { margin: 0 },
              children: [
                (0, x.jsx)(`span`, {
                  style: {
                    display: `block`,
                    fontFamily: `var(--font-display)`,
                    fontStyle: `italic`,
                    fontWeight: `var(--fw-extrabold)`,
                    fontSize: `var(--fs-hero)`,
                    lineHeight: `var(--leading-display)`,
                    letterSpacing: `var(--tracking-tight)`,
                    color: `var(--color-ink)`,
                  },
                  children: `Le banconote`,
                }),
                (0, x.jsx)(`span`, {
                  style: {
                    display: `block`,
                    fontFamily: `var(--font-display)`,
                    fontWeight: `var(--fw-black)`,
                    fontSize: `var(--fs-hero)`,
                    lineHeight: `var(--leading-display)`,
                    letterSpacing: `var(--tracking-tight)`,
                    WebkitTextStroke: `1.5px var(--color-ink-15)`,
                    color: `transparent`,
                    userSelect: `none`,
                  },
                  children: `della tua`,
                }),
                (0, x.jsx)(`span`, {
                  style: {
                    display: `block`,
                    fontFamily: `var(--font-display)`,
                    fontWeight: `var(--fw-black)`,
                    fontSize: `var(--fs-hero)`,
                    lineHeight: `var(--leading-display)`,
                    letterSpacing: `var(--tracking-tight)`,
                    color: O,
                  },
                  children: `vita`,
                }),
              ],
            }),
            (0, x.jsxs)(`div`, {
              style: {
                display: `grid`,
                gridTemplateColumns: k ? `1fr` : `minmax(0,1fr) minmax(0,1fr)`,
                gap: k ? 28 : `5vw`,
                alignItems: k ? `start` : `end`,
                paddingTop: `3vh`,
                borderTop: `var(--border-hairline) solid var(--color-ink-10)`,
              },
              children: [
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontStyle: `italic`,
                        fontWeight: `var(--fw-medium)`,
                        fontSize: `var(--fs-lead)`,
                        lineHeight: `var(--leading-snug)`,
                        color: `var(--color-ink)`,
                        margin: 0,
                      },
                      children: `Nel tempo le banconote cambiano, ma soprattutto cambia quello che ti permettono di fare.`,
                    }),
                    (0, x.jsx)(`div`, {
                      style: {
                        marginTop: 16,
                        width: 40,
                        height: 2,
                        background: O,
                        opacity: `var(--text-secondary)`,
                      },
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `flex-start`,
                    justifyContent: `flex-start`,
                    rowGap: k ? 24 : 41,
                    columnGap: 0,
                    alignSelf: `start`,
                    width: k ? `100%` : 530,
                    height: k ? `auto` : 137,
                    paddingTop: 11,
                    paddingBottom: 11,
                  },
                  children: [
                    (0, x.jsx)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontStyle: `normal`,
                        fontSize: `var(--fs-body)`,
                        fontWeight: `var(--fw-regular)`,
                        lineHeight: `var(--leading-body)`,
                        opacity: `var(--text-muted)`,
                        margin: 0,
                      },
                      children: `Scegli un anno, apri il portafoglio e tira fuori le banconote: guarda cosa ti permettevano di comprare allora e quanto valgono oggi.`,
                    }),
                    (0, x.jsx)(He, {
                      onClick: () =>
                        tt.current?.scrollIntoView({ behavior: `smooth` }),
                      accent: _ac2,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, x.jsx)(`section`, {
        ref: tt,
        style: {
          background: `var(--color-paper-deep)`,
          borderTop: `var(--border-hairline) solid var(--color-ink-08)`,
        },
        children: (0, x.jsx)(`div`, {
          style: {
            paddingTop: 27,
            paddingRight: k ? 20 : 62,
            paddingBottom: 35,
            paddingLeft: k ? 20 : 62,
            maxWidth: `var(--layout-max-width)`,
            margin: `0 auto`,
          },
          children: (0, x.jsxs)(`div`, {
            style: {
              display: `grid`,
              gridTemplateColumns: k ? `1fr` : `minmax(0,1.4fr) minmax(0,1fr)`,
              gap: k ? 20 : `6vw`,
              alignItems: k ? `start` : `end`,
              marginBottom: `2vh`,
            },
            children: [
              (0, x.jsxs)(`div`, {
                children: [
                  (0, x.jsxs)(`div`, {
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontWeight: `var(--fw-black)`,
                      fontSize: k ? `var(--fs-year-mobile)` : `var(--fs-year)`,
                      lineHeight: `var(--leading-hero)`,
                      letterSpacing: `var(--tracking-tighter)`,
                      color: `var(--color-ink)`,
                      position: `relative`,
                    },
                    children: [
                      e,
                      (0, x.jsx)(`span`, {
                        style: {
                          position: `absolute`,
                          top: `0.05em`,
                          left: 0,
                          fontWeight: `var(--fw-black)`,
                          fontSize: `inherit`,
                          letterSpacing: `inherit`,
                          WebkitTextStroke: `1px var(--color-ink-06)`,
                          color: `transparent`,
                          userSelect: `none`,
                          zIndex: -1,
                          transform: `translateX(0.04em)`,
                        },
                        children: e,
                      }),
                    ],
                  }),
                  (0, x.jsx)(`div`, {
                    style: {
                      marginTop: 16,
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-label)`,
                      fontWeight: `var(--fw-bold)`,
                      letterSpacing: `var(--tracking-caps-2xl)`,
                      textTransform: `uppercase`,
                      color: _ac2,
                      opacity: 1,
                    },
                    children: f ? `Lira italiana` : `Euro`,
                  }),
                ],
              }),
              (0, x.jsxs)(`div`, {
                children: [
                  (0, x.jsx)(`p`, {
                    style: {
                      fontFamily: `var(--font-body)`,
                      fontStyle: `italic`,
                      fontSize: `var(--fs-body-intro)`,
                      lineHeight: `var(--leading-body)`,
                      opacity: `var(--text-subtle)`,
                      marginBottom: 24,
                    },
                    children: f
                      ? `Le banconote in circolazione nel ${e}: scegli quelle che avresti avuto in tasca.`
                      : `Nel ${e} la lira non esiste più: nel portafoglio ci sono gli euro. Scegli quelli da mettere in tasca.`,
                  }),
                  (0, x.jsx)(`input`, {
                    type: `range`,
                    min: 1960,
                    max: 2025,
                    step: 1,
                    value: e,
                    onChange: (e) => t(Number(e.target.value)),
                  }),
                  (0, x.jsxs)(`div`, {
                    style: {
                      display: `flex`,
                      justifyContent: `space-between`,
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-label-sm)`,
                      fontWeight: `var(--fw-bold)`,
                      letterSpacing: `var(--tracking-caps)`,
                      opacity: `var(--text-muted)`,
                      marginTop: 4,
                    },
                    children: [
                      (0, x.jsx)(`span`, { children: `1960` }),
                      (0, x.jsx)(`span`, { children: `1990` }),
                      (0, x.jsx)(`span`, { children: `2025` }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      (0, x.jsx)(`section`, {
        ref: Qe,
        style: {
          background: `var(--color-paper)`,
          paddingBottom: 0,
          maxWidth: `var(--layout-max-width)`,
          margin: `0 auto`,
        },
        children: k
          ? (0, x.jsx)(Le, {
              year: e,
              avail: p,
              selected: n,
              setSelected: r,
              total: y,
              totalLabel: ne,
              totalNote: oe,
              catchPulse: c,
              accent: O,
            })
          : (0, x.jsxs)(`div`, {
              style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                columnGap: `var(--space-9)`,
                paddingRight: 0,
                paddingLeft: 80,
                paddingTop: 53,
                paddingBottom: 53,
              },
              children: [
                (0, x.jsxs)(`div`, {
                  style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: `var(--space-2)`,
                    flexShrink: 0,
                    width: 180,
                    marginTop: -24,
                  },
                  children: [
                    (0, x.jsxs)(`div`, {
                      style: { position: `relative` },
                      children: [
                        (0, x.jsxs)(`svg`, {
                          viewBox: `0 0 200 70`,
                          width: `160`,
                          style: { display: `block`, overflow: `visible` },
                          xmlns: `http://www.w3.org/2000/svg`,
                          children: [
                            (0, x.jsx)(`path`, {
                              d: `M14 6 Q10 6 8 10 L8 46 Q8 52 14 52 L78 52 Q82 62 72 68 Q86 58 92 52 L186 52 Q192 52 192 46 L192 10 Q192 6 186 6 Z`,
                              fill: `var(--color-paper)`,
                              stroke: `var(--color-ink)`,
                              strokeWidth: `2.2`,
                              strokeLinejoin: `round`,
                            }),
                            (0, x.jsx)(`path`, {
                              d: `M18 10 Q14 10 14 14 L14 22 Q50 20 100 22 Q150 20 186 22 L186 14 Q186 10 182 10 Z`,
                              fill: `var(--color-white)`,
                              opacity: `0.18`,
                            }),
                          ],
                        }),
                        (0, x.jsxs)(`div`, {
                          style: {
                            position: `absolute`,
                            right: -10,
                            bottom: 23,
                            width: 172,
                            height: 16,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontFamily: `var(--font-display)`,
                            fontSize: `var(--fs-bubble)`,
                            fontWeight: `var(--fw-extrabold)`,
                            color: `var(--color-ink)`,
                            letterSpacing: `var(--tracking-normal)`,
                            lineHeight: `var(--leading-tight)`,
                            textAlign: `center`,
                            padding: `0 14px`,
                            boxSizing: `border-box`,
                          },
                          children: [`Nel `, e, ` avevo in tasca...`],
                        }),
                      ],
                    }),
                    (0, x.jsx)(
                      `div`,
                      {
                        style: {
                          width: 140,
                          height: 175,
                          animation: `bobbing 5s ease-in-out infinite, catchBounce 0.5s ease`,
                          flexShrink: 0,
                          marginTop: 16,
                        },
                        children: (0, x.jsx)(ee, {}),
                      },
                      c,
                    ),
                    (0, x.jsxs)(`div`, {
                      style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: `var(--space-1)`,
                        alignItems: `center`,
                        textAlign: `center`,
                      },
                      children: [
                        (0, x.jsx)(
                          `div`,
                          {
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontWeight: `var(--fw-black)`,
                              fontSize: `var(--fs-total)`,
                              lineHeight: `var(--leading-flat)`,
                              letterSpacing: `var(--tracking-tight)`,
                              color: y > 0 ? O : `var(--color-ink-50)`,
                              animation: `totalPop 0.4s ease`,
                              display: `inline-block`,
                            },
                            children: ne,
                          },
                          c,
                        ),
                        (0, x.jsx)(`div`, {
                          style: {
                            fontFamily: `var(--font-body)`,
                            fontStyle: `italic`,
                            fontSize: `var(--fs-body-xs)`,
                            lineHeight: `var(--leading-label)`,
                            opacity: `var(--text-soft)`,
                            maxWidth: `var(--measure-xs)`,
                            minHeight: 147,
                            color: `var(--color-ink)`,
                          },
                          children: oe,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  style: {
                    position: `relative`,
                    flex: 1,
                    height: 420,
                    minHeight: 420,
                  },
                  children: [
                    v.map((e) =>
                      (0, x.jsx)(
                        `div`,
                        {
                          onClick: () =>
                            r((t) =>
                              t.includes(e.id)
                                ? t.filter((t) => t !== e.id)
                                : [...t, e.id],
                            ),
                          onMouseEnter: () => a(e.id),
                          onMouseLeave: () => a(null),
                          style: {
                            position: `absolute`,
                            left: e.noteLeft,
                            top: 0.3,
                            width: `var(--note-width)`,
                            height: `var(--note-height)`,
                            cursor: `pointer`,
                            zIndex: e.z,
                            transform: e.transform,
                            transformOrigin: `center center`,
                            transition: `transform var(--motion-note-flight) var(--ease-note)`,
                          },
                          children: (0, x.jsx)(`div`, {
                            style: {
                              width: `100%`,
                              height: `100%`,
                              borderRadius: `var(--radius-md)`,
                              overflow: `hidden`,
                              boxShadow: e.hovered
                                ? `var(--shadow-note-hover)`
                                : `var(--shadow-note)`,
                              transform: e.hovered
                                ? `translateY(var(--note-hover-lift))`
                                : `translateY(0)`,
                              transition: `transform ${e.hovered ? `var(--motion-note-hover)` : `var(--motion-note-hover-out)`} var(--ease-note), box-shadow var(--motion-note-shadow) var(--ease-note)`,
                            },
                            children: (0, x.jsx)(Ie, {
                              value: e.value,
                              currency: e.currency,
                              color: e.color,
                              subject: e.subject,
                            }),
                          }),
                        },
                        e.id,
                      ),
                    ),
                    (0, x.jsx)(`div`, {
                      style: {
                        position: `absolute`,
                        left: 44.5,
                        top: 173.3,
                        width: 255.635,
                        height: 202.777,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        zIndex: 200,
                        pointerEvents: `none`,
                      },
                      children: (0, x.jsx)(`div`, {
                        style: { transform: `rotate(-15.9deg)` },
                        children: (0, x.jsx)(`img`, {
                          src: te,
                          alt: `Portafoglio`,
                          style: {
                            width: 223.915,
                            height: 147.068,
                            display: `block`,
                            objectFit: `fill`,
                          },
                        }),
                      }),
                    }),
                    (0, x.jsx)(`div`, {
                      style: {
                        position: `absolute`,
                        left: -11,
                        top: 376.3,
                        width: 258,
                        height: 15,
                        pointerEvents: `none`,
                      },
                      children: (0, x.jsx)(`svg`, {
                        width: `258`,
                        height: `15`,
                        viewBox: `0 0 258 15`,
                        fill: `none`,
                        children: (0, x.jsx)(`ellipse`, {
                          cx: `129`,
                          cy: `7.5`,
                          rx: `129`,
                          ry: `7.5`,
                          fill: `var(--illus-paper-grey)`,
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
      }),
      (0, x.jsx)(`div`, {
        ref: Ze,
        style: { height: k ? `200svh` : `200vh`, position: `relative` },
        children: (0, x.jsx)(`div`, {
          style: {
            position: `sticky`,
            top: k ? _navH : 0,
            height: k ? `calc(100svh - ${_navH}px)` : `100vh`,
            background: `var(--color-paper-deep)`,
            borderTop: `var(--border-hairline) solid var(--color-ink-08)`,
            overflow: `hidden`,
            display: `flex`,
            flexDirection: `column`,
            justifyContent: k ? `flex-start` : `center`,
            padding: k ? `3vh 4vw` : `6vh 5vw`,
          },
          children: (0, x.jsxs)(`div`, {
            style: { maxWidth: `var(--layout-max-width)`, margin: `0 auto`, width: `100%` },
            children: [
              (0, x.jsxs)(`div`, {
                style: {
                  position: `relative`,
                  height: k ? `clamp(170px,24vh,220px)` : `clamp(100px,14vh,140px)`,
                  marginBottom: k ? `1.5vh` : `4vh`,
                },
                children: [
                  (0, x.jsxs)(`div`, {
                    style: {
                      position: `absolute`,
                      inset: 0,
                      display: `grid`,
                      gridTemplateColumns: k
                        ? `1fr`
                        : `minmax(0,1fr) minmax(0,1fr)`,
                      gap: k ? 12 : `5vw`,
                      alignItems: k ? `start` : `end`,
                      alignContent: k ? `start` : void 0,
                      transition: `opacity var(--motion-section) ease, transform var(--motion-section) ease`,
                      opacity: +!qe,
                      transform: qe ? `translateY(-18px)` : `translateY(0)`,
                      pointerEvents: qe ? `none` : `auto`,
                    },
                    children: [
                      (0, x.jsxs)(`div`, {
                        children: [
                          (0, x.jsxs)(`div`, {
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontSize: `var(--fs-label-sm)`,
                              fontWeight: `var(--fw-bold)`,
                              letterSpacing: `var(--tracking-caps-2xl)`,
                              textTransform: `uppercase`,
                              color: _ac2,
                              marginBottom: 10,
                            },
                            children: [],
                          }),
                          (0, x.jsxs)(`h2`, {
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontWeight: `var(--fw-black)`,
                              fontSize: `var(--fs-h3)`,
                              lineHeight: `var(--leading-display-lg)`,
                              letterSpacing: `var(--tracking-tight)`,
                              margin: 0,
                            },
                            children: [
                              `Cosa potevi`,
                              (0, x.jsx)(`br`, {}),
                              (0, x.jsx)(`em`, {
                                style: { fontStyle: `italic`, fontWeight: `var(--fw-regular)` },
                                children: `comprare`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, x.jsxs)(`p`, {
                        style: {
                          fontFamily: `var(--font-body)`,
                          fontStyle: `italic`,
                          fontSize: `var(--fs-body-xl)`,
                          lineHeight: `var(--leading-normal)`,
                          opacity: `var(--text-soft)`,
                          margin: 0,
                          alignSelf: `end`,
                          color: `var(--color-ink)`,
                        },
                        children: [
                          `Con `,
                          ne,
                          ` in tasca nel `,
                          e,
                          `, potevi comprare `,
                          (0, x.jsx)(`strong`, {
                            children: `alternativamente`,
                          }),
                          ` questi beni.`,
                        ],
                      }),
                    ],
                  }),
                  (0, x.jsxs)(`div`, {
                    style: {
                      position: `absolute`,
                      inset: 0,
                      display: `grid`,
                      gridTemplateColumns: k
                        ? `1fr`
                        : `minmax(0,1fr) minmax(0,1fr)`,
                      gap: k ? 12 : `5vw`,
                      alignItems: k ? `start` : `end`,
                      alignContent: k ? `start` : void 0,
                      transition: `opacity var(--motion-section) ease, transform var(--motion-section) ease`,
                      opacity: +!!qe,
                      transform: qe ? `translateY(0)` : `translateY(18px)`,
                      pointerEvents: qe ? `auto` : `none`,
                    },
                    children: [
                      (0, x.jsxs)(`div`, {
                        children: [
                          (0, x.jsxs)(`div`, {
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontSize: `var(--fs-label-sm)`,
                              fontWeight: `var(--fw-bold)`,
                              letterSpacing: `var(--tracking-caps-2xl)`,
                              textTransform: `uppercase`,
                              color: _ac2,
                              marginBottom: 10,
                            },
                            children: [],
                          }),
                          (0, x.jsxs)(`h2`, {
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontWeight: `var(--fw-black)`,
                              fontSize: `var(--fs-h3)`,
                              lineHeight: `var(--leading-display-lg)`,
                              letterSpacing: `var(--tracking-tight)`,
                              margin: 0,
                            },
                            children: [
                              `Cosa compreresti`,
                              (0, x.jsx)(`br`, {}),
                              (0, x.jsx)(`em`, {
                                style: { fontStyle: `italic`, fontWeight: `var(--fw-regular)` },
                                children: `oggi con quei soldi`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, x.jsx)(`p`, {
                        style: {
                          fontFamily: `var(--font-body)`,
                          fontStyle: `italic`,
                          fontSize: `var(--fs-body-xl)`,
                          lineHeight: `var(--leading-normal)`,
                          opacity: `var(--text-strong)`,
                          margin: 0,
                          alignSelf: `end`,
                          color: `var(--color-ink)`,
                        },
                        children: ue,
                      }),
                    ],
                  }),
                ],
              }),
              (0, x.jsx)(`div`, {
                style: {
                  display: `grid`,
                  gridTemplateColumns: k ? `repeat(2,1fr)` : `repeat(4,1fr)`,
                  gap: k ? `3vw` : `var(--space-3-5)`,
                },
                children: De.map((t, n) => {
                  let r = w[n];
                  return (0, x.jsxs)(
                    `div`,
                    {
                      style: {
                        position: `relative`,
                        border: `var(--border-hairline) solid var(--color-ink-12)`,
                        padding: k ? `5vw 4vw 4vw` : `32px 22px 26px`,
                        display: `flex`,
                        flexDirection: `column`,
                        gap: k ? `3vw` : `var(--space-4-5)`,
                        background: qe
                          ? `var(--color-ink-05)`
                          : `var(--color-paper-warm-05)`,
                        transition: `background var(--motion-section) ease`,
                      },
                      children: [
                        qe &&
                          (0, x.jsx)(`button`, {
                            onClick: () => Ne(t),
                            title: `Vedi i grafici — ${T[n]}`,
                            style: {
                              position: `absolute`,
                              top: 10,
                              right: 10,
                              zIndex: 2,
                              width: k ? 40 : 32,
                              height: k ? 40 : 32,
                              borderRadius: `var(--radius-full)`,
                              fontFamily: `var(--font-display)`,
                              fontSize: `var(--fs-icon-sm)`,
                              fontWeight: `var(--fw-extrabold)`,
                              color: `var(--color-ink-deep)`,
                              background: O,
                              border: `none`,
                              padding: 0,
                              cursor: `pointer`,
                              display: `inline-flex`,
                              alignItems: `center`,
                              justifyContent: `center`,
                              gap: 1,
                              boxShadow: `var(--shadow-chip)`,
                              lineHeight: `var(--leading-flat)`,
                            },
                            children: `📈`,
                          }),
                        (0, x.jsx)(`div`, {
                          style: { width: k ? `clamp(36px,11vw,56px)` : 56, aspectRatio: `1 / 1` },
                          children: (0, x.jsx)(r, {}),
                        }),
                        (0, x.jsxs)(`div`, {
                          style: { position: `relative`, minHeight: 96 },
                          children: [
                            (0, x.jsxs)(`div`, {
                              style: {
                                transition: `opacity var(--motion-reveal) ease ${n * 50}ms, transform var(--motion-reveal) ease ${n * 50}ms`,
                                opacity: +!qe,
                                transform: qe
                                  ? `translateY(-10px)`
                                  : `translateY(0)`,
                                position: `absolute`,
                                inset: 0,
                              },
                              children: [
                                (0, x.jsx)(`div`, {
                                  style: {
                                    fontFamily: `var(--font-display)`,
                                    fontWeight: `var(--fw-black)`,
                                    fontSize: `var(--fs-stat)`,
                                    lineHeight: `var(--leading-display-2xl)`,
                                    letterSpacing: `var(--tracking-snug)`,
                                    color:
                                      y > 0 ? `var(--color-ink)` : `var(--color-ink-50)`,
                                  },
                                  children: Ce[t],
                                }),
                                (0, x.jsx)(`div`, {
                                  style: {
                                    fontFamily: `var(--font-display)`,
                                    fontSize: `var(--fs-label-xl)`,
                                    fontWeight: `var(--fw-bold)`,
                                    letterSpacing: `var(--tracking-wider)`,
                                    textTransform: `uppercase`,
                                    marginTop: 10,
                                    opacity: `var(--text-muted)`,
                                    color: `var(--color-ink)`,
                                  },
                                  children: T[n],
                                }),
                              ],
                            }),
                            (0, x.jsxs)(`div`, {
                              style: {
                                transition: `opacity var(--motion-reveal) ease ${n * 50}ms, transform var(--motion-reveal) ease ${n * 50}ms`,
                                opacity: +!!qe,
                                transform: qe
                                  ? `translateY(0)`
                                  : `translateY(10px)`,
                                position: `absolute`,
                                inset: 0,
                              },
                              children: [
                                (0, x.jsx)(`div`, {
                                  style: {
                                    fontFamily: `var(--font-display)`,
                                    fontWeight: `var(--fw-black)`,
                                    fontSize: `var(--fs-stat)`,
                                    lineHeight: `var(--leading-display-2xl)`,
                                    letterSpacing: `var(--tracking-snug)`,
                                    color:
                                      y > 0 ? `var(--color-ink)` : `var(--color-ink-50)`,
                                  },
                                  children: we[t],
                                }),
                                (0, x.jsx)(`div`, {
                                  style: {
                                    fontFamily: `var(--font-display)`,
                                    fontSize: `var(--fs-label-xl)`,
                                    fontWeight: `var(--fw-bold)`,
                                    letterSpacing: `var(--tracking-wider)`,
                                    textTransform: `uppercase`,
                                    marginTop: 10,
                                    opacity: `var(--text-soft)`,
                                    color: `var(--color-ink)`,
                                  },
                                  children: T[n],
                                }),
                                y > 0 &&
                                  Ce[t] !== `—` &&
                                  we[t] !== `—` &&
                                  (() => {
                                    let n = Ee[t] - Te[t],
                                      r = n < 0 ? me : he,
                                      i = `${n > 0 ? `+` : ``}${n.toLocaleString(`it-IT`, { maximumFractionDigits: +(Math.abs(n) < 10) })}`;
                                    return (0, x.jsxs)(`div`, {
                                      style: {
                                        fontFamily: `var(--font-display)`,
                                        fontSize: `var(--fs-label-lg)`,
                                        fontWeight: `var(--fw-semibold)`,
                                        marginTop: 8,
                                        color: `var(--color-ink)`,
                                      },
                                      children: [
                                        `Nel `,
                                        e,
                                        `: `,
                                        Ce[t],
                                        ` `,
                                        (0, x.jsx)(`span`, {
                                          style: {
                                            color: r,
                                            fontWeight: `var(--fw-extrabold)`,
                                            background: `color-mix(in srgb, ${r} 8%, transparent)`,
                                            padding: `2px 6px`,
                                            borderRadius: `var(--radius-sm)`,
                                          },
                                          children: i,
                                        }),
                                      ],
                                    });
                                  })(),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    t,
                  );
                }),
              }),
              (0, x.jsxs)(`div`, {
                style: {
                  marginTop: k ? `1.5vh` : 20,
                  display: `flex`,
                  alignItems: `center`,
                  gap: `var(--space-2)`,
                  opacity: qe ? 0 : 0.62,
                  transition: `opacity var(--motion-section) ease`,
                },
                children: [
                  (0, x.jsx)(`div`, {
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-label-xs)`,
                      fontWeight: `var(--fw-bold)`,
                      letterSpacing: `var(--tracking-caps-xl)`,
                      textTransform: `uppercase`,
                    },
                    children: `Scorri per vedere oggi`,
                  }),
                  (0, x.jsx)(`div`, { style: { fontSize: 12 }, children: `↓` }),
                ],
              }),
            ],
          }),
        }),
      }),
      k &&
        (0, x.jsx)(`section`, {
          style: {
            background: `var(--color-ink-deep)`,
            padding: `5vh 4vw`,
          },
          children: (0, x.jsxs)(`div`, {
            style: {
              maxWidth: `var(--layout-max-width)`,
              margin: `0 auto`,
              display: `flex`,
              flexDirection: `column`,
              gap: `var(--space-3)`,
              alignItems: `flex-start`,
            },
            children: [
              (0, x.jsx)(`div`, {
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: `var(--fs-label-xs)`,
                  fontWeight: `var(--fw-bold)`,
                  letterSpacing: `var(--tracking-caps-3xl)`,
                  textTransform: `uppercase`,
                  color: O,
                },
                children: `Approfondimento`,
              }),
              (0, x.jsxs)(`h3`, {
                style: {
                  fontFamily: `var(--font-display)`,
                  fontWeight: `var(--fw-black)`,
                  fontSize: `var(--fs-h6)`,
                  lineHeight: `var(--leading-display-xl)`,
                  letterSpacing: `var(--tracking-tight)`,
                  color: `var(--color-paper-warm)`,
                  margin: 0,
                },
                children: [
                  `Cos'è `,
                  (0, x.jsx)(`em`, {
                    style: { fontStyle: `italic`, fontWeight: `var(--fw-regular)` },
                    children: `l'inflazione?`,
                  }),
                ],
              }),
              (0, x.jsx)(`p`, {
                style: {
                  fontFamily: `var(--font-body)`,
                  fontStyle: `italic`,
                  fontSize: `var(--fs-caption-sm)`,
                  lineHeight: `var(--leading-compact)`,
                  color: `var(--color-paper-warm)`,
                  opacity: `var(--text-muted)`,
                  margin: 0,
                },
                children: `La definizione, un esempio e l'andamento dei prezzi generali dal 1946 a oggi.`,
              }),
              (0, x.jsx)(`button`, {
                onClick: () => s(!0),
                style: {
                  fontFamily: `var(--font-display)`,
                  fontWeight: `var(--fw-bold)`,
                  fontSize: `var(--fs-label)`,
                  letterSpacing: `var(--tracking-caps-xl)`,
                  textTransform: `uppercase`,
                  background: O,
                  color: `var(--color-ink-deep)`,
                  border: `none`,
                  padding: `14px 22px`,
                  cursor: `pointer`,
                  transition: `opacity var(--motion-ui-fast)`,
                },
                children: `Scopri →`,
              }),
            ],
          }),
        }),
      (0, x.jsx)(`section`, {
        ref: _ecbRef,
        style: {
          background: `var(--color-paper)`,
          color: `var(--color-ink)`,
          padding: `12vh 5vw 12vh`,
        },
        children: (0, x.jsxs)(`div`, {
          style: { maxWidth: `var(--layout-max-width)`, margin: `0 auto` },
          children: [
            (0, x.jsxs)(`div`, {
              style: {
                display: `grid`,
                gridTemplateColumns: k
                  ? `1fr`
                  : `minmax(0,1fr) minmax(0,1.1fr)`,
                gap: k ? 20 : `5vw`,
                alignItems: k ? `start` : `end`,
                marginBottom: k ? `5vh` : `8vh`,
              },
              children: [
                (0, x.jsxs)(`div`, {
                  children: [
                    (0, x.jsx)(`div`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontSize: `var(--fs-label-sm)`,
                        fontWeight: `var(--fw-bold)`,
                        letterSpacing: `var(--tracking-caps-3xl)`,
                        textTransform: `uppercase`,
                        color: _ac2,
                        marginBottom: 16,
                        opacity: 1,
                      },
                      children: ``,
                    }),
                    (0, x.jsxs)(`h2`, {
                      style: {
                        fontFamily: `var(--font-display)`,
                        fontWeight: `var(--fw-black)`,
                        fontSize: `var(--fs-h2)`,
                        lineHeight: `var(--leading-display-md)`,
                        letterSpacing: `var(--tracking-tight)`,
                        margin: 0,
                      },
                      children:
                        y === 0
                          ? [
                              `Le banconote`,
                              (0, x.jsx)(`br`, {}),
                              (0, x.jsx)(`span`, {
                                style: {
                                  fontStyle: `italic`,
                                  fontWeight: `var(--fw-regular)`,
                                  color: `var(--color-ink-50)`,
                                },
                                children: `dell'euro`,
                              }),
                              (0, x.jsx)(`br`, {}),
                              `che verranno`,
                            ]
                          : [
                              `I tuoi `,
                              ae,
                              (0, x.jsx)(`br`, {}),
                              (0, x.jsx)(`span`, {
                                style: {
                                  fontStyle: `italic`,
                                  fontWeight: `var(--fw-regular)`,
                                  color: `var(--color-ink-50)`,
                                },
                                children: `nelle banconote`,
                              }),
                              (0, x.jsx)(`br`, {}),
                              `che verranno`,
                            ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  style: { display: `flex`, flexDirection: `column`, gap: 16 },
                  children: [
                    (0, x.jsx)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontStyle: `italic`,
                        fontSize: `var(--fs-body-lg)`,
                        lineHeight: `var(--leading-normal)`,
                        opacity: `var(--text-secondary)`,
                        margin: 0,
                      },
                      children: `Il 23 luglio 2026 la BCE ha presentato dieci disegni finalisti per la prossima serie di banconote: è la prima volta che cambia il tema da quando la moneta è entrata in circolazione nel 2002.`,
                    }),
                    (0, x.jsx)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-body)`,
                        opacity: `var(--text-muted)`,
                        margin: 0,
                      },
                      children: `La serie attuale si basa su finestre, porte e ponti immaginari. Le nuove proposte provano a mostrare l'Europa per quello che è: le persone che l'hanno pensata o la natura che l'attraversa.`,
                    }),
                  ],
                }),
              ],
            }),
            (0, x.jsx)(`div`, {
              style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fit,minmax(280px,1fr))`,
                gap: `4vw`,
                marginBottom: `5vh`,
              },
              children: [
                {
                  num: `01`,
                  title: `Cultura europea`,
                  text: `Ogni taglio porta il ritratto di una figura che ha segnato la storia del continente: Maria Callas, Ludwig van Beethoven, Marie Curie, Miguel de Cervantes, Leonardo da Vinci e Bertha von Suttner, prima donna a ricevere il Nobel per la pace.`,
                },
                {
                  num: `02`,
                  title: `Fiumi e uccelli`,
                  text: `Ecosistemi fluviali e specie di uccelli europei sul fronte, le sedi delle istituzioni dell'Unione sul retro. Dal picchio muraiolo sui 5 euro alla sula bassana sui 200.`,
                },
              ].map((e) =>
                (0, x.jsxs)(
                  `div`,
                  {
                    children: [
                      (0, x.jsx)(`div`, {
                        style: {
                          fontFamily: `var(--font-display)`,
                          fontWeight: `var(--fw-black)`,
                          fontSize: `var(--fs-numeral)`,
                          lineHeight: `var(--leading-display-sm)`,
                          letterSpacing: `var(--tracking-tighter)`,
                          color: O,
                          opacity: 1,
                          marginBottom: 16,
                        },
                        children: e.num,
                      }),
                      (0, x.jsx)(`div`, {
                        style: {
                          width: 32,
                          height: 1,
                          background: O,
                          marginBottom: 18,
                          opacity: `var(--text-faint)`,
                        },
                      }),
                      (0, x.jsx)(`h3`, {
                        style: {
                          fontFamily: `var(--font-display)`,
                          fontWeight: `var(--fw-extrabold)`,
                          fontSize: `var(--fs-card-title)`,
                          letterSpacing: `var(--tracking-slight)`,
                          margin: `0 0 12px`,
                        },
                        children: e.title,
                      }),
                      (0, x.jsx)(`p`, {
                        style: {
                          fontFamily: `var(--font-body)`,
                          fontSize: `var(--fs-body-sm)`,
                          lineHeight: `var(--leading-body)`,
                          opacity: `var(--text-muted)`,
                          margin: 0,
                        },
                        children: e.text,
                      }),
                    ],
                  },
                  e.num,
                ),
              ),
            }),
            (0, x.jsxs)(`div`, {
              style: {
                display: `flex`,
                flexWrap: `wrap`,
                gap: `var(--space-5)`,
                alignItems: `flex-start`,
                padding: `22px 28px`,
                border: `var(--border-hairline) solid ${O}55`,
                background: `color-mix(in srgb, ${O} 7%, transparent)`,
                marginBottom: `8vh`,
              },
              children: [
                (0, x.jsx)(`h3`, {
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontWeight: `var(--fw-extrabold)`,
                    fontSize: `var(--fs-card-title)`,
                    letterSpacing: `var(--tracking-slight)`,
                    color: O,
                    margin: 0,
                    whiteSpace: `nowrap`,
                  },
                  children: `Come si decide`,
                }),
                (0, x.jsx)(`p`, {
                  style: {
                    fontFamily: `var(--font-body)`,
                    fontSize: `var(--fs-body-sm)`,
                    lineHeight: `var(--leading-body)`,
                    opacity: `var(--text-muted)`,
                    margin: 0,
                    flex: 1,
                    minWidth: 240,
                  },
                  children: `Da oltre 1.200 candidature una giuria di 21 esperti ha selezionato dieci finalisti. Dopo si è votato con un sondaggio online chiuso a settembre 2026, affiancato da un'indagine indipendente su un campione rappresentativo di cittadini dell'area euro. Il Consiglio direttivo deciderà entro fine anno, incrociando il giudizio della giuria, una valutazione tecnica e i voti dei cittadini europei.`,
                }),
              ],
            }),
            (0, x.jsxs)(`div`, {
              style: {
                borderTop: `var(--border-hairline) solid var(--color-ink-10)`,
                paddingTop: 48,
              },
              children: [
                (0, x.jsxs)(`div`, {
                  style: {
                    display: `flex`,
                    flexWrap: `wrap`,
                    gap: `3vw`,
                    alignItems: `flex-end`,
                    marginBottom: 32,
                  },
                  children: [
                    (0, x.jsxs)(`div`, {
                      children: [
                        (0, x.jsxs)(`div`, {
                          style: {
                            fontFamily: `var(--font-display)`,
                            fontWeight: `var(--fw-black)`,
                            fontSize: `var(--fs-h5)`,
                            lineHeight: `var(--leading-display-lg)`,
                            letterSpacing: `var(--tracking-tight)`,
                          },
                          children:
                            y === 0
                              ? [
                                  `I sei tagli`,
                                  (0, x.jsx)(`br`, {}),
                                  (0, x.jsx)(`span`, {
                                    style: {
                                      color: `var(--color-ink-50)`,
                                      fontWeight: `var(--fw-regular)`,
                                      fontStyle: `italic`,
                                    },
                                    children: `della serie`,
                                  }),
                                ]
                              : [
                                  ae,
                                  (0, x.jsx)(`br`, {}),
                                  (0, x.jsx)(`span`, {
                                    style: {
                                      color: `var(--color-ink-50)`,
                                      fontWeight: `var(--fw-regular)`,
                                      fontStyle: `italic`,
                                    },
                                    children: `scomposti`,
                                  }),
                                ],
                        }),
                      ],
                    }),
                    (0, x.jsxs)(`p`, {
                      style: {
                        fontFamily: `var(--font-body)`,
                        fontStyle: `italic`,
                        fontSize: `var(--fs-body-sm)`,
                        lineHeight: `var(--leading-body)`,
                        opacity: `var(--text-muted)`,
                        maxWidth: `var(--measure-md)`,
                        margin: 0,
                        paddingBottom: 4,
                      },
                      children:
                        y === 0
                          ? [
                              `I sei tagli della nuova serie nel disegno del finalista selezionato. Clicca una banconota per vedere il retro.`,
                            ]
                          : [
                              `Se i tuoi `,
                              ae,
                              ` fossero divisi nei tagli del finalista selezionato, ecco le banconote che avresti nel portafoglio. Clicca per vedere il retro.`,
                            ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  style: {
                    display: `flex`,
                    flexWrap: `wrap`,
                    gap: `var(--space-4)`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    marginBottom: 28,
                  },
                  children: [
                    (0, x.jsxs)(`div`, {
                      style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: `var(--space-2)`,
                      },
                      children: [
                        (0, x.jsxs)(`div`, {
                          style: {
                            fontFamily: `var(--font-display)`,
                            fontSize: `var(--fs-label-sm)`,
                            fontWeight: `var(--fw-bold)`,
                            letterSpacing: `var(--tracking-caps-3xl)`,
                            textTransform: `uppercase`,
                            color:
                              $e.concept === `fiumi` ? `var(--color-concept-rivers)` : `var(--color-concept-culture)`,
                            opacity: 1,
                          },
                          children: [
                            `Finalista `,
                            $e.id,
                            ` · `,
                            $e.concept === `fiumi`
                              ? `Fiumi e uccelli`
                              : `Cultura europea`,
                          ],
                        }),
                        (0, x.jsxs)(`div`, {
                          style: { display: `flex`, gap: `var(--space-1-5)`, flexWrap: `wrap` },
                          children: [
                            ze.map((e) => {
                              let _cc =
                                  e.concept === `fiumi` ? `var(--color-concept-rivers)` : `var(--color-concept-culture)`,
                                _act = Pe === e.id;
                              return (0, x.jsxs)(
                                `button`,
                                {
                                  onClick: () => {
                                    (Be(e.id), _setHpF(!1), _setHpB(!1));
                                  },
                                  style: {
                                    fontFamily: `var(--font-display)`,
                                    fontWeight: `var(--fw-black)`,
                                    fontSize: `var(--fs-label-xl)`,
                                    height: 40,
                                    width: _act ? `auto` : 40,
                                    padding: _act ? `0 14px 0 12px` : 0,
                                    border: `none`,
                                    background: _act ? _cc : `color-mix(in srgb, ${_cc} 6%, transparent)`,
                                    color: _act ? `var(--color-white)` : _cc,
                                    cursor: `pointer`,
                                    transition: `all var(--motion-ui)`,
                                    display: `flex`,
                                    alignItems: `center`,
                                    justifyContent: `center`,
                                    gap: `var(--space-2)`,
                                    whiteSpace: `nowrap`,
                                    overflow: `hidden`,
                                  },
                                  children: [
                                    (0, x.jsx)(`span`, { children: e.id }),
                                    _act &&
                                      (0, x.jsx)(`span`, {
                                        style: {
                                          fontFamily: `var(--font-body)`,
                                          fontStyle: `italic`,
                                          fontWeight: `var(--fw-regular)`,
                                          fontSize: `var(--fs-micro)`,
                                        },
                                        children: e.designer,
                                      }),
                                  ],
                                },
                                e.id,
                              );
                            }),
                            (0, x.jsxs)(`div`, {
                              style: {
                                display: `flex`,
                                gap: `var(--space-3)`,
                                alignItems: `center`,
                                marginLeft: 8,
                                fontFamily: `var(--font-display)`,
                                fontSize: `var(--fs-label-2xs)`,
                                fontWeight: `var(--fw-bold)`,
                                letterSpacing: `var(--tracking-caps)`,
                                textTransform: `uppercase`,
                                opacity: `var(--text-muted)`,
                              },
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, x.jsxs)(`div`, {
                      style: {
                        display: `flex`,
                        flexWrap: `wrap`,
                        gap: `var(--space-2)`,
                      },
                      children: [
                        y > 0 &&
                          (0, x.jsx)(`button`, {
                            onClick: () => r([]),
                            style: {
                              fontFamily: `var(--font-display)`,
                              fontSize: `var(--fs-label-sm)`,
                              fontWeight: `var(--fw-bold)`,
                              letterSpacing: `var(--tracking-caps-lg)`,
                              textTransform: `uppercase`,
                              padding: `8px 20px`,
                              border: `var(--border-thin) solid var(--color-ink-25)`,
                              background: `transparent`,
                              color: `var(--color-ink-72)`,
                              cursor: `pointer`,
                              display: `flex`,
                              alignItems: `center`,
                              gap: `var(--space-2)`,
                              transition: `all var(--motion-ui-fast)`,
                            },
                            onMouseEnter: (e) => {
                              ((e.currentTarget.style.borderColor = `var(--color-ink)`),
                                (e.currentTarget.style.color = `var(--color-ink)`));
                            },
                            onMouseLeave: (e) => {
                              ((e.currentTarget.style.borderColor = `var(--color-ink-25)`),
                                (e.currentTarget.style.color = `var(--color-ink-72)`));
                            },
                            children: `Vedi tutte le banconote`,
                          }),
                        (0, x.jsxs)(`button`, {
                          onClick: et,
                          style: {
                            fontFamily: `var(--font-display)`,
                            fontSize: `var(--fs-label-sm)`,
                            fontWeight: `var(--fw-bold)`,
                            letterSpacing: `var(--tracking-caps-lg)`,
                            textTransform: `uppercase`,
                            padding: `8px 20px`,
                            border: `var(--border-thin) solid var(--color-ink-25)`,
                            background: `transparent`,
                            color: `var(--color-ink-72)`,
                            cursor: `pointer`,
                            display: `flex`,
                            alignItems: `center`,
                            gap: `var(--space-2)`,
                            transition: `all var(--motion-ui-fast)`,
                          },
                          onMouseEnter: (e) => {
                            ((e.currentTarget.style.borderColor = `var(--color-ink)`),
                              (e.currentTarget.style.color = `var(--color-ink)`));
                          },
                          onMouseLeave: (e) => {
                            ((e.currentTarget.style.borderColor = `var(--color-ink-25)`),
                              (e.currentTarget.style.color = `var(--color-ink-72)`));
                          },
                          children: [`⟳ `, Ue ? `Mostra fronte` : `Mostra retro`],
                        }),
                      ],
                    }),
                  ],
                }),
                (() => {
                  let e =
                      D.length > 0
                        ? D
                        : Re.map((e) => ({
                            v: e,
                            count: ``,
                            color: $e.colors[e],
                            bird: ``,
                            inst: ``,
                            transform: ``,
                          })),
                    _pt = Ue ? _hpB : _hpF;
                  return (0, x.jsx)(`div`, {
                    style: {
                      display: `grid`,
                      alignItems: `start`,
                      gridTemplateColumns: k
                        ? `repeat(2,minmax(0,1fr))`
                        : `repeat(3,minmax(0,1fr))`,
                      columnGap: _pt ? 2 : 12,
                      rowGap: `var(--space-3)`,
                    },
                    children: e.map((e) =>
                      (0, x.jsx)(
                        _NFC,
                        {
                          finalist: $e.id,
                          denom: e.v,
                          color: $e.colors[e.v] ?? e.color,
                          count: e.count,
                          isFlipped: !!Ge[e.v],
                          onFlip: () => Ke((t) => ({ ...t, [e.v]: !t[e.v] })),
                          onPortraitDetected: () => _setHpF(!0),
                          onBackPortraitDetected: (_ov) => _setHpB(_ov),
                        },
                        `${$e.id}-${e.v}`,
                      ),
                    ),
                  });
                })(),
                je &&
                  (0, x.jsx)(`p`, {
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-micro)`,
                      letterSpacing: `var(--tracking-wider)`,
                      opacity: `var(--text-muted)`,
                      marginTop: 20,
                    },
                    children: je,
                  }),
                (0, x.jsx)(`p`, {
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: `var(--fs-micro)`,
                    opacity: `var(--text-muted)`,
                    marginTop: 28,
                    lineHeight: `var(--leading-relaxed)`,
                    maxWidth: `var(--measure-lg)`,
                  },
                }),
              ],
            }),
          ],
        }),
      }),
      o &&
        (0, x.jsx)(ke, {
          year: e,
          onClose: () => {
            (s(!1),
              (_ipDis.current = !1),
              window.dispatchEvent(new Event(`scroll`)));
          },
        }),
      Me && (0, x.jsx)(Fe, { productKey: Me, onClose: () => Ne(null) }),
      !k &&
        (0, x.jsxs)(`div`, {
        style: {
          position: `fixed`,
          bottom: k ? 16 : 36,
          right: k ? 16 : 36,
          zIndex: 800,
          transform: _sIP ? `translateY(0)` : `translateY(120%)`,
          opacity: _sIP ? 1 : 0,
          transition: `transform var(--motion-reveal) var(--ease-bounce), opacity var(--motion-ui) ease`,
          pointerEvents: _sIP ? `auto` : `none`,
          width: 480,
          maxWidth: `calc(100vw - 32px)`,
          background: `var(--color-ink-deep)`,
          padding: `20px 24px 18px`,
          boxShadow: `var(--shadow-modal)`,
        },
        children: [
          (0, x.jsx)(`button`, {
            onClick: () => {
              (_setIP(!1), (_ipDis.current = !0));
            },
            "aria-label": `Chiudi`,
            style: {
              position: `absolute`,
              top: 12,
              right: 16,
              background: `none`,
              border: `none`,
              color: `var(--color-paper-warm-62)`,
              fontSize: `var(--fs-icon)`,
              cursor: `pointer`,
              lineHeight: `var(--leading-flat)`,
              fontFamily: `var(--font-display)`,
            },
            children: `×`,
          }),
          (0, x.jsxs)(`div`, {
            style: {
              display: `flex`,
              flexWrap: `wrap`,
              alignItems: `center`,
              gap: `var(--space-5)`,
            },
            children: [
              (0, x.jsxs)(`div`, {
                style: { flex: 1, minWidth: 180 },
                children: [
                  (0, x.jsx)(`div`, {
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: `var(--fs-label-xs)`,
                      fontWeight: `var(--fw-bold)`,
                      letterSpacing: `var(--tracking-caps-3xl)`,
                      textTransform: `uppercase`,
                      color: O,
                      marginBottom: 8,
                    },
                    children: `Approfondimento`,
                  }),
                  (0, x.jsxs)(`h3`, {
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontWeight: `var(--fw-black)`,
                      fontSize: `var(--fs-h6)`,
                      lineHeight: `var(--leading-display-xl)`,
                      letterSpacing: `var(--tracking-tight)`,
                      color: `var(--color-paper-warm)`,
                      margin: `0 0 8px`,
                    },
                    children: [
                      `Cos'è `,
                      (0, x.jsx)(`em`, {
                        style: { fontStyle: `italic`, fontWeight: `var(--fw-regular)` },
                        children: `l'inflazione?`,
                      }),
                    ],
                  }),
                  (0, x.jsx)(`p`, {
                    style: {
                      fontFamily: `var(--font-body)`,
                      fontStyle: `italic`,
                      fontSize: `var(--fs-caption-sm)`,
                      lineHeight: `var(--leading-compact)`,
                      color: `var(--color-paper-warm)`,
                      opacity: `var(--text-muted)`,
                      margin: 0,
                    },
                    children: `La definizione, un esempio e l'andamento dei prezzi generali dal 1946 a oggi.`,
                  }),
                ],
              }),
              (0, x.jsx)(`button`, {
                onClick: () => {
                  (s(!0), _setIP(!1), (_ipDis.current = !0));
                },
                style: {
                  fontFamily: `var(--font-display)`,
                  fontWeight: `var(--fw-bold)`,
                  fontSize: `var(--fs-label)`,
                  letterSpacing: `var(--tracking-caps-xl)`,
                  textTransform: `uppercase`,
                  background: O,
                  color: `var(--color-ink-deep)`,
                  border: `none`,
                  padding: `14px 22px`,
                  cursor: `pointer`,
                  flexShrink: 0,
                  transition: `opacity var(--motion-ui-fast)`,
                },
                onMouseEnter: (e) => (e.currentTarget.style.opacity = `0.85`),
                onMouseLeave: (e) => (e.currentTarget.style.opacity = `1`),
                children: `Scopri →`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function _NFC({
  finalist: e,
  denom: t,
  color: n,
  count: r,
  isFlipped: i,
  onFlip: a,
  onPortraitDetected: o,
  onBackPortraitDetected: s,
}) {
  let [c, l] = (0, _.useState)(!1),
    [u, d] = (0, _.useState)(!1),
    f = i ? (u ? `42/85` : `85/42`) : c ? `42/85` : `85/42`,
    p = {
      borderRadius: `var(--radius-sm)`,
      overflow: `hidden`,
      boxShadow: `var(--shadow-card)`,
    };
  return (0, x.jsx)(`div`, {
    className: `flip-card`,
    style: {
      cursor: `pointer`,
      aspectRatio: f,
      width: (i ? u : c) ? `50%` : `100%`,
      margin: `0 auto`,
    },
    onClick: a,
    children: (0, x.jsxs)(`div`, {
      className: `flip-card-inner${i ? ` flipped` : ``}`,
      style: { aspectRatio: f },
      children: [
        (0, x.jsxs)(`div`, {
          className: `flip-card-front`,
          style: p,
          children: [
            (0, x.jsx)(Ve, {
              finalist: e,
              denom: t,
              side: `front`,
              color: n,
              onOrientationLoad: (_ov) => {
                (l(_ov), _ov && o && o());
              },
            }),
            r &&
              (0, x.jsx)(`div`, {
                style: {
                  position: `absolute`,
                  bottom: 8,
                  right: 8,
                  zIndex: 3,
                  background: `var(--color-ink)`,
                  color: `var(--color-paper)`,
                  fontFamily: `var(--font-display)`,
                  fontWeight: `var(--fw-black)`,
                  fontSize: `var(--fs-badge)`,
                  letterSpacing: `var(--tracking-wide)`,
                  padding: `2px 7px`,
                  borderRadius: `var(--radius-pill)`,
                  boxShadow: `var(--shadow-badge)`,
                  border: `var(--border-thin) solid var(--color-paper-25)`,
                },
                children: r,
              }),
          ],
        }),
        (0, x.jsx)(`div`, {
          className: `flip-card-back`,
          style: p,
          children: (0, x.jsx)(Ve, {
            finalist: e,
            denom: t,
            side: `back`,
            color: `color-mix(in srgb, ${n} 67%, transparent)`,
            onOrientationLoad: (_ov) => {
              (d(_ov), s && s(_ov));
            },
          }),
        }),
      ],
    }),
  });
}
function Ve({
  finalist: e,
  denom: t,
  side: n,
  color: r,
  onOrientationLoad: _ol,
}) {
  let i = ne[`${e}_${t}_${n}`];
  return i
    ? (0, x.jsx)(`img`, {
        src: i,
        alt: `Finalista ${e} ${t}€ ${n}`,
        style: {
          width: `100%`,
          height: `100%`,
          display: `block`,
          objectFit: `fill`,
        },
        onLoad: (_ev) => {
          _ol &&
            _ol(
              _ev.currentTarget.naturalHeight > _ev.currentTarget.naturalWidth,
            );
        },
      })
    : (0, x.jsx)(`div`, {
        style: {
          width: `100%`,
          height: `100%`,
          background: r,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
        },
        children: (0, x.jsxs)(`div`, {
          style: { textAlign: `center` },
          children: [
            (0, x.jsxs)(`div`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontWeight: `var(--fw-black)`,
                fontSize: `var(--fs-note-denom)`,
                letterSpacing: `var(--tracking-tight)`,
                color: `var(--color-white-90)`,
              },
              children: [t, ` €`],
            }),
            (0, x.jsx)(`div`, {
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `var(--fs-label-xs)`,
                fontWeight: `var(--fw-bold)`,
                letterSpacing: `var(--tracking-caps-xl)`,
                textTransform: `uppercase`,
                color: `var(--color-white-55)`,
                marginTop: 4,
              },
              children: n === `front` ? `fronte` : `retro`,
            }),
          ],
        }),
      });
}
function He({ onClick: e, accent: t }) {
  let [n, r] = (0, _.useState)(!1);
  return (0, x.jsx)(`button`, {
    onClick: e,
    onMouseEnter: () => r(!0),
    onMouseLeave: () => r(!1),
    style: {
      flexShrink: 0,
      background: n ? t : `transparent`,
      border: `var(--border-thin) solid ${t}`,
      color: n ? `var(--color-paper)` : t,
      fontFamily: `var(--font-display)`,
      fontSize: `var(--fs-label)`,
      fontWeight: `var(--fw-bold)`,
      letterSpacing: `var(--tracking-caps-xl)`,
      textTransform: `uppercase`,
      padding: `7px 16px`,
      cursor: `pointer`,
      display: `inline-flex`,
      alignItems: `center`,
      alignSelf: `flex-start`,
      transition: `background var(--motion-ui) ease, color var(--motion-ui) ease`,
      outline: `none`,
    },
    children: `Scopri`,
  });
}
v.createRoot(document.getElementById(`root`)).render(
  (0, x.jsx)(_.StrictMode, { children: (0, x.jsx)(Be, {}) }),
);
