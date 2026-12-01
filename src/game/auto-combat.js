/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var isReflectedTargetSkill = (i) => Number(i) === 737 || Number(i) === 760;
function reflectedTargetPoint(i, n, t) {
  if (!isReflectedTargetSkill(i) || !n || !t) return null;
  let e = Number(n.fx ?? n.x),
    o = Number(n.fy ?? n.y),
    a = Number(t.fx ?? t.x),
    r = Number(t.fy ?? t.y);
  return [e, o, a, r].every(Number.isFinite) ? [2 * e - a, 2 * o - r] : null;
}
function mountActionForRoute(i, n) {
  let t = [17, 18].includes(Number(i?.route));
  return !!i?.mounted === t || (t && n && !n.horse)
    ? null
    : t && i?.sit
      ? [
          "sit",
          {
            enabled: false,
          },
        ]
      : [
          "mount",
          {
            enabled: t,
          },
        ];
}
function hasClearShot(i, n, t, e, o, a) {
  let r = reflectedTargetPoint(
    n,
    {
      x: t,
      y: e,
    },
    {
      x: o,
      y: a,
    },
  );
  return r && i?.firstBlocked?.(t, e, ...r) != null
    ? false
    : (i?.targetVisible?.(t, e, o, a) ?? i?.firstBlocked?.(t, e, o, a) == null);
}
function findAttackPosition(i, n, t, e = 12, o = 0, a = [], r = 0) {
  if (!i?.route) return null;
  e = Number.isFinite(e) ? Math.max(1, e) : 12;
  let l = n.fx ?? n.x,
    d = n.fy ?? n.y,
    s = t.fx ?? t.x,
    p = t.fy ?? t.y,
    h = [...new Set([Math.max(1, Math.min(10, e * 0.75)), 2, 1])],
    g = [];
  for (let u of h)
    for (let c = 0; c < 16; c++) {
      let m = ((c + o * 3) * Math.PI) / 8,
        f = Math.round(s + Math.cos(m) * u),
        w = Math.round(p + Math.sin(m) * u);
      if (!(
        Math.hypot(f - l, w - d) < 1.5 ||
        Math.hypot(f - s, w - p) > e ||
        i.blocked(f, w) ||
        i.missileBlocked?.(f, w) ||
        a.some((x) => Math.hypot(x[0] - f, x[1] - w) < 2) ||
        !hasClearShot(i, r, f, w, s, p)
      )) {
        g.push({
          x: f,
          y: w,
          d: Math.hypot(f - l, w - d),
        });
      }
    }
  g.sort((u, c) => u.d - c.d);
  for (let { x, y } of g.slice(0, 8))
    if (i.route(l, d, x, y, 4e3)?.length) return [x, y];
  return null;
}
var AttackRecovery = class {
  reset() {
    this.id = null;
    this.tries = 0;
    this.attempts = 0;
    this.started = 0;
    this.waitUntil = 0;
    this.positions = [];
    this.movePoint = null;
    this.moveUntil = 0;
    this.obstructed = false;
    this.obstructionSkill = 0;
  }
  constructor() {
    this.reset();
  }
  attacked(started) {
    if (!this.attempts) {
      this.started = started;
    }
    this.attempts++;
    this.lastAttack = started;
  }
  noteObstruction(mapId, targetId, skillId) {
    if (this.id === `${mapId}:${targetId}`) {
      this.obstructed = true;
      this.obstructionSkill = skillId;
    }
  }
  step({
    map,
    target,
    hp,
    now,
    player,
    grid,
    range,
    checkLine = false,
    skill = 0,
  }) {
    let p = `${map}:${target.idx}`;
    if (p !== this.id || (hp < this.hp && !this.obstructed)) {
      this.reset();
      this.id = p;
    }
    this.hp = hp;
    if (!Number.isFinite(hp)) return {};
    if (
      now < this.waitUntil ||
      (this.movePoint &&
        player.moving &&
        now < this.moveUntil &&
        Math.hypot(
          (player.fx ?? player.x) - this.movePoint[0],
          (player.fy ?? player.y) - this.movePoint[1],
        ) > 1.5)
    )
      return {
        wait: true,
      };
    let h = player.fx ?? player.x,
      g = player.fy ?? player.y,
      u = target.fx ?? target.x,
      c = target.fy ?? target.y,
      m =
        this.obstructed ||
        (checkLine &&
          Math.hypot(h - u, g - c) <= range &&
          !hasClearShot(grid, skill, h, g, u, c));
    if (
      !m &&
      (this.attempts < 3 ||
        now - this.started < 6e3 ||
        now - this.lastAttack > 4e3)
    )
      return {};
    if (this.tries >= 3)
      return {
        stuck: true,
      };
    let f = findAttackPosition(
      grid,
      player,
      target,
      range,
      this.tries++,
      this.positions,
      this.obstructionSkill || skill,
    );
    return m && !f
      ? {
          stuck: true,
        }
      : ((this.obstructed = false),
        (this.obstructionSkill = 0),
        f && this.positions.push(f),
        (this.movePoint = f),
        (this.moveUntil = now + 1e4),
        (this.attempts = 0),
        (this.started = 0),
        (this.waitUntil = now + 3e3),
        {
          point: f,
          wait: true,
        });
  }
};
var AutoCombatController = class {
  constructor() {
    this.recovery = new AttackRecovery();
    this.reset();
  }
  reset() {
    this.key = null;
    this.hit = false;
    this.attackAt = -1 / 0;
    this.engagedAt = 0;
    this.hp = void 0;
    this.castAt = -1 / 0;
    this.mountAt = -1 / 0;
    this.move = null;
    this.resumeWeapon = false;
    this.recovery.reset();
  }
  moved() {
    this.resumeWeapon = this.hit;
  }
  step(
    n,
    t,
    {
      now: engagedAt = Date.now(),
      grid,
      range = 2,
      basicRange = 2,
      rightSkill = n?.mouseSkills?.right,
      rangedSkill = 0,
      ready = true,
      allowPlayer = false,
    } = {},
  ) {
    let h = n?.player;
    if (
      !h ||
      h.dead ||
      !t?.mon ||
      t.mon.dead ||
      (!allowPlayer && (t.player || t.template === "__player"))
    )
      return null;
    let g = `${h.map}:${t.idx}`;
    if (g !== this.key) {
      this.key = g;
      this.hit = false;
      this.resumeWeapon = false;
      this.move = null;
      this.engagedAt = engagedAt;
      this.hp = t.mon.hp;
      this.recovery.reset();
    }
    if (t.mon.hp < this.hp) {
      this.engagedAt = engagedAt;
    }
    this.hp = t.mon.hp;
    let u = mountActionForRoute(h, n.equipment);
    if (u)
      return engagedAt - this.mountAt < 2e3
        ? null
        : ((this.mountAt = engagedAt),
          {
            type: u[0],
            payload: u[1],
          });
    let c = this.recovery.step({
      map: h.map,
      target: t,
      hp: t.mon.hp,
      now: engagedAt,
      player: h,
      grid,
      range,
      checkLine: true,
      skill: rangedSkill || rightSkill,
    });
    if (c.stuck)
      return {
        stuck: true,
      };
    if (c.wait)
      return c.point
        ? {
            type: "travel",
            payload: {
              x: c.point[0],
              y: c.point[1],
            },
            force: true,
          }
        : null;
    let m = t.fx ?? t.x,
      f = t.fy ?? t.y,
      w = Math.hypot((h.fx ?? h.x) - m, (h.fy ?? h.y) - f);
    if (w > range) {
      if (h.blocked) return null;
      this.hit = false;
      if (engagedAt - this.engagedAt >= 25e3)
        return {
          stuck: true,
        };
      let x = {
        x: Math.round(m),
        y: Math.round(f),
      };
      return this.move?.x === x.x &&
        this.move?.y === x.y &&
        engagedAt - this.move.at < 6e3 &&
        (h.moving || engagedAt - this.move.at < 1200)
        ? null
        : ((this.move = {
            ...x,
            at: engagedAt,
          }),
          {
            type: "travel",
            payload: x,
          });
    }
    return rangedSkill && ready && engagedAt - this.castAt >= 700
      ? ((this.castAt = engagedAt),
        this.recovery.attacked(engagedAt),
        {
          type: "cast",
          payload: {
            skill: rangedSkill,
            target: t.idx,
          },
        })
      : rangedSkill && w > basicRange
        ? null
        : this.hit &&
            engagedAt - this.attackAt < 4e3 &&
            !rangedSkill &&
            rightSkill &&
            ready &&
            engagedAt - this.castAt >= 1500
          ? ((this.castAt = engagedAt),
            this.recovery.attacked(engagedAt),
            {
              type: "cast",
              payload: {
                skill: rightSkill,
                target: t.idx,
              },
            })
          : !this.hit ||
              engagedAt - this.attackAt >= (this.resumeWeapon ? 700 : 4e3)
            ? ((this.hit = true),
              (this.resumeWeapon = false),
              (this.attackAt = engagedAt),
              this.recovery.attacked(engagedAt),
              {
                type: "attack",
                payload: {
                  target: t.idx,
                },
              })
            : null;
  }
};
export {
  AutoCombatController,
  AttackRecovery,
  hasClearShot,
  reflectedTargetPoint,
  isReflectedTargetSkill,
  mountActionForRoute,
};
