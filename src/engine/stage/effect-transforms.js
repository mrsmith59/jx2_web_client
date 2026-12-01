import { WORLD_SCALE } from "/src/engine/assets-renderer.js";
import {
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
} from "/src/engine/combat-effects.js";
import { xg, cg, fg, vg, wg } from "/src/engine/texture-frames.js";
import { Ig, Fg } from "/src/engine/stage-overlays.js";
import { Xm } from "/src/engine/bow-animation.js";
export function createEffectTransformsMethods(StageClass, basePrototype) {
  const methods = {
    partReach(n, t) {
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
    },
    partOffView(n, t, e, o) {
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
    },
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
    },
    stepPart2(n, t, e, o, a) {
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
          t.m.position.y +=
            (T * 0.866 - $ * 0.5 - (b * 0.866 - v * 0.5)) * M * E;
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
    },
    orientFlyingEffects() {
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
          s.set(
            M,
            0,
            0,
            0,
            0,
            B * M,
            -j * M,
            0,
            0,
            j * M,
            B * M,
            0,
            0,
            0,
            0,
            1,
          );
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
    },
    faceYaw(n) {
      let e = n?.player ? this.player?.group : this.npcs.get(n?.npc)?.ch?.group;
      return e ? e.rotation.y : null;
    },
    effectSize(n, t = false) {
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
    },
    isGroundPart(n) {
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
          (n.tr?.s?.length
            ? Math.max(...n.tr.s.map((h) => Math.abs(h[1])))
            : 1);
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
    },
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
    },
    addOrnamentFx(n) {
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
    },
    loadSfx() {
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
    },
    effectAnim(n) {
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
    },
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
    },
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
    },
    boneWorld(n, t, e, o = null) {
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
    },
    handSockets(n) {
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
    },
    riderBowHeight() {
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
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
