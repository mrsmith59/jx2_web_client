import { Cd, jm, Cl } from "/src/engine/combat-effects.js";
import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
export function createAurasMethods(StageClass, basePrototype) {
  const methods = {
    syncAuras(n) {
      let fxOf = this.fxOf;
      this.fxOf = (d) => {
        if (
          !this.sfxData?.skills?.[Cd[d] || d] &&
          this.game.skillTable?.has(+d)
        )
          return null;
        let p = fxOf.call(this, d);
        return p && !p.p?.length && (p.t?.length || p.b?.length)
          ? {
              ...p,
              b: [],
              bp: [],
              bw: [],
              t: [],
              tp: [],
            }
          : p;
      };
      let o = this.P,
        a = o?.buffs,
        r = (this._persistSeen ||= new Map());
      if (r.size > 2e3) {
        r.clear();
      }
      let l = (d) => !!this.fxOf(d)?.p?.length;
      if (this.auras?.size) {
        let d = new Set(this.sfxList);
        for (let [s, p] of this.auras)
          p.persistent && !p.f.some((h) => d.has(h)) && this.auras.delete(s);
      }
      if (a?.length) {
        let d = jm(
          a.filter((s) => !s.gift),
          l,
          r,
          "self",
          Date.now(),
        );
        o.buffs = a.filter((s) => !l(s.id) || (s.id === d && !s.gift));
      }
      try {
        super.syncAuras(n);
        try {
          this.syncRemoteAuras(n);
        } catch (error) {
          console.warn("remote auras", error);
        }
      } finally {
        this.fxOf = fxOf;
        if (a) {
          o.buffs = a;
        }
      }
    },
    syncRemoteAuras(n) {
      if (!this.sfxData || n < (this._remoteAuraAt || 0)) return;
      this._remoteAuraAt = n + 400;
      let e = Date.now(),
        o = (this.remoteAuras ||= new Map()),
        a = new Set(),
        r = new Set(this.sfxList);
      for (let [l, d] of this.npcs) {
        let s = d?.n?.player;
        if (!s || !d.ready || d.sx === void 0 || this.nearHidden(d.n)) continue;
        let p = jm(
          (s.buffs || [])
            .filter((h) => !h[3])
            .map(([h, g, u]) => ({
              id: h,
              until: g,
              from: u,
            })),
          (h) => !!this.fxOf(h)?.p?.length,
          (this._persistSeen ||= new Map()),
          l,
          e,
        );
        for (let [h, g, u, c] of s.buffs || []) {
          if (
            !(g > e) ||
            (u || 0) > e ||
            c ||
            (h !== p && this.fxOf(h)?.p?.length)
          )
            continue;
          let m = l + ":" + h;
          a.add(m);
          let f = o.get(m);
          if (f && f.until >= g - 50 && (!f.p || f.f.some((y) => r.has(y))))
            continue;
          let w = this.fxOf(h);
          if (!w?.p?.length) {
            o.set(m, {
              until: g,
              f: [],
            });
            continue;
          }
          let x = g - e,
            b = this.sfxList.length,
            v = (d.h || 88) * 0.5;
          w.p.forEach((y, k) => {
            let T = this.sfxData.sfx?.[y]?.dur || 800;
            this.playSfx(y, d.sx, d.sy, v, {
              followNpc: l,
              actor: true,
              receive: true,
              attach: w.pp?.[k] || 0,
              loop: x > T,
              ms: Math.max(T, x),
            });
          });
          if (f) for (let y of f.f) y.dur = 0;
          o.set(m, {
            until: g,
            f: this.sfxList.slice(b),
            p: true,
          });
        }
      }
      for (let [l, d] of o)
        if (!a.has(l)) {
          for (let s of d.f) s.dur = 0;
          o.delete(l);
        }
    },
    remoteOriginCast(n) {
      this.preloadSkillFx(n.skill);
      this.noteMissile(
        n.skill,
        n.pierce,
        n.reach,
        n.flightMs,
        n.missiles,
        n.form,
        n.params,
        n.waits,
        Number.isFinite(n.delay) ? n.delay : null,
        !!n.streamed,
      );
      let e = this.missileRules?.get(n.skill);
      if (!e || !this.spawnsMissiles(n.skill)) return;
      let o = (d) => d * MAP_CELL_SIZE + MAP_CELL_SIZE / 2;
      e.origin = [o(n.origin[0]), o(n.origin[1]) / 2];
      let a = n.target && this.npcs.get(n.target)?.sx !== void 0 ? n.target : 0,
        r = !a && Cl(n.target, this.npcs, this.ownSpot),
        l = r?.self
          ? [r.sx, r.sy]
          : !a && Number.isFinite(n.x)
            ? [o(n.x), o(n.y) / 2]
            : null;
      if (l) {
        a = -(++this.remotePointSeq || (this.remotePointSeq = 1)) - 5e6;
        this.addPoint(a, l[0], l[1]);
        setTimeout(() => this.removePoint(a), 2500);
      }
      e.hitsSelf = !!r?.self;
      try {
        this.spawnMissiles(n.skill, a, this.castSerial);
      } finally {
        e.origin = null;
        e.hitsSelf = false;
      }
    },
    remoteSpawn(n, t, e) {
      let a = (this.missileRules ||= new Map()),
        r = a.get(n.skill);
      this.noteMissile(
        n.skill,
        n.pierce,
        n.reach,
        n.flightMs,
        n.missiles,
        n.form,
        n.params,
        n.waits,
        Number.isFinite(n.delay) ? n.delay : null,
        !!n.streamed,
      );
      let l = a.get(n.skill),
        d = 0;
      try {
        if (!this.spawnsMissiles(n.skill)) return false;
        l.origin = [t.sx, t.sy];
        let s = e?.n?.idx && this.npcs.has(e.n.idx) ? e.n.idx : 0,
          p = e?.self
            ? [e.sx, e.sy]
            : Number.isFinite(n.x)
              ? [
                  n.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
                  (n.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
                ]
              : null;
        if (!s && p) {
          s = d = -(++this.remotePointSeq || (this.remotePointSeq = 1)) - 5e6;
          this.addPoint(d, p[0], p[1]);
          setTimeout(() => this.removePoint(d), 2500);
        }
        return s
          ? ((l.hitsSelf = !!e?.self),
            this.spawnMissiles(n.skill, s, void 0, t),
            true)
          : false;
      } finally {
        l.origin = null;
        if (r) {
          a.set(n.skill, r);
        } else {
          a.delete(n.skill);
        }
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
