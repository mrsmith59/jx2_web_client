import { findAvailableSkill } from "/src/game/hotbar.js";
import { evaluateSkillCurve } from "/src/engine/assets-renderer.js";
import { Ss, oa, Fi } from "/src/ui/item-panels.js";
import { C1, Rd } from "/src/ui/combat-mode.js";
function describeSkill({
  id: i,
  row,
  state,
  logic,
  text = (s) => String(s ?? ""),
  words = null,
  orig = null,
  previewLevel = 0,
  previewError = false,
}) {
  if (!row) return null;
  let s = state?.skills?.find((S) => S.id === i),
    p = findAvailableSkill(state, i),
    h = String(row.type) === "-1",
    g = String(row.type) === "3",
    u = Number.isInteger(previewLevel) && previewLevel > 0,
    c = u ? previewLevel : h ? 1 : (p?.level ?? s?.lv ?? 0),
    m = h ? 0 : (p?.max ?? row.max ?? 0);
  if (u && !orig)
    return {
      id: i,
      name: text(row.name || ""),
      icon: row.icon || String(i),
      level: c,
      max: m,
      kind: g ? "Bị động" : "Chủ động",
      learned: true,
      lines: [],
      desc: previewError
        ? `Chưa lấy được thuyết minh cấp ${c}. Rê lại để thử lần nữa.`
        : `Đang tải thức và sát thương cấp ${c}…`,
    };
  let f = u ? c : Math.max(1, s?.lv || c),
    w = [],
    x = (S, P) =>
      w.push({
        label: S,
        value: P,
      }),
    b = (S) => evaluateSkillCurve(C1(logic?.cost, S), f),
    v = s ? s.mana || 0 : Math.round(b("cost_mana_point")),
    y = s ? 0 : b("cost_mana_percent");
  if (v > 0 || y > 0) {
    x(
      "Tiêu hao nội lực",
      [v > 0 ? String(v) : "", y > 0 ? `${+y.toFixed(1)}% nội lực tối đa` : ""]
        .filter(Boolean)
        .join(" + "),
    );
  }
  let k = s?.manaPerSecond ?? b("cost_mana_per_second");
  if (k > 0) {
    x("Nội lực mỗi giây", String(Math.round(k)));
  }
  if (+row.gp > 0) {
    x("Tiêu hao tụ khí", `${row.gp} điểm`);
  }
  if (b("cost_gas_percent") > 0) {
    x("Tiêu hao tụ khí", `${Math.round(b("cost_gas_percent"))}%`);
  }
  if (b("cost_momentum") > 0) {
    x("Tiêu hao sát khí", String(Math.round(b("cost_momentum"))));
  }
  if (b("cost_life_percent") > 0) {
    x("Tiêu hao sinh lực", `${Math.round(b("cost_life_percent"))}%`);
  }
  if (!g) {
    let S = state?.gameSpeed || 1;
    if (s?.cast > 0) {
      x("Thời gian xuất chiêu", Rd(s.cast));
    }
    if (+row.ci > 0) {
      x(
        "Thời gian hồi chiêu",
        Rd(s?.cd ?? Math.round((row.ci * 1e3) / 18 / S)),
      );
    }
    if (s?.channel > 0) {
      x("Thời gian vận công", Rd(s.channel));
    }
  }
  let C = evaluateSkillCurve(C1(logic?.base, "skill_effect_persist_time"), f);
  if (C >= 2) {
    x("Thời gian duy trì", Rd(C * 1e3));
  }
  let T = (logic?.dmg || []).find(
    (S) => S?.magic === "damage_life" && S.damage_factor_x,
  );
  if (T) {
    x(
      "Sát thương",
      `${Math.round(evaluateSkillCurve(T.damage_factor_x, f))}% lực tấn công`,
    );
    if (!h && c > 0 && c < m) {
      x(
        "Cấp sau",
        `${Math.round(evaluateSkillCurve(T.damage_factor_x, c + 1))}% lực tấn công`,
      );
    }
  }
  let $ = text(row.desc || "")
      .replace(/<[^>]*>/g, "")
      .replace(
        /\|/g,
        `
`,
      )
      .trim(),
    M = (words?.words?.[String(i)] || []).map((S) => S[1]),
    E = (words?.subs?.[String(i)] || []).map(([, S, P]) => ({
      name: S,
      effect: P,
    }));
  if (orig) {
    let S = u ? [] : w.filter((P) => /^Thời gian/.test(P.label));
    return {
      id: i,
      name: orig.name || text(row.name || ""),
      icon: row.icon || String(i),
      level: c,
      max: m,
      use: !u && s && s.lv !== c && !h ? s.lv : 0,
      kind: h ? "Đánh thường" : g ? "Bị động" : "Chủ động",
      learned: h || c > 0,
      orig,
      lines: S,
      chieu: M,
      subs: [],
    };
  }
  return {
    id: i,
    name: text(row.name || ""),
    icon: row.icon || String(i),
    level: c,
    max: m,
    use: s && s.lv !== c && !h ? s.lv : 0,
    kind: h ? "Đánh thường" : g ? "Bị động" : "Chủ động",
    learned: h || c > 0,
    desc: $,
    lines: w,
    chieu: M,
    subs: E,
  };
}
function zv(i, n = "") {
  let t = Ss(i);
  return t
    ? t.head + t.body + (n ? `<p class="st-hint">${oa(n)}</p>` : "")
    : "";
}
var SKILL_TIP_STYLE = `
#skill-tip{position:fixed;z-index:9999;left:0;top:0;max-width:min(300px,calc(100vw - 16px));padding:7px 9px;border:1px solid #c9a24a;border-radius:4px;
  background:rgba(13,15,19,.95);color:#f3e2b8;font:13px/1.35 var(--lg-font);pointer-events:none;box-shadow:0 2px 10px #000a}
#skill-tip[hidden]{display:none}
#skill-tip .st-head{display:flex;gap:7px;align-items:center}
#skill-tip .st-head img{width:32px;height:32px;flex:none;border:1px solid #6f5a2c}
#skill-tip .st-head b{display:block;color:#f0cf7a;font-size:14px}
#skill-tip .st-head small{color:#b0b2b6;font-size:12px}
#skill-tip .st-desc{margin:6px 0 0;white-space:pre-line;color:#e3dcc6}
#skill-tip dl{display:grid;grid-template-columns:auto 1fr;gap:1px 8px;margin:6px 0 0}
#skill-tip dt{color:#a9b9b0}#skill-tip dd{margin:0;color:#b1b3b7}
#skill-tip .st-hint{margin:6px 0 0;color:#a9a08a;font-size:11.5px;font-style:italic}
#skill-tip .st-sub{margin:6px 0 0;color:#e3dcc6}#skill-tip .st-sub b{color:#f0cf7a}
#skill-tip .st-words{margin:6px 0 0;color:#ffb66b;font-size:12px}
#skill-tip .st-type,#skill-tip .st-eff,#skill-tip .st-next{margin:6px 0 0}
#skill-tip .st-next{opacity:.85}#skill-tip .st-label{color:#f0cf7a}#skill-tip .st-head small .st-top{color:#ff5a4a}
#skill-tip .st-desc{color:#a7a29a;font-style:italic}
/* the same parts as a card inside a window (Add-on "Phím tắt", Võ công; Thinh 2026-11-05): Mực đá, no frame of its own */
.skinfo{color:#D8DADE;font:400 12.5px/1.5 var(--lg-font,system-ui)}
.skinfo .st-head{display:flex;gap:10px;align-items:center}
.skinfo .st-head img{flex:none;width:44px;height:44px;box-sizing:border-box;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#2A2C30;object-fit:cover}
.skinfo .st-head>div{min-width:0}
.skinfo .st-head b{display:block;font:600 15px/20px var(--lg-font,system-ui);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.skinfo .st-head small{display:block;color:#B9BDC4;font-size:11.5px;line-height:16px}.skinfo .st-head .st-top{color:#F0A08A}
.skinfo p{margin:6px 0 0}.skinfo p:first-child{margin-top:0}
.skinfo dl{display:grid;grid-template-columns:auto 1fr;gap:1px 10px;margin:6px 0 0}
.skinfo dt{color:#8C9199}.skinfo dd{margin:0;color:#F2F3F5;text-align:right}
.skinfo .st-next{opacity:.9}.skinfo .st-label{color:#E6C27A;font-weight:600}
.skinfo .st-sub b,.skinfo .st-words{color:#F2D9A6}
.skinfo .st-desc{color:#8C9199;font-style:italic;white-space:pre-line}`;
var Gv = 450;
var Vv = 10;
function A1({
  send,
  getLevel,
  getIdentity = () => "",
  onChange = () => {},
  now = () => performance.now(),
  ttl = 5e3,
}) {
  let r = new Map();
  return {
    read(l, d = 0) {
      let s = Number.isInteger(d) && d > 0,
        p = s ? d : getLevel(l),
        h = `${getIdentity()}:${l}:${p}:${s ? "preview" : "learned"}`,
        g = r.get(h);
      if (!g || (!g.pending && now() - g.at > ttl)) {
        g = {
          at: now(),
          pending: true,
          error: false,
          tip: g?.tip || null,
        };
        r.set(h, g);
        Promise.resolve()
          .then(() =>
            send("skillTip", {
              skill: l,
              ...(s
                ? {
                    level: p,
                  }
                : {}),
            }),
          )
          .then((u) => {
            let c = u?.tip;
            g.tip =
              c && (!s || (Number(c.id) === l && Number(c.lv) === p))
                ? c
                : null;
            g.error = !g.tip;
          })
          .catch(() => {
            g.tip = null;
            g.error = true;
          })
          .finally(() => {
            g.pending = false;
            g.at = now();
            onChange();
          });
      }
      return g;
    },
  };
}
function installSkillTooltips({
  describe,
  touchOk = () => true,
  doc = document,
}) {
  let e = doc.createElement("style");
  e.id = "skill-tip-style";
  e.textContent = SKILL_TIP_STYLE;
  doc.head.appendChild(e);
  let o = doc.createElement("div");
  o.id = "skill-tip";
  o.setAttribute("role", "tooltip");
  o.hidden = true;
  doc.body.appendChild(o);
  let a = null,
    r = null,
    l = new Set(),
    d = (u) => u.target?.closest?.("[data-tip-skill]");
  function s(u) {
    let c = Number(u.dataset.tipLevel) || 0,
      m = zv(describe(Number(u.dataset.tipSkill), c), u.dataset.tipHint || "");
    if (!m) return p();
    a = u;
    Fi(o, m);
    o.hidden = false;
    let f = u.getBoundingClientRect(),
      offsetWidth = o.offsetWidth,
      offsetHeight = o.offsetHeight,
      clientWidth = doc.documentElement.clientWidth,
      clientHeight = doc.documentElement.clientHeight,
      y = Math.min(
        Math.max(8, f.left + f.width / 2 - offsetWidth / 2),
        clientWidth - offsetWidth - 8,
      ),
      k =
        f.top - offsetHeight - 8 >= 8
          ? f.top - offsetHeight - 8
          : Math.min(f.bottom + 8, clientHeight - offsetHeight - 8);
    o.style.transform = `translate(${Math.round(y)}px,${Math.round(Math.max(8, k))}px)`;
  }
  function p() {
    a = null;
    o.hidden = true;
  }
  function h() {
    if (a && !o.hidden) {
      s(a);
    }
  }
  let g = () => {
    if (r) {
      clearTimeout(r.timer);
      r = null;
    }
  };
  doc.addEventListener("pointerover", (u) => {
    if (u.pointerType !== "mouse") return;
    if (doc.body.classList.contains("skill-dragging")) {
      p();
      return;
    }
    let c = d(u);
    if (c && c !== a) {
      s(c);
    } else {
      if (!c && a) {
        p();
      }
    }
  });
  doc.addEventListener("pointerout", (u) => {
    if (u.pointerType === "mouse" && a && !a.contains(u.relatedTarget)) {
      p();
    }
  });
  doc.addEventListener("focusin", (u) => {
    let c = d(u);
    if (c?.dataset.tipLevel) {
      s(c);
    }
  });
  doc.addEventListener("focusout", (u) => {
    if (a?.dataset.tipLevel && !a.contains(u.relatedTarget)) {
      p();
    }
  });
  doc.addEventListener(
    "pointerdown",
    (u) => {
      if (u.pointerType === "mouse") {
        p();
        return;
      }
      g();
      p();
      let c = d(u);
      if (!(!c || !touchOk())) {
        r = {
          id: u.pointerId,
          x: u.clientX,
          y: u.clientY,
          timer: setTimeout(() => {
            l.add(u.pointerId);
            s(c);
          }, Gv),
        };
      }
    },
    true,
  );
  doc.addEventListener(
    "pointermove",
    (u) => {
      if (
        r?.id === u.pointerId &&
        Math.hypot(u.clientX - r.x, u.clientY - r.y) > Vv
      ) {
        g();
        if (l.delete(u.pointerId)) {
          p();
        }
      }
    },
    true,
  );
  doc.addEventListener(
    "pointerup",
    (u) => {
      if (r?.id === u.pointerId) {
        g();
      }
      if (l.has(u.pointerId)) {
        p();
        let pointerId = u.pointerId;
        setTimeout(() => l.delete(pointerId), 0);
      }
    },
    true,
  );
  doc.addEventListener(
    "pointercancel",
    (u) => {
      if (r?.id === u.pointerId) {
        g();
      }
      l.delete(u.pointerId);
      p();
    },
    true,
  );
  doc.addEventListener(
    "contextmenu",
    (u) => {
      if (l.size && d(u)) {
        u.preventDefault();
      }
    },
    true,
  );
  return {
    hide: p,
    refresh: h,
    wasHeld: (u) => l.delete(u),
  };
}
var _d = {
  player: 0,
  summon: 1,
  monster: 2,
};
var Fr = (i) => i?.template === "__player" || (i?.idx ?? 0) <= -1000000;
function Dd(i, n) {
  return Number(i) === 120 && !!(n?.player && !n.player.dead && !n.mon);
}
var kh = (i) =>
  i?.player || Fr(i) ? "player" : i?.summon || i?.wall ? "summon" : "monster";
var N1 = (i) => [i.fx ?? i.x, i.fy ?? i.y];
function Fa(i, n, t = 25) {
  let e = [];
  for (let o of i || []) {
    if (!o?.mon || o.mon.dead) continue;
    let [a, r] = N1(o),
      l = Math.hypot(a - n.x, r - n.y);
    if (!(l > t)) {
      e.push({
        idx: o.idx,
        n: o,
        x: a,
        y: r,
        d: l,
        hp: +o.mon.hp || 0,
        max: Math.max(1, +o.mon.max || 1),
        kind: kh(o),
      });
    }
  }
  return e.sort((o, a) => o.d - a.d);
}
function L1(i, n = "hp") {
  return n === "near" ? i.d : n === "hpPct" ? i.hp / i.max : i.hp;
}
function $h(i, { prio = "hp", kindOrder = true } = {}) {
  return [...i].sort(
    (e, o) =>
      (kindOrder ? _d[e.kind] - _d[o.kind] : 0) ||
      L1(e, prio) - L1(o, prio) ||
      e.d - o.d,
  );
}
function Th(i, { reach, prio = "hp", kindOrder = true, prefer = 0 } = {}) {
  let a = i.filter((d) => d.d <= reach);
  if (!a.length) return null;
  let r = $h(a, {
      prio,
      kindOrder,
    }),
    l = prefer && a.find((d) => d.idx === prefer);
  return l && (!kindOrder || _d[l.kind] <= _d[r[0].kind]) ? l : r[0];
}
function j1(i, n, { melee = false } = {}) {
  return i === "manual"
    ? n
    : i === "semi"
      ? Math.min(20, Math.max(8, n + 3))
      : melee
        ? 20
        : Math.min(15, Math.max(2, n + 0.5));
}
function Fl(i) {
  if (!i) return false;
  let n = String(i.type);
  return n === "19" || n === "28"
    ? true
    : +i.ref == 1 && +i.msl > 0 && String(i.target) === "1";
}
function E1(i, n, t) {
  let e = -Math.sin(n || 0),
    o = -2 * Math.cos(n || 0),
    a = Math.hypot(e, o) || 1;
  return [i[0] + (e / a) * t, i[1] + (o / a) * t];
}
function H1(i, n, t, e) {
  let o = null;
  for (let a of i || []) {
    if (a.dead) continue;
    let r = (n || []).find((h) => h.idx === -(1e6 + a.zid));
    if (!r || r.player?.dead) continue;
    let [l, d] = N1(r),
      s = Math.hypot(l - t.x, d - t.y);
    if (s > e) continue;
    let p = +a.hp || 0;
    if (!o || p < o.hp || (p === o.hp && s < o.d)) {
      o = {
        idx: r.idx,
        hp: p,
        d: s,
      };
    }
  }
  return o;
}
var Wd = 18;
var Xv = 200;
var Uv = 16;
var Ze = 32;
function Id(i, n) {
  let t = i,
    e = n * 2,
    o = Math.hypot(t, e);
  return o < 1e-6
    ? null
    : {
        x: t / o,
        y: e / o,
      };
}
var q1 = (i, n, t, e, o) => [
  (i * Ze + Ze / 2 - t.x) * t.zoom + e / 2,
  ((n * Ze + Ze / 2) / 2 - t.y) * t.zoom + o / 2,
];
function Qv(i, n, t, e) {
  if (!i) return "self";
  let o = String(i.type),
    a = +i.msl > 0;
  return o === "20"
    ? "shot"
    : String(i.target) === "2" && i.range != null && +i.range <= 160
      ? "target"
      : Fl(i)
        ? "place"
        : a && t?.m && t.m.speed === 0
          ? String(i.target) === "1"
            ? "aoe"
            : "place"
          : a
            ? _1(e) > 0
              ? "fan"
              : "shot"
            : n?.attack || String(i.target) === "2"
              ? "target"
              : "self";
}
function _1(i) {
  let n = i?.form,
    t = +n?.num || +i?.count || 1;
  if (!n || +n.form != 2 || t < 2 || +n.ref == 3) return 0;
  let e = +i?.params?.p1 || 0,
    o = e < 0 ? Math.trunc(-e / 2) + (-e % 2) : (Math.abs(e) * (t - 1)) / 2;
  return Math.max(0.12, (o * Math.PI * 2) / 64 + 0.08);
}
function Yv(i) {
  let n = i?.form,
    t = +n?.num || 1,
    e = Math.abs(+i?.params?.p1 || 0);
  return n && +n.form == 0 && t > 1 ? Math.max(12, (e * (t - 1)) / 2 + 10) : 12;
}
function Jv(i, n, t, e) {
  let o = null,
    a = 1 / 0;
  for (let r of i) {
    let l = r.x - n.x,
      d = r.y - n.y;
    if (Math.hypot(l, d) > e + 1.5) continue;
    let p = l * t.x + d * t.y,
      h = Math.abs(l * t.y - d * t.x);
    if (p < -1) continue;
    let g = h * 1.5 + Math.max(0, p) * 0.2;
    if (g < a) {
      a = g;
      o = r;
    }
  }
  return o;
}
function P1(i, n, t, { w1: e = 0.8, w2 = 0.2 } = {}) {
  let a = null,
    r = 1 / 0;
  for (let l of i) {
    let d = Math.hypot(l.x - n.x, l.y - n.y);
    if (d > t) continue;
    let s = e * (d / Math.max(1, t)) + w2 * (l.max ? l.hp / l.max : 1);
    if (s < r) {
      r = s;
      a = l;
    }
  }
  return a;
}
var R1 = (i) => Math.min(i?.range || 96, 1e3) / Ze;
var Zv = 1200;
var tw = 90;
var D1 = (i, n) => n * Math.min(1, Math.max(0.15, i / tw));
var nw = (i) => Math.max(1.5, (i?.m?.rangeW || 0) / 32 / 2);
var ew = (i) => Math.max(0.35, Math.min(1, i / Zv));
var iw = 0.25;
var ow = 8;
function aw(i, n, t, e) {
  let o = i.x,
    a = i.y / 2,
    r = Math.hypot(o, a) || 1,
    l = (Math.min(n, t) * iw) / e;
  return {
    x: (o / r) * l,
    y: (a / r) * l,
  };
}
function W1(i) {
  let n = -Math.sin(i),
    t = -2 * Math.cos(i),
    e = Math.hypot(n, t) || 1;
  return {
    x: -n / e,
    y: -t / e,
  };
}
var rw = (i) => {
  let n = W1(i);
  return {
    x: -n.x,
    y: -n.y,
  };
};
var Ch = 600 / Ze;
function sw(i, n, t = "distance") {
  if (!i) return null;
  if (t === "max")
    return {
      x: i.x,
      y: i.y,
    };
  let e = Math.max(1.5, D1(n, Ch));
  return {
    x: i.x * e,
    y: i.y * e,
  };
}
function lw(i, { inSpot, fromButton, left }) {
  return i === "centre"
    ? !!left && fromButton <= Uv
    : i === "spot"
      ? !!inSpot
      : !!inSpot || fromButton > Xv;
}
export {
  Wd,
  sw,
  Id,
  W1,
  rw,
  Ze,
  Qv,
  R1,
  _1,
  Yv,
  nw,
  lw,
  Jv,
  D1,
  ow,
  aw,
  ew,
  P1,
  Ch,
  q1,
  Fr,
  Fa,
  kh,
  Dd,
  Fl,
  E1,
  H1,
  Th,
  j1,
  A1,
  describeSkill,
  installSkillTooltips,
  $h,
};
