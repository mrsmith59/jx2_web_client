function showMapLoading(
  i,
  n,
  {
    beforeLoad = async () => {},
    afterLoad = async () => {},
    fetchMap = M5,
  } = {},
) {
  let a = null,
    r = 0;
  return function (d) {
    if (a?.map === d) return a.promise;
    if (i.mapId === d && i.mapLoaded && !i.mapError)
      return (i.syncNpcs(), Promise.resolve());
    let p = ++r,
      abortController = new AbortController(),
      g = () => p === r;
    a?.controller.abort();
    let u = {
      map: d,
      controller: abortController,
      promise: null,
    };
    a = u;
    i.mapId = d;
    i.mapLoaded = false;
    i.mapLoading = true;
    i.mapError = null;
    i.host.classList.add("map-loading");
    i.scene.background?.setHex?.(1315086);
    i.mapView?.dispose();
    i.mapView = null;
    for (let [, c] of i.npcs)
      (c.ch && i.dropBody(c.ch, c.horse), c.shadow && i.scene.remove(c.shadow));
    i.npcs.clear();
    i.path = null;
    i.mark.visible = false;
    i.hideDropCell();
    globalThis.window?.gameAudio?.setMap(d);
    u.promise = (async () => {
      try {
        await beforeLoad();
        if (!g()) return;
        if (i.mapIndex[d]) {
          let f = await fetchMap(d, abortController.signal);
          if (!g()) return;
          i.mapView = new n(i.scene, f);
          i.mapView.renderer = i.renderer;
          i.mapView.zoom = i.cam.zoom;
        }
        i.fallback.visible = !i.mapView;
        if (i.P.map === d) {
          i.pos = {
            x: i.P.x * 32 + 16,
            y: i.P.y * 32 + 16,
          };
        }
        i.centerOnPlayer(true);
        i.syncNpcs();
        i.syncPlaced();
        let mapView = i.mapView;
        if (mapView) {
          let f = await mapView.ready(
            i.cam.x,
            i.cam.y,
            i.vw / 2 / i.cam.zoom,
            i.vh / 2 / i.cam.zoom,
            3e4,
          );
          if (!g()) return;
          if (f?.ground > 0 && f.drawn === 0)
            throw new Error(
              "Chưa tải được hình nền bản đồ. Hãy thử lại khi kết nối ổn định.",
            );
          let w = mapView.groundColor();
          if (w) {
            i.scene.background = w;
          }
        }
        await afterLoad(g);
        if (!g()) return;
        mapView?.releaseScreen?.();
        i.mapLoaded = true;
      } catch (error) {
        if (!g()) return;
        i.mapError = error;
        throw error;
      } finally {
        if (g()) {
          a = null;
          i.mapLoading = false;
          i.host.classList.remove("map-loading");
        }
      }
    })();
    return u.promise;
  };
}
async function M5(i, n) {
  for (let e = 0; e < 2; e++) {
    let abortController = new AbortController(),
      a = () => abortController.abort();
    n.addEventListener("abort", a, {
      once: true,
    });
    if (n.aborted) {
      a();
    }
    let r = setTimeout(a, 15e3);
    try {
      let response = await fetch("assets/maps/" + i + ".json", {
        signal: abortController.signal,
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      let d = await response.json();
      if (!d || !d.regions || !Array.isArray(d.sprites))
        throw new Error("Dữ liệu bản đồ không hợp lệ");
      return d;
    } catch (error) {
      if (n.aborted) throw error;
      if (e === 1)
        throw new Error(
          "Không tải được bản đồ " + i + ": " + (error?.message || error),
        );
    } finally {
      clearTimeout(r);
      n.removeEventListener("abort", a);
    }
  }
}
function _g({
  load,
  priority = () => 0,
  current,
  schedule = (a, r) => setTimeout(a, r),
  limit = 128,
}) {
  let a = new Set(),
    r = 0;
  return {
    start(l) {
      let d = ++r,
        s = [...new Map(l.map((g) => [g.key, g])).values()].filter(
          (g) => !a.has(g.key),
        ),
        p = () => d === r && current(),
        h = async () => {
          if (!p() || !s.length) return;
          s.sort((u, c) => priority(u) - priority(c));
          let g = s.shift();
          try {
            await load(g, p);
            if (p())
              for (a.add(g.key); a.size > limit;)
                a.delete(a.values().next().value);
          } catch {}
          if (p()) {
            schedule(h, 120);
          }
        };
      schedule(h, 500);
    },
    cancel() {
      r++;
    },
  };
}
function Dg(i, n = () => performance.now()) {
  let t = 0;
  return {
    frame(e = 3) {
      let o = n() + e;
      for (let a = 0; a < i.length && n() < o; a++) i[(t + a) % i.length](o);
      if (i.length) {
        t = (t + 1) % i.length;
      }
    },
  };
}
function renderCharacterPreviewCanvas(
  i,
  { Scene, OrthographicCamera, document: e = globalThis.document },
) {
  let o,
    a = Promise.resolve(),
    r = [],
    l = false,
    d = 0,
    s = 0,
    p = 0,
    h = () => ({
      copy(w) {
        this.x = w.x;
        this.y = w.y;
        this.z = w.z;
        this.w = w.w;
        return this;
      },
    }),
    g = (w, x) => {
      let b =
          d++ < 5 &&
          new URLSearchParams(globalThis.location?.search || "").get("perf") ===
            "1",
        v = b ? performance.now() : 0;
      try {
        return x();
      } finally {
        if (b) {
          console.info(
            "JX2_HUD " +
              JSON.stringify({
                name: w,
                ms: +(performance.now() - v).toFixed(2),
              }),
          );
        }
      }
    };
  async function u(w, x) {
    let lastLookFiles = i.lastLookFiles,
      v = i.pc;
    if (!lastLookFiles || !v) return false;
    if (!o) {
      let scene = new Scene(),
        T = new i.player.constructor();
      i.scene.traverse((M) => {
        if (M.isLight) {
          scene.add(M.clone());
        }
      });
      T.group.rotation.y = Math.PI;
      scene.add(T.group);
      let orthographicCamera = new OrthographicCamera(
        -w / 2,
        w / 2,
        x / 2,
        -x / 2,
        1,
        5e3,
      );
      orthographicCamera.position.z = 2e3;
      o = {
        scene,
        chr: T,
        cam: orthographicCamera,
        canvas: e.createElement("canvas"),
        signature: "",
      };
    }
    let y = o,
      k = JSON.stringify(lastLookFiles) + i.game.player.equip.weapon?.idx;
    if (k !== y.signature) {
      let mounted = i.P.mounted,
        T;
      try {
        i.P.mounted = false;
        T = i.animCandidates("stand").find(($) => v.anims[$]);
      } finally {
        i.P.mounted = mounted;
      }
      await y.chr.setParts(lastLookFiles.parts);
      await y.chr.setAttachments(lastLookFiles.att);
      await y.chr.play(T ? v.anims[T] : null);
      y.signature = k;
    }
    y.width = w;
    y.height = x;
    Object.assign(y.cam, {
      left: -w / 2,
      right: w / 2,
      top: x / 2,
      bottom: -x / 2,
    });
    y.cam.updateProjectionMatrix();
    y.chr.group.scale.setScalar((x * 0.86) / 175);
    y.chr.group.position.set(0, -x * 0.45, 0);
    y.chr.update(0);
    return true;
  }
  function c(w = 220, x = 320) {
    let b = a.then(async () =>
      (await u(w, x))
        ? new Promise((v) => {
            p = s + 1;
            r.push(v);
          })
        : "",
    );
    a = b.catch(() => {});
    return b;
  }
  function m(w) {
    return !o?.chr.anim || i.gfxLow || i.crowd || i.lateSecs > 1
      ? null
      : (o.chr.update(w), (l = true), o.canvas);
  }
  function f() {
    s++;
    if (!o || (!l && !r.length) || (r.length && s <= p)) return;
    let w = r;
    r = [];
    l = false;
    let renderer = i.renderer,
      domElement = renderer.domElement,
      v = o,
      y = renderer.getViewport(h()),
      k = renderer.getScissor(h()),
      C = renderer.getScissorTest(),
      T = renderer.getRenderTarget(),
      $ = renderer.getClearColor(
        (v.savedColor ||= renderer.getClearColor({
          copy: (P) => P.clone(),
        })),
      ),
      M = renderer.getClearAlpha(),
      autoClear = renderer.autoClear,
      S = "";
    try {
      g("character-preview-draw", () => {
        let P = Math.min(
            2,
            domElement.width / v.width,
            domElement.height / v.height,
          ),
          q = renderer.getPixelRatio(),
          N = Math.max(1, Math.floor(v.width * P)),
          D = Math.max(1, Math.floor(v.height * P));
        if (v.canvas.width !== N || v.canvas.height !== D) {
          v.canvas.width = N;
          v.canvas.height = D;
        }
        renderer.setRenderTarget(null);
        renderer.setScissorTest(true);
        renderer.setScissor(0, 0, N / q, D / q);
        renderer.setViewport(0, 0, N / q, D / q);
        renderer.autoClear = true;
        renderer.setClearColor(2369066, 1);
        renderer.render(v.scene, v.cam);
        v.canvas
          .getContext("2d")
          .drawImage(domElement, 0, domElement.height - D, N, D, 0, 0, N, D);
        if (w.length) {
          S = v.canvas.toDataURL("image/png");
        }
      });
    } catch {
      S = "";
    } finally {
      renderer.setRenderTarget(T);
      renderer.setViewport(y.x, y.y, y.z, y.w);
      renderer.setScissor(k.x, k.y, k.z, k.w);
      renderer.setScissorTest(C);
      renderer.setClearColor($, M);
      renderer.autoClear = autoClear;
    }
    for (let P of w) P(S);
  }
  return {
    picture: c,
    step: m,
    draw: f,
  };
}
function S5({ env = globalThis, maxBytes = 16777216, maxEntries = 96 } = {}) {
  let e = new Map(),
    o = new Map(),
    a,
    r = 0,
    l = 0,
    d = false,
    s,
    p = () => {
      if (o.size) return;
      env.clearTimeout(s);
      let u = a;
      s = env.setTimeout(() => {
        if (a === u && !o.size) {
          a?.terminate();
          a = null;
        }
      }, 5e3);
    },
    h = () => {
      d = true;
      env.clearTimeout(s);
      a?.terminate();
      a = null;
      for (let u of o.values()) (env.clearTimeout(u.timer), u.resolve(null));
      o.clear();
    };
  function g(u) {
    let c;
    try {
      c = new URL(u, env.location.href);
      if (
        c.origin !== env.location.origin ||
        !/^\/assets\/effects\/[a-f0-9]{8}\.json$/.test(c.pathname) ||
        c.search ||
        c.hash
      )
        return Promise.resolve(null);
    } catch {
      return Promise.resolve(null);
    }
    if (e.has(c.href)) return e.get(c.href);
    if (
      d ||
      !env.Worker ||
      e.size >= maxEntries ||
      l >= maxBytes ||
      o.size >= 4
    )
      return Promise.resolve(null);
    env.clearTimeout(s);
    if (!a)
      try {
        a = new env.Worker(env.__JX2_DIST?.worker || "/client/sheet-worker.js");
        a.onerror = h;
        a.onmessage = ({ data }) => {
          let x = o.get(data.id);
          if (!x) return;
          o.delete(data.id);
          env.clearTimeout(x.timer);
          if (data.error || !data.animations) {
            x.resolve(null);
            p();
            return;
          }
          let b = {},
            v = new Map();
          for (let [y, k] of Object.entries(data.animations)) {
            let C = k?.data;
            if (
              !(C instanceof Float32Array) ||
              !Number.isInteger(k.nv) ||
              !Number.isInteger(k.nf) ||
              k.nv <= 0 ||
              k.nf < 2 ||
              C.length !== k.nv * k.nf * 3 ||
              !(k.maxError <= 0.005)
            )
              continue;
            let T = v.get(C.buffer);
            if (T === void 0) {
              T = l + C.buffer.byteLength <= maxBytes;
              v.set(C.buffer, T);
              if (T) {
                l += C.buffer.byteLength;
              }
            }
            if (T) {
              b[y] = k;
            }
          }
          if (
            new URLSearchParams(env.location.search || "").get("perf") === "1"
          ) {
            env.console?.info(
              "JX2_EFFECT_CACHE " +
                JSON.stringify({
                  clips: Object.keys(b).length,
                  bytes: l,
                }),
            );
          }
          x.resolve(b);
          p();
        };
      } catch {
        h();
        return Promise.resolve(null);
      }
    let m = ++r,
      f = new Promise((w) => {
        let x = env.setTimeout(() => {
          o.delete(m);
          w(null);
          if (!o.size) {
            a?.terminate();
            a = null;
          }
        }, 3e4);
        o.set(m, {
          resolve: w,
          timer: x,
        });
        try {
          a.postMessage({
            id: m,
            url: c.href,
            effectBake: true,
          });
        } catch {
          h();
        }
      });
    e.set(c.href, f);
    return f;
  }
  return {
    prepare: g,
    get bytes() {
      return l;
    },
  };
}
var A5;
function Ig() {
  return (A5 ||= S5());
}
function Fg(i, n, t, e, o, a) {
  let r = e
    ? Math.min(i.nf - 1, Math.max(0, n) / t)
    : (Math.max(0, n) / t) % i.nf;
  if (a && a.time === r && a.out === o) return false;
  let l = Math.floor(r),
    d = Math.min(l + 1, i.nf - 1),
    s = r - l,
    p = i.nv * 3,
    h = l * p,
    g = d * p,
    u = i.data;
  for (let c = 0; c < p; c++) {
    let m = u[h + c];
    o[c] = m + (u[g + c] - m) * s;
  }
  if (a) {
    a.time = r;
    a.out = o;
  }
  return true;
}
function Og(i = 256) {
  let n = [],
    t = [],
    e = (o, a) => o.from - a.from || o.to - a.to;
  return function (a, r) {
    let l = 0;
    for (let h = 0; h < a.length; h += 2) {
      let g = a[h],
        u = a[h + 1];
      if (!(u > g)) continue;
      let c = (n[l] ||= {});
      c.from = g;
      c.to = u;
      t[l++] = c;
    }
    t.length = l;
    if (!l) return;
    t.sort(e);
    let d = (h, g) => {
        let u = Math.floor(h / i),
          c = h % i;
        if (c) {
          let f = Math.min(g - h, i - c);
          r(c * 4, u, f * 4, 1, h * 16);
          h += f;
          u++;
        }
        let m = Math.floor((g - h) / i);
        if (m) {
          r(0, u, i * 4, m, h * 16);
          h += m * i;
          u += m;
        }
        if (h < g) {
          r(0, u, (g - h) * 4, 1, h * 16);
        }
      },
      from = t[0].from,
      p = t[0].to;
    for (let h = 1; h < l; h++) {
      let g = t[h];
      if (g.from <= p) {
        if (g.to > p) {
          p = g.to;
        }
      } else {
        d(from, p);
        from = g.from;
        p = g.to;
      }
    }
    d(from, p);
  };
}
var ed = 10;
var Tl = 1024;
var zg = 1048576;
var B5 = 65536;
var L5 = 4096;
var Kg = {
  1e3: "REPEAT",
  1001: "CLAMP_TO_EDGE",
  1002: "MIRRORED_REPEAT",
};
var Gg = {
  1003: "NEAREST",
  1004: "NEAREST_MIPMAP_NEAREST",
  1005: "NEAREST_MIPMAP_LINEAR",
  1006: "LINEAR",
  1007: "LINEAR_MIPMAP_NEAREST",
  1008: "LINEAR_MIPMAP_LINEAR",
};
var Vg = (i) =>
  i <= 4096 ? 256 : i <= 16384 ? 192 : i <= 65536 ? 128 : i <= 262144 ? 32 : 8;
var N5 = 67108864;
var Xg = (i) => i > 0 && (i & (i - 1)) === 0;
var j5 =
  "attribute vec4 skinIndex;\nattribute vec4 skinWeight;\nattribute float jxPart;\nuniform highp sampler2D uJxParts;\nuniform highp sampler2D uJxBones;\nuniform vec3 uJxVInv;\nuniform vec3 uJxVOff;\nflat varying float vJxLayer;\nflat varying vec3 vJxDiffuse;\nflat varying vec3 vJxEmissive;\nmat4 jxBone( const in float base, const in float i ) {\n\tint j = ( int( base ) + int( i ) ) * 4;\n\tint x = j % " +
  Tl +
  ";\n\tint y = j / " +
  Tl +
  ";\n\treturn mat4( texelFetch( uJxBones, ivec2( x, y ), 0 ), texelFetch( uJxBones, ivec2( x + 1, y ), 0 ), texelFetch( uJxBones, ivec2( x + 2, y ), 0 ), texelFetch( uJxBones, ivec2( x + 3, y ), 0 ) );\n}\n";
var E5 =
  "int jxP = int( jxPart + 0.5 );\n\tmat4 jxMV = mat4( texelFetch( uJxParts, ivec2( 0, jxP ), 0 ), texelFetch( uJxParts, ivec2( 1, jxP ), 0 ), texelFetch( uJxParts, ivec2( 2, jxP ), 0 ), texelFetch( uJxParts, ivec2( 3, jxP ), 0 ) );\n\tmat3 jxNM = mat3( texelFetch( uJxParts, ivec2( 4, jxP ), 0 ).xyz, texelFetch( uJxParts, ivec2( 5, jxP ), 0 ).xyz, texelFetch( uJxParts, ivec2( 6, jxP ), 0 ).xyz );\n\tvec4 jxMisc = texelFetch( uJxParts, ivec2( 7, jxP ), 0 );\n\tvJxLayer = jxMisc.y;\n\tvJxDiffuse = texelFetch( uJxParts, ivec2( 8, jxP ), 0 ).xyz;\n\tvJxEmissive = texelFetch( uJxParts, ivec2( 9, jxP ), 0 ).xyz;\n\tmat4 boneMatX = jxBone( jxMisc.x, skinIndex.x );\n\tmat4 boneMatY = jxBone( jxMisc.x, skinIndex.y );\n\tmat4 boneMatZ = jxBone( jxMisc.x, skinIndex.z );\n\tmat4 boneMatW = jxBone( jxMisc.x, skinIndex.w );\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tvec3 objectNormal = vec4( skinMatrix * vec4( normal, 0.0 ) ).xyz;";
var H5 = "vec3 transformedNormal = jxNM * objectNormal;";
var q5 =
  "vec4 skinVertex = vec4( position * uJxVInv - uJxVOff, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\tvec3 transformed = skinned.xyz;";
var P5 = `vec4 mvPosition = jxMV * vec4( transformed, 1.0 );
	gl_Position = projectionMatrix * mvPosition;`;
var R5 =
  "uniform highp sampler2DArray uJxMap;\nflat varying float vJxLayer;\nflat varying vec3 vJxDiffuse;\nflat varying vec3 vJxEmissive;\n";
var _5 = /vec4\s+diffuseColor\s*=\s*vec4\(\s*diffuse\s*,\s*opacity\s*\)\s*;/;
var D5 = /vec3\s+totalEmissiveRadiance\s*=\s*emissive\s*;/;
var W5 =
  "#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture( uJxMap, vec3( vMapUv, vJxLayer ) );\n\tdiffuseColor *= sampledDiffuseColor;\n#endif";
var I5 =
  "#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture( uJxMap, vec3( vEmissiveMapUv, vJxLayer ) );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif";
export {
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
  _g,
  renderCharacterPreviewCanvas,
  showMapLoading,
  Ig,
  Fg,
  Dg,
};
