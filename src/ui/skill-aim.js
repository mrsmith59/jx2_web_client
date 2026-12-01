import {
  Wd,
  sw,
  Id,
  W1,
  rw,
  Ze,
  Qv,
  R1,
  _1,
  Yv,
  nw,
  lw,
  Jv,
  D1,
  ow,
  aw,
  ew,
  P1,
  Ch,
  q1,
} from "/src/ui/skill-tooltips.js";
function createSkillAim({
  wheel,
  root,
  getStage,
  getGame,
  getState,
  onCast,
  onAttack,
  onDash,
  onQuick = null,
  getControls = () => ({}),
  createDecals = null,
  pressOf = () => "tap",
  stickVector = () => null,
  text = (m) => String(m),
  env = globalThis,
}) {
  let m = env.document,
    f = m.createElement("canvas");
  f.className = "skill-aim";
  f.hidden = true;
  root.appendChild(f);
  let w = m.createElement("div");
  w.id = "skill-cancel";
  w.setAttribute("aria-hidden", "true");
  w.innerHTML = "<span>✕</span><small>Huỷ</small>";
  w.hidden = true;
  root.appendChild(w);
  let x = null,
    b = 0,
    v = 0,
    y = 0,
    k = null,
    C = false,
    T = (at) => getControls()?.[at];
  function $() {
    if (k || C) return k;
    let at = getStage();
    if (!at?.scene) return null;
    if (!createDecals) return ((C = true), null);
    try {
      k = createDecals({
        scene: at.scene,
      });
    } catch (error) {
      C = true;
      console.warn("aim decals", error);
    }
    return k;
  }
  let M = m.createElement("div");
  M.id = "target-lock";
  M.hidden = true;
  M.innerHTML =
    '<button type="button" class="tl-cycle" aria-label="Đổi mục tiêu">⟳</button><div class="tl-list"></div>';
  root.appendChild(M);
  for (let at of ["pointerdown", "pointerup", "pointermove", "pointercancel"])
    M.addEventListener(at, (tt) => tt.stopPropagation());
  let E = (at) => {
    v = at;
    getStage()?.select?.(at);
    P();
  };
  M.addEventListener("click", (at) => {
    let tt = at.target.closest("[data-lock]");
    if (tt) {
      let Y = Number(tt.dataset.lock);
      E(v === Y ? 0 : Y);
      return;
    }
    if (at.target.closest(".tl-cycle")) {
      let Y = S();
      if (!Y.length) return;
      let L = Y.findIndex((K) => K.idx === v);
      E(Y[(L + 1) % Y.length].idx);
    }
  });
  let S = () => {
    let at = lt();
    return X()
      .map((tt) => ({
        ...tt,
        d: Math.hypot(tt.x - at.x, tt.y - at.y),
      }))
      .filter((tt) => tt.d <= 25)
      .sort((tt, Y) => tt.d - Y.d)
      .slice(0, 4);
  };
  function P() {
    let at = getState();
    if (!at) return;
    let tt = S();
    if (v && !tt.some((L) => L.idx === v)) {
      v = 0;
    }
    M.hidden = true;
    let Y = tt
      .map((L) => {
        let K = at.npcs.find((kt) => kt.idx === L.idx);
        return `<button type="button" class="tl-chip${L.idx === v ? " on" : ""}" data-lock="${L.idx}"><b>${q(text(K?.name || ""))}</b><small>Lv.${K?.mon?.lvl ?? "?"}</small><i style="width:${Math.round((100 * L.hp) / Math.max(1, L.max))}%"></i></button>`;
      })
      .join("");
    if (M.dataset.html !== Y) {
      M.dataset.html = Y;
      M.querySelector(".tl-list").innerHTML = Y;
    }
  }
  let q = (at) =>
      String(at).replace(
        /[&<>"]/g,
        (tt) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
          })[tt],
      ),
    N = m.createElement("button");
  N.type = "button";
  N.id = "dash-btn";
  N.setAttribute(
    "aria-label",
    "Khinh công: kéo để chọn hướng và khoảng cách, chạm để bay theo hướng cần",
  );
  N.innerHTML =
    '<span class="dash-thumb"><img src="/assets/skill/20.webp" alt="" draggable="false"></span><b class="cdsweep"></b><em></em>';
  root.appendChild(N);
  let D = null;
  N.addEventListener("pointerdown", (at) => {
    if (D || at.button > 0) return;
    at.preventDefault();
    at.stopPropagation();
    let tt = N.getBoundingClientRect();
    D = {
      id: at.pointerId,
      cx: tt.left + tt.width / 2,
      cy: tt.top + tt.height / 2,
      x: at.clientX,
      y: at.clientY,
    };
    try {
      N.setPointerCapture(at.pointerId);
    } catch {}
  });
  N.addEventListener("pointermove", (at) => {
    if (D?.id !== at.pointerId) return;
    D.x = at.clientX;
    D.y = at.clientY;
    let tt = Math.max(-28, Math.min(28, at.clientX - D.cx)),
      Y = Math.max(-28, Math.min(28, at.clientY - D.cy));
    N.firstChild.style.transform = `translate(${tt}px, ${Y}px)`;
    if (Math.hypot(at.clientX - D.cx, at.clientY - D.cy) >= Wd && !b) {
      J();
    }
  });
  function V(at) {
    let tt = at.x - at.cx,
      Y = at.y - at.cy;
    return Math.hypot(tt, Y) >= Wd
      ? sw(Id(tt, Y), Math.hypot(tt, Y), T("jump") || "distance")
      : null;
  }
  let ft = (at) => {
    if (D?.id !== at.pointerId) return;
    let tt = D;
    D = null;
    N.firstChild.style.transform = "";
    F();
    if (at.type === "pointercancel") return;
    at.preventDefault();
    at.stopPropagation();
    let Y = getState();
    if (!Y || (Y.dash?.readyAt || 0) > Y.time || Y.player?.mounted) return;
    let L = V(tt);
    if (!L) {
      let K = getStage()?.player?.group?.rotation?.y || 0,
        kt = T("jumpTap") || "stick";
      L = kt === "back" ? W1(K) : (kt === "stick" && stickVector()) || rw(K);
    }
    if (L) {
      onDash?.(L);
    }
  };
  for (let at of ["pointerup", "pointercancel"]) N.addEventListener(at, ft);
  let Q = 0;
  env.setInterval(() => {
    let at = getState();
    if (!at) return;
    let tt = Math.max(0, (at.dash?.readyAt || 0) - at.time);
    N.classList.toggle("cd", tt > 0);
    N.lastChild.textContent = tt ? (tt / 1e3).toFixed(1) : "";
    N.classList.toggle("horse", !!at.player?.mounted);
    w.classList.toggle("at-cluster", T("cancelAt") !== "top");
    Q = tt > 0 ? Math.max(Q, tt) : 0;
    N.style.setProperty("--cd", Q ? (tt / Q).toFixed(3) : "0");
  }, 200);
  let X = () =>
      (getState()?.npcs || [])
        .filter((at) => at.mon && !at.mon.dead)
        .map((at) => ({
          idx: at.idx,
          x: at.fx ?? at.x,
          y: at.fy ?? at.y,
          hp: at.mon.hp,
          max: at.mon.max,
        })),
    lt = () => {
      let at = getStage(),
        tt = at?.pos;
      if (tt && (tt.x || tt.y))
        return {
          x: tt.x / Ze - 0.5,
          y: tt.y / Ze - 0.5,
        };
      let player = getState().player;
      return {
        x: player.fx ?? player.x,
        y: player.fy ?? player.y,
      };
    },
    jt = (at, tt) => {
      let Y = w.getBoundingClientRect();
      return (
        at >= Y.left - 8 &&
        at <= Y.right + 8 &&
        tt >= Y.top - 8 &&
        tt <= Y.bottom + 8
      );
    };
  function _t(at) {
    if (at.classList.contains("mw-atk"))
      return {
        skill: Number(at.dataset.skill) || getState()?.basicSkill || 0,
        basic: true,
      };
    let tt = at.dataset.slotKey || "";
    return tt.startsWith("s")
      ? {
          skill: Number(tt.slice(1)),
          basic: false,
        }
      : null;
  }
  function st(at, tt, Y) {
    let L = getGame(),
      K = getStage(),
      kt = L.skillTable?.get(Y.skill),
      Bt = L.combat?.skillInfo?.(Y.skill),
      Nt = K?.missileRules?.get?.(Y.skill),
      ht = Y.basic ? "target" : Qv(kt, Bt, K?.fxOf?.(Y.skill), Nt),
      Kt = tt.getBoundingClientRect();
    x = {
      id: at.pointerId,
      button: tt,
      skill: Y.skill,
      basic: Y.basic,
      kind: ht,
      reach: R1(Bt),
      charge: String(kt?.type) === "20",
      t0: env.performance.now(),
      chargeMode: T("charge") || "point",
      halfA: _1(Nt),
      halfW: Yv(Nt),
      area: nw(K?.fxOf?.(Y.skill)),
      dist: 0,
      drag: 0,
      left: false,
      cx: Kt.left + Kt.width / 2,
      cy: Kt.top + Kt.height / 2,
      x: at.clientX,
      y: at.clientY,
      aiming: false,
      dir: null,
      target: null,
      cancel: false,
    };
  }
  let ot = (at) =>
      at.button.dispatchEvent(
        new env.PointerEvent("pointercancel", {
          pointerId: at.id,
          bubbles: true,
        }),
      ),
    xt = (at) => env.setTimeout(() => ot(at), 0);
  function I(at = false) {
    x.aiming = true;
    (at ? xt : ot)(x);
    try {
      wheel.setPointerCapture(x.id);
    } catch {}
    wheel.classList.add("aiming");
    w.hidden = T("cancel") === "centre";
    if (!$()) {
      f.hidden = false;
    }
    if (!b) {
      J();
    }
  }
  function A(at) {
    x.x = at.clientX;
    x.y = at.clientY;
    let tt = x.x - x.cx,
      Y = x.y - x.cy,
      L = Math.hypot(tt, Y);
    if (L >= Wd) {
      x.left = true;
    }
    if (!x.aiming && L >= Wd) {
      I();
    }
    if (!x.aiming) return;
    x.drag = L;
    x.cancel = lw(T("cancel") || "both", {
      inSpot: !w.hidden && jt(x.x, x.y),
      fromButton: L,
      left: x.left,
    });
    w.classList.toggle("hot", x.cancel);
    x.dir = Id(tt, Y) || x.dir;
    if (x.kind === "target" && x.dir) {
      x.target = Jv(X(), lt(), x.dir, x.reach);
    }
    if (x.kind === "place" || (x.charge && x.chargeMode === "point")) {
      x.dist = D1(L, x.reach);
    }
    let K = getStage();
    if (
      K &&
      T("aimCam") !== false &&
      ["shot", "fan", "place"].includes(x.kind) &&
      x.reach >= ow &&
      x.dir &&
      !x.cancel
    ) {
      K.aimOffset = aw(
        x.dir,
        K.vw || root.clientWidth,
        K.vh || root.clientHeight,
        K.cam?.zoom || 1,
      );
    } else {
      if (K) {
        K.aimOffset = null;
      }
    }
  }
  function B(at) {
    return at.charge
      ? at.chargeMode === "point"
        ? at.dist || at.reach
        : at.reach * ew(env.performance.now() - at.t0)
      : at.reach;
  }
  function j(at) {
    let tt = x;
    x = null;
    F();
    if (tt.instant) return true;
    if (!tt.aiming)
      return tt.mode === "release" ? (onQuick?.(tt.button), true) : false;
    if (tt.cancel) return true;
    if (!tt.dir) return (onQuick?.(tt.button), true);
    let Y = lt(),
      L = v ? X().find((K) => K.idx === v) : null;
    if (tt.basic) {
      let K = tt.target || L || P1(X(), Y, Math.max(tt.reach, 20));
      if (K) {
        onAttack(K.idx);
      }
      return true;
    }
    if ((tt.kind === "shot" || tt.kind === "fan") && tt.dir) {
      let K = B(tt);
      onCast(tt.skill, 0, [Y.x + tt.dir.x * K, Y.y + tt.dir.y * K], {
        aimed: true,
      });
      return true;
    }
    if (tt.kind === "place" && tt.dir)
      return (
        onCast(
          tt.skill,
          0,
          [Y.x + tt.dir.x * tt.dist, Y.y + tt.dir.y * tt.dist],
          {
            aimed: true,
          },
        ),
        true
      );
    if (tt.kind === "target") {
      let K = tt.target || L || P1(X(), Y, tt.reach);
      onCast(tt.skill, K ? K.idx : 0, null, {
        aimed: true,
      });
      return true;
    }
    onCast(tt.skill, 0, null);
    return true;
  }
  function F() {
    if (b) {
      env.cancelAnimationFrame(b);
    }
    b = 0;
    let at = getStage();
    if (at) {
      at.aimOffset = null;
    }
    wheel.classList.remove("aiming");
    f.hidden = true;
    w.hidden = true;
    w.classList.remove("hot");
    k?.hideAll();
    if (y > env.performance.now() || x?.ring) {
      J();
    }
  }
  function J() {
    b = 0;
    O();
    if (x?.aiming || x?.ring || D || y > env.performance.now()) {
      b = env.requestAnimationFrame(J);
    } else {
      k?.hideAll();
    }
  }
  function _(at) {
    let tt = getGame()?.combat?.skillInfo?.(at);
    y = env.performance.now() + 700;
    et = R1(tt);
    if (!b) {
      J();
    }
  }
  let et = 3;
  function O() {
    let at = getStage();
    if (!at?.cam) return;
    let tt = $(),
      Y = env.performance.now();
    if (!tt) return ct();
    tt.hideAll();
    tt.tick(Y);
    let L = lt(),
      K = [L.x * Ze + Ze / 2, L.y * Ze + Ze / 2];
    if (y > Y && !x?.aiming) {
      tt.ring("flash", K[0], K[1], et * Ze, {
        color: "red",
        glow: 18,
        strength: Math.min(1, (y - Y) / 300),
      });
    }
    if (D) {
      let Nt = V(D);
      tt.ring("range", K[0], K[1], Ch * Ze, {
        glow: 18,
      });
      if (Nt) {
        let ht = Math.hypot(Nt.x, Nt.y) > 1.01 ? Math.hypot(Nt.x, Nt.y) : Ch,
          Kt = {
            x: Nt.x / Math.hypot(Nt.x, Nt.y),
            y: Nt.y / Math.hypot(Nt.x, Nt.y),
          };
        tt.band("guide", K[0], K[1], Kt, ht * Ze, {
          halfW: 3,
          head: 0,
          strength: 0.6,
        });
        tt.ring(
          "area",
          K[0] + Kt.x * ht * Ze,
          K[1] + Kt.y * ht * Ze,
          1.4 * Ze,
          {
            fill: 0.18,
            glow: 10,
          },
        );
      }
      return;
    }
    if (!x) return;
    let kt = x.cancel ? "red" : "gold";
    if (x.ring && !x.aiming) {
      if (x.kind !== "self") {
        tt.ring("range", K[0], K[1], x.reach * Ze, {
          glow: 20,
          strength: 0.8,
        });
      }
      return;
    }
    if (!x.aiming) return;
    if (x.kind === "aoe") {
      tt.ring("area", K[0], K[1], Math.min(x.reach, 3) * Ze, {
        color: kt,
        fill: 0.16,
        glow: 16,
      });
      return;
    }
    tt.ring("range", K[0], K[1], x.reach * Ze, {
      color: kt,
      glow: 20,
    });
    if (x.kind === "self" || !x.dir || T("aimLine") === false) return;
    if (x.kind === "place") {
      let Nt = [K[0] + x.dir.x * x.dist * Ze, K[1] + x.dir.y * x.dist * Ze];
      tt.band("guide", K[0], K[1], x.dir, x.dist * Ze, {
        color: kt,
        halfW: 2.5,
        head: 0,
        strength: 0.6,
      });
      tt.ring("area", Nt[0], Nt[1], x.area * Ze, {
        color: kt,
        fill: 0.18,
        glow: 14,
      });
      return;
    }
    if (x.kind === "shot") {
      tt.band("band", K[0], K[1], x.dir, B(x) * Ze, {
        color: kt,
        halfW: x.halfW,
      });
      return;
    }
    if (x.kind === "fan") {
      tt.fan("fan", K[0], K[1], x.dir, x.reach * Ze, x.halfA, {
        color: kt,
      });
      return;
    }
    let Bt = x.target && at.npcs?.get(x.target.idx);
    tt.band("guide", K[0], K[1], x.dir, Math.min(x.reach, 6) * Ze, {
      color: kt,
      halfW: 3,
      head: 0,
      strength: 0.7,
    });
    if (Bt?.sx !== void 0) {
      tt.lock("lock", Bt.sx, Bt.sy * 2, 22, {
        color: kt,
      });
    }
  }
  function ct() {
    let at = getStage();
    if (!x?.aiming || !at?.cam) return;
    let tt = env.devicePixelRatio || 1,
      clientWidth = root.clientWidth,
      clientHeight = root.clientHeight;
    if (
      f.width !== Math.round(clientWidth * tt) ||
      f.height !== Math.round(clientHeight * tt)
    ) {
      f.width = Math.round(clientWidth * tt);
      f.height = Math.round(clientHeight * tt);
      f.style.width = clientWidth + "px";
      f.style.height = clientHeight + "px";
    }
    let K = f.getContext("2d");
    K.setTransform(tt, 0, 0, tt, 0, 0);
    K.clearRect(0, 0, clientWidth, clientHeight);
    let kt = at.cam,
      Bt = at.vw || clientWidth,
      Nt = at.vh || clientHeight,
      zoom = kt.zoom,
      Kt = lt(),
      [$t, Ct] = q1(Kt.x, Kt.y, kt, Bt, Nt);
    K.lineWidth = 2;
    K.strokeStyle = x.cancel ? "#ff5a4a" : "#ffd060";
    let Ot = x.reach * Ze * zoom;
    K.setLineDash([6, 6]);
    K.beginPath();
    K.ellipse($t, Ct, Math.max(1, Ot), Math.max(1, Ot / 2), 0, 0, Math.PI * 2);
    K.stroke();
    K.setLineDash([]);
    if (!x.dir) return;
    let Z =
        x.kind === "place"
          ? x.dist
          : x.kind === "target"
            ? Math.min(x.reach, 6)
            : B(x),
      [nt, R] = q1(Kt.x + x.dir.x * Z, Kt.y + x.dir.y * Z, kt, Bt, Nt);
    K.lineWidth = 3;
    K.beginPath();
    K.moveTo($t, Ct);
    K.lineTo(nt, R);
    K.stroke();
  }
  let yt = (at) => at.isTrusted !== false;
  wheel.addEventListener(
    "pointerdown",
    (at) => {
      if (!yt(at) || x || at.button > 0) return;
      let tt = at.target.closest?.("button.mw-s, button.mw-atk");
      if (!tt || tt.disabled || wheel.classList.contains("picking")) return;
      let Y = _t(tt);
      if (!Y?.skill) return;
      st(at, tt, Y);
      let L = (x.mode = pressOf(tt) || "tap");
      if ((x.kind === "self" && !Y.basic) || L === "instant") {
        x.instant = true;
        xt(x);
        onQuick?.(tt);
        return;
      }
      if (L === "release") {
        I(true);
        return;
      }
      if (T("ring") !== false && x.kind !== "self") {
        x.ring = true;
        if (!b) {
          J();
        }
      }
    },
    true,
  );
  env.addEventListener(
    "pointermove",
    (at) => {
      if (x && !x.instant && at.pointerId === x.id && yt(at)) {
        A(at);
      }
    },
    true,
  );
  env.addEventListener(
    "pointerup",
    (at) => {
      if (!(!x || at.pointerId !== x.id || !yt(at))) {
        if (j(at)) {
          at.preventDefault();
          at.stopImmediatePropagation();
        }
      }
    },
    true,
  );
  env.addEventListener(
    "pointercancel",
    (at) => {
      if (x && at.pointerId === x.id && yt(at)) {
        x = null;
        F();
      }
    },
    true,
  );
  for (let at of ["blur", "pagehide"])
    env.addEventListener(at, () => {
      x = null;
      F();
    });
  return {
    get aiming() {
      return !!x?.aiming;
    },
    get locked() {
      return v;
    },
    lock: E,
    flashRange: _,
    stop() {
      x = null;
      F();
    },
  };
}
var dw = new Set([
  2, 3, 4, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23, 25, 26, 27, 29, 30, 31,
  32,
]);
function cw(i) {
  let t = `/assets/ui/hud-redraw/party-routes/route-${dw.has(Number(i)) ? Number(i) : 0}`;
  return `image-set(url("${t}.webp") 1x, url("${t}@2x.webp") 2x, url("${t}@3x.webp") 3x)`;
}
export { cw, createSkillAim };
