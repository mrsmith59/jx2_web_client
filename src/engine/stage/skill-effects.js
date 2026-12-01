import { Om, zm, vd, Cd, El, Rr, jl } from "/src/engine/combat-effects.js";
export function createSkillEffectsMethods(StageClass, basePrototype) {
  const methods = {
    noteMissile(
      n,
      t,
      e,
      o,
      a = 1,
      r = null,
      l = null,
      d = null,
      s = null,
      p = false,
    ) {
      (this.missileRules ||= new Map()).set(n, {
        skill: n,
        pierce: !!t,
        reach: e || 0,
        ms: o || 0,
        count: Math.max(1, Math.min(36, a || r?.num || 1)),
        form: r,
        params: l,
        waits: d,
        delay: s,
        streamed: !!p,
        at: performance.now(),
      });
      this.preloadSkillFx(n);
    },
    preloadSkillFx(n, t = new Set()) {
      if (t.has(+n) || t.size > 12) return;
      t.add(+n);
      let sfxData = this.sfxData,
        a = this.fxOf(n);
      if (!sfxData || !a) return;
      this.preloadedFx ||= new Set();
      for (let l of ["b", "end", "t", "p", "fly", "hit", "vanish"])
        for (let d of a[l] || []) {
          let s = d === Om ? zm : d;
          if (!this.preloadedFx.has(s)) {
            this.preloadedFx.add(s);
            for (let p of sfxData.sfx?.[s]?.prims || []) {
              let h = this.sfxTex(p.spr),
                g = () =>
                  this.queueActorGpu(() => {
                    try {
                      this.renderer.initTexture?.(h);
                    } catch {}
                  });
              if (h.userData.loaded) {
                h.userData.loaded.then((u) => u && g());
                continue;
              }
              if (h.image?.complete) {
                g();
              } else {
                h.image?.addEventListener?.("load", g, {
                  once: true,
                });
              }
              if (!h.image) {
                let u = 0,
                  c = () => {
                    if (h.image) {
                      if (h.image.complete) {
                        g();
                      } else {
                        h.image.addEventListener("load", g, {
                          once: true,
                        });
                      }
                    } else {
                      if (u++ < 40) {
                        setTimeout(c, 50);
                      }
                    }
                  };
                setTimeout(c, 50);
              }
            }
          }
        }
      let r = this.game.skillDeps?.dep?.[n];
      for (let l of [r?.next, r?.follow, ...(r?.sub || [])])
        l && this.preloadSkillFx(l, t);
    },
    preloadSkills(n) {
      this.words;
      let e = [...n],
        o = 0,
        a = () => {
          if (o < e.length) {
            let l = e[o++];
            this.preloadSkillFx(l);
            this.preloadSkillClips(l);
            setTimeout(a, 30);
          }
        };
      if (this.sfxData) {
        a();
      } else {
        this.loadSfx().then(a);
      }
    },
    warmClip(n) {
      let e = this.player?.constructor;
      if (!n || !e?.prototype?.play) return;
      let o = (this.warmedClips ||= new Set());
      if (!o.has(n)) {
        o.add(n);
        try {
          Promise.resolve(e.prototype.play.call({}, n)).catch(() => {});
        } catch {}
      }
    },
    preloadSkillClips(n, t = new Set()) {
      if (t.has(+n) || t.size > 12 || !this.pc) return;
      t.add(+n);
      let o = this.game.skillTable?.get(+n);
      if (!o) return;
      try {
        for (let r of ["burst", "end"])
          for (let l of this.skillClips(o, r)) this.warmClip(l.file);
      } catch {}
      let a = this.game.skillDeps?.dep?.[n];
      for (let r of [a?.next, a?.follow, ...(a?.sub || [])])
        r && this.preloadSkillClips(r, t);
    },
    spawnsMissiles(n) {
      let e = this.fxOf(n),
        o = this.missileRules?.get(n);
      return !!(
        e?.m &&
        o?.form &&
        ((e.fly || []).length || (e.vanish || []).length) &&
        !this.game.combat.skillInfo(n)?.channel
      );
    },
    castFx(n, t, e = this.castSerial) {
      if (this.noCastFx) return;
      if (vd(n)) {
        let h = this.missileRules?.get(n),
          g = this.npcs.get(t),
          u =
            g?.sx === void 0
              ? {
                  sx: this.pos.x,
                  sy: this.pos.y / 2,
                }
              : g;
        this.playVacKicks(window.gameAudio, n, h?.delay, h?.waits, u);
      }
      if (
        !this.sfxData?.skills?.[Cd[n] || n] &&
        this.game.skillTable?.has(+n)
      ) {
        let fxOf = this.fxOf;
        this.fxOf = (g) => (+g == +n ? null : fxOf.call(this, g));
        try {
          return super.castFx(n, t, e);
        } finally {
          this.fxOf = fxOf;
        }
      }
      let a = this.fxOf(n),
        r = this.game.combat.skillInfo(n);
      if (!a?.b?.length || r?.channel) return this.castFxMissiles(n, t, e);
      let l = (this.castSpeedPct || 100) / 100,
        d = 55.55555555555556 / (this.game.state?.gameSpeed || 1);
      a.b.forEach((h, g) => {
        let c = a.bw?.[g] || 0,
          m = Math.trunc(Math.abs(c) / l) * d,
          f = c < 0 ? (this.castBurstMs || 0) - m : 0;
        if (c < 0 && f <= 0) return;
        let w =
            c < 0
              ? {
                  loop: true,
                  ms: f,
                  action: {
                    serial: e,
                  },
                }
              : {},
          x = () => {
            if (!this.P.dead && e === this.castSerial) {
              this.playSfx(
                h,
                this.pos.x,
                this.pos.y / 2,
                (this.ph || 88) * 0.5,
                {
                  follow: true,
                  cast: e,
                  attach: a.bp?.[g] || 0,
                  ...w,
                },
              );
            }
          };
        if (m > 30) {
          setTimeout(x, m);
        } else {
          x();
        }
      });
      let s = {
          ...a,
          b: [],
          bp: [],
          bw: [],
        },
        fxOf = this.fxOf;
      this.fxOf = (h) => (+h == +n ? s : fxOf.call(this, h));
      try {
        return this.castFxMissiles(n, t, e);
      } finally {
        this.fxOf = fxOf;
      }
    },
    basicClassOf(n) {
      if (!Number.isInteger(n)) return "";
      let e = (this._basicClass ||= new Map());
      if (!e.has(n)) {
        let o = null;
        for (let a = 1; a <= 40 && !o; a++) {
          let r = this.game.skillTable?.get(a);
          if (
            r &&
            String(r.type) === "-1" &&
            (+r.weapon || 0) & (1 << n) &&
            r.ani?.[0]
          ) {
            o = r;
          }
        }
        e.set(
          n,
          o
            ? String(o.ani[0])
                .replace(/^:/, "")
                .replace(/(暴击|攻击\d+)$/, "")
            : "",
        );
      }
      return e.get(n);
    },
    actClassOf(n) {
      let e = this.actTab?.u || {},
        o = n ? StageClass.decode(n) : "";
      if (!o) return "";
      let a = e[o];
      if (!a) {
        let r = o.replace(/\d+[a-z]*$/, ""),
          l = r && Object.keys(e).find((d) => d.startsWith(r));
        a = l ? e[l] : null;
      }
      return a ? String(a.普通站立 || "").replace("普通站立", "") : "";
    },
    ownWeapon() {
      let t = this.weaponAnimKey(),
        e = this.game.player?.equip?.weapon,
        o = e?.w || (e && this.game.equipInfo?.(e)?.w) || "";
      return {
        ...t,
        key: StageClass.weaponKeyClass(o),
        act: this.actClassOf(o),
        basic: this.basicClassOf(e?.d),
      };
    },
    basicAttackClip() {
      return !this.pc || this.P.mounted
        ? null
        : El(
            !!this.P.mounted,
            this.ownWeapon(),
            Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims),
          );
    },
    skillClips(n, t = "burst", e = 0) {
      if (!n || !this.pc) return [];
      let a = this.ownWeapon(),
        r = Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims),
        l = jl(n, {
          kind: t,
          mounted: !!this.P.mounted,
          weapon: a,
          other: !!this.castOther,
          has: r,
          byWeapon: false,
        });
      if (
        !l.clips.length &&
        !l.stand &&
        !this.P.mounted &&
        t === "burst" &&
        this.castBurstMs > 0 &&
        String(n.type) !== "10" &&
        !((this.P.mounted ? n.aniH : n.ani) || []).length &&
        !this.isFollowUp(+n.id)
      ) {
        let d = this.basicAttackClip();
        if (d) return [d];
      }
      return l.clips;
    },
    burstFallbackLoop(n) {
      if (!n || !this.pc || n.basicAction) return null;
      let e = Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims),
        o = jl(n, {
          kind: "burst",
          mounted: !!this.P.mounted,
          weapon: this.ownWeapon(),
          other: !!this.castOther,
          has: e,
          byWeapon: false,
        });
      return (o.fallbackLoop && o.clips[0]) || null;
    },
    phaseLoopClip(n) {
      if (!n || !this.pc) return null;
      let e = this.weaponAnimKey(),
        o = Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims);
      return jl(n, {
        kind: "burst",
        mounted: !!this.P.mounted,
        weapon: e,
        other: !!this.castOther,
        has: o,
      }).loop;
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
