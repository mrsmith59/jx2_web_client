import { hasClearShot } from "/src/game/auto-combat.js";
var CombatStepPlanner = class {
  reset() {
    this.stepAt = -1 / 0;
    this.point = null;
    this.afterAttack = null;
  }
  constructor() {
    this.reset();
  }
  attacked(n, t) {
    this.afterAttack = `${n}:${t}`;
  }
  step(
    n,
    t,
    e,
    { now: stepAt, grid, range = 2, canAttack = false, skill = 0 },
  ) {
    let player = n.player,
      p = player.fx ?? player.x,
      h = player.fy ?? player.y,
      g = stepAt - this.stepAt;
    if (
      this.point &&
      (g < 350 ||
        (player.moving &&
          g < 1800 &&
          Math.hypot(p - this.point[0], h - this.point[1]) > 1))
    )
      return {
        wait: true,
      };
    this.point = null;
    if (!e.length || !grid?.route || g < 650) return null;
    let u = n.stats?.maxLife ? player.life / n.stats.maxLife : 1,
      c = range >= 6,
      [m] = e,
      f = this.afterAttack === `${player.map}:${t.idx}`,
      w = c
        ? m.d < Math.min(5, range * 0.6)
        : m.d <= 4 && (u <= 0.4 || (u <= 0.6 && e.length >= 2));
    if (player.moving && !f) return null;
    if (c) {
      if (t.d > range || (!f && (canAttack || m.d > Math.min(20, range))))
        return null;
    } else if (!w && (!f || t.d > range)) return null;
    let x = !c && !w,
      b = x ? t.x : p,
      v = x ? t.y : h,
      y = Math.atan2(h - (x ? t.y : m.y), p - (x ? t.x : m.x)),
      k = x ? Math.max(1, Math.min(range - 0.2, t.d + 0.5)) : c ? 4 : 3,
      C = x
        ? [1.05, 1.6, -1.05, -1.6]
        : w
          ? [0, 0.65, -0.65, 1.3, -1.3]
          : [1.55, 1.95, -1.55, -1.95],
      T = ($, M) => Math.min(...e.map((E) => Math.hypot($ - E.x, M - E.y)));
    for (let $ of C) {
      let M = Math.round(b + Math.cos(y + $) * k),
        E = Math.round(v + Math.sin(y + $) * k);
      if (
        Math.hypot(M - p, E - h) < 0.9 ||
        grid.blocked(M, E) ||
        T(M, E) < m.d + (w ? 0.75 : -1) ||
        ((c || x) &&
          (Math.hypot(M - t.x, E - t.y) > range ||
            !hasClearShot(grid, skill, M, E, t.x, t.y)))
      )
        continue;
      let S = grid.route(p, h, M, E, 300);
      if (!(!S?.length || S.length > 8))
        return (
          (this.stepAt = stepAt),
          (this.point = [M, E]),
          (this.afterAttack = null),
          {
            point: this.point,
          }
        );
    }
    return null;
  }
};
var c$ = Object.freeze(["pk", "sumon", "thuong", "dungeon", "quest", "swap"]);
var xs = [
  40, 33, 30006, 6, 127, 135, 204, 200, 137, 5, 126, 16, 133, 201, 205, 30007,
  232, 37, 15, 132, 231, 36, 30003, 30009, 30012, 30011, 30014, 39, 4, 125, 14,
  131, 30001, 13, 3, 12, 2, 1,
];
var K0 = [
  30011, 30014, 136, 30013, 30010, 30007, 137, 9, 128, 30002, 16, 133, 201, 205,
  30004, 30005, 14, 131, 11, 130, 202, 206, 10, 129, 15, 132, 40, 33, 38, 233,
  36, 231, 39, 8, 7, 13, 12,
];
var kp = new Set([41, 42, 43, 44, 45, 46, 47, 48, 49]);
var $p = new Set([
  1, 2, 3, 7, 8, 12, 13, 33, 36, 37, 38, 39, 40, 231, 232, 233, 30003, 30004,
]);
var G0 = [43, 49, 42, 48, 41, 47];
var Tp = [46, 49, 45, 48, 44, 47];
var Cp = (i) => Number(Array.isArray(i?.pk) ? i.pk[0] : i?.pk) > 0;
function Du(i) {
  let n = Cp(i.player),
    t = n ? [...G0, ...xs] : xs;
  for (let e of t) {
    if ((n ? $p : kp).has(e) || i.itemCd?.[`1,0,${e}`]?.[0] > i.time) continue;
    let o = i.inventory?.find(
      (a) =>
        !a.slot &&
        !a.equipped &&
        a.g === 1 &&
        a.d === 0 &&
        a.p === e &&
        (a.n ?? 1) > 0 &&
        !(a.expire > 0 && a.expire * 1e3 <= i.time),
    );
    if (o) return o;
  }
  return null;
}
export { CombatStepPlanner, Cp, G0, Tp, xs, K0, $p, kp, Du };
