var Ag = false;
var qp = 1048576;
var m5 = 3;
function uploadAstcTexture(i) {
  let t = i?.getContext?.(),
    e = [],
    weakMap = new WeakMap(),
    a =
      typeof WebGL2RenderingContext !== "undefined" &&
      t instanceof WebGL2RenderingContext;
  Ag = true;
  let r = (g) => {
      try {
        i.initTexture(g);
      } catch {}
      g.userData.gpu = true;
    },
    l = (g, u, c = null) => {
      let f = new Promise((w) => {
        let b = {
            tex: g,
            row: u,
            done: w,
            webp: c,
          },
          v = g.userData.mapGround
            ? e.findIndex((y) => !y.tex.userData.mapGround)
            : -1;
        if (v < 0) {
          e.push(b);
        } else {
          e.splice(v, 0, b);
        }
      });
      weakMap.set(g, f);
      return f;
    },
    d = (g) => {
      e.shift();
      weakMap.delete(g.tex);
    },
    s = (g) => {
      d(g);
      g.done();
    },
    p = (g) => {
      let { tex } = g;
      d(g);
      tex.dispose();
      tex.isCompressedTexture = false;
      tex.format = 1023;
      tex.mipmaps = [];
      tex.image = null;
      let m = Promise.resolve()
        .then(g.webp)
        .then((f) => {
          weakMap.delete(tex);
          if (tex.userData.gone) {
            f.bitmap?.close();
            return;
          }
          tex.isDataTexture = true;
          tex.image = f;
          tex.needsUpdate = true;
          tex.userData.bitmap = f.bitmap;
          tex.userData.thumb = f.thumb;
          return h.upload(tex);
        })
        .catch(() => {
          weakMap.delete(tex);
          tex.userData.ready = false;
          tex.userData.failedAt = performance.now();
        });
      weakMap.set(tex, m);
      m.then(g.done);
    },
    h = {
      upload(g) {
        if (g.userData.gone || g.userData.gpu) return Promise.resolve();
        let c = weakMap.get(g);
        if (c) return c;
        if (g.image?.astc) {
          let { data, width, height, webp } = g.image;
          g.isDataTexture = false;
          g.isCompressedTexture = true;
          g.format = 37808;
          g.mipmaps = [
            {
              data,
              width,
              height,
            },
          ];
          g.image = {
            width,
            height,
            bpp: 1,
          };
          g.generateMipmaps = false;
          g.needsUpdate = true;
          return l(g, -1, webp);
        }
        let image = g.image;
        return a && g.isDataTexture && image?.data?.byteLength > 2 * qp
          ? l(g, -1)
          : a
            ? l(g, null)
            : (r(g), Promise.resolve());
      },
      get pending() {
        return e.length;
      },
      frame(g = performance.now() + m5) {
        let c = 0;
        for (; e.length && c++ < 4 && performance.now() < g;) {
          let m = e[0],
            f = m.tex,
            image = f.image;
          if (m.row === null) {
            let x = !f.userData.gone;
            if (x) {
              r(f);
            }
            s(m);
            if (x && Ng) break;
            continue;
          }
          if (m.webp) {
            let x = f.mipmaps[0];
            if (f.userData.gone || !x?.data) {
              s(m);
              continue;
            }
            try {
              if (m.row < 0) {
                f.source.dataReady = false;
                try {
                  i.initTexture(f);
                } finally {
                  f.source.dataReady = true;
                }
                if (
                  !i.properties.get(f).__webglTexture ||
                  t.getError() !== t.NO_ERROR
                )
                  throw new Error("ASTC storage");
                m.row = 0;
                continue;
              }
              let width = x.width,
                v = width * 4,
                y = Math.min(
                  x.height - m.row,
                  4 * Math.max(1, Math.floor(qp / v)),
                );
              i.state.bindTexture(
                t.TEXTURE_2D,
                i.properties.get(f).__webglTexture,
              );
              t.compressedTexSubImage2D(
                t.TEXTURE_2D,
                0,
                0,
                m.row,
                width,
                y,
                37840,
                x.data.subarray((m.row / 4) * v, ((m.row + y) / 4) * v),
              );
              if (t.getError() !== t.NO_ERROR) throw new Error("ASTC upload");
              m.row += y;
              if (m.row < x.height) continue;
            } catch {
              p(m);
              continue;
            }
            x.data = null;
            f.userData.gpu = true;
            s(m);
            continue;
          }
          if (f.userData.gone || !image?.data) {
            s(m);
            continue;
          }
          try {
            if (m.row < 0) {
              f.source.dataReady = false;
              i.initTexture(f);
              f.source.dataReady = true;
              m.row = 0;
              continue;
            }
            let __webglTexture = i.properties.get(f).__webglTexture,
              width = image.width,
              v = Math.min(
                image.height - m.row,
                Math.max(8, Math.floor(qp / 4 / width)),
              );
            i.state.bindTexture(t.TEXTURE_2D, __webglTexture);
            t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, false);
            t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            t.pixelStorei(t.UNPACK_ALIGNMENT, 1);
            t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, t.NONE);
            t.texSubImage2D(
              t.TEXTURE_2D,
              0,
              0,
              m.row,
              width,
              v,
              t.RGBA,
              t.UNSIGNED_BYTE,
              image.data.subarray(m.row * width * 4, (m.row + v) * width * 4),
            );
            m.row += v;
            if (m.row < image.height) continue;
          } catch {
            f.source.dataReady = true;
            f.needsUpdate = true;
            r(f);
          }
          f.userData.gpu = true;
          s(m);
        }
      },
    };
  return h;
}
var ti = 512;
var f5 = 96;
var b5 = 2;
var y5 = 8e3;
var v5 = 1e4;
var Cg = 512;
var $l = globalThis.navigator?.userAgent || "";
var bs =
  /Version\/.*Safari\//.test($l) &&
  !/Chrome|Chromium|Android|iPhone|iPad|Mobile/i.test($l) &&
  !globalThis.matchMedia?.("(pointer:coarse)").matches;
var Ng =
  /AppleWebKit\//.test($l) &&
  (/iPhone|iPad|iPod/.test($l) ||
    (/Macintosh/.test($l) && globalThis.navigator?.maxTouchPoints > 1));
var w5 = bs || Ng;
var Mg =
  globalThis.matchMedia?.("(pointer:coarse)").matches ||
  /Android|iPhone|iPad|Mobile/i.test(globalThis.navigator?.userAgent || "")
    ? 24
    : 40;
export { Ag, ti, Cg, f5, w5, b5, y5, Mg, bs, v5, uploadAstcTexture };
