import {
  installMoneyStyles,
  formatMoneyText,
  renderMoney,
  renderMoneyInputs,
  readMoneyInputs,
} from "/src/ui/item-helpers.js";
function createGuildPanel({
  send,
  getState,
  text,
  escape: e,
  toast,
  frame,
  chat,
}) {
  installMoneyStyles();
  let l = frame("jxtong", "Bang hội"),
    d = l.querySelector(".jxp-body"),
    s = (b, v = {}) =>
      send("social", {
        action: b,
        data: v,
      }),
    p = 0,
    h = "",
    g = "",
    u = (b) => Number(b || 0).toLocaleString("vi-VN"),
    c = (b) => Math.max(0, Math.ceil(b / 864e5));
  function m() {
    let b = getState();
    if (l.hidden || !b) return;
    let v = b.social?.tong;
    if (!v) return;
    let y = JSON.stringify([p, h, v.tong, v.create]);
    if (y === g) return;
    g = y;
    let tong = v.tong;
    if (!tong) {
      let player = b.player,
        create = v.create,
        N =
          player.level >= create.level &&
          (player.reputation || 0) >= create.credit &&
          player.cash >= create.money;
      d.innerHTML = `<div class="tg-create"><p>Bạn chưa có bang hội.</p>
        <p class="tg-req">Lập bang cần: đẳng cấp ${create.level} (bạn ${player.level}), danh vọng ${create.credit} (bạn ${player.reputation || 0}), ${formatMoneyText(create.money)} (bạn ${formatMoneyText(player.cash)}), một Hội Minh Lệnh Bài và một Càn Khôn phù.</p>
        <label>Tên bang hội <input type="text" maxlength="16" data-name placeholder="2–16 ký tự"></label>
        <button type="button" class="tm-btn" data-act="create" ${N ? "" : "disabled"}>Lập bang</button>
        <p class="tg-note">Bang hội mới trong thời gian thử thách: phải có đủ ${v.tong?.minMember ?? 16} thành viên trong 3 ngày, nếu không sẽ tự giải tán. Mời người khác: bấm chuột phải vào nhân vật của họ rồi chọn Mời vào bang.</p></div>`;
      return;
    }
    let self = tong.self,
      T = (P) => self.rights.includes(P),
      $ = tong.master === self.name;
    if (!tong.members.some((P) => P.name === h)) {
      h = "";
    }
    let M = tong.members.find((P) => P.name === h),
      E = ["Thành viên", "Thông tin", "Thiết lập"]
        .map(
          (P, q) =>
            `<button type="button" data-tab="${q}" class="${p === q ? "on" : ""}">${P}</button>`,
        )
        .join(""),
      S;
    if (p === 0) {
      let P = tong.members
          .map(
            (V) =>
              `<button type="button" class="fr-row${V.name === h ? " on" : ""}" data-pick="${e(V.name)}"><i class="dot${V.online ? " on" : ""}"></i><b>${e(V.name)}</b><small>${e(V.dutyName)}${V.level ? ` · cấp ${V.level}` : ""}${V.online && V.map ? ` · ${e(text(V.map))}` : V.online ? "" : " · rời mạng"}${V.contri ? ` · cống hiến ${V.contri}` : ""}</small></button>`,
          )
          .join(""),
        q = M && M.name !== self.name,
        N = q && M.duty > self.duty,
        D = Object.entries(v.duties)
          .filter(([V]) => Number(V) > 1 && Number(V) > self.duty)
          .map(([V, ft]) => `<option value="${V}">${ft.name}</option>`)
          .join("");
      S = `<div class="fr-list">${P}</div><div class="fr-btns">
        <button type="button" data-act="whisper" ${q ? "" : "disabled"}>Mật đàm</button>
        <button type="button" data-act="team" ${q && M.online ? "" : "disabled"}>Mời tổ đội</button>
        <button type="button" data-act="kick" ${T(6) && N ? "" : "disabled"}>Trục xuất</button></div>
        <div class="fr-btns">${T(4) && D ? `<select data-duty>${D}</select><button type="button" data-act="appoint" ${N ? "" : "disabled"}>Bổ nhiệm</button>` : ""}
        ${$ ? `<button type="button" data-act="demise" ${q ? "" : "disabled"}>Nhường bang chủ</button>` : ""}</div>`;
    } else
      p === 1
        ? (S = `<div class="tg-info"><h3>${e(tong.name)}</h3>
        <dl><dt>Bang chủ</dt><dd>${e(tong.master)}</dd><dt>Đẳng cấp</dt><dd>${tong.trial ? `thử thách (${tong.members.length}/${tong.minMember} thành viên, còn ${c(tong.trialEnds - Date.now())} ngày)` : `${tong.level} (${u(tong.exp)}/${u(tong.next)} kinh nghiệm)`}</dd>
        <dt>Thành viên</dt><dd>${tong.members.length} (${tong.members.filter((P) => P.online).length} đang online)</dd><dt>Quỹ bang</dt><dd>${renderMoney(tong.cash)}</dd>
        <dt>Chức vụ của bạn</dt><dd>${e(v.duties[self.duty]?.name || "")}</dd></dl>
        <p><b>Bang quy:</b> ${e(tong.slogan) || "<i>chưa có</i>"}</p><p><b>Truyền ngôn:</b> ${e(tong.message) || "<i>chưa có</i>"}</p>
        <div class="fr-btns">${renderMoneyInputs("money", 0)}<button type="button" data-act="contribute">Góp quỹ</button></div></div>`)
        : (S = `<div class="tg-info">
        ${T(2) ? `<label>Bang quy <input type="text" maxlength="64" data-slogan value="${e(tong.slogan)}"></label><button type="button" class="tm-btn" data-act="slogan">Đổi bang quy</button>` : ""}
        ${T(3) ? `<label>Truyền ngôn <input type="text" maxlength="200" data-message value="${e(tong.message)}"></label><button type="button" class="tm-btn" data-act="message">Cập nhật truyền ngôn</button>` : ""}
        <div class="fr-btns"><button type="button" data-act="leave" ${$ && tong.members.length > 1 ? "disabled" : ""} title="${$ && tong.members.length > 1 ? "Bang chủ phải nhường ngôi trước" : ""}">Rời bang</button>
        ${T(1) ? '<button type="button" data-act="destroy" class="tg-danger">Giải tán bang hội</button>' : ""}</div></div>`);
    d.innerHTML = `<div class="fr-tabs">${E}</div>${S}`;
  }
  d.addEventListener("click", (b) => {
    let v = b.target.closest("[data-pick],[data-tab],[data-act]");
    if (!v) return;
    let dataset = v.dataset,
      k = getState(),
      C = k?.social?.tong?.tong,
      T = C?.members.find(($) => $.name === h);
    if (dataset.tab) ((p = Number(dataset.tab)), (h = ""));
    else if (dataset.pick !== void 0)
      h = h === dataset.pick ? "" : dataset.pick;
    else
      switch (dataset.act) {
        case "create":
          s("tongCreate", {
            name: d.querySelector("[data-name]")?.value || "",
          });
          break;
        case "whisper":
          if (h) {
            chat()?.whisperTo(h);
            l.hidden = true;
          }
          break;
        case "team":
          if (T?.zid) {
            send("teamInvite", {
              target: T.zid,
            });
          }
          break;
        case "kick":
          if (h && confirm(`Trục xuất ${h} khỏi bang hội?`)) {
            s("tongKick", {
              name: h,
            });
          }
          break;
        case "appoint":
          if (h) {
            s("tongAppoint", {
              name: h,
              duty: Number(d.querySelector("[data-duty]")?.value),
            });
          }
          break;
        case "demise":
          if (h && confirm(`Nhường ngôi bang chủ cho ${h}?`)) {
            s("tongDemise", {
              name: h,
            });
          }
          break;
        case "contribute": {
          let $ = readMoneyInputs(d, "money");
          if ($ > 0) {
            s("tongContribute", {
              money: $,
            });
          }
          break;
        }
        case "slogan":
          s("tongSlogan", {
            text: d.querySelector("[data-slogan]")?.value || "",
          });
          break;
        case "message":
          s("tongMessage", {
            text: d.querySelector("[data-message]")?.value || "",
          });
          break;
        case "leave":
          if (confirm("Rời khỏi bang hội?")) {
            s("tongLeave");
          }
          break;
        case "destroy":
          if (confirm("Giải tán bang hội? Không thể hoàn tác.")) {
            s("tongDestroy");
          }
          break;
      }
    g = "";
    m();
  });
  let f = (b = true) => {
      l.hidden = b ? !l.hidden : false;
      g = "";
      m();
    },
    w = (b) =>
      toast(
        `[${text(b.name)}] Bang chủ ${text(b.master)} · cấp ${b.level} · ${b.members} thành viên (${b.online} online)${b.slogan ? ` · ${text(b.slogan)}` : ""}`,
      );
  return {
    open: f,
    refresh: () => {
      m();
    },
    fromMenu: (b, v) => {
      let y = getState()?.social?.tong?.tong;
      if (b.tong && !y) {
        if (
          confirm(
            `Xin gia nhập bang hội [${text(b.tong)}] qua ${text(b.name)}?`,
          )
        ) {
          s("tongApply", {
            target: v,
          });
        }
      } else {
        if (b.tong) {
          s("tongInfo", {
            target: v,
          }).then((k) => {
            if (k?.tongInfo) {
              w(k.tongInfo);
            }
          });
        } else {
          if (y) {
            s("tongInvite", {
              target: v,
            });
          }
        }
      }
    },
  };
}
var fy = () =>
  globalThis.matchMedia?.("(pointer:fine)").matches
    ? "Ctrl + chuột phải vào một người chơi"
    : "Chọn một người chơi rồi chạm vào khung chân dung của họ";
export { createGuildPanel, fy };
