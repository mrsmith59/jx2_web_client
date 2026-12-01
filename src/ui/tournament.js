import { ig, Z3, n5, t5, i5, a5, e5 } from "/src/ui/daily-activities.js";
function Ap(i) {
  let n = (t) => ig(i, t);
  return {
    weekMatch: n(667),
    weekWin: n(668),
    weekLose: n(669),
    match: n(670),
    win: n(671),
    lose: n(672),
    signed: n(665),
    point: n(666),
    zige: n(662),
  };
}
function Bp(i) {
  let n = i?.player;
  return n
    ? Z3.includes(n.map)
      ? "arena"
      : ig(i, 673) === 1
        ? "queued"
        : n.map === 7100
          ? "field"
          : ""
    : "";
}
var Lp =
  "Tham gia so tài sẽ đưa bạn đến Đặc sứ Đại Hội Tỷ Võ ở Biện Kinh để vào khu vực đơn đấu.";
var r5 = {
  arena: [
    "Đang thi đấu",
    "Chuẩn bị 20 giây, thi đấu 3 phút. Trận kết thúc là có kết quả ngay.",
  ],
  queued: [
    "Đang chờ ghép trận",
    "Tìm được đối thủ, hệ thống sẽ tự đưa bạn lên lôi đài.",
  ],
  field: [
    "Chưa tham gia so tài",
    "Bạn đang ở khu vực đơn đấu nhưng không ở trong hàng chờ.",
  ],
  open: ["Đang trong giờ thi đấu", Lp],
  shut: ["Ngoài giờ thi đấu", Lp],
  away: ["Chưa tham gia so tài", Lp],
};
var s5 =
  "Bạn đã rời khu vực đơn đấu: đến lượt ghép trận bạn sẽ bị loại khỏi hàng chờ.";
var l5 = "Ngoài giờ thi đấu: các lượt ghép trận mở lại lúc 18:00.";
var d5 = {
  arena: ["a", "Đang đấu"],
  queued: ["q", "Chờ ghép"],
  field: ["", "Chưa tham gia"],
};
var Xe = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxtv";
var c5 = `
#jxtv{left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));max-height:min(600px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxtv .jxp-body{display:flex;flex-direction:column;gap:10px;padding:10px 12px 12px;min-height:0;overflow:hidden}
#jxtv .tv-tabs{flex:none;display:flex;gap:2px;padding:3px}
#jxtv .tv-tabs button{flex:1 1 0;min-width:0;height:34px;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;touch-action:manipulation}
#jxtv .tv-scroll{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px}
#jxtv .tv-side,#jxtv .tv-nums{flex:none;min-width:0;display:flex;flex-direction:column;gap:10px}
#jxtv .tv-st{display:flex;gap:10px;align-items:flex-start;padding:10px 12px}
#jxtv .tv-st i{flex:none;width:10px;height:10px;margin-top:5px;border-radius:50%}
#jxtv .tv-st b,#jxtv .tv-st span,#jxtv .tv-pts small,#jxtv .tv-pts b{display:block}
#jxtv .tv-when,#jxtv .tv-note,#jxtv .tv-empty{margin:0}
#jxtv .tv-rec{display:grid;grid-template-columns:1.2fr 1fr 1fr;overflow:hidden}
#jxtv .tv-rec span{display:flex;align-items:center;height:34px;padding:0 12px;box-sizing:border-box}
#jxtv .tv-rec .h{height:30px}
#jxtv .tv-rec .v{justify-content:flex-end}
#jxtv .tv-pts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
#jxtv .tv-pts div{min-width:0;padding:8px 12px}
#jxtv .tv-foot{flex:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#jxtv .tv-foot .wide{grid-column:1/-1}
#jxtv .tv-sel{flex:none;width:100%;box-sizing:border-box}
#jxtv .tv-box{flex:none;overflow:hidden}
#jxtv .tv-rank{width:100%;border-collapse:collapse;table-layout:fixed}
#jxtv .tv-rank th,#jxtv .tv-rank td{height:32px;padding:0 6px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#jxtv .tv-rank th:first-child{width:44px}
#jxtv .tv-rank .n{width:60px;text-align:right}
#jxtv .tv-rank th.n:nth-child(3){width:76px}
#jxtv .tv-empty{padding:28px 0;text-align:center}
${Xe} .tv-tabs{border-radius:10px;background:#16171A}
${Xe} .tv-tabs button{border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;color:#B9BDC4!important;
  font:500 12px/1.2 var(--lg-font)!important;text-shadow:none!important;filter:none!important}
${Xe} .tv-tabs button[aria-selected="true"]{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
${Xe} :is(.tv-st,.tv-rec,.tv-pts div,.tv-box){border:1px solid rgba(255,255,255,.06);border-radius:12px;background:#18191C}
${Xe} .tv-st i{background:#8C9199}
${Xe} .tv-st b{color:#F2F3F5;font:600 14px/20px var(--lg-font)}
${Xe} .tv-st span{color:#B9BDC4;font:400 12px/17px var(--lg-font)}
${Xe} .tv-st.open i{background:#7FD68C}
${Xe} .tv-st.arena i{background:#FF9B91}
${Xe} .tv-st.queued{border-color:rgba(230,194,122,.45);background:rgba(230,194,122,.10)}
${Xe} .tv-st.queued i{background:#E6C27A}
${Xe} .tv-st.queued b{color:#F2D9A6}
${Xe} :is(.tv-when,.tv-note){color:#8C9199;font:400 12px/16px var(--lg-font)}
${Xe} .tv-rec span{border-top:1px solid rgba(255,255,255,.06);color:#B9BDC4;font:400 13px var(--lg-font)}
${Xe} .tv-rec .v{color:#F2F3F5;font-weight:600;font-variant-numeric:tabular-nums}
${Xe} .tv-rec .h{border-top:0;color:#8C9199;font:700 11px var(--lg-font);letter-spacing:.05em;text-transform:uppercase}
${Xe} .tv-pts small{color:#8C9199;font:400 11px/15px var(--lg-font)}
${Xe} .tv-pts b{color:#E6C27A;font:600 18px/24px var(--lg-font);font-variant-numeric:tabular-nums}
${Xe} .tv-foot button{height:36px!important;min-height:0!important;padding:0 10px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:10px!important;
  background:#34373C!important;color:#F2F3F5!important;font:500 13px var(--lg-font)!important;box-shadow:none!important;text-shadow:none!important;filter:none!important;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;touch-action:manipulation}
${Xe} .tv-foot button:hover:not(:disabled){background:#3C3F45!important}
${Xe} .tv-foot button.go{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important;font-weight:600!important}
${Xe} .tv-foot button.go:hover:not(:disabled){background:rgba(230,194,122,.22)!important}
${Xe} .tv-sel{height:40px!important;padding:0 12px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:10px!important;background:#18191C!important;
  color:#F2F3F5!important;font:500 13px var(--lg-font)!important;box-shadow:none!important}
${Xe} .tv-rank{color:#D5D8DD;font:400 12.5px var(--lg-font);font-variant-numeric:tabular-nums}
${Xe} .tv-rank th{color:#8C9199;font:600 11px/13px var(--lg-font);white-space:normal}
${Xe} .tv-rank td{border-top:1px solid rgba(255,255,255,.06)}
${Xe} .tv-rank tr.me td{background:rgba(230,194,122,.10);color:#F2D9A6;font-weight:600}
${Xe} .tv-empty{color:#B9BDC4;font:400 13px/1.5 var(--lg-font)}
${Xe} .tv-scroll{scrollbar-width:thin;scrollbar-color:#43464C transparent}
@media (pointer:coarse){#jxtv .tv-tabs button{height:40px}${Xe} .tv-foot button,${Xe} .tv-sel{height:44px!important}}
@media (max-width:520px){#jxtv .tv-tabs button{white-space:normal;line-height:1.15}
  #jxtv .tv-rank .n{width:52px}#jxtv .tv-rank th.n:nth-child(3){width:66px}}
@media (max-height:500px) and (min-width:600px){
  #jxtv{width:min(680px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)))}
  #jxtv .jxp-body{gap:8px;padding:8px 12px 10px}
  #jxtv .jxp-body.tv-info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:"tabs tabs" "side nums" "foot nums";column-gap:10px}
  #jxtv .tv-info .tv-tabs{grid-area:tabs}
  #jxtv .tv-info .tv-scroll{display:contents}
  #jxtv .tv-info .tv-side{grid-area:side;overflow:auto;gap:8px}
  #jxtv .tv-info .tv-nums{grid-area:nums;overflow:auto;gap:8px}
  #jxtv .tv-info .tv-foot{grid-area:foot}
  #jxtv .tv-tabs button{height:36px}
  #jxtv .tv-rec span{height:30px}
  #jxtv .tv-rec .h{height:26px}
}
#tv-chip{all:unset;position:fixed;z-index:29;box-sizing:border-box;display:flex;align-items:center;gap:7px;height:28px;padding:0 12px 0 10px;
  right:calc(50% - 20px * var(--hud-ui,1));bottom:calc(136px * var(--hud-ui,1));border:1px solid rgba(255,255,255,.10);border-radius:10px;background:rgb(22 23 26 / .92);
  color:#B9BDC4;font:500 12px/1 var(--lg-font,system-ui,sans-serif);white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#tv-chip[hidden]{display:none}
#tv-chip i{width:8px;height:8px;border-radius:50%;background:#8C9199}
#tv-chip b{color:#F2F3F5;font-weight:600;font-size:13px}
#tv-chip.q{border-color:rgba(230,194,122,.55)}
#tv-chip.q i{background:#E6C27A;animation:tv-wait 1.6s ease-in-out infinite}
#tv-chip.q b{color:#F2D9A6}
#tv-chip.a{border-color:rgba(255,155,145,.5)}
#tv-chip.a i{background:#FF9B91}
#tv-chip:focus-visible{outline:2px solid #E6C27A;outline-offset:1px}
@keyframes tv-wait{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){#tv-chip.q i{animation:none}}
html:not([data-layout="desktop"]) #tv-chip{height:40px;border-radius:12px;bottom:auto;right:calc(8px + var(--sr,0px));top:calc(44% + 54px)}
html[data-layout="phone-landscape"] #tv-chip{right:calc(var(--sr,0px) + 266 * var(--ref-x,calc(100vw / 1280)));top:calc(var(--st,0px) + 70 * var(--ref-y,calc(100dvh / 589)))}
`;
function createTournamentPanel({
  frame,
  send,
  ask = send,
  getState,
  text,
  escape: a,
  toast,
  goTo,
}) {
  let d = document.createElement("style");
  d.id = "ty-vo-style";
  d.textContent = c5;
  document.head.appendChild(d);
  let s = frame("jxtv", "Đại hội tỷ võ"),
    p = s.querySelector(".jxp-body"),
    h = document.createElement("button");
  h.id = "tv-chip";
  h.type = "button";
  h.hidden = true;
  h.innerHTML = "<i></i><span>Tỷ võ</span><b></b>";
  for (let V of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "touchend",
    "dblclick",
    "wheel",
  ])
    h.addEventListener(V, (ft) => ft.stopPropagation());
  document.body.appendChild(h);
  let g = "info",
    u = null,
    c = null,
    m = 0,
    f = 0,
    w = 0,
    x = false,
    b = "",
    v = "",
    y = "";
  s.querySelector(".jxp-x").onclick = () => {
    s.hidden = true;
  };
  let k = (V) => Math.trunc(V).toLocaleString("vi-VN"),
    C = (V) =>
      Ap(V).zige > 0 || Object.values(c?.zige || {}).some((ft) => ft.length),
    T = (V) => {
      if (V && "open" in V) {
        u = {
          open: !!V.open,
          queue: Number(V.queue) || 0,
          minLevel: Number(V.minLevel) || 60,
        };
      }
    };
  function $() {
    Promise.resolve(
      ask("gest", {
        op: 10,
      }),
    ).then(
      (V) => {
        T(V);
        N();
      },
      () => {},
    );
  }
  function M() {
    if (!(Date.now() - f < 6e4)) {
      f = Date.now();
      fetch("/api/ladder", {
        cache: "no-store",
      })
        .then((V) => V.json())
        .then((V) => {
          c = V.biwu || {};
          m = V.at || 0;
          N();
        })
        .catch(() => {
          f = 0;
          toast?.("Không tải được bảng xếp hạng");
        });
    }
  }
  function E() {
    let V = 20,
      ft = () => {
        if (getState()?.player?.map === n5) {
          goTo?.(t5);
        } else {
          if (--V > 0) {
            setTimeout(ft, 400);
          }
        }
      };
    setTimeout(ft, 400);
  }
  function S(V) {
    if (!x) {
      x = true;
      N();
      Promise.resolve(
        send("gest", {
          op: V,
        }),
      )
        .then(
          (ft) => {
            if (ft) {
              T(ft);
              s.hidden = true;
              if (V === 3 && ft.moved) {
                E();
              }
            }
          },
          () => {},
        )
        .finally(() => {
          x = false;
          N();
        });
    }
  }
  function P(V, ft) {
    let player = V.player,
      X = Ap(V),
      lt = u?.minLevel || 60,
      jt = !ft && ((player.level || 0) < lt || !player.route),
      _t = ft || (u ? (u.open ? "open" : "shut") : "away"),
      [st, ot] = r5[_t],
      xt = x || ft === "arena" ? "disabled" : "",
      I =
        ft === "arena"
          ? '<button type="button" class="wide" disabled>Đang thi đấu</button>'
          : ft === "queued"
            ? `<button type="button" class="${player.map === 7100 ? "" : "wide"}" data-tv-op="4" ${xt}>Ngừng so tài</button>`
            : `<button type="button" class="go${ft ? "" : " wide"}" data-tv-op="3" title="Báo danh tham gia so tài" ${x || jt ? "disabled" : ""}>Tham gia so tài</button>`,
      A = (B, j, F) =>
        `<span>${B}</span><span class="v">${k(j)}</span><span class="v">${k(F)}</span>`;
    return `<div class="tv-scroll"><div class="tv-side"><div class="tv-st ${_t}"><i></i><div><b>${st}</b><span>${jt ? `Cần cấp ${lt} và đã gia nhập môn phái.` : ft === "queued" && player.map !== 7100 ? s5 : ft === "queued" && u && !u.open ? l5 : ot}</span></div></div>
        <p class="tv-when">Giờ thi đấu ${i5} mỗi ngày${u ? ` · Hàng chờ ${k(u.queue)} người` : ""}</p></div>
      <div class="tv-nums"><div class="tv-rec"><span class="h"></span><span class="h v">Tuần này</span><span class="h v">Tích lũy</span>
          ${A("So tài", X.weekMatch, X.match)}${A("Thắng", X.weekWin, X.win)}${A("Bại", X.weekLose, X.lose)}</div>
        <div class="tv-pts"><div><small>Điểm đăng ký tuần này</small><b>${k(X.signed)}</b></div><div><small>Điểm tích lũy</small><b>${k(X.point)}</b></div>
          ${X.zige > 0 ? `<div><small>Điểm tư cách hiện tại</small><b>${k(X.zige)}</b></div>` : ""}</div></div></div>
      <div class="tv-foot">${I}${ft !== "arena" && player.map === 7100 ? `<button type="button" data-tv-leave ${xt}>Rời khu vực</button>` : ""}
        <button type="button" data-tv-op="2" title="Nhận phần thưởng tuần này" ${xt}>Nhận phần thưởng</button><button type="button" data-tv-op="7" ${xt}>Thuyết minh so tài</button></div>`;
  }
  function q(V, ft) {
    let Q = c?.[ft] || {},
      X = a5(Q),
      lt = text(V.player.name || "").trim();
    if (!X.some((xt) => xt[0] === w)) {
      w = X.some((xt) => xt[0] === V.player.route) ? V.player.route : X[0][0];
    }
    let jt = Q[w] || [],
      _t =
        ft === "zige"
          ? ["Điểm", "Tổng thắng", "Tổng thua"]
          : ["Điểm tích lũy", "Thắng (tuần)", "Thua (tuần)"],
      st = c
        ? jt.length
          ? `<div class="tv-box"><table class="tv-rank"><thead><tr><th>Hạng</th><th>Tên</th>${_t.map((xt) => `<th class="n">${xt}</th>`).join("")}</tr></thead><tbody>` +
            jt
              .map(
                (xt, I) =>
                  `<tr class="${xt[0] === lt ? "me" : ""}"><td>${I + 1}</td><td>${a(xt[0])}</td><td class="n">${k(xt[1])}</td><td class="n">${k(xt[2])}</td><td class="n">${k(xt[3])}</td></tr>`,
              )
              .join("") +
            "</tbody></table></div>"
          : '<p class="tv-empty">Bảng này chưa có ai.</p>'
        : '<p class="tv-empty">Đang tải…</p>',
      ot = m
        ? new Date(m).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "";
    return `<select class="tv-sel" data-tv-route aria-label="Lưu phái">${X.map(([xt, I]) => `<option value="${xt}" ${xt === w ? "selected" : ""}>${I}</option>`).join("")}</select>
      <div class="tv-scroll">${st}<p class="tv-note">${ft === "zige" ? "" : "Đủ 10 trận trong tuần thì điểm tích lũy được tự đăng ký để xếp hạng. "}${ot ? `Cập nhật lúc ${ot}, 10 phút một lần.` : ""}</p></div>`;
  }
  function N() {
    let V = getState();
    if (s.hidden || !V?.player) return;
    let ft = Bp(V),
      Q = C(V),
      player = V.player;
    if (g === "zige" && !Q) {
      g = "info";
    }
    let lt = JSON.stringify(
      g === "info"
        ? [
            g,
            Q,
            ft,
            x,
            u,
            Ap(V),
            player.level,
            player.route,
            player.map === 7100,
          ]
        : [g, Q, w, f, m, !!c, player.name, player.route],
    );
    if (lt === b) return;
    b = lt;
    let jt = [
      ["info", "Thông tin chi tiết"],
      ["jiaoyi", "Xếp hạng tích lũy"],
      ...(Q ? [["zige", "Xếp hạng tư cách"]] : []),
    ];
    p.className = `jxp-body tv-${g === "info" ? "info" : "ranks"}`;
    p.innerHTML =
      `<div class="tv-tabs" role="tablist">${jt.map(([_t, st]) => `<button type="button" role="tab" data-tv-tab="${_t}" aria-selected="${_t === g}">${st}</button>`).join("")}</div>` +
      (g === "info" ? P(V, ft) : q(V, g));
  }
  p.addEventListener("click", (V) => {
    let ft = V.target.closest("[data-tv-tab],[data-tv-op],[data-tv-leave]");
    if (!(!ft || ft.disabled)) {
      if (ft.dataset.tvTab) {
        g = ft.dataset.tvTab;
        N();
        if (g !== "info") {
          M();
        }
        return;
      }
      if (ft.dataset.tvOp) {
        S(Number(ft.dataset.tvOp));
        return;
      }
      s.hidden = true;
      goTo?.(e5);
    }
  });
  p.addEventListener("change", (V) => {
    if (V.target.matches("[data-tv-route]")) {
      w = Number(V.target.value);
      N();
    }
  });
  h.addEventListener("click", (V) => {
    V.stopPropagation();
    D.open(false);
  });
  let D = {
    open(V = true) {
      if (V && !s.hidden) {
        s.hidden = true;
        return;
      }
      s.hidden = false;
      b = "";
      x = false;
      y = Bp(getState());
      N();
      $();
      if (g !== "info") {
        M();
      }
    },
    isOpen: () => !s.hidden,
    sync(V) {
      let ft = Bp(V);
      if (ft !== v) {
        v = ft;
        let [Q, X] = d5[ft] || [];
        h.hidden = !X;
        h.className = Q || "";
        if (X) {
          h.lastChild.textContent = X;
          h.setAttribute("aria-label", `Đại hội tỷ võ: ${X}`);
        }
      }
      if (!s.hidden) {
        if (ft !== y) {
          y = ft;
          $();
        }
        N();
      }
    },
    el: s,
  };
  return D;
}
var p5 = 28;
var NAV_CHIP_STYLE = `
#nav-chip{position:fixed;z-index:40;left:50%;top:calc(8px + env(safe-area-inset-top,0px));transform:translateX(-50%);display:flex;gap:8px;align-items:center;
  max-width:calc(100vw - 16px);padding:4px 6px 4px 12px;border-radius:16px;background:rgba(18,20,22,.88);border:1px solid rgba(255,255,255,.18);color:#f0f2f4;font:13px/1.3 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4)}
#nav-chip[hidden]{display:none}
#nav-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#nav-chip button{flex:none;min-height:26px;padding:0 10px;border:1px solid rgba(255,255,255,.25);border-radius:13px;background:rgba(255,255,255,.1);color:#fff;font:600 12px system-ui;touch-action:manipulation}
@media (pointer:coarse){#nav-chip button{min-height:32px}}
`;
export { NAV_CHIP_STYLE, p5, createTournamentPanel };
