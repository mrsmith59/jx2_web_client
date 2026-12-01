/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import {
  ICONS,
  BODY_TYPES,
  lookPicture,
  ACCOUNT_ERRORS,
} from "/src/auth/portal.js";
import { characterPicture } from "/src/engine/assets-renderer.js";
var escapeCharacterHtml = (i) =>
  String(i ?? "").replace(
    /[&<>"']/g,
    (n) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[n],
  );
var FACTION_ROUTES = [
  ["Thiếu Lâm", "Tục gia", 2],
  ["Thiếu Lâm", "Thiền tông", 3],
  ["Thiếu Lâm", "Võ tăng", 4],
  ["Võ Đang", "Đạo gia", 14],
  ["Võ Đang", "Tục gia", 15],
  ["Nga My", "Phật gia", 8],
  ["Nga My", "Tục gia", 9],
  ["Cái Bang", "Tịnh y", 11],
  ["Cái Bang", "Ô y", 12],
  ["Đường Môn", "Nhánh 6", 6],
  ["Đường Môn", "Nhánh 31", 31],
  ["Dương Môn", "Thương kỵ", 17],
  ["Dương Môn", "Cung kỵ", 18],
  ["Ngũ Độc", "Hiệp độc", 20],
  ["Ngũ Độc", "Cổ sư", 21],
  ["Côn Lôn", "Thiên Sơn", 23],
  ["Côn Lôn", "Nhánh 32", 32],
  ["Minh Giáo", "Thánh chiến", 25],
  ["Minh Giáo", "Trấn binh", 26],
  ["Minh Giáo", "Huyết nhẫn", 27],
  ["Vô Song", "Nhánh 29", 29],
  ["Vô Song", "Nhánh 30", 30],
];
var normalizeFactionName = (i) =>
  String(i || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .trim()
    .toLowerCase();
function characterRouteId(i) {
  let n = i.routeId ?? (typeof i.route == "number" ? i.route : null);
  if (n != null && FACTION_ROUTES.some((o) => o[2] === Number(n)))
    return Number(n);
  let t = normalizeFactionName(i.faction),
    e = normalizeFactionName(i.route);
  return (
    FACTION_ROUTES.find(
      ([o, a]) =>
        normalizeFactionName(o) === t && normalizeFactionName(a) === e,
    )?.[2] || 0
  );
}
function renderCharacterSchoolIcon(i) {
  let n = `/assets/ui/hud-redraw/party-routes/route-${characterRouteId(i)}-large`;
  return `<img class="cs-school-icon" src="${n}.webp" srcset="${n}@2x.webp 2x, ${n}@3x.webp 3x" alt="" draggable="false" style="width:84%;height:84%;object-fit:contain;filter:drop-shadow(0 1px 3px #0008)">`;
}
var CHARACTER_ERRORS = {
  CHAR_LIMIT: "Đã đủ số nhân vật, hãy xóa bớt trước khi khôi phục.",
  INVALID_CHARACTER: "Nhân vật này không còn để khôi phục.",
};
var RESTORE_CHARACTER_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5H15a4.5 4.5 0 0 1 0 9h-4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M10 3.5 5.5 7.5 10 11.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
var formatCharacterTimestamp = (i) => {
  if (!i) return "";
  let n = new Date(i * 1e3),
    t = (e) => String(e).padStart(2, "0");
  return `${n.getFullYear()}-${t(n.getMonth() + 1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`;
};
var CharacterHub = class {
  constructor({ request, onEnterWorld, onLogout }) {
    this.request = request;
    this.onEnterWorld = onEnterWorld;
    this.onLogout = onLogout;
    this.container = null;
    this.characters = [];
    this.maxChars = 3;
    this.username = null;
    this.csrf = null;
    this.selectedIndex = 0;
    this.mode = "select";
  }
  init() {
    if (document.getElementById("char-hub")) {
      this.container = document.getElementById("char-hub");
      return;
    }
    let n = document.createElement("div");
    n.id = "char-hub";
    n.className = "char-hub-overlay";
    n.hidden = true;
    document.body.appendChild(n);
    this.container = n;
    document.addEventListener("keydown", (t) => {
      if (
        n.hidden ||
        this.mode !== "select" ||
        t.target.closest?.("input, textarea, select") ||
        !n.querySelector(".cs-modal")?.hidden
      )
        return;
      let e = this.characters.map((a) => a.index),
        o = e.indexOf(this.selectedIndex);
      if ((t.key === "ArrowDown" || t.key === "ArrowUp") && e.length) {
        t.preventDefault();
        this.selectCard(
          e[(o + (t.key === "ArrowDown" ? 1 : e.length - 1)) % e.length],
        );
      } else {
        if (t.key === "Enter" && !t.target.closest?.("button")) {
          t.preventDefault();
          this.enterGame(this.selectedIndex);
        }
      }
    });
  }
  show({ characters = [], maxChars = 3, username = null, csrf = null }) {
    this.init();
    this.characters = characters;
    this.maxChars = maxChars;
    this.username = username;
    this.csrf = csrf;
    let a = characters.find((r) => r.active);
    this.selectedIndex = a ? a.index : (characters[0]?.index ?? 0);
    this.mode = characters.length === 0 ? "create" : "select";
    this.latestState = null;
    this.render();
    this.container.hidden = false;
  }
  hide() {
    if (this.container) {
      this.container.hidden = true;
    }
  }
  render() {
    if (this.container) {
      if (this.mode === "create") {
        this.renderCreateView();
      } else {
        this.renderSelectView();
      }
    }
  }
  renderSelectView() {
    let n = [];
    for (let e = 0; e < this.maxChars; e++)
      n.push(this.characters.find((o) => o.index === e) || null);
    let t = this.selected();
    this.container.innerHTML = `
      <div class="cs-scene">
        <div class="cs-topleft">
          <div class="cs-age"><span class="cs-age-badge">18<sup>+</sup></span><p>Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe</p></div>
          <button type="button" id="hub-btn-logout" class="cs-round-btn" title="Trở về màn hình đăng nhập">
            <span class="cs-round-ico">${RESTORE_CHARACTER_ICON}</span><span class="cs-round-label">Trở về</span>
          </button>
        </div>

        <div class="cs-stage" aria-hidden="true">
          <div class="cs-platform"><i class="cs-glow"></i><i class="cs-motes"><b></b><b></b><b></b><b></b><b></b><b></b></i></div>
          <div class="cs-figure"><img class="cs-body" alt="" hidden></div>
          ${t ? `<div class="cs-plate"><b>${escapeCharacterHtml(t.name)}</b><span>${escapeCharacterHtml(t.faction || "Vô môn phái")} · Cấp ${t.level}</span></div>` : ""}
        </div>

        <div class="cs-side"><aside class="cs-panel">
          <div class="cs-head"><i class="cs-diamond"></i><h2>Chọn nhân vật</h2><i class="cs-diamond"></i></div>
          <div class="cs-list">
            ${n
              .map((e, o) =>
                e
                  ? `
              <button type="button" class="cs-card ${e.index === this.selectedIndex ? "active" : ""}" data-index="${e.index}">
                <span class="cs-portrait" data-route="${characterRouteId(e)}" role="img" aria-label="${escapeCharacterHtml([e.faction || "Vô môn phái", e.route].filter(Boolean).join(" · "))}" style="background-size:100%;background-position:center">${renderCharacterSchoolIcon(e)}</span>
                <span class="cs-info">
                  <b class="cs-name">${escapeCharacterHtml(e.name)}</b>
                  <span class="cs-faction">${escapeCharacterHtml(e.faction || "Vô môn phái")}${e.route ? ` · ${escapeCharacterHtml(e.route)}` : ""} · <span class="cs-level">Cấp ${e.level}</span></span>
                  <span class="cs-time">${formatCharacterTimestamp(e.lastLogin)}</span>
                </span>
              </button>`
                  : `
              <div class="cs-slot-empty">
                <button type="button" class="cs-plus" data-create-slot="${o}" title="Tạo nhân vật mới" aria-label="Tạo nhân vật mới">${ICONS.plus}<span>Tạo nhân vật mới</span></button>
              </div>`,
              )
              .join("")}
          </div>
          <div class="cs-actions">
            <button type="button" class="cs-link" data-act="restore">${ICONS.undo}<span>Khôi phục</span></button>
            <button type="button" class="cs-link cs-danger" data-act="delete" ${t ? "" : "disabled"}>${ICONS.trash}<span>Xóa nhân vật</span></button>
          </div>
        </aside>
        <button type="button" class="cs-gold" data-act="enter" ${t ? "" : "disabled"}>Vào game</button></div>

        <div id="hub-alert" class="hub-alert cs-alert" hidden></div>
        <div class="cs-modal" hidden></div>
      </div>
    `;
    this.bindSelectEvents();
    this.drawSelected();
  }
  selected() {
    return this.characters.find((n) => n.index === this.selectedIndex) || null;
  }
  drawSelected() {
    let n = this.selected(),
      t = this.container.querySelector(".cs-body");
    if (!t) return;
    if (!n?.preview) {
      t.hidden = true;
      return;
    }
    let index = n.index;
    characterPicture(n.preview).then((o) => {
      if (!(!o || this.selectedIndex !== index || !t.isConnected)) {
        t.src = o;
        t.hidden = false;
        t.classList.remove("cs-enter");
        t.offsetWidth;
        t.classList.add("cs-enter");
      }
    });
  }
  renderCreateView() {
    let n = this.characters.length > 0,
      t = BODY_TYPES[0];
    this.container.innerHTML = `
      <div class="cs-scene cs-create">
        <div class="cs-topleft">
          <div class="cs-age"><span class="cs-age-badge">18<sup>+</sup></span><p>Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe</p></div>
          ${
            n
              ? `<button type="button" id="btn-back-hub" class="cs-round-btn" title="Quay lại danh sách nhân vật">
            <span class="cs-round-ico">${RESTORE_CHARACTER_ICON}</span><span class="cs-round-label">Quay lại</span>
          </button>`
              : ""
          }
        </div>

        <div class="cs-stage" aria-hidden="true">
          <div class="cs-platform"><i class="cs-glow"></i></div>
          <div class="cs-figure"><img class="cs-body" alt="" hidden></div>
        </div>

        <div class="cs-side"><aside class="cs-panel create-panel">
          <div class="cs-head"><h2>Tạo nhân vật</h2></div>
          <div id="hub-alert" class="hub-alert" hidden></div>
          <form id="form-create-char" class="create-char-form">
            <div class="form-field">
              <label for="new-char-name">Tên nhân vật</label>
              <div class="input-wrap">
                <span class="field-icon">${ICONS.pen}</span>
                <input type="text" id="new-char-name" name="name" maxlength="24" required
                  placeholder="Ví dụ: Độc Cô Cầu Bại" autocomplete="off" spellcheck="false">
              </div>
              <small class="field-hint">1–24 chữ hoặc số, hiện trên đầu nhân vật.</small>
            </div>

            <div class="form-field">
              <label>Dáng nhân vật</label>
              <div class="look-grid-select" role="radiogroup" aria-label="Dáng nhân vật">
                ${BODY_TYPES.map(
                  (e, o) => `
                  <label class="look-card ${o === 0 ? "selected" : ""}" title="${e.label}: ${e.desc}">
                    <input type="radio" name="new-look" value="${o}" ${o === 0 ? "checked" : ""}>
                    <span class="look-pic"><img alt="" draggable="false" data-look="${o}" hidden></span>
                    <span class="look-card-title">${e.label}</span>
                  </label>
                `,
                ).join("")}
              </div>
              <p class="look-desc-line"><b>${t.label}</b> · ${t.desc}</p>
            </div>

            <div class="create-actions">
              <button type="submit" class="cs-gold" id="btn-submit-create">Tạo nhân vật và vào game</button>
              ${n ? '<button type="button" id="btn-cancel-create" class="cs-link">Hủy</button>' : ""}
            </div>
          </form>
        </aside></div>
      </div>
    `;
    this.bindCreateEvents();
    this.container.querySelectorAll(".look-pic img[data-look]").forEach((e) =>
      lookPicture(Number(e.dataset.look)).then((o) => {
        if (o && e.isConnected) {
          e.src = o;
          e.hidden = false;
        }
      }),
    );
    this.drawLook(0);
  }
  drawLook(lookShown) {
    let t = this.container.querySelector(".cs-create .cs-body");
    if (t) {
      this.lookShown = lookShown;
      lookPicture(lookShown).then((e) => {
        if (!(!e || this.lookShown !== lookShown || !t.isConnected)) {
          t.src = e;
          t.hidden = false;
          t.classList.remove("cs-enter");
          t.offsetWidth;
          t.classList.add("cs-enter");
        }
      });
    }
  }
  bindSelectEvents() {
    this.container.querySelectorAll(".cs-card").forEach((n) => {
      let t = Number(n.dataset.index);
      n.addEventListener("click", () => this.selectCard(t));
      n.addEventListener("dblclick", () => this.enterGame(t));
    });
    this.container.querySelectorAll("[data-create-slot]").forEach((n) => {
      n.addEventListener("click", () => {
        this.mode = "create";
        this.render();
      });
    });
    this.container
      .querySelector('[data-act="enter"]')
      ?.addEventListener("click", () => this.enterGame(this.selectedIndex));
    this.container
      .querySelector('[data-act="delete"]')
      ?.addEventListener("click", () =>
        this.deleteCharacter(this.selectedIndex),
      );
    this.container
      .querySelector('[data-act="restore"]')
      ?.addEventListener("click", () => this.showRestore());
    this.container
      .querySelector("#hub-btn-logout")
      ?.addEventListener("click", () => {
        if (
          confirm("Trở về màn hình đăng nhập? Tài khoản sẽ được đăng xuất.")
        ) {
          this.handleLogout();
        }
      });
  }
  bindCreateEvents() {
    let n = this.container.querySelectorAll(".look-card"),
      t = this.container.querySelector(".look-desc-line");
    n.forEach((r) => {
      r.addEventListener("click", () => {
        n.forEach((s) => s.classList.remove("selected"));
        r.classList.add("selected");
        let l = Number(r.querySelector("input")?.value) || 0,
          d = BODY_TYPES[l];
        if (t && d) {
          t.innerHTML = `<b>${d.label}</b> · ${d.desc}`;
        }
        if (l !== this.lookShown) {
          this.drawLook(l);
        }
      });
    });
    let e = this.container.querySelector("#btn-back-hub");
    if (e) {
      e.addEventListener("click", () => {
        this.mode = "select";
        this.render();
      });
    }
    let o = this.container.querySelector("#btn-cancel-create");
    if (o) {
      o.addEventListener("click", () => {
        this.mode = "select";
        this.render();
      });
    }
    let a = this.container.querySelector("#form-create-char");
    if (a) {
      a.addEventListener("submit", async (r) => {
        r.preventDefault();
        await this.handleCreateCharacter();
      });
    }
  }
  selectCard(selectedIndex) {
    if (selectedIndex !== this.selectedIndex) {
      this.selectedIndex = selectedIndex;
      this.container
        .querySelectorAll(".cs-card")
        .forEach((t) =>
          t.classList.toggle(
            "active",
            Number(t.dataset.index) === selectedIndex,
          ),
        );
      this.clearAlert();
      this.drawSelected();
    }
  }
  post(n) {
    return this.request("/api/characters", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(this.csrf
          ? {
              "x-jx2-csrf": this.csrf,
            }
          : {}),
      },
      body: JSON.stringify(n),
    });
  }
  async showRestore() {
    this.clearAlert();
    let n = this.container.querySelector(".cs-modal");
    if (!n) return;
    let t = [];
    try {
      t =
        (
          await this.post({
            action: "deleted",
          })
        ).deleted || [];
    } catch (error) {
      return this.showAlert(
        ACCOUNT_ERRORS[error.message] ||
          error.message ||
          "Không thể tải danh sách.",
      );
    }
    let e = this.characters.length >= this.maxChars;
    n.innerHTML = `
      <div class="cs-modal-card">
        <div class="cs-head"><i class="cs-diamond"></i><h2>Khôi phục nhân vật</h2><i class="cs-diamond"></i></div>
        ${e ? `<p class="cs-modal-note">Đã đủ ${this.maxChars} nhân vật. Hãy xóa bớt một nhân vật trước khi khôi phục.</p>` : ""}
        <div class="cs-modal-list">
          ${
            t.length
              ? t
                  .map(
                    (o) => `
            <div class="cs-modal-row">
              <span><b>${escapeCharacterHtml(o.name)}</b><small>cấp ${o.level}${o.deletedAt ? ` · xóa lúc ${formatCharacterTimestamp(Math.floor(o.deletedAt / 1e3))}` : ""}</small></span>
              <button type="button" class="cs-jade small" data-restore="${o.id}" ${e ? "disabled" : ""}>Khôi phục</button>
            </div>`,
                  )
                  .join("")
              : '<p class="cs-modal-note">Không có nhân vật nào đã xóa.</p>'
          }
        </div>
        <button type="button" class="cs-gold small" data-close>Đóng</button>
      </div>`;
    n.hidden = false;
    n.querySelector("[data-close]").onclick = () => {
      n.hidden = true;
    };
    n.onclick = (o) => {
      if (o.target === n) {
        n.hidden = true;
      }
    };
    n.querySelectorAll("[data-restore]").forEach((o) =>
      o.addEventListener("click", async () => {
        o.disabled = true;
        try {
          let a = await this.post({
            action: "restore",
            id: Number(o.dataset.restore),
          });
          if (a.characters) {
            this.characters = a.characters;
          }
          this.selectedIndex =
            this.characters[this.characters.length - 1]?.index ??
            this.selectedIndex;
          this.render();
        } catch (error) {
          o.disabled = false;
          n.hidden = true;
          this.showAlert(
            ACCOUNT_ERRORS[error.message] ||
              CHARACTER_ERRORS[error.message] ||
              error.message ||
              "Không thể khôi phục.",
          );
        }
      }),
    );
  }
  showAlert(message, kind = "error") {
    let e = this.container.querySelector("#hub-alert");
    if (e) {
      e.textContent = message;
      e.className = `hub-alert ${kind}`;
      e.hidden = false;
    }
  }
  clearAlert() {
    let n = this.container.querySelector("#hub-alert");
    if (n) {
      n.hidden = true;
      n.textContent = "";
    }
  }
  async enterGame(characterIndex) {
    this.clearAlert();
    let t = this.characters.find((e) => e.index === characterIndex);
    if (t)
      try {
        if (t.active) await this.onEnterWorld?.(t, this.latestState);
        else {
          let e = await this.request("/api/characters", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(this.csrf
                ? {
                    "x-jx2-csrf": this.csrf,
                  }
                : {}),
            },
            body: JSON.stringify({
              action: "select",
              index: characterIndex,
            }),
          });
          if (e.characters) {
            this.characters = e.characters;
          }
          await this.onEnterWorld?.(t, e.state);
        }
      } catch (error) {
        let o =
          ACCOUNT_ERRORS[error.message] ||
          error.message ||
          "Không thể chọn nhân vật.";
        this.showAlert(o);
      }
  }
  async handleCreateCharacter() {
    this.clearAlert();
    let t = this.container
        .querySelector("#new-char-name")
        .value.trim()
        .normalize("NFC"),
      e = this.container.querySelector('input[name="new-look"]:checked'),
      o = Number(e?.value || 0);
    if (!t) return this.showAlert("Hãy nhập tên nhân vật.");
    if (t.length > 24)
      return this.showAlert("Tên nhân vật không quá 24 ký tự.");
    let a = this.container.querySelector("#btn-submit-create");
    a.disabled = true;
    try {
      let r = await this.request("/api/characters", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(this.csrf
            ? {
                "x-jx2-csrf": this.csrf,
              }
            : {}),
        },
        body: JSON.stringify({
          action: "create",
          name: t,
          look: o,
        }),
      });
      if (r.characters) {
        this.characters = r.characters;
      }
      let l =
        this.characters.find((d) => d.active) ||
        this.characters[this.characters.length - 1];
      this.onEnterWorld?.(l, r.state);
    } catch (error) {
      a.disabled = false;
      let l =
        ACCOUNT_ERRORS[error.message] ||
        error.message ||
        "Không thể tạo hiệp khách.";
      this.showAlert(l);
    }
  }
  async deleteCharacter(n) {
    let t = this.characters.find((o) => o.index === n);
    if (!t) return;
    let e = this.characters.find((o) => o.index !== n);
    if (t.active && !e)
      return this.showAlert("Không thể xóa nhân vật duy nhất của tài khoản.");
    if (
      confirm(`Xóa nhân vật "${t.name}"?
Có thể lấy lại bằng "Khôi phục nhân vật".`)
    )
      try {
        if (t.active) {
          this.latestState = (
            await this.post({
              action: "select",
              index: e.index,
            })
          ).state;
        }
        let o = await this.post({
          action: "delete",
          index: n,
        });
        if (o.characters) {
          this.characters = o.characters;
          let a = this.characters.find((r) => r.active);
          this.selectedIndex = a ? a.index : (this.characters[0]?.index ?? 0);
          this.render();
        }
      } catch (error) {
        let a =
          ACCOUNT_ERRORS[error.message] ||
          error.message ||
          "Không thể xóa nhân vật.";
        this.showAlert(a);
      }
  }
  async handleLogout() {
    try {
      await this.request("/api/account/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(this.csrf
            ? {
                "x-jx2-csrf": this.csrf,
              }
            : {}),
        },
        body: JSON.stringify({}),
      });
    } catch {}
    this.hide();
    if (this.onLogout) {
      this.onLogout();
    } else {
      location.reload();
    }
  }
};
export { CharacterHub };
