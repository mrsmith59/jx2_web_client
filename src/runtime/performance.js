import { S2, Ds } from "/src/ui/login-extras.js";
function createPerformanceMonitor() {
  S2();
  let i = [],
    n = [],
    t = [],
    e = 0,
    o = 0,
    a = 0,
    r = performance.now(),
    l = [],
    d = false,
    s = [],
    p = [],
    h = 0,
    g = 0,
    u = 0,
    c = () => {
      i = [];
      n = [];
      t = [];
      e = 0;
      o = 0;
      r = performance.now();
      l = [];
      s = [];
      p = [];
      h = 0;
      g = 0;
      u = 0;
    };
  return {
    frame(m, f = "") {
      if (!d) {
        r = performance.now() - Math.min(m, 16.666666666666668);
        d = true;
      }
      if (i.length < 2e4) {
        i.push(m);
      }
      if (m > 100) {
        l.push({
          ms: Math.round(m),
          causes: f,
        });
        l.sort((w, x) => x.ms - w.ms);
        if (l.length > 3) {
          l.length = 3;
        }
      }
    },
    offer() {
      u++;
    },
    work(m, f, w, x) {
      if (s.length < 2e4) {
        s.push(m);
        p.push(f);
      }
      if (w > h) {
        h = w;
      }
      if (!x) {
        g++;
      }
    },
    state(m = performance.now()) {
      if (a && n.length < 5e3) {
        n.push(m - a);
      }
      a = m;
    },
    hidden() {
      a = 0;
      c();
      d = false;
    },
    ping(m) {
      if (t.length < 1e3) {
        t.push(m);
      }
    },
    correction() {
      e++;
    },
    resync() {
      o++;
    },
    take(m = {}) {
      let f = (performance.now() - r) / 1e3;
      if (f < 10 || !i.length) return null;
      let w = [...i].sort((v, y) => v - y),
        x = (v) =>
          Math.round(w[Math.min(w.length - 1, Math.floor(w.length * v))] * 10) /
          10,
        b = {
          secs: Math.round(f),
          fps: Math.round(i.length / f),
          longFrames: i.filter((v) => v > 50).length,
          worstFrame: Math.round(Math.max(...i)),
          frame50: x(0.5),
          frame95: x(0.95),
          frame99: x(0.99),
          framesOver33: i.filter((v) => v > 33.333333333333336).length,
          gap50: Ds(n, 0.5),
          gap95: Ds(n, 0.95),
          gapMax: Math.round(Math.max(0, ...n)),
          lateUpdates: n.filter((v) => v > 300).length,
          ping50: Ds(t, 0.5),
          pingMax: Math.round(Math.max(0, ...t)),
          corrections: e,
          resyncs: o,
          worst: l
            .map((v) => `${v.ms}ms${v.causes ? " " + v.causes : ""}`)
            .join(" | "),
          loop50: Ds(s, 0.5),
          loop95: Ds(s, 0.95),
          calls95: Ds(p, 0.95),
          sfxMax: h,
          active: Math.round(g / f),
          rafHz: Math.round(u / f),
          ...m,
        };
      if (
        new URLSearchParams(globalThis.location?.search || "").get("perf") ===
        "1"
      ) {
        console.info("JX2_PERF " + JSON.stringify(b));
      }
      c();
      return b;
    },
  };
}
export { createPerformanceMonitor };
