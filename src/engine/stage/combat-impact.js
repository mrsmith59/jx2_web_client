import {
  ImpactParticles,
  CombatTextRenderer,
  Xp,
  Cd,
} from "/src/engine/combat-effects.js";
import { Np } from "/src/engine/texture-frames.js";
export function createCombatImpactMethods(StageClass, basePrototype) {
  const methods = {
    onHit(n) {
      this.blowFloat(n);
      if (n?.to === "player" && this.P?.act !== void 0 && !n.miss) {
        if (n.skill > 0) {
          this.hitFxSelf(n.skill);
        }
        return;
      }
      let e = this.npcs?.get(n?.idx);
      if (
        n?.to !== "player" &&
        !n?.miss &&
        (e?.n?.player?.act !== void 0 ||
          (e?.n?.mon && e.n.animation !== void 0))
      ) {
        this._lastCrit = !!n.crit;
        if (n.skill) {
          this.hitFx(n.skill, n.idx);
        }
        return;
      }
      this.noHitFloat = true;
      try {
        return super.onHit(n);
      } finally {
        this.noHitFloat = false;
        if (n?.to === "player" && !n.miss && n.skill > 0) {
          this.hitFxSelf(n.skill);
        }
      }
    },
    onHitFx(n) {
      if (n?.skill) {
        if (n.to === "player") {
          this.hitFxSelf(n.skill);
        } else {
          this.hitFx(n.skill, n.idx);
        }
      }
    },
    get blood() {
      return (this._blood ||= new ImpactParticles());
    },
    get pkTally() {
      return (this._pk ||= new CombatTextRenderer());
    },
    blowFloat(n) {
      if (!n || (this.pkTally.hit(n), this.othersHidden("dmg"))) return;
      if (n.to === "player") {
        this.blood.add("self", Xp(n, true), n.dmg);
        return;
      }
      let e = this.npcs.get(n.idx);
      if (!(!e || e.sx === void 0)) {
        this.blood.add(
          n.idx,
          Xp(n, !!(e.n?.template === "__player" || e.n?.player)),
          n.dmg,
        );
      }
    },
    floatBase(n) {
      let e = this.renderer.getPixelRatio(),
        zoom = this.cam.zoom,
        a,
        r,
        l;
      if (n === "self") {
        if (this.P.map !== this.mapId) return null;
        a = this.pos.x;
        r = this.pos.y / 2;
        l = this.headTop(null);
      } else {
        let d = this.npcs.get(n);
        if (!d?.ready || d.sx === void 0) return null;
        a = d.sx;
        r = d.sy;
        l = this.headTop(d);
      }
      return [
        ((a - this.cam.x) * zoom + this.vw / 2) * e,
        ((r - l * 0.75 - this.cam.y) * zoom + this.vh / 2) * e,
      ];
    },
    hitFxSelf(n) {
      if (!this.sfxData || this.P?.dead || this.P?.map !== this.mapId) return;
      let e = this.fxOf(n);
      if (!this.sfxData.skills?.[Cd[n] || n] && this.game.skillTable?.has(+n)) {
        e = this.ownerFx(n) || e;
      }
      if (!e) return;
      let o = performance.now(),
        a = n + ":self";
      if (!(
        this.shotBursts(n, a, () => this.hitFxSelfOne(n, e)) ||
        o - ((this._tfx ||= new Map()).get(a) ?? -1 / 0) < 120
      )) {
        this._tfx.set(a, o);
        this.hitFxSelfOne(n, e);
      }
    },
    hitFxSelfOne(n, t) {
      if (this.P?.dead || this.P?.map !== this.mapId) return;
      {
        let gameAudio = window.gameAudio;
        if (gameAudio) {
          gameAudio.skill(n, "target");
          gameAudio.skill(n, "hit");
        }
      }
      let o = this.game.combat.skillInfo(n),
        a = t.m?.type === 0 && t.m?.speed === 0 && !!t.m?.auto,
        r = !!(
          this.missileRules?.get(+n)?.pierce || this.remotePierce?.get(+n)
        ),
        l = Math.max(o?.display || 0, o?.persist || 0) * 1e3,
        d = (this.ph || 88) * 0.5,
        s = this.pos.x,
        p = this.pos.y / 2;
      (t.t || []).forEach((h, g) => {
        let c = {
          follow: true,
          actor: true,
          attach: t.tp?.[g] || 0,
        };
        if (l) {
          this.playStateSfx(
            h,
            s,
            p,
            d,
            {
              ...c,
              stateKey: "target:" + n + ":self:" + g,
            },
            l,
          );
        } else {
          this.playSfx(h, s, p, d, c);
        }
      });
      if ((t.hit || []).length && !r) {
        this.collideFly(n, s, p);
      }
      for (let h of [...(t.hit || []), ...(a || r ? [] : t.vanish || [])])
        this.playSfx(h, s, p, d, {
          follow: true,
          actor: true,
        });
    },
    collideFly(n, t, e) {
      let a = null;
      for (let r of this.sfxList)
        r.opt?.missile !== +n ||
          r.collided ||
          Math.hypot(r.sx - t, (r.sy - e) * 2) > 64 ||
          ((!a || r.t0 < a.t0) && (a = r));
      if (a) {
        a.collided = true;
        a.loop = false;
        a.dur = Math.min(a.dur, Math.max(1, performance.now() - a.t0));
      }
    },
    shotBursts(n, t, e) {
      let a = this.standingShots(n);
      if (!a) return false;
      let r = performance.now(),
        l = (this._shots ||= new Map()).get(t);
      if (l && r < l.until && l.at === a.at) return true;
      this._shots.set(t, {
        at: a.at,
        until: r + 110 * (a.times.length - 1) + 250,
      });
      let d = Math.min(...a.times);
      for (let s of a.times) s - d > 15 ? setTimeout(e, s - d) : e();
      return true;
    },
    standingShots(n) {
      let e = this.fxOf(n),
        o = e?.m;
      if (!o || o.speed !== 0 || o.type !== 0 || (e.fly || []).length)
        return null;
      let a = this.missileRules?.get(+n),
        r = this.remoteShots?.get(+n),
        l = performance.now(),
        d = this.game.skillTable?.get(+n)?.type,
        s = a && (!r || a.at >= r.at) ? a : r;
      if (!s || l - s.at > 4e3 || s.pierce) return null;
      let p = s === a ? a.count || 1 : s.n;
      if (p < 2 || !Np(s === a ? a.form?.ref : s.ref, d)) return null;
      let h =
        s === a
          ? this.missileTimes(n)
          : Array.from(
              {
                length: p,
              },
              (g, u) => Math.max(0, s.waits?.[u] ?? s.waits?.at?.(-1) ?? 0),
            );
      return {
        at: s.at,
        times: h,
      };
    },
    addFloat(...n) {
      if (!this.noHitFloat) return super.addFloat(...n);
    },
    stepSfx(n) {
      let e = (this.ringFeet ||= new Set());
      e.clear();
      for (let o of this.sfxList) {
        if (o.feetRing) {
          e.add(o.opt.followNpc ? this.npcs.get(o.opt.followNpc) : this.player);
        }
        if (!o.bone) continue;
        let a = (this.boneVec ||= this.player.group.position.clone()),
          r = this.boneWorld(
            o.bone.owner,
            o.bone.names,
            a,
            o.bone.turn ? (o.boneRot ||= new Float32Array(9)) : null,
          );
        if (r != null) {
          o.sx = a.x;
          o.sy = r;
          o.h = -r - a.y + (o.bone.lift || 0);
          if (o.opt?.orn) {
            o.bz = a.z;
            o.tilt =
              (o.bone.owner.player
                ? this.player
                : this.npcs.get(o.bone.owner.npc)?.ch
              )?.group?.rotation?.x || 0;
          }
        }
      }
      for (let o of this.sfxList) {
        let a = o.opt?.followNpc || o.opt?.boneNpc;
        if (!a || a < 0) continue;
        let r = this.npcs.get(a);
        if ((!r || r.n?.mon?.dead) && (o.loop || o.dur > 1500)) {
          o.loop = false;
          o.dur = Math.min(o.dur, n - o.t0);
        }
      }
      for (let o of this.sfxList) {
        let a = o.opt?.path;
        if (!a || o.pathEnd) continue;
        let r = a(n - o.t0);
        o.sx = r.sx;
        o.sy = r.sy;
        o.opt.dir = r.dir;
        if (!r.end) continue;
        o.pathEnd = true;
        o.loop = false;
        let l = n - o.t0,
          d = o.e?.dur || 0;
        o.dur = Math.min(
          o.dur,
          r.hit || !d || o.opt.vanishes ? l : l + d - (l % d),
        );
        o.opt.onEnd?.(r);
      }
      for (let o of this.sfxList) {
        let a = o.opt?.action;
        if (!(!a || !o.loop)) {
          if (
            a.actor
              ? a.actor.actionSerial !== a.serial
              : a.serial !== this.castSerial
          ) {
            o.loop = false;
            o.dur = Math.min(o.dur, n - o.t0);
          }
        }
      }
      return super.stepSfx(n);
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
