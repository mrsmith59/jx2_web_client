import { runtime } from "/src/app/runtime-context.js";
import { Fa, Th } from "/src/ui/skill-tooltips.js";
import { bp, yp, W0 } from "/src/input/combat-input.js";
function Yy() {
  runtime.Ye = null;
  let player = runtime.currentState.player,
    n = (0, runtime.Br)(),
    t = runtime.currentState.skills?.find(
      (s) => s.id === runtime.currentState.basicSkill,
    ),
    e = Math.max(2, (+t?.range || 64) / 32 + 0.5),
    o =
      n === "manual" ||
      ((0, runtime.Xx)() && runtime.si.get("moving") === "stand"),
    a = Fa(
      runtime.currentState.npcs,
      {
        x: player.fx ?? player.x,
        y: player.fy ?? player.y,
      },
      20,
    ),
    r = (0, runtime.v0)(),
    l = r && a.find((s) => s.idx === r),
    d = l && (!o || l.d <= e + 0.3) ? l : null;
  if (!d && !l) {
    d = Th(a, {
      reach: o ? e : n === "auto" ? 20 : Math.max(8, e + 3),
      prio: runtime.si.get("prio"),
      kindOrder: runtime.si.get("kindOrder"),
      prefer: runtime.activeStage.selected,
    });
  }
  if (d) {
    runtime.activeStage.select(d.idx);
    (0, runtime.S0)(d.idx, {
      standStill: o,
    });
  } else {
    (0, runtime.Jn)(
      l
        ? "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh."
        : o
          ? "Không có quái trong tầm đánh — đến gần quái rồi đánh."
          : "Không có quái ở gần. Hãy đến gần hoặc chọn một quái.",
    );
  }
}
function n$() {
  if (!runtime.currentState || !runtime.activeStage) return;
  let player = runtime.currentState.player,
    n = {
      x: player.fx ?? player.x,
      y: player.fy ?? player.y,
    },
    t = bp(
      runtime.currentState.npcs.filter(
        (e) => e.mon && !e.mon.dead && (0, runtime.M0)(e) <= 25,
      ),
      runtime.activeStage.selected,
      n,
    );
  if (!t) {
    (0, runtime.Jn)("Không có mục tiêu ở gần.");
    return;
  }
  (0, runtime.Oc)(t.idx);
}
function e$() {
  if (!runtime.currentState || !runtime.activeStage) return;
  let player = runtime.currentState.player,
    n = player.fx ?? player.x,
    t = player.fy ?? player.y,
    e = (runtime.currentState.ground || [])
      .filter((o) => Math.hypot(o.x - n, o.y - t) <= 4)
      .sort(
        (o, a) => Math.hypot(o.x - n, o.y - t) - Math.hypot(a.x - n, a.y - t),
      )[0];
  if (e) {
    (0, runtime.sendCommand)("pickup", {
      item: e.id,
    });
    return;
  }
  (0, runtime.g3)();
}
function g3(i = null) {
  if (!runtime.currentState || !runtime.activeStage) return;
  let player = runtime.currentState.player,
    t = player.fx ?? player.x,
    e = player.fy ?? player.y;
  if ((runtime.currentState.dash?.readyAt || 0) > runtime.currentState.time) {
    (0, runtime.Jn)("Khinh công chưa hồi.");
    return;
  }
  if (player.mounted) {
    (0, runtime.Jn)("Không thể dùng khinh công khi cưỡi ngựa.");
    return;
  }
  let o = i || (0, runtime.Dx)(),
    a =
      yp(
        {
          x: t,
          y: e,
        },
        o,
      ) || W0(runtime.activeStage.player?.group?.rotation?.y || 0),
    r = o ? Math.max(1.5, Math.hypot(o[0] - t, o[1] - e)) : 1;
  runtime.Ye = null;
  (0, runtime.sendCommand)("dash", {
    x: a.x * r,
    y: a.y * r,
  });
}
export { Yy, n$, e$, g3 };
