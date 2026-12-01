import { kv, Tv, wv, yv, $v, Zm } from "/src/engine/bow-animation.js";
function createHudShell({ root, getState, onAction, env = globalThis }) {
  let o = env.document,
    documentElement = o.documentElement,
    r = (ot) => o.querySelector(ot);
  documentElement.classList.add("hudr");
  let l = o.createElement("div");
  l.id = "hud-root";
  let d = Object.fromEntries(
    kv.map((ot) => {
      let xt = o.createElement("div");
      xt.className = `hz hz-${ot}`;
      xt.dataset.zone = ot;
      l.appendChild(xt);
      return [ot, xt];
    }),
  );
  d.root = l;
  root.appendChild(l);
  let s = o.createElement("div");
  s.id = "expline";
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = "<i></i>";
  d.bc.appendChild(s);
  let p = o.createElement("div");
  p.id = "sysmore";
  p.hidden = true;
  p.setAttribute("role", "menu");
  p.setAttribute("aria-label", "Chức năng khác");
  let h = o.createElement("button");
  h.type = "button";
  h.className = "sys-more";
  h.title = "Chức năng khác";
  h.setAttribute("aria-label", "Chức năng khác");
  h.setAttribute("aria-expanded", "false");
  h.innerHTML = "<i>+</i><span>Thêm</span>";
  function g() {
    let ot = (I) => {
        if (!I || I.hidden || I.closest("[hidden]")) return false;
        for (let B = I; B; B = B.parentElement) {
          let j = env.getComputedStyle(B);
          if (
            j.display === "none" ||
            j.visibility === "hidden" ||
            j.visibility === "collapse" ||
            Number(j.opacity) === 0
          )
            return false;
        }
        let A = I.getBoundingClientRect();
        return (
          A.width > 0 &&
          A.height > 0 &&
          A.right > 0 &&
          A.bottom > 0 &&
          A.left < env.innerWidth &&
          A.top < env.innerHeight
        );
      },
      xt = new Set();
    for (let I of o.querySelectorAll(
      "#vitals [data-action],#ibdock [data-action],#dock [data-action],#actions [data-action],#mdock [data-action],#sysdock [data-action],#server-actions [data-action],#mobile-control-panel [data-control-action]",
    ))
      I.closest("#sysmore,.hud-more") ||
        !ot(I) ||
        xt.add(I.dataset.controlAction || I.dataset.action);
    for (let [I, A] of Object.entries({
      equip: "#vitals #avatar",
      pk: "#vitals .pkbtn,#ibdock .ib-pk",
      daily: "#vitals .dgbtn,#ibdock .ib-daily",
      rank: "#vitals .rankbtn",
      shop: "#ibdock .ib-open",
      addon: "#ibdock .ib-addon,#autoq",
      uudai: "#ibdock .ib-uudai",
      npc: "#minimap",
      settings: 'header nav [data-win="settings"]',
    }))
      [...o.querySelectorAll(A)].some(ot) && xt.add(I);
    for (let I of p.querySelectorAll("[data-action]")) {
      let A = xt.has(I.dataset.action);
      I.toggleAttribute("data-hud-duplicate", A);
      if (A) {
        I.style.setProperty("display", "none", "important");
      } else {
        I.style.removeProperty("display");
      }
    }
  }
  let u = (ot) => {
    if (ot) {
      g();
    }
    p.hidden = !ot;
    h.setAttribute("aria-expanded", String(ot));
    h.classList.toggle("on", ot);
  };
  h.addEventListener("click", (ot) => {
    ot.stopPropagation();
    u(p.hidden);
  });
  p.addEventListener("click", () => u(false));
  o.addEventListener(
    "pointerdown",
    (ot) => {
      if (!p.hidden && !p.contains(ot.target) && !h.contains(ot.target)) {
        u(false);
      }
    },
    true,
  );
  let c = false;
  function m() {
    let ot = r("#server-actions");
    if (!ot || c) return;
    c = true;
    let xt = o.createElement("details");
    xt.className = "hud-more";
    xt.innerHTML =
      '<summary title="Thêm" aria-label="Thêm">⋯</summary><div class="hud-more-list"></div>';
    let I = xt.querySelector(".hud-more-list");
    for (let A of [...ot.querySelectorAll("button")])
      (["stop", "save"].includes(A.dataset.command) ||
        A.dataset.win === "gm") &&
        I.appendChild(A);
    ot.appendChild(xt);
    xt.addEventListener("pointerdown", (A) => A.stopPropagation());
    o.addEventListener(
      "pointerdown",
      (A) => {
        if (xt.open && !xt.contains(A.target)) {
          xt.open = false;
        }
      },
      true,
    );
  }
  let f = new Set();
  function w() {
    let ot = r("#minimap"),
      xt = ot?.querySelector(".mm-bar");
    if (!ot || !xt || xt.classList.contains("mm-head")) return;
    xt.classList.add("mm-head");
    let I = () => {
      for (let B of ["render-fps", "net-ping"]) {
        let j = o.getElementById(B);
        if (!j) continue;
        let F = xt;
        if (j.parentElement !== F) {
          F.appendChild(j);
        }
      }
    };
    I();
    new env.MutationObserver(I).observe(ot, {
      childList: true,
    });
    f.add(I);
    ot.querySelector(".mm-side")?.classList.add("mm-side-min");
  }
  let x = () => {
      let ot = r("#sysdock");
      if (!(!ot || ot.dataset.folded)) {
        ot.dataset.folded = "1";
        for (let xt of [...ot.querySelectorAll("button[data-action]")])
          Tv.includes(xt.dataset.action) || p.appendChild(xt);
        ot.appendChild(h);
      }
    },
    b = () => {
      let ot = r("#vitals");
      if (!ot || ot.dataset.tap) return;
      ot.dataset.tap = "1";
      ot.addEventListener("click", (I) => {
        if (T === "desktop" && !I.target.closest("button")) {
          ot.classList.toggle("vt-full");
        }
      });
      let xt = () => {
        let bottom = ot.getBoundingClientRect().bottom;
        if (bottom > 0) {
          documentElement.style.setProperty(
            "--vt-b",
            `${Math.round(bottom)}px`,
          );
        }
      };
      if (env.ResizeObserver) {
        new env.ResizeObserver(xt).observe(ot);
      }
      env.addEventListener?.("resize", xt);
      env.addEventListener?.("orientationchange", xt);
      xt();
    },
    v = null,
    y = null,
    k = () => {
      let ot = r("#side");
      if (!ot || v) return;
      v = wv({
        side: ot,
        chat: r("#chat"),
        input: r("#chat-text"),
        env,
      });
      let xt = o.createElement("button");
      xt.type = "button";
      xt.className = "chat-fold";
      xt.title = "Thu gọn chat";
      xt.setAttribute("aria-label", "Thu gọn chat");
      xt.textContent = "—";
      ot.appendChild(xt);
      let I = (j) => {
        j = j && !T.startsWith("phone");
        ot.classList.toggle("collapsed", j);
        o.body.classList.remove("chat-min");
        try {
          env.localStorage?.setItem("jx2web.chat.folded", j ? "1" : "0");
        } catch {}
        v.wake(false);
      };
      for (let j of ["pointerdown", "touchstart", "mousedown"])
        xt.addEventListener(j, (F) => F.stopPropagation());
      xt.addEventListener("click", (j) => {
        j.stopPropagation();
        I(true);
      });
      let A = r("#chat-toggle");
      if (A) {
        A.title = "Mở chat";
        A.setAttribute("aria-label", "Mở chat");
        A.onclick = (j) => {
          j.stopPropagation();
          if (ot.classList.contains("collapsed")) {
            I(false);
          } else {
            v.toggle();
          }
        };
      }
      o.body.classList.remove("chat-min");
      let B = false;
      try {
        B = env.localStorage?.getItem("jx2web.chat.folded") === "1";
      } catch {}
      if (B) {
        I(true);
      }
      y = I;
    },
    C = () => {
      let ot = r("#chat-text");
      if (ot) {
        ot.placeholder = T === "desktop" ? "Enter để chat…" : "Nhắn…";
      }
    },
    T = "",
    $ = env.matchMedia?.("(pointer:coarse)") || {
      matches: false,
    },
    M = null,
    E = () =>
      yv({
        width: env.innerWidth,
        height: env.innerHeight,
        coarse: $.matches,
      });
  function S() {
    for (let [A, B] of Object.entries($v)) {
      let j = r(A);
      if (!j || (j.dataset.hudPortal === "minimap" && T !== "desktop"))
        continue;
      let F = d[B[T]];
      if (!F) {
        if (j.__hudHome && j.parentElement !== j.__hudHome) {
          j.__hudHome.appendChild(j);
        }
        delete j.dataset.hz;
        continue;
      }
      if (j.parentElement !== F) {
        j.__hudHome ||= j.parentElement;
        F.appendChild(j);
        if (F !== l) {
          j.dataset.hz = B[T];
        } else {
          delete j.dataset.hz;
        }
      }
    }
    let ot = r(".npcsearch"),
      xt = r("#dock");
    if (ot && xt && ot.parentElement !== xt) {
      xt.insertBefore(ot, r("#npc-card") || null);
    }
    let I = d.br;
    if (p.parentElement !== I) {
      I.appendChild(p);
    }
  }
  function P(ot = false) {
    let xt = E();
    if (xt === T && !ot) return;
    let I = T;
    T = xt;
    documentElement.dataset.layout = T;
    documentElement.dataset.input = $.matches ? "touch" : "mouse";
    documentElement.dataset.orient =
      env.innerHeight > env.innerWidth ? "portrait" : "landscape";
    m();
    w();
    x();
    b();
    k();
    C();
    S();
    u(false);
    if (T.startsWith("phone") && r("#side")?.classList.contains("collapsed")) {
      y?.(false);
    }
    if (v) {
      v.wake(false);
    }
    for (let A of f) A(T, I);
  }
  let q = 1,
    N = 0,
    weakSet = new WeakSet(),
    V = env.ResizeObserver ? new env.ResizeObserver(() => Q()) : null,
    ft = () => {
      N = 0;
      let ot = r("#side"),
        xt = r("#hotbar"),
        I = r("#sysdock");
      if (T !== "desktop" || !xt || !I) {
        documentElement.style.removeProperty("--row-fit");
        documentElement.style.removeProperty("--row-l");
        documentElement.style.removeProperty("--row-r");
        q = 1;
        return;
      }
      for (let at of [ot, xt, I])
        at && V && !weakSet.has(at) && (weakSet.add(at), V.observe(at));
      let A =
          parseFloat(
            env
              .getComputedStyle?.(documentElement)
              ?.getPropertyValue("--hud-ui"),
          ) || 1,
        B = A * q,
        j = (at) =>
          at && !at.hidden ? at.getBoundingClientRect().width / B : 0,
        F = j(ot),
        J = j(xt),
        _ = j(I),
        et = 8,
        O = 12,
        ct = env.innerWidth / A - 2 * et - 2 * O,
        yt = Math.max(0.5, Math.min(1, ct / Math.max(1, F + J + _)));
      if (Math.abs(yt - q) > 0.004) {
        q = yt;
        documentElement.style.setProperty("--row-fit", yt.toFixed(3));
      }
      documentElement.style.setProperty(
        "--row-l",
        `${Math.round(et + F * q + O)}px`,
      );
      documentElement.style.setProperty(
        "--row-r",
        `${Math.round(et + _ * q + O)}px`,
      );
    },
    Q = () => {
      if (!N) {
        N = env.requestAnimationFrame?.(ft) || (ft(), 0);
      }
    };
  env.addEventListener?.("resize", Q);
  f.add(Q);
  env.setTimeout?.(Q, 0);
  let X = () => {
    if (M !== null) {
      env.clearTimeout(M);
    }
    M = env.setTimeout(() => {
      M = null;
      P();
    }, 80);
  };
  env.addEventListener?.("resize", X);
  env.addEventListener?.("orientationchange", X);
  $.addEventListener?.("change", X);
  new env.MutationObserver(() => {
    if (T) {
      S();
    }
  }).observe(root, {
    childList: true,
  });
  new env.MutationObserver(() => {
    if (T) {
      S();
    }
  }).observe(o.body, {
    childList: true,
  });
  P(true);
  let lt = null,
    jt = "",
    _t = null;
  function st(ot) {
    if (!ot) return;
    let player = ot.player,
      I = ot.expNext || 0,
      A = I ? Math.max(0, Math.min(100, (player.exp / I) * 100)) : 0,
      B = A.toFixed(2) + (ot.levelCap ?? "");
    if (B !== jt) {
      jt = B;
      s.firstChild.style.width = `${A}%`;
      s.title = ot.levelCap
        ? `Đã đạt trần cấp ${ot.levelCap}`
        : `Kinh nghiệm ${A.toFixed(2)}%`;
    }
    let j = r("#dock"),
      F = [
        !!ot.gm,
        !!ot.tester,
        ...["meridian", "pearl", "fair", "seal"].map((_) => !!ot.systems?.[_]),
      ].join(",");
    if (F !== _t) {
      _t = F;
      for (let _ of o.querySelectorAll('[data-win="gm"], [data-action="gm"]'))
        ((_.hidden = !(ot.gm || ot.tester)),
          ot.gm || ot.tester
            ? _.style.removeProperty("display")
            : _.style.setProperty("display", "none", "important"));
      if (j) {
        j.classList.toggle("gm", !!ot.gm);
      }
      p.classList.toggle("gm", !!ot.gm);
      r("#sysdock")?.classList.toggle("gm", !!ot.gm);
      p.classList.toggle("tester", !!ot.tester);
      r("#sysdock")?.classList.toggle("tester", !!ot.tester);
      for (let _ of ["meridian", "pearl", "fair", "seal"]) {
        let et = !!ot.systems?.[_];
        p.classList.toggle("sys-" + _, et);
        r("#sysdock")?.classList.toggle("sys-" + _, et);
      }
    }
    let J = (_) => {
      j.classList.toggle("calm", _);
      j.parentElement?.classList.toggle("dock-calm", _);
    };
    if (j) {
      if (player.fight) {
        J(false);
        if (lt !== null) {
          env.clearTimeout(lt);
        }
        lt = env.setTimeout(() => {
          lt = null;
        }, Zm);
      } else {
        if (lt === null && !j.classList.contains("calm")) {
          lt = env.setTimeout(() => {
            lt = null;
            if (!getState?.()?.player?.fight) {
              J(true);
            }
          }, Zm);
        }
      }
    }
  }
  return {
    get layout() {
      return T;
    },
    zones: d,
    root: l,
    update: st,
    onLayout(ot) {
      f.add(ot);
      return () => f.delete(ot);
    },
    relayout: () => P(true),
    chat: {
      open: (ot) => {
        y?.(false);
        v?.wake(ot);
      },
      ghost: () => v?.ghost(),
      toggle: () => v?.toggle(),
      fold: (ot) => y?.(ot),
      get isGhost() {
        return !!v?.isGhost;
      },
    },
    drawer: {
      open: () => u(true),
      close: () => u(false),
      toggle: () => u(p.hidden),
    },
  };
}
export { createHudShell };
