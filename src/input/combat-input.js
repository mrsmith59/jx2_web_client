import { resolveMouseAction } from "/src/input/mouse-bindings.js";
function canAttackTarget(i, n, t) {
  return !i?.idx || !n || String(t?.type) === "8"
    ? false
    : i.mon
      ? !i.mon.dead && n.attack !== false
      : !!(i.player && !i.player.dead && n.attack === false && n.valid & 4);
}
function resolveCastAction({
  target,
  dead,
  known,
  barred,
  chasing,
  shift,
  holds,
  ready,
  free,
  far,
}) {
  return !target || dead || !known || barred
    ? "stop"
    : chasing
      ? shift
        ? "wait"
        : "stop"
      : holds || !ready || !free || far
        ? "wait"
        : "cast";
}
function installSecondaryPointer({
  element,
  env = globalThis,
  mac = false,
  fire,
  release,
  cancel,
}) {
  let r = null,
    l = false,
    d = (s) => {
      if (!(
        r === null ||
        (s.pointerId !== void 0 && s.pointerId !== r) ||
        (s.type === "pointerup" && s.button !== 2)
      )) {
        r = null;
        release();
        env.setTimeout(() => {
          if (r === null) {
            l = false;
          }
        }, 0);
      }
    };
  element.addEventListener(
    "pointerdown",
    (s) => {
      if (!(s.pointerType !== "mouse" || s.button !== 2)) {
        r = s.pointerId;
        l = true;
        fire(
          s,
          resolveMouseAction(s, {
            mac,
          }),
          true,
        );
      }
    },
    true,
  );
  env.addEventListener("pointerup", d, true);
  env.addEventListener(
    "pointercancel",
    (s) => {
      d(s);
      cancel();
    },
    true,
  );
  element.addEventListener(
    "pointermove",
    (s) => {
      if (s.pointerType === "mouse" && !(s.buttons & 2)) {
        d(s);
      }
    },
    true,
  );
  element.addEventListener("pointerleave", () => release(), true);
  env.addEventListener("blur", () => {
    r = null;
    l = false;
    cancel();
  });
  element.addEventListener("contextmenu", (s) => {
    if (mac && s.button === 0 && s.ctrlKey) {
      fire(
        s,
        resolveMouseAction(s, {
          mac: true,
        }),
        false,
      );
    }
  });
  return {
    suppressesRelease: () => l,
  };
}
var na = {
  normal: 0,
  attack: 1,
  talk: 2,
  pick: 3,
  buy: 5,
  sell: 6,
  repair: 7,
  look: 8,
  stall: 9,
  price: 10,
  split: 14,
  trade: 15,
  team: 16,
  friend: 17,
  viewEquip: 19,
  follow: 20,
  whisper: 21,
  body: 22,
  mate: 23,
  lock: 26,
  unlock: 27,
};
var _3 = [
  [0, 0],
  [4, 4],
  [0, 26],
  [11, 6],
  [5, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [11, 0],
  [5, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [4, 1],
  [0, 0],
  [0, 0],
  [0, 0],
  [7, 7],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
];
var ju = [
  "normal-arrow",
  "attack",
  "talk",
  "pick-up",
  "buff-target",
  "buy",
  "sell",
  "repair",
  "inspect-item",
  "inspect-stall",
  "stall-price",
  "identify",
  "player-emote",
  "controlled",
  "split-stack",
  "trade-request",
  "team-request",
  "friend-request",
  "pk-vendetta",
  "view-equipment",
  "follow",
  "whisper",
  "body-target",
  "teammate",
  "feed-co-mau",
  "can-khon-phu",
  "lock-item",
  "unlock-item",
];
var UI_HUD_REDRAW_CURSOR_BASE = "/assets/ui/hud-redraw/cursor/";
var D3;
var Hu = () =>
  (D3 ??= !!globalThis.CSS?.supports?.(
    "cursor",
    "-webkit-image-set(url(x.png) 1x, url(y.png) 2x) 0 0, auto",
  ));
var fl = (i) => {
  let [n, t] = _3[i],
    e = UI_HUD_REDRAW_CURSOR_BASE + ju[i];
  return `${Hu() ? `-webkit-image-set(url(${e}.webp) 1x, url(${e}@2x.webp) 2x) ${n} ${t}, ` : ""}url(${e}.webp) ${n} ${t}, url(/assets/ui/orig/cursor/${i}.png) ${n} ${t}, auto`;
};
function qu({
  npc = null,
  drop = false,
  right = 0,
  body = false,
  ctrl = false,
  selling = false,
  avatar = false,
} = {}) {
  if (drop) return na.pick;
  if (npc) {
    let l = npc.player || avatar,
      d = npc.mon ? npc.mon.dead : npc.player?.dead;
    if (!npc.mon && !l && !npc.wall && !npc.summon) return na.talk;
    if (d) {
      if (right & (l ? 16 : 32)) return na.body;
    } else {
      if (npc.mon && !npc.summon && !npc.wall) return na.attack;
      if (l && right & 4) return na.mate;
    }
    if (ctrl && npc.player?.stall && !selling) return na.stall;
  }
  return body ? na.body : na.normal;
}
function installGameCursors(i = globalThis.document, n = globalThis) {
  let t = n.matchMedia?.("(pointer:fine)"),
    e = Object.values(na)
      .concat(na.normal)
      .map((r) => `--jxc${r}:${fl(r)}`)
      .join(";"),
    o = i.createElement("style");
  o.id = "jx-cursors";
  o.textContent = `:root{${e}}
html.jxcur body{cursor:var(--jxc0)}
html.jxcur canvas.gl{cursor:var(--jxcur,var(--jxc0))!important}
html.jxcur #jxshop[data-tab="buy"] .jxp-cell{cursor:var(--jxc5)}
html.jxcur #jxshop[data-tab="sell"] .jxp-cell{cursor:var(--jxc6)}
html.jxcur #jxstallm [data-mp]{cursor:var(--jxc10)}
html.jxcur #jxstall [data-sp]{cursor:var(--jxc9)}
html.jxcur body.lock-picking #fbag .jx-slot.full{cursor:var(--jxc26)!important}
html.jxcur body.lock-picking.unlock-picking #fbag .jx-slot.full{cursor:var(--jxc27)!important}`;
  i.head.appendChild(o);
  let a = () => i.documentElement.classList.toggle("jxcur", !!t?.matches);
  a();
  t?.addEventListener?.("change", a);
  if (t?.matches && n.Image)
    for (let r of new Set(Object.values(na)))
      new n.Image().src = `${UI_HUD_REDRAW_CURSOR_BASE}${ju[r]}${(n.devicePixelRatio || 1) > 1 && Hu() ? "@2x" : ""}.webp`;
}
function bp(i, n, t) {
  let e = i
    .map((a) => ({
      n: a,
      d: Math.hypot((a.fx ?? a.x) - t.x, (a.fy ?? a.y) - t.y),
    }))
    .sort((a, r) => a.d - r.d)
    .map((a) => a.n);
  if (!e.length) return null;
  let o = e.findIndex((a) => a.idx === n);
  return e[(o + 1) % e.length];
}
function yp(i, n) {
  if (!n) return null;
  let t = n[0] - i.x,
    e = n[1] - i.y,
    o = Math.hypot(t, e);
  return o < 1e-6
    ? null
    : {
        x: t / o,
        y: e / o,
      };
}
function W0(i) {
  let n = -Math.sin(i),
    t = -2 * Math.cos(i),
    e = Math.hypot(n, t) || 1;
  return {
    x: n / e,
    y: t / e,
  };
}
var W3 =
  'button, input, select, textarea, a, label, [role="button"], [data-hud-widget]';
function Ru({
  root,
  hudRoot,
  getStage,
  getState,
  keymap,
  hudAction,
  shell,
  env = globalThis,
}) {
  let d = env.document,
    documentElement = d.documentElement;
  d.addEventListener(
    "pointerdown",
    (c) => {
      if (c.pointerType) {
        documentElement.dataset.pointer = c.pointerType;
      }
    },
    {
      capture: true,
      passive: true,
    },
  );
  if (hudRoot)
    for (let c of ["pointerdown", "mousedown", "touchstart"])
      hudRoot.addEventListener(c, (m) => {
        if (m.target.closest?.(W3)) {
          m.stopPropagation();
        }
      });
  let p = null,
    h = () => getStage()?.renderer?.domElement;
  root.addEventListener(
    "pointerdown",
    (c) => {
      if (
        c.button !== 0 ||
        c.shiftKey ||
        c.ctrlKey ||
        c.altKey ||
        !(c.target === root || c.target === h())
      ) {
        p = null;
        return;
      }
      p = {
        id: c.pointerId,
        x: c.clientX,
        y: c.clientY,
        t: env.performance.now(),
      };
    },
    true,
  );
  root.addEventListener(
    "pointerup",
    (c) => {
      let m = p;
      p = null;
      if (
        !m ||
        m.id !== c.pointerId ||
        env.performance.now() - m.t > 350 ||
        Math.hypot(c.clientX - m.x, c.clientY - m.y) > 8
      )
        return;
      let f = getStage();
      if (!(!f || f.pick?.(c, false, 44) || f.pickDrop?.(c, true))) {
        g(c.clientX, c.clientY);
      }
    },
    true,
  );
  function g(c, m) {
    let f = hudRoot || root,
      w = root.getBoundingClientRect(),
      x = parseFloat(env.getComputedStyle?.(f).zoom) || 1,
      b = d.createElement("span");
    b.className = "ground-ripple";
    b.style.left = `${(c - w.left) / x}px`;
    b.style.top = `${(m - w.top) / x}px`;
    f.appendChild(b);
    b.addEventListener("animationend", () => b.remove(), {
      once: true,
    });
    env.setTimeout(() => b.remove(), 900);
  }
  d.addEventListener("keydown", (c) => {
    if (
      c.key === "Enter" &&
      !c.target.closest?.("input, textarea, select, [contenteditable]") &&
      !c.ctrlKey &&
      !c.metaKey &&
      !c.altKey
    ) {
      if (
        ["#win", "#dialog", "#prompt", "#shop"].some((f) => {
          let w = d.querySelector(f);
          return w && !w.hidden;
        }) ||
        !getState()
      )
        return;
      c.preventDefault();
      shell?.chat.open(true);
    } else
      c.key === "Escape" &&
        c.target.id === "chat-text" &&
        (c.target.blur(), shell?.chat.ghost());
  });
  function u() {
    if (!keymap) return;
    for (let [m, f] of [
      ["run", "run"],
      ["sit", "sit"],
      ["mount", "mount"],
      ["target", "cycleTarget"],
      ["pk", "pkToggle"],
      ["talk", "talk"],
    ]) {
      let w = d.querySelector(`#actions [data-action="${m}"]`);
      if (w) {
        w.dataset.key = keymap.keyFor(f) || "";
      }
    }
    let c = d.getElementById("dash-btn");
    if (c) {
      c.dataset.key = keymap.keyFor("dashLoot") || "";
    }
    for (let m of d.querySelectorAll(
      "#sysdock [data-action], #sysmore [data-action]",
    )) {
      let f = keymap.keyFor(
        m.dataset.action === "addon" ? "auto" : m.dataset.action,
      );
      if (f && !m.querySelector("kbd")) {
        let w = d.createElement("kbd");
        w.textContent = f;
        m.appendChild(w);
      }
    }
  }
  shell?.onLayout(u);
  env.setTimeout(u, 0);
  return {
    ripple: g,
    badges: u,
    nextTarget: bp,
    dashDirection: yp,
    facingDirection: W0,
  };
}
export {
  resolveCastAction,
  canAttackTarget,
  W0,
  installGameCursors,
  Ru,
  bp,
  yp,
  fl,
  qu,
  installSecondaryPointer,
};
