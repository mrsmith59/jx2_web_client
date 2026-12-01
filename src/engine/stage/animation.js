import {
  _r,
  Tm,
  $m,
  Fn,
  Cm,
  $d,
  eh,
  vs,
  textDecoder,
} from "/src/engine/combat-effects.js";
import { _g } from "/src/engine/stage-overlays.js";
import { NPC_WEAPON_ATTACHMENTS } from "/src/data/npc-attachments.js";
export function createAnimationMethods(StageClass, basePrototype) {
  const methods = {
    moveClipRate(n) {
      let e = this.P,
        o = _r.base || {
          walk: 5,
          run: 14,
        },
        a = this.game.state?.gameSpeed || 1,
        r = e.rates || {
          walk: 5,
          run: 14,
          horse: 14,
        },
        l =
          e.speed ||
          (((e.mounted ? r.horse : n === "run" ? r.run : r.walk) * 18) / 32) *
            this.moveSpeedOf(),
        d =
          l / ((((n === "walk" && !e.mounted ? o.walk : o.run) * 18) / 32) * a),
        s = this.animCandidates(n).find((u) => this.pc?.anims?.[u]),
        p = _r[this.pc?.skeleton]?.[s] ?? 100,
        h = _r.horse?.[s] ?? p,
        g = (u) => Math.min(4, Math.max(0.05, u));
      return {
        rider: g((p / 100) * d),
        horse: g((h / 100) * d),
      };
    },
    serverNow(n) {
      return Date.now() + (this.serverSkew || 0);
    },
    actFrameMs() {
      return 55.55555555555556 / (this.gameSpeed || 1);
    },
    moveSpeedOf() {
      let state = this.game.state;
      return state?.moveSpeed || state?.gameSpeed || this.gameSpeed || 1;
    },
    actLive(n) {
      return !!n && (!n.t1 || this.serverNow() < n.t1);
    },
    actHolds(n) {
      return this.actLive(n) && Tm(n.d);
    },
    jumpAt(n) {
      return $m(n?.act, this.serverNow(), this.actFrameMs());
    },
    pushedMotion(n, t, e, o = false) {
      let r = n?.act,
        l = r?.d;
      if (n?.dead || t.pushMap !== this.mapId) {
        t.pushAct = null;
      }
      t.pushMap = this.mapId;
      if (
        !n?.dead &&
        this.actLive(r) &&
        (l === Fn.KNOCKBACK || l === Fn.KNOCKDOWN)
      ) {
        t.pushAct = r;
      }
      let pushAct = t.pushAct;
      if (
        !pushAct ||
        this.serverNow() - (this.motion?.lag || 0) >= pushAct.t1 ||
        (r && ![Fn.STAND, Fn.MOVE, Fn.KNOCKBACK, Fn.KNOCKDOWN].includes(l))
      )
        return ((t.pushAct = null), null);
      let s = o ? this.motion?.at(e) : this.actorAt(t, e);
      return {
        act: pushAct,
        at: o
          ? s
          : s && {
              x: s[0],
              y: s[1],
            },
      };
    },
    actRow() {
      return this.P?.mounted &&
        this.actTab?.m?.空手 &&
        this.mountBareHands(StageClass.decode(this.game.horseLabel?.() || ""))
        ? this.actTab.m.空手
        : super.actRow();
    },
    animCandidates(n) {
      let e = super.animCandidates(n);
      if (n !== "stand") return e;
      let o = this.actRow?.();
      if (!o) return e;
      let a =
        o[
          Cm({
            combat: this.combatStance,
            alert: Number(this.P?.fight) > 0,
          })
        ];
      return a ? [a, ...e.filter((r) => r !== a)] : e;
    },
    async playerAnim(n, t, e = 0) {
      if (n === "die" && this.curAnim === "die") return;
      let a = await super.playerAnim(n, t, e);
      if ((n === "walk" || n === "run") && this.curAnim === n && this.pc) {
        let { rider, horse } = this.moveClipRate(n);
        this.player.rate = rider;
        if (this.horse) {
          this.horse.rate = this.P.mounted ? horse : 1;
        }
      } else this.horse && this.curAnim === n && (this.horse.rate = 1);
      return a;
    },
    async playSkill(n, t = 0, ...e) {
      let castSpeedPct = this.castSpeedPct,
        castSp1 = this.castSp1,
        castBurstMs = this.castBurstMs;
      if (t > 0) {
        this.swingUntil =
          performance.now() + (castBurstMs > 0 ? Math.min(t, castBurstMs) : t);
      }
      if (t > 0) {
        let s = Number(n?.type),
          p = performance.now();
        this.ownAction = {
          skill: +n?.id || 0,
          type: Number.isFinite(s) ? s : -1,
          es: +n?.es || 0,
          burstEnd: p + Math.max(0, Math.min(t, castBurstMs || 0)),
          end: p + t,
        };
      }
      this.swingLocked =
        t > 0 && ["0", "10"].includes(String(n?.type ?? ""))
          ? performance.now() + t
          : 0;
      let d = await super.playSkill(n, t, ...e);
      if (d && n) {
        this.blurOn(this.player, n.id, t || d);
      }
      if (d && n && this.curAnim === "attack") {
        this.attackHoldUntil = t > 0 ? performance.now() + t : 0;
        let s = this.phaseLoopClip(n);
        if (s && t > 0) {
          this.chargeLoop = {
            file: s.file,
            horseFile: this.index.horse?.anims?.[s.name],
            until: performance.now() + t,
            t0: performance.now(),
            ver: null,
          };
        }
        let p = !s && castBurstMs > 0 ? this.burstFallbackLoop(n) : null;
        if (p) {
          this.chargeLoop = {
            file: p.file,
            horseFile: this.index.horse?.anims?.[p.name],
            until: performance.now() + castBurstMs,
            t0: performance.now(),
            ver: null,
          };
        }
        let h = castSpeedPct || 100;
        if (Math.max(0, +n.type || 0) % 100 === 0 && h < 100) {
          h = 100;
        }
        let g =
          n.basicAction || !((this.P.mounted ? n.aniH : n.ani) || []).length;
        this.player.rate = g
          ? $d
          : Math.min(4, Math.max(0.05, (((n.aniSpd || 100) / 100) * h) / 100));
        if (this.horse) {
          this.horse.rate = this.player.rate;
        }
        let u =
            castSp1 > 0 && castBurstMs > 0
              ? this.skillClips(n, "end", e[0] || 0)
              : [],
          c = false,
          m = (this.P.mounted ? n.aniEndH : n.aniEnd) || [];
        if (
          !u.length &&
          !m.length &&
          castSp1 > 0 &&
          castBurstMs > 0 &&
          t > castBurstMs
        ) {
          let w = this.basicAttackClip();
          if (w) {
            u = [w];
            c = true;
          }
        }
        if (u.length) {
          if (this.seq?.length) {
            this.seq = this.seq.filter(
              (b) => !u.some((v) => v.file === b.file),
            );
          }
          let animVer = this.animVer,
            x = c
              ? $d
              : Math.min(
                  4,
                  Math.max(0.05, (((n.aniSpd || 100) / 100) * castSp1) / 100),
                );
          setTimeout(async () => {
            if (!(
              animVer !== this.animVer ||
              this.curAnim !== "attack" ||
              !this.player
            )) {
              await this.player.play(u[0].file, true);
              this.player.rate = x;
              if (this.horse) {
                this.horse.rate = x;
              }
            }
          }, castBurstMs);
        }
        let f = eh(n, {
          castMs: t,
          burstMs: castBurstMs,
          loop: !!s,
          end: u.length > 0,
        });
        if (f > 0) {
          let animVer = this.animVer;
          setTimeout(() => {
            let b = this.P;
            if (!(
              animVer !== this.animVer ||
              this.curAnim !== "attack" ||
              !this.player ||
              this.player.finished ||
              this.chargeLoop ||
              !b ||
              b.dead
            )) {
              this.seq = [];
              this.playerAnim(
                b.moving ? this.moveKind() : b.sit ? "sit" : "stand",
                true,
              );
            }
          }, f);
        }
      }
      return d;
    },
    async reactAnim(n, t = false) {
      if (
        !(!t && (vs(this.ownCtl) || this.actHolds(this.P?.act))) &&
        !(!t && this.visMoving && !this.P?.blocked) &&
        !(
          !t &&
          (n === "被击" || n === "格挡") &&
          (vs(this.ownCtl) ||
            (this.actLive(this.P?.act) &&
              (this.P.act.d === Fn.KNOCKDOWN || this.P.act.d === Fn.GETUP)))
        )
      ) {
        if (t) {
          let o = this.pc?.anims?.[this.actRow()?.[n]];
          return !o || this.P?.dead
            ? void 0
            : (this.stopOwnCast(),
              (this.charge = null),
              (this.correction = null),
              (this.curAnim = "react"),
              (this.animVer = (this.animVer || 0) + 1),
              (this.seq = []),
              (this.player.rate = 1),
              this.player.play(o, true));
        }
        return super.reactAnim(n, t);
      }
    },
    clipSkillOf(n) {
      let e = this.game.skillTable?.get(+n);
      if (!e || (e.ani || []).length || (e.aniH || []).length) return +n;
      if (!this._subParents) {
        this._subParents = new Map();
        for (let [o, a] of Object.entries(this.game.skillDeps?.dep || {}))
          for (let r of a.sub || [])
            r &&
              +r != +o &&
              !this._subParents.has(+r) &&
              this._subParents.set(+r, +o);
      }
      return this._subParents.get(+n) || +n;
    },
    isFollowUp(n, t = null) {
      if (!this._followUps) {
        this._followUps = new Map();
        for (let [l, d] of Object.entries(this.game.skillDeps?.dep || {}))
          for (let s of [d.next, d.follow])
            s &&
              +s != +l &&
              (
                this._followUps.get(+s) || this._followUps.set(+s, []).get(+s)
              ).push(+l);
      }
      let o = this._followUps.get(+n);
      if (!o) return false;
      if (t) return !t.lone;
      let a = this.game.player?.skills,
        r = (l) => +(a?.get?.(l) || 0);
      return !(r(+n) > 0 && !o.some((l) => r(l) > 0));
    },
    preloadModels(n, prewarmMap) {
      let o = this.player?.constructor;
      if (!o || !Array.isArray(n)) return;
      this.prewarmMap = prewarmMap;
      this.modelPrewarmer ||= _g({
        current: () => this.mapId === this.prewarmMap,
        priority: (r) => {
          let d = 1 / 0;
          for (let s of this.game.npcs.values())
            s.map === this.mapId &&
              s.template === r.template &&
              (d = Math.min(
                d,
                Math.hypot(s.x * 32 - this.cam.x, s.y * 16 - this.cam.y),
              ));
          return d;
        },
        load: async ({ info }, l) => {
          let s = Object.assign(new o(), {
            castShadow: false,
            iso: true,
          });
          try {
            await s.setParts(info.meshes || [info.mesh]);
            if (
              !l() ||
              (info.anims?.walk && (await s.play(info.anims.walk)),
              info.anims?.stand && (await s.play(info.anims.stand)),
              !l())
            )
              return;
            s.update(0);
            this.scene.add(s.group);
            await this.warmGpu(s.group);
          } finally {
            this.scene.remove(s.group);
            for (let p of s.parts || []) p.geo.dispose();
          }
        },
      });
      let a = [];
      for (let [r, l] of n) {
        let d = this.index.npcTemplates?.[r];
        if (!d && l)
          try {
            d = textDecoder.decode(Uint8Array.from(l, (p) => p.charCodeAt(0)));
          } catch {}
        let s = d && this.index.npcs?.[d];
        if (s) {
          a.push({
            key: d,
            template: r,
            info: s,
          });
        }
      }
      this.modelPrewarmer.start(a);
    },
    queueActorGpu(n) {
      return new Promise((t, e) => {
        (this.actorGpuJobs ||= []).push(() => {
          try {
            t(n());
          } catch (error) {
            e(error);
          }
        });
      });
    },
    async warmGpu(n) {
      if (!(!n || !this.renderer)) {
        n.traverse((e) => e.layers?.set(31));
        try {
          let e = new Set();
          n.traverse((a) => {
            let material = a.material;
            for (let d of Array.isArray(material)
              ? material
              : material
                ? [material]
                : [])
              for (let s of ["map", "alphaMap", "emissiveMap"])
                d[s]?.isTexture && e.add(d[s]);
          });
          await Promise.all(
            [...e].map(async (a) => {
              let l = performance.now() + 3e3;
              for (
                a.userData?.loaded &&
                (await Promise.race([
                  a.userData.loaded,
                  new Promise((p) => setTimeout(p, 3e3)),
                ]));
                !a.image?.width && n.parent && performance.now() < l;
              )
                await new Promise((p) => setTimeout(p, 40));
              try {
                if (a.image?.decode) {
                  await Promise.race([
                    a.image.decode(),
                    new Promise((p) => setTimeout(p, 1500)),
                  ]);
                }
              } catch {}
              if (!a.image?.width || !n.parent) return;
              let d = this.renderer.properties?.get(a);
              if (d?.__webglTexture && d.__version === a.version) return;
              let s = (this.actorTextures ||= new WeakMap());
              if (!s.has(a)) {
                let p = Promise.resolve(
                  this.queueActorGpu(() => this.renderer.initTexture(a)),
                ).finally(() => s.delete(a));
                s.set(a, p);
              }
              await s.get(a);
            }),
          );
          let { compile } = await this.queueActorGpu(() => ({
            compile: n.parent
              ? this.renderer.compileAsync?.(n, this.camera, this.scene)
              : void 0,
          }));
          if (compile) {
            await Promise.race([
              compile,
              new Promise((a) => setTimeout(a, 2e3)),
            ]);
          }
        } catch {
        } finally {
          await this.queueActorGpu(() => {
            if (n.parent) {
              n.traverse((o) => o.layers?.set(0));
            }
          });
        }
      }
    },
    async spawnNpc(n) {
      if (this.npcs.has(n.idx)) return;
      this.spawnCount = (this.spawnCount || 0) + 1;
      if (n.player) return this.spawnPlayer(n);
      let e = super.spawnNpc(n),
        o = this.npcs.get(n.idx);
      await e;
      if (!o?.ch) return;
      let { ch: a } = o;
      if (this.npcs.get(n.idx) !== o) {
        if (a.group.parent) {
          this.dropBody(a);
        }
        if (o.shadow?.parent) {
          this.scene.remove(o.shadow);
        }
        return;
      }
      o.ready = false;
      this.scene.remove(a.group);
      try {
        let r = this.game.npcTable?.get(n.template)?.cols?.[10],
          l =
            this.index.npcTemplates?.[n.template] ||
            (r &&
              textDecoder.decode(Uint8Array.from(r, (s) => s.charCodeAt(0))));
        o.unseen = !!l?.startsWith("透明人");
        let d = l && NPC_WEAPON_ATTACHMENTS[l];
        if (d) {
          o.weapons = d;
          await a.setAttachments(
            d.map(([s, p]) => ({
              file: s,
              bone: p,
            })),
          );
          for (let [s, p] of a.attach.entries()) {
            let h = new p.part.mesh.matrix.constructor();
            if (d[s]?.[2]) {
              h.fromArray(d[s][2]);
            } else {
              h.makeRotationX(Math.PI / 2);
            }
            p.adj = h;
          }
        }
      } finally {
        if (this.npcs.get(n.idx) === o) {
          this.scene.add(a.group);
          a.update(0);
          await this.warmGpu(a.group);
          if (this.npcs.get(n.idx) === o) {
            o.ready = true;
          }
        }
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
