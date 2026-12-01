import { Rr, El, Td, O4, H4, E4, Wa } from "/src/engine/combat-effects.js";
export function createAttackAnimationMethods(StageClass, basePrototype) {
  const methods = {
    predictCast(n, t, e = null) {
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
    },
    confirmCast(n) {
      let castGuess = this.castGuess;
      return !castGuess ||
        (castGuess.skill !== +n && castGuess.skill !== this.clipSkillOf(n)) ||
        performance.now() - castGuess.at > 1e3 ||
        castGuess.serial !== this.castSerial
        ? null
        : ((this.castGuess = null), castGuess);
    },
    castRetimed(n, t) {
      let o = n?.sp;
      return o
        ? Math.abs((o.speed || 0) - (t.speed || 0)) > 1 ||
            Math.abs((o.sp1 || 0) - (t.sp1 || 0)) > 1 ||
            Math.abs((o.burst || 0) - (t.burst || 0)) > 40 ||
            Math.abs((o.cast || 0) - (t.cast || 0)) > 40
        : false;
    },
    cancelCast(n) {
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
    },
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
    },
    async fallbackAttack(n, t, [e = 0, o = 0, a = 0] = []) {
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
    },
    bladeEdge(n, t, e, o, a) {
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
    },
    lowAnimation() {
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
    },
    singlePass() {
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
    },
    fastPose() {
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
    },
    crowdMode(n) {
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
    },
    stepBlade(n) {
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
              s === "S_HR"
                ? ["S_HR", "Bip01 R Hand"]
                : ["S_HL", "Bip01 L Hand"],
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
    },
    drawBlade(n, t, e, o) {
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
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
