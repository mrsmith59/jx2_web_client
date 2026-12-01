import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { Cd } from "/src/engine/combat-effects.js";
export function createHitEffectsMethods(StageClass, basePrototype) {
  const methods = {
    noteFlight(n, t, e, o, a, r) {
      let d = performance.now();
      if (!n.flyAt || d - n.flyAt > 400) {
        n.flyAt = d;
        n.from = [e, o];
        n.flyMs = r.ms || 320;
        n.toDist = Math.hypot(r.to.sx - e, (r.to.sy - o) * 2);
        n.speedPx = r.speed || 0;
        n.frame = r.frame || 55.55555555555556;
        this.flushHits(n);
        let s =
          r.spawned || this.game.combat.skillInfo(n.skill)?.channel
            ? []
            : this.missileTimes(n.skill).slice(1);
        for (let p of s)
          setTimeout(() => {
            if (!this.P.dead) {
              this.playSfx(t, this.pos.x, this.pos.y / 2, a, {
                ...r,
                copy: true,
              });
            }
          }, p);
      }
    },
    flightTo(n, t) {
      let o = this.npcs.get(t);
      if (!o || o.sx === void 0 || !n.from) return n.flyMs || 0;
      let a = Math.hypot(o.sx - n.from[0], (o.sy - n.from[1]) * 2);
      return n.speedPx > 0
        ? (a / n.speedPx) * n.frame
        : n.flyMs === 0
          ? 0
          : n.pierce && n.reach > 0
            ? Math.min(n.ms || n.flyMs, ((n.ms || n.flyMs) * a) / n.reach)
            : (n.flyMs || 0) * Math.min(1, a / Math.max(1, n.toDist || a));
    },
    flushHits(n) {
      let e = n.pending || [];
      n.pending = [];
      for (let { idx, at, skill } of e) {
        let l = Math.max(
          0,
          n.flyAt + this.flightTo(n, idx) - performance.now(),
        );
        setTimeout(() => this.hitFxNow(skill, idx), l);
      }
    },
    hitRule(n) {
      let e = this.missileRules?.get(n);
      if (e) return e;
      let o = this.game.skillDeps?.dep || {},
        a = performance.now(),
        r = null;
      for (let l of this.missileRules?.values() || []) {
        let d = o[l.skill];
        if (
          a - l.at < 4e3 &&
          d &&
          [d.next, d.follow, ...(d.sub || [])].includes(n) &&
          (!r || l.at > r.at)
        ) {
          r = l;
        }
      }
      return r;
    },
    hitFx(n, t) {
      let o = this.hitRule(n),
        a = performance.now();
      if (o && (this.fxOf(o.skill)?.fly || []).length && a - o.at < 4e3)
        if (o.flyAt && o.flyAt >= o.at) {
          let r = o.flyAt + this.flightTo(o, t) - a;
          if (r > 30) {
            setTimeout(() => this.hitFxNow(n, t), r);
            return;
          }
        } else {
          (o.pending ||= []).push({
            idx: t,
            at: a,
            skill: n,
          });
          setTimeout(() => {
            if (o.pending?.some((l) => l.idx === t)) {
              o.pending = o.pending.filter((l) => l.idx !== t);
              this.hitFxNow(n, t);
            }
          }, 1500);
          return;
        }
      return this.hitFxNow(n, t);
    },
    hitFxNow(n, t) {
      let gameAudio = window.gameAudio,
        a = this.npcs.get(t);
      if (!gameAudio || a?.sx === void 0) return this.hitFxAt(n, t);
      let hitAt = gameAudio.hitAt;
      gameAudio.hitAt = this.soundPlace(a.sx, a.sy);
      try {
        return this.hitFxAt(n, t);
      } finally {
        gameAudio.hitAt = hitAt;
      }
    },
    hitFxAt(n, t) {
      if (
        !this.shotBursts(n, n + ":" + t, () => {
          this._tfx?.delete(n + ":" + t);
          this.hitFxOne(n, t);
        })
      )
        return this.hitFxOne(n, t);
    },
    hitFxOne(n, t) {
      let o = this.missileRules?.get(n);
      if (o?.count > 1 && !o.pierce) {
        this._tfx?.delete(n + ":" + t);
      }
      let a = this.npcs.get(t),
        r = a?.kb,
        l = a && [a.sx, a.sy];
      if (a) {
        this.endTraps(n, a);
      }
      if (r) {
        a.sx = r.fx * MAP_CELL_SIZE + MAP_CELL_SIZE / 2;
        a.sy = (r.fy * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      }
      try {
        if (
          !this.sfxData?.skills?.[Cd[n] || n] &&
          this.game.skillTable?.has(+n)
        ) {
          let p = this.ownerFx(n),
            fxOf = this.fxOf;
          this.fxOf = (g) => (+g == +n ? p : fxOf.call(this, g));
          try {
            return o?.pierce ? this.hitFxPierce(n, t) : super.hitFx(n, t);
          } finally {
            this.fxOf = fxOf;
          }
        }
        if (o?.pierce) return this.hitFxPierce(n, t);
        let d = n + ":" + t,
          s = this._tfx?.get(d);
        try {
          return super.hitFx(n, t);
        } finally {
          if (
            a &&
            this._tfx?.get(d) !== s &&
            (this.fxOf(n)?.hit || []).length
          ) {
            this.collideFly(n, a.sx, a.sy);
          }
        }
      } finally {
        if (r) {
          [a.sx, a.sy] = l;
        }
      }
    },
    endTraps(n, t) {
      let o = performance.now();
      for (let a of this.sfxList)
        a.opt?.trap !== +n ||
          Math.hypot(a.sx - t.sx, (a.sy - t.sy) * 2) > 48 ||
          ((a.loop = false),
          (a.dur = Math.min(a.dur, Math.max(0, o - a.t0) + 120)));
    },
    endTrapAt(n) {
      let e = performance.now(),
        o = n.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        a = (n.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      for (let r of this.sfxList)
        r.opt?.trap !== +n.skill ||
          Math.hypot(r.sx - o, (r.sy - a) * 2) > MAP_CELL_SIZE ||
          ((r.loop = false),
          (r.dur = Math.min(r.dur, Math.max(0, e - r.t0) + 120)));
    },
    hitFxPierce(n, t) {
      this.skipVanish = new Set(this.fxOf(n)?.vanish || []);
      try {
        return super.hitFx(n, t);
      } finally {
        this.skipVanish = null;
      }
    },
    ownerFx(n) {
      let e = this.game.skillDeps?.dep || {},
        o = this.sfxData?.skills || {},
        a = [+n],
        r = new Set(a);
      for (let l = 0; l < 4 && a.length; l++) {
        let d = [];
        for (let [s, p] of Object.entries(e))
          if (
            !r.has(+s) &&
            [p.next, p.follow, ...(p.sub || [])].some((h) => a.includes(+h))
          ) {
            if (o[s]) return o[s];
            r.add(+s);
            d.push(+s);
          }
        a = d;
      }
      return null;
    },
    missileFor(n) {
      let sfxData = this.sfxData;
      if (!sfxData || !this.missileRules) return null;
      if (!this.flyOwners) {
        this.flyOwners = new Map();
        for (let [a, r] of Object.entries(sfxData.skills || {}))
          for (let l of r.fly || [])
            (this.flyOwners.get(l) || this.flyOwners.set(l, []).get(l)).push(
              +a,
            );
      }
      let o = null;
      for (let a of this.flyOwners.get(n) || []) {
        let r = this.missileRules.get(a);
        if (r && (!o || r.at > o.at)) {
          o = r;
        }
      }
      return o;
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
