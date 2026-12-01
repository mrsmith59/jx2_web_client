import { Dk } from "/src/ui/world-map.js";
function _b({
  api,
  getState,
  toast,
  storage = globalThis.localStorage,
  uuid = () => crypto.randomUUID(),
}) {
  let a,
    r = false,
    l = null,
    d = (g) => `jx2.auto-purchase.${g}`;
  function s() {
    if (!a) return;
    let g = getState(),
      u = Number(g?.player?.addonPaid) || 0,
      c = Number.isFinite(u) && u > 0 && u <= 864e13,
      m = c ? Math.max(0, u - (Number(g?.time) || Date.now())) : 0,
      f = c ? new Date(u) : null,
      w = f
        ? `${f.toLocaleDateString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })} · ${f.toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}`
        : "",
      x = f
        ? `<p data-sub-expiry><b>${m ? "Hết hạn" : "Đã hết hạn"}: <time data-sub-until datetime="${f.toISOString()}" title="Theo giờ thiết bị">${w}</time></b></p>`
        : "<p data-sub-expiry>Chưa kích hoạt gói trả phí.</p>";
    a.innerHTML = `<div class="jxp-head"><b>Auto trả phí</b><button type="button" class="jxp-x" data-sub-close aria-label="Đóng">✕</button></div><div class="sub-body" style="padding:16px 18px;display:grid;gap:12px;min-height:0;overflow:auto;overscroll-behavior:contain"><b>1 tháng (30 ngày) · 1.000 Xu</b><p>5 USD · tỷ lệ 1 USD = 200 Xu.</p>${x}${m ? `<p>Còn ${Math.ceil(m / 864e5)} ngày. Gia hạn được cộng vào thời gian còn lại.</p>` : ""}<p>Áp dụng cho nhân vật đang chơi. Đánh người tự động, Auto nhiệm vụ (trừ Tân thủ và Nhập môn), Thương hội, Sư môn, Vượt ải và Thay đồ nhanh.</p></div><div class="sub-foot" style="flex:none;padding:12px 18px;border-top:1px solid #ffffff24"><button type="button" style="width:100%" class="ac-btn pri" data-sub-buy ${r ? "disabled" : ""}>${r ? "Đang xác nhận…" : m ? "Gia hạn 30 ngày · 1.000 Xu" : "Mua 30 ngày · 1.000 Xu"}</button><p role="status" data-sub-status hidden></p></div>`;
    a.querySelector(".jxp-head").style.flex = "none";
    for (let b of a.querySelectorAll(".sub-body p")) b.style.margin = "0";
    a.querySelector("[data-sub-close]").onclick = () => {
      a.hidden = true;
    };
    a.querySelector("[data-sub-buy]").onclick = p;
  }
  async function p() {
    if (r || !api || !getState()?.player) return;
    let name = getState().player.name,
      u = d(name),
      c;
    try {
      c = storage.getItem(u);
    } catch {}
    c ||= l?.name === name ? l.request : `auto-${uuid()}`;
    l = {
      name,
      request: c,
    };
    try {
      storage.setItem(u, c);
    } catch {}
    r = true;
    s();
    try {
      let m = await api("POST", "/api/addon/auto", {
        request: c,
        ...Dk,
      });
      if (!m?.ok)
        throw new Error(
          m?.error || "Chưa xác nhận giao dịch. Bấm lại để kiểm tra.",
        );
      try {
        storage.removeItem(u);
      } catch {}
      l = null;
      if (getState()?.player?.name === name) {
        getState().player.addonPaid = m.until;
      }
      toast(
        `Đã kích hoạt Auto 30 ngày · còn ${m.xu.toLocaleString("vi-VN")} Xu`,
      );
    } catch (error) {
      toast(
        error.message === "NOT_ENOUGH_XU"
          ? "Không đủ Xu: cần 1.000 Xu cho 30 ngày Auto"
          : error.message,
      );
    } finally {
      r = false;
      s();
    }
  }
  function h() {
    if (!a) {
      a = document.createElement("section");
      a.id = "auto-subscription";
      a.className = "jxp";
      a.setAttribute("role", "dialog");
      a.setAttribute("aria-modal", "true");
      a.setAttribute("aria-label", "Mua Auto 1 tháng");
      a.addEventListener("keydown", (g) => {
        if (g.key === "Escape") {
          g.stopPropagation();
          a.hidden = true;
        }
      });
      a.style.cssText =
        "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(430px,94vw);max-height:calc(100dvh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;overflow:hidden;z-index:10050";
      document.body.appendChild(a);
    }
    a.hidden = false;
    s();
    a.querySelector(".sub-body").scrollTop = 0;
    a.querySelector("[data-sub-close]").focus({
      preventScroll: true,
    });
  }
  return {
    open: h,
    buy: p,
  };
}
var $r = {
  small: {
    item: [2, 0, 504],
    water: 3,
    label: "Bát Nhã nhỏ",
  },
  big: {
    item: [2, 0, 398],
    water: 7,
    label: "Bát Nhã lớn",
  },
  seed: {
    item: [2, 1, 30086],
    water: 5,
    label: "Hạt giống",
  },
  fire: {
    item: [2, 1, 30297],
    water: 0,
    label: "Pháo chiến thắng",
  },
};
var Ib = (i, [n, t, e]) => !i.slot && i.g === n && i.d === t && i.p === e;
var qs = (i, n) =>
  (i.inventory || [])
    .filter((t) => Ib(t, n))
    .reduce((t, e) => t + (e.n ?? 1), 0);
var Db = (i) => ({
  x: i.fx ?? i.x,
  y: i.fy ?? i.y,
});
var i0 = (i, n) => {
  i = Db(i);
  n = Db(n);
  return Math.hypot(i.x - n.x, i.y - n.y);
};
function o0(i, n = String) {
  return String(n(i ?? ""))
    .replace(/<[^>]*>/g, "")
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim();
}
function oc(i, n, t = String) {
  if (i.mon || i.talkable === false || (i.map != null && i.map !== n.map))
    return null;
  let e = `${o0(n.name, t)} trồng `,
    o = o0(i.name, t);
  if (!o.startsWith(e)) return null;
  let a = o.slice(e.length);
  return /Thái Hư Bát Nhã/i.test(a)
    ? "big"
    : /Thái Hư nhỏ/i.test(a)
      ? "small"
      : /^Cây (?:Héo úa|Bất Tử|Bạch Ngân|Hoàng Kim|Bạch Kim)$/i.test(a)
        ? "seed"
        : null;
}
function Wk(i, n = String) {
  let t = o0(i, n),
    e = /lần sau còn/i.exec(t),
    o = e
      ? e.index + e[0].length
      : /(?:đợi thêm|đợi|sau|giãn cách)/i.exec(t)?.index;
  if (o == null) return 0;
  let a = t
    .slice(o)
    .match(/(?:\d+\s*(?:giây|phút|giờ|ngày|thiên|h\b|s\b)\s*)+/i)?.[0];
  return a
    ? [...a.matchAll(/(\d+)\s*(giây|phút|giờ|ngày|thiên|h\b|s\b)/gi)].reduce(
        (r, l) =>
          r +
          Number(l[1]) *
            (/phút/i.test(l[2])
              ? 60
              : /giờ|^h$/i.test(l[2])
                ? 3600
                : /ngày|thiên/i.test(l[2])
                  ? 86400
                  : 1),
        0,
      )
    : 0;
}
function Wb(i, n, t = String) {
  let e =
    n === "plant"
      ? /^(?:Hãy mau trồng cây|Hãy mau trồng|Trồng cây)(?:\b|[! /])/i
      : n === "fire"
        ? /^Ta chỉ sử dụng bình thường/i
        : /^(?:Tưới nước|Hãy mau hái|Hãy nhổ cây đi|Bây giờ thu hoạch)/i;
  return i.findIndex((o) => e.test(o0(o, t)));
}
export { o0, qs, $r, oc, Wb, Wk, i0, Ib, _b };
