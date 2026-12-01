import { $w, kw } from "/src/ui/skill-progress.js";
function createTouchMovement({ root = document } = {}) {
  if (!matchMedia("(pointer:coarse)").matches) return () => {};
  let n = (u) => {
      let c = u.getBoundingClientRect();
      return c.width > 0 &&
        c.height > 0 &&
        getComputedStyle(u).visibility !== "hidden"
        ? c
        : null;
    },
    t = (u, c, m, f) =>
      c >= u.left - f &&
      c <= u.right + f &&
      m >= u.top - f &&
      m <= u.bottom + f;
  function e(u, c) {
    let m = null,
      f = 1 / 0;
    for (let w of document.querySelectorAll($w)) {
      let x = n(w);
      if (!x || w.disabled || !t(x, u, c, 10)) continue;
      let b = Math.max(x.left - u, 0, u - x.right),
        v = Math.max(x.top - c, 0, c - x.bottom),
        y = b * b + v * v;
      if (y < f) {
        m = w;
        f = y;
      }
    }
    return m;
  }
  function o(u, c) {
    let m = document.querySelectorAll("#vitals")[0],
      f = m && n(m);
    return f && t(f, u, c, 0) ? m : null;
  }
  function a(u, c) {
    for (let m of document.querySelectorAll(kw)) {
      let f = n(m);
      if (f && t(f, u, c, 10)) return true;
    }
    return false;
  }
  let r = () => {
      let joyElement = document.getElementById("joy");
      return joyElement ? n(joyElement) : null;
    },
    l = new Map(),
    d = -1000000000,
    s = (u) => {
      if (u.pointerType === "mouse") return;
      let target = u.target,
        m = false;
      if (
        !target.closest?.(
          "button, a, input, select, textarea, label, .jxp, .fwin, .modal, #dialog, #win, #bigmap",
        )
      ) {
        let clientX = u.clientX,
          clientY = u.clientY,
          x = r();
        m =
          Number.isFinite(clientX) &&
          !(x && t(x, clientX, clientY, 0)) &&
          a(clientX, clientY);
      }
      l.set(
        u.pointerId,
        m
          ? {
              x: u.clientX,
              y: u.clientY,
              at: performance.now(),
              tap: e(u.clientX, u.clientY) || o(u.clientX, u.clientY),
            }
          : false,
      );
      if (m) {
        d = performance.now();
        u.stopImmediatePropagation();
        if (u.cancelable) {
          u.preventDefault();
        }
      }
    },
    p = (u) => {
      if (u.pointerType === "mouse") return;
      let c = l.get(u.pointerId);
      l.delete(u.pointerId);
      if (c) {
        u.stopImmediatePropagation();
        if (
          c.tap &&
          Math.hypot(u.clientX - c.x, u.clientY - c.y) <= 12 &&
          performance.now() - c.at < 700
        ) {
          c.tap.click();
        }
      }
    },
    h = (u) => {
      l.delete(u.pointerId);
    },
    g = (u) => {
      if (
        u.isTrusted !== false &&
        u.pointerType !== "mouse" &&
        performance.now() - d < 1200 &&
        !u.target.closest?.("button, a, input, select, textarea, label")
      ) {
        u.stopImmediatePropagation();
      }
    };
  window.addEventListener("pointerdown", s, {
    capture: true,
    passive: false,
  });
  window.addEventListener("pointerup", p, {
    capture: true,
  });
  window.addEventListener("pointercancel", h, {
    capture: true,
  });
  window.addEventListener("click", g, {
    capture: true,
  });
  return () => {
    window.removeEventListener("pointerdown", s, {
      capture: true,
    });
    window.removeEventListener("pointerup", p, {
      capture: true,
    });
    window.removeEventListener("pointercancel", h, {
      capture: true,
    });
    window.removeEventListener("click", g, {
      capture: true,
    });
  };
}
function Tw(i, n, t, { deadzone = 0.15, runAt = 0.5 } = {}) {
  let a = Math.hypot(i, n);
  if (!(t > 0) || !Number.isFinite(a) || a === 0) return null;
  let r = Math.min(1, a / t);
  return r < deadzone
    ? null
    : {
        x: i / a,
        y: n / a,
        angle: Math.atan2(n, i),
        distance: r,
        isRunning: r >= runAt,
      };
}
function Mh(i, n) {
  return {
    left: n.left,
    right: n.left + n.width / 2,
    top: n.top,
    bottom: n.bottom,
  };
}
function Q1(i, n) {
  return {
    left: n.left,
    right: n.left + n.width / 2,
    top: n.top + n.height / 2,
    bottom: n.bottom,
  };
}
var Cw = (i, n, t) =>
  n >= i.left && n <= i.right && t >= i.top && t <= i.bottom;
function createPhoneCombatControls({
  root,
  joy,
  getLayout = () => "phone-landscape",
  zone = Mh,
  onMove,
  onStop,
  onTier,
  onTap,
  getMode = () => "float",
  env = globalThis,
  now = () => env.performance.now(),
}) {
  let h = joy.firstElementChild || joy.firstChild,
    g = true,
    u = null,
    c = null,
    m = null,
    f = null,
    w = false,
    x = null,
    b = [],
    v = (D, V, ft, Q) => {
      D.addEventListener(V, ft, Q);
      b.push(() => D.removeEventListener(V, ft, Q));
    },
    y = () => root.getBoundingClientRect(),
    k = (D) =>
      D === root || (D?.tagName === "CANVAS" && !D.closest?.("#minimap"));
  function C(D, V) {
    let ft = y(),
      Q = (joy.offsetWidth || 110) / 2,
      X = Math.max(ft.left + Q, Math.min(D, ft.right - Q)),
      lt = Math.max(ft.top + Q, Math.min(V, ft.bottom - Q));
    joy.style.left = `${X - ft.left - Q}px`;
    joy.style.top = `${lt - ft.top - Q}px`;
    joy.style.right = joy.style.bottom = "auto";
    return [X, lt];
  }
  let T = () => {
    joy.style.left = joy.style.top = joy.style.right = joy.style.bottom = "";
    joy.classList.remove("armed", "active");
    joy.dataset.tier = "";
    if (h) {
      h.style.transform = "";
    }
  };
  function $() {
    if (u) {
      env.clearTimeout(u.timer);
      u = null;
    }
  }
  function M(D) {
    if (!c || !g) return;
    let V = m ? m.isRunning : null;
    if (m) {
      w = true;
      onMove?.(m);
    } else {
      if (w) {
        w = false;
        onStop?.();
      }
    }
    if (V !== f && (D || V !== null)) {
      f = V;
      if (V !== null) {
        onTier?.(V);
      }
    }
  }
  function E(D, V) {
    let ft = D - c.cx,
      Q = V - c.cy,
      radius = c.radius,
      lt = m;
    m = Tw(ft, Q, radius);
    let jt = Math.hypot(ft, Q),
      _t = Math.max(0, radius - c.knob);
    if (h) {
      let ot = jt ? Math.min(_t, jt) / jt : 0;
      h.style.transform = `translate(${ft * ot}px, ${Q * ot}px)`;
    }
    joy.dataset.tier = m ? (m.isRunning ? "run" : "walk") : "idle";
    if (
      !!m != !!lt ||
      (m &&
        lt &&
        (Math.hypot(m.x - lt.x, m.y - lt.y) > 0.02 ||
          m.isRunning !== lt.isRunning))
    ) {
      M(false);
    }
  }
  let S = () => getMode() === "fixed",
    P = () => {
      let D = joy.getBoundingClientRect();
      return [D.left + D.width / 2, D.top + D.height / 2];
    };
  function q(D, V, ft) {
    if (!g || c) return false;
    $();
    let [Q, X] = S() ? P() : C(V, ft);
    joy.classList.add("active");
    joy.classList.remove("armed");
    let lt = (joy.offsetWidth || 110) / 2,
      jt = (h?.offsetWidth || 44) / 2;
    c = {
      id: D,
      cx: Q,
      cy: X,
      radius: lt,
      knob: jt,
      t0: now(),
    };
    try {
      joy.setPointerCapture?.(D);
    } catch {}
    f = null;
    m = null;
    w = false;
    x = env.setInterval(() => {
      if (m) {
        M(false);
      }
    }, 100);
    E(V, ft);
    return true;
  }
  function N() {
    $();
    if (!c) {
      T();
      return;
    }
    let D = c;
    c = null;
    m = null;
    if (x !== null) {
      env.clearInterval(x);
    }
    x = null;
    if (D.id !== void 0 && joy.hasPointerCapture?.(D.id))
      try {
        joy.releasePointerCapture(D.id);
      } catch {}
    T();
    if (w) {
      w = false;
      onStop?.();
    }
    if (f !== null) {
      f = null;
      onTier?.(null);
    }
  }
  v(joy, "pointerdown", (D) => {
    if (
      !g ||
      c ||
      D.button > 0 ||
      (D.pointerType === "mouse" && !joy.classList.contains("active"))
    )
      return;
    D.preventDefault();
    D.stopPropagation();
    let V = joy.getBoundingClientRect();
    q(D.pointerId, V.left + V.width / 2, V.top + V.height / 2);
    E(D.clientX, D.clientY);
  });
  v(
    root,
    "pointerdown",
    (D) => {
      if (!(
        !g ||
        c ||
        u ||
        D.button !== 0 ||
        D.pointerType === "mouse" ||
        !k(D.target)
      )) {
        if (Cw(zone(getLayout(), y()), D.clientX, D.clientY)) {
          u = {
            id: D.pointerId,
            x: D.clientX,
            y: D.clientY,
            t0: now(),
            timer: env.setTimeout(() => {
              let V = u;
              if (V) {
                u = null;
                q(V.id, V.x, V.y);
              }
            }, 180),
          };
          joy.classList.add("armed");
          if (!S()) {
            C(D.clientX, D.clientY);
          }
        }
      }
    },
    true,
  );
  v(
    root,
    "pointermove",
    (D) => {
      if (u?.id === D.pointerId) {
        if (Math.hypot(D.clientX - u.x, D.clientY - u.y) < 8) return;
        let V = u;
        u = null;
        q(V.id, V.x, V.y);
      }
      if (c?.id === D.pointerId) {
        D.preventDefault();
        D.stopPropagation();
        E(D.clientX, D.clientY);
      }
    },
    true,
  );
  for (let D of ["pointerup", "pointercancel"])
    v(
      root,
      D,
      (V) => {
        if (u?.id === V.pointerId) {
          let ft = u;
          $();
          T();
          if (D === "pointerup" && now() - ft.t0 < 180) {
            onTap?.(V);
          }
          return;
        }
        if (c?.id === V.pointerId) {
          V.preventDefault();
          V.stopPropagation();
          N();
        }
      },
      true,
    );
  v(env, "blur", N);
  v(env, "pagehide", N);
  if (env.document) {
    v(env.document, "visibilitychange", () => {
      if (env.document.hidden) {
        N();
      }
    });
  }
  return {
    start: q,
    stop: N,
    get active() {
      return !!c;
    },
    get vector() {
      return m;
    },
    get tier() {
      return f;
    },
    setEnabled(D) {
      g = !!D;
      joy.classList.toggle("disabled", !g);
      if (!g) {
        N();
      }
    },
    destroy() {
      N();
      b.forEach((D) => D());
    },
  };
}
var J1 = (i, { mac = false } = {}) =>
  i.button === 0 && (mac ? i.metaKey : i.ctrlKey) && !i.shiftKey && !i.altKey;
function Mw(i, n, t, e = 1 / 0) {
  let o = t > 0 ? t : 1,
    a = (r) => Math.max(-e, Math.min(e, r));
  return {
    x: a(-i / o) + 0,
    y: a(-n / o) + 0,
  };
}
function Z1({
  root,
  getStage,
  canPan = () => true,
  inZone = () => true,
  canMouse = () => false,
  back = () => "smooth",
  env = globalThis,
}) {
  let l = null,
    d = (p, h) => p.target === root || p.target === h?.renderer?.domElement;
  root.addEventListener(
    "pointerdown",
    (p) => {
      let h = getStage(),
        g = p.pointerType === "mouse";
      if (!(
        l ||
        !h ||
        !d(p, h) ||
        !(g ? canMouse(p) : canPan() && inZone(p.clientX, p.clientY))
      )) {
        l = {
          id: p.pointerId,
          x: p.clientX,
          y: p.clientY,
          on: false,
          mouse: g,
        };
      }
    },
    true,
  );
  env.addEventListener(
    "pointermove",
    (p) => {
      if (!l || l.id !== p.pointerId) return;
      if (l.mouse && !(p.buttons & 1)) {
        s(p);
        return;
      }
      let h = getStage(),
        g = p.clientX - l.x,
        u = p.clientY - l.y;
      if (!l.on && Math.hypot(g, u) < 12) return;
      l.on = true;
      let c = h?.cam?.zoom || 1,
        m = Math.max(h?.vw || 800, h?.vh || 400) / c;
      if (h) {
        h.panOffset = Mw(g, u, c, m);
      }
    },
    true,
  );
  function s(p) {
    if (!l || l.id !== p.pointerId) return;
    let h = l.on;
    l = null;
    let g = getStage();
    if (!(!g || !h)) {
      g.panOffset = null;
      if (back() === "snap" && g.pos && g.cam) {
        g.cam.x = g.pos.x;
        g.cam.y = g.pos.y / 2 - g.cameraLift();
      }
    }
  }
  env.addEventListener("pointerup", s, true);
  env.addEventListener("pointercancel", s, true);
  env.addEventListener("blur", () => {
    l = null;
    let p = getStage();
    if (p) {
      p.panOffset = null;
    }
  });
  return {
    get panning() {
      return !!l?.on;
    },
  };
}
function Sh({ count, radius, r, from, to: o }) {
  radius = radius ?? r ?? 0;
  if (count <= 0) return [];
  let a = count > 1 ? (o - from) / (count - 1) : 0;
  return Array.from(
    {
      length: count,
    },
    (r, l) => {
      let d = from + a * l,
        s = (d * Math.PI) / 180;
      return {
        deg: d,
        x: Math.round(radius * Math.cos(s) * 10) / 10 || 0,
        y: Math.round(-radius * Math.sin(s) * 10) / 10 || 0,
      };
    },
  );
}
var tf = {
  "phone-portrait": {
    w: 236,
    h: 214,
    inset: 10,
    primary: 64,
    arc: {
      r: 96,
      size: 46,
      from: 168,
      to: 81,
    },
    more: {
      r: 140,
      size: 36,
      from: 170,
      to: 80,
    },
    lock: {
      deg: 135,
      r: 54,
      size: 36,
    },
    dash: {
      x: -52,
      y: 20,
      size: 36,
    },
    loot: {
      x: -94,
      y: 24,
      size: 36,
    },
    pill: {
      x: 6,
      y: 6,
    },
  },
};
var Sw = (i) => [i.w - i.inset - i.primary / 2, i.h - i.inset - i.primary / 2];
var Aw = 450;
var Bw = 36;
function createMobileTargetLock({
  zone,
  wheel,
  dash,
  mdock,
  getLayout,
  getState,
  getLocked,
  onLock,
  onLockHold,
  onPage,
  text = (u) => String(u ?? ""),
  radialLayouts = Object.keys(tf),
  env = globalThis,
}) {
  let u = env.document,
    c = (S, P, q) => S && S.style.setProperty(P, q),
    m = (S, P, q, N) => {
      c(S, "--ax", `${P}px`);
      c(S, "--ay", `${q}px`);
      c(S, "--sz", `${N}px`);
    },
    f = u.createElement("button");
  f.type = "button";
  f.className = "mw-lock";
  f.setAttribute(
    "aria-label",
    "Khóa mục tiêu: chạm để đổi mục tiêu, giữ để đổi chế độ",
  );
  f.innerHTML = "<i>◎</i><b></b>";
  let w = 0,
    x = false;
  f.addEventListener("pointerdown", (S) => {
    S.stopPropagation();
    if (!(S.button > 0)) {
      x = false;
      env.clearTimeout(w);
      w = env.setTimeout(() => {
        x = true;
        onLockHold?.();
      }, Aw);
    }
  });
  f.addEventListener("pointerup", (S) => {
    S.stopPropagation();
    env.clearTimeout(w);
    if (!x) {
      onLock?.();
    }
  });
  for (let S of ["pointercancel", "pointerleave"])
    f.addEventListener(S, () => env.clearTimeout(w));
  f.addEventListener("contextmenu", (S) => S.preventDefault());
  let b = u.createElement("span");
  b.className = "mw-ring";
  b.setAttribute("aria-hidden", "true");
  let v = u.createElement("button");
  v.type = "button";
  v.className = "mw-more";
  v.setAttribute("aria-label", "Hiện / ẩn ô 5–8");
  v.textContent = "›";
  let y = true;
  try {
    y = env.localStorage?.getItem("jx2web.hud.more") !== "0";
  } catch {}
  let k = () => {
    wheel.classList.toggle("more-open", y);
    v.setAttribute("aria-expanded", String(y));
  };
  v.addEventListener("pointerdown", (S) => S.stopPropagation());
  v.addEventListener("click", (S) => {
    S.stopPropagation();
    y = !y;
    try {
      env.localStorage?.setItem("jx2web.hud.more", y ? "1" : "0");
    } catch {}
    k();
  });
  wheel.append(f, b, v);
  k();
  let C = wheel.querySelector(".mw-pages");
  if (C) {
    C.classList.add("mw-pill");
    let S = null;
    C.addEventListener(
      "pointerdown",
      (P) => {
        if (P.button === 0) {
          S = {
            id: P.pointerId,
            x: P.clientX,
            done: false,
          };
        }
      },
      true,
    );
    C.addEventListener(
      "pointermove",
      (P) => {
        if (S?.id !== P.pointerId || S.done) return;
        let q = P.clientX - S.x;
        if (!(Math.abs(q) < Bw)) {
          S.done = true;
          onPage?.(q > 0 ? 1 : -1);
        }
      },
      true,
    );
    for (let P of ["pointerup", "pointercancel"])
      C.addEventListener(
        P,
        (q) => {
          if (S?.id === q.pointerId) {
            if (S.done) {
              q.preventDefault();
              q.stopImmediatePropagation();
            }
            S = null;
          }
        },
        true,
      );
  }
  let T = "";
  function $() {
    let S = getLayout(),
      P = radialLayouts.includes(S) ? tf[S] : null,
      q = S;
    if (q === T || ((T = q), wheel.classList.toggle("radial", !!P), !P)) return;
    let [N, D] = Sw(P);
    for (let lt of [zone, wheel, zone?.parentElement])
      (c(lt, "--pad-w", `${P.w}px`),
        c(lt, "--pad-h", `${P.h}px`),
        c(lt, "--pcx", `${N}px`),
        c(lt, "--pcy", `${D}px`));
    m(wheel.querySelector(".mw-atk"), 0, 0, P.primary);
    let V = Sh({
        count: 4,
        ...P.arc,
      }),
      ft = Sh({
        count: 4,
        ...P.more,
      });
    wheel.querySelectorAll(".mw-s").forEach((lt) => {
      let jt = Number(lt.dataset.k),
        _t = jt < 4 ? V[jt] : ft[jt - 4];
      if (_t) {
        m(lt, _t.x, _t.y, jt < 4 ? P.arc.size : P.more.size);
      }
    });
    let Q = Sh({
      count: 1,
      radius: P.lock.r,
      from: P.lock.deg,
      to: P.lock.deg,
    })[0];
    m(f, Q.x, Q.y, P.lock.size);
    m(b, 0, 0, P.primary + 10);
    m(dash, P.dash.x, P.dash.y, P.dash.size);
    m(
      mdock?.querySelector?.('[data-action="pickup"]'),
      P.loot.x,
      P.loot.y,
      P.loot.size,
    );
    let X = ft[0];
    m(v, X.x - P.more.size / 2 - 16, X.y, 28);
    if (C) {
      c(C, "--px", `${P.pill.x}px`);
      c(C, "--py", `${P.pill.y}px`);
    }
  }
  let M = "";
  function E(S) {
    $();
    if (!S) return;
    let P = getLocked?.() || 0,
      q = P ? S.npcs?.find((ft) => ft.idx === P) : null,
      N = q?.mon && !q.mon.dead ? q : null,
      D = N ? Math.max(0, Math.min(1, N.mon.hp / Math.max(1, N.mon.max))) : 0,
      V = `${N ? N.idx : 0}:${Math.round(D * 100)}`;
    if (V !== M) {
      M = V;
      wheel.classList.toggle("locked", !!N);
      wheel.style.setProperty("--lock-hp", String(D));
      f.querySelector("b").textContent = N ? text(N.name) : "";
      f.title = N
        ? `${text(N.name)} · ${Math.ceil(N.mon.hp)}/${N.mon.max}`
        : "Chưa khóa mục tiêu";
    }
  }
  return {
    update: E,
    layout: $,
    get moreOpen() {
      return y;
    },
    elements: {
      lock: f,
      ring: b,
      more: v,
    },
  };
}
var Lw = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05];
function ef(i, n, t, e, { angles = Lw, step = 0.5, min = 1.5 } = {}) {
  if (!i)
    return {
      x: t.x + n.x * e,
      y: t.y + n.y * e,
    };
  for (let l of angles) {
    let d = Math.cos(l),
      s = Math.sin(l),
      p = n.x * d - n.y * s,
      h = n.x * s + n.y * d,
      g = 0;
    for (
      let c = step;
      c <= e + 1e-9 && !i.blocked(t.x + p * c, t.y + h * c);
      c += step
    )
      g = c;
    if (g < min) continue;
    let u = {
      x: t.x + p * g,
      y: t.y + h * g,
    };
    if (!i.clearLine || i.clearLine(t.x, t.y, u.x, u.y)) return u;
  }
  return null;
}
export {
  ef,
  Q1,
  Mh,
  createPhoneCombatControls,
  createMobileTargetLock,
  Z1,
  J1,
  createTouchMovement,
};
