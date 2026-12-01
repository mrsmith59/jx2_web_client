import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { br, Fn, Jp } from "/src/engine/combat-effects.js";
export function createMovementMethods(StageClass, basePrototype) {
  const methods = {
    startCharge(n) {
      if (n?.gallop) {
        this.gallopUntil = performance.now() + (n.ms || 3e3);
        this.predict = null;
        return;
      }
      if (!(!n?.dash || !n.to || !n.from || this.P.map !== this.mapId)) {
        this.predict = null;
        this.correction = null;
        this.charge = {
          from: n.from,
          to: n.to,
          t0: performance.now(),
          ms: Math.max(80, n.travel || 150),
        };
      }
    },
    playDash(n) {
      if (
        !n ||
        !this.pc ||
        this.P.dead ||
        this.P.map !== this.mapId ||
        (n.plan && this.P.act !== void 0)
      )
        return;
      this.startCharge({
        dash: true,
        from: n.from || [
          this.pos.x / MAP_CELL_SIZE - 0.5,
          this.pos.y / MAP_CELL_SIZE - 0.5,
        ],
        to: [n.x, n.y],
        travel: n.ms,
      });
      if (this.charge) {
        this.charge.hop = n.plan ? 0 : br.hop;
        this.charge.plan = n.plan || null;
      }
      let e = this.index.skillAnims?.[this.pc.skeleton] || {},
        o = e[br.clip];
      if (!o || this.P.mounted) return;
      if (this.P.sit) {
        this.game.setSit(false);
      }
      this.curAnim = "attack";
      this.seq = [];
      let a = performance.now(),
        r = Math.max(150, n.ms || 450),
        plan = n.plan,
        d = plan ? r / plan.frames : 0,
        s = (this.leap = {
          ver: (this.animVer = (this.animVer || 0) + 1),
          landAt: plan ? a + (plan.up + plan.fly) * d : a + r * 0.6,
          until: a + r,
          land: e[br.land],
          phase: "lunge",
        });
      this.player
        .play(o, true)
        .then(() => {
          if (this.leap === s) {
            this.player.rate = 1;
          }
        })
        .catch(() => {});
    },
    stepLeap(n, t = this.jumpAt(this.P)) {
      if (this.P.act !== void 0) {
        if (
          !t ||
          t.done ||
          this.P.dead ||
          this.P.map !== this.mapId ||
          this.P.mounted
        ) {
          if (this.leap?.plan) {
            this.endLeap();
          }
          return;
        }
        let r = this.index.skillAnims?.[this.pc?.skeleton] || {},
          l = t.d === Fn.JUMP_LAND ? "land" : "lunge",
          d = r[l === "land" ? br.land : br.clip];
        if (!d) {
          if (this.leap?.plan) {
            this.endLeap();
          }
          return;
        }
        let leap = this.leap;
        if (
          !leap?.plan ||
          Math.abs(leap.start - t.start) > 1 ||
          leap.map !== this.mapId ||
          leap.ver !== this.animVer
        ) {
          this.stopOwnCast();
          leap = this.leap = {
            plan: true,
            start: t.start,
            map: this.mapId,
            ver: (this.animVer = (this.animVer || 0) + 1),
          };
          this.curAnim = "attack";
          this.seq = [];
          this.charge = null;
        }
        if (leap.phase !== l) {
          leap.phase = l;
          leap.loaded = false;
          this.player.rate = 1;
          this.player
            .play(d, true)
            .then(() => {
              if (
                this.leap === leap &&
                leap.phase === l &&
                leap.ver === this.animVer
              ) {
                leap.loaded = true;
                this.seekLeap(this.player, this.jumpAt(this.P));
              }
            })
            .catch(() => {
              if (this.leap === leap && leap.phase === l) {
                this.endLeap();
              }
            });
        }
        if (leap.loaded) {
          this.seekLeap(this.player, t);
        }
        return;
      }
      let leap = this.leap;
      if (!leap) return;
      if (
        leap.ver !== this.animVer ||
        this.curAnim !== "attack" ||
        this.P.dead
      ) {
        this.leap = null;
        return;
      }
      let player = this.player;
      if (leap.phase === "lunge") {
        if (n < leap.landAt) return;
        leap.phase = "land";
        if (!leap.land) return this.endLeap();
        player
          .play(leap.land, true)
          .then(() => {
            if (this.leap === leap) {
              player.rate = 1;
            }
          })
          .catch(() => this.endLeap());
      } else n >= leap.until && this.endLeap();
    },
    seekLeap(n, t) {
      if (!n?.anim || !t) return;
      let o = n.anim.ms * (n.anim.nf - 1);
      n.rate = 1;
      n.t = Math.min(
        o,
        (Math.max(0, t.d === Fn.JUMP_FLY ? t.elapsed : t.f) * 1e3) / 18,
      );
    },
    endLeap() {
      let leap = this.leap;
      this.leap = null;
      if (
        (!leap || leap.ver === this.animVer) &&
        this.curAnim === "attack" &&
        !this.P.dead
      ) {
        this.playerAnim(this.P.moving ? this.moveKind() : "stand", true);
      }
    },
    chargeVisual(n, t) {
      let charge = this.charge;
      if (!charge) return null;
      let a = Math.min(1, (n - charge.t0) / charge.ms),
        r = charge.plan
          ? Jp(
              charge.plan,
              (n - charge.t0) / (charge.ms / charge.plan.frames),
              Math.hypot(
                charge.to[0] - charge.from[0],
                charge.to[1] - charge.from[1],
              ) * 32,
            )
          : 1 - (1 - a) * (1 - a),
        l = {
          x: charge.from[0] + (charge.to[0] - charge.from[0]) * r,
          y: charge.from[1] + (charge.to[1] - charge.from[1]) * r,
          moving: a < 1,
          hop: (charge.hop || 0) * Math.sin(Math.PI * r),
        };
      return (a >= 1 &&
        Math.hypot(t.x - charge.to[0], t.y - charge.to[1]) < 0.5) ||
        n - charge.t0 > charge.ms + 800
        ? ((this.charge = null), null)
        : l;
    },
    faceAlong(faceT, t, e) {
      let a = e.x * MAP_CELL_SIZE,
        r = e.y * MAP_CELL_SIZE,
        faceFrom = this.faceFrom;
      this.faceFrom = {
        x: a,
        y: r,
      };
      if (!t || !faceFrom) {
        this.faceAcc = null;
        this.faceVel = null;
        this.faceT = 0;
        this.flipSince = 0;
        return;
      }
      let d = Math.min(1, (faceT - (this.faceT || faceT)) / 120);
      this.faceT = faceT;
      let s = (this.faceVel = {
          x: (this.faceVel?.x || 0) * (1 - d) + (a - faceFrom.x) * d,
          y: (this.faceVel?.y || 0) * (1 - d) + (r - faceFrom.y) * d,
        }),
        p = (this.faceAcc = {
          x: (this.faceAcc?.x || 0) + a - faceFrom.x,
          y: (this.faceAcc?.y || 0) + r - faceFrom.y,
        });
      if (Math.hypot(p.x, p.y) < 6 || Math.hypot(s.x, s.y) < 0.001) return;
      let h = s,
        g = this.player.group.rotation.y,
        u = [-Math.sin(g), -Math.cos(g) * 2],
        c = Math.hypot(h.x, h.y);
      if (
        (u[0] * h.x + u[1] * h.y) / (Math.hypot(u[0], u[1]) * c || 1) <
        -0.5
      ) {
        if (!this.flipSince) {
          this.flipSince = faceT;
          return;
        }
        if (faceT - this.flipSince < 120) return;
      }
      this.flipSince = 0;
      this.faceAcc = null;
      this.face(this.player.group, h.x, h.y / 2);
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
