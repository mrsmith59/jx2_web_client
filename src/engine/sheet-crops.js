import { k5, $5 } from "/src/engine/map-texture-cache.js";
import { Pg } from "/src/engine/effect-batching.js";
function collectSheetCrops(i) {
  if (!i || i.prototype.sheetCrops) return false;
  try {
    if (globalThis.localStorage?.getItem("jx2web.nocrop") === "1") return false;
  } catch {}
  let prototype = i.prototype,
    { build } = prototype;
  function o(a) {
    if (a.cropPlanned) return;
    a.cropPlanned = true;
    let JX2MapGpu = globalThis.JX2MapGpu,
      d = null,
      s = 0;
    if (JX2MapGpu && Array.isArray(a.sprites))
      for (let c = 0; c < a.sprites.length; c++) {
        let m = a.sprites[c],
          f = m && JX2MapGpu.get(String(m.id));
        if (!(!f || (f[0] === f[2] && f[1] === f[3]))) {
          d ||= a.sprites.slice();
          d[c] = {
            ...m,
            w: (m.w * f[0]) / f[2],
            h: (m.h * f[1]) / f[3],
          };
        }
      }
    let p = a.data?.__aoi ? a.data.uf : null;
    if (
      (a.data?.__aoi && !Array.isArray(p)) ||
      typeof globalThis.JX2SheetDecode !== "function" ||
      !Array.isArray(a.sprites)
    ) {
      if (d) {
        a.sprites = d;
      }
      return;
    }
    let h = new Map(),
      g = (c, m) => {
        let w = a.sprites[c];
        if (!w?.f?.length) return;
        if (w.iv > 1 && w.f.length > 1) {
          h.set(c, null);
          return;
        }
        let x = h.get(c);
        if (x !== null) {
          if (!x) {
            h.set(c, (x = new Set()));
          }
          x.add(m % w.f.length);
        }
      };
    if (Array.isArray(p)) {
      for (let [c, m] of p)
        if (m === null) h.set(c, null);
        else if (Array.isArray(m)) for (let f of m) g(c, f);
    } else
      for (let { r } of a.regions.values()) {
        for (let m = 0; r.g && m < r.g.length; m += 4) g(r.g[m], r.g[m + 1]);
        for (let m = 0; r.f && m < r.f.length; m += 4) g(r.f[m], r.f[m + 1]);
        for (let m = 0; r.o && m < r.o.length; m += 6) g(r.o[m], r.o[m + 1]);
      }
    let u = (globalThis.JX2SheetCrops ||= new Map());
    for (let [c, m] of h) {
      let f = a.sprites[c];
      if (!m || f.w * f.h < k5 || JX2MapGpu?.has(String(f.id))) continue;
      let w = [...m]
        .filter(($) => f.f[$]?.[2] > 0 && f.f[$]?.[3] > 0)
        .sort(($, M) => f.f[M][3] - f.f[$][3] || $ - M);
      if (!w.length) continue;
      let x = new Map(),
        b = 1,
        v = 1,
        y = 0,
        k = 0;
      for (let $ of w) {
        let [, , M, E] = f.f[$];
        if (b > 1 && b + M + 1 > f.w) {
          b = 1;
          v += y + 1;
          y = 0;
        }
        x.set($, [b, v]);
        b += M + 1;
        y = Math.max(y, E);
        k = Math.max(k, b);
      }
      let C = v + y + 1;
      if (k * C > $5 * f.w * f.h) continue;
      let T = f.id + "@" + a.id;
      u.set(T, {
        w: f.w,
        h: f.h,
        W: k,
        H: C,
        rects: w.map(($) => {
          let [E, S, P, q] = f.f[$],
            [N, D] = x.get($);
          return [E, S, P, q, N, D];
        }),
      });
      d ||= a.sprites.slice();
      d[c] = {
        ...f,
        id: T,
        w: k,
        h: C,
        f: f.f.map(($, M) =>
          x.has(M)
            ? [...x.get(M), $[2], $[3], ...$.slice(4)]
            : [0, 0, 0, 0, ...$.slice(4)],
        ),
      };
      s += f.w * f.h - k * C;
    }
    if (d) {
      a.sprites = d;
    }
    a.cropSaved = s;
  }
  prototype.sheetCrops = true;
  prototype.build = function (a) {
    o(this);
    return build.call(this, a);
  };
  prototype.mergeRegions = function (a) {
    if (!a) return 0;
    let l = [];
    for (let [d, s] of Object.entries(a)) {
      if (this.regions.has(d)) continue;
      let [p, h] = d.split(",").map(Number),
        g = s.b ? Uint8Array.from(atob(s.b), (c) => c.charCodeAt(0)) : null,
        u = {
          rx: p,
          ry: h,
          r: s,
          bits: g,
        };
      this.regions.set(d, u);
      if (this.data?.regions) {
        this.data.regions[d] = s;
      }
      if (this.objPrepared) {
        Pg(this, u);
      }
      l.push(d);
    }
    if (l.length) {
      this.onRegionsMerged?.(l);
    }
    return l.length;
  };
  return true;
}
export { collectSheetCrops };
