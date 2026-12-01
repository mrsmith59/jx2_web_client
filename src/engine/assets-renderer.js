/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import { GameAudio, createAudioSettings } from "/src/engine/audio.js";
import {
  characterPitch,
  setCharacterPitch,
  setAttachmentScale,
  setAttachmentTransform,
  setClawTransform,
  CharacterModel,
} from "/src/engine/model-loader.js";
import {
  requireSkillWasm,
  evaluateSkillCurve,
  calculateSkillFrames,
  loadSkillData,
  loadSkillPack,
  setAssetKey,
  getAssetKey,
  loadWorldPack,
  loadMapMeta,
  loadMapChunk,
} from "/src/network/asset-packs.js";
import {
  assetImageUrl,
  fetchAssetBuffer,
  fetchAssetJson,
} from "/src/engine/asset-loader.js";
import {
  decodeLegacyText,
  encodeLegacyText,
  decodeGbk,
} from "/src/engine/text-codec.js";
import * as THREE from "three";
import {
  DoubleSide,
  LessDepth,
  RepeatWrapping,
  LinearFilter,
  SRGBColorSpace,
  Vector3,
  Texture,
  WebGLRenderTarget,
  Matrix4,
  Euler,
  Group,
  Color,
  Scene,
  BufferAttribute,
  BufferGeometry,
  MeshBasicMaterial,
  Mesh,
  SkinnedMesh,
  Bone,
  DataTexture,
  Skeleton,
  CompressedTexture,
  CanvasTexture,
  ShaderMaterial,
  MeshLambertMaterial,
  TextureLoader,
  OrthographicCamera,
  ImageBitmapLoader,
  ShaderChunk,
} from "three";
/*! Copyright (c) VoLam2US. All rights reserved. */
import { d } from "/src/runtime/require-shim.js";
var dynamicRequire = ((e) =>
  typeof d !== "undefined"
    ? d
    : typeof Proxy !== "undefined"
      ? new Proxy(e, {
          get: (t, i) => (typeof d !== "undefined" ? d : t)[i],
        })
      : e)(function (e) {
  if (typeof d !== "undefined") return d.apply(this, arguments);
  throw Error('Dynamic require of "' + e + '" is not supported');
});
if (typeof __THREE_DEVTOOLS__ !== "undefined") {
  __THREE_DEVTOOLS__.dispatchEvent(
    new CustomEvent("register", {
      detail: {
        revision: "186",
      },
    }),
  );
}
var characterPitchCosine = () => Math.cos(characterPitch);
var WORLD_SCALE = 1;
var MAP_CELL_SIZE = 32;
var mapCellToWorld = (e, t) => [
  e * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
  (t * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
];
var worldToMapCell = (e, t) => [
  Math.floor(e / MAP_CELL_SIZE),
  Math.floor((t * 2) / MAP_CELL_SIZE),
];
var CS = (() => {
  try {
    return localStorage.getItem("jx2web.bake") === "1";
  } catch {
    return false;
  }
})();
var La =
  typeof matchMedia == "function" &&
  (matchMedia("(pointer:coarse)").matches ||
    /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || ""));
var dh = La ? 40 : 160;
var RS = La ? 4 : 10;
var Dd =
  La && typeof createImageBitmap == "function"
    ? new ImageBitmapLoader().setOptions({
        imageOrientation: "none",
        premultiplyAlpha: "none",
      })
    : null;
var bi = new Map();
var Oh = 0;
var Fh = [];
var Nd = () => {
  for (; Oh < RS && Fh.length;) (Oh++, Fh.shift()());
};
function IS(e) {
  return new Promise((t, i) => {
    Fh.push(() => {
      let s = (o) => (l) => {
          Oh--;
          Nd();
          o(l);
        },
        n = globalThis.JX2SheetDecode && globalThis.JX2SheetDecode(e);
      if (n) {
        n.then(s(t), s(i));
        return;
      }
      if (Dd) Dd.load(e, s(t), void 0, s(i));
      else {
        let image = new Image();
        image.onload = s(() => t(image));
        image.onerror = s(i);
        image.src = e;
      }
    });
    Nd();
  }).catch(() => null);
}
function Xn(e) {
  let i = bi.get(e);
  if (!i) {
    i = new Texture();
    i.flipY = false;
    i.magFilter = LinearFilter;
    i.minFilter = LinearFilter;
    i.anisotropy = 4;
    i.generateMipmaps = false;
    i.colorSpace = SRGBColorSpace;
    i.userData = {
      ready: false,
      mats: new Set(),
      used: 0,
    };
    i.userData.promise = IS(
      assetImageUrl("assets/spr/" + String(e).split("@")[0] + ".png") +
        (String(e).includes("@") ? "#" + e : ""),
    ).then((r) => {
      if (r) {
        if (i.userData.gone) {
          r.close?.();
          return;
        }
        i.image = r;
        if (r.data) {
          i.isDataTexture = true;
          i.userData.bitmap = r.bitmap;
          i.userData.thumb = r.thumb;
        }
        i.needsUpdate = true;
        i.userData.ready = true;
        for (let s of i.userData.mats) s.visible = true;
      }
    });
    bi.set(e, i);
  }
  i.userData.used = performance.now();
  return i;
}
function Ud(e, t) {
  if (!t.userData.ready) {
    e.visible = false;
    t.userData.mats.add(e);
  }
  return e;
}
function Od(e) {
  let i = bi.get(e);
  if (i) {
    i.userData.gone = true;
    i.dispose();
    i.image?.close?.();
    i.userData.bitmap?.close?.();
    bi.delete(e);
  }
}
var WorldMap = class {
  constructor(scene, t) {
    this.scene = scene;
    this.data = t;
    this.id = t.id;
    this.regions = new Map();
    this.built = new Map();
    this.group = new Group();
    scene.add(this.group);
    for (let [r, a] of Object.entries(t.regions)) {
      let [s, n] = r.split(",").map(Number);
      this.regions.set(r, {
        rx: s,
        ry: n,
        r: a,
        bits: a.b ? Uint8Array.from(atob(a.b), (o) => o.charCodeAt(0)) : null,
      });
    }
    this.traps = new Map();
    for (let { rx, ry, r: s } of this.regions.values())
      if (s.t)
        for (let n = 0; n < s.t.length; n += 4)
          for (let o = 0; o < Math.max(1, s.t[n + 2]); o++)
            this.traps.set(
              rx * 16 + s.t[n] + o + "," + (ry * 32 + s.t[n + 1]),
              s.t[n + 3],
            );
    this.sprites = t.sprites;
    this.mats = new Map();
    this.custom = new Map();
    this.minX = t.rx0 * 512;
    this.maxX = (t.rx1 + 1) * 512;
    this.minY = t.ry0 * 512;
    this.maxY = (t.ry1 + 1) * 512;
  }
  ["placeCustom"](e) {
    this.removeCustom(e.uid);
    let i = e.sp,
      r = i?.f?.[e.frame % i.f.length];
    if (!r) return null;
    let [a, s, n, o] = r,
      [l, h] = mapCellToWorld(e.x, e.y),
      c = l + (e.dx || 0),
      u = h + (e.dy || 0),
      bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new BufferAttribute(
        new Float32Array([
          -n / 2,
          o,
          0,
          n / 2,
          o,
          0,
          n / 2,
          0,
          0,
          -n / 2,
          0,
          0,
        ]),
        3,
      ),
    );
    let p = a / i.w,
      f = s / i.h,
      g = (a + n) / i.w,
      x = (s + o) / i.h;
    bufferGeometry.setAttribute(
      "uv",
      new BufferAttribute(new Float32Array([p, f, g, f, g, x, p, x]), 2),
    );
    bufferGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    let m = Xn(i.id),
      y = Ud(
        new MeshBasicMaterial({
          map: m,
          alphaTest: 0.02,
          transparent: true,
          depthWrite: true,
          side: DoubleSide,
        }),
        m,
      ),
      b = new Mesh(bufferGeometry, y);
    b.userData.sid = i.id;
    b.position.set(c, -u, u * WORLD_SCALE + 0.2);
    b.renderOrder = 1;
    b.frustumCulled = false;
    this.group.add(b);
    this.custom.set(e.uid, b);
    return b;
  }
  ["removeCustom"](e) {
    let i = this.custom.get(e);
    return i
      ? (this.group.remove(i),
        i.geometry.dispose(),
        i.material.dispose(),
        this.custom.delete(e),
        true)
      : false;
  }
  ["mat"](e, t) {
    let r = e + t,
      a = this.mats.get(r);
    if (!a) {
      let s = this.sprites[t],
        n = Xn(s.id);
      if (e === "g") {
        a = new MeshBasicMaterial({
          map: n,
          transparent: true,
          depthWrite: false,
          depthTest: true,
          side: DoubleSide,
        });
      } else {
        if (e === "o") {
          a = new MeshBasicMaterial({
            map: n,
            alphaTest: 0.02,
            transparent: true,
            depthWrite: true,
            side: DoubleSide,
          });
        } else {
          a = new MeshBasicMaterial({
            map: n,
            transparent: true,
            depthWrite: false,
            depthTest: true,
            side: DoubleSide,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1,
          });
          a.onBeforeCompile = (o) => {
            o.fragmentShader = o.fragmentShader.replace(
              "#include <map_fragment>",
              "#include <map_fragment>\n if (diffuseColor.a >= 0.5 || diffuseColor.a < 0.02) discard;",
            );
          };
        }
      }
      Ud(a, n);
      this.mats.set(r, a);
    }
    return a;
  }
  quads(e, t, i, r, a) {
    let n = new Map();
    for (let l of e) (n.get(l.si) || n.set(l.si, []).get(l.si)).push(l);
    let o = [];
    for (let [l, h] of n) {
      let c = this.sprites[l],
        u = new Float32Array(h.length * 12),
        d = new Float32Array(h.length * 8),
        p = new Uint32Array(h.length * 6),
        f = 0;
      for (let m of h) {
        let y = c.f[m.f % c.f.length];
        if (!y) continue;
        let [b, _, S, T] = y,
          A = m.x,
          v = -m.y,
          M = A + S,
          L = v - T,
          I = m.z ?? r;
        u.set([A, v, I, M, v, I, M, L, I, A, L, I], f * 12);
        let D = b / c.w,
          V = _ / c.h,
          R = (b + S) / c.w,
          z = (_ + T) / c.h;
        d.set([D, V, R, V, R, z, D, z], f * 8);
        p.set(
          [f * 4, f * 4 + 1, f * 4 + 2, f * 4, f * 4 + 2, f * 4 + 3],
          f * 6,
        );
        f++;
      }
      let bufferGeometry = new BufferGeometry();
      bufferGeometry.setAttribute(
        "position",
        new BufferAttribute(u.subarray(0, f * 12), 3),
      );
      bufferGeometry.setAttribute(
        "uv",
        new BufferAttribute(d.subarray(0, f * 8), 2),
      );
      bufferGeometry.setIndex(new BufferAttribute(p.subarray(0, f * 6), 1));
      bufferGeometry.computeBoundingSphere();
      let x = new Mesh(bufferGeometry, this.mat(i, l));
      x.renderOrder = a;
      x.frustumCulled = true;
      o.push(x);
    }
    return o;
  }
  ["build"](e) {
    let i = this.regions.get(e);
    if (!i || this.built.has(e)) return;
    let { rx, ry, r: s } = i;
    {
      let p = new Set();
      for (let [f, g] of [
        ["g", 4],
        ["f", 4],
        ["o", 6],
      ])
        for (let x = 0; s[f] && x < s[f].length; x += g) p.add(s[f][x]);
      (this.regionSi ||= new Map()).set(e, p);
    }
    let n = rx * 512,
      o = ry * 512,
      l = [],
      h = [];
    if (s.g)
      for (let p = 0; p < s.g.length; p += 4)
        h.push({
          si: s.g[p],
          f: s.g[p + 1],
          x: n + s.g[p + 2] * 32,
          y: o + s.g[p + 3] * 32,
          layer: 0,
        });
    let c = [];
    if (s.f) {
      let p = [];
      for (let f = 0; f < s.f.length; f += 4) {
        let g = this.sprites[s.f[f]],
          x = g.f[s.f[f + 1] % g.f.length];
        if (g.iv > 1 && g.f.length > 1) {
          c.push({
            k: "f",
            si: s.f[f],
            x: s.f[f + 2],
            y: s.f[f + 3] / 2,
            z: -40,
            ord: -20,
          });
          continue;
        }
        p.push({
          si: s.f[f],
          f: s.f[f + 1],
          x: s.f[f + 2] + (x ? x[4] : 0),
          y: s.f[f + 3] / 2 + (x ? x[5] : 0),
        });
      }
      for (let f of p) ((f.layer = 1), h.push(f));
    }
    if (s.o) {
      let p = [];
      for (let f = 0; f < s.o.length; f += 6) {
        let g = s.o[f],
          x = s.o[f + 1],
          m = this.sprites[g],
          y = m.f[x % m.f.length];
        if (!y) continue;
        if (m.iv > 1 && m.f.length > 1) {
          c.push({
            k: "o",
            si: g,
            x: s.o[f + 2],
            bottom: s.o[f + 3] / 2 - s.o[f + 4] * 0.866,
            z: (s.o[f + 5] / 2) * WORLD_SCALE,
            ord: 0,
          });
          continue;
        }
        let b = s.o[f + 3] / 2 - s.o[f + 4] * 0.866;
        p.push({
          si: g,
          f: x,
          x: s.o[f + 2] + y[4],
          y: b - y[3] + y[5],
          z: (s.o[f + 5] / 2) * WORLD_SCALE,
        });
      }
      l.push(...this.quads(p, null, "o", 0, 0));
    }
    if (h.length) {
      let p = new Set(c.map((f) => f.si));
      for (let f = 0; s.o && f < s.o.length; f += 6) p.add(s.o[f]);
      if (CS) {
        l.push(this.bakeGround(e, h, p, n, o));
      } else {
        l.push(
          ...this.quads(
            h.filter((f) => f.layer === 0),
            null,
            "g",
            -50,
            -30,
          ),
        );
        l.push(
          ...this.quads(
            h.filter((f) => f.layer === 1),
            null,
            "g",
            -40,
            -20,
          ),
        );
      }
    }
    let u = new Map();
    for (let p of c)
      (u.get(p.k + p.si) || u.set(p.k + p.si, []).get(p.k + p.si)).push(p);
    this.anims ||= new Map();
    let d = [];
    for (let p of u.values()) {
      let f = p[0].si,
        g = this.sprites[f],
        x = p[0].k === "o" ? "o" : "g",
        bufferGeometry = new BufferGeometry();
      bufferGeometry.setAttribute(
        "position",
        new BufferAttribute(new Float32Array(p.length * 12), 3),
      );
      bufferGeometry.setAttribute(
        "uv",
        new BufferAttribute(new Float32Array(p.length * 8), 2),
      );
      let y = new Uint32Array(p.length * 6);
      for (let _ = 0; _ < p.length; _++)
        y.set(
          [_ * 4, _ * 4 + 1, _ * 4 + 2, _ * 4, _ * 4 + 2, _ * 4 + 3],
          _ * 6,
        );
      bufferGeometry.setIndex(new BufferAttribute(y, 1));
      let b = new Mesh(bufferGeometry, this.mat(x, f));
      b.renderOrder = p[0].ord;
      b.frustumCulled = false;
      this.group.add(b);
      l.push(b);
      d.push({
        m: b,
        sp: g,
        list: p,
        ox: 0,
        oy: 0,
        last: -1,
      });
    }
    this.anims.set(e, d);
    for (let p of l) p.parent || this.group.add(p);
    this.built.set(e, l);
  }
  ["bakeGround"](e, t, i, r, a) {
    let n = r,
      o = a,
      l = r + 512,
      h = a + 512;
    for (let v of t) {
      let M = this.sprites[v.si].f[v.f % this.sprites[v.si].f.length];
      if (M) {
        n = Math.min(n, v.x);
        o = Math.min(o, v.y);
        l = Math.max(l, v.x + M[2]);
        h = Math.max(h, v.y + M[3]);
      }
    }
    let c = Math.floor(Math.max(n, r - 320)),
      u = Math.floor(Math.max(o, a - 320)),
      d = Math.ceil(Math.min(l, r + 832) - c),
      p = Math.ceil(Math.min(h, a + 832) - u),
      f = document.createElement("canvas");
    f.width = d;
    f.height = p;
    let canvasTexture = new CanvasTexture(f);
    canvasTexture.flipY = false;
    canvasTexture.colorSpace = SRGBColorSpace;
    canvasTexture.generateMipmaps = false;
    canvasTexture.minFilter = canvasTexture.magFilter = LinearFilter;
    let meshBasicMaterial = new MeshBasicMaterial({
      map: canvasTexture,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: DoubleSide,
    });
    meshBasicMaterial.visible = false;
    let bufferGeometry = new BufferGeometry(),
      y = c,
      b = -u,
      _ = -50;
    bufferGeometry.setAttribute(
      "position",
      new BufferAttribute(
        new Float32Array([y, b, _, y + d, b, _, y + d, b - p, _, y, b - p, _]),
        3,
      ),
    );
    bufferGeometry.setAttribute(
      "uv",
      new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2),
    );
    bufferGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    bufferGeometry.computeBoundingSphere();
    let S = new Mesh(bufferGeometry, meshBasicMaterial);
    S.renderOrder = -30;
    S.userData.baked = true;
    S.frustumCulled = true;
    let T = [...new Set(t.map((v) => this.sprites[v.si].id))],
      A = Promise.all(T.map((v) => Xn(v).userData.promise)).then(() => {
        if (!this.built.has(e)) return;
        let M = f.getContext("2d");
        M.imageSmoothingEnabled = false;
        let L = [];
        for (let D of [0, 1]) {
          let V = new Map();
          for (let R of t)
            R.layer === D && (V.get(R.si) || V.set(R.si, []).get(R.si)).push(R);
          for (let R of V.values()) L.push(...R);
        }
        for (let D of L) {
          let V = this.sprites[D.si],
            R = V.f[D.f % V.f.length],
            z = bi.get(V.id)?.userData.bitmap || bi.get(V.id)?.image;
          if (!(!R || !z)) {
            M.drawImage(
              z,
              R[0],
              R[1],
              R[2],
              R[3],
              D.x - c,
              D.y - u,
              R[2],
              R[3],
            );
          }
        }
        canvasTexture.needsUpdate = true;
        meshBasicMaterial.visible = true;
        let I = this.regionSi?.get(e);
        if (I) for (let D of t) i.has(D.si) || I.delete(D.si);
      });
    (this.bakes ||= new Set()).add(A);
    A.finally(() => this.bakes.delete(A));
    return S;
  }
  ["tick"](e) {
    if (this.anims)
      for (let i of this.anims.values())
        for (let r of i) {
          let { sp, list, m: n } = r,
            o = Math.floor(e / sp.iv) % sp.f.length;
          if (o === r.last) continue;
          r.last = o;
          let [l, h, c, u, d, p] = sp.f[o],
            array = n.geometry.attributes.position.array,
            g = n.geometry.attributes.uv.array,
            x = l / sp.w,
            m = h / sp.h,
            y = (l + c) / sp.w,
            b = (h + u) / sp.h;
          list.forEach((_, S) => {
            let A = r.ox + _.x + d,
              v = _.k === "o" ? _.bottom - u + p : r.oy + _.y + p,
              M = _.z,
              L = -v,
              I = L - u,
              D = A + c;
            array.set([A, L, M, D, L, M, D, I, M, A, I, M], S * 12);
            g.set([x, m, y, m, y, b, x, b], S * 8);
          });
          n.geometry.attributes.position.needsUpdate = true;
          n.geometry.attributes.uv.needsUpdate = true;
        }
  }
  sheetsInUse() {
    let t = new Set();
    for (let i of this.built.keys())
      for (let r of this.regionSi?.get(i) || []) t.add(this.sprites[r].id);
    for (let i of this.custom.values()) i.userData.sid && t.add(i.userData.sid);
    return t;
  }
  freeSheet(e) {
    for (let [i, r] of [...this.mats])
      this.sprites[+i.slice(1)]?.id === e && (r.dispose(), this.mats.delete(i));
    Od(e);
  }
  ["evict"]() {
    if (bi.size <= dh) return;
    let t = this.sheetsInUse(),
      i = [...bi]
        .filter(([a]) => !t.has(a))
        .sort((a, s) => a[1].userData.used - s[1].userData.used),
      r = bi.size - Math.floor(dh * 0.75);
    for (let [a] of i) {
      if (r-- <= 0) break;
      this.freeSheet(a);
    }
  }
  async ["ready"](e, t, i, r, a = 9e3) {
    this.update(e, t, i, r);
    let n = new Set(),
      o = [];
    for (let l of this.sheetsInUse())
      n.has(l) || (n.add(l), o.push(Xn(l).userData.promise));
    await Promise.race([
      Promise.all([...o, ...(this.bakes || [])]),
      new Promise((l) => setTimeout(l, a)),
    ]);
  }
  ["groundColor"]() {
    try {
      let t = new Set();
      for (let l of this.built.keys()) {
        let h = this.regions.get(l).r.g;
        for (let c = 0; h && c < h.length && t.size < 8; c += 4)
          t.add(this.sprites[h[c]].id);
      }
      let i = document.createElement("canvas");
      i.width = i.height = 24;
      let r = i.getContext("2d", {
          willReadFrequently: true,
        }),
        a = 0,
        s = 0,
        n = 0,
        o = 0;
      for (let l of t) {
        let h = bi.get(l);
        if (!h?.userData.ready) continue;
        r.clearRect(0, 0, 24, 24);
        let c =
          h.userData.thumb ||
          (r.drawImage(h.userData.bitmap || h.image, 0, 0, 24, 24),
          r.getImageData(0, 0, 24, 24).data);
        for (let u = 0; u < c.length; u += 4)
          c[u + 3] > 200 &&
            ((a += c[u]), (s += c[u + 1]), (n += c[u + 2]), o++);
      }
      return o > 50
        ? new Color(
            (a / o / 255) * 0.55,
            (s / o / 255) * 0.55,
            (n / o / 255) * 0.55,
          ).convertSRGBToLinear()
        : null;
    } catch {
      return null;
    }
  }
  drop(e) {
    this.anims?.delete(e);
    this.regionSi?.delete(e);
    let i = this.built.get(e);
    if (i) {
      for (let r of i)
        (this.group.remove(r),
          r.geometry.dispose(),
          r.userData.baked &&
            (r.material.map?.dispose(), r.material.dispose()));
      this.built.delete(e);
    }
  }
  ["update"](e, t, i, r) {
    let s = Math.floor((e - i - 300) / 512),
      n = Math.floor((e + i + 300) / 512),
      o = Math.floor((t - r - 400) / 512),
      l = Math.floor((t + r + 400) / 512),
      h = new Set();
    for (let c = o; c <= l; c++)
      for (let u = s; u <= n; u++) {
        let d = u + "," + c;
        if (this.regions.has(d)) {
          h.add(d);
          this.build(d);
        }
      }
    if (bi.size > dh) {
      this.evict();
    }
    for (let c of [...this.built.keys()])
      !h.has(c) &&
        (Math.abs(this.regions.get(c).rx - (s + n) / 2) > 6 ||
          Math.abs(this.regions.get(c).ry - (o + l) / 2) > 6) &&
        this.drop(c);
  }
  trapAt(e, t) {
    return this.traps.get(e + "," + t) || null;
  }
  inMap(e, t) {
    return this.regions.has(Math.floor(e / 16) + "," + Math.floor(t / 32));
  }
  blocked(e, t) {
    let r = this.regions.get(Math.floor(e / 16) + "," + Math.floor(t / 32));
    if (!r) return true;
    if (!r.bits) return false;
    let a = (((e % 16) + 16) % 16) * 32 + (((t % 32) + 32) % 32);
    return (r.bits[a >> 3] >> (a & 7)) & 1;
  }
  ["nearestFree"](e, t, i = 12) {
    if (!this.blocked(e, t)) return [e, t];
    for (let a = 1; a <= i; a++)
      for (let s = -a; s <= a; s++)
        for (let n = -a; n <= a; n++)
          if (
            (Math.abs(n) === a || Math.abs(s) === a) &&
            !this.blocked(e + n, t + s)
          )
            return [e + n, t + s];
    return null;
  }
  ["nearestWalkable"](e, t) {
    if (this.inMap(e, t)) {
      let a = this.nearestFree(e, t, 40);
      if (a) return a;
    }
    let r = [...this.regions.values()]
      .filter((a) => a.r.g || a.r.f || a.r.o || a.bits)
      .map((a) => ({
        R: a,
        d: Math.hypot(a.rx * 16 + 8 - e, a.ry * 32 + 16 - t),
      }))
      .sort((a, s) => a.d - s.d);
    for (let { R } of r.slice(0, 12)) {
      let s = this.nearestFree(R.rx * 16 + 8, R.ry * 32 + 16, 20);
      if (s) return s;
    }
    return null;
  }
  ["findPath"](e, t, i, r, a = 6e4) {
    let n = this.nearestFree(e, t),
      o = this.nearestFree(i, r);
    if (!n || !o) return null;
    [e, t] = n;
    [i, r] = o;
    if (e === i && t === r) return [[i, r]];
    let l = (f, g) => f * 100003 + g,
      h = new PS(),
      c = new Map([[l(e, t), 0]]),
      u = new Map(),
      d = (f, g) => {
        let m = Math.abs(f - i),
          y = Math.abs(g - r);
        return m + y + (Math.SQRT2 - 2) * Math.min(m, y);
      };
    h.push([d(e, t), e, t]);
    let p = 0;
    for (; h.size && p++ < a;) {
      let [, f, g] = h.pop();
      if (f === i && g === r) {
        let m = [[f, g]],
          y = l(f, g);
        for (; u.has(y);) {
          let b = u.get(y);
          m.push(b);
          y = l(b[0], b[1]);
        }
        return m.reverse();
      }
      let x = c.get(l(f, g));
      for (let m = -1; m <= 1; m++)
        for (let y = -1; y <= 1; y++) {
          if (!m && !y) continue;
          let b = f + m,
            _ = g + y;
          if (
            this.blocked(b, _) ||
            (m && y && (this.blocked(f + m, g) || this.blocked(f, g + y)))
          )
            continue;
          let S = x + (m && y ? Math.SQRT2 : 1),
            T = l(b, _);
          if (S < (c.get(T) ?? 1e9)) {
            c.set(T, S);
            u.set(T, [f, g]);
            h.push([S + d(b, _), b, _]);
          }
        }
    }
    return null;
  }
  ["dispose"]() {
    this.scene.remove(this.group);
    for (let t of [...this.built.keys()]) this.drop(t);
    for (let t of [...this.custom.keys()]) this.removeCustom(t);
    for (let t of this.mats.values()) t.dispose();
    this.mats.clear();
    for (let t of this.sprites) Od(t.id);
  }
};
var PS = class {
  constructor() {
    this.a = [];
  }
  get ["size"]() {
    return this.a.length;
  }
  ["push"](e) {
    let i = this.a;
    i.push(e);
    let r = i.length - 1;
    for (; r > 0;) {
      let a = (r - 1) >> 1;
      if (i[a][0] <= i[r][0]) break;
      [i[a], i[r]] = [i[r], i[a]];
      r = a;
    }
  }
  ["pop"]() {
    let t = this.a,
      i = t[0],
      r = t.pop();
    if (t.length) {
      t[0] = r;
      let a = 0;
      for (;;) {
        let s = 2 * a + 1,
          n = s + 1,
          o = a;
        if (s < t.length && t[s][0] < t[o][0]) {
          o = s;
        }
        if (n < t.length && t[n][0] < t[o][0]) {
          o = n;
        }
        if (o === a) break;
        [t[o], t[a]] = [t[a], t[o]];
        a = o;
      }
    }
    return i;
  }
};
var DS = 0.5;
var NS = class {
  constructor(stage) {
    this.stage = stage;
    this.enabled =
      new URLSearchParams(location.search).get("effectRenderer") !== "v1";
  }
  ["meshGeometry"](e) {
    let bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(e.p), 3),
    );
    bufferGeometry.setAttribute(
      "uv",
      new BufferAttribute(new Float32Array(e.u), 2),
    );
    bufferGeometry.setIndex(e.i);
    return bufferGeometry;
  }
  ["stepMesh"](e, t, i, r, a, s) {
    let { m: o, sh, pr, mesh } = t,
      u = pr.tr || {},
      d = e.e,
      p = e.loop || e.opt.to ? i % (d.dur || 500) : i,
      f = u.v;
    if (
      f &&
      f.length > 1 &&
      (p < f[0][0] || p > f.at(-1)[0] || !s(f, p, [1])[0])
    ) {
      o.visible = false;
      return;
    }
    o.visible = true;
    let g = pr.off || [0, 0, 0],
      x = s(u.p, p, [0, 0, 0]),
      m = s(u.o, p, [0, 0, 0]),
      y = g[0] + x[0] + m[0],
      b = g[1] + x[1] + m[1],
      _ = g[2] + x[2] + m[2],
      S = s(u.r, p, [0])[0],
      T = s(u.s, p, [1, 1, 1]),
      [A, v, M, L] = s(u.c, p, [255, 255, 255, 255], true),
      I = Math.cos(S),
      D = Math.sin(S),
      V = DS * (e.opt.scale || 1),
      R = e.opt.flat ? 0.45 : 1,
      z = V * I * T[0],
      J = V * (-0.5 * D * T[0]) * R,
      H = 0.005 * D * T[0],
      Z = 0,
      Y = V * 0.866 * T[1] * R,
      j = 0.002 * T[1],
      $ = V * -D * T[2],
      Ue = V * (-0.5 * I * T[2]) * R,
      de = 0.005 * I * T[2],
      tt = e.opt.actor ? e.h : 4,
      ke = r + V * y,
      K = -a - tt + V * (0.866 * b - 0.5 * _) * R,
      ae = a * WORLD_SCALE + 6 + 0.01 * (0.5 * _ + 0.2 * b);
    o.matrixAutoUpdate = false;
    o.matrix.set(z, Z, $, ke, J, Y, Ue, K, H, j, de, ae, 0, 0, 0, 1);
    o.matrixWorldNeedsUpdate = true;
    let se = sh.f.length,
      Re = sh.iv > 1 ? sh.iv : 600,
      ze = Math.floor(i / Math.max(30, Re / se)) % se,
      [fe, et, ie, te] = sh.f[ze] || sh.f[0],
      array = o.geometry.attributes.uv.array,
      userData = o.geometry.userData;
    if (
      userData.uvF !== ze ||
      userData.uvS !== sh ||
      userData.uvM !== mesh ||
      userData.uvA !== array
    ) {
      userData.uvF = ze;
      userData.uvS = sh;
      userData.uvM = mesh;
      userData.uvA = array;
      for (let _e = 0; _e < mesh.u.length; _e += 2)
        ((array[_e] = (fe + mesh.u[_e] * ie) / sh.w),
          (array[_e + 1] = (et + mesh.u[_e + 1] * te) / sh.h));
      o.geometry.attributes.uv.needsUpdate = true;
    }
    o.material.color.setRGB(v / 255, M / 255, L / 255);
    o.material.opacity = Math.max(0, Math.min(1, A / 255)) * (e.opt.alpha || 1);
  }
};
window.setClawAdj = setClawTransform;
window.setWeaponScale = setAttachmentScale;
window.setWeaponAdj = setAttachmentTransform;
window.setCharPitch = setCharacterPitch;
var ls = 0.5;
var US = 260;
var OS = [0, 25, 50, 100, 150];
var FS = {
  0: ["空手", ""],
  1: ["暗器", ""],
  2: ["单手类", "剑"],
  3: ["单手类", "刀"],
  4: ["弓", ""],
  5: ["双手类", "棍"],
  6: ["枪", ""],
  7: ["双刀", ""],
  8: ["双手类", "锡杖"],
  9: ["单手类", "笔"],
  10: ["琴", ""],
  11: ["爪", ""],
  12: ["单手类", ""],
  13: ["灵剑", ""],
  14: ["双持匕首", ""],
};
var BS = {
  1338: 83,
  1337: 85,
  1339: 87,
  1340: 86,
  1974: 732,
};
var zS = {
  1338: {
    skill: 83,
    phase: "persist",
  },
  1337: {
    skill: 85,
    phase: "target",
  },
  1339: {
    skill: 87,
    phase: "burst",
  },
  1340: {
    skill: 86,
    phase: "burst",
  },
  81: {
    skill: 81,
    phase: "target",
  },
};
var Gf = {};
var Hf = {};
for (let [e, [t, i]] of Object.entries(FS)) ((Hf[e] = t), (Gf[e] = i));
var WorldRenderer = class {
  constructor(host, game, index, r) {
    this.game = game;
    this.index = index;
    this.mapIndex = r || {};
    this.host = host;
    this.P = game.player;
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.setQuality(
      localStorage.getItem("jx2web.quality") || (La ? "mid" : "high"),
      true,
    );
    host.appendChild(this.renderer.domElement);
    this.renderer.domElement.className = "gl";
    this.renderer.domElement.addEventListener("webglcontextlost", (u) => {
      u.preventDefault();
      host.classList.add("map-loading");
    });
    this.renderer.domElement.addEventListener("webglcontextrestored", () => {
      host.classList.remove("map-loading");
    });
    this.labels = document.createElement("canvas");
    this.labels.className = "labels";
    host.appendChild(this.labels);
    this.lctx = this.labels.getContext("2d");
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(1315086);
    this.scene.add(new THREE.HemisphereLight(16777215, 10061943, 2.1));
    let s = new THREE.DirectionalLight(16777215, 1.4);
    s.position.set(-300, 500, 900);
    this.scene.add(s);
    this.camera = new THREE.OrthographicCamera(-100, 100, 100, -100, 1, 6e5);
    this.camera.position.z = 3e5;
    let n = 1;
    try {
      n = +localStorage.getItem("jx2-camera-zoom") || 1;
    } catch {}
    this.cam = {
      x: 0,
      y: 0,
      zoom: Math.min(3, Math.max(La ? 0.75 : 0.6, n)),
      follow: true,
    };
    this.map = null;
    this.mapId = 0;
    this.mapView = null;
    this.fallback = this.makeFallback();
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(16, 20, 40),
      new THREE.MeshBasicMaterial({
        color: 16765024,
        transparent: true,
        opacity: 0.9,
        depthTest: false,
      }),
    );
    this.ring.scale.y = 0.5;
    this.ring.visible = false;
    this.ring.renderOrder = 5;
    this.scene.add(this.ring);
    this.mark = new THREE.Mesh(
      new THREE.RingGeometry(6, 9, 24),
      new THREE.MeshBasicMaterial({
        color: 16777215,
        transparent: true,
        opacity: 0.85,
        depthTest: false,
      }),
    );
    this.mark.scale.y = 0.5;
    this.mark.visible = false;
    this.mark.renderOrder = 5;
    this.scene.add(this.mark);
    this.dropCell = new THREE.Group();
    let o = new THREE.PlaneGeometry(MAP_CELL_SIZE, MAP_CELL_SIZE / 2),
      l = new THREE.Mesh(
        o,
        new THREE.MeshBasicMaterial({
          color: 6482057,
          transparent: true,
          opacity: 0.3,
          depthTest: false,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      ),
      h = new THREE.LineSegments(
        new THREE.EdgesGeometry(o),
        new THREE.LineBasicMaterial({
          color: 16768866,
          transparent: true,
          opacity: 0.95,
          depthTest: false,
        }),
      );
    this.dropCell.add(l, h);
    this.dropCell.visible = false;
    this.dropCell.renderOrder = 50;
    l.renderOrder = h.renderOrder = 50;
    this.scene.add(this.dropCell);
    this.shadowTex = new THREE.TextureLoader().load(
      assetImageUrl("assets/tex/shadow.png"),
    );
    this.shadowGeo = new THREE.PlaneGeometry(1, 1);
    this.shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: true,
      color: 0,
    });
    this.npcs = new Map();
    this.selected = 0;
    this.path = null;
    this.lastT = performance.now();
    this.frame = 0;
    this.here = [];
    this.hover = 0;
    this.P.mapBuilds ||= [];
    this.pos = {
      x: this.P.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      y: this.P.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
    };
    this.player = Object.assign(new CharacterModel(), {
      castShadow: true,
      iso: true,
    });
    this.scene.add(this.player.group);
    this.onPick = () => {};
    this.onGround = () => {};
    this.onArrive = null;
    this.onTrap = null;
    this.lastTrap = null;
    this.horse = null;
    this.combat = null;
    this.floats = [];
    this.sfxList = [];
    this.atkBusy = 0;
    this.effectV2 = new NS(this);
    game.on("hit", (u) => this.onHit(u));
    game.on("pdie", () => {
      this.combat = null;
      this.path = null;
      this.mark.visible = false;
      this.playerAnim("die", true);
    });
    game.on("revive", () => {
      this.curAnim = null;
      this.playerAnim("stand", true).then(() => this.reactAnim("爬起", true));
    });
    game.on("look", () => this.refreshLook());
    game.on("action", () => this.applyAction());
    this.bind();
    this.resize();
    let c = () => {
      clearTimeout(this._resizeA);
      clearTimeout(this._resizeB);
      this._resizeA = setTimeout(() => this.resize(), 40);
      this._resizeB = setTimeout(() => this.resize(), 420);
    };
    addEventListener("resize", c);
    addEventListener("orientationchange", c);
    window.visualViewport?.addEventListener("resize", c);
    window.visualViewport?.addEventListener("scroll", c);
    this.loadPlayer(
      this.P.look || {
        type: "标准男主角",
        head: 0,
        body: 0,
        lower: 0,
      },
    );
    fetch("assets/actiontab.json")
      .then((u) => (u.ok ? u.json() : null))
      .then((actTab) => {
        this.actTab = actTab;
      })
      .catch(() => {});
    this.loadSfx();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }
  ["makeFallback"]() {
    let t = document.createElement("canvas");
    t.width = t.height = 128;
    let i = t.getContext("2d");
    i.fillStyle = "#34452a";
    i.fillRect(0, 0, 128, 128);
    i.strokeStyle = "rgba(255,255,255,.08)";
    i.strokeRect(0, 0, 128, 128);
    let r = new THREE.CanvasTexture(t);
    r.wrapS = r.wrapT = THREE.RepeatWrapping;
    r.repeat.set(1e3, 1e3);
    r.colorSpace = THREE.SRGBColorSpace;
    let a = new THREE.Mesh(
      new THREE.PlaneGeometry(128e3, 128e3),
      new THREE.MeshBasicMaterial({
        map: r,
      }),
    );
    a.position.z = -60;
    a.visible = false;
    this.scene.add(a);
    return a;
  }
  setQuality(quality, t = false) {
    let r = {
      low: {
        fps: 20,
        ratio: 1,
      },
      mid: {
        fps: 30,
        ratio: 1.25,
      },
      high: {
        fps: 60,
        ratio: 2,
      },
    };
    if (!r[quality]) {
      quality = "mid";
    }
    this.quality = quality;
    this.qcfg = r[quality];
    this.rscale = 1;
    try {
      localStorage.setItem("jx2web.quality", quality);
    } catch {}
    this.activityAt = performance.now();
    if (t) {
      this.renderer.setPixelRatio(
        Math.min(devicePixelRatio || 1, this.qcfg.ratio),
      );
      this.drs = {
        t: performance.now(),
        frames: 0,
      };
      for (let a of ["pointerdown", "keydown", "wheel", "touchstart"])
        addEventListener(
          a,
          () => {
            this.activityAt = performance.now();
          },
          {
            passive: true,
            capture: true,
          },
        );
      navigator
        .getBattery?.()
        .then((a) => {
          let n = () => {
            this.lowBattery = a.level < 0.2 && !a.charging;
          };
          n();
          a.addEventListener("levelchange", n);
          a.addEventListener("chargingchange", n);
        })
        .catch(() => {});
    } else this.applyScale();
  }
  ["applyScale"]() {
    let t = Math.min(devicePixelRatio || 1, this.qcfg.ratio) * this.rscale;
    if (Math.abs(t - this.renderer.getPixelRatio()) > 0.01) {
      this.renderer.setPixelRatio(t);
      this.resize();
    }
  }
  tooSoon(_lastDraw) {
    let i = performance.now(),
      r =
        this.path ||
        this.joy ||
        this.combat ||
        this.atkBusy > i ||
        this.channelUntil > i ||
        this.P.dead ||
        (this.sfxList?.length || 0) > 0 ||
        this.curAnim === "attack",
      a = this.qcfg.fps;
    if (this.lowBattery) {
      a = Math.min(a, 20);
    }
    if (!r && i - this.activityAt > 2e4) {
      a = Math.min(a, 10);
    } else {
      if (!r && i - this.activityAt > 8e3) {
        a = Math.min(a, 20);
      }
    }
    if (this._lastDraw && _lastDraw - this._lastDraw < 1e3 / a - 2) return true;
    this._lastDraw = _lastDraw;
    let s = this.drs;
    s.frames++;
    if (i - s.t > 2500) {
      let n = (s.frames * 1e3) / (i - s.t);
      s.t = i;
      s.frames = 0;
      if (a >= 20 && !document.hidden) {
        if (n < a * 0.8 && this.rscale > 0.6) {
          this.rscale = Math.max(0.6, this.rscale - 0.1);
          this.applyScale();
        } else {
          if (n > a * 0.95 && this.rscale < 1) {
            this.rscale = Math.min(1, this.rscale + 0.05);
            this.applyScale();
          }
        }
      }
    }
    return false;
  }
  resize() {
    let clientWidth = this.host.clientWidth,
      clientHeight = this.host.clientHeight;
    if (!clientWidth || !clientHeight) return;
    this.renderer.setSize(clientWidth, clientHeight);
    let r = this.renderer.getPixelRatio();
    this.labels.width = clientWidth * r;
    this.labels.height = clientHeight * r;
    this.labels.style.width = clientWidth + "px";
    this.labels.style.height = clientHeight + "px";
    this.vw = clientWidth;
    this.vh = clientHeight;
    this.applyCamera();
  }
  async previewImage(e = 220, t = 320) {
    let lastLookFiles = this.lastLookFiles,
      a = this.pc;
    if (!lastLookFiles || !a) return this.previewCache || "";
    if (!this.prev) {
      let h = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      });
      h.setPixelRatio(2);
      h.setSize(e, t);
      h.setClearColor(0, 0);
      let c = new THREE.Scene();
      c.add(new THREE.HemisphereLight(16777215, 11180424, 2.4));
      let u = new THREE.DirectionalLight(16777215, 1.6);
      u.position.set(-300, 500, 900);
      c.add(u);
      let d = new THREE.OrthographicCamera(
        -e / 2,
        e / 2,
        t / 2,
        -t / 2,
        1,
        5e3,
      );
      d.position.z = 2e3;
      let characterModel = new CharacterModel();
      characterModel.group.rotation.y = Math.PI;
      c.add(characterModel.group);
      this.prev = {
        r: h,
        sc: c,
        cam: d,
        chr: characterModel,
        sig: "",
      };
    }
    let prev = this.prev,
      n = JSON.stringify(lastLookFiles) + this.game.player.equip.weapon?.idx,
      mounted = this.P.mounted;
    if (n !== prev.sig) {
      prev.sig = n;
      this.P.mounted = false;
      let h = this.animCandidates("stand").find((c) => a.anims[c]);
      this.P.mounted = mounted;
      await prev.chr.setParts(lastLookFiles.parts);
      await prev.chr.setAttachments(lastLookFiles.att);
      await prev.chr.play(h ? a.anims[h] : null);
    }
    let l = (t * 0.86) / 175;
    prev.chr.group.scale.set(l, l, l);
    prev.chr.group.position.set(0, -t * 0.45, 0);
    prev.chr.update(0);
    prev.r.render(prev.sc, prev.cam);
    return (this.previewCache = prev.r.domElement.toDataURL("image/png"));
  }
  async ["avatarImage"](e) {
    let i = (this._av ||= {});
    if (i[e]) return i[e];
    let r = this.index.chars[e];
    if (!r) return "";
    if (!this._avr) {
      let h = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      });
      h.setPixelRatio(2);
      h.setSize(120, 120);
      h.setClearColor(0, 0);
      let c = new THREE.Scene();
      c.add(new THREE.HemisphereLight(16777215, 11180424, 2.4));
      let u = new THREE.DirectionalLight(16777215, 1.6);
      u.position.set(-300, 500, 900);
      c.add(u);
      this._avr = {
        r: h,
        sc: c,
        cam: new THREE.OrthographicCamera(-60, 60, 60, -60, 1, 5e3),
      };
      this._avr.cam.position.z = 2e3;
    }
    let _avr = this._avr,
      characterModel = new CharacterModel();
    characterModel.group.rotation.y = Math.PI;
    _avr.sc.add(characterModel.group);
    await characterModel.setParts(
      ["head", "body", "lower"].map((h) => r.parts[h][0]?.file).filter(Boolean),
    );
    let n = r.anims.空手普通站立 || Object.values(r.anims)[0];
    await characterModel.play(n);
    characterModel.update(0);
    let o = 1.2,
      l = r.height * 1.35;
    characterModel.group.scale.set(o, o, o);
    characterModel.group.position.set(0, 54 - l * o, 0);
    characterModel.update(0);
    await new Promise((h) => setTimeout(h, 700));
    _avr.r.render(_avr.sc, _avr.cam);
    _avr.sc.remove(characterModel.group);
    return (i[e] = _avr.r.domElement.toDataURL("image/png"));
  }
  ["applyCamera"]() {
    let t = this.vw / 2 / this.cam.zoom,
      i = this.vh / 2 / this.cam.zoom;
    Object.assign(this.camera, {
      left: -t,
      right: t,
      top: i,
      bottom: -i,
    });
    this.camera.updateProjectionMatrix();
    this.camera.position.x = this.cam.x;
    this.camera.position.y = -this.cam.y;
  }
  ["setZoom"](e) {
    this.cam.zoom = Math.min(3, Math.max(La ? 0.75 : 0.6, +e || 1));
    try {
      localStorage.setItem("jx2-camera-zoom", String(this.cam.zoom));
    } catch {}
    this.applyCamera();
    this.syncSoon();
    this.onZoom?.(this.cam.zoom);
    return this.cam.zoom;
  }
  async loadPlayer(e) {
    let i = this.index.chars[e.type] || Object.values(this.index.chars)[0];
    this.P.look = e;
    this.pc = i;
    this.lookVer = 0;
    await this.refreshLook0(i, e);
    this.curAnim = null;
    let r = ls;
    this.player.group.scale.set(r, r, r);
    this.ph = 175 * r * characterPitchCosine();
    setTimeout(() => this.measureHead(), 300);
    if (this.shadow) {
      this.scene.remove(this.shadow);
    }
    this.shadow = this.makeShadow(i.shadow);
    this.curAnim = null;
    await this.playerAnim("stand", true);
    this.refreshLook();
  }
  ["weaponAnimKey"]() {
    let weapon = this.game.player.equip.weapon,
      i = weapon ? weapon.d : -1,
      r = weapon ? (Hf[i] ?? "单手类") : "空手",
      a = Gf[i] || "";
    if (!Object.keys(this.pc?.anims || {}).some((s) => s.startsWith(r))) {
      r = "单手类";
      a = "";
    }
    return {
      P: r,
      sub: a,
    };
  }
  ["skillClips"](e, t = "burst", i = 0) {
    if (!e || !this.pc) return [];
    let a = !!this.P.mounted,
      s =
        t === "end"
          ? (a ? e.aniEndH : e.aniEnd) || []
          : (a && e.aniH?.length ? e.aniH : e.ani) || [];
    if (!s.length) return [];
    let n = s.join(",");
    if (n.includes("|")) {
      let p = n.split("|").map((g) =>
          g
            .split(",")
            .map((x) => x.replace(/^:/, ""))
            .filter(Boolean),
        ),
        { sub } = this.weaponAnimKey();
      s = p.find((g) => sub && g.some((x) => x.includes(sub))) || p[0];
    } else {
      s = s.map((g) => g.replace(/^:/, ""));
      let { sub } = this.weaponAnimKey(),
        f = s.filter((g) => /\((刀|棍|剑|笔|枪|弓)\)/.test(g));
      if (f.length) {
        s = [f.find((g) => sub && g.includes("(" + sub + ")")) || f[0]];
      } else {
        if (e.type === "-1" && s.length > 1) {
          s = [s[i % s.length]];
        }
      }
    }
    let o = this.index.skillAnims?.[this.pc.skeleton] || {},
      anims = this.pc.anims,
      { P, sub } = this.weaponAnimKey(),
      u = a ? "骑马" + P : P,
      d = [];
    for (let p of s) {
      if (p.startsWith("*")) {
        let x = Object.keys(anims).filter(
            (y) =>
              y.startsWith(u) &&
              y.endsWith(p.slice(1)) &&
              (a || !y.startsWith("骑马")),
          ),
          m =
            x.find((y) => sub && y.startsWith(u + sub)) ||
            x.find((y) => y === u + p.slice(1)) ||
            x[0];
        if (m) {
          d.push({
            name: m,
            file: anims[m],
          });
        }
        continue;
      }
      let f = p,
        g = o[p] || anims[p];
      if (!g) {
        let x = [
          p.replace(/\(.*\)$/, ""),
          p.replace(/攻击0[0-9]$/, "攻击01"),
          p.replace(/攻击0[0-9]$/, "攻击00"),
          p.replace(/攻击\d+$/, "暴击"),
          p.replace(/^骑马/, ""),
        ];
        for (let m of x)
          if (m !== p && (o[m] || anims[m])) {
            f = m;
            g = o[m] || anims[m];
            break;
          }
      }
      if (g) {
        d.push({
          name: f,
          file: g,
        });
      }
    }
    return d;
  }
  async ["playSkill"](e, t = 0, i = 0) {
    let a = this.skillClips(e, "burst", i),
      s = this.skillClips(e, "end", i);
    if (!a.length) return 0;
    if (this.P.sit) {
      this.game.setSit(false);
    }
    this.curAnim = "attack";
    let n = (this.animVer = (this.animVer || 0) + 1);
    this.channelUntil = e?.type === "10" && t > 2e3 ? performance.now() + t : 0;
    this.channelClip = this.channelUntil ? a.at(-1).file : null;
    this.channelEnd = this.channelUntil ? s : [];
    this.seq = this.channelUntil ? a.slice(1) : [...a.slice(1), ...s];
    await this.player.play(a[0].file, true);
    let anim = this.player.anim,
      l = anim ? anim.ms * (anim.nf - 1) : 600;
    this.player.rate = Math.min(
      4,
      Math.max(
        0.05,
        ((e.aniSpd || 100) / 100) *
          Math.max(0.5, (this.game.stats().speed || 100) / 100),
      ),
    );
    if (n !== this.animVer) return l;
    if (this.P.mounted && this.horse) {
      let h = this.index.horse?.anims?.[a[0].name];
      if (h) {
        await this.horse.play(h);
        this.horse.t = this.player.t;
      }
    }
    return l;
  }
  actRow() {
    let actTab = this.actTab;
    if (!actTab) return null;
    let weapon = this.game.player.equip.weapon,
      r = weapon ? decodeGbk(this.game.equipInfo(weapon)?.w || "") : "空手",
      a = this.P.mounted ? actTab.m : actTab.u;
    if (a[r]) return a[r];
    let s = r.replace(/\d+[a-z]*$/, ""),
      n = Object.keys(a).find((o) => o.startsWith(s) && s);
    return (n && a[n]) || a.空手 || null;
  }
  ["fighting"]() {
    return performance.now() < (this.fightUntil || 0);
  }
  ["animCandidates"](e) {
    let i = this.actRow(),
      r = [];
    if (i) {
      if (e === "stand") {
        r.push(
          ...(this.fighting()
            ? [i.战斗站立, i.警戒站立, i.普通站立]
            : [i.普通站立, i.警戒站立, i.战斗站立]),
        );
      } else {
        if (e === "walk") {
          r.push(i.行走);
        } else {
          if (e === "run") {
            r.push(i.奔跑);
          } else {
            if (e === "attack") {
              r.push(i.攻击1, i.攻击2);
            }
          }
        }
      }
    }
    let a = this.animCandidatesOld(e);
    return [...r.filter(Boolean), ...a];
  }
  animCandidatesOld(e) {
    let { P } = this.weaponAnimKey(),
      weapon = this.game.player.equip.weapon,
      a = Object.keys(this.pc?.anims || {});
    if (this.P.mounted) {
      let l =
          P === "双持匕首" ? (c) => "双持匕首骑马" + c : (c) => "骑马" + P + c,
        h = a
          .filter((c) => c.startsWith("骑马" + P) && c.includes("攻击"))
          .sort();
      return (
        {
          stand: [l("站立"), l("战斗站立"), "骑马空手站立"],
          walk: [l("行走"), "骑马空手行走"],
          run: [l("奔跑"), "骑马空手奔跑"],
          attack: h.length
            ? h
            : a.filter((c) => c.startsWith("骑马空手") && c.includes("攻击")),
        }[e] || []
      );
    }
    let s = this.weaponAnimKey().sub,
      n = a
        .filter(
          (l) => l.includes(P) && l.includes("攻击") && !l.includes("骑马"),
        )
        .sort();
    if (s && n.some((l) => l.includes(P + s))) {
      n = n.filter((l) => l.includes(P + s));
    }
    let o = [
      ...n,
      ...a
        .filter(
          (l) =>
            l.startsWith("空手") && l.includes("攻击") && !l.includes("骑马"),
        )
        .sort(),
    ];
    return (
      {
        stand: [P + "普通站立", P + "战斗站立", P + "站立", "空手普通站立"],
        walk: [P + "行走", "空手行走"],
        run: [P + "奔跑", "空手奔跑"],
        attack: o,
      }[e] || []
    );
  }
  async ["refreshLook0"](e, t) {
    await this.player.setParts(
      ["head", "body", "lower"]
        .map((r) => e.parts[r][t[r] || 0]?.file)
        .filter(Boolean),
    );
  }
  async ["playerAnim"](curAnim, t, i = 0) {
    if (!this.pc || (this.curAnim === curAnim && !t)) return;
    this.curAnim = curAnim;
    this.player.rate = 1;
    {
      let gameAudio = window.gameAudio,
        l = this.P.look?.type;
      if (gameAudio) {
        gameAudio.stepsTo(
          l,
          curAnim === "walk" || curAnim === "run" ? curAnim : null,
        );
        if (curAnim === "die") {
          gameAudio.body(l, "die", 0.9);
        }
      }
    }
    let a = (this.animVer = (this.animVer || 0) + 1);
    if (curAnim === "sit") {
      let o = this.pc.emotes?.坐下;
      if (o) {
        await this.player.play(o, true);
      }
      return;
    }
    if (curAnim === "die") {
      let o =
        this.pc.anims[
          this.actRow()?.死亡 || (this.P.mounted ? "骑马死亡" : "死亡")
        ] || this.pc.anims[this.P.mounted ? "骑马死亡" : "死亡"];
      if (o) {
        await this.player.play(o, true);
      }
      return;
    }
    let s = this.animCandidates(curAnim).filter((o) => this.pc.anims[o]),
      n = curAnim === "attack" ? s[i % Math.max(1, s.length)] : s[0];
    if (
      n &&
      (await this.player.play(this.pc.anims[n], curAnim === "attack"),
      a === this.animVer && this.P.mounted && this.horse)
    ) {
      let o = this.index.horse?.anims?.[n];
      if (o) {
        await this.horse.play(o);
        this.horse.t = this.player.t;
      }
    }
  }
  async ["emote"](e) {
    let i = this.pc?.emotes?.[e];
    return !i || this.P.mounted
      ? false
      : (this.P.sit && this.game.setSit(false),
        (this.path = null),
        (this.mark.visible = false),
        (this.curAnim = "emote"),
        (this.animVer = (this.animVer || 0) + 1),
        await this.player.play(i, true),
        true);
  }
  moveKind() {
    return this.P.run || this.P.mounted ? "run" : "walk";
  }
  moveSpeed() {
    let t = this.game.moveRates();
    return (
      (this.P.mounted ? t.horse : this.P.run ? t.run : t.walk) *
      18 *
      (1 + (this.game.stats().move || 0) / 100) *
      (this.P.gm?.speed || 1)
    );
  }
  async applyAction() {
    let t = this.P;
    await this.syncHorse();
    if (t.sit) {
      this.path = null;
      this.mark.visible = false;
      await this.playerAnim("sit", true);
    } else {
      await this.playerAnim(this.path ? this.moveKind() : "stand", true);
    }
  }
  async ["syncHorse"]() {
    let t = this.P,
      horse = this.index.horse;
    if (!t.mounted || !horse) {
      if (this.horse) {
        this.horse.group.visible = false;
      }
      return;
    }
    let r = decodeGbk(this.game.horseLabel()),
      a = horse.models[r] || horse.models.马01;
    if (!a) {
      this.game.player.mounted = false;
      return;
    }
    if (!this.horse) {
      this.horse = Object.assign(new CharacterModel(), {
        castShadow: true,
      });
      this.player.group.add(this.horse.group);
    }
    if (this.horseFile !== a) {
      this.horseFile = a;
      await this.horse.setParts([a]);
    }
    this.horse.group.visible = true;
  }
  async ["refreshLook"]() {
    let t = this.pc;
    if (!t) return;
    let game = this.game,
      equip = game.player.equip,
      a = game.player.look || {};
    this.lookup ||= {};
    if (!this.lookup[game.player.look.type]) {
      this.lookup[game.player.look.type] = Object.fromEntries(
        ["head", "body", "lower"].map((M) => [
          M,
          new Map(t.parts[M].map((L) => [L.label, L.file])),
        ]),
      );
    }
    let s = this.lookup[game.player.look.type],
      n = (M) => {
        let I = game.equipInfo(M);
        return I ? decodeGbk(I.w) : "";
      },
      o = (M) => t.parts[M][a[M] || 0]?.file,
      l = game.player.showFashion ? game.player.fashion || {} : {},
      h = (M) => {
        let I = l[M] && game.equipDB?.[l[M]];
        return I ? decodeGbk(I.w) : "";
      },
      c = h("cap") || n(equip.cap),
      u = h("cloth") || n(equip.cloth),
      d = h("shoe"),
      p = n(equip.shoe),
      f = s.head.get(c) || o("head"),
      g = s.body.get(u) || o("body"),
      x = s.lower.get(d) || s.lower.get(p) || o("lower"),
      m = ++this.lookVer;
    await this.player.setParts(
      [
        f,
        g,
        x,
        globalThis.JXGlove?.(game.player.look.type, equip.weapon),
      ].filter(Boolean),
    );
    if (m !== this.lookVer) return;
    let y = equip.weapon && game.equipInfo(equip.weapon),
      b = y ? decodeGbk(y.w) : "",
      _ = this.index.weapons || {},
      S =
        (equip.weapon &&
          (_[b] ||
            _[
              Object.keys(_).find(
                (M) => M.startsWith(b.slice(0, 2)) && /a$/.test(M),
              ) || ""
            ])) ||
        null,
      T = [],
      A = y?.h || 0,
      v =
        equip.weapon?.d === 10
          ? "qin"
          : equip.weapon?.d === 11
            ? "claw"
            : void 0;
    if (A === 1) {
      let M = S?.l || S?.r;
      if (M) {
        T.push({
          file: M,
          bone: "S_HL",
          adj: v,
        });
      }
    } else
      (S?.r &&
        T.push({
          file: S.r,
          bone: "S_HR",
          adj: v,
        }),
        S?.l &&
          (A === 2 || S.l !== S.r) &&
          T.push({
            file: S.l,
            bone: "S_HL",
            adj: v,
          }));
    this.lastLookFiles = {
      parts: [
        f,
        g,
        x,
        globalThis.JXGlove?.(game.player.look.type, equip.weapon),
      ].filter(Boolean),
      att: T,
    };
    await this.player.setAttachments(T);
    this.measureHead();
    await this.syncHorse();
    this.playerAnim(
      !this.curAnim || this.curAnim === "emote" ? "stand" : this.curAnim,
      true,
    );
  }
  makeShadow(e) {
    let i = OS[e] ?? 50;
    if (!i) return null;
    let r = new THREE.Mesh(this.shadowGeo, this.shadowMat),
      a = i * ls * 3.3;
    r.scale.set(a, a * 0.52, 1);
    r.renderOrder = -10;
    r.frustumCulled = false;
    this.scene.add(r);
    return r;
  }
  ["face"](e, t, i) {
    e.rotation.y = Math.atan2(-t, -i);
  }
  async spawnNpc(e) {
    if (this.npcs.has(e.idx)) return;
    let i = this.game.npcTable?.get(e.template)?.cols?.[10],
      r = this.index.npcTemplates?.[e.template] || (i && decodeGbk(i)),
      a = r && this.index.npcs[r],
      s = {
        n: e,
        ch: null,
        info: a,
        ready: false,
        phase: Math.random() * 3e3,
        face: Math.random() * 6.28,
      };
    this.npcs.set(e.idx, s);
    if (!!a)
      try {
        let n = Object.assign(new CharacterModel(), {
          castShadow: true,
          iso: true,
        });
        await n.setParts(a.meshes || [a.mesh]);
        if (!this.npcs.has(e.idx)) return;
        let o = new THREE.Box3();
        for (let c of n.parts)
          (c.geo.computeBoundingBox(), o.union(c.geo.boundingBox));
        let l = Math.max(1, o.max.y - o.min.y),
          h = ls * (a.scale / 60);
        n.group.scale.set(h, h, h);
        n.group.rotation.y = s.face;
        if (a.anims.stand) {
          await n.play(a.anims.stand);
        }
        n.t = s.phase;
        s.ch = n;
        s.ready = true;
        s.h = l * h;
        s.shadow = this.makeShadow(a.shadow);
        this.place(s);
        this.scene.add(n.group);
      } catch {
        s.failed = true;
      }
  }
  ["place"](e) {
    let [i, r] = mapCellToWorld(e.n.fx ?? e.n.x, e.n.fy ?? e.n.y);
    e.sx = i;
    e.sy = r;
    if (e.ch) {
      e.ch.group.position.set(i, -r, r * WORLD_SCALE);
    }
    if (e.shadow) {
      e.shadow.position.set(i + 6, -r - 2, r * WORLD_SCALE - 0.5);
    }
  }
  ["syncNpcs"]() {
    let t = [...this.game.npcs.values()].filter((n) => n.map === this.mapId),
      i = this.cam.x,
      r = this.cam.y;
    t.sort((n, o) => {
      let l = mapCellToWorld(n.x, n.y),
        h = mapCellToWorld(o.x, o.y);
      return (
        (l[0] - i) ** 2 + (l[1] - r) ** 2 - ((h[0] - i) ** 2 + (h[1] - r) ** 2)
      );
    });
    let a = t.slice(0, US),
      s = new Set(a.map((n) => n.idx));
    for (let [n, o] of this.npcs)
      s.has(n) ||
        (o.ch &&
          (this.scene.remove(o.ch.group),
          o.ch.parts.forEach((l) => l.geo.dispose())),
        o.shadow && this.scene.remove(o.shadow),
        this.npcs.delete(n));
    for (let n of a)
      this.npcs.has(n.idx)
        ? this.place(this.npcs.get(n.idx))
        : this.spawnNpc(n);
    this.here = t;
  }
  async setMap(mapId) {
    if (mapId === this.mapId && this.mapLoaded) {
      this.syncNpcs();
      return;
    }
    window.gameAudio?.setMap(mapId);
    this.hideDropCell();
    this.mapId = mapId;
    this.mapLoaded = false;
    this.scene.background = new THREE.Color(1315086);
    if (this.mapView) {
      this.mapView.dispose();
      this.mapView = null;
    }
    for (let [, i] of this.npcs)
      (i.ch &&
        (this.scene.remove(i.ch.group),
        i.ch.parts.forEach((r) => r.geo.dispose())),
        i.shadow && this.scene.remove(i.shadow));
    this.npcs.clear();
    this.path = null;
    this.mark.visible = false;
    if (this.mapIndex[mapId])
      try {
        let i = await fetchAssetJson("assets/maps/" + mapId + ".json");
        if (this.mapId === mapId) {
          this.mapView = new WorldMap(this.scene, i);
          this.fallback.visible = false;
        }
      } catch {
        this.mapView = null;
      }
    if (
      this.mapId === mapId &&
      (this.mapView || (this.fallback.visible = true),
      (this.mapLoaded = true),
      this.P.map === mapId &&
        (this.pos = {
          x: this.P.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
          y: this.P.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        }),
      this.centerOnPlayer(true),
      this.syncNpcs(),
      this.syncPlaced(),
      this.mapView)
    ) {
      this.host.classList.add("map-loading");
      try {
        await this.mapView.ready(
          this.cam.x,
          this.cam.y,
          this.vw / 2 / this.cam.zoom,
          this.vh / 2 / this.cam.zoom,
        );
        if (this.mapId === mapId) {
          let i = this.mapView.groundColor();
          if (i) {
            this.scene.background = i;
          }
        }
      } finally {
        if (this.mapId === mapId) {
          this.host.classList.remove("map-loading");
        }
      }
    }
  }
  ["syncPlaced"]() {
    if (this.mapView)
      for (let t of this.P.mapBuilds || [])
        t.map === this.mapId && this.mapView.placeCustom(t);
  }
  showDropCell(e, t) {
    let [r, a] = mapCellToWorld(e, t);
    this.dropCell.position.set(r, -a, a * WORLD_SCALE + 20);
    this.dropCell.visible = !!this.mapView?.inMap(e, t);
    return this.dropCell.visible;
  }
  ["hideDropCell"]() {
    this.dropCell.visible = false;
  }
  ["centerOnPlayer"](e) {
    let i, r;
    if (this.P.map === this.mapId) [i, r] = [this.pos.x, this.pos.y / 2];
    else {
      let a = [...this.game.npcs.values()].filter((s) => s.map === this.mapId);
      if (!a.length) return;
      i = a.reduce((s, n) => s + mapCellToWorld(n.x, n.y)[0], 0) / a.length;
      r = a.reduce((s, n) => s + mapCellToWorld(n.x, n.y)[1], 0) / a.length;
    }
    if (e) {
      this.cam.x = i;
      this.cam.y = r;
      this.cam.follow = this.P.map === this.mapId;
    }
  }
  select(selected) {
    this.selected = selected;
  }
  interruptCast() {
    if (!(
      this.curAnim !== "attack" &&
      !(this.channelUntil > performance.now()) &&
      !(this.atkBusy > performance.now())
    )) {
      this.castSerial = (this.castSerial || 0) + 1;
      window.gameAudio?.stopCast();
      this.channelUntil = 0;
      this.channelClip = null;
      this.channelEnd = [];
      this.seq = [];
      this.atkBusy = 0;
      for (let t of this.sfxList) t.opt.cast && (t.dur = 0);
      this.curAnim = null;
      this.playerAnim(this.path ? this.moveKind() : "stand", true);
    }
  }
  ["fxOf"](e) {
    let sfxData = this.sfxData;
    if (!sfxData) return null;
    e = BS[e] || e;
    if (sfxData.skills[e]) return sfxData.skills[e];
    let r = (this._fxResolved ||= new Map());
    if (r.has(e)) return r.get(e);
    let a = this.game.skillDeps?.dep || {},
      s = new Set([e]),
      n = [[e, 0]];
    for (; n.length;) {
      let [h, c] = n.shift();
      if (c >= 4) continue;
      let u = a[h];
      if (u) {
        for (let d of [u.next, u.follow, ...(u.sub || [])])
          if (!(!d || d === h || s.has(d))) {
            if (sfxData.skills[d])
              return (r.set(e, sfxData.skills[d]), sfxData.skills[d]);
            s.add(d);
            n.push([d, c + 1]);
          }
      }
    }
    if (!this._owner) {
      this._owner = {};
      for (let [h, c] of Object.entries(a))
        for (let u of [c.next, c.follow, ...(c.sub || [])])
          u && !this._owner[u] && (this._owner[u] = +h);
    }
    let o = this._owner[e],
      l = 0;
    for (; o && l++ < 4;) {
      if (sfxData.skills[o])
        return (r.set(e, sfxData.skills[o]), sfxData.skills[o]);
      o = this._owner[o];
    }
    r.set(e, null);
    return null;
  }
  flightMs(e, t) {
    let r = this.fxOf(e),
      a = t && this.npcs.get(t);
    return !r?.fly?.length || !a || a.sx === void 0
      ? 0
      : Math.round(
          Math.max(
            160,
            Math.min(
              520,
              Math.hypot(a.sx - this.pos.x, a.sy - this.pos.y / 2) * 2.2,
            ),
          ),
        );
  }
  castFx(e, t, i = this.castSerial) {
    {
      let gameAudio = window.gameAudio,
        y = gameAudio?.castToken;
      if (gameAudio?.entry?.(e)) {
        let b = this.game.combat.skillInfo(e)?.delay || 0;
        setTimeout(() => {
          if (i === this.castSerial) {
            gameAudio.skill(e, "fly", 0, 0, y);
            if (!t) {
              gameAudio.skill(e, "target", 0, 0, y);
            }
          }
        }, b);
      }
    }
    let a = this.fxOf(e);
    if (!a) return;
    let combat = this.game.combat,
      n = combat.skillInfo(e),
      o = n?.delay || 0,
      l = n?.s?.mw ? n.delay / n.s.mw : 55.55555555555556,
      h = (this.ph || 88) * 0.5,
      c = (m, y) =>
        m > 30
          ? setTimeout(() => {
              if (i === this.castSerial) {
                y();
              }
            }, m)
          : y(),
      u = () => !this.P.dead && i === this.castSerial,
      d = n?.channel ? Math.max(1, n.missiles || 1) : 1,
      p = n?.channel ? n.channel / d : 0;
    a.b.forEach((m, y) => {
      let _ = a.bw?.[y],
        S = _ > 0 ? _ * l : o;
      for (let T = 0; T < d; T++) {
        let A = S + T * p,
          v = Math.max(0, (n?.channel || 0) - A),
          M = n?.channel ? (d > 1 ? Math.min(p, v) : v) : 0,
          L = this.sfxData?.sfx?.[m]?.dur || 0;
        c(
          A,
          () =>
            u() &&
            this.playSfx(m, this.pos.x, this.pos.y / 2, h, {
              follow: true,
              cast: i,
              attach: a.bp?.[y] || 0,
              loop: M > L,
              ...(M
                ? {
                    ms: Math.max(L, M + 50),
                  }
                : {}),
            }),
        );
      }
    });
    let f = this.flightMs(e, t),
      g = a.m?.type === 0 && a.m?.speed === 0 && !!a.m?.auto,
      x = (m = 0) => {
        if (!u()) return;
        let b = this.pos.x,
          _ = this.pos.y / 2,
          S = t && this.npcs.get(t),
          T = o + m * p,
          A = Math.max(0, (n?.channel || 0) - T),
          v = n?.channel ? (d > 1 ? Math.min(p, A) : A) : 0,
          M = S && S.sx !== void 0,
          L = Math.min(6e5, Math.max(n?.display || 0, n?.persist || 0) * 1e3),
          I = (D) => {
            let R = this.sfxData?.sfx?.[D]?.dur || 0;
            return L > R + 500
              ? {
                  loop: true,
                  ms: L,
                }
              : {};
          };
        if (g)
          for (let D of a.vanish || [])
            this.playSfx(
              D,
              b,
              _,
              0,
              L > 3e3
                ? I(D)
                : {
                    cast: i,
                  },
            );
        if (g && L > 3e3)
          for (let D of a.fly) this.playSfx(D, b, _, h * 0.4, I(D));
        if (M) {
          if (!(g && L > 3e3))
            for (let D of a.fly)
              this.playSfx(D, b, _, h, {
                to: {
                  sx: S.sx,
                  sy: S.sy,
                },
                ms: f || 320,
                cast: i,
              });
          a.t.forEach((D, V) => {
            let z = this.sfxData?.sfx?.[D]?.dur || 0;
            if (v) {
              this.playSfx(D, S.sx, S.sy, (S.h || 70) * 0.5, {
                followNpc: t,
                actor: true,
                attach: a.tp?.[V] || 0,
                cast: i,
                loop: v > z,
                ms: Math.max(z, v + 50),
              });
            }
          });
        } else {
          a.t.forEach((V, R) => {
            if (L > 3e3) {
              this.playStateSfx(
                V,
                b,
                _,
                h * 0.6,
                {
                  follow: true,
                  attach: a.tp?.[R] || 0,
                  stateKey: "self:" + e + ":" + R,
                },
                L,
              );
            } else {
              this.playSfx(V, b, _, h * 0.6, {
                follow: true,
                attach: a.tp?.[R] || 0,
              });
            }
          });
          let D = this.player.group.rotation.y;
          if (!(g && L > 3e3))
            for (let V of a.fly)
              this.playSfx(V, b, _, h, {
                to: {
                  sx: b - Math.sin(D) * 220,
                  sy: _ - Math.cos(D) * 110,
                },
                ms: 400,
              });
        }
      };
    for (let m = 0; m < d; m++) c(o + m * p, () => x(m));
  }
  ["hitFx"](e, t) {
    {
      let gameAudio = window.gameAudio;
      if (gameAudio) {
        gameAudio.skill(e, "target");
        gameAudio.skill(e, "hit");
      }
    }
    let r = this.fxOf(e),
      a = this.npcs.get(t);
    if (!r || !a || a.sx === void 0) return;
    let s = e + ":" + t,
      n = performance.now();
    this._tfx ||= new Map();
    if (n - (this._tfx.get(s) || 0) < 700) return;
    this._tfx.set(s, n);
    let o = this.game.combat.skillInfo(e),
      l = o?.channel && this.channelUntil > n ? [] : r.t,
      h = r.m?.type === 0 && r.m?.speed === 0 && !!r.m?.auto,
      c = Math.max(o?.display || 0, o?.persist || 0) * 1e3,
      u = (a.h || 70) * 0.5;
    l.forEach((d, p) => {
      let g = {
        followNpc: t,
        actor: true,
        attach: r.tp?.[p] || 0,
      };
      if (c) {
        this.playStateSfx(
          d,
          a.sx,
          a.sy,
          u,
          {
            ...g,
            stateKey: "target:" + e + ":" + t + ":" + p,
          },
          c,
        );
      } else {
        this.playSfx(d, a.sx, a.sy, u, {
          ...g,
          cast: this.castSerial,
        });
      }
    });
    for (let d of [...r.hit, ...(h ? [] : r.vanish || [])])
      this.playSfx(d, a.sx, a.sy, u, {
        followNpc: t,
        actor: true,
        cast: this.castSerial,
      });
    if (o?.attack && r.p.length) {
      let d = Math.max(...r.p.map((p) => this.sfxData?.sfx?.[p]?.dur || 1), c);
      r.p.forEach((p, f) =>
        this.playStateSfx(
          p,
          a.sx,
          a.sy,
          u,
          {
            followNpc: t,
            actor: true,
            attach: r.pp?.[f] || 0,
            stateKey: "persist:" + e + ":" + t + ":" + f,
          },
          d,
        ),
      );
    }
  }
  ["castSpeed"]() {
    return Math.min(4, Math.max(0.5, (this.game.stats().speed || 100) / 100));
  }
  async attackAnim(e, t = 0, i = 0, r = 0) {
    this.fightUntil = performance.now() + 7e3;
    let s = this.game.skillTable?.get(e),
      n =
        /\([^)]*(?:Tử|Tö)[^)]*\)/i.test(decodeLegacyText(s?.name || "")) ||
        /\([^)]*Tö[^)]*\)/i.test(s?.name || ""),
      o = n
        ? this.castSerial || (this.castSerial = 1)
        : (this.castSerial = (this.castSerial || 0) + 1),
      gameAudio = window.gameAudio,
      h = n ? gameAudio?.castToken : gameAudio?.beginCast();
    this.castFx(e, i, o);
    gameAudio?.skill(e, "burst", 0, r, h);
    let c = await this.playSkill(s, r, t);
    if (c) return Math.max(200, Math.min(750, c * 0.5));
    if (s && s.target !== 2) {
      let { P } = this.weaponAnimKey(),
        d = [P + "暴击", "空手暴击"].find((p) => this.pc.anims[p]);
      if (d) {
        this.curAnim = "attack";
        this.animVer = (this.animVer || 0) + 1;
        this.seq = [];
        let p = this.castSpeed();
        this.player.rate = p;
        await this.player.play(this.pc.anims[d], true);
        this.player.rate = p;
        return Math.round(400 / p);
      }
    }
    this.playerAnim("attack", true, t);
    this.player.rate = this.castSpeed();
    return Math.round(380 / this.castSpeed());
  }
  ["npcPlay"](e, t, i = false) {
    if (!e.ch || e.curAnim === t) return;
    let a = e.info?.anims?.[t] || (t === "run" ? e.info?.anims?.walk : null);
    if (a) {
      {
        let gameAudio = window.gameAudio;
        if (
          gameAudio &&
          (t === "attack" || t === "attack2" || t === "hit" || t === "die")
        ) {
          gameAudio.npc(
            e.n.template,
            t === "attack2" || t === "attack" ? "atk" : t,
            Math.hypot(
              e.n.x - this.pos.x / MAP_CELL_SIZE,
              e.n.y - this.pos.y / MAP_CELL_SIZE / 1,
            ),
          );
        }
      }
      e.curAnim = t;
      e.ch.play(a, i);
    }
  }
  onHit(e) {
    if (e.miss) {
      if (e.to === "player")
        (this.addFloat(
          this.pos.x,
          this.pos.y / 2,
          (this.ph || 88) + 10,
          "Né tránh",
          "#7fe0ff",
          15,
        ),
          this.reactAnim("闪避"));
      else {
        let r = this.npcs.get(e.idx);
        if (r && r.sx !== void 0) {
          this.addFloat(r.sx, r.sy, (r.h || 70) + 6, "Trượt", "#cfcfcf", 14);
        }
      }
      return;
    }
    if (e.to === "player") {
      this.addFloat(
        this.pos.x,
        this.pos.y / 2,
        (this.ph || 88) + 10,
        "-" + e.dmg,
        "#ff5a4a",
        15,
      );
      this.reactAnim(Math.random() < 0.2 ? "格档" : "被击");
      return;
    }
    this._lastCrit = !!e.crit;
    if (e.skill) {
      this.hitFx(e.skill, e.idx);
    }
    let i = this.npcs.get(e.idx);
    if (!(!i || i.sx === void 0)) {
      this.addFloat(
        i.sx,
        i.sy,
        (i.h || 70) + 6,
        e.crit ? e.dmg + "!" : String(e.dmg),
        e.crit ? "#ffd23a" : "#ffffff",
        e.crit ? 20 : 15,
      );
      if (!i.n.mon?.dead && i.curAnim !== "attack") {
        i.curAnim = null;
        this.npcPlay(i, "hit", true);
      }
    }
  }
  async ["reactAnim"](e, t = false) {
    let r = this.actRow(),
      a = r?.[e],
      s = a && this.pc?.anims?.[a];
    if (!(
      !s ||
      this.P.sit ||
      (this.P.dead && !t) ||
      (!t &&
        (this.curAnim === "attack" ||
          this.curAnim === "react" ||
          this.curAnim === "emote"))
    )) {
      this.curAnim = "react";
      this.animVer = (this.animVer || 0) + 1;
      this.seq = [];
      this.player.rate = 1;
      await this.player.play(s, true);
    }
  }
  ["addFloat"](e, t, i, r, a, s) {
    this.floats.push({
      sx: e,
      sy: t,
      h: i,
      text: r,
      color: a,
      size: s,
      t: performance.now(),
    });
    if (this.floats.length > 40) {
      this.floats.shift();
    }
  }
  ["loadSfx"]() {
    return (this._sfx ||= fetch("assets/sfx.json")
      .then((t) => (t.ok ? t.json() : null))
      .catch(() => null)
      .then((sfxData) => {
        this.sfxData = sfxData;
        return sfxData;
      }));
  }
  ["sfxTex"](e) {
    let i = (this._sfxTex ||= new Map()),
      r = i.get(e);
    if (!r) {
      r = new THREE.TextureLoader().load(
        assetImageUrl("assets/spr/" + e + ".png"),
      );
      r.flipY = false;
      r.magFilter = r.minFilter = THREE.LinearFilter;
      r.generateMipmaps = false;
      r.colorSpace = THREE.SRGBColorSpace;
      i.set(e, r);
    }
    return r;
  }
  async playSfx(e, t, i, r = 40, a = {}) {
    let n = this.sfxData || (await this.loadSfx()),
      o = n?.sfx?.[e];
    if (!o) return;
    let l = performance.now(),
      h = a.ms || o.dur || 500,
      c = [];
    if (o.v2) return this.playSfx2(n, o, e, t, i, r, a, l, h);
    for (let u = 0; u < o.prims.length; u++) {
      let d = o.prims[u],
        p = n.spr[d.spr];
      if (!p) continue;
      let f = d.mesh && n.meshes?.[d.mesh],
        g = this.sfxTex(d.spr),
        x = new THREE.MeshBasicMaterial({
          map: g,
          transparent: true,
          blending: p.lum < 110 ? THREE.NormalBlending : THREE.AdditiveBlending,
          depthTest: false,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
        m = new THREE.BufferGeometry(),
        y;
      if (f) {
        let _ = f.p.length / 3;
        m.setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(_ * 3), 3),
        );
        m.setAttribute(
          "uv",
          new THREE.BufferAttribute(new Float32Array(f.u), 2),
        );
        m.setIndex(f.i);
        y = {
          kind: "mesh",
          mesh: f,
          spin: d.spin ? d.spin / h : (2 * Math.PI) / 3e3,
        };
      } else
        (m.setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(12), 3),
        ),
          m.setAttribute(
            "uv",
            new THREE.BufferAttribute(new Float32Array(8), 2),
          ),
          m.setIndex([0, 1, 2, 0, 2, 3]),
          (y = {
            kind: "quad",
            ox: 0,
            oy: 0,
            start: 0,
            spin: d.spin ? d.spin / h : 0,
            ground: !!p.round && !a.scale,
          }));
      let b = new THREE.Mesh(m, x);
      b.renderOrder = 8;
      b.frustumCulled = false;
      this.scene.add(b);
      Object.assign(y, {
        m: b,
        sh: p,
        pr: d,
        np: o.prims.length,
        tex: g,
      });
      c.push(y);
    }
    this.sfxList.push({
      name: e,
      meshes: c,
      t0: l,
      dur: h,
      sx: t,
      sy: i,
      h: r,
      opt: a,
      loop: !!a.loop,
    });
  }
  ["playStateSfx"](e, t, i, r, a, s) {
    let o = performance.now(),
      stateKey = a.stateKey,
      h =
        stateKey &&
        this.sfxList.find((u) => u.opt.stateKey === stateKey && u.name === e);
    if (h) {
      let u = this.sfxData?.sfx?.[e]?.dur || 0;
      h.dur = Math.max(h.dur, o - h.t0 + s);
      h.loop ||= s > u;
      return h;
    }
    let c = this.sfxData?.sfx?.[e]?.dur || 0;
    return this.playSfx(e, t, i, r, {
      ...a,
      loop: s > c,
      ms: Math.max(c, s),
    });
  }
  ["syncAuras"](e) {
    if (e < (this._auraAt || 0) || !this.sfxData) return;
    this._auraAt = e + 400;
    let i = (this.auras ||= new Map()),
      r = this.P.buffs || [],
      a = Date.now();
    for (let [s, n] of i)
      if (!r.some((o) => o.id === s && o.until > a)) {
        for (let o of n.f) o.dur = 0;
        i.delete(s);
      }
    for (let s of r) {
      if (s.until <= a || (s.from || 0) > a) continue;
      let n = i.get(s.id),
        o = e + (s.until - a);
      if (n && n.until > e) {
        if (n.persistent && o > n.until + 50) {
          for (let b of n.f)
            ((b.dur = Math.max(b.dur, o - b.t0)), (b.loop = true));
          n.until = o;
        }
        continue;
      }
      let l = zS[s.id],
        h = l ? this.sfxData.skills[l.skill] : this.fxOf(s.id);
      if (!h) continue;
      let c =
          l?.phase ||
          (h.p.length ? "persist" : h.t.length ? "target" : "burst"),
        u = c === "persist" ? h.p : c === "target" ? h.t : h.b,
        d = c === "persist" ? h.pp : c === "target" ? h.tp : h.bp;
      if (!u.length) continue;
      let p = c === "persist",
        f = this.pos.x,
        g = this.pos.y / 2,
        x = (this.ph || 88) * 0.5,
        m = s.until - a,
        y = this.sfxList.length;
      u.forEach((b, _) => {
        let T = this.sfxData.sfx?.[b]?.dur || 800;
        this.playSfx(b, f, g, x, {
          follow: true,
          actor: true,
          receive: true,
          attach: d?.[_] || 0,
          loop: p && m > T,
          ms: p ? Math.max(T, m) : T,
        });
      });
      i.set(s.id, {
        until: e + m,
        persistent: p,
        f: this.sfxList.slice(y),
      });
    }
  }
  trackAt(e, t, i, r) {
    if (!e?.length) return i;
    if (!r && e[0][0] > 0 && t < e[0][0] && i?.length === e[0].length - 1) {
      let c = Math.max(0, t) / e[0][0];
      return i.map((u, d) => u + (e[0][d + 1] - u) * c);
    }
    if (t <= e[0][0] || e.length === 1)
      return r
        ? [24, 16, 8, 0].map((c) => (e[0][1] >>> c) & 255)
        : e[0].slice(1);
    let s = e[e.length - 1];
    if (t >= s[0])
      return r ? [24, 16, 8, 0].map((c) => (s[1] >>> c) & 255) : s.slice(1);
    let n = 1;
    for (; e[n][0] < t;) n++;
    let o = e[n - 1],
      l = e[n],
      h = (t - o[0]) / Math.max(1, l[0] - o[0]);
    if (r) {
      let c = [];
      for (let u = 24; u >= 0; u -= 8) {
        let d = (o[1] >>> u) & 255,
          p = (l[1] >>> u) & 255;
        c.push(d + (p - d) * h);
      }
      return c;
    }
    return o.slice(1).map((c, u) => c + (l[u + 1] - c) * h);
  }
  ["playSfx2"](e, t, i, r, a, s, n, o, l) {
    let c = [];
    for (let u of t.prims) {
      let d = e.spr[u.spr];
      if (!d) continue;
      let p = u.mesh && e.meshes?.[u.mesh],
        f = !!(u.fl & 256) || (!(u.fl & 65792) && d.lum >= 110),
        g = new THREE.MeshBasicMaterial({
          map: this.sfxTex(u.spr),
          transparent: true,
          blending: f ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthTest: !!n.actor,
          depthWrite: false,
          side: THREE.DoubleSide,
          alphaTest: f ? 0 : 0.015,
        }),
        x =
          p && this.effectV2.enabled
            ? this.effectV2.meshGeometry(p)
            : new THREE.BufferGeometry();
      if (p && !this.effectV2.enabled) {
        x.setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(p.p.length), 3),
        );
        x.setAttribute(
          "uv",
          new THREE.BufferAttribute(new Float32Array(p.u), 2),
        );
        x.setIndex(p.i);
      } else {
        if (!p) {
          x.setAttribute(
            "position",
            new THREE.BufferAttribute(new Float32Array(12), 3),
          );
          x.setAttribute(
            "uv",
            new THREE.BufferAttribute(new Float32Array(8), 2),
          );
          x.setIndex([0, 1, 2, 0, 2, 3]);
        }
      }
      let m = new THREE.Mesh(x, g);
      m.renderOrder = 8;
      m.frustumCulled = false;
      this.scene.add(m);
      c.push({
        kind: p ? (this.effectV2.enabled ? "m3" : "m2") : "q2",
        m,
        sh: d,
        pr: u,
        mesh: p,
        ground: !p && !!d.round,
      });
    }
    this.sfxList.push({
      name: i,
      meshes: c,
      t0: o,
      dur: l,
      sx: r,
      sy: a,
      h: s,
      opt: n,
      loop: !!n.loop,
      e: t,
    });
  }
  ["stepPart2"](e, t, i, r, a) {
    if (t.kind === "m3")
      return this.effectV2.stepMesh(e, t, i, r, a, this.trackAt.bind(this));
    let { m: n, sh, pr } = t,
      h = e.e,
      c = pr.tr || {},
      u = e.loop || e.opt.to ? i % (h.dur || 500) : i,
      d = c.v;
    if (
      d &&
      d.length > 1 &&
      (u < d[0][0] || u > d[d.length - 1][0] || !this.trackAt(d, u, [1])[0])
    ) {
      n.visible = false;
      return;
    }
    n.visible = true;
    let p = pr.off || [0, 0, 0],
      f = this.trackAt(c.p, u, [0, 0, 0]),
      g = this.trackAt(c.o, u, [0, 0, 0]),
      x = this.trackAt(c.r, u, [0])[0],
      m = this.trackAt(c.s, u, [1, 1, 1]),
      [y, b, _, S] = this.trackAt(c.c, u, [255, 255, 255, 255], true),
      T = ls * (e.opt.scale || 1),
      A = p[0] + f[0] + g[0],
      v = p[1] + f[1] + g[1],
      M = p[2] + f[2] + g[2],
      L = e.opt.flat ? 0.45 : 1,
      array = n.geometry.attributes.uv.array,
      D = n.geometry.attributes.position.array,
      V = sh.f.length,
      R = sh.iv > 1 ? sh.iv : 600,
      z = Math.floor(i / Math.max(30, R / V)) % V,
      [J, H, Z, Y] = sh.f[z] || sh.f[0];
    if (t.kind === "m2") {
      let j = t.mesh.p,
        $ = Math.cos(x),
        Ue = Math.sin(x);
      for (let de = 0; de < t.mesh.u.length; de += 2)
        ((array[de] = (J + t.mesh.u[de] * Z) / sh.w),
          (array[de + 1] = (H + t.mesh.u[de + 1] * Y) / sh.h));
      for (let de = 0; de < j.length; de += 3) {
        let tt = j[de] * m[0],
          ke = j[de + 1] * m[1],
          K = j[de + 2] * m[2],
          ae = tt * $ - K * Ue + A,
          se = tt * Ue + K * $ + M,
          Re = ke + v;
        D[de] = ae * T;
        D[de + 1] = (Re * 0.866 - se * 0.5) * T * L;
        D[de + 2] = (se * 0.5 + Re * 0.2) * 0.01;
      }
      n.position.set(r, -a - (e.opt.actor ? e.h : 4), a * WORLD_SCALE + 6);
    } else {
      let j = pr.w * m[0] * T,
        $ = pr.h * m[1] * T,
        Ue = Math.cos(x),
        de = Math.sin(x);
      [
        [-j / 2, $ / 2],
        [j / 2, $ / 2],
        [j / 2, -$ / 2],
        [-j / 2, -$ / 2],
      ].forEach(([ke, K], ae) => {
        D[ae * 3] = ke * Ue - K * de;
        D[ae * 3 + 1] =
          (ke * de + K * Ue) * (t.ground ? 0.5 : 1) * (e.opt.flat ? 0.45 : 1);
        D[ae * 3 + 2] = 0;
      });
      array.set([
        J / sh.w,
        (H + Y) / sh.h,
        (J + Z) / sh.w,
        (H + Y) / sh.h,
        (J + Z) / sh.w,
        H / sh.h,
        J / sh.w,
        H / sh.h,
      ]);
      let tt = e.opt.actor && !t.ground ? e.h : 0;
      n.position.set(
        r + A * T,
        -a - tt + (t.ground ? 2 : 0) + (v * 0.866 - M * 0.5) * T * L,
        a * WORLD_SCALE + (t.ground ? -1 : 6),
      );
    }
    n.geometry.attributes.position.needsUpdate = true;
    n.geometry.attributes.uv.needsUpdate = true;
    n.material.color.setRGB(b / 255, _ / 255, S / 255);
    n.material.opacity = Math.max(0, Math.min(1, y / 255)) * (e.opt.alpha || 1);
  }
  ["stepSfx"](e) {
    this.syncAuras(e);
    for (let i of [...this.sfxList]) {
      let r = e - i.t0;
      if (r >= i.dur) {
        for (let { m } of i.meshes)
          (this.scene.remove(m), m.geometry.dispose(), m.material.dispose());
        this.sfxList.splice(this.sfxList.indexOf(i), 1);
        continue;
      }
      let a = i.sx,
        s = i.sy;
      if (i.opt.follow) ((a = this.pos.x), (s = this.pos.y / 2));
      else if (i.opt.followNpc) {
        let l = this.npcs.get(i.opt.followNpc);
        if (l?.sx !== void 0) {
          a = l.sx;
          s = l.sy;
        }
      } else if (i.opt.to) {
        let l = Math.min(1, r / i.dur);
        a = i.sx + (i.opt.to.sx - i.sx) * l;
        s = i.sy + (i.opt.to.sy - i.sy) * l;
      }
      let n = r / i.dur,
        o = i.loop ? Math.min(1, r / 250) : Math.min(1, n * 8, (1 - n) * 4);
      if (i.e?.v2) {
        for (let l of i.meshes) this.stepPart2(i, l, r, a, s);
        continue;
      }
      for (let l of i.meshes) {
        let { m: h, sh, np } = l;
        if (l.kind === "vig") {
          let array = h.geometry.attributes.position.array,
            T = 190;
          array.set([
            -T,
            T * 0.5,
            0,
            T,
            T * 0.5,
            0,
            T,
            -T * 0.5,
            0,
            -T,
            -T * 0.5,
            0,
          ]);
          h.geometry.attributes.position.needsUpdate = true;
          h.position.set(a, -s + 2, s * WORLD_SCALE - 2);
          h.material.opacity = o * 0.9;
          continue;
        }
        let d = sh.f.length,
          p = Math.max(60, Math.min(120, i.dur / Math.max(1, d))),
          f =
            i.loop || d > 3
              ? Math.floor(r / p) % d
              : Math.min(d - 1, Math.floor(n * d)),
          g = sh.f[f];
        if (!g) continue;
        let [x, m, y, b] = g,
          _ = h.geometry.attributes.uv.array;
        if (l.kind === "mesh") {
          for (let R = 0; R < l.mesh.u.length; R += 2)
            ((_[R] = (x + l.mesh.u[R] * y) / sh.w),
              (_[R + 1] = (m + l.mesh.u[R + 1] * b) / sh.h));
          h.geometry.attributes.uv.needsUpdate = true;
          let array = h.geometry.attributes.position.array,
            T = l.mesh.p,
            A = r * l.spin,
            v = Math.cos(A),
            M = Math.sin(A),
            L = 0.5 * (i.opt.scale || 1),
            I = 0.85 + 0.15 * Math.min(1, n * 4),
            D = i.opt.scale ? 1 : 2.6,
            V = i.opt.scale ? 1 : 1.25;
          for (let R = 0; R < T.length; R += 3) {
            let z = (T[R] * v - T[R + 2] * M) * I * V,
              J = T[R + 1] * I * D * (i.opt.flat ? 0.12 : 1),
              H = (T[R] * M + T[R + 2] * v) * I * V;
            array[R] = z * L;
            array[R + 1] = (J * 0.866 - H * 0.5) * L;
            array[R + 2] = (H * 0.5 + J * 0.2) * 0.01;
          }
          h.geometry.attributes.position.needsUpdate = true;
          h.position.set(a, -s + i.h * 0 - 4, s * WORLD_SCALE + 6);
          h.material.opacity = o * 0.9 * (i.opt.alpha || 1);
        } else {
          if (l.start && r < l.start) {
            h.visible = false;
            continue;
          }
          h.visible = true;
          let S = l.start ? (r - l.start) / Math.max(1, i.dur - l.start) : n,
            T =
              Math.min(1.1, Math.max(0.35, (l.pr.w || y) / (sh.fw || y))) *
              (l.start ? 0.55 : 1) *
              (i.opt.scale || 1);
          if (l.ground) {
            T =
              (((l.pr.h || 100) * 2.6) / b) *
              (0.35 + 0.65 * Math.min(1, n * 2.2));
          }
          let A = y * T,
            v = b * T,
            M = Math.cos(r * l.spin),
            L = Math.sin(r * l.spin),
            I = [
              [-A / 2, v / 2],
              [A / 2, v / 2],
              [A / 2, -v / 2],
              [-A / 2, -v / 2],
            ],
            array = h.geometry.attributes.position.array;
          I.forEach(([z, J], H) => {
            array[H * 3] = z * M - J * L;
            array[H * 3 + 1] =
              (z * L + J * M) * (i.opt.flat ? 0.45 : l.ground ? 0.5 : 1);
            array[H * 3 + 2] = 0;
          });
          h.geometry.attributes.position.needsUpdate = true;
          _.set([
            x / sh.w,
            (m + b) / sh.h,
            (x + y) / sh.w,
            (m + b) / sh.h,
            (x + y) / sh.w,
            m / sh.h,
            x / sh.w,
            m / sh.h,
          ]);
          h.geometry.attributes.uv.needsUpdate = true;
          let V = (l.ox || 0) + (l.vx || 0) * S,
            R = (l.oy || 0) + (l.vy || 0) * S;
          h.position.set(
            a + V,
            -s + (l.ground ? 2 : i.h) + R,
            s * WORLD_SCALE + (l.ground ? -1 : 6),
          );
          h.material.opacity =
            o *
            (i.opt.alpha || 1) *
            (l.ground ? 0.55 : 1) *
            (l.start
              ? Math.min(0.9, Math.sin(Math.PI * Math.min(1, S)) * 1.4)
              : Math.min(0.8, 1.4 / Math.sqrt(np || 1)));
        }
      }
    }
  }
  ["bind"]() {
    let domElement = this.renderer.domElement,
      i = null;
    domElement.addEventListener("contextmenu", (n) => n.preventDefault());
    let r = new Map(),
      a = 0,
      s = () => {
        let [o, l] = [...r.values()];
        return Math.hypot(o.x - l.x, o.y - l.y);
      };
    domElement.addEventListener("pointerdown", (n) => {
      domElement.setPointerCapture(n.pointerId);
      r.set(n.pointerId, {
        x: n.clientX,
        y: n.clientY,
      });
      if (r.size === 2) {
        a = s();
      }
      i = {
        x: n.clientX,
        y: n.clientY,
        btn: n.button,
        moved: 0,
        cx: this.cam.x,
        cy: this.cam.y,
      };
    });
    domElement.addEventListener("pointermove", (n) => {
      if (
        r.has(n.pointerId) &&
        (r.set(n.pointerId, {
          x: n.clientX,
          y: n.clientY,
        }),
        r.size === 2 && a)
      ) {
        let h = s();
        this.setZoom((this.cam.zoom * h) / a);
        a = h;
        if (i) {
          i.moved = 99;
        }
        return;
      }
      if (i) {
        let h = n.clientX - i.x,
          c = n.clientY - i.y;
        i.moved = Math.max(i.moved, Math.hypot(h, c));
        return;
      }
      let hover = this.hover;
      this.hover = this.pick(n)?.idx || 0;
      domElement.style.cursor = this.pickDrop(n)
        ? "pointer"
        : this.cursorFor(this.hover);
      if (this.hover && this.hover !== hover) {
        window.gameAudio?.ui(8);
      }
    });
    domElement.addEventListener("pointercancel", (n) => {
      r.delete(n.pointerId);
      i = null;
    });
    domElement.addEventListener("pointerup", (n) => {
      r.delete(n.pointerId);
      if (r.size < 2) {
        a = 0;
      }
      let l = i;
      i = null;
      if (l && l.btn === 2 && l.moved <= 4) {
        let d = this.groundAt(n);
        this.onRightClick?.(
          this.pick(n, true, 44) ||
            (d ? this.monsterNear(d[0], d[1], 4) : null),
        );
        return;
      }
      if (!l || l.moved > 4 || l.btn !== 0) return;
      let h = this.pickDrop(n);
      if (h) {
        this.onPickDrop?.(h);
        return;
      }
      let c = this.pick(n);
      if (c) {
        this.selected = c.idx;
        this.onPick(c.idx);
        return;
      }
      let u = this.groundAt(n);
      if (u) {
        this.selected = 0;
        this.onPick(0);
        this.onGround(u[0], u[1]);
      }
    });
    domElement.addEventListener(
      "wheel",
      (n) => {
        n.preventDefault();
        this.setZoom(this.cam.zoom * (n.deltaY > 0 ? 0.9 : 1.1));
      },
      {
        passive: false,
      },
    );
  }
  lootIcon(e) {
    if (!this._icons) {
      this._icons = new Map();
      fetch("assets/icons.json")
        .then((a) => a.json())
        .then((_iconMap) => {
          this._iconMap = _iconMap;
        })
        .catch(() => {
          this._iconMap = {};
        });
    }
    let i = e.g + "," + e.d + "," + e.p,
      r = this._icons.get(i);
    if (r === void 0) {
      let a = this._iconMap?.[i];
      if (!this._iconMap) return null;
      if (!a) return (this._icons.set(i, null), null);
      r = new Image();
      r.src = assetImageUrl("assets/icons/" + a + ".png");
      this._icons.set(i, r);
    }
    return r;
  }
  ["pickDrop"](e) {
    let i = this.renderer.domElement.getBoundingClientRect(),
      r = e.clientX - i.left,
      a = e.clientY - i.top;
    for (let s of this.dropRects || [])
      if (
        r >= s.x - 4 &&
        r <= s.x + s.w + 4 &&
        a >= s.y - 4 &&
        a <= s.y + s.h + 10
      )
        return s.id;
    return 0;
  }
  ["cursorFor"](e) {
    if (!e) return "default";
    let i = this.game.npcs.get(e);
    if (!i) return "pointer";
    let r = this.game.combat.isMonster(i)
      ? i.mon?.dead
        ? "default"
        : "sword"
      : "talk";
    if (r === "default") return "default";
    let a = (this._cur ||= {});
    if (!a[r]) {
      let s =
        '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><text x="2" y="26" font-size="26">' +
        (r === "sword" ? "🗡️" : "💬") +
        "</text></svg>";
      a[r] =
        'url("data:image/svg+xml;utf8,' +
        encodeURIComponent(s) +
        '") 4 4, ' +
        (r === "sword" ? "crosshair" : "pointer");
    }
    return a[r];
  }
  syncSoon() {
    clearTimeout(this._s);
    this._s = setTimeout(() => this.syncNpcs(), 150);
  }
  groundAt(e) {
    let i = this.renderer.domElement.getBoundingClientRect(),
      r = this.cam.x + (e.clientX - i.left - i.width / 2) / this.cam.zoom,
      a = this.cam.y + (e.clientY - i.top - i.height / 2) / this.cam.zoom;
    return worldToMapCell(r, a);
  }
  ["pick"](e, t = false, i = 30) {
    let a = this.renderer.domElement.getBoundingClientRect(),
      s = e.clientX - a.left,
      n = e.clientY - a.top,
      o = null,
      l = i * i,
      zoom = this.cam.zoom;
    for (let c of this.here) {
      if (t && (!this.game.combat.isMonster(c) || c.mon.dead)) continue;
      let u = this.npcs.get(c.idx);
      if (!u || u.sx === void 0) continue;
      let d = Math.max(30, u.h || 60),
        p = (u.sx - this.cam.x) * zoom + a.width / 2,
        f = (u.sy - this.cam.y) * zoom + a.height / 2,
        g = f - d * zoom,
        x = Math.max(0, Math.min(1, (n - g) / Math.max(1, f - g))),
        m = g + x * (f - g),
        y = (p - s) ** 2 + (m - n) ** 2 + 0;
      if (y < l) {
        l = y;
        o = c;
      }
    }
    return o;
  }
  ["monsterNear"](e, t, i = 4) {
    let a = null,
      s = i * i;
    for (let n of this.here) {
      if (!this.game.combat.isMonster(n) || n.mon.dead) continue;
      let o = ((n.fx ?? n.x) - e) ** 2 + ((n.fy ?? n.y) - t) ** 2;
      if (o < s) {
        s = o;
        a = n;
      }
    }
    return a;
  }
  ["say"](e) {
    (this.bubbles ||= []).push({
      text: String(e).slice(0, 120),
      t: performance.now(),
    });
    if (this.bubbles.length > 3) {
      this.bubbles.shift();
    }
  }
  ["measureHead"]() {
    let t = this.player.parts[0];
    if (!t) return;
    let i = 0,
      r = t.d.pos;
    for (let a = 1; a < r.length; a += 3) r[a] > i && (i = r[a]);
    if (i > 60 && i < 400) {
      this.ph = i * ls * characterPitchCosine();
    }
  }
  ["drawLabels"]() {
    let lctx = this.lctx,
      width = this.labels.width,
      height = this.labels.height,
      a = this.renderer.getPixelRatio(),
      zoom = this.cam.zoom;
    lctx.clearRect(0, 0, width, height);
    lctx.font = 12 * a + "px system-ui,sans-serif";
    lctx.textBaseline = "middle";
    lctx.textAlign = "center";
    let n = [],
      o = (u, d, p, f, g, x) => {
        let y = ((d - this.cam.x) * zoom + this.vw / 2) * a,
          b = ((p - (f * zoom) / zoom - this.cam.y) * zoom + this.vh / 2) * a;
        if (!(y < -50 || b < -50 || y > width + 50 || b > height + 50)) {
          n.push({
            name: u,
            px: y,
            py: b,
            kind: g,
            idx: x,
          });
        }
      };
    for (let u of this.here) {
      let d = this.npcs.get(u.idx);
      if (!(!d || d.sx === void 0 || u.mon?.dead)) {
        o(
          decodeLegacyText(u.name) +
            (u.mon ? " Lv." + u.mon.lvl : "") +
            (u.mon?.boss
              ? "  " + Math.round((u.mon.hp * 100) / (u.mon.max || 100)) + "%"
              : ""),
          d.sx,
          d.sy,
          this.labelLift(d),
          u.mon ? (u.mon.boss ? (u.mon.boss == 2 ? 4 : 3) : 0) : 1,
          u.idx,
        );
      }
    }
    if (this.P.map === this.mapId) {
      o(
        decodeLegacyText(this.P.name),
        this.pos.x,
        this.pos.y / 2,
        this.labelLift(null),
        2,
        -1,
      );
    }
    n.sort((u, d) => d.kind - u.kind);
    let l = [];
    for (let u of n) {
      let d = lctx.measureText(u.name).width,
        p = [u.px - d / 2 - 4 * a, u.py - 8 * a, d + 8 * a, 16 * a];
      if (!(
        !(u.kind === 2 || u.idx === this.selected || u.idx === this.hover) &&
        l.some(
          (f) =>
            p[0] < f[0] + f[2] &&
            p[0] + p[2] > f[0] &&
            p[1] < f[1] + f[3] &&
            p[1] + p[3] > f[1],
        )
      )) {
        l.push(p);
        this.nameText(
          lctx,
          u.name,
          u.px,
          u.py,
          u.kind === 2
            ? "#ffd060"
            : u.kind === 1
              ? "#00ff00"
              : u.kind === 4
                ? "#ffee00"
                : u.kind === 3
                  ? "#5e88ff"
                  : "#f0c8c0",
        );
      }
    }
    if (this.bubbles?.length && this.P.map === this.mapId) {
      let u = performance.now();
      this.bubbles = this.bubbles.filter((p) => u - p.t < 6e3);
      let d = n.find((p) => p.kind === 2);
      if (d) {
        let p = d.py - 20 * a;
        lctx.font = 12 * a + "px system-ui,sans-serif";
        for (let f of [...this.bubbles].reverse()) {
          let g = [],
            x = "";
          for (let S of f.text.split(/\s+/)) {
            let T = x ? x + " " + S : S;
            if (x && lctx.measureText(T).width > 190 * a) {
              g.push(x);
              x = S;
            } else {
              x = T;
            }
          }
          if (x) {
            g.push(x);
          }
          let m = Math.max(...g.map((S) => lctx.measureText(S).width)) + 14 * a,
            y = g.length * 15 * a + 8 * a,
            b = d.px - m / 2,
            _ = p - y;
          lctx.fillStyle = "rgba(255,255,245,.95)";
          lctx.strokeStyle = "#7a6a3c";
          lctx.lineWidth = a;
          lctx.beginPath();
          lctx.roundRect(b, _, m, y, 7 * a);
          lctx.fill();
          lctx.stroke();
          lctx.fillStyle = "#2b2008";
          lctx.textAlign = "center";
          g.forEach((S, T) => lctx.fillText(S, d.px, _ + 12 * a + T * 15 * a));
          p = _ - 6 * a;
        }
      }
    }
    this.dropRects = [];
    let h = performance.now();
    for (let u of this.game.ground.values()) {
      if (u.map !== this.mapId) continue;
      let [d, p] = mapCellToWorld(u.x, u.y),
        f = ((d - this.cam.x) * zoom + this.vw / 2) * a,
        g = ((p - 6 - this.cam.y) * zoom + this.vh / 2) * a;
      if (f < -80 || g < -40 || f > width + 80 || g > height + 40) continue;
      let x = u.cash ? null : this.lootIcon(u),
        m = decodeLegacyText(u.name) + (u.n > 1 ? " x" + u.n : "");
      lctx.font = 11 * a + "px system-ui,sans-serif";
      let y = lctx.measureText(m).width,
        b = 18 * a,
        _ = y + 12 * a + (u.cash ? 14 * a : b + 4 * a),
        S = 20 * a,
        T = f - _ / 2,
        A = g - S,
        v = 0.5 + 0.5 * Math.sin(h / 260 + u.id);
      lctx.fillStyle = "rgba(255,214,90," + (0.12 + 0.18 * v) + ")";
      lctx.beginPath();
      lctx.ellipse(f, g + 2 * a, 18 * a, 8 * a, 0, 0, 7);
      lctx.fill();
      lctx.fillStyle = "rgba(14,10,6,.82)";
      lctx.strokeStyle = u.cash ? "#ffd23a" : "#e4bd69";
      lctx.lineWidth = a;
      lctx.beginPath();
      lctx.roundRect(T, A, _, S, 5 * a);
      lctx.fill();
      lctx.stroke();
      let M = T + 6 * a;
      if (u.cash) {
        lctx.fillStyle = "#ffd23a";
        lctx.beginPath();
        lctx.arc(M + 5 * a, A + S / 2, 5 * a, 0, 7);
        lctx.fill();
        M += 14 * a;
      } else {
        if (x?.complete && x.naturalWidth) {
          lctx.drawImage(x, M, A + (S - b) / 2, b, b);
          M += b + 4 * a;
        }
      }
      lctx.textAlign = "left";
      lctx.fillStyle = u.cash ? "#ffe28a" : "#fff3cf";
      lctx.fillText(m, M, A + S / 2 + a);
      lctx.textAlign = "center";
      this.dropRects.push({
        id: u.id,
        x: T / a,
        y: A / a,
        w: _ / a,
        h: S / a,
      });
    }
    lctx.font = 12 * a + "px system-ui,sans-serif";
    let c = performance.now();
    this.floats = this.floats.filter((u) => c - u.t < 1e3);
    for (let u of this.floats) {
      let d = (c - u.t) / 1e3,
        p = ((u.sx - this.cam.x) * zoom + this.vw / 2) * a,
        f = ((u.sy - u.h - this.cam.y) * zoom + this.vh / 2) * a - d * 38 * a;
      lctx.globalAlpha = 1 - d * d;
      lctx.font = "bold " + u.size * a + "px system-ui,sans-serif";
      lctx.lineWidth = 3 * a;
      lctx.strokeStyle = "rgba(0,0,0,.8)";
      lctx.strokeText(u.text, p, f);
      lctx.fillStyle = u.color;
      lctx.fillText(u.text, p, f);
      lctx.globalAlpha = 1;
    }
  }
};
var GLOVE_MODELS = {
  1: "han001",
  2: "han002",
  3: "han003",
  4: "han004",
  5: "han005",
  6: "han006",
  7: "han007",
  8: "han008",
  9: "han009",
  10: "han010",
  11: "han011",
  12: "han012",
  13: "han013",
  14: "han014",
  15: "han015",
  16: "han016",
  17: "han016",
  401: "han008",
  402: "han008",
  411: "han011",
  412: "han011",
  421: "han014",
  422: "han014",
  431: "han015",
  432: "han015",
  441: "han016",
  442: "han016",
  451: "han010",
  452: "han010",
  471: "han013",
  472: "han013",
  1101: "han008",
  1102: "han008",
  1103: "han008",
  1104: "han008",
  1111: "han011",
  1112: "han011",
  1113: "han011",
  1114: "han011",
  1121: "han014",
  1122: "han014",
  1123: "han014",
  1124: "han014",
  1131: "han015",
  1132: "han015",
  1133: "han015",
  1134: "han015",
  1141: "han016",
  1142: "han016",
  1143: "han016",
  1144: "han016",
  1151: "han010",
  1152: "han010",
  1153: "han010",
  1154: "han010",
  1171: "han013",
  1172: "han013",
  1173: "han013",
  1174: "han013",
  2354: "han014",
  2358: "han014",
  2500: "han002",
  2501: "han013",
  2510: "han013",
  2511: "han013",
  2520: "han015",
  2521: "han015",
  2530: "han016",
  2531: "han016",
  4219: "han014",
  4229: "han014",
  6004: "han014",
  6008: "han014",
  8804: "han015",
  8808: "han015",
  8854: "han015",
  8858: "han015",
  8872: "han014",
  8873: "han014",
  8874: "han015",
  8875: "han015",
  8876: "han016",
  8877: "han016",
  8933: "liupai03",
  8938: "liupai11",
  8973: "dolv1103",
  8978: "dolv1111",
  8993: "dolv1103",
  8998: "dolv1111",
  11219: "han014",
  11229: "han014",
  11239: "han014",
  11249: "han014",
  30004: "han015",
  30008: "han015",
  30019: "han016",
  30023: "han016",
  30034: "han014",
  30038: "han014",
  30053: "dolv1103",
  30058: "dolv1111",
  30145: "phatdang",
  30146: "phatdang",
  30157: "baki",
  30158: "baki",
  30159: "baki",
  30160: "baki",
};
var BAREHAND_GLOVE_MODELS = new Set(["han001", "han002"]);
var CHARACTER_BODY_TYPES = [
  "标准男主角",
  "魁梧男主角",
  "性感女主角",
  "娇小女主角",
];
function gloveModelKey(bodyType, item) {
  let i = item?.d === 0 && GLOVE_MODELS[item.p],
    r = CHARACTER_BODY_TYPES.indexOf(bodyType);
  return i && r >= 0
    ? `${BAREHAND_GLOVE_MODELS.has(i) ? "bd" : "gl"}${r}_${i}`
    : void 0;
}
globalThis.JXGlove = gloveModelKey;
var previewModelCatalog = null;
var previewActionTable;
var characterPreviewCache = new Map();
var previewRenderer = null;
var previewQueue = Promise.resolve();
async function loadPreviewCatalog() {
  if (!previewModelCatalog?.chars)
    if (getAssetKey())
      previewModelCatalog = (await loadWorldPack())?.models || null;
    else {
      let e = await fetch("/assets/models/index.json").catch(() => null),
        t = e?.ok ? await e.json().catch(() => null) : null;
      if (t?.chars) {
        previewModelCatalog = t;
      }
    }
  if (!previewModelCatalog?.chars) throw new Error("Model catalog unavailable");
  if (previewActionTable === void 0) {
    previewActionTable = await fetch("/assets/actiontab.json")
      .then((e) => (e.ok ? e.json() : null))
      .catch(() => null);
  }
}
async function renderCharacterPreview(character, width, height) {
  await loadPreviewCatalog();
  let r = character.look || {
      type: "标准男主角",
      head: 0,
      body: 0,
      lower: 0,
    },
    a =
      previewModelCatalog.chars?.[r.type] ||
      Object.values(previewModelCatalog.chars || {})[0];
  return a
    ? ((previewRenderer ||= Object.assign(
        Object.create(WorldRenderer.prototype),
        {
          index: previewModelCatalog,
          P: {
            mounted: false,
          },
          lookVer: 0,
          curAnim: null,
          player: {
            setParts: async () => {},
            setAttachments: async () => {},
          },
          measureHead() {},
          async syncHorse() {},
          async playerAnim() {},
        },
      )),
      (previewRenderer.actTab = previewActionTable),
      (previewRenderer.pc = a),
      (previewRenderer.P.look = r),
      (previewRenderer.game = {
        player: {
          equip: character.equip || {},
          look: r,
          fashion: character.fashion || {},
          showFashion: !!character.showFashion,
        },
        equipInfo: (s) => (s && character.appearance?.[s.idx]) || null,
        equipDB: character.fashionDB || {},
      }),
      await WorldRenderer.prototype.refreshLook.call(previewRenderer),
      await WorldRenderer.prototype.previewImage.call(
        previewRenderer,
        width,
        height,
      ),
      await new Promise((s) => setTimeout(s, 700)),
      previewRenderer.prev &&
        (previewRenderer.prev.chr.group.rotation.y =
          Math.PI + (character.angle || 0)),
      WorldRenderer.prototype.previewImage.call(previewRenderer, width, height))
    : "";
}
function characterPicture(character, width = 300, height = 440) {
  if (!character) return Promise.resolve("");
  let r = JSON.stringify([character, width, height]);
  if (!characterPreviewCache.has(r)) {
    let a = previewQueue
      .then(() => renderCharacterPreview(character, width, height))
      .catch((s) => {
        console.warn("char preview:", s);
        characterPreviewCache.delete(r);
        return "";
      });
    previewQueue = a;
    characterPreviewCache.set(r, a);
  }
  return characterPreviewCache.get(r);
}
export {
  decodeLegacyText,
  DoubleSide,
  Texture,
  WebGLRenderTarget,
  Scene,
  BufferAttribute,
  BufferGeometry,
  MeshBasicMaterial,
  Mesh,
  DataTexture,
  CompressedTexture,
  ShaderMaterial,
  OrthographicCamera,
  ShaderChunk,
  WORLD_SCALE,
  MAP_CELL_SIZE,
  WorldMap,
  WorldRenderer,
  GameAudio,
  createAudioSettings,
  requireSkillWasm,
  evaluateSkillCurve,
  calculateSkillFrames,
  loadSkillData,
  loadSkillPack,
  setAssetKey,
  loadWorldPack,
  loadMapMeta,
  loadMapChunk,
  gloveModelKey,
  characterPicture,
};
