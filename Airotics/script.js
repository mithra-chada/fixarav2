!function(t, e) {
  var o, n, p, r;
  e.__SV || (window.posthog = e,
  e._i = [], 
  e.init = function(i, s, a) {
      function g(t, e) {
          var o = e.split(".");
          2 == o.length && (t = t[o[0]], e = o[1]),
          t[e] = function() {
              t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
          }
      }
      (p = t.createElement("script")).type = "text/javascript",
      p.async = !0,
      p.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js",
      (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r);
      var u = e;
      for (void 0 !== a ? u = e[a] = [] : a = "posthog",
      u.people = u.people || [],
      u.toString = function(t) {
          var e = "posthog";
          return "posthog" !== a && (e += "." + a),
          t || (e += " (stub)"),
          e
      },
      u.people.toString = function() {
          return u.toString(1) + ".people (stub)"
      },
      o = "capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),
      n = 0; n < o.length; n++)
          g(u, o[n]);
      e._i.push([i, s, a])
  },
  e.__SV = 1)
}(document, window.posthog || []);
posthog.init('phc_XchBgpmVdfOnevl0QNp8IqfjqDOhsAWg8rTli7TQQxu', {
  api_host: 'https://us.i.posthog.com'
});

const applyIntlFormatPatch = function xe(e) {
  function t(m, n) {
      return typeof n == "bigint" ? `${n}n` : n instanceof Date ? n.getTime() : n
  }
  function r(...m) {
      let n = JSON.stringify(m, t),
          c = 0;
      for (let u = 0; u < n.length; u++)
          c += n.charCodeAt(u),
          c += c << 10,
          c ^= c >> 6;
      return c += c << 3,
      c ^= c >> 11,
      c += c << 15,
      c >>> 0
  }
  function o(m, n, c) {
      let u = m[n];
      if (typeof u < "u")
          return u;
      let f = c();
      return m[n] = f,
      f
  }
  function a(m) {
      return {
          ...m
      }
  }
  let s = Date.prototype.toLocaleString,
      l = Date.prototype.toLocaleDateString;
  s && (Date.prototype.toLocaleString = function(n, c) {
      let u = r(this, n, c);
      return o(e.Date.toLocaleString, u, ()=>s.call(this, n, c))
  }),
  l && (Date.prototype.toLocaleDateString = function(n, c) {
      let u = r(this, n, c);
      return o(e.Date.toLocaleDateString, u, ()=>l.call(this, n, c))
  });
  let i = Object.getOwnPropertyDescriptors(Intl.DateTimeFormat.prototype).format.get,
      d = Intl.DateTimeFormat.prototype.formatRange,
      h = Intl.DateTimeFormat.prototype.formatToParts,
      p = Intl.DateTimeFormat.prototype.formatRangeToParts;
  function T(m) {
      let n = m.resolvedOptions(),
          c = {
              locale: n.locale,
              calendar: n.calendar,
              numberingSystem: n.numberingSystem,
              timeZone: n.timeZone,
              hour12: n.hour12,
              weekday: n.weekday,
              era: n.era,
              year: n.year,
              month: n.month,
              day: n.day,
              hour: n.hour,
              minute: n.minute,
              second: n.second,
              timeZoneName: n.timeZoneName
          };
      for (let u in n)
          u in c || (c[u] = n[u]);
      return c
  }
  i && Object.defineProperty(Intl.DateTimeFormat.prototype, "format", {
      get() {
          function m(n) {
              let c = T(this),
                  u = r(n, c);
              return o(e.DateTimeFormat.format, u, ()=>i.call(this)(n))
          }
          return m.bind(this)
      }
  }),
  d && (Intl.DateTimeFormat.prototype.formatRange = function(n, c) {
      let u = T(this),
          f = r(n, c, u);
      return o(e.DateTimeFormat.formatRange, f, ()=>d.call(this, n, c))
  }),
  h && (Intl.DateTimeFormat.prototype.formatToParts = function(n) {
      let c = T(this),
          u = r(n, c);
      return o(e.DateTimeFormat.formatToParts, u, ()=>h.call(this, n)).map(a)
  }),
  p && (Intl.DateTimeFormat.prototype.formatRangeToParts = function(n, c) {
      let u = T(this),
          f = r(n, c, u);
      return o(e.DateTimeFormat.formatRangeToParts, f, ()=>p.call(this, n, c)).map(a)
  });
  let P = Number.prototype.toLocaleString;
  P && (Number.prototype.toLocaleString = function(n, c) {
      let u = r(this, n, c);
      return o(e.Number.toLocaleString, u, ()=>P.call(this, n, c))
  });
  let L = Object.getOwnPropertyDescriptors(Intl.NumberFormat.prototype).format.get,
      y = Intl.NumberFormat.prototype.formatRange,
      k = Intl.NumberFormat.prototype.formatToParts,
      R = Intl.NumberFormat.prototype.formatRangeToParts;
  function S(m) {
      let n = m.resolvedOptions(),
          c = {
              locale: n.locale,
              numberingSystem: n.numberingSystem,
              style: n.style,
              currency: n.currency,
              currencyDisplay: n.currencyDisplay,
              currencySign: n.currencySign,
              useGrouping: n.useGrouping,
              minimumIntegerDigits: n.minimumIntegerDigits,
              minimumFractionDigits: n.minimumFractionDigits,
              maximumFractionDigits: n.maximumFractionDigits,
              minimumSignificantDigits: n.minimumSignificantDigits,
              maximumSignificantDigits: n.maximumSignificantDigits,
              notation: n.notation,
              compactDisplay: n.compactDisplay,
              signDisplay: n.signDisplay,
              unit: n.unit,
              unitDisplay: n.unitDisplay
          };
      for (let u in n)
          u in c || (c[u] = n[u]);
      return c
  }
  L && Object.defineProperty(Intl.NumberFormat.prototype, "format", {
      get() {
          function m(n) {
              let c = S(this),
                  u = r(n, c);
              return o(e.NumberFormat.format, u, ()=>L.call(this)(n))
          }
          return m.bind(this)
      }
  }),
  y && (Intl.NumberFormat.prototype.formatRange = function(n, c) {
      let u = S(this),
          f = r(n, c, u);
      return o(e.NumberFormat.formatRange, f, ()=>y.call(this, n, c))
  }),
  k && (Intl.NumberFormat.prototype.formatToParts = function(n) {
      let c = S(this),
          u = r(n, c);
      return o(e.NumberFormat.formatToParts, u, ()=>k.call(this, n)).map(a)
  }),
  R && (Intl.NumberFormat.prototype.formatRangeToParts = function(n, c) {
      let u = S(this),
          f = r(n, c, u);
      return o(e.NumberFormat.formatRangeToParts, f, ()=>R.call(this, n, c)).map(a)
  })
}({});
