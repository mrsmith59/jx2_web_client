import {
  findAvailableSkill,
  resolveHotbarSlot,
  availableBookSkills,
} from "/src/game/hotbar.js";
import { AUTO_ACTIONS, escapeHtml } from "/src/ui/minimap.js";
var KEYBOARD_ACTIONS = [
  ...AUTO_ACTIONS,
  ...Array.from(
    {
      length: 8,
    },
    (i, n) => [`slot${n}`, `Phím tắt · ô ${n + 1}`, String(n + 1)],
  ),
  ["keys", "Trợ giúp: bảng phím tắt", "F1"],
  ["settings", "Hệ thống / cài đặt", "F2"],
  ["equip", "Bản thân (nhân vật)", "F3"],
  ["inv", "Hành trang", "F4"],
  ["skills", "Kỹ năng", "F5"],
  ["friends", "Hảo hữu", "F6"],
  ["names", "Hiện / ẩn tên người chơi khác", "F7"],
  ["lifebars", "Hiện / ẩn thanh máu người chơi khác", "F8"],
  ["pkToggle", "Luyện công / chiến đấu", "F9"],
  ["quest", "Nhiệm vụ", "F11"],
  ["team", "Tổ đội", "P"],
  ["guild", "Bang hội", ""],
  ["worldmap", "Bản đồ thế giới", "G"],
  ["bigmap", "Bản đồ khu vực", "H"],
  ["mapCycle", "Bản đồ nhỏ: phóng lớn / ẩn / nhỏ", "Tab"],
  ["rank", "Xếp hạng", ""],
  ["meridian", "Kinh mạch", "J"],
  ["pearl", "Thương Hải Di Châu", ""],
  ["fair", "Hóa Cảnh", ""],
  ["seal", "Ngũ Hành Chiến Ấn", ""],
  ["cycleTarget", "Đổi mục tiêu gần nhất", ""],
  ["addon", "Add-on / phím tắt", ""],
  ["run", "Chạy / đi bộ", "R"],
  ["sit", "Ngồi / đứng", "V"],
  ["mount", "Lên / xuống ngựa", "M"],
  ["talk", "Nói chuyện với NPC gần", ""],
  ["turnLeft", "Quay người sang trái", "Left"],
  ["turnRight", "Quay người sang phải", "Right"],
  ["holdCursor", "Tự đi theo con trỏ (bật / tắt)", "L"],
  ["pageUp", "Phím tắt: trang trước", ""],
  ["pageDown", "Phím tắt: trang sau", ""],
  ["zoomIn", "Phóng to", "="],
  ["zoomOut", "Thu nhỏ", "-"],
  ["clearChat", "Xóa khung chat", "Delete"],
  ["chatTabNext", "Khung chat: thẻ sau", "Control+."],
  ["chatTabPrev", "Khung chat: thẻ trước", "Control+,"],
  ["chanNext", "Kênh nói: kênh sau", "Alt+."],
  ["chanPrev", "Kênh nói: kênh trước", "Alt+,"],
  ...Array.from(
    {
      length: 10,
    },
    (i, n) => [`phrase${n}`, `Câu nói nhanh ${n + 1}`, `Alt+${(n + 1) % 10}`],
  ),
  ["pickup", "Nhặt vật phẩm gần nhất (PickNearest)", "Space"],
  ["dashLoot", "Khinh công tới con trỏ / nhặt đồ", ""],
  ["auto", "Tự động (Add-on)", "Control+Z"],
  ["quickCast", "Bật / tắt xuất chiêu nhanh", ""],
  ["fullscreen", "Toàn màn hình / cửa sổ", "Alt+Enter"],
  ["tradeSwitch", "Cho phép / từ chối giao dịch", "O"],
  ["whisperMode", "Chat mật: vào / rời kênh Mật", "Insert"],
  ...Array.from(
    {
      length: 12,
    },
    (i, n) => [`gear${n}`, `Thay đồ nhanh · Bộ ${n + 1}`, ""],
  ),
  ...Array.from(
    {
      length: 8,
    },
    (i, n) => [
      `page2slot${n}`,
      `Vật phẩm trang 3 · ô ${n + 1}`,
      `Control+${n + 1}`,
    ],
  ),
];
var Lv = {
  T: "tradeSwitch",
  "Control+H": "pkToggle",
  "+": "zoomIn",
  NumAdd: "zoomIn",
  _: "zoomOut",
  NumSubtract: "zoomOut",
  B: "rank",
  "~": "rank",
  "`": "pageDown",
};
var x1 = [
  "Hãy theo tôi! :K",
  "Mọi người cùng lên nào! Người đông sức mạnh! :F",
  "Nguy hiểm! Chạy mau! :$",
  "Mau giúp tôi tăng máu! :M",
  "Có ai muốn tổ đội với tôi không? Tôi cô đơn quá! ^o^",
  "Hàng mới ra lò còn nóng hổi đây! :E",
  "Ngươi ở đâu đến? Cấp mấy rồi? :o",
  "Các vị đại hiệp! Làm ơn cho xin ít tiền đi! :)",
  "Tại hạ là người mới! Xin mọi người quan tâm chỉ giáo :I",
  "Đang ở đâu vậy? :S",
];
var Nv = [
  ["Esc", "Đóng cửa sổ đang mở; không có cửa sổ nào thì mở Danh mục hệ thống"],
  ["Enter", "Gõ chat"],
  [
    "Chuột trái",
    "Đánh / nói chuyện / nhặt đồ dưới con trỏ, không có thì đi tới đó, ngay khi bấm; giữ chuột và rê để đi theo con trỏ (Mouse_Action)",
  ],
  [
    "Chuột phải",
    "Xuất chiêu chuột phải vào mục tiêu dưới con trỏ, không có thì vào chỗ bấm (Mouse_Force1)",
  ],
  ["Giữ chuột phải", "Lặp chiêu khi sẵn sàng; thả chuột để dừng lặp"],
  [
    "Shift + chuột phải",
    "Như chuột phải, rồi đánh tiếp mục tiêu đó đến khi đổi lệnh",
  ],
  ["Shift + chuột trái", "Không làm gì (như bản PC)"],
  [
    "Shift + 1–8",
    "Dùng vật phẩm ở trang 2 của thanh phím tắt (Ctrl + 1–8: trang 3)",
  ],
  [
    "Hành trang: nhấn chuột trái",
    "Nhấc vật phẩm lên con trỏ (thả chuột vẫn cầm); nhấn vào ô khác để đặt: đổi chỗ / mặc / gán phím tắt / cất rương",
  ],
  ["Hành trang: chuột phải", "Dùng / mặc ngay; đang cầm vật phẩm thì trả lại"],
  ["Hành trang: Shift + chuột trái", "Tách chồng vật phẩm"],
  ["Hành trang: Shift + chuột phải", "Cất vào rương Thủ Khố đang mở"],
  [
    "Trang bị: nhấn chuột trái",
    "Nhấc trang bị lên, nhấn vào ô hành trang để tháo",
  ],
  [
    "Ctrl + chuột trái",
    "Mật đàm với người chơi dưới con trỏ; người đang bày bán thì mở cửa hiệu (Mouse_Say)",
  ],
  [
    "Ctrl + chuột phải",
    "Menu người chơi dưới con trỏ (Tỷ võ · Tổ đội · Giao dịch · Xem thông tin); chuột trái, chuột phải chỉ chọn",
  ],
  [
    "Alt + chuột phải",
    "Biểu cảm (Mouse_Emote_Menu); gõ /lệnh trong chat cũng được (/hi, /bye, /haha…)",
  ],
  ["Đang bày bán", "Bản đồ không nhận chuột, chỉ Ctrl + chuột phải"],
  ["Lăn chuột", "Phóng to / thu nhỏ"],
  [
    "L (bật)",
    "Rê chuột là nhân vật đi theo con trỏ, không cần giữ chuột; bấm chuột hoặc L lần nữa để thôi",
  ],
];
var jv = {
  " ": "Space",
  Escape: "Escape",
  Enter: "Enter",
  Tab: "Tab",
  Backspace: "BackSpace",
  Delete: "Delete",
  Insert: "Insert",
  Home: "Home",
  End: "End",
  PageUp: "PageUp",
  PageDown: "PageDown",
  ArrowLeft: "Left",
  ArrowRight: "Right",
  ArrowUp: "Up",
  ArrowDown: "Down",
};
var l1 = {
  Period: ".",
  Comma: ",",
  Equal: "=",
  Minus: "-",
};
function Ed(i) {
  let n =
    jv[i.key] ||
    (/^F\d{1,2}$/.test(i.key)
      ? i.key
      : (i.altKey || i.ctrlKey) && l1[i.code]
        ? l1[i.code]
        : i.code?.startsWith("Numpad")
          ? "Num" + i.code.slice(6)
          : i.code?.startsWith("Key")
            ? i.code.slice(3)
            : i.code?.startsWith("Digit")
              ? i.code.slice(5)
              : i.key.length === 1
                ? i.key.toUpperCase()
                : "");
  return !n || ["Shift", "Control", "Alt", "Meta"].includes(i.key)
    ? ""
    : (i.ctrlKey ? "Control+" : "") + (i.altKey ? "Alt+" : "") + n;
}
function u1({ getName }) {
  let n = () => ({
      cur: 0,
      rows: [1, 2, 3].map((s) => ({
        page: s,
        locked: false,
      })),
    }),
    t = () => `jx2.barpages.${getName() || ""}`,
    e = n(),
    o = null;
  function a() {
    if (o === t()) return e;
    o = t();
    e = n();
    try {
      let s = JSON.parse(localStorage.getItem(o) || "null");
      if (
        s &&
        [s.cur, ...s.rows.map((p) => p.page)].sort().join() === "0,1,2,3"
      ) {
        e = {
          cur: s.cur,
          rows: s.rows.map((p) => ({
            page: p.page,
            locked: !!p.locked,
          })),
        };
      }
    } catch {}
    return e;
  }
  let r = () => {
    try {
      localStorage.setItem(o, JSON.stringify(e));
    } catch {}
  };
  function l(s) {
    let { cur, rows } = a();
    for (let g = 1; g < 4; g++) {
      let u = rows.find((c) => c.page === (cur + s * g + 8) % 4);
      if (!u.locked) {
        e.cur = u.page;
        u.page = cur;
        r();
        return;
      }
    }
  }
  function d(s) {
    let p = a().rows.find((h) => h.page === s);
    if (p) {
      p.locked = !p.locked;
      r();
    }
  }
  return {
    page: () => a().cur,
    rows: () => a().rows,
    step: l,
    toggle: d,
  };
}
var Ev = /^gear([6-9]|1[01])$/;
var Hv = (i) => !!(i?.systems?.addonCard || i?.player?.addonPaid || i?.gm);
function createKeymap({
  getState,
  getPage,
  setPage,
  hudAction,
  castNow,
  send,
  toast,
  onChange,
  label = (s) => String(s ?? ""),
}) {
  let s = () => `jx2.keys.${getState()?.player?.name || ""}`,
    p = {},
    h = null,
    g = 0,
    u = false,
    c = () => ({
      ...Object.fromEntries(
        KEYBOARD_ACTIONS.filter((_) => _[2]).map((_) => [_[2], _[0]]),
      ),
      ...Lv,
    });
  function m(_ = true) {
    q = null;
    N = null;
    h = s();
    let et = null;
    try {
      et = localStorage.getItem(s());
      p = et ? JSON.parse(et) : c();
      u = localStorage.getItem(s() + ".quick") === "1";
    } catch {
      p = c();
    }
    for (let O of Object.keys(p)) /^row2_/.test(p[O]) && delete p[O];
    if (p.Space === "dashLoot") {
      p.Space = "pickup";
    }
    try {
      if (et && !localStorage.getItem(s() + ".mapkeys")) {
        if (p.Tab === "bigmap" || p.Tab === "cycleTarget") {
          p.Tab = "mapCycle";
        }
        if (p.G === "bigmap") {
          p.G = "worldmap";
        }
        localStorage.setItem(s() + ".mapkeys", "1");
        localStorage.setItem(s(), JSON.stringify(p));
      }
    } catch {}
    try {
      if (et && !localStorage.getItem(s() + ".pckeys")) {
        if (p.T === "talk") {
          p.T = "tradeSwitch";
        }
        localStorage.setItem(s() + ".pckeys", "1");
        localStorage.setItem(s(), JSON.stringify(p));
      }
    } catch {}
    for (let [O, ct] of Object.entries(c()))
      !p[O] && !Object.values(p).includes(ct) && (p[O] = ct);
    if (_) {
      onChange?.();
    }
  }
  let f = () => {
    try {
      localStorage.setItem(s(), JSON.stringify(p));
    } catch {}
    onChange?.();
  };
  function w() {
    u = !u;
    try {
      localStorage.setItem(s() + ".quick", u ? "1" : "0");
    } catch {}
    toast(
      u
        ? "Xuất chiêu nhanh: phím 1–8 xuất chiêu ngay"
        : "Xuất chiêu cổ điển: phím 1–8 chọn chiêu cho chuột phải",
    );
    if (P && !P.hidden) {
      D();
    }
    onChange?.();
  }
  let x = () => {
      if (getState()?.player && h !== s()) {
        m(false);
      }
    },
    b = (_) => {
      x();
      return Object.keys(p).find((et) => p[et] === _) || "";
    },
    v = (_) => {
      let et = findAvailableSkill(getState(), _);
      return et ? label(et.name) : String(_);
    };
  function y(_, et, O = 0) {
    let ct = getState(),
      yt = findAvailableSkill(ct, _),
      at = label(yt?.name);
    if (!yt || !(yt.level > 0)) {
      toast("Chưa học võ công này");
      return;
    }
    let tt = O > 0 && O < yt.level ? O : 0;
    if ((yt.use || 0) !== tt) {
      send("skillLevel", {
        skill: _,
        level: tt,
      });
    }
    if (et || !yt.right) {
      castNow(_);
      return;
    }
    if (ct.mouseSkills?.right === _) {
      toast(`Chuột phải: ${at} — bấm chuột phải vào chỗ cần đánh`);
      return;
    }
    send("mouseSkill", {
      button: "right",
      skill: _,
    }).then((Y) => {
      if (Y) {
        toast(`Chuột phải: ${at} — bấm chuột phải vào chỗ cần đánh`);
      }
    });
  }
  function k(_, et) {
    let O = getState(),
      ct = resolveHotbarSlot(O, _);
    if (!ct) {
      toast("Phím chưa được cài đặt");
      return;
    }
    if (ct.kind === "item") {
      if (ct.worn) return;
      if (ct.item) {
        send("item", {
          item: ct.item.idx,
        });
      } else {
        toast("Hết vật phẩm này trong hành trang");
      }
      return;
    }
    y(ct.skill.id, u ? !et : et, ct.lv);
  }
  function C(_) {
    let et = resolveHotbarSlot(getState(), _);
    if (et?.kind === "item" && et.item) {
      send("item", {
        item: et.item.idx,
      });
    }
  }
  function T(_, et) {
    if (_ === "quickCast") return w();
    if (_.startsWith("slot") && et.shiftKey) return C(8 + Number(_.slice(4)));
    if (_.startsWith("page2slot")) return C(16 + Number(_.slice(9)));
    if (_.startsWith("slot"))
      return k(getPage() * 8 + Number(_.slice(4)), false);
    if (_.startsWith("skill:")) return y(Number(_.slice(6)), et.shiftKey);
    if (_ === "pageUp" || _ === "pageDown")
      return setPage(_ === "pageUp" ? -1 : 1);
    if (_ === "keys") return V();
    hudAction(_);
  }
  let $ = (_) => {
    x();
    let et = p[_];
    return et
      ? {
          id: et,
          label: et.startsWith("skill:")
            ? `Võ công ${v(Number(et.slice(6)))}`
            : KEYBOARD_ACTIONS.find((O) => O[0] === et)?.[1] || et,
        }
      : null;
  };
  function M(_, et) {
    x();
    for (let O of Object.keys(p)) p[O] === _ && delete p[O];
    if (et) {
      p[et] = _;
    }
    f();
    if (P && !P.hidden) {
      D();
    }
  }
  let E = (_) => b(`skill:${_}`),
    S = "[data-kp],[data-rp],.mt-skill-icon[data-book-skill]";
  document.addEventListener("pointerover", (_) => {
    let et = _.target.closest?.(S);
    g = et ? Number(et.dataset.kp || et.dataset.rp || et.dataset.bookSkill) : 0;
  });
  document.addEventListener("pointerout", (_) => {
    if (_.target.closest?.(S) && !_.relatedTarget?.closest?.(S)) {
      g = 0;
    }
  });
  addEventListener("keydown", (_) => {
    if (
      (_.target.closest?.("input,textarea,select,[contenteditable]") &&
        !(_.key === "Tab" && _.target.closest("#side"))) ||
      !getState() ||
      q
    )
      return;
    x();
    let et = Ed(_);
    if (
      g &&
      /^[A-Z]$/.test(et) &&
      !_.shiftKey &&
      (!p[et] || p[et].startsWith("skill:"))
    ) {
      let ct = findAvailableSkill(getState(), g);
      if (ct && ct.level > 0 && !ct.passive) {
        _.preventDefault();
        for (let yt of Object.keys(p)) p[yt] === `skill:${g}` && delete p[yt];
        p[et] = `skill:${g}`;
        f();
        X = "";
        jt();
        toast(`Phím ${et}: ${label(ct.name)}`);
        return;
      }
    }
    let O = p[et];
    if (O) {
      if (
        AUTO_ACTIONS.some(([ct]) => ct === O) &&
        (_.repeat || _.isComposing || _.metaKey)
      ) {
        _.preventDefault();
        return;
      }
      _.preventDefault();
      T(O, _);
    }
  });
  let P = null,
    q = null,
    N = null;
  function D() {
    let _ = ([O, ct]) =>
        `<div class="km-r"><span>${ct}</span><button type="button" data-km="${O}" class="${q === O ? "wait" : ""}">${q === O ? "Nhấn phím…" : b(O).replace("Control+", "Ctrl+") || "—"}</button></div>`,
      et = Object.entries(p)
        .filter(([, O]) => O.startsWith("skill:"))
        .sort();
    P.querySelector(".fbody").innerHTML =
      `<p class="km-hint">Bấm vào ô phím rồi nhấn phím mới. Delete / Backspace: bỏ phím. Esc: hủy.</p>
      ${N ? `<div class="km-conflict" role="alert"><p>Phím <b>${escapeHtml(N.key.replace("Control+", "Ctrl+"))}</b> đang dùng cho <b>${escapeHtml(N.label)}</b>. Chuyển sang chức năng vừa chọn?</p><button type="button" data-km-confirm>Chuyển phím</button><button type="button" data-km-cancel>Hủy</button></div>` : ""}
      <h4>Phím tắt Auto</h4><p class="km-hint">Tự chọn phím chữ hoặc tổ hợp Ctrl / Alt, ví dụ Ctrl+7, Ctrl+8, Ctrl+9. Nhấn lại để dừng. Dùng thiết lập Auto đã lưu; không chạy khi đang gõ chat. Lưu theo nhân vật trên trình duyệt này.</p>
      <div class="km-list" data-auto-keys>${AUTO_ACTIONS.map(_).join("")}</div>
      <h4>Phím tắt khác</h4><div class="km-list">${KEYBOARD_ACTIONS.filter(
        (O) =>
          !AUTO_ACTIONS.some(([ct]) => ct === O[0]) &&
          (!Ev.test(O[0]) || Hv(getState())),
      )
        .map(_)
        .join("")}</div>
      <label class="km-quick"><input type="checkbox" data-km-quick ${u ? "checked" : ""}> Xuất chiêu nhanh: phím 1–8 xuất chiêu ngay</label>
      <h4>Phím chữ cho võ công</h4><p class="km-hint">Rê chuột lên một võ công (bảng chọn chiêu chuột phải hoặc bảng Võ công) rồi nhấn Q W E A S D Z X C (hoặc chữ khác chưa dùng).</p>
      <div class="km-list">${et.length ? et.map(([O, ct]) => `<div class="km-r"><span>${v(Number(ct.slice(6)))}</span><b>${O}</b><button type="button" data-km-del="${O}" title="Bỏ">✕</button></div>`).join("") : '<p class="km-hint">Chưa gán.</p>'}</div>
      <h4>Chuột và phím cố định</h4><div class="km-list">${Nv.map(([O, ct]) => `<div class="km-r"><span>${ct}</span><b>${O}</b></div>`).join("")}</div>
      <div class="km-foot"><button type="button" data-km-reset>Mặc định</button><button type="button" data-close>Đóng</button></div>`;
  }
  function V(_ = "") {
    if (!P) {
      P = document.createElement("div");
      P.id = "keymap";
      P.className = "fwin jx pc";
      P.hidden = true;
      P.innerHTML =
        '<div class="win-head"><b>Phím tắt</b><button type="button" data-close aria-label="Đóng">✕</button></div><div class="fbody"></div>';
      document.body.appendChild(P);
      P.addEventListener("click", (et) => {
        if (et.target.closest("[data-close]")) {
          q = null;
          N = null;
          P.hidden = true;
          return;
        }
        if (et.target.closest("[data-km-reset]")) {
          p = c();
          q = null;
          N = null;
          f();
          D();
          return;
        }
        if (et.target.closest("[data-km-confirm]") && N) {
          let { action, key } = N;
          N = null;
          M(action, key);
          return;
        }
        if (et.target.closest("[data-km-cancel]")) {
          N = null;
          D();
          return;
        }
        if (et.target.closest("[data-km-quick]")) {
          w();
          return;
        }
        let O = et.target.closest("[data-km-del]");
        if (O) {
          delete p[O.dataset.kmDel];
          f();
          D();
          return;
        }
        let ct = et.target.closest("[data-km]");
        if (ct) {
          N = null;
          q = q === ct.dataset.km ? null : ct.dataset.km;
          D();
        }
      });
      addEventListener(
        "keydown",
        (et) => {
          if (P.hidden || (!q && !N)) return;
          et.preventDefault();
          et.stopPropagation();
          if (h !== s()) {
            m();
            D();
            return;
          }
          if (et.key === "Escape") {
            q = null;
            N = null;
            D();
            return;
          }
          if (!q || et.repeat || et.isComposing || et.metaKey) return;
          let O = ["Delete", "Backspace"].includes(et.key) ? "" : Ed(et);
          if (!O && !["Delete", "Backspace"].includes(et.key)) return;
          let ct = q,
            yt = O && $(O);
          q = null;
          if (yt && yt.id !== ct) {
            N = {
              action: ct,
              key: O,
              label: yt.label,
            };
            D();
            return;
          }
          M(ct, O);
        },
        true,
      );
    }
    P.hidden = _ === "auto" ? false : !P.hidden;
    q = null;
    N = null;
    if (!P.hidden) {
      D();
      if (_ === "auto") {
        P.querySelector(".fbody").scrollTop = 0;
      }
    }
  }
  let ft = null,
    Q = "right",
    X = "",
    lt = (_) => `/assets/skill/${encodeURIComponent(_.icon || _.id)}.webp`;
  function jt() {
    let _ = getState();
    if (!ft || ft.hidden || !_) return;
    let et = availableBookSkills(_).filter(
        (K) => K.level > 0 && (Q === "right" ? K.right : K.left),
      ),
      O =
        Q === "right" &&
        !et.some((K) => K.id === 20) &&
        (_.skills || []).find((K) => K.id === 20 && (K.level ?? 1) > 0);
    if (O) {
      et.push({
        id: 20,
        name: O.s?.name || O.name || "Khinh công",
        icon: O.s?.icon || O.icon,
        level: O.level ?? 1,
        right: true,
      });
    }
    let ct = _.mouseSkills?.[Q] || 0,
      yt = (_.skills || []).find((K) => K.id === _.basicSkill),
      at = (K) => {
        let kt = K && (_.skills || []).find((Bt) => Bt.id === K);
        return kt
          ? Math.max(
              0,
              Math.ceil(((kt.cdAt ?? kt.readyAt ?? 0) - _.time) / 100),
            )
          : 0;
      },
      tt = JSON.stringify([
        Q,
        ct,
        et.map((K) => [K.id, K.level, K.use, E(K.id), at(K.id)]),
        yt?.id,
      ]);
    if (tt === X) return;
    X = tt;
    let Y = (K) => {
        let kt = at(K);
        return kt > 0
          ? `<em class="cdov">${kt >= 100 ? Math.ceil(kt / 10) : (kt / 10).toFixed(1)}</em>`
          : "";
      },
      L = (K, kt, Bt, Nt, ht = 0) =>
        `<button type="button" data-rp="${K}" class="${Nt ? "on" : ""}" aria-label="${kt}${ht ? ` · cấp ${ht}` : ""}"${K ? ` data-tip-skill="${K}" data-tip-level="${ht}" data-tip-hint="Nhấp để gán chiêu; chuột phải để chọn cấp"` : ""}><img src="${Bt}" alt="" draggable="false" onerror="this.replaceWith(Object.assign(document.createElement('small'),{textContent:this.parentNode.getAttribute('aria-label').split(' · ')[0]}))">${K && E(K) ? `<i>${E(K)}</i>` : ""}${Y(K)}</button>`;
    ft.querySelector(".rp-grid").innerHTML =
      (Q === "left" && yt
        ? L(
            0,
            "Đánh thường",
            lt({
              icon: yt.s?.icon,
              id: yt.id,
            }),
            !ct,
          )
        : "") +
        et
          .map((K) =>
            L(
              K.id,
              escapeHtml(label(K.name)),
              lt(K),
              K.id === ct,
              K.use || K.level,
            ),
          )
          .join("") || "<p>Chưa học võ công nào dùng được ở đây.</p>";
    ft.querySelector("b").textContent =
      Q === "right" ? "Chiêu chuột phải" : "Chiêu chuột trái";
  }
  function _t(_) {
    let et = Number(_.dataset.rp);
    ft.hidden = true;
    send("mouseSkill", {
      button: Q,
      skill: et || getState().basicSkill,
    });
  }
  function st(_) {
    if (!ft) {
      ft = document.createElement("div");
      ft.id = "rpick";
      ft.hidden = true;
      ft.innerHTML =
        '<div class="rp-head"><b></b><button type="button" data-rp-x aria-label="Đóng">✕</button></div><div class="rp-grid"></div>';
      document.body.appendChild(ft);
      ft.addEventListener("click", (et) => {
        if (et.target.closest("[data-rp-x]")) {
          ft.hidden = true;
          return;
        }
        if (
          et.target.closest("[data-rp]") &&
          document.body.classList.contains("skill-dragging")
        )
          return;
        let O = et.target.closest("[data-rp]");
        if (O) {
          _t(O);
        }
      });
    }
    ft.hidden = !ft.hidden && Q === _;
    Q = _;
    X = "";
    jt();
  }
  let ot = () => jt(),
    xt = null;
  document.addEventListener(
    "pointerdown",
    (_) => {
      if (_.pointerType !== "mouse" || _.button !== 0) return;
      let et = _.target.closest("#hotbar [data-hb-i]");
      if (et && (et.dataset.kslot || et.dataset.hslot)) {
        let tt = Number(et.dataset.hbI),
          Y = getState()?.player?.hotbar?.[tt];
        if (Y && Y !== -1) {
          xt = {
            from: tt,
            lv: getState()?.player?.hotbarLv?.[tt] || 0,
            value: typeof Y == "string" ? Y.replace(/^i:/, "") : Y,
            x: _.clientX,
            y: _.clientY,
            ghost: null,
            src: et.querySelector("img")?.src || "",
          };
        }
        return;
      }
      let O = _.target.closest("#lvpick [data-lv]");
      if (O) {
        xt = {
          id: A,
          value: A,
          lv: Number(O.dataset.lv),
          x: _.clientX,
          y: _.clientY,
          ghost: null,
          src: O.querySelector("img")?.src || "",
        };
        return;
      }
      let ct = _.target.closest(S);
      if (!ct) return;
      let yt = Number(ct.dataset.kp || ct.dataset.rp || ct.dataset.bookSkill),
        at = findAvailableSkill(getState(), yt);
      if (!(!yt || !at || !(at.level > 0) || at.passive)) {
        xt = {
          id: yt,
          value: yt,
          x: _.clientX,
          y: _.clientY,
          ghost: null,
          src: ct.querySelector("img")?.src || "",
        };
      }
    },
    true,
  );
  addEventListener(
    "pointermove",
    (_) => {
      if (xt) {
        if (!xt.ghost) {
          if (Math.hypot(_.clientX - xt.x, _.clientY - xt.y) < 6) return;
          xt.ghost = document.createElement("img");
          xt.ghost.id = "skill-drag";
          xt.ghost.src = xt.src;
          document.body.appendChild(xt.ghost);
          document.body.classList.add("skill-dragging");
        }
        xt.ghost.style.left = _.clientX - 18 + "px";
        xt.ghost.style.top = _.clientY - 18 + "px";
      }
    },
    true,
  );
  addEventListener(
    "pointerup",
    (_) => {
      let et = xt;
      xt = null;
      if (!et?.ghost) return;
      et.ghost.remove();
      document.body.classList.remove("skill-dragging");
      let O = document.elementsFromPoint(_.clientX, _.clientY),
        ct = O.map((at) => at.closest?.("[data-hb-i]")).find(Boolean);
      if (et.from !== void 0) {
        if (!ct)
          O.some((at) => at.closest?.("#hotbar")) ||
            send("hotbar", {
              slot: et.from,
              value: 0,
            }).then((at) => {
              if (at) {
                toast(`Đã bỏ ô ${(et.from % 8) + 1}`);
              }
            });
        else {
          let at = Number(ct.dataset.hbI);
          if (at !== et.from) {
            let tt = getState()?.player?.hotbar?.[at],
              Y = getState()?.player?.hotbarLv?.[at] || 0;
            send("hotbar", {
              slot: at,
              value: et.value,
            })
              .then(
                (L) =>
                  L &&
                  send("hotbar", {
                    slot: et.from,
                    value:
                      tt && tt !== -1
                        ? typeof tt == "string"
                          ? tt.replace(/^i:/, "")
                          : tt
                        : 0,
                  }),
              )
              .then((L) => {
                if (L && et.lv) {
                  send("hotbarLevel", {
                    slot: at,
                    level: et.lv,
                  });
                }
                if (L && Y) {
                  send("hotbarLevel", {
                    slot: et.from,
                    level: Y,
                  });
                }
              });
          }
        }
      } else if (ct) {
        let at = Number(ct.dataset.hbI);
        send("hotbar", {
          slot: at,
          value: et.id,
        })
          .then(
            (tt) =>
              tt &&
              (et.lv
                ? send("hotbarLevel", {
                    slot: at,
                    level: et.lv,
                  })
                : tt),
          )
          .then((tt) => {
            if (tt) {
              toast(
                `Ô ${(at % 8) + 1}: ${v(et.id)}${et.lv ? ` cấp ${et.lv}` : ""}`,
              );
            }
          });
      }
      let yt = (at) => {
        at.stopPropagation();
        at.preventDefault();
      };
      addEventListener("click", yt, {
        capture: true,
        once: true,
      });
      setTimeout(
        () =>
          removeEventListener("click", yt, {
            capture: true,
          }),
        0,
      );
    },
    true,
  );
  let I = null,
    A = 0,
    B = "",
    j = "right";
  function F() {
    let _ = getState();
    if (!I || I.hidden || !_) return;
    let et = findAvailableSkill(_, A);
    if (!et || !(et.level > 0)) {
      I.hidden = true;
      return;
    }
    let O = JSON.stringify([A, et.level]);
    if (O !== B) {
      B = O;
      I.querySelector("b").textContent = `Chọn kỹ năng · ${label(et.name)}`;
      I.querySelector(".lv-grid").innerHTML = Array.from(
        {
          length: et.level,
        },
        (ct, yt) =>
          `<button type="button" data-lv="${yt + 1}" data-tip-skill="${A}" data-tip-level="${yt + 1}" data-tip-hint="Nhấp để chọn cấp; kéo vào ô 1–8 để gán phím tắt" aria-label="${escapeHtml(label(et.name))} · cấp ${yt + 1}"><img src="${lt(et)}" alt="" draggable="false"><i>${yt + 1}</i></button>`,
      ).join("");
    }
  }
  function J(_, et = "right") {
    if (!I) {
      I = document.createElement("div");
      I.id = "lvpick";
      I.hidden = true;
      I.innerHTML =
        '<div class="rp-head"><b></b><button type="button" data-lv-x aria-label="Đóng">✕</button></div><div class="lv-grid"></div><p class="lv-hint"></p>';
      document.body.appendChild(I);
      I.addEventListener("click", (O) => {
        if (O.target.closest("[data-lv-x]")) {
          I.hidden = true;
          return;
        }
        let ct = O.target.closest("[data-lv]");
        if (!ct || document.body.classList.contains("skill-dragging")) return;
        let yt = findAvailableSkill(getState(), A),
          at = Number(ct.dataset.lv),
          tt = A,
          Y = j;
        if (!yt || !(at > 0 && at <= yt.level)) {
          F();
          return;
        }
        let L = at < yt.level ? at : 0;
        Promise.resolve(
          (yt.use || 0) !== L
            ? send("skillLevel", {
                skill: tt,
                level: L,
              })
            : {},
        )
          .then(
            (K) =>
              K &&
              (yt[Y]
                ? send("mouseSkill", {
                    button: Y,
                    skill: tt,
                  })
                : K),
          )
          .then((K) => {
            if (K) {
              I.hidden = true;
              if (ft) {
                ft.hidden = true;
              }
              toast(
                `${label(yt.name)} · cấp ${at}${yt[Y] ? ` · chuột ${Y === "right" ? "phải" : "trái"}` : ""}`,
              );
            }
          });
      });
      for (let O of [
        "pointerdown",
        "pointerup",
        "pointermove",
        "dblclick",
        "wheel",
      ])
        I.addEventListener(O, (ct) => ct.stopPropagation());
    }
    A = _;
    j = et;
    B = "";
    I.hidden = false;
    I.querySelector(".lv-hint").textContent =
      `Nhấp cấp để gán chiêu chuột ${et === "right" ? "phải" : "trái"}; kéo vào ô 1–8 để gán phím tắt.`;
    F();
  }
  document.addEventListener(
    "contextmenu",
    (_) => {
      let et = _.target.closest?.(`${S},#hotbar [data-kslot]`);
      if (!et) return;
      let O =
          Number(et.dataset.kp || et.dataset.rp || et.dataset.bookSkill || 0) ||
          resolveHotbarSlot(getState(), Number(et.dataset.kslot))?.skill?.id,
        ct = findAvailableSkill(getState(), O);
      if (!(!ct || !(ct.level > 0) || ct.passive)) {
        _.preventDefault();
        _.stopPropagation();
        J(O, et.hasAttribute("data-rp") ? Q : "right");
      }
    },
    true,
  );
  return {
    load: m,
    keyFor: b,
    letterFor: E,
    actionAt: $,
    bind: M,
    open: V,
    useSlot: k,
    openPicker: st,
    refreshPicker: () => {
      ot();
      F();
    },
    openLevels: J,
    quickCast: () => u,
    toggleQuickCast: w,
  };
}
var Ir = null;
var qv = 0;
var Ms = new Map();
var m1 = (i) => {
  Ir?.terminate();
  Ir = null;
  for (let n of Ms.values()) (clearTimeout(n.timer), n.reject(i));
  Ms.clear();
};
function f1(i, n, t, e, o, a) {
  let r;
  try {
    r = new URL(i.currentSrc || i.src, globalThis.location?.href);
  } catch {}
  if (
    typeof Worker === "undefined" ||
    !r ||
    r.origin !== location.origin ||
    !r.pathname.startsWith("/assets/maps/")
  )
    return createImageBitmap(i, n, t, e, o, a);
  if (!Ir) {
    Ir = new Worker(globalThis.__JX2_DIST?.worker || "/client/sheet-worker.js");
    Ir.onmessage = ({ data }) => {
      let s = Ms.get(data.id);
      if (!s) {
        data.bitmap?.close();
        return;
      }
      Ms.delete(data.id);
      clearTimeout(s.timer);
      if (data.error) {
        s.reject(new Error("Radar bitmap"));
      } else {
        s.resolve(data.bitmap);
      }
    };
    Ir.onerror = () => m1(new Error("Radar worker"));
  }
  let l = ++qv;
  return new Promise((d, s) => {
    let p = setTimeout(() => m1(new Error("Radar decode timeout")), 2e4);
    Ms.set(l, {
      resolve: d,
      reject: s,
      timer: p,
    });
    try {
      Ir.postMessage({
        id: l,
        radar: true,
        url: r.href,
        rect: [n, t, e, o],
        options: a,
      });
    } catch (error) {
      Ms.delete(l);
      clearTimeout(p);
      s(error);
    }
  });
}
function qd(i, n, t, e, o, a) {
  let r = n.naturalWidth || n.width,
    l = n.naturalHeight || n.height;
  if (!(o > 0 && a > 0 && r > 0 && l > 0)) return;
  let d = Math.max(0, t),
    s = Math.max(0, e),
    p = Math.min(i.canvas.width, t + o),
    h = Math.min(i.canvas.height, e + a);
  if (!(p <= d || h <= s)) {
    i.drawImage(
      n,
      ((d - t) * r) / o,
      ((s - e) * l) / a,
      ((p - d) * r) / o,
      ((h - s) * l) / a,
      d,
      s,
      p - d,
      h - s,
    );
  }
}
export { f1, qd, Ed, u1, x1, createKeymap };
