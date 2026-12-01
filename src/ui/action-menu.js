/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
function createActionMenu({ onAction, onOpenChange, canGm = () => false }) {
  let e = matchMedia(
      "(pointer:coarse) and (max-width:1400px), (max-width:760px)",
    ),
    o = (u) => document.querySelector(u),
    a = (u) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${u}</svg>`,
    r = {
      grid: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',
      person:
        '<circle cx="12" cy="7" r="4"/><path d="M4 21v-3a8 8 0 0 1 16 0v3"/>',
      bag: '<rect x="4" y="7" width="16" height="14" rx="3"/><path d="M8 7V5a4 4 0 0 1 8 0v2M8 13h8"/>',
      skill:
        '<path d="m4 20 5-5m-3-3 6 6M8 14 18 3l3 3-11 10M3 3l7 7m4 4 7 7"/>',
      quest: '<path d="M6 3h12v18H6zM9 7h6M9 11h6M9 15h4"/>',
      map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
      castle: '<path d="M4 21V4h4v4h3V4h3v4h3V4h3v17zM10 21v-6h4v6"/>',
      rank: '<path d="M8 21V9h8v12M3 21v-7h5M16 13h5v8M2 21h20"/>',
      build: '<path d="m3 21 8-8m-3-3 6 6m-4-8 6-5 5 5-5 6z"/>',
      share:
        '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
      hammer: '<path d="m14 4 6 6-3 3-6-6zM11 7 3 15l3 3 8-8M15 15l4 4"/>',
      settings:
        '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
      master:
        '<circle cx="8" cy="7" r="3.5"/><path d="M2 21v-2a6 6 0 0 1 12 0v2"/><circle cx="17.5" cy="11" r="2.5"/><path d="M14.5 21v-1.5a3.5 3.5 0 0 1 7 0V21"/>',
    },
    l = {
      skills: "martial-skills",
      inv: "inventory",
      quest: "quests",
      team: "party",
      pk: "pk-training",
      friends: "friends",
      battle: "battlefield",
    },
    d = {
      equip: "/assets/ui/hud-redraw/main-bar/character-0@2x.webp",
      daily: "/assets/ui/hud-redraw/daily-guide-0@2x.webp",
      addon: "/assets/ui/hud-redraw/btn/auto-v4.webp",
      target: "/assets/ui/mobile-v2/target-lock.png",
      gm: "/assets/ui/hud-redraw/main-bar/gm-0@2x.webp",
      guild: "/assets/ui/hud-redraw/main-bar/guild-0@2x.webp",
    },
    s = (u) => {
      if (u === "martial-skills")
        return '<img class="btn-art" src="/assets/ui/addon-sidebar-v5-20261119/skills-hud.webp" alt="" draggable="false">';
      let c = `/assets/ui/hud-redraw/main-bar/${u}-mobile`,
        m = (f) =>
          `image-set(url(${c}-${f}.webp) 1x,url(${c}-${f}@2x.webp) 2x)`;
      return `<i class="btn-art hud-frame-art" aria-hidden="true" style="--hud-a:${m(0)};--hud-d:${m(1)};--hud-h:${m(2)};border:0!important;border-radius:0!important;box-shadow:none!important;background-color:transparent!important"></i>`;
    },
    p = (u, c) =>
      l[c]
        ? s(l[c])
        : d[c]
          ? `<img class="btn-art" src="${d[c]}" alt="" draggable="false">`
          : a(r[u]),
    h = [
      ["person", "Bản thân", "equip"],
      ["bag", "Hành trang", "inv"],
      ["skill", "Võ công", "skills"],
      ["quest", "Nhiệm vụ", "quest"],
      ["share", "Hảo hữu", "friends"],
      ["skill", "Chế độ PK", "pk"],
      ["quest", "Chiến trường", "battle"],
      ["share", "Tổ đội", "team"],
      ["castle", "Bang hội", "guild"],
      ["master", "Sư đồ", "master"],
      ["quest", "Hằng ngày", "daily"],
      ["rank", "Xếp hạng", "rank"],
      ["grid", "Ưu đãi", "uudai"],
      ["grid", "Add-on", "addon"],
      ["grid", "Điều khiển", "target"],
      ["build", "Tester", "gm"],
    ];
  function g() {
    let u = o("#stage");
    if (o("#mobile-menu-toggle")) return;
    let c = document.createElement("button");
    c.id = "mobile-menu-toggle";
    c.type = "button";
    c.setAttribute("aria-label", "Mở menu chức năng");
    c.setAttribute("aria-expanded", "false");
    c.setAttribute("aria-controls", "mobile-menu-panel");
    c.setAttribute("aria-haspopup", "dialog");
    c.innerHTML =
      '<img class="btn-art" src="/assets/ui/hud-redraw/btn/menu-grid.webp" alt="" draggable="false">';
    let m = document.createElement("div");
    m.id = "mobile-menu-shade";
    m.hidden = true;
    let f = document.createElement("section");
    f.id = "mobile-menu-panel";
    f.hidden = true;
    f.setAttribute("role", "dialog");
    f.setAttribute("aria-modal", "true");
    f.setAttribute("aria-label", "Chức năng");
    f.innerHTML =
      '<div class="mobile-menu-head"><b>Chức năng</b><button type="button" class="mobile-menu-settings" data-mobile-settings="1">Cài đặt</button><button type="button" id="mobile-menu-close" aria-label="Đóng menu">×</button></div><div class="mobile-menu-grid">' +
      h
        .map(
          ([S, P, q], N) =>
            `<button type="button" data-mobile-action="${N}">${p(S, q)}<span>${P}</span></button>`,
        )
        .join("") +
      '</div><div id="mobile-menu-camera"><span>Góc nhìn nhân vật</span></div>';
    u.appendChild(c);
    document.body.appendChild(m);
    document.body.appendChild(f);
    let w = () => {
      let S = o("#mobile-zoom");
      return S ? (o("#mobile-menu-camera").appendChild(S), true) : false;
    };
    if (!w()) {
      let mutationObserver = new MutationObserver(() => {
        if (w()) {
          mutationObserver.disconnect();
        }
      });
      mutationObserver.observe(o("#minimap"), {
        childList: true,
      });
    }
    function x() {
      let S = o("#side"),
        P = o('#mdock [data-action="addon"]'),
        q = o('#mdock [data-action="equip"]');
      if (!S || !P || !q) return;
      P.id = "mobile-chat-auto";
      let N = P.querySelector(".quick-label"),
        D = N?.textContent,
        V = P.querySelector(".btn-art");
      if (V && !V.closest(".auto-running-mark")) {
        let _t = document.createElement("span");
        _t.className = "auto-running-mark";
        V.before(_t);
        _t.appendChild(V);
      }
      let ft = document.createElement("style");
      ft.id = "mobile-chat-auto-style";
      ft.textContent = `
body.mobile-chat-auto-ready #mobile-chat-auto#mobile-chat-auto#mobile-chat-auto#mobile-chat-auto{display:flex!important;position:fixed!important;left:var(--auto-chat-left)!important;top:var(--auto-chat-top)!important;right:auto!important;bottom:auto!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;transform:none!important;zoom:1!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;gap:0!important;z-index:12!important}
body.mobile-chat-auto-ready #mobile-chat-auto#mobile-chat-auto#mobile-chat-auto .btn-art{width:32px!important;height:32px!important;object-fit:contain!important;position:static!important;transform:none!important;margin:0!important;flex:none!important}
body.mobile-chat-auto-ready #mobile-chat-auto#mobile-chat-auto#mobile-chat-auto .quick-label{display:block!important;position:static!important;transform:none!important;font:600 11px/12px system-ui!important;text-shadow:0 1px 3px #000!important;color:#fff0cd!important;white-space:nowrap!important}
body.mobile-chat-auto-ready #mobile-chat-auto#mobile-chat-auto::before,body.mobile-chat-auto-ready #mobile-chat-auto#mobile-chat-auto::after{display:none!important}
body.mobile-chat-auto-ready #ibdock#ibdock#ibdock#ibdock .ib-addon{display:none!important}
body.mobile-menu-open #mobile-chat-auto#mobile-chat-auto{visibility:hidden!important;pointer-events:none!important}
#mobile-chat-auto[hidden]{display:none!important}
`;
      document.head.appendChild(ft);
      let Q = 0,
        X = (_t, st) => {
          if (P.style.getPropertyValue(_t) !== st) {
            P.style.setProperty(_t, st);
          }
        };
      function lt() {
        Q = 0;
        let documentElement = document.documentElement,
          st = documentElement.dataset?.layout
            ? documentElement.dataset.layout !== "desktop" &&
              documentElement.dataset.input === "touch"
            : e.matches,
          ot = S.getBoundingClientRect(),
          xt = q.getBoundingClientRect(),
          I = getComputedStyle(S),
          A =
            st &&
            ot.width > 0 &&
            ot.height > 0 &&
            I.display !== "none" &&
            !S.hidden;
        document.body.classList.toggle("mobile-chat-auto-ready", A);
        if (N) {
          N.textContent = A ? "Auto" : D;
        }
        if (!A) {
          P.style.removeProperty("--auto-chat-left");
          P.style.removeProperty("--auto-chat-top");
          return;
        }
        let B = getComputedStyle(documentElement),
          j = parseFloat(B.getPropertyValue("--sl")) || 0,
          F = parseFloat(B.getPropertyValue("--sb")) || 0,
          J = ot.left - 50,
          _ = Math.max(
            4,
            Math.min(
              innerHeight - F - 48,
              xt.height ? xt.top + xt.height / 2 - 22 : ot.bottom - 44,
            ),
          );
        if (J < j + 4) {
          J = j + 4;
          if (
            xt.width &&
            J < xt.right &&
            J + 44 > xt.left &&
            _ < xt.bottom &&
            _ + 44 > xt.top
          ) {
            J = xt.right + 8;
          }
        }
        let et = o("#joy")?.getBoundingClientRect();
        if (
          documentElement.dataset?.layout === "phone-landscape" &&
          et?.width &&
          J < et.right + 4 &&
          J + 44 > et.left &&
          _ < et.bottom + 4 &&
          _ + 44 > et.top
        ) {
          let O = Math.round(et.right + 6);
          if (O + 44 <= ot.left - 2) {
            J = O;
          } else {
            _ = Math.max(4, Math.round(ot.top - 48));
          }
        }
        X("--auto-chat-left", Math.round(J) + "px");
        X("--auto-chat-top", Math.round(_) + "px");
      }
      let jt = () => {
        if (!Q) {
          Q = requestAnimationFrame(lt);
        }
      };
      addEventListener("resize", jt);
      addEventListener("orientationchange", jt);
      e.addEventListener("change", jt);
      if (globalThis.ResizeObserver) {
        new ResizeObserver(jt).observe(S);
      }
      new MutationObserver(jt).observe(S, {
        attributes: true,
        attributeFilter: ["class", "hidden"],
      });
      new MutationObserver(jt).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-layout", "data-input"],
      });
      lt();
      jt();
    }
    x();
    let b = () => {};
    function v() {
      let S = o("#mdock"),
        P = S?.querySelector('[data-action="inv"]');
      if (!P || o("#mobile-control-toggle")) return;
      let q = document.createElement("button");
      q.id = "mobile-control-toggle";
      q.type = "button";
      q.setAttribute("aria-label", "Chuyển sang menu thao tác");
      q.setAttribute("aria-expanded", "false");
      q.setAttribute("aria-controls", "mobile-control-panel");
      q.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="8 8 48 48"><defs><linearGradient id="mobile-control-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4c3"/><stop offset=".45" stop-color="#f1d080"/><stop offset="1" stop-color="#a97626"/></linearGradient></defs><g fill="url(#mobile-control-gold)" stroke="#f9e3a1" stroke-width=".5"><path d="M29 29C15 28 13 21 14 14c8-1 15 3 15 15Z"/><path d="M35 29c0-12 7-16 15-15 1 8-3 15-15 15Z"/><path d="M35 35c13 0 17 7 15 15-8 1-15-3-15-15Z"/><path d="M29 35c0 12-7 16-15 15-1-8 3-15 15-15Z"/></g><path d="m32 29 3 3-3 3-3-3Z" fill="#fff1b8"/></svg>';
      let N = document.createElement("section");
      N.id = "mobile-control-panel";
      N.hidden = true;
      N.setAttribute("role", "toolbar");
      N.setAttribute("aria-label", "Thao tác nhanh");
      let D = [
        ["skill", "Võ công", "skills"],
        ["person", "Nhân vật", "equip"],
        ["quest", "Chiến trường", "battle"],
        ["castle", "Bang hội", "guild"],
        ["quest", "Nhiệm vụ", "quest"],
        ["share", "Tổ đội", "team"],
        ["build", "Tester", "gm"],
        ["settings", "Cài đặt", "settings"],
        ["share", "Hảo hữu", "friends"],
      ];
      N.innerHTML = D.map(
        ([I, A, B]) =>
          `<button type="button" data-control-action="${B}">${p(I, B)}<span>${A}</span></button>`,
      ).join("");
      let V = () => {
          let I = N.querySelector('[data-control-action="gm"]'),
            A = !!canGm();
          I.hidden = !A;
          if (A) {
            I.style.removeProperty("display");
          } else {
            I.style.setProperty("display", "none", "important");
          }
        },
        ft = document.createElement("style");
      ft.id = "mobile-control-menu-style";
      ft.textContent = `
#mobile-control-toggle,#mobile-control-panel{display:none!important}
body.mobile-control-ready #mobile-control-toggle#mobile-control-toggle{position:fixed!important;display:grid!important;place-items:center!important;box-sizing:border-box!important;z-index:12!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;transform:none!important;touch-action:manipulation;pointer-events:auto!important}
#mobile-control-toggle#mobile-control-toggle>:is(img,svg){width:100%!important;height:100%!important;object-fit:contain;pointer-events:none;transition:transform .15s;filter:drop-shadow(0 2px 2px #000b) drop-shadow(0 0 1px #000d)!important}
body.mobile-control-menu-open #mobile-control-toggle>:is(img,svg){transform:rotate(45deg)}
#mobile-control-toggle::before,#mobile-control-toggle::after{display:none!important}
#mobile-control-panel[hidden],#mobile-control-toggle[hidden]{display:none!important}
body.mobile-control-ready #mobile-control-panel#mobile-control-panel:not([hidden]){position:fixed!important;z-index:12!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(44px,1fr);gap:var(--control-gap,3px) 6px;box-sizing:border-box!important;overflow:auto!important;overscroll-behavior:contain;padding:var(--control-padding,4px)!important;border:0!important;border-radius:10px;background:transparent!important;scrollbar-width:thin;pointer-events:auto;touch-action:pan-y;color:#fff0ca;font-family:system-ui}
#mobile-control-panel#mobile-control-panel>button{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:var(--control-button-gap,3px)!important;min-height:44px!important;min-width:0!important;position:relative!important;inset:auto!important;transform:none!important;margin:0!important;padding:var(--control-button-padding,4px)!important;border:0!important;border-radius:8px!important;background:none!important;box-shadow:none!important;color:#fff0ca!important;font:600 var(--control-label,11px)/1.15 system-ui!important;text-shadow:0 1px 3px #000!important;touch-action:manipulation}
#mobile-control-panel#mobile-control-panel>button:active{background:transparent!important;filter:brightness(1.2)}
#mobile-control-panel#mobile-control-panel>button .btn-art,#mobile-control-panel#mobile-control-panel>button svg{display:block!important;position:relative!important;inset:auto!important;transform:none!important;margin:0!important;width:var(--control-icon,44px)!important;height:var(--control-icon,44px)!important;flex:none!important;object-fit:contain!important;color:#f1d080!important;filter:drop-shadow(0 2px 2px #000b) drop-shadow(0 0 1px #000d)!important}
#mobile-control-panel#mobile-control-panel .hud-frame-art{background-image:var(--hud-a);background-size:contain;background-position:center;background-repeat:no-repeat}
body.mobile-control-menu-open :is(#mwheel,#dash-btn,#target-lock,#skill-cancel,#mobile-medicines,#mdock [data-action="target"],#mdock [data-action="equip"]){visibility:hidden!important;pointer-events:none!important}
body.mobile-control-ready #ctx-btn#ctx-btn[data-what="talk"]{display:none!important;visibility:hidden!important;pointer-events:none!important}
body.mobile-menu-open :is(#mobile-control-toggle,#mobile-control-panel){visibility:hidden!important;pointer-events:none!important}
#mobile-control-panel button:focus-visible,#mobile-control-toggle:focus-visible{outline:2px solid #f5dca0!important;outline-offset:-2px}
`;
      document.head.appendChild(ft);
      document.body.append(q, N);
      let Q = new Map(),
        X = 0,
        lt = false,
        jt = () =>
          document.documentElement.dataset?.layout
            ? document.documentElement.dataset.layout !== "desktop" &&
              document.documentElement.dataset.input === "touch"
            : e.matches,
        _t = () => {
          for (let [I, [A, B]] of Q)
            A
              ? I.style.setProperty("transform", A, B)
              : I.style.removeProperty("transform");
          Q.clear();
        };
      function st(I, A = false) {
        V();
        lt = !!(I && jt());
        if (lt && !f.hidden) {
          E(false, false);
        }
        N.hidden = !lt;
        document.body.classList.toggle("mobile-control-menu-open", lt);
        q.setAttribute("aria-expanded", String(lt));
        q.setAttribute(
          "aria-label",
          lt ? "Trở về kỹ năng" : "Chuyển sang menu thao tác",
        );
        if (A && !q.hidden) {
          q.focus();
        }
        xt();
      }
      function ot() {
        X = 0;
        _t();
        V();
        let I = P.getBoundingClientRect(),
          A = getComputedStyle(P),
          B =
            jt() &&
            I.width > 0 &&
            I.height > 0 &&
            A.display !== "none" &&
            A.visibility !== "hidden" &&
            !P.disabled;
        document.body.classList.toggle("mobile-control-ready", B);
        q.hidden = !B;
        if (!B) {
          if (lt) {
            st(false);
          }
          return;
        }
        let j = S.querySelector('[data-action="pickup"]'),
          F = j?.getBoundingClientRect(),
          J = Math.max(
            44,
            F?.width
              ? Math.abs(I.x + I.width / 2 - (F.x + F.width / 2))
              : I.width + 8,
          ),
          et =
            document.documentElement.dataset.layout === "tablet" &&
            document.documentElement.dataset.input === "touch" &&
            innerWidth > innerHeight &&
            innerHeight >= 600 &&
            innerWidth / innerHeight <= 1.6
              ? 24
              : 0;
        for (let U of [o('#actions [data-action="talk"]'), j, P]) {
          if (!U) continue;
          let vt = U.getBoundingClientRect();
          if (!vt.width || !vt.height || Math.abs(vt.y - I.y) > I.height / 2)
            continue;
          let At = U.style.getPropertyValue("transform"),
            it = U.style.getPropertyPriority("transform"),
            transform = getComputedStyle(U).transform;
          Q.set(U, [At, it]);
          U.style.setProperty(
            "transform",
            `translate(-${J}px,-${et}px) ${transform === "none" ? "" : transform}`,
            "important",
          );
        }
        Object.assign(q.style, {
          left: I.x + "px",
          top: I.y - et + "px",
          width: Math.max(44, I.width) + "px",
          height: Math.max(44, I.height) + "px",
        });
        let O = S.querySelector('[data-action="mount"]'),
          ct = O?.getBoundingClientRect();
        if (ct?.height && ct.y <= I.y + I.height / 2) {
          let U = O.style.getPropertyValue("transform"),
            vt = O.style.getPropertyPriority("transform"),
            transform = getComputedStyle(O).transform;
          Q.set(O, [U, vt]);
          O.style.setProperty(
            "transform",
            `translate(${I.x - ct.x}px,${I.bottom + 8 - ct.y}px) ${transform === "none" ? "" : transform}`,
            "important",
          );
          ct = O.getBoundingClientRect();
        }
        let yt = getComputedStyle(document.documentElement),
          at = parseFloat(yt.getPropertyValue("--sb")) || 0,
          tt = innerWidth > innerHeight,
          Y = P.getBoundingClientRect(),
          L = o('#actions [data-action="talk"]')?.getBoundingClientRect(),
          K = tt
            ? Math.max(Y.bottom + 8, ct?.height ? ct.top : 0)
            : Math.max(I.bottom + 6, ct?.height ? ct.bottom + 6 : 0),
          kt = Math.max(44, Math.min(280, innerHeight - K - at - 8)),
          Bt = Math.min(220, Math.max(164, innerWidth * 0.22)),
          Nt = Math.max(6, innerWidth - I.right);
        if (tt) {
          let U = parseFloat(yt.getPropertyValue("--sl")) || 0,
            vt = parseFloat(yt.getPropertyValue("--sr")) || 0,
            At = Y.x + Y.width / 2,
            it =
              L?.width && Math.abs(L.y - Y.y) < Y.height
                ? L.x + L.width / 2
                : At - 2 * J,
            Et = Math.max(72, At - it);
          Bt = Math.min(2 * Et, innerWidth - U - vt - 8);
          let Ft = Math.max(
            U + 4,
            Math.min(innerWidth - vt - 4 - Bt, it - Et / 2),
          );
          Nt = innerWidth - Ft - Bt;
        }
        Object.assign(N.style, {
          right: Nt + "px",
          top: K + "px",
          width: Bt + "px",
          height: kt + "px",
          columnGap: tt ? "0px" : "",
        });
        let ht = kt < 200,
          Kt = tt || ht ? 0 : 4,
          $t = tt ? 4 : ht ? 0 : 3,
          Ct = ht ? 1 : 2,
          Ot = tt || ht ? 1 : 3,
          Z = ht ? 10 : 11,
          nt = Math.max(
            1,
            Math.ceil(
              [...N.querySelectorAll("[data-control-action]")].filter(
                (U) => !U.hidden,
              ).length / 2,
            ),
          ),
          R = Math.max(44, (kt - 2 * Kt - (nt - 1) * $t) / nt),
          dt = Math.min(
            44,
            Math.max(28, Math.floor(R - Z * 1.15 - Ct - 2 * Ot)),
          );
        for (let [U, vt] of Object.entries({
          "--control-icon": dt + "px",
          "--control-gap": $t + "px",
          "--control-padding": Kt + "px",
          "--control-button-gap": Ct + "px",
          "--control-button-padding": Ot + "px",
          "--control-label": Z + "px",
        }))
          N.style.setProperty(U, vt);
      }
      function xt() {
        if (!X) {
          X = requestAnimationFrame(ot);
        }
      }
      for (let I of [q, N])
        for (let A of [
          "pointerdown",
          "pointerup",
          "touchstart",
          "touchend",
          "mousedown",
          "dblclick",
          "wheel",
        ])
          I.addEventListener(A, (B) => B.stopPropagation());
      q.addEventListener("click", (I) => {
        I.stopPropagation();
        st(!lt);
      });
      N.addEventListener("click", (I) => {
        I.stopPropagation();
        let A = I.target.closest("[data-control-action]");
        if (!(
          !A ||
          N.hidden ||
          A.hidden ||
          (A.dataset.controlAction === "gm" && !canGm())
        )) {
          st(false, true);
          onAction(A.dataset.controlAction);
        }
      });
      document.addEventListener(
        "keydown",
        (I) => {
          if (lt && I.key === "Escape") {
            I.stopPropagation();
            I.preventDefault();
            st(false, true);
          }
        },
        true,
      );
      addEventListener("resize", xt);
      addEventListener("orientationchange", xt);
      e.addEventListener("change", xt);
      b = xt;
      new MutationObserver(xt).observe(P, {
        attributes: true,
        attributeFilter: ["disabled"],
      });
      new MutationObserver(xt).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-layout", "data-input"],
      });
      c.addEventListener("click", () => st(false));
      ot();
      xt();
    }
    v();
    function y() {
      let S =
          '#win,#dialog,#shop,#prompt,.jxp,.fwin,[role="dialog"],[aria-modal="true"],dialog',
        P = new Set(),
        weakSet = new WeakSet(),
        N = (_t) => {
          if (
            !_t.isConnected ||
            _t.hidden ||
            _t.getAttribute("aria-hidden") === "true" ||
            _t.closest('[hidden],[aria-hidden="true"]') ||
            (_t.tagName === "DIALOG" && !_t.open)
          )
            return false;
          for (let B = _t; B && B !== document; B = B.parentElement) {
            let j = getComputedStyle(B);
            if (
              j.display === "none" ||
              j.visibility === "hidden" ||
              j.visibility === "collapse" ||
              Number(j.opacity) === 0
            )
              return false;
          }
          let st = _t.getBoundingClientRect(),
            ot = Math.max(0, st.left),
            xt = Math.max(0, st.top),
            I = Math.min(innerWidth, st.right),
            A = Math.min(innerHeight, st.bottom);
          for (
            let parentElement = _t.parentElement;
            parentElement;
            parentElement = parentElement.parentElement
          ) {
            let j = getComputedStyle(parentElement),
              F = /^(hidden|clip|auto|scroll)$/.test(j.overflowX),
              J = /^(hidden|clip|auto|scroll)$/.test(j.overflowY);
            if (!F && !J) continue;
            let _ = parentElement.getBoundingClientRect();
            if (F) {
              ot = Math.max(ot, _.left);
              I = Math.min(I, _.right);
            }
            if (J) {
              xt = Math.max(xt, _.top);
              A = Math.min(A, _.bottom);
            }
          }
          return I - ot > 1 && A - xt > 1;
        },
        D = () => {
          let _t = false;
          for (let ot of P)
            (!ot.isConnected || !ot.matches(S)) && (P.delete(ot), (_t = true));
          if (_t) {
            mutationObserver.disconnect();
            weakSet = new WeakSet();
            for (let ot of P) X(ot);
          }
          let st = [...P].some(N);
          if (
            document.body.classList.contains("mobile-hud-modal-open") !== st
          ) {
            document.body.classList.toggle("mobile-hud-modal-open", st);
          }
        },
        V = false,
        ft = () => {
          if (!V) {
            V = true;
            requestAnimationFrame(() => {
              V = false;
              D();
            });
          }
        };
      addEventListener("resize", ft);
      addEventListener("scroll", ft, true);
      let mutationObserver = new MutationObserver(ft),
        X = (_t) => {
          for (let st = _t; st; st = st.parentElement)
            weakSet.has(st) ||
              (weakSet.add(st),
              mutationObserver.observe(st, {
                attributes: true,
                attributeFilter: [
                  "hidden",
                  "class",
                  "style",
                  "open",
                  "aria-hidden",
                ],
              }));
        },
        lt = (_t) => {
          P.add(_t);
          X(_t);
        };
      document.querySelectorAll(S).forEach(lt);
      new MutationObserver((_t) => {
        let st = false;
        for (let ot of _t) {
          if (ot.removedNodes.length && [...P].some((xt) => !xt.isConnected)) {
            st = true;
          }
          for (let xt of ot.addedNodes)
            if (xt instanceof Element) {
              if (xt.matches(S)) {
                lt(xt);
                st = true;
              }
              for (let I of xt.querySelectorAll(S)) (lt(I), (st = true));
            }
        }
        if (st) {
          D();
        }
      }).observe(document.body, {
        childList: true,
        subtree: true,
      });
      let jt = document.createElement("style");
      jt.id = "mobile-hud-modal-layer-style";
      jt.textContent = `
#autoq#autoq{z-index:12!important}
body.mobile-hud-modal-open :is(#mobile-control-toggle#mobile-control-toggle,#mobile-control-panel#mobile-control-panel,#mobile-chat-auto#mobile-chat-auto,#autoq#autoq){visibility:hidden!important;pointer-events:none!important}
`;
      document.head.appendChild(jt);
      D();
    }
    y();
    let k = o("#mobile-menu-close"),
      C = (S) => {
        if (!S || S.closest("[hidden]")) return false;
        let P = S.getBoundingClientRect();
        if (!P.width || !P.height) return false;
        for (let q = S; q instanceof Element; q = q.parentElement) {
          let N = getComputedStyle(q);
          if (
            N.display === "none" ||
            N.visibility === "hidden" ||
            N.visibility === "collapse" ||
            Number(N.opacity) === 0
          )
            return false;
        }
        return true;
      },
      T = (S) => {
        if (!C(S)) return false;
        let P = S.getBoundingClientRect();
        return (
          P.right > 0 &&
          P.bottom > 0 &&
          P.left < innerWidth &&
          P.top < innerHeight
        );
      },
      $ = () => [...f.querySelectorAll("button:not([disabled])")].filter(C),
      M = () => {
        let S = new Set(),
          P = document.body.classList.contains("mobile-menu-open");
        if (P) {
          document.body.classList.remove("mobile-menu-open");
        }
        for (let q of document.querySelectorAll(
          "#actions [data-action],#mdock [data-action],#sysdock [data-action],#dock [data-action],#ibdock [data-action],#vitals [data-action]",
        ))
          !q.closest("#sysmore,.hud-more") && T(q) && S.add(q.dataset.action);
        for (let [q, N] of Object.entries({
          equip: "#vitals #avatar",
          pk: "#vitals .pkbtn,#ibdock .ib-pk",
          daily: "#vitals .dgbtn,#ibdock .ib-daily",
          rank: "#vitals .rankbtn",
          addon: "#ibdock .ib-addon",
          uudai: "#ibdock .ib-uudai",
        }))
          [...document.querySelectorAll(N)].some(T) && S.add(q);
        if (P) {
          document.body.classList.add("mobile-menu-open");
        }
        for (let q of f.querySelectorAll("[data-mobile-action]")) {
          let N = h[Number(q.dataset.mobileAction)]?.[2],
            D = S.has(N) || (N === "gm" && !canGm());
          q.hidden = D;
          if (D) {
            q.style.setProperty("display", "none", "important");
          } else {
            q.style.removeProperty("display");
          }
        }
      };
    addEventListener("resize", () => {
      if (!f.hidden) {
        requestAnimationFrame(() => {
          if (!f.hidden) {
            M();
            if (
              !C(document.activeElement) ||
              !f.contains(document.activeElement)
            ) {
              $()[0]?.focus();
            }
          }
        });
      }
    });
    function E(S, P = true) {
      for (let q of f.querySelectorAll("[data-mobile-action]"))
        h[Number(q.dataset.mobileAction)]?.[2] === "gm" &&
          ((q.hidden = !canGm()),
          canGm()
            ? q.style.removeProperty("display")
            : q.style.setProperty("display", "none", "important"));
      S = S && e.matches;
      if (S) {
        document.body.classList.remove("nav-open", "dock-open");
        M();
      }
      f.hidden = m.hidden = !S;
      c.setAttribute("aria-expanded", String(S));
      c.setAttribute(
        "aria-label",
        S ? "Đóng menu chức năng" : "Mở menu chức năng",
      );
      document.body.classList.toggle("mobile-menu-open", S);
      onOpenChange(S);
      b();
      if (S) {
        (T(k) ? k : $()[0])?.focus();
      } else {
        if (P && e.matches) {
          c.focus();
        }
      }
    }
    for (let S of [c, f, m])
      for (let P of [
        "pointerdown",
        "pointerup",
        "touchstart",
        "touchend",
        "mousedown",
        "dblclick",
      ])
        S.addEventListener(P, (q) => q.stopPropagation());
    c.addEventListener("click", (S) => {
      S.stopPropagation();
      E(f.hidden);
    });
    m.addEventListener("click", (S) => {
      S.stopPropagation();
      E(false);
    });
    f.addEventListener("click", (S) => {
      S.stopPropagation();
      if (S.target.closest("#mobile-menu-close")) return E(false);
      if (S.target.closest("[data-mobile-settings]")) {
        E(false);
        onAction("settings");
        return;
      }
      let P = S.target.closest("[data-mobile-action]");
      if (!P || P.hidden) return;
      let q = h[Number(P.dataset.mobileAction)];
      if (q) {
        E(false);
        onAction(q[2]);
      }
    });
    document.addEventListener(
      "keydown",
      (S) => {
        if (
          !f.hidden &&
          (S.stopPropagation(),
          S.key === "Escape" && (S.preventDefault(), E(false)),
          S.key === "Tab")
        ) {
          let P = $(),
            q = P[0],
            N = P[P.length - 1];
          if (S.shiftKey && document.activeElement === q) {
            S.preventDefault();
            N?.focus();
          } else {
            if (!S.shiftKey && document.activeElement === N) {
              S.preventDefault();
              q?.focus();
            }
          }
        }
      },
      true,
    );
    e.addEventListener("change", () => E(false, false));
    document.documentElement.classList.add("mobile-menu-ready");
  }
  g();
}
export { createActionMenu };
