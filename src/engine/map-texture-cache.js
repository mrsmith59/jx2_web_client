import { $o } from "/src/engine/texture-frames.js";
import {
  ti,
  Cg,
  f5,
  w5,
  b5,
  y5,
  Mg,
  bs,
  v5,
} from "/src/engine/astc-textures.js";
import { T5 } from "/src/engine/effect-batching.js";
function createMapTextureCache(
  i,
  {
    BufferGeometry,
    BufferAttribute,
    Mesh,
    MeshBasicMaterial,
    WebGLRenderTarget,
    ShaderMaterial,
    OrthographicCamera,
    Scene,
  },
) {
  if (!i || i.prototype.groundCached || !WebGLRenderTarget) return false;
  try {
    let I = globalThis.localStorage;
    if (
      I?.getItem("jx2web.nocache") === "1" ||
      I?.getItem("jx2web.bake") === "1"
    )
      return false;
  } catch {}
  let prototype = i.prototype,
    { build, drop, tick, dispose, sheetsInUse } = prototype,
    f =
      "varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    w =
      "uniform sampler2D map;\nvarying vec2 vUv;\nvec3 enc(vec3 c) { return mix(c * 12.92, pow(c, vec3(1.0 / 2.4)) * 1.055 - 0.055, step(vec3(0.0031308), c)); }\nvoid main() { vec4 c = texture2D(map, vUv); gl_FragColor = vec4(enc(c.rgb), c.a); }",
    x =
      "attribute float aTile;\nvarying float vTile;\nvarying vec2 vUv;\nvoid main() { vUv = uv; vTile = aTile; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    b = "varying vec2 vUv;\nvarying float vTile;\n";
  for (let I = 0; I < $o; I++)
    b +=
      "uniform sampler2D t" +
      I +
      `;
`;
  b += `void main() {
	float s = floor(vTile + 0.5);
	vec4 c = vec4(0.0);
`;
  for (let I = 0; I < $o; I++)
    b +=
      "\t" +
      (I ? "else " : "") +
      "if (s < " +
      I +
      ".5) c = textureLod(t" +
      I +
      ", vUv, 0.0);\n";
  b += "\tgl_FragColor = c;\n}";
  let v = 1003,
    y = 5,
    k = 201,
    C = 204,
    T = 205,
    $ = 2,
    M = (I) =>
      (I.ground ||= {
        tiles: new Map(),
        items: new Map(),
        bakeMats: new Map(),
        need: new Map(),
        baseIds: new Set(),
        freedAt: 0,
        scene: new Scene(),
        cam: new OrthographicCamera(0, ti, 0, -ti, 0.1, 1e3),
        clearColor: new MeshBasicMaterial().color,
      });
  function E(I, A) {
    let j = M(I),
      F = j.items.get(A);
    if (F) return F;
    F = [[], []];
    let J = I.regions.get(A),
      _ = J?.r;
    if (_) {
      let et = J.rx * ti,
        O = J.ry * ti,
        ct = (tt, Y, L, K, kt, Bt) => {
          let ht = I.sprites[Y],
            Kt = ht?.f?.[L % ht.f.length];
          if (Kt) {
            F[tt].push({
              si: Y,
              x: K,
              y: kt,
              fr: Kt,
              sp: ht,
              key: Bt,
            });
          }
        };
      for (let tt = 0; _.g && tt < _.g.length; tt += 4)
        ct(
          0,
          _.g[tt],
          _.g[tt + 1],
          et + _.g[tt + 2] * 32,
          O + _.g[tt + 3] * 32,
        );
      let yt = 0,
        at = _.fo?.[1] ?? 0;
      for (let tt = 0; _.f && tt < _.f.length; tt += 4) {
        let Y = _.fo?.[yt] ?? 0;
        if (--at === 0) {
          yt += 2;
          at = _.fo?.[yt + 1] ?? 0;
        }
        let L = I.sprites[_.f[tt]],
          K = L?.f?.[_.f[tt + 1] % L.f.length];
        if (!(!L || (L.iv > 1 && L.f.length > 1))) {
          ct(
            1,
            _.f[tt],
            _.f[tt + 1],
            _.f[tt + 2] + (K ? K[4] : 0),
            _.f[tt + 3] / 2 + (K ? K[5] : 0),
            Y,
          );
        }
      }
    }
    j.items.set(A, F);
    return F;
  }
  function S(I, A) {
    let j = I.regions.get(A),
      F = j.rx * ti,
      J = j.ry * ti,
      _ = [[], []],
      et = new Set(),
      O = !!I.data?.fo,
      ct = [],
      yt = [];
    for (let at = -1; at <= 1; at++)
      for (let tt = -1; tt <= 1; tt++) {
        let Y = j.rx + tt + "," + (j.ry + at);
        if (!I.regions.has(Y)) continue;
        let L = E(I, Y);
        for (let K = 0; K < 2; K++) {
          let kt = new Map();
          for (let Bt of L[K]) {
            let [, , Nt, ht] = Bt.fr;
            if (!(
              Bt.x >= F + ti ||
              Bt.x + Nt <= F ||
              Bt.y >= J + ti ||
              Bt.y + ht <= J
            )) {
              if (K && O) {
                if (tt || at) {
                  yt.push({
                    it: Bt,
                    nb: tt * 3 + 4 + at,
                  });
                } else {
                  ct.push(Bt);
                }
                continue;
              }
              (kt.get(Bt.si) || kt.set(Bt.si, []).get(Bt.si)).push(Bt);
            }
          }
          for (let [Bt, Nt] of kt)
            (_[K].push({
              si: Bt,
              list: Nt,
            }),
              et.add(Bt));
        }
      }
    if (O) for (let at of T5(ct, yt)) (_[1].push(at), et.add(at.si));
    return {
      x0: F,
      y0: J,
      groups: _,
      sheets: et,
    };
  }
  function P(I, A) {
    let j = I.bakeMats.get(A);
    if (!j) {
      j = new ShaderMaterial({
        uniforms: {
          map: {
            value: A,
          },
        },
        vertexShader: f,
        fragmentShader: w,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: $,
        blending: y,
        blendSrc: C,
        blendDst: T,
        blendSrcAlpha: k,
        blendDstAlpha: T,
      });
      j.forceSinglePass = true;
      I.bakeMats.set(A, j);
    }
    return j;
  }
  function q(I) {
    let B = I.length,
      j = new Float32Array(B * 12),
      F = new Float32Array(B * 8),
      J = new Uint32Array(B * 6);
    I.forEach((et, O) => {
      let [yt, at, tt, Y] = et.fr,
        L = et.sp,
        K = et.x,
        kt = -et.y,
        Bt = K + tt,
        Nt = kt - Y,
        ht = 0;
      j.set([K, kt, ht, Bt, kt, ht, Bt, Nt, ht, K, Nt, ht], O * 12);
      F.set(
        [
          yt / L.w,
          at / L.h,
          (yt + tt) / L.w,
          at / L.h,
          (yt + tt) / L.w,
          (at + Y) / L.h,
          yt / L.w,
          (at + Y) / L.h,
        ],
        O * 8,
      );
      J.set([O * 4, O * 4 + 1, O * 4 + 2, O * 4, O * 4 + 2, O * 4 + 3], O * 6);
    });
    let bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new BufferAttribute(j, 3));
    bufferGeometry.setAttribute("uv", new BufferAttribute(F, 2));
    bufferGeometry.setIndex(new BufferAttribute(J, 1));
    return bufferGeometry;
  }
  let N = (I, A) => I.mat("g", A).map,
    D = (I) => I.userData.gpu === true && !I.userData.gone;
  function V(I, A, B) {
    let F = M(I),
      J = {
        key: A,
        view: I,
        ...B,
        rt: null,
        t0: performance.now(),
        baked: false,
        partial: false,
        baseDrawn: false,
        done: null,
      };
    J.promise = new Promise((_) => {
      J.done = _;
    });
    (I.bakes ||= new Set()).add(J.promise);
    J.promise.finally(() => I.bakes?.delete(J.promise));
    F.tiles.set(A, J);
    if (!B.sheets.size) {
      J.baked = true;
      J.done();
    }
  }
  function ft(I, A, B, j, F = !j) {
    let _ = M(I),
      et = A.getPixelRatio() * (I.zoom || 1) > 1.3 ? 2 : 1;
    if (B.rt && B.k !== et) {
      B.rt.dispose();
      B.rt = null;
    }
    B.k = et;
    if (!B.rt) {
      B.rt = new WebGLRenderTarget(ti * et, ti * et, {
        depthBuffer: false,
        stencilBuffer: false,
        generateMipmaps: false,
        minFilter: v,
        magFilter: v,
      });
    }
    let scene = _.scene,
      ct = _.cam,
      yt = [],
      at = 0;
    for (let K of B.groups)
      for (let { si: kt, list } of K) {
        let Nt = N(I, kt);
        if (!D(Nt)) continue;
        let ht = new Mesh(q(list), P(_, Nt));
        ht.renderOrder = at++;
        ht.frustumCulled = false;
        scene.add(ht);
        yt.push(ht);
      }
    ct.left = B.x0;
    ct.right = B.x0 + ti;
    ct.top = -B.y0;
    ct.bottom = -B.y0 - ti;
    ct.position.set(0, 0, 500);
    ct.updateProjectionMatrix();
    ct.updateMatrixWorld();
    let tt = A.getRenderTarget(),
      Y = A.getClearColor(_.clearColor),
      L = A.getClearAlpha();
    try {
      A.setRenderTarget(B.rt);
      A.setClearColor(0, 0);
      A.clear(true, false, false);
      A.render(scene, ct);
    } finally {
      A.setRenderTarget(tt);
      A.setClearColor(Y, L);
      for (let K of yt) (scene.remove(K), K.geometry.dispose());
    }
    B.drawnSheets = yt.length;
    B.baseDrawn = F;
    B.partial = j;
    _.dirty = true;
    if (!j) {
      B.baked = true;
    }
    B.done();
  }
  function Q(I, A) {
    let ground = I.ground,
      F = ground?.tiles.get(A);
    if (F) {
      ground.tiles.delete(A);
      ground.items.delete(A);
      if (F.rt) {
        F.rt.dispose();
        ground.dirty = true;
      }
      F.done();
    }
  }
  function X(I, A) {
    let viewAt = I.viewAt;
    return viewAt
      ? Math.abs(A.x0 + ti / 2 - viewAt[0]) <= viewAt[2] + Cg &&
          Math.abs(A.y0 + ti / 2 - viewAt[1]) <= viewAt[3] + Cg
      : true;
  }
  function lt(I) {
    let ground = I.ground;
    ground.dirty = false;
    let j = [...ground.tiles.values()].filter((J) => J.rt);
    ground.show ||= [];
    let F = Math.ceil(j.length / $o);
    for (; ground.show.length > F;) {
      let J = ground.show.pop();
      I.group.remove(J);
      J.geometry.dispose();
      J.material.dispose();
    }
    for (let J = 0; J < F; J++) {
      let _ = j.slice(J * $o, J * $o + $o),
        et = _.length,
        O = new Float32Array(et * 12),
        ct = new Float32Array(et * 8),
        yt = new Float32Array(et * 4),
        at = new Uint32Array(et * 6);
      _.forEach((L, K) => {
        let Bt = L.x0,
          Nt = -L.y0;
        O.set(
          [
            Bt,
            Nt - ti,
            -50,
            Bt + ti,
            Nt - ti,
            -50,
            Bt + ti,
            Nt,
            -50,
            Bt,
            Nt,
            -50,
          ],
          K * 12,
        );
        ct.set([0, 0, 1, 0, 1, 1, 0, 1], K * 8);
        yt.fill(K, K * 4, K * 4 + 4);
        at.set(
          [K * 4, K * 4 + 1, K * 4 + 2, K * 4, K * 4 + 2, K * 4 + 3],
          K * 6,
        );
      });
      let bufferGeometry = new BufferGeometry();
      bufferGeometry.setAttribute("position", new BufferAttribute(O, 3));
      bufferGeometry.setAttribute("uv", new BufferAttribute(ct, 2));
      bufferGeometry.setAttribute("aTile", new BufferAttribute(yt, 1));
      bufferGeometry.setIndex(new BufferAttribute(at, 1));
      let Y = ground.show[J];
      if (Y) (Y.geometry.dispose(), (Y.geometry = bufferGeometry));
      else {
        let L = {};
        for (let kt = 0; kt < $o; kt++)
          L["t" + kt] = {
            value: null,
          };
        let shaderMaterial = new ShaderMaterial({
          uniforms: L,
          vertexShader: x,
          fragmentShader: b,
          transparent: true,
          depthTest: true,
          depthWrite: false,
          blending: y,
          blendSrc: k,
          blendDst: T,
          blendSrcAlpha: k,
          blendDstAlpha: T,
        });
        shaderMaterial.forceSinglePass = true;
        Y = ground.show[J] = new Mesh(bufferGeometry, shaderMaterial);
        Y.renderOrder = -30;
        Y.frustumCulled = false;
        Y.matrixAutoUpdate = false;
        Y.updateMatrix();
        I.group.add(Y);
      }
      for (let L = 0; L < $o; L++)
        Y.material.uniforms["t" + L].value =
          _[L]?.rt.texture || _[0].rt.texture;
    }
  }
  function jt(I) {
    I.rt?.dispose();
    I.rt = null;
    I.drawnSheets = 0;
    I.baked = I.partial = I.baseDrawn = false;
    I.t0 = 1 / 0;
    I.view.ground.dirty = true;
  }
  prototype.groundCached = true;
  let { update } = prototype;
  prototype.update = function (I, A, B, j) {
    this.viewAt = [I, A, B, j];
    return update.call(this, I, A, B, j);
  };
  prototype.build = function (I) {
    if (this.built.has(I) || !this.regions.has(I)) return build.call(this, I);
    let B = S(this, I),
      baseIds = M(this).baseIds;
    for (let { si: O } of B.groups[0])
      (baseIds.add(String(this.sprites[O].id)),
        (N(this, O).userData.mapGround = true));
    build.call(this, I);
    if (!this.built.has(I)) return;
    let F = this.built.get(I),
      J = new Set((this.anims?.get(I) || []).map((O) => O.m));
    for (let O = 0; O < F.length; O++) {
      let ct = F[O];
      if (!(
        !ct?.isMesh ||
        ct.userData.baked ||
        J.has(ct) ||
        ct.material?.alphaTest > 0 ||
        (ct.renderOrder !== -30 && ct.renderOrder !== -20)
      )) {
        this.group.remove(ct);
        ct.geometry.dispose();
        F[O] = {
          geometry: {
            attributes: {},
            dispose() {},
          },
          userData: {},
        };
      }
    }
    let _ = this.regions.get(I)?.r,
      et = new Set();
    for (let O = 0; _?.o && O < _.o.length; O += 6) et.add(_.o[O]);
    for (let O = 0; _?.f && O < _.f.length; O += 4) {
      let ct = this.sprites[_.f[O]];
      if (ct?.iv > 1 && ct.f.length > 1) {
        et.add(_.f[O]);
      }
    }
    this.regionSi?.set(I, et);
    V(this, I, B);
  };
  prototype.sheetsInUse = function () {
    let A = sheetsInUse.call(this);
    for (let B of this.ground?.tiles.values() || [])
      if (!B.baked && X(this, B))
        for (let j of B.sheets) A.add(this.sprites[j].id);
    return A;
  };
  prototype.onRegionsMerged = function (I) {
    let ground = this.ground;
    if (!ground || !I?.length) return;
    let j = new Set();
    for (let F of I) {
      ground.items.delete(F);
      let [J, _] = F.split(",").map(Number);
      for (let et = -1; et <= 1; et++)
        for (let O = -1; O <= 1; O++) {
          let ct = J + O + "," + (_ + et);
          if (ct !== F && ground.tiles.has(ct)) {
            j.add(ct);
          }
        }
    }
    for (let F of j) {
      let J = ground.tiles.get(F);
      if (!J) continue;
      let _ = S(this, F);
      J.groups = _.groups;
      J.sheets = _.sheets;
      J.baked = false;
      J.partial = false;
      J.baseDrawn = false;
      J.t0 = performance.now();
      for (let { si: et } of _.groups[0])
        (ground.baseIds.add(String(this.sprites[et].id)),
          (N(this, et).userData.mapGround = true));
      if (!_.sheets.size) {
        J.baked = true;
        J.done();
      }
    }
  };
  prototype.drop = function (I) {
    Q(this, I);
    return drop.call(this, I);
  };
  let { update: st } = prototype;
  prototype.update = function (I, A, B, j) {
    if (!this.screenKeys) return st.call(this, I, A, B, j);
    this.viewAt = [I, A, B, j];
    for (let J of this.screenKeys) this.build(J);
  };
  prototype.releaseScreen = function () {
    clearTimeout(this.screenRelease);
    this.screenRelease = null;
    if (this.screenKeys) {
      this.screenKeys = null;
      if (this.ground !== null && this.viewAt) {
        this.update(...this.viewAt);
      }
    }
  };
  prototype.ready = async function (I, A, B, j, F = 9e3) {
    let screenKeys = this.screenKeys;
    if (!screenKeys) {
      let yt = f5;
      screenKeys = [];
      for (let [tt, Y] of this.regions) {
        let L = Y.rx * ti,
          K = Y.ry * ti;
        if (
          L < I + B + yt &&
          L + ti > I - B - yt &&
          K < A + j + yt &&
          K + ti > A - j - yt
        ) {
          screenKeys.push(tt);
        }
      }
      let at = (tt) => {
        let L = this.regions.get(tt);
        return Math.hypot(L.rx * ti + ti / 2 - I, L.ry * ti + ti / 2 - A);
      };
      screenKeys.sort((tt, Y) => at(tt) - at(Y));
      this.screenKeys = screenKeys;
    }
    this.update(I, A, B, j);
    let et = new Set();
    for (let yt of screenKeys) {
      let at = this.regions.get(yt).r;
      for (let [tt, Y] of [
        [at.g, 4],
        [at.o, 6],
        [at.f, 4],
      ])
        for (let L = 0; tt && L < tt.length; L += Y) et.add(tt[L]);
    }
    let O = performance.now() + F,
      ground = this.ground;
    for (;;) {
      let yt = 0,
        at = 0,
        tt = 0,
        Y = 0,
        L = 0,
        K = 0;
      for (let Bt of screenKeys) {
        let Nt = this.ground?.tiles.get(Bt);
        if (Nt) {
          at++;
          if (Nt.baked || Nt.partial) {
            yt++;
          }
          if (Nt.sheets.size) {
            tt++;
            if (Nt.drawnSheets > 0) {
              Y++;
            }
            if (
              Nt.x0 < I + B &&
              Nt.x0 + ti > I - B &&
              Nt.y0 < A + j &&
              Nt.y0 + ti > A - j
            ) {
              L++;
              if (Nt.baseDrawn) {
                K++;
              }
            }
          }
        }
      }
      for (let [Bt, Nt] of this.mats) {
        if (!et.has(+Bt.slice(1)) || !Nt.map) continue;
        let userData = Nt.map.userData;
        at++;
        if (userData.ready || userData.gone || userData.failedAt) {
          yt++;
        }
      }
      let kt = L ? K === L : yt >= at;
      this.screenWait = L
        ? {
            ready: K,
            total: L,
          }
        : {
            ready: yt,
            total: at,
          };
      if (kt || performance.now() > O || this.ground !== ground) {
        this.screenResult = {
          ground: tt,
          drawn: Y,
          timedOut: !kt,
          cancelled: this.ground !== ground,
        };
        break;
      }
      await new Promise((Bt) => setTimeout(Bt, 100));
    }
    this.screenWait = null;
    if (this.ground === ground) {
      this.screenRelease ||= setTimeout(() => this.releaseScreen(), 4e4);
    }
    return this.screenResult;
  };
  prototype.tick = function (I) {
    tick.call(this, I);
    let ground = this.ground,
      renderer = this.renderer;
    if (!ground || !renderer) return;
    let F = performance.now(),
      J = 0,
      _ = w5 && !this.screenKeys ? 1 : b5,
      et = 0;
    for (let O of ground.tiles.values()) {
      if (O.rt) {
        et++;
      }
      if (O.baked) continue;
      if (!X(this, O)) {
        O.done();
        continue;
      }
      if (J >= _) continue;
      if (O.t0 === 1 / 0) {
        O.t0 = F;
      }
      let ct = true;
      for (let yt of O.sheets)
        if (!D(N(this, yt))) {
          ct = false;
          break;
        }
      if (ct) {
        ft(this, renderer, O, false);
        J++;
      } else {
        if (
          !O.baseDrawn &&
          O.groups[0].length &&
          O.groups[0].every(({ si: yt }) => D(N(this, yt)))
        ) {
          ft(this, renderer, O, true, true);
          J++;
        } else {
          if (!O.partial && F - O.t0 > y5) {
            ft(this, renderer, O, true);
            J++;
          }
        }
      }
    }
    if (et > Mg && this.viewAt) {
      let [O, ct] = this.viewAt,
        yt = [...ground.tiles.values()]
          .filter((at) => at.rt && !X(this, at))
          .sort(
            (at, tt) =>
              Math.hypot(tt.x0 - O, tt.y0 - ct) -
              Math.hypot(at.x0 - O, at.y0 - ct),
          );
      for (let at of yt.slice(0, et - Mg)) jt(at);
    }
    if (ground.dirty) {
      lt(this);
    }
    if (F - ground.freedAt > 2e3) {
      ground.freedAt = F;
      let O = this.sheetsInUse();
      xt(this, O, F);
      for (let [ct, yt] of this.mats) {
        let at = this.sprites[+ct.slice(1)]?.id;
        if (at != null) {
          if (O.has(at)) {
            ground.need.set(at, F);
            continue;
          }
          if (!(ct[0] !== "g" && !bs)) {
            if (ground.need.has(at)) {
              if (F - ground.need.get(at) > v5 && yt.map?.userData?.gpu) {
                ground.need.delete(at);
                ground.bakeMats.get(yt.map)?.dispose();
                ground.bakeMats.delete(yt.map);
                this.freeSheet(at);
              }
            } else {
              ground.need.set(at, F);
            }
          }
        }
      }
    }
  };
  let ot = [5e3, 15e3, 45e3, 12e4];
  function xt(I, A, B) {
    let F = (I.sheetTries ||= new Map()),
      J = [];
    for (let [_, et] of I.mats) {
      let O = et.map,
        ct = O?.userData,
        yt = I.sprites[+_.slice(1)]?.id;
      if (!ct?.promise || ct.ready || yt == null || !A.has(yt)) continue;
      if (!ct.watched) {
        ct.watched = true;
        ct.promise.then(() => {
          if (!ct.ready) {
            ct.failedAt = performance.now();
          }
        });
      }
      let at = F.get(yt) || 0;
      if (
        ct.failedAt &&
        B - ct.failedAt > ot[Math.min(at, ot.length - 1)] &&
        !J.includes(yt)
      ) {
        J.push(yt);
      }
    }
    for (let _ of J) {
      F.set(_, (F.get(_) || 0) + 1);
      let et = new Set();
      I.sprites.forEach((ct, yt) => {
        if (ct?.id === _) {
          et.add(yt);
        }
      });
      let O = I.ground?.bakeMats;
      if (O)
        for (let [ct, yt] of I.mats)
          et.has(+ct.slice(1)) &&
            O.has(yt.map) &&
            (O.get(yt.map).dispose(), O.delete(yt.map));
      I.freeSheet(_);
      for (let ct of [...I.built.keys()])
        [...(I.regionSi?.get(ct) || [])].some((yt) => et.has(yt)) && I.drop(ct);
    }
    I.sheetStats = {
      failed: [...I.mats.values()].filter(
        (_) => _.map?.userData?.failedAt && !_.map.userData.ready,
      ).length,
      retried: F.size,
    };
  }
  prototype.dispose = function () {
    clearTimeout(this.screenRelease);
    this.screenRelease = null;
    for (let A of [...(this.ground?.tiles.keys() || [])]) Q(this, A);
    for (let A of this.ground?.bakeMats.values() || []) A.dispose();
    for (let A of this.ground?.show || [])
      (this.group.remove(A), A.geometry.dispose(), A.material.dispose());
    dispose.call(this);
    this.ground = null;
  };
  return true;
}
var k5 = 262144;
var $5 = 0.6;
export { k5, $5, createMapTextureCache };
