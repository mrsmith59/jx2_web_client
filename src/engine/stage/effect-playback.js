import {
  j4,
  Om,
  zm,
  ev,
  rh,
  dv,
  ov,
  iv,
  _4,
  D4,
  Sm,
  W4,
  Am,
  yr,
} from "/src/engine/combat-effects.js";
export function createEffectPlaybackMethods(StageClass, basePrototype) {
  const methods = {
    playSfx(n, t, e, o, a = {}) {
      if (this.skipVanish?.has(n)) return;
      {
        let gameAudio = window.gameAudio;
        if (
          gameAudio?.vanishAt &&
          this.vanishNames?.has(n) &&
          Number.isFinite(t)
        ) {
          let u = this.soundPlace(t, e);
          gameAudio.vanishAt(n, u.cells, u.dx);
        }
      }
      if (
        (this.gfxLow && !a.receive && (this.sfxList?.length || 0) >= j4) ||
        (!a.spawned &&
          !a.followNpc &&
          this.ownMissiles?.get(n) > performance.now())
      )
        return;
      if (n === Om && a.to) {
        n = zm;
      }
      if (ev.has(n)) {
        a = {
          ...a,
          scale: (a.scale || 1) * rh.scale,
        };
      }
      if (dv.has(n) && a.to) {
        a = {
          ...a,
          flip: true,
        };
      }
      if (
        ov.has(n) &&
        !a.to &&
        this.cungKyDir &&
        performance.now() - this.cungKyDir.at < 3e3
      ) {
        let cungKyDir = this.cungKyDir,
          u = this.sfxData?.sfx?.[n]?.dur || 1200;
        a = {
          ...a,
          to: {
            sx: t + cungKyDir.x,
            sy: e + cungKyDir.y,
          },
          ms: u,
          move: 1,
        };
      }
      if (iv.has(n) && a.to) {
        let g = a.to.sx - t,
          u = a.to.sy - e,
          c = Math.hypot(g, u * 2);
        if (c > 1) {
          this.cungKyDir = {
            x: g / c,
            y: u / c,
            at: performance.now(),
          };
        }
        a = {
          ...a,
          scale: (a.scale || 1) * rh.scale,
          coneBoost: true,
        };
        if (a.actor && this.P?.mounted && Math.abs(t - this.pos.x) < 64) {
          o = Math.max(o, this.riderBowHeight());
        }
      }
      if (
        (a.follow || a.followNpc) &&
        Number.isInteger(a.attach) &&
        (a.attach < 0 || a.attach >= 7)
      )
        return;
      let l = _4[a.attach];
      if (l !== void 0 && (a.follow || a.followNpc)) {
        let g = a.followNpc
          ? this.npcs.get(a.followNpc)?.h || 70
          : this.ph || 88;
        o = g * l + (D4[a.attach] || 0);
        a = {
          ...a,
          actor: true,
        };
        if (a.attach === 5) {
          a.face = a.followNpc
            ? {
                npc: a.followNpc,
              }
            : {
                player: true,
              };
        }
        if (a.attach === 2) {
          o = g + 8 + 8;
        }
        let u = Sm[a.attach];
        if (u && !a.bone) {
          let c = a.followNpc
              ? {
                  npc: a.followNpc,
                }
              : {
                  player: true,
                },
            m = a.attach === 6 ? u : [u],
            f;
          for (let w of m) {
            let x = this.playSfx(n, t, e, o, {
              ...a,
              bone: [].concat(w),
              owner: c,
            });
            f ||= x;
          }
          return f;
        }
      }
      let d = a.actor ? -o : o;
      if (a.bone) {
        let g =
            W4.has(n) || a.orn
              ? 1
              : Math.min(1, Am / (this.effectSize(n, true) || Am)),
          u = g * (a.scale || 1) * yr,
          c = super.playSfx(n, t, e, d, {
            ...a,
            scale: u,
            follow: false,
            followNpc: void 0,
          }),
          m = this.sfxList.at(-1);
        if (m?.name === n && !m.bone) {
          m.bone = {
            names: a.bone,
            owner: a.owner,
            lift: 0,
            turn: true,
          };
          if (a.owner.npc) {
            m.opt.boneNpc = a.owner.npc;
          }
        }
        Promise.resolve(c).then(() => {
          if (m?.name === n && m.e?.v2) {
            this.attachEffectAnim(m);
          }
        });
        return c;
      }
      let s = a.to && this.missileFor(n);
      if (s && !s.pierce && s.reach > 0 && s.ms > 0 && !a.spawned && !a.path) {
        a = {
          ...a,
          ms: Math.max(
            60,
            Math.round(
              s.ms *
                Math.min(
                  1,
                  Math.hypot(a.to.sx - t, (a.to.sy - e) * 2) / s.reach,
                ),
            ),
          ),
        };
      }
      if (s && !a.copy) {
        this.noteFlight(s, n, t, e, o, a);
      }
      if (s?.pierce && s.reach > 0 && !a.spawned) {
        let g = a.to.sx - t,
          u = a.to.sy - e,
          c = Math.hypot(g, u * 2);
        if (c > 1) {
          let m = s.reach / c,
            f = {
              sx: t + g * m,
              sy: e + u * m,
            },
            w = s.ms || Math.round((a.ms || 320) * m);
          a = {
            ...a,
            to: f,
            ms: w,
          };
          let x = this.fxOf(s.skill)?.vanish || [];
          if (x.length) {
            setTimeout(() => {
              for (let v of x)
                super.playSfx(v, f.sx, f.sy, o, {
                  cast: a.cast,
                  scale: yr,
                });
            }, w);
          }
        }
      }
      let p = super.playSfx(n, t, e, d, {
          ...a,
          scale: (a.scale || 1) * yr,
        }),
        h = this.sfxList.at(-1);
      if (h?.name === n && (a.attach === 0 || a.attach === 1)) {
        for (let g of h.meshes)
          this.isGroundPart(g.pr) &&
            ((g.ground = true),
            (g.m.renderOrder = 1),
            (g.m.material.depthTest = true));
        h.feetRing =
          !!a.receive &&
          (a.follow || a.followNpc) &&
          h.meshes.some((g) => g.ground && g.pr.groundWidth >= 40);
      }
      if (
        h?.name === n &&
        (a.attach === 0 || a.attach === 1 || a.attach === void 0) &&
        (a.follow || a.followNpc || a.actor) &&
        this.supportFeetFx().has(n)
      ) {
        for (let g of h.meshes) g.m.material.depthTest = true;
        h.underActor = true;
      }
      Promise.resolve(p).then(() => {
        if (h?.name === n && h.e?.v2) {
          this.attachEffectAnim(h);
        }
      });
      return p;
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
