/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
let previousDecode = Promise.resolve();
let radarQueue = Promise.resolve();
let radarSource = null;
let radarUrl = "";
let effectQueue = Promise.resolve();
function effectSkinPose(t, m, e, a, n, w) {
  const anim = t.anim,
    v = Math.floor(e),
    E = Math.min(v + 1, anim.nf - 1),
    r = e - v;
  for (let i = 0; i < t.bones.length; i++) {
    const o = m[i],
      f = i * 16;
    if (o < 0) {
      n.fill(0, f, f + 16);
      n[f] = n[f + 5] = n[f + 10] = n[f + 15] = 1;
      continue;
    }
    const x = (o * anim.nf + v) * 16,
      u = (o * anim.nf + E) * 16;
    for (let s = 0; s < 16; s++)
      w[s] = anim.m[x + s] * (1 - r) + anim.m[u + s] * r;
    for (let s = 0; s < 4; s++)
      for (let c = 0; c < 4; c++)
        n[f + s * 4 + c] =
          t.inv[f + s * 4] * w[c] +
          t.inv[f + s * 4 + 1] * w[4 + c] +
          t.inv[f + s * 4 + 2] * w[8 + c] +
          t.inv[f + s * 4 + 3] * w[12 + c];
  }
  for (let i = 0; i < t.nv; i++) {
    const o = t.pos[i * 3],
      f = t.pos[i * 3 + 1],
      x = t.pos[i * 3 + 2];
    let u = 0,
      s = 0,
      c = 0;
    for (let d = 0; d < 4; d++) {
      const p = t.sw[i * 4 + d];
      if (!p) continue;
      const l = t.si[i * 4 + d] * 16;
      u += p * (o * n[l] + f * n[l + 4] + x * n[l + 8] + n[l + 12]);
      s += p * (o * n[l + 1] + f * n[l + 5] + x * n[l + 9] + n[l + 13]);
      c += p * (o * n[l + 2] + f * n[l + 6] + x * n[l + 10] + n[l + 14]);
    }
    a[i * 3] = u;
    a[i * 3 + 1] = s;
    a[i * 3 + 2] = c;
  }
}
function bakeEffectFrames(t, m = 6291456) {
  const a = t?.anim,
    n = t?.nv,
    w = t?.bones?.length,
    g = n * a?.nf * 12;
  if (
    !a ||
    !Number.isSafeInteger(n) ||
    n <= 0 ||
    n > 8192 ||
    !Number.isSafeInteger(a.nf) ||
    a.nf < 2 ||
    a.nf > 512 ||
    !w ||
    w > 256 ||
    g > m ||
    !Array.isArray(a.bones) ||
    !Array.isArray(a.m) ||
    !Array.isArray(t.pos) ||
    !Array.isArray(t.si) ||
    !Array.isArray(t.sw) ||
    !Array.isArray(t.inv) ||
    a.bones.length > 256 ||
    a.m.length !== a.bones.length * a.nf * 16 ||
    t.pos.length !== n * 3 ||
    t.si.length !== n * 4 ||
    t.sw.length !== n * 4 ||
    t.inv.length !== w * 16
  )
    return null;
  for (let x = 0; x < t.si.length; x++)
    if (t.sw[x] && (!Number.isInteger(t.si[x]) || t.si[x] < 0 || t.si[x] >= w))
      return null;
  const y = t.bones.map((x) => a.bones.indexOf(x)),
    v = new Float32Array(w * 16),
    E = new Float32Array(16),
    r = new Float32Array(n * a.nf * 3),
    i = new Float32Array(n * 3);
  for (let x = 0; x < a.nf; x++)
    (effectSkinPose(t, y, x, i, v, E), r.set(i, x * n * 3));
  let o = 0;
  const f = [0.37, (a.nf - 1) * 0.43, (a.nf - 1) * 0.81];
  for (let x = 0; x < a.nf - 1; x++) f.push(x + 0.5);
  for (const x of f) {
    effectSkinPose(t, y, x, i, v, E);
    const u = Math.floor(x),
      s = Math.min(u + 1, a.nf - 1),
      c = x - u;
    for (let d = 0; d < n * 3; d++) {
      const p = r[u * n * 3 + d],
        l = Math.fround(p + (r[s * n * 3 + d] - p) * c),
        M = Math.abs(l - i[d]);
      if (!Number.isFinite(M)) return null;
      o = Math.max(o, M);
    }
  }
  return o > 0.005
    ? null
    : {
        nv: n,
        nf: a.nf,
        data: r,
        maxError: o,
      };
}
self.onmessage = async ({
  data: {
    id,
    url,
    keep,
    crop,
    pad,
    serialDecode,
    radar,
    rect,
    options,
    effectBake,
  },
}) => {
  if (effectBake) {
    effectQueue = effectQueue.then(async () => {
      try {
        const u = new URL(url, self.location.href);
        if (
          u.origin !== self.location.origin ||
          !/^\/assets\/effects\/[a-f0-9]{8}\.json$/.test(u.pathname) ||
          u.search ||
          u.hash
        )
          throw new Error("Effect URL");
        const response = await fetch(u.href);
        if (
          !response.ok ||
          Number(response.headers.get("content-length")) > 4194304
        )
          throw new Error("Effect size");
        const c = await response.text();
        if (c.length > 4194304) throw new Error("Effect size");
        const d = JSON.parse(c),
          p = {},
          l = new Map();
        let M = 0;
        for (const [h, A] of Object.entries(d)) {
          if (!A?.anim) continue;
          const F = JSON.stringify(A);
          let I = l.get(F);
          if (!l.has(F)) {
            I = bakeEffectFrames(A, Math.min(6291456, 8388608 - M));
            l.set(F, I);
            if (I) {
              M += I.data.byteLength;
            }
          }
          if (I) {
            p[h] = I;
          }
        }
        const b = [...new Set(Object.values(p).map((h) => h.data.buffer))];
        self.postMessage(
          {
            id,
            animations: p,
          },
          b,
        );
      } catch {
        self.postMessage({
          id,
          error: "Effect preparation",
        });
      }
    });
    return;
  }
  if (radar) {
    radarQueue = radarQueue.then(async () => {
      try {
        if (url !== radarUrl || !radarSource) {
          const response = await fetch(url);
          if (!response.ok) throw new Error("Radar HTTP");
          const c = await createImageBitmap(await response.blob());
          radarSource?.close();
          radarSource = c;
          radarUrl = url;
        }
        const u = await createImageBitmap(radarSource, ...rect, options);
        self.postMessage(
          {
            id,
            bitmap: u,
          },
          [u],
        );
      } catch {
        self.postMessage({
          id,
          error: "Radar decode",
        });
      }
    });
    return;
  }
  let i, o, f;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const u = await response.blob();
    if (serialDecode) {
      const h = previousDecode;
      previousDecode = new Promise((A) => {
        i = A;
      });
      await h;
    }
    o = await createImageBitmap(u, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none",
    });
    let width = o.width,
      height = o.height,
      d;
    if (crop) {
      const h = width / crop.w;
      width = Math.round(crop.W * h);
      height = Math.round(crop.H * h);
      f = new OffscreenCanvas(width, height);
      d = f.getContext("2d", {
        willReadFrequently: true,
      });
      d.imageSmoothingEnabled = false;
      for (const [A, F, I, k, B, C] of crop.rects)
        d.drawImage(
          o,
          Math.round(A * h),
          Math.round(F * h),
          Math.round(I * h),
          Math.round(k * h),
          Math.round(B * h),
          Math.round(C * h),
          Math.round(I * h),
          Math.round(k * h),
        );
      if (keep) {
        o.close();
        o = await createImageBitmap(f);
      }
    } else
      (pad && ([width, height] = pad),
        (f = new OffscreenCanvas(width, height)),
        (d = f.getContext("2d", {
          willReadFrequently: true,
        })),
        pad ? d.drawImage(o, 0, 0, pad[2], pad[3]) : d.drawImage(o, 0, 0),
        keep && pad && (o.close(), (o = await createImageBitmap(f))));
    const offscreenCanvas = new OffscreenCanvas(24, 24),
      l = offscreenCanvas.getContext("2d", {
        willReadFrequently: true,
      });
    l.drawImage(crop ? f : o, 0, 0, 24, 24);
    const M = l.getImageData(0, 0, 24, 24).data;
    if (!keep) {
      o.close();
      o = null;
    }
    const { data } = d.getImageData(0, 0, width, height);
    self.postMessage(
      {
        id,
        width,
        height,
        data: data.buffer,
        thumb: M.buffer,
        bitmap: keep ? o : null,
      },
      keep ? [data.buffer, M.buffer, o] : [data.buffer, M.buffer],
    );
    o = null;
  } catch (error) {
    self.postMessage({
      id,
      error: String(error?.message || error),
    });
  } finally {
    o?.close();
    if (f) {
      f.width = f.height = 0;
    }
    i?.();
  }
};
