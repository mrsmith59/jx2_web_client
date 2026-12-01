/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import { assetImageUrl, fetchAssetJson } from "/src/engine/asset-loader.js";
import { encodeLegacyText } from "/src/engine/text-codec.js";
var Fd = {
  get: (e) => {
    try {
      return localStorage.getItem(e);
    } catch {
      return null;
    }
  },
  set: (e, t) => {
    try {
      localStorage.setItem(e, t);
    } catch {}
  },
};
var kS = {
  标准男主角: "Nam tiªu chuÈn",
  魁梧男主角: "Nam kh«i ng«",
  性感女主角: "N÷ gîi c¶m",
  娇小女主角: "KiÒu n÷",
};
var AUDIO_BASE = "assets/audio/";
var VS =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
var GameAudio = class {
  constructor() {
    this.data = null;
    this.ctx = null;
    this.buf = new Map();
    this.last = new Map();
    this.pendingMap = null;
    this.step = null;
    this.mus = null;
    this.musFile = "";
    this.castNodes = new Set();
    this.castTimers = new Set();
    this.castToken = 0;
    let e = JSON.parse(Fd.get("jx2web.audio") || "{}");
    this.set = {
      music: e.music ?? 0.5,
      sfx: e.sfx ?? 0.8,
      mm: !!e.mm,
      sm: !!e.sm,
    };
    this.ready = fetch("assets/audio.json")
      .then((i) => (i.ok ? i.json() : null))
      .catch(() => null)
      .then((i) => {
        this.data = i;
        if (this.pendingMap != null) {
          this.setMap(this.pendingMap);
        }
        return i;
      });
    let t = () => this.unlock();
    for (let i of [
      "pointerdown",
      "pointerup",
      "touchstart",
      "touchend",
      "click",
      "keydown",
    ])
      addEventListener(i, t, {
        capture: true,
        passive: true,
      });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.mus?.el.pause();
      } else {
        if (this.ctx) {
          if (this.ctx.state !== "running") {
            this.ctx.resume().catch(() => {});
          }
          this.mus?.el.play().catch(() => {});
        }
      }
    });
  }
  save() {
    Fd.set("jx2web.audio", JSON.stringify(this.set));
  }
  unlock() {
    if (!this.ctx)
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.out = this.ctx.createGain();
        this.out.connect(this.ctx.destination);
        this.mgain = this.ctx.createGain();
        this.mgain.connect(this.ctx.destination);
        this.slots = [0, 1].map(() => {
          let audio = new Audio();
          audio.loop = true;
          audio.preload = "auto";
          audio.setAttribute("playsinline", "");
          let t = this.ctx.createGain();
          t.gain.value = 0;
          try {
            this.ctx.createMediaElementSource(audio).connect(t);
            t.connect(this.mgain);
          } catch {
            t.connect(this.ctx.destination);
          }
          audio.loop = false;
          audio.src = VS;
          audio.play().catch(() => {});
          return {
            el: audio,
            g: t,
            free: true,
          };
        });
        this.ctx.addEventListener("statechange", () => {
          if (this.ctx.state === "running") {
            this.after();
          }
        });
      } catch {
        this.ctx = null;
        return;
      }
    if (this.ctx.state === "running") {
      this.after();
    } else {
      this.ctx
        .resume()
        .then(() => this.after())
        .catch(() => {});
    }
  }
  after() {
    this.applyVol();
    if (this.mus) {
      this.mus.el.play().catch(() => {});
    } else {
      if (this.pendingMap != null) {
        this.setMap(this.pendingMap);
      }
    }
  }
  get on() {
    return !!this.ctx && this.ctx.state === "running";
  }
  applyVol() {
    if (this.mgain) {
      this.mgain.gain.value = this.set.mm
        ? 0
        : Math.min(1, this.set.music * 0.8);
    }
    if (this.out) {
      this.out.gain.value = this.set.sm ? 0 : this.set.sfx;
    }
  }
  setVolume(e, t) {
    this.set[e] = Math.max(0, Math.min(1, t));
    this.save();
    this.applyVol();
  }
  toggle(e) {
    this.set[e === "music" ? "mm" : "sm"] =
      !this.set[e === "music" ? "mm" : "sm"];
    this.save();
    this.applyVol();
    return !this.set[e === "music" ? "mm" : "sm"];
  }
  setMap(pendingMap) {
    this.pendingMap = pendingMap;
    if (!this.data) return;
    let music = this.data.music,
      i = music.map[pendingMap],
      r = i != null ? music.list[i] : null;
    if (!r || r === this.musFile) {
      if (!r && this.musFile) {
        this.stopMusic();
      }
      return;
    }
    if (!this.on) return;
    this.pendingMap = null;
    this.musFile = r;
    let a = this.mus,
      s = this.slots.find((l) => l !== a) || this.slots[0],
      n = s.el,
      currentTime = this.ctx.currentTime;
    n.src = AUDIO_BASE + r;
    n.loop = true;
    n.play().catch(() => {});
    this.mus = s;
    s.g.gain.cancelScheduledValues(currentTime);
    s.g.gain.setValueAtTime(0, currentTime);
    s.g.gain.linearRampToValueAtTime(1, currentTime + 1.2);
    if (a) {
      a.g.gain.cancelScheduledValues(currentTime);
      a.g.gain.setValueAtTime(a.g.gain.value, currentTime);
      a.g.gain.linearRampToValueAtTime(0, currentTime + 1.2);
      setTimeout(() => {
        if (this.mus !== a) {
          a.el.pause();
        }
      }, 1400);
    }
  }
  stopMusic() {
    let e = this.mus;
    this.mus = null;
    this.musFile = "";
    if (e) {
      e.g.gain.value = 0;
      e.el.pause();
    }
  }
  async load(e) {
    if (!this.buf.has(e)) {
      this.buf.set(
        e,
        fetch(AUDIO_BASE + e)
          .then((t) => (t.ok ? t.arrayBuffer() : Promise.reject()))
          .then((t) => this.ctx.decodeAudioData(t))
          .then((t) => {
            this.bufNote(e, t);
            return t;
          })
          .catch(() => null),
      );
    }
    return this.buf.get(e);
  }
  bufNote(e, t) {
    if (!t) return;
    let i = (this.bufSize ||= new Map());
    i.set(e, t.length * t.numberOfChannels * 4);
    let r = 0;
    for (let n of i.values()) r += n;
    if (r <= 50331648) return;
    let a = performance.now(),
      s = [...i.keys()]
        .filter((n) => n !== e)
        .sort((n, o) => (this.last.get(n) || 0) - (this.last.get(o) || 0));
    for (let n of s) {
      if (r <= 37748736) break;
      if (!(a - (this.last.get(n) || 0) < 5e3)) {
        r -= i.get(n);
        i.delete(n);
        this.buf.delete(n);
      }
    }
  }
  trackCast(e) {
    this.castNodes.add(e);
    e.addEventListener?.("ended", () => this.castNodes.delete(e), {
      once: true,
    });
    return e;
  }
  beginCast() {
    this.stopCast();
    return this.castToken;
  }
  stopCast() {
    this.castToken++;
    for (let e of this.castTimers) clearTimeout(e);
    this.castTimers.clear();
    for (let e of this.castNodes)
      try {
        e.stop();
      } catch {}
    this.castNodes.clear();
  }
  later(e, t, i) {
    let r = setTimeout(() => {
      this.castTimers.delete(r);
      if (i === this.castToken) {
        e();
      }
    }, t);
    this.castTimers.add(r);
    return r;
  }
  async play(e, t = 1, i = 70, r = 1, a = false) {
    if (!e || !this.on || this.set.sm) return null;
    let s = performance.now();
    if (s - (this.last.get(e) || 0) < i) return null;
    this.last.set(e, s);
    let n = await this.load(e);
    if (!n) return null;
    let o = this.ctx.createBufferSource();
    o.buffer = n;
    o.playbackRate.value = r;
    let l = this.ctx.createGain();
    l.gain.value = t;
    o.connect(l);
    l.connect(this.out);
    if (a) {
      this.trackCast(o);
    }
    o.start();
    return o;
  }
  async playFor(e, t, i = 1, r = 70, a = this.castToken) {
    if (!e || !this.on || this.set.sm || t <= 0) return null;
    let s = performance.now();
    if (s - (this.last.get(e) || 0) < r) return null;
    this.last.set(e, s);
    let n = await this.load(e),
      o = t - (performance.now() - s);
    if (!n || o <= 0 || a !== this.castToken) return null;
    let l = this.ctx.createBufferSource();
    l.buffer = n;
    l.loop = true;
    let h = this.ctx.createGain();
    h.gain.value = i;
    l.connect(h);
    h.connect(this.out);
    this.trackCast(l);
    l.start();
    l.stop(this.ctx.currentTime + o / 1e3);
    return l;
  }
  at(e, t, i = 1) {
    let r = Math.max(0, 1 - t / 26);
    return r > 0.03
      ? this.play(e, i * r * r, 90, 0.97 + Math.random() * 0.06)
      : null;
  }
  ui(e) {
    return this.play(this.data?.ui?.[e], 0.7, 50);
  }
  game(e) {
    return this.play(this.data?.game?.[e], 0.9, 80);
  }
  row(e) {
    return this.data?.act?.[kS[e] || e] || null;
  }
  body(e, t, i = 0.8) {
    let r = this.row(e)?.[t];
    return r ? this.play(r, i, 120) : null;
  }
  npc(e, t, i, r = 0.9) {
    let a = this.data?.act?.[e],
      s =
        a &&
        (t === "atk"
          ? Math.random() < 0.3 && a.atk2
            ? a.atk2
            : a.atk1 || a.atk2
          : a[t]);
    return s ? this.at(s, i, r) : null;
  }
  async stepsTo(e, t) {
    let i = (t && this.row(e)?.[t]) || null;
    this.stepWant = i;
    if ((this.step?.file || null) === i) return;
    if (this.step) {
      try {
        this.step.src.stop();
      } catch {}
      this.step = null;
    }
    if (!i || !this.on || this.set.sm) return;
    let r = await this.load(i);
    if (!r || this.stepWant !== i || this.step) return;
    let a = this.ctx.createBufferSource();
    a.buffer = r;
    a.loop = true;
    let s = this.ctx.createGain();
    s.gain.value = 0.55;
    a.connect(s);
    s.connect(this.out);
    a.start();
    this.step = {
      file: i,
      src: a,
    };
  }
  noiseBuf() {
    if (!this._nb) {
      let e = this.ctx.sampleRate * 1,
        t = this.ctx.createBuffer(1, e, this.ctx.sampleRate),
        i = t.getChannelData(0);
      for (let r = 0; r < e; r++) i[r] = Math.random() * 2 - 1;
      this._nb = t;
    }
    return this._nb;
  }
  swish(e, t, i, r = 0.5, a = 2.5, s = 0) {
    let n = this.ctx,
      o = n.currentTime + s,
      l = n.createBufferSource();
    l.buffer = this.noiseBuf();
    l.loop = true;
    let h = n.createBiquadFilter();
    h.type = "bandpass";
    h.Q.value = a;
    h.frequency.setValueAtTime(e, o);
    h.frequency.exponentialRampToValueAtTime(t, o + i);
    let c = n.createGain();
    c.gain.setValueAtTime(1e-4, o);
    c.gain.exponentialRampToValueAtTime(r, o + i * 0.25);
    c.gain.exponentialRampToValueAtTime(1e-4, o + i);
    l.connect(h);
    h.connect(c);
    c.connect(this.out);
    this.trackCast(l);
    l.start(o);
    l.stop(o + i + 0.05);
  }
  tone(e, t, i = 0.3, r = "sine", a = [1], s = 0, n = 0) {
    let o = this.ctx,
      l = o.currentTime + n;
    a.forEach((h, c) => {
      let u = o.createOscillator();
      u.type = r;
      u.frequency.setValueAtTime(e * h, l);
      if (s) {
        u.frequency.exponentialRampToValueAtTime(Math.max(20, s * h), l + t);
      }
      let d = o.createGain();
      d.gain.setValueAtTime(1e-4, l);
      d.gain.exponentialRampToValueAtTime(i / (c + 1), l + 0.008);
      d.gain.exponentialRampToValueAtTime(1e-4, l + t);
      u.connect(d);
      d.connect(this.out);
      this.trackCast(u);
      u.start(l);
      u.stop(l + t + 0.05);
    });
  }
  thud(e = 130, t = 0.16, i = 0.5, r = 0) {
    this.tone(e, t, i, "sine", [1], e * 0.35, r);
    this.swish(600, 150, t * 0.7, i * 0.5, 0.8, r);
  }
  cast(e, t) {
    if (!this.on || this.set.sm || !e) return;
    let i = performance.now();
    if (i - (this.last.get("cast") || 0) < 90) return;
    this.last.set("cast", i);
    let r = e.series > 0 ? ((e.series - 1) % 5) + 1 : 0;
    if (e.type === "2" || (e.target === 0 && e.type !== "1"))
      return this.buff(r, e);
    let a = e.dmg > 0;
    if (t === 4)
      (this.tone(420, 0.14, 0.35, "sawtooth", [1], 130),
        this.swish(900, 2600, 0.22, 0.3, 3, 0.04));
    else if (t === 10)
      for (let s = 0; s < 4; s++)
        this.tone(
          [262, 330, 392, 523][s] * (1 + 0.25 * (r % 2)),
          0.5,
          0.22,
          "triangle",
          [1, 2],
          0,
          s * 0.07,
        );
    else
      t === 12
        ? (this.swish(900, 1300, 0.45, 0.3, 9),
          this.tone(660 + r * 40, 0.4, 0.14, "sine", [1, 2], 0))
        : t === 11
          ? (this.swish(1800, 3800, 0.14, 0.4, 3),
            this.swish(2200, 4200, 0.14, 0.35, 3, 0.09))
          : t === 5 || t === 6 || t === 8 || t === 13
            ? (this.swish(420, 1500, 0.3, 0.5, 1.6),
              this.thud(95, 0.12, 0.25, 0.1))
            : t === 2 || t === 3 || t === 7 || t === 9 || t === 14
              ? (this.swish(1500, 4400, 0.2 + 0.05 * (t === 3), 0.5, 3),
                t === 7 && this.swish(1700, 4600, 0.18, 0.4, 3, 0.1))
              : (this.thud(150, 0.12, 0.45),
                this.swish(700, 1800, 0.16, 0.3, 1.4, 0.02));
    if (a || e.range > 200) {
      this.shimmer(r, 0.5, 0.05);
    }
  }
  shimmer(e, t = 0.5, i = 0) {
    if (e === 1) this.tone(880, 0.7, 0.2 * t, "sine", [1, 2.76, 5.4], 0, i);
    else if (e === 2) this.tone(330, 0.3, 0.3 * t, "triangle", [1, 2, 3], 0, i);
    else if (e === 3)
      for (let r = 0; r < 4; r++)
        this.tone(
          500 + Math.random() * 500,
          0.12,
          0.2 * t,
          "sine",
          [1],
          1300,
          i + r * 0.06,
        );
    else if (e === 4)
      for (let r = 0; r < 6; r++)
        this.swish(
          2500 + Math.random() * 3e3,
          1500,
          0.05,
          0.3 * t,
          1,
          i + r * 0.04 + Math.random() * 0.03,
        );
    else
      e === 5
        ? this.thud(70, 0.35, 0.5 * t, i)
        : this.tone(740, 0.35, 0.16 * t, "sine", [1, 2], 0, i);
  }
  buff(e, t) {
    let i =
      {
        0: 392,
        1: 523,
        2: 330,
        3: 440,
        4: 294,
        5: 262,
      }[e] || 392;
    [1, 1.25, 1.5, 2].forEach((r, a) =>
      this.tone(
        i * r,
        0.5,
        0.2,
        e === 2 ? "triangle" : "sine",
        e === 1 ? [1, 2.76] : [1, 2],
        0,
        a * 0.07,
      ),
    );
    this.shimmer(e, 0.5, 0.2);
  }
  impact(e, t = 0) {
    if (!this.on || this.set.sm) return;
    let i = performance.now();
    if (!(i - (this.last.get("imp") || 0) < 70)) {
      this.last.set("imp", i);
      this.thud(e ? 110 : 140, e ? 0.22 : 0.14, e ? 0.55 : 0.4);
      this.swish(2e3, 900, 0.07, 0.3, 2);
      if (e) {
        this.tone(1100, 0.35, 0.18, "sine", [1, 2.76]);
      }
    }
  }
  entry(e) {
    let t = this.data?.skill;
    if (!t) return null;
    if (t[e]) return t[e];
    let i = this.deps?.() || {};
    if (!Object.keys(i).length) return null;
    let r = (this._res ||= new Map());
    if (r.has(e)) return r.get(e);
    let a = (l) => {
        let h = i[l];
        return h
          ? [h.next, h.follow, ...(h.sub || [])].filter((c) => c && c !== l)
          : [];
      },
      s = null,
      n = new Set([e]),
      o = [[e, 0]];
    for (; o.length && !s;) {
      let [l, h] = o.shift();
      if (!(h >= 4)) {
        for (let c of a(l))
          if (!n.has(c)) {
            n.add(c);
            if (t[c]) {
              s = t[c];
              break;
            }
            o.push([c, h + 1]);
          }
      }
    }
    if (!s) {
      if (!this._own) {
        this._own = {};
        for (let [c] of Object.entries(i))
          for (let u of a(c)) this._own[u] || (this._own[u] = +c);
      }
      let l = this._own[e],
        h = 0;
      for (; l && h++ < 4 && !s;) ((s = t[l] || null), (l = this._own[l]));
    }
    r.set(e, s);
    return s;
  }
  skill(e, t, i = 0, r = 0, a = this.castToken) {
    let s = this.entry(e);
    if (!s) return false;
    if (t === "burst") {
      for (let [n, o, l] of s.burst || []) {
        let h = (Math.max(0, o || 0) * 1e3) / 18;
        this.later(
          () =>
            l
              ? this.playFor(n, Math.max(0, r - h), 0.9, 40, a)
              : this.play(n, 0.9, 40, 1, true),
          h,
          a,
        );
      }
      return !!s.burst?.length;
    }
    return s[t]
      ? (this.play(
          s[t],
          Math.max(0.05, 0.9 * Math.max(0, 1 - i / 26) ** 2),
          70,
          1,
          true,
        ),
        true)
      : false;
  }
};
var GS = (e) =>
  String(e).replace(
    /[&<>"]/g,
    (t) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
      })[t],
  );
var ph = () => {};
function createAudioSettings({ stage, game }) {
  let host = stage.host,
    r = document.createElement("button"),
    a = document.createElement("aside");
  r.id = "res-toggle";
  r.innerHTML = "<i>🏗</i>Sáng tạo";
  r.title = "Thư viện resource (chế độ sáng tạo)";
  host.appendChild(r);
  a.id = "res-panel";
  a.hidden = true;
  a.innerHTML =
    '<div class="res-head"><b>Thư viện resource · Sáng tạo</b><button data-close>✕</button></div><div class="res-tabs"><button data-tab="single" class="on">Món lẻ</button><button data-tab="combo">Tổ hợp</button><button data-tab="big">Công trình lớn</button></div><input data-search placeholder="Tìm ID hoặc map nguồn…"><div class="res-note">Kho asset tự do để thử nghiệm. Tiến trình chính nằm trong 🏯 Lãnh địa.</div><div class="res-grid"><p>Đang nạp toàn bộ resource…</p></div><div class="res-foot"></div>';
  host.appendChild(a);
  let s = [],
    n = [],
    o = 180,
    l = null,
    h = "single",
    c = new Map(),
    u = new Map(),
    d = (A) => c.get(A) || u.get(A),
    p = a.querySelector(".res-grid"),
    f = a.querySelector(".res-foot"),
    g = a.querySelector("[data-search]"),
    x = () =>
      (game.player.mapBuilds || []).filter((A) => A.map === stage.mapId);
  function m(A) {
    let [v, M, L, I] = A.sp.f[A.frame % A.sp.f.length],
      D = Math.min(1, 88 / L, 64 / I),
      V = (90 - L * D) / 2 - v * D,
      R = (68 - I * D) / 2 - M * D;
    return `<button class="res-item ${l?.id === A.id ? "pick" : ""}" draggable="true" data-res="${GS(A.id)}" title="Sprite ${A.sp.id}, frame ${A.frame} · dùng ${A.uses} lần"><span><img loading="lazy" src="${assetImageUrl(`assets/spr/${A.sp.id}.png`)}" style="width:${A.sp.w * D}px;height:${A.sp.h * D}px;left:${V}px;top:${R}px"></span><small>${A.sp.id}:${A.frame}</small></button>`;
  }
  function y(A) {
    let v = A.parts
      .map((Z) => ({
        ...Z,
        res: c.get(Z.r),
      }))
      .filter((Z) => Z.res);
    if (!v.length) return "";
    let M = v.map((Z) => {
        let [, , Y, j] = Z.res.sp.f[Z.res.frame % Z.res.sp.f.length];
        return [Z.dx - Y / 2, Z.dy - j, Z.dx + Y / 2, Z.dy];
      }),
      L = Math.min(...M.map((Z) => Z[0])),
      I = Math.min(...M.map((Z) => Z[1])),
      D = Math.max(...M.map((Z) => Z[2])),
      V = Math.max(...M.map((Z) => Z[3])),
      R = Math.min(1, 104 / (D - L), 76 / (V - I)),
      z = (110 - (D - L) * R) / 2,
      J = (84 - (V - I) * R) / 2,
      H = v
        .map((Z, Y) => {
          let j = Z.res.sp,
            [$, Ue, de, tt] = j.f[Z.res.frame % j.f.length],
            ke = M[Y];
          return `<span class="cp" style="left:${z + (ke[0] - L) * R}px;top:${J + (ke[1] - I) * R}px;width:${de * R}px;height:${tt * R}px"><img loading="lazy" src="${assetImageUrl(`assets/spr/${j.id}.png`)}" style="width:${j.w * R}px;height:${j.h * R}px;left:${-$ * R}px;top:${-Ue * R}px"></span>`;
        })
        .join("");
    return `<button class="res-item combo ${l?.id === A.id ? "pick" : ""}" draggable="true" data-res="${A.id}" title="Tổ hợp ${A.parts.length} phần · xuất hiện ${A.uses} lần (map ${A.sourceMap})"><span class="cb">${H}</span><small>${A.parts.length} phần · ×${A.uses}</small></button>`;
  }
  function b() {
    ph();
    if (h !== "single") {
      let M = h === "big" ? "big" : "small",
        L = h === "big" ? 24 : 120,
        I = n.filter((R) => R.kind === M),
        D = g.value.trim().toLowerCase(),
        V = D
          ? I.filter(
              (R) =>
                R.id.includes(D) ||
                String(R.sourceMap).includes(D) ||
                `${R.parts.length} phần`.includes(D),
            )
          : I;
      p.innerHTML =
        V.slice(0, Math.min(o, L * Math.ceil(o / 180)))
          .map(y)
          .join("") ||
        "<p>Chưa có tổ hợp. Chạy <code>node tools/build-combo-catalog.mjs</code>.</p>";
      f.innerHTML = `<span>${V.length} ${h === "big" ? "công trình hoàn chỉnh (nhà, tường thành, cụm cảnh)" : "tổ hợp"} · map ${stage.mapId} đã đặt ${x().length} phần</span>${Math.min(o, L * Math.ceil(o / 180)) < V.length ? "<button data-more>Xem thêm</button>" : ""}<button data-manage>Quản lý object đã đặt</button>`;
      return;
    }
    let A = g.value.trim().toLowerCase(),
      v = A
        ? s.filter((M) => M.id.includes(A) || String(M.sourceMap).includes(A))
        : s;
    p.innerHTML =
      v.slice(0, o).map(m).join("") || "<p>Không tìm thấy resource.</p>";
    f.innerHTML = `<span>${v.length.toLocaleString("vi-VN")} resource · map ${stage.mapId} đã đặt ${x().length}</span>${o < v.length ? "<button data-more>Xem thêm</button>" : ""}<button data-manage>Quản lý object đã đặt</button>`;
  }
  ph = () => {
    ph = () => {};
    fetchAssetJson("assets/map-resources.json")
      .then((A) => {
        s = A;
        for (let v of A) c.set(v.id, v);
        b();
      })
      .catch(() => {
        p.innerHTML =
          "<p>Chưa có catalog. Chạy <code>node tools/build-resource-catalog.mjs</code>.</p>";
      });
    fetchAssetJson("assets/map-combos.json")
      .then((A) => {
        n = A;
        for (let v of A) u.set(v.id, v);
        if (h !== "single") {
          b();
        }
      })
      .catch(() => {});
  };
  r.addEventListener("click", () => {
    a.hidden = !a.hidden;
    if (!a.hidden) {
      b();
    }
  });
  a.addEventListener("click", (A) => {
    let v = A.target.closest("button");
    if (v) {
      if (v.hasAttribute("data-close")) {
        a.hidden = true;
      } else {
        if (v.hasAttribute("data-more")) {
          o += 180;
          b();
        } else {
          if (v.dataset.tab) {
            h = v.dataset.tab;
            o = 180;
            l = null;
            a.querySelectorAll("[data-tab]").forEach((M) =>
              M.classList.toggle("on", M === v),
            );
            b();
          } else {
            if (v.dataset.res) {
              l = d(v.dataset.res);
              b();
            } else {
              if (v.dataset.removeCombo) {
                stage.removeCombo(v.dataset.removeCombo);
                T();
              } else {
                if (v.hasAttribute("data-manage")) {
                  T();
                } else {
                  if (v.dataset.remove) {
                    stage.removePlaced(v.dataset.remove);
                    T();
                  }
                }
              }
            }
          }
        }
      }
    }
  });
  a.addEventListener("dragstart", (A) => {
    let v = A.target.closest("[data-res]");
    if (v) {
      A.dataTransfer.setData("application/x-jx2-resource", v.dataset.res);
      A.dataTransfer.effectAllowed = "copy";
    }
  });
  g.addEventListener("input", () => {
    o = 180;
    b();
  });
  let domElement = stage.renderer.domElement,
    S = (A, v, M) => {
      if (A.parts) {
        let L = A.parts
          .map((I) => ({
            dx: I.dx,
            dy: I.dy,
            res: c.get(I.r),
          }))
          .filter((I) => I.res);
        if (!stage.addPlacedCombo(L, v, M, A.id)) return;
        game.chat(
          "sys",
          encodeLegacyText(
            `Đã đặt tổ hợp ${A.parts.length} phần tại (${v}, ${M})`,
          ),
        );
      } else
        (stage.addPlaced(A, v, M),
          game.chat(
            "sys",
            encodeLegacyText(`Đã đặt resource ${A.id} tại (${v}, ${M})`),
          ));
      b();
    };
  domElement.addEventListener("dragover", (A) => {
    if (A.dataTransfer.types.includes("application/x-jx2-resource")) {
      A.preventDefault();
      let v = stage.groundAt(A),
        M = v && stage.showDropCell(v[0], v[1]);
      A.dataTransfer.dropEffect = M ? "copy" : "none";
      domElement.classList.toggle("res-drop", !!M);
    }
  });
  domElement.addEventListener("dragleave", () => {
    domElement.classList.remove("res-drop");
    stage.hideDropCell();
  });
  domElement.addEventListener("drop", (A) => {
    A.preventDefault();
    domElement.classList.remove("res-drop");
    let v = d(A.dataTransfer.getData("application/x-jx2-resource")),
      M = stage.groundAt(A),
      L = M && stage.showDropCell(M[0], M[1]);
    stage.hideDropCell();
    if (v && L) {
      S(v, M[0], M[1]);
    }
  });
  a.addEventListener("dragend", () => {
    domElement.classList.remove("res-drop");
    stage.hideDropCell();
  });
  domElement.addEventListener("pointermove", (A) => {
    if (!l) return;
    let v = stage.groundAt(A);
    if (v) {
      stage.showDropCell(v[0], v[1]);
    }
  });
  domElement.addEventListener("pointerleave", () => {
    if (l) {
      stage.hideDropCell();
    }
  });
  domElement.addEventListener(
    "pointerup",
    (A) => {
      if (!l || A.button !== 0) return;
      A.preventDefault();
      A.stopImmediatePropagation();
      let v = stage.groundAt(A),
        M = v && stage.showDropCell(v[0], v[1]);
      stage.hideDropCell();
      if (!M) return;
      let L = l;
      l = null;
      S(L, v[0], v[1]);
    },
    true,
  );
  function T() {
    let A = x(),
      v = new Map(),
      M = [];
    for (let L of A)
      L.combo
        ? (v.get(L.combo) || v.set(L.combo, []).get(L.combo)).push(L)
        : M.push(L);
    p.innerHTML = `<button data-back>← Về thư viện</button>${[...v].map(([L, I]) => `<div class="res-row"><span>Tổ hợp ${I.length} phần<small> (${I[0].x}, ${I[0].y})</small></span><button data-remove-combo="${L}">Xóa</button></div>`).join("")}${M.map((L) => `<div class="res-row"><span>${L.sp.id}:${L.frame}<small> (${L.x}, ${L.y})</small></span><button data-remove="${L.uid}">Xóa</button></div>`).join("") || (v.size ? "" : "<p>Map này chưa có object tùy biến.</p>")}`;
    f.innerHTML = "";
    p.querySelector("[data-back]")?.addEventListener("click", b, {
      once: true,
    });
  }
  game.on("move", () => {
    if (!a.hidden) {
      b();
    }
  });
  return {
    open: () => {
      a.hidden = false;
      b();
    },
  };
}
export { GameAudio, createAudioSettings };
