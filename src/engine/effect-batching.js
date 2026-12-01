import {
  createTextureFrameRenderer,
  dg,
  yg,
} from "/src/engine/texture-frames.js";
function createEffectBatchRenderer(
  i,
  n,
  { Mesh, BufferGeometry, BufferAttribute, MeshBasicMaterial, DataTexture },
  { enqueue = (s) => s(), gpuAnimation = false } = {},
) {
  try {
    if (globalThis.localStorage?.getItem("jx2web.nofxbatch") === "1")
      return null;
  } catch {}
  let p = i?.renderLists,
    h = i?.getContext?.();
  if (
    !p?.get ||
    !n ||
    !Mesh ||
    !DataTexture ||
    typeof WebGL2RenderingContext === "undefined" ||
    !(h instanceof WebGL2RenderingContext)
  )
    return null;
  let g = p.get(n, 0);
  if (!g || g.__fxBatch) return null;
  g.__fxBatch = true;
  let onBeforeRender = Object.getPrototypeOf(Mesh.prototype).onBeforeRender,
    c = Mesh.prototype.onBeforeRender,
    m = Object.getPrototypeOf(MeshBasicMaterial.prototype).onBeforeRender,
    onBeforeCompile = Object.getPrototypeOf(
      MeshBasicMaterial.prototype,
    ).onBeforeCompile,
    w = ["alphaMap", "aoMap", "envMap", "lightMap", "specularMap"],
    x =
      gpuAnimation && i.capabilities?.maxVertexTextures >= 3
        ? createTextureFrameRenderer({
            renderer: i,
            DataTexture,
            enqueue,
          })
        : null,
    b = 256,
    v = x ? 7 : 5,
    y = 1024,
    k = [],
    C = new Map(),
    T = {
      items: 0,
      draws: 0,
      on: true,
      min: 2,
    },
    $ = (tt, Y) => {
      let dataTexture = new DataTexture(
        new Float32Array(tt * Y * 4),
        tt,
        Y,
        1023,
        1015,
      );
      dataTexture.magFilter = dataTexture.minFilter = 1003;
      dataTexture.generateMipmaps = false;
      dataTexture.flipY = false;
      dataTexture.unpackAlignment = 1;
      dataTexture.needsUpdate = true;
      return dataTexture;
    },
    M = {
      uParts: {
        value: $(v, 256),
      },
      uVerts: {
        value: $(y, 4),
      },
    };
  if (x) {
    let tt = $(1, 1);
    M.uEffectFrames = {
      value: tt,
    };
    i.domElement?.addEventListener("webglcontextrestored", () => {
      M.uEffectFrames.value = tt;
    });
  }
  T.animation = (tt, Y) =>
    x &&
    Y.nv >= 512 &&
    V({
      object: tt,
      geometry: tt.geometry,
      material: tt.material,
      group: null,
    })
      ? x.get(Y)
      : null;
  T.gpuAnimation = !!x;
  let E = 0,
    S = 0,
    P = 1 / 0,
    q = 0,
    N = new Map(),
    D = (tt, Y) => {
      let K = M.uParts.value,
        kt = M.uVerts.value;
      if (tt > K.image.height) {
        let Bt = $(v, Math.max(tt, K.image.height * 2));
        Bt.image.data.set(K.image.data);
        K.dispose();
        M.uParts.value = Bt;
      }
      if (Y * 2 > kt.image.width * kt.image.height) {
        let Bt = $(y, Math.max(Math.ceil((Y * 2) / y), kt.image.height * 2));
        Bt.image.data.set(kt.image.data);
        kt.dispose();
        M.uVerts.value = Bt;
      }
    },
    V = (tt) => {
      let object = tt.object,
        material = tt.material,
        geometry = tt.geometry;
      if (
        object?.fxPlainM === material &&
        object.fxPlainG === geometry &&
        material.side === 2 &&
        object.fxPlainV === material.version &&
        !tt.group
      )
        return object.fxPlain;
      let Bt = ft(tt);
      if (object) {
        object.fxPlainM = material;
        object.fxPlainG = geometry;
        object.fxPlainV = material?.version;
        object.fxPlain = Bt;
      }
      return Bt;
    },
    ft = (tt) => {
      let object = tt.object,
        material = tt.material,
        geometry = tt.geometry;
      if (
        tt.group ||
        !object?.isMesh ||
        object.isSkinnedMesh ||
        object.isInstancedMesh ||
        !material?.isMeshBasicMaterial ||
        material.type !== "MeshBasicMaterial" ||
        !material.map ||
        material.vertexColors ||
        material.wireframe ||
        material.onBeforeCompile !== onBeforeCompile ||
        material.onBeforeRender !== m ||
        w.some((ht) => material[ht]) ||
        (object.onBeforeRender !== onBeforeRender &&
          object.onBeforeRender !== c) ||
        object.morphTargetInfluences ||
        (material.side !== 2 && object.matrixWorld.determinant() < 0)
      )
        return false;
      let Bt = geometry?.attributes;
      if (
        !Bt?.position ||
        !Bt.uv ||
        Bt.position.itemSize !== 3 ||
        Bt.uv.itemSize !== 2 ||
        Bt.position.isInterleavedBufferAttribute ||
        Bt.uv.isInterleavedBufferAttribute ||
        geometry.morphAttributes?.position
      )
        return false;
      let drawRange = geometry.drawRange;
      return !(
        drawRange.start !== 0 ||
        (drawRange.count !== 1 / 0 &&
          drawRange.count <
            (geometry.index ? geometry.index.count : Bt.position.count))
      );
    },
    Q = 0,
    X = 0,
    lt = new Map(),
    jt = (tt) => {
      if (tt.fxFrame === Q) return tt.fxKey;
      tt.fxFrame = Q;
      tt.fxN = 0;
      if (!V(tt)) return (tt.fxKey = null);
      let material = tt.material,
        fxKey = material.userData.fxKey;
      if (
        fxKey &&
        fxKey.v === material.version &&
        fxKey.map === material.map &&
        fxKey.b === material.blending &&
        fxKey.s === material.side &&
        fxKey.d === material.depthTest &&
        fxKey.a === material.alphaTest
      )
        return ((tt.fxN = fxKey.n), (tt.fxKey = fxKey.key));
      let kt =
          material.map.id +
          "|" +
          material.blending +
          "|" +
          material.depthTest +
          "|" +
          material.depthWrite +
          "|" +
          material.depthFunc +
          "|" +
          material.side +
          "|" +
          material.alphaTest +
          "|" +
          material.premultipliedAlpha +
          "|" +
          material.toneMapped +
          "|" +
          material.fog +
          "|" +
          material.colorWrite +
          "|" +
          material.blendSrc +
          "," +
          material.blendDst +
          "," +
          material.blendEquation +
          "|" +
          material.alphaHash +
          "|" +
          material.transparent,
        Bt = lt.get(kt);
      if (Bt === void 0) {
        if (lt.size > 2e4) {
          lt.clear();
        }
        lt.set(kt, (Bt = ++X));
      }
      material.userData.fxKey = {
        v: material.version,
        map: material.map,
        b: material.blending,
        s: material.side,
        d: material.depthTest,
        a: material.alphaTest,
        key: kt,
        n: Bt,
      };
      tt.fxN = Bt;
      return (tt.fxKey = kt);
    },
    _t = (tt, Y) => {
      let K = C.get(tt);
      if (K && K.map === Y.map) return K;
      if (C.size > 256) {
        for (let kt of C.values()) kt.dispose();
        C.clear();
      }
      K = new MeshBasicMaterial({
        map: Y.map,
        transparent: Y.transparent,
        blending: Y.blending,
        depthTest: Y.depthTest,
        depthWrite: Y.depthWrite,
        depthFunc: Y.depthFunc,
        side: Y.side,
        alphaTest: Y.alphaTest,
        premultipliedAlpha: Y.premultipliedAlpha,
        toneMapped: Y.toneMapped,
        fog: Y.fog,
        colorWrite: Y.colorWrite,
        blendSrc: Y.blendSrc,
        blendDst: Y.blendDst,
        blendEquation: Y.blendEquation,
        alphaHash: Y.alphaHash,
      });
      K.customProgramCacheKey = () =>
        x ? "jx2-fx-batch-frames" : "jx2-fx-batch";
      K.onBeforeCompile = (kt) => {
        Object.assign(kt.uniforms, M);
        kt.vertexShader =
          "uniform highp sampler2D uParts;\nuniform highp sampler2D uVerts;\nflat varying vec4 vPartColor;\n" +
          kt.vertexShader
            .replace(
              "#include <uv_vertex>",
              "int jx2V = gl_VertexID * 2;\n\tvec4 jx2A = texelFetch(uVerts, ivec2(jx2V % " +
                y +
                ", jx2V / " +
                y +
                "), 0);\n\tvec4 jx2B = texelFetch(uVerts, ivec2((jx2V + 1) % " +
                y +
                ", (jx2V + 1) / " +
                y +
                "), 0);\n\tvMapUv = ( mapTransform * vec3( jx2B.xy, 1 ) ).xy;",
            )
            .replace("#include <begin_vertex>", "vec3 transformed = jx2A.xyz;")
            .replace(
              "#include <project_vertex>",
              "int jx2P = int(jx2A.w + 0.5);\n\tmat4 jx2MV = mat4(texelFetch(uParts, ivec2(0, jx2P), 0), texelFetch(uParts, ivec2(1, jx2P), 0), texelFetch(uParts, ivec2(2, jx2P), 0), texelFetch(uParts, ivec2(3, jx2P), 0));\n\tvPartColor = texelFetch(uParts, ivec2(4, jx2P), 0);\n\tvec4 mvPosition = vec4( transformed, 1.0 );\n\tmvPosition = jx2MV * mvPosition;\n\tgl_Position = projectionMatrix * mvPosition;",
            );
        if (x) {
          kt.vertexShader =
            dg() +
            kt.vertexShader.replace(
              "vec3 transformed = jx2A.xyz;",
              "vec3 transformed = jx2A.xyz;\n        if(jx2B.w>0.5){int part=int(jx2A.w+0.5);vec4 frames=texelFetch(uParts,ivec2(5,part),0);float blend=texelFetch(uParts,ivec2(6,part),0).x;transformed=jx2EffectPose(frames,blend,int(jx2B.z));}",
            );
        }
        kt.fragmentShader =
          `flat varying vec4 vPartColor;
` +
          kt.fragmentShader.replace(
            /vec4\s+diffuseColor\s*=\s*vec4\(\s*diffuse\s*,\s*opacity\s*\)\s*;/,
            "vec4 diffuseColor = vPartColor;",
          );
      };
      C.set(tt, K);
      return K;
    },
    st = (tt) => {
      let L = k[tt];
      if (!L) {
        let bufferGeometry = new BufferGeometry();
        bufferGeometry.setAttribute(
          "position",
          new BufferAttribute(new Float32Array(3), 3),
        );
        L = k[tt] = {
          icap: 0,
          mesh: new Mesh(bufferGeometry, null),
          item: {
            id: 0,
            object: null,
            geometry: null,
            material: null,
            materialVariant: 0,
            groupOrder: 0,
            renderOrder: 0,
            z: 0,
            group: null,
          },
        };
        L.mesh.matrixAutoUpdate = false;
        L.mesh.frustumCulled = false;
        L.item.object = L.mesh;
      }
      return L;
    },
    ot = new Float64Array(16),
    xt = (tt, Y, L, K, kt, Bt) => {
      let ht = 0,
        Kt = 0;
      for (let Et = Y; Et < L; Et++) {
        let geometry = tt[Et].geometry,
          count = geometry.attributes.position.count;
        ht += count;
        Kt += geometry.index ? geometry.index.count : count;
      }
      D(E + L - Y, S + ht);
      let $t = st(K);
      if (Kt > $t.icap || !$t.mesh.geometry.index) {
        $t.icap = Math.max(Kt, $t.icap * 2, 384);
        let bufferAttribute = new BufferAttribute(new Uint32Array($t.icap), 1);
        bufferAttribute.setUsage?.(35048);
        $t.mesh.geometry.setIndex(bufferAttribute);
        $t.sigN = 0;
      }
      let geometry = $t.mesh.geometry,
        array = geometry.index.array,
        Z = M.uParts.value.image.data,
        nt = M.uVerts.value.image.data,
        elements = kt.matrixWorldInverse.elements,
        dt = $t.sigN === L - Y && $t.sigV === S;
      if (dt) {
        for (let Et = Y; Et < L; Et++)
          if ($t.sig[Et - Y] !== tt[Et].geometry) {
            dt = false;
            break;
          }
      }
      if (!dt) {
        $t.sigN = L - Y;
        $t.sigV = S;
        let Et = ($t.sig ||= []);
        Et.length = L - Y;
        for (let Ft = Y; Ft < L; Ft++) Et[Ft - Y] = tt[Ft].geometry;
      }
      let U = S,
        vt = 0;
      for (let Et = Y; Et < L; Et++) {
        let Ft = tt[Et],
          geometry = Ft.geometry,
          count = geometry.attributes.position.count,
          material = Ft.material,
          Yt = Ft.object.matrixWorld.elements,
          Qt = E++,
          zt = Qt * v * 4;
        for (let kn = 0; kn < 4; kn++)
          for (let Zn = 0; Zn < 4; Zn++)
            Z[zt + kn * 4 + Zn] =
              elements[Zn] * Yt[kn * 4] +
              elements[4 + Zn] * Yt[kn * 4 + 1] +
              elements[8 + Zn] * Yt[kn * 4 + 2] +
              elements[12 + Zn] * Yt[kn * 4 + 3];
        Z[zt + 16] = material.color.r;
        Z[zt + 17] = material.color.g;
        Z[zt + 18] = material.color.b;
        Z[zt + 19] = material.opacity;
        let fxGpu = geometry.userData.fxGpu,
          dn = fxGpu?.record.ready ? fxGpu : null;
        if (x) {
          Z[zt + 20] = dn?.record.base || 0;
          Z[zt + 21] = dn?.record.clip.nv || 0;
          Z[zt + 22] = dn?.sample.f0 || 0;
          Z[zt + 23] = dn?.sample.f1 || 0;
          Z[zt + 24] = dn?.sample.k || 0;
          if (dn) {
            M.uEffectFrames.value = x.texture;
          }
        }
        let position = geometry.attributes.position,
          ee = geometry.attributes.uv,
          Un = N.get(U);
        if (
          !Un ||
          Un.src !== geometry ||
          Un.part !== Qt ||
          Un.p !== position.version ||
          Un.u !== ee.version ||
          Un.vt !== M.uVerts.value.id ||
          Un.animation !== dn?.record
        ) {
          let kn = position.array,
            Zn = ee.array;
          for (let On = 0; On < count; On++) {
            let ae = (U + On) * 8;
            nt[ae] = kn[On * 3];
            nt[ae + 1] = kn[On * 3 + 1];
            nt[ae + 2] = kn[On * 3 + 2];
            nt[ae + 3] = Qt;
            nt[ae + 4] = Zn[On * 2];
            nt[ae + 5] = Zn[On * 2 + 1];
            nt[ae + 6] = dn ? On : 0;
            nt[ae + 7] = dn ? 1 : 0;
          }
          if (Un) {
            Un.src = geometry;
            Un.part = Qt;
            Un.p = position.version;
            Un.u = ee.version;
            Un.vt = M.uVerts.value.id;
            Un.animation = dn?.record;
          } else {
            N.set(U, {
              src: geometry,
              part: Qt,
              p: position.version,
              u: ee.version,
              vt: M.uVerts.value.id,
              animation: dn?.record,
            });
          }
          if (count > 64)
            for (let On of N.keys()) On > U && On < U + count && N.delete(On);
          else for (let On = 1; On < count; On++) N.delete(U + On);
          if (U < P) {
            P = U;
          }
          if (U + count > q) {
            q = U + count;
          }
        }
        if (geometry.index) {
          let kn = geometry.index.array,
            Zn = geometry.index.count;
          if (!dt) for (let On = 0; On < Zn; On++) array[vt + On] = kn[On] + U;
          vt += Zn;
        } else {
          if (!dt) for (let kn = 0; kn < count; kn++) array[vt + kn] = U + kn;
          vt += count;
        }
        U += count;
      }
      S = U;
      if (!dt) {
        geometry.index.clearUpdateRanges?.();
        geometry.index.addUpdateRange?.(0, vt);
        geometry.index.needsUpdate = true;
        geometry.setDrawRange(0, vt);
      }
      let At = tt[Y],
        item = $t.item;
      $t.mesh.material = _t(Bt, At.material);
      Object.assign(item, {
        id: At.id,
        geometry,
        material: $t.mesh.material,
        materialVariant: 0,
        groupOrder: At.groupOrder,
        renderOrder: At.renderOrder,
        z: At.z,
        group: null,
      });
      return item;
    },
    I = null,
    A = false,
    B = n.onBeforeRender;
  n.onBeforeRender = function (tt, Y, L, ...K) {
    I = L;
    if (!A) {
      A = true;
      setTimeout(j, 0);
    }
    return B.call(this, tt, Y, L, ...K);
  };
  let j = async () => {
      try {
        let constructor = n.constructor,
          L = $(1, 1);
        for (let K of [0, 2])
          for (let kt of [0, 0.015]) {
            let Bt = new constructor(),
              Nt = {
                map: L,
                transparent: true,
                blending: 2,
                depthTest: false,
                depthWrite: false,
                depthFunc: 3,
                side: K,
                alphaTest: kt,
                premultipliedAlpha: false,
                toneMapped: true,
                fog: true,
                colorWrite: true,
                blendSrc: 204,
                blendDst: 205,
                blendEquation: 100,
                alphaHash: false,
              },
              ht = new Mesh(
                st(k.length).mesh.geometry,
                _t("warm|" + K + "|" + kt, Nt),
              );
            ht.frustumCulled = false;
            Bt.add(ht);
            let Kt = await enqueue(() => ({
              pending: i.compileAsync
                ? i.compileAsync(Bt, I)
                : i.compile(Bt, I),
            }));
            if (Kt?.pending) {
              await Kt.pending;
            }
            Bt.remove(ht);
          }
      } catch {}
    },
    F = (tt, Y, L = 0) => {
      let width = tt.image.width,
        Bt = Math.floor(L / 4 / width),
        Nt = Math.min(tt.image.height, Math.ceil(Y / 4 / width)) - Bt,
        ht = i.properties.get(tt);
      if (!(Nt <= 0)) {
        if (!ht.__webglTexture) {
          i.initTexture(tt);
          return;
        }
        i.state.bindTexture(h.TEXTURE_2D, ht.__webglTexture);
        h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL, false);
        h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        h.pixelStorei(h.UNPACK_ALIGNMENT, 1);
        h.pixelStorei(h.UNPACK_ROW_LENGTH, 0);
        h.pixelStorei(h.UNPACK_SKIP_ROWS, 0);
        h.pixelStorei(h.UNPACK_SKIP_PIXELS, 0);
        h.texSubImage2D(
          h.TEXTURE_2D,
          0,
          0,
          Bt,
          width,
          Nt,
          h.RGBA,
          h.FLOAT,
          tt.image.data,
          Bt * width * 4,
        );
      }
    },
    J = true;
  try {
    if (globalThis.localStorage?.getItem("jx2web.nofxsort") === "1") {
      J = false;
    }
  } catch {}
  let _ = (tt) => {
      let material = tt.material;
      return (
        material &&
        !Array.isArray(material) &&
        material.blending === 2 &&
        !material.depthWrite &&
        material.blendEquation === 100 &&
        material.colorWrite !== false &&
        !tt.group
      );
    },
    et = (tt, Y) => tt.fxN - Y.fxN,
    O = [],
    ct = [],
    yt = (tt) => {
      let L = 0;
      for (; L < tt.length;) {
        if (!_(tt[L])) {
          L++;
          continue;
        }
        let K = L + 1;
        for (; K < tt.length && _(tt[K]);) K++;
        if (K - L > 2) {
          for (let kt = L; kt < K; kt++) jt(tt[kt]);
          O.length = 0;
          for (let kt = L; kt < K; kt++) O.push(tt[kt]);
          O.sort(et);
          for (let kt = 0; kt < O.length; kt++) tt[L + kt] = O[kt];
          O.length = 0;
        }
        L = K;
      }
    };
  T.regroup = J;
  let sort = g.sort;
  g.sort = function (tt, Y) {
    sort.call(this, tt, Y);
    let transparent = this.transparent;
    if (!transparent.length || !T.on || !I) return;
    Q++;
    E = 0;
    S = 0;
    if (T.regroup) {
      yt(transparent);
    }
    let kt = null,
      Bt = 0,
      Nt = 0;
    for (; Nt < transparent.length;) {
      let ht = transparent[Nt],
        Kt = jt(ht);
      if (Kt === null) {
        kt?.push(ht);
        Nt++;
        continue;
      }
      let $t = Nt + 1;
      for (; $t < transparent.length && jt(transparent[$t]) === Kt;) $t++;
      if ($t - Nt < T.min && !ht.geometry.userData.fxGpu?.record.ready) {
        kt?.push(ht);
        Nt++;
        continue;
      }
      if (!kt) {
        kt = ct;
        kt.length = 0;
        for (let Ct = 0; Ct < Nt; Ct++) kt.push(transparent[Ct]);
      }
      kt.push(xt(transparent, Nt, $t, Bt++, I, Kt));
      T.items += $t - Nt;
      T.draws++;
      Nt = $t;
    }
    if (kt) {
      transparent.length = 0;
      for (let ht of kt) transparent.push(ht);
      kt.length = 0;
    }
    if (E) {
      F(M.uParts.value, E * v * 4);
      if (q > P) {
        F(M.uVerts.value, q * 8, P * 8);
      }
    }
    P = 1 / 0;
    q = 0;
  };
  return T;
}
function qg(i) {
  if (!i || i.prototype.mapObjects) return false;
  try {
    if (globalThis.localStorage?.getItem("jx2web.noobjfix") === "1")
      return false;
  } catch {}
  let prototype = i.prototype,
    { build } = prototype;
  prototype.mapObjects = true;
  prototype.build = function (o) {
    C5(this);
    let r = build.call(this, o);
    for (let l of this.anims?.get(o) || [])
      if (l.sp?.originAnchor)
        for (let d of l.list) d.k === "o" && ((d.k = "O"), (d.y = d.bottom));
    return r;
  };
  return true;
}
var Sg = 0.866;
function T5(i, n) {
  let e = yg(i, n),
    o = [];
  for (let a of e) {
    let r = a < i.length ? i[a] : n[a - i.length].it;
    if (o.at(-1)?.si === r.si) {
      o.at(-1).list.push(r);
    } else {
      o.push({
        si: r.si,
        list: [r],
      });
    }
  }
  return o;
}
function Pg(i, n) {
  if (!i.data?.oa || !Array.isArray(i.sprites)) return;
  let sprites = i.sprites,
    o = (i.objClones ||= new Map()),
    a = (h) => h.iv > 1 && h.f?.length > 1,
    r = (h, g, u) => {
      let m = h + ":" + g;
      if (!o.has(m)) {
        o.set(m, sprites.push(u(sprites[h])) - 1);
      }
      return o.get(m);
    },
    l = n.r,
    d = l?.o;
  if (l?.f?.length) {
    let h = l.f.slice();
    for (let g = 0; g < h.length; g += 4) {
      let u = sprites[h[g]],
        c = u?.f?.[h[g + 1] % u.f.length];
      if (c) {
        h[g + 2] -= c[4];
        h[g + 3] -= c[5] * 2;
      }
    }
    n.r = {
      ...l,
      f: h,
    };
  }
  if (!d?.length) return;
  let s = (n.r = {
      ...n.r,
      o: d.slice(),
    }),
    p = new Map();
  for (let h = 0; l.oa && h < l.oa.length; h += 4)
    p.set(l.oa[h], l.oa.slice(h + 1, h + 4));
  for (let h = 0; h < s.o.length; h += 6) {
    let g = s.o[h],
      u = sprites[g],
      c = u?.f?.[s.o[h + 1] % u.f.length];
    if (!c) continue;
    let m = p.get(h / 6);
    if (m && u.f.length > 1) {
      let [f, w, x] = m;
      s.o[h] =
        u.iv === x && u.originAnchor
          ? g
          : r(g, "a" + x, (b) => ({
              ...b,
              iv: x,
              originAnchor: true,
            }));
      s.o[h + 2] = f;
      s.o[h + 4] = (s.o[h + 3] / 2 - w) / Sg;
      continue;
    }
    if (a(u)) {
      s.o[h] = r(g, "still", (f) => ({
        ...f,
        iv: 1,
      }));
    }
    s.o[h + 2] -= c[4];
    s.o[h + 4] += c[5] / Sg;
  }
}
function C5(i) {
  if (i.objPrepared || !i.data?.oa || !Array.isArray(i.sprites)) return false;
  i.objPrepared = true;
  i.sprites = i.sprites.slice();
  i.objClones = new Map();
  for (let t of i.regions.values()) Pg(i, t);
  return true;
}
export { T5, Pg, qg, createEffectBatchRenderer };
