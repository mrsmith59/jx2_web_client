import {
  ShaderChunk,
  WorldMap,
  BufferGeometry,
  BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  WebGLRenderTarget,
  ShaderMaterial,
  OrthographicCamera,
  Scene,
  Texture,
  DoubleSide,
  WORLD_SCALE,
} from "/src/engine/assets-renderer.js";
import { CHAT_FACES, wl } from "/src/ui/chat-faces.js";
import { Rp, Jg, Zg } from "/src/engine/character-batching.js";
import { createMapTextureCache } from "/src/engine/map-texture-cache.js";
import { createMapBatchRenderer } from "/src/engine/map-batching.js";
import { collectSheetCrops } from "/src/engine/sheet-crops.js";
import { qg } from "/src/engine/effect-batching.js";
import { bg } from "/src/engine/texture-frames.js";
var tm = [
  "attack",
  "channel",
  "missiles",
  "display",
  "persist",
  "reach",
  "pierce",
  "flightMs",
  "form",
  "params",
  "cast",
  "speed",
  "sp1",
  "burst",
];
function _p(i, n) {
  return Array.isArray(i)
    ? i.map((t) => {
        let e = t?.data;
        if (t?.kind === "hit" && Array.isArray(e?.h))
          return {
            ...t,
            data: G5(e.h),
          };
        if (
          !e ||
          (t.kind !== "cast" && t.kind !== "rcast") ||
          (t.kind === "rcast" &&
            !("relayed" in e) &&
            ((e = {
              ...e,
              relayed: true,
            }),
            (t = {
              ...t,
              data: e,
            })),
          e.rk === void 0)
        )
          return t;
        let o = `${e.skill}:${e.rk}`;
        if (tm.some((r) => r in e)) {
          let r = {};
          for (let l of tm) l in e && (r[l] = e[l]);
          n.set(o, r);
          if (n.size > 2e3) {
            n.delete(n.keys().next().value);
          }
          return t;
        }
        let a = n.get(o);
        return a
          ? {
              ...t,
              data: {
                ...a,
                ...e,
              },
            }
          : t;
      })
    : i;
}
function G5([i, n, t, e, o, a]) {
  let r = {
    idx: i,
    to: t & 4 ? "player" : "mon",
  };
  if (t & 2) {
    r.miss = true;
  } else {
    r.dmg = n;
  }
  if (t & 1) {
    r.crit = true;
  }
  if (e >= 0) {
    r.skill = e;
  }
  if (o >= 0) {
    r.series = o;
  }
  if (t & 8) {
    r.relayed = true;
    r.from = a;
  } else {
    if (a) {
      r.from = a;
    }
  }
  if (t & 16) {
    r.addenda = true;
  }
  return r;
}
function Cl(i, n, t) {
  if (!i) return null;
  let e = n.get(i);
  return e?.sx !== void 0
    ? e
    : t && i === t.idx
      ? {
          sx: t.sx,
          sy: t.sy,
          self: true,
        }
      : null;
}
function nm(i, n, t) {
  return !Array.isArray(i.aim) || Cl(i.target, n, t)
    ? i
    : {
        ...i,
        x: i.aim[0],
        y: i.aim[1],
      };
}
function em(i, n, t, e = 3e3) {
  return !!i && i.skill === +n && t - i.at >= 0 && t - i.at < e;
}
var sd = 55.55555555555556;
var V5 = 12;
var X5 = V5 * sd;
var U5 = 20;
var im = -1;
var rd = 18;
var Q5 = 0.1;
var Y5 = 18;
var Ml = 1;
var J5 = 300;
var Z5 = 30;
var t4 = 84;
var n4 = 10;
var e4 = 12;
function i4(i) {
  let n = Math.min(i, rd),
    t = U5 * i + im * ((n * n) / 2) + (i > rd ? im * rd * (i - rd) : 0);
  return [Math.max(0, t), 1 + Q5 * Math.min(i, Y5)];
}
function om(i, n) {
  let t = [...i],
    e = [];
  for (let d = 0; d < t.length; d += 2) e.push(t.slice(d, d + 2).join(""));
  let o = e.length,
    a = Math.trunc(((o - 1) * 20 + 108) / 10) - Math.floor(n);
  if (a < -15) return null;
  if (a < -4)
    return {
      whole: [i, t4],
    };
  let r = [],
    l = Math.trunc(-o / 2) * 15;
  e.forEach((d, s) => {
    let p = a - Math.trunc(((o - s - 1) * 20) / 10);
    if (!(Math.max(p, 0) >= 11)) {
      l += 15;
      r.push([d, l, Z5 + (5 - Math.max(p, 0)) * 10]);
    }
  });
  return {
    pieces: r,
  };
}
var SkillWordSprites = class {
  constructor() {
    this.live = [];
    this.ready = false;
    this.table = null;
    this.img = null;
    this.cache = new Map();
    this.loading = null;
  }
  load() {
    return (this.loading ||= fetch("assets/skill-words.json")
      .then((n) => (n.ok ? n.json() : null))
      .then((table) => {
        if (!table) return;
        this.table = table;
        let image = new Image();
        image.src = "assets/" + table.sheet;
        return new Promise((e) => {
          image.onload = () => {
            this.img = image;
            this.ready = true;
            e();
          };
          image.onerror = () => e();
        });
      })
      .catch(() => {}));
  }
  wordsFor(n) {
    return this.table?.words?.[String(n)] || null;
  }
  nameFor(n) {
    return this.table?.names?.[String(n)] || null;
  }
  showName(n, t) {
    let e = this.nameFor(n);
    return e
      ? ((this.names ||= []),
        (this.nameSeq = (this.nameSeq || 0) + 1),
        this.names.push({
          text: e[0],
          where: t,
          t0: performance.now(),
          side: this.nameSeq % 2 ? -15 : 15,
        }),
        this.names.length > 20 && this.names.shift(),
        true)
      : false;
  }
  schedule(n, t, e, o = () => true) {
    if (!this.table && t?.length) {
      let l = performance.now();
      this.load().then(() => {
        if (!this.table) return;
        let d = performance.now() - l;
        this.schedule(
          n,
          t.map((s) => (s || 0) - d),
          e,
          o,
        );
      });
      return 0;
    }
    let a = this.wordsFor(n);
    if (!a || !t?.length) return 0;
    let r = 0;
    t.forEach((l, d) => {
      let s = a[d];
      if (!(!s || (l || 0) < -J5)) {
        r++;
        setTimeout(
          () => {
            if (o()) {
              this.live.push({
                codes: s[2].split(" "),
                text: s[1],
                where: e,
                t0: performance.now(),
              });
            }
          },
          Math.max(0, l || 0),
        );
      }
    });
    return r;
  }
  render(n, t) {
    let e = n.join(" ") + "@" + t,
      o = this.cache.get(e);
    if (o) return o;
    let glyphs = this.table.glyphs,
      r = n.map((g) => glyphs[g]).filter(Boolean),
      l = r.reduce((g, u) => g + u[2], 0),
      cell = this.table.cell;
    if (!l) return null;
    let s = document.createElement("canvas");
    s.width = Math.ceil(l * Ml * t);
    s.height = Math.ceil(cell * Ml * t);
    let p = s.getContext("2d");
    p.imageSmoothingEnabled = false;
    let h = 0;
    for (let g of r)
      (p.drawImage(
        this.img,
        g[0],
        g[1],
        g[2],
        g[3],
        Math.round(h * Ml * t),
        0,
        Math.round(g[2] * Ml * t),
        Math.round(g[3] * Ml * t),
      ),
        (h += g[2]));
    if (this.cache.size > 200) {
      this.cache.clear();
    }
    this.cache.set(e, s);
    return s;
  }
  draw(n, t, e, o, a, r, l = performance.now()) {
    if (this.names?.length) {
      this.drawNames(n, t, e, o, a, r, l);
    }
    if (!(!this.ready || !this.live.length)) {
      this.live = this.live.filter((d) => l - d.t0 < X5);
      for (let d of this.live) {
        let s = r(d.where);
        if (!s) continue;
        let p = this.render(d.codes, a);
        if (!p) continue;
        let [h, g] = i4((l - d.t0) / sd),
          u = ((s[0] - t.x) * t.zoom + e / 2) * a,
          c = ((s[1] - s[2] - t.y) * t.zoom + o / 2) * a - (6 + h) * a,
          m = p.width * g,
          f = p.height * g;
        n.globalAlpha = 0.9411764705882353;
        n.drawImage(
          p,
          Math.round(u - m / 2),
          Math.round(c - f),
          Math.round(m),
          Math.round(f),
        );
        n.globalAlpha = 1;
      }
    }
  }
  drawNames(n, t, e, o, a, r, l) {
    this.names = this.names.filter((d) => om(d.text, (l - d.t0) / sd));
    n.textAlign = "center";
    n.textBaseline = "middle";
    n.lineJoin = "round";
    for (let d of this.names) {
      let s = r(d.where);
      if (!s) continue;
      let p = om(d.text, (l - d.t0) / sd);
      if (!p) continue;
      let h = ((s[0] - t.x) * t.zoom + e / 2) * a + d.side * a,
        g = ((s[1] - (s[3] ?? s[2]) - t.y) * t.zoom + o / 2) * a,
        u = (c, m, f, w, x) => {
          n.font = `${w * a}px system-ui,sans-serif`;
          n.lineWidth = 2 * a;
          n.strokeStyle = "rgba(0,0,0,.8)";
          n.fillStyle = x;
          n.strokeText(c, m, f);
          n.fillText(c, m, f);
        };
      if (p.whole) u(p.whole[0], h, g - p.whole[1] * a, e4, "#00ff00");
      else
        for (let [c, m, f] of p.pieces)
          u(c, h + m * a, g - f * a, n4, "#ff0000");
    }
  }
};
var dd = class {
  constructor(delay = 85) {
    this.delay = delay;
    this.samples = [];
    this.jitter = 0;
    this.lag = delay;
  }
  push(n, received) {
    let player = n.player,
      o = n.motionTime ?? n.time,
      a = {
        x: player.fx ?? player.x,
        y: player.fy ?? player.y,
        map: player.map,
        moving: player.moving,
        time: o,
      },
      r = this.samples.at(-1);
    if (
      !r ||
      r.map !== a.map ||
      n.motionEpoch !== this.epoch ||
      Math.hypot(a.x - r.x, a.y - r.y) > 12 ||
      received - this.received > 1e3
    )
      ((this.samples = [a]),
        (this.offset = received - o),
        (this.epoch = n.motionEpoch));
    else {
      if (o > r.time) {
        this.samples.push(a);
      } else {
        if (o === r.time) {
          this.samples[this.samples.length - 1] = a;
        }
      }
      let l = received - this.received;
      this.offset = Math.min(this.offset + l * 0.002, received - o);
      this.jitter = Math.max(
        received - o - this.offset,
        this.jitter - l * 0.015,
      );
    }
    this.received = received;
    if (this.samples.length > 40) {
      this.samples.shift();
    }
  }
  at(n) {
    let t = Math.min(250, Math.max(this.delay, this.jitter + 30));
    this.lag += Math.max(-0.5, Math.min(2, (t - this.lag) * 0.1));
    let e = n - this.offset - this.lag;
    for (; this.samples.length > 2 && this.samples[1].time <= e;)
      this.samples.shift();
    let o = this.samples[0],
      a = this.samples[1];
    if (!o) return null;
    if (!a || e <= o.time) return o;
    let r = Math.min(1, (e - o.time) / (a.time - o.time));
    return {
      x: o.x + (a.x - o.x) * r,
      y: o.y + (a.y - o.y) * r,
      moving: r < 1 ? Math.hypot(a.x - o.x, a.y - o.y) > 0.001 : a.moving,
    };
  }
};
var cd = 18;
var F$ = 1e3 / cd;
function Dp(i, n, t, e = cd) {
  let o = i.speed > 0 ? i.speed : n,
    a = i.x,
    r = i.y,
    l = (Math.max(0, t) * (o || 0)) / e,
    d = 0,
    s = i.path || [];
  for (; l > 0 && d < s.length;) {
    let [p, h] = s[d],
      g = Math.hypot(p - a, h - r);
    if (g <= l) {
      a = p;
      r = h;
      l -= g;
      d++;
    } else {
      a += ((p - a) / g) * l;
      r += ((h - r) / g) * l;
      l = 0;
    }
  }
  return {
    x: a,
    y: r,
    moving: d < s.length,
  };
}
var pd = class {
  constructor() {
    this.frame = null;
    this.at = 0;
    this.hz = cd;
  }
  push(frame, t, e, character) {
    if (!Number.isFinite(frame)) return;
    let a = e === 24 ? 24 : cd;
    if (this.frame === null || this.hz !== a || this.character !== character) {
      this.frame = frame;
      this.at = t;
      this.hz = a;
      this.character = character;
      return;
    }
    let r = this.now(t),
      l = frame - r;
    this.frame = Math.abs(l) > 3 ? frame : r + l * 0.1;
    this.at = t;
  }
  now(n) {
    return this.frame === null
      ? null
      : this.frame + ((n - this.at) * this.hz) / 1e3;
  }
};
var Wp = (i) =>
  typeof Buffer !== "undefined"
    ? Buffer.from(i, "base64")
    : Uint8Array.from(atob(i), (n) => n.charCodeAt(0));
var SkillEffectRenderer = class {
  constructor(n) {
    this.regions = new Map();
    this.traps = new Map();
    this.missileRegions = Object.values(n.regions).some((r) => r.m)
      ? new Map()
      : null;
    for (let [r, l] of Object.entries(n.regions)) {
      this.regions.set(r, l.b ? Wp(l.b) : null);
      if (this.missileRegions) {
        this.missileRegions.set(r, l.m ? Wp(l.m) : null);
      }
      if (l.mh?.length) {
        let p = new Map();
        for (let h = 0; h < l.mh.length; h += 2) p.set(l.mh[h], l.mh[h + 1]);
        (this.missileHalves ||= new Map()).set(r, p);
      }
      let [d, s] = r.split(",").map(Number);
      for (let p = 0; p < (l.t?.length || 0); p += 4)
        for (let h = 0; h < Math.max(1, l.t[p + 2]); h++)
          this.traps.set(
            `${d * 16 + l.t[p] + h},${s * 32 + l.t[p + 1]}`,
            l.t[p + 3],
          );
    }
    let t = Number.isFinite(n.rx0) ? n.rx0 : 1 / 0,
      e = Number.isFinite(n.ry0) ? n.ry0 : 1 / 0,
      o = Number.isFinite(n.rx1) ? n.rx1 : -1 / 0,
      a = Number.isFinite(n.ry1) ? n.ry1 : -1 / 0;
    for (let r of this.regions.keys()) {
      let [l, d] = r.split(",").map(Number);
      t = Math.min(t, l);
      e = Math.min(e, d);
      o = Math.max(o, l);
      a = Math.max(a, d);
    }
    if (t === 1 / 0) {
      t = e = 0;
      o = a = -1;
    }
    this.rx0 = t;
    this.ry0 = e;
    this.rw = o - t + 1;
    this.rh = a - e + 1;
    this.flat = new Array(Math.max(0, this.rw * this.rh)).fill(void 0);
    for (let [r, l] of this.regions) {
      let [d, s] = r.split(",").map(Number);
      this.flat[(s - e) * this.rw + (d - t)] = l;
    }
    this.cx0 = t * 16 - 1;
    this.cy0 = e * 32 - 1;
    this.ch = this.rh * 32 + 2;
  }
  mergeRegions(n) {
    if (!n) return 0;
    let t = 0;
    for (let [e, o] of Object.entries(n)) {
      if (this.regions.has(e)) continue;
      let a = o.b ? Wp(o.b) : null;
      this.regions.set(e, a);
      let [r, l] = e.split(",").map(Number),
        d = r - this.rx0,
        s = l - this.ry0;
      if (d >= 0 && s >= 0 && d < this.rw && s < this.rh) {
        this.flat[s * this.rw + d] = a;
      }
      t++;
    }
    return t;
  }
  blocked(n, t) {
    n = Math.floor(n);
    t = Math.floor(t);
    if (this.obstacles?.size && this.obstacles.has(n * 1e6 + t)) return true;
    let e = Math.floor(n / 16) - this.rx0,
      o = Math.floor(t / 32) - this.ry0;
    if (e < 0 || o < 0 || e >= this.rw || o >= this.rh) return true;
    let a = this.flat[o * this.rw + e];
    if (a === void 0) return true;
    let r = (((n % 16) + 16) % 16) * 32 + (((t % 32) + 32) % 32);
    return a ? !!((a[r >> 3] >> (r & 7)) & 1) : false;
  }
  nearest(n, t, e = 32) {
    n = Math.floor(n);
    t = Math.floor(t);
    for (let o = 0; o <= e; o++)
      for (let a = -o; a <= o; a++)
        for (let r = -o; r <= o; r++)
          if (
            Math.max(Math.abs(a), Math.abs(r)) === o &&
            !this.blocked(n + a, t + r)
          )
            return [n + a, t + r];
    return null;
  }
  *crossedCells(n, t, e, o) {
    let a = e - n,
      r = o - t,
      l = Math.sign(a),
      d = Math.sign(r),
      s = Math.round(n),
      p = Math.round(t),
      h = Math.round(e),
      g = Math.round(o),
      u = a ? 1 / Math.abs(a) : 1 / 0,
      c = r ? 1 / Math.abs(r) : 1 / 0,
      m = a ? (s + l * 0.5 - n) / a : 1 / 0,
      f = r ? (p + d * 0.5 - t) / r : 1 / 0;
    for (
      yield {
        x: s,
        y: p,
        t: 0,
      };
      s !== h || p !== g;
    ) {
      let w = s === h ? 1 / 0 : m,
        x = p === g ? 1 / 0 : f,
        b = Math.min(w, x);
      if (Math.abs(w - x) < 1e-10) {
        s += l;
        p += d;
        m += u;
        f += c;
      } else {
        if (w < x) {
          s += l;
          m += u;
        } else {
          p += d;
          f += c;
        }
      }
      yield {
        x: s,
        y: p,
        t: b,
      };
    }
  }
  missileBlockedAt(n, t) {
    let e = Math.round(n),
      o = Math.round(t);
    if (!this.missileRegions) return this.blocked(e, o);
    let a = `${Math.floor(e / 16)},${Math.floor(o / 32)}`,
      r = this.missileRegions.get(a);
    if (!r) return false;
    let l = (((e % 16) + 16) % 16) * 32 + (((o % 32) + 32) % 32);
    if (!((r[l >> 3] >> (l & 7)) & 1)) return false;
    let d = this.missileHalves?.get(a)?.get(l);
    if (!d) return true;
    let s = (n - e + 0.5) * 32,
      p = (t - o + 0.5) * 32;
    return d === 2
      ? s + p <= 32
      : d === 3
        ? s >= p
        : d === 4
          ? p >= s
          : s + p >= 32;
  }
  missileBlocked(n, t) {
    return this.missileBlockedAt(n, t);
  }
  firstBlocked(n, t, e, o) {
    let a = Math.hypot(e - n, o - t);
    if (!a) return null;
    let r = (e - n) / a,
      l = (o - t) / a,
      d = Math.round(n),
      s = Math.round(t);
    for (let p = 0.25; p <= a; p += 0.25) {
      let h = n + r * p,
        g = t + l * p;
      if (
        !(Math.round(h) === d && Math.round(g) === s) &&
        this.missileBlockedAt(h, g)
      )
        return p;
    }
    return null;
  }
  targetVisible(n, t, e, o) {
    if (this.missileBlockedAt(n, t)) return false;
    let a = e - n,
      r = o - t,
      l = Math.max(Math.abs(a), Math.abs(r));
    if (l <= 0.5) return true;
    let d = Math.max(0, 1 - 0.5 / l - 1e-7);
    return this.firstBlocked(n, t, n + a * d, t + r * d) == null;
  }
  approachTrap(n, t, e, o) {
    let a;
    for (let r of this.crossedCells(n, t, e, o)) {
      if (this.blocked(r.x, r.y)) {
        let l = this.traps.get(`${r.x},${r.y}`);
        return l &&
          a &&
          Math.abs(r.x - a.x) + Math.abs(r.y - a.y) === 1 &&
          this.clearLine(n, t, a.x, a.y)
          ? {
              point:
                a.x === Math.round(n) && a.y === Math.round(t)
                  ? [n, t]
                  : [a.x, a.y],
              script: l,
            }
          : null;
      }
      a = r;
    }
    return null;
  }
  clearLine(n, t, e, o) {
    let a = e - n,
      r = o - t,
      l = Math.floor(n + 0.5),
      d = Math.floor(t + 0.5),
      s = Math.floor(e + 0.5),
      p = Math.floor(o + 0.5),
      h = Math.sign(a),
      g = Math.sign(r),
      u = a ? 1 / Math.abs(a) : 1 / 0,
      c = r ? 1 / Math.abs(r) : 1 / 0,
      m = a ? (l + (h > 0 ? 0.5 : -0.5) - n) / a : 1 / 0,
      f = r ? (d + (g > 0 ? 0.5 : -0.5) - t) / r : 1 / 0;
    if (this.blocked(l, d)) return false;
    let w = Math.abs(s - l) + Math.abs(p - d) + 2;
    for (let x = 0; (l !== s || d !== p) && x < w; x++) {
      if (Math.abs(m - f) < 1e-10) {
        if (this.blocked(l + h, d) || this.blocked(l, d + g)) return false;
        l += h;
        d += g;
        m += u;
        f += c;
      } else m < f ? ((l += h), (m += u)) : ((d += g), (f += c));
      if (this.blocked(l, d)) return false;
    }
    return l === s && d === p;
  }
  route(n, t, e, o, a = 16e3) {
    let r = this.nearest(Math.round(n), Math.round(t), 2),
      l = this.nearest(Math.round(e), Math.round(o), 2);
    if (!r || !l) return null;
    let d = l[0] === Math.round(e) && l[1] === Math.round(o) ? [e, o] : l;
    if (Math.hypot(d[0] - n, d[1] - t) < 1e-9) return [];
    if (this.clearLine(n, t, ...d)) return [d];
    let s = this.path(...r, ...l, a);
    if (!s) return null;
    let p = [r, ...s, d],
      h = [];
    if (this.blocked(Math.round(n), Math.round(t))) {
      [n, t] = r;
      h.push([n, t]);
    }
    for (let g = 0; g < p.length;) {
      let u = p.length - 1;
      for (; u >= g && !this.clearLine(n, t, ...p[u]);) u--;
      if (u < g) return null;
      [n, t] = p[u];
      h.push([n, t]);
      g = u + 1;
    }
    return h;
  }
  path(n, t, e, o, a = 16e3) {
    let r = this.nearest(n, t, 2),
      l = this.nearest(e, o, 2);
    if (!r || !l) return null;
    let d = this.cx0,
      s = this.cy0,
      p = this.ch,
      h = (f, w) => (f - d) * p + (w - s),
      g = (f, w) => {
        let x = Math.abs(l[0] - f),
          b = Math.abs(l[1] - w);
        return Math.max(x, b) + (Math.SQRT2 - 1) * Math.min(x, b);
      },
      u = o4.reset(),
      c = h(...r);
    u.set(c, 0, -1);
    let m = new Fp();
    m.push({
      x: r[0],
      y: r[1],
      cost: 0,
      priority: g(...r),
    });
    for (let f = 0; m.size && f < a; f++) {
      let { x: w, y: x, cost } = m.pop(),
        v = h(w, x);
      if (cost === u.cost(v)) {
        if (w === l[0] && x === l[1]) {
          let y = [];
          for (
            let k = v, C = l;
            u.parent(k) >= 0;
            k = u.parent(k), C = [Math.floor(k / p) + d, (k % p) + s]
          )
            y.push(C);
          return y.reverse();
        }
        for (let y = -1; y <= 1; y++)
          for (let k = -1; k <= 1; k++) {
            if (!y && !k) continue;
            let C = w + y,
              T = x + k,
              $ = h(C, T),
              M = cost + (y && k ? Math.SQRT2 : 1);
            if (!(
              M >= u.cost($) ||
              this.blocked(C, T) ||
              (y && k && (this.blocked(w + y, x) || this.blocked(w, x + k)))
            )) {
              u.set($, M, v);
              m.push({
                x: C,
                y: T,
                cost: M,
                priority: M + g(C, T),
              });
            }
          }
      }
    }
    return null;
  }
};
var Ip = class {
  constructor(n = 16) {
    this.alloc(n);
  }
  alloc(bits) {
    this.bits = bits;
    this.mask = (1 << bits) - 1;
    this.size = 0;
    this.gen = 1;
    this.keys = new Int32Array(1 << bits);
    this.gens = new Uint32Array(1 << bits);
    this.costs = new Float64Array(1 << bits);
    this.parents = new Int32Array(1 << bits);
  }
  reset() {
    this.size = 0;
    if (++this.gen === 4294967295) {
      this.gens.fill(0);
      this.gen = 1;
    }
    return this;
  }
  slot(n) {
    let t = Math.imul(n, -1640531535) >>> (32 - this.bits);
    for (; this.gens[t] === this.gen && this.keys[t] !== n;)
      t = (t + 1) & this.mask;
    return t;
  }
  cost(n) {
    let t = this.slot(n);
    return this.gens[t] === this.gen ? this.costs[t] : 1 / 0;
  }
  parent(n) {
    let t = this.slot(n);
    return this.gens[t] === this.gen ? this.parents[t] : -1;
  }
  set(n, t, e) {
    let o = this.slot(n);
    if (this.gens[o] !== this.gen) {
      if (++this.size > this.mask >> 1) {
        this.grow();
        o = this.slot(n);
        this.size++;
      }
      this.gens[o] = this.gen;
      this.keys[o] = n;
    }
    this.costs[o] = t;
    this.parents[o] = e;
  }
  grow() {
    let { keys, gens, costs, parents, gen } = this,
      r = keys.length;
    this.alloc(this.bits + 1);
    for (let l = 0; l < r; l++)
      gens[l] === gen && this.set(keys[l], costs[l], parents[l]);
  }
};
var o4 = new Ip();
var Fp = class {
  items = [];
  get size() {
    return this.items.length;
  }
  push(n) {
    let items = this.items,
      e = items.length;
    for (items.push(n); e > 0;) {
      let o = (e - 1) >> 1;
      if (items[o].priority <= n.priority) break;
      items[e] = items[o];
      e = o;
    }
    items[e] = n;
  }
  pop() {
    let items = this.items,
      t = items[0],
      e = items.pop();
    if (items.length) {
      let o = 0;
      for (; 2 * o + 1 < items.length;) {
        let a = 2 * o + 1;
        if (a + 1 < items.length && items[a + 1].priority < items[a].priority) {
          a++;
        }
        if (e.priority <= items[a].priority) break;
        items[o] = items[a];
        o = a;
      }
      items[o] = e;
    }
    return t;
  }
};
function hm(i) {
  let lctx = i.lctx,
    t = i.renderer.getPixelRatio(),
    zoom = i.cam.zoom,
    o = (i.stallSigns = []),
    a = false;
  for (let r of i.npcs.values()) {
    let l = r.n?.player?.stall?.adv;
    if (!l || !r.ready || r.sx === void 0 || !r.ch?.group?.visible) continue;
    if (!a) {
      lctx.font = `${10 * t}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
      lctx.textBaseline = "middle";
      lctx.textAlign = "center";
      a = true;
    }
    let d = ((r.sx - i.cam.x) * zoom + i.vw / 2) * t,
      s = ((r.sy - i.labelLift(r) - i.cam.y) * zoom + i.vh / 2) * t,
      p = r.tagAt === i.labelFrame ? r.tagTop : s - 7 * t,
      h = String(l),
      g = lctx.measureText(h).width + 12 * t,
      u = 15 * t,
      c = p - 3 * t - u / 2;
    lctx.fillStyle = "rgba(92,30,18,.9)";
    lctx.fillRect(d - g / 2, c - u / 2, g, u);
    lctx.strokeStyle = "#e9c46a";
    lctx.lineWidth = t;
    lctx.strokeRect(d - g / 2 + 0.5, c - u / 2 + 0.5, g - 1, u - 1);
    lctx.fillStyle = "#ffe7a6";
    lctx.fillText(h, d, c);
    o.push({
      idx: r.n.idx,
      x0: (d - g / 2) / t,
      y0: (c - u / 2) / t,
      x1: (d + g / 2) / t,
      y1: (c + u / 2) / t,
    });
  }
}
function xm(i, n) {
  let stallSigns = i.stallSigns;
  if (!stallSigns?.length) return null;
  let e = i.renderer.domElement.getBoundingClientRect(),
    o = n.clientX - e.left,
    a = n.clientY - e.top,
    r = 6;
  for (let l = stallSigns.length - 1; l >= 0; l--) {
    let d = stallSigns[l];
    if (o >= d.x0 - r && o <= d.x1 + r && a >= d.y0 - r && a <= d.y1 + r)
      return i.here?.find((s) => s.idx === d.idx) || null;
  }
  return null;
}
var md = 55.55555555555556;
var um = 20;
var fd = 15;
var v4 = {
  EXP_ADD: {
    Time: 27,
    Speed: 1,
    AccStartTime: 0,
    AccTime: 0,
    Acc: 0,
    Dir: 1,
    HOffset: -50,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  RESTORE_LIFE: {
    Time: 28,
    Speed: 1,
    AccStartTime: 0,
    AccTime: 0,
    Acc: 0,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 18,
    AlphaTime: 18,
    Alpha: 240,
    AlphaRamp: 12,
    StretchStartTime: 20,
    StretchTime: 8,
    StretchRamp: 1,
    StretchAcc: -1,
  },
  RESTORE_MANA: {
    Time: 28,
    Speed: 1,
    AccStartTime: 0,
    AccTime: 0,
    Acc: 0,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 18,
    AlphaTime: 18,
    Alpha: 240,
    AlphaRamp: 12,
    StretchStartTime: 20,
    StretchTime: 8,
    StretchRamp: 1,
    StretchAcc: -1,
  },
  DAMAGE_PVN: {
    Time: 8,
    Speed: 40,
    AccStartTime: 1,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  DAMAGE_PVN_S: {
    Time: 7,
    Speed: 27,
    AccStartTime: 0,
    AccTime: 4,
    Acc: -9,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 4,
    StretchTime: 1,
    StretchRamp: 30,
    StretchAcc: 0,
  },
  DODGE_PVN: {
    Time: 8,
    Speed: 40,
    AccStartTime: 1,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  DAMAGE_NVP: {
    Time: 8,
    Speed: 40,
    AccStartTime: 1,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  DODGE_NVP: {
    Time: 8,
    Speed: 40,
    AccStartTime: 1,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  RESIST_PVN: {
    Time: 7,
    Speed: 40,
    AccStartTime: 0,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
  RESIST_NVP: {
    Time: 7,
    Speed: 40,
    AccStartTime: 0,
    AccTime: 2,
    Acc: -20,
    Dir: 1,
    HOffset: 10,
    XOffset: 0,
    AlphaStartTime: 0,
    AlphaTime: 0,
    Alpha: 240,
    AlphaRamp: 0,
    StretchStartTime: 0,
    StretchTime: 0,
    StretchRamp: 0,
    StretchAcc: 0,
  },
};
var w4 = [
  "DAMAGE_NVP",
  "RESTORE_LIFE",
  "DAMAGE_PVN",
  "DAMAGE_PVN_S",
  "RESTORE_MANA",
  "",
  "DODGE_NVP",
  "DODGE_PVN",
  "RESIST_NVP",
  "RESIST_PVN",
  "EXP_ADD",
];
var ga = Object.freeze({
  DAMAGE_ON_PLAYER: 0,
  HEAL: 1,
  DAMAGE_ON_NPC: 2,
  CRIT: 3,
  MANA: 4,
  MISS_ON_PLAYER: 6,
  MISS_ON_NPC: 7,
  RESIST_ON_PLAYER: 8,
  RESIST_ON_NPC: 9,
  EXP: 10,
});
var k4 = {
  0: "red",
  1: "green",
  2: "white",
  3: "yellow",
  4: "blue",
  10: "exp",
};
var gm = {
  6: "(redmiss)",
  7: "(whitemiss)",
  8: "(reddy)",
  9: "(whitedy)",
};
var Vp = new Map(CHAT_FACES.faces.map((i, n) => [i[0], n]));
function Xp({ miss = false, crit = false, resist = false } = {}, e = false) {
  return resist
    ? e
      ? ga.RESIST_ON_PLAYER
      : ga.RESIST_ON_NPC
    : miss
      ? e
        ? ga.MISS_ON_PLAYER
        : ga.MISS_ON_NPC
      : crit
        ? ga.CRIT
        : e
          ? ga.DAMAGE_ON_PLAYER
          : ga.DAMAGE_ON_NPC;
}
function $4(i, n = 0) {
  if (gm[i]) return [Vp.get(gm[i])].filter((a) => a != null);
  let t = k4[i];
  if (!t) return [];
  let e = Math.trunc(Number(n) || 0);
  if (!(e > 0)) return [];
  let o = i === ga.EXP ? [Vp.get("(exp)")] : [];
  for (let a of String(e).slice(0, 10)) o.push(Vp.get(`(${t}${a})`));
  return o.filter((a) => a != null);
}
var T4 = (i) => v4[w4[i]] || null;
function mm(i, n, t = {}) {
  if (!i || n >= i.Time) return null;
  let Speed = i.Speed,
    o = i.Acc,
    AccStartTime = i.AccStartTime,
    AccTime = i.AccTime,
    l;
  if (n <= AccStartTime) l = n * Speed;
  else if (n < AccStartTime + AccTime) {
    let c = n - AccStartTime;
    l = Speed * AccStartTime + c * Speed + (o * c * c) / 2;
  } else
    l =
      Speed * AccStartTime +
      Speed * AccTime +
      (o * AccTime * AccTime) / 2 +
      (o * AccTime + Speed) * (n - AccStartTime - AccTime);
  let StretchStartTime = i.StretchStartTime,
    StretchTime = i.StretchTime,
    StretchRamp = i.StretchRamp,
    h = i.StretchAcc || 0,
    g = 100;
  if (n > StretchStartTime) {
    let c = Math.min(n - StretchStartTime, StretchTime);
    g = 100 + c * StretchRamp + (h * c * c) / 2;
  }
  let u = 1;
  if (i.AlphaRamp > 0 && n > i.AlphaStartTime) {
    u = Math.max(
      0,
      1 - (n - i.AlphaStartTime) / Math.max(1, i.Time - i.AlphaStartTime),
    );
  }
  t.rise = l * (i.Dir || 1);
  t.scale = Math.max(0.1, g / 100);
  t.alpha = u;
  return t;
}
var ImpactParticles = class {
  constructor() {
    this.rings = new Map();
    this.img = new Map();
  }
  add(n, t, e = 0, o = performance.now()) {
    let a = T4(t),
      r = $4(t, e);
    if (!a || !r.length) return false;
    let l = this.rings.get(n) || {
      slot: -1,
      list: [],
    };
    l.slot = (l.slot + 1) % um;
    l.list.push({
      kind: t,
      faces: r,
      row: a,
      t0: o,
      slot: l.slot,
    });
    if (l.list.length > um) {
      l.list.shift();
    }
    this.rings.set(n, l);
    return true;
  }
  image(n) {
    let t = this.img.get(n);
    if (!t && typeof Image !== "undefined") {
      t = new Image();
      t.src = wl(n);
      this.img.set(n, t);
    }
    return t;
  }
  layout(n, t = performance.now()) {
    let e = this.rings.get(n);
    if (!e) return [];
    let o = 0;
    for (let l of e.list) (t - l.t0) / md < l.row.Time && (e.list[o++] = l);
    e.list.length = o;
    if (!e.list.length) return (this.rings.delete(n), []);
    let a = [],
      r = 0;
    for (let l = e.list.length - 1; l >= 0; l--) {
      let d = e.list[l],
        s = mm(d.row, (t - d.t0) / md);
      r += d.row.HOffset;
      a.push({
        faces: d.faces,
        dx: (d.slot & 1 ? -fd : fd) + d.row.XOffset,
        dy: s.rise + r,
        scale: s.scale,
        alpha: s.alpha,
      });
    }
    return a;
  }
  draw(n, t, e, o = performance.now()) {
    let a = (this.drawPose ||= {});
    for (let [r, l] of this.rings) {
      let d = 0;
      for (let h of l.list) (o - h.t0) / md < h.row.Time && (l.list[d++] = h);
      l.list.length = d;
      if (!d) {
        this.rings.delete(r);
        continue;
      }
      let s = e(r);
      if (!s) continue;
      let p = 0;
      for (let h = d - 1; h >= 0; h--) {
        let g = l.list[h];
        mm(g.row, (o - g.t0) / md, a);
        p += g.row.HOffset;
        if (g.width === void 0) {
          g.width = 0;
          for (let m of g.faces) g.width += CHAT_FACES.faces[m][2];
        }
        let u =
            s[0] +
            ((g.slot & 1 ? -fd : fd) + g.row.XOffset) * t -
            (g.width * a.scale * t) / 2,
          c = s[1] - (a.rise + p) * t;
        n.globalAlpha = a.alpha;
        for (let m of g.faces) {
          let f = CHAT_FACES.faces[m],
            w = this.image(m),
            x = f[2] * a.scale * t,
            b = f[3] * a.scale * t;
          if (w?.complete && w.naturalWidth) {
            n.drawImage(
              w,
              0,
              0,
              f[2],
              f[3],
              Math.round(u),
              Math.round(c - b),
              Math.round(x),
              Math.round(b),
            );
          }
          u += x;
        }
      }
      n.globalAlpha = 1;
    }
  }
};
var fm = (i) => Number(i) <= -1000000;
var C4 = (i) => !!(i && i.to === "mon" && !i.relayed && !i.miss && fm(i.idx));
var CombatTextRenderer = class {
  constructor() {
    this.run = null;
    this.kills = [];
  }
  hit(n, t = performance.now()) {
    return C4(n)
      ? ((!this.run || t - this.run.last > 2e3) &&
          (this.run = {
            n: 0,
            t0: t,
            last: t,
          }),
        (this.run.n += 1),
        (this.run.last = t),
        true)
      : false;
  }
  kill(n, t = performance.now()) {
    return !n || !fm(n.idx)
      ? false
      : (this.kills.push({
          idx: n.idx,
          t0: t,
          at: null,
        }),
        this.kills.length > 8 && this.kills.shift(),
        true);
  }
  layout(n = performance.now()) {
    let t = null;
    if (this.run) {
      let o = n - this.run.last;
      if (o > 1600) {
        this.run = null;
      } else {
        t = {
          n: this.run.n,
          scale: 1 + 0.35 * Math.max(0, 1 - o / 140),
          alpha: o < 1200 ? 1 : Math.max(0, (1600 - o) / 400),
        };
      }
    }
    this.kills = this.kills.filter((o) => n - o.t0 < 1800);
    let e = this.kills.map((o) => {
      let a = n - o.t0,
        r = Math.min(1, a / 180);
      return {
        idx: o.idx,
        rise: (a / 1800) * 30,
        scale: 1.8 - 0.8 * r,
        alpha: a < 1300 ? 1 : Math.max(0, (1800 - a) / 500),
        k: o,
      };
    });
    return {
      run: t,
      kills: e,
    };
  }
  draw(n, t, e, o = performance.now()) {
    if (!this.run && !this.kills.length) return;
    let { run, kills } = this.layout(o);
    n.save();
    n.textAlign = "center";
    n.textBaseline = "alphabetic";
    n.lineJoin = "round";
    let l = (d, s, p, h, g, u) => {
      n.font = `italic 900 ${Math.round(h * t)}px system-ui,sans-serif`;
      n.lineWidth = Math.max(2, (h * t) / 6);
      n.strokeStyle = u;
      n.strokeText(d, s, p);
      let c = n.createLinearGradient(0, p - h * t, 0, p);
      c.addColorStop(0, g[0]);
      c.addColorStop(1, g[1]);
      n.fillStyle = c;
      n.fillText(d, s, p);
    };
    if (run) {
      let d = e("self");
      if (d) {
        n.globalAlpha = run.alpha;
        let s = d[1] - 46 * t;
        l(
          String(run.n),
          d[0] - 4 * t,
          s,
          26 * run.scale,
          ["#fff6b0", "#ffb400"],
          "#3a1600",
        );
        n.font = `italic 900 ${Math.round(26 * run.scale * t)}px system-ui,sans-serif`;
        let width = n.measureText(String(run.n)).width;
        n.textAlign = "left";
        l(
          "Hit",
          d[0] - 4 * t + width / 2 + 3 * t,
          s,
          15,
          ["#ffe9a0", "#ff8a00"],
          "#3a1600",
        );
        n.textAlign = "center";
      }
    }
    for (let d of kills) {
      let s = e(d.idx) || d.k.at;
      if (s) {
        d.k.at = s;
        n.globalAlpha = d.alpha;
        l(
          "KILL",
          s[0],
          s[1] - (20 + d.rise) * t,
          24 * d.scale,
          ["#ffd0c0", "#e01010"],
          "#2a0000",
        );
      }
    }
    n.restore();
  }
};
var vd = (i) => +i == 42 || (+i >= 188 && +i <= 191);
function bm(i = 0, n = 1, t = 0.9) {
  let e = (5e3 - Math.max(0, i) * 32) / 5e3;
  if (!(e > 0)) return 0;
  let o = n > 0 ? n : 1,
    a = Math.pow(t * o, 1 / e) / o;
  return a < 1e-5 ? 0 : a;
}
function M4(i = 0) {
  let n = Math.max(-10000, Math.min(1e4, i * 32 * 5)),
    t = Math.pow(10, -Math.abs(n) / 100 / 20);
  return Math.sign(n) * (1 - t);
}
function ym(
  i,
  {
    speedOf = () => 100,
    gameSpeed = () => 1,
    missileTimes = () => null,
    vanishOf = () => null,
  } = {},
) {
  if (!i?.skill || i.__skillSounds) return;
  i.__skillSounds = true;
  let entry = i.entry;
  if (typeof entry == "function") {
    i.entry = function (r) {
      let l = this.data?.skill?.[r];
      if (l) return l;
      let _res = this._res;
      return _res?.has(r) ? _res.get(r) : entry.call(this, r);
    };
  }
  i.playAt = async function (r, l = 0, d = 0, s = 70) {
    if (!r || !this.on || this.set?.sm) return null;
    let p = bm(l, this.set?.sfx ?? 1);
    if (!(p > 0)) return null;
    let h = performance.now();
    if (h - (this.last.get(r) || 0) < s) return null;
    this.last.set(r, h);
    let g = await this.load(r);
    if (!g) return null;
    let u = this.ctx.createBufferSource();
    u.buffer = g;
    let c = this.ctx.createGain();
    c.gain.value = p;
    let m = c;
    if (d && this.ctx.createStereoPanner) {
      let f = this.ctx.createStereoPanner();
      f.pan.value = M4(d);
      c.connect(f);
      m = f;
    }
    u.connect(c);
    m.connect(this.out);
    u.start();
    return u;
  };
  i.vanishAt = function (r, l, d) {
    let s = vanishOf(r);
    if (s) {
      this.playAt(s, l, d);
    }
  };
  i.skill = function (
    r,
    l,
    cells = 0,
    s = 0,
    p = this.castToken,
    h = null,
    g = false,
    u = 0,
  ) {
    if (l !== "burst" && !cells && !u && this.hitAt) {
      ({ cells, dx: u } = this.hitAt);
    }
    if (l === "fly") {
      if (vd(r)) return false;
      let x = this.entry(r);
      if (!x?.fly) return false;
      let b = g ? null : missileTimes(r);
      if (Array.isArray(b) && b.length > 1) {
        let v = Math.min(...b);
        for (let y of b) {
          let k = y - v;
          if (k <= 0) {
            this.playAt(x.fly, cells, u);
          } else {
            this.later(() => this.playAt(x.fly, cells, u), k, p);
          }
        }
        return true;
      }
      this.playAt(x.fly, cells, u);
      return true;
    }
    if (l !== "burst") {
      let x = this.entry(r);
      return x?.[l] ? (this.playAt(x[l], cells, u), true) : false;
    }
    let c = this.entry(r);
    if (!c) return false;
    let m = h > 0 ? h : speedOf() > 0 ? speedOf() : 100,
      f = gameSpeed() || 1,
      w = bm(cells, this.set?.sfx ?? 1);
    for (let [x, b, v] of c.burst || []) {
      let y = (Math.trunc(Math.abs(b || 0) / (m / 100)) * 1e3) / 18 / f,
        k = !!v || b < 0,
        C = () =>
          k
            ? this.playFor(x, Math.max(0, s - y), w, 40, g ? this.castToken : p)
            : g
              ? this.playAt(x, cells, u, 40)
              : this.play(x, 0.9, 40, 1, false);
      if (y <= 0) {
        C();
      } else {
        if (g) {
          setTimeout(C, y);
        } else {
          this.later(C, y, p);
        }
      }
    }
    return !!c.burst?.length;
  };
}
function vm(i = {}, n = {}) {
  let t = new Map();
  for (let [e, o] of Object.entries(i || {})) {
    let a = n?.[e]?.vanish;
    if (a) for (let r of o?.vanish || []) t.has(r) || t.set(r, a);
  }
  return t;
}
var Fn = Object.freeze({
  STAND: 0,
  MOVE: 1,
  HURT: 2,
  BLOCK: 3,
  DODGE: 4,
  DYING: 5,
  DEAD: 6,
  BURST: 7,
  ANKYLOSE: 8,
  KNOCKBACK: 9,
  KNOCKDOWN: 10,
  GETUP: 11,
  HURT_PLAIN: 12,
  SIT_DOWN: 13,
  JUMP_UP: 14,
  JUMP_FLY: 15,
  JUMP_LAND: 16,
  SITTING: 17,
  EMOTE: 19,
  GATHER: 20,
  CHANNEL: 21,
  MOUNTING: 25,
});
var aT = Object.freeze({
  0: "đứng",
  1: "di chuyển",
  2: "thọ thương",
  3: "đỡ",
  4: "né",
  5: "chết",
  6: "đã chết",
  7: "xuất chiêu",
  8: "thu chiêu",
  9: "giật lùi",
  10: "đánh ngã",
  11: "bật dậy",
  12: "thọ thương",
  13: "ngồi xuống",
  14: "khinh công",
  15: "khinh công",
  16: "khinh công",
  17: "ngồi",
  19: "cảm xúc",
  20: "thu hái",
  21: "chuyển tiếp",
  25: "lên ngựa",
});
var ni = Object.freeze({
  WALK: 2,
  SKILL: 3,
  RUN: 4,
  HURT: 5,
  SIT: 6,
  STAND_UP: 7,
  STOP_SKILL: 8,
  REVIVE: 9,
  KNOCKBACK: 10,
  KNOCKDOWN: 11,
  DISMOUNT_NOW: 16,
  FORCED_WALK: 18,
  CAST_NOW: 20,
  DISMOUNT: 24,
  MOUNT: 25,
});
var He = Object.freeze({
  RUN: "run",
  WAIT: "wait",
  DROP: "drop",
  CANCEL: "cancel",
  END: "end",
  NOW: "now",
  SKIP: "skip",
});
var rT = Object.freeze({
  HURT_BASE: 17,
  BLOCK: 8,
  DODGE: 8,
  KNOCKDOWN_PUSH: 18,
  KNOCKDOWN: 54,
  GETUP: 27,
  PUSH_FAST: 30,
  PUSH_SLOW: 7,
  JUMP: {
    burst: 8,
    anky: 8,
    speed: 30,
    rangePx: 600,
    interval: 9,
    stamina: 5,
    skill: 20,
  },
  MOUNT_BASE: 9e3,
});
var km = new Set([
  Fn.HURT,
  Fn.KNOCKBACK,
  Fn.KNOCKDOWN,
  Fn.GETUP,
  Fn.JUMP_UP,
  Fn.JUMP_FLY,
  Fn.JUMP_LAND,
  Fn.ANKYLOSE,
]);
var Up = new Set([ni.HURT, ni.KNOCKBACK, ni.KNOCKDOWN]);
var S4 = new Set([2, 3, 4, 14, 15, 17, 19, 20, 27]);
function Ll(i, n, t = {}) {
  if (n === ni.STOP_SKILL || n === ni.REVIVE || n === ni.FORCED_WALK)
    return He.CANCEL;
  if (n === ni.MOUNT || n === ni.DISMOUNT)
    return i === Fn.BURST || i === Fn.ANKYLOSE ? He.CANCEL : He.RUN;
  if (km.has(i)) return He.WAIT;
  if (i === Fn.BURST) {
    let e = t.skillType ?? -1,
      o = t.skillRawType ?? e;
    return n === ni.WALK || n === ni.RUN
      ? (t.skillExtra & 4) !== 0
        ? He.RUN
        : e === 0 || e === 10
          ? He.WAIT
          : e === 13
            ? He.END
            : e === 20 || e === 23
              ? He.RUN
              : He.CANCEL
      : Up.has(n)
        ? He.CANCEL
        : n === ni.SKILL
          ? t.castNow
            ? He.NOW
            : t.sameSkill && e === 23
              ? He.END
              : t.sameSkill && t.followSkip
                ? He.SKIP
                : t.newType === 11 || (t.newType === 13 && t.flag13)
                  ? He.RUN
                  : He.WAIT
          : He.DROP;
  }
  return i === 21 && S4.has(n) ? He.DROP : He.RUN;
}
function A4(i, n, t = {}) {
  return i === Fn.DYING && n !== ni.REVIVE
    ? "DYING"
    : i === Fn.DEAD
      ? "DEAD"
      : n === ni.STOP_SKILL || n === ni.REVIVE
        ? null
        : t.kind === 2 && !(n === ni.FORCED_WALK || Up.has(n))
          ? "CONFUSED"
          : t.lock &&
              !(
                n === ni.FORCED_WALK ||
                n === ni.DISMOUNT ||
                n === ni.MOUNT ||
                Up.has(n)
              )
            ? "LOCKED"
            : t.kind === 1
              ? "VERTIGO"
              : t.kind === 3
                ? "SLEEP"
                : (n === ni.WALK || (n === ni.SKILL && t.walkingSkill)) &&
                    t.fetter
                  ? "FETTERED"
                  : (n === ni.SIT || n === ni.STAND_UP) && i !== Fn.STAND
                    ? "NOT_STANDING"
                    : null;
}
function wd(i = [], n = null) {
  let t = {
    kind: 0,
    fetter: false,
    palsy: false,
    slow: false,
    lock: false,
  };
  for (let e of i || [])
    (n != null && Number.isFinite(e?.until) && e.until >= 0 && e.until <= n) ||
      (e.m === "vertigo"
        ? (t.kind = 1)
        : e.m === "confusion"
          ? (t.kind = 2)
          : e.m === "sleep"
            ? (t.kind = 3)
            : e.m === "fetter"
              ? (t.fetter = true)
              : e.m === "paralysis"
                ? (t.palsy = true)
                : e.m === "slow" && (t.slow = true));
  return t;
}
function Qp(i = {}, n = null, t = null) {
  let e = wd(i.effects, t);
  e.walkingSkill = String(n ?? "") === "20";
  return A4(i.dead ? Fn.DEAD : Fn.STAND, ni.SKILL, e);
}
var Yp = (i = {}, n = {}) => n.kind > 0 && n.kind !== (i.kind || 0);
var vs = (i = {}) => i.kind > 0;
function Jp(i, n, t = null) {
  if (!i) return 1;
  let e = Math.max(0, Math.floor(n)),
    o = Math.max(0, n) - e,
    a = 0,
    r = 0,
    l = e;
  for (let [d, s] of [
    [Fn.JUMP_UP, i.up],
    [Fn.JUMP_FLY, i.fly],
    [Fn.JUMP_LAND, i.land],
  ])
    for (let p = 0; p < s; p++) {
      let h = B4(d, p, i);
      if (h) {
        r++;
      }
      if (l > 0) {
        l--;
        if (h) {
          a++;
        }
      } else {
        if (l === 0 && o > 0) {
          l = -1;
          if (h) {
            a += o;
          }
        }
      }
    }
  return r ? Math.min(1, t > 0 ? (a * i.speed) / t : a / r) : 1;
}
var wm = (i, n) =>
  n === Fn.JUMP_FLY ? i.up : n === Fn.JUMP_LAND ? i.up + i.fly : 0;
function $m(i, n, t) {
  if (![Fn.JUMP_UP, Fn.JUMP_FLY, Fn.JUMP_LAND].includes(i?.d) || !(t > 0))
    return null;
  let e = i.p,
    o = e?.plan;
  if (
    !o ||
    ![o.up, o.fly, o.land].every((h) => Number.isFinite(h) && h >= 0) ||
    !(o.speed > 0) ||
    ![e.x0, e.y0, e.x1, e.y1].every(Number.isFinite)
  )
    return null;
  let a = i.d === Fn.JUMP_UP ? o.up : i.d === Fn.JUMP_FLY ? o.fly : o.land,
    r = (i.t1 > 0 ? i.t1 - a * t : i.t0) - wm(o, i.d) * t;
  if (!Number.isFinite(r)) return null;
  let l = Math.max(0, (n - r) / t),
    d = o.up + o.fly + o.land,
    s = l < o.up ? Fn.JUMP_UP : l < o.up + o.fly ? Fn.JUMP_FLY : Fn.JUMP_LAND,
    p = Jp(o, l, Math.hypot(e.x1 - e.x0, e.y1 - e.y0) * 32);
  return {
    x: e.x0 + (e.x1 - e.x0) * p,
    y: e.y0 + (e.y1 - e.y0) * p,
    d: s,
    f: l - wm(o, s),
    elapsed: l,
    start: r,
    until: r + d * t,
    done: l >= d,
    ux: e.ux ?? e.x1 - e.x0,
    uy: e.uy ?? e.y1 - e.y0,
  };
}
var Tm = (i) => km.has(i);
var Cm = ({ combat, alert } = {}) =>
  combat ? "战斗站立" : alert ? "警戒站立" : "普通站立";
function B4(i, n, t) {
  return i === Fn.JUMP_UP
    ? n >= 5
    : i === Fn.JUMP_FLY
      ? true
      : i === Fn.JUMP_LAND
        ? n < t.land - 5
        : false;
}
var Zp = {
  1: "伐木",
  2: "制皮",
  3: "收耕",
  4: "采药",
  5: "采矿",
  6: "抽丝",
  7: "制皮",
};
var L4 = /\((刀|棍|剑|笔|枪|弓)\)/;
var nh = {
  刀: 3,
  棍: 5,
  剑: 2,
  笔: 9,
};
function N4(i, n, { other = false } = {}) {
  if (n.length < 2) return 0;
  let o = Math.max(0, +i?.type || 0) % 100;
  return +i?.type <= 0 || o === 0
    ? 1
    : String(n[0]).startsWith(":")
      ? 0
      : o === 11 && other
        ? 1
        : 0;
}
function jl(
  i,
  {
    kind = "burst",
    mounted = false,
    weapon = {
      P: "单手类",
      sub: "",
    },
    other = false,
    has,
    byWeapon = false,
  },
) {
  let d =
    kind === "end"
      ? (mounted ? i?.aniEndH : i?.aniEnd) || []
      : (mounted ? i?.aniH : i?.ani) || [];
  if (!d.length)
    return {
      clips: [],
      loop: null,
      fallback: false,
      stand: !!(mounted && (kind === "end" ? i?.aniEnd : i?.ani)?.length),
    };
  let s = d.join(","),
    p;
  if (s.includes("|")) {
    let w = s.split("|").map((b) =>
        b
          .split(",")
          .map((v) => v.trim())
          .filter(Boolean),
      ),
      x = nh[weapon.sub] || 0;
    p = w[x === 5 ? 1 : 0] || w[0];
  } else
    p = s
      .split(",")
      .map((w) => w.trim())
      .filter(Boolean);
  let h = N4(i, p, {
      other,
    }),
    g = null;
  if (byWeapon && p.length > 1 && p.some((w) => L4.test(w))) {
    let w =
      weapon.sub && p.findIndex((x) => x.includes("(" + weapon.sub + ")"));
    h = w > 0 ? w : 0;
  } else
    String(p[0]).startsWith(":") &&
      h === 0 &&
      p[1] &&
      (g = String(p[1]).replace(/^:/, ""));
  let u = String(p[h] ?? "").replace(/^:/, "");
  if (!u)
    return {
      clips: [],
      loop: null,
      fallback: false,
      stand: false,
    };
  let c = th(u, mounted, weapon, has);
  if (c)
    return {
      clips: [c],
      loop: g ? th(g, mounted, weapon, has) : null,
      fallback: false,
      stand: false,
    };
  if (kind === "end")
    return {
      clips: [],
      loop: null,
      fallback: false,
      missing: true,
      stand: false,
    };
  let m = El(mounted, weapon, has),
    f = g ? th(g, mounted, weapon, has) : null;
  return {
    clips: m ? [m] : [],
    loop: f,
    fallback: true,
    fallbackLoop: !!(m && !g),
    stand: false,
  };
}
function th(i, n, t, e) {
  if (!i.startsWith("*")) {
    let d = e(i);
    return d
      ? {
          name: i,
          file: d,
        }
      : null;
  }
  let a = (n ? "骑马" : "") + t.P,
    r = i.slice(1);
  for (let d of [a + t.sub + r, a + r]) {
    let s = e(d);
    if (s)
      return {
        name: d,
        file: s,
      };
  }
  let l = e.any
    ? e.any(
        (d) => d.startsWith(a) && d.endsWith(r) && (n || !d.startsWith("骑马")),
      )
    : null;
  return l
    ? {
        name: l.name,
        file: l.file,
      }
    : null;
}
function El(i, n, t) {
  let o = i ? ["骑马"] : [""];
  for (let a of o)
    for (let r of [
      ...new Set(
        [n.key, n.act, n.P + n.sub, n.sub, n.P, n.basic].filter(Boolean),
      ),
    ])
      for (let l of ["攻击00", "攻击"]) {
        let d = a + r + l,
          s = t(d);
        if (s)
          return {
            name: d,
            file: s,
          };
      }
  return null;
}
function Rr(...i) {
  let t = (e) => {
    for (let o of i) if (o && o[e]) return o[e];
    return null;
  };
  t.any = (e) => {
    for (let a of i)
      for (let r of Object.keys(a || {}))
        if (e(r))
          return {
            name: r,
            file: a[r],
          };
    return null;
  };
  return t;
}
function eh(i, { castMs = 0, burstMs = 0, loop = false, end = false } = {}) {
  if (!(castMs > 0) || loop) return 0;
  let r = +i?.type || 0;
  return r <= 0 || r % 100 === 0 || (end && burstMs > 0 && burstMs < castMs)
    ? 0
    : castMs;
}
function Mm(i, n, t, e) {
  let a = {
    d: Math.hypot(i.x - t.x, i.y - t.y),
    t: e,
  };
  for (let r = 0; r < n.length; r++) {
    let [l, d, s] = n[r],
      [p, h, g] = r + 1 < n.length ? n[r + 1] : [t.x, t.y, e],
      u = p - l,
      c = h - d,
      m = u * u + c * c,
      f = m ? Math.max(0, Math.min(1, ((i.x - l) * u + (i.y - d) * c) / m)) : 1,
      w = Math.hypot(i.x - l - u * f, i.y - d - c * f);
    if (w < a.d + 1e-6) {
      a = {
        d: w,
        t: s + (g - s) * f,
      };
    }
  }
  return a;
}
if (Rp().light) {
  Jg(ShaderChunk);
}
globalThis.JXMeshPrep = Zg;
var $d = 1;
var Ad = [60, 120, 30];
function Md(i = globalThis.localStorage) {
  let t = 60;
  try {
    t = Number(i?.getItem("jx2-client-fps")) || 60;
  } catch {}
  return Ad.includes(t) ? t : 60;
}
var _l = ["high", "mid", "low"];
var j4 = 14;
var E4 = 10;
var H4 = 6;
var Rl = null;
globalThis.addEventListener?.("storage", () => {
  Rl = null;
});
function Wa(i = globalThis.localStorage) {
  let n = i === globalThis.localStorage;
  if (n && Rl) return Rl;
  let t = q4(i);
  if (n) {
    Rl = t;
  }
  return t;
}
function q4(i) {
  let t = null;
  try {
    t = i?.getItem("jx2-client-gfx");
  } catch {}
  if (_l.includes(t)) return t;
  let e = globalThis.navigator?.deviceMemory,
    o = globalThis.navigator?.hardwareConcurrency;
  return (e && e <= 2) || (o && o <= 2) ? "low" : P4() ? "mid" : "high";
}
var Hl;
function P4() {
  if (Hl !== void 0) return Hl;
  Hl = false;
  try {
    let n = globalThis.document?.createElement("canvas"),
      t = n?.getContext("webgl"),
      e = t?.getExtension("WEBGL_debug_renderer_info"),
      o = e ? String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)) : "";
    Hl =
      /Intel|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|AMD Radeon\(TM\) Graphics|Radeon\(TM\) Vega \d/i.test(
        o,
      ) && !/Arc\b/i.test(o);
    t?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {}
  return Hl;
}
function R4(i, n = globalThis.localStorage) {
  if (_l.includes(i)) {
    try {
      n?.setItem("jx2-client-gfx", i);
    } catch {}
    Rl = null;
    Um(i);
  }
}
function Um(i = Wa()) {
  let t = globalThis.document?.documentElement?.classList;
  if (t) for (let e of _l) t.toggle("gfx-" + e, e === i);
}
Um();
if (globalThis.HTMLCanvasElement && Wa() === "low") {
  let getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (n, t) {
    if (/^webgl/.test(String(n)) && t?.antialias) {
      t = {
        ...t,
        antialias: false,
      };
    }
    return getContext.call(this, n, t);
  };
}
createMapTextureCache(WorldMap, {
  BufferGeometry,
  BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  WebGLRenderTarget,
  ShaderMaterial,
  OrthographicCamera,
  Scene,
});
createMapBatchRenderer(WorldMap, {
  BufferGeometry,
  BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  Texture,
  DoubleSide,
});
collectSheetCrops(WorldMap);
qg(WorldMap);
try {
  let i = Object.getPrototypeOf(MeshBasicMaterial.prototype);
  if (
    localStorage.getItem("jx2web.dualpass") !== "1" &&
    i &&
    !Object.getOwnPropertyDescriptor(i, "forceSinglePass")
  ) {
    Object.defineProperty(i, "forceSinglePass", {
      configurable: true,
      get() {
        return true;
      },
      set() {},
    });
  }
} catch {}
var textDecoder = new TextDecoder("gbk");
var Sm = {
  3: ["S_HL", "Bip01 L Hand"],
  4: ["S_HR", "Bip01 R Hand"],
  6: [
    ["S_HL", "Bip01 L Hand"],
    ["S_HR", "Bip01 R Hand"],
  ],
};
var _4 = {
  0: 0,
  1: 0,
  2: 1,
  3: 0.6,
  4: 0.6,
  5: 0.5,
  6: 0.6,
};
var D4 = {
  2: 2.5,
};
var Am = 120;
var W4 = new Set(["杨门\\霸王翔凤箭a1.3e"]);
var ia = {
  gap: 3,
  barH: 3,
  barW: 24,
  space: 3,
  half: 7,
};
var oh = {
  w: (24 * 60) / 50,
  h: 7,
  lift: 4,
};
var I4 = ["Bip01 Head"];
var F4 = 1.17;
var Td = (i) => String(i).replace(/\s+/g, "");
function O4(i, n) {
  let flex = i.meta.flex,
    flexB = i.flexB,
    a = performance.now();
  for (let r = 0; r < flex.length; r++) {
    let [l, d, s, p] = flex[r],
      h = l * 16;
    if (d < 0) {
      n.fill(0, h, h + 16);
      n[h] = n[h + 5] = n[h + 10] = n[h + 15] = 1;
      continue;
    }
    let g = d * 16;
    n.copyWithin(h, g, g + 16);
    let u = a * 0.0055 + p * 0.7,
      c = 0.8 * p,
      m = 0,
      f = 0,
      w = 0;
    if (s === 1) {
      m = Math.sin(u) * c;
      f = Math.cos(u) * c;
    } else {
      if (s === 2) {
        w = Math.sin(u) * c;
        f = Math.cos(u) * c + 0.5;
      } else {
        w = Math.sin(u) * c;
      }
    }
    if (!m && !f && !w) continue;
    let x = flexB[r];
    for (let b = 0; b < 3; b++)
      n[h + 12 + b] +=
        m * (x[0] * n[g + b] + x[1] * n[g + 4 + b] + x[2] * n[g + 8 + b]) +
        f * (x[3] * n[g + b] + x[4] * n[g + 4 + b] + x[5] * n[g + 8 + b]) +
        w * (x[6] * n[g + b] + x[7] * n[g + 4 + b] + x[8] * n[g + 8 + b]);
  }
}
var Qm = ([, , , i, n, t]) => {
  let o = Math.cos(i * Math.PI),
    a = Math.sin(i * Math.PI),
    r = Math.cos(n * Math.PI),
    l = Math.sin(n * Math.PI),
    d = Math.cos(t * Math.PI),
    s = Math.sin(t * Math.PI);
  return [
    d * r,
    s * r,
    -l,
    d * l * a - s * o,
    s * l * a + d * o,
    r * a,
    d * l * o + s * a,
    s * l * o - d * a,
    r * o,
  ];
};
function z4(i, n) {
  let e = (n.rot ||= Qm(n));
  return (n.local ||= new i()).set(
    e[1] * n[0],
    e[4] * n[1],
    e[7] * n[2],
    0,
    e[2] * n[0],
    e[5] * n[1],
    e[8] * n[2],
    0,
    -e[0] * n[0],
    -e[3] * n[1],
    -e[6] * n[2],
    0,
    0,
    0,
    0,
    1,
  );
}
function Bm(i, n, t, e, o, a, r) {
  return bg(i, (n.rot ||= Qm(n)), n, t, e, o, a, r);
}
var K4 = new Set([1, 2, 3, 6]);
function G4(i, n, t) {
  let o = i.tr || {},
    a = i.off || [0, 0, 0],
    r = t(o.p, n, [0, 0, 0]),
    l = t(o.r, n, [0])[0],
    d = t(o.s, n, [1, 1, 1]),
    s = Math.cos(l),
    p = Math.sin(l),
    h = [s * d[0], 0, p * d[2], 0, d[1], 0, -p * d[0], 0, s * d[2]],
    g = [a[0] + r[0], a[1] + r[1], a[2] + r[2]];
  if (i.t === 1 || i.t === 2) {
    let u = t(o.o, n, [0, 0, 0]),
      c = i.t === 1 ? [u[0], -u[2], u[1]] : u;
    g[0] += u[0] - (s * c[0] + p * c[2]);
    g[1] += u[1] - c[1];
    g[2] += u[2] - (-p * c[0] + s * c[2]);
  }
  return {
    L: h,
    place: g,
  };
}
function V4(i, n, t, e, o, a) {
  let l = i.loop || i.opt.to ? t % (i.e?.dur || 500) : t,
    {
      L,
      place: [s, p, h],
    } = G4(n.pr, l, a),
    g = 0.5 * (i.opt.scale || 1),
    u = i.opt.flat ? 0.45 : 1,
    c = [g, 0, 0, 0, 0.866 * g * u, -0.5 * g * u, 0, 0.002, 0.005],
    m = [0, 1, 2].map((k) =>
      [0, 1, 2].map(
        (C) =>
          c[k * 3] * L[C] + c[k * 3 + 1] * L[3 + C] + c[k * 3 + 2] * L[6 + C],
      ),
    ),
    f = e,
    w = -o - (i.opt.actor ? i.h : 4),
    x = o * WORLD_SCALE + 6,
    b = f + c[0] * s,
    v = w + c[4] * p + c[5] * h,
    y = x + c[7] * p + c[8] * h;
  n.m.matrix.set(
    m[0][0],
    m[0][1],
    m[0][2],
    b,
    m[1][0],
    m[1][1],
    m[1][2],
    v,
    m[2][0],
    m[2][1],
    m[2][2],
    y,
    0,
    0,
    0,
    1,
  );
}
var Lm = 32;
function X4(i, n, t) {
  if (i.matrixAutoUpdate !== false) {
    i.position.z = t * WORLD_SCALE - Lm;
    return;
  }
  let elements = i.matrix.elements,
    a = -t - (n.opt?.actor ? n.h : 4);
  elements[2] = -elements[1] * WORLD_SCALE;
  elements[6] = -elements[5] * WORLD_SCALE;
  elements[10] = -elements[9] * WORLD_SCALE;
  elements[14] = (t - (elements[13] - a)) * WORLD_SCALE - Lm;
}
var lh = Math.sin((25 * Math.PI) / 180);
var dh = Math.cos((25 * Math.PI) / 180);
var Nm = (i, n, t, e) => {
  let o = (i / (t * e) + n * 100) / 1.066,
    a = n * 200 - 0.4 * o;
  return t * (a * dh + o * lh);
};
function U4(i, n, t) {
  let o = i.m,
    a = 0.5 * (n.opt.scale || 1),
    r = n.opt.flat ? 0.45 : 1,
    l = -(n.h || 0),
    d = t * WORLD_SCALE + 6;
  if ((i.pr?.fl & 16711680) === 65536) {
    o.material.depthTest = false;
  }
  let s = (l * lh) / dh;
  if (o.matrixAutoUpdate !== false) {
    o.position.z = t * WORLD_SCALE + s + ((o.position.y + t - l) * lh) / dh;
    return;
  }
  let elements = o.matrix.elements,
    h = -t - (n.h || 0);
  for (let g = 0; g < 12; g += 4)
    elements[g + 2] = Nm(elements[g + 1], elements[g + 2], a, r);
  elements[14] =
    t * WORLD_SCALE + s + Nm(elements[13] - h, elements[14] - d, a, r);
}
var ch = "#3dff5a";
var Q4 = "#ffffff";
var jm = (i, n, t, e, o) => {
  let r = null,
    l = -1;
  for (let d of i || []) {
    if (!(d.until > o) || (d.from || 0) > o || !n(d.id)) continue;
    let s = e + ":" + d.id,
      p = d.from || t.get(s);
    if (!p) {
      p = o;
      t.set(s, p);
    }
    if (p >= l) {
      l = p;
      r = d.id;
    }
  }
  return r;
};
var Em = (i, n, t, e) => {
  let [a, r] = i || [];
  return !a || (!n && !e)
    ? null
    : !e && r?.includes(n)
      ? "#ff0000"
      : e || n === a
        ? t
          ? "#ffce15"
          : "#7197ff"
        : null;
};
var Hm = (i, n, t, e) => {
  return t > 0
    ? i === 1
      ? {
          1: "#ffce15",
          2: "#ff82ff",
          3: "#00e4ff",
        }[n] || "#ffce15"
      : i === 2
        ? "#ff0000"
        : i === 3
          ? "#9400d3"
          : e
            ? "#7197ff"
            : ch
    : e
      ? "#7197ff"
      : Q4;
};
var qm = (i, n, t) => {
  let o = Math.trunc(Math.max(0, Math.min(1, i)) * 50),
    a =
      t >= 4
        ? "#ff0000"
        : o * 2 > 50
          ? "#00ff00"
          : o * 5 > 50
            ? "#ffff00"
            : "#ff0000";
  if (n === 2) {
    a = "#ee0000";
  }
  if (n === 3) {
    a = "#ff00ff";
  }
  return a;
};
var Y4 = 18;
var br = {
  clip: "轻功-跃起",
  land: "轻功-落地",
  hop: 22,
};
var Pm = 300;
var Rm = {
  [Fn.HURT]: "被击",
  [Fn.HURT_PLAIN]: "被击",
  [Fn.KNOCKBACK]: "被击",
  [Fn.KNOCKDOWN]: "击倒",
  [Fn.GETUP]: "爬起",
};
var J4 = {
  [Fn.HURT]: "hit",
  [Fn.HURT_PLAIN]: "hit",
  [Fn.KNOCKBACK]: "knockback",
  [Fn.KNOCKDOWN]: "knockdown",
  [Fn.GETUP]: "getup",
};
var Z4 = new Set([Fn.JUMP_UP, Fn.JUMP_FLY, Fn.JUMP_LAND]);
function _m(i) {
  i.meshes["none:missing"] ||= {
    p: [],
    u: [],
    i: [],
  };
  for (let t of Object.values(i.sfx || {}))
    for (let e of t.prims || [])
      e.t === 6 && !e.mesh && !e.seg && (e.mesh = "none:missing");
}
function tv(i) {
  for (let t of Object.values(i.skills || {}))
    for (let e of ["fly", "hit", "vanish"])
      t[e]?.length > 1 && (t[e] = t[e].slice(0, 1));
}
function Dm(i) {
  for (let t of Object.values(i.sfx || {}))
    for (let e of t.prims || []) {
      if (e.mesh || !e.seg) continue;
      let o =
        "shape:" +
        e.t +
        ":" +
        e.w +
        ":" +
        e.h +
        ":" +
        e.len +
        ":" +
        e.seg +
        ":" +
        e.seg2 +
        ":" +
        (e.fl & 255);
      if (!i.meshes[o]) {
        let a = [],
          r = [],
          l = [];
        if (e.t === 4 && e.len > 0) {
          let d = e.seg,
            s = (e.fl & 255) === 4,
            p = e.len / 2;
          for (let h = 0; h <= d; h++) {
            let g = h === d ? 0 : (h * 2 * Math.PI) / d,
              u = Math.cos(g),
              c = Math.sin(g);
            a.push(e.w * u, p, e.w * c, e.h * u, -p, e.h * c);
            if (s) {
              r.push(
                u * 0.15 + 0.5,
                c * 0.15 + 0.5,
                u * 0.5 + 0.5,
                c * 0.5 + 0.5,
              );
            } else {
              r.push(h / d, 0, h / d, 1);
            }
          }
          for (let h = 0; h < d; h++)
            l.push(
              2 * h,
              2 * h + 1,
              2 * h + 2,
              2 * h + 1,
              2 * h + 3,
              2 * h + 2,
            );
        } else if (e.t === 3 && e.seg2 > 0) {
          let d = e.seg,
            seg2 = e.seg2,
            p = e.w;
          for (let h = 0; h < d; h++) {
            let g = (h * Math.PI) / 2 / d,
              u = Math.cos(g) * p,
              c = Math.sin(g) * p,
              m = Math.cos(g) * 0.5;
            for (let f = 0; f < seg2; f++) {
              let w = (f * 2 * Math.PI) / seg2;
              a.push(u * Math.cos(w), c, u * Math.sin(w));
              r.push(m * Math.cos(w) + 0.5, m * Math.sin(w) + 0.5);
            }
          }
          a.push(0, p, 0);
          r.push(0.5, 0.5);
          for (let h = 0; h < d - 1; h++)
            for (let g = 0; g < seg2; g++) {
              let u = h * seg2 + g,
                c = h * seg2 + ((g + 1) % seg2),
                m = u + seg2,
                f = c + seg2;
              l.push(u, c, m, m, c, f);
            }
          for (let h = 0; h < seg2; h++)
            l.push(
              (d - 1) * seg2 + h,
              (d - 1) * seg2 + ((h + 1) % seg2),
              d * seg2,
            );
        } else continue;
        i.meshes[o] = {
          p: a,
          u: r,
          i: l,
        };
      }
      e.mesh = o;
    }
}
function Wm(i) {
  for (let t of Object.values(i.sfx || {}))
    for (let e of t.prims || []) {
      if (e.mesh || (e.t !== 1 && e.t !== 2) || !(e.w > 0) || !(e.h > 0))
        continue;
      let o = "quad:" + e.t + ":" + e.w + ":" + e.h,
        a = e.w / 2,
        r = e.h / 2;
      i.meshes[o] ||=
        e.t === 2
          ? {
              p: [-a, r, 0, a, r, 0, a, -r, 0, -a, -r, 0],
              u: [0, 0, 1, 0, 1, 1, 0, 1],
              i: [0, 1, 2, 0, 2, 3],
            }
          : {
              p: [-a, 0, r, a, 0, r, a, 0, -r, -a, 0, -r],
              u: [0, 0, 1, 0, 1, 1, 0, 1],
              i: [0, 1, 2, 0, 2, 3],
            };
      e.mesh = o;
      e.pcScale = true;
      if (e.t === 1 && e.tr?.s?.length) {
        e.tr.s = e.tr.s.map((l) => [l[0], l[1], 1, l[2]]);
      }
    }
}
function Im(i) {
  for (let t of Object.values(i.sfx || {}))
    for (let e of t.prims || []) {
      let o = e.tr?.s;
      if (!(!o?.length || e.pcScale)) {
        e.pcScale = true;
        if (e.t === 4 && e.len > 0) {
          if (o.some((a) => Math.abs(a[1] - a[2]) > 1e-4)) {
            e.coneTop = o.map((a) => [a[0], a[2] ? a[1] / a[2] : 1]);
          }
          e.tr.s = o.map((a) => [a[0], a[2], a[3], a[2]]);
        } else {
          if (e.t === 6 || e.t === 3) {
            e.tr.s = o.map((a) => [a[0], a[1], a[2], a[1]]);
          }
        }
      }
    }
}
var ah = (i) => Math.pow(2 * i, 2.2);
var yr = 2;
var Fm = 1048576;
var nv = 3;
var rh = {
  scale: 1,
  coneAlpha: 4,
};
var ev = new Set([
  "杨门\\612_c(杨家回龙箭).3e",
  "杨门\\613_c(杨家缠云箭).3e",
  "杨门\\615_b2(杨家正气箭).3e",
  "杨门\\616_c(杨家碎金箭).3e",
  "杨门\\619_c(流光绝影箭).3e",
  "杨门\\霸王翔凤箭c1.3e",
  "杨门\\霸王翔凤箭_c3.3e",
]);
var iv = new Set([
  "其他\\箭.3e",
  "杨门\\610_b(杨家连射术).3e",
  "杨门\\612_b(杨家回龙箭).3e",
  "杨门\\613_b(杨家缠云箭).3e",
  "杨门\\615_b1(杨家正气箭).3e",
  "杨门\\616_b(杨家碎金箭).3e",
  "杨门\\619_b(流光绝影箭).3e",
  "杨门\\霸王翔凤箭b1.3e",
  "杨门\\霸王翔凤箭_c2.3e",
  "秘籍\\mj012_b(穿云坠月箭).3e",
]);
var ov = new Set(["杨门\\615_b2(杨家正气箭).3e"]);
var av = {
  "杨门\\613_b(杨家缠云箭).3e": 2.5,
};
function rv(i) {
  for (let [t, e] of Object.entries(av)) {
    let o = i.sfx?.[t];
    if (!o) continue;
    let a = o.dur || 800;
    for (let r of o.prims || [])
      r.t === 4 &&
        r.len > 0 &&
        !r.tr?.r?.length &&
        ((r.tr ||= {}).r = [
          [0, 0],
          [a, (2 * Math.PI * e * a) / 1e3],
        ]);
  }
}
var sv = ["其他\\接任务状态.3e", "其他\\完成任务状态.3e"];
function lv(i) {
  for (let t of sv)
    for (let e of i.sfx?.[t]?.prims || []) e.fl & 256 || (e.fl |= 65536);
}
var Cd = {
  1338: 83,
  1337: 85,
  1339: 87,
  1340: 86,
  1974: 732,
};
var dv = new Set(["峨嵋\\202_b(玉女剑法).3e"]);
var cv = {
  32: [10, 500],
  44: [10, 500],
  519: [10, 500],
  74: [10, 500],
  89: [10, 500],
  113: [10, 500],
  124: [10, 500],
  146: [5, 500],
  159: [20, 60],
  774: [10, 10],
  775: [10, 10],
  732: [10, 200],
  745: [10, 10],
  1032: [10, 200],
  1066: [30, 500],
  1096: [10, 500],
  1196: [10, 500],
  1213: [10, 500],
  1230: [10, 500],
  1251: [20, 150],
  1404: [10, 500],
  1405: [10, 500],
  1920: [10, 500],
  1942: [10, 500],
  1943: [10, 500],
  1944: [10, 500],
  1952: [10, 500],
  1954: [10, 10],
  1956: [10, 500],
  1958: [10, 500],
  1974: [10, 200],
  1976: [10, 10],
  1978: [10, 200],
  1980: [30, 500],
  1982: [10, 500],
  1985: [10, 500],
  1988: [10, 500],
  1991: [5, 500],
  1998: [20, 60],
  2837: [10, 500],
  2863: [10, 500],
  2875: [10, 200],
  2897: [10, 500],
  2898: [10, 500],
  2899: [10, 500],
};
var Om = "其他\\箭.3e";
var zm = "杨门\\616_b(杨家碎金箭).3e";
var _r = {
  base: {
    walk: 5,
    run: 14,
  },
  horse: {},
};
fetch("/assets/action-speed.json")
  .then((i) => (i.ok ? i.json() : null))
  .then((i) => {
    if (i) {
      _r = i;
    }
  })
  .catch(() => {});
var pv = new Set(["run", "walk", "attack", "hit", "knock", "leap", "land"]);
var hv = 260;
var xv = (i, n) => i._d2 - n._d2;
var ql = {
  min: 1500,
  start: 6e3,
  step: 100,
};
var Km = "jx2web.camera-z";
var uv = 40;
var sh = (i) => (i === 800 ? 6600 : i === 1024 || i === 1280 ? 5500 : 5e3);
var Pl = (i) => 4500 / (i - 1e3);
var Gm = (i) => 4500 / i + 1e3;
var gv = 2073600 / Pl(5e3) ** 2;
var mv = (i) => {
  try {
    let t = Number(localStorage.getItem(i));
    return t > 0 && Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
};
export {
  mv,
  Km,
  sh,
  ql,
  Pl,
  uv,
  gv,
  Gm,
  _r,
  Tm,
  $m,
  Fn,
  Cm,
  $d,
  eh,
  vs,
  textDecoder,
  I4,
  F4,
  ia,
  oh,
  qm,
  hm,
  br,
  Zp,
  SkillWordSprites,
  Rr,
  nh,
  El,
  jl,
  wd,
  Yp,
  cv,
  nm,
  Cl,
  vd,
  vm,
  yr,
  SkillEffectRenderer,
  Dp,
  ch,
  xm,
  Em,
  Hm,
  Y4,
  Z4,
  Pm,
  Fm,
  nv,
  X4,
  U4,
  ah,
  Bm,
  K4,
  V4,
  z4,
  _m,
  Dm,
  Wm,
  Im,
  tv,
  rv,
  lv,
  Td,
  Sm,
  ImpactParticles,
  CombatTextRenderer,
  Xp,
  Cd,
  Om,
  zm,
  jm,
  j4,
  ev,
  rh,
  dv,
  ov,
  iv,
  _4,
  D4,
  W4,
  Am,
  xv,
  hv,
  Wa,
  R4,
  Md,
  Ad,
  dd,
  pd,
  Ll,
  ni,
  He,
  Mm,
  O4,
  H4,
  E4,
  Jp,
  Rm,
  J4,
  pv,
  _p,
  Qp,
  ym,
  _l,
  em,
  ga,
};
