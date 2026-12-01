function sg(i = globalThis) {
  let n = new URLSearchParams(i.location?.search || "").get("fxgpu");
  return n !== null
    ? n === "1"
    : /Chrome|Chromium|Edg/.test(i.navigator?.userAgent || "") &&
        !/Android|Mobile|iPhone|iPad/.test(i.navigator?.userAgent || "") &&
        !i.matchMedia?.("(pointer:coarse)").matches;
}
var lg = 1024;
function dg(i = lg) {
  return `uniform highp sampler2D uEffectFrames;
vec3 jx2EffectVertex(int base, int nv, int vertex, int frame) {
  int at=base+(frame*nv+vertex)*3, texel=at/4, c=at%4;
  vec4 a=texelFetch(uEffectFrames,ivec2(texel%${i},texel/${i}),0);
  if(c<2)return vec3(a[c],a[c+1],a[c+2]);
  texel++;
  vec4 b=texelFetch(uEffectFrames,ivec2(texel%${i},texel/${i}),0);
  return c==2?vec3(a.zw,b.x):vec3(a.w,b.xy);
}
vec3 jx2EffectPose(vec4 frames, float blend, int vertex) {
  return mix(jx2EffectVertex(int(frames.x),int(frames.y),vertex,int(frames.z)),
             jx2EffectVertex(int(frames.x),int(frames.y),vertex,int(frames.w)),blend);
}
`;
}
function cg(i, n, t, e, o) {
  let a = e
    ? Math.min(i.nf - 1, Math.max(0, n) / t)
    : (Math.max(0, n) / t) % i.nf;
  o.f0 = Math.floor(a);
  o.f1 = Math.min(o.f0 + 1, i.nf - 1);
  o.k = a - o.f0;
  return o;
}
function createTextureFrameRenderer({
  renderer,
  DataTexture,
  enqueue,
  maxBytes = 8388608,
}) {
  let weakMap = new WeakMap(),
    a = new Set(),
    r = lg,
    l = Math.min(
      renderer.capabilities.maxTextureSize,
      Math.floor(maxBytes / (r * 16)),
    ),
    d = null,
    s = 0,
    p = null,
    h = 0,
    g = (f) => Promise.resolve().then(() => enqueue(f)),
    u = () => {
      if (!d) {
        d = new DataTexture(new Float32Array(r * l * 4), r, l, 1023, 1015);
        d.magFilter = d.minFilter = 1003;
        d.generateMipmaps = false;
        d.flipY = false;
        d.unpackAlignment = 1;
        d.needsUpdate = true;
      }
      if (!p) {
        p = g(() => {
          d.source.dataReady = false;
          try {
            renderer.initTexture(d);
          } finally {
            d.source.dataReady = true;
          }
        });
      }
      return p;
    },
    c = async (f) => {
      let w = h;
      try {
        await u();
        let x = Math.floor(f.base / 4 / r),
          b = Math.ceil((f.base + f.clip.data.length) / 4 / r);
        for (let v = x; v < b; v += 32) {
          let y = v,
            k = Math.min(32, b - v);
          await g(() => {
            if (w !== h) throw new Error("context changed");
            let C = renderer.getContext(),
              __webglTexture = renderer.properties.get(d).__webglTexture;
            if (!__webglTexture) throw new Error("no frame texture");
            renderer.state.bindTexture(C.TEXTURE_2D, __webglTexture);
            C.pixelStorei(C.UNPACK_ALIGNMENT, 1);
            C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL, false);
            C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            C.pixelStorei(C.UNPACK_ROW_LENGTH, 0);
            C.pixelStorei(C.UNPACK_SKIP_ROWS, 0);
            C.pixelStorei(C.UNPACK_SKIP_PIXELS, 0);
            C.texSubImage2D(
              C.TEXTURE_2D,
              0,
              0,
              y,
              r,
              k,
              C.RGBA,
              C.FLOAT,
              d.image.data,
              y * r * 4,
            );
          });
        }
        if (w === h) {
          f.ready = true;
        }
      } catch {
        f.ready = false;
      } finally {
        if (w === h) {
          f.loading = false;
        }
      }
    },
    m = (f) => {
      let w = weakMap.get(f);
      if (!w) {
        let x = Math.ceil(f.data.length / 4) * 4;
        if (!l || s + x > r * l * 4) return null;
        w = {
          clip: f,
          base: s,
          ready: false,
          loading: false,
        };
        weakMap.set(f, w);
        a.add(w);
        s += x;
        u();
        d.image.data.set(f.data, w.base);
      }
      if (!w.ready && !w.loading) {
        w.loading = true;
        c(w);
      }
      return w;
    };
  renderer.domElement?.addEventListener("webglcontextrestored", () => {
    h++;
    p = null;
    for (let f of a) ((f.ready = false), (f.loading = true), c(f));
  });
  return {
    get: m,
    get texture() {
      return d;
    },
    get bytes() {
      return d ? d.image.data.byteLength : 0;
    },
    get usedBytes() {
      return s * 4;
    },
  };
}
var Wo = [
  1024, 1019, 1004, 979, 946, 903, 851, 791, 724, 649, 568, 482, 391, 297, 199,
  100, 0, -100, -199, -297, -391, -482, -568, -649, -724, -791, -851, -903,
  -946, -979, -1004, -1019, -1024, -1019, -1004, -979, -946, -903, -851, -791,
  -724, -649, -568, -482, -391, -297, -199, -100, 0, 100, 199, 297, 391, 482,
  568, 649, 724, 791, 851, 903, 946, 979, 1004, 1019,
];
var ms = Wo.map((i, n) => Wo[(n + 16) % 64]);
function mr(i, n) {
  if (!i && !n) return -1;
  let e = Math.trunc(Math.hypot(i, n));
  if (!e) return -1;
  let o = Math.trunc((n * 1024) / e),
    a = -1;
  for (let r = 0; r < 32 && o <= Wo[r]; r++) a = r;
  if (a < 0) {
    a = 0;
  }
  if (Wo[a] !== o && o - Wo[a + 1] < Wo[a] - o) {
    a++;
  }
  return i >= 0 && a !== 0 ? 64 - a : a;
}
function hg(i, n, t, e) {
  let a = [],
    r = (l) => Math.trunc(+l.toFixed(6));
  for (let l = -Math.trunc(i / 2); l < Math.ceil(i / 2); l++)
    for (let d = -Math.trunc(n / 2); d < Math.ceil(n / 2); d++)
      a.push([r(e * d + l * t), r(-e * l + d * t)]);
  return a;
}
function Np(i, n) {
  return +i == 1 || (+i == 3 && String(n) === "28");
}
function td(i, n, t, e, o, a = (r) => Math.floor(Math.random() * r)) {
  fs();
  let l = Math.max(0, Math.ceil(n)),
    d = Math.max(1, t),
    s = Math.max(1, e),
    p = i === 4 && l >= d * s ? d * s : Math.max(1, l);
  if (![l, t, e, o, p].every(Number.isSafeInteger))
    throw new RangeError("Dữ liệu bố trí hiệu ứng không hợp lệ");
  let { layout, base, memory } = Do,
    c = base + 264 + 12288 + 264;
  mg(c + p * 12);
  let int32Array = new Int32Array(memory.buffer, c, p * 3),
    f = Y0;
  try {
    Y0 = a;
    let w = layout(
        i === 0 || i === 2 || i === 3 || i === 4 ? i : 1,
        l,
        t,
        e,
        o,
        c,
      ),
      x = [];
    for (let b = 0; b < w; b++)
      x.push({
        x: int32Array[b * 3],
        y: int32Array[b * 3 + 1],
        d: int32Array[b * 3 + 2],
      });
    return x;
  } finally {
    Y0 = f;
  }
}
function xg(i, n, t, e) {
  let o = ((i || 6) * 1e3) / 60;
  if (t > 0 && n > 1 && o * (n - 1) > t) {
    o = t / (n - 1);
  }
  return {
    ms: o,
    once: t > 0 && !e,
  };
}
function ug({
  x: i,
  y,
  d,
  speed,
  life,
  halt = false,
  pierce = false,
  track = 0,
  box = [1, 1],
  cell = 32,
  foes = () => [],
  target = () => null,
}) {
  let u = [
      {
        x: i,
        y,
        d: ((d % 64) + 64) % 64,
        v: Math.max(0, speed),
        end: false,
      },
    ],
    c = Math.max(1, box[0] || 1),
    m = Math.max(1, box[1] || 1),
    f = (y, k) => y >= -Math.trunc(k / 2) && y < Math.ceil(k / 2),
    w = (y) => Math.round((y - cell / 2) / cell),
    x = (y, k) => {
      let C = w(y),
        T = w(k);
      return foes().some(([$, M]) => f(w($) - C, c) && f(w(M) - T, m));
    },
    b = halt || !pierce,
    v = (y) => {
      let C = u[y];
      if (C.end)
        return {
          ...C,
        };
      let { x: T, y: $, d, v: E } = C;
      if (track > 0 && y % track === 0) {
        let D = target();
        if (D) {
          let V = mr(D[0] - T, D[1] - $);
          if (V >= 0) {
            d = V;
          }
        }
      }
      let S = ms[d] / 1024,
        P = Wo[d] / 1024,
        q = E,
        N = false;
      do {
        let D = Math.min(10, q);
        T += S * D;
        $ += P * D;
        q -= D;
        if (b && x(T, $)) {
          if (halt) {
            E = 0;
          } else {
            N = true;
          }
          break;
        }
      } while (q > 0);
      return {
        x: T,
        y: $,
        d,
        v: E,
        end: N,
        hit: N,
      };
    };
  return {
    at(y) {
      let C = Math.max(0, Math.min(life, Math.floor(y)));
      for (; u.length <= C + 1 && u.length <= life;) u.push(v(u.length - 1));
      let T = u[C],
        $ = u[Math.min(C + 1, u.length - 1)],
        M = Math.max(0, Math.min(1, y - C));
      return T.end || y >= life
        ? {
            x: T.x,
            y: T.y,
            d: T.d,
            end: true,
            hit: !!T.hit,
          }
        : {
            x: T.x + ($.x - T.x) * M,
            y: T.y + ($.y - T.y) * M,
            d: $.end ? T.d : $.d,
            end: $.end && M >= 1,
            hit: $.end && M >= 1 && $.hit,
          };
    },
  };
}
var u5 =
  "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IAArA2iioCAAKwPQASAAKwOgAaIiCiAAKwOAAaKgoCILIAArAwCiIAArAxggACsDuAEgCCAAKwNYoiAJIAArA3CioCAKIAArA4gBoqCgIgyioCAAKwOoASAIIAArA0iiIAkgACsDYKKgIAogACsDeKKgoCIIIAArAzCioSAAKwPYASIJojkDACABIAkgCyADoiAMIASioCAIIAKioSIKIAArA+ABoiALIAaiIAwgB6KgIAggBaKhIgggACsD6AGioaI5AwggASAJIAogACsD6AGiIAggACsD4AGioKI5AxALC4oCAQBBgIDAAAuAAgAEAAD7AwAA7AMAANMDAACyAwAAhwMAAFMDAAAXAwAA1AIAAIkCAAA4AgAA4gEAAIcBAAApAQAAxwAAAGQAAAAAAAAAnP///zn////X/v//ef7//x7+///I/f//d/3//yz9///p/P//rfz//3n8//9O/P//Lfz//xT8//8F/P//APz//wX8//8U/P//Lfz//078//95/P//rfz//+n8//8s/f//d/3//8j9//8e/v//ef7//9f+//85////nP///wAAAABkAAAAxwAAACkBAACHAQAA4gEAADgCAACJAgAA1AIAABcDAABTAwAAhwMAALIDAADTAwAA7AMAAPsDAAA=";
var Do = null;
var Y0 = null;
var gg = null;
try {
  let i = Uint8Array.from(atob(u5), (s) => s.charCodeAt(0)),
    n = new WebAssembly.Module(i),
    { memory, axes, layout, ornament, ground_order, __heap_base } =
      new WebAssembly.Instance(n, {
        jx2: {
          random: (s) => Y0(s),
        },
      }).exports,
    d = (Number(__heap_base.value) + 7) & -8;
  if (d + 264 + 12288 + 264 + 28672 > memory.buffer.byteLength) {
    memory.grow(
      Math.ceil(
        (d + 264 + 12288 + 264 + 28672 - memory.buffer.byteLength) / 65536,
      ),
    );
  }
  Do = {
    memory,
    axes,
    layout,
    ornament,
    ground_order,
    base: d,
    input: new Float64Array(memory.buffer, d, 24),
    output: new Float64Array(memory.buffer, d + 192, 9),
    formation: new Int32Array(memory.buffer, d + 264, 3072),
    ornInput: new Float64Array(memory.buffer, d + 264 + 12288, 30),
    ornOutput: new Float64Array(memory.buffer, d + 264 + 12288 + 240, 3),
    groundInput: new Float64Array(memory.buffer, d + 264 + 12288 + 264, 3072),
    groundOutput: new Int32Array(
      memory.buffer,
      d + 264 + 12288 + 264 + 24576,
      1024,
    ),
  };
} catch (error) {
  gg = error;
}
function fs() {
  if (!Do)
    throw new Error(
      "Không thể khởi tạo WebAssembly đồ họa. Hãy tải lại trang.",
      {
        cause: gg,
      },
    );
}
function mg(i) {
  let { memory, base } = Do;
  if (!(i <= memory.buffer.byteLength)) {
    memory.grow(Math.ceil((i - memory.buffer.byteLength) / 65536));
    Do.input = new Float64Array(memory.buffer, base, 24);
    Do.output = new Float64Array(memory.buffer, base + 192, 9);
    Do.formation = new Int32Array(memory.buffer, base + 264, 3072);
    Do.ornInput = new Float64Array(memory.buffer, base + 264 + 12288, 30);
    Do.ornOutput = new Float64Array(memory.buffer, base + 264 + 12288 + 240, 3);
  }
}
function fg(i, n, t, e, o, a) {
  fs();
  let { axes, base, input, output } = Do;
  for (let h = 0; h < 3; h++)
    for (let g = 0; g < 3; g++)
      ((input[h * 3 + g] = i[n + h * 4 + g]),
        (input[9 + h * 3 + g] = i[t + h * 4 + g]));
  input[21] = e;
  input[22] = Math.cos(o);
  input[23] = Math.sin(o);
  axes(base, base + 192, 1);
  for (let h = 0; h < 9; h++) a[h] = output[h];
  return a;
}
function bg(i, n, t, e, o, a, r, l) {
  fs();
  let { ornament, base, ornInput, ornOutput } = Do;
  for (let c = 0; c < 9; c++) ((ornInput[c] = i[c]), (ornInput[9 + c] = n[c]));
  for (let c = 0; c < 3; c++)
    ((ornInput[18 + c] = t[c]), (ornInput[21 + c] = t[6 + c]));
  ornInput[24] = e;
  ornInput[25] = o;
  ornInput[26] = a;
  ornInput[27] = r;
  ornInput[28] = Math.cos(l);
  ornInput[29] = Math.sin(l);
  let u = base + 264 + 12288;
  ornament(u, u + 240);
  return [ornOutput[0], ornOutput[1], ornOutput[2]];
}
function yg(i, n) {
  fs();
  let e = i.length + n.length,
    { base, memory, ground_order } = Do,
    l = base + 264 + 12288 + 264;
  mg(l + e * 28);
  let d = new Float64Array(memory.buffer, l, e * 3),
    int32Array = new Int32Array(memory.buffer, l + e * 24, e);
  for (let p = 0; p < e; p++) {
    let h = p < i.length ? null : n[p - i.length],
      { key, y } = h ? h.it : i[p];
    d[p * 3] = key;
    d[p * 3 + 1] = y;
    d[p * 3 + 2] = h ? h.nb : 4;
  }
  ground_order(l, i.length, n.length, l + e * 24);
  return int32Array;
}
var vg = new Set(["S_HL", "S_HR"]);
function wg(i, n) {
  if (n) {
    let e = new Array(16).fill(0),
      o = new Array(16);
    for (let a = 0; a < 3; a++) {
      for (let r = 0; r < 3; r++) e[r * 4 + a] = n[a * 4 + r];
      e[12 + a] = -(
        n[a * 4] * n[12] +
        n[a * 4 + 1] * n[13] +
        n[a * 4 + 2] * n[14]
      );
    }
    e[15] = 1;
    for (let a = 0; a < 4; a++)
      for (let r = 0; r < 4; r++)
        o[a * 4 + r] =
          i[r] * e[a * 4] +
          i[4 + r] * e[a * 4 + 1] +
          i[8 + r] * e[a * 4 + 2] +
          i[12 + r] * e[a * 4 + 3];
    for (let a = 0; a < 16; a++) i[a] = o[a];
  }
  for (let e = 0; e < 4; e++) {
    let o = i[4 + e];
    i[4 + e] = i[8 + e];
    i[8 + e] = -o;
  }
  return i;
}
function jp(i) {
  let t = i.shotCut || 0;
  return () => (i.shotCut || 0) !== t;
}
function Ep(i) {
  i.shotCut = (i.shotCut || 0) + 1;
}
function kg(i, n, t) {
  let o = 0;
  for (let a of i || []) {
    let r = a.opt?.action;
    if (r && a.loop && n(r)) {
      a.loop = false;
      a.dur = Math.min(a.dur, t - a.t0);
      o++;
    }
  }
  return o;
}
function $g(i, n) {
  return Object.values(i || {}).some((e) => +e?.follow == +n);
}
function Hp({
  x,
  y,
  tx: t,
  ty: e,
  speed = 0,
  frame = 55.55555555555556,
  pierce = false,
  reach = 0,
  flightMs = 0,
}) {
  let p = t - x,
    h = (e - y) * 2,
    g = Math.hypot(p, h);
  if (speed > 0) {
    let c = pierce && reach > g && g > 1 ? reach : g,
      m = g > 1 ? c / g : 0;
    return {
      to: {
        sx: x + p * m,
        sy: y + (h * m) / 2,
      },
      ms: Math.max(60, Math.round((c / speed) * frame)),
    };
  }
  let u = flightMs
    ? pierce || !(reach > 0)
      ? flightMs
      : Math.max(60, Math.round(flightMs * Math.min(1, g / reach)))
    : Math.round(Math.max(160, Math.min(520, Math.hypot(t - x, e - y) * 2.2)));
  return {
    to: {
      sx: t,
      sy: e,
    },
    ms: u,
  };
}
function Tg(i, n) {
  return !!(
    i?.m &&
    i.m.speed === 0 &&
    !i.m.auto &&
    String(n?.target) === "1" &&
    +n?.ref != 1
  );
}
var $o = 8;
var g5 = 3;
export {
  $o,
  g5,
  createTextureFrameRenderer,
  dg,
  yg,
  bg,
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
  fs,
};
