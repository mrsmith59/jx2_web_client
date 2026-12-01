import { vr, Pi, Fo } from "/src/ui/item-panels.js";
import { TELEPORT_DESTINATIONS } from "/src/game/teleport-destinations.js";
import { formatMoneyText } from "/src/ui/item-helpers.js";
import { l6 } from "/src/ui/system-settings.js";
function createTesterCharacterPanel({ send, escape: n, getState }) {
  if (!document.getElementById("gmp-style")) {
    let N = document.createElement("style");
    N.id = "gmp-style";
    N.textContent = l6;
    document.head.appendChild(N);
  }
  let factions = [],
    categories = {},
    items = [],
    total = 0,
    l = 0,
    d = "",
    s = "",
    p = null,
    h = false,
    g = "",
    u = 0,
    c,
    m = null,
    f = null;
  vr.then(() => {
    E();
    S();
  });
  let w = (N) => {
      let D = N && Pi[`${N.g},${N.d},${N.p}`];
      return D
        ? `<img class="gmp-ico" src="${Fo(D)}" alt="" loading="lazy">`
        : '<span class="gmp-ico"></span>';
    },
    x = document.createElement("div");
  x.className = "gmp-sec";
  x.innerHTML =
    '<p class="gmp-muted" data-cur></p><div class="gmp-row"><select data-f aria-label="Môn phái"></select><select data-r aria-label="Nhánh"></select><button type="button" class="gmp-go" data-join>Gia nhập</button></div><div class="gmp-row"><button type="button" class="gmp-go" data-maxskills>Học toàn bộ võ công (cấp tối đa)</button></div>';
  let b = x.querySelector("[data-f]"),
    v = x.querySelector("[data-r]");
  function y() {
    let N = getState()?.player;
    if (!N) return;
    let D = factions[N.faction],
      V = D?.routes.find((Q) => Q.id === N.route);
    x.querySelector("[data-cur]").textContent = factions.length
      ? `Hiện tại: ${N.faction ? `${D?.name || "Môn phái " + N.faction}${V ? " · " + V.name : " · chưa chọn nhánh"}` : "chưa gia nhập môn phái"}`
      : g
        ? `Không tải được danh sách: ${g}`
        : "Đang tải danh sách môn phái…";
    if (m === null) {
      m = N.faction || 1;
      f = N.faction ? N.route : 0;
    }
    b.innerHTML = factions
      .map(
        (Q) =>
          `<option value="${Q.id}" ${Q.id === m ? "selected" : ""}>${n(Q.id ? Q.name : "Rời môn phái")}</option>`,
      )
      .join("");
    let ft = factions[m]?.routes || [];
    v.innerHTML =
      '<option value="0">Chưa chọn nhánh</option>' +
      ft
        .map(
          (Q) =>
            `<option value="${Q.id}" ${Q.id === f ? "selected" : ""}>${n(Q.name)}</option>`,
        )
        .join("");
    v.disabled = !m;
  }
  b.onchange = () => {
    m = Number(b.value);
    f = 0;
    y();
  };
  v.onchange = () => {
    f = Number(v.value);
  };
  x.querySelector("[data-join]").onclick = () =>
    send("gm", {
      action: "faction",
      args: m ? [m, f || 0] : [0],
    });
  x.querySelector("[data-maxskills]").onclick = () =>
    send("gm", {
      action: "skills",
      args: [],
    });
  let k = document.createElement("div");
  k.className = "gmp-sec";
  k.innerHTML =
    '<div class="gmp-row"><input class="gmp-search" type="search" data-q placeholder="Tìm tên (không dấu cũng được) hoặc mã g,d,p" aria-label="Tìm vật phẩm" enterkeyhint="search"></div><div class="gmp-cats" role="group" aria-label="Loại vật phẩm" data-cats></div><div class="gmp-pick lg-well" data-pick hidden></div><div class="gmp-list" role="listbox" aria-label="Kết quả" data-list></div><div class="gmp-pager" data-pager></div>';
  let C = k.querySelector("[data-q]"),
    T = k.querySelector("[data-list]"),
    $ = k.querySelector("[data-pick]");
  C.addEventListener("input", () => {
    clearTimeout(c);
    c = setTimeout(() => {
      d = C.value;
      l = 0;
      P();
    }, 250);
  });
  k.querySelector("[data-cats]").onclick = (N) => {
    let D = N.target.closest("[data-cat]");
    if (D) {
      s = D.dataset.cat;
      l = 0;
      P();
    }
  };
  T.onclick = (N) => {
    let D = N.target.closest("[data-i]");
    if (!D) return;
    let V = items[Number(D.dataset.i)];
    p = V && {
      ...V,
      n: 1,
      lv: 1,
    };
    E();
    S();
  };
  k.querySelector("[data-pager]").onclick = (N) => {
    let D = N.target.closest("[data-page]");
    if (!(!D || D.disabled)) {
      l = Math.max(0, l + Number(D.dataset.page) * 60);
      P();
      T.scrollTop = 0;
    }
  };
  $.onclick = (N) => {
    if (!N.target.closest("[data-add]") || !p) return;
    let D = Math.max(
        1,
        Math.min(99, Number($.querySelector("[data-n]").value) || 1),
      ),
      V = Math.max(
        1,
        Math.min(15, Number($.querySelector("[data-lv]").value) || 1),
      );
    p.n = D;
    p.lv = V;
    send("gm", {
      action: "item",
      args: [p.g, p.d, p.p, D, V],
    });
  };
  function M() {
    k.querySelector("[data-cats]").innerHTML = [
      ["", "Tất cả"],
      ...Object.entries(categories),
    ]
      .map(
        ([N, D]) =>
          `<button type="button" data-cat="${N}" aria-pressed="${N === s}">${n(D)}</button>`,
      )
      .join("");
  }
  function E() {
    T.innerHTML =
      items
        .map(
          (N, D) =>
            `<button type="button" class="gmp-item" role="option" data-i="${D}" aria-pressed="${p && N.g === p.g && N.d === p.d && N.p === p.p}">${w(N)}<span>${n(N.name)}<small>${N.g},${N.d},${N.p}${N.level ? " · cấp " + N.level : ""}</small></span></button>`,
        )
        .join("") ||
      `<p class="gmp-muted">${h ? "Đang tìm…" : g ? "Lỗi: " + n(g) : "Không có vật phẩm phù hợp."}</p>`;
    k.querySelector("[data-pager]").innerHTML = total
      ? `<button type="button" data-page="-1" ${l ? "" : "disabled"}>‹ Trước</button><span>${l + 1}–${Math.min(total, l + items.length)} / ${total}</span><button type="button" data-page="1" ${l + 60 < total ? "" : "disabled"}>Sau ›</button>`
      : "";
  }
  function S() {
    $.hidden = !p;
    if (p) {
      $.innerHTML = `${w(p)}<b>${n(p.name)}<small class="gmp-muted"> · ${p.g},${p.d},${p.p}</small></b><label>Số lượng<input data-n type="number" min="1" max="99" value="${p.n}" inputmode="numeric"></label><label>Cấp đồ<input data-lv type="number" min="1" max="15" value="${p.lv}" inputmode="numeric"></label><button type="button" class="gmp-go" data-add>Thêm vào hành trang</button>`;
    }
  }
  async function P() {
    let N = ++u;
    h = true;
    M();
    E();
    try {
      let response = await fetch(
          `${getState()?.tester && !getState()?.gm ? "/api/tester/catalog" : "/api/gm/catalog"}?${new URLSearchParams(
            {
              q: d,
              cat: s,
              offset: l,
            },
          )}`,
          {
            credentials: "same-origin",
          },
        ),
        V = await response.json();
      if (N !== u) return;
      if (!response.ok) throw new Error(V.error || response.status);
      ({ factions, categories, items, total } = V);
      g = "";
    } catch (error) {
      if (N === u) {
        g = String(error.message || error);
        items = [];
        total = 0;
      }
    } finally {
      if (N === u) {
        h = false;
        M();
        E();
        y();
      }
    }
  }
  let q = false;
  return {
    mount() {
      document.getElementById("gm-faction")?.replaceChildren(x);
      document.getElementById("gm-picker")?.replaceChildren(k);
      if (q) {
        y();
      } else {
        q = true;
        P();
      }
    },
  };
}
var d6 = [
  ["giao-dien", "Giao diện / thao tác"],
  ["chien-dau", "Chiến đấu / kỹ năng"],
  ["vat-pham", "Trang bị / vật phẩm"],
  ["nhiem-vu", "Nhiệm vụ / NPC"],
  ["auto", "Auto / Add-on"],
  ["ban-do", "Map / tải dữ liệu"],
  ["giao-dich", "Giao dịch / bày bán"],
  ["khac", "Khác"],
];
var Bf = () =>
  crypto.randomUUID
    ? crypto.randomUUID()
    : [...crypto.getRandomValues(new Uint8Array(16))]
        .map((i) => i.toString(16).padStart(2, "0"))
        .join("");
var c6 = {
  REPORT_TOO_SOON: "Vui lòng chờ 30 giây trước khi gửi báo cáo mới.",
  RATE_LIMIT: "Bạn thao tác hơi nhanh. Vui lòng thử lại sau ít giây.",
  SESSION_REQUIRED: "Phiên đăng nhập đã hết. Hãy đăng nhập lại để gửi báo cáo.",
  CSRF_DENIED: "Phiên đăng nhập đã thay đổi. Hãy tải lại game.",
  INVALID_REPORT: "Kiểm tra lại tiêu đề và nội dung báo lỗi.",
  IMAGE_TOO_LARGE: "Ảnh cần nhỏ hơn 1 MB sau khi xử lý.",
  INVALID_IMAGE: "Chọn ảnh PNG, JPG hoặc WebP hợp lệ.",
  REPORT_SAVE_FAILED:
    "Máy chủ chưa lưu được báo cáo. Nội dung vẫn được giữ để bạn gửi lại.",
};
async function p6(i) {
  if (
    !["image/png", "image/jpeg", "image/webp"].includes(i.type) ||
    i.size > 10485760
  )
    throw Error("Chọn ảnh PNG, JPG hoặc WebP, tối đa 10 MB.");
  let n = URL.createObjectURL(i),
    image = new Image();
  try {
    image.src = n;
    await image.decode();
    let e = Math.min(
        1,
        1280 / Math.max(image.naturalWidth, image.naturalHeight),
      ),
      o = document.createElement("canvas");
    o.width = Math.max(1, Math.round(image.naturalWidth * e));
    o.height = Math.max(1, Math.round(image.naturalHeight * e));
    let a = o.getContext("2d");
    a.fillStyle = "#fff";
    a.fillRect(0, 0, o.width, o.height);
    a.drawImage(image, 0, 0, o.width, o.height);
    for (let r of [0.8, 0.65, 0.5]) {
      let l = o.toDataURL("image/jpeg", r),
        d = l.split(",")[1];
      if (d.length <= 139e4)
        return {
          mime: "image/jpeg",
          data: d,
        };
    }
    throw Error("Ảnh quá lớn. Hãy chọn ảnh nhỏ hơn.");
  } finally {
    URL.revokeObjectURL(n);
  }
}
function Lf({ host, getState, send }) {
  let e = document.createElement("style");
  e.textContent =
    "#jxgm#jxgm .beta-report{display:grid;gap:10px;color:#eceef1;font:13px/1.45 system-ui,sans-serif}#jxgm#jxgm .beta-report label{display:grid;gap:4px}#jxgm#jxgm .beta-report :is(input:not([type=file]),textarea,select){width:100%;min-width:0;box-sizing:border-box;padding:8px;border:1px solid #666970;border-radius:6px;background:#1b1d20;color:#f0f1f4;font:inherit}#jxgm#jxgm .beta-report textarea{min-height:84px;resize:vertical}#jxgm#jxgm .beta-report p{margin:0}#jxgm#jxgm .beta-report .br-meta{padding:8px;border-radius:7px;background:#191b1e;color:#bfc4cc}#jxgm#jxgm .beta-report button{min-height:40px;border:1px solid #c3a366;border-radius:7px;background:#4f4430;color:#f3dba6;padding:8px 14px;font:600 14px system-ui;cursor:pointer}#jxgm#jxgm .beta-report [role=status]{white-space:pre-wrap;color:#e4cc92}#jxgm#jxgm .beta-report .br-file{font-size:12px;color:#b9bec6}#jxgm#jxgm .beta-report input[type=file]{max-width:100%;font:inherit}#jxgm#jxgm .beta-report .br-actions{position:static;padding:6px 0 2px;background:transparent}";
  document.head.append(e);
  host.innerHTML = `<form class="beta-report"><p><b>Báo lỗi · Test Closed Beta 2</b></p><p>Ghi rõ lỗi và cách xảy ra để nhóm phát triển kiểm tra.</p><p class="br-meta"></p><label>Nhóm lỗi<select name="category">${d6.map(([p, h]) => `<option value="${p}">${h}</option>`).join("")}</select></label><label>Tiêu đề<input name="title" required minlength="5" maxlength="160" placeholder="Ví dụ: Mở Bày bán che mất Hành trang"></label><label>Mô tả lỗi<textarea name="description" required minlength="10" maxlength="4000" placeholder="Bạn gặp lỗi gì, xuất hiện ở màn hình nào?"></textarea></label><label>Các bước tái hiện<textarea name="steps" maxlength="4000" placeholder="1. Mở Hành trang…&#10;2. Chọn Bày bán…"></textarea></label><label>Kết quả mong muốn<textarea name="expected" maxlength="2000" placeholder="Bạn mong tính năng hoạt động thế nào?"></textarea></label><label>Ảnh minh họa (không bắt buộc)<input name="screenshot" type="file" accept="image/png,image/jpeg,image/webp"><span class="br-file">Ảnh được thu nhỏ trước khi gửi. Chỉ gửi ảnh bạn đã chọn.</span></label><p role="status" aria-live="polite"></p><div class="br-actions"><button type="submit">Gửi báo lỗi</button></div></form>`;
  let o = host.querySelector("form"),
    a = o.querySelector("[role=status]"),
    r = o.querySelector("[type=submit]"),
    l = false,
    d = Bf(),
    s = () => {
      let p = getState()?.player;
      o.querySelector(".br-meta").textContent = p
        ? `Nhân vật: ${p.name} · Map ${p.map} · Tọa độ ${p.x}, ${p.y} · ${innerWidth}×${innerHeight}`
        : "Thông tin nhân vật sẽ được ghi nhận khi gửi.";
    };
  s();
  o.addEventListener("submit", async (p) => {
    p.preventDefault();
    if (l || !o.reportValidity()) return;
    let h = (g) => o.elements.namedItem(g).value.trim();
    if (h("title").length < 5 || h("description").length < 10) {
      a.textContent =
        "Vui lòng ghi tiêu đề ít nhất 5 ký tự và mô tả ít nhất 10 ký tự.";
      return;
    }
    l = true;
    r.disabled = true;
    r.textContent = "Đang gửi…";
    a.textContent = "";
    s();
    try {
      let g = o.elements.namedItem("screenshot").files[0],
        u = g ? await p6(g) : null,
        c = await send({
          requestId: d,
          category: h("category"),
          title: h("title"),
          description: h("description"),
          steps: h("steps"),
          expected: h("expected"),
          device:
            `${navigator.userAgent} · viewport ${innerWidth}x${innerHeight}`.slice(
              0,
              600,
            ),
          image: u,
        });
      if (!c?.ok || !c?.id)
        throw Error("Máy chủ chưa xác nhận đã lưu báo cáo. Hãy thử lại.");
      o.reset();
      d = Bf();
      a.textContent = `Đã gửi báo lỗi. Mã báo cáo: ${c.id}
Cảm ơn bạn đã tham gia Closed Beta 2!`;
    } catch (error) {
      let u = String(error?.message || error);
      a.textContent = c6[u] || u || "Chưa gửi được báo cáo. Vui lòng thử lại.";
    } finally {
      l = false;
      r.disabled = false;
      r.textContent = "Gửi báo lỗi";
      a.scrollIntoView({
        block: "nearest",
      });
    }
  });
  return {
    sync: s,
  };
}
var Nf = "jx2.gm.tab";
var jf = "jx2.gm.tele";
var JXGM_STYLE = `
#jxgm{left:50%;top:50%;transform:translate(-50%,-50%);width:min(780px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));
  height:min(560px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxgm .jxp-head{height:38px}
#jxgm .jxp-tabs{width:112px;gap:4px;overflow-y:auto}
#jxgm .jxp-tabs button{min-height:32px;padding:0 10px;text-align:left;font-size:13px}
#jxgm .gmw-status{margin:0;padding:5px 10px;font-size:12px;line-height:1.35;flex:none}
#jxgm .gmw-status b{font-weight:700}
#jxgm .jxp-panel{padding:8px 10px;display:flex;flex-direction:column;gap:6px}
#jxgm .gmw-pane[hidden]{display:none}
#jxgm [data-faction-reward][hidden]{display:none}
#jxgm .gmw-pane{display:flex;flex-direction:column;gap:6px;min-width:0}
#jxgm .gmw-full{display:contents}
#jxgm .gmw-test-pack-only :is(.gmw-full,[data-tab][hidden]){display:none}
#jxgm .gmw-h{margin:4px 0 0;font-size:11px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;opacity:.7}
#jxgm .gmw-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
#jxgm .gmw-k{flex:none;width:92px;font-size:12px;opacity:.85}
#jxgm .gmw-row input{width:96px}
#jxgm .gmw-row input.w-s{width:64px}
#jxgm .gmw-row select{flex:1 1 180px;min-width:0;max-width:340px}
#jxgm .gmw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px}
#jxgm .gmw-grid button{justify-content:flex-start;text-align:left;white-space:normal;line-height:1.2;padding-top:4px;padding-bottom:4px}
#jxgm .gmw-note{margin:0;font-size:11px;opacity:.65}
#jxgm .gmw-seg{display:flex;flex-wrap:wrap;border-radius:16px;align-self:flex-start;max-width:100%}
#jxgm .gmw-seg>button{min-height:26px;padding:0 10px;font-size:12px}
#jxgm .gmw-tele{display:flex;flex-direction:column;gap:6px}
#jxgm .gmw-tele[hidden]{display:none}
#jxgm .gmw-sep{width:1px;align-self:stretch;margin:2px 2px;background:currentColor;opacity:.15}
@media (max-width:760px) and (orientation:portrait){
  #jxgm{left:calc(6px + var(--sa-l,0px));right:calc(6px + var(--sa-r,0px));top:calc(6px + var(--sa-t,0px));transform:none;width:auto;
    height:auto;max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxgm .jxp-body{flex-direction:column}
  #jxgm .jxp-tabs{width:auto;flex-direction:row;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;flex:none}
  #jxgm .jxp-tabs button{flex:none;text-align:center}
  #jxgm .gmw-k{width:100%}
}
@media (orientation:landscape) and (max-height:560px){
  #jxgm{height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxgm .jxp-tabs{width:96px}
}
`;
function createTesterTools({
  frame,
  send,
  getState,
  escape: e,
  readable,
  mapOptions,
  mapName,
  picker,
  api,
  toast,
  refreshWardrobe,
  report,
}) {
  if (!document.getElementById("gmw-style")) {
    let L = document.createElement("style");
    L.id = "gmw-style";
    L.textContent = JXGM_STYLE;
    document.head.appendChild(L);
  }
  let g = frame("jxgm", "GM"),
    u = g.querySelector(".jxp-body");
  u.classList.add("lg-sm");
  g.querySelector(".jxp-x").onclick = () => {
    g.hidden = true;
  };
  let c = (L, K, kt, Bt = "") =>
      `<button type="button" data-gm="${L}"${kt ? ` data-args='${JSON.stringify(kt)}'` : ""} ${Bt}>${K}</button>`,
    m = (L, K, kt = "") =>
      `<button type="button" data-card="${L}"${kt ? ` title="${kt}"` : ""}>${K}</button>`,
    f = () => c("testgear", "Nhận trang bị Sư môn 3 theo hệ phái", ["sect3"]),
    w = () =>
      c(
        "book45",
        "Nhận mật tịch cấp 45 theo hệ phái",
        null,
        'title="Uy lực phụ lục 20/20/20/20"',
      ),
    x = () => m("gf_yq", "Nhận yếu quyết theo hệ phái"),
    b = (L, K, kt = "") =>
      `<input type="number" inputmode="numeric" data-in="${L}" value="${K}" ${kt}>`,
    v = (L, K) =>
      `<div class="gmw-row"><span class="gmw-k">${L}</span>${K}</div>`,
    y = '<span class="gmw-sep"></span>',
    k = (L, K) =>
      `<button type="button" class="go" data-gm="${L}" data-read>${K}</button>`,
    C = (L) =>
      L.map(([K, kt, Bt, Nt]) =>
        c("teleport", e(K), [kt, Bt, Nt], `title="${kt} · ${Bt}, ${Nt}"`),
      ).join(""),
    T = (L) =>
      L.groups
        ? L.groups
            .map(
              (K) =>
                `<p class="gmw-h">${e(K.name)}</p><div class="gmw-row">${C(K.items)}</div>`,
            )
            .join("")
        : `<div class="gmw-row">${C(L.items)}</div>`,
    $ = (L) =>
      L.items ? L.items.length : L.groups.reduce((K, kt) => K + $(kt), 0),
    M = (...L) => `<div class="gmw-full">${L.join("")}</div>`,
    E = ["items", "nap", "gift", "duatop", "gm"],
    S = [
      ["report", "Báo lỗi Beta", () => ["<div data-beta-report-form></div>"]],
      [
        "char",
        "Nhân vật",
        () => [
          v(
            "Cấp",
            b("level", 99, 'min="1" max="99"') +
              k("level", "Đặt cấp") +
              y +
              c("level", "10", [10]) +
              c("level", "90", [90]) +
              c("level", "99", [99]) +
              y +
              c(
                "tanthu50",
                "Tân thủ cấp 50",
                [],
                'title="Cấp 50, võ công tới mức cấp 50, 2000 sư môn, 2000 danh vọng; cần đã vào phái"',
              ),
          ),
          v(
            "Ngân lượng",
            b("cash", 1e5) +
              k("cash", "Cộng") +
              y +
              c("cash", "+100K", [1e5]) +
              c("cash", "+1M", [1e6]) +
              c("cash", "+10M", [1e7]),
          ),
          v(
            "Xu",
            b("xu", 1e4, 'min="1" max="100000"') +
              k("xu", "Cộng") +
              y +
              c("xu", "+1.000", [1e3]) +
              c("xu", "+10.000", [1e4]) +
              c("xu", "+100.000", [1e5]),
          ),
          v(
            "Kinh nghiệm",
            b("exp", 1e4, 'min="1"') +
              k("exp", "Cộng") +
              y +
              c("exp", "+1M", [1e6]) +
              c("exp", "+100M", [1e8]),
          ),
          v(
            "Danh vọng",
            b("repute", 3e3, 'min="0"') +
              k("repute", "Đặt") +
              y +
              c("repute", "3000", [3e3]) +
              c("repute", "15000", [15e3]),
          ),
          v(
            "Điểm sư môn",
            b("shimen", 1e3) +
              k("shimen", "Cộng") +
              y +
              c("shimen", "+1000", [1e3]) +
              c("shimen", "+10000", [1e4]),
          ),
          M(
            v(
              "Phong Hoa",
              b("phonghoa", 10800, 'min="0" max="99999999"') +
                k("task", "Đặt") +
                y +
                c("task", "10.800", [3407, 10800]) +
                c("task", "100.000", [3407, 1e5]),
            ),
          ),
          '<p class="gmw-h">Nhanh</p>',
          `<div class="gmw-grid">${c("heal", "Hồi đầy / hồi sinh")}` +
            c(
              "xinshou",
              "Hoàn thành nhiệm vụ tân thủ",
              null,
              'title="Như Thiên Cơ Lệnh: task 1 = 25, để Thủ Khố, Khấu Chuẩn… nhận việc"',
            ) +
            m(
              "BatKhien",
              "Trạng thái chiến đấu (khiên)",
              "Thẻ gốc BatKhien: Bật / Tắt Khiên (SetFightState)",
            ) +
            "</div>",
        ],
      ],
      [
        "faction",
        "Môn phái",
        () => [
          '<div id="gm-faction"></div>',
          `<div class="gmw-grid">${f()}${w()}${x()}</div>`,
          `<div class="gmw-grid">${c("testgear", "Nhận bẫy và ám khí Đường Môn", ["tang_ammo"], 'data-faction-reward="5" hidden')}${c("testgear", "Nhận Chiến Mã Nguyên Soái cao cấp", ["marshal_horse"], 'data-faction-reward="6" hidden')}${c("testgear", "Nhận 999 Tên", ["yang_arrows"], 'data-faction-reward="6" data-reward-route="18" hidden')}</div>`,
          v(
            "Học võ công",
            b(
              "skill",
              20,
              'min="1" max="99999" class="w-s" aria-label="Mã võ công"',
            ) +
              b(
                "skilllv",
                99,
                'min="1" max="99" class="w-s" aria-label="Cấp"',
              ) +
              k("learn", "Học theo mã"),
          ),
        ],
      ],
      [
        "gear",
        "Trang bị",
        () => [
          '<p class="gmw-h">Bản web</p>',
          `<div class="gmw-grid">${c("testpack", "Nhận bộ Tàng Kiếm 8x")}${f()}${c("testgear", "Nhận Đông Phương Long Châu", ["pearl"])}${c("testgear", "Nhận bộ Viêm Đế +7", ["emperor"])}${c("testgear", "Nhận Rương Vũ Khí VIP", ["vipchest"])}</div>`,
        ],
      ],
      [
        "book",
        "Mật tịch",
        () => [
          v(
            "Luyện nhanh",
            b("book", 10, 'min="1" max="99" class="w-s" aria-label="Số tầng"') +
              k("book", "Lên tầng") +
              y +
              c("book", "+10", [10]) +
              c("book", "+30", [30]),
          ),
          v(
            "Tu vi",
            b("popur", 1e5) +
              k("popur", "Cộng") +
              y +
              c("popur", "+100K", [1e5]) +
              c("popur", "+1M", [1e6]),
          ),
          `<div class="gmw-grid">${w()}${x()}</div>`,
          M(
            `<div class="gmw-grid">${m("exchange_ck", "Đổi Chân Khí", "Đổi 1 Chân Khí (2,1,31417) lấy 10000 chân khí")}</div>`,
          ),
          '<p class="gmw-h">Kiểm tra</p>',
          `<div class="gmw-grid">${c("rangedebug", "Báo vùng đánh (bật / tắt)", null, 'title="Sau mỗi chiêu trúng đòn, khung chat báo số mục tiêu, khoảng cách xa nhất và tầm cộng thêm từ yếu quyết"')}</div>`,
        ],
      ],
      [
        "items",
        "Vật phẩm",
        () => [
          `<div class="gmw-grid">${m("destroy", "Tiêu hủy vật phẩm")}</div>`,
          '<div id="gm-picker"></div>',
          v(
            "Mã g, d, p",
            b("g", 0, 'class="w-s" aria-label="g"') +
              b("d", 2, 'class="w-s" aria-label="d"') +
              b("p", 14, 'class="w-s" aria-label="p"') +
              b("n", 1, 'min="1" max="99" class="w-s" aria-label="Số lượng"') +
              b("lv", 1, 'min="1" max="15" class="w-s" aria-label="Cấp đồ"') +
              k("item", "Thêm"),
          ),
        ],
      ],
      [
        "move",
        "Dịch chuyển",
        () => [
          v(
            "Bản đồ",
            '<select data-in="map" aria-label="Bản đồ"></select>' +
              b("x", "", 'class="w-s" placeholder="X"') +
              b("y", "", 'class="w-s" placeholder="Y"') +
              k("teleport", "Bay tới"),
          ),
          `<p class="gmw-h">Thần Hành Bảo Điển</p><div class="lg-seg gmw-seg" role="tablist">${TELEPORT_DESTINATIONS.groups.map((L, K) => `<button type="button" data-tele="${K}" title="${$(L)} nơi">${e(L.name)}</button>`).join("")}</div>`,
          TELEPORT_DESTINATIONS.groups
            .map(
              (L, K) =>
                `<div class="gmw-tele" data-tele-pane="${K}" hidden>${T(L)}</div>`,
            )
            .join(""),
        ],
      ],
      [
        "nap",
        "Nạp Xu",
        () => [
          v(
            "Tài khoản",
            '<input type="text" data-nap-in="username" autocomplete="off" aria-label="Tài khoản" style="width:180px">',
          ),
          v(
            "Số USD",
            '<input type="text" inputmode="decimal" data-nap-in="usd" aria-label="Số USD" style="width:96px"><b class="gmw-nap-xu"></b>',
          ),
          v(
            "Kênh",
            '<select data-nap-in="kenh" aria-label="Kênh" style="flex:none;width:auto"><option>PayPal</option><option>Ko-fi</option><option>Khác</option></select>',
          ),
          v(
            "Ghi chú",
            '<input type="text" data-nap-in="ghi_chu" maxlength="300" aria-label="Ghi chú" style="flex:1 1 200px;width:auto">',
          ),
          v(
            "",
            '<button type="button" class="go" data-nap-go>Ghi nạp</button>',
          ),
          '<p class="gmw-note gmw-nap-acc"></p><p class="gmw-h">50 dòng gần nhất</p><div class="gmw-nap-list" style="overflow-x:auto;font-size:12px"></div>',
        ],
      ],
      [
        "gift",
        "Giftcode",
        () => [
          v(
            "Mã",
            '<input type="text" data-gift="code" maxlength="24" autocomplete="off" aria-label="Mã" style="width:160px;text-transform:uppercase"><input type="text" data-gift="name" maxlength="60" placeholder="Tên quà" aria-label="Tên quà" style="flex:1 1 160px;width:auto">',
          ),
          v(
            "Lượt / ngày",
            '<input type="number" data-gift="max" value="0" min="0" aria-label="Số lượt, 0 không giới hạn" class="w-s"><input type="number" data-gift="days" value="30" min="0" aria-label="Số ngày hiệu lực, 0 không hết hạn" class="w-s"><span class="gmw-note" style="margin:0">lượt 0 = không giới hạn, ngày 0 = không hết hạn</span>',
          ),
          `<textarea data-gift="rewards" rows="4" aria-label="Phần thưởng" placeholder="2,1,270 x 5
0,105,13 x 1 7
danh hiệu: Phú Gia 30
lên cấp 50
sư môn 2000" style="width:100%;font:12px/1.4 var(--lg-font,inherit)"></textarea>`,
          v(
            "",
            '<button type="button" class="go" data-gift-go>Tạo mã</button><button type="button" data-gift-tpl="tan-thu-50">Mẫu: Tân thủ cấp 50</button>',
          ),
          '<p class="gmw-h">Mã đã tạo</p><div class="gmw-gift-list" style="overflow-x:auto;font-size:12px"></div>',
        ],
      ],
      [
        "duatop",
        "Đua top",
        () => [
          v(
            "Sự kiện",
            '<select data-top="event" aria-label="Sự kiện"></select>',
          ),
          v(
            "Chốt thử",
            '<label style="display:inline-flex;align-items:center;gap:4px"><input type="checkbox" data-top="award" style="width:auto">Trao giải thật</label><button type="button" class="go" data-top-go="chot">Chốt ngay</button>',
          ),
          v("Giải", '<select data-top="prize" aria-label="Giải"></select>'),
          v(
            "Nhân vật",
            '<input type="text" data-top="role" autocomplete="off" aria-label="Nhân vật" style="width:180px"><button type="button" data-top-go="gan">Trao</button><button type="button" data-top-go="thu">Thu lại</button>',
          ),
          v(
            "Mã đồ",
            '<input type="text" data-top="code" placeholder="g,d,p khi giải chưa có thưởng" aria-label="Mã đồ" style="width:200px">',
          ),
          '<p class="gmw-h">Bảng hiện tại</p><div class="gmw-top-list" style="overflow-x:auto;font-size:12px"></div><p class="gmw-h">Đã chốt</p><div class="gmw-top-snap" style="font-size:12px"></div>',
        ],
      ],
      [
        "gm",
        "GM",
        () => [
          '<p class="gmw-note gmw-cap"></p>',
          v(
            "Bot Cái Bang",
            b("botn", 1, 'min="1" max="4" class="w-s" aria-label="Số bot"') +
              '<select data-in="botd" aria-label="Độ khó" style="flex:none;width:auto"><option value="1">Dễ</option><option value="2">Thường</option><option value="3">Khó</option></select>' +
              k("bot", "Gọi bot") +
              c("botclear", "Cho bot rời game"),
          ),
          '<p class="gmw-note">Bot cấp 90 Cái Bang bổng (đồ test +7) đứng cạnh nhân vật: tự đánh quái, dùng kỹ năng, uống thuốc, chạy khi yếu máu.</p>',
          '<p class="gmw-h">Mở chiến trường</p>',
          `<div class="gmw-grid">${c("battle", "Nhạn Môn Quan chính (80+)", [1])}${c("battle", "Ngọc Môn Quan chính (60-79)", [2])}${c("battle", "Chiến trường phụ (Thôn Trang, Thảo Cốc, Pháo Đài)", [3], 'title="Mở trước trận chính: khi đã có trận chính trong ngày thì không mở được"')}</div>`,
        ],
      ],
    ],
    P = "char";
  try {
    let L = localStorage.getItem(Nf);
    if (S.some((K) => K[0] === L)) {
      P = L;
    }
  } catch {}
  u.innerHTML = `<div class="jxp-tabs" role="tablist">${S.map(([L, K]) => `<button type="button" role="tab" data-tab="${L}">${K}</button>`).join("")}</div><div class="jxp-main"><p class="gmw-status lg-well"></p><div class="jxp-panel">${S.map(([L, , K]) => `<div class="gmw-pane" data-pane="${L}">${K().join("")}</div>`).join("")}</div></div>`;
  let q = u.querySelector(".gmw-status"),
    N = u.querySelector('[data-in="map"]');
  function D(L) {
    if (!getState()?.gm && !getState()?.tester && L !== "report") {
      L = "report";
    }
    if (u.classList.contains("gmw-test-pack-only") && E.includes(L)) {
      L = "char";
    }
    P = L;
    if (!g.hidden && (L === "nap" || L === "gm")) {
      yt();
    }
    if (!g.hidden && L === "duatop") {
      F();
    }
    if (!g.hidden && L === "gift") {
      xt();
    }
    for (let K of u.querySelectorAll("[data-tab]")) {
      let kt = K.dataset.tab === L;
      K.classList.toggle("on", kt);
      K.setAttribute("aria-selected", kt);
    }
    for (let K of u.querySelectorAll("[data-pane]"))
      K.hidden = K.dataset.pane !== L;
    try {
      localStorage.setItem(Nf, L);
    } catch {}
  }
  let V = Lf({
      host: u.querySelector("[data-beta-report-form]"),
      getState,
      send: (L) =>
        report
          ? report(L)
          : Promise.reject(Error("Chưa kết nối được chức năng báo lỗi.")),
    }),
    ft = () => {
      for (let L of u.querySelectorAll("[data-tab]"))
        L.hidden =
          (!getState()?.gm &&
            !getState()?.tester &&
            L.dataset.tab !== "report") ||
          (!getState()?.gm && getState()?.tester && E.includes(L.dataset.tab));
    };
  function Q() {
    document.body.classList.remove("nav-open", "dock-open");
    g.hidden = false;
    ft();
    D("report");
    V.sync();
    tt = "";
    Y();
  }
  let X = document.querySelector("header nav");
  if (X && !X.querySelector("[data-beta-report-entry]")) {
    let L = document.createElement("button");
    L.type = "button";
    L.dataset.betaReportEntry = "1";
    L.textContent = "Báo lỗi Closed Beta";
    L.onclick = Q;
    X.append(L);
  }
  D(P);
  let lt = 0;
  try {
    lt = Math.min(
      TELEPORT_DESTINATIONS.groups.length - 1,
      Math.max(0, Number(localStorage.getItem(jf)) || 0),
    );
  } catch {}
  function jt(L) {
    lt = L;
    for (let K of u.querySelectorAll("[data-tele]"))
      K.classList.toggle("on", Number(K.dataset.tele) === L);
    for (let K of u.querySelectorAll("[data-tele-pane]"))
      K.hidden = Number(K.dataset.telePane) !== L;
    try {
      localStorage.setItem(jf, L);
    } catch {}
  }
  jt(lt);
  let _t = (L, K) => {
      let kt = (Bt) => {
        let Nt = K.closest(".gmw-pane").querySelector(`[data-in="${Bt}"]`);
        return Nt && Nt.value !== "" ? Number(Nt.value) : void 0;
      };
      return (
        {
          level: () => [kt("level")],
          cash: () => [kt("cash")],
          xu: () => [kt("xu")],
          shimen: () => [kt("shimen")],
          task: () => [3407, kt("phonghoa")],
          exp: () => [kt("exp")],
          repute: () => [kt("repute")],
          learn: () => [kt("skill"), kt("skilllv") || 99],
          book: () => [kt("book") || 10],
          popur: () => [kt("popur") || 1e5],
          bot: () => [kt("botn") || 1, kt("botd") || 1],
          item: () => [kt("g"), kt("d"), kt("p"), kt("n") || 1, kt("lv") || 1],
          teleport: () =>
            [kt("map"), kt("x"), kt("y")].filter((Bt) => Bt !== void 0),
        }[L]?.() || []
      );
    },
    st = (L) => u.querySelector(`[data-gift="${L}"]`),
    ot = (L) =>
      L.split(
        `
`,
      )
        .map((K) => K.trim())
        .filter(Boolean)
        .map((K) => {
          let kt = K.match(/^danh hiệu\s*:\s*(.+?)(?:\s+(\d+))?$/i);
          if (kt)
            return kt[2]
              ? {
                  title: kt[1].trim(),
                  days: Number(kt[2]),
                }
              : {
                  title: kt[1].trim(),
                };
          let Bt = K.match(/^(vàng|sư môn|danh vọng)\s*(\d+)$/i);
          if (Bt)
            return {
              [{
                vàng: "vang",
                "sư môn": "sumon",
                "danh vọng": "danhvong",
              }[Bt[1].toLowerCase()]]: Number(Bt[2]),
            };
          let Nt = K.match(/^max skill\s*(\d+)$/i);
          if (Nt)
            return {
              max_skill: Number(Nt[1]),
            };
          let ht = K.match(/^(?:lên\s*)?cấp\s*(\d+)$/i);
          if (ht)
            return {
              set_level: Number(ht[1]),
            };
          let Kt = K.match(
            /^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*x\s*(\d+))?(?:\s+(\d+))?$/i,
          );
          if (!Kt) return null;
          let $t = {
            item: [Number(Kt[1]), Number(Kt[2]), Number(Kt[3])],
            count: Number(Kt[4] || 1),
          };
          if (Kt[5]) {
            $t.days = Number(Kt[5]);
          }
          return $t;
        });
  async function xt() {
    if (!api) return;
    let L;
    try {
      L = await api("GET", "/api/uu-dai/gm/giftcode");
    } catch (error) {
      toast?.(error.message);
      return;
    }
    u.querySelector(".gmw-gift-list").innerHTML =
      `<table><tr><th>Mã</th><th>Tên</th><th>Đã dùng</th><th>Hết hạn</th></tr>${(L.list || []).map((K) => `<tr><td>${e(K.code)}</td><td>${e(K.name)}</td><td>${K.uses}${K.max ? ` / ${K.max}` : ""}</td><td>${K.expires ? new Date(K.expires * 1e3).toLocaleDateString("vi-VN") : "Không"}</td></tr>`).join("")}</table>`;
  }
  let I = {
    "tan-thu-50": {
      name: "Tân thủ cấp 50",
      lines: ["lên cấp 50", "max skill 50", "sư môn 2000", "danh vọng 2000"],
    },
  };
  async function A() {
    let L = ot(st("rewards").value);
    if (!L.length || L.some((K) => !K)) {
      toast?.(
        'Phần thưởng: mỗi dòng "g,d,p x số [ngày]", "danh hiệu: tên [ngày]" "lên cấp 50", "max skill 50" hoặc "vàng / sư môn / danh vọng N"',
      );
      return;
    }
    try {
      let K = await api("POST", "/api/uu-dai/gm/giftcode", {
        code: st("code").value,
        name: st("name").value,
        max: Number(st("max").value) || 0,
        days: Number(st("days").value) || 0,
        rewards: L,
      });
      toast?.(`Đã tạo mã ${K.code}`);
      st("code").value = "";
    } catch (error) {
      toast?.(error.message);
    }
    xt();
  }
  let B = (L) => u.querySelector(`[data-top="${L}"]`),
    j = [];
  async function F() {
    if (!api) return;
    let L = B("event").value,
      K;
    try {
      K = await api("GET", `/api/dua-top/gm?event=${encodeURIComponent(L)}`);
    } catch (error) {
      toast?.(error.message);
      return;
    }
    j = K.events || [];
    if (!L && j.length)
      return (
        (B("event").innerHTML = j
          .map(
            (Bt) =>
              `<option value="${e(Bt.key)}">${e(Bt.name)}${Bt.at ? ` · chốt ${e(Bt.at.slice(0, 10))}` : ""}</option>`,
          )
          .join("")),
        F()
      );
    let kt = j.find((Bt) => Bt.key === B("event").value);
    B("prize").innerHTML = (kt?.prizes || [])
      .map(
        (Bt) =>
          `<option value="${e(Bt.id)}">${e(Bt.name)}${Bt.empty ? " (chưa có thưởng)" : ""}</option>`,
      )
      .join("");
    u.querySelector(".gmw-top-list").innerHTML =
      `<table><tr><th>Bảng</th><th>Hạng</th><th>Nhân vật</th><th>Cấp</th><th>Giá trị</th></tr>${(
        K.standings || []
      )
        .slice(0, 80)
        .map(
          (Bt) =>
            `<tr><td>${e(Bt.scope_value || Bt.scope)}</td><td>${Bt.rank}</td><td>${e(Bt.name || "")}</td><td>${Bt.level ?? ""}</td><td>${Bt.value ?? ""}</td></tr>`,
        )
        .join("")}</table>`;
    u.querySelector(".gmw-top-snap").textContent =
      (K.snapshots || [])
        .map(
          (Bt) =>
            `${Bt.key} (${Bt.rows} dòng, ${new Date(Bt.at * 1e3).toLocaleDateString("vi-VN")})`,
        )
        .join(" · ") || "Chưa có";
  }
  async function J(L) {
    let K = {
      op: L,
      event: B("event").value,
    };
    if (L === "chot") K.award = B("award").checked;
    else {
      K.prize = B("prize").value;
      K.role = B("role").value;
      let kt = B("code").value.split(",").map(Number);
      if (kt.length === 3 && kt.every(Number.isInteger)) {
        K.rewards = [
          {
            item: kt,
          },
        ];
      }
    }
    try {
      let kt = await api("POST", "/api/dua-top/gm", K);
      toast?.(
        L === "chot"
          ? `Đã chốt thử ${kt.key}: ${kt.rows} dòng, ${kt.prizes} giải`
          : kt.ok
            ? "Xong"
            : "Không có gì thay đổi",
      );
    } catch (error) {
      toast?.(error.message);
    }
    F();
  }
  u.addEventListener("change", (L) => {
    if (L.target.matches('[data-top="event"]')) {
      F();
    }
  });
  let _ = (L) => u.querySelector(`[data-nap-in="${L}"]`).value.trim(),
    et = false,
    O = () => u.querySelector("[data-nap-go]");
  function ct() {
    et = false;
    O().textContent = "Ghi nạp";
  }
  async function yt() {
    if (!api) return;
    let uRLSearchParams = new URLSearchParams();
    if (_("usd")) {
      uRLSearchParams.set("usd", _("usd"));
    }
    if (_("username")) {
      uRLSearchParams.set("username", _("username"));
    }
    let K;
    try {
      K = await api("GET", `/api/nap-xu/gm?${uRLSearchParams}`);
    } catch (error) {
      toast?.(error.message);
      return;
    }
    u.querySelector(".gmw-nap-xu").textContent =
      K.xu !== void 0
        ? `= ${Number(K.xu).toLocaleString("vi-VN")} Xu`
        : _("usd")
          ? "Số USD không hợp lệ"
          : "";
    let kt = K.cap || {};
    u.querySelector(".gmw-cap").textContent =
      `Trần cấp hiện tại: ${kt.active ?? "chưa áp dụng"}${kt.next ? ` · kế tiếp: ${kt.next.cap} từ ${String(kt.next.from).slice(0, 10)}` : ""} (server/level-cap.json)`;
    let account = K.account;
    u.querySelector(".gmw-nap-acc").textContent = account
      ? account.missing
        ? `Không có tài khoản ${account.username}`
        : `${account.username}: đã nạp $${account.usd} · ${Number(account.xu).toLocaleString("vi-VN")} Xu`
      : "";
    u.querySelector(".gmw-nap-list").innerHTML =
      `<table><tr><th>Ngày</th><th>Tài khoản</th><th>USD</th><th>Xu</th><th>Kênh</th><th>Ghi chú</th><th>GM</th></tr>${(K.list || []).map((Nt) => `<tr><td>${new Date(Nt.at * 1e3).toLocaleDateString("vi-VN")}</td><td>${e(Nt.username || "")}</td><td>${Nt.usd}</td><td>${Nt.xu}</td><td>${e(Nt.kenh)}</td><td>${e(Nt.ghi_chu)}</td><td>${e(Nt.gm || "")}</td></tr>`).join("")}</table>`;
    return K;
  }
  u.addEventListener("input", (L) => {
    if (L.target.matches("[data-nap-in]")) {
      ct();
      clearTimeout(yt.t);
      yt.t = setTimeout(yt, 300);
    }
  });
  async function at() {
    if (!et) {
      let L = await yt();
      if (!L || L.xu === void 0 || !L.account || L.account.missing) {
        toast?.("Kiểm tra lại tài khoản và số USD");
        return;
      }
      et = true;
      O().textContent = `Xác nhận: ${_("usd")} USD = ${Number(L.xu).toLocaleString("vi-VN")} Xu cho ${L.account.username}`;
      return;
    }
    ct();
    try {
      let L = await api("POST", "/api/nap-xu/gm", {
        username: _("username"),
        usd: _("usd"),
        kenh: _("kenh"),
        ghi_chu: _("ghi_chu"),
      });
      toast?.(
        `Đã ghi ${Number(L.xu).toLocaleString("vi-VN")} Xu, tài khoản còn ${Number(L.coin).toLocaleString("vi-VN")} Xu`,
      );
      u.querySelector('[data-nap-in="usd"]').value = "";
      u.querySelector('[data-nap-in="ghi_chu"]').value = "";
    } catch (error) {
      toast?.(error.message);
    }
    yt();
  }
  u.addEventListener("click", (L) => {
    let K = L.target.closest("[data-tab]");
    if (K) {
      D(K.dataset.tab);
      return;
    }
    if (L.target.closest("[data-nap-go]")) {
      at();
      return;
    }
    {
      let Ct = L.target.closest("[data-top-go]");
      if (Ct) {
        J(Ct.dataset.topGo);
        return;
      }
    }
    if (L.target.closest("[data-gift-go]")) {
      A();
      return;
    }
    let kt = L.target.closest("[data-gift-tpl]");
    if (kt) {
      let Ct = I[kt.dataset.giftTpl];
      st("name").value = Ct.name;
      st("rewards").value = Ct.lines.join(`
`);
      return;
    }
    let Bt = L.target.closest("[data-tele]");
    if (Bt) {
      jt(Number(Bt.dataset.tele));
      return;
    }
    let Nt = L.target.closest("[data-card]");
    if (Nt) {
      send("gm", {
        action: "card",
        args: [Nt.dataset.card],
      });
      return;
    }
    let ht = L.target.closest("[data-gm]");
    if (!ht) return;
    let Kt = ht.dataset.args
        ? JSON.parse(ht.dataset.args)
        : "read" in ht.dataset
          ? _t(ht.dataset.gm, ht)
          : [],
      $t = send("gm", {
        action: ht.dataset.gm,
        args: Kt,
      });
    if (ht.dataset.gm === "task") {
      Promise.resolve($t).then(refreshWardrobe, () => {});
    }
  });
  u.addEventListener("keydown", (L) => {
    if (!(L.key !== "Enter" || !L.target.matches("input"))) {
      L.target.closest(".gmw-row")?.querySelector("[data-read]")?.click();
    }
  });
  let tt = "";
  function Y() {
    let L = getState();
    if (g.hidden || !L?.player) return;
    let player = L.player,
      kt = (Ct) => (player.tasks || []).find((Ot) => Ot[0] === Ct)?.[1] || 0,
      Bt = kt(336),
      Nt = kt(3407),
      ht = JSON.stringify([
        player.name,
        player.level,
        player.cash,
        player.map,
        player.x,
        player.y,
        player.faction,
        player.route,
        player.reputation,
        Bt,
        Nt,
      ]);
    if (ht === tt) return;
    tt = ht;
    for (let Ct of u.querySelectorAll("[data-faction-reward]"))
      Ct.hidden =
        Number(Ct.dataset.factionReward) !== player.faction ||
        !!(
          Ct.dataset.rewardRoute &&
          Number(Ct.dataset.rewardRoute) !== player.route
        );
    let Kt = u.querySelector('[data-in="level"]');
    if (document.activeElement !== Kt) {
      Kt.value = player.level;
    }
    let $t = mapName(player.map);
    q.innerHTML = `<b>${e(readable(player.name))}</b> · cấp ${player.level} · ${formatMoneyText(player.cash)}${player.reputation !== void 0 ? ` · danh vọng ${player.reputation}` : ""} · sư môn ${Number(Bt).toLocaleString("vi-VN")} · Phong Hoa ${Number(Nt).toLocaleString("vi-VN")} · ${e($t ? `${$t} (${player.map})` : "map " + player.map)} ${player.x}, ${player.y}`;
  }
  return {
    open(L = true) {
      if (!getState()?.gm && !getState()?.tester) {
        Q();
        return;
      }
      ft();
      if (L && !g.hidden) {
        g.hidden = true;
        return;
      }
      let K = getState(),
        kt = !!(K?.gmTestPackOnly || (K?.tester && !K?.gm));
      u.classList.toggle("gmw-test-pack-only", kt);
      for (let Nt of E) u.querySelector(`[data-tab="${Nt}"]`).hidden = kt;
      g.hidden = false;
      tt = "";
      g.querySelector(".jxp-head b").textContent = K?.gm
        ? "GM"
        : "Tester · Closed Beta";
      let Bt = K?.player;
      if (Bt) {
        N.innerHTML = mapOptions(Bt.map);
      }
      picker?.mount();
      Y();
      D(kt && P === "report" ? "char" : P);
    },
    openReport: Q,
    sync: Y,
    isOpen: () => !g.hidden,
  };
}
export { createTesterCharacterPanel, createTesterTools };
