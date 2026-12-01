import { Uw, zw, vf, Xw, Gw } from "/src/ui/control-settings.js";
function createMobileSystemMenu({ nav, getStage }) {
  if (!nav || nav.querySelector(".ms-shell"))
    return {
      sync() {},
    };
  let documentElement = document.documentElement,
    e = document.createElement("style");
  e.id = "mobile-system-style";
  e.textContent = Uw;
  document.head.append(e);
  nav.id = "mobile-system-nav";
  let o = document.createElement("section");
  o.className = "ms-shell";
  o.hidden = true;
  o.setAttribute("role", "dialog");
  o.setAttribute("aria-modal", "true");
  o.setAttribute("aria-label", "Hệ thống");
  o.innerHTML = `<div class="ms-head"><b>Hệ thống</b><button type="button" class="ms-close" aria-label="Đóng Hệ thống">×</button></div>
   <div class="ms-tabs" role="tablist" aria-label="Nhóm thiết lập">${[
     ["display", "Hiển thị"],
     ["audio", "Âm thanh"],
     ["general", "Chung"],
   ]
     .map(
       ([C, T]) =>
         `<button type="button" role="tab" id="ms-tab-${C}" data-ms-tab="${C}" aria-controls="ms-pane-${C}" aria-selected="${C === "display"}" tabindex="${C === "display" ? 0 : -1}">${T}</button>`,
     )
     .join("")}</div>
   <div class="ms-content"><section class="ms-pane" id="ms-pane-display" role="tabpanel" aria-labelledby="ms-tab-display">
    <div class="ms-zoom"><div><strong>Góc nhìn nhân vật</strong><small>90–250% · Chạm % để đặt lại</small></div><div class="ms-zoom-buttons" role="group" aria-label="Thu phóng góc nhìn"><button type="button" data-ms-zoom="out" aria-label="Thu nhỏ góc nhìn">−</button><button type="button" data-ms-zoom="reset" aria-label="Góc nhìn mặc định 100%">100%</button><button type="button" data-ms-zoom="in" aria-label="Phóng to góc nhìn">+</button></div></div>
    <div class="ms-fields"></div><div class="ms-toggles"></div></section>
    <section class="ms-pane ms-audio" id="ms-pane-audio" role="tabpanel" aria-labelledby="ms-tab-audio" hidden></section>
    <section class="ms-pane" id="ms-pane-general" role="tabpanel" aria-labelledby="ms-tab-general" hidden><div class="ms-account"></div><div class="ms-actions"></div><details class="ms-links"><summary>Cửa sổ & lối tắt</summary><div class="ms-shortcuts"></div></details></section></div>`;
  nav.append(o);
  let a = o.querySelector(".ms-fields"),
    r = o.querySelector(".ms-toggles"),
    l = o.querySelector(".ms-audio"),
    d = o.querySelector(".ms-account"),
    s = o.querySelector(".ms-actions"),
    p = o.querySelector(".ms-shortcuts"),
    h = new Map(),
    g = "display",
    u = false,
    c = null,
    m = () =>
      documentElement.dataset.layout
        ? documentElement.dataset.layout !== "desktop"
        : matchMedia(
            "(pointer:coarse) and (max-width:1400px), (max-width:760px)",
          ).matches;
  function f() {
    for (let T of [...nav.children]) {
      if (
        T === o ||
        T.classList.contains("nav-cap") ||
        T.classList.contains("pop-close")
      )
        continue;
      let $ = document.createComment("system:" + T.id);
      nav.insertBefore($, T);
      h.set(T, $);
      if (T.id === "audio-ctl") l.append(T);
      else if (["gfx-select", "fps-select", "user-select"].includes(T.id)) {
        let M = document.createElement("label");
        M.className = "ms-field";
        let E = document.createElement("span");
        E.textContent = {
          "gfx-select": "Đồ họa",
          "fps-select": "Giới hạn khung hình",
          "user-select": "Nhân vật",
        }[T.id];
        M.append(E, T);
        (T.id === "user-select" ? d : a).append(M);
      } else
        T.id === "fps-show" || /^hx-opt-(near|names|lifebars|enh)$/.test(T.id)
          ? r.append(T)
          : T.matches("[data-win],[data-beta-report-entry]")
            ? p.append(T)
            : s.append(T);
    }
    let C = s.querySelector("#btn-logout");
    if (C && s.lastElementChild !== C) {
      s.append(C);
    }
  }
  function w() {
    for (let [C, T] of h) T.parentNode && T.replaceWith(C);
    h.clear();
    for (let C of o.querySelectorAll(".ms-field")) C.remove();
  }
  function x(C, T = false) {
    g = C;
    for (let $ of o.querySelectorAll("[data-ms-tab]")) {
      let M = $.dataset.msTab === C;
      $.setAttribute("aria-selected", String(M));
      $.tabIndex = M ? 0 : -1;
      if (M && T) {
        $.focus();
      }
    }
    for (let $ of o.querySelectorAll(".ms-pane"))
      $.hidden = $.id !== "ms-pane-" + C;
    o.querySelector(".ms-content").scrollTop = 0;
  }
  function b() {
    let C = getStage?.(),
      T = Number(C?.cam?.zoom),
      $ = Number.isFinite(T) && T > 0 && typeof C?.zoomStep == "function";
    o.querySelector('[data-ms-zoom="reset"]').textContent = $
      ? `${Math.round(T * 100)}%`
      : "—";
    for (let M of o.querySelectorAll("[data-ms-zoom]"))
      M.disabled =
        !$ ||
        (M.dataset.msZoom === "out" && T <= 0.900001) ||
        (M.dataset.msZoom === "in" && T >= 2.499999);
  }
  function v() {
    let C = m();
    if (C) {
      o.hidden = false;
      f();
      b();
    } else {
      w();
      o.hidden = true;
    }
    let T = C && document.body.classList.contains("nav-open");
    if (T && !u) {
      c = document.activeElement;
      o.querySelector(`[data-ms-tab="${g}"]`).focus({
        preventScroll: true,
      });
    }
    if (!T && u && o.contains(document.activeElement) && c?.isConnected) {
      c.focus({
        preventScroll: true,
      });
    }
    u = T;
  }
  o.querySelector(".ms-close").onclick = () => {
    let C = nav.querySelector(".pop-close");
    if (C) {
      C.click();
    } else {
      document.body.classList.remove("nav-open");
    }
  };
  o.addEventListener("click", (C) => {
    let T = C.target.closest("[data-ms-tab],[data-ms-zoom]");
    if (!T) return;
    if (T.dataset.msTab) {
      x(T.dataset.msTab);
      return;
    }
    C.stopPropagation();
    let $ = getStage?.();
    if (!(T.disabled || !$)) {
      if (T.dataset.msZoom === "reset") {
        $.setZoom?.(null);
      } else {
        $.zoomStep?.(T.dataset.msZoom === "in" ? 1 : -1);
      }
      b();
    }
  });
  o.addEventListener("keydown", (C) => {
    if (C.key === "Escape") {
      C.preventDefault();
      C.stopPropagation();
      o.querySelector(".ms-close").click();
      return;
    }
    if (
      C.target.matches("[data-ms-tab]") &&
      ["ArrowLeft", "ArrowRight"].includes(C.key)
    ) {
      C.preventDefault();
      let E = ["display", "audio", "general"];
      x(E[(E.indexOf(g) + (C.key === "ArrowRight" ? 1 : 2)) % 3], true);
      return;
    }
    if (C.key !== "Tab") return;
    let T = [
      ...o.querySelectorAll(
        "button:not(:disabled),select:not(:disabled),input:not(:disabled),summary,a[href]",
      ),
    ].filter((E) => {
      let S = E.getBoundingClientRect(),
        P = E.closest("details:not([open])");
      return (
        !E.closest("[hidden]") &&
        (!P || E === P.querySelector("summary")) &&
        S.width &&
        S.height &&
        getComputedStyle(E).visibility === "visible" &&
        E.tabIndex >= 0
      );
    });
    if (!T.length) return;
    let $ = T[0],
      M = T.at(-1);
    if (C.shiftKey && document.activeElement === $) {
      C.preventDefault();
      M.focus();
    } else {
      if (!C.shiftKey && document.activeElement === M) {
        C.preventDefault();
        $.focus();
      }
    }
  });
  let y = false,
    k = () => {
      if (!y) {
        y = true;
        requestAnimationFrame(() => {
          y = false;
          v();
        });
      }
    };
  new MutationObserver(k).observe(nav, {
    childList: true,
  });
  new MutationObserver(k).observe(documentElement, {
    attributes: true,
    attributeFilter: ["data-layout", "data-input"],
  });
  new MutationObserver(k).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  addEventListener("resize", k);
  v();
  return {
    sync: b,
  };
}
function createSystemSettings({
  getStage,
  getState,
  getLogic,
  send,
  hudAction,
  toast,
  openTrustee,
  chat,
  recentPlayer,
}) {
  let s = (A) => document.querySelector(A),
    documentElement = document.documentElement,
    h = document.createElement("style");
  h.id = "hx-style";
  h.textContent = zw;
  document.head.appendChild(h);
  let g = {};
  try {
    g = JSON.parse(localStorage.getItem(vf) || "{}") || {};
  } catch {}
  let u = () => {
      try {
        localStorage.setItem(vf, JSON.stringify(g));
      } catch {}
    },
    c = (A) => {
      for (let B of [
        "pointerdown",
        "pointerup",
        "touchstart",
        "touchend",
        "mousedown",
        "dblclick",
      ])
        A.addEventListener(B, (j) => j.stopPropagation());
    },
    m = document.createElement("div");
  m.id = "hx-col";
  m.hidden = true;
  m.innerHTML = '<span id="hx-ping"></span>';
  let f = document.createElement("button");
  f.type = "button";
  f.className = "hx-chip";
  f.id = "hx-mom";
  f.hidden = true;
  f.setAttribute("aria-label", "Trị sát khí");
  f.innerHTML =
    '<span class="hx-l">Sát khí</span><b></b><span class="hx-c">Sát khí</span><span class="hx-tip"></span>';
  let w = document.createElement("div");
  w.id = "hx-perf";
  w.hidden = true;
  w.innerHTML = "<span></span> · <span></span> · <span></span>";
  document.body.append(m, f, w);
  let x = m.querySelector("#hx-ping");
  c(f);
  f.addEventListener("click", (A) => {
    A.stopPropagation();
    f.classList.toggle("open");
  });
  document.addEventListener(
    "pointerdown",
    (A) => {
      if (!A.target.closest?.(".hx-chip")) {
        f.classList.remove("open");
      }
    },
    true,
  );
  function b() {
    let A = documentElement.dataset.layout || "desktop",
      B = (F) => {
        let J = s(F),
          _ = J?.getBoundingClientRect();
        return _ && _.width ? _ : null;
      },
      j = B("#vitals");
    m.style.left = m.style.top = m.style.right = m.style.width = "";
    if (A === "phone-portrait") {
      let F = B("#mobile-menu-toggle");
      if (F) {
        let bottom = F.bottom;
        for (let _ of document.querySelectorAll("#mdock button")) {
          let et = _.getBoundingClientRect();
          if (
            et.width &&
            et.right > F.left &&
            et.left < F.right &&
            et.bottom < innerHeight * 0.6
          ) {
            bottom = Math.max(bottom, et.bottom);
          }
        }
        m.style.left = `${F.left}px`;
        m.style.top = `${bottom + 6}px`;
        m.style.width = `${F.width}px`;
      }
    } else if (A === "phone-landscape") {
      let F = B("#minimap");
      if (F) {
        m.style.left = `${F.right + 2}px`;
        m.style.top = `${F.top + 6}px`;
        m.style.right = "calc(var(--sa-r, 0px) + 2px)";
      }
    }
    C(A, j, T(A, j, B), B);
  }
  let v = 230,
    y = 300,
    k = 250;
  function C(A, B, j, F) {
    let J =
      A === "phone-landscape" && B
        ? F("#ibdock") || F("#mobile-menu-toggle") || F("#minimap")
        : null;
    documentElement.classList.toggle("hx-tf", !!J);
    if (!J) return;
    let _ = F("#jxwear"),
      et = Math.round(Math.max(j, _ && _.top < J.bottom ? _.right : 0) + 6),
      O = Math.floor(J.left - 8 - et),
      ct = et,
      yt = null,
      at = Math.min(O, y);
    if (O < v) {
      ct = Math.round(j + 6);
      yt = Math.round(
        Math.max(
          B.bottom,
          F("#hx-mom")?.bottom || 0,
          F("#vitals .lvup")?.bottom || 0,
          J.bottom,
        ) + 6,
      );
      let tt = F("#tv-chip"),
        Y = tt && tt.top < yt + 48 && tt.left > ct ? tt.left - 8 : innerWidth;
      at = Math.max(160, Math.min(k, Math.floor(Y - ct)));
    }
    documentElement.style.setProperty("--hx-tf-l", `${ct}px`);
    documentElement.style.setProperty("--hx-tf-w", `${at}px`);
    if (yt == null) {
      documentElement.style.removeProperty("--hx-tf-t");
    } else {
      documentElement.style.setProperty("--hx-tf-t", `${yt}px`);
    }
  }
  function T(A, B, j) {
    f.style.left = f.style.top = "";
    let F = B ? B.right : 0,
      J = j("#vitals .lvup"),
      _ = A === "phone-landscape" ? j('#mdock [data-action="target"]') : null;
    f.classList.toggle("hx-at-target", !!_);
    f.classList.toggle("hx-wait", !!(J && A === "phone-portrait"));
    if (B && !f.hidden) {
      let et = f.getBoundingClientRect();
      if (A === "desktop") {
        let O = j("#qtrack");
        f.style.left = `${Math.max(B.left, O ? O.right + 8 : B.left)}px`;
        f.style.top = `${B.bottom + 6}px`;
      } else if (!(J && A === "phone-portrait"))
        if (_)
          ((f.style.left = `${Math.round(_.left + (_.width - et.width) / 2)}px`),
            (f.style.top = `${Math.max(4, Math.round(_.top - et.height - 10))}px`));
        else {
          let O = j("#vitals .bar.hp"),
            ct = O ? O.top + O.height / 2 : B.top + B.height / 2,
            yt = Math.round((J ? J.right : B.right) + 4);
          f.style.left = `${yt}px`;
          f.style.top = `${Math.round(ct - et.height / 2)}px`;
          F = yt + et.width;
        }
    }
    if (J) {
      F = Math.max(F, J.right);
    }
    if (B && A !== "desktop") {
      documentElement.style.setProperty(
        "--hx-wear-l",
        `${Math.round(F + 2)}px`,
      );
      documentElement.style.setProperty(
        "--hx-wear-t",
        `${Math.max(B.top - 2, 2)}px`,
      );
    }
    return F;
  }
  addEventListener("resize", () => setTimeout(b, 50));
  let $ = null;
  function M() {
    let A = s("#net-ping");
    if (!A || A === $) return;
    $ = A;
    let B = () => {
      x.textContent = A.textContent;
      x.dataset.level = A.dataset.level || "";
    };
    B();
    new MutationObserver(B).observe(A, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-level"],
    });
  }
  function E() {
    let A = getStage?.(),
      [B, j, F] = w.children,
      J = A?.fpsNow,
      _ = Math.round(Xw(A) / 1048576),
      et =
        documentElement.dataset.layout === "phone-portrait" ||
        documentElement.dataset.layout === "phone-landscape";
    B.textContent = J ? `${J} FPS` : "— FPS";
    j.textContent = x.textContent || "— ms";
    j.dataset.level = x.dataset.level || "";
    F.textContent = et ? `~${_}M` : `RAM ~${_} MB`;
    w.hidden = false;
    w.style.top = "";
    w.style.bottom = "";
    if (
      documentElement.dataset.layout === "tablet" ||
      documentElement.dataset.layout?.startsWith("phone")
    ) {
      let yt = w.getBoundingClientRect(),
        bottom = yt.bottom,
        tt = [
          ...document.querySelectorAll(
            '#actions button[data-action="run"],#actions button[data-action="sit"],#mwheel .mw-pages button,#mobile-chat-auto',
          ),
        ]
          .map((Y) => {
            let L = Y.getBoundingClientRect();
            if (!L.width || !L.height) return null;
            let K =
              Y.dataset.action === "sit" || Y.dataset.action === "run" ? 16 : 0;
            return {
              left: L.left,
              right: L.right,
              top: L.top,
              bottom: L.bottom + K,
            };
          })
          .filter(Boolean)
          .sort((Y, L) => L.top - Y.top);
      for (let Y of tt)
        Y.left < yt.right &&
          Y.right > yt.left &&
          Y.top < bottom &&
          Y.bottom > bottom - yt.height &&
          (bottom = Y.top - 4);
      if (bottom < yt.bottom) {
        w.style.bottom = `${Math.ceil(innerHeight - bottom)}px`;
      }
      return;
    }
    let O = w.getBoundingClientRect(),
      ct = O.top;
    for (let yt of ["#vitals", "#mobile-menu-toggle", "#minimap .mm-bar"]) {
      let at = s(yt)?.getBoundingClientRect();
      if (
        at?.height &&
        at.left < O.right &&
        at.right > O.left &&
        at.top < ct + O.height &&
        at.bottom > ct
      ) {
        ct = at.bottom + 4;
      }
    }
    if (ct > O.top && O.height) {
      w.style.top = `${Math.ceil(ct)}px`;
    }
  }
  let S = null,
    P = null,
    q = false,
    N = -1 / 0;
  function D(A) {
    let B = getLogic?.();
    if (A.skills !== S || B !== P) {
      S = A.skills;
      P = B;
      q = Gw(A.skills, B);
    }
    if (f.hidden === q) {
      f.hidden = !q;
      N = -1 / 0;
    }
    if (!q) return;
    let j = Math.max(0, Number(A.player?.momentum) || 0);
    f.querySelector("b").textContent = String(j);
    f.classList.toggle("hx-high", j > 6);
    f.setAttribute("aria-label", `Sát khí ${j}`);
    f.querySelector(".hx-tip").innerHTML = `<b>Trị sát khí ${j}/10</b>`;
  }
  let V = 0;
  function ft(A) {
    if (!g.refuseTrade || !A.tradeApply) return;
    let B = performance.now();
    if (B - V > 800) {
      V = B;
      send(
        "tradeReply",
        {
          accept: false,
        },
        void 0,
        {
          quiet: true,
        },
      );
    }
    A.tradeApply = null;
  }
  let Q = [
      [
        "near",
        "Ẩn người chơi xung quanh",
        () => getStage()?.othersHidden("near"),
        () => getStage()?.toggleOthers("near"),
      ],
      [
        "names",
        "Tên người chơi khác (F7)",
        () => !getStage()?.othersHidden("names"),
        () => hudAction("names"),
      ],
      [
        "lifebars",
        "Thanh máu người chơi khác (F8)",
        () => !getStage()?.othersHidden("lifebars"),
        () => hudAction("lifebars"),
      ],
      [
        "enh",
        "Hiện cường hóa",
        () => !g.hideEnh,
        () => {
          g.hideEnh = !g.hideEnh;
          u();
          X();
        },
      ],
      ["trade", "Giao dịch (O)", () => !g.refuseTrade, () => jt(false)],
    ],
    X = () => documentElement.classList.toggle("hx-no-enh", !!g.hideEnh),
    lt = () => {
      for (let [A, , B] of Q)
        s(`#hx-opt-${A}`)?.setAttribute("aria-pressed", String(!!B()));
    };
  function jt(A = true) {
    g.refuseTrade = !g.refuseTrade;
    u();
    lt();
    if (A) {
      toast(`Giao dịch: ${g.refuseTrade ? "từ chối" : "cho phép"}`);
    }
  }
  let _t = s("header nav");
  if (_t)
    for (let [A, B, , j] of Q) {
      let F = document.createElement("button");
      F.type = "button";
      F.id = `hx-opt-${A}`;
      F.className = "hx-opt";
      F.textContent = B;
      F.onclick = () => {
        j();
        lt();
      };
      _t.appendChild(F);
    }
  X();
  lt();
  let st = createMobileSystemMenu({
      nav: _t,
      getStage,
    }),
    ot = document.createElement("section");
  ot.id = "hx-esc";
  ot.className = "jxp";
  ot.hidden = true;
  ot.innerHTML = `<div class="jxp-head"><b>Danh mục hệ thống</b></div><div class="jxp-body">
    <button type="button" data-a="options">Tùy chọn</button><button type="button" data-a="select">Trở lại chọn nhân vật</button>
    <button type="button" data-a="trustee">Ủy thác rời mạng</button><button type="button" data-a="exit">Thoát</button><button type="button" data-a="back">Trở lại</button></div>`;
  for (let A of [
    "pointerdown",
    "pointerup",
    "pointermove",
    "touchstart",
    "touchend",
    "mousedown",
    "dblclick",
    "wheel",
  ])
    ot.addEventListener(A, (B) => B.stopPropagation());
  ot.addEventListener("click", (A) => {
    let B = A.target.closest("[data-a]")?.dataset.a;
    if (B) {
      ot.hidden = true;
      if (B === "options") {
        hudAction("settings");
      } else {
        if (B === "select") {
          s("#btn-switch-char")?.click();
        } else {
          if (B === "trustee") {
            openTrustee();
          } else {
            if (B === "exit") {
              s("#btn-logout")?.click();
            }
          }
        }
      }
    }
  });
  document.body.appendChild(ot);
  let xt = "";
  function I() {
    let A = s("#chat-ch"),
      B = s("#chat-to"),
      j = s("#chat-text");
    if (!(!A || !j)) {
      if (A.value === "whisper") {
        A.value = xt || "near";
        A.onchange?.();
        toast("Chat: rời kênh Mật");
        return;
      }
      xt = A.value;
      if (!j.offsetParent) {
        document.body.dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
          }),
        );
      }
      chat()?.whisperTo(B?.value.trim() || recentPlayer() || "");
      if (B && !B.value.trim()) {
        B.focus();
      }
      toast("Chat: kênh Mật");
    }
  }
  document.addEventListener("keydown", (A) => {
    if (
      A.key === "Insert" &&
      (A.target.id === "chat-text" || A.target.id === "chat-to")
    ) {
      A.preventDefault();
      I();
    }
  });
  return {
    sync(A) {
      if (!A?.player) return;
      m.hidden = false;
      M();
      D(A);
      ft(A);
      documentElement.classList.toggle(
        "hx-menu",
        s("#mobile-menu-panel")?.hidden === false,
      );
      let B = performance.now();
      if (B - N > 1e3) {
        N = B;
        lt();
        b();
        E();
        st.sync();
      }
    },
    escMenu: () => {
      ot.hidden = !ot.hidden;
    },
    tradeSwitch: jt,
    whisperMode: I,
  };
}
var Tf = (i, n, t = 60) =>
  (i?.length || 0) >= t &&
  !i.some((e) => e.g === n?.g && e.d === n?.d && e.p === n?.p);
var Oi = "#jxgm";
var l6 = `
${Oi} #gm-faction,${Oi} #gm-picker{min-width:0}
${Oi} .gmp-sec{display:flex;flex-direction:column;gap:6px;min-width:0}
${Oi} .gmp-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
${Oi} .gmp-row select{flex:1 1 150px;min-width:0;max-width:260px}
${Oi} .gmp-row .gmp-search{flex:1 1 100%;width:100%}
${Oi} .gmp-cats{display:flex;gap:4px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;min-width:0}
${Oi} .gmp-cats button{flex:none}
${Oi} .gmp-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px;max-height:min(34dvh,230px);overflow:auto;overscroll-behavior:contain;padding:2px}
${Oi} .gmp-list .gmp-item{display:flex;align-items:center;gap:6px;min-height:40px;padding:2px 6px;text-align:left;font-size:12px;font-weight:500;line-height:1.2}
${Oi} .gmp-ico{flex:none;width:32px;height:32px;object-fit:contain}
${Oi} .gmp-item span{min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
${Oi} .gmp-item small{display:block;font-size:10px;font-weight:400;opacity:.65}
${Oi} .gmp-pick{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 8px}
${Oi} .gmp-pick .gmp-ico{width:40px;height:40px}
${Oi} .gmp-pick b{flex:1 1 150px;min-width:0}
${Oi} .gmp-pick label{display:flex;align-items:center;gap:4px;font-size:12px}
${Oi} .gmp-pick input{width:56px}
${Oi} .gmp-pager{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;opacity:.85}
${Oi} .gmp-muted{margin:0;font-size:12px;opacity:.7}
`;
export { l6, Tf, createSystemSettings };
