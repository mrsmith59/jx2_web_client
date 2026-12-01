import {
  WorldRenderer,
  Mesh,
  BufferGeometry,
  BufferAttribute,
  MeshBasicMaterial,
  DataTexture,
  Texture,
  MAP_CELL_SIZE,
  Scene,
  OrthographicCamera,
  gloveModelKey,
  WorldMap,
  loadMapMeta,
  WORLD_SCALE,
  decodeLegacyText,
  CompressedTexture,
  loadMapChunk,
} from "/src/engine/assets-renderer.js";
import { NPC_WEAPON_ATTACHMENTS } from "/src/data/npc-attachments.js";
import { resolveMouseAction } from "/src/input/mouse-bindings.js";
import { FrameRateLimiter } from "/src/game/frame-rate.js";
import { createEffectBatchRenderer } from "/src/engine/effect-batching.js";
import {
  sg,
  Ep,
  $g,
  jp,
  mr,
  ms,
  Wo,
  td,
  Hp,
  xg,
  cg,
  fg,
  vg,
  wg,
  Np,
  hg,
  ug,
  Tg,
  kg,
} from "/src/engine/texture-frames.js";
import { createCharacterBatchRenderer } from "/src/engine/character-batching.js";
import {
  mv,
  Km,
  sh,
  ql,
  Pl,
  uv,
  gv,
  Gm,
  _r,
  Tm,
  $m,
  Fn,
  Cm,
  $d,
  eh,
  vs,
  textDecoder,
  I4,
  F4,
  ia,
  oh,
  qm,
  hm,
  br,
  Zp,
  SkillWordSprites,
  Rr,
  nh,
  El,
  jl,
  wd,
  Yp,
  cv,
  nm,
  Cl,
  vd,
  vm,
  yr,
  SkillEffectRenderer,
  Dp,
  ch,
  xm,
  Em,
  Hm,
  Y4,
  Z4,
  Pm,
  Fm,
  nv,
  X4,
  U4,
  ah,
  Bm,
  K4,
  V4,
  z4,
  _m,
  Dm,
  Wm,
  Im,
  tv,
  rv,
  lv,
  Td,
  Sm,
  ImpactParticles,
  CombatTextRenderer,
  Xp,
  Cd,
  Om,
  zm,
  jm,
  j4,
  ev,
  rh,
  dv,
  ov,
  iv,
  _4,
  D4,
  W4,
  Am,
  xv,
  hv,
  Wa,
  R4,
  Md,
  Ad,
  dd,
  pd,
  Ll,
  ni,
  He,
  Mm,
  O4,
  H4,
  E4,
  Jp,
  Rm,
  J4,
  pv,
} from "/src/engine/combat-effects.js";
import {
  _g,
  renderCharacterPreviewCanvas,
  showMapLoading,
  Ig,
  Fg,
  Dg,
} from "/src/engine/stage-overlays.js";
import { TextSpriteCache } from "/src/engine/text-sprites.js";
import { wl, CHAT_FACES } from "/src/ui/chat-faces.js";
import { Xm } from "/src/engine/bow-animation.js";
import { bs, uploadAstcTexture } from "/src/engine/astc-textures.js";
var GameStage = class i extends WorldRenderer {
  constructor(...n) {
    super(...n);
    this.game?.on?.("hitfx", (r) => this.onHitFx(r));
    let e = this.player?.constructor;
    if (
      e?.prototype &&
      !Object.getOwnPropertyDescriptor(e.prototype, "castShadow")
    ) {
      Object.defineProperty(e.prototype, "castShadow", {
        get: () => false,
        set() {},
        configurable: true,
      });
    }
    for (let r of [this.player, this.horse])
      if (r) {
        delete r.castShadow;
        for (let l of r.shadows || []) r.group.remove(l);
        r.shadows = [];
      }
    this.fxBatch = createEffectBatchRenderer(
      this.renderer,
      this.scene,
      {
        Mesh,
        BufferGeometry,
        BufferAttribute,
        MeshBasicMaterial,
        DataTexture,
      },
      {
        enqueue: (r) => this.queueActorGpu(r),
        gpuAnimation: sg(),
      },
    );
    this.charBatch = createCharacterBatchRenderer(this.renderer, this.scene, {
      Mesh,
      BufferGeometry,
      BufferAttribute,
      DataTexture,
      Texture,
    });
    this.fxGpuFormat();
    this.installMapGpu();
    let lctx = this.lctx;
    if (lctx?.measureText) {
      let measureText = lctx.measureText,
        l = new Map();
      lctx.measureText = function (d) {
        let p = this.font + "\0" + d,
          h = l.get(p);
        if (!h) {
          if (l.size > 4e3) {
            l.clear();
          }
          h = measureText.call(this, d);
          l.set(p, h);
        }
        return h;
      };
    }
    this.camZ = mv(Km) ?? 6000;
    this.fitCamera();
    let domElement = this.renderer.domElement;
    this.host?.addEventListener(
      "wheel",
      (r) => {
        if (!(r.target !== domElement || !r.deltaY)) {
          r.preventDefault();
          r.stopPropagation();
          this.zoomStep(r.deltaY < 0 ? 1 : -1);
        }
      },
      {
        capture: true,
        passive: false,
      },
    );
    document.addEventListener("visibilitychange", () => {
      if (!(document.hidden || !this.rafPaused)) {
        this.rafPaused = false;
        this.lastT = performance.now();
        requestAnimationFrame(this.loop);
      }
    });
  }
  ["cameraZ"]() {
    return Math.min(sh(this.vw), Math.max(ql.min, this.camZ));
  }
  ["pcZoom"]() {
    return Pl(Math.min(ql.start, sh(this.vw)));
  }
  ["cameraLift"]() {
    return this.cameraByScreen === false ? 0 : uv;
  }
  ["phoneFarZoom"]() {
    return Math.sqrt((this.vw * this.vh) / gv) || 1;
  }
  ["fitCamera"]() {
    if (this.cameraByScreen === false) {
      if (this.phoneView > 0) {
        this.cam.zoom = this.phoneFarZoom() * this.phoneView;
        this.applyCamera();
      }
      return;
    }
    if (this.camZ !== void 0) {
      this.cam.zoom = Pl(this.cameraZ());
      this.applyCamera();
    }
  }
  ["resize"]() {
    this.applyScale(this.host.clientWidth, this.host.clientHeight);
    super.resize();
    this.fitCamera();
  }
  ["viewCells"]() {
    let t =
      this.cameraByScreen === false ? this.phoneFarZoom() : Pl(sh(this.vw));
    return Math.hypot(
      this.vw / 2 / t / MAP_CELL_SIZE,
      (this.vh / 2 / t + this.cameraLift()) / (MAP_CELL_SIZE / 2),
    );
  }
  ["desktopCamera"]() {
    this.cameraByScreen = true;
    this.fitCamera();
    this.syncSoon?.();
    this.onZoom?.(this.cam.zoom);
    return this.cam.zoom;
  }
  ["setZoom"](n) {
    this.camZ = Math.round(+n > 0 && Number.isFinite(+n) ? Gm(+n) : ql.start);
    this.camZ = this.cameraZ();
    try {
      localStorage.setItem(Km, String(this.camZ));
    } catch {}
    return this.desktopCamera();
  }
  ["zoomStep"](n) {
    return this.setZoom(Pl(Gm(this.cam.zoom) - n * ql.step));
  }
  ["moveClipRate"](n) {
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
      d = l / ((((n === "walk" && !e.mounted ? o.walk : o.run) * 18) / 32) * a),
      s = this.animCandidates(n).find((u) => this.pc?.anims?.[u]),
      p = _r[this.pc?.skeleton]?.[s] ?? 100,
      h = _r.horse?.[s] ?? p,
      g = (u) => Math.min(4, Math.max(0.05, u));
    return {
      rider: g((p / 100) * d),
      horse: g((h / 100) * d),
    };
  }
  ["serverNow"](n) {
    return Date.now() + (this.serverSkew || 0);
  }
  ["actFrameMs"]() {
    return 55.55555555555556 / (this.gameSpeed || 1);
  }
  ["moveSpeedOf"]() {
    let state = this.game.state;
    return state?.moveSpeed || state?.gameSpeed || this.gameSpeed || 1;
  }
  ["actLive"](n) {
    return !!n && (!n.t1 || this.serverNow() < n.t1);
  }
  ["actHolds"](n) {
    return this.actLive(n) && Tm(n.d);
  }
  jumpAt(n) {
    return $m(n?.act, this.serverNow(), this.actFrameMs());
  }
  ["pushedMotion"](n, t, e, o = false) {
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
  }
  actRow() {
    return this.P?.mounted &&
      this.actTab?.m?.空手 &&
      this.mountBareHands(i.decode(this.game.horseLabel?.() || ""))
      ? this.actTab.m.空手
      : super.actRow();
  }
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
  }
  async ["playerAnim"](n, t, e = 0) {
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
  }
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
          this.seq = this.seq.filter((b) => !u.some((v) => v.file === b.file));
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
  }
  async ["reactAnim"](n, t = false) {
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
  }
  ["clipSkillOf"](n) {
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
  }
  ["isFollowUp"](n, t = null) {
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
  }
  ["preloadModels"](n, prewarmMap) {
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
  }
  ["queueActorGpu"](n) {
    return new Promise((t, e) => {
      (this.actorGpuJobs ||= []).push(() => {
        try {
          t(n());
        } catch (error) {
          e(error);
        }
      });
    });
  }
  async ["warmGpu"](n) {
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
          await Promise.race([compile, new Promise((a) => setTimeout(a, 2e3))]);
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
  }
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
          (r && textDecoder.decode(Uint8Array.from(r, (s) => s.charCodeAt(0))));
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
  }
  static ["decode"](n) {
    return n
      ? textDecoder.decode(Uint8Array.from(n, (e) => e.charCodeAt(0)))
      : "";
  }
  ["npcPortrait"](n, t = 112) {
    let o = this.npcs?.get(n);
    if (!o?.ch?.group || !o.ready || o.sx === void 0)
      return Promise.resolve("");
    let a = (this._portraits ||= new Map()),
      r = n + ":" + (o.lookKey || o.n?.type || "");
    if (a.has(r)) return a.get(r);
    let l = new Promise((d) =>
      (this._portraitAsks ||= []).push({
        actor: o,
        size: t,
        resolve: d,
      }),
    );
    a.set(r, l);
    l.then((d) => {
      if (!d) {
        a.delete(r);
      }
    });
    return l;
  }
  ["drawPortraits"]() {
    let _portraitAsks = this._portraitAsks;
    this._portraitAsks = [];
    let renderer = this.renderer,
      domElement = renderer.domElement,
      a = 7,
      r = domElement.width / Math.max(1, this.vw),
      l = [];
    this.scene.traverse((h) => {
      if (h.isLight) {
        h.layers.enable(a);
        l.push(h);
      }
    });
    let color = new MeshBasicMaterial().color,
      s = renderer.getClearAlpha(),
      background = this.scene.background;
    renderer.getClearColor(color);
    this.scene.background = null;
    for (let { actor, size, resolve } of _portraitAsks) {
      let c = actor.ch?.group;
      if (!c) {
        resolve("");
        continue;
      }
      let m = actor.h || 70,
        f = this.camera.clone(),
        w = m * 0.32;
      Object.assign(f, {
        left: -w,
        right: w,
        top: w,
        bottom: -w,
        zoom: 1,
      });
      f.position.x = actor.sx;
      f.position.y = -actor.sy + m * 0.8;
      f.updateProjectionMatrix();
      f.updateMatrixWorld();
      f.layers.set(a);
      c.traverse((b) => b.layers.enable(a));
      let x = Math.round(size * r);
      try {
        renderer.setScissorTest(true);
        renderer.setScissor(0, 0, size, size);
        renderer.setViewport(0, 0, size, size);
        renderer.setClearColor(3026996, 1);
        renderer.clear();
        renderer.render(this.scene, f);
        let b = document.createElement("canvas");
        b.width = b.height = size * 2;
        b.getContext("2d").drawImage(
          domElement,
          0,
          domElement.height - x,
          x,
          x,
          0,
          0,
          b.width,
          b.height,
        );
        resolve(b.toDataURL("image/png"));
      } catch {
        resolve("");
      }
      c.traverse((b) => b.layers.disable(a));
    }
    for (let h of l) h.layers.disable(a);
    this.scene.background = background;
    renderer.setClearColor(color, s);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, this.vw, this.vh);
  }
  drawMirror() {
    let mirror = this.mirror,
      clientWidth = mirror.clientWidth,
      clientHeight = mirror.clientHeight;
    if (!mirror.isConnected) {
      this.mirror = null;
      return;
    }
    this._mirrorTick = !this._mirrorTick;
    if (!clientWidth || !clientHeight || !this._mirrorTick) return;
    let renderer = this.renderer,
      domElement = renderer.domElement,
      l = domElement.width / Math.max(1, this.vw),
      d = this.ph || 88,
      s = d * 0.8,
      p = (this._mirrorCam ||= this.camera.clone());
    p.copy(this.camera);
    Object.assign(p, {
      left: (-s * clientWidth) / clientHeight,
      right: (s * clientWidth) / clientHeight,
      top: s,
      bottom: -s,
      zoom: 1,
    });
    p.position.x = this.pos.x;
    p.position.y = -this.pos.y / 2 + d * 0.55;
    p.updateProjectionMatrix();
    p.updateMatrixWorld();
    let h = Math.round(clientWidth * l),
      g = Math.round(clientHeight * l),
      u = 6;
    if (mirror.width !== h || mirror.height !== g) {
      mirror.width = h;
      mirror.height = g;
    }
    p.layers.set(u);
    let c = [];
    this.scene.traverse((x) => {
      if (x.isLight) {
        x.layers.enable(u);
        c.push(x);
      }
    });
    this.player?.group?.traverse((x) => {
      x.layers.enable(u);
      c.push(x);
    });
    for (let x of this.sfxList)
      if (x.opt?.stateKey?.startsWith("orn:self:"))
        for (let { m } of x.meshes) (m.layers.enable(u), c.push(m));
    let color = new MeshBasicMaterial().color,
      f = renderer.getClearAlpha(),
      background = this.scene.background;
    renderer.getClearColor(color);
    this.scene.background = null;
    try {
      renderer.setScissorTest(true);
      renderer.setScissor(0, 0, clientWidth, clientHeight);
      renderer.setViewport(0, 0, clientWidth, clientHeight);
      if (this.fxBatch) {
        this.fxBatch.on = false;
      }
      renderer.setClearColor(2105893, 1);
      renderer.clear();
      renderer.render(this.scene, p);
      mirror
        .getContext("2d")
        .drawImage(domElement, 0, domElement.height - g, h, g, 0, 0, h, g);
    } catch {}
    if (this.fxBatch) {
      this.fxBatch.on = true;
    }
    for (let x of c) x.layers.disable(u);
    this.scene.background = background;
    renderer.setClearColor(color, f);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, this.vw, this.vh);
  }
  ["previewImage"](n = 220, t = 320) {
    this.characterPreview ||= renderCharacterPreviewCanvas(this, {
      Scene,
      OrthographicCamera,
    });
    return this.characterPreview.picture(n, t);
  }
  ["previewStep"](n) {
    return this.characterPreview?.step(n) || null;
  }
  ["headTop"](n) {
    let e = !n,
      o = e ? this.ph : n.h,
      a = Number.isFinite(o) && o > 0 ? o : e ? 88 : 70;
    if (!e && !n.remote) return a;
    let r = n || this;
    if (r.headFrame === this.labelFrame && Number.isFinite(r.headTopY))
      return r.headTopY;
    let l =
        this.player?.group &&
        (this.headVec ||= this.player.group.position.clone()),
      d = l
        ? this.boneWorld(
            e
              ? {
                  player: true,
                }
              : {
                  npc: n.n.idx,
                },
            I4,
            l,
          )
        : null,
      s = d == null ? NaN : (l.y + d) * F4,
      p = Number.isFinite(s) && s > 0 ? s : a;
    r.headTopY =
      !Number.isFinite(r.headTopY) || Math.abs(p - r.headTopY) > 60
        ? p
        : r.headTopY + (p - r.headTopY) * 0.3;
    r.headFrame = this.labelFrame;
    return r.headTopY;
  }
  labelLift(n) {
    return (
      this.headTop(n) +
      (ia.gap + ia.barH + ia.space + ia.half + (n?.bossBar ? 4 : 0)) /
        this.cam.zoom
    );
  }
  ["nameText"](n, t, e, o, a) {
    let l = this.renderer.getPixelRatio();
    if (!(this.textSprites ||= new TextSpriteCache()).draw(n, t, e, o, a, l)) {
      n.lineJoin = "round";
      n.lineWidth = 3 * l;
      n.strokeStyle = "rgba(0,0,0,.9)";
      n.strokeText(t, e, o);
      n.fillStyle = a;
      n.fillText(t, e, o);
    }
  }
  say(n) {
    let e = String(n?.text || "")
      .replace(/<(?!pic=\d{1,3}>)[^>]*>/g, "")
      .trim();
    if (!e) return;
    let o =
      n.npc !== void 0
        ? n.npc
        : n.self
          ? "self"
          : n.from !== void 0
            ? -(1e6 + n.from)
            : null;
    if (o !== null) {
      (this.bubbles ||= new Map()).set(o, {
        text: e,
        until: performance.now() + 2e4,
      });
    }
  }
  chatting(n) {
    let e = this.bubbles?.get(n);
    return !!(e && e.until > performance.now());
  }
  faceImage(n) {
    let e = (this.faceImgs ??= new Map()),
      o = e.get(n);
    if (!o) {
      o = new Image();
      o.src = wl(n);
      e.set(n, o);
    }
    return o;
  }
  drawBubbles() {
    if (!this.bubbles?.size) return;
    let lctx = this.lctx,
      e = this.renderer.getPixelRatio(),
      zoom = this.cam.zoom,
      a = performance.now(),
      width = this.labels.width;
    lctx.save();
    lctx.font = 12 * e + "px system-ui,sans-serif";
    lctx.textAlign = "left";
    lctx.textBaseline = "middle";
    for (let [l, d] of this.bubbles) {
      if (d.until < a) {
        this.bubbles.delete(l);
        continue;
      }
      let s, p, h;
      if (l === "self") {
        if (this.P.map !== this.mapId) continue;
        s = this.pos.x;
        p = this.pos.y / 2;
        h = this.labelLift(null);
      } else {
        let P = this.npcs.get(l);
        if (!P?.ready || P.sx === void 0 || !P.ch?.group?.visible) continue;
        s = P.sx;
        p = P.sy;
        h = this.labelLift(P);
      }
      let g =
          l === "self"
            ? this.P.name
            : (() => {
                let q = this.npcs.get(l);
                return q?.n?.player?.name || q?.n?.name || "";
              })(),
        u = 180 * e,
        c = lctx.measureText(" ").width,
        m = [],
        f = [],
        w = 0,
        x = false,
        b = (P) =>
          P.pic === void 0
            ? lctx.measureText(P.txt).width
            : (CHAT_FACES.faces[P.pic]?.[2] || 0) * e,
        v = g ? this.text(g) + ":" : "";
      for (let P of (v ? v + " " + d.text : d.text)
        .split(/\s+/)
        .filter(Boolean)) {
        let q = P.split(/<pic=(\d{1,3})>/)
          .map((D, V) =>
            V % 2
              ? {
                  pic: +D,
                }
              : {
                  txt: D,
                },
          )
          .filter((D) =>
            D.pic !== void 0 ? CHAT_FACES.faces[D.pic]?.[2] : D.txt,
          );
        if (!q.length) continue;
        x ||= q.some((D) => D.pic !== void 0);
        let N = q.reduce((D, V) => D + b(V), 0);
        if (f.length && w + c + N > u) {
          m.push([f, w]);
          f = [];
          w = 0;
        }
        if (f.length) {
          f.push({
            txt: " ",
          });
          w += c;
        }
        f.push(...q);
        w += N;
      }
      if (f.length) {
        m.push([f, w]);
      }
      if (m.length > 3) {
        m.length = 3;
        m[2][0].push({
          txt: "…",
        });
        m[2][1] += lctx.measureText("…").width;
      }
      let y = (x ? 21 : 15) * e,
        k = Math.min(u, Math.max(...m.map((P) => P[1]))) + 12 * e,
        C = m.length * y + 8 * e,
        T = ((s - this.cam.x) * zoom + this.vw / 2) * e,
        $ = ((p - h - this.cam.y) * zoom + this.vh / 2) * e + 11 * e;
      if (T < -k || T > width + k || $ < 0) continue;
      let M = $ - C,
        E = Math.min(1, (d.until - a) / 400);
      if (l !== "self") {
        let P = this.npcs.get(l);
        P.tagTop = M;
        P.tagAt = this.labelFrame;
      }
      lctx.globalAlpha = E;
      let S =
        l === "self" || (typeof l === "number" && l <= -1000000)
          ? "#f0f2f4"
          : "#ffe680";
      m.forEach(([P, q], N) => {
        let V = T - Math.min(u, q) / 2,
          ft = M + 4 * e + y * (N + 0.5);
        for (let Q of P) {
          if (Q.pic === void 0) {
            this.nameText(lctx, Q.txt, V, ft, S);
            V += lctx.measureText(Q.txt).width;
            continue;
          }
          let [, , X, lt, jt, _t] = CHAT_FACES.faces[Q.pic],
            st = this.faceImage(Q.pic);
          if (st.complete && st.naturalWidth) {
            lctx.drawImage(
              st,
              (Math.floor(a / _t) % jt) * X,
              0,
              X,
              lt,
              V,
              ft - (lt * e) / 2,
              X * e,
              lt * e,
            );
          }
          V += X * e;
        }
      });
      lctx.globalAlpha = 1;
    }
    lctx.restore();
  }
  ["drawLabels"]() {
    this.labelFrame = (this.labelFrame || 0) + 1;
    let here = this.here,
      e = (o) => o.player?.latent || this.nearHidden(o) || this.npcHidden(o);
    if (here?.some(e)) {
      this.here = here.filter((o) => !e(o));
    }
    try {
      this.drawLabelsSeen();
    } finally {
      this.here = here;
    }
  }
  ["drawLabelsSeen"]() {
    for (let s of this.here || []) {
      let p = this.npcs.get(s.idx);
      if (p) {
        p.bossBar = !!(s.mon?.boss && !s.mon.dead);
      }
    }
    {
      let here = this.here,
        name = this.P.name,
        h = (u) => this.chatting(u.idx),
        g = (u) =>
          u.player &&
          this.npcs.get(u.idx)?.ch?.group?.visible &&
          this.npcs.get(u.idx).ready;
      if (here?.some((u) => u.summon || u.player || h(u))) {
        this.here = here.filter((u) => !u.summon && !h(u) && !g(u));
      }
      if (this.P.map === this.mapId) {
        this.P.name = "";
      }
      try {
        super.drawLabels();
      } finally {
        this.here = here;
        this.P.name = name;
      }
    }
    this.drawPkNames();
    this.drawSummonNames();
    this._words?.draw(
      this.lctx,
      this.cam,
      this.vw,
      this.vh,
      this.renderer.getPixelRatio(),
      (s) =>
        s
          ? s.ready && s.sx !== void 0
            ? [s.sx, s.sy, this.labelLift(s), this.headTop(s) * 0.75]
            : null
          : [
              this.pos.x,
              this.pos.y / 2,
              this.labelLift(null),
              this.headTop(null) * 0.75,
            ],
    );
    this._blood?.draw(this.lctx, this.renderer.getPixelRatio(), (s) =>
      this.floatBase(s),
    );
    this._pk?.draw(this.lctx, this.renderer.getPixelRatio(), (s) =>
      this.floatBase(s),
    );
    let lctx = this.lctx,
      e = this.renderer.getPixelRatio(),
      zoom = this.cam.zoom,
      width = this.labels.width,
      height = this.labels.height,
      l = (s, p, h, g, u, c, m = null) => {
        if (!(u > 0)) return;
        let w = ((s - this.cam.x) * zoom + this.vw / 2) * e,
          x =
            ((p - h - this.cam.y) * zoom + this.vh / 2) * e +
            (ia.half + ia.space) * e;
        if (w < -50 || x < -50 || w > width + 50 || x > height + 50) return;
        let b = (c === "boss" ? oh.w : ia.barW) * e,
          v = (c === "boss" ? oh.h : ia.barH) * e,
          y = Math.max(0, Math.min(1, g / u));
        if (c === "boss") {
          lctx.fillStyle = "#a0a0a0";
          lctx.fillRect(w - b / 2, x, b, v);
          lctx.fillStyle = qm(y, 0, 0);
          lctx.fillRect(w - b / 2, x, b * y, v);
          return;
        }
        if (m) {
          lctx.fillStyle = "#a0a0a0";
          lctx.fillRect(w - b / 2, x, b, v);
          lctx.fillStyle = qm(y, Number(m.mode) || 0, Number(m.pkValue) || 0);
          lctx.fillRect(w - b / 2, x, b * y, v);
          return;
        }
        lctx.fillStyle = "rgba(0,0,0,.75)";
        lctx.fillRect(w - b / 2 - e, x - e, b + 2 * e, v + 2 * e);
        lctx.fillStyle =
          c === "self" ? "#3ddc5a" : c === "boss" ? "#ff9f1a" : "#ff4d4d";
        lctx.fillRect(w - b / 2, x, b * y, v);
      };
    for (let s of this.here || []) {
      if (s.wall?.max > 0 && s.map === this.mapId) {
        let g = (s.fx ?? s.x) * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
          u = ((s.fy ?? s.y) * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
        l(g, u, this.labelLift({}), s.wall.hp, s.wall.max, "mon");
        continue;
      }
      let p = this.npcs.get(s.idx);
      if (!p || p.sx === void 0) continue;
      if (s.summon?.max > 0) {
        l(
          p.sx,
          p.sy,
          this.labelLift(p),
          s.summon.hp,
          s.summon.max,
          s.summon.ownerName === this.P.name ? "self" : "mon",
        );
        continue;
      }
      let h = s.mon;
      if (s.player && !s.player.dead && s.player.hpMax) {
        if (!this.othersHidden("lifebars")) {
          l(
            p.sx,
            p.sy,
            this.labelLift(p),
            s.player.hp,
            s.player.hpMax,
            "player",
            {
              mode: s.player.pk?.[0],
              pkValue: s.player.pkValue,
            },
          );
        }
      } else {
        if (
          h &&
          !h.dead &&
          (h.boss || h.aggroed || h.hp < h.max || s.idx === this.selected)
        ) {
          l(
            p.sx,
            p.sy,
            this.labelLift(p),
            h.hp,
            h.max,
            h.boss ? "boss" : "mon",
          );
        }
      }
    }
    let state = this.game.state;
    if (this.P.map === this.mapId && !this.P.dead && state?.stats?.maxLife) {
      l(
        this.pos.x,
        this.pos.y / 2,
        this.labelLift(null),
        this.P.life,
        state.stats.maxLife,
        "self",
        {
          mode: this.P.pk,
          pkValue: this.P.pkValue,
        },
      );
    }
    this.game.onHeadBars?.(this, lctx);
    this.drawBubbles();
    hm(this);
  }
  ["remoteLook"](n) {
    let chars = this.index.chars,
      o = n.look?.type,
      a = chars[o] || Object.values(chars)[0],
      r = (this.remoteLookup ||= {});
    r[o] ||= Object.fromEntries(
      ["head", "body", "lower"].map(($) => [
        $,
        new Map(a.parts[$].map((M) => [M.label, M.file])),
      ]),
    );
    let l = r[o],
      d = n.look || {},
      s = ($) => a.parts[$][d[$] || 0]?.file,
      decode = i.decode,
      h = decode(n.gear?.cap),
      g = decode(n.gear?.cloth),
      u = decode(n.gear?.shoe),
      c = l.head.get(h) || s("head"),
      m = l.body.get(g) || s("body"),
      f = l.lower.get(u) || s("lower"),
      w = n.gear?.weapon,
      x = w ? decode(w.w) : "",
      b = this.index.weapons || {},
      v =
        (w &&
          (b[x] ||
            b[
              Object.keys(b).find(
                ($) => $.startsWith(x.slice(0, 2)) && /a$/.test($),
              ) || ""
            ])) ||
        null,
      y = [],
      k = w?.h || 0,
      C = w?.d === 10 ? "qin" : w?.d === 11 ? "claw" : void 0;
    if (k === 1) {
      let $ = v?.l || v?.r;
      if ($) {
        y.push({
          file: $,
          bone: "S_HL",
          adj: C,
        });
      }
    } else
      (v?.r &&
        y.push({
          file: v.r,
          bone: "S_HR",
          adj: C,
        }),
        v?.l &&
          (k === 2 || v.l !== v.r) &&
          y.push({
            file: v.l,
            bone: "S_HL",
            adj: C,
          }));
    let T = [c, m, f, gloveModelKey(o, w)].filter(Boolean);
    return {
      parts: T,
      att: y,
      type: o,
      key: JSON.stringify([o, T, y]),
    };
  }
  ["remoteClipRate"](n, t) {
    let o = n.n?.player;
    if (!o && (t === "run" || t === "walk"))
      return Math.min(
        4,
        Math.max(0.05, this.moveSpeedOf() / (this.gameSpeed || 1)),
      );
    if (!o || (t !== "run" && t !== "walk") || !(o.speed > 0)) return 1;
    let a = this.gameSpeed || 1,
      r = _r.base || {
        walk: 5,
        run: 14,
      },
      l =
        o.speed /
        ((((t === "walk" && !o.mounted ? r.walk : r.run) * 18) / 32) * a),
      d = n.info?.anims,
      s = d?.names?.[t],
      p = (o.mounted ? _r.horse?.[s] : null) ?? _r[d?.skeleton]?.[s] ?? 100;
    return Math.min(4, Math.max(0.05, (p / 100) * l));
  }
  ["remoteAnimKey"](n) {
    return (n?.look?.type ?? "") + ":" + (n?.gear?.weapon?.w || "");
  }
  ["remoteAnims"](n) {
    let e =
        this.index.chars[n.look?.type] || Object.values(this.index.chars)[0],
      o = e.anims || {},
      a =
        !n.gear?.weapon ||
        (n.mounted && this.mountBareHands(i.decode(n.horse || ""))),
      r = this.actTab?.u || {},
      l = a ? "空手" : i.decode(n.gear.weapon.w),
      d = r[l];
    if (!d) {
      let b = l.replace(/\d+[a-z]*$/, ""),
        v = b && Object.keys(r).find((y) => y.startsWith(b));
      d = v ? r[v] : r.空手;
    }
    let s = (b) => b && o[b],
      p = {
        stand: s(d?.普通站立) || o.空手普通站立,
        walk: s(d?.行走) || o.空手行走,
        run: s(d?.奔跑) || o.空手奔跑,
        die: s(d?.死亡) || o.死亡,
        sit: e.emotes?.坐下,
        attack: s(d?.攻击1) || o.空手攻击00,
        hit: s(d?.被击) || o.空手被击,
        names: {},
      };
    p.fight = s(d?.战斗站立) || s(d?.警戒站立) || p.stand;
    p.alert = s(d?.警戒站立) || p.stand;
    p.knockback = p.hit;
    p.knockdown = s(d?.击倒) || p.die;
    p.getup = s(d?.爬起) || p.stand;
    let h = this.index.skillAnims?.[e.skeleton] || {};
    p.leap = h["轻功-跃起"];
    p.land = h[br.land];
    for (let [b, v] of Object.entries(Zp)) h[v] && (p["gather" + b] = h[v]);
    p.skeleton = e.skeleton;
    p.names.walk = d?.行走 || "空手行走";
    p.names.run = d?.奔跑 || "空手奔跑";
    if (!n.mounted) return p;
    let g = this.actTab?.m || {},
      u = g[l];
    if (!u) {
      let b = l.replace(/\d+[a-z]*$/, ""),
        v = b && Object.keys(g).find((y) => y.startsWith(b));
      u = v ? g[v] : g.空手;
    }
    let c = (...b) => b.map((v) => u?.[v]).find((v) => v && o[v]) || null,
      m = (b, v) => {
        let k = (b || "").replace(/(普通)?(站立|行走|奔跑|死亡)$/, "");
        return [
          "骑马" + (b || "").replace("普通", ""),
          "骑马" + k + v,
          "骑马空手" + v,
        ].find((C) => o[C]);
      },
      f = (b, v) => {
        p[b] = o[v];
        p.names[b] = v;
      };
    for (let [b, v, y, k] of [
      ["stand", ["普通站立", "警戒站立"], d?.普通站立, "站立"],
      ["walk", ["行走"], d?.行走, "行走"],
      ["run", ["奔跑"], d?.奔跑, "奔跑"],
    ]) {
      let C = c(...v) || m(y, k);
      if (C) {
        f(b, C);
      }
    }
    let w = c("死亡") || (o.骑马死亡 ? "骑马死亡" : null);
    if (w) {
      f("die", w);
    }
    for (let [b, v] of [
      ["fight", ["战斗站立", "警戒站立"]],
      ["alert", ["警戒站立"]],
      ["hit", ["被击"]],
      ["attack", ["攻击1"]],
    ]) {
      let y = c(...v);
      if (y) {
        f(b, y);
      } else {
        p[b] = p.stand;
        if (p.names.stand) {
          p.names[b] = p.names.stand;
        }
      }
    }
    let x = c("击倒");
    p.knockback = p.hit;
    if (p.names.hit) {
      p.names.knockback = p.names.hit;
    }
    if (x) {
      f("knockdown", x);
    } else {
      p.knockdown = p.stand;
      if (p.names.stand) {
        p.names.knockdown = p.names.stand;
      }
    }
    p.getup = p.stand;
    if (p.names.stand) {
      p.names.getup = p.names.stand;
    }
    p.leap = p.land = null;
    return p;
  }
  async syncRemoteHorse(n) {
    this.splitPartLists();
    let player = n.n.player,
      horse = this.index.horse,
      a = player?.mounted && player.horse ? i.decode(player.horse) : "",
      r = a && horse ? horse.models[a] || horse.models.马01 : null;
    if (!r) {
      if (n.horse) {
        n.horse.group.visible = false;
      }
      this.bindRiderAnims(n.ch, null, "");
      n.mountLabel = "";
      return;
    }
    if (!n.horse) {
      n.horse = Object.assign(new this.player.constructor(), {
        castShadow: true,
      });
      n.ch.group.add(n.horse.group);
    }
    if (n.horseFile !== r) {
      n.horseFile = r;
      await n.horse.setParts([r]);
      n.horseAnim = null;
    }
    this.bindMountAnims(n.horse, a);
    this.bindRiderAnims(n.ch, n.info?.anims?.skeleton, a);
    n.mountLabel = a;
    n.horse.group.visible = true;
  }
  splitPartLists() {
    let t = this.player?.constructor;
    if (!t || t.prototype.partsSplit) return;
    t.prototype.partsSplit = true;
    let setParts = t.prototype.setParts;
    t.prototype.setParts = function (o) {
      return setParts.call(
        this,
        (o || []).flatMap((r) =>
          typeof r == "string" && r.includes("+") ? r.split("+") : [r],
        ),
      );
    };
  }
  async ["syncHorse"]() {
    this.splitPartLists();
    await super.syncHorse();
    let t = this.P?.mounted ? i.decode(this.game.horseLabel()) : "";
    if (this.horse && t) {
      this.bindMountAnims(this.horse, t);
    }
    if (this.player) {
      this.bindRiderAnims(this.player, this.pc?.skeleton, t);
    }
    this.ownMountLabel = t;
  }
  ["bindRiderAnims"](n, t, e) {
    if (!n) return;
    let horse = this.index.horse,
      r = e && horse?.models?.[e] ? horse.mountPath?.[e] : null,
      l = (r && t && horse?.riderAnims?.[t]?.[r]) || null;
    if (!n.riderPlay) {
      let d = n.play.bind(n);
      n.riderPlay = d;
      n.play = (s, ...p) => {
        n.riderReq = [s, ...p];
        return d(this.riderFile(n.riderClips, s), ...p);
      };
    }
    if (n.riderClips !== l) {
      n.riderClips = l;
      if (n.riderReq) {
        n.play(...n.riderReq)?.catch?.(() => {});
      }
    }
  }
  ["riderFile"](n, t) {
    if (!n || !t) return t;
    if (!this._bodyClipNames) {
      let r = (this._bodyClipNames = new Map());
      for (let l of Object.values(this.index.chars || {}))
        for (let [d, s] of Object.entries(l.anims || {})) r.set(s, d);
      for (let l of Object.values(this.index.skillAnims || {}))
        for (let [d, s] of Object.entries(l || {})) r.set(s, d);
    }
    let o = this._bodyClipNames.get(t);
    if (n[o]) return n[o];
    let a = /站立$/.test(o || "")
      ? "站立"
      : /行走$/.test(o || "")
        ? "行走"
        : /奔跑$/.test(o || "")
          ? "奔跑"
          : "";
    return (a && n["骑马空手" + a]) || t;
  }
  ["mountBareHands"](n) {
    let e =
      n && this.index.horse?.models?.[n] && this.index.horse.mountFlags?.[n];
    return !!(e && (e[0] || e[1]));
  }
  ["mountLook"](n, t) {
    if (!n?.parts) return;
    let o =
        (t &&
          this.index.horse?.models?.[t] &&
          this.index.horse.mountFlags?.[t]) ||
        null,
      a = !!o?.[0],
      r = a || !!o?.[1],
      l = (a ? 2 : 0) | (r ? 1 : 0);
    if (!(!l && !n.mountHid)) {
      n.mountHid = l;
      for (let d of n.parts) d.mesh.visible = !a;
      for (let d of n.shadows || []) d.visible = !a;
      for (let d of n.attach || []) d.part?.mesh && (d.part.mesh.visible = !r);
    }
  }
  ["bindMountAnims"](n, t) {
    let o =
      (this.index.horse?.models?.[t] && this.index.horse.mountPath?.[t]) ||
      null;
    if (!n.mountPlay) {
      let a = n.play.bind(n);
      n.mountPlay = a;
      n.play = (r, l = false) => {
        n.mountReq = [r, l];
        return a(this.mountFile(n.mountFolder, r), l);
      };
    }
    if (n.mountFolder !== o) {
      n.mountFolder = o;
      if (n.mountReq) {
        n.play(...n.mountReq).catch?.(() => {});
      }
    }
  }
  ["mountFile"](n, t) {
    let horse = this.index.horse,
      a = n && horse?.mountAnims?.[n];
    if (!a || !t) return t;
    let r = (this._horseClipNames ||= new Map(
        Object.entries(horse.anims || {}).map(([s, p]) => [p, s]),
      )),
      l = r.get(t);
    if (l && a[l]) return a[l];
    let d = /行走$/.test(l || "")
      ? "行走"
      : /奔跑$/.test(l || "")
        ? "奔跑"
        : /死亡$/.test(l || "")
          ? "死亡"
          : "站立";
    return a["骑马空手" + d] || a.骑马空手站立 || Object.values(a)[0] || t;
  }
  get ["words"]() {
    return (this._words ||= ((t) => {
      t.load();
      return t;
    })(new SkillWordSprites()));
  }
  ["showSubSkillName"](n) {
    let e = this._words || this.words;
    if (!e.ready || !e.nameFor(n.skill)) return;
    let o = n.relayed ? this.npcs.get(-(1e6 + n.from)) : null;
    if (!(n.relayed && !(o?.ready && o.ch))) {
      e.showName(n.skill, o);
    }
  }
  showSkillWords(n, t) {
    if (!t?.words?.length) return;
    let o = n ? n.castSerial : this.castSerial,
      a = n
        ? () => n.castSerial === o && n.ready && !!n.ch
        : () => this.castSerial === o && !this.P?.dead;
    this.words.schedule(t.skill, t.words, n || null, a);
  }
  ["remoteSkillClip"](n, t, e = false, o = "burst", a = null) {
    let l = this.game.skillTable?.get(t),
      d = this.index.chars[n.look?.type] || Object.values(this.index.chars)[0];
    if (!l || !d) return null;
    let decode = i.decode,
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
      w = i.weaponKeyClass(n.gear?.weapon?.w);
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
  }
  ["remoteInterrupt"](n) {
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
  }
  ["stopActorCast"](n) {
    n.castSerial = (n.castSerial || 0) + 1;
    n.attackHoldUntil = 0;
    n.actionSerial = (n.actionSerial || 0) + 1;
    if (["attack", "hit", "knock"].includes(n.curAnim)) {
      if (n.curAnim === "knock") {
        n.knock = null;
      }
      n.curAnim = null;
    }
  }
  ["stopOwnCast"]() {
    this.castSerial = (this.castSerial || 0) + 1;
    this.castGuess = null;
    this.seq = [];
    this.leap = null;
    this.charge = null;
    this.cutShots();
    this.cutSwing(true);
  }
  blockedHurts(n = this.P) {
    let e = this.ownCtl || {};
    return !n.act && !vs(e) && !e.fetter;
  }
  ["ownCastStops"](n = this.P) {
    let e = wd(n.effects, this.serverNow());
    if (n.dead) {
      if (!this.deadSeen && this.pc) {
        this.deadSeen = true;
        this.stopOwnCast();
        this.playerAnim("die", true).catch(() => {});
      }
    } else {
      this.deadSeen = false;
      if (Yp(this.ownCtl, e) && (this.curAnim === "attack" || this.castGuess)) {
        this.stopOwnCast();
      }
    }
    this.ownCtl = e;
  }
  ["actorCastStops"](n, t, e = this.serverNow()) {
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
  }
  ["blurOn"](n, t, e) {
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
  }
  ["stepBlur"](n) {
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
  }
  ["ghostOf"](n, t, e) {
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
  }
  ["dropGhost"](n) {
    if (!n.gone) {
      n.gone = true;
      for (let e of n.meshes)
        (this.scene.remove(e),
          e.material.dispose(),
          e.skeleton?.boneTexture?.dispose?.());
    }
  }
  get ["ownSpot"]() {
    return (
      this.pos && {
        idx: -(1e6 + this.game.state?.zid),
        sx: this.pos.x,
        sy: this.pos.y / 2,
      }
    );
  }
  ["remoteCast"](n) {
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
          if (e.castSerial === f && e.curAnim === "attack" && !e.ch.finished) {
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
  }
  ["npcCast"](n) {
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
  }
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
  }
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
  }
  get vanishNames() {
    let t = window.gameAudio?.data?.skill;
    return (this._vanishNames ||=
      this.sfxData?.skills && t ? vm(this.sfxData.skills, t) : null);
  }
  ["soundPlace"](n, t) {
    let o = n - this.pos.x,
      a = (t - this.pos.y / 2) * 2;
    return {
      cells: Math.hypot(o, a) / MAP_CELL_SIZE,
      dx: o / MAP_CELL_SIZE,
    };
  }
  ["remoteCastFx"](n, t, e) {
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
        !x && r.m && (y?.speed ?? r.m.speed) === 0 && (r.fly || []).length > 0,
      C = t.form?.move || y?.move || r.m?.move || 0,
      T = y?.speed ?? r.m?.speed ?? 0,
      $ =
        !x && r.m && (r.fly || []).length > 0 && C !== 0 && (C === 3 || T < 0);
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
  }
  ["setMap"](n) {
    this.loadMapScene ||= showMapLoading(this, WorldMap, {
      beforeLoad: () =>
        Promise.race([
          this.installMapGpu(),
          new Promise((e) => setTimeout(e, 5e3)),
        ]),
      fetchMap: async (gridFor, o) => {
        let r = this.getAssetKey?.();
        if (!r) {
          let response = await fetch("assets/maps/" + gridFor + ".json", {
            signal: o,
          });
          if (!response.ok) throw new Error("HTTP " + response.status);
          let d = await response.json();
          if (!d || !d.regions || !Array.isArray(d.sprites))
            throw new Error("Dữ liệu bản đồ không hợp lệ");
          return d;
        }
        this._aoiLoaded = new Set();
        this._aoiLast = null;
        this._aoiFetching = false;
        this._aoiQueued = null;
        for (let l = 0; l < 2; l++) {
          let abortController = new AbortController(),
            s = () => abortController.abort();
          o?.addEventListener("abort", s, {
            once: true,
          });
          if (o?.aborted) {
            s();
          }
          let p = setTimeout(s, 15e3);
          try {
            let h = await loadMapMeta(gridFor, r, abortController.signal);
            if (!h || !h.regions || !Array.isArray(h.sprites))
              throw new Error("Dữ liệu bản đồ không hợp lệ");
            h.__aoi = true;
            this.gridFor = gridFor;
            this.grid = new SkillEffectRenderer(h);
            this.predict = null;
            for (let g of Object.keys(h.regions)) this._aoiLoaded.add(g);
            return h;
          } catch (error) {
            if (o?.aborted) throw error;
            if (l === 1)
              throw new Error(
                "Không tải được bản đồ " +
                  gridFor +
                  ": " +
                  (error?.message || error),
              );
          } finally {
            clearTimeout(p);
            o?.removeEventListener("abort", s);
          }
        }
      },
      afterLoad: async (e) => {
        let a = performance.now() + 8e3;
        for (
          ;
          e() &&
          performance.now() < a &&
          [...this.npcs.values()].some(
            (r) => !r.ready && !r.failed && (r.info || r.remote),
          );
        )
          await new Promise((r) => setTimeout(r, 100));
      },
    });
    return this.loadMapScene(n);
  }
  async spawnPlayer(n) {
    if (this.npcs.has(n.idx)) return;
    let constructor = this.player.constructor,
      o = {
        n,
        ch: null,
        info: null,
        ready: false,
        phase: 0,
        face: 0,
        remote: true,
        h: this.ph || 88,
      };
    this.npcs.set(n.idx, o);
    try {
      let a = this.remoteLook(n.player),
        r = Object.assign(new constructor(), {
          castShadow: true,
          iso: true,
        });
      await r.setParts(a.parts);
      if (this.npcs.get(n.idx) !== o) {
        this.dropBody(r);
        return;
      }
      await r.setAttachments(a.att);
      let l = this.player.group.scale.x;
      r.group.scale.set(l, l, l);
      this.scene.add(r.group);
      await this.warmGpu(r.group);
      if (this.npcs.get(n.idx) !== o) {
        this.dropBody(r);
        return;
      }
      o.ch = r;
      o.lookKey = a.key;
      o.animKey = this.remoteAnimKey(n.player);
      o.info = {
        anims: this.remoteAnims(n.player),
      };
      o.ridingKey = !!n.player?.mounted + ":" + (n.player?.horse || "");
      await this.syncRemoteHorse(o);
      o.shadow = this.makeShadow(this.index.chars[a.type]?.shadow ?? 2);
      o.ready = true;
      this.place(o);
    } catch (error) {
      o.failed = true;
      console.warn("Không dựng được nhân vật khác:", error?.message || error);
    }
  }
  async ["refreshRemote"](n) {
    let player = n.n.player,
      lookMemo = n.lookMemo,
      a =
        lookMemo &&
        lookMemo.look === player?.look &&
        lookMemo.gear === player?.gear
          ? lookMemo.value
          : this.remoteLook(player);
    n.lookMemo = {
      look: player?.look,
      gear: player?.gear,
      value: a,
    };
    let r = !!n.n.player?.mounted + ":" + (n.n.player?.horse || "");
    if (r !== n.ridingKey && !n.refreshing) {
      n.ridingKey = r;
      n.info = {
        anims: this.remoteAnims(n.n.player),
      };
      n.curAnim = null;
      await this.syncRemoteHorse(n);
    }
    let l = this.remoteAnimKey(n.n.player);
    if (a.key === n.lookKey && l !== n.animKey && !n.refreshing) {
      n.animKey = l;
      n.info = {
        anims: this.remoteAnims(n.n.player),
      };
      n.curAnim = null;
    }
    if (!(a.key === n.lookKey || n.refreshing)) {
      n.refreshing = true;
      try {
        await n.ch.setParts(a.parts);
        await n.ch.setAttachments(a.att);
        n.lookKey = a.key;
        n.animKey = this.remoteAnimKey(n.n.player);
        n.info = {
          anims: this.remoteAnims(n.n.player),
        };
        n.curAnim = null;
      } finally {
        n.refreshing = false;
      }
    }
  }
  walkedRemote(n, t) {
    let o = n?.walk,
      a = this.frames?.now(t);
    if (!o || a === null || a === void 0) return null;
    let r = this.frames.hz,
      l = Dp(o, n.speed, a - r / this.snapshotHz - o.frame, r);
    return [l.x, l.y];
  }
  actorAt(n, t) {
    let track = n.track,
      motion = this.motion;
    if (!track?.length || !motion || motion.offset === void 0) return null;
    let r = t - motion.offset - motion.lag,
      l = track.length - 1;
    for (; l > 0 && track[l - 1].t > r;) l--;
    let d = track[l],
      s = track[l - 1];
    if (r >= d.t) return [d.x, d.y];
    if (!s) return [d.x, d.y];
    let p = (r - s.t) / (d.t - s.t);
    return [s.x + (d.x - s.x) * p, s.y + (d.y - s.y) * p];
  }
  ["syncOwnLatent"]() {
    let t =
        !!this.game.state?.latent || this.game.state?.player?.desalt !== void 0,
      e = this.player?.group;
    if (!(!e || this.ownLatent === t)) {
      this.ownLatent = t;
      e.traverse((o) => {
        let r = o.material ? [].concat(o.material) : [];
        for (let l of r) {
          if (t)
            ((l.userData.latent ??= {
              t: l.transparent,
              o: l.opacity,
              d: l.depthWrite,
            }),
              (l.transparent = true),
              (l.opacity = 0.35 * l.userData.latent.o),
              (l.depthWrite = false));
          else if (l.userData.latent) {
            let latent = l.userData.latent;
            l.transparent = latent.t;
            l.opacity = latent.o;
            l.depthWrite = latent.d;
            delete l.userData.latent;
          }
          l.needsUpdate = true;
        }
      });
    }
  }
  ["place"](n) {
    if (!n.remote) return this.placeMonster(n);
    if (!n.ch?.group) return;
    let e = !!n.n.player?.latent || this.nearHidden(n.n);
    n.unseen = e;
    if (e && n.horse?.group?.visible) {
      n.horse.group.visible = false;
    }
    if (n.latentShown !== e) {
      n.latentShown = e;
      n.ch.group.visible = !e;
      if (n.shadow) {
        n.shadow.visible = !e;
      }
      if (n.horse?.group) {
        n.horse.group.visible = !e;
      }
    }
    let o = !!n.n.player?.desalt;
    if (n.fadedShown !== o) {
      n.fadedShown = o;
      for (let y of [n.ch.group, n.horse?.group])
        y?.traverse((k) => {
          if (k.material) {
            if (o)
              ((k.userData.desaltMat ??= k.material),
                (k.material = [].concat(k.userData.desaltMat).map((T) => {
                  let M = T.clone();
                  M.transparent = true;
                  M.opacity = 0.4 * T.opacity;
                  M.depthWrite = false;
                  return M;
                })),
                Array.isArray(k.userData.desaltMat) ||
                  (k.material = k.material[0]));
            else if (k.userData.desaltMat) {
              for (let T of [].concat(k.material)) T.dispose?.();
              k.material = k.userData.desaltMat;
              delete k.userData.desaltMat;
            }
          }
        });
    }
    let a = n.n,
      r = performance.now(),
      l = this.jumpAt(a.player),
      d = this.pushedMotion(a.player, n, r),
      s = l || d?.at,
      p = s ? [s.x, s.y] : this.walkedRemote(a.player, r) || this.actorAt(n, r),
      h = p ? p[0] : (a.fx ?? a.x),
      g = p ? p[1] : (a.fy ?? a.y);
    if (l && !l.done) {
      n.leap ||= {
        plan: true,
      };
      n.leap.jump = l;
      n.dashUntil = r + 200;
    } else {
      if (n.leap?.plan) {
        n.leap = null;
        n.curAnim = null;
        n.dashUntil = 0;
      }
    }
    if (n.vx === void 0 || Math.hypot(h - n.vx, g - n.vy) > 8) {
      n.vx = h;
      n.vy = g;
    }
    let u = Math.min(100, r - (n.vt ?? r));
    n.vt = r;
    let c = p ? Math.min(1, u / 30) : Math.min(1, u / 120),
      m = !d && this.dashing(n, h, g, r, u);
    if (d || l || m)
      ((n.vx = h), (n.vy = g), (n.catchUp = false), (n.drawnMoveUntil = 0));
    else if (this.swinging(n))
      Math.hypot(h - n.vx, g - n.vy) > 0.1 && (n.catchUp = true);
    else {
      let y = n.vx,
        k = n.vy,
        C = Math.hypot(h - y, g - k);
      if (n.catchUp && C > 0.05) {
        let T = Math.min(1, Math.max((14 * u) / 1e3, 0.02) / C);
        n.vx += (h - y) * T;
        n.vy += (g - k) * T;
      } else
        ((n.catchUp = false), (n.vx += (h - y) * c), (n.vy += (g - k) * c));
      if (Math.hypot(n.vx - y, n.vy - k) > (u / 1e3) * 0.5) {
        n.drawnMoveUntil = r + 120;
      }
    }
    let f = n.vx * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      w = (n.vy * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
    if (d?.act.d === Fn.KNOCKBACK && d.act.p) {
      this.face(n.ch.group, -d.act.p.ux, -d.act.p.uy / 2);
    } else {
      if (l) {
        this.face(n.ch.group, l.ux, l.uy / 2);
      } else {
        if (
          !d &&
          n.sx !== void 0 &&
          a.animation !== "stand" &&
          !(n.attackHoldUntil > r) &&
          Math.hypot(f - n.sx, w - n.sy) > 0.05
        ) {
          this.face(n.ch.group, f - n.sx, w - n.sy);
        }
      }
    }
    let x = a.player?.dir;
    if (
      d ||
      l ||
      x == null ||
      a.player.moving ||
      !["stand", "sit"].includes(a.animation)
    )
      n.dirShown = null;
    else if (
      n.dirShown !== x &&
      !(n.attackHoldUntil > r) &&
      n.curAnim !== "attack"
    ) {
      n.dirShown = x;
      let y = (x * Math.PI) / 32;
      this.face(n.ch.group, Math.cos(y), Math.sin(y) / 2);
    }
    n.sx = f;
    n.sy = w;
    let leap = n.leap,
      v =
        !leap || leap.plan
          ? 0
          : br.hop *
            Math.max(
              0,
              leap.end
                ? 1 - (r - leap.end) / 120
                : Math.min(1, (r - leap.t0) / 120),
            );
    n.ch.group.position.set(f, -w + v, w * WORLD_SCALE);
    if (n.shadow) {
      n.shadow.position.set(f + 6, -w - 2, w * WORLD_SCALE - 0.5);
    }
  }
  ["drawSummonNames"]() {
    let lctx = this.lctx,
      e = this.renderer.getPixelRatio(),
      zoom = this.cam.zoom;
    lctx.font = 12 * e + "px system-ui,sans-serif";
    lctx.textBaseline = "middle";
    lctx.textAlign = "center";
    for (let a of this.here || []) {
      if (!a.summon || a.map !== this.mapId) continue;
      let r = this.npcs.get(a.idx);
      if (!r || r.sx === void 0) continue;
      let l = ((r.sx - this.cam.x) * zoom + this.vw / 2) * e,
        d = ((r.sy - this.labelLift(r) - this.cam.y) * zoom + this.vh / 2) * e;
      this.nameText(lctx, this.text(a.name).trim() + " (Thi)", l, d, ch);
      if (a.summon.ownerName) {
        this.nameText(lctx, this.text(a.summon.ownerName), l, d - 15 * e, ch);
      }
    }
  }
  nameIcon(n, t, e, o = false) {
    if (!this.tagIcons) {
      this.tagIcons = {};
      fetch("/assets/ui/orig/nametag/index.json")
        .then((f) => f.json())
        .then((tagIndex) => {
          this.tagIndex = tagIndex;
        })
        .catch(() => {});
    }
    let r =
      this.tagIndex?.[
        String(n || "").replace(/[A-Z]/g, (f) => f.toLowerCase())
      ];
    if (!r) return 0;
    let [l, d, s, p, h] = r,
      g = (this.tagIcons[l] ||= Object.assign(new Image(), {
        src: "/assets/ui/orig/nametag/" + l,
      }));
    if (!g.complete || !g.naturalWidth) return 0;
    let u = this.renderer.getPixelRatio(),
      c = p > 1 ? Math.floor(performance.now() / Math.max(30, h)) % p : 0,
      m = o ? t - (d * u) / 2 : t - 6 * u - d * u;
    this.lctx.drawImage(
      g,
      c * d,
      0,
      d,
      s,
      m,
      o ? e - s * u : e - (s * u) / 2,
      d * u,
      s * u,
    );
    return s;
  }
  ["refreshLook"]() {
    let t = this.game?.player,
      e = t?.equip;
    if (!e || !t.showFashion || !(e.outfitCap || e.outfitCloth || e.outfitShoe))
      return super.refreshLook();
    t.equip = {
      ...e,
      cap: e.outfitCap || e.cap,
      cloth: e.outfitCloth || e.cloth,
      shoe: e.outfitShoe || e.shoe,
    };
    try {
      return super.refreshLook();
    } finally {
      t.equip = e;
    }
  }
  nearHidden(n) {
    let e = n?.player;
    if (!e || !this.othersHidden("near") || n.idx === this.selected)
      return false;
    let state = this.game.state;
    return (
      state?.duel?.duel?.opponent !== e.id &&
      !state?.team?.team?.members?.some((a) => a.zid === e.id)
    );
  }
  ["pick"](...n) {
    let e =
      !n[1] &&
      n[0]?.pointerType &&
      n[0].pointerType !== "mouse" &&
      xm(this, n[0]);
    if (e) return e;
    let here = this.here,
      a = (r) => this.nearHidden(r) || this.npcHidden(r);
    if (!here?.some(a)) return super.pick(...n);
    this.here = here.filter((r) => !a(r));
    try {
      return super.pick(...n);
    } finally {
      this.here = here;
    }
  }
  ["npcHidden"](n) {
    return !n || n.player || n.summon || n.idx === this.selected
      ? false
      : n.mon
        ? this.othersHidden("mon")
        : !n.wall && this.othersHidden("npc");
  }
  othersHidden(n) {
    if (!this.hideOthers)
      try {
        this.hideOthers = JSON.parse(
          localStorage.getItem("jx2web.hideOthers") || "{}",
        );
      } catch {
        this.hideOthers = {};
      }
    return !!this.hideOthers[n];
  }
  ["toggleOthers"](n) {
    let e = !this.othersHidden(n);
    this.hideOthers[n] = e;
    try {
      localStorage.setItem(
        "jx2web.hideOthers",
        JSON.stringify(this.hideOthers),
      );
    } catch {}
    return !e;
  }
  drawPkNames() {
    let lctx = this.lctx,
      e = this.renderer.getPixelRatio(),
      zoom = this.cam.zoom,
      a = new Set(
        (this.game.state?.team?.team?.members || []).map((p) => p.zid),
      ),
      r = (p, h, g) => [
        ((p - this.cam.x) * zoom + this.vw / 2) * e,
        ((h - g - this.cam.y) * zoom + this.vh / 2) * e,
      ],
      l = (p, h, g, u) => this.nameText(lctx, p, h, g, u),
      d = (p, h, g) => {
        if (p.teamRole !== "captain") return;
        let c = (this.teamFlag ||= Object.assign(new Image(), {
          src: "/assets/ui/orig/team/flag.png",
        }));
        if (c.complete && c.naturalWidth) {
          lctx.drawImage(c, h - 6.5 * e, g - 20 * e, 13 * e, 17 * e);
        }
      },
      s = (p, h, g, u) => {
        let m = g;
        if (p.tong) {
          m -= 15 * e;
          let v = this.text(p.tong) + (p.tongDuty ? "-" + p.tongDuty : "");
          l(v, h, m, u);
          this.nameIcon("tong", h - lctx.measureText(v).width / 2, m);
        }
        let [f, w, x] = Array.isArray(p.title) ? p.title : [];
        if (f === void 0) return m - ia.half * e;
        if (x & 4) {
          let v = this.nameIcon(w, h, m - 8 * e, true);
          if (v) return m - (8 + v) * e;
        }
        m -= 15 * e;
        let b = this.text(f).replace(/<[^>]*>/g, "");
        l(b, h, m, u);
        this.nameIcon(w || "title", h - lctx.measureText(b).width / 2, m);
        return m - ia.half * e;
      };
    lctx.font = 12 * e + "px system-ui,sans-serif";
    lctx.textBaseline = "middle";
    lctx.textAlign = "center";
    for (let p of this.npcs.values()) {
      let h = p.n?.player,
        g =
          h &&
          (Em(this.game.state?.campRel, h.camp, a.has(h.id), false) ||
            Hm(
              Number(h.pk?.[0]) || 0,
              Number(h.pk?.[1]) || 0,
              h.faction,
              a.has(h.id),
            ));
      if (
        !g ||
        !p.ready ||
        p.sx === void 0 ||
        !p.ch?.group?.visible ||
        this.othersHidden("names") ||
        this.chatting(p.n.idx)
      )
        continue;
      let [u, c] = r(p.sx, p.sy, this.labelLift(p));
      l(this.text(p.n.name) + (p.n.mon ? " Lv." + p.n.mon.lvl : ""), u, c, g);
      p.tagTop = s(h, u, c, g);
      d(h, u, p.tagTop);
      if (h.teamRole === "captain") {
        p.tagTop -= 20 * e;
      }
      p.tagAt = this.labelFrame;
    }
    if (this.P.map === this.mapId && !this.chatting("self")) {
      let [p, h] = r(this.pos.x, this.pos.y / 2, this.labelLift(null)),
        g =
          Em(this.game.state?.campRel, "", a.size > 0, true) ||
          Hm(
            Number(this.P.pk) || 0,
            Number(this.P.pkCamp) || 0,
            this.P.faction,
            false,
          );
      l(this.text(this.P.name), p, h, g);
      d(this.P, p, s(this.P, p, h, g));
    }
  }
  ["text"](n) {
    if (typeof n != "string") return decodeLegacyText(n);
    let e = (this._textCache ||= new Map()),
      o = e.get(n);
    if (o === void 0) {
      if (e.size > 4e3) {
        e.clear();
      }
      o = decodeLegacyText(n);
      e.set(n, o);
    }
    return o;
  }
  ["swinging"](n) {
    return (
      ["attack", "hit"].includes(n.curAnim) &&
      n.ch &&
      !n.ch.finished &&
      !n.n.mon?.dead
    );
  }
  dashing(n, t, e, o, a) {
    let l =
      n.ptx === void 0 || !a ? 0 : (Math.hypot(t - n.ptx, e - n.pty) / a) * 1e3;
    n.ptx = t;
    n.pty = e;
    if (l > Y4 && l < 400) {
      if (!(n.dashUntil > o) && n.n?.player && n.n.player.act === void 0) {
        n.leap = {
          t0: o,
        };
      }
      n.dashUntil = o + 200;
    }
    if (n.leap && !(n.dashUntil > o) && !n.leap.end) {
      n.leap.end = o;
    }
    return n.dashUntil > o;
  }
  ["stepRemoteLeap"](n) {
    let leap = n.leap,
      o = n.info?.anims,
      a = n.ch,
      r = n.n.player?.act,
      l = () => {
        n.leap = null;
        a.rate = 1;
        n.curAnim = null;
      };
    if (!o?.leap || n.n.player?.mounted) return l();
    if (leap.plan) {
      let jump = leap.jump;
      if (!jump || jump.done) return l();
      let h = jump.d === Fn.JUMP_LAND,
        g = h ? "land" : "leap",
        u = o[g];
      if (!u) return l();
      if (
        n.curAnim !== g ||
        !Number.isFinite(leap.start) ||
        Math.abs(leap.start - jump.start) > 1
      ) {
        leap.start = jump.start;
        n.curAnim = g;
        a.rate = 1;
        a.play(u, true)
          .then(() => {
            if (n.leap === leap && n.curAnim === g) {
              this.seekLeap(a, this.jumpAt(n.n.player));
            }
          })
          .catch(() => {
            if (n.leap === leap) {
              l();
            }
          });
      }
      this.seekLeap(a, jump);
      return;
    }
    let d = this.actLive(r) && Z4.has(r.d);
    if (d ? r.d === Fn.JUMP_LAND : !!leap.end) {
      if (o.land) {
        if (n.curAnim !== "land") {
          n.curAnim = "land";
          a.rate = 1;
          a.play(o.land, true).catch(l);
        } else {
          if (r ? !d : performance.now() - leap.end > 1e3) {
            l();
          }
        }
      } else {
        l();
      }
    } else {
      if (n.curAnim !== "leap") {
        n.curAnim = "leap";
        a.rate = 1;
        a.play(o.leap, true).catch(() => {});
      }
    }
  }
  ["placeMonster"](n) {
    let e = n.n,
      o = performance.now(),
      a = this.actorAt(n, o),
      r = a ? a[0] : (e.fx ?? e.x),
      l = a ? a[1] : (e.fy ?? e.y),
      d = e.animation === "knockback" || e.animation === "knockdown";
    if (d) {
      n.pushDrawUntil = o + (this.motion?.lag || 85);
      n.pushPose = e.animation;
    }
    let s = d || n.pushDrawUntil > o;
    if (n.kx === void 0) {
      n.kx = r;
      n.ky = l;
    }
    let p = Math.hypot(r - n.kx, l - n.ky);
    if (!s && p > 0.75 && p <= 8) {
      let f = n.kb ? this.knockPos(n.kb, o) : [n.kx, n.ky];
      n.kb = {
        fx: f[0],
        fy: f[1],
        tx: r,
        ty: l,
        t0: o,
      };
    } else (s || p > 8) && (n.kb = null);
    n.kx = r;
    n.ky = l;
    let [h, g] = [r, l];
    if (s)
      (n.mx !== void 0 &&
        n.pushPose === "knockback" &&
        Math.hypot(h - n.mx, g - n.my) > 0.001 &&
        this.face(n.ch.group, n.mx - h, (n.my - g) / 2),
        (n.mx = h),
        (n.my = g),
        (n.catchUp = false),
        (n.drawnMoveUntil = 0));
    else if (n.kb)
      (([h, g] = this.knockPos(n.kb, o)), o - n.kb.t0 >= Pm && (n.kb = null));
    else {
      let f = Math.min(100, o - (n.mt ?? o)),
        w = n.mx === void 0 ? 1 / 0 : Math.hypot(h - n.mx, g - n.my);
      if (w > 8 || this.dashing(n, h, g, o, f))
        ((n.mx = h), (n.my = g), (n.catchUp = false));
      else if (this.swinging(n))
        (w > 0.1 && (n.catchUp = true), (h = n.mx), (g = n.my));
      else {
        if (n.catchUp && w > 0.05) {
          let x = Math.min(1, Math.max((14 * f) / 1e3, 0.02) / w);
          h = n.mx + (h - n.mx) * x;
          g = n.my + (g - n.my) * x;
        } else n.catchUp = false;
        if (Math.hypot(h - n.mx, g - n.my) > (f / 1e3) * 0.5) {
          n.drawnMoveUntil = o + 120;
        }
        n.mx = h;
        n.my = g;
      }
    }
    n.mt = o;
    if (n.kb) {
      n.mx = h;
      n.my = g;
    }
    let u = h * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      c = (g * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
    n.sx = u;
    n.sy = c;
    if (n.ch) {
      n.ch.group.position.set(u, -c, c * WORLD_SCALE);
    }
    if (n.shadow) {
      n.shadow.position.set(u + 6, -c - 2, c * WORLD_SCALE - 0.5);
    }
    let m = this.npcHidden(e);
    if (m || n.npcHid) {
      n.npcHid = m;
      if (n.ch) {
        n.ch.group.visible = !m;
      }
      if (n.shadow) {
        n.shadow.visible = !m;
      }
    }
  }
  knockPos(n, t) {
    let e = Math.min(1, (t - n.t0) / Pm),
      o = 1 - (1 - e) * (1 - e);
    return [n.fx + (n.tx - n.fx) * o, n.fy + (n.ty - n.fy) * o];
  }
  ["enableMouseWalk"]() {
    let domElement = this.renderer.domElement,
      e = () => this.onGround,
      o = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform || ""),
      a = null,
      r = null,
      l = false,
      d = (u) => {
        let m = this.groundAt(u);
        return m ? [Math.floor(m[0]), Math.floor(m[1])] : null;
      },
      s = (u, c) => {
        let f = this.groundAt(u);
        if (!f) return false;
        let w = [Math.floor(f[0]), Math.floor(f[1])];
        if (!(
          c &&
          (performance.now() - a.at < 180 ||
            (w[0] === a.cell[0] && w[1] === a.cell[1]))
        )) {
          if (a) {
            a.cell = w;
            a.at = performance.now();
          }
          this.face(
            this.player.group,
            f[0] * MAP_CELL_SIZE - this.pos.x,
            (f[1] * MAP_CELL_SIZE - this.pos.y) / 2,
          );
          this.showDestination(w[0], w[1]);
          e()(f[0], f[1], c);
        }
        return true;
      };
    domElement.addEventListener("pointermove", (u) => {
      if (u.pointerType === "mouse") {
        let m = this.groundAt(u);
        if (m) {
          this.mouse = {
            cell: m,
            at: performance.now(),
            clientX: u.clientX,
            clientY: u.clientY,
          };
        }
      }
    });
    domElement.addEventListener("pointerleave", (u) => {
      if (u.pointerType === "mouse") {
        this.mouse = null;
      }
    });
    domElement.addEventListener("pointerdown", (u) => {
      if (
        u.pointerType !== "mouse" ||
        u.button !== 0 ||
        ((r = u.pointerId),
        (a = null),
        this.mouseBlocked?.() ||
          resolveMouseAction(u, {
            mac: o,
          }) !== "Mouse_Action")
      )
        return;
      let m = this.pickDrop(u),
        f = !m && this.pick(u);
      if (m || f) {
        a = {
          id: u.pointerId,
          cell: d(u) || [NaN, NaN],
          at: 0,
          armed: false,
        };
        if (m) {
          this.onPickDrop?.(m);
        } else {
          this.selected = f.idx;
          this.onPick(f.idx, {
            pointerType: u.pointerType,
          });
        }
        return;
      }
      a = {
        id: u.pointerId,
        cell: [NaN, NaN],
        at: 0,
        armed: true,
      };
      if (!s(u, false)) {
        a = null;
        return;
      }
      this.selected = 0;
      this.onPick(0);
    });
    let p = null;
    this.toggleHoldCursor = () => {
      if (p) return ((p = null), false);
      p = {
        id: "hold",
        cell: [NaN, NaN],
        at: 0,
        armed: true,
      };
      if (this.mouse && !this.mouseBlocked?.()) {
        let c = a;
        a = p;
        s(this.mouse, false);
        a = c;
      }
      return true;
    };
    domElement.addEventListener(
      "pointerdown",
      (u) => {
        p = null;
        if (u.pointerType === "mouse" && u.button !== 0) {
          a = null;
        }
      },
      true,
    );
    domElement.addEventListener("pointermove", (u) => {
      if (!p || u.pointerType !== "mouse" || u.buttons || this.mouseBlocked?.())
        return;
      let m = a;
      a = p;
      s(u, true);
      a = m;
    });
    domElement.addEventListener("pointermove", (u) => {
      if (!(a?.id !== u.pointerId || !(u.buttons & 1))) {
        if (!a.armed) {
          let m = d(u);
          if (!m || (m[0] === a.cell[0] && m[1] === a.cell[1])) return;
          a.armed = true;
          a.cell = [NaN, NaN];
        }
        s(u, true);
      }
    });
    let h = (u) => {
      if (!(u.type === "pointerup" && u.button !== 0)) {
        if (r === u.pointerId) {
          r = null;
          a = null;
          l = true;
          setTimeout(() => {
            l = false;
          });
        }
      }
    };
    domElement.addEventListener("pointerup", h, true);
    domElement.addEventListener("pointercancel", h, true);
    let onGround = this.onGround;
    this.onGround = (u, c, m) => {
      if (!(l && m === void 0)) {
        onGround(u, c, m);
      }
    };
    for (let u of ["onPick", "onPickDrop"]) {
      let c = this[u];
      Object.defineProperty(this, u, {
        configurable: true,
        set: (m) => {
          c = m;
        },
        get:
          () =>
          (...m) =>
            l ? void 0 : c?.(...m),
      });
    }
  }
  riseOffset(n, t) {
    let o = Math.min(n.life, Math.floor(t / n.frame)),
      a = n.h0,
      r = n.vz;
    for (let l = 0; l < o; l++) ((a = Math.max(0, a + r)), (r -= n.az));
    return (a - n.h0) * 0.5 * 0.866 * yr;
  }
  ["turnOf"](n) {
    let e = n.opt?.to,
      o = n.opt?.dir,
      a,
      r;
    if (o) ((a = o[0]), (r = o[1]));
    else if (e) {
      if (n.opt.move === 0) return null;
      let d = n.opt.flip ? -1 : 1;
      a = d * (e.sx - n.sx);
      r = d * 2 * (e.sy - n.sy);
    } else if (n.opt?.face) {
      let d = this.faceYaw(n.opt.face);
      if (d == null) return null;
      a = -Math.sin(d);
      r = -Math.cos(d);
    } else return null;
    let l = Math.hypot(a, r);
    return l < 0.001 ? null : [a / l, r / l];
  }
  ["sfxTex"](n) {
    let e = (this._sfxTex ||= new Map()),
      o = e.get(n);
    return (
      o ||
      ((o = this.fxGpuTex(n)),
      o
        ? (e.set(n, o), o)
        : typeof createImageBitmap != "function"
          ? super.sfxTex(n)
          : ((o = new Texture()),
            (o.flipY = false),
            (o.magFilter = o.minFilter = 1006),
            (o.generateMipmaps = false),
            (o.colorSpace = "srgb"),
            e.set(n, o),
            (o.userData.loaded = fetch("assets/spr/" + n + ".png", {
              headers: {
                Accept: "image/webp,image/*,*/*;q=0.8",
              },
            })
              .then((a) => {
                if (!a.ok) throw new Error(a.status);
                return a.blob();
              })
              .then((a) => createImageBitmap(a, this.fxDecodeOptions(n)))
              .then((a) => this.fxUpload(o, a))
              .catch(
                () =>
                  new Promise((a) => {
                    let image = new Image();
                    image.onload = () => {
                      o.image = image;
                      o.needsUpdate = true;
                      o.userData.gpu = void 0;
                      a(o);
                    };
                    image.onerror = () => a(null);
                    image.src = "assets/spr/" + n + ".png";
                  }),
              )),
            o))
    );
  }
  ["fxDecodeOptions"](n) {
    let e = {
        premultiplyAlpha: "none",
        colorSpaceConversion: "default",
      },
      o = this.sfxData?.spr?.[n],
      a = o ? Math.max(o.w, o.h) : 0,
      r = this.renderer?.capabilities?.maxTextureSize || a,
      l = o?.ornament && this.isPhone() ? Math.min(4096, r) : r;
    if (a > l) {
      Object.assign(e, {
        resizeWidth: Math.floor((o.w * l) / a),
        resizeHeight: Math.floor((o.h * l) / a),
        resizeQuality: "medium",
      });
    }
    return e;
  }
  ["fxGpuFormat"]() {
    if (this._fxGpuFmt !== void 0) return this._fxGpuFmt;
    this._fxGpuFmt = null;
    try {
      if (localStorage.getItem("jx2web.nogputex") === "1") return null;
    } catch {}
    let t = this.renderer?.getContext?.();
    if (
      !t ||
      typeof WebGL2RenderingContext === "undefined" ||
      !(t instanceof WebGL2RenderingContext)
    )
      return null;
    for (let [e, o, a, r] of [
      ["WEBGL_compressed_texture_astc", "astc", 37808, 37840],
      ["EXT_texture_compression_bptc", "bc7", 36492, 36493],
      ["WEBGL_compressed_texture_etc", "etc2", 37496, 37497],
    ])
      if (t.getExtension(e) && this.fxGpuWorks(t, r)) {
        this._fxGpuFmt = {
          name: o,
          format: a,
          internal: r,
        };
        break;
      }
    if (this._fxGpuFmt) {
      this._fxGpuIndex = fetch("assets/spr-gpu/index.json")
        .then((e) => (e.ok ? e.json() : {}))
        .catch(() => ({}))
        .then((fxGpuSheets) => {
          this.fxGpuSheets = fxGpuSheets;
          return fxGpuSheets;
        });
    }
    return this._fxGpuFmt;
  }
  ["fxGpuWorks"](n, t) {
    let o = n.createTexture(),
      a = n.getParameter(n.TEXTURE_BINDING_2D);
    try {
      for (; n.getError(););
      n.bindTexture(n.TEXTURE_2D, o);
      n.compressedTexImage2D(n.TEXTURE_2D, 0, t, 4, 4, 0, new Uint8Array(16));
      return n.getError() === n.NO_ERROR;
    } catch {
      return false;
    } finally {
      n.bindTexture(n.TEXTURE_2D, a);
      n.deleteTexture(o);
    }
  }
  ["fxGpuTex"](n) {
    let e = this.fxGpuFormat(),
      o = e && this.fxGpuSheets?.[n];
    if (!o) return null;
    let [a, r] = o,
      compressedTexture = new CompressedTexture([], a, r, e.format);
    compressedTexture.magFilter = compressedTexture.minFilter = 1006;
    compressedTexture.generateMipmaps = false;
    compressedTexture.colorSpace = "srgb";
    compressedTexture.userData.gpu = false;
    compressedTexture.userData.loaded = fetch(
      "assets/spr-gpu/" + n + "." + e.name + ".ktx",
    )
      .then((d) => {
        if (!d.ok) throw new Error(d.status);
        return d.arrayBuffer();
      })
      .then((d) => {
        let p = new DataView(d),
          h = (c) => p.getUint32(12 + c * 4, true);
        if (
          p.getUint32(0, true) !== 1481919403 ||
          h(0) !== 67305985 ||
          h(4) !== e.internal ||
          h(6) !== a ||
          h(7) !== r
        )
          throw new Error("KTX");
        let g = 64 + h(12),
          u = p.getUint32(g, true);
        compressedTexture.mipmaps = [
          {
            data: new Uint8Array(d, g + 4, u),
            width: a,
            height: r,
          },
        ];
        compressedTexture.needsUpdate = true;
        try {
          this.renderer.initTexture(compressedTexture);
        } catch {}
        compressedTexture.userData.gpu = true;
        return compressedTexture;
      })
      .catch(() => null);
    return compressedTexture;
  }
  ["fxUpload"](n, t) {
    n.image = t;
    n.needsUpdate = true;
    let o = this.renderer?.getContext?.();
    if (
      t.width * t.height * 4 <= 2 * Fm ||
      typeof WebGL2RenderingContext === "undefined" ||
      !(o instanceof WebGL2RenderingContext) ||
      Math.max(t.width, t.height) >
        (this.renderer.capabilities?.maxTextureSize || 1 / 0)
    )
      return n;
    n.userData.gpu = false;
    let a = Math.max(8, Math.floor(Fm / 4 / t.width)),
      r = [];
    for (let l = 0; l < t.height; l += a)
      r.push(
        createImageBitmap(t, 0, l, t.width, Math.min(a, t.height - l), {
          premultiplyAlpha: "none",
          colorSpaceConversion: "default",
        }).then((d) => ({
          y: l,
          b: d,
        })),
      );
    return Promise.all(r)
      .then(
        (l) =>
          new Promise((d) =>
            (this.fxJobs ||= []).push({
              tex: n,
              list: l,
              i: -1,
              done: d,
            }),
          ),
      )
      .catch(() => {
        n.userData.gpu = true;
        return n;
      });
  }
  ["stepFxUploads"](n = performance.now() + nv) {
    let fxJobs = this.fxJobs;
    if (!fxJobs?.length) return;
    let renderer = this.renderer,
      a = renderer.getContext(),
      r = 0;
    for (; fxJobs.length && r++ < 4 && performance.now() < n;) {
      let l = fxJobs[0],
        d = l.tex;
      try {
        if (l.i < 0) {
          d.source.dataReady = false;
          renderer.initTexture(d);
          d.source.dataReady = true;
          l.i = 0;
          continue;
        }
        let { y, b } = l.list[l.i++];
        renderer.state.bindTexture(
          a.TEXTURE_2D,
          renderer.properties.get(d).__webglTexture,
        );
        a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL, false);
        a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        a.pixelStorei(
          a.UNPACK_COLORSPACE_CONVERSION_WEBGL,
          a.BROWSER_DEFAULT_WEBGL,
        );
        a.texSubImage2D(a.TEXTURE_2D, 0, 0, y, a.RGBA, a.UNSIGNED_BYTE, b);
        b.close?.();
        if (l.i < l.list.length) continue;
      } catch {
        d.source.dataReady = true;
        d.needsUpdate = true;
        try {
          renderer.initTexture(d);
        } catch {}
      }
      for (let s of l.list.slice(l.i)) s.b.close?.();
      fxJobs.shift();
      d.userData.gpu = true;
      l.done(d);
    }
  }
  ["partReach"](n, t) {
    if (n.reach !== void 0) return n.reach;
    let o = (l) => {
        let s = 0;
        for (let p of l || [])
          s = Math.max(s, Math.hypot(p[1] || 0, p[2] || 0, p[3] || 0));
        return s;
      },
      a = n.off ? Math.hypot(n.off[0] || 0, n.off[1] || 0, n.off[2] || 0) : 0,
      r = Math.hypot(n.w || 0, n.h || 0) / 2;
    if (t?.p)
      for (let l = 0; l < t.p.length; l += 3)
        r = Math.max(r, Math.hypot(t.p[l], t.p[l + 1], t.p[l + 2]));
    return (n.reach =
      a + o(n.tr?.p) + o(n.tr?.o) + r * Math.max(1, o(n.tr?.s)));
  }
  ["partOffView"](n, t, e, o) {
    if (t.skin || n.opt?.rise || n.opt?.orn || !t.pr) return false;
    let r = this.cam,
      l =
        this.partReach(t.pr, t.mesh) * 0.5 * (n.opt?.scale || 1) +
        Math.abs(n.opt?.actor ? n.h || 0 : 4) +
        40;
    return (
      Math.abs(e - r.x) > this.vw / 2 / r.zoom + l ||
      Math.abs(o - r.y) > this.vh / 2 / r.zoom + l
    );
  }
  followOnly(n, t, e, o) {
    let r = t.m;
    if (
      !r ||
      !t.stepped ||
      n.opt?.follow ||
      n.bone?.owner?.player ||
      n.opt?.rise ||
      !(((t.phase ??= Math.random() < 0.5 ? 0 : 1) + this.frame) & 1)
    )
      return false;
    let l = o - t.lastR,
      d = e - t.lastS,
      s = -l - (n.opt?.actor ? (n.h || 0) - (t.lastH || 0) : 0);
    t.lastS = e;
    t.lastR = o;
    t.lastH = n.h;
    if (d || s)
      if (r.matrixAutoUpdate === false) {
        let elements = r.matrix.elements;
        elements[12] += d;
        elements[13] += s;
        elements[14] += l * WORLD_SCALE;
        r.matrixWorldNeedsUpdate = true;
      } else
        r.position.set(
          r.position.x + d,
          r.position.y + s,
          r.position.z + l * WORLD_SCALE,
        );
    return true;
  }
  ["stepPart2"](n, t, e, o, a) {
    if (n.opt?.orn) {
      t.ground = false;
    }
    if (this.partOffView(n, t, o, a)) {
      if (t.m) {
        t.m.visible = false;
      }
      t.stepped = false;
      return;
    }
    if (this.crowd && this.followOnly(n, t, o, a)) return;
    let l = super.stepPart2(n, t, e, o, a),
      d = n.opt?.rise;
    if (t.ground && t.m) {
      X4(t.m, n, a);
    } else {
      if (t.m && n.opt?.actor && !n.opt.orn && !n.opt.to && !n.bone) {
        U4(t, n, a);
      }
    }
    t.stepped = true;
    t.lastS = o;
    t.lastR = a;
    t.lastH = n.h;
    if (t.kind === "q2" && t.m?.visible !== false) {
      let array = t.m.geometry.attributes.uv.array,
        u = array[5];
      array[5] = array[7] = array[1];
      array[1] = array[3] = u;
    }
    let s = t.m?.material?.map?.image;
    if (
      t.m &&
      t.m.material.map &&
      (!(s && s.width && s.complete !== false) ||
        t.m.material.map.userData?.gpu === false)
    ) {
      t.m.visible = false;
    }
    let p = t.m?.material?.color;
    if (p && t.m.visible !== false) {
      p.setRGB(ah(p.r), ah(p.g), ah(p.b));
    }
    if (
      t.kind === "q2" &&
      !t.ground &&
      t.m?.visible !== false &&
      n.opt?.orn &&
      n.boneRot &&
      n.bz !== void 0
    ) {
      let g = t.pr?.tr || {},
        u = n.loop || n.opt.to ? e % (n.e?.dur || 500) : e,
        c = t.pr?.off || [0, 0, 0],
        m = this.trackAt(g.p, u, [0, 0, 0]),
        f = this.trackAt(g.o, u, [0, 0, 0]),
        w = c[0] + m[0] + f[0],
        x = c[1] + m[1] + f[1],
        b = c[2] + m[2] + f[2],
        v = 0.5 * (n.opt.scale || 1),
        [y, k, C] = Bm(n.boneRot, n.opt.orn, w, x, b, v, n.tilt);
      t.m.position.x += y - w * v;
      t.m.position.y += k - (x * 0.866 - b * 0.5) * v;
      t.m.position.z = n.bz + C;
      if (t.pr.noZ) {
        t.m.material.depthTest = false;
      }
    } else if (t.kind === "q2" && !t.ground && t.m?.visible !== false) {
      let g = this.turnOf(n);
      if (g) {
        let u = t.pr?.tr || {},
          c = n.loop || n.opt.to ? e % (n.e?.dur || 500) : e,
          m = t.pr?.off || [0, 0, 0],
          f = this.trackAt(u.p, c, [0, 0, 0]),
          w = this.trackAt(u.o, c, [0, 0, 0]),
          x = m[0] + f[0] + w[0],
          b = m[1] + f[1] + w[1],
          v = m[2] + f[2] + w[2],
          [y, k] = g,
          C = -k * x + y * b,
          T = v,
          $ = y * x + k * b,
          M = 0.5 * (n.opt.scale || 1),
          E = n.opt.flat ? 0.45 : 1;
        t.m.position.x += (C - x) * M;
        t.m.position.y += (T * 0.866 - $ * 0.5 - (b * 0.866 - v * 0.5)) * M * E;
      }
    }
    if (n.opt?.coneBoost && t.pr?.t === 4 && t.m.visible !== false) {
      t.m.material.opacity = Math.min(1, t.m.material.opacity * 4);
    }
    let h = t.pr?.coneTop;
    if (h && t.kind === "m3" && t.mesh && t.m.visible !== false) {
      let g = this.trackAt(
        h,
        n.loop || n.opt.to ? e % (n.e?.dur || 500) : e,
        [1],
      )[0];
      if (g !== t.coneK) {
        t.coneK = g;
        t.m.geometry.userData.moved = true;
        let position = t.m.geometry.attributes.position,
          array = position.array,
          m = t.mesh.p;
        for (let f = 0; f < array.length; f += 6)
          ((array[f] = m[f] * g), (array[f + 2] = m[f + 2] * g));
        position.needsUpdate = true;
      }
    }
    if (d && t.m?.visible !== false) {
      let g = this.riseOffset(d, e);
      if (g) {
        if (t.m.matrixAutoUpdate === false) {
          t.m.matrix.elements[13] += g;
          t.m.matrixWorldNeedsUpdate = true;
        } else {
          t.m.position.y += g;
        }
      }
    }
    return l;
  }
  ["orientFlyingEffects"]() {
    let effectV2 = this.effectV2;
    if (!effectV2 || effectV2.flyOriented) return;
    effectV2.flyOriented = true;
    let e = effectV2.stepMesh.bind(effectV2),
      o,
      a,
      r,
      l,
      d,
      s,
      p = effectV2.meshGeometry.bind(effectV2),
      h = new Map(),
      g = 0;
    effectV2.meshGeometry = (u) => {
      let m = h.get(u),
        f = m?.pop();
      if (f) {
        g--;
        f.userData.uvF =
          f.userData.uvS =
          f.userData.uvM =
          f.userData.uvA =
            void 0;
        delete f.userData.fxGpu;
        if (f.userData.moved) {
          f.userData.moved = false;
          let position = f.attributes.position;
          position.array.set(u.p);
          position.needsUpdate = true;
        }
        return f;
      }
      let w = p(u),
        dispose = w.dispose;
      w.dispose = function () {
        let v = h.get(u);
        if (!v) {
          h.set(u, (v = []));
        }
        if (v.length >= 24 || g >= 1500) return dispose.call(this);
        v.push(this);
        g++;
      };
      return w;
    };
    effectV2.stepMesh = (u, c, m, f, w, x) => {
      if (c.skin) {
        this.skinEffect(c, m);
      }
      e(u, c, m, f, w, x);
      if (u.opt.orn && c.m.visible && K4.has(c.pr?.t)) {
        V4(u, c, m, f, w, x);
      }
      let v = u.opt.to,
        y = c.m,
        k = u.opt.dir,
        C = u.bone?.turn && u.boneRot;
      if (!y.visible || !(v || u.opt.face || k || C)) return;
      let T = 0,
        $ = 0;
      if (C) T = 1;
      else if (k) ((T = k[0]), ($ = k[1]));
      else if (v) {
        let B = u.opt.flip ? -1 : 1;
        T = B * (v.sx - u.sx);
        $ = B * 2 * (v.sy - u.sy);
      } else {
        let B = this.faceYaw(u.opt.face);
        if (B == null) return;
        T = -Math.sin(B);
        $ = -Math.cos(B);
      }
      if (Math.hypot(T, $) < 0.001) return;
      if (!o) {
        o = y.matrix.constructor;
        l = new o();
        d = new o();
        a = new o();
        r = new o();
        s = new o();
      }
      let M = 0.5 * (u.opt.scale || 1),
        E = u.opt.flat ? 0.45 : 1;
      a.set(
        M,
        0,
        0,
        0,
        0,
        0.866 * M * E,
        -0.5 * M * E,
        0,
        0,
        0.002,
        0.005,
        0,
        0,
        0,
        0,
        1,
      );
      r.copy(a).invert();
      if (v && u.opt.move === 0 && !C) return;
      let S = Math.hypot(T, $),
        P = T / S,
        q = $ / S;
      if (C) {
        let boneRot = u.boneRot;
        l.set(
          boneRot[0],
          boneRot[3],
          boneRot[6],
          0,
          boneRot[1],
          boneRot[4],
          boneRot[7],
          0,
          boneRot[2],
          boneRot[5],
          boneRot[8],
          0,
          0,
          0,
          0,
          1,
        );
        if (u.opt.orn) {
          l.multiply(z4(o, u.opt.orn));
        }
      } else l.set(-q, P, 0, 0, 0, 0, 1, 0, P, q, 0, 0, 0, 0, 0, 1);
      let elements = y.matrix.elements,
        D = elements[12],
        V = elements[13],
        ft = elements[14],
        Q = -w - (u.opt.actor ? u.h : 4),
        X = w * WORLD_SCALE + 6;
      d.copy(y.matrix).setPosition(0, 0, 0);
      let lt = C && u.opt.orn && u.bz !== void 0;
      if (lt) {
        let B = Math.cos(u.tilt),
          j = Math.sin(u.tilt);
        s.set(M, 0, 0, 0, 0, B * M, -j * M, 0, 0, j * M, B * M, 0, 0, 0, 0, 1);
        if (c.pr?.noZ) {
          y.material.depthTest = false;
        }
      }
      y.matrix
        .copy(lt ? s : a)
        .multiply(l)
        .multiply(r);
      let jt = y.matrix.elements,
        _t = D - f,
        st = V - Q,
        ot = ft - X,
        xt = f + jt[0] * _t + jt[4] * st + jt[8] * ot,
        I = Q + jt[1] * _t + jt[5] * st + jt[9] * ot,
        A = X + jt[2] * _t + jt[6] * st + jt[10] * ot;
      if (lt) {
        let [B, j, F] = Bm(u.boneRot, u.opt.orn, 0, 0, 0, M, u.tilt);
        xt += B;
        I += j;
        A += u.bz - X + F;
      }
      y.matrix.multiply(d).setPosition(xt, I, A);
      y.matrixWorldNeedsUpdate = true;
    };
  }
  ["faceYaw"](n) {
    let e = n?.player ? this.player?.group : this.npcs.get(n?.npc)?.ch?.group;
    return e ? e.rotation.y : null;
  }
  ["effectSize"](n, t = false) {
    let o = (this.fxSizes ||= new Map()),
      a = t ? n + "#mesh" : n;
    if (o.has(a)) return o.get(a);
    let sfxData = this.sfxData,
      l = sfxData?.sfx?.[n],
      d = 0;
    for (let s of l?.prims || []) {
      if (t && s.t !== 6) continue;
      let p = s.tr?.s?.length
          ? Math.max(
              ...s.tr.s.map((u) =>
                Math.max(Math.abs(u[1]), Math.abs(u[2]), Math.abs(u[3])),
              ),
            )
          : 1,
        h = s.mesh && sfxData.meshes[s.mesh],
        g = Math.max(s.w || 0, s.h || 0);
      if (h) {
        let u = [1 / 0, 1 / 0, 1 / 0],
          c = [-1 / 0, -1 / 0, -1 / 0];
        for (let m = 0; m < h.p.length; m += 3)
          for (let f = 0; f < 3; f++)
            ((u[f] = Math.min(u[f], h.p[m + f])),
              (c[f] = Math.max(c[f], h.p[m + f])));
        g = Math.max(c[0] - u[0], c[1] - u[1], c[2] - u[2]);
      }
      d = Math.max(d, g * p);
    }
    o.set(a, d);
    return d;
  }
  ["isGroundPart"](n) {
    if (n.groundPart !== void 0) return n.groundPart;
    let e = n.mesh && this.sfxData?.meshes?.[n.mesh],
      o = !!e;
    if (e) {
      let a = n.tr?.s?.length
          ? Math.max(...n.tr.s.map((h) => Math.abs(h[2])))
          : 1,
        r = 1 / 0,
        l = -1 / 0,
        d = 1 / 0,
        s = -1 / 0;
      for (let h = 0; h < e.p.length; h += 3)
        ((r = Math.min(r, e.p[h + 1])),
          (l = Math.max(l, e.p[h + 1])),
          (d = Math.min(d, e.p[h])),
          (s = Math.max(s, e.p[h])));
      n.groundWidth =
        (s - d) *
        (n.tr?.s?.length ? Math.max(...n.tr.s.map((h) => Math.abs(h[1]))) : 1);
      let p = Math.max(
        0,
        ...[n.tr?.p, n.tr?.o].flatMap((h) =>
          (h || []).map((g) => Math.abs(g[2])),
        ),
      );
      o =
        (l - r) * a <= 20 &&
        Math.max(Math.abs(r), Math.abs(l)) * a +
          Math.abs(n.off?.[1] || 0) +
          p <=
          20;
    }
    return (n.groundPart = o);
  }
  effectCenterY(n) {
    let e = (this.fxCenters ||= new Map());
    if (e.has(n)) return e.get(n);
    let sfxData = this.sfxData,
      a = sfxData?.sfx?.[n],
      r = 0,
      l = 0;
    for (let d of a?.prims || []) {
      let s = d.mesh && sfxData.meshes[d.mesh];
      if (!s) continue;
      let p = d.tr?.s?.[0]?.[2] ?? 1,
        h = (d.off?.[1] || 0) + (d.tr?.p?.[0]?.[2] || 0),
        g = 1 / 0,
        u = -1 / 0;
      for (let c = 1; c < s.p.length; c += 3)
        ((g = Math.min(g, s.p[c])), (u = Math.max(u, s.p[c])));
      if ((u - g) * Math.abs(p) > r) {
        r = (u - g) * Math.abs(p);
        l = ((g + u) / 2) * p + h;
      }
    }
    e.set(n, l);
    return l;
  }
  ["addOrnamentFx"](n) {
    n.meshes ||= {};
    _m(n);
    Dm(n);
    Wm(n);
    Im(n);
    for (let e of Object.values(n.spr || {}))
      ((e.ornament = true), e.iv > 1 && (e.iv *= e.f?.length || 1));
    for (let e of Object.values(n.sfx || {})) {
      let o = Math.max(
        0,
        ...(e.prims || []).map((a) => a.tr?.c?.at(-1)?.[0] || 0),
      );
      if (o >= 400 && o < e.dur) {
        e.dur = o;
      }
      for (let a of e.prims || [])
        a.fl & 65536 ? (a.noZ = true) : a.fl & 65280 || (a.fl |= 65536);
    }
    for (let e of ["sfx", "spr", "meshes"])
      Object.assign((this.sfxData[e] ||= {}), n[e] || {});
  }
  ["loadSfx"]() {
    return (this.sfxFixed ||= Promise.all([
      super.loadSfx(),
      (this.effectIndex ||= fetch("assets/effects/index.json")
        .then((t) => (t.ok ? t.json() : {}))
        .catch(() => ({}))),
    ]).then(([t, e]) => {
      if (t?.meshes) {
        _m(t);
        tv(t);
        Dm(t);
        Wm(t);
        Im(t);
        rv(t);
        lv(t);
      }
      return t;
    }));
  }
  ["effectAnim"](n) {
    this.effectIndex ||= fetch("assets/effects/index.json")
      .then((e) => (e.ok ? e.json() : {}))
      .catch(() => ({}));
    this.effectAnims ||= new Map();
    if (!this.effectAnims.has(n)) {
      this.effectAnims.set(
        n,
        this.effectIndex.then((e) =>
          e[n]
            ? fetch("assets/effects/" + e[n] + ".json")
                .then((o) => (o.ok ? o.json() : null))
                .catch(() => null)
            : null,
        ),
      );
    }
    return this.effectAnims.get(n);
  }
  attachEffectAnim(n) {
    this.effectAnim(n.name).then((e) => {
      if (!e || !n.meshes) return;
      let a = false;
      n.meshes.forEach((r, l) => {
        let s = e[l];
        if (!s || r.kind !== "m3" || !r.mesh || r.mesh.p.length !== s.nv * 3)
          return;
        let p = n.loop ? 0 : n.dur || this.sfxData?.sfx?.[n.name]?.dur || 0,
          { ms: h, once } = xg(
            (s.anim || s.vtx).rate,
            (s.anim || s.vtx).nf,
            p,
            !!n.opt?.to,
          );
        if (s.vtx) {
          r.skin = {
            d: s,
            ms: h,
            once,
          };
          return;
        }
        let u = (s.boneMap ||= s.bones.map((c) => s.anim.bones.indexOf(c)));
        r.skin = {
          d: s,
          map: u,
          bm: new Float32Array(s.bones.length * 16),
          tmp: new Float32Array(16),
          ms: h,
          once,
        };
        a = true;
      });
      if (a) {
        this.effectFrameCache ||= Ig();
        this.effectIndex.then((r) => {
          let d = r[n.name];
          if (d) {
            this.effectFrameCache
              .prepare("assets/effects/" + d + ".json")
              .then((s) => {
                if (s) {
                  n.meshes?.forEach((h, g) => {
                    let c = s[g];
                    if (
                      c &&
                      h.skin?.d?.anim &&
                      c.nv === h.skin.d.nv &&
                      c.nf === h.skin.d.anim.nf
                    ) {
                      h.skin.frames = c;
                      if (!n.opt?.orn) {
                        h.skin.gpuRecord = this.fxBatch?.animation(h.m, c);
                      }
                    }
                  });
                }
              });
          }
        });
      }
    });
  }
  skinEffect(n, t) {
    n.m.geometry.userData.moved = true;
    let gpuRecord = n.skin.gpuRecord;
    if (gpuRecord?.ready && this.fxBatch?.on) {
      let y = cg(
        gpuRecord.clip,
        t,
        n.skin.ms,
        n.skin.once,
        (n.skin.gpuSample ||= {}),
      );
      n.m.geometry.userData.fxGpu ||= {
        record: gpuRecord,
        sample: y,
      };
      return;
    }
    delete n.m.geometry.userData.fxGpu;
    if (n.skin.frames) {
      let position = n.m.geometry.attributes.position;
      if (
        Fg(
          n.skin.frames,
          t,
          n.skin.ms,
          n.skin.once,
          position.array,
          (n.skin.frameSample ||= {}),
        )
      ) {
        position.needsUpdate = true;
      }
      return;
    }
    let { d, map, bm: l, tmp, ms: s } = n.skin,
      p = d.anim || d.vtx,
      h = n.skin.once
        ? Math.min(p.nf - 1, Math.max(0, t) / s)
        : (Math.max(0, t) / s) % p.nf,
      g = Math.floor(h),
      u = Math.min(g + 1, p.nf - 1) % p.nf,
      c = h - g,
      array = n.m.geometry.attributes.position.array;
    if (n.skin.poseTime === h && n.skin.poseOutput === array) return;
    n.skin.poseTime = h;
    n.skin.poseOutput = array;
    if (d.vtx) {
      let y = n.m.geometry.attributes.position.array,
        { idx, nf: C, f: T } = d.vtx;
      for (let $ = 0; $ < idx.length; $++) {
        let M = ($ * C + g) * 3,
          E = ($ * C + u) * 3,
          S = idx[$] * 3;
        y[S] = T[M] + (T[E] - T[M]) * c;
        y[S + 1] = T[M + 1] + (T[E + 1] - T[M + 1]) * c;
        y[S + 2] = T[M + 2] + (T[E + 2] - T[M + 2]) * c;
      }
      n.m.geometry.attributes.position.needsUpdate = true;
      return;
    }
    let f = d.bones.length;
    for (let y = 0; y < f; y++) {
      let k = map[y];
      if (k < 0) {
        l.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], y * 16);
        continue;
      }
      let C = (k * p.nf + g) * 16,
        T = (k * p.nf + u) * 16;
      for (let E = 0; E < 16; E++)
        tmp[E] = p.m[C + E] * (1 - c) + p.m[T + E] * c;
      let $ = d.inv,
        M = y * 16;
      for (let E = 0; E < 4; E++)
        for (let S = 0; S < 4; S++)
          l[M + E * 4 + S] =
            $[M + E * 4] * tmp[S] +
            $[M + E * 4 + 1] * tmp[4 + S] +
            $[M + E * 4 + 2] * tmp[8 + S] +
            $[M + E * 4 + 3] * tmp[12 + S];
    }
    let w = n.m.geometry.attributes.position.array,
      x = d.pos,
      b = d.si,
      v = d.sw;
    for (let y = 0; y < d.nv; y++) {
      let k = x[y * 3],
        C = x[y * 3 + 1],
        T = x[y * 3 + 2],
        $ = 0,
        M = 0,
        E = 0;
      for (let S = 0; S < 4; S++) {
        let P = v[y * 4 + S];
        if (!P) continue;
        let q = b[y * 4 + S] * 16;
        $ += P * (k * l[q] + C * l[q + 4] + T * l[q + 8] + l[q + 12]);
        M += P * (k * l[q + 1] + C * l[q + 5] + T * l[q + 9] + l[q + 13]);
        E += P * (k * l[q + 2] + C * l[q + 6] + T * l[q + 10] + l[q + 14]);
      }
      w[y * 3] = $;
      w[y * 3 + 1] = M;
      w[y * 3 + 2] = E;
    }
    n.m.geometry.attributes.position.needsUpdate = true;
  }
  ["boneWorld"](n, t, e, o = null) {
    let r = n.player
        ? {
            ch: this.player,
            sy: this.pos.y / 2,
          }
        : this.npcs.get(n.npc),
      l = r?.ch,
      d = l?.anim;
    if (!d || !l.group) return null;
    let s = (d.boneIndex ||= new Map()),
      p = -1;
    for (let x of t)
      if (
        (s.has(x) ||
          s.set(
            x,
            d.bones.findIndex((b) => Td(b) === Td(x)),
          ),
        (p = s.get(x)) >= 0)
      )
        break;
    if (p < 0) return null;
    let h = (l.t / d.ms) % d.nf,
      g = Math.floor(h),
      u = (g + 1) % d.nf,
      c = h - g,
      m = (p * d.nf + g) * 16,
      f = (p * d.nf + u) * 16;
    e.set(
      d.m[m + 12] * (1 - c) + d.m[f + 12] * c,
      d.m[m + 13] * (1 - c) + d.m[f + 13] * c,
      d.m[m + 14] * (1 - c) + d.m[f + 14] * c,
    );
    let group = l.group;
    group.updateMatrix();
    if (group.parent) {
      group.matrixWorld.multiplyMatrices(
        group.parent.matrixWorld,
        group.matrix,
      );
    } else {
      group.matrixWorld.copy(group.matrix);
    }
    e.applyMatrix4(group.matrixWorld);
    if (o) {
      fg(d.m, m, f, c, l.group.rotation.y, o);
    }
    return r.sy;
  }
  ["handSockets"](n) {
    let e = n?.constructor;
    if (!e) return;
    if (Object.prototype.hasOwnProperty.call(e.prototype, "socketsPatched")) {
      Xm(n, this.index);
      return;
    }
    e.prototype.socketsPatched = true;
    let update = e.prototype.update;
    e.prototype.update = function (a) {
      let l = update.call(this, a);
      for (let d of this.attach || []) {
        let s = d.part?.mesh;
        if (!s?.visible || !vg.has(d.bone)) continue;
        let elements = s.matrix.elements,
          socketed = d.socketed;
        if (!(socketed && socketed.every((g, u) => g === elements[u]))) {
          wg(elements, d.adj?.elements);
          d.socketed = elements.slice();
          s.matrixWorldNeedsUpdate = true;
        }
      }
      return l;
    };
    Xm(n, this.index);
    n.update(0);
  }
  ["riderBowHeight"]() {
    if (!this.P?.mounted || !this.player?.group) return 0;
    let t = (this.bowVec ||= this.player.group.position.clone());
    return this.boneWorld(
      {
        player: true,
      },
      Sm[3],
      t,
    ) == null
      ? 0
      : t.y - this.player.group.matrixWorld.elements[13];
  }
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
      (e?.n?.player?.act !== void 0 || (e?.n?.mon && e.n.animation !== void 0))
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
  }
  ["onHitFx"](n) {
    if (n?.skill) {
      if (n.to === "player") {
        this.hitFxSelf(n.skill);
      } else {
        this.hitFx(n.skill, n.idx);
      }
    }
  }
  get blood() {
    return (this._blood ||= new ImpactParticles());
  }
  get ["pkTally"]() {
    return (this._pk ||= new CombatTextRenderer());
  }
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
  }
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
  }
  ["hitFxSelf"](n) {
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
  }
  ["hitFxSelfOne"](n, t) {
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
      r = !!(this.missileRules?.get(+n)?.pierce || this.remotePierce?.get(+n)),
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
  }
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
  }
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
  }
  ["standingShots"](n) {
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
  }
  ["addFloat"](...n) {
    if (!this.noHitFloat) return super.addFloat(...n);
  }
  ["stepSfx"](n) {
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
  }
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
  }
  ["preloadSkillFx"](n, t = new Set()) {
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
  }
  ["preloadSkills"](n) {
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
  }
  ["warmClip"](n) {
    let e = this.player?.constructor;
    if (!n || !e?.prototype?.play) return;
    let o = (this.warmedClips ||= new Set());
    if (!o.has(n)) {
      o.add(n);
      try {
        Promise.resolve(e.prototype.play.call({}, n)).catch(() => {});
      } catch {}
    }
  }
  ["preloadSkillClips"](n, t = new Set()) {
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
  }
  ["spawnsMissiles"](n) {
    let e = this.fxOf(n),
      o = this.missileRules?.get(n);
    return !!(
      e?.m &&
      o?.form &&
      ((e.fly || []).length || (e.vanish || []).length) &&
      !this.game.combat.skillInfo(n)?.channel
    );
  }
  ["castFx"](n, t, e = this.castSerial) {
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
    if (!this.sfxData?.skills?.[Cd[n] || n] && this.game.skillTable?.has(+n)) {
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
            this.playSfx(h, this.pos.x, this.pos.y / 2, (this.ph || 88) * 0.5, {
              follow: true,
              cast: e,
              attach: a.bp?.[g] || 0,
              ...w,
            });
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
  }
  ["basicClassOf"](n) {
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
  }
  static weaponKeyClass(n) {
    return n
      ? i
          .decode(n)
          .replace(/\d+[a-z]*$/, "")
          .trim()
      : "";
  }
  ["actClassOf"](n) {
    let e = this.actTab?.u || {},
      o = n ? i.decode(n) : "";
    if (!o) return "";
    let a = e[o];
    if (!a) {
      let r = o.replace(/\d+[a-z]*$/, ""),
        l = r && Object.keys(e).find((d) => d.startsWith(r));
      a = l ? e[l] : null;
    }
    return a ? String(a.普通站立 || "").replace("普通站立", "") : "";
  }
  ["ownWeapon"]() {
    let t = this.weaponAnimKey(),
      e = this.game.player?.equip?.weapon,
      o = e?.w || (e && this.game.equipInfo?.(e)?.w) || "";
    return {
      ...t,
      key: i.weaponKeyClass(o),
      act: this.actClassOf(o),
      basic: this.basicClassOf(e?.d),
    };
  }
  ["basicAttackClip"]() {
    return !this.pc || this.P.mounted
      ? null
      : El(
          !!this.P.mounted,
          this.ownWeapon(),
          Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims),
        );
  }
  ["skillClips"](n, t = "burst", e = 0) {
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
  }
  ["burstFallbackLoop"](n) {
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
  }
  ["phaseLoopClip"](n) {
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
  }
  ["syncAuras"](n) {
    let fxOf = this.fxOf;
    this.fxOf = (d) => {
      if (!this.sfxData?.skills?.[Cd[d] || d] && this.game.skillTable?.has(+d))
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
  }
  ["syncRemoteAuras"](n) {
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
  }
  ["remoteOriginCast"](n) {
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
  }
  ["remoteSpawn"](n, t, e) {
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
  }
  onServerMissile(n) {
    if (!n || !n.id) return;
    this.serverMissiles ||= new Map();
    let e = (l) => l * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      o = 55.55555555555556 / (this.gameSpeed || 1),
      a = performance.now();
    if (n.op === "s") {
      let l = this.fxOf(n.sk);
      if (!l) return;
      this.preloadSkillFx(n.sk);
      let d = l.m || {},
        s = Math.max(0, (d.height || 0) * 0.5 * 0.866 * yr),
        p =
          d.zspeed || d.zacc
            ? {
                h0: d.height || 0,
                vz: (d.zspeed << 24) >> 24,
                az: (d.zacc << 24) >> 24,
                frame: o,
                life: n.life || d.life || 8,
              }
            : null,
        h = {
          id: n.id,
          skill: n.sk,
          fx: l,
          h: s,
          x: e(n.x),
          y: e(n.y),
          ux: +n.ux || 0,
          uy: +n.uy || 0,
          v: Math.abs(+n.v || 0),
          t0: a,
          endAt: a + Math.max(120, (n.life || 8) * o + 100),
          end: false,
          hit: false,
        };
      this.serverMissiles.set(n.id, h);
      if (this.serverMissiles.size > 512)
        for (let [f, w] of this.serverMissiles)
          (w.end || a > w.endAt) && this.serverMissiles.delete(f);
      let g = () => {
          let w = Math.max(0, (performance.now() - h.t0) / o),
            x = h.x + h.ux * h.v * w,
            b = h.y + h.uy * h.v * w,
            v = h.end || performance.now() >= h.endAt;
          return {
            sx: x,
            sy: b / 2,
            dir: [h.ux * 1024, h.uy * 1024],
            end: v,
            hit: h.hit,
          };
        },
        u = false,
        c = (f) => {
          this.serverMissiles.delete(n.id);
          if (!(u || f.hit)) {
            u = true;
            for (let x of l.vanish || [])
              this.playSfx(x, f.sx, f.sy, s, {
                spawned: true,
                actor: true,
              });
          }
        },
        m = Math.max(120, (n.life || 8) * o + 120);
      for (let f of l.fly || [])
        this.playSfx(f, h.x, h.y / 2, s, {
          path: g,
          onEnd: c,
          vanishes: (l.vanish || []).length > 0,
          ms: m,
          loop: true,
          spawned: true,
          actor: true,
          rise: p,
        });
      return;
    }
    let r = this.serverMissiles.get(n.id);
    if (r) {
      if (n.op === "t")
        ((r.x = e(n.x)),
          (r.y = e(n.y)),
          (r.ux = +n.ux || 0),
          (r.uy = +n.uy || 0),
          (r.v = Math.abs(+n.v || 0)),
          (r.t0 = a),
          n.life > 0 && (r.endAt = a + Math.max(120, n.life * o + 100)));
      else if (
        n.op === "e" &&
        ((r.x = e(n.x)),
        (r.y = e(n.y)),
        (r.v = 0),
        (r.t0 = a),
        (r.end = true),
        (r.hit = !n.exp),
        n.exp && (r.fx?.vanish || []).length)
      ) {
        for (let l of r.fx.vanish)
          this.playSfx(l, r.x, r.y / 2, r.h, {
            spawned: true,
            actor: true,
          });
        r.hit = true;
      }
    }
  }
  ["remoteMissile"](n) {
    let e = this.fxOf(n.skill);
    if (!e || !(n.ms > 0)) return;
    this.preloadSkillFx(n.skill);
    let o = (s) => s * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      a = o(n.x),
      r = o(n.y) / 2,
      l = o(n.tx),
      d = o(n.ty) / 2;
    for (let s of e.fly || [])
      this.playSfx(s, a, r, 40, {
        to: {
          sx: l,
          sy: d,
        },
        ms: n.ms,
        actor: true,
      });
    if ((e.vanish || []).length) {
      setTimeout(() => {
        for (let p of e.vanish)
          this.playSfx(p, l, d, 40, {
            actor: true,
          });
      }, n.ms);
    }
  }
  castFxMissiles(n, t, e = this.castSerial) {
    if (!this.spawnsMissiles(n)) return super.castFx(n, t, e);
    let a = this.fxOf(n),
      r = new Set([...(a.fly || []), ...(a.vanish || [])]);
    this.ownMissiles ||= new Map();
    for (let l of r) this.ownMissiles.set(l, performance.now() + 8e3);
    super.castFx(n, t, e);
    this.spawnMissiles(n, t, e);
  }
  ["spawnMissiles"](n, t, e, o = null) {
    let r = jp(o || this),
      l = this.fxOf(n),
      d = this.missileRules.get(n),
      s = d.form || {};
    if (d?.streamed) return;
    let p = s.msl,
      h = p
        ? {
            ...l,
            m: {
              ...l.m,
              life: p.life,
              speed: p.speed,
              height: p.height,
              zspeed: p.zspeed,
              zacc: p.zacc,
              rangeW: p.collideW ?? l.m?.rangeW,
              rangeH: p.collideH ?? l.m?.rangeH,
            },
          }
        : l,
      g = h.m,
      u = this.game.combat.skillInfo(n),
      c = this.game.state?.gameSpeed || 1,
      m = 55.55555555555556 / c,
      f = d.origin || [this.pos.x, this.pos.y / 2],
      w = d.hitsSelf
        ? () => (this.pos ? [this.pos.x, this.pos.y] : null)
        : null,
      x = t && this.npcs.get(t),
      b = !!(x && x.sx !== void 0),
      v = b ? [x.sx, x.sy] : null;
    if (!v) {
      let Q = this.player.group.rotation.y;
      v = [f[0] - Math.sin(Q) * 220, f[1] - Math.cos(Q) * 110];
    }
    let y = mr(v[0] - f[0], (v[1] - f[1]) * 2);
    if (y < 0) {
      let Q = (o?.ch || this.player).group.rotation.y;
      y = mr(-Math.sin(Q) * 100, -Math.cos(Q) * 100);
    }
    let k = Np(s.ref, this.game.skillTable?.get(+n)?.type) ? v : f,
      C = d.count || 1,
      T = s.move || g.move,
      $ = d.params?.p1 || 0,
      M = d.params?.p2 || 0,
      E = td(s.form, C, $, M, y).map((Q) => ({
        pos: [k[0] + Q.x, k[1] + Q.y / 2],
        d: (Q.d + (T === 2 ? 32 : 0)) % 64,
        dir: Math.atan2(
          Wo[(Q.d + (T === 2 ? 32 : 0)) % 64],
          ms[(Q.d + (T === 2 ? 32 : 0)) % 64],
        ),
      })),
      S = (Q, X, lt) => [
        Q[0] + Math.cos(X) * lt,
        Q[1] + (Math.sin(X) * lt) / 2,
      ],
      P = d.delay ?? u?.delay ?? 0,
      q = this.missileTimes(n),
      N = Math.max(0, (g.height || 0) * 0.5 * 0.866 * yr),
      D = Math.max(120, (g.life || 8) * m),
      V = () => e === void 0 || (!this.P.dead && e === this.castSerial),
      ft =
        g.zspeed || g.zacc
          ? {
              h0: g.height || 0,
              vz: (g.zspeed << 24) >> 24,
              az: (g.zacc << 24) >> 24,
              frame: m,
              life: g.life || 8,
            }
          : null;
    E.forEach((Q, X) =>
      setTimeout(
        () => {
          if ((!V() && X === 0 && e !== this.castSerial) || r()) return;
          let jt = Q.pos[0],
            _t = Q.pos[1];
          if (T !== 0 && (T === 3 || g.speed < 0)) {
            if (X === 0) {
              Object.assign(d, {
                flyAt: performance.now(),
                from: Q.pos,
                flyMs: 0,
                toDist: 1,
                speedPx: 0,
              });
              this.flushHits(d);
            }
            this.flyPath(h, {
              x: jt,
              y: _t,
              d: Q.d,
              m: g,
              h: N,
              frame: m,
              serial: e,
              pierce: !!d.pierce,
              track: T === 3 ? s.track || 9 : 0,
              target: b ? t : 0,
              self: !!w,
              rise: ft,
            });
            return;
          }
          if (g.speed > 0 && g.move !== 0) {
            let st = g.speed * (g.life || 8),
              ot = String(this.game.skillTable?.get(+n)?.route),
              xt = ot === "6";
            if (this.grid) {
              let j = (jt - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
                F = (_t * 2 - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
                J = Math.cos(Q.dir),
                _ = Math.sin(Q.dir),
                et = st / MAP_CELL_SIZE,
                O = this.grid.firstBlocked(j, F, j + J * et, F + _ * et);
              if (O != null) {
                st = Math.max(16, O * MAP_CELL_SIZE);
              }
            }
            let I = false;
            if (!d.pierce) {
              let j = Math.cos(Q.dir),
                F = Math.sin(Q.dir),
                J = Math.max(1, g.rangeW || 1),
                _ = Math.max(1, g.rangeH || 1),
                et = (Y, L) => Y >= -Math.trunc(L / 2) && Y < Math.ceil(L / 2),
                O = (Y, L) => [
                  Math.round((Y - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE),
                  Math.round((L - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE),
                ],
                ct = xt ? hg(J, _, j, F) : null,
                yt = [];
              for (let [, Y] of this.npcs)
                Y.n?.mon &&
                  !Y.n.mon.dead &&
                  Y.sx !== void 0 &&
                  yt.push(O(Y.sx, Y.sy * 2));
              let at = w?.();
              if (at && !this.P.dead) {
                yt.push(O(at[0], at[1]));
              }
              let tt = "";
              for (let Y = 0; yt.length && Y <= st; Y += 8) {
                let [L, K] = O(jt + j * Y, _t * 2 + F * Y),
                  kt = L + "," + K;
                if (
                  kt !== tt &&
                  ((tt = kt),
                  yt.some(([Bt, Nt]) =>
                    ct
                      ? ct.some(([ht, Kt]) => Bt - L === ht && Nt - K === Kt)
                      : et(Bt - L, J) && et(Nt - K, _),
                  ))
                ) {
                  st = Y;
                  I = true;
                  break;
                }
              }
            }
            let A = S(Q.pos, Q.dir, st),
              B = Math.max(60, (st / g.speed) * m);
            for (let j of h.fly || [])
              this.playSfx(j, jt, _t, N, {
                to: {
                  sx: A[0],
                  sy: A[1],
                },
                ms: B,
                cast: e,
                spawned: true,
                actor: true,
                speed: g.speed,
                frame: m,
                move: T,
                rise: ft,
              });
            if (!I && (h.vanish || []).length) {
              setTimeout(() => {
                for (let F of h.vanish)
                  this.playSfx(F, A[0], A[1], N, {
                    cast: e,
                    spawned: true,
                    actor: true,
                  });
              }, B);
            }
          } else {
            if (X === 0) {
              Object.assign(d, {
                flyAt: performance.now(),
                from: Q.pos,
                flyMs: 0,
                toDist: 1,
                speedPx: 0,
              });
              this.flushHits(d);
            }
            for (let st of h.fly || []) {
              let ot = this.sfxData?.sfx?.[st]?.dur || 0,
                xt =
                  (h.vanish || []).length || !ot ? D : Math.ceil(D / ot) * ot;
              this.playSfx(st, jt, _t, N, {
                cast: e,
                spawned: true,
                actor: true,
                loop: xt > ot,
                ms: xt,
                rise: ft,
                missile: +n,
                ...(g.type === 1
                  ? {
                      trap: +n,
                    }
                  : {}),
                ...(T !== 0
                  ? {
                      dir: [ms[Q.d], Wo[Q.d]],
                    }
                  : {}),
              });
            }
            if ((h.vanish || []).length) {
              setTimeout(
                () => {
                  for (let ot of h.vanish)
                    this.playSfx(ot, jt, _t, N, {
                      cast: e,
                      spawned: true,
                      actor: true,
                    });
                },
                (h.fly || []).length ? D : 0,
              );
            }
          }
        },
        P + (q[X] || 0),
      ),
    );
  }
  flyPath(n, t) {
    let o = t.m,
      a = Math.max(1, o.life || 8),
      frame = t.frame,
      l = () =>
        t.self && this.pos && !this.P.dead ? [this.pos.x, this.pos.y] : null,
      d = () => {
        let f = [];
        for (let [, x] of this.npcs)
          x.n?.mon &&
            !x.n.mon.dead &&
            x.sx !== void 0 &&
            f.push([x.sx, x.sy * 2]);
        let w = l();
        if (w) {
          f.push(w);
        }
        return f;
      },
      s = () => {
        let f = l();
        if (f) return f;
        let w = t.target && this.npcs.get(t.target);
        return w && w.sx !== void 0 && !w.n?.mon?.dead
          ? [w.sx, w.sy * 2]
          : null;
      },
      p = ug({
        x: t.x,
        y: t.y * 2,
        d: t.d,
        speed: Math.abs(o.speed || 0),
        life: a,
        halt: o.speed < 0,
        pierce: t.pierce,
        track: t.track || 0,
        box: [o.rangeW, o.rangeH],
        cell: MAP_CELL_SIZE,
        foes: d,
        target: s,
      }),
      h = (m) => {
        let w = p.at(m / frame);
        return {
          sx: w.x,
          sy: w.y / 2,
          dir: [ms[w.d], Wo[w.d]],
          end: w.end,
          hit: w.hit,
        };
      },
      g = false,
      u = (m) => {
        if (!(g || m.hit)) {
          g = true;
          for (let w of n.vanish || [])
            this.playSfx(w, m.sx, m.sy, t.h, {
              cast: t.serial,
              spawned: true,
              actor: true,
            });
        }
      },
      c = (n.vanish || []).length > 0;
    for (let m of n.fly || [])
      this.playSfx(m, t.x, t.y, t.h, {
        path: h,
        onEnd: u,
        vanishes: c,
        ms: a * frame + 50,
        loop: true,
        cast: t.serial,
        spawned: true,
        actor: true,
        rise: t.rise,
      });
  }
  missileTimes(n) {
    let e = this.missileRules?.get(n),
      o = e?.count || 1,
      a = e?.form,
      r = 55.55555555555556 / (this.gameSpeed || 1);
    return Array.isArray(e?.waits) && e.waits.length
      ? Array.from(
          {
            length: o,
          },
          (l, d) => Math.max(0, e.waits[d] ?? e.waits.at(-1)),
        )
      : Array.from(
          {
            length: o,
          },
          (l, d) => {
            let p = a?.step || 0,
              h =
                a?.order === 2
                  ? d * p
                  : a?.order === 3
                    ? d * p + (Math.random() * p) / 2
                    : a?.order === 1 && d
                      ? p
                      : 0;
            return Math.round(h * r);
          },
        );
  }
  ["playSfx"](n, t, e, o, a = {}) {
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
      let g = a.followNpc ? this.npcs.get(a.followNpc)?.h || 70 : this.ph || 88;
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
              Math.min(1, Math.hypot(a.to.sx - t, (a.to.sy - e) * 2) / s.reach),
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
  }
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
  }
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
  }
  ["flushHits"](n) {
    let e = n.pending || [];
    n.pending = [];
    for (let { idx, at, skill } of e) {
      let l = Math.max(0, n.flyAt + this.flightTo(n, idx) - performance.now());
      setTimeout(() => this.hitFxNow(skill, idx), l);
    }
  }
  ["hitRule"](n) {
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
  }
  ["hitFx"](n, t) {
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
  }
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
  }
  ["hitFxAt"](n, t) {
    if (
      !this.shotBursts(n, n + ":" + t, () => {
        this._tfx?.delete(n + ":" + t);
        this.hitFxOne(n, t);
      })
    )
      return this.hitFxOne(n, t);
  }
  ["hitFxOne"](n, t) {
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
        if (a && this._tfx?.get(d) !== s && (this.fxOf(n)?.hit || []).length) {
          this.collideFly(n, a.sx, a.sy);
        }
      }
    } finally {
      if (r) {
        [a.sx, a.sy] = l;
      }
    }
  }
  endTraps(n, t) {
    let o = performance.now();
    for (let a of this.sfxList)
      a.opt?.trap !== +n ||
        Math.hypot(a.sx - t.sx, (a.sy - t.sy) * 2) > 48 ||
        ((a.loop = false),
        (a.dur = Math.min(a.dur, Math.max(0, o - a.t0) + 120)));
  }
  ["endTrapAt"](n) {
    let e = performance.now(),
      o = n.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      a = (n.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
    for (let r of this.sfxList)
      r.opt?.trap !== +n.skill ||
        Math.hypot(r.sx - o, (r.sy - a) * 2) > MAP_CELL_SIZE ||
        ((r.loop = false),
        (r.dur = Math.min(r.dur, Math.max(0, e - r.t0) + 120)));
  }
  ["hitFxPierce"](n, t) {
    this.skipVanish = new Set(this.fxOf(n)?.vanish || []);
    try {
      return super.hitFx(n, t);
    } finally {
      this.skipVanish = null;
    }
  }
  ["ownerFx"](n) {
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
  }
  ["missileFor"](n) {
    let sfxData = this.sfxData;
    if (!sfxData || !this.missileRules) return null;
    if (!this.flyOwners) {
      this.flyOwners = new Map();
      for (let [a, r] of Object.entries(sfxData.skills || {}))
        for (let l of r.fly || [])
          (this.flyOwners.get(l) || this.flyOwners.set(l, []).get(l)).push(+a);
    }
    let o = null;
    for (let a of this.flyOwners.get(n) || []) {
      let r = this.missileRules.get(a);
      if (r && (!o || r.at > o.at)) {
        o = r;
      }
    }
    return o;
  }
  showDestination(n, t) {
    let o = n * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      a = t * MAP_CELL_SIZE + MAP_CELL_SIZE / 2;
    this.mark.material.color.set(16765498);
    this.mark.position.set(o, -a / 2, (a / 2) * WORLD_SCALE - 0.05);
    this.mark.visible = true;
    this.markAt = performance.now();
    this.markCell = [o, a];
  }
  ["tickDestination"](n) {
    if (!this.markAt || !this.mark.visible) return;
    let e = n - this.markAt,
      o =
        Math.hypot(
          this.pos.x - this.markCell[0],
          this.pos.y - this.markCell[1],
        ) < MAP_CELL_SIZE;
    if (e > 2e3 || (e > 300 && o)) {
      this.mark.visible = false;
      this.markAt = 0;
      return;
    }
    let a = 1 + 0.35 * Math.sin(e / 90);
    this.mark.scale.set(1.6 * a, 0.8 * a, 1);
    this.mark.material.opacity = Math.max(0.25, 0.95 - e / 2600);
  }
  ["cursorFor"](n) {
    let e = (i.cursors ||= (() => {
      let r = (l, d) =>
        'url("data:image/svg+xml;utf8,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
            l +
            "</svg>",
        ) +
        '") ' +
        d;
      return {
        walk: r(
          '<path d="M3 2 L3 25 L9 19 L13.5 29 L17.5 27.2 L13 17.5 L21.5 17.5 Z" fill="#f7d36b" stroke="#3a2406" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.5 7 L5.5 19.5 L9.6 15.6" fill="none" stroke="#fff6d0" stroke-width="1.2" stroke-linecap="round"/>',
          "3 2, default",
        ),
        sword: r(
          '<path d="M3 3 L19 19" stroke="#3a2406" stroke-width="5" stroke-linecap="round"/><path d="M3 3 L19 19" stroke="#e8eef5" stroke-width="2.6" stroke-linecap="round"/><path d="M15 23 L23 15" stroke="#3a2406" stroke-width="4.5" stroke-linecap="round"/><path d="M15 23 L23 15" stroke="#f7d36b" stroke-width="2.4" stroke-linecap="round"/><path d="M21 21 L28 28" stroke="#3a2406" stroke-width="4.5" stroke-linecap="round"/><path d="M21 21 L28 28" stroke="#a8741f" stroke-width="2.4" stroke-linecap="round"/>',
          "3 3, crosshair",
        ),
        talk: r(
          '<path d="M4 5 H27 a2 2 0 0 1 2 2 V19 a2 2 0 0 1 -2 2 H14 L8 27 V21 H4 a2 2 0 0 1 -2 -2 V7 a2 2 0 0 1 2 -2 Z" fill="#f7d36b" stroke="#3a2406" stroke-width="1.6"/><circle cx="10" cy="13" r="1.8" fill="#3a2406"/><circle cx="15.5" cy="13" r="1.8" fill="#3a2406"/><circle cx="21" cy="13" r="1.8" fill="#3a2406"/>',
          "4 5, pointer",
        ),
      };
    })());
    if (!n) return e.walk;
    let o = this.game.npcs.get(n);
    return o
      ? this.game.combat.isMonster(o)
        ? o.mon?.dead
          ? e.walk
          : e.sword
        : e.talk
      : e.walk;
  }
  ["addPlaced"](n, t, e) {
    return !this.mapView || !n?.id
      ? null
      : (this.sendCommand?.("build", {
          res: n.id,
          x: Math.round(t),
          y: Math.round(e),
        }),
        {
          pending: true,
        });
  }
  addPlacedCombo(n, t, e, o) {
    return !this.mapView || !n?.length || !o
      ? null
      : (this.sendCommand?.("build", {
          res: o,
          x: Math.round(t),
          y: Math.round(e),
        }),
        o);
  }
  ["removePlaced"](n) {
    this.sendCommand?.("unbuild", {
      id: n,
    });
    return true;
  }
  ["removeCombo"](n) {
    this.sendCommand?.("unbuild", {
      id: n,
    });
    return 1;
  }
  ["syncBuilds"]() {
    let mapView = this.mapView;
    if (!mapView) return;
    let e = new Map(
      (this.P.mapBuilds || [])
        .filter((o) => o.map === this.mapId)
        .map((o) => [o.uid, o]),
    );
    for (let o of [...mapView.custom.keys()])
      e.has(o) || mapView.removeCustom(o);
    for (let [o, a] of e) mapView.custom.has(o) || mapView.placeCustom(a);
  }
  ["addPoint"](n, t, e) {
    (this.points ||= new Map()).set(n, {
      n: {
        idx: n,
      },
      ready: false,
      sx: t,
      sy: e,
    });
    this.npcs.set(n, this.points.get(n));
  }
  removePoint(n) {
    this.points?.delete(n);
    if (this.npcs.get(n)?.n?.idx === n && !this.npcs.get(n).ch) {
      this.npcs.delete(n);
    }
  }
  ["dropBody"](n, t) {
    this.scene.remove(n.group);
    for (let a of [n, t]) {
      for (let r of a?.parts || []) r.geo.dispose();
      for (let r of a?.attach || []) r.part?.geo?.dispose();
    }
    let o = new Set();
    n.group.traverse((a) => {
      if (a.skeleton) {
        o.add(a.skeleton);
      }
    });
    for (let a of o) a.dispose();
  }
  ["syncNpcsPlain"]() {
    let t = [],
      e = this.cam.x,
      o = this.cam.y,
      mapId = this.mapId,
      r = MAP_CELL_SIZE / 2;
    for (let d of this.game.npcs.values())
      if (d.map === mapId) {
        let s = d.x * MAP_CELL_SIZE + r - e,
          p = (d.y * MAP_CELL_SIZE + r) / 2 - o;
        d._d2 = s * s + p * p;
        t.push(d);
      }
    if (t.length > 1) {
      t.sort(xv);
    }
    let l = Math.min(t.length, hv);
    for (let d = 0; d < l; d++) t[d]._keep = this.frame;
    for (let [d, s] of this.npcs)
      (s.n?._keep === this.frame && s.n.map === mapId) ||
        (s.ch && this.dropBody(s.ch, s.horse),
        s.shadow && this.scene.remove(s.shadow),
        this.npcs.delete(d));
    for (let d = 0; d < l; d++) {
      let s = t[d],
        p = this.npcs.get(s.idx);
      if (p) {
        this.place(p);
      } else {
        this.spawnNpc(s);
      }
    }
    this.here = t;
  }
  remoteLookStale(n) {
    if (n.refreshing) return false;
    let player = n.n.player,
      lookMemo = n.lookMemo;
    return !lookMemo ||
      lookMemo.look !== player?.look ||
      lookMemo.gear !== player?.gear ||
      !!player?.mounted + ":" + (player?.horse || "") !== n.ridingKey ||
      this.remoteAnimKey(player) !== n.animKey
      ? true
      : lookMemo.value.key !== n.lookKey;
  }
  syncNpcs() {
    this.syncNpcsPlain();
    for (let [e, o] of this.points || []) this.npcs.set(e, o);
    let t = this.game.state?.motionTime ?? this.game.state?.time;
    if (t !== void 0)
      for (let e of this.npcs.values()) {
        let o = e.n;
        if (!o || !e.ch) continue;
        let a = o.fx ?? o.x,
          r = o.fy ?? o.y,
          l = (e.track ||= []),
          d = o.player?.motionEpoch;
        if (d !== void 0 && e.motionEpoch !== void 0 && d !== e.motionEpoch) {
          l.length = 0;
          e.vx = e.ptx = a;
          e.vy = e.pty = r;
          e.catchUp = false;
          e.dashUntil = e.drawnMoveUntil = 0;
        }
        e.motionEpoch = d;
        let s = l.at(-1);
        if (s && (t < s.t || Math.hypot(a - s.x, r - s.y) > 8)) {
          l.length = 0;
        }
        if (l.length && s.t === t) {
          s.x = a;
          s.y = r;
          continue;
        }
        l.push({
          t,
          x: a,
          y: r,
        });
        if (l.length > 12) {
          l.shift();
        }
      }
    for (let e of this.npcs.values())
      e.remote &&
        e.ready &&
        this.remoteLookStale(e) &&
        this.refreshRemote(e).catch(() => {});
  }
  ["supportFeetFx"]() {
    if (this._supportFeet && this._supportFeetFor === this.sfxData)
      return this._supportFeet;
    let t = new Set(),
      e = this.sfxData?.skills || {};
    for (let [o, a] of Object.entries(e)) {
      let r = this.game.skillTable?.get(+o);
      if (!(!r || +r.faction != 7 || +r.target == 2))
        for (let l of ["b", "t", "p", "end", "vanish"])
          for (let d of a[l] || []) t.add(d);
    }
    this._supportFeetFor = this.sfxData;
    return (this._supportFeet = t);
  }
  ["fxOf"](n) {
    let e = this.sfxData?.skills?.[n];
    if (!e && String(this.game.skillTable?.get(n)?.type) === "20") return null;
    let o = super.fxOf(n);
    return o === e && Tg(e, this.game.skillTable?.get(n))
      ? (this.selfFx ||= new Map()).get(n) ||
          this.selfFx
            .set(n, {
              ...e,
              m: {
                ...e.m,
                auto: 1,
              },
            })
            .get(n)
      : o;
  }
  ["fpsFor"](n) {
    return Wa() === "low" ? Math.min(30, n) : n;
  }
  ["setGfx"](n) {
    R4(n);
    this.resize();
    this.setFpsTarget(Md());
  }
  ["setFpsTarget"](n) {
    if (Ad.includes(n)) {
      try {
        localStorage.setItem("jx2-client-fps", String(n));
      } catch {}
      if (this.frameMeter) {
        this.frameMeter = new FrameRateLimiter(this.fpsFor(n));
        this.lastT = performance.now();
        if (this.fpsLabel) {
          this.fpsLabel.textContent = "FPS: đang đo…";
        }
      }
    }
  }
  ["receiveMotion"](n) {
    this.gameSpeed = n.gameSpeed || 1;
    if (n.time) {
      this.serverSkew = n.time - Date.now();
    }
    this.loadBlades();
    this.motion ??= new dd();
    let e = performance.now();
    if (this.motion.epoch !== void 0 && this.motion.epoch !== n.motionEpoch) {
      this.predict = this.correction = this.charge = null;
    }
    this.motion.push(n, e);
    (this.frames ??= new pd()).push(n.frame, e, n.tickHz, n.zid);
    this.snapshotHz = n.snapshotHz === 18 ? 18 : this.frames.hz;
    if (this.gridFor !== n.player.map) {
      this.loadGrid(n.player.map);
    }
    if (
      this.getAssetKey?.() &&
      this.mapView?.data?.__aoi &&
      this.mapId === n.player.map
    ) {
      let o = Math.floor(n.player.x / 16),
        a = Math.floor(n.player.y / 32),
        r = n.player.map + ":" + o + "," + a;
      if (this._aoiLast !== r) {
        this._aoiLast = r;
        this.streamMapAoi(n.player.map, o, a);
      }
    }
  }
  async ["streamMapAoi"](n, t, e) {
    let a = this.getAssetKey?.();
    if (!a || !this.mapView || this.mapId !== n) return;
    if (this._aoiFetching) {
      this._aoiQueued = [n, t, e];
      return;
    }
    let r = 4,
      l = false;
    for (let d = -r; d <= r && !l; d++)
      for (let s = -r; s <= r && !l; s++) {
        let p = t + d + "," + (e + s);
        if (!this._aoiLoaded?.has(p)) {
          l = true;
        }
      }
    if (l) {
      this._aoiFetching = true;
      try {
        let d = await loadMapChunk(n, t, e, a, r);
        if (this.mapId !== n || !this.mapView) return;
        for (let p = -r; p <= r; p++)
          for (let h = -r; h <= r; h++)
            this._aoiLoaded?.add(t + p + "," + (e + h));
        let s = this.mapView.mergeRegions?.(d.regions) || 0;
        this.grid?.mergeRegions?.(d.regions);
        if (s > 0) {
          this.mapView.update(
            this.cam.x,
            this.cam.y,
            this.vw / 2 / this.cam.zoom,
            this.vh / 2 / this.cam.zoom,
          );
        }
      } catch {
      } finally {
        this._aoiFetching = false;
        let _aoiQueued = this._aoiQueued;
        this._aoiQueued = null;
        if (_aoiQueued && _aoiQueued[0] === this.mapId) {
          this.streamMapAoi(_aoiQueued[0], _aoiQueued[1], _aoiQueued[2]);
        }
      }
    }
  }
  async ["loadGrid"](gridFor) {
    if (
      !(this.getAssetKey?.() && this.gridFor === gridFor && this.grid) &&
      ((this.gridFor = gridFor),
      (this.grid = null),
      (this.predict = null),
      !this.getAssetKey?.())
    )
      try {
        let e = await (await fetch("assets/maps/" + gridFor + ".json")).json();
        if (this.gridFor === gridFor) {
          this.grid = new SkillEffectRenderer(e);
        }
      } catch {}
  }
  ["walkWaits"](n = performance.now()) {
    let ownAction = this.ownAction;
    if (!ownAction || n >= ownAction.end || this.curAnim !== "attack")
      return false;
    let o = ownAction.type,
      a = o < 0 ? 0 : o % 100,
      r = n < ownAction.burstEnd ? Fn.BURST : Fn.ANKYLOSE,
      l = Ll(r, ni.RUN, {
        skillType: a,
        skillRawType: o < 0 ? 0 : o,
        skillExtra: ownAction.es || 0,
      });
    return l === He.WAIT || l === He.END || l === He.DROP;
  }
  ["castAcceptance"](n, t = performance.now(), { followSkip = false } = {}) {
    let ownAction = this.ownAction;
    if (!ownAction || t >= ownAction.end || this.curAnim !== "attack")
      return null;
    let r = ownAction.type,
      l = r < 0 ? 0 : r % 100,
      d = t < ownAction.burstEnd ? Fn.BURST : Fn.ANKYLOSE,
      s = this.game.skillTable?.get(+n),
      p = Number(s?.type),
      h = Number.isFinite(p) && p >= 0 ? p : -1,
      g = Ll(d, ni.SKILL, {
        skillType: l,
        skillRawType: r < 0 ? 0 : r,
        skillExtra: ownAction.es || 0,
        sameSkill: +n === ownAction.skill,
        castNow: h >= 0 && ((+s?.es || 0) & 4) !== 0,
        newType: h >= 0 ? h % 100 : -1,
        followSkip: !!followSkip,
      });
    return g === He.WAIT && +n === ownAction.skill ? He.DROP : g;
  }
  ["predictMove"](n, t) {
    if (this.gallopUntil > performance.now() || this.walkWaits()) return false;
    let o = this.P,
      grid = this.grid;
    if (
      !grid ||
      this.gridFor !== o.map ||
      o.map !== this.mapId ||
      o.dead ||
      o.blocked ||
      !(o.speed > 0) ||
      this.actHolds(o.act)
    )
      return false;
    let r = this.predict
        ? [this.predict.x, this.predict.y]
        : [this.pos.x / MAP_CELL_SIZE - 0.5, this.pos.y / MAP_CELL_SIZE - 0.5],
      l = grid.approachTrap(r[0], r[1], n, t),
      d = grid.route(r[0], r[1], ...(l?.point || [n, t]));
    if (!d) return false;
    let s = [
      ...(this.predict?.trail || []).slice(-40),
      [r[0], r[1], performance.now()],
    ];
    this.predict = {
      x: r[0],
      y: r[1],
      path: d.map((p) => [p[0], p[1]]),
      speed: o.speed,
      epoch: this.motion?.epoch,
      done: 0,
      trail: s,
      walkSeen: o.walk?.id,
      cmd: null,
      answered: false,
    };
    return true;
  }
  ["stopPrediction"]() {
    let predict = this.predict;
    if (predict) {
      predict.path = [];
      predict.done = 0;
    }
  }
  ["cutShots"]() {
    Ep(this);
  }
  cutSwing(n = false) {
    if (!(!n && this.curAnim !== "attack")) {
      this.swingUntil = 0;
      this.swingLocked = 0;
      this.attackHoldUntil = 0;
      this.ownAction = null;
      this.animVer = (this.animVer || 0) + 1;
      this.chargeLoop = null;
      this.blade = null;
      if (this.curAnim === "attack") {
        this.curAnim = null;
      }
    }
  }
  ["skipBurst"]() {
    let player = this.player,
      ownAction = this.ownAction,
      o = player?.anim,
      a = performance.now();
    this.skipAt = a;
    let castGuess = this.castGuess;
    this.skippedUnconfirmed =
      castGuess && ownAction && castGuess.skill === +ownAction.skill
        ? {
            skill: castGuess.skill,
            at: a,
          }
        : null;
    this.cutShots();
    kg(this.sfxList, (d) => !d.actor && d.serial === this.castSerial, a);
    if (this.curAnim !== "attack" || !o || !player.once) {
      this.cutSwing(true);
      return;
    }
    let l = ownAction ? Math.max(0, ownAction.end - ownAction.burstEnd) : 0;
    player.t = o.ms * (o.nf - 1);
    this.seq = [];
    this.chargeLoop = null;
    this.blade = null;
    this.swingUntil = 0;
    this.swingLocked = 0;
    this.attackHoldUntil = a + l;
    this.ownAction = ownAction
      ? {
          ...ownAction,
          burstEnd: a,
          end: a + l,
        }
      : null;
    this.animVer = (this.animVer || 0) + 1;
    if (!(l > 0)) {
      this.cutSwing(true);
    }
  }
  ["cancelPrediction"]() {
    let predict = this.predict;
    if (!predict) return;
    this.predict = null;
    let lastBuffered = this.lastBuffered;
    if (lastBuffered) {
      this.correction = {
        x: predict.x - lastBuffered.x,
        y: predict.y - lastBuffered.y,
        t: performance.now(),
      };
    }
    if (
      lastBuffered &&
      Math.hypot(predict.x - lastBuffered.x, predict.y - lastBuffered.y) > 0.5
    ) {
      this.lagReport?.correction();
    }
  }
  ["walkedOwn"](n) {
    let e = this.P,
      walk = e.walk,
      a = this.frames?.now(n);
    return !walk || a === null || a === void 0
      ? null
      : Dp(walk, e.speed, a - walk.frame, this.frames.hz);
  }
  predicted(n, t, e) {
    let predict = this.predict;
    if (!predict) return null;
    if (this.P.dead || this.P.map !== this.mapId)
      return ((this.predict = null), null);
    let walk = this.P.walk;
    if (
      walk &&
      walk.id !== predict.walkSeen &&
      (walk.cmd === predict.cmd || (walk.cmd == null && predict.answered))
    ) {
      predict.walkSeen = walk.id;
      let p = walk.path.at(-1) || [walk.x, walk.y],
        h = predict.path.at(-1) || [predict.x, predict.y];
      if (walk.cmd === predict.cmd) {
        predict.answered = true;
      }
      if (Math.hypot(p[0] - h[0], p[1] - h[1]) > 0.75)
        return (this.cancelPrediction(), null);
    }
    if (this.motion?.epoch !== predict.epoch)
      return (
        (this.predict = null),
        e &&
          Math.hypot(predict.x - e.x, predict.y - e.y) <= 12 &&
          (this.correction = {
            x: predict.x - e.x,
            y: predict.y - e.y,
            t: performance.now(),
          }),
        null
      );
    predict.speed = this.P.speed || predict.speed;
    let l = (predict.speed * t) / 1e3;
    for (; l > 0 && predict.path.length;) {
      let [p, h] = predict.path[0],
        g = Math.hypot(p - predict.x, h - predict.y);
      if (g <= l) {
        predict.x = p;
        predict.y = h;
        predict.path.shift();
        l -= g;
      } else {
        predict.x += ((p - predict.x) / g) * l;
        predict.y += ((h - predict.y) / g) * l;
        l = 0;
      }
    }
    let d = predict.trail.at(-1);
    if (!d || Math.hypot(predict.x - d[0], predict.y - d[1]) >= 0.5) {
      predict.trail.push([predict.x, predict.y, n]);
      if (predict.trail.length > 80) {
        predict.trail.shift();
      }
    }
    let s = predict.path.length > 0;
    if (!s && !predict.done) {
      predict.done = n;
    }
    if (e) {
      let p = Math.hypot(e.x - predict.x, e.y - predict.y),
        h = Mm(e, predict.trail, predict, n),
        g = e.moving ? 0 : n - h.t;
      if (
        (h.d > 2.5
          ? Math.min(
              h.d,
              Mm(
                e,
                [
                  [predict.x, predict.y, n],
                  ...predict.path.map((c) => [c[0], c[1], n]),
                ],
                predict.path.at(-1)
                  ? {
                      x: predict.path.at(-1)[0],
                      y: predict.path.at(-1)[1],
                    }
                  : predict,
                n,
              ).d,
            )
          : h.d) > 2.5 ||
        g > (this.motion?.lag ?? 150) + 500 ||
        p > 4 + predict.speed
      )
        return (this.cancelPrediction(), null);
      if (!s && !e.moving) {
        if (p < 0.2 || n - predict.done > 1500)
          return (this.cancelPrediction(), null);
        predict.x += (e.x - predict.x) * 0.15;
        predict.y += (e.y - predict.y) * 0.15;
      }
    }
    return {
      x: predict.x,
      y: predict.y,
      moving: s,
    };
  }
  ["setQuality"](n, t = false) {
    super.setQuality("high", t);
  }
  ["applyScale"](n = this.vw, t = this.vh) {
    if (!n || !t) return;
    let o = Wa(),
      a = o === "low" ? 1 : o === "mid" ? 1.5 : 2,
      r = Math.min(globalThis.devicePixelRatio || 1, a),
      l = r;
    this.labelRatio = r;
    if (!this.realPixelRatio) {
      this.realPixelRatio = this.renderer.getPixelRatio.bind(this.renderer);
      this.renderer.getPixelRatio = () =>
        this.labelRatio ?? this.realPixelRatio();
    }
    this.sceneRatio = l;
    if (l !== this.realPixelRatio()) {
      this.renderer.setPixelRatio(l);
      this.applyCamera();
    }
  }
  ["applyCamera"]() {
    let t = this.cam,
      e = this.renderer?.domElement,
      o = e?.width && this.vw ? e.width / this.vw : 0;
    if (!o || !t?.zoom) return super.applyCamera();
    let a = 1 / (t.zoom * o),
      r = this.vw / 2 / t.zoom,
      l = this.vh / 2 / t.zoom,
      d = t.x,
      s = t.y;
    t.x = Math.round((d - r) / a) * a + r;
    t.y = Math.round((s - l) / a) * a + l;
    try {
      return super.applyCamera();
    } finally {
      t.x = d;
      t.y = s;
    }
  }
  ["isPhone"]() {
    let t = globalThis.matchMedia?.("(pointer:coarse)").matches,
      screen = globalThis.screen;
    return (
      !!(t && screen && Math.min(screen.width, screen.height) < 900) ||
      /iPhone|Android.+Mobile/i.test(globalThis.navigator?.userAgent || "")
    );
  }
  ["tooSoon"](lastT) {
    if (!this.frameMeter) {
      this.frameMeter = new FrameRateLimiter(this.fpsFor(Md()));
      document.addEventListener("visibilitychange", () => {
        this.frameMeter.reset();
        this.lastT = performance.now();
        if (this.fpsLabel) {
          this.fpsLabel.textContent = "FPS: đang đo…";
        }
      });
    }
    if (document.hidden) {
      this.lastT = lastT;
      if (this.fpsLabel) {
        this.fpsLabel.textContent =
          "FPS: — · " +
          Math.round(1e3 / this.frameMeter.interval) +
          " mục tiêu";
      }
    }
    return !this.frameMeter.shouldRender(lastT, document.hidden) ||
      ((this.idle = this.frameMeter.interval < 30 && this.isIdle(lastT)),
      this.idle && lastT - (this.lastFrame || 0) < 32.333333333333336)
      ? true
      : ((this.lastFrame = lastT), false);
  }
  isIdle(n) {
    if (!this.inputWatch) {
      this.inputWatch = true;
      for (let e of [
        "pointerdown",
        "pointermove",
        "wheel",
        "keydown",
        "touchstart",
      ])
        addEventListener(
          e,
          () => {
            this.lastInput = performance.now();
          },
          {
            passive: true,
            capture: true,
          },
        );
    }
    return n - (this.lastInput || 0) < 1500 ||
      this.visualMoving ||
      this.P.moving ||
      this.P.dead ||
      ["attack", "react", "emote"].includes(this.curAnim) ||
      this.mark?.visible ||
      this.floats?.length ||
      this.sfxList?.length ||
      n - (this.othersAt || -1000000000) < 500
      ? false
      : Math.abs(this.pos.x - this.cam.x) < 1 &&
          Math.abs(this.pos.y / 2 - this.cam.y) < 1;
  }
  ["recordFrame"]() {
    if (!this.fpsLabel) {
      this.fpsLabel = document.createElement("span");
      this.fpsLabel.id = "render-fps";
      this.fpsLabel.textContent = "FPS: đang đo…";
      this.fpsLabel.title =
        "Số khung hình thực tế mỗi giây / mục tiêu đã chọn. AA: khử răng cưa WebGL.";
      (this.host.querySelector("#minimap") || this.host).appendChild(
        this.fpsLabel,
      );
    }
    let t = this.frameMeter.record(performance.now());
    if (t !== null) {
      this.fpsNow = Math.round(t);
      let e = this.renderer.getContext().getContextAttributes()?.antialias,
        o = Math.round(1e3 / this.frameMeter.interval),
        a = this.rafTicks || 0,
        r = this.drawN ? this.drawMs / this.drawN : 0;
      this.rafHzLast = a;
      this.drawLast = r;
      this.lateSecs =
        t < (this.idle ? 30 : o) * 0.75 ? (this.lateSecs || 0) + 1 : 0;
      this.rafTicks = 0;
      this.drawMs = 0;
      this.drawN = 0;
      this.loopSum = 0;
      this.loopN = 0;
      let l = this.idle
        ? ""
        : a < o * 0.9
          ? " · trình duyệt cấp " + a + "/s"
          : r > (1e3 / o) * 0.8
            ? " · vẽ " + r.toFixed(1) + " ms"
            : "";
      this.fpsLabel.textContent =
        "FPS: " +
        Math.round(t) +
        " / " +
        (this.idle ? "30 (nghỉ)" : o) +
        l +
        " · AA " +
        (e ? "bật" : "không hỗ trợ");
    }
  }
  loadBlades() {
    this.bladeLoad ||= fetch("assets/blades.json")
      .then((t) => t.json())
      .then((bladeData) => {
        this.bladeData = bladeData;
      })
      .catch(() => {});
  }
  ["predictCast"](n, t, e = null) {
    let a = this.gameSpeed || 1,
      r =
        e?.sp0 > 0
          ? {
              speed: e.sp0,
              sp1: e.sp1 || 0,
              burst: Math.round((e.burstMs || 0) / a),
              cast: e.cast || 0,
            }
          : this.castSpeeds?.get(+n);
    if (
      !r ||
      this.P.dead ||
      this.charge ||
      this.chargeLoop ||
      this.gallopUntil > performance.now()
    )
      return false;
    this.castSpeedPct = r.speed;
    this.castSp1 = r.sp1;
    this.castBurstMs = r.burst;
    this.noCastFx = true;
    try {
      this.attackAnim(n, 0, t, r.cast).catch(() => {});
    } finally {
      this.noCastFx = false;
    }
    this.castGuess = {
      skill: +n,
      at: performance.now(),
      serial: this.castSerial,
      sp: r,
    };
    return true;
  }
  ["confirmCast"](n) {
    let castGuess = this.castGuess;
    return !castGuess ||
      (castGuess.skill !== +n && castGuess.skill !== this.clipSkillOf(n)) ||
      performance.now() - castGuess.at > 1e3 ||
      castGuess.serial !== this.castSerial
      ? null
      : ((this.castGuess = null), castGuess);
  }
  ["castRetimed"](n, t) {
    let o = n?.sp;
    return o
      ? Math.abs((o.speed || 0) - (t.speed || 0)) > 1 ||
          Math.abs((o.sp1 || 0) - (t.sp1 || 0)) > 1 ||
          Math.abs((o.burst || 0) - (t.burst || 0)) > 40 ||
          Math.abs((o.cast || 0) - (t.cast || 0)) > 40
      : false;
  }
  ["cancelCast"](n) {
    let castGuess = this.castGuess;
    if (!(!castGuess || castGuess.skill !== +n)) {
      this.castGuess = null;
      if (castGuess.serial === this.castSerial) {
        this.castSerial++;
        this.animVer = (this.animVer || 0) + 1;
        this.seq = [];
        this.blade = null;
        if (this.curAnim === "attack") {
          this.curAnim = null;
        }
        this.swingUntil = 0;
        this.attackHoldUntil = 0;
        if (this.predict) {
          this.cancelPrediction();
        }
      }
    }
  }
  attackAnim(n, ...t) {
    let o = this.clipSkillOf(n);
    if (o !== +n) {
      let noCastFx = this.noCastFx;
      this.noCastFx = true;
      let g;
      try {
        g = this.attackAnim(o, ...t);
      } finally {
        this.noCastFx = noCastFx;
      }
      this.castFx(n, t[1] || 0, this.castSerial);
      return g;
    }
    this.loadBlades();
    this.combatStance = true;
    let bladeData = this.bladeData;
    if (bladeData?.skills) {
      let h = bladeData.skills[n],
        g = this.game.skillTable?.get(n)?.name || "";
      if (h) {
        this.blade = {
          set: bladeData.sets[h],
          samples: new Map(),
          clip: null,
        };
      } else {
        if (!/\(/.test(g)) {
          this.blade = null;
        }
      }
    }
    let r = t[1] && this.npcs.get(t[1]);
    if (r && r.sx !== void 0 && !this.P.dead) {
      let h = r.sx - this.pos.x,
        g = r.sy - this.pos.y / 2;
      if (Math.hypot(h, g) > 2) {
        this.face(this.player.group, h, g);
      }
    }
    let l = this.game.skillTable?.get(n);
    this.castOther = !!t[1];
    let d = l ? (this.P.mounted ? l.aniH : l.ani) || [] : null,
      s = !!(d && !d.length),
      p =
        s &&
        !this.P.mounted &&
        this.castBurstMs > 0 &&
        String(l?.type) !== "10" &&
        !this.isFollowUp(n);
    return this.castSpeedPct === 0 ||
      (s && !p) ||
      (this.isFollowUp(n) && !this.skillClips(l, "burst").length)
      ? (this.castFx(n, t[1] || 0, this.castSerial || (this.castSerial = 1)),
        Promise.resolve(0))
      : l && this.pc && (p || !this.skillClips(l, "burst", t[0] || 0).length)
        ? this.fallbackAttack(n, l, t)
        : super.attackAnim(n, ...t);
  }
  async ["fallbackAttack"](n, t, [e = 0, o = 0, a = 0] = []) {
    let { P, sub, key, act } = this.ownWeapon(),
      h = this.P.mounted ? "骑马" : "",
      g = String(
        this.game.skillTable?.get(this.game.combat?.basicSkillId?.())
          ?.ani?.[0] || "",
      )
        .replace(/^:/, "")
        .replace(/(暴击|攻击\d+)$/, ""),
      u = Rr(this.index.skillAnims?.[this.pc.skeleton], this.pc.anims),
      c = El(
        !!this.P.mounted,
        {
          P,
          sub,
          key,
          act,
          basic: g,
        },
        u,
      ),
      m = c?.name;
    if (!c?.file)
      return (this.castFx(n, o, this.castSerial || (this.castSerial = 1)), 0);
    let w = {
      ...t,
      ani: [m],
      aniH: [m],
      basicAction: true,
    };
    this.fightUntil = performance.now() + 7e3;
    this.combatStance = true;
    this.castSerial = (this.castSerial || 0) + 1;
    this.castFx(n, o, this.castSerial);
    window.gameAudio?.skill(n, "burst", 0, a, window.gameAudio?.beginCast());
    let x = await this.playSkill(w, a, e);
    return x ? Math.max(200, Math.min(750, x * 0.5)) : 0;
  }
  ["bladeEdge"](n, t, e, o, a) {
    let player = this.player,
      d = player?.anim;
    if (!d || !player.group) return false;
    let s = (d.boneIndex ||= new Map()),
      p = -1;
    for (let b of n)
      if (
        (s.has(b) ||
          s.set(
            b,
            d.bones.findIndex((v) => Td(v) === Td(b)),
          ),
        (p = s.get(b)) >= 0)
      )
        break;
    if (p < 0) return false;
    let h = (player.t / d.ms) % d.nf,
      g = Math.floor(h),
      u = (g + 1) % d.nf,
      c = h - g,
      m = d.m,
      f = (p * d.nf + g) * 16,
      w = (p * d.nf + u) * 16,
      x = (this.bladeM ||= new Float32Array(16));
    for (let b = 0; b < 16; b++) x[b] = m[f + b] * (1 - c) + m[w + b] * c;
    for (let b = 0; b < 3; b++) {
      let v = Math.hypot(x[b * 4], x[b * 4 + 1], x[b * 4 + 2]) || 1;
      x[b * 4] /= v;
      x[b * 4 + 1] /= v;
      x[b * 4 + 2] /= v;
    }
    player.group.updateMatrixWorld();
    for (let [b, v] of [
      [t, o],
      [e, a],
    ])
      (v.set(
        b[0] * x[0] + b[1] * x[4] + b[2] * x[8] + x[12],
        b[0] * x[1] + b[1] * x[5] + b[2] * x[9] + x[13],
        b[0] * x[2] + b[1] * x[6] + b[2] * x[10] + x[14],
      ),
        v.applyMatrix4(player.group.matrixWorld));
    return true;
  }
  ["lowAnimation"]() {
    if (this.animPatched || !this.player) return;
    this.animPatched = true;
    let t = this,
      e = Object.getPrototypeOf(this.player),
      update = e.update;
    if (typeof update !== "function") return;
    e.update = function (d) {
      let gfxLow = t.gfxLow,
        h = gfxLow ? 66.66666666666667 : 50;
      if (
        (!gfxLow && !t.gfxMid && !t.crowd) ||
        this === t.player ||
        this === t.horse
      )
        return update.call(this, d);
      let group = this.group;
      for (; group?.parent;) group = group.parent;
      if (group !== t.scene) return update.call(this, d);
      this.lowDt = (this.lowDt ?? Math.random() * h) + d;
      if (t.frame !== t.viewFrame) {
        let w = t.cam,
          x = t.vw / 2 / w.zoom + 300,
          b = t.vh / 2 / w.zoom + 400;
        t.viewFrame = t.frame;
        t.viewBox = [w.x - x, w.x + x, w.y - b, w.y + b];
      }
      let u = this.group?.matrixWorld?.elements,
        c = u && {
          x: u[12],
          y: u[13],
        },
        viewBox = t.viewBox;
      if (
        c &&
        (c.x < viewBox[0] ||
          c.x > viewBox[1] ||
          -c.y < viewBox[2] ||
          -c.y > viewBox[3])
      ) {
        if (this.lowDt > 2e3) {
          this.lowDt = 2e3;
        }
        return;
      }
      if (this.lowDt < h - 1) return;
      let lowDt = this.lowDt;
      this.lowDt = 0;
      return update.call(this, lowDt);
    };
    let a = this.player.parts?.[0],
      r = a && Object.getPrototypeOf(a),
      l = r?.setPose;
    if (typeof l == "function") {
      r.setPose = function (d, s) {
        if (t.gfxLow && d?.ms > 0) {
          s = Math.floor(s / d.ms) * d.ms;
        }
        return l.call(this, d, s);
      };
    }
  }
  ["singlePass"]() {
    if (!(this.frame % 30 !== 3 || !this.scene)) {
      this.scene.traverse((t) => {
        let material = t.material;
        if (
          material &&
          !Array.isArray(material) &&
          Object.prototype.hasOwnProperty.call(material, "forceSinglePass")
        ) {
          delete material.forceSinglePass;
        }
      });
    }
  }
  ["fastPose"]() {
    if (this.posePatched) return;
    let t = this.player?.parts?.[0];
    if (!t) return;
    this.posePatched = true;
    let e = Object.getPrototypeOf(t),
      setPose = e.setPose;
    if (typeof setPose != "function" || !t.d?.meta || !t.skeleton) return;
    let a = (l) => {
        if (l.usedBones) return l.usedBones;
        let s = l.meta.bones.length,
          p = new Uint8Array(s),
          h = l.si,
          g = l.sw;
        if (h && g)
          for (let u = 0; u < h.length; u++)
            g[u] > 0 && h[u] < s && (p[h[u]] = 1);
        else p.fill(1);
        for (let u of l.meta.flex || [])
          (u[0] < s && (p[u[0]] = 1), u[1] >= 0 && u[1] < s && (p[u[1]] = 1));
        return (l.usedBones = Uint16Array.from(
          [...p.keys()].filter((u) => p[u]),
        ));
      },
      r = function () {};
    e.setPose = function (mapAnim, poseT) {
      let p = this.d,
        skeleton = this.skeleton;
      if (skeleton && skeleton.update !== r) {
        skeleton.update = r;
      }
      if (
        !mapAnim ||
        !p.meta.bones.length ||
        (p.meta.flex && !p.flexB) ||
        !skeleton
      ) {
        setPose.call(this, mapAnim, poseT);
        if (skeleton) {
          skeleton.jxVer = (skeleton.jxVer | 0) + 1;
          if (skeleton.boneTexture) {
            skeleton.boneTexture.needsUpdate = true;
          }
        }
        this.poseT = void 0;
        return;
      }
      if (this.mapAnim === mapAnim && this.poseT === poseT && !p.meta.flex)
        return;
      this.poseT = poseT;
      if (!this.map || this.mapAnim !== mapAnim) {
        this.mapAnim = mapAnim;
        let M = (mapAnim.boneMaps ||= new Map()),
          E = M.get(p);
        if (!E) {
          M.set(
            p,
            (E = Int16Array.from(p.meta.bones, (S) =>
              mapAnim.bones.indexOf(S),
            )),
          );
        }
        this.map = E;
      }
      if (mapAnim.pt !== poseT || !mapAnim.pm) {
        mapAnim.pt = poseT;
        mapAnim.ps = (mapAnim.ps || 0) + 1;
        if (!mapAnim.pm) {
          mapAnim.pm = new Float32Array(mapAnim.bones.length * 16);
          mapAnim.pk = new Uint32Array(mapAnim.bones.length);
        }
      }
      let g = this.bm,
        u = p.inv,
        c = p.usedBones || a(p),
        m = this.map,
        f = mapAnim.ps,
        w = mapAnim.pm,
        x = mapAnim.pk,
        b = mapAnim.m,
        v = mapAnim.nf,
        y = (poseT / mapAnim.ms) % v,
        k = Math.floor(y),
        C = (k + 1) % v,
        T = y - k,
        $ = 1 - T;
      for (let M = 0; M < c.length; M++) {
        let E = c[M],
          S = E * 16,
          P = m[E];
        if (P < 0) {
          g.fill(0, S, S + 16);
          g[S] = g[S + 5] = g[S + 10] = g[S + 15] = 1;
          continue;
        }
        let q = P * 16;
        if (x[P] !== f) {
          let N = (P * v + k) * 16,
            D = (P * v + C) * 16;
          for (let V = 0; V < 16; V++) w[q + V] = b[N + V] * $ + b[D + V] * T;
          x[P] = f;
        }
        for (let N = 0; N < 4; N++) {
          let D = u[S + N * 4],
            V = u[S + N * 4 + 1],
            ft = u[S + N * 4 + 2],
            Q = u[S + N * 4 + 3];
          g[S + N * 4] =
            D * w[q] + V * w[q + 4] + ft * w[q + 8] + Q * w[q + 12];
          g[S + N * 4 + 1] =
            D * w[q + 1] + V * w[q + 5] + ft * w[q + 9] + Q * w[q + 13];
          g[S + N * 4 + 2] =
            D * w[q + 2] + V * w[q + 6] + ft * w[q + 10] + Q * w[q + 14];
          g[S + N * 4 + 3] =
            D * w[q + 3] + V * w[q + 7] + ft * w[q + 11] + Q * w[q + 15];
        }
      }
      if (p.meta.flex) {
        O4(p, g);
      }
      if (skeleton.boneMatrices) {
        skeleton.boneMatrices.set(g);
        skeleton.jxVer = (skeleton.jxVer | 0) + 1;
        if (skeleton.boneTexture) {
          skeleton.boneTexture.needsUpdate = true;
        }
      }
    };
  }
  ["crowdMode"](n) {
    if (this._phone === void 0) {
      let o = false;
      try {
        o = localStorage.getItem("jx2web.nocrowd") === "1";
      } catch {}
      this._phone = !o && this.isPhone();
    }
    let e = this._phone && n >= (this.crowd ? H4 : E4);
    if (e !== !!this.crowd) {
      this.crowd = e;
      document.documentElement.classList.toggle("gfx-crowd", e);
    }
  }
  ["stepBlade"](n) {
    this.singlePass();
    this.fastPose();
    let e = Wa();
    this.gfxLow = e === "low";
    this.gfxMid = e === "mid";
    if (this.gfxLow || this.gfxMid || this.crowd) {
      this.lowAnimation();
    }
    let o = (this.bladeMeshes ||= new Map());
    if (this.gfxLow) {
      for (let s of o.values()) s.visible = false;
      return;
    }
    let blade = this.blade,
      r = false;
    if (
      blade &&
      this.curAnim === "attack" &&
      !this.P.dead &&
      this.player?.anim
    ) {
      let anim = this.player.anim;
      if (blade.anim !== anim) {
        blade.anim = anim;
        try {
          blade.clip = new TextDecoder("gbk").decode(
            Uint8Array.from(
              String(anim.name || ""),
              (h) => h.charCodeAt(0) & 255,
            ),
          );
        } catch {
          blade.clip = "";
        }
      }
      let p = blade.set.clips[blade.clip];
      if (p) {
        let h = Math.floor(this.player.t / anim.ms) % anim.nf;
        r =
          p[Math.min(p.length - 1, Math.floor((h * p.length) / anim.nf))] ===
          "1";
      }
    }
    let l = [
        ...new Set((this.lastLookFiles?.att || []).map((s) => s.bone)),
      ].filter((s) => s === "S_HR" || s === "S_HL"),
      d = blade
        ? blade.samples instanceof Map
          ? blade.samples
          : (blade.samples = new Map())
        : new Map();
    for (let s of ["S_HR", "S_HL"]) {
      let p = d.get(s) || [],
        h = blade?.set.seg[0],
        g = h?.n || 30;
      if (r && l.includes(s)) {
        let u = this.player.group.position.clone(),
          c = u.clone();
        if (
          this.bladeEdge(
            s === "S_HR" ? ["S_HR", "Bip01 R Hand"] : ["S_HL", "Bip01 L Hand"],
            h.a,
            h.b,
            u,
            c,
          )
        ) {
          p.unshift({
            A: u,
            B: c,
            t: n,
          });
        }
      }
      for (; p.length && (p.length > g || n - p.at(-1).t > g * 10);) p.pop();
      if (blade) {
        d.set(s, p);
      }
      this.drawBlade(s, blade, p, o);
    }
  }
  ["drawBlade"](n, t, e, o) {
    let r = o.get(n);
    if (!r && e.length < 2) return;
    let ring = this.ring;
    if (!ring) return;
    if (!r) {
      let constructor = Object.getPrototypeOf(
          ring.geometry.constructor.prototype,
        ).constructor,
        g = ring.geometry.attributes.position.constructor,
        u = new constructor(),
        c = 30;
      u.setAttribute("position", new g(new Float32Array(c * 2 * 3), 3));
      u.setAttribute("uv", new g(new Float32Array(c * 2 * 2), 2));
      let m = [];
      for (let w = 0; w < c - 1; w++)
        m.push(w * 2, w * 2 + 1, w * 2 + 2, w * 2 + 1, w * 2 + 3, w * 2 + 2);
      u.setIndex(m);
      let f = new ring.material.constructor({
        map: this.sfxTex("../" + t.set.tex.replace(/\.png$/, "")),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: 2,
        blending: 1,
      });
      r = new ring.constructor(u, f);
      r.renderOrder = 6;
      r.frustumCulled = false;
      r.userData.tex = t.set.tex;
      this.scene.add(r);
      o.set(n, r);
    }
    if (t && r.userData.tex !== t.set.tex) {
      r.material.map = this.sfxTex("../" + t.set.tex.replace(/\.png$/, ""));
      r.userData.tex = t.set.tex;
    }
    let position = r.geometry.attributes.position,
      s = r.geometry.attributes.uv,
      p = Math.min(e.length, 30);
    r.visible = p >= 2;
    if (!!r.visible) {
      for (let h = 0; h < 30; h++) {
        let g = e[Math.min(h, p - 1)],
          u = Math.min(h, p - 1) / (p - 1);
        position.setXYZ(h * 2, g.A.x, g.A.y, g.A.z);
        position.setXYZ(h * 2 + 1, g.B.x, g.B.y, g.B.z);
        s.setXY(h * 2, u, 0);
        s.setXY(h * 2 + 1, u, 1);
      }
      position.needsUpdate = s.needsUpdate = true;
    }
  }
  ["startCharge"](n) {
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
  }
  ["playDash"](n) {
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
  }
  ["stepLeap"](n, t = this.jumpAt(this.P)) {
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
    if (leap.ver !== this.animVer || this.curAnim !== "attack" || this.P.dead) {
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
  }
  seekLeap(n, t) {
    if (!n?.anim || !t) return;
    let o = n.anim.ms * (n.anim.nf - 1);
    n.rate = 1;
    n.t = Math.min(
      o,
      (Math.max(0, t.d === Fn.JUMP_FLY ? t.elapsed : t.f) * 1e3) / 18,
    );
  }
  ["endLeap"]() {
    let leap = this.leap;
    this.leap = null;
    if (
      (!leap || leap.ver === this.animVer) &&
      this.curAnim === "attack" &&
      !this.P.dead
    ) {
      this.playerAnim(this.P.moving ? this.moveKind() : "stand", true);
    }
  }
  ["chargeVisual"](n, t) {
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
  }
  ["faceAlong"](faceT, t, e) {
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
    if ((u[0] * h.x + u[1] * h.y) / (Math.hypot(u[0], u[1]) * c || 1) < -0.5) {
      if (!this.flipSince) {
        this.flipSince = faceT;
        return;
      }
      if (faceT - this.flipSince < 120) return;
    }
    this.flipSince = 0;
    this.faceAcc = null;
    this.face(this.player.group, h.x, h.y / 2);
  }
  installMapGpu() {
    if (this.mapGpuReady) return this.mapGpuReady;
    this.mapGpuReady = Promise.resolve();
    try {
      if (localStorage.getItem("jx2web.nomapgpu") === "1")
        return this.mapGpuReady;
    } catch {}
    let t = this.renderer?.getContext?.();
    if (
      typeof WebGL2RenderingContext === "undefined" ||
      !(t instanceof WebGL2RenderingContext) ||
      !t.getExtension("WEBGL_compressed_texture_astc") ||
      !this.fxGpuWorks(t, 37840)
    )
      return this.mapGpuReady;
    this.installSheetDecoder();
    let JX2SheetDecode = globalThis.JX2SheetDecode;
    if (typeof JX2SheetDecode !== "function") return this.mapGpuReady;
    let o = t.getParameter(t.MAX_TEXTURE_SIZE);
    this.mapGpuReady = fetch("assets/map-gpu/index.json", {
      signal: AbortSignal.timeout?.(4e3),
    })
      .then((a) => (a.ok ? a.json() : {}))
      .catch(() => ({}))
      .then((a) => {
        let l = new Map(
          Object.entries(a || {}).filter(([, d]) => {
            if (!Array.isArray(d) || d.length < 4) return false;
            let [p, h, g, u] = d;
            return (
              [p, h, g, u].every(
                (c) => Number.isInteger(c) && c > 0 && c <= o,
              ) &&
              p === Math.ceil(g / 4) * 4 &&
              h === Math.ceil(u / 4) * 4
            );
          }),
        );
        if (l.size) {
          globalThis.JX2MapGpu = l;
          globalThis.JX2SheetDecode = (d) => {
            let p =
                !String(d).includes("#") &&
                /\/spr\/(\d+)\.(?:png|webp)(?:\?|$)/.exec(String(d)),
              h = p && l.get(p[1]);
            if (!h) return JX2SheetDecode(d);
            let [g, u, c, m, f, w, x] = h,
              b = () =>
                JX2SheetDecode(d, g === c && u === m ? null : [g, u, c, m]),
              v = this.mapView?.ground?.baseIds?.has(p[1]);
            return fetch("assets/map-gpu/" + p[1] + ".astc", {
              signal: AbortSignal.timeout?.(v ? 5e3 : 25e3),
            })
              .then((y) => {
                if (!y.ok) throw new Error(y.status);
                return y.arrayBuffer();
              })
              .then((y) => {
                let C = new DataView(y);
                if (
                  y.byteLength !== 16 + g * u ||
                  C.getUint32(0, true) !== 1554098963 ||
                  (C.getUint32(4, true) & 16777215) !== 66564 ||
                  (C.getUint32(7, true) & 16777215) !== g ||
                  (C.getUint32(10, true) & 16777215) !== u ||
                  (C.getUint32(13, true) & 16777215) !== 1
                )
                  throw new Error("ASTC");
                let uint8ClampedArray = new Uint8ClampedArray(2304);
                if (x !== void 0)
                  for (let $ = 0; $ < uint8ClampedArray.length; $ += 4)
                    ((uint8ClampedArray[$] = f),
                      (uint8ClampedArray[$ + 1] = w),
                      (uint8ClampedArray[$ + 2] = x),
                      (uint8ClampedArray[$ + 3] = 255));
                return {
                  data: new Uint8Array(y, 16),
                  width: g,
                  height: u,
                  astc: true,
                  thumb: uint8ClampedArray,
                  webp: b,
                };
              })
              .catch(b);
          };
        }
      });
    return this.mapGpuReady;
  }
  ["installSheetDecoder"]() {
    if (globalThis.JX2SheetDecode !== void 0) return;
    if (
      typeof OffscreenCanvas === "undefined" ||
      typeof Worker === "undefined"
    ) {
      globalThis.JX2SheetDecode = null;
      return;
    }
    let t = 4e4,
      e = 12e4,
      o = [],
      a = [],
      r = new Map(),
      l = 0,
      d = (u, c, m) => {
        let w = r.get(u);
        if (w) {
          r.delete(u);
          clearTimeout(w.timer);
          if (c) {
            w.reject(c);
          } else {
            w.resolve(m);
          }
        }
      },
      s = (u) => {
        let worker = new Worker(
            globalThis.__JX2_DIST?.worker || "/client/sheet-worker.js",
          ),
          f = 0;
        a[u] = performance.now();
        worker.onmessage = ({ data }) => {
          if (o[u] !== worker) {
            data.bitmap?.close();
            return;
          }
          a[u] = performance.now();
          d(
            data.id,
            data.error && new Error(data.error),
            !data.error && {
              data: new Uint8Array(data.data),
              width: data.width,
              height: data.height,
              bitmap: data.bitmap,
              thumb: new Uint8ClampedArray(data.thumb),
            },
          );
          if (!!bs && ((f += data.data?.byteLength || 0), !(f < 100663296))) {
            for (let b of r.values()) if (b.worker === worker) return;
            worker.terminate();
            o[u] = null;
          }
        };
        worker.onerror = () => {
          if (o[u] === worker) {
            h(u, "sheet worker");
          }
        };
        o[u] = worker;
      },
      p = (u, c) => {
        let f = u % o.length;
        try {
          if (!o[f]) {
            s(f);
          }
        } catch (error) {
          d(u, error);
          return;
        }
        c.worker = o[f];
        c.sent = performance.now();
        clearTimeout(c.timer);
        let w = () => {
          let b = performance.now();
          if (b - a[f] < t && b - c.sent < e) {
            c.timer = setTimeout(w, t / 4);
          } else {
            h(f, "sheet decode timeout");
          }
        };
        c.timer = setTimeout(w, t);
        try {
          o[f].postMessage({
            id: u,
            url: c.url,
            keep: c.keep,
            crop: c.crop,
            pad: c.pad,
            serialDecode: bs,
          });
        } catch (error) {
          d(u, error);
        }
      },
      h = (u, c) => {
        let f = o[u];
        try {
          f.terminate();
        } catch {}
        o[u] = null;
        for (let [w, x] of [...r])
          x.worker === f &&
            (x.retried ? d(w, new Error(c)) : ((x.retried = true), p(w, x)));
        console.warn("Sheet worker restarted:", c);
      };
    try {
      for (let u = 0; u < 2; u++) s(u);
    } catch {
      for (let u of o) u?.terminate();
      globalThis.JX2SheetDecode = null;
      return;
    }
    let g = false;
    try {
      g = localStorage.getItem("jx2web.bake") === "1";
    } catch {}
    globalThis.JX2SheetDecode = (u, c = null) =>
      new Promise((m, f) => {
        let [x, b] = String(u).split("#"),
          v = b ? globalThis.JX2SheetCrops?.get(b) : null,
          y = ++l,
          k = {
            resolve: m,
            reject: f,
            url: new URL(x, location.href).href,
            keep: g,
            crop: v,
            pad: c,
          };
        r.set(y, k);
        p(y, k);
      });
    this.renderer?.domElement?.addEventListener("webglcontextrestored", () => {
      let mapView = this.mapView;
      if (!mapView) return;
      let m = new Set(mapView.sheetsInUse());
      for (let f of mapView.mats.keys()) {
        let w = mapView.sprites[+f.slice(1)]?.id;
        if (w != null) {
          m.add(w);
        }
      }
      for (let f of [...mapView.built.keys()]) mapView.drop(f);
      for (let f of m) mapView.freeSheet(f);
    });
  }
  ["warmSheets"]() {
    let t = this.mapView?.mats;
    if (!t) return;
    let e = (this.warmedMats ||= new WeakSet());
    for (let o of t.values()) {
      if (e.has(o)) continue;
      e.add(o);
      let a = o.map;
      if (a?.isTexture) {
        this.sheetCount = (this.sheetCount || 0) + 1;
        o.visible = false;
        (async () => {
          if (a.userData?.promise)
            try {
              await a.userData.promise;
            } catch {}
          let l = performance.now() + 1e4;
          for (; !a.image?.width && performance.now() < l;)
            await new Promise((d) => setTimeout(d, 40));
          try {
            if (a.image?.decode) {
              await Promise.race([
                a.image.decode(),
                new Promise((d) => setTimeout(d, 1500)),
              ]);
            }
          } catch {}
          o.visible = false;
          try {
            if (a.image?.width) {
              await (this.sheetUploader ||= uploadAstcTexture(
                this.renderer,
              )).upload(a);
            }
          } catch {}
          if (a.isDataTexture && a.image?.data) {
            a.image.data = null;
          }
          o.visible = true;
        })();
      }
    }
  }
  ["prefetchRegions"](prefetchAt) {
    let mapView = this.mapView,
      o = this.cam;
    if (
      !mapView?.regions ||
      !o ||
      !this.vw ||
      mapView.screenKeys ||
      prefetchAt - (this.prefetchAt || 0) < 150
    )
      return;
    this.prefetchAt = prefetchAt;
    let a = o.x,
      r = o.y,
      l = this.vw / 2 / o.zoom,
      d = this.vh / 2 / o.zoom,
      s = Math.floor((a - l - 300) / 512),
      p = Math.floor((a + l + 300) / 512),
      h = Math.floor((r - d - 400) / 512),
      g = Math.floor((r + d + 400) / 512);
    if (this.gfxLow || bs) {
      for (let x of mapView.built.keys()) {
        let b = mapView.regions.get(x);
        if (
          b &&
          (b.rx < s - 1 || b.rx > p + 1 || b.ry < h - 1 || b.ry > g + 1)
        ) {
          mapView.drop(x);
        }
      }
      return;
    }
    let u = a - (this.prefetchX ?? a),
      c = r - (this.prefetchY ?? r);
    this.prefetchX = a;
    this.prefetchY = r;
    let m = Math.hypot(u, c),
      f = 1;
    if (prefetchAt - (this.sheetBudgetAt || 0) > 2e3) {
      this.sheetBudgetAt = prefetchAt;
      let x = 0,
        b = new Set();
      for (let v of mapView.mats.values()) {
        let y = v.map?.image;
        if (y && !b.has(v.map) && y.width) {
          b.add(v.map);
          x += y.width * y.height * (y.bpp || 4);
        }
      }
      this.sheetBytes = x;
    }
    if ((this.sheetBytes || 0) > 268435456) return;
    let w = null;
    for (let x = h - f; x <= g + f; x++)
      for (let b = s - f; b <= p + f; b++) {
        if (b >= s && b <= p && x >= h && x <= g) continue;
        let v = b + "," + x;
        if (!mapView.regions.has(v) || mapView.built.has(v)) continue;
        let y = (b + 0.5) * 512 - a,
          k = (x + 0.5) * 512 - r,
          C = m ? (y * u + k * c) / m : 0,
          T = Math.hypot(y, k) - C * 2;
        if (!w || T < w.score) {
          w = {
            key: v,
            score: T,
          };
        }
      }
    if (w) {
      mapView.build(w.key);
    }
  }
  ["frameCauses"](n) {
    let e = this.renderer?.info,
      o = {
        tex: e?.memory.textures || 0,
        geo: e?.memory.geometries || 0,
        prog: e?.programs?.length || 0,
        region: this.mapView?.built?.size || 0,
        spawn: this.spawnCount || 0,
        sheet: this.sheetCount || 0,
      },
      a = this.causeWas || o;
    this.causeWas = o;
    if (n <= 100) return "";
    let r = [];
    for (let l of ["spawn", "region", "sheet", "tex", "geo", "prog"])
      o[l] - a[l] &&
        r.push("" + l + (o[l] - a[l] > 0 ? "+" : "") + (o[l] - a[l]));
    r.push("npcs" + (this.npcs?.size || 0));
    if (this.lastWorkMs != null) {
      r.push(
        "work" +
          Math.round(this.lastWorkMs) +
          " map/upload" +
          Math.round(this.lastMapMs),
      );
    }
    if (this.mapLoading || this.mapId !== this.P?.map) {
      r.push("mapload");
    }
    if (globalThis.__dlgOpenMs != null) {
      r.push("dlgopen" + globalThis.__dlgOpenMs);
      globalThis.__dlgOpenMs = null;
    } else {
      if (document.getElementById("dialog")?.hidden === false) {
        r.push("dlg");
      }
    }
    if (performance.memory) {
      r.push(
        "heap" + Math.round(performance.memory.usedJSHeapSize / 1048576) + "M",
      );
    }
    return r.join(" ");
  }
  stepOwnPosition(n, t, e, o) {
    let r = this.P,
      l = !!(e || o);
    if (l) {
      this.predict = null;
      this.correction = null;
      this.charge = null;
    }
    let d = {
        x: r.fx ?? r.x,
        y: r.fy ?? r.y,
        moving: r.moving,
      },
      s = e || (o ? o.at || d : this.walkedOwn(n) || this.motion?.at(n) || d);
    this.lastBuffered = s;
    let p = l ? s : this.chargeVisual(n, s) || this.predicted(n, t, s) || s,
      h = p,
      correction = this.correction;
    if (correction) {
      let x = 1 - (n - correction.t) / 250;
      if (x <= 0) {
        this.correction = null;
      } else {
        p = {
          ...p,
          x: p.x + correction.x * x,
          y: p.y + correction.y * x,
        };
      }
    }
    let u = p.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      c = p.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      m = Math.hypot(u - this.pos.x, c - this.pos.y) / MAP_CELL_SIZE,
      f = !!(this.charge || this.chargeLoop || this.gallopUntil > n),
      w =
        ["attack", "react", "emote"].includes(this.curAnim) &&
        !f &&
        !l &&
        !r.dead;
    if (m > 6 || f || l || !(this.pos.x || this.pos.y))
      ((this.pos.x = u),
        (this.pos.y = c),
        (this.catchUp = false),
        l && (this.drawnMoveUntil = 0));
    else if (w) m > 0.1 && (this.catchUp = true);
    else if (m > 0) {
      let x =
        this.catchUp && m > 0.05
          ? Math.min(1, Math.max(0.02, ((r.speed || 10) * 1.5 * t) / 1e3) / m)
          : 1;
      if (x === 1) {
        this.catchUp = false;
      }
      this.pos.x += (u - this.pos.x) * x;
      this.pos.y += (c - this.pos.y) * x;
      if (m * x > (t / 1e3) * 0.5) {
        this.drawnMoveUntil = n + 120;
      }
    }
    p = {
      ...p,
      moving: !!(p.moving || (!f && this.drawnMoveUntil > n)) && !w && !l,
    };
    this.visualMoving = p.moving;
    if (o?.act.d === Fn.KNOCKBACK && o.act.p) {
      this.face(this.player.group, -o.act.p.ux, -o.act.p.uy / 2);
    } else {
      if (e) {
        this.face(this.player.group, e.ux, e.uy / 2);
      }
    }
    this.faceAlong(n, p.moving, h);
    this.visMoving = p.moving;
    return p;
  }
  ["loop"](lastT) {
    this.installSheetDecoder();
    this.rafTicks = (this.rafTicks || 0) + 1;
    this.lagReport?.offer();
    let e = performance.now();
    if (document.hidden) {
      this.rafPaused = true;
      return;
    }
    if (this.tooSoon(lastT)) {
      requestAnimationFrame(this.loop);
      return;
    }
    this.lagReport?.frame(
      lastT - this.lastT,
      this.frameCauses(lastT - this.lastT),
    );
    let o = Math.min(100, lastT - this.lastT);
    this.lastT = lastT;
    this.frame++;
    let a = this.P;
    this.syncOwnLatent();
    this.ownCastStops(a);
    let r = !a.dead && a.map === this.mapId ? this.jumpAt(a) : null,
      l = this.pushedMotion(a, this, lastT, true);
    this.stepLeap(lastT, r);
    let d = this.stepOwnPosition(lastT, o, r, l),
      s = l?.act || a.act,
      p = !!l || this.actLive(s),
      h = p && Rm[s.d];
    if (h && !a.dead) {
      if (this.predict) {
        this.cancelPrediction();
      }
      if (this.actShown !== s.n) {
        this.actShown = s.n;
        this.reactAnim(h, true).catch(() => {});
      }
    } else {
      if (a.blocked && !a.dead) {
        if (this.predict) {
          this.cancelPrediction();
        }
        if (!this.hurtShown && this.blockedHurts(a)) {
          this.hurtShown = true;
          this.reactAnim("被击", true).catch(() => {});
        }
      } else {
        this.hurtShown = false;
        if (!p) {
          this.actShown = null;
        }
      }
    }
    let g =
      p && s.d === Fn.GATHER && !a.dead && !a.mounted && !d.moving
        ? this.index.skillAnims?.[this.pc?.skeleton]?.[Zp[+s.p?.skill]]
        : null;
    if (g) {
      if (this.gatherShown !== s.n) {
        this.gatherShown = s.n;
        this.curAnim = "gather";
        this.animVer = (this.animVer || 0) + 1;
        this.seq = [];
        this.player.rate = 1;
        window.gameAudio?.stepsTo?.(a.look?.type, null);
        this.player.play(g).catch(() => {});
      }
    } else {
      if (this.gatherShown != null) {
        this.gatherShown = null;
        if (this.curAnim === "gather" && !a.dead) {
          this.playerAnim(
            a.sit ? "sit" : d.moving ? this.moveKind() : "stand",
            true,
          );
        }
      }
    }
    if (d.moving) {
      this.combatStance = false;
    }
    if (!a.dead && !["attack", "react", "gather"].includes(this.curAnim)) {
      this.playerAnim(a.sit ? "sit" : d.moving ? this.moveKind() : "stand");
    }
    if (a.map === this.mapId) {
      this.player.group.visible = true;
      this.player.group.position.set(
        this.pos.x,
        -this.pos.y / 2 + (d.hop || 0),
        (this.pos.y / 2) * WORLD_SCALE,
      );
      if (this.shadow) {
        this.shadow.visible = !this.ringFeet?.has(this.player);
        this.shadow.position.set(
          this.pos.x + 6,
          -this.pos.y / 2 - 2,
          (this.pos.y / 2) * WORLD_SCALE - 0.5,
        );
      }
    } else {
      this.player.group.visible = false;
    }
    if (this.cam.follow) {
      let aimOffset = this.aimOffset,
        panOffset = this.panOffset,
        C = {
          x: (aimOffset?.x || 0) + (panOffset?.x || 0),
          y: (aimOffset?.y || 0) + (panOffset?.y || 0),
        },
        T = 1 - Math.pow(0.85, o / 16.666666666666668);
      this.cam.x += (this.pos.x + C.x - this.cam.x) * T;
      this.cam.y += (this.pos.y / 2 - this.cameraLift() + C.y - this.cam.y) * T;
    }
    this.applyCamera();
    this.tickDestination(lastT);
    if (this.mapView) {
      this.mapView.renderer ||= this.renderer;
      this.mapView.zoom = this.cam.zoom;
    }
    let u = this.lagReport ? performance.now() : 0;
    this.gpuUploadBudget ||= Dg([
      () => this.actorGpuJobs?.shift()?.(),
      (y) => this.sheetUploader?.frame(y),
      (y) => this.stepFxUploads(y),
    ]);
    this.gpuUploadBudget.frame(this.mapLoading || this.mapId !== a.map ? 6 : 3);
    this.mapView?.tick(lastT);
    this.mapView?.update(
      this.cam.x,
      this.cam.y,
      this.vw / 2 / this.cam.zoom,
      this.vh / 2 / this.cam.zoom,
    );
    if (this.lagReport) {
      this.lastMapMs = performance.now() - u;
    }
    let c = o * (this.gameSpeed || 1);
    this.stepSfx(lastT);
    this.stepBlur(lastT);
    this.handSockets(this.player);
    if (this.leap?.plan && this.leap.loaded) {
      this.seekLeap(this.player, r);
    }
    this.player.update(this.leap?.plan && this.leap.loaded ? 0 : c);
    this.mountLook(
      this.player,
      a.mounted && this.horse?.group.visible ? this.ownMountLabel : "",
    );
    if (this.horse?.group.visible) {
      this.horse.update(c);
    }
    this.stepBlade(lastT);
    let chargeLoop = this.chargeLoop;
    if (
      chargeLoop &&
      (lastT > chargeLoop.until ||
        a.dead ||
        (chargeLoop.ver != null && this.animVer !== chargeLoop.ver))
    ) {
      this.chargeLoop = null;
    } else {
      if (
        chargeLoop &&
        chargeLoop.ver == null &&
        this.curAnim === "attack" &&
        lastT - chargeLoop.t0 > 30
      ) {
        chargeLoop.ver = this.animVer;
      }
    }
    if (
      this.chargeLoop?.ver != null &&
      this.curAnim === "attack" &&
      this.player.finished &&
      !a.dead
    ) {
      this.player.play(chargeLoop.file, true).catch(() => {});
      if (a.mounted && this.horse && chargeLoop.horseFile) {
        this.horse.play(chargeLoop.horseFile).catch(() => {});
      }
    } else {
      if (!(
        this.curAnim === "attack" &&
        this.player.finished &&
        !a.dead &&
        !this.seq?.length &&
        this.attackHoldUntil > lastT
      )) {
        if (
          ["attack", "react", "emote"].includes(this.curAnim) &&
          this.player.finished &&
          !a.dead &&
          !this.leap
        ) {
          if (!(
            this.curAnim === "react" &&
            (l || (this.actLive(a.act) && Rm[a.act.d]))
          )) {
            if (this.curAnim === "react" && a.blocked && this.blockedHurts(a)) {
              this.reactAnim("被击", true).catch(() => {});
            } else {
              if (this.seq?.length) {
                this.player.play(this.seq.shift().file, true);
              } else {
                this.playerAnim(
                  a.moving ? this.moveKind() : a.sit ? "sit" : "stand",
                  true,
                );
              }
            }
          }
        }
      }
    }
    let f = this.serverNow(),
      w = false,
      x = 0;
    for (let [y, k] of this.npcs) {
      if (!k.ready || !k.ch?.group) continue;
      this.place(k);
      let C = k.n.mon?.dead ? "die" : k.n.animation || "stand";
      this.actorCastStops(k, C === "die", f);
      if (
        C !== "die" &&
        C !== "sit" &&
        !k.kb &&
        !(k.dashUntil > performance.now())
      ) {
        let ft = k.drawnMoveUntil > performance.now();
        if (C === "run" || C === "walk") {
          k.moveAnim = C;
          if (!ft) {
            C = "stand";
          }
        } else {
          if (ft) {
            C = k.moveAnim || "run";
          }
        }
      }
      if (k.leap) {
        this.stepRemoteLeap(k);
      }
      if (k.leap) {
        C = k.curAnim;
      }
      let T = k.remote && C !== "die" ? k.pushAct || k.n.player?.act : null,
        $ = T && (k.pushAct || this.actLive(T)),
        M =
          $ && T.d === Fn.GATHER && !k.n.player?.mounted
            ? "gather" + (+T.p?.skill || 0)
            : null,
        E = $ && (J4[T.d] || M);
      if (E && k.info?.anims?.[E])
        k.actShown !== T.n &&
          ((k.actShown = T.n),
          (k.curAnim = "knock"),
          (k.knock = E),
          (k.ch.rate = 1),
          k.ch.play(k.info.anims[E], E !== M).catch?.(() => {}));
      else {
        if (!$) {
          k.actShown = null;
        }
        if (k.curAnim === "knock") {
          k.curAnim = null;
          k.knock = null;
        }
        if (k.remote && (C === "run" || C === "walk")) {
          k.combatStance = false;
        }
        if (C === "stand" && k.remote) {
          if (k.combatStance && k.info?.anims?.fight) {
            C = "fight";
          } else {
            if (Number(k.n.player?.fight) > 0 && k.info?.anims?.alert) {
              C = "alert";
            }
          }
        }
        let ft =
          k.curAnim === "attack" && k.ch.finished && k.attackHoldUntil > lastT;
        if (!["attack", "hit"].includes(k.curAnim) || (k.ch.finished && !ft)) {
          this.npcPlay(k, C, ["hit", "die", "sit", "getup"].includes(C));
        }
        if (!["attack", "hit", "knock"].includes(k.curAnim) && !k.leap) {
          k.ch.rate = this.remoteClipRate(k, k.curAnim);
          if (k.horse?.group.visible) {
            k.horse.rate = k.ch.rate;
          }
        }
      }
      if (k.horse?.group.visible) {
        let ft =
            (k.curAnim === "attack" && k.attackName) ||
            k.info?.anims?.names?.[k.curAnim],
          Q = ft && this.index.horse?.anims?.[ft];
        if (Q && k.horseAnim !== Q) {
          k.horseAnim = Q;
          k.horse.play(Q).catch?.(() => {});
        }
      }
      let S = (k.h || 100) * 1.6 + 60,
        P = this.vw / 2 / this.cam.zoom + S,
        q = this.vh / 2 / this.cam.zoom,
        N =
          Math.abs(k.sx - this.cam.x) < P &&
          k.sy - this.cam.y > -q - 60 &&
          k.sy - this.cam.y < q + S,
        group = k.ch.group;
      group.visible = N && !k.unseen;
      if (k.shadow) {
        k.shadow.visible = N && !k.unseen && !this.ringFeet?.has(k);
      }
      if (group.matrixWorldAutoUpdate !== N) {
        group.matrixWorldAutoUpdate = N;
        if (N) {
          group.matrixWorldNeedsUpdate = true;
        }
      }
      if (!N) {
        k.offDt = Math.min(2e3, (k.offDt || 0) + c);
        continue;
      }
      x++;
      let V = c + (k.offDt || 0);
      k.offDt = 0;
      this.handSockets(k.ch);
      k.ch.update(V);
      if (k.horse?.group.visible) {
        k.horse.update(V);
      }
      this.mountLook(k.ch, k.horse?.group.visible ? k.mountLabel : "");
      if (pv.has(k.curAnim)) {
        w = true;
      }
    }
    if (w) {
      this.othersAt = lastT;
    }
    this.crowdMode(x);
    let b = this.npcs.get(this.selected);
    this.ring.visible = b?.sx !== void 0;
    if (this.ring.visible) {
      this.ring.position.set(b.sx, -b.sy, b.sy * WORLD_SCALE - 0.05);
    }
    this.prefetchRegions(lastT);
    this.warmSheets();
    let v = performance.now();
    if (this._portraitAsks?.length) {
      this.drawPortraits();
    }
    this.characterPreview?.draw();
    if (this.mirror) {
      this.drawMirror();
    }
    this.renderer.render(this.scene, this.camera);
    this.drawLabels();
    this.drawMs = (this.drawMs || 0) + (performance.now() - v);
    this.drawN = (this.drawN || 0) + 1;
    this.loopSum = (this.loopSum || 0) + (performance.now() - e);
    this.loopN = (this.loopN || 0) + 1;
    this.recordFrame();
    if (this.lagReport) {
      this.lastWorkMs = performance.now() - e;
      this.lagReport.work(
        this.lastWorkMs,
        this.renderer.info.render.calls,
        this.sfxList?.length || 0,
        this.idle,
      );
    }
    requestAnimationFrame(this.loop);
  }
};
export { GameStage };
