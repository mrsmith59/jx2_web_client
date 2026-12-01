import {
  fw,
  Kl,
  zd,
  yw,
  V1,
  vw,
  ww,
  no,
  bw,
  G1,
  Od,
} from "/src/game/skill-rules.js";
function createSkillProgress({
  document: i = globalThis.document,
  host,
  infoOf,
  nameOf = String,
  gasOf = () => 0,
  gameSpeed = () => 1,
  now = () => performance.now(),
}) {
  let l = null,
    d = null,
    s = null,
    p = 0,
    h = new Map(),
    g = (x, b) => {
      let v = infoOf?.(x.skill, x.lv),
        y = fw(v, b);
      return y > 0
        ? {
            t0: now(),
            total: y,
            burst: v.timing.burstEnd || y,
            name: nameOf(x.skill),
          }
        : null;
    },
    u = (x) => ((now() - x.t0) * gameSpeed()) / Kl,
    c = () => (s && !s.over ? zd(s.total, 0, (now() - s.t0) / Kl) : null);
  function m() {
    if (l || !i) return l;
    if (!i.getElementById("skill-progress-css")) {
      let x = i.createElement("style");
      x.id = "skill-progress-css";
      x.textContent = yw;
      i.head.appendChild(x);
    }
    l = i.createElement("div");
    l.id = "skill-progress";
    l.hidden = true;
    l.setAttribute("role", "progressbar");
    l.setAttribute("aria-valuemin", "0");
    l.setAttribute("aria-valuemax", "100");
    l.append(i.createElement("i"), i.createElement("span"));
    (
      host?.() ||
      i.getElementById("hud-root") ||
      i.getElementById("stage") ||
      i.body
    ).appendChild(l);
    return l;
  }
  function f(x) {
    if (
      typeof x.getBoundingClientRect != "function" ||
      ((x.style.bottom = ""), i.documentElement?.dataset?.layout === "desktop")
    )
      return;
    let b = x.getBoundingClientRect(),
      v = b.height + V1,
      y = [];
    for (let T of i.querySelectorAll(vw)) {
      let $ = T.getBoundingClientRect(),
        M =
          T.id === "side" && T.classList.contains("ghost") && $.height > v * 2
            ? v
            : 0;
      if ($.width > 0 && $.height > 0) {
        y.push({
          left: $.left,
          right: $.right,
          top: $.top + M,
          bottom: $.bottom,
        });
      }
    }
    let k = ww(b, y),
      C = parseFloat(i.defaultView?.getComputedStyle(x).bottom);
    if (k < b.top && Number.isFinite(C)) {
      x.style.bottom = `${C + b.top - k}px`;
    }
  }
  function w() {
    let x = d ? zd(d.total, d.burst, u(d)) : null;
    if (x == null) {
      d = null;
    }
    let b = c();
    if (s && b == null) {
      s.over = true;
    }
    if (!d && b == null) {
      clearInterval(p);
      p = 0;
    }
    let v = m();
    if (!v) return x;
    let y = x ? d : b ? s : null,
      k = x || b;
    return y
      ? ((v.querySelector("i").style.width =
          `${no.bar.w * (1 - k / y.total)}px`),
        (v.querySelector("span").textContent = bw(y.name, k, y.total)),
        v.setAttribute(
          "aria-valuenow",
          String(Math.trunc((k * 100) / y.total)),
        ),
        v.hidden && ((v.hidden = false), f(v)),
        x)
      : ((v.hidden = true), x);
  }
  return {
    cast(x) {
      let b = g(x, gasOf());
      return b
        ? ((d = b),
          clearInterval(p),
          (p = setInterval(w, Kl / Math.max(0.1, gameSpeed()))),
          w(),
          true)
        : false;
    },
    cut() {
      d = null;
      w();
    },
    wait(x, b) {
      if (!Array.isArray(x)) {
        if (s) {
          s = null;
          w();
        }
        return;
      }
      let [v, y, k] = x;
      if (s && s.from === y && s.until === k) return;
      let C = Math.round((k - y) / Kl);
      if (C > 0) {
        s = {
          from: y,
          until: k,
          t0: now() - Math.max(0, b - y),
          total: C,
          name: G1[v] || G1[3],
          over: false,
        };
        if (!p) {
          p = setInterval(w, Kl);
        }
        w();
      }
    },
    remoteCast(x) {
      let b = g(x, 0);
      if (b) {
        h.set(x.from, b);
      } else {
        h.delete(x.from);
      }
    },
    remoteCut(x) {
      h.delete(x.from);
    },
    heads() {
      let x = [];
      for (let [b, v] of h) {
        let y = zd(v.total, v.burst, u(v));
        if (y == null) {
          h.delete(b);
        } else {
          if (y > 0) {
            x.push({
              from: b,
              k: y / v.total,
            });
          }
        }
      }
      return x;
    },
    drawHeads(x, b) {
      let v = this.heads();
      if (!v.length || !b) return;
      let y = x.renderer.getPixelRatio(),
        zoom = x.cam.zoom;
      for (let { from, k } of v) {
        let $ = x.npcs.get(-(1e6 + from));
        if (!$ || $.sx === void 0) continue;
        let M = (($.sx - x.cam.x) * zoom + x.vw / 2) * y,
          E =
            (($.sy - x.labelLift($) - x.cam.y) * zoom + x.vh / 2) * y - 14 * y,
          S = Od.w * y,
          P = Od.h * y,
          q = M - S / 2;
        b.fillStyle = Od.done;
        b.fillRect(q, E, S * k, P);
        b.fillStyle = Od.left;
        b.fillRect(q + S * k, E, S * (1 - k), P);
      }
    },
    state() {
      return {
        own: d && {
          ...d,
          cur: zd(d.total, d.burst, u(d)),
        },
        wait: s && {
          ...s,
          cur: c(),
        },
        remote: [...h.keys()],
      };
    },
    destroy() {
      clearInterval(p);
      p = 0;
      l?.remove();
      l = null;
      d = null;
      s = null;
      h.clear();
    },
  };
}
var kw =
  "#mwheel .mw-s, #mwheel .mw-atk, #mwheel .mw-more, #mwheel .mw-lock, #mwheel .mw-pages button, #dash-btn, #mdock button, #actions button, #mobile-shop, #mobile-menu-toggle, #minimap, #ibdock button, #target-rail .tr-chip, #target-frame, #team-hud, #vitals, #vitals .lvup, #status-bar .sfx-more, #qtrack .qt-fold";
var $w =
  "#mdock button, #actions button, #ibdock button, #mwheel .mw-pages button, #mobile-menu-toggle, #mobile-shop, #qtrack .qt-fold, #vitals .rankbtn, #vitals .lvup, #vitals #avatar, #status-bar .sfx-more";
export { $w, kw, createSkillProgress };
