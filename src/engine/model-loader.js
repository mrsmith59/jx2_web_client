/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import { fetchAssetBuffer, assetImageUrl } from "/src/engine/asset-loader.js";
import {
  TextureLoader,
  Texture,
  SRGBColorSpace,
  RepeatWrapping,
  BufferAttribute,
  Vector3,
  Matrix4,
  MeshBasicMaterial,
  LessDepth,
  DoubleSide,
  BufferGeometry,
  MeshLambertMaterial,
  Color,
  SkinnedMesh,
  Bone,
  Skeleton,
  Mesh,
  Euler,
  Group,
} from "/src/vendor/three-r186.js";
var BLOB_ARRAY_TYPES = {
  Float32Array,
  Uint16Array,
  Uint32Array,
  Uint8Array,
};
function readBinaryContainer(buffer, expectedMagic) {
  let view = new DataView(buffer);
  if (
    String.fromCharCode(
      view.getUint8(0),
      view.getUint8(1),
      view.getUint8(2),
      view.getUint8(3),
    ) !== expectedMagic
  )
    throw new Error("bad " + expectedMagic);
  let metadataLength = view.getUint32(4, true);
  return {
    meta: JSON.parse(
      new TextDecoder()
        .decode(new Uint8Array(buffer, 8, metadataLength))
        .replace(/\0+$/, ""),
    ),
    base: 8 + metadataLength,
  };
}
var assetBufferCache = new Map();
var loadAssetBuffer = (url) => {
  if (!assetBufferCache.has(url)) {
    assetBufferCache.set(url, fetchAssetBuffer(url));
  }
  return assetBufferCache.get(url);
};
var textureLoader = new TextureLoader();
var textureCache = new Map();
function loadModelTexture(textureFile) {
  if (!textureFile) return null;
  if (!textureCache.has(textureFile)) {
    let i = assetImageUrl("assets/tex/" + textureFile),
      r;
    if (typeof createImageBitmap == "function") {
      r = new Texture();
      r.userData.loaded = fetch(i, {
        headers: {
          Accept: "image/webp,image/*,*/*;q=0.8",
        },
      })
        .then((a) => {
          if (!a.ok) throw a.status;
          return a.blob();
        })
        .then((a) =>
          createImageBitmap(a, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "default",
          }),
        )
        .then((a) => {
          r.image = a;
          r.needsUpdate = true;
          return r;
        })
        .catch(() => null);
    } else {
      r = textureLoader.load(i);
    }
    r.colorSpace = SRGBColorSpace;
    r.flipY = false;
    r.wrapS = r.wrapT = RepeatWrapping;
    textureCache.set(textureFile, r);
  }
  return textureCache.get(textureFile);
}
var collapseFingerWeights = (e) => {
  let i = e.d,
    bones = i.meta.bones,
    a = i.pos.slice(),
    s = i.si.slice(),
    n = i.sw.slice();
  for (let o of ["L", "R"]) {
    let l = bones.indexOf("Bip01 " + o + " Hand"),
      h = ["0", "01", "1", "11"]
        .map((f) => bones.indexOf("Bip01 " + o + " Finger" + f))
        .filter((f) => f >= 0);
    if (l < 0 || !h.length) continue;
    let c = (f) => {
        let x = invertBoneBasis(i.inv, f * 16),
          m = i.inv.subarray(f * 16 + 12, f * 16 + 15);
        return [0, 1, 2].map(
          (y) => -(x[y] * m[0] + x[3 + y] * m[1] + x[6 + y] * m[2]),
        );
      },
      u = c(l),
      d = [0, 0, 0];
    for (let f of h) {
      let g = c(f);
      for (let x = 0; x < 3; x++) d[x] += g[x] / h.length;
    }
    let p = u.map((f, g) => f + (d[g] - f) * 0.7);
    for (let f = 0; f < i.meta.nV; f++)
      if (h.includes(s[f * 4])) {
        for (let g = 0; g < 3; g++)
          a[f * 3 + g] = p[g] + (a[f * 3 + g] - p[g]) * 0.2;
        s[f * 4] = l;
        s[f * 4 + 1] = s[f * 4 + 2] = s[f * 4 + 3] = 0;
        n[f * 4] = 1;
        n[f * 4 + 1] = n[f * 4 + 2] = n[f * 4 + 3] = 0;
      } else if (s[f * 4] === l)
        for (let g = 0; g < 3; g++)
          a[f * 3 + g] = p[g] + (a[f * 3 + g] - p[g]) * 0.5;
  }
  i.pos = a;
  i.si = s;
  i.sw = n;
  e.geo.setAttribute("position", new BufferAttribute(a, 3));
  e.geo.setAttribute("skinIndex", new BufferAttribute(s, 4));
  e.geo.setAttribute("skinWeight", new BufferAttribute(n, 4));
};
var flexCatalogPromise = null;
var loadFlexCatalog = () =>
  (flexCatalogPromise ||= fetch("assets/models/flex.json")
    .then((e) => (e.ok ? e.json() : {}))
    .catch(() => ({})));
var IDENTITY_MATRIX = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
var invertBoneBasis = (e, t) => {
  let [i, r, a] = [e[t], e[t + 1], e[t + 2]],
    [s, n, o] = [e[t + 4], e[t + 5], e[t + 6]],
    [l, h, c] = [e[t + 8], e[t + 9], e[t + 10]],
    u = n * c - o * h,
    d = o * l - s * c,
    p = s * h - n * l,
    f = i * u + r * d + a * p || 1;
  return [
    u / f,
    (a * h - r * c) / f,
    (r * o - a * n) / f,
    d / f,
    (i * c - a * l) / f,
    (a * s - i * o) / f,
    p / f,
    (r * l - i * h) / f,
    (i * n - r * s) / f,
  ];
};
var animateFlexBones = (e, t) => {
  let flex = e.meta.flex,
    a =
      e.flexB ||
      (e.flexB = flex.map((n) =>
        n[1] < 0 ? null : invertBoneBasis(e.inv, n[1] * 16),
      )),
    s = performance.now();
  for (let n = 0; n < flex.length; n++) {
    let [o, l, h, c] = flex[n],
      u = o * 16;
    if (l < 0) {
      t.set(IDENTITY_MATRIX, u);
      continue;
    }
    let d = l * 16;
    t.copyWithin(u, d, d + 16);
    let p = s * 0.0055 + c * 0.7,
      f = 0.8 * c,
      g = 0,
      x = 0,
      m = 0;
    if (h === 1) {
      g = Math.sin(p) * f;
      x = Math.cos(p) * f;
    } else {
      if (h === 2) {
        m = Math.sin(p) * f;
        x = Math.cos(p) * f + 0.5;
      } else {
        m = Math.sin(p) * f;
      }
    }
    if (!g && !x && !m) continue;
    let y = a[n];
    for (let b = 0; b < 3; b++)
      t[u + 12 + b] +=
        g * (y[0] * t[d + b] + y[1] * t[d + 4 + b] + y[2] * t[d + 8 + b]) +
        x * (y[3] * t[d + b] + y[4] * t[d + 4 + b] + y[5] * t[d + 8 + b]) +
        m * (y[6] * t[d + b] + y[7] * t[d + 4 + b] + y[8] * t[d + 8 + b]);
  }
};
async function loadJxmModel(modelId) {
  let buffer = await loadAssetBuffer("assets/models/" + modelId + ".jxm"),
    { meta: metadata, base: dataOffset } = readBinaryContainer(buffer, "JXM1"),
    arrays = {};
  metadata.flex = (await loadFlexCatalog())[modelId] || null;
  for (let [o, l] of Object.entries(metadata.blobs)) {
    let h = BLOB_ARRAY_TYPES[l.type];
    arrays[o] = new h(buffer, dataOffset + l.off, l.len);
  }
  let modelData = {
    meta: metadata,
    ...arrays,
  };
  return globalThis.JXMeshPrep
    ? globalThis.JXMeshPrep(modelId, modelData)
    : modelData;
}
async function loadJxaAnimation(animationFile) {
  let buffer = await loadAssetBuffer("assets/anims/" + animationFile),
    { meta: metadata, base: dataOffset } = readBinaryContainer(buffer, "JXA1");
  return {
    ...metadata,
    m: new Float32Array(
      buffer,
      dataOffset,
      metadata.bones.length * metadata.nf * 16,
    ),
  };
}
var multiplyBoneMatrices = (e, t, i, r, a, s) => {
  for (let n = 0; n < 4; n++)
    for (let o = 0; o < 4; o++)
      a[s + n * 4 + o] =
        e[t + n * 4] * i[r + o] +
        e[t + n * 4 + 1] * i[r + 4 + o] +
        e[t + n * 4 + 2] * i[r + 8 + o] +
        e[t + n * 4 + 3] * i[r + 12 + o];
};
var characterPitch = (25 * Math.PI) / 180;
var setCharacterPitch = (e) => {
  characterPitch = (e * Math.PI) / 180;
};
var vector3 = new Vector3();
var matrix4 = new Matrix4();
var matrix4 = new Matrix4();
var uh = new Matrix4();
var Pd = new Matrix4();
var _S = new Matrix4().set(
  1,
  0.5,
  0,
  0,
  0,
  -0.2,
  -0.5,
  0,
  0,
  0,
  0,
  -20,
  0,
  0,
  0,
  1,
);
var meshBasicMaterial = new MeshBasicMaterial({
  color: 723206,
  transparent: true,
  opacity: 0.4,
  depthWrite: true,
  depthTest: true,
  depthFunc: LessDepth,
  side: DoubleSide,
});
var SkinnedModelPart = class {
  constructor(e) {
    this.d = e;
    this.geo = new BufferGeometry();
    this.geo.setAttribute("position", new BufferAttribute(e.pos, 3));
    this.geo.setAttribute("normal", new BufferAttribute(e.nrm, 3));
    this.geo.setAttribute("uv", new BufferAttribute(e.uv, 2));
    this.geo.setAttribute("skinIndex", new BufferAttribute(e.si, 4));
    this.geo.setAttribute(
      "skinWeight",
      new BufferAttribute(
        e.meta.bones.length ? e.sw : e.sw.map((s, n) => (n % 4 ? 0 : 1)),
        4,
      ),
    );
    this.geo.setIndex(new BufferAttribute(e.idx, 1));
    let i = loadModelTexture(e.meta.tex),
      r = e.meta.diffuse || [1, 1, 1, 1];
    this.mat = new MeshLambertMaterial({
      map: i,
      color: i ? 15789284 : new Color(r[0], r[1], r[2]),
      side: DoubleSide,
      alphaTest: 0.35,
      transparent: false,
      emissive: 16777215,
      emissiveMap: i,
      emissiveIntensity: 0.4,
    });
    this.mesh = new SkinnedMesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    this.bm = new Float32Array(Math.max(1, e.meta.bones.length) * 16);
    if (!e.meta.bones.length) {
      this.bm.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    let a = [];
    for (let s = 0; s < Math.max(1, e.meta.bones.length); s++)
      a.push(new Bone());
    this.skeleton = new Skeleton(a);
    this.skeleton.update = function () {
      if (this.boneTexture) {
        this.boneTexture.needsUpdate = true;
      }
    };
    this.mesh.bindMode = "detached";
    this.mesh.bind(this.skeleton, new Matrix4());
    this.setPose(null, 0);
  }
  ["setPose"](mapAnim, t) {
    let r = this.d,
      a = r.meta.bones.length,
      s = r.meta.nV;
    if (!this.map || this.mapAnim !== mapAnim) {
      this.mapAnim = mapAnim;
      this.map = mapAnim
        ? r.meta.bones.map((h) => mapAnim.bones.indexOf(h))
        : null;
    }
    let n = this.bm,
      o = 0,
      l = null;
    if (mapAnim) {
      if (mapAnim.pt !== t || !mapAnim.pm) {
        mapAnim.pt = t;
        mapAnim.ps = (mapAnim.ps || 0) + 1;
        if (!mapAnim.pm) {
          mapAnim.pm = new Float32Array(mapAnim.bones.length * 16);
          mapAnim.pk = new Uint32Array(mapAnim.bones.length);
        }
      }
      o = mapAnim.ps;
      l = mapAnim.pm;
    }
    for (let h = 0; h < a; h++) {
      let c = this.map ? this.map[h] : -1;
      if (c < 0) {
        n.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], h * 16);
        continue;
      }
      let u = c * 16;
      if (mapAnim.pk[c] !== o) {
        let d = (t / mapAnim.ms) % mapAnim.nf,
          p = Math.floor(d),
          f = (p + 1) % mapAnim.nf,
          g = d - p,
          x = (c * mapAnim.nf + p) * 16,
          m = (c * mapAnim.nf + f) * 16;
        for (let y = 0; y < 16; y++)
          l[u + y] = mapAnim.m[x + y] * (1 - g) + mapAnim.m[m + y] * g;
        mapAnim.pk[c] = o;
      }
      multiplyBoneMatrices(r.inv, h * 16, l, u, n, h * 16);
    }
    if (r.meta.flex) {
      animateFlexBones(r, n);
    }
    if (this.skeleton.boneMatrices) {
      this.skeleton.boneMatrices.set(n);
    }
  }
};
var RigidModelPart = class {
  constructor(e) {
    this.d = e;
    this.geo = new BufferGeometry();
    this.geo.setAttribute("position", new BufferAttribute(e.pos, 3));
    this.geo.setAttribute("normal", new BufferAttribute(e.nrm, 3));
    this.geo.setAttribute("uv", new BufferAttribute(e.uv, 2));
    this.geo.setIndex(new BufferAttribute(e.idx, 1));
    let i = loadModelTexture(e.meta.tex),
      r = e.meta.diffuse || [1, 1, 1, 1];
    this.mat = new MeshLambertMaterial({
      map: i,
      color: i ? 15789284 : new Color(r[0], r[1], r[2]),
      side: DoubleSide,
      alphaTest: 0.35,
      emissive: 16777215,
      emissiveMap: i,
      emissiveIntensity: 0.4,
    });
    this.mesh = new Mesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
  }
};
function sampleAnimationMatrix(e, t, i, r) {
  let s = (i / e.ms) % e.nf,
    n = Math.floor(s),
    o = (n + 1) % e.nf,
    l = s - n,
    h = (t * e.nf + n) * 16,
    c = (t * e.nf + o) * 16;
  for (let u = 0; u < 16; u++) r[u] = e.m[h + u] * (1 - l) + e.m[c + u] * l;
  return r;
}
var attachmentScale = 1;
var setAttachmentScale = (e) => {
  attachmentScale = e;
};
var attachmentTransform = new Matrix4();
var setAttachmentTransform = (e = 0, t = 0, i = 0, r = 0, a = 0, s = 0) => {
  let o = Math.PI / 180;
  attachmentTransform.makeRotationFromEuler(
    new Euler(e * o, t * o, i * o, "XYZ"),
  );
  attachmentTransform.setPosition(r, a, s);
};
var weaponTransforms = {
  qin: new Matrix4().makeRotationX(Math.PI),
  claw: new Matrix4()
    .makeTranslation(0, 6, 0)
    .multiply(new Matrix4().makeRotationX(Math.PI / 2)),
};
var setClawTransform = (e = 0, t = -90, i = 0, r = 12, a = 0, s = 0) => {
  let o = Math.PI / 180;
  weaponTransforms.claw.makeRotationFromEuler(
    new Euler(e * o, t * o, i * o, "XYZ"),
  );
  weaponTransforms.claw.setPosition(r, a, s);
};
var CharacterModel = class {
  constructor() {
    this.group = new Group();
    this.parts = [];
    this.anim = null;
    this.t = 0;
    this.attach = [];
    this.tmpM = new Float32Array(16);
    this.m4 = new Matrix4();
  }
  async ["setParts"](e) {
    e = e.flatMap((i) => i.split("+"));
    for (let i of this.parts) (this.group.remove(i.mesh), i.geo.dispose());
    for (let i of this.shadows || []) this.group.remove(i);
    this.shadows = [];
    this.parts = [];
    for (let i of e) {
      let skinnedModelPart = new SkinnedModelPart(await loadJxmModel(i));
      if (e.some((a) => /^gl\d_/.test(a)) && !/^gl\d_/.test(i)) {
        collapseFingerWeights(skinnedModelPart);
      }
      this.parts.push(skinnedModelPart);
      this.group.add(skinnedModelPart.mesh);
      if (this.castShadow) {
        let skinnedMesh = new SkinnedMesh(
          skinnedModelPart.geo,
          meshBasicMaterial,
        );
        skinnedMesh.bindMode = "detached";
        skinnedMesh.bind(skinnedModelPart.skeleton, new Matrix4());
        skinnedMesh.matrixAutoUpdate = false;
        skinnedMesh.frustumCulled = false;
        skinnedMesh.renderOrder = -5;
        this.group.add(skinnedMesh);
        this.shadows.push(skinnedMesh);
      }
    }
    this.update(0);
  }
  ["updateShadow"]() {
    if (!this.shadows?.length || !this.group.parent) return;
    let group = this.group;
    group.updateWorldMatrix(true, false);
    let matrixWorld = group.matrixWorld;
    vector3.setFromMatrixPosition(matrixWorld);
    matrix4.makeTranslation(vector3.x, vector3.y, vector3.z);
    matrix4.makeTranslation(-vector3.x, -vector3.y, -vector3.z);
    uh.copy(matrix4).multiply(_S).multiply(matrix4).multiply(matrixWorld);
    Pd.copy(matrixWorld).invert();
    uh.premultiply(Pd);
    for (let r of this.shadows)
      (r.matrix.copy(uh),
        (r.matrixWorldNeedsUpdate = true),
        (r.visible = group.visible));
  }
  async ["setAttachments"](e) {
    for (let i of this.attach)
      (this.group.remove(i.part.mesh), i.part.geo.dispose());
    this.attach = [];
    for (let i of e)
      if (i.file)
        try {
          let rigidModelPart = new RigidModelPart(await loadJxmModel(i.file));
          this.group.add(rigidModelPart.mesh);
          this.attach.push({
            part: rigidModelPart,
            bone: i.bone,
            bi: -1,
            anim: null,
            adj: i.adj ? weaponTransforms[i.adj] : null,
          });
        } catch {}
    this.update(0);
  }
  async ["play"](e, once = false) {
    let r = (this.playN = (this.playN || 0) + 1),
      a = e ? await loadJxaAnimation(e) : null;
    if (r === this.playN) {
      this.anim = a;
      this.t = 0;
      this.once = once;
    }
  }
  get ["finished"]() {
    return !!(
      this.once &&
      this.anim &&
      this.t >= this.anim.ms * (this.anim.nf - 1)
    );
  }
  ["update"](e) {
    if (this.iso) {
      this.group.rotation.x = characterPitch;
    }
    this.updateShadow();
    this.t += e * (this.rate || 1);
    if (this.once && this.anim) {
      this.t = Math.min(this.t, this.anim.ms * (this.anim.nf - 1));
    }
    for (let i of this.parts) i.setPose(this.anim, this.t);
    for (let i of this.attach) {
      if (!this.anim) {
        i.part.mesh.visible = false;
        continue;
      }
      if (i.anim !== this.anim) {
        i.anim = this.anim;
        i.bi = this.anim.bones.indexOf(i.bone);
      }
      if (i.bi < 0) {
        i.part.mesh.visible = false;
        continue;
      }
      i.part.mesh.visible = true;
      let r = sampleAnimationMatrix(this.anim, i.bi, this.t, this.tmpM);
      for (let a = 0; a < 3; a++) {
        let s = Math.hypot(r[a * 4], r[a * 4 + 1], r[a * 4 + 2]) || 1;
        r[a * 4] /= s;
        r[a * 4 + 1] /= s;
        r[a * 4 + 2] /= s;
        r[a * 4] *= attachmentScale;
        r[a * 4 + 1] *= attachmentScale;
        r[a * 4 + 2] *= attachmentScale;
      }
      i.part.mesh.matrix.fromArray(r);
      i.part.mesh.matrix.multiply(attachmentTransform);
      if (i.adj) {
        i.part.mesh.matrix.multiply(i.adj);
      }
      i.part.mesh.matrixWorldNeedsUpdate = true;
    }
  }
};
export {
  characterPitch,
  setCharacterPitch,
  setAttachmentScale,
  setAttachmentTransform,
  setClawTransform,
  CharacterModel,
};
