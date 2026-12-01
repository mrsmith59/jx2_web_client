import { o7, wx, e7, t7, n7 } from "/src/ui/social.js";
function createMasterApprenticePanel({
  frame,
  send,
  getState,
  text,
  escape: o,
  toast,
  whisper = null,
}) {
  if (!document.getElementById("sudo-style")) {
    let st = document.createElement("style");
    st.id = "sudo-style";
    st.textContent = o7;
    document.head.appendChild(st);
  }
  let l = frame("jxsudo", "Sư đồ"),
    d = l.querySelector(".jxp-body"),
    s = document.createElement("div");
  s.className = "sd-foot";
  let p = "",
    h = null,
    g = false,
    u = null,
    c = "",
    m = 0,
    f = () => getState()?.social?.mp || null,
    w = () => Math.floor((getState()?.time || Date.now()) / 1e3),
    x = (st) => o(text(st ?? "")),
    b = () => document.documentElement.dataset.layout || "desktop",
    v = (st, ot = {}) =>
      Promise.resolve(
        send("social", {
          action: st,
          data: ot,
        }),
      ).then(
        () => Q(true),
        () => Q(true),
      ),
    y = (st) => {
      st = Math.max(0, st);
      return `${Math.floor(st / 3600)} giờ ${Math.floor((st % 3600) / 60)} phút ${st % 60} giây`;
    },
    k = (st) => {
      st = Math.max(0, st);
      let ot = Math.floor(st / 86400),
        xt = Math.floor((st % 86400) / 3600);
      return ot
        ? `${ot} ngày ${xt} giờ`
        : `${xt} giờ ${Math.floor((st % 3600) / 60)} phút`;
    },
    C = (st) => (st.online ? 0 : w() - (st.logout || 0)),
    T = (st) =>
      st.online
        ? '<em class="on">(lên mạng)</em>'
        : C(st) >= wx
          ? "<em>(rời mạng trên 7 ngày)</em>"
          : "<em>(rời mạng)</em>",
    $ = (st, ot, xt = false) =>
      `<span class="sd-chip${xt ? " g" : ""}">${st}${ot === "" ? "" : `<b>${ot}</b>`}</span>`,
    M = (st, ot, xt = "", I = false) =>
      `<button type="button" class="sd-bt ${xt}" data-act="${st}"${I ? " disabled" : ""}>${ot}</button>`;
  function E(st) {
    let ot = getState()?.player?.name;
    if (p === "m" && st.master)
      return {
        kind: "m",
        row: st.master,
        self: st.role === 1,
      };
    if (p[0] === "p") {
      let xt = st.list?.[+p.slice(1)];
      if (xt)
        return {
          kind: "p",
          row: xt,
          self: st.role === 2 && xt.name === ot,
        };
    }
    if (p[0] === "e") {
      let xt = st.ever?.[+p.slice(1)];
      if (xt)
        return {
          kind: "e",
          row: xt,
          self: false,
        };
    }
    return null;
  }
  function S(st) {
    let ot = getState()?.player?.name,
      master = st.master,
      I = (B, j, F, J) =>
        `<button type="button" class="sd-r${J ? " sub" : ""}${p === B ? " on" : ""}" data-row="${B}" aria-pressed="${p === B}"><b><strong>${x(j.name)}</strong>${j.name === ot ? "<small>(bạn)</small>" : ""}</b><i>${j.level || "–"}</i><span>${F}${j.name === ot ? "" : T(j)}</span></button>`,
      A =
        '<div class="sd-list"><div class="sd-th"><span>Tên</span><span>Cấp</span><span>Trạng thái</span></div>';
    A += I("m", master, `Sư phụ thụ nghiệp cấp ${master.tlevel}`, false);
    (st.list || []).forEach((B, j) => {
      A += I(
        "p" + j,
        B,
        B.official ? "Đệ tử chính thức" : "Đệ tử tạm thời",
        true,
      );
    });
    (st.ever || []).forEach((B, j) => {
      A += `<button type="button" class="sd-r sub${p === "e" + j ? " on" : ""}" data-row="e${j}" aria-pressed="${p === "e" + j}"><b><strong>${x(B.name)}</strong></b><i>–</i><span>${e7[B.kind] || ""}<em>(được nhận ${B.a1 + B.a2} bổng lộc)</em></span></button>`;
    });
    return A + "</div>";
  }
  function P(st, ot) {
    if (!ot)
      return `<p class="sd-note">${st.role ? "Bấm vào một tên để chọn thao tác." : ""}</p>`;
    if (ot.kind === "e") {
      let B = w(),
        j = (F, J, _) =>
          M(
            "fund" + F,
            `Nhận bổng lộc ${F ? "Nhị" : "Nhất"} Bút ${J}${J && _ > B ? ` (còn ${k(_ - B)})` : ""}`,
            "gold",
            !J || _ > B,
          );
      return `<div class="sd-act">${j(0, ot.row.a1, ot.row.t1)}${j(1, ot.row.a2, ot.row.t2)}</div>`;
    }
    let xt = "";
    if (!ot.self && whisper) {
      xt += M("whisper", "Chat mật");
    }
    xt += M("detail", "Xem chi tiết");
    let I = st.role === 1 && ot.kind === "p",
      A = st.role === 2 && ot.kind === "m";
    if (I || A) {
      xt += M("go", "Truyền tống", "", !ot.row.online);
    }
    if (I) {
      xt +=
        M("call", "Kêu gọi", "", !ot.row.online || !ot.row.official) +
        M("kick", "Trục xuất sư môn", "red");
    }
    if (A) {
      xt += M("betray", "Phản bội sư môn", "red");
    }
    return `<div class="sd-act">${xt}</div>`;
  }
  function q(st) {
    let ot = st.row,
      xt = (A, B) => `<div class="sd-kv"><span>${A}</span><b>${B}</b></div>`,
      I =
        `<div class="sd-card"><h4>${x(ot.name)}</h4>` +
        xt("Cấp:", ot.level || "–") +
        xt("Giới tính:", ot.sex === 1 ? "Nam" : ot.sex === 2 ? "Nữ" : "–") +
        xt("Môn phái:", o(ot.faction || "Vô môn phái"));
    if (st.kind === "m") {
      I +=
        xt("Điểm sư đức:", ot.moral) +
        xt("Thụ nghiệp:", `cấp ${ot.tlevel}`) +
        xt("Đệ tử hiện có:", `${ot.count} / ${ot.max}`) +
        xt("Đệ tử xuất sư:", ot.grads);
    }
    return I + "</div>";
  }
  function N(st) {
    let task = st.task,
      xt = task && t7[task.kind],
      I = `<div class="sd-card"><h4>Nhiệm vụ Sư đồ<span${task ? ` data-until="${task.end}"` : ""}>${task ? `Còn có tác dụng trong ${y(task.end - w())}` : "Chưa thông báo Nhiệm vụ Sư đồ"}</span></h4><div class="sd-kv"><span>Nội dung:</span><b>${xt ? xt[0] : "Chưa"}</b></div><div class="sd-kv"><span>Phần thưởng:</span><b>${xt ? xt[1] : "Chưa"}</b></div>`;
    if (xt) {
      I += `<p class="sd-note">${n7}</p>`;
    }
    if (st.role === 1)
      (task &&
        (I += `<p class="sd-note">Đệ tử đã nhận: ${task.taken} / ${task.places}. Điểm Sư đồ: ${st.point}, đã đổi miễn phí ${st.change} / ${st.free}.</p>`),
        (I += M("publish", "Thông báo nhiệm vụ", task ? "" : "gold", !!task)));
    else {
      let A = (B, j) =>
        j
          ? `<div class="sd-pg"><span>${B}</span><div class="sd-bar"><i style="width:${Math.min(100, Math.round((100 * j[0]) / Math.max(1, j[1])))}%"></i></div><b>${j[0]}/${j[1]}</b></div>`
          : "";
      if (task?.done) {
        I += '<p class="sd-note">Bạn đã hoàn thành Nhiệm vụ Sư đồ.</p>';
      } else {
        if (task?.mine) {
          I += A(xt ? xt[2] : "", task.own) + A("Thương hội", task.trade);
        }
      }
      if (!st.official) {
        I +=
          '<p class="sd-note">Đệ tử tạm thời không được nhận Nhiệm vụ Sư đồ.</p>';
      }
      I += M(
        "take",
        task?.mine ? "Đã nhận nhiệm vụ" : "Nhận nhiệm vụ",
        task && !task.mine && st.official ? "gold" : "",
        !task || task.mine || !st.official,
      );
    }
    return I + "</div>";
  }
  function D(st) {
    return u !== null
      ? '<div class="sd-card"><h4>Sư huấn</h4><input class="sd-in" maxlength="80" aria-label="Sư huấn"><div class="sd-act">' +
          M("wordsOk", "Xác nhận đổi", "gold") +
          M("wordsNo", "Hủy bỏ") +
          "</div></div>"
      : `<div class="sd-card"><h4>Sư huấn</h4><div class="sd-kv"><b>${st.words ? x(st.words) : '<span style="width:auto">Chưa có sư huấn.</span>'}</b></div>${st.role === 1 ? `<div class="sd-act">${M("words", "Đổi sư huấn")}</div>` : ""}</div>`;
  }
  function V(st) {
    if (!st.recv) return "";
    let ot = w(),
      xt = (st.wants || []).filter((I) => I.until > ot);
    return (
      '<div class="sd-card"><h4>Danh sách người chơi chuẩn bị bái sư</h4>' +
      (xt.length
        ? xt
            .map(
              (I, A) =>
                `<div class="sd-wr"><b>${x(I.name)}</b><i>cấp ${I.level} · còn ${Math.max(1, Math.ceil((I.until - ot) / 60))} phút</i>${M("invite" + A, "Nhận làm đồ đệ", "gold", !I.online)}</div>`,
            )
            .join("")
        : '<p class="sd-note">Chưa có ai phát tin bái sư.</p>') +
      "</div>"
    );
  }
  function ft(st) {
    let ot = "";
    if (st?.role === 1) {
      ot += `<label class="sd-ck"><input type="checkbox" data-recv${st.recv ? " checked" : ""}>Bắt đầu thâu nạp đồ đệ</label>`;
    }
    if (st?.bow) {
      ot += M(
        "bow",
        st.bow === "out" ? "Bái sư để xuất sư" : "Bái sư",
        "gold grow",
      );
    }
    let xt = st?.role === 1 || st?.bow;
    return (
      ot +
      M(
        "help",
        xt && b() !== "desktop" ? "Thuyết minh" : "Thuyết minh hướng dẫn",
        xt ? "" : "grow",
      )
    );
  }
  function Q(st = false) {
    if (l.hidden) return;
    let ot = f(),
      xt = b(),
      I = JSON.stringify([
        ot,
        p,
        h?.text,
        g,
        u !== null,
        xt,
        Math.floor(w() / 30),
      ]);
    if (!st && (I === c || u !== null)) {
      X();
      return;
    }
    c = I;
    let A = [
      d.scrollTop,
      ...[...d.querySelectorAll(".sd-col")].map((j) => j.scrollTop),
    ];
    if (!ot?.role)
      ((p = ""),
        (h = null),
        (d.innerHTML =
          '<div class="sd-col"><div class="sd-card"><h4>Chưa có quan hệ sư đồ</h4><div class="sd-kv"><span>Thu đồ đệ:</span><b>đạt cấp 75, đến Quốc Tử Giám ở Biện Kinh đăng ký.</b></div><div class="sd-kv"><span>Bái sư:</span><b>dùng Thiệp bái sư trong hành trang để phát tin bái sư, chờ sư phụ mời.</b></div></div></div>'));
    else {
      let j = E(ot);
      if (!j) {
        p = "";
        h = null;
        g = false;
      }
      let master = ot.master,
        J =
          ot.role === 1
            ? $("Thụ nghiệp cấp", master.tlevel, true) +
              $("Điểm sư đức", master.moral) +
              $("Điểm Sư đồ", ot.point) +
              $("Đệ tử", `${master.count}/${master.max}`) +
              $("Xuất sư", master.grads)
            : $(ot.official ? "Đệ tử chính thức" : "Đệ tử tạm thời", "", true) +
              $("Sư phụ", x(master.name)),
        _ = h
          ? `<div class="sd-cf"><span>${h.text}</span><div>${M("yes", "Đồng ý", "gold grow")}${M("no", "Hủy bỏ", "grow")}</div></div>`
          : "";
      d.innerHTML = `<div class="sd-col"><div class="sd-sum">${J}</div>${S(ot)}${_ || P(ot, j)}${g && j && j.kind !== "e" ? q(j) : ""}${V(ot)}</div><div class="sd-col">${N(ot)}${D(ot)}</div>`;
      if (u !== null) {
        let et = d.querySelector(".sd-in");
        et.value = u;
        et.focus();
      }
    }
    s.innerHTML = ft(ot);
    let B = d.querySelectorAll(".sd-col");
    if (xt === "phone-portrait" || B.length < 2) {
      l.appendChild(s);
    } else {
      B[1].appendChild(s);
    }
    d.scrollTop = A[0];
    d.querySelectorAll(".sd-col").forEach((j, F) => {
      j.scrollTop = A[F + 1] || 0;
    });
  }
  function X() {
    let st = d.querySelector("[data-until]");
    if (st) {
      st.textContent = `Còn có tác dụng trong ${y(+st.dataset.until - w())}`;
    }
  }
  let lt = (st) =>
    st ? "Tiêu hao 99 sư đồ phù chỉ" : "Không tiêu hao sư đồ phù chỉ";
  function jt(st) {
    let ot = f();
    if (!ot) return;
    let xt = ot.role ? E(ot) : null,
      I = xt ? `<b>${x(xt.row.name)}</b>` : "",
      A = (B, j) => {
        h = {
          text: B,
          run: j,
        };
        Q(true);
      };
    if (st === "yes") {
      let B = h?.run;
      h = null;
      if (B) {
        B();
      } else {
        Q(true);
      }
      return;
    }
    if (st === "no") {
      h = null;
      Q(true);
      return;
    }
    if (st === "help") {
      v("mpHelp");
      return;
    }
    if (st === "bow") {
      v("mpBow");
      return;
    }
    if (st === "publish") {
      v("mpPublish");
      return;
    }
    if (st === "take") {
      v("mpTask");
      return;
    }
    if (st === "words") {
      u = text(ot.words || "");
      Q(true);
      return;
    }
    if (st === "wordsNo") {
      u = null;
      Q(true);
      return;
    }
    if (st === "wordsOk") {
      let B = (d.querySelector(".sd-in")?.value ?? "").trim();
      u = null;
      v("mpWords", {
        text: B,
      });
      return;
    }
    if (st.startsWith("invite")) {
      let B = (ot.wants || []).filter((j) => j.until > w())[+st.slice(6)];
      if (B) {
        v("mpInvite", {
          name: B.name,
        });
      }
      return;
    }
    if (xt) {
      if (st === "whisper") {
        whisper?.(text(xt.row.name));
        l.hidden = true;
        return;
      }
      if (st === "detail") {
        g = !g;
        Q(true);
        return;
      }
      if (st === "go")
        A(`Xác nhận di chuyển đến ${I} không?`, () =>
          v("mpTransfer", {
            name: xt.row.name,
          }),
        );
      else if (st === "call")
        v("mpSummon", {
          name: xt.row.name,
        });
      else if (st === "kick")
        A(
          `Xác nhận trục xuất ${I} sư môn không? (${lt(xt.row.official && C(xt.row) < wx)}, tự bỏ đi bổng lộc chưa nhận)`,
          () =>
            v("mpKick", {
              name: xt.row.name,
            }),
        );
      else if (st === "betray")
        A(
          `Xác nhận phản bội sư môn không? (${lt(ot.official && C(xt.row) < wx)}, bổng lộc mà sư phụ chưa nhận đều bị hủy bỏ)`,
          () => v("mpBetray"),
        );
      else if (st === "fund0" || st === "fund1") {
        let B = +st.slice(4);
        A(`Xác nhận nhận ${B ? "đệ nhị" : "đệ nhất"} bút bổng lộc chứ?`, () =>
          v("mpFund", {
            name: xt.row.name,
            which: B,
          }),
        );
      }
    }
  }
  l.addEventListener("click", (st) => {
    let ot = st.target.closest("[data-row]");
    if (ot) {
      p = p === ot.dataset.row ? "" : ot.dataset.row;
      h = null;
      g = false;
      Q(true);
      return;
    }
    let xt = st.target.closest("[data-act]");
    if (xt && !xt.disabled) {
      jt(xt.dataset.act);
    }
  });
  l.addEventListener("change", (st) => {
    if (st.target.matches("[data-recv]")) {
      v("mpRecv", {
        on: st.target.checked,
      });
    }
  });
  l.addEventListener("input", (st) => {
    if (st.target.matches(".sd-in")) {
      u = st.target.value;
    }
  });
  l.addEventListener("keydown", (st) => {
    if (st.target.matches(".sd-in")) {
      st.stopPropagation();
      if (st.key === "Enter") {
        jt("wordsOk");
      } else {
        if (st.key === "Escape") {
          jt("wordsNo");
        }
      }
    }
  });
  function _t() {
    l.hidden = true;
    clearInterval(m);
    m = 0;
    h = null;
    u = null;
  }
  l.querySelector(".jxp-x").onclick = _t;
  return {
    open(st = true) {
      if (st && !l.hidden) {
        _t();
        return;
      }
      if (!f() && !getState()?.social) {
        toast?.("Chưa vào game");
        return;
      }
      l.hidden = false;
      c = "";
      Q(true);
      if (!m) {
        m = setInterval(() => Q(), 1e3);
      }
    },
    close: _t,
    isOpen: () => !l.hidden,
    refresh: () => Q(),
    el: l,
  };
}
var JXBATTLE_STYLE = `
#jxbattle{position:fixed;top:250px;right:8px;z-index:13;display:flex;flex-direction:column;gap:5px;box-sizing:border-box;width:218px;padding:7px 9px 8px;
  border-radius:10px;background:rgb(12 13 16 / .62);border:1px solid rgb(255 255 255 / .08);pointer-events:none;
  font:600 12px/1.25 var(--lg-font, system-ui, sans-serif);text-shadow:0 1px 2px #000}
#jxbattle:empty{display:none}
.jx-gauges .tg{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;row-gap:3px;align-items:baseline}
.jx-gauges .tg span{color:#ffff80;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.jx-gauges .tg em{font-style:normal;color:#fff;font-variant-numeric:tabular-nums;font-weight:500}
.jx-gauges .tg b{grid-column:1 / -1;display:block;height:3px;border-radius:2px;background:rgb(255 255 255 / .10);overflow:hidden}
.jx-gauges .tg b i{display:block;height:100%;transform-origin:left;background:rgb(40 110 255 / .9);transition:transform 1s linear}
#jxbattle.small{width:170px;padding:5px 7px 6px;gap:4px;font-size:11px}
#jxbattle-score .jx-gauges{display:grid;gap:5px}
#jxbattle-score .jx-gauges:empty{display:none}
#jxbattle-score .tg:is(.s5,.s6) span{white-space:normal}
#jxbattle-score .tg:is(.s5,.s6) :is(em,b){display:none}`;
var r7 = new Set([881, 882, 883, 884, 900]);
var s7 = {
  1: "Chuẩn bị chiến:",
  2: "Phe Tống:",
  3: "Phe Liêu:",
  4: "Chiến đấu:",
  5: "Điểm Tống:",
  6: "Điểm Liêu:",
  7: "Kết thúc còn:",
};
export { JXBATTLE_STYLE, r7, s7, createMasterApprenticePanel };
