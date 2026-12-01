/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
import "/src/runtime/require-shim.js";
var s = {
  sky: [700, 318],
  stars: [
    {
      name: "Tù Ngưu",
      x: 71,
      y: 140,
    },
    {
      name: "Nhai Xế",
      x: 154,
      y: 189,
    },
    {
      name: "Trào Phong",
      x: 253,
      y: 227,
    },
    {
      name: "Bồ Lao",
      x: 230,
      y: 140,
    },
    {
      name: "Toan Nghê",
      x: 315,
      y: 70,
    },
    {
      name: "Bá Hạ",
      x: 431,
      y: 104,
    },
    {
      name: "Bệ Ngạn",
      x: 547,
      y: 204,
    },
    {
      name: "Phụ Hí",
      x: 592,
      y: 270,
    },
    {
      name: "Li Vẫn",
      x: 644,
      y: 165,
    },
    {
      name: "Thanh Long",
      x: 511,
      y: 102,
    },
  ],
  rounds: 3,
  starNum: 10,
  levelMax: 14,
  cost: {
    lingpo: {
      item: [2, 1, 31239],
      base: [2, 4, 6],
    },
    huixian: {
      item: [2, 1, 30847],
      base: [5, 10, 15],
    },
  },
  cd: {
    11: 1,
    12: 1,
    13: 2,
    14: 3,
  },
  attrs: [
    "Điểm sinh lực",
    "Phá Địch Tăng",
    "Vô Cụ Tăng",
    "Tăng tỉ lệ Nội Ngoại Công",
    "Công Ngũ Hành-Kim",
    "Công Ngũ Hành-Mộc",
    "Công Ngũ Hành-Thủy",
    "Công Ngũ Hành-Hỏa",
    "Công Ngũ Hành-Thổ",
    "Thủ Ngũ Hành-Kim",
    "Thủ Ngũ Hành-Mộc",
    "Thủ Ngũ Hành-Thủy",
    "Thủ Ngũ Hành-Hỏa",
    "Thủ Ngũ Hành-Thổ",
    "Giới Hạn Tiềm Năng Tăng",
  ],
  help: [
    [
      "Điều kiện mở:",
      "Nhân vật CS 10 Lv99 trở lên, hoàn thành nhiệm vụ tiền đề sẽ mở Hóa Cảnh.",
      "Cấp Hóa Cảnh: Sử dụng Linh Phách Đơn và Hồi Tiên Đơn lần lượt hấp thụ sức mạnh tinh tú, lặp lại 3 lần có thể tăng 1 cấp Hóa Cảnh.",
    ],
    [
      "Cấp Hóa Cảnh sẽ tiếp tục mở thêm giới hạn",
      "Thuộc tính nhận được: Mỗi lần hấp thu sức mạnh tinh tú và tăng cấp Hóa Cảnh đều nhận được thuộc tính tương ứng",
    ],
    [
      "Nhân Sĩ đủ điều kiện có thể đến NPC Trưởng Lão Bách Hiểu Sinh tại Võ Lâm Minh để nhận nhiệm vụ mở cấp Hóa Cảnh.",
    ],
  ],
};
var UI_PAGE3_HC_STARMAP_PATH = "/assets/ui/page3/hc/starmap.webp";
var [y, $] = s.sky;
var rt = `
#jxfair{left:50%;top:50%;transform:translate(-50%,-50%);width:min(1000px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));height:min(660px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)));color:#F2F3F5;font:13px/1.4 var(--lg-font)}
#jxfair .jxp-head{height:44px}
#jxfair .fs-lv{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:13px;background:#2A2C30;border:1px solid rgba(255,255,255,.1);font:600 12px/24px var(--lg-font);color:#E8EAED;white-space:nowrap;box-sizing:border-box}
#jxfair .fs-lv .fs-lvn{color:#F2D9A6}
#jxfair .fs-lv .ph{display:none}
#jxfair .fs-hb{position:absolute;right:48px;top:50%;transform:translateY(-50%);display:flex;gap:8px}
#jxfair .fs-hb button{height:30px!important;min-height:0!important;padding:0 16px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.1)!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;font:600 13px/28px var(--lg-font)!important;white-space:nowrap}
#jxfair .fs-hb .fs-q{width:32px;height:32px!important;padding:0!important;border:0!important;color:#D5D8DD!important;font-size:14px!important}
#jxfair .jxp-body{flex-direction:column;gap:10px;padding:10px;min-height:0;overflow:auto;scrollbar-width:thin}
#jxfair .jxp-body>*{flex:none}
#jxfair .fs-row{display:flex;align-items:center;gap:8px;min-width:0}
#jxfair .fs-m{color:#8C9199}
#jxfair .fs-fill{flex:1}
#jxfair .fs-g{color:#8FCB9B;font-weight:600}
#jxfair .fs-r{color:#E8837A}
#jxfair .fs-top{font-size:12.5px}
#jxfair .fs-top .fs-note{margin-left:auto;font-size:12px;color:#8C9199;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#jxfair .fs-rounds{display:flex;gap:6px;align-items:center;flex:none}
#jxfair .fs-rounds i{width:26px;height:6px;border-radius:3px;background:rgba(255,255,255,.1)}
#jxfair .fs-main{display:flex;align-items:stretch;gap:10px;min-height:0}
#jxfair .fs-left{flex:none;display:flex;flex-direction:column;gap:6px;width:min(700px,calc(100% - 280px))}
#jxfair .fs-sky{position:relative;width:100%;aspect-ratio:${y}/${$};border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.06);background:#18191C;container-type:inline-size;box-sizing:border-box}
#jxfair .fs-sky>img,#jxfair .fs-sky>svg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
#jxfair .fs-sn{position:absolute;transform:translate(-50%,0);font:600 11px var(--lg-font);white-space:nowrap;color:#8C9199;text-shadow:0 1px 3px #000;pointer-events:none}
#jxfair .fs-sn.lit{color:#F2D9A6}#jxfair .fs-sn.nx{color:#F2F3F5}
@container (max-width:520px){#jxfair .fs-sn{display:none}}
#jxfair .fs-hit{position:absolute;width:max(30px,6%);aspect-ratio:1;transform:translate(-50%,-50%);padding:0!important;min-width:0!important;min-height:0!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#jxfair .fs-hit.nx{cursor:pointer}
#jxfair .fs-hit.nx:focus-visible{outline:2px solid #F2D9A6!important}
#jxfair .fs-tip{position:absolute;transform:translate(-50%,-100%);margin-top:-14px;padding:3px 8px;border-radius:6px;background:rgba(14,15,17,.92);border:1px solid rgba(255,255,255,.12);color:#F2F3F5;font:600 12px var(--lg-font);white-space:nowrap;pointer-events:none}
#jxfair .fs-ring{transform-box:fill-box;transform-origin:center;animation:fs-pulse 1.8s ease-in-out infinite}
#jxfair .fs-burst{transform-box:fill-box;transform-origin:center;animation:fs-burst .9s ease-out both}
@keyframes fs-pulse{50%{opacity:.55;transform:scale(1.12)}}
@keyframes fs-burst{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(2.6)}}
@media (prefers-reduced-motion:reduce){#jxfair .fs-ring,#jxfair .fs-burst{animation:none}}
#jxfair .fs-well{background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxfair .fs-card{background:#202225;border:1px solid rgba(255,255,255,.06);border-radius:10px}
#jxfair .fs-sec{font-size:10.5px;font-weight:700;letter-spacing:.05em;color:#8C9199;text-transform:uppercase}
#jxfair .fs-next{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px;padding:12px;box-sizing:border-box}
#jxfair .fs-nm{font-size:17px;font-weight:600}
#jxfair .fs-at{padding:8px 10px;font-size:12.5px;line-height:19px}
#jxfair .fs-cost{display:flex;align-items:center;gap:10px;font-size:12.5px}
#jxfair .fs-cell{position:relative;width:42px;height:42px;border-radius:8px;background:#2A2C30;border:1px solid rgba(255,255,255,.1);display:grid;place-items:center;overflow:hidden;flex:none;box-sizing:border-box}
#jxfair .fs-cell img{width:100%;height:100%;object-fit:cover}
#jxfair .fs-cell small{position:absolute;right:3px;bottom:1px;font:700 10px var(--lg-font);color:#F2F3F5;text-shadow:0 1px 2px #000}
#jxfair .fs-req{font-size:12px}
#jxfair .fs-wait{font-size:11.5px;color:#8C9199}
#jxfair .fs-msg{font-size:12px;color:#E8837A}
#jxfair .fs-empty{margin:auto 0;color:#B9BDC4;font-size:13px;line-height:1.5}
#jxfair .fs-go{height:44px!important;min-height:0!important;width:100%;flex:none;border-radius:8px!important;border:1px solid #E6C27A!important;background:#E6C27A!important;box-shadow:none!important;color:#1B1A17!important;font:600 14px var(--lg-font)!important;text-shadow:none!important;touch-action:manipulation}
#jxfair .fs-go:disabled{opacity:.4!important}
#jxfair .fs-tot{padding:12px;flex:1 0 auto!important}
#jxfair .fs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 18px;font-size:12px;color:#B9BDC4}
#jxfair .fs-grid div{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.04);min-width:0}
#jxfair .fs-grid span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#jxfair .fs-grid b{color:#F2F3F5;font-weight:600;flex:none}
#jxfair .fs-sum,#jxfair .fs-main3{display:none}
#jxfair .fs-sum>span{white-space:nowrap}
#jxfair .fs-btn{height:28px!important;min-height:0!important;padding:0 12px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.1)!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;font:600 12px/26px var(--lg-font)!important;white-space:nowrap;flex:none}
#jxfair .fs-main3{padding:6px 10px;font-size:12px;color:#B9BDC4;gap:14px;flex-wrap:wrap}
#jxfair .fs-main3 b{color:#F2F3F5}
#jxfair .fs-sheet{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(10,11,12,.55);border-radius:inherit}
#jxfair .fs-sheet[hidden]{display:none}
#jxfair .fs-pane{width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;gap:8px;padding:12px 14px 14px;box-sizing:border-box;background:#202225;border:1px solid rgba(255,255,255,.1);border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.55)}
#jxfair .fs-pane.fs-ph{width:min(420px,100%)}   /* not .help: glass sizes .jxp .help to a 26 px dot */
#jxfair .fs-pane>div{overflow:auto;min-height:0;scrollbar-width:thin}
#jxfair .fs-pane h3{margin:0;flex:1;font:600 15px var(--lg-font);color:#F2F3F5}
#jxfair .fs-pane p{margin:0 0 8px;font-size:13px;line-height:1.55;color:#D5D8DD}
#jxfair .fs-pane p b{color:#E6C27A}
#jxfair .fs-pane .fs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#jxfair .fs-px{width:30px;height:30px!important;min-height:0!important;padding:0!important;border-radius:8px!important;border:0!important;background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important;font:600 14px var(--lg-font)!important;flex:none}
/* phone held sideways (board: 844×390): sky at 68 %, its round line and three totals under it, the next star on the right */
@media (max-height:520px){
  #jxfair{width:calc(100vw - 88px - var(--sa-l,0px) - var(--sa-r,0px));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxfair .jxp-head{height:38px}
  #jxfair .fs-lv{height:24px;font-size:12px}
  #jxfair .fs-lv .pc{display:none}#jxfair .fs-lv .ph{display:inline}
  #jxfair .fs-hb .fs-helpb,#jxfair .fs-top,#jxfair .fs-tot,#jxfair .fs-wait.cd{display:none}
  #jxfair .jxp-body{padding:6px 8px 8px;gap:6px}
  #jxfair .fs-main{flex:1 1 auto;gap:8px}
  #jxfair .fs-left{width:min(calc(100% - 250px),calc((100dvh - 158px - var(--sa-t,0px) - var(--sa-b,0px)) * ${(y / $).toFixed(4)}))}
  #jxfair .fs-sum{display:flex;font-size:12px}
  #jxfair .fs-main3{display:flex}
  #jxfair .fs-next{padding:9px;gap:6px}
  #jxfair .fs-nm{font-size:15px}
  #jxfair .fs-go{height:40px!important}
  #jxfair .fs-pane .fs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
/* phone upright: one column, the body scrolls */
@media (max-width:640px) and (orientation:portrait){
  #jxfair{width:calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px));height:auto;max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxfair .fs-sum{gap:6px}#jxfair .fs-sum .fs-rounds{gap:4px}#jxfair .fs-sum .fs-rounds i{width:16px}
  #jxfair .fs-sheet{align-items:flex-end}
  #jxfair .jxp-head{height:40px}
  #jxfair .fs-hb .fs-helpb,#jxfair .fs-top,#jxfair .fs-tot,#jxfair .fs-wait.cd,#jxfair .fs-lv .pc{display:none}
  #jxfair .fs-lv .ph{display:inline}
  #jxfair .jxp-body{padding:8px;gap:8px}
  #jxfair .fs-main{flex-direction:column}
  #jxfair .fs-left{width:100%}
  #jxfair .fs-sum{display:flex;font-size:12px}
  #jxfair .fs-main3{display:flex}
  #jxfair .fs-next{flex:none}
  #jxfair .fs-pane .fs-grid{grid-template-columns:minmax(0,1fr)}
}`;
function createFairStar({
  frame,
  send,
  getState,
  text,
  escape: _,
  icon,
  toast,
}) {
  let H = document.createElement("style");
  H.id = "fair-star-style";
  H.textContent = rt;
  document.head.appendChild(H);
  let x = frame("jxfair", "Hóa Cảnh"),
    C = x.querySelector(".jxp-body"),
    T = x.querySelector(".jxp-head"),
    l = (t) => _(String(t ?? ""));
  T.insertAdjacentHTML("afterbegin", '<span class="fs-lv"></span>');
  T.insertAdjacentHTML(
    "beforeend",
    '<div class="fs-hb"><button type="button" class="fs-helpb" data-fs="help">Hướng dẫn Hóa Cảnh</button><button type="button" class="fs-q" data-fs="help" aria-label="Hướng dẫn" title="Hướng dẫn">?</button></div>',
  );
  let f = document.createElement("div");
  f.className = "fs-sheet";
  f.hidden = true;
  x.appendChild(f);
  let i = null,
    d = "",
    j = false,
    k = false,
    N = false,
    A = -1,
    w = null,
    D = 0,
    F = 0,
    E = 0,
    R = () => {
      x.hidden = true;
      f.hidden = true;
      clearInterval(F);
      F = 0;
    };
  x.querySelector(".jxp-x").onclick = R;
  function L(t) {
    j = true;
    N = false;
    u();
    return Promise.resolve()
      .then(() =>
        send("fair", {
          op: t,
        }),
      )
      .then(
        (a) => {
          if (a?.fair) {
            B(a.fair);
          }
          if (t === "light") {
            if (a?.ok) {
              d = "";
              toast?.(a.msg || "Thắp sao thành công");
            } else {
              d = a?.msg || "Không thắp được sao";
            }
          } else {
            if (!a?.fair) {
              d = a?.msg || "Hóa Cảnh chưa mở";
            }
          }
        },
        (a) => {
          N = true;
          d = String(a?.message || a || "Lỗi kết nối");
        },
      )
      .finally(() => {
        j = false;
        k = true;
        u();
      });
  }
  function B(t) {
    let a = (n) =>
      n
        ? (n.level || 0) * s.rounds * s.starNum +
          ((n.round || 1) - 1) * s.starNum +
          (n.star || 0)
        : 0;
    if (i && t && a(t) === a(i) + 1) {
      A = ((t.star || 0) + s.starNum - 1) % s.starNum;
    }
    i = t;
    E = Date.now();
  }
  let q = (t, a = "") => {
      if (t == null || t === "") return "—";
      if (typeof t != "number") return String(t);
      let n = t.toLocaleString("vi-VN");
      return `${t > 0 ? "+" : ""}${n}${/tỉ lệ|%/i.test(a) ? "%" : ""}`;
    },
    Z = (t) => {
      let a = String(t)
        .replace(/^Điểm\s+/i, "")
        .replace(/\s+tăng$/i, "");
      return a.charAt(0).toUpperCase() + a.slice(1);
    },
    S = (t) =>
      (text ? text(String(t ?? "")) : String(t ?? "")).replace(/<[^>]*>/g, ""),
    P = () =>
      i?.totals?.length
        ? i.totals
        : s.attrs.map((t) => ({
            name: t.replace(/\s+Tăng$/i, ""),
            value: null,
          })),
    V = (t) => {
      if (typeof t.have == "number") return t.have;
      let a = getState?.()?.inventory;
      return Array.isArray(a)
        ? a
            .filter((n) => n.g === t.g && n.d === t.d && n.p === t.p)
            .reduce((n, e) => n + (e.n || 1), 0)
        : null;
    },
    tt = () =>
      Math.max(0, (i?.next?.waitSec || 0) - Math.floor((Date.now() - E) / 1e3)),
    at = (t) => {
      let a = Math.floor(t / 86400),
        n = Math.floor((t % 86400) / 3600),
        e = Math.ceil((t % 3600) / 60);
      return a
        ? `${a} ngày ${n} giờ`
        : n
          ? `${n} giờ ${e} phút`
          : `${Math.max(1, e)} phút`;
    },
    K = (() => {
      let t = Object.keys(s.cd).map(Number);
      if (!t.length) return "";
      let a = Object.values(s.cd);
      return `Không cần chờ (cấp ≤ ${Math.min(...t) - 1}). Cấp ${Math.min(...t)}–${Math.max(...t)} chờ ${Math.min(...a)}–${Math.max(...a)} ngày giữa hai lần.`;
    })();
  function M() {
    let starNum = s.starNum,
      a = i?.next,
      n = Math.max(0, Math.min(starNum, i?.star || 0)),
      e = a ? n % starNum : -1;
    if (a && n >= starNum) {
      n = 0;
    }
    return {
      lit: n,
      next: e,
    };
  }
  function nt() {
    let { lit, next } = M(),
      stars = s.stars,
      e = "",
      p = "",
      m = "",
      v = "";
    for (let r = 0; r + 1 < stars.length; r++)
      r + 1 < lit &&
        (e += `<line x1="${stars[r].x}" y1="${stars[r].y}" x2="${stars[r + 1].x}" y2="${stars[r + 1].y}"/>`);
    stars.forEach((r, g) => {
      let o = i?.stars?.[g] || r.name,
        c = g < lit,
        b = g === next;
      if (c) {
        p += `<circle cx="${r.x}" cy="${r.y}" r="17" fill="url(#fs-glow)"/><circle cx="${r.x}" cy="${r.y}" r="8.5" fill="#F6DFA9" stroke="#FFF4DA" stroke-width="1.5"/>`;
      }
      if (g === A) {
        p += `<circle class="fs-burst" cx="${r.x}" cy="${r.y}" r="10" fill="none" stroke="#F2D9A6" stroke-width="2.5"/>`;
      }
      if (b) {
        p += `<circle cx="${r.x}" cy="${r.y}" r="7.5" fill="rgba(24,25,28,.55)" stroke="#E6C27A" stroke-width="2"/><circle class="fs-ring" cx="${r.x}" cy="${r.y}" r="13" fill="none" stroke="#E6C27A" stroke-width="2"/>`;
      }
      m += `<span class="fs-sn ${c ? "lit" : b ? "nx" : ""}" style="left:${((r.x / y) * 100).toFixed(2)}%;top:${(((r.y + 14) / $) * 100).toFixed(2)}%">${l(o)}</span>`;
      v += `<button type="button" class="fs-hit ${b ? "nx" : ""}" data-star="${g}" style="left:${((r.x / y) * 100).toFixed(2)}%;top:${((r.y / $) * 100).toFixed(2)}%" aria-label="${l(o)}${b ? " · Thắp sao" : c ? " · đã thắp" : ""}" title="${l(o)}"></button>`;
    });
    let h = w != null ? s.stars[w] : null;
    return `<div class="fs-sky"><img src="${UI_PAGE3_HC_STARMAP_PATH}" alt="Thần Long tinh đồ" draggable="false">
      <svg viewBox="0 0 ${y} ${$}" aria-hidden="true"><defs><radialGradient id="fs-glow"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".75"/><stop offset=".45" stop-color="#E6C27A" stop-opacity=".32"/><stop offset="1" stop-color="#E6C27A" stop-opacity="0"/></radialGradient></defs>
      <g stroke="#E6C27A" stroke-width="3" stroke-linecap="round" opacity=".92">${e}</g>${p}</svg>${m}${v}
      ${h ? `<span class="fs-tip" style="left:${((h.x / y) * 100).toFixed(2)}%;top:${((h.y / $) * 100).toFixed(2)}%">${l(i?.stars?.[w] || h.name)}</span>` : ""}</div>`;
  }
  let Y = () => {
    let t = i?.round || 0,
      a = Math.min(s.starNum, i?.star || 0);
    return `<div class="fs-rounds" aria-hidden="true">${Array.from(
      {
        length: s.rounds,
      },
      (n, e) => {
        let p = i
          ? e + 1 < t
            ? 100
            : e + 1 === t
              ? Math.round((a / s.starNum) * 100)
              : 0
          : 0;
        return `<i style="background:${p >= 100 ? "#E6C27A" : p > 0 ? `linear-gradient(90deg,#E6C27A ${p}%,rgba(255,255,255,.1) ${p}%)` : "rgba(255,255,255,.1)"}"></i>`;
      },
    ).join("")}</div>`;
  };
  function st() {
    let t = i?.next;
    if (!i)
      return `<span class="fs-sec">Sao tiếp theo</span><p class="fs-empty">${j && !k ? "Đang tải…" : l(d || "Hóa Cảnh chưa mở")}</p>
      ${k && !N ? '<span class="fs-wait">Cần đạt chuyển sinh 10 cấp 99, nhận nhiệm vụ ở Trưởng Lão Bách Hiểu Sinh (Võ Lâm Minh).</span>' : ""}`;
    if (!t)
      return `<span class="fs-sec">Sao tiếp theo</span><p class="fs-empty">Hóa Cảnh đã đạt cấp tối đa: sao đã kích hoạt hoàn toàn, không thể tăng tiếp.</p>${d ? `<span class="fs-msg">${l(d)}</span>` : ""}`;
    let { next } = M(),
      n =
        i.star >= s.starNum
          ? Math.min(s.rounds, (i.round || 1) + 1)
          : i.round || 1,
      e = tt(),
      p = t.cost || [],
      m = t.req || [],
      v = p.some((o) => {
        let c = V(o);
        return c != null && c < o.n;
      }),
      h = !j && !e && !v && m.every((o) => o.ok),
      r = (t.attrs || [])
        .map((o) =>
          l(S(o)).replace(
            /([+\-−]\s?\d[\d.,]*%?)\s*$/,
            '<b class="fs-g">$1</b>',
          ),
        )
        .join("<br>"),
      g = p
        .map((o) => {
          let c = V(o),
            b = icon?.(o);
          return `<div class="fs-cost"><span class="fs-cell">${b ? `<img src="${l(b)}" alt="">` : ""}<small>${o.n}</small></span><span>${l(S(o.name))} ×${o.n}${c != null ? ` <span class="${c < o.n ? "fs-r" : "fs-m"}">(có ${c})</span>` : ""}</span></div>`;
        })
        .join("");
    return `<span class="fs-sec">Sao tiếp theo</span>
      <div class="fs-row"><b class="fs-nm">${l(t.name || s.stars[next]?.name)}</b><span class="fs-fill"></span><span class="fs-m" style="font-size:12px">vòng ${n} · sao ${next + 1}</span></div>
      ${r ? `<div class="fs-card fs-at">${r}</div>` : ""}
      ${g ? `<span class="fs-sec">Tiêu hao</span>${g}` : ""}
      ${m.map((o) => `<div class="fs-req ${o.ok ? "fs-g" : "fs-r"}">${o.ok ? "✓" : "✗"} ${l(S(o.text))}</div>`).join("")}
      ${e ? `<span class="fs-wait">Cần đợi ${at(e)} nữa mới có thể kích hoạt sao này.</span>` : K ? `<span class="fs-wait cd">${K}</span>` : ""}
      ${d ? `<span class="fs-msg">${l(d)}</span>` : ""}
      <span class="fs-fill"></span><button type="button" class="fs-go" data-fs="light" ${h ? "" : "disabled"}>${j ? "Đang thắp…" : "Thắp sao"}</button>`;
  }
  let G = (t) =>
    `<div class="fs-grid">${t.map((a) => `<div><span>${l(a.name)}</span><b>${l(q(a.value, a.name))}</b></div>`).join("")}</div>`;
  function u() {
    if (x.hidden) return;
    let t = i?.level ?? 0,
      a = i?.maxLevel || s.levelMax,
      n = i?.round || 0,
      e = Math.min(s.starNum, i?.star || 0);
    T.querySelector(".fs-lv").innerHTML =
      `<span class="pc">Hóa Cảnh cấp</span><span class="ph">Cấp</span> <span class="fs-lvn">${i ? t : "–"}</span> / ${a}`;
    let p = P(),
      m = i
        ? `<b>${n}</b> / ${s.rounds} · sao <b>${e}</b> / ${s.starNum}`
        : `– / ${s.rounds}`,
      scrollTop = C.scrollTop;
    C.innerHTML = `
      <div class="fs-row fs-top"><span class="fs-m">Vòng</span>${Y()}<span>${m}</span>
        <span class="fs-note">Thần Long tinh đồ · đủ ${s.rounds} vòng lên 1 cấp Hóa Cảnh · giới hạn tiềm năng +50 mỗi ${s.starNum} sao</span></div>
      <div class="fs-main">
        <div class="fs-left">${nt()}
          <div class="fs-row fs-sum">${Y()}<span>Vòng ${i ? `<b>${n}</b>/${s.rounds} · sao <b>${e}</b>/${s.starNum}` : `–/${s.rounds}`}</span><span class="fs-fill"></span><button type="button" class="fs-btn" data-fs="totals">Tổng thuộc tính ▸</button></div>
          <div class="fs-card fs-row fs-main3">${p
            .slice(0, 3)
            .map(
              (h) =>
                `<span>${l(Z(h.name))} <b>${l(q(h.value, h.name))}</b></span>`,
            )
            .join("")}</div>
        </div>
        <div class="fs-well fs-next">${st()}</div>
      </div>
      <div class="fs-well fs-tot"><div class="fs-row" style="margin-bottom:8px"><span class="fs-sec">Tổng thuộc tính tăng</span></div>${G(p)}</div>`;
    C.scrollTop = scrollTop;
    A = -1;
    if (!f.hidden && f.dataset.kind === "totals") {
      I("totals");
    }
  }
  function I(t) {
    f.dataset.kind = t;
    f.hidden = false;
    let a =
      t === "help"
        ? s.help
            .map(
              (n) =>
                `<p>${n.map((e, p) => (p === 0 && /:$/.test(e) ? `<b>${l(e)}</b>` : l(e))).join("<br>")}</p>`,
            )
            .join("")
        : G(P());
    f.innerHTML = `<div class="fs-pane ${t === "help" ? "fs-ph" : ""}" role="dialog" aria-label="${t === "help" ? "Hướng dẫn Hóa Cảnh" : "Tổng thuộc tính tăng"}">
      <div class="fs-row"><h3>${t === "help" ? "Hướng dẫn Hóa Cảnh" : "Tổng thuộc tính tăng"}</h3><button type="button" class="fs-px" data-fs="shut" aria-label="Đóng">✕</button></div><div>${a}</div></div>`;
  }
  function it(t) {
    w = t;
    clearTimeout(D);
    D = setTimeout(() => {
      w = null;
      u();
    }, 1800);
    u();
  }
  function O() {
    if (!j && i?.next) {
      d = "";
      L("light");
    }
  }
  x.addEventListener("click", (t) => {
    let a = t.target.closest("button");
    if (!a || !x.contains(a)) {
      if (t.target === f) {
        f.hidden = true;
      }
      return;
    }
    let n = a.dataset.fs;
    if (n === "help" || n === "totals") I(n);
    else if (n === "shut") f.hidden = true;
    else if (n === "light") O();
    else if (a.dataset.star != null) {
      let e = Number(a.dataset.star),
        { next } = M();
      if (
        !(getComputedStyle(C.querySelector(".fs-sn") || a).display !== "none")
      ) {
        it(e);
      }
      if (e === next) {
        O();
      }
    }
  });
  x.addEventListener("keydown", (t) => {
    if (t.key === "Escape" && !f.hidden) {
      f.hidden = true;
      t.stopPropagation();
    }
  });
  return {
    open() {
      x.hidden = false;
      d = "";
      f.hidden = true;
      u();
      L("state");
      clearInterval(F);
      F = setInterval(() => {
        if (!x.hidden && i?.next?.waitSec) {
          u();
        }
      }, 3e4);
    },
    isOpen: () => !x.hidden,
    el: x,
    onEvent(t) {
      let a = t?.state || t;
      if (!(!a || typeof a != "object")) {
        B(a);
        k = true;
        u();
      }
    },
  };
}
export { createFairStar };
