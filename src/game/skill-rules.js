import { Ol, pw, zl, z1, To } from "/src/ui/target-frame.js";
function hw(i, n, t, e, o = new Set()) {
  let l = {
    kKMUR: function (d, s) {
      return d(s);
    },
    ixnvg: function (d, s, p, h, g, u) {
      return d(s, p, h, g, u);
    },
    QkwjS: function (d, s) {
      return d > s;
    },
    gKoHQ: function (d, s) {
      return d - s;
    },
    NVKVm: function (d, s, p, h) {
      return d(s, p, h);
    },
    XGMUF: function (d, s) {
      return d / s;
    },
    IzCKL: function (d, s) {
      return d > s;
    },
    rDkXR: function (d, s) {
      return d * s;
    },
    MYhNG: function (d, s) {
      return d + s;
    },
    rLRvJ: function (d, s) {
      return d > s;
    },
    FTxLs: function (d, s) {
      return d / s;
    },
    OgWIB: function (d, s) {
      return d * s;
    },
    shHAd: function (d, s) {
      return d > s;
    },
    rHHya: function (d, s) {
      return d + s;
    },
    cLszs: function (d, s) {
      return d * s;
    },
    mrvEt: function (d, s) {
      return d - s;
    },
    AhLPZ: function (d, s) {
      return d === s;
    },
    xxbqj: function (d, s) {
      return d(s);
    },
    hNNzH: function (d, s) {
      return d + s;
    },
    QtTUj: function (d, s) {
      return d === s;
    },
    GmNVt: "RVdtT",
  };
  if (!(n > 0) || t < 0 || t >= e) return 0;
  switch (i) {
    case 1:
      return n;
    case 2:
      return n * t;
    case 3:
      return Ol(2) === 1
        ? n * t + Ol(Math.trunc(n / 2))
        : n * t - Ol(Math.trunc(n / 2));
    case 4:
      return Ol(n);
    case 5:
      return n * Math.abs(t - Math.trunc(e / 2));
    case 6: {
      if (t === 0) {
        o.clear();
      }
      let d = Ol(n);
      for (let s = (d + 1) % n; ; s = (s + 1) % n)
        if (l.QtTUj("RVdtT", l.GmNVt)) {
          if (!o.has(s)) return (o.add(s), s);
          if (s === d) return 0;
        } else {
          let p = l.NVKVm(
              _0x31972a,
              _0x3c3fa6,
              _0x522988,
              _0x12875c.max(1, _0x4be6a7 || 1),
            ),
            h = 100,
            g = 100;
          if (!(_0xeb64d3.type === 20 && p.castInterval > 0)) {
            let v = l.ixnvg(_0x49452c, _0x4e5599, _0x538ceb, p, 0, _0x5bb428),
              y = l.ixnvg(_0x4b07cd, _0x38d8a3, _0x45dbb1, p, 1, _0xcf5fb2);
            h =
              v > 0
                ? _0x501ab6.trunc(_0x3b274b.fround(l.XGMUF(p.burst, v)) * 100)
                : 0;
            g = l.IzCKL(y, 0)
              ? _0x2d0151.trunc(
                  l.rDkXR(_0x4b6ac8.fround(l.XGMUF(p.anky, y)), 100),
                )
              : 0;
          }
          let u = l.IzCKL(h, 0)
              ? _0xaa3b5e.trunc(l.rDkXR(p.burst, 100) / h)
              : 0,
            c = l.MYhNG(
              u,
              l.rLRvJ(g, 0)
                ? _0x46e30b.trunc(l.FTxLs(l.OgWIB(p.anky, 100), g))
                : 0,
            ),
            m = l.FTxLs(l.shHAd(_0x3c11d9, 0) ? _0x441646 : h, 100),
            f = (v) => (m > 0 ? _0x40bad5.trunc(_0x12178b.fround(v / m)) : 0),
            w = _0x1e382c.has(_0x13c75c.type) ? l.kKMUR(f, p.missileWait) : 0,
            x = new _0x391f06();
          return {
            sp0: h,
            sp1: g,
            burstEnd: u,
            end: c,
            fire: w,
            missileWait: (v) => {
              if (_0x2f4e36.has(_0x4584cc.type)) return 0;
              let C = l.kKMUR(
                f,
                p.missileWait +
                  l.ixnvg(
                    _0x2159cf,
                    _0x23cb37.order,
                    p.genData,
                    v,
                    _0x28b0e4.max(1, p.missiles),
                    x,
                  ),
              );
              return l.QkwjS(C, 1) ? l.gKoHQ(C, 1) : C;
            },
            next: _0x1036cd.next > 0 ? l.kKMUR(f, p.nextWait) : -1,
            level: p,
          };
        }
    }
    default:
      return 0;
  }
}
function xw(i, n, t, e, o, a = 0) {
  let d = {
      hGCBD: function (b, v) {
        return b + v;
      },
      eDTWu: function (b, v, y, k, C, T) {
        return b(v, y, k, C, T);
      },
      fJUWy: function (b, v) {
        return b > v;
      },
      goqZY: function (b, v) {
        return b - v;
      },
      DjVcZ: function (b, v, y, k) {
        return b(v, y, k);
      },
      cMVHU: function (b, v) {
        return b === v;
      },
      QfvdY: function (b, v) {
        return b > v;
      },
      uKPHV: "hoaiE",
      pgqnR: function (b, v) {
        return b * v;
      },
      YbPsn: function (b, v) {
        return b / v;
      },
      QtFdA: function (b, v) {
        return b > v;
      },
      BhkDr: function (b, v) {
        return b * v;
      },
      dELjP: function (b, v) {
        return b(v);
      },
      FauZW: function (b, v) {
        return b > v;
      },
    },
    s = pw(n, t, Math.max(1, e || 1)),
    p = 100,
    h = 100;
  if (!(n.type === 20 && s.castInterval > 0))
    if ("pmqNB" !== "hoaiE") {
      let b = d.eDTWu(zl, i, n, s, 0, o),
        v = zl(i, n, s, 1, o);
      p =
        b > 0 ? Math.trunc(d.pgqnR(Math.fround(d.YbPsn(s.burst, b)), 100)) : 0;
      h = d.QtFdA(v, 0) ? Math.trunc(Math.fround(s.anky / v) * 100) : 0;
    } else {
      let b = _0x2bfb56.now();
      _0x1be7fc.nextReady = d.hGCBD(b, _0x1d18e5.cast);
      _0x47c62c.cdUntil[_0x36e8d0] = d.hGCBD(
        b,
        _0x176910.max(_0x168a1b.cd, _0x2e64b7.cast),
      );
    }
  let g = d.QfvdY(p, 0) ? Math.trunc(d.YbPsn(d.pgqnR(s.burst, 100), p)) : 0,
    u = g + (d.QtFdA(h, 0) ? Math.trunc(d.BhkDr(s.anky, 100) / h) : 0),
    c = (a > 0 ? a : p) / 100,
    m = (b) => (c > 0 ? Math.trunc(Math.fround(b / c)) : 0),
    f = z1.has(n.type) ? d.dELjP(m, s.missileWait) : 0,
    w = new Set();
  return {
    sp0: p,
    sp1: h,
    burstEnd: g,
    end: u,
    fire: f,
    missileWait: (b) => {
      if (z1.has(n.type)) return 0;
      let k = m(
        s.missileWait +
          d.eDTWu(hw, n.order, s.genData, b, Math.max(1, s.missiles), w),
      );
      return d.fJUWy(k, 1) ? d.goqZY(k, 1) : k;
    },
    next: d.FauZW(n.next, 0) ? d.dELjP(m, s.nextWait) : -1,
    level: s,
  };
}
function calculateSkillTiming(
  i,
  n,
  t = 1,
  e = () => uw(i.nativeAttributes?.()),
) {
  let r = {
      nNwHu: function (c) {
        return c();
      },
      CHFkz: function (c, m, f, w, x, b, v) {
        return c(m, f, w, x, b, v);
      },
      sDodl: function (c, m) {
        return c(m);
      },
      PBtRa: function (c, m) {
        return c(m);
      },
      twxUy: function (c, m) {
        return c + m;
      },
      XDsGH: "base",
      bMrzO: "skill_valid_object",
      qVlgB: function (c, m) {
        return c(m);
      },
      kStFR: function (c, m) {
        return c & m;
      },
      wkxPh: function (c, m) {
        return c === m;
      },
      mmDYt: function (c, m) {
        return c & m;
      },
      aJvrM: function (c, m, f, w, x, b) {
        return c(m, f, w, x, b);
      },
      VFxrX: "skill_use_range",
      hegAl: function (c, m) {
        return c > m;
      },
      wdlSF: function (c, m) {
        return c < m;
      },
      bEenw: function (c, m) {
        return c / m;
      },
      BjHKf: function (c, m) {
        return c === m;
      },
      xNrsk: function (c, m) {
        return c(m);
      },
      ToJif: function (c, m) {
        return c - m;
      },
      ESIdF: function (c, m) {
        return c + m;
      },
      Mgxpt: function (c, m) {
        return c(m);
      },
      rnUeN: function (c, m) {
        return c === m;
      },
      fRyXJ: "OpXPJ",
      zXImM: function (c, m) {
        return c !== m;
      },
      wsJCH: function (c, m, f) {
        return c(m, f);
      },
      TWcCD: function (c, m) {
        return c(m);
      },
      DYLyP: function (c, m) {
        return c + m;
      },
      eLwSH: function (c, m) {
        return c >= m;
      },
      ZIjtz: function (c, m, f, w, x, b) {
        return c(m, f, w, x, b);
      },
      OtIoE: function (c, m) {
        return c === m;
      },
      KolLI: function (c, m) {
        return c > m;
      },
      dNXUg: function (c, m) {
        return c < m;
      },
      cfcvD: function (c, m) {
        return c + m;
      },
      bWhNu: function (c, m) {
        return c === m;
      },
      kTOKq: function (c, m) {
        return c > m;
      },
    },
    combat = i.combat,
    d = n?.["skillTiming"];
  if (!combat || !d?.size) return;
  let s = (c) => Math.round((c * 1e3) / 18),
    p = e,
    h = combat.skillInfo.bind(combat);
  combat.skillInfo = (c, m, f) => {
    if ("NPaNS" !== "NPaNS") {
      let b = {};
      b.pRrAZ = function (D, V) {
        return D & V;
      };
      let v = b,
        y = _0x50d7ed(_0x10f562, _0x237666),
        k = y && _0x66d318.get(+_0x21ade6);
      if (!k) return y;
      let C = _0x36bb6f(),
        T = _0x24b18e(
          +_0x4bdf45,
          k,
          y.logic,
          y.lv,
          C,
          _0x32f25a?.["queueSp"] || 0,
        ),
        $ = {};
      $.row = k;
      $.attrs = C;
      y.timing = _0x91f8df.assign(T, $);
      y.sp0 = T.sp0;
      y.sp1 = T.sp1;
      y.queueSp = _0x1789f1?.["queueSp"] || T.sp0;
      y.cast = _0x43b3f6(T.end);
      y.burstMs = _0x38d80a(T.burstEnd);
      let M = _0x3bb0f4.from(
          {
            length: _0x213555.max(1, _0x38b62d.min(36, y.missiles || 1)),
          },
          (D, V) => T.missileWait(V),
        ),
        E = _0x4645de.min(...M);
      y.delay = _0x2e12f6(T.fire + E);
      y.missileWaits = M;
      y.missileAt = (D) =>
        _0x32c6f2.round(
          _0x82a855(_0x49a860.max(0, (M[D] ?? M.at(-1)) - E)) / _0x48b4e5,
        );
      y.nextMs = T.next >= 0 ? _0x32216a(T.next) : -1;
      let S = _0x39b263(y.logic, "base", r.bMrzO, y.lv || 1, k.validObject);
      y.valid = S;
      let P = ["11", "12", "18"].includes(r.qVlgB(_0x54ec1f, y.s?.type)),
        q = r.kStFR(S, 456);
      if (
        !y.attack &&
        !y.basic &&
        !P &&
        q &&
        !(r.wkxPh(q, 264) && S & 6) &&
        (r.PBtRa(_0x5cc014, y.s?.type) !== "2" || !r.mmDYt(S, 6))
      ) {
        y.attack = true;
      }
      let N = r.aJvrM(
        _0x237206,
        y.logic,
        r.XDsGH,
        r.VFxrX,
        y.lv || 1,
        k.useRange,
      );
      if (r.hegAl(N, 0) && r.wdlSF(N, 9999)) {
        y.range = N;
      }
      if (r.hegAl(T.level.castInterval, 0)) {
        let D = (Q) => {
            let jt = Q.find((_t) => ((_t >>> 16) & 65535) === +_0x1db4e6);
            return jt ? v.pRrAZ(jt, 65535) : 0;
          },
          V = _0x2cd437.trunc(
            r.bEenw(
              _0x2969b0.imul(T.level.castInterval, 100 + (C.cdPct || 0)),
              100,
            ),
          ),
          ft = r.BjHKf(r.sDodl(_0x4c714d, y.s?.type), "10") ? C.qinCut || 0 : 0;
        y.cd = r.xNrsk(
          _0x3c38ee,
          _0x41bfd2.max(
            0,
            r.ToJif(
              r.ESIdF(V - r.Mgxpt(D, C.cdDec || []), D(C.cdInc || [])),
              ft,
            ),
          ),
        );
      } else +y.s?.ci > 0 || (y.cd = y.cast);
      return y;
    } else {
      let b = r.wsJCH(h, c, m),
        v = b && d.get(+c);
      if (!v) return b;
      let y = p(),
        k = r.CHFkz(xw, +c, v, b.logic, b.lv, y, f?.["queueSp"] || 0),
        C = {};
      C.row = v;
      C.attrs = y;
      b.timing = Object.assign(k, C);
      b.sp0 = k.sp0;
      b.sp1 = k.sp1;
      b.queueSp = f?.["queueSp"] || k.sp0;
      b.cast = r.TWcCD(s, k.end);
      b.burstMs = s(k.burstEnd);
      let T = Array.from(
          {
            length: Math.max(1, Math.min(36, b.missiles || 1)),
          },
          (q, N) => k.missileWait(N),
        ),
        $ = Math.min(...T);
      b.delay = r.PBtRa(s, r.DYLyP(k.fire, $));
      b.missileWaits = T;
      b.missileAt = (q) =>
        Math.round(s(Math.max(0, (T[q] ?? T.at(-1)) - $)) / t);
      b.nextMs = r.eLwSH(k.next, 0) ? r.Mgxpt(s, k.next) : -1;
      let M = r.ZIjtz(
        To,
        b.logic,
        r.XDsGH,
        "skill_valid_object",
        b.lv || 1,
        v.validObject,
      );
      b.valid = M;
      let E = ["11", "12", "18"].includes(r.sDodl(String, b.s?.type)),
        S = M & 456;
      if (
        !b.attack &&
        !b.basic &&
        !E &&
        S &&
        !(r.OtIoE(S, 264) && M & 6) &&
        (r.zXImM(r.Mgxpt(String, b.s?.type), "2") || !(M & 6))
      ) {
        b.attack = true;
      }
      let P = r.aJvrM(To, b.logic, "base", r.VFxrX, b.lv || 1, v.useRange);
      if (r.KolLI(P, 0) && r.dNXUg(P, 9999)) {
        b.range = P;
      }
      if (k.level.castInterval > 0) {
        let q = (V) => {
            let X = {
              eZxdQ: function (lt, jt) {
                return r.rnUeN(lt, jt);
              },
            };
            if ("jucuk" === r.fRyXJ) {
              if (!_0x380224.has(_0x5e1271))
                return (_0x5095c8.add(_0x4a5140), _0x4e5abb);
              if (X.eZxdQ(_0x317485, _0x374984)) return 0;
            } else {
              let lt = V.find((jt) => ((jt >>> 16) & 65535) === +c);
              return lt ? lt & 65535 : 0;
            }
          },
          N = Math.trunc(
            r.bEenw(
              Math.imul(k.level.castInterval, r.cfcvD(100, y.cdPct || 0)),
              100,
            ),
          ),
          D = r.bWhNu(r.qVlgB(String, b.s?.type), "10") ? y.qinCut || 0 : 0;
        b.cd = r.Mgxpt(
          s,
          Math.max(
            0,
            r.ToJif(
              r.twxUy(N - q(y.cdDec || []), r.TWcCD(q, y.cdInc || [])),
              D,
            ),
          ),
        );
      } else r.KolLI(+b.s?.ci, 0) || (b.cd = b.cast);
      return b;
    }
  };
  let g = combat.followUps?.bind(combat);
  if (g) {
    combat.followUps = (c) => {
      let w = r.PBtRa(g, c),
        x = d.get(+c)?.next,
        b = r.kTOKq(x, 0) ? combat.skillInfo(c) : null;
      return b?.["timing"]
        ? (w.some((y) => y.id === x)
            ? w
            : [
                {
                  id: x,
                  frames: b.timing.next,
                },
                ...w,
              ]
          ).map((y) =>
            y.id === x
              ? {
                  ...y,
                  frames: b.timing.next,
                }
              : y,
          )
        : w;
    };
  }
  let u = combat.pay?.bind(combat);
  if (u) {
    combat.pay = (c, m) => {
      r.wsJCH(u, c, m);
      if (m?.["timing"]) {
        let x = Date.now();
        combat.nextReady = x + m.cast;
        combat.cdUntil[c] = x + Math.max(m.cd, m.cast);
      }
    };
  }
}
function uw(i) {
  let e = {
      FOKnF: function (a, r) {
        return a - r;
      },
      jDIvO: "state_burst_enhance_rate",
      MWbcE: function (a, r) {
        return a(r);
      },
      FYcdY: "state_burst_dec_rate",
      dJmZC: function (a, r) {
        return a(r);
      },
      MTMuE: function (a, r) {
        return a(r);
      },
      oTznk: "state_ankylose_enhance_rate",
      PTeRT: "state_next_skill_accelerate",
      SASXK: function (a, r) {
        return a(r);
      },
      ooXUe: "state_next_skill_accelerate2",
    },
    o = (a) => i?.sum?.[a] || 0;
  return {
    attackSpeed: i?.["attackSpeed"] || 100,
    burstRate: e.FOKnF(o("state_burst_enhance_rate"), e.MWbcE(o, e.FYcdY)),
    burstRate2: e.dJmZC(o, "state_burst_enhance_rate2"),
    ankyRate: e.MTMuE(o, e.oTznk),
    nextAcc: o(e.PTeRT),
    nextAcc2: e.SASXK(o, e.ooXUe),
    spec: [1, 2, 3, 4, 5]
      .map((a) => o("state_burst_enhance_rate_spec_" + a))
      .filter(Boolean),
    cdDec: [1, 2, 3, 4, 5, 6]
      .map((a) => o("state_skill_cast_interval_dec_spec_" + a))
      .filter(Boolean),
    cdInc: [1, 2, 3, 4, 5]
      .map((a) => o("state_skill_cast_interval_inc_spec_" + a))
      .filter(Boolean),
  };
}
var gw = new Set([1, 2, 8, 9, 15, 16, 18, 19, 20, 28, 29, 30]);
var mw = new Set([10, 23]);
var Kl = 55.55555555555556;
var no = {
  w: 146,
  h: 17,
  bar: {
    x: 10,
    y: 4,
    w: 126,
    h: 9,
  },
  text: {
    x: 1,
    y: 4,
    w: 150,
    h: 8,
  },
  shadow: "rgba(0,0,0,.502)",
};
var Od = {
  w: 50,
  h: 3,
  done: "#ff00ff",
  left: "#a0a0a0",
};
var G1 = {
  2: "Chuyển tiếp",
  3: "Tiến độ",
  4: "Tiến độ",
};
function fw(i, n = 0) {
  let t = i?.timing,
    e = i?.s;
  if (!t?.row || !t.level || !e) return 0;
  let o = Math.max(1, i.lv || 1),
    logic = i.logic;
  if (
    To(logic, "base", "skill_gaslimit", o, 0) !== 0 ||
    !(To(logic, "base", "skill_interrupt_rate", o, +e.interrupt || 0) > 0) ||
    n > 0
  )
    return 0;
  let r = +t.row.type;
  return gw.has(r)
    ? zl(+e.id, t.row, t.level, 0, t.attrs || {}, t.level.missileWait || 0)
    : mw.has(r)
      ? zl(+e.id, t.row, t.level, 0, t.attrs || {})
      : 0;
}
function zd(i, n, t) {
  let e = Math.floor(t + 1e-6),
    o = Math.min(i, n > 0 ? n : i);
  return e > o ? null : Math.max(0, e);
}
var bw = (i, n, t) => `${i}(${Math.trunc((n * 100) / t)}%)`;
var yw = `#skill-progress{position:absolute;left:50%;bottom:96px;z-index:13;width:${no.w}px;height:${no.h}px;margin-left:-${no.w / 2}px;
background:url(/assets/ui/orig/progress-0.png) 0 0/${no.w}px ${no.h}px no-repeat;pointer-events:none}
#skill-progress[hidden]{display:none}
#skill-progress i{position:absolute;top:${no.bar.y}px;right:${no.w - no.bar.x - no.bar.w}px;height:${no.bar.h}px;width:${no.bar.w}px;background:${no.shadow}}
#skill-progress span{position:absolute;left:${no.text.x}px;top:${no.text.y}px;width:${no.text.w}px;height:${no.text.h}px;display:flex;align-items:center;justify-content:center;
white-space:nowrap;color:var(--lg-text,#fff);font:600 11px/1 var(--lg-font,system-ui);text-shadow:0 1px 2px rgba(0,0,0,.85)}
html:not([data-layout="desktop"]) #skill-progress{bottom:calc(172 * var(--ref-y, .66px))}
html[data-layout="phone-portrait"] #skill-progress{bottom:190px}`;
var vw = "#side, #mwheel button";
var V1 = 6;
function ww(i, n, t = V1) {
  let e = i.bottom - i.top,
    o = i.top;
  for (let a = 0; a <= n.length; a++) {
    let r = n.filter(
      (l) =>
        l.right > i.left && l.left < i.right && l.bottom > o && l.top < o + e,
    );
    if (!r.length) break;
    o = Math.min(...r.map((l) => l.top)) - t - e;
  }
  return o;
}
export { fw, Kl, zd, yw, V1, vw, ww, no, bw, G1, Od, calculateSkillTiming };
