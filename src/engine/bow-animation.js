import {
  BufferGeometry,
  BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  DoubleSide,
} from "/src/engine/assets-renderer.js";
var Ym =
  /^(?:(骑马)?弓(攻击\d*|暴击)|杨家(?:连射术_马[上下]|回龙箭|缠云箭|正气箭|碎金箭|落日箭))$/;
function fv(i, n, t = 26) {
  return Ym.test(i || "")
    ? i.startsWith("杨家")
      ? n >= 2 && n < Math.max(3, Math.ceil(t * 0.65))
      : n >= 2 && n < (i.startsWith("骑马") ? 15 : 17)
    : false;
}
function Vm(i, n, t) {
  let o = t.map((s) => i.bones.indexOf(s)).find((s) => s >= 0);
  if (o === void 0) return null;
  let a = (n / i.ms) % i.nf,
    r = Math.floor(a),
    l = a - r,
    d = (r + 1) % i.nf;
  return [12, 13, 14].map(
    (s) =>
      i.m[(o * i.nf + r) * 16 + s] * (1 - l) + i.m[(o * i.nf + d) * 16 + s] * l,
  );
}
function bv(i, n) {
  let anim = i.anim;
  if (i.bowArrow) {
    i.bowArrow.visible = false;
  }
  if (
    !anim ||
    !fv(n, (i.t / anim.ms) % anim.nf, anim.nf) ||
    i.finished ||
    !i.attach?.some((T) => T.bone === "S_HL" && T.part?.mesh?.visible)
  )
    return;
  let o = Vm(anim, i.t, ["S_HR", "Bip01 R Hand"]),
    a = Vm(anim, i.t, ["S_HL", "Bip01 L Hand"]);
  if (!o || !a) return;
  let r = a.map((T, $) => T - o[$]),
    l = Math.hypot(...r);
  if (l < 5) return;
  let d = r.map((T) => T / l),
    s = Math.abs(d[1]) > 0.95 ? [d[1], -d[0], 0] : [-d[2], 0, d[0]],
    p = Math.hypot(...s) || 1,
    h = s.map((T) => T / p),
    g = [
      d[1] * h[2] - d[2] * h[1],
      d[2] * h[0] - d[0] * h[2],
      d[0] * h[1] - d[1] * h[0],
    ],
    u = Math.max(46, l + 12),
    c = [],
    m = [],
    f = (T, $ = 0, M = 0) =>
      o.map((E, S) => E + d[S] * T + h[S] * $ + g[S] * M),
    w = (T, $, M, E) => {
      c.push(...T, ...$, ...M);
      for (let P = 0; P < 3; P++) m.push(...E);
    },
    x = (T, $, M, E, S) => {
      w(T, $, M, S);
      w(T, M, E, S);
    },
    b = 1.05,
    v = 12,
    y = [0.8, 1, 1],
    k = [0.12, 0.75, 1];
  for (let T = 0; T < v; T++) {
    let $ = (T / v) * Math.PI * 2,
      M = ((T + 1) / v) * Math.PI * 2,
      E = Math.cos($) * b,
      S = Math.sin($) * b,
      P = Math.cos(M) * b,
      q = Math.sin(M) * b,
      N = 0.72 + (0.28 * (1 + Math.cos($ - 0.8))) / 2;
    x(f(0, E, S), f(u - 7, E, S), f(u - 7, P, q), f(0, P, q), [
      0.38 * N,
      0.98 * N,
      N,
    ]);
    w(f(0), f(0, P, q), f(0, E, S), [0.4, 0.9, 1]);
    w(
      f(u),
      f(u - 8, Math.cos($) * 3.2, Math.sin($) * 3.2),
      f(u - 8, Math.cos(M) * 3.2, Math.sin(M) * 3.2),
      y,
    );
  }
  for (let T = 0; T < 3; T++) {
    let $ = (T / 3) * Math.PI * 2;
    w(f(1), f(8, Math.cos($) * 3.8, Math.sin($) * 3.8), f(13), k);
  }
  if (!i.bowArrow) {
    let bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(c.length), 3),
    );
    bufferGeometry.setAttribute(
      "color",
      new BufferAttribute(new Float32Array(m), 3),
    );
    i.bowArrow = new Mesh(
      bufferGeometry,
      new MeshBasicMaterial({
        vertexColors: true,
        side: DoubleSide,
        toneMapped: false,
      }),
    );
    i.bowArrow.frustumCulled = false;
    let $ = new BufferGeometry();
    $.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(c.length), 3),
    );
    let M = new Mesh(
      $,
      new MeshBasicMaterial({
        color: 2613247,
        transparent: true,
        opacity: 0.16,
        blending: 2,
        depthWrite: false,
        side: DoubleSide,
        toneMapped: false,
      }),
    );
    M.frustumCulled = false;
    i.bowArrow.add(M);
    i.bowArrowGlow = M;
    i.group.add(i.bowArrow);
  }
  i.bowArrow.geometry.attributes.position.array.set(c);
  i.bowArrow.geometry.attributes.position.needsUpdate = true;
  let position = i.bowArrowGlow.geometry.attributes.position;
  for (let T = 0; T < c.length; T += 3) {
    let $ = [c[T] - o[0], c[T + 1] - o[1], c[T + 2] - o[2]],
      M = $.reduce((E, S, P) => E + S * d[P], 0);
    for (let E = 0; E < 3; E++)
      position.array[T + E] = o[E] + d[E] * M + ($[E] - d[E] * M) * 2.2;
  }
  position.needsUpdate = true;
  i.bowArrow.visible = true;
}
function Xm(i, n) {
  if (!i || Object.prototype.hasOwnProperty.call(i, "bowArrowPatched")) return;
  i.bowArrowPatched = true;
  let e = new Map(),
    o = (l) => {
      for (let [s, p] of Object.entries(l || {})) Ym.test(s) && e.set(p, s);
    };
  for (let l of Object.values(n.chars || {})) o(l.anims);
  for (let l of Object.values(n.skillAnims || {})) o(l);
  for (let l of Object.values(n.horse?.riderAnims || {}))
    for (let d of Object.values(l || {})) o(d);
  let play = i.play,
    update = i.update;
  i.play = async function (l, ...d) {
    let p = play.call(this, l, ...d),
      playN = this.playN;
    await p;
    if (playN === this.playN) {
      this.bowArrowClip = e.get(l) || "";
    }
  };
  i.update = function (l) {
    let d = update.call(this, l);
    bv(this, this.bowArrowClip);
    return d;
  };
}
function Jm(i = globalThis.crypto) {
  return Array.from(i.getRandomValues(new Uint8Array(16)), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
}
function yv({ width, height, coarse = false, portrait = height > width }) {
  let o = width <= 760;
  return portrait && (o || (coarse && width <= 767))
    ? "phone-portrait"
    : !portrait && (coarse || o) && height <= 500
      ? "phone-landscape"
      : coarse && width <= 1400
        ? "tablet"
        : "desktop";
}
function hh(i) {
  i = Math.round(Number(i) || 0);
  let n = Math.abs(i);
  if (n < 1e3) return String(i);
  let t = (e, o) => {
    let a = e.toFixed(1);
    return (a.endsWith(".0") ? a.slice(0, -2) : a) + o;
  };
  return n < 1e4
    ? t(i / 1e3, "k")
    : n < 1e6
      ? Math.round(i / 1e3) + "k"
      : t(i / 1e6, "M");
}
function Wr(i, n, { big = false, env = globalThis } = {}) {
  if (!n) return [];
  let o = n.of ?? i,
    a = env.matchMedia?.("(pointer:coarse)").matches,
    r = [
      {
        src: `/assets/maps/${o}_hd8.webp`,
        scale: n.scale * 2,
      },
    ];
  if (n.w * n.h <= (a ? (big ? 16e6 : 0) : 3e7)) {
    r.push({
      src: `/assets/maps/${o}_hd.webp`,
      scale: n.scale,
    });
  }
  return r;
}
var vv = 5e3;
var Zm = 8e3;
function wv({ side, chat, input, env = globalThis, delay = vv }) {
  let a = null,
    r = false,
    l = 0,
    d = () =>
      !!env.document?.documentElement?.dataset?.layout?.startsWith("phone"),
    s = () => {
      if (chat) {
        chat.scrollTop = chat.scrollHeight;
      }
    };
  function p(m) {
    m = m && (!side.classList.contains("collapsed") || d());
    if (r !== m) {
      if (!m) {
        l = Date.now();
      }
      r = m;
      side.classList.toggle("ghost", m);
      s();
      if (m && input && env.document?.activeElement === input) {
        input.blur();
      }
    }
  }
  function h() {
    if (a !== null) {
      env.clearTimeout(a);
    }
    a = env.setTimeout(() => {
      a = null;
      if (env.document?.activeElement !== input) {
        p(true);
      } else {
        h();
      }
    }, delay);
  }
  function g(m = false) {
    p(false);
    if (m && input) {
      input.focus();
    }
    h();
  }
  let u = false,
    c = (m) => {
      u = m;
      if (side.dataset) {
        side.dataset.woke = m ? "1" : "";
      }
    };
  side.addEventListener(
    "pointerdown",
    () => {
      c(d() && (r || Date.now() - l < 400));
      l = 0;
      if (u) {
        g(false);
      }
    },
    true,
  );
  side.addEventListener(
    "click",
    (m) => {
      if (u) {
        c(false);
        m.preventDefault();
        m.stopImmediatePropagation();
      }
    },
    true,
  );
  for (let m of ["pointerdown", "focusin", "keydown", "wheel"])
    side.addEventListener(m, () => g(false), {
      passive: true,
    });
  side.addEventListener("pointerenter", () => g(false));
  side.addEventListener("pointerleave", h);
  if (input) {
    input.addEventListener("blur", h);
  }
  h();
  return {
    wake: g,
    ghost: () => {
      if (a !== null) {
        env.clearTimeout(a);
      }
      a = null;
      p(true);
    },
    get isGhost() {
      return r;
    },
    toggle() {
      if (r) {
        g(true);
      } else {
        p(true);
      }
    },
  };
}
var kv = ["top", "tl", "tc", "tr", "bl", "bc", "br"];
var $v = {
  "#vitals": {
    desktop: "tl",
  },
  "#status-bar": {
    desktop: "tl",
  },
  "#dock": {
    desktop: "tc",
  },
  "#actions": {
    desktop: "tc",
  },
  "#minimap": {
    desktop: "tr",
  },
  "#ibdock": {
    desktop: "tr",
  },
  "#mobile-menu-toggle": {
    desktop: "tr",
  },
  "#mobile-shop": {
    desktop: "tr",
  },
  "#side": {
    desktop: "bl",
  },
  "#hotbar": {
    desktop: "bc",
  },
  "#expline": {
    desktop: "bc",
  },
  "#sysdock": {
    desktop: "br",
  },
  "#sysmore": {
    desktop: "br",
  },
  "#mwheel": {
    desktop: "br",
  },
  "#dash-btn": {
    desktop: "br",
  },
  "#mdock": {
    desktop: "br",
  },
  "#joy": {
    desktop: "root",
  },
};
var Tv = ["inv", "skills", "equip", "pk"];
export { Xm, kv, Tv, wv, yv, $v, Zm, Wr, hh, Jm };
