import { runtime } from "/src/app/runtime-context.js";
import { Qp, He } from "/src/engine/combat-effects.js";
import { ax } from "/src/quests/pack-reader.js";
import { Dd, Fl, E1, H1, Th, Fa, j1 } from "/src/ui/skill-tooltips.js";
import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { queryElement } from "/src/app/text-helpers.js";
import { Sx } from "/src/automation/newbie-guide.js";
import { gr } from "/src/ui/npc-dialog.js";
function castSkill(i, n, t = null, e = {}) {
  let o = (y) => ({
      ...y,
      ...(e.addonPlayerAuto
        ? {
            addonPlayerAuto: true,
          }
        : {}),
      ...(e.addonAuto
        ? {
            addonAuto: e.addonAuto,
          }
        : {}),
    }),
    a = (y, k) =>
      (0, runtime.sendCommand)(y, o(k), void 0, {
        onRefusal: e.onRefusal,
      }),
    r = (y, k, C) => (0, runtime.P7)(y, o(k), C, e.onRefusal);
  if (runtime.bi && !e.keepSticky && +i !== runtime.bi.skill && !runtime.E0) {
    runtime.bi = null;
  }
  runtime.fi?.beforeCast(i);
  if (
    runtime.currentState?.player &&
    Qp(
      runtime.currentState.player,
      runtime.activeGame.skillTable.get(i)?.type,
      runtime.activeStage?.serverNow?.(),
    )
  )
    return;
  {
    let y = ax(runtime.currentState, i, runtime.activeGame.skillTable.get(i));
    if (y) {
      (0, runtime.Jn)(y);
      return;
    }
  }
  let l =
    !t &&
    runtime.activeGame.npcs.get(
      n ?? ((0, runtime.v0)() || runtime.activeStage?.selected),
    );
  if (Dd(i, l)) {
    r("cast", {
      skill: i,
      target: l.idx,
    });
    return;
  }
  let d = !t && (0, runtime.Dx)(),
    s = runtime.activeGame.skillTable.get(i),
    p = runtime.currentState?.skills?.find((y) => y.id === i);
  if (+i == 20) {
    (0, runtime.g3)(t || d);
    return;
  }
  if (
    !t &&
    !d &&
    (0, runtime.C0)() &&
    Fl(s) &&
    !(p?.attack !== false && (n ?? (0, runtime.v0)())) &&
    runtime.currentState?.player
  ) {
    let player = runtime.currentState.player,
      k = E1(
        [player.fx ?? player.x, player.fy ?? player.y],
        runtime.activeStage?.player?.group?.rotation?.y,
        Math.max(0.8, (0, runtime.tr)(i) - 0.05),
      );
    r("castAt", {
      skill: i,
      x: k[0],
      y: k[1],
    });
    return;
  }
  if (p?.attack === false && String(s?.type) !== "20") {
    if (p.valid === 16) {
      let player = runtime.currentState.player,
        $ = [player.fx ?? player.x, player.fy ?? player.y],
        M = (0, runtime.tr)(i),
        E = (P) =>
          P?.player?.dead &&
          Math.hypot((P.fx ?? P.x) - $[0], (P.fy ?? P.y) - $[1]) <= M,
        S =
          (n ?? runtime.activeStage?.selected) &&
          runtime.activeGame.npcs.get(n ?? runtime.activeStage?.selected);
      if (!E(S)) {
        S = [...runtime.activeGame.npcs.values()]
          .filter(E)
          .sort(
            (P, q) =>
              Math.hypot((P.fx ?? P.x) - $[0], (P.fy ?? P.y) - $[1]) -
              Math.hypot((q.fx ?? q.x) - $[0], (q.fy ?? q.y) - $[1]),
          )[0];
      }
      if (!S) {
        (0, runtime.Jn)(
          "Đại Bi Chú: cần một người chơi đã bị hạ gục trong tầm.",
        );
        return;
      }
      runtime.activeStage.select(S.idx);
      r("cast", {
        skill: i,
        target: S.idx,
      });
      return;
    }
    if (n === void 0) {
      n = runtime.activeStage?.selected || 0;
    }
    if (p.valid & 8192) {
      let T = n && runtime.activeGame.npcs.get(n),
        $ =
          (T?.summon &&
            (!(p.valid & 16384) ||
              T.summon.ownerName === runtime.currentState.player.name)) ||
          (p.valid & 48 && T?.mon?.dead && !T.player);
      r("cast", {
        skill: i,
        target: $ ? T.idx : 0,
      });
      return;
    }
    if (p.valid & 32) {
      let T = n && runtime.activeGame.npcs.get(n);
      r("cast", {
        skill: i,
        target: T?.mon?.dead ? T.idx : 0,
      });
      return;
    }
    let y = t || d;
    if (((s?.ref === 1 && +s.msl > 0) || Fl(s)) && y) {
      r("castAt", {
        skill: i,
        x: y[0],
        y: y[1],
      });
      return;
    }
    let k = n && runtime.activeGame.npcs.get(n),
      player = runtime.currentState.player;
    if (
      p.valid & 4 &&
      k?.player &&
      !k.player.dead &&
      Math.hypot(
        (k.fx ?? k.x) - (player.fx ?? player.x),
        (k.fy ?? k.y) - (player.fy ?? player.y),
      ) <= (0, runtime.tr)(i)
    ) {
      r("cast", {
        skill: i,
        target: k.idx,
      });
      return;
    }
    if (p.valid & 4 && runtime.si.get("ally") === "lowhp" && !e.aimed) {
      let T = H1(
        runtime.currentState.team?.team?.members?.filter(
          ($) => $.zid !== runtime.currentState.team.team.self,
        ),
        runtime.currentState.npcs,
        {
          x: player.fx ?? player.x,
          y: player.fy ?? player.y,
        },
        (0, runtime.tr)(i),
      );
      if (T) {
        r("cast", {
          skill: i,
          target: T.idx,
        });
        return;
      }
    }
    r("cast", {
      skill: i,
      target: 0,
    });
    return;
  }
  let h = String(s?.type) === "19";
  if (!t && d && (+s?.msl > 0 || String(s?.type) === "20" || h)) {
    let y = n && runtime.activeGame.npcs.get(n),
      k =
        (y?.mon && !y.mon.dead
          ? y
          : runtime.activeStage.pick?.(runtime.activeStage.mouse, true, 44)) ||
        runtime.activeStage.monsterNear?.(d[0], d[1], 1.5);
    if (k) {
      n = k.idx;
      runtime.activeStage.select(k.idx);
    } else {
      n = 0;
      t = d;
    }
  }
  if (n === void 0) {
    n =
      (0, runtime.v0)() ||
      ((0, runtime.Br)() === "auto" && runtime.activeStage?.selected) ||
      0;
  }
  let g = n && runtime.activeGame.npcs.get(n),
    u = g?.mon && !g.mon.dead;
  if (+i == 366 && !u) {
    r("cast", {
      skill: i,
      target: 0,
    });
    return;
  }
  let c = e.aimed || runtime.fi?.groundCast(i) ? "manual" : (0, runtime.Br)();
  if (!u && !t) {
    let y = runtime.activeGame.skillTable.get(i),
      k = runtime.currentState?.skills.find((T) => T.id === i),
      C = +(k?.range ?? y?.range) || 96;
    if (k?.attack || +y?.msl > 0 || String(y?.type) === "20") {
      let player = runtime.currentState.player,
        $ = {
          x: player.fx ?? player.x,
          y: player.fy ?? player.y,
        },
        M = String(y?.target) === "2" && C <= 160,
        E = Th(Fa(runtime.currentState.npcs, $), {
          reach: j1(c, Math.min(15, Math.max(2, C / 32 + 0.5)), {
            melee: M,
          }),
          prio: runtime.si.get("prio"),
          kindOrder: runtime.si.get("kindOrder"),
          prefer: runtime.activeStage?.selected || 0,
        });
      if (E) {
        n = E.idx;
        g = E.n;
        u = true;
        if (c !== "manual") {
          runtime.activeStage.select(E.idx);
        }
      }
    }
  }
  if (u && !e.keepSticky && runtime.fi?.repeats(i)) {
    runtime.bi = {
      skill: +i,
      target: n,
      addon: true,
    };
    runtime.Yc = performance.now();
  }
  let m = runtime.activeGame.skillTable.get(i);
  {
    let y = t || (u && g ? [g.fx ?? g.x, g.fy ?? g.y] : (0, runtime.Dx)());
    if (y && runtime.activeStage?.player?.group && runtime.activeStage.pos) {
      runtime.activeStage.face(
        runtime.activeStage.player.group,
        y[0] * MAP_CELL_SIZE - runtime.activeStage.pos.x,
        (y[1] * MAP_CELL_SIZE - runtime.activeStage.pos.y) / 2,
      );
    }
  }
  if (
    ((0, runtime.Br)() === "manual" ||
      ((0, runtime.Xx)() && runtime.si.get("moving") === "stand")) &&
    String(m?.type) !== "20"
  ) {
    let player = runtime.currentState.player,
      k = [player.fx ?? player.x, player.fy ?? player.y],
      C = Math.max(0.8, (0, runtime.tr)(i) - 0.3),
      T = u && g ? [g.fx ?? g.x, g.fy ?? g.y] : t,
      $ = u && T && Math.hypot(T[0] - k[0], T[1] - k[1]) <= C;
    if (!$ && !(+m?.msl > 0 || h)) {
      if (u) {
        (0, runtime.Jn)(
          (0, runtime.Br)() === "manual"
            ? "Mục tiêu ngoài tầm đánh (Mục tiêu: Thủ công) — đến gần rồi đánh."
            : "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh.",
        );
        runtime.f0?.flashRange?.(i);
        return;
      }
    } else if (!$) {
      if (!T) {
        let E = runtime.activeStage.player?.group?.rotation?.y || 0,
          S = -Math.sin(E),
          P = -2 * Math.cos(E),
          q = Math.hypot(S, P) || 1;
        T = [k[0] + (S / q) * C, k[1] + (P / q) * C];
      }
      let M = Math.hypot(T[0] - k[0], T[1] - k[1]);
      if (M > C) {
        T = [k[0] + ((T[0] - k[0]) / M) * C, k[1] + ((T[1] - k[1]) / M) * C];
      }
      r("castAt", {
        skill: i,
        x: T[0],
        y: T[1],
      });
      return;
    }
  }
  let w = +m?.msl > 0 || String(m?.type) === "20" || h;
  if (u || !w) {
    if (String(m?.type) === "20") {
      a("cast", {
        skill: i,
        target: u ? n : 0,
      });
    } else {
      r(
        "cast",
        {
          skill: i,
          target: u ? n : 0,
        },
        u ? n : 0,
      );
    }
    return;
  }
  let player = runtime.currentState.player,
    b = [player.fx ?? player.x, player.fy ?? player.y],
    v = t;
  if (!v) {
    let y = runtime.activeStage.player?.group?.rotation?.y || 0,
      k = -Math.sin(y),
      C = -2 * Math.cos(y),
      T = Math.hypot(k, C) || 1;
    v = [b[0] + (k / T) * 10, b[1] + (C / T) * 10];
  }
  if (String(m?.type) === "20") {
    a("castAt", {
      skill: i,
      x: v[0],
      y: v[1],
    });
  } else {
    r("castAt", {
      skill: i,
      x: v[0],
      y: v[1],
    });
  }
}
function Us(i) {
  (0, runtime.castSkill)(i);
}
function r3(i, n) {
  if (!i) return;
  let t = Math.max(0, +i.cast || 0),
    e = Math.max(t, +i.cd || 0);
  runtime.Aa.lock = Math.max(runtime.Aa.lock, n + t);
  let o = [i.id];
  for (let a of runtime.activeGame.skillDeps?.cdShare || [])
    a.includes(i.id) && o.push(...a);
  for (let a of o)
    runtime.Aa.until.set(a, Math.max(runtime.Aa.until.get(a) || 0, n + e));
}
function Vx(i, n) {
  let player = runtime.currentState.player,
    e = +runtime.activeGame.skillTable?.get(i.id)?.horse || 0;
  if (
    (e === 1 && player.mounted) ||
    (e === 2 && !player.mounted) ||
    (+i.mana || 0) > (player.mana ?? 1 / 0) ||
    ((+i.gasNeed || 0) > 0 && (player.gas || 0) < i.gasNeed) ||
    (i.gasLimit != null && (player.gas || 0) >= i.gasLimit)
  )
    return false;
  let formers = i.formers;
  if (formers?.length) {
    let [a, r] = runtime.currentState.lastCast || [];
    if (!(a > 0 && (a === i.id || formers.includes(a)) && n <= r)) return false;
  }
  return true;
}
function P7(i, n, t = 0, e) {
  let skill = n.skill,
    a = runtime.currentState?.skills?.find((u) => u.id === skill),
    r = t && runtime.activeGame.npcs.get(t),
    l = runtime.currentState
      ? runtime.currentState.time + (performance.now() - runtime.j0)
      : 0,
    d =
      runtime.Qs?.skill === skill &&
      !runtime.Qs.interval &&
      l >= runtime.Qs.at &&
      l - runtime.Qs.at < 1e3,
    s = !!(
      runtime.activeStage &&
      a &&
      !runtime.currentState.player.dead &&
      (d ||
        (0, runtime.s3)(skill) ||
        (a.readyAt || 0) <= l + Math.max(30, (0, runtime.H0)() - 20)) &&
      (0, runtime.Vx)(a, l)
    );
  if (s && r) {
    let player = runtime.currentState.player,
      c = runtime.activeGame.skillTable.get(skill),
      m = Math.min(15, Math.max(2, (+(a?.range ?? c?.range) || 96) / 32 + 0.5));
    s =
      Math.hypot(
        (r.fx ?? r.x) - (player.fx ?? player.x),
        (r.fy ?? r.y) - (player.fy ?? player.y),
      ) <=
      m - 0.5;
  }
  let p = runtime.activeStage?.castAcceptance?.(skill, void 0, {
    followSkip: a?.followSkip,
  });
  {
    let u = runtime.currentState?.player?.act;
    if (
      p == null &&
      a?.followSkip &&
      runtime.activeStage?.actLive?.(u) &&
      u.d === 7 &&
      +u.p?.skill == +skill
    ) {
      p = He.SKIP;
    }
  }
  if (p === He.END || p === He.SKIP) {
    let u =
      p === He.SKIP ? Math.max(0, (+a?.cast || 0) - (+a?.burstMs || 0)) : 0;
    if (p === He.SKIP) {
      runtime.activeStage.skipBurst();
    } else {
      runtime.activeStage.cutSwing(true);
    }
    s = false;
    runtime.Qs = {
      skill,
      at: l + u,
      interval: +a?.interval || 0,
    };
    let c =
      (p === He.SKIP && +runtime.activeGame.skillDeps?.dep?.[skill]?.follow) ||
      0;
    if (c) {
      runtime.activeStage.predictCast(
        c,
        n.target || t,
        runtime.currentState?.skills?.find((m) => m.id === c) || null,
      );
    }
  } else (p === He.WAIT || p === He.DROP) && (s = false);
  if (runtime.activeStage?.actHolds?.(runtime.currentState.player.act)) {
    s = false;
  }
  let h = s && runtime.activeStage.predictCast(skill, t, a),
    g = {
      lock: runtime.Aa.lock,
      until: new Map(runtime.Aa.until),
    };
  if (h) {
    (0, runtime.r3)(a, performance.now());
  }
  return (0, runtime.sendCommand)(i, n, void 0, {
    onRefusal: e,
  }).then((u) => {
    if (
      h &&
      (!u || u.ended || u.skipped || (u.queued && !u.soon) || u.dropped)
    ) {
      runtime.activeStage.cancelCast(skill);
      runtime.Aa.lock = g.lock;
      runtime.Aa.until = g.until;
    }
    if (p === He.SKIP && !u?.skipped) {
      runtime.activeStage.skippedUnconfirmed = null;
    }
    if (u?.ended || u?.skipped) {
      let c = u.skipped ? Math.max(0, (+a?.cast || 0) - (+a?.burstMs || 0)) : 0,
        m =
          u.skipped &&
          +runtime.activeStage.ownAction?.skill ==
            (+runtime.activeGame.skillDeps?.dep?.[skill]?.follow || -1);
      if (u.skipped) {
        if (
          !m &&
          !(performance.now() - (runtime.activeStage.skipAt || 0) < 1500)
        ) {
          runtime.activeStage.skipBurst();
        }
      } else {
        runtime.activeStage.cutSwing(true);
      }
      runtime.Qs = {
        skill,
        at: l + c,
        interval: +a?.interval || 0,
      };
    }
    return u;
  });
}
function R7() {
  let i = runtime.currentState?.dialog?.id;
  runtime.Ye = null;
  runtime.rr.stop();
  queryElement("#dialog").hidden = true;
  (0, runtime.Ri)();
  if (i) {
    (0, runtime.sendCommand)("dismissDialog", {
      dialog: i,
    });
  }
}
function l3() {
  let i = runtime.currentState.npcs.filter((t) => !t.mon && t.talkable),
    n =
      i.find((t) => t.idx === runtime.activeStage.selected) ||
      i.sort(
        (t, e) =>
          Math.hypot(
            t.x - runtime.currentState.player.x,
            t.y - runtime.currentState.player.y,
          ) -
          Math.hypot(
            e.x - runtime.currentState.player.x,
            e.y - runtime.currentState.player.y,
          ),
      )[0];
  if (n) {
    (0, runtime.Qc)(n.idx);
  } else {
    (0, runtime.Jn)("Không có NPC để nói chuyện ở gần.");
  }
}
function C0() {
  return (0, runtime.Br)() === "manual";
}
function F7() {
  let i = ["semi", "auto", "manual"],
    n = i[(i.indexOf((0, runtime.Br)()) + 1) % i.length];
  runtime.si.set("mode", n);
  (0, runtime.Jn)(
    {
      auto: "Mục tiêu: Tự động — tự chọn quái gần nhất và đuổi theo",
      semi: "Mục tiêu: Bán tự động — chỉ tự chọn quanh tầm chiêu, không kéo về mục tiêu cũ",
      manual: "Mục tiêu: Thủ công — tự chọn mục tiêu, nhân vật đứng yên đánh",
    }[n],
  );
  if (runtime.currentState) {
    (0, runtime.vo)(runtime.currentState);
  }
}
function Oc(i) {
  runtime.So = i || 0;
  if (runtime.activeStage) {
    runtime.activeStage.select(runtime.So);
  }
  runtime.f0?.lock?.(runtime.So);
  runtime.Qx?.update?.();
}
function v0() {
  let i = runtime.So && runtime.activeGame.npcs.get(runtime.So);
  return !i || i.mon?.dead || i.player?.dead
    ? ((runtime.So = 0), 0)
    : runtime.So;
}
function S0(i, { standStill = (0, runtime.C0)(), chase = false } = {}) {
  let e = runtime.activeGame.npcs.get(i);
  if (chase) {
    standStill = false;
  }
  if (
    standStill &&
    e &&
    (0, runtime.M0)(e) > (0, runtime.tr)(runtime.currentState.basicSkill) + 0.3
  ) {
    (0, runtime.Jn)(
      (0, runtime.C0)()
        ? "Mục tiêu ngoài tầm đánh (Mục tiêu: Thủ công) — đến gần rồi đánh."
        : "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh.",
    );
    return;
  }
  runtime.er = !chase && (standStill || !runtime.si.get("follow")) ? i : 0;
  return (0, runtime.sendCommand)("attack", {
    target: i,
  });
}
function z7(i) {
  if (!Sx[i?.id]) {
    (0, runtime.Jn)("Không tìm thấy thư.");
    return;
  }
  if (!runtime.Ja) {
    runtime.Ja = runtime.$e.frame("jxlargemsg", "Thư");
    runtime.Ja.querySelector(".jxp-x").onclick = () => {
      runtime.Ja.hidden = true;
    };
    runtime.Ja.querySelector(".jxp-body").addEventListener("click", (n) => {
      let t = n.target.closest("[data-lm]");
      if (t) {
        (0, runtime.Xy)(Number(t.dataset.lm));
      }
    });
  }
  if (i.title) {
    runtime.Ja.querySelector(".jxp-head b").textContent = i.title;
  }
  (0, runtime.Xy)(i.id);
  runtime.Ja.hidden = false;
}
function Xy(i) {
  let n = Sx[i];
  if (!n) return;
  runtime.O7 = i;
  let [t, e, o] = n;
  runtime.Ja.querySelector(".jxp-body").innerHTML =
    `<div class="lm-text">${gr(o.replace(/<enter\s*\/>/gi, "<enter>"))}</div><div class="lm-nav"><button type="button" data-lm="${t}" ${t ? "" : "disabled"}>Trước</button><button type="button" data-lm="${e}" ${e ? "" : "disabled"}>Sau</button></div>`;
  runtime.Ja.querySelector(".lm-text").scrollTop = 0;
}
function A0() {
  if (runtime.zc) {
    clearInterval(runtime.zc);
    runtime.zc = 0;
    runtime.Fx = 0;
  }
}
function K7(i, n) {
  (0, runtime.A0)();
  runtime.Fx = i;
  (0, runtime.Jn)(`Đang đi theo ${n}. Tự di chuyển để dừng.`);
  runtime.zc = setInterval(() => {
    let t = (runtime.currentState.players || []).find(
        (r) => r.id === runtime.Fx,
      ),
      player = runtime.currentState.player;
    if (!t || t.map !== player.map || player.dead) {
      (0, runtime.A0)();
      (0, runtime.Jn)("Đã dừng đi theo.");
      return;
    }
    let o = Math.floor(t.fx ?? t.x),
      a = Math.floor(t.fy ?? t.y);
    if (
      Math.hypot(o - (player.fx ?? player.x), a - (player.fy ?? player.y)) > 2.5
    ) {
      runtime.activeStage.predictMove(o, a);
      (0, runtime.sendCommand)(
        "move",
        {
          x: o,
          y: a,
        },
        void 0,
        {
          quiet: true,
        },
      ).then((r) => {
        if (!r) {
          runtime.activeStage.cancelPrediction();
        }
      });
    }
  }, 600);
}
export {
  castSkill,
  Us,
  r3,
  Vx,
  P7,
  R7,
  l3,
  C0,
  F7,
  Oc,
  v0,
  S0,
  z7,
  Xy,
  A0,
  K7,
};
