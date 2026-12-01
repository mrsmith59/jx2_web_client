import { Texture, CompressedTexture } from "/src/engine/assets-renderer.js";
import { Fm, nv } from "/src/engine/combat-effects.js";
export function createEffectTexturesMethods(StageClass, basePrototype) {
  const methods = {
    turnOf(n) {
      let e = n.opt?.to,
        o = n.opt?.dir,
        a,
        r;
      if (o) ((a = o[0]), (r = o[1]));
      else if (e) {
        if (n.opt.move === 0) return null;
        let d = n.opt.flip ? -1 : 1;
        a = d * (e.sx - n.sx);
        r = d * 2 * (e.sy - n.sy);
      } else if (n.opt?.face) {
        let d = this.faceYaw(n.opt.face);
        if (d == null) return null;
        a = -Math.sin(d);
        r = -Math.cos(d);
      } else return null;
      let l = Math.hypot(a, r);
      return l < 0.001 ? null : [a / l, r / l];
    },
    sfxTex(n) {
      let e = (this._sfxTex ||= new Map()),
        o = e.get(n);
      return (
        o ||
        ((o = this.fxGpuTex(n)),
        o
          ? (e.set(n, o), o)
          : typeof createImageBitmap != "function"
            ? super.sfxTex(n)
            : ((o = new Texture()),
              (o.flipY = false),
              (o.magFilter = o.minFilter = 1006),
              (o.generateMipmaps = false),
              (o.colorSpace = "srgb"),
              e.set(n, o),
              (o.userData.loaded = fetch("assets/spr/" + n + ".png", {
                headers: {
                  Accept: "image/webp,image/*,*/*;q=0.8",
                },
              })
                .then((a) => {
                  if (!a.ok) throw new Error(a.status);
                  return a.blob();
                })
                .then((a) => createImageBitmap(a, this.fxDecodeOptions(n)))
                .then((a) => this.fxUpload(o, a))
                .catch(
                  () =>
                    new Promise((a) => {
                      let image = new Image();
                      image.onload = () => {
                        o.image = image;
                        o.needsUpdate = true;
                        o.userData.gpu = void 0;
                        a(o);
                      };
                      image.onerror = () => a(null);
                      image.src = "assets/spr/" + n + ".png";
                    }),
                )),
              o))
      );
    },
    fxDecodeOptions(n) {
      let e = {
          premultiplyAlpha: "none",
          colorSpaceConversion: "default",
        },
        o = this.sfxData?.spr?.[n],
        a = o ? Math.max(o.w, o.h) : 0,
        r = this.renderer?.capabilities?.maxTextureSize || a,
        l = o?.ornament && this.isPhone() ? Math.min(4096, r) : r;
      if (a > l) {
        Object.assign(e, {
          resizeWidth: Math.floor((o.w * l) / a),
          resizeHeight: Math.floor((o.h * l) / a),
          resizeQuality: "medium",
        });
      }
      return e;
    },
    fxGpuFormat() {
      if (this._fxGpuFmt !== void 0) return this._fxGpuFmt;
      this._fxGpuFmt = null;
      try {
        if (localStorage.getItem("jx2web.nogputex") === "1") return null;
      } catch {}
      let t = this.renderer?.getContext?.();
      if (
        !t ||
        typeof WebGL2RenderingContext === "undefined" ||
        !(t instanceof WebGL2RenderingContext)
      )
        return null;
      for (let [e, o, a, r] of [
        ["WEBGL_compressed_texture_astc", "astc", 37808, 37840],
        ["EXT_texture_compression_bptc", "bc7", 36492, 36493],
        ["WEBGL_compressed_texture_etc", "etc2", 37496, 37497],
      ])
        if (t.getExtension(e) && this.fxGpuWorks(t, r)) {
          this._fxGpuFmt = {
            name: o,
            format: a,
            internal: r,
          };
          break;
        }
      if (this._fxGpuFmt) {
        this._fxGpuIndex = fetch("assets/spr-gpu/index.json")
          .then((e) => (e.ok ? e.json() : {}))
          .catch(() => ({}))
          .then((fxGpuSheets) => {
            this.fxGpuSheets = fxGpuSheets;
            return fxGpuSheets;
          });
      }
      return this._fxGpuFmt;
    },
    fxGpuWorks(n, t) {
      let o = n.createTexture(),
        a = n.getParameter(n.TEXTURE_BINDING_2D);
      try {
        for (; n.getError(););
        n.bindTexture(n.TEXTURE_2D, o);
        n.compressedTexImage2D(n.TEXTURE_2D, 0, t, 4, 4, 0, new Uint8Array(16));
        return n.getError() === n.NO_ERROR;
      } catch {
        return false;
      } finally {
        n.bindTexture(n.TEXTURE_2D, a);
        n.deleteTexture(o);
      }
    },
    fxGpuTex(n) {
      let e = this.fxGpuFormat(),
        o = e && this.fxGpuSheets?.[n];
      if (!o) return null;
      let [a, r] = o,
        compressedTexture = new CompressedTexture([], a, r, e.format);
      compressedTexture.magFilter = compressedTexture.minFilter = 1006;
      compressedTexture.generateMipmaps = false;
      compressedTexture.colorSpace = "srgb";
      compressedTexture.userData.gpu = false;
      compressedTexture.userData.loaded = fetch(
        "assets/spr-gpu/" + n + "." + e.name + ".ktx",
      )
        .then((d) => {
          if (!d.ok) throw new Error(d.status);
          return d.arrayBuffer();
        })
        .then((d) => {
          let p = new DataView(d),
            h = (c) => p.getUint32(12 + c * 4, true);
          if (
            p.getUint32(0, true) !== 1481919403 ||
            h(0) !== 67305985 ||
            h(4) !== e.internal ||
            h(6) !== a ||
            h(7) !== r
          )
            throw new Error("KTX");
          let g = 64 + h(12),
            u = p.getUint32(g, true);
          compressedTexture.mipmaps = [
            {
              data: new Uint8Array(d, g + 4, u),
              width: a,
              height: r,
            },
          ];
          compressedTexture.needsUpdate = true;
          try {
            this.renderer.initTexture(compressedTexture);
          } catch {}
          compressedTexture.userData.gpu = true;
          return compressedTexture;
        })
        .catch(() => null);
      return compressedTexture;
    },
    fxUpload(n, t) {
      n.image = t;
      n.needsUpdate = true;
      let o = this.renderer?.getContext?.();
      if (
        t.width * t.height * 4 <= 2 * Fm ||
        typeof WebGL2RenderingContext === "undefined" ||
        !(o instanceof WebGL2RenderingContext) ||
        Math.max(t.width, t.height) >
          (this.renderer.capabilities?.maxTextureSize || 1 / 0)
      )
        return n;
      n.userData.gpu = false;
      let a = Math.max(8, Math.floor(Fm / 4 / t.width)),
        r = [];
      for (let l = 0; l < t.height; l += a)
        r.push(
          createImageBitmap(t, 0, l, t.width, Math.min(a, t.height - l), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "default",
          }).then((d) => ({
            y: l,
            b: d,
          })),
        );
      return Promise.all(r)
        .then(
          (l) =>
            new Promise((d) =>
              (this.fxJobs ||= []).push({
                tex: n,
                list: l,
                i: -1,
                done: d,
              }),
            ),
        )
        .catch(() => {
          n.userData.gpu = true;
          return n;
        });
    },
    stepFxUploads(n = performance.now() + nv) {
      let fxJobs = this.fxJobs;
      if (!fxJobs?.length) return;
      let renderer = this.renderer,
        a = renderer.getContext(),
        r = 0;
      for (; fxJobs.length && r++ < 4 && performance.now() < n;) {
        let l = fxJobs[0],
          d = l.tex;
        try {
          if (l.i < 0) {
            d.source.dataReady = false;
            renderer.initTexture(d);
            d.source.dataReady = true;
            l.i = 0;
            continue;
          }
          let { y, b } = l.list[l.i++];
          renderer.state.bindTexture(
            a.TEXTURE_2D,
            renderer.properties.get(d).__webglTexture,
          );
          a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL, false);
          a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          a.pixelStorei(
            a.UNPACK_COLORSPACE_CONVERSION_WEBGL,
            a.BROWSER_DEFAULT_WEBGL,
          );
          a.texSubImage2D(a.TEXTURE_2D, 0, 0, y, a.RGBA, a.UNSIGNED_BYTE, b);
          b.close?.();
          if (l.i < l.list.length) continue;
        } catch {
          d.source.dataReady = true;
          d.needsUpdate = true;
          try {
            renderer.initTexture(d);
          } catch {}
        }
        for (let s of l.list.slice(l.i)) s.b.close?.();
        fxJobs.shift();
        d.userData.gpu = true;
        l.done(d);
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
