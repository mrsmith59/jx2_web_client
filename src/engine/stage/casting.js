import {
  SkillWordSprites,
  Rr,
  nh,
  El,
  jl,
  vs,
  wd,
  Yp,
  Fn,
  cv,
  nm,
  $d,
  eh,
  Cl,
  vd,
  vm,
  yr,
} from "/src/engine/combat-effects.js";
import { Ep, $g, jp, mr, ms, Wo, td, Hp } from "/src/engine/texture-frames.js";
import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
export function createCastingMethods(StageClass, basePrototype) {
  const methods = {
    get words() {
      return (this._words ||= ((t) => {
        t.load();
        return t;
      })(new SkillWordSprites()));
    },
    showSubSkillName(n) {
      let e = this._words || this.words;
      if (!e.ready || !e.nameFor(n.skill)) return;
      let o = n.relayed ? this.npcs.get(-(1e6 + n.from)) : null;
      if (!(n.relayed && !(o?.ready && o.ch))) {
        e.showName(n.skill, o);
      }
    },
    showSkillWords(n, t) {
      if (!t?.words?.length) return;
      let o = n ? n.castSerial : this.castSerial,
        a = n
          ? () => n.castSerial === o && n.ready && !!n.ch
          : () => this.castSerial === o && !this.P?.dead;
      this.words.schedule(t.skill, t.words, n || null, a);
    },
    remoteSkillClip(n, t, e = false, o = "burst", a = null) {
      let l = this.game.skillTable?.get(t),
        d =
          this.index.chars[n.look?.type] || Object.values(this.index.chars)[0];
      if (!l || !d) return null;
      let decode = StageClass.decode,
        p = n.gear?.weapon ? decode(n.gear.weapon.w) : "空手",
        h = this.actTab?.u || {},
        g = h[p];
      if (!g) {
        let b = p.replace(/\d+[a-z]*$/, ""),
          v = b && Object.keys(h).find((y) => y.startsWith(b));
        g = v ? h[v] : h.空手;
      }
      let u = (g?.普通站立 || "空手普通站立").replace("普通站立", ""),
        c = (p.match(/(刀|棍|剑|笔|枪|弓)/) || [])[1] || "",
        m = Rr(this.index.skillAnims?.[d.skeleton], d.anims),
        f = this.basicClassOf(n.gear?.weapon?.d ?? nh[c]),
        w = StageClass.weaponKeyClass(n.gear?.weapon?.w);
      if (o === "basic")
        return n.mounted
          ? null
          : El(
              false,
              {
                P: u,
                sub: c,
                key: w,
                act: u,
                basic: f,
              },
              m,
            )?.file || null;
      let x = jl(l, {
        kind: o === "loop" || o === "fbloop" ? "burst" : o,
        mounted: !!n.mounted,
        weapon: {
          P: u,
          sub: c,
          key: w,
          act: u,
          basic: f,
        },
        other: e,
        has: m,
        byWeapon: false,
      });
      return o === "fbloop"
        ? (x.fallbackLoop && x.clips[0]?.file) || null
        : (a &&
            (a.name = (o === "loop" ? x.loop?.name : x.clips[0]?.name) || null),
          (o === "loop" ? x.loop?.file : x.clips[0]?.file) || null);
    },
    remoteInterrupt(n) {
      let e = this.npcs.get(-(1e6 + n.from));
      if (!e) return;
      Ep(e);
      let o = e.ch?.anim;
      if (n.skip && e.curAnim === "attack" && o && e.ch.once) {
        e.ch.t = o.ms * (o.nf - 1);
        e.attackHoldUntil = Math.min(
          e.attackHoldUntil || 0,
          performance.now() + 600,
        );
        e.actionSerial = (e.actionSerial || 0) + 1;
        return;
      }
      this.stopActorCast(e);
    },
    stopActorCast(n) {
      n.castSerial = (n.castSerial || 0) + 1;
      n.attackHoldUntil = 0;
      n.actionSerial = (n.actionSerial || 0) + 1;
      if (["attack", "hit", "knock"].includes(n.curAnim)) {
        if (n.curAnim === "knock") {
          n.knock = null;
        }
        n.curAnim = null;
      }
    },
    stopOwnCast() {
      this.castSerial = (this.castSerial || 0) + 1;
      this.castGuess = null;
      this.seq = [];
      this.leap = null;
      this.charge = null;
      this.cutShots();
      this.cutSwing(true);
    },
    blockedHurts(n = this.P) {
      let e = this.ownCtl || {};
      return !n.act && !vs(e) && !e.fetter;
    },
    ownCastStops(n = this.P) {
      let e = wd(n.effects, this.serverNow());
      if (n.dead) {
        if (!this.deadSeen && this.pc) {
          this.deadSeen = true;
          this.stopOwnCast();
          this.playerAnim("die", true).catch(() => {});
        }
      } else {
        this.deadSeen = false;
        if (
          Yp(this.ownCtl, e) &&
          (this.curAnim === "attack" || this.castGuess)
        ) {
          this.stopOwnCast();
        }
      }
      this.ownCtl = e;
    },
    actorCastStops(n, t, e = this.serverNow()) {
      let a = wd(n.n?.effects || n.n?.player?.effects, e);
      if (
        t
          ? ["attack", "hit", "knock"].includes(n.curAnim)
          : Yp(n.ctl, a) && n.curAnim === "attack"
      ) {
        this.stopActorCast(n);
      }
      n.ctl = a;
      let r = n.n?.player?.act;
      if (
        !t &&
        n.curAnim === "attack" &&
        !n.castWalks &&
        r?.t0 >= n.castAt &&
        (r.d === Fn.MOVE ||
          (r.d === Fn.STAND && n.attackHoldUntil > performance.now()))
      ) {
        this.stopActorCast(n);
      }
    },
    blurOn(n, t, e) {
      let a = cv[+t];
      if (!(!a || !n?.group || this.gfxLow)) {
        (this.blurs ||= new Map()).set(n, {
          n: a[0],
          fade: Math.min(700, Math.max(120, a[1])),
          until: performance.now() + Math.max(300, e || 0),
          at: 0,
          from: null,
          ghosts: this.blurs?.get(n)?.ghosts || [],
        });
      }
    },
    stepBlur(n) {
      if (this.blurs?.size)
        for (let [e, o] of this.blurs) {
          let a = n < o.until && e.group?.parent,
            r = e.group?.position;
          if (
            a &&
            r &&
            (!o.from || Math.hypot(r.x - o.from[0], r.y - o.from[1]) > 6) &&
            n - o.at >= Math.max(30, o.fade / o.n)
          ) {
            o.at = n;
            o.from = [r.x, r.y];
            this.ghostOf(e, o, n);
          }
          for (let l of o.ghosts) {
            let d = 1 - (n - l.t) / o.fade;
            for (let s of l.meshes) s.material.opacity = Math.max(0, 0.42 * d);
            if (d <= 0) {
              this.dropGhost(l);
            }
          }
          o.ghosts = o.ghosts.filter((l) => !l.gone);
          if (!a && !o.ghosts.length) {
            this.blurs.delete(e);
          }
        }
    },
    ghostOf(n, t, e) {
      let a = [];
      n.group.updateMatrixWorld?.(true);
      n.group.traverse((r) => {
        if (
          !r.isSkinnedMesh ||
          !r.visible ||
          !r.skeleton?.boneMatrices ||
          r.userData?.ghost ||
          r.material?.isShadow ||
          r.bindMode !== "detached" ||
          r.matrixAutoUpdate === false
        )
          return;
        let skeleton = r.skeleton,
          s = new skeleton.constructor(skeleton.bones);
        s.boneMatrices = skeleton.boneMatrices.slice();
        s.update = function () {
          if (this.boneTexture) {
            this.boneTexture.needsUpdate = true;
          }
        };
        let p = r.material.clone();
        p.transparent = true;
        p.depthWrite = false;
        p.opacity = 0.42;
        let h = new r.constructor(r.geometry, p);
        h.bindMode = "detached";
        h.bind(s, r.bindMatrix.clone());
        h.frustumCulled = false;
        h.renderOrder = (r.renderOrder || 0) - 1;
        h.matrixAutoUpdate = false;
        h.matrix.copy(r.matrixWorld);
        h.userData.ghost = true;
        this.scene.add(h);
        a.push(h);
      });
      if (!!a.length)
        for (
          t.ghosts.push({
            t: e,
            meshes: a,
          });
          t.ghosts.length > t.n;
        )
          this.dropGhost(t.ghosts.shift());
    },
    dropGhost(n) {
      if (!n.gone) {
        n.gone = true;
        for (let e of n.meshes)
          (this.scene.remove(e),
            e.material.dispose(),
            e.skeleton?.boneTexture?.dispose?.());
      }
    },
    get ownSpot() {
      return (
        this.pos && {
          idx: -(1e6 + this.game.state?.zid),
          sx: this.pos.x,
          sy: this.pos.y / 2,
        }
      );
    },
    remoteCast(n) {
      n = nm(n, this.npcs, this.ownSpot);
      if (Array.isArray(n.origin)) {
        this.remoteOriginCast(n);
        return;
      }
      let e = this.npcs.get(-(1e6 + n.from));
      this.preloadSkillFx(n.skill);
      if (n.pierce != null) {
        (this.remotePierce ||= new Map()).set(+n.skill, !!n.pierce);
      }
      {
        let f = e?.n?.player,
          w = this.game.skillDeps?.dep?.[n.skill];
        if (f)
          for (let x of [w?.next, w?.follow])
            x && this.warmClip(this.remoteSkillClip(f, x, !!n.target));
      }
      if (!e?.ready || !e.ch) return;
      this.showSubSkillName({
        skill: n.chieu || n.skill,
        relayed: true,
        from: n.from,
      });
      let o = this.clipSkillOf(n.skill),
        player = e.n.player,
        r = this.game.skillTable?.get(o),
        l = this.isFollowUp(o, n) && !$g(this.game.skillDeps?.dep, o);
      if (!l) {
        e.actionSerial = (e.actionSerial || 0) + 1;
      }
      this.remoteCastSound(e, n);
      let d = r ? (player.mounted ? r.aniH : r.ani) || [] : null,
        s = {},
        p = this.remoteSkillClip(player, o, !!n.target, "burst", s),
        h = !!(d && !d.length),
        g =
          h &&
          !player.mounted &&
          n.burst > 0 &&
          String(r?.type) !== "10" &&
          !this.isFollowUp(o, n),
        u = !(n.speed === 0 || (h && !g) || (!p && this.isFollowUp(o, n))),
        c = u
          ? g
            ? this.remoteSkillClip(player, o, false, "basic")
            : p || e.info?.anims?.attack
          : null;
      e.combatStance = true;
      if (c) {
        e.curAnim = "attack";
        e.attackName = c === p ? s.name : null;
        e.ch.rate = g
          ? $d
          : Math.min(
              4,
              Math.max(
                0.05,
                (((r?.aniSpd || 100) / 100) * (n.speed || 100)) / 100,
              ),
            );
        e.ch.play(c, true);
        e.attackHoldUntil = performance.now() + (n.cast || 0);
        e.castAt = this.serverNow();
        e.castWalks = String(r?.type) === "20";
        this.blurOn(e.ch, o, n.cast || 0);
        let f = (e.castSerial = (e.castSerial || 0) + 1),
          w = r
            ? eh(r, {
                castMs: n.cast,
                burstMs: n.burst,
                end: !!(player.mounted ? r.aniEndH : r.aniEnd)?.length,
                loop: String(d?.[0] || "").startsWith(":"),
              })
            : 0;
        if (w > 0) {
          setTimeout(() => {
            if (
              e.castSerial === f &&
              e.curAnim === "attack" &&
              !e.ch.finished
            ) {
              e.curAnim = null;
            }
          }, w);
        }
        let x = String(d?.[0] || "").startsWith(":"),
          b = {},
          v =
            g || c !== p
              ? null
              : x
                ? this.remoteSkillClip(player, o, !!n.target, "loop", b)
                : this.remoteSkillClip(player, o, !!n.target, "fbloop");
        if (v && n.burst > 0) {
          this.warmClip(v);
          let $ = performance.now() + n.burst,
            M = () => {
              if (!(
                e.castSerial !== f ||
                e.curAnim !== "attack" ||
                !e.ready ||
                !e.ch ||
                performance.now() >= $ ||
                (e.ch.finished &&
                  (b.name && (e.attackName = b.name),
                  e.ch.play(v, !x).catch?.(() => {}),
                  x))
              )) {
                setTimeout(M, 40);
              }
            };
          setTimeout(M, 40);
        }
        let y = r ? (player.mounted ? r.aniEndH : r.aniEnd) || [] : [],
          k = !y.length && !player.mounted && n.cast > n.burst,
          C = {},
          T =
            n.burst > 0 && n.sp1 > 0
              ? y.length
                ? this.remoteSkillClip(player, o, !!n.target, "end", C)
                : k
                  ? this.remoteSkillClip(player, o, false, "basic")
                  : null
              : null;
        if (T && (T !== c || n.cast > n.burst)) {
          setTimeout(() => {
            if (!(
              e.castSerial !== f ||
              e.curAnim !== "attack" ||
              !e.ready ||
              !e.ch
            )) {
              e.ch.rate = k
                ? $d
                : Math.min(
                    4,
                    Math.max(0.05, (((r?.aniSpd || 100) / 100) * n.sp1) / 100),
                  );
              e.attackName = C.name || null;
              e.ch.play(T, true);
            }
          }, n.burst);
        }
      } else l || (e.castSerial = (e.castSerial || 0) + 1);
      if (n.words?.length) {
        this.showSkillWords(e, n);
      }
      let m = Cl(n.target, this.npcs, this.ownSpot);
      if (!l || c) {
        if (m?.sx !== void 0) {
          this.face(e.ch.group, m.sx - e.sx, m.sy - e.sy);
        } else {
          if (Number.isFinite(n.x)) {
            this.face(
              e.ch.group,
              n.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2 - e.sx,
              (n.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2 - e.sy,
            );
          }
        }
      }
      this.remoteCastFx(e, n, m);
    },
    npcCast(n) {
      let e = this.npcs.get(n.idx);
      if (!e?.ready || !n.skill) return;
      this.preloadSkillFx(n.skill);
      this.remoteCastSound(e, n);
      this.npcPlay(e, "attack", true);
      let o = n.target ? this.npcs.get(n.target) : null,
        a = o?.sx ?? n.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        r = o?.sy ?? (n.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      if (e.ch?.group) {
        this.face(e.ch.group, a - e.sx, r - e.sy);
      }
      let l = {
        ...n,
        target: 0,
        x: (a - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
        y: (r * 2 - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
      };
      this.remoteCastFx(e, l, null);
    },
    remoteCastSound(n, t) {
      let gameAudio = window.gameAudio;
      if (!gameAudio?.skill || n.sx === void 0) return;
      let { cells, dx: r } = this.soundPlace(n.sx, n.sy);
      gameAudio.skill(
        t.skill,
        "burst",
        cells,
        t.cast || 0,
        gameAudio.castToken,
        t.speed,
        true,
        r,
      );
      if (vd(t.skill)) {
        let l = Cl(t.target, this.npcs, this.ownSpot),
          d = Number.isFinite(t.x)
            ? {
                sx: t.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
                sy: (t.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
              }
            : l || n;
        this.playVacKicks(gameAudio, t.skill, t.delay, t.waits, d, n);
      } else
        setTimeout(
          () =>
            gameAudio.skill(
              t.skill,
              "fly",
              cells,
              0,
              gameAudio.castToken,
              null,
              true,
              r,
            ),
          Math.max(0, t.delay || 0),
        );
    },
    playVacKicks(n, t, e, o, a, r = null) {
      let d = n?.entry?.(t)?.fly;
      if (!d || !n.playAt) return;
      let s = jp(r || this),
        p = () => {
          if (s() || (r ? !r.ready : this.P.dead)) return;
          let { cells, dx: u } = this.soundPlace(a.sx, a.sy);
          n.playAt(d, cells, u, 0);
        };
      for (let h of o?.length ? o : [0]) {
        let g = Math.max(0, e || 0) + Math.max(0, h || 0);
        if (g > 0) {
          setTimeout(p, g);
        } else {
          p();
        }
      }
    },
    get vanishNames() {
      let t = window.gameAudio?.data?.skill;
      return (this._vanishNames ||=
        this.sfxData?.skills && t ? vm(this.sfxData.skills, t) : null);
    },
    soundPlace(n, t) {
      let o = n - this.pos.x,
        a = (t - this.pos.y / 2) * 2;
      return {
        cells: Math.hypot(o, a) / MAP_CELL_SIZE,
        dx: o / MAP_CELL_SIZE,
      };
    },
    remoteCastFx(n, t, e) {
      if (this.othersHidden("fx")) return;
      let skill = t.skill,
        r = this.fxOf(skill);
      if (!r) return;
      (this.remoteShots ||= new Map()).set(+skill, {
        at: performance.now(),
        n: Math.max(1, t.missiles || 1),
        waits: t.waits,
        ref: t.form?.ref,
      });
      let l = this.game.combat.skillInfo(skill),
        d = t.delay ?? l?.delay ?? 0,
        s = n.n.idx,
        p = l?.s?.mw ? d / l.s.mw : 55.55555555555556 / (this.gameSpeed || 1),
        h = (n.h || 88) * 0.5,
        g = (M, E) => (M > 30 ? setTimeout(E, M) : E()),
        u = t.channel ? Math.max(1, t.missiles || 1) : 1,
        c = t.channel ? t.channel / u : 0,
        m = Math.max(0.05, (t.speed || 100) / 100),
        f = 55.55555555555556 / (this.gameSpeed || 1),
        actionSerial = n.actionSerial;
      (r.b || []).forEach((M, E) => {
        let P = r.bw?.[E] || 0,
          q = t.channel ? (P > 0 ? P * p : d) : Math.trunc(Math.abs(P) / m) * f,
          N = P < 0 && !t.channel ? (t.burst || 0) - q : 0;
        if (P < 0 && !t.channel && N <= 0) return;
        let D =
          N > 0
            ? {
                loop: true,
                ms: N,
                action: {
                  actor: n,
                  serial: actionSerial,
                },
              }
            : {};
        for (let V = 0; V < u; V++)
          g(
            q + V * c,
            () =>
              n.ready &&
              (!N || n.actionSerial === actionSerial) &&
              this.playSfx(M, n.sx, n.sy, h, {
                followNpc: s,
                actor: true,
                attach: r.bp?.[E] || 0,
                ...D,
              }),
          );
      });
      let x = r.m?.type === 0 && r.m?.speed === 0 && !!r.m?.auto,
        b,
        v;
      if (e?.sx !== void 0) {
        b = e.sx;
        v = e.sy;
      } else {
        if (Number.isFinite(t.x)) {
          b = t.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2;
          v = (t.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
        }
      }
      let y = t.form?.msl,
        k =
          !x &&
          r.m &&
          (y?.speed ?? r.m.speed) === 0 &&
          (r.fly || []).length > 0,
        C = t.form?.move || y?.move || r.m?.move || 0,
        T = y?.speed ?? r.m?.speed ?? 0,
        $ =
          !x &&
          r.m &&
          (r.fly || []).length > 0 &&
          C !== 0 &&
          (C === 3 || T < 0);
      if (!(!$ && !x && b !== void 0 && n.ready && this.remoteSpawn(t, n, e))) {
        g(d, () => {
          if (!n.ready) return;
          let E = n.sx,
            S = n.sy;
          if ($) {
            let D = {
                ...r.m,
                ...(y || {}),
                rangeW: y?.collideW ?? r.m.rangeW,
                rangeH: y?.collideH ?? r.m.rangeH,
              },
              V = n.ch?.group?.rotation.y || 0,
              ft = b !== void 0 ? mr(b - E, (v - S) * 2) : -1;
            if (ft < 0) {
              ft = mr(-Math.sin(V) * 100, -Math.cos(V) * 100);
            }
            if (C === 2) {
              ft = (ft + 32) % 64;
            }
            let Q = 55.55555555555556 / (this.gameSpeed || 1),
              X = Math.max(0, (D.height || 0) * 0.5 * 0.866 * yr);
            this.flyPath(r, {
              x: E,
              y: S,
              d: Math.max(0, ft),
              m: D,
              h: X,
              frame: Q,
              serial: void 0,
              pierce: !!t.pierce,
              track: C === 3 ? t.form?.track || 9 : 0,
              target: e?.n?.idx ?? (t.target || 0),
              self: !!e?.self,
            });
            return;
          }
          if (k) {
            let D = 55.55555555555556 / (this.gameSpeed || 1),
              V = y || r.m,
              ft = b ?? E,
              Q = v ?? S,
              X = Math.max(0, (V.height || 0) * 0.5 * 0.866 * yr),
              lt = Math.max(120, (V.life || 8) * D),
              jt = Math.max(1, t.missiles || 1),
              _t = C !== 0 && b !== void 0 ? mr(b - E, (v - S) * 2) : -1,
              st =
                _t >= 0
                  ? {
                      dir: [ms[_t], Wo[_t]],
                    }
                  : {},
              ot =
                jt > 1
                  ? td(
                      t.form?.form || 0,
                      jt,
                      t.params?.p1 || 0,
                      t.params?.p2 || 0,
                      0,
                    )
                  : [
                      {
                        x: 0,
                        y: 0,
                      },
                    ];
            for (let xt of r.fly || []) {
              let I = this.sfxData?.sfx?.[xt]?.dur || 0,
                A = (r.vanish || []).length || !I ? lt : Math.ceil(lt / I) * I;
              ot.forEach((B, j) =>
                g(j * (t.channel ? c : 0), () =>
                  this.playSfx(xt, ft + B.x, Q + B.y / 2, X, {
                    actor: true,
                    loop: A > I,
                    ms: A,
                    missile: +skill,
                    ...st,
                  }),
                ),
              );
            }
            if ((r.vanish || []).length) {
              setTimeout(
                () => {
                  for (let I of r.vanish)
                    for (let A of ot)
                      this.playSfx(I, ft + A.x, Q + A.y / 2, X, {
                        actor: true,
                      });
                },
                (r.fly || []).length ? lt : 0,
              );
            }
            return;
          }
          let P =
            x && b !== void 0 && this.game.skillTable?.get(skill)?.ref === 1;
          if (x)
            for (let D of r.vanish || [])
              this.playSfx(D, P ? b : E, P ? v : S, 0, {});
          let q = T > 0 && C !== 0 ? T : 0,
            N = 55.55555555555556 / (this.gameSpeed || 1);
          if (b !== void 0) {
            let D = Hp({
              x: E,
              y: S,
              tx: b,
              ty: v,
              speed: q,
              frame: N,
              pierce: !!t.pierce,
              reach: t.reach || 0,
              flightMs: t.flightMs || 0,
            });
            if (!x)
              for (let V of r.fly || [])
                this.playSfx(V, E, S, h, {
                  to: D.to,
                  ms: D.ms,
                });
            if (!e) {
              g(D.ms, () => {
                for (let ft of [...(r.hit || []), ...(x ? [] : r.vanish || [])])
                  this.playSfx(ft, b, v, 40, {
                    actor: true,
                  });
              });
            }
          } else {
            (r.t || []).forEach((Q, X) =>
              this.playSfx(Q, E, S, h * 0.6, {
                followNpc: s,
                actor: true,
                attach: r.tp?.[X] || 0,
              }),
            );
            let D = n.ch?.group?.rotation.y || 0,
              V = q
                ? t.reach > 0
                  ? t.reach
                  : q * ((y?.life ?? r.m?.life) || 8)
                : 220,
              ft = Hp({
                x: E,
                y: S,
                tx: E - Math.sin(D) * V,
                ty: S - (Math.cos(D) * V) / 2,
                speed: q,
                frame: N,
              });
            if (!x)
              for (let Q of r.fly || [])
                this.playSfx(Q, E, S, h, {
                  to: ft.to,
                  ms: q ? ft.ms : 400,
                });
          }
        });
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
