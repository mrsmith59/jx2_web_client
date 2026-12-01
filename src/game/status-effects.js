import {
  MAP_CELL_SIZE,
  decodeLegacyText,
} from "/src/engine/assets-renderer.js";
import { updateOrnamentEffects, Nb, jb, Eb } from "/src/ui/item-panels.js";
import { GameStage } from "/src/engine/game-stage.js";
import { vs } from "/src/engine/combat-effects.js";
var Es = {
  vertigo: {
    head: "Choáng",
    name: "Choáng",
    sfx: "其他\\晕眩.3e",
    attach: 2,
  },
  confusion: {
    head: "Loạn",
    name: "Hỗn loạn",
    sfx: "其他\\混乱.3e",
    attach: 2,
  },
  sleep: {
    head: "Ngủ",
    name: "Ngủ",
    sfx: "其他\\睡眠.3e",
    attach: 2,
  },
  paralysis: {
    head: "Tê liệt",
    name: "Tê liệt",
    sfx: "其他\\麻痹.3e",
    attach: 2,
    bit: 0,
  },
  fetter: {
    head: "Định thân",
    name: "Định thân",
    sfx: "其他\\定身.3e",
    attach: 0,
    bit: 1,
  },
  poison: {
    head: "Độc",
    name: "Trúng độc",
    bit: 2,
  },
  slow: {
    head: "Chậm",
    name: "Giảm tốc",
    sfx: "其他\\减速.3e",
    attach: 0,
    bit: 3,
  },
  attack_slow: {
    head: "Làm chậm",
    name: "Làm chậm",
    sfx: "其他\\迟缓.3e",
    attach: 0,
    bit: 4,
  },
  bleeding: {
    head: "Chảy máu",
    name: "Chảy máu",
    bit: 5,
  },
  seal: {
    head: "Phong",
    name: "Khóa kỹ năng",
  },
  knockdown: {
    head: "Té ngã",
    name: "Té ngã",
  },
  knockback: {
    head: "Giật lùi",
    name: "Giật lùi",
  },
  spirit_lamp: {
    sfx: "五毒\\725_b(引魂咒).3e",
    attach: 2,
  },
  shadow_run: {
    head: "Lăng Ba",
    name: "Tàn ảnh",
  },
};
var nk = [
  [256, 256, 256],
  [0, 128, 0],
  [128, 128, 0],
  [0, 128, 0],
  [0, 0, 128],
  [128, 0, 128],
  [128, 128, 128],
  [128, 128, 128],
];
function xb(i) {
  let n = [...new Set(i.map((t) => Es[t.m].bit).filter((t) => t !== void 0))];
  return n.length ? (n.length > 1 ? 7 : n[0]) : 0;
}
function ub(i, n) {
  if (!i) return;
  let [t, e, o] = nk[n].map((a) => a / 256);
  for (let a of [...(i.parts || []), ...(i.attach || []).map((r) => r.part)]) {
    let r = a?.mat || a?.mesh?.material;
    if (!r?.color) continue;
    let l = (r.userData ||= {});
    if (l.tintSlot !== n) {
      if (!l.base) {
        l.base = {
          color: r.color.clone(),
          emissive: r.emissive?.clone(),
        };
      }
      r.color.copy(l.base.color).multiply({
        r: t,
        g: e,
        b: o,
      });
      if (r.emissive && l.base.emissive) {
        r.emissive.copy(l.base.emissive).multiply({
          r: t,
          g: e,
          b: o,
        });
      }
      l.tintSlot = n;
    }
  }
}
var Oh = 0;
var nc = () => Date.now() + Oh;
var n0 = (i, n = nc()) =>
  (i || []).filter((t) => Es[t.m] && (t.until < 0 || t.until > n));
function bb(i, n = nc()) {
  let t = n0(i?.effects, n),
    e = (l, d) =>
      l === "state_lock" ||
      l === "state_block_left_skill" ||
      (l === "state_block_type" && ((Number(d) || 0) & 255) !== 0),
    o = (l) =>
      (l.from == null || l.from <= n) &&
      (l.until == null || l.until < 0 || l.until > n),
    a = t.filter((l) => l.m === "seal");
  for (let l of i?.scriptStates || [])
    o(l) &&
      e(l.magic, l.value) &&
      a.push({
        m: "seal",
        until: l.until ?? -1,
        skill:
          Number(l.skill) ||
          Number(String(l.id).match(/^hit:(\d+):/)?.[1]) ||
          0,
      });
  for (let l of i?.buffs || [])
    o(l) &&
      Object.entries(l.vals || {}).some(([d, s]) => e(d, s)) &&
      a.push({
        m: "seal",
        until: l.until ?? -1,
        skill: Number(l.id) || 0,
      });
  let r = a.reduce(
    (l, d) =>
      !l || d.until < 0 || (l.until >= 0 && d.until > l.until) ? d : l,
    null,
  );
  return [...t.filter((l) => l.m !== "seal"), ...(r ? [r] : [])];
}
var Fh = (i) => (i < 0 ? 1 / 0 : Math.max(0, i - nc()));
function yb(i) {
  if (!Number.isFinite(i)) return "";
  let n = Math.ceil(i / 1e3);
  return n >= 3600
    ? `${Math.floor(n / 3600)}h`
    : n >= 600
      ? `${Math.floor(n / 60)}m`
      : `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}
function ek() {
  let prototype = GameStage.prototype;
  if (prototype.__statusEffects) return;
  prototype.__statusEffects = true;
  let drawLabels = prototype.drawLabels;
  prototype.drawLabels = function () {
    drawLabels.call(this);
    try {
      ok(this);
    } catch {}
    try {
      ik(this);
    } catch {}
  };
  let npcPlay = prototype.npcPlay;
  prototype.npcPlay = function (e, o, a = false) {
    let r = e?.info?.anims,
      l = e?.n?.animation;
    if (!e?.ch || !r) return npcPlay.call(this, e, o, a);
    if (!(o === "hit" && l !== "hit" && vs(e.ctl))) {
      if (l === "knockdown" && o !== "die") {
        o = "knockdown";
      }
      if (o === "knockdown") {
        if (e.knock === "knockdown" && e.curAnim) return;
        if (!r.die) return npcPlay.call(this, e, "stand", false);
        e.knock = "knockdown";
        e.curAnim = "knockdown";
        e.ch.play(r.die, true);
        return;
      }
      if (o === "knockback") {
        if (e.knock === "knockback" && e.curAnim) return;
        if (!r.hit) return npcPlay.call(this, e, "stand", false);
        e.knock = "knockback";
        e.curAnim = "knockback";
        e.ch.play(r.hit, true);
        return;
      }
      if (o !== "die") {
        if (
          e.knock === "knockdown" &&
          ((e.knock = r.getup ? "getup" : null), r.getup)
        ) {
          e.curAnim = "getup";
          e.ch.play(r.getup, true);
          return;
        }
        if (e.knock && e.curAnim === e.knock && !e.ch.finished) return;
        e.knock = null;
      } else e.knock = null;
      return npcPlay.call(this, e, o, a);
    }
  };
}
function ik(i) {
  for (let n of i.here || []) {
    if (n.animation !== "knockdown" && n.animation !== "knockback") continue;
    let t = i.npcs.get(n.idx);
    if (
      t?.ch &&
      t.knock !== n.animation &&
      !(n.animation === "knockback" && t.knock === "knockdown")
    ) {
      i.npcPlay(t, n.animation);
    }
  }
}
function ok(i) {
  let lctx = i.lctx,
    t = i.renderer.getPixelRatio(),
    zoom = i.cam.zoom,
    width = i.labels.width,
    height = i.labels.height,
    r = (d, s, p, h, g = false) => {
      let u = n0(h);
      if (!u.length) return;
      let c = ((d - i.cam.x) * zoom + i.vw / 2) * t,
        m = ((s - p - i.cam.y) * zoom + i.vh / 2) * t - 18 * t,
        f =
          g &&
          u.some((v) => v.m === "seal") &&
          document.getElementById("autoq");
      if (f && !f.hidden) {
        let v = f.getBoundingClientRect(),
          y = i.labels.getBoundingClientRect();
        if (v.height && y.height) {
          m = Math.min(m, ((v.top - y.top) * height) / y.height - 12 * t);
        }
      }
      if (c < -60 || m < -60 || c > width + 60 || m > height + 60) return;
      let w = [...new Set(u.map((v) => Es[v.m].head).filter(Boolean))];
      if (!w.length) return;
      let x = w.map((v) => `(${v})`).join(" ");
      lctx.save();
      lctx.font = `bold ${11 * t}px system-ui,sans-serif`;
      lctx.textAlign = "center";
      lctx.textBaseline = "middle";
      let b = lctx.measureText(x).width + 8 * t;
      lctx.fillStyle = "rgba(60,0,0,.72)";
      lctx.fillRect(c - b / 2, m - 7 * t, b, 14 * t);
      lctx.fillStyle = "#ffd34d";
      lctx.fillText(x, c, m + 0.5 * t);
      lctx.restore();
    };
  for (let d of i.here || []) {
    let s = i.npcs.get(d.idx);
    if (!(!s || s.sx === void 0 || d.mon?.dead || d.player?.dead)) {
      r(s.sx, s.sy, i.labelLift(s), d.effects || d.player?.effects);
    }
  }
  let l = i.P;
  if (l.map === i.mapId && !l.dead) {
    r(i.pos.x, i.pos.y / 2, i.labelLift(null), bb(l), true);
  }
}
function ak(i) {
  if (!i?.sfxData || !i.playStateSfx) return;
  let n = new Map(),
    t = (o, a, r) => {
      for (let l of n0(a)) {
        let d = Es[l.m];
        if (!d.sfx || !i.sfxData.sfx?.[d.sfx]) continue;
        let s = `state:${o}:${l.m}`;
        n.set(s, true);
        let p = Math.min(Fh(l.until), 36e5);
        if (p > 50) {
          i.playStateSfx(
            d.sfx,
            r.x,
            r.y,
            r.h,
            {
              ...r.o,
              attach: d.attach,
              stateKey: s,
            },
            p,
          );
        }
      }
    };
  for (let o of i.here || []) {
    let a = i.npcs.get(o.idx);
    if (!a || a.sx === void 0 || o.mon?.dead || o.player?.dead) continue;
    let r = o.effects || o.player?.effects;
    t(o.idx, r, {
      x: a.sx,
      y: a.sy,
      h: (a.h || 70) * 0.5,
      o: {
        followNpc: o.idx,
        actor: true,
      },
    });
    ub(a.ch, xb(n0(r)));
    for (let [l, d] of o.summon?.fx || []) {
      let s = i.sfxData.skills?.[l],
        p = s?.p?.[0];
      if (!p || !i.sfxData.sfx?.[p]) continue;
      let h = Math.min(Fh(d), 36e5);
      if (h <= 50) continue;
      let g = `state:${o.idx}:skill${l}`;
      n.set(g, true);
      i.playStateSfx(
        p,
        a.sx,
        a.sy,
        (a.h || 70) * 0.5,
        {
          followNpc: o.idx,
          actor: true,
          attach: s.pp?.[0] || 0,
          stateKey: g,
        },
        h,
      );
    }
  }
  let e = i.P;
  if (e.map === i.mapId && !e.dead) {
    t("self", e.effects, {
      x: i.pos.x,
      y: i.pos.y / 2,
      h: (i.ph || 88) * 0.5,
      o: {
        follow: true,
        actor: true,
      },
    });
  }
  ub(i.player, e.dead ? 0 : xb(n0(e.effects)));
  for (let o of i.sfxList || []) {
    let a = o.opt?.stateKey;
    if (a?.startsWith("state:") && !n.has(a)) {
      o.dur = 0;
    }
  }
}
var Jl = null;
var gb = false;
function rk(i, n) {
  if (!i?.playStateSfx) return;
  let t = [];
  for (let a of i.here || []) {
    let r = i.npcs.get(a.idx);
    if (a.player?.wfx && r && r.sx !== void 0) {
      t.push([
        a.idx,
        a.player.wfx,
        a.player.gear?.weapon?.w,
        {
          x: r.sx,
          y: r.sy,
          h: (r.h || 70) * 0.5,
          o: {
            followNpc: a.idx,
            actor: true,
          },
        },
      ]);
    }
  }
  let e = i.P,
    o = n?.player;
  if (o?.wfx && e?.map === i.mapId) {
    let a = n.equipment?.weapon?.idx,
      r = a != null ? n.appearance?.[a]?.w : void 0;
    t.push([
      "self",
      o.wfx,
      r,
      {
        x: i.pos.x,
        y: i.pos.y / 2,
        h: (i.ph || 88) * 0.5,
        o: {
          follow: true,
          actor: true,
        },
      },
    ]);
  }
  if (t.length) {
    if (!i.sfxData) {
      if (!i.sfxLoading) {
        i.sfxLoading = true;
        Promise.resolve(i.loadSfx?.()).finally(() => {
          i.sfxLoading = false;
        });
      }
      return;
    }
    if (!Jl) {
      if (!gb) {
        gb = true;
        fetch("/assets/weaponfx.json")
          .then((a) => a.json())
          .then((a) => {
            for (let r of ["sfx", "spr", "meshes"])
              Object.assign((i.sfxData[r] ||= {}), a[r] || {});
            a.row = new Map(a.models.map((r, l) => [r, l]));
            Jl = a;
          })
          .catch(() => {});
      }
      return;
    }
    for (let [a, r, l, d] of t) {
      let s = Jl.row.get(l ? GameStage.decode(l) : "空手"),
        p = Jl.fx[r]?.[s ?? 0],
        h = p >= 0 ? Jl.pairs[p] : null;
      if (h) {
        h.forEach((g, u) => {
          if (g) {
            i.playStateSfx(
              g,
              d.x,
              d.y,
              d.h,
              {
                ...d.o,
                attach: u ? 4 : 3,
                stateKey: `wfx:${a}:${u}`,
              },
              600,
            );
          }
        });
      }
    }
  }
}
var Zd = new Set();
function lk(i) {
  if (
    i &&
    !i.sfxData &&
    !i.sfxLoading &&
    (i.P?.sfx || (i.here || []).some((l) => l.sfx || l.player?.sfx))
  ) {
    i.sfxLoading = true;
    Promise.resolve(i.loadSfx?.()).finally(() => {
      i.sfxLoading = false;
    });
  }
  let n = i?.sfxData?.npcsfx,
    t = i?.sfxData?.sfx;
  if (!n || !t || !i.playStateSfx) return;
  let e = new Set(),
    o = Date.now() + Oh,
    a = (l, d, s) => {
      if (!Array.isArray(d)) return;
      let [p, h, g, u] = d,
        c = n[p];
      if (!c || !t[c]) return;
      let m = {
        ...s.o,
        attach: h | 0,
      };
      if (g) {
        let f = `usfx:${l}:${p}`;
        e.add(f);
        i.playStateSfx(
          c,
          s.x,
          s.y,
          s.h,
          {
            ...m,
            stateKey: f,
          },
          600,
        );
      } else {
        let f = `${l}:${p}:${u}`;
        if (
          Zd.has(f) ||
          o - u > (l === "self" && p === 904 ? 6e4 : 4e3) ||
          (l === "self" &&
            p === 904 &&
            document.querySelector(
              "#loading-screen:not([hidden]):not(.ls-done)",
            ))
        )
          return;
        Zd.add(f);
        if (Zd.size > 500) {
          Zd.clear();
        }
        (i.playSfx || i.playStateSfx).call(
          i,
          c,
          s.x,
          s.y,
          s.h,
          m,
          t[c].dur || 1e3,
        );
      }
    };
  for (let l of i.here || []) {
    let d = i.npcs.get(l.idx);
    if (!(!d || d.sx === void 0)) {
      a(l.idx, l.sfx || l.player?.sfx, {
        x: d.sx,
        y: d.sy,
        h: (d.h || 70) * 0.5,
        o: {
          followNpc: l.idx,
          actor: true,
        },
      });
    }
  }
  let r = i.P;
  if (r?.map === i.mapId) {
    a("self", r.sfx, {
      x: i.pos.x,
      y: i.pos.y / 2,
      h: (i.ph || 88) * 0.5,
      o: {
        follow: true,
        actor: true,
      },
    });
  }
  for (let l of i.sfxList || []) {
    let d = l.opt?.stateKey;
    if (d?.startsWith("usfx:") && !e.has(d)) {
      l.dur = 0;
    }
  }
}
var tc = null;
var fb = null;
function dk(i) {
  let n = i?.game?.skillTable,
    t = i?.sfxData?.skills;
  if (!n || !t || !i.playStateSfx) return;
  let e = i.game.catalog?.size ? i.game.catalog : null;
  if (!tc?.size || fb !== e) {
    tc = new Map();
    fb = e;
    for (let [r, l] of e || n)
      String(l?.type) === "19" && t[r]?.t?.length && tc.set(l.name, t[r].t[0]);
  }
  let o = new Set(),
    a = new Set();
  for (let r of i.here || []) {
    if (r.wall?.block && r.map === i.mapId) {
      let h = Math.floor(r.fx ?? r.x),
        g = Math.floor(r.fy ?? r.y);
      for (let u = -1; u <= 1; u++)
        for (let c = -1; c <= 1; c++) a.add((h + u) * 1e6 + g + c);
    }
    let l = tc.get(r.template);
    if (!l) continue;
    let d = r.fx ?? r.x,
      s = r.fy ?? r.y;
    if (!Number.isFinite(d) || !Number.isFinite(s)) continue;
    let p = `wall:${r.idx}`;
    o.add(p);
    i.playStateSfx(
      l,
      d * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
      (s * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
      0,
      {
        stateKey: p,
      },
      600,
    );
  }
  for (let r of i.sfxList || []) {
    let l = r.opt?.stateKey;
    if (l?.startsWith("wall:") && !o.has(l)) {
      r.dur = 0;
    }
  }
  if (i.grid && (a.size || i.grid.obstacles?.size)) {
    i.grid.obstacles = a;
  }
}
var Zl = (i) =>
  String(i ?? "").replace(
    /[&<>"']/g,
    (n) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[n],
  );
function ck(i, n, t, e = () => true) {
  let o = i?.player,
    a = nc(),
    r = [],
    l = [];
  if (!o || o.dead)
    return {
      good: r,
      bad: l,
    };
  let d = new Set();
  for (let s of o.buffs || []) {
    if (!(s.until > a) || (s.from || 0) > a || d.has(s.id) || !e(s.id))
      continue;
    d.add(s.id);
    let p = s.until - a;
    r.push({
      key: `b${s.id}`,
      icon: t(s.id),
      name: n(s.id) + (s.lv ? ` (cấp ${s.lv})` : ""),
      ms: p > 864e5 ? 1 / 0 : p,
    });
  }
  for (let s of o.scriptStates || []) {
    if (!s.custom || (s.until >= 0 && !(s.until > a))) continue;
    let p = decodeLegacyText(String(s.custom)).replace(/<[^>]*>/g, "");
    r.push({
      key: `c${s.id}`,
      icon: "",
      badge: p.slice(0, 6),
      name: p,
      ms: s.until < 0 ? 1 / 0 : s.until - a,
    });
  }
  for (let s of bb(o))
    l.push({
      key: `e${s.m}`,
      icon: s.skill ? t(s.skill) : "",
      badge: Es[s.m].head,
      name: [Es[s.m].name, s.skill && n(s.skill)].filter(Boolean).join(" · "),
      ms: Fh(s.until),
    });
  return {
    good: r,
    bad: l,
  };
}
function pk(i, n, t = false) {
  let e = yb(i.ms);
  return (
    `<div class="sfx-it ${n}${t ? " sfx-x" : ""}" title="${Zl(i.name)}${e ? " · " + Zl(e) : ""}">` +
    (i.icon ? `<img src="${Zl(i.icon)}" alt="" onerror="this.remove()">` : "") +
    `<b>${Zl(i.badge || "")}</b><i>${Zl(e)}</i></div>`
  );
}
var STATUS_BAR_STYLE = `
#status-bar { position:fixed; z-index:29; left:calc(8px + env(safe-area-inset-left, 0px)); top:calc(62px + env(safe-area-inset-top, 0px));
  display:flex; flex-direction:column; gap:3px; pointer-events:auto; max-width:204px; }
#status-bar[hidden] { display:none; }
#status-bar .sfx-row { display:flex; flex-wrap:nowrap; gap:3px; }
#status-bar.open .sfx-row { flex-wrap:wrap; }
#status-bar:not(.open) .sfx-x { display:none; }
#status-bar .sfx-more { flex:none; width:30px; height:30px; padding:0; border:1px solid rgba(255,255,255,.35); border-radius:50%; background:rgb(44 46 50 / .85);
  color:#f0f2f4; font:700 11px/1 system-ui,sans-serif; cursor:pointer; touch-action:manipulation; }
#status-bar.open .sfx-more { font-size:0; }
#status-bar.open .sfx-more::before { content:'−'; font-size:15px; }
#hud-root #status-bar .sfx-more { width:24px; height:24px; font-size:10px; }
#status-bar .sfx-it { position:relative; width:30px; height:30px; border:1px solid #8a6d36; border-radius:3px; background:#1b1408cc;
  box-shadow:0 1px 2px #000a; overflow:hidden; }
#status-bar .sfx-it.bad { border-color:#c0392b; background:#3a0d0bcc; }
#status-bar .sfx-it img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
#status-bar .sfx-it b { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center;
  font:700 9px/1.05 system-ui,sans-serif; color:#ffd34d; text-shadow:0 0 2px #000, 0 0 2px #000; padding:0 1px; }
#status-bar .sfx-it img + b { display:none; }
#status-bar .sfx-it i { position:absolute; left:0; right:0; bottom:0; font:600 9px/11px system-ui,sans-serif; font-style:normal;
  color:#fff; text-align:center; background:#000a; text-shadow:0 0 2px #000; }
#status-bar .sfx-it i:empty { display:none; }
@media (max-width: 900px), (max-height: 500px) { #status-bar .sfx-it, #status-bar .sfx-more { width:26px; height:26px; } }
`;
function createStatusBar({
  getState,
  getStage,
  skillName,
  skillIcon,
  skillView,
}) {
  ek();
  if (!document.getElementById("status-bar-css")) {
    let g = document.createElement("style");
    g.id = "status-bar-css";
    g.textContent = STATUS_BAR_STYLE;
    document.head.appendChild(g);
  }
  let a = document.createElement("div");
  a.id = "status-bar";
  a.setAttribute("aria-label", "Trạng thái");
  document.body.appendChild(a);
  let r = "",
    l = 0,
    d = 0,
    s = () => {
      let g = parseFloat(getComputedStyle(a).maxWidth) || 204,
        u = a.querySelector(".sfx-it")?.offsetWidth || 26;
      return Math.max(3, Math.floor((g + 4) / (u + 4)));
    };
  a.addEventListener("click", (g) => {
    if (g.target.closest(".sfx-more")) {
      g.stopPropagation();
      a.classList.toggle("open");
    }
  });
  let p = () => {
    let g = getState(),
      u = getStage();
    if (g?.time && g.time !== l) {
      l = g.time;
      Oh = g.time - Date.now();
    }
    try {
      ak(u);
      dk(u);
      lk(u);
      rk(u, g);
      updateOrnamentEffects(u, g);
    } catch {}
    let { good, bad } = ck(g, skillName, skillIcon, skillView),
      f =
        good.map((x) => x.key + "|" + x.name).join() +
        "/" +
        bad.map((x) => x.key + "|" + x.name).join(),
      w = s();
    if (f !== r || w !== d) {
      r = f;
      d = w;
      let x = (b, v) => {
        if (!b.length) return "";
        let y = b.length > w ? w - 1 : b.length;
        return (
          `<div class="sfx-row ${v}">${b.map((k, C) => pk(k, v, C >= y)).join("")}` +
          (y < b.length
            ? `<button type="button" class="sfx-more" aria-label="Xem thêm trạng thái">+${b.length - y}</button>`
            : "") +
          "</div>"
        );
      };
      a.innerHTML = x(good, "good") + x(bad, "bad");
      a.hidden = !(good.length || bad.length);
    } else {
      let x = a.querySelectorAll(".sfx-it");
      [...good, ...bad].forEach((v, y) => {
        let k = x[y],
          C = yb(v.ms),
          T = k?.lastElementChild;
        if (T && T.textContent !== C) {
          T.textContent = C;
          k.title = v.name + (C ? " · " + C : "");
        }
      });
    }
  };
  a.hidden = true;
  let h = setInterval(p, 250);
  return {
    tick: p,
    dispose() {
      clearInterval(h);
      a.remove();
    },
  };
}
function Hb(i, { escape: n }) {
  Nb();
  let t = i.team?.team;
  if (!t)
    return '<div class="tmw-panel"><p class="tmw-empty">Bạn chưa có tổ đội.</p><p><button type="button" data-team="create" class="go">Lập nhóm</button></p><p class="tmw-empty">Mời người khác: chọn nhân vật của họ trên bản đồ rồi bấm "Mời tổ đội". Mời người đã có nhóm là xin gia nhập nhóm đó.</p></div>';
  let e = t.captain === t.self,
    o = t.members
      .map((a) =>
        jb(
          a,
          t,
          n,
          e && a.zid !== t.self
            ? `<button type="button" class="tmw-b" data-team="leader" data-zid="${a.zid}">Giao đội trưởng</button><button type="button" class="tmw-bd" data-team="kick" data-zid="${a.zid}">Trục xuất</button>`
            : "",
        ),
      )
      .join("");
  return `<div class="tmw-panel"><div class="tmw-th"><span class="tmw-tt">Tổ đội</span><span class="tmw-sub">${Eb(t, e)}</span></div><div class="tmw-mlist" style="margin-top:10px">${o}</div><div class="tmw-fr"><span class="sp"></span><button type="button" class="tmw-b" data-team="leave">Rời nhóm</button>${e ? '<button type="button" class="tmw-bd" data-team="disband">Giải tán</button>' : ""}</div></div>`;
}
export { Hb, createStatusBar };
