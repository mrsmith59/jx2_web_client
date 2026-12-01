import {
  Tl,
  Og,
  ed,
  zg,
  B5,
  L5,
  Xg,
  Kg,
  Gg,
  j5,
  E5,
  H5,
  q5,
  P5,
  R5,
  W5,
  I5,
  _5,
  D5,
  Vg,
  N5,
} from "/src/engine/stage-overlays.js";
function createCharacterBatchRenderer(
  i,
  n,
  { Mesh, BufferGeometry, BufferAttribute, DataTexture, Texture },
) {
  try {
    if (globalThis.localStorage?.getItem("jx2web.nocharbatch") === "1")
      return null;
  } catch {}
  let d = i?.renderLists,
    s = i?.getContext?.();
  if (
    !d?.get ||
    !n ||
    !Mesh ||
    !DataTexture ||
    !Texture ||
    typeof WebGL2RenderingContext === "undefined" ||
    !(s instanceof WebGL2RenderingContext)
  )
    return null;
  let p = d.get(n, 0);
  if (!p || p.__charBatch) return null;
  p.__charBatch = true;
  let h = s.getParameter(s.MAX_ARRAY_TEXTURE_LAYERS) || 256,
    g = {
      on: true,
      parts: 0,
      draws: 0,
      single: 0,
      arrays: 0,
      layers: 0,
      frame: 0,
      registered: 0,
      rebuilt: 0,
      notPlain: 0,
      texWait: 0,
      texNo: 0,
      matDiff: 0,
      noLayer: 0,
      t: {
        gather: 0,
        rows: 0,
        upP: 0,
        upB: 0,
        index: 0,
        mips: 0,
        n: 0,
      },
    },
    u = () => performance.now(),
    onBeforeRender = Object.getPrototypeOf(Mesh.prototype).onBeforeRender,
    onAfterRender = Object.getPrototypeOf(Mesh.prototype).onAfterRender,
    f = null,
    w = null,
    x = null,
    b = {
      cap: 0,
      used: 0,
      attrs: null,
    },
    v = {
      cap: 0,
      used: 0,
      data: null,
      uni: {
        value: null,
      },
      dirty: [],
    },
    y = {
      cap: 0,
      data: null,
      uni: {
        value: null,
      },
      free: [],
      next: 0,
    },
    weakMap = new WeakMap(),
    C = new Set(),
    T = new Map(),
    $ = (Z, nt) => {
      let dataTexture = new DataTexture(
        new Float32Array(Z * nt * 4),
        Z,
        nt,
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
    M = (Z, nt, R) => {
      let width = Z.image.width,
        vt = Math.floor(nt / width),
        At = Math.min(Z.image.height, Math.ceil(R / width)) - vt,
        it = i.properties.get(Z);
      if (!(At <= 0)) {
        if (!it.__webglTexture) {
          i.initTexture(Z);
          return;
        }
        i.state.bindTexture(s.TEXTURE_2D, it.__webglTexture);
        s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, false);
        s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        s.pixelStorei(s.UNPACK_ALIGNMENT, 1);
        s.pixelStorei(s.UNPACK_ROW_LENGTH, 0);
        s.pixelStorei(s.UNPACK_SKIP_ROWS, 0);
        s.pixelStorei(s.UNPACK_SKIP_PIXELS, 0);
        s.texSubImage2D(
          s.TEXTURE_2D,
          0,
          0,
          vt,
          width,
          At,
          s.RGBA,
          s.FLOAT,
          Z.image.data,
          vt * width * 4,
        );
      }
    },
    E = (Z) => {
      let R = {
          position: new Float32Array(Z * 3),
          normal: new Float32Array(Z * 3),
          uv: new Float32Array(Z * 2),
          skinIndex: new Float32Array(Z * 4),
          skinWeight: new Float32Array(Z * 4),
          jxPart: new Float32Array(Z),
        },
        dt = {
          position: 3,
          normal: 3,
          uv: 2,
          skinIndex: 4,
          skinWeight: 4,
          jxPart: 1,
        },
        U = {};
      for (let vt in R)
        ((U[vt] = new BufferAttribute(R[vt], dt[vt])), U[vt].setUsage?.(35044));
      return U;
    },
    S = (Z, nt) => Z + Math.random() * (nt - Z),
    P = {
      sx: S(0.41, 1.87),
      sy: S(0.41, 1.87),
      sz: S(0.41, 1.87),
      ox: S(-13.5, 13.5),
      oy: S(-13.5, 13.5),
      oz: S(-13.5, 13.5),
    },
    q = {
      inv: {
        value: [1 / P.sx, 1 / P.sy, 1 / P.sz],
      },
      off: {
        value: [P.ox, P.oy, P.oz],
      },
    },
    N = () => globalThis.__JX2_WM >>> 0 || 0,
    D = (Z, nt, R, dt) => {
      let attributes = dt.attributes,
        At = nt.nV,
        array = Z.position.array,
        Et = Z.normal.array,
        Ft = Z.uv.array,
        Wt = Z.skinIndex.array,
        Gt = Z.skinWeight.array,
        nn = Z.jxPart.array,
        Yt = attributes.position.array,
        { sx: Qt, sy: zt, sz, ox, oy: Sn, oz } = P,
        Un = N();
      for (let kn = 0; kn < At; kn++) {
        let Zn = kn * 3,
          On = (R + kn) * 3,
          ae = Un && kn < 8 ? (((Un >>> (kn * 3)) & 3) - 1.5) * 1e-4 : 0;
        array[On] = (Yt[Zn] + ox + ae) * Qt;
        array[On + 1] = (Yt[Zn + 1] + Sn) * zt;
        array[On + 2] = (Yt[Zn + 2] + oz) * sz;
      }
      Et.set(attributes.normal.array.subarray(0, At * 3), R * 3);
      Ft.set(attributes.uv.array.subarray(0, At * 2), R * 2);
      if (nt.sk)
        (Wt.set(attributes.skinIndex.array.subarray(0, At * 4), R * 4),
          Gt.set(attributes.skinWeight.array.subarray(0, At * 4), R * 4));
      else {
        Wt.fill(0, R * 4, (R + At) * 4);
        Gt.fill(0, R * 4, (R + At) * 4);
        for (let kn = 0; kn < At; kn++) Gt[(R + kn) * 4] = 1;
      }
      nn.fill(nt.slot, R, R + At);
      for (let kn in Z) {
        let Zn = {
          position: 3,
          normal: 3,
          uv: 2,
          skinIndex: 4,
          skinWeight: 4,
          jxPart: 1,
        }[kn];
        Z[kn].addUpdateRange(R * Zn, At * Zn);
        Z[kn].needsUpdate = true;
      }
    },
    V = (Z) => {
      let R = E(Z),
        dt = 0;
      for (let U of C) {
        U.vBase = dt;
        D(R, U, dt, U.g);
        for (let vt = 0; vt < U.nI; vt++) U.ib[vt] = U.idx[vt] + dt;
        dt += U.nV;
      }
      for (let U in R) R[U].clearUpdateRanges();
      b.attrs = R;
      b.cap = Z;
      b.used = dt;
      g.rebuilt++;
      for (let U of T.values())
        (U.geo.dispose(),
          (U.geo = I()),
          (U.mesh.geometry = U.geo),
          (U.sigN = -1));
      b.rebuiltFrame = ht;
    },
    ft = (Z) => {
      let R = new Float32Array(Z * 16);
      R.set(xt, 0);
      let dt = 1;
      for (let U of C)
        ((U.boneBase = dt),
          (U.ver = -1),
          U.sk || R.set(xt, dt * 16),
          (dt += U.nB));
      v.data = R;
      v.cap = Z;
      v.used = dt;
      v.uni.value = $(Tl, Math.ceil((Z * 4) / Tl));
      v.uni.value.image.data.set(
        R.subarray(0, Math.min(R.length, v.uni.value.image.data.length)),
      );
      v.data = v.uni.value.image.data;
      for (let U of C) U.sk && (U.ver = -1);
      v.dirty.length = 0;
    },
    Q = Tl / 4,
    X = Og(Q),
    lt =
      new URLSearchParams(globalThis.location?.search || "").get("perf") ===
      "1",
    jt = -120,
    _t = (Z, nt) => {
      v.dirty.push(Z, nt);
    },
    st = () => {
      let dirty = v.dirty;
      g.boneRuns = dirty.length / 2;
      g.boneUploads = 0;
      g.boneMatrices = 0;
      if (!dirty.length) return;
      let R = v.uni.value,
        dt = i.properties.get(R);
      if (!dt.__webglTexture) {
        i.initTexture(R);
        g.boneUploads = 1;
        g.boneMatrices = R.image.data.length / 16;
        dirty.length = 0;
        return;
      }
      i.state.bindTexture(s.TEXTURE_2D, dt.__webglTexture);
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, false);
      s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      s.pixelStorei(s.UNPACK_ALIGNMENT, 1);
      s.pixelStorei(s.UNPACK_ROW_LENGTH, 0);
      s.pixelStorei(s.UNPACK_SKIP_ROWS, 0);
      s.pixelStorei(s.UNPACK_SKIP_PIXELS, 0);
      let U = R.image.data,
        vt = lt && g.frame - jt >= 120,
        At = vt ? u() : 0,
        it = 0;
      if (vt)
        for (let Et = 0; Et < dirty.length; Et += 2)
          it +=
            Math.floor((dirty[Et + 1] - 1) / Q) - Math.floor(dirty[Et] / Q) + 1;
      X(dirty, (Et, Ft, Wt, Gt, nn) => {
        s.texSubImage2D(
          s.TEXTURE_2D,
          0,
          Et,
          Ft,
          Wt,
          Gt,
          s.RGBA,
          s.FLOAT,
          U,
          nn,
        );
        g.boneUploads++;
        g.boneMatrices += (Wt * Gt) / 4;
      });
      if (vt) {
        jt = g.frame;
        console.info(
          "JX2_CHAR_UPLOAD " +
            JSON.stringify({
              runs: g.boneRuns,
              beforeCalls: it,
              afterCalls: g.boneUploads,
              matrices: g.boneMatrices,
              cpuMs: +(u() - At).toFixed(3),
            }),
        );
      }
      dirty.length = 0;
    },
    ot = (Z) => {
      let R = $(ed, Z);
      if (y.data) {
        R.image.data.set(
          y.data.subarray(0, Math.min(y.data.length, R.image.data.length)),
        );
      }
      y.uni.value = R;
      y.data = R.image.data;
      y.cap = Z;
    },
    xt = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
    I = () => {
      let bufferGeometry = new BufferGeometry();
      for (let dt in b.attrs) bufferGeometry.setAttribute(dt, b.attrs[dt]);
      let bufferAttribute = new BufferAttribute(new Uint32Array(1536), 1);
      bufferAttribute.setUsage?.(35048);
      bufferGeometry.setIndex(bufferAttribute);
      bufferGeometry.setDrawRange(0, 0);
      return bufferGeometry;
    },
    A = () => {
      let Z = 0;
      for (let nt of C) Z += nt.nV;
      return Z;
    },
    B = () => {
      let Z = 1;
      for (let nt of C) Z += nt.nB;
      return Z;
    },
    j = (Z, nt) => {
      let object = Z.object,
        geometry = Z.geometry,
        attributes = geometry.attributes,
        count = attributes.position.count,
        it = geometry.index.count,
        Et = nt ? nt.bones.length : 1;
      if (
        (nt && (!nt.boneMatrices || nt.boneMatrices.length < Et * 16)) ||
        count > zg / 4 ||
        Et > 1024
      )
        return null;
      if (b.used + count > b.cap) {
        let Qt = A() + count,
          zt = b.cap || 65536;
        for (; zt < Qt * 1.25 && zt < zg;) zt *= 2;
        if (zt < Qt) return null;
        V(zt);
      }
      if (v.used + Et > v.cap) {
        let Qt = B() + Et,
          zt = v.cap || 4096;
        for (; zt < Qt * 1.25 && zt < B5;) zt *= 2;
        if (zt < Qt) return null;
        ft(zt);
      }
      let Ft = y.free.length ? y.free.pop() : y.next++;
      if (Ft >= L5) return (y.next--, null);
      if (Ft >= y.cap) {
        ot(Math.max(256, y.cap * 2));
      }
      let array = geometry.index.array,
        Gt = new Uint32Array(it),
        used = b.used;
      for (let Qt = 0; Qt < it; Qt++) Gt[Qt] = array[Qt] + used;
      let Yt = {
        o: object,
        g: geometry,
        nV: count,
        nI: it,
        idx: array,
        ib: Gt,
        vBase: used,
        boneBase: v.used,
        nB: Et,
        slot: Ft,
        sk: nt,
        ver: -1,
        frame: ht,
        layer: -1,
        arr: null,
        dead: false,
        bm: null,
        bmView: null,
        okMat: null,
        okMatV: -1,
        okTex: null,
      };
      b.used += count;
      v.used += Et;
      D(b.attrs, Yt, used, geometry);
      if (!nt) {
        v.data.set(xt, Yt.boneBase * 16);
        _t(Yt.boneBase, Yt.boneBase + 1);
      }
      weakMap.set(object, Yt);
      C.add(Yt);
      g.registered++;
      geometry.addEventListener("dispose", () => F(Yt));
      return Yt;
    },
    F = (Z) => {
      if (!Z.dead) {
        Z.dead = true;
        C.delete(Z);
        if (weakMap.get(Z.o) === Z) {
          weakMap.delete(Z.o);
        }
        y.free.push(Z.slot);
        for (let R of T.values()) R.sig?.includes(Z) && (R.sigN = -1);
      }
    },
    J = (Z, nt) =>
      Z.alphaTest === nt.alphaTest &&
      Z.side === nt.side &&
      Z.depthTest === nt.depthTest &&
      Z.depthWrite === nt.depthWrite &&
      Z.depthFunc === nt.depthFunc &&
      Z.colorWrite === nt.colorWrite &&
      Z.blending === nt.blending &&
      Z.dithering === nt.dithering &&
      Z.toneMapped === nt.toneMapped &&
      Z.fog === nt.fog &&
      Z.premultipliedAlpha === nt.premultipliedAlpha &&
      Z.alphaToCoverage === nt.alphaToCoverage &&
      Z.polygonOffset === nt.polygonOffset &&
      Z.precision === nt.precision &&
      Z.visible &&
      !Z.vertexColors &&
      !Z.wireframe &&
      !Z.flatShading,
    _ = (Z) => {
      let object = Z.object,
        material = Z.material,
        geometry = Z.geometry;
      if (
        Z.group ||
        !object?.isMesh ||
        object.isInstancedMesh ||
        object.isBatchedMesh ||
        !material?.isMeshLambertMaterial ||
        material.type !== "MeshLambertMaterial" ||
        Array.isArray(material) ||
        material.transparent ||
        material.opacity !== 1 ||
        !material.map ||
        material.emissiveMap !== material.map ||
        material.lightMap ||
        material.aoMap ||
        material.alphaMap ||
        material.specularMap ||
        material.bumpMap ||
        material.normalMap ||
        material.displacementMap ||
        material.envMap ||
        material.alphaHash
      )
        return false;
      if (f === null) {
        let it = Object.getPrototypeOf(material);
        f = it.onBeforeCompile;
        w = it.onBeforeRender;
        x = it.customProgramCacheKey;
      }
      if (
        material.onBeforeCompile !== f ||
        material.onBeforeRender !== w ||
        material.customProgramCacheKey !== x ||
        material.clippingPlanes ||
        object.onBeforeRender !== onBeforeRender ||
        object.onAfterRender !== onAfterRender ||
        object.morphTargetInfluences ||
        object.userData?.ghost ||
        (object.isSkinnedMesh &&
          (object.bindMode !== "detached" ||
            !object.skeleton?.boneMatrices ||
            !et(object.bindMatrix)))
      )
        return false;
      let vt = geometry?.attributes;
      if (
        !vt?.position ||
        !vt.normal ||
        !vt.uv ||
        !geometry.index ||
        vt.position.itemSize !== 3 ||
        vt.normal.itemSize !== 3 ||
        vt.uv.itemSize !== 2 ||
        geometry.morphAttributes?.position ||
        (object.isSkinnedMesh &&
          (!vt.skinIndex ||
            !vt.skinWeight ||
            vt.skinIndex.itemSize !== 4 ||
            vt.skinWeight.itemSize !== 4))
      )
        return false;
      for (let it of ["position", "normal", "uv", "skinIndex", "skinWeight"])
        if (
          vt[it] &&
          (vt[it].isInterleavedBufferAttribute || vt[it].normalized)
        )
          return false;
      let drawRange = geometry.drawRange;
      return !(
        drawRange.start !== 0 ||
        (drawRange.count !== 1 / 0 && drawRange.count < geometry.index.count)
      );
    },
    et = (Z) => {
      let R = Z?.elements;
      if (!R) return false;
      for (let dt = 0; dt < 16; dt++)
        if (R[dt] !== (dt % 5 === 0 ? 1 : 0)) return false;
      return true;
    },
    O = (Z) => {
      let object = Z.object,
        dt = weakMap.get(object);
      if (dt)
        if (dt.dead || dt.g !== Z.geometry) (F(dt), (dt = null));
        else return dt;
      if (
        object.jxPlainM === Z.material &&
        object.jxPlainG === Z.geometry &&
        object.jxPlainV === Z.material.version &&
        object.jxPlain === false
      )
        return null;
      let U = _(Z);
      object.jxPlainM = Z.material;
      object.jxPlainG = Z.geometry;
      object.jxPlainV = Z.material.version;
      object.jxPlain = U;
      return U ? j(Z, object.isSkinnedMesh ? object.skeleton : null) : null;
    },
    ct = (Z) => {
      if (Z.jxArrOk !== void 0 && Z.jxArrV === Z.version) return Z.jxArrOk;
      let image = Z.image,
        dt = image?.width,
        U = image?.height,
        vt = typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap,
        At =
          typeof HTMLImageElement !== "undefined" &&
          image instanceof HTMLImageElement &&
          image.complete &&
          image.naturalWidth > 0,
        it = !!(
          (vt || At) &&
          Xg(dt) &&
          Xg(U) &&
          dt <= 1024 &&
          U <= 1024 &&
          !Z.flipY &&
          !Z.premultiplyAlpha &&
          Z.colorSpace === "srgb" &&
          Z.format === 1023 &&
          Z.type === 1009 &&
          Z.generateMipmaps !== false &&
          !Z.isCompressedTexture &&
          !Z.isDataTexture &&
          !Z.isVideoTexture &&
          !Z.isRenderTargetTexture &&
          Z.matrixAutoUpdate &&
          Z.offset.x === 0 &&
          Z.offset.y === 0 &&
          Z.repeat.x === 1 &&
          Z.repeat.y === 1 &&
          Z.rotation === 0 &&
          Z.center.x === 0 &&
          Z.center.y === 0
        );
      return !vt && !At
        ? false
        : ((Z.jxArrOk = it), (Z.jxArrV = Z.version), it);
    },
    yt = (Z, nt, R) => {
      let U = s.createTexture();
      i.state.bindTexture(s.TEXTURE_2D_ARRAY, U);
      s.texStorage3D(
        s.TEXTURE_2D_ARRAY,
        Math.floor(Math.log2(Math.max(Z, nt))) + 1,
        s.SRGB8_ALPHA8,
        Z,
        nt,
        R,
      );
      return U;
    },
    at = (Z, nt) => {
      s.texParameteri(
        s.TEXTURE_2D_ARRAY,
        s.TEXTURE_WRAP_S,
        s[Kg[nt.wrapS] || "CLAMP_TO_EDGE"],
      );
      s.texParameteri(
        s.TEXTURE_2D_ARRAY,
        s.TEXTURE_WRAP_T,
        s[Kg[nt.wrapT] || "CLAMP_TO_EDGE"],
      );
      s.texParameteri(s.TEXTURE_2D_ARRAY, s.TEXTURE_WRAP_R, s.CLAMP_TO_EDGE);
      s.texParameteri(
        s.TEXTURE_2D_ARRAY,
        s.TEXTURE_MAG_FILTER,
        s[Gg[nt.magFilter] || "LINEAR"],
      );
      s.texParameteri(
        s.TEXTURE_2D_ARRAY,
        s.TEXTURE_MIN_FILTER,
        s[Gg[nt.minFilter] || "LINEAR_MIPMAP_LINEAR"],
      );
      let dt =
        nt.anisotropy > 1 && s.getExtension("EXT_texture_filter_anisotropic");
      if (dt) {
        s.texParameterf(
          s.TEXTURE_2D_ARRAY,
          dt.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(
            nt.anisotropy,
            s.getParameter(dt.MAX_TEXTURE_MAX_ANISOTROPY_EXT),
          ),
        );
      }
    },
    tt = (Z, nt, R) => {
      let image = R.image;
      i.state.bindTexture(s.TEXTURE_2D_ARRAY, Z.glTex);
      s.pixelStorei(s.UNPACK_ALIGNMENT, R.unpackAlignment);
      if (!(
        typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap
      )) {
        s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, false);
        s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, s.NONE);
      }
      s.texSubImage3D(
        s.TEXTURE_2D_ARRAY,
        0,
        0,
        0,
        nt,
        Z.w,
        Z.h,
        1,
        s.RGBA,
        s.UNSIGNED_BYTE,
        image,
      );
      Z.mips = true;
    },
    Y = (Z, nt, R) => {
      let constructor = Z.constructor,
        vt = new constructor({
          map: nt,
          emissiveMap: nt,
          color: Z.color.getHex(),
          emissive: Z.emissive.getHex(),
          emissiveIntensity: Z.emissiveIntensity,
          side: Z.side,
          alphaTest: Z.alphaTest,
          transparent: false,
        });
      for (let At of [
        "depthTest",
        "depthWrite",
        "depthFunc",
        "colorWrite",
        "blending",
        "dithering",
        "toneMapped",
        "fog",
        "premultipliedAlpha",
        "alphaToCoverage",
        "polygonOffset",
        "polygonOffsetFactor",
        "polygonOffsetUnits",
        "precision",
      ])
        vt[At] = Z[At];
      vt.customProgramCacheKey = () => "jx2-char-batch";
      vt.onBeforeCompile = (At) => {
        Object.assign(At.uniforms, {
          uJxParts: y.uni,
          uJxBones: v.uni,
          uJxMap: {
            value: R,
          },
          uJxVInv: q.inv,
          uJxVOff: q.off,
        });
        At.vertexShader =
          j5 +
          At.vertexShader
            .replace("#include <beginnormal_vertex>", E5)
            .replace("#include <defaultnormal_vertex>", H5)
            .replace("#include <begin_vertex>", q5)
            .replace("#include <project_vertex>", P5);
        At.fragmentShader =
          R5 +
          At.fragmentShader
            .replace("#include <map_fragment>", W5)
            .replace("#include <emissivemap_fragment>", I5)
            .replace(_5, "vec4 diffuseColor = vec4( vJxDiffuse, opacity );")
            .replace(D5, "vec3 totalEmissiveRadiance = vJxEmissive;");
      };
      return vt;
    },
    L = (Z, nt, R, dt) => {
      let vt = Math.min(8, Vg(Z * nt), h),
        At = yt(Z, nt, vt);
      at(null, R);
      let texture = new Texture();
      texture.isDataArrayTexture = true;
      texture.image = {
        data: null,
        width: Z,
        height: nt,
        depth: vt,
      };
      texture.name = "jx2-chars-" + Z + "x" + nt;
      i.properties.get(texture).__webglTexture = At;
      let Et = {
        w: Z,
        h: nt,
        cap: vt,
        max: Math.min(Vg(Z * nt), h),
        glTex: At,
        tex: texture,
        layers: [],
        byTex: new Map(),
        mips: false,
        sample: R,
        wrapS: R.wrapS,
        wrapT: R.wrapT,
        minFilter: R.minFilter,
        magFilter: R.magFilter,
        aniso: R.anisotropy || 1,
      };
      Et.mat = Y(dt, R, texture);
      Et.geo = I();
      Et.mesh = new Mesh(Et.geo, Et.mat);
      Et.mesh.frustumCulled = false;
      Et.mesh.matrixAutoUpdate = false;
      Et.mesh.layers.mask = 4294967295;
      Et.mesh.name = texture.name;
      Et.mesh.jxArr = Et;
      n.add(Et.mesh);
      Et.sig = [];
      Et.sigN = -1;
      Et.members = [];
      Et.ownItem = null;
      T.set(Z + "x" + nt, Et);
      g.arrays = T.size;
      return Et;
    },
    K = () => {
      let nt = 0;
      for (let R of T.values()) nt += R.w * R.h * 4 * R.cap;
      return nt;
    },
    kt = (Z) => {
      let R = Math.min(Z.cap * 2, Z.max);
      if (R <= Z.cap || K() + Z.w * Z.h * 4 * (R - Z.cap) > N5) return false;
      let dt = yt(Z.w, Z.h, R);
      at(Z, Z.sample);
      let glTex = Z.glTex;
      Z.glTex = dt;
      Z.cap = R;
      Z.tex.image.depth = R;
      i.properties.get(Z.tex).__webglTexture = dt;
      for (let vt = 0; vt < Z.layers.length; vt++) {
        let At = Z.layers[vt];
        if (At)
          try {
            tt(Z, At.i, At.tex);
          } catch {
            Z.byTex.delete(At.tex);
            Z.layers[vt] = null;
          }
      }
      s.deleteTexture(glTex);
      return true;
    },
    Bt = (Z, nt, R) => {
      let U = Z.byTex.get(nt);
      if (U) return ((U.frame = R), U.i);
      if (
        nt.wrapS !== Z.wrapS ||
        nt.wrapT !== Z.wrapT ||
        nt.minFilter !== Z.minFilter ||
        nt.magFilter !== Z.magFilter ||
        (nt.anisotropy || 1) !== Z.aniso
      )
        return -1;
      let vt = -1;
      if (Z.layers.length < Z.cap) vt = Z.layers.length;
      else {
        let At = null;
        for (let it of Z.layers)
          it && it.frame !== R && (!At || it.frame < At.frame) && (At = it);
        if (At && R - At.frame > 120) {
          Z.byTex.delete(At.tex);
          vt = At.i;
          Z.layers[vt] = null;
        } else {
          if (kt(Z)) {
            vt = Z.layers.length;
          } else {
            if (At) {
              Z.byTex.delete(At.tex);
              vt = At.i;
              Z.layers[vt] = null;
            }
          }
        }
      }
      if (vt < 0) return (g.noLayer++, -1);
      U = {
        tex: nt,
        frame: R,
        i: vt,
      };
      Z.layers[vt] = U;
      Z.byTex.set(nt, U);
      try {
        tt(Z, vt, nt);
      } catch {
        Z.layers[vt] = null;
        Z.byTex.delete(nt);
        return -1;
      }
      g.layers++;
      return vt;
    },
    Nt = null,
    ht = 0,
    Kt = n.onBeforeRender;
  n.onBeforeRender = function (Z, nt, R, ...dt) {
    Nt = R;
    return Kt.call(this, Z, nt, R, ...dt);
  };
  let $t = new Float64Array(16),
    Ct = (Z, nt, R) => {
      let elements = Nt.matrixWorldInverse.elements,
        vt = y.data,
        At = Z.slot * ed * 4;
      for (let ae = 0; ae < 4; ae++)
        for (let _e = 0; _e < 4; _e++)
          $t[ae * 4 + _e] =
            elements[_e] * nt[ae * 4] +
            elements[4 + _e] * nt[ae * 4 + 1] +
            elements[8 + _e] * nt[ae * 4 + 2] +
            elements[12 + _e] * nt[ae * 4 + 3];
      for (let ae = 0; ae < 16; ae++) vt[At + ae] = $t[ae];
      let it = $t[0],
        Et = $t[1],
        Ft = $t[2],
        Wt = $t[4],
        Gt = $t[5],
        nn = $t[6],
        Yt = $t[8],
        Qt = $t[9],
        zt = $t[10],
        rn = zt * Gt - nn * Qt,
        dn = nn * Yt - zt * Wt,
        Sn = Qt * Wt - Gt * Yt,
        ee = it * rn + Et * dn + Ft * Sn;
      if (ee === 0)
        ((vt[At + 16] = 1),
          (vt[At + 17] = 0),
          (vt[At + 18] = 0),
          (vt[At + 20] = 0),
          (vt[At + 21] = 1),
          (vt[At + 22] = 0),
          (vt[At + 24] = 0),
          (vt[At + 25] = 0),
          (vt[At + 26] = 1));
      else {
        let ae = 1 / ee,
          _e = rn * ae,
          bt = (Ft * Qt - zt * Et) * ae,
          Lt = (nn * Et - Ft * Gt) * ae,
          sn = dn * ae,
          An = (zt * it - Ft * Yt) * ae,
          ce = (Ft * Wt - nn * it) * ae,
          le = Sn * ae,
          St = (Et * Yt - Qt * it) * ae,
          gt = (Gt * it - Et * Wt) * ae;
        vt[At + 16] = _e;
        vt[At + 17] = sn;
        vt[At + 18] = le;
        vt[At + 20] = bt;
        vt[At + 21] = An;
        vt[At + 22] = St;
        vt[At + 24] = Lt;
        vt[At + 25] = ce;
        vt[At + 26] = gt;
      }
      vt[At + 28] = Z.boneBase;
      vt[At + 29] = R;
      vt[At + 30] = Z.sk ? 0 : 1;
      let material = Z.o.material,
        color = material.color,
        emissive = material.emissive,
        emissiveIntensity = material.emissiveIntensity;
      vt[At + 32] = color.r;
      vt[At + 33] = color.g;
      vt[At + 34] = color.b;
      vt[At + 35] = 1;
      vt[At + 36] = emissive.r * emissiveIntensity;
      vt[At + 37] = emissive.g * emissiveIntensity;
      vt[At + 38] = emissive.b * emissiveIntensity;
      vt[At + 39] = 1;
    },
    sort = p.sort;
  p.sort = function (Z, nt) {
    sort.call(this, Z, nt);
    let opaque = this.opaque;
    if (opaque.length < 2 || !g.on || !Nt) return;
    ht++;
    g.frame = ht;
    let U = g.t,
      vt = u();
    if (ht % 600 === 0) for (let Qt of [...C]) ht - Qt.frame > 3600 && F(Qt);
    if (ht % 60 === 0)
      for (let Qt of [...C]) {
        let zt = Qt.o;
        for (; zt.parent;) zt = zt.parent;
        if (zt !== n) {
          F(Qt);
        }
      }
    let At = 0;
    for (let Qt of T.values()) ((Qt.members.length = 0), (Qt.ownItem = null));
    for (let Qt = 0; Qt < opaque.length; Qt++) {
      let zt = opaque[Qt],
        jxArr = zt.object.jxArr;
      zt.jxRec = null;
      if (jxArr && zt.geometry === jxArr.geo) {
        jxArr.ownItem = zt;
      }
    }
    for (let Qt = 0; Qt < opaque.length; Qt++) {
      let zt = opaque[Qt];
      if (zt.object.jxArr) continue;
      let rn = O(zt);
      if (!rn) {
        g.notPlain++;
        continue;
      }
      if (
        b.rebuiltFrame === ht ||
        (g.only && (g.only === "skinned") != !!rn.sk)
      )
        continue;
      let material = zt.material,
        Sn = material.map,
        ee;
      if (
        rn.okMat === material &&
        rn.okMatV === material.version &&
        rn.okTex === Sn
      )
        ee = rn.arr;
      else {
        if (!ct(Sn)) {
          if (Sn.jxArrOk === false) {
            g.texNo++;
          } else {
            g.texWait++;
          }
          continue;
        }
        let width = Sn.image.width,
          height = Sn.image.height,
          On = width + "x" + height;
        ee = T.get(On) || L(width, height, Sn, material);
        if (!J(material, ee.mat)) {
          g.matDiff++;
          continue;
        }
        rn.okMat = material;
        rn.okMatV = material.version;
        rn.okTex = Sn;
        rn.arr = ee;
      }
      if (!ee.ownItem) continue;
      let Un = Bt(ee, Sn, ht);
      if (!(Un < 0)) {
        rn.layer = Un;
        rn.frame = ht;
        zt.jxRec = rn;
        ee.members.push(rn);
        At++;
      }
    }
    if (b.rebuiltFrame === ht && At) {
      for (let Qt of T.values()) Qt.members.length = 0;
      for (let Qt = 0; Qt < opaque.length; Qt++) opaque[Qt].jxRec = null;
      At = 0;
    }
    g.single = opaque.length - At;
    let it = u();
    U.gather += it - vt;
    if (!At) {
      let Qt = 0;
      for (let zt = 0; zt < opaque.length; zt++)
        opaque[zt].object.jxArr || (opaque[Qt++] = opaque[zt]);
      opaque.length = Qt;
      return;
    }
    let Et = 1 / 0,
      Ft = 0;
    for (let Qt of T.values())
      for (let zt of Qt.members) {
        Ct(zt, zt.o.matrixWorld.elements, zt.layer);
        if (zt.slot < Et) {
          Et = zt.slot;
        }
        if (zt.slot + 1 > Ft) {
          Ft = zt.slot + 1;
        }
        let rn = zt.sk;
        if (rn && zt.ver !== (rn.jxVer | 0)) {
          zt.ver = rn.jxVer | 0;
          g.posed = (g.posed || 0) + 1;
          if (zt.bm !== rn.boneMatrices) {
            zt.bm = rn.boneMatrices;
            zt.bmView =
              zt.bm.length === zt.nB * 16
                ? zt.bm
                : zt.bm.subarray(0, zt.nB * 16);
          }
          v.data.set(zt.bmView, zt.boneBase * 16);
          _t(zt.boneBase, zt.boneBase + zt.nB);
        }
      }
    let Wt = u();
    U.rows += Wt - it;
    M(y.uni.value, Et * ed, Ft * ed);
    let Gt = u();
    U.upP += Gt - Wt;
    st();
    let nn = u();
    U.upB += nn - Gt;
    let Yt = 0;
    for (let Qt = 0; Qt < opaque.length; Qt++) {
      let zt = opaque[Qt],
        jxArr = zt.object.jxArr,
        dn = jxArr ? jxArr.members.length && zt === jxArr.ownItem : !zt.jxRec;
      zt.jxRec = null;
      if (dn) {
        opaque[Yt++] = zt;
      }
    }
    opaque.length = Yt;
    for (let Qt of T.values()) {
      let members = Qt.members;
      if (!members.length) {
        if (Qt.sig.length) {
          Qt.sig.length = 0;
          Qt.sigN = -1;
        }
        continue;
      }
      let rn = Qt.sigN === members.length;
      if (rn) {
        for (let dn = 0; dn < members.length; dn++)
          if (Qt.sig[dn] !== members[dn]) {
            rn = false;
            break;
          }
      }
      if (!rn) {
        let dn = 0;
        for (let kn of members) dn += kn.nI;
        let Sn = Qt.geo;
        if (dn > Sn.index.count) {
          let bufferAttribute = new BufferAttribute(
            new Uint32Array(Math.max(dn, Sn.index.count * 2)),
            1,
          );
          bufferAttribute.setUsage?.(35048);
          Sn.setIndex(bufferAttribute);
        }
        let array = Sn.index.array,
          Un = 0;
        for (let kn of members) (array.set(kn.ib, Un), (Un += kn.nI));
        Sn.index.clearUpdateRanges();
        Sn.index.addUpdateRange(0, Un);
        Sn.index.needsUpdate = true;
        Sn.setDrawRange(0, Un);
        Qt.sigN = members.length;
        Qt.sig.length = members.length;
        for (let kn = 0; kn < members.length; kn++) Qt.sig[kn] = members[kn];
        g.reindex = (g.reindex || 0) + 1;
      }
      if (Qt.mips) {
        let dn = u();
        i.state.bindTexture(s.TEXTURE_2D_ARRAY, Qt.glTex);
        s.generateMipmap(s.TEXTURE_2D_ARRAY);
        Qt.mips = false;
        U.mips += u() - dn;
      }
      g.draws++;
    }
    g.parts += At;
    U.index += u() - nn;
    U.n++;
  };
  g.arraysOf = () =>
    [...T.values()].map((Z) => ({
      size: Z.w + "x" + Z.h,
      cap: Z.cap,
      layers: Z.layers.filter(Boolean).length,
      members: Z.members.length,
    }));
  g.debug = {
    P: y,
    B: v,
    V: b,
    recs: weakMap,
    arrays: T,
    sameAs: J,
  };
  return g;
}
var F5 = Math.cos((70 * Math.PI) / 180);
var O5 = Math.cos((60 * Math.PI) / 180);
var Pp = 0.75;
var Ug = 0.15;
var z5 = 0.35;
function Rp(i = globalThis.localStorage) {
  let t = null,
    e = null;
  try {
    t = i?.getItem("jx2web.charsoft");
    e = i?.getItem("jx2-client-gfx");
  } catch {}
  if (t === "0")
    return {
      normals: false,
      light: false,
      split: false,
    };
  if (t === "1" || t === "2")
    return {
      normals: true,
      light: true,
      split: t === "2",
    };
  let o = !!globalThis.matchMedia?.("(pointer:coarse)").matches,
    a = globalThis.navigator?.deviceMemory,
    r = globalThis.navigator?.hardwareConcurrency,
    l = !!((a && a <= 2) || (r && r <= 2));
  return {
    normals: true,
    light: true,
    split: !o && !l && (e === "high" || e === null),
  };
}
function Jg(i) {
  let t = "lights_lambert_pars_fragment",
    e = i?.[t],
    o =
      "float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",
    a =
      "reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";
  return typeof e !== "string" ||
    e.includes("jxRim") ||
    e.split(o).length !== 2 ||
    e.split(a).length !== 2
    ? false
    : ((i[t] = e
        .replace(
          o,
          "float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + " +
            Ug.toFixed(2) +
            " ) / " +
            (1 + Ug).toFixed(2) +
            " );",
        )
        .replace(
          a,
          "float jxRim = pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 3.0 );\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor ) * ( 1.0 + " +
            z5.toFixed(2) +
            " * jxRim );",
        )),
      true);
}
var Qg = new Map();
var id = null;
function Zg(i, n) {
  id ??= Rp();
  if (!id.normals && !id.split) return n;
  let e = Qg.get(i);
  if (e === void 0) {
    try {
      e = prepareCharacterMesh(n, id);
    } catch {
      e = null;
    }
    Qg.set(i, e);
  }
  return e
    ? ((n.meta.nV = e.nV),
      (n.meta.nF = e.nF),
      {
        ...n,
        pos: e.pos,
        nrm: e.nrm,
        uv: e.uv,
        si: e.si,
        sw: e.sw,
        idx: e.idx,
      })
    : n;
}
function prepareCharacterMesh(i, { normals = true, split = true } = {}) {
  let o = i.pos,
    a = i.nrm,
    r = i.uv,
    l = i.si,
    d = i.sw,
    s = i.idx,
    p = o?.length / 3,
    h = s?.length / 3;
  if (
    !p ||
    !h ||
    !Number.isInteger(h) ||
    a?.length !== o.length ||
    r?.length !== p * 2 ||
    l?.length !== p * 4 ||
    d?.length !== p * 4
  )
    return null;
  let g = 1 / 0,
    u = -1 / 0;
  for (let B = 0; B < o.length; B++)
    (o[B] < g && (g = o[B]), o[B] > u && (u = o[B]));
  let c = Math.max(u - g, 1e-6) * 1e-5,
    m = new Map(),
    int32Array = new Int32Array(p);
  for (let B = 0; B < p; B++) {
    let j =
        Math.round(o[3 * B] / c) +
        "," +
        Math.round(o[3 * B + 1] / c) +
        "," +
        Math.round(o[3 * B + 2] / c),
      F = m.get(j);
    if (F === void 0) {
      F = m.size;
      m.set(j, F);
    }
    int32Array[B] = F;
  }
  let size = m.size,
    x = new Float64Array(h * 3),
    b = new Float64Array(h * 3),
    v = 0;
  for (let B = 0; B < h; B++) {
    let j = s[3 * B] * 3,
      F = s[3 * B + 1] * 3,
      J = s[3 * B + 2] * 3,
      _ = o[F] - o[j],
      et = o[F + 1] - o[j + 1],
      O = o[F + 2] - o[j + 2],
      ct = o[J] - o[j],
      yt = o[J + 1] - o[j + 1],
      at = o[J + 2] - o[j + 2],
      tt = et * at - O * yt,
      Y = O * ct - _ * at,
      L = _ * yt - et * ct;
    x[3 * B] = tt;
    x[3 * B + 1] = Y;
    x[3 * B + 2] = L;
    v +=
      tt * (a[j] + a[F] + a[J]) +
      Y * (a[j + 1] + a[F + 1] + a[J + 1]) +
      L * (a[j + 2] + a[F + 2] + a[J + 2]);
  }
  let y = v < 0 ? -1 : 1;
  for (let B = 0; B < h; B++) {
    let j = (x[3 * B] *= y),
      F = (x[3 * B + 1] *= y),
      J = (x[3 * B + 2] *= y),
      _ = Math.hypot(j, F, J) || 1;
    b[3 * B] = j / _;
    b[3 * B + 1] = F / _;
    b[3 * B + 2] = J / _;
  }
  let k = new Int32Array(size + 1),
    C = new Float64Array(p * 3),
    T = new Float64Array(size * 3);
  for (let B = 0; B < s.length; B++) k[int32Array[s[B]] + 1]++;
  for (let B = 0; B < size; B++) k[B + 1] += k[B];
  let $ = k.slice(0, size),
    M = new Int32Array(s.length);
  for (let B = 0; B < s.length; B++) {
    let j = s[B],
      F = int32Array[j],
      J = (B / 3) | 0;
    M[$[F]++] = J;
    for (let _ = 0; _ < 3; _++)
      ((C[3 * j + _] += x[3 * J + _]), (T[3 * F + _] += x[3 * J + _]));
  }
  let E = new Float32Array(p * 3);
  for (let B = 0; B < p; B++) {
    let j = Math.hypot(a[3 * B], a[3 * B + 1], a[3 * B + 2]) || 1,
      F = a[3 * B] / j,
      J = a[3 * B + 1] / j,
      _ = a[3 * B + 2] / j;
    if (normals) {
      let et = Math.hypot(C[3 * B], C[3 * B + 1], C[3 * B + 2]);
      if (et > 0) {
        let O = C[3 * B] / et,
          ct = C[3 * B + 1] / et,
          yt = C[3 * B + 2] / et,
          at = int32Array[B],
          tt = 0,
          Y = 0,
          L = 0;
        for (let kt = k[at]; kt < k[at + 1]; kt++) {
          let Bt = M[kt];
          if (b[3 * Bt] * O + b[3 * Bt + 1] * ct + b[3 * Bt + 2] * yt >= F5) {
            tt += x[3 * Bt];
            Y += x[3 * Bt + 1];
            L += x[3 * Bt + 2];
          }
        }
        let K = Math.hypot(tt, Y, L);
        if (K > 0) {
          F = tt / K;
          J = Y / K;
          _ = L / K;
        }
      }
    }
    E[3 * B] = F;
    E[3 * B + 1] = J;
    E[3 * B + 2] = _;
  }
  if (!split)
    return {
      nV: p,
      nF: h,
      pos: o,
      nrm: E,
      uv: r,
      si: l,
      sw: d,
      idx: s,
    };
  let S = new Map(),
    P = (B, j) => (B < j ? B * size + j : j * size + B);
  for (let B = 0; B < h; B++)
    for (let j = 0; j < 3; j++) {
      let F = P(int32Array[s[3 * B + j]], int32Array[s[3 * B + ((j + 1) % 3)]]),
        J = S.get(F);
      if (J) {
        J.n++;
        J.f2 = B;
      } else {
        S.set(F, {
          n: 1,
          f1: B,
          f2: -1,
        });
      }
    }
  let q = new Float64Array(size * 3),
    N = new Float64Array(size);
  for (let B = 0; B < h; B++) {
    let j = Math.hypot(x[3 * B], x[3 * B + 1], x[3 * B + 2]);
    for (let F = 0; F < 3; F++) N[int32Array[s[3 * B + F]]] += j;
  }
  for (let B = 0; B < size; B++) {
    let j = Math.hypot(T[3 * B], T[3 * B + 1], T[3 * B + 2]);
    if (j > 0.2 * N[B])
      for (let F = 0; F < 3; F++) q[3 * B + F] = T[3 * B + F] / j;
  }
  let D = p + 3 * h,
    V = new Float32Array(D * 3),
    ft = new Float32Array(D * 3),
    Q = new Float32Array(D * 2),
    X = new l.constructor(D * 4),
    lt = new Float32Array(D * 4);
  V.set(o);
  ft.set(E);
  Q.set(r);
  X.set(l);
  lt.set(d);
  let jt = p,
    _t = new Map(),
    st = new Float64Array(8),
    ot = new Float64Array(8),
    xt = (B, j) => {
      let J = B < j ? B * p + j : j * p + B,
        _ = _t.get(J);
      if (_ !== void 0) return _;
      _ = jt++;
      _t.set(J, _);
      let et = int32Array[B],
        O = int32Array[j],
        ct = S.get(P(et, O)),
        yt = (o[3 * B] + o[3 * j]) / 2,
        at = (o[3 * B + 1] + o[3 * j + 1]) / 2,
        tt = (o[3 * B + 2] + o[3 * j + 2]) / 2,
        Y =
          !ct ||
          ct.n !== 2 ||
          b[3 * ct.f1] * b[3 * ct.f2] +
            b[3 * ct.f1 + 1] * b[3 * ct.f2 + 1] +
            b[3 * ct.f1 + 2] * b[3 * ct.f2 + 2] <
            O5,
        L = 3 * et,
        K = 3 * O;
      if (
        !Y &&
        (q[L] || q[L + 1] || q[L + 2]) &&
        (q[K] || q[K + 1] || q[K + 2])
      ) {
        let Ct =
            (yt - o[3 * B]) * q[L] +
            (at - o[3 * B + 1]) * q[L + 1] +
            (tt - o[3 * B + 2]) * q[L + 2],
          Ot =
            (yt - o[3 * j]) * q[K] +
            (at - o[3 * j + 1]) * q[K + 1] +
            (tt - o[3 * j + 2]) * q[K + 2];
        yt -= (Pp * (Ct * q[L] + Ot * q[K])) / 2;
        at -= (Pp * (Ct * q[L + 1] + Ot * q[K + 1])) / 2;
        tt -= (Pp * (Ct * q[L + 2] + Ot * q[K + 2])) / 2;
      }
      V[3 * _] = yt;
      V[3 * _ + 1] = at;
      V[3 * _ + 2] = tt;
      let kt = E[3 * B] + E[3 * j],
        Bt = E[3 * B + 1] + E[3 * j + 1],
        Nt = E[3 * B + 2] + E[3 * j + 2],
        ht = Math.hypot(kt, Bt, Nt);
      if (ht < 1e-6) {
        kt = E[3 * B];
        Bt = E[3 * B + 1];
        Nt = E[3 * B + 2];
        ht = 1;
      }
      ft[3 * _] = kt / ht;
      ft[3 * _ + 1] = Bt / ht;
      ft[3 * _ + 2] = Nt / ht;
      Q[2 * _] = (r[2 * B] + r[2 * j]) / 2;
      Q[2 * _ + 1] = (r[2 * B + 1] + r[2 * j + 1]) / 2;
      let Kt = 0;
      for (let [Ct, Ot] of [
        [B, 0.5],
        [j, 0.5],
      ])
        for (let Z = 0; Z < 4; Z++) {
          let nt = d[4 * Ct + Z] * Ot;
          if (!(nt > 0)) continue;
          let R = l[4 * Ct + Z],
            dt = 0;
          for (; dt < Kt && st[dt] !== R;) dt++;
          if (dt === Kt) {
            st[Kt] = R;
            ot[Kt++] = nt;
          } else {
            ot[dt] += nt;
          }
        }
      for (let Ct = 0; Ct < 4; Ct++) {
        let Ot = -1;
        for (let Z = 0; Z < Kt; Z++)
          ot[Z] > 0 && (Ot < 0 || ot[Z] > ot[Ot]) && (Ot = Z);
        if (Ot < 0) {
          X[4 * _ + Ct] = 0;
          lt[4 * _ + Ct] = 0;
          continue;
        }
        X[4 * _ + Ct] = st[Ot];
        lt[4 * _ + Ct] = ot[Ot];
        ot[Ot] = -1;
      }
      let $t = lt[4 * _] + lt[4 * _ + 1] + lt[4 * _ + 2] + lt[4 * _ + 3];
      if ($t > 0) for (let Ct = 0; Ct < 4; Ct++) lt[4 * _ + Ct] /= $t;
      return _;
    },
    I = [];
  for (let B = 0; B < h; B++) {
    let j = s[3 * B],
      F = s[3 * B + 1],
      J = s[3 * B + 2],
      _ = xt(j, F),
      et = xt(F, J),
      O = xt(J, j);
    I.push(j, _, O, _, F, et, O, et, J, _, et, O);
  }
  let A = jt < 65536 ? new Uint16Array(I) : new Uint32Array(I);
  return {
    nV: jt,
    nF: h * 4,
    pos: V.slice(0, jt * 3),
    nrm: ft.slice(0, jt * 3),
    uv: Q.slice(0, jt * 2),
    si: X.slice(0, jt * 4),
    sw: lt.slice(0, jt * 4),
    idx: A,
  };
}
export { Rp, Jg, Zg, createCharacterBatchRenderer };
