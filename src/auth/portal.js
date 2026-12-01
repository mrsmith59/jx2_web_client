/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
async function apiRequest(url, options = {}) {
  let {
      timeout = /^\/api\/(?:account\/(?:login|register)|session|characters)(?:\?|$)/.test(
        url,
      )
        ? 3e4
        : 1e4,
      ...requestOptions
    } = options,
    retrySession =
      (requestOptions.method || "GET").toUpperCase() === "GET" &&
      url === "/api/session";
  for (let i = 0; ; i++) {
    let c = requestOptions.signal ? null : new AbortController(),
      n = c && setTimeout(() => c.abort(), timeout),
      a;
    try {
      a = await fetch(url, {
        credentials: "same-origin",
        ...requestOptions,
        signal: requestOptions.signal || c.signal,
      });
      let l;
      try {
        l = await a.json();
      } catch (error) {
        throw c?.signal.aborted ||
          error?.name === "AbortError" ||
          error?.name === "TimeoutError"
          ? error
          : new Error(`HTTP ${a.status}`);
      }
      if (!a.ok) throw new Error(l.error || `HTTP ${a.status}`);
      return l;
    } catch (error) {
      let p =
          c?.signal.aborted ||
          error?.name === "AbortError" ||
          error?.name === "TimeoutError",
        b = error instanceof TypeError;
      if (retrySession && !requestOptions.signal && i === 0 && (p || b))
        continue;
      throw p
        ? new Error("Máy chủ không trả lời")
        : b
          ? new Error("Mất kết nối server")
          : error;
    } finally {
      if (n) {
        clearTimeout(n);
      }
    }
  }
}
var MODULE_RELOAD_STORAGE_KEY = "jx2.module-import-reload";
var isClientModuleError = (r) =>
  /importing (?:a )?module script failed|failed to fetch dynamically imported module|error loading dynamically imported module|failed to load module script|^load failed\.?$/i.test(
    String(r?.message || r || ""),
  );
function claimModuleReload(storage, now = Date.now()) {
  try {
    let e = Number(storage.getItem(MODULE_RELOAD_STORAGE_KEY));
    return e > 0 && now - e < 12e4
      ? false
      : (storage.setItem(MODULE_RELOAD_STORAGE_KEY, String(now)), true);
  } catch {
    return false;
  }
}
async function bootPortal() {
  let loaderElement = document.querySelector("#loader"),
    t = (o, i, c) => {
      let n = document.querySelector(`#boot-steps [data-step="${o}"]`);
      if (n) {
        n.className = i;
        n.querySelector("b").textContent = c;
      }
    },
    e = null,
    s = false;
  try {
    let o = await apiRequest("/api/session"),
      i = {
        known: o,
        portal: null,
      };
    globalThis.jx2Boot = i;
    let c = () =>
      (e ||= (async () => {
        loaderElement.hidden = false;
        t("portal", "active", "Đang tải game");
        try {
          await import("/src/game/main.js");
          try {
            sessionStorage.removeItem(MODULE_RELOAD_STORAGE_KEY);
          } catch {}
        } catch (error) {
          e = null;
          if (isClientModuleError(error)) {
            let l = false;
            try {
              l = claimModuleReload(sessionStorage);
            } catch {}
            if (l) {
              t("portal", "active", "Đang tải lại bản cập nhật game");
              location.reload();
              await new Promise(() => {});
            }
            loaderElement.hidden = true;
            throw Object.assign(
              new Error(
                "Không tải được bản cập nhật game. Hãy tải lại trang để thử lại.",
              ),
              {
                code: "CLIENT_MODULE_LOAD",
                cause: error,
              },
            );
          }
          loaderElement.hidden = true;
          throw error;
        }
      })());
    t("connect", "done", "Xong");
    if (o.exists) {
      await c();
      return;
    }
    t("assets", "wait", "Khi vào game");
    t("version", "wait", "Khi vào game");
    let n = () => {
      o.exists = true;
      return c();
    };
    i.portal = new AuthPortal({
      request: apiRequest,
      onAuthenticated: n,
      onGuestPlay: async () => {
        if (!(e || s)) {
          s = true;
          try {
            await i.portal.handleGuestPlay();
          } finally {
            s = false;
          }
        }
      },
    });
    loaderElement.hidden = true;
    t("portal", "done", "Xong");
    i.portal.show();
    try {
      let a = sessionStorage.getItem("jx2_notice");
      if (a) {
        i.portal.showAlert(a);
        sessionStorage.removeItem("jx2_notice");
      }
    } catch {}
  } catch (error) {
    if (error.code === "CLIENT_MODULE_LOAD") {
      t("portal", "fail", "Không tải được game");
    } else {
      t("connect", "fail", "Chưa kết nối");
    }
    loaderElement.hidden = false;
    document.querySelector("#loader-msg").textContent = error.message;
    let bootFailElement = document.querySelector("#boot-fail");
    bootFailElement.hidden = false;
    bootFailElement.querySelector("p").textContent = error.message;
    document.querySelector("#boot-retry").onclick = () => location.reload();
  }
}
var ACCOUNT_ERRORS = {
  USERNAME_REQUIRED: "Vui lòng nhập tên đăng nhập.",
  PASSWORD_REQUIRED: "Vui lòng nhập mật khẩu.",
  PASSWORD_MISMATCH: "Mật khẩu xác nhận không khớp.",
  INVALID_USERNAME:
    "Tên đăng nhập từ 3 đến 32 ký tự (chữ thường, số, dấu chấm hoặc gạch dưới).",
  INVALID_PASSWORD: "Mật khẩu tối thiểu 8 ký tự.",
  WEAK_PASSWORD: "Mật khẩu cần tối thiểu 8 ký tự để bảo vệ tài khoản.",
  NAME_TAKEN: "Tên hiệp khách này đã có người sử dụng trong giang hồ.",
  USERNAME_TAKEN: "Tên tài khoản này đã được đăng ký, vui lòng chọn tên khác.",
  USER_EXISTS: "Tên tài khoản này đã được đăng ký.",
  USER_NOT_FOUND: "Tên tài khoản hoặc mật khẩu không chính xác.",
  INVALID_CREDENTIALS: "Tên tài khoản hoặc mật khẩu không chính xác.",
  LOGIN_FAILED: "Tên tài khoản hoặc mật khẩu không chính xác.",
  ALREADY_REGISTERED: "Tài khoản này đã được đăng ký trước đó.",
  NOT_REGISTERED: "Tài khoản chưa được đăng ký.",
  RATE_LIMIT: "Thao tác quá nhanh. Vui lòng thử lại sau giây lát.",
  SESSION_LIMIT: "Máy chủ đang đầy phiên, vui lòng thử lại sau giây lát.",
  IP_LIMIT:
    "Địa chỉ mạng này đã có quá nhiều phiên chơi cùng lúc. Hãy đóng bớt cửa sổ game.",
  INVALID_NAME:
    "Tên nhân vật chỉ gồm chữ và số (tối đa 24 ký tự), không giả danh GM.",
  ACCOUNT_ONLINE:
    "Tài khoản đang trực tuyến ở nơi khác. Hãy đăng nhập lại để thoát phiên đó.",
  ACCOUNT_ELSEWHERE:
    "Tài khoản vừa được đăng nhập ở nơi khác. Hãy đăng nhập lại.",
  LOGIN_REQUIRED: "Phiên chơi đã kết thúc. Hãy đăng nhập lại.",
  ACCOUNTS_DISABLED: 'Máy chủ này chưa mở tài khoản. Hãy bấm "Chơi ngay".',
};
var BODY_TYPES = [
  {
    id: 0,
    label: "Nam tiêu chuẩn",
    desc: "Kiếm khách chính phái, vóc dáng cân đối",
    icon: "⚔️",
  },
  {
    id: 1,
    label: "Nam khôi ngô",
    desc: "Chiến tướng uy dũng, thân thủ vạm vỡ",
    icon: "🛡️",
  },
  {
    id: 2,
    label: "Nữ gợi cảm",
    desc: "Hiệp nữ thanh tao, dáng ngọc thướt tha",
    icon: "🌸",
  },
  {
    id: 3,
    label: "Kiều nữ",
    desc: "Tiểu thư lanh lợi, thân pháp nhẹ nhàng",
    icon: "🌺",
  },
];
var u = (r) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`;
var ICONS = {
  user: u(
    '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  ),
  lock: u(
    '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  ),
  eye: u(
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ),
  pen: u('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>'),
  sword: u('<path d="M14 4h6v6L9 21l-6-6z"/><path d="M5 13l6 6"/>'),
  plus: u('<path d="M12 5v14M5 12h14"/>'),
  trash: u('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  undo: u('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
};
var LOOKS_DATA = ["标准男主角", "魁梧男主角", "性感女主角", "娇小女主角"];
var lookPicture = (look) => {
  let t = Number(look);
  return Number.isInteger(t) && t >= 0 && t < LOOKS_DATA.length
    ? Promise.resolve(`/assets/ui/brand/look-${t}.webp`)
    : import("/src/engine/character-picture.js")
        .then((e) =>
          e.characterPicture({
            look: {
              type: LOOKS_DATA[look] || LOOKS_DATA[0],
              head: 0,
              body: 0,
              lower: 0,
            },
          }),
        )
        .catch(() => "");
};
var AuthPortal = class {
  constructor({ request, onAuthenticated, onGuestPlay }) {
    this.request = request;
    this.onAuthenticated = onAuthenticated;
    this.onGuestPlay = onGuestPlay;
    this.container = null;
    this.mode = "login";
    this.init();
  }
  init() {
    if (document.getElementById("auth-portal")) {
      this.container = document.getElementById("auth-portal");
      return;
    }
    let t = document.createElement("div");
    t.id = "auth-portal";
    t.className = "auth-portal-overlay";
    t.hidden = true;
    t.innerHTML = `
      <div class="ls-start">
        <div class="cs-topleft">
          <div class="cs-age"><span class="cs-age-badge">18<sup>+</sup></span><p>Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe</p></div>
          <button type="button" class="cs-round-btn" id="ls-exit" title="Thoát">
            <span class="cs-round-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5H15a4.5 4.5 0 0 1 0 9h-4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M10 3.5 5.5 7.5 10 11.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
            <span class="cs-round-label">Thoát</span>
          </button>
        </div>
        <h1 class="ls-logo">
          <img class="game-wordmark" src="/assets/ui/brand/hiep-khach-truyen-ky.webp"
            srcset="/assets/ui/brand/hiep-khach-truyen-ky-small.webp 480w, /assets/ui/brand/hiep-khach-truyen-ky.webp 960w"
            sizes="(max-width: 760px) 92vw, 560px" width="960" height="417"
            alt="Hiệp Khách Truyền Kỳ" draggable="false" fetchpriority="high">
        </h1>
        <div class="ls-bottom">
          <div class="ls-server">
            <i class="ls-dot"></i>
            <span class="ls-server-name" id="ls-server-name">Máy chủ S1</span>
            <button type="button" class="ls-server-change" id="ls-server-change">Đổi máy chủ</button>
          </div>
          <button type="button" class="cs-gold ls-login" id="ls-login">Đăng nhập</button>
          <p class="ls-note" id="ls-note" hidden></p>
        </div>
      </div>

      <div class="auth-card" data-mode="login">
        <button type="button" class="auth-close" id="auth-close" aria-label="Đóng" title="Đóng">×</button>
        <div class="auth-ornament top-left"></div>
        <div class="auth-ornament top-right"></div>
        <div class="auth-ornament bottom-left"></div>
        <div class="auth-ornament bottom-right"></div>

        <div class="auth-tabs" role="tablist">
          <button type="button" class="auth-tab active" data-tab="login">Đăng nhập</button>
          <button type="button" class="auth-tab" data-tab="register">Đăng ký</button>
        </div>

        <div id="auth-alert" class="auth-alert" hidden></div>

        <!-- FORM ĐĂNG NHẬP -->
        <form id="form-login" class="auth-form" autocomplete="on">
          <div class="auth-field">
            <label for="login-username">Tên tài khoản</label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.user}</span>
              <input id="login-username" name="username" type="text" autocomplete="username" spellcheck="false"
                maxlength="32" placeholder="Nhập tên tài khoản" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="login-password">Mật khẩu</label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.lock}</span>
              <input id="login-password" name="password" type="password" autocomplete="current-password"
                maxlength="128" placeholder="Nhập mật khẩu" required>
              <button type="button" class="pw-eye" data-eye="login-password" aria-label="Hiện mật khẩu" title="Hiện mật khẩu">${ICONS.eye}</button>
            </div>
          </div>

          <div class="auth-row-options">
            <label class="checkbox-label">
              <input type="checkbox" id="login-remember" checked>
              <span>Ghi nhớ tài khoản</span>
            </label>
          </div>

          <button type="submit" class="auth-btn-submit primary">
            <span>Vào giang hồ</span>
          </button>

          <div class="auth-or"><span>hoặc</span></div>
          <div class="auth-quick-play">
            <button type="button" id="btn-guest-play" class="auth-btn-secondary">
              ${ICONS.sword}<span>Chơi ngay, không cần tài khoản</span>
            </button>
          </div>
        </form>

        <!-- FORM ĐĂNG KÝ -->
        <form id="form-register" class="auth-form" autocomplete="off" hidden>
          <div class="auth-field">
            <label for="reg-username">Tên tài khoản mới</label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.user}</span>
              <input id="reg-username" name="username" type="text" autocomplete="off" spellcheck="false"
                maxlength="32" placeholder="3–32 ký tự: a-z, 0-9, . hoặc _" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-password">Mật khẩu</label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.lock}</span>
              <input id="reg-password" name="password" type="password" autocomplete="new-password"
                maxlength="128" placeholder="Tối thiểu 8 ký tự" required>
              <button type="button" class="pw-eye" data-eye="reg-password" aria-label="Hiện mật khẩu" title="Hiện mật khẩu">${ICONS.eye}</button>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-password-confirm">Nhập lại mật khẩu</label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.lock}</span>
              <input id="reg-password-confirm" name="passwordConfirm" type="password" autocomplete="new-password"
                maxlength="128" placeholder="Nhập lại mật khẩu" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-charname">Tên nhân vật <small>(không bắt buộc)</small></label>
            <div class="input-wrap">
              <span class="field-icon">${ICONS.pen}</span>
              <input id="reg-charname" name="charName" type="text" autocomplete="off" spellcheck="false"
                maxlength="24" placeholder="Để trống sẽ lấy theo tên tài khoản">
            </div>
          </div>

          <div class="auth-field auth-field-looks">
            <label>Dáng nhân vật</label>
            <div class="auth-look-grid" role="radiogroup" aria-label="Dáng nhân vật">
              ${BODY_TYPES.map(
                (e) => `
                <label class="look-choice-card ${e.id === 0 ? "selected" : ""}" title="${e.label}: ${e.desc}">
                  <input type="radio" name="reg-look" value="${e.id}" ${e.id === 0 ? "checked" : ""}>
                  <span class="look-pic"><img alt="" draggable="false" data-look="${e.id}" hidden></span>
                  <span class="look-title">${e.label}</span>
                </label>
              `,
              ).join("")}
            </div>
            <p class="look-desc-line"><b>${BODY_TYPES[0].label}</b> · ${BODY_TYPES[0].desc}</p>
          </div>

          <button type="submit" class="auth-btn-submit primary">
            <span>Tạo tài khoản và vào game</span>
          </button>
        </form>

        <div class="auth-footer auth-server">
          <i class="ls-dot"></i><b class="auth-server-name">Máy chủ S1</b><span class="auth-server-online"></span>
        </div>
      </div>
    `;
    document.body.appendChild(t);
    this.container = t;
    this.bindEvents();
    this.loadSavedUsername();
  }
  openCard(t = true) {
    this.container.classList.toggle("show-card", t);
    if (t && matchMedia("(pointer:fine)").matches) {
      setTimeout(
        () =>
          this.container
            .querySelector(
              this.mode === "register" ? "#reg-username" : "#login-username",
            )
            ?.focus({
              preventScroll: true,
            }),
        50,
      );
    } else {
      this.clearAlert();
    }
  }
  startNote(t) {
    let e = this.container.querySelector("#ls-note");
    e.textContent = t;
    e.hidden = false;
    clearTimeout(this.noteTimer);
    this.noteTimer = setTimeout(() => {
      e.hidden = true;
    }, 3e3);
  }
  bindStart() {
    let container = this.container;
    container
      .querySelector("#ls-login")
      .addEventListener("click", () => this.openCard(true));
    container
      .querySelector("#auth-close")
      .addEventListener("click", () => this.openCard(false));
    container.addEventListener("click", (e) => {
      if (e.target === container && container.classList.contains("show-card")) {
        this.openCard(false);
      }
    });
    container.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && container.classList.contains("show-card")) {
        this.openCard(false);
      }
    });
    container
      .querySelector("#ls-server-change")
      .addEventListener("click", () =>
        this.startNote("Hiện chỉ có một máy chủ."),
      );
    container.querySelector("#ls-exit").addEventListener("click", () => {
      if (container.classList.contains("show-card"))
        return this.openCard(false);
      window.close();
      setTimeout(
        () => this.startNote("Hãy đóng thẻ trình duyệt để thoát game."),
        150,
      );
    });
    fetch("/api/health")
      .then((e) => e.json())
      .then((e) => {
        let s = Number(e?.online) > 0 ? ` · ${e.online} người đang chơi` : "";
        container.querySelector("#ls-server-name").textContent =
          "Máy chủ S1" + s;
        let o = container.querySelector(".auth-server-online");
        if (o) {
          o.textContent = s;
        }
      })
      .catch(() => {});
  }
  bindEvents() {
    this.bindStart();
    this.container.querySelectorAll(".auth-tab").forEach((n) => {
      n.addEventListener("click", () => {
        let a = n.dataset.tab;
        this.switchMode(a);
      });
    });
    let e = this.container.querySelectorAll(".look-choice-card"),
      s = this.container.querySelector(".look-desc-line");
    e.forEach((n) => {
      n.addEventListener("click", () => {
        e.forEach((l) => l.classList.remove("selected"));
        n.classList.add("selected");
        let a = BODY_TYPES[Number(n.querySelector("input")?.value) || 0];
        if (s && a) {
          s.innerHTML = `<b>${a.label}</b> · ${a.desc}`;
        }
      });
    });
    this.container.querySelectorAll(".pw-eye").forEach((n) =>
      n.addEventListener("click", () => {
        let a = this.container.querySelector("#" + n.dataset.eye);
        if (!a) return;
        let l = a.type === "password";
        a.type = l ? "text" : "password";
        n.classList.toggle("on", l);
        n.setAttribute("aria-label", l ? "Ẩn mật khẩu" : "Hiện mật khẩu");
        n.title = n.getAttribute("aria-label");
      }),
    );
    this.container
      .querySelector("#form-login")
      .addEventListener("submit", async (n) => {
        n.preventDefault();
        await this.handleLogin();
      });
    this.container
      .querySelector("#form-register")
      .addEventListener("submit", async (n) => {
        n.preventDefault();
        await this.handleRegister();
      });
    let c = this.container.querySelector("#btn-guest-play");
    if (c) {
      c.addEventListener("click", async () => {
        if (this.onGuestPlay) {
          await this.onGuestPlay();
        } else {
          await this.handleGuestPlay();
        }
      });
    }
  }
  loadSavedUsername() {
    try {
      let t = localStorage.getItem("jx2_saved_user");
      if (t) {
        let e = this.container.querySelector("#login-username");
        if (e) {
          e.value = t;
        }
      }
    } catch {}
  }
  switchMode(mode) {
    this.mode = mode;
    this.clearAlert();
    this.container.querySelector(".auth-card")?.setAttribute("data-mode", mode);
    this.container
      .querySelectorAll(".auth-tab")
      .forEach((i) => i.classList.toggle("active", i.dataset.tab === mode));
    let s = this.container.querySelector("#form-login"),
      o = this.container.querySelector("#form-register");
    if (mode === "login") {
      s.hidden = false;
      o.hidden = true;
      this.container.querySelector("#login-username")?.focus();
    } else {
      s.hidden = true;
      o.hidden = false;
      this.container.querySelector("#reg-username")?.focus();
      this.drawLooks();
    }
  }
  drawLooks() {
    if (!this.looksDrawn) {
      this.looksDrawn = true;
      this.container.querySelectorAll(".look-pic img[data-look]").forEach((t) =>
        lookPicture(Number(t.dataset.look)).then((e) => {
          if (e) {
            t.src = e;
            t.hidden = false;
          }
        }),
      );
    }
  }
  showAlert(message, kind = "error") {
    let s = this.container.querySelector("#auth-alert");
    s.textContent = message;
    s.className = `auth-alert ${kind}`;
    s.hidden = false;
  }
  clearAlert() {
    let t = this.container.querySelector("#auth-alert");
    t.hidden = true;
    t.textContent = "";
  }
  async handleLogin() {
    this.clearAlert();
    let t = this.container
        .querySelector("#login-username")
        .value.trim()
        .toLowerCase(),
      e = this.container.querySelector("#login-password").value,
      checked = this.container.querySelector("#login-remember").checked;
    if (!t) return this.showAlert(ACCOUNT_ERRORS.USERNAME_REQUIRED);
    if (!e) return this.showAlert(ACCOUNT_ERRORS.PASSWORD_REQUIRED);
    let o = this.container.querySelector('#form-login button[type="submit"]');
    o.disabled = true;
    o.classList.add("loading");
    try {
      await this.request("/api/account/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: t,
          password: e,
        }),
      });
      if (checked)
        try {
          localStorage.setItem("jx2_saved_user", t);
        } catch {}
      else
        try {
          localStorage.removeItem("jx2_saved_user");
        } catch {}
      this.showAlert(
        "Đăng nhập thành công! Đang chuyển vào sảnh giang hồ...",
        "success",
      );
      if (this.onAuthenticated) {
        await this.onAuthenticated({
          username: t,
        });
      } else {
        location.reload();
      }
    } catch (error) {
      o.disabled = false;
      o.classList.remove("loading");
      let c =
        ACCOUNT_ERRORS[error.message] ||
        error.message ||
        "Đăng nhập không thành công.";
      this.showAlert(c);
    }
  }
  async handleRegister() {
    this.clearAlert();
    let t = this.container
        .querySelector("#reg-username")
        .value.trim()
        .toLowerCase(),
      e = this.container.querySelector("#reg-password").value,
      s = this.container.querySelector("#reg-password-confirm").value,
      o = this.container.querySelector("#reg-charname").value.trim() || t,
      i = this.container.querySelector('input[name="reg-look"]:checked'),
      c = Number(i?.value || 0);
    if (!t) return this.showAlert(ACCOUNT_ERRORS.USERNAME_REQUIRED);
    if (!/^[a-z0-9_.]{3,32}$/.test(t))
      return this.showAlert(ACCOUNT_ERRORS.INVALID_USERNAME);
    if (!e) return this.showAlert(ACCOUNT_ERRORS.PASSWORD_REQUIRED);
    if (e.length < 8) return this.showAlert(ACCOUNT_ERRORS.WEAK_PASSWORD);
    if (e !== s) return this.showAlert(ACCOUNT_ERRORS.PASSWORD_MISMATCH);
    let n = this.container.querySelector(
      '#form-register button[type="submit"]',
    );
    n.disabled = true;
    n.classList.add("loading");
    try {
      let a = await this.request("/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: o,
          look: c,
        }),
      });
      await this.request("/api/account/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-jx2-csrf": a.csrf,
        },
        body: JSON.stringify({
          username: t,
          password: e,
        }),
      });
      this.showAlert(
        "Đăng ký thành công! Đang chuyển vào giang hồ...",
        "success",
      );
      try {
        localStorage.setItem("jx2_saved_user", t);
      } catch {}
      if (this.onAuthenticated) {
        await this.onAuthenticated({
          username: t,
        });
      } else {
        location.reload();
      }
    } catch (error) {
      n.disabled = false;
      n.classList.remove("loading");
      let l =
        ACCOUNT_ERRORS[error.message] ||
        error.message ||
        "Đăng ký không thành công.";
      this.showAlert(l);
    }
  }
  async handleGuestPlay() {
    this.clearAlert();
    let t = "LãngTử_" + Math.floor(1e3 + Math.random() * 9e3);
    try {
      await this.request("/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: t,
          look: 0,
        }),
      });
      this.showAlert("Đang vào game với tư cách hiệp khách...", "success");
      if (this.onAuthenticated) {
        await this.onAuthenticated({
          guest: true,
        });
      } else {
        location.reload();
      }
    } catch (error) {
      let s =
        ACCOUNT_ERRORS[error.message] ||
        error.message ||
        "Không thể tạo phiên khách.";
      this.showAlert(s);
    }
  }
  show() {
    if (!this.container) {
      this.init();
    }
    this.container.hidden = false;
    this.openCard(true);
  }
  hide() {
    if (this.container) {
      this.container.hidden = true;
    }
  }
};
export {
  apiRequest,
  isClientModuleError,
  claimModuleReload,
  bootPortal,
  ACCOUNT_ERRORS,
  BODY_TYPES,
  ICONS,
  LOOKS_DATA,
  lookPicture,
  AuthPortal,
};
