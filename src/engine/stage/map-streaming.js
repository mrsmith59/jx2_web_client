import { bs, uploadAstcTexture } from "/src/engine/astc-textures.js";
export function createMapStreamingMethods(StageClass, basePrototype) {
  const methods = {
    installMapGpu() {
      if (this.mapGpuReady) return this.mapGpuReady;
      this.mapGpuReady = Promise.resolve();
      try {
        if (localStorage.getItem("jx2web.nomapgpu") === "1")
          return this.mapGpuReady;
      } catch {}
      let t = this.renderer?.getContext?.();
      if (
        typeof WebGL2RenderingContext === "undefined" ||
        !(t instanceof WebGL2RenderingContext) ||
        !t.getExtension("WEBGL_compressed_texture_astc") ||
        !this.fxGpuWorks(t, 37840)
      )
        return this.mapGpuReady;
      this.installSheetDecoder();
      let JX2SheetDecode = globalThis.JX2SheetDecode;
      if (typeof JX2SheetDecode !== "function") return this.mapGpuReady;
      let o = t.getParameter(t.MAX_TEXTURE_SIZE);
      this.mapGpuReady = fetch("assets/map-gpu/index.json", {
        signal: AbortSignal.timeout?.(4e3),
      })
        .then((a) => (a.ok ? a.json() : {}))
        .catch(() => ({}))
        .then((a) => {
          let l = new Map(
            Object.entries(a || {}).filter(([, d]) => {
              if (!Array.isArray(d) || d.length < 4) return false;
              let [p, h, g, u] = d;
              return (
                [p, h, g, u].every(
                  (c) => Number.isInteger(c) && c > 0 && c <= o,
                ) &&
                p === Math.ceil(g / 4) * 4 &&
                h === Math.ceil(u / 4) * 4
              );
            }),
          );
          if (l.size) {
            globalThis.JX2MapGpu = l;
            globalThis.JX2SheetDecode = (d) => {
              let p =
                  !String(d).includes("#") &&
                  /\/spr\/(\d+)\.(?:png|webp)(?:\?|$)/.exec(String(d)),
                h = p && l.get(p[1]);
              if (!h) return JX2SheetDecode(d);
              let [g, u, c, m, f, w, x] = h,
                b = () =>
                  JX2SheetDecode(d, g === c && u === m ? null : [g, u, c, m]),
                v = this.mapView?.ground?.baseIds?.has(p[1]);
              return fetch("assets/map-gpu/" + p[1] + ".astc", {
                signal: AbortSignal.timeout?.(v ? 5e3 : 25e3),
              })
                .then((y) => {
                  if (!y.ok) throw new Error(y.status);
                  return y.arrayBuffer();
                })
                .then((y) => {
                  let C = new DataView(y);
                  if (
                    y.byteLength !== 16 + g * u ||
                    C.getUint32(0, true) !== 1554098963 ||
                    (C.getUint32(4, true) & 16777215) !== 66564 ||
                    (C.getUint32(7, true) & 16777215) !== g ||
                    (C.getUint32(10, true) & 16777215) !== u ||
                    (C.getUint32(13, true) & 16777215) !== 1
                  )
                    throw new Error("ASTC");
                  let uint8ClampedArray = new Uint8ClampedArray(2304);
                  if (x !== void 0)
                    for (let $ = 0; $ < uint8ClampedArray.length; $ += 4)
                      ((uint8ClampedArray[$] = f),
                        (uint8ClampedArray[$ + 1] = w),
                        (uint8ClampedArray[$ + 2] = x),
                        (uint8ClampedArray[$ + 3] = 255));
                  return {
                    data: new Uint8Array(y, 16),
                    width: g,
                    height: u,
                    astc: true,
                    thumb: uint8ClampedArray,
                    webp: b,
                  };
                })
                .catch(b);
            };
          }
        });
      return this.mapGpuReady;
    },
    installSheetDecoder() {
      if (globalThis.JX2SheetDecode !== void 0) return;
      if (
        typeof OffscreenCanvas === "undefined" ||
        typeof Worker === "undefined"
      ) {
        globalThis.JX2SheetDecode = null;
        return;
      }
      let t = 4e4,
        e = 12e4,
        o = [],
        a = [],
        r = new Map(),
        l = 0,
        d = (u, c, m) => {
          let w = r.get(u);
          if (w) {
            r.delete(u);
            clearTimeout(w.timer);
            if (c) {
              w.reject(c);
            } else {
              w.resolve(m);
            }
          }
        },
        s = (u) => {
          let worker = new Worker(
              globalThis.__JX2_DIST?.worker || "/client/sheet-worker.js",
            ),
            f = 0;
          a[u] = performance.now();
          worker.onmessage = ({ data }) => {
            if (o[u] !== worker) {
              data.bitmap?.close();
              return;
            }
            a[u] = performance.now();
            d(
              data.id,
              data.error && new Error(data.error),
              !data.error && {
                data: new Uint8Array(data.data),
                width: data.width,
                height: data.height,
                bitmap: data.bitmap,
                thumb: new Uint8ClampedArray(data.thumb),
              },
            );
            if (!!bs && ((f += data.data?.byteLength || 0), !(f < 100663296))) {
              for (let b of r.values()) if (b.worker === worker) return;
              worker.terminate();
              o[u] = null;
            }
          };
          worker.onerror = () => {
            if (o[u] === worker) {
              h(u, "sheet worker");
            }
          };
          o[u] = worker;
        },
        p = (u, c) => {
          let f = u % o.length;
          try {
            if (!o[f]) {
              s(f);
            }
          } catch (error) {
            d(u, error);
            return;
          }
          c.worker = o[f];
          c.sent = performance.now();
          clearTimeout(c.timer);
          let w = () => {
            let b = performance.now();
            if (b - a[f] < t && b - c.sent < e) {
              c.timer = setTimeout(w, t / 4);
            } else {
              h(f, "sheet decode timeout");
            }
          };
          c.timer = setTimeout(w, t);
          try {
            o[f].postMessage({
              id: u,
              url: c.url,
              keep: c.keep,
              crop: c.crop,
              pad: c.pad,
              serialDecode: bs,
            });
          } catch (error) {
            d(u, error);
          }
        },
        h = (u, c) => {
          let f = o[u];
          try {
            f.terminate();
          } catch {}
          o[u] = null;
          for (let [w, x] of [...r])
            x.worker === f &&
              (x.retried ? d(w, new Error(c)) : ((x.retried = true), p(w, x)));
          console.warn("Sheet worker restarted:", c);
        };
      try {
        for (let u = 0; u < 2; u++) s(u);
      } catch {
        for (let u of o) u?.terminate();
        globalThis.JX2SheetDecode = null;
        return;
      }
      let g = false;
      try {
        g = localStorage.getItem("jx2web.bake") === "1";
      } catch {}
      globalThis.JX2SheetDecode = (u, c = null) =>
        new Promise((m, f) => {
          let [x, b] = String(u).split("#"),
            v = b ? globalThis.JX2SheetCrops?.get(b) : null,
            y = ++l,
            k = {
              resolve: m,
              reject: f,
              url: new URL(x, location.href).href,
              keep: g,
              crop: v,
              pad: c,
            };
          r.set(y, k);
          p(y, k);
        });
      this.renderer?.domElement?.addEventListener(
        "webglcontextrestored",
        () => {
          let mapView = this.mapView;
          if (!mapView) return;
          let m = new Set(mapView.sheetsInUse());
          for (let f of mapView.mats.keys()) {
            let w = mapView.sprites[+f.slice(1)]?.id;
            if (w != null) {
              m.add(w);
            }
          }
          for (let f of [...mapView.built.keys()]) mapView.drop(f);
          for (let f of m) mapView.freeSheet(f);
        },
      );
    },
    warmSheets() {
      let t = this.mapView?.mats;
      if (!t) return;
      let e = (this.warmedMats ||= new WeakSet());
      for (let o of t.values()) {
        if (e.has(o)) continue;
        e.add(o);
        let a = o.map;
        if (a?.isTexture) {
          this.sheetCount = (this.sheetCount || 0) + 1;
          o.visible = false;
          (async () => {
            if (a.userData?.promise)
              try {
                await a.userData.promise;
              } catch {}
            let l = performance.now() + 1e4;
            for (; !a.image?.width && performance.now() < l;)
              await new Promise((d) => setTimeout(d, 40));
            try {
              if (a.image?.decode) {
                await Promise.race([
                  a.image.decode(),
                  new Promise((d) => setTimeout(d, 1500)),
                ]);
              }
            } catch {}
            o.visible = false;
            try {
              if (a.image?.width) {
                await (this.sheetUploader ||= uploadAstcTexture(
                  this.renderer,
                )).upload(a);
              }
            } catch {}
            if (a.isDataTexture && a.image?.data) {
              a.image.data = null;
            }
            o.visible = true;
          })();
        }
      }
    },
    prefetchRegions(prefetchAt) {
      let mapView = this.mapView,
        o = this.cam;
      if (
        !mapView?.regions ||
        !o ||
        !this.vw ||
        mapView.screenKeys ||
        prefetchAt - (this.prefetchAt || 0) < 150
      )
        return;
      this.prefetchAt = prefetchAt;
      let a = o.x,
        r = o.y,
        l = this.vw / 2 / o.zoom,
        d = this.vh / 2 / o.zoom,
        s = Math.floor((a - l - 300) / 512),
        p = Math.floor((a + l + 300) / 512),
        h = Math.floor((r - d - 400) / 512),
        g = Math.floor((r + d + 400) / 512);
      if (this.gfxLow || bs) {
        for (let x of mapView.built.keys()) {
          let b = mapView.regions.get(x);
          if (
            b &&
            (b.rx < s - 1 || b.rx > p + 1 || b.ry < h - 1 || b.ry > g + 1)
          ) {
            mapView.drop(x);
          }
        }
        return;
      }
      let u = a - (this.prefetchX ?? a),
        c = r - (this.prefetchY ?? r);
      this.prefetchX = a;
      this.prefetchY = r;
      let m = Math.hypot(u, c),
        f = 1;
      if (prefetchAt - (this.sheetBudgetAt || 0) > 2e3) {
        this.sheetBudgetAt = prefetchAt;
        let x = 0,
          b = new Set();
        for (let v of mapView.mats.values()) {
          let y = v.map?.image;
          if (y && !b.has(v.map) && y.width) {
            b.add(v.map);
            x += y.width * y.height * (y.bpp || 4);
          }
        }
        this.sheetBytes = x;
      }
      if ((this.sheetBytes || 0) > 268435456) return;
      let w = null;
      for (let x = h - f; x <= g + f; x++)
        for (let b = s - f; b <= p + f; b++) {
          if (b >= s && b <= p && x >= h && x <= g) continue;
          let v = b + "," + x;
          if (!mapView.regions.has(v) || mapView.built.has(v)) continue;
          let y = (b + 0.5) * 512 - a,
            k = (x + 0.5) * 512 - r,
            C = m ? (y * u + k * c) / m : 0,
            T = Math.hypot(y, k) - C * 2;
          if (!w || T < w.score) {
            w = {
              key: v,
              score: T,
            };
          }
        }
      if (w) {
        mapView.build(w.key);
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
