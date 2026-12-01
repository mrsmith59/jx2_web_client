import { DAILY_ACTIVITIES } from "/src/data/daily-activities.js";
import { JXDAILY_STYLE, gr, ng, J3, Sp } from "/src/ui/npc-dialog.js";
function createDailyActivities({
  frame,
  getState,
  text,
  escape: e,
  goTo,
  toast,
}) {
  let r = document.createElement("style");
  r.textContent = JXDAILY_STYLE;
  document.head.appendChild(r);
  let l = frame("jxdaily", "Hướng dẫn hằng ngày"),
    d = l.querySelector(".jxp-body"),
    s = 0,
    p = null,
    h = {};
  l.hidden = true;
  let g = (c) => gr(String(c || "").replace(/<enter\/?>/gi, "<enter>"));
  function u() {
    if (l.hidden) return;
    let c = getState()?.player?.level || 1,
      m = new Date(),
      w = DAILY_ACTIVITIES.rows
        .filter((x) => x.group.trim() === DAILY_ACTIVITIES.pages[s]?.trim())
        .map(ng)
        .map((x) => [x, J3(x, c, m)])
        .filter(([, x]) => x !== null)
        .map(([x, b]) => {
          let v = x.output
            ? x.output
                .split(/<enter\/?>/i)
                .map(
                  (y, k) =>
                    `<span>${e(y)} <i>${"★".repeat(Math.max(0, Math.min(5, x.stars?.[k] || 0)))}</i></span>`,
                )
                .join("")
            : "";
          return `<div class="dg-row ${b ? "off" : ""}">${x.icon ? `<img src="${x.icon}" alt="">` : "<span></span>"}
        <div><div class="dg-name">${e(x.name)}</div><div class="dg-meta">${x.open ? `<span>${e(x.open)}</span>` : ""}${x.times ? `<span>${e(x.times)}</span>` : ""}</div>
          ${v ? `<div class="dg-out">${v}</div>` : ""}${b ? `<div class="dg-why">${e(b)}</div>` : ""}</div>
        <div class="dg-btns"><button type="button" data-dg-go="${x.id}" ${x.waiter || h[x.join] ? "" : "disabled"} title="${e(h[x.join] ? x.name : x.waiter || "")}">Tham Gia</button>
          <button type="button" data-dg-show="${x.id}">Chi Tiết</button>${x.link ? `<button type="button" data-dg-link="${x.id}">Xem web</button>` : ""}</div>
        ${x.simple ? `<div class="dg-simple">${e(x.simple.trim())}</div>` : ""}
        ${p === x.id && x.detail ? `<div class="dg-detail">${g(x.detail)}</div>` : ""}</div>`;
        })
        .join("");
    d.innerHTML = `<div class="dg-tabs" role="tablist">${DAILY_ACTIVITIES.pages.map((x, b) => `<button type="button" role="tab" aria-selected="${b === s}" class="${b === s ? "on" : ""}" data-dg-page="${b}">${e(x.charAt(0).toUpperCase() + x.slice(1))}</button>`).join("")}</div>
      <div class="dg-list">${w || '<div class="dg-empty">Hôm nay không có mục nào.</div>'}</div>
      <label class="dg-auto"><input type="checkbox" data-dg-auto ${Sp.get() ? "checked" : ""}> Khi đăng nhập tự động hiện ra</label>`;
  }
  d.addEventListener("click", (c) => {
    let m = c.target.closest(
      "[data-dg-page],[data-dg-go],[data-dg-show],[data-dg-link],[data-dg-auto]",
    );
    if (!m) return;
    let dataset = m.dataset,
      w = (x) => ng(DAILY_ACTIVITIES.rows.find((b) => b.id === Number(x)));
    if (dataset.dgAuto !== void 0) {
      Sp.set(m.checked);
      return;
    }
    if (dataset.dgPage) {
      s = Number(dataset.dgPage);
      p = null;
      u();
      d.querySelector(".dg-list")?.scrollTo(0, 0);
      return;
    }
    if (dataset.dgShow) {
      p = p === Number(dataset.dgShow) ? null : Number(dataset.dgShow);
      u();
      return;
    }
    if (dataset.dgLink) {
      let x = w(dataset.dgLink);
      if (x?.link) {
        window.open(x.link, "_blank", "noopener");
      }
      return;
    }
    if (dataset.dgGo) {
      let x = w(dataset.dgGo);
      if (h[x?.join]) {
        l.hidden = true;
        h[x.join]();
      } else {
        if (x?.waiter && goTo(x.waiter)) {
          l.hidden = true;
        } else {
          if (x?.waiter) {
            toast?.(`${x.waiter} không ở bản đồ này`);
          }
        }
      }
    }
  });
  l.querySelector(".jxp-x").onclick = () => {
    l.hidden = true;
  };
  return {
    open(c = true) {
      if (c && !l.hidden) {
        l.hidden = true;
        return;
      }
      l.hidden = false;
      u();
    },
    autoShow() {
      if (Sp.get()) {
        l.hidden = false;
        u();
      }
    },
    onJoin(c, m) {
      h[c] = m;
      u();
    },
    isOpen: () => !l.hidden,
  };
}
var Z3 = [971, 972, 973];
var t5 = "Đặc sứ Đại Hội Tỷ Võ";
var n5 = 200;
var e5 = "Thần Võ Viện Tư Nghiệp (Toàn quốc)";
var i5 = "18:00–20:00";
var o5 = [
  [2, "Thiếu Lâm tục gia"],
  [3, "Thiếu Lâm thiền tăng"],
  [4, "Thiếu Lâm võ tăng"],
  [6, "Đường Môn"],
  [31, "Đường Môn Nhiệm Hiệp"],
  [8, "Nga My phật gia"],
  [9, "Nga My tục gia"],
  [11, "Cái Bang tịnh y"],
  [12, "Cái Bang ô y"],
  [14, "Võ Đang đạo gia"],
  [15, "Võ Đang tục gia"],
  [17, "Dương Môn thương kỵ"],
  [18, "Dương Môn cung kỵ"],
  [20, "Ngũ Độc tà hiệp"],
  [21, "Ngũ Độc Cổ sư"],
  [23, "Côn Lôn Thiên Sư"],
  [32, "Côn Lôn Kiếm Tôn"],
  [25, "Minh Giáo Thánh Chiến"],
  [26, "Minh Giáo Trận Binh"],
  [27, "Minh Giáo Huyết Nhân"],
  [29, "Thúy Yên Vũ Tiên"],
  [30, "Thúy Yên Linh Nữ"],
];
var a5 = (i) => o5.filter(([n]) => n <= 21 || i?.[n]?.length);
var ig = (i, n) => {
  for (let [t, e] of i?.player?.tasks || []) if (t === n) return Number(e) || 0;
  return 0;
};
export { ig, Z3, n5, t5, i5, a5, e5, createDailyActivities };
