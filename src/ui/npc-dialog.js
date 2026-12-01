function renderNpcDialog(i, n, t = globalThis.document, { through = "" } = {}) {
  for (let o of ["pointerdown", "pointerup", "pointercancel"])
    i.addEventListener(o, (a) => a.stopPropagation());
  i.addEventListener("click", (o) => {
    if (
      i.hidden ||
      (o.target !== i && !o.target.closest("[data-dialog-close]"))
    )
      return;
    o.preventDefault();
    o.stopPropagation();
    let a =
      through && o.target === i && Number.isFinite(o.clientX)
        ? t
            .elementsFromPoint?.(o.clientX, o.clientY)
            ?.map((r) => r.closest?.(through))
            .find((r) => r && !r.disabled && !i.contains(r))
        : null;
    n();
    a?.click();
  });
  t.addEventListener(
    "keydown",
    (o) => {
      if (!(i.hidden || o.key !== "Escape")) {
        o.preventDefault();
        o.stopImmediatePropagation();
        n();
      }
    },
    true,
  );
}
var z3 = {
  yellow: "#ffef3a",
  yelow: "#ffef3a",
  yello: "#ffef3a",
  yelllow: "#ffef3a",
  yeloow: "#ffef3a",
  green: "#00ff00",
  red: "#ff5a46",
  red2: "#ff7a6a",
  gold: "#ffc83c",
  blue: "#6fb6ff",
  white: "#ffffff",
  gray: "#aab3aa",
  grey: "#aab3aa",
  pink: "#ff9ad5",
  metal: "#f0e6b4",
  wood: "#7ce07c",
  water: "#6fc3ff",
  fire: "#ff8a3d",
  earth: "#d9aa66",
};
var K3 = (i) =>
  String(i).replace(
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
function gr(i) {
  let n = "",
    t = false;
  for (let e of String(i ?? "").split(/(<[^<>]*>)/)) {
    let o = /^<(\/?)(\w+)(?:=([^>]*))?>$/.exec(e);
    if (!o) {
      if (!/^<[^<>]*>$/.test(e)) {
        n += K3(
          e.replace(
            /\|/g,
            `
`,
          ),
        ).replace(/\n/g, "<br>");
      }
      continue;
    }
    let a = o[2].toLowerCase();
    if (a === "enter") {
      n += "<br>";
      continue;
    }
    if (a !== "color") continue;
    if (t) {
      n += "</span>";
      t = false;
    }
    let r =
      z3[
        String(o[3] || "")
          .trim()
          .toLowerCase()
      ];
    if (r && !o[1]) {
      n += `<span style="color:${r}">`;
      t = true;
    }
  }
  return n + (t ? "</span>" : "");
}
var G3 = `
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog{padding:8px 8px min(120px,20vh)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg{width:min(100%,720px)!important;min-height:0!important;max-height:min(74vh,580px)!important;display:flex!important;flex-direction:column!important;padding:0!important;
  border:1px solid rgba(255,255,255,.10)!important;border-image:none!important;border-radius:16px!important;background:#1F2124!important;overflow:hidden;filter:none!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 24px 60px rgba(0,0,0,.55)!important;color:#F2F3F5!important;font:400 14.5px/1.55 var(--lg-font)!important;text-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg[data-kind=talk]{width:min(100%,640px)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-head{flex:none;display:flex;align-items:flex-start;gap:14px;padding:16px 12px 14px 18px;border-bottom:1px solid rgba(255,255,255,.07)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face{flex:none;width:56px;height:56px;border-radius:12px;background:radial-gradient(circle at 50% 35%,#4A4D53,#24262A);display:flex;align-items:center;justify-content:center;
  overflow:hidden;color:#E6C27A;font:700 19px/1 var(--lg-font);letter-spacing:-.01em}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face[hidden]{display:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face.pic{background-size:cover,auto;background-position:center;background-repeat:no-repeat;color:transparent}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;padding-top:2px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-npc{position:static!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;
  color:#00ff00!important;font:700 18px/24px var(--lg-font)!important;text-shadow:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-npc[hidden]{display:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-msg{flex:none!important;max-height:min(28vh,230px);min-height:0!important;overflow-y:auto;padding:0 6px 0 0!important;color:#D5D8DD;font:400 14.5px/23px var(--lg-font);
  overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#43464C transparent}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-msg:empty{display:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog [data-dialog-close]{position:static!important;inset:auto!important;flex:none;display:grid!important;place-items:center;width:32px!important;height:32px!important;margin:0!important;padding:0!important;
  border:0!important;border-radius:8px!important;background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important;font:400 20px/1 var(--lg-font)!important;text-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog [data-dialog-close]:hover{background:#34373C!important;color:#F2F3F5!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-list{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts{position:relative;flex:1 1 auto!important;min-height:0;max-height:none!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:2px!important;
  margin:0!important;padding:8px 10px!important;overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#5A5E66 transparent}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts::-webkit-scrollbar{width:8px}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts::-webkit-scrollbar-thumb{background:#5A5E66;border-radius:4px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button{display:flex!important;align-items:flex-start;gap:12px;flex:none!important;width:100%!important;min-height:44px;margin:0!important;padding:10px 12px!important;box-sizing:border-box;
  border:0!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important;color:#F2F3F5!important;font:500 14.5px/22px var(--lg-font)!important;
  text-shadow:none!important;text-align:left!important;cursor:pointer;touch-action:manipulation}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button::after{content:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button:hover{background:#2A2C30!important;color:#F2F3F5!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button.sel{background:#2E3034!important;box-shadow:inset 3px 0 0 #E6C27A!important;color:#F2F3F5!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-k{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;margin-top:1px;padding:0 5px;box-sizing:border-box;border-radius:5px;
  background:#34373C;border-bottom:2px solid #232528;color:#D5D8DD;font:700 11px/1 var(--lg-font);font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-k.off{visibility:hidden}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button.sel .dlg-k{background:#E6C27A;border-bottom-color:#A88A4E;color:#1B1A17}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-t{flex:1;min-width:0;overflow-wrap:anywhere}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-cost{display:block;color:#9CA1A9;font:400 12.5px/18px var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-fade{position:absolute;left:0;right:10px;bottom:0;height:44px;pointer-events:none;background:linear-gradient(rgba(31,33,36,0),#1F2124);opacity:0;transition:opacity .15s}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-list.more-down .dlg-fade{opacity:1}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-foot{flex:none;display:flex;align-items:center;gap:8px;min-height:52px;padding:6px 14px;box-sizing:border-box;border-top:1px solid rgba(255,255,255,.07);
  color:#9CA1A9;font:500 12.5px/18px var(--lg-font);font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-more{height:36px;padding:0 14px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#2A2C30;color:#F2F3F5;font:600 13px/1 var(--lg-font);cursor:pointer;touch-action:manipulation}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-more:hover{background:#34373C}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-more[hidden],html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-count[hidden]{display:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-keys{margin-left:auto;display:flex;align-items:center;gap:6px;white-space:nowrap}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-keys kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:5px;background:#34373C;
  border-bottom:2px solid #232528;color:#D5D8DD;font:700 11px/1 var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg.dlg-noopts :is(.dlg-list,.dlg-foot){display:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg[data-kind=talk] .dlg-count{display:none}
@media (pointer:coarse){html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-keys{display:none}}
@media (max-width:700px){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog{padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px))!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg[data-kind=talk]{width:100%!important;max-height:80dvh!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-head{gap:10px;padding:12px 8px 10px 12px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face{width:44px;height:44px;border-radius:10px;font-size:15px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-npc{font-size:16px!important;line-height:22px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-msg{max-height:26dvh}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog [data-dialog-close]{width:40px!important;height:40px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts{padding:6px 6px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-foot{min-height:48px;padding:4px 10px}
}
@media (max-width:430px){html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face{width:36px;height:36px;border-radius:9px;font-size:13px}}
@media (max-height:500px){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog{padding:8px calc(8px + env(safe-area-inset-right,0px)) 8px calc(8px + env(safe-area-inset-left,0px))!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .npc-dlg[data-kind=talk]{max-height:calc(100dvh - 16px)!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-head{gap:10px;padding:8px 8px 8px 12px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-face{width:40px;height:40px;border-radius:10px;font-size:14px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-npc{font-size:15px!important;line-height:20px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-main{gap:2px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-msg{max-height:24dvh;font-size:14px;line-height:21px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog [data-dialog-close]{width:40px!important;height:40px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts{padding:4px 8px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog #dlg-opts button{min-height:40px;padding:8px 10px!important;font-size:14px!important;line-height:21px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-foot{min-height:44px;padding:3px 10px}
}
@media (prefers-reduced-motion:reduce){html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #dialog .dlg-fade{transition:none}}
`;
var V3 = (i) => String(i).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Uu(i, n) {
  for (let t of [...i.childNodes]) {
    if (n <= 0) break;
    if (t.nodeType === 3) {
      let nodeValue = t.nodeValue;
      if (nodeValue.length <= n) {
        n -= nodeValue.length;
        t.remove();
      } else {
        t.nodeValue = nodeValue.slice(n);
        n = 0;
      }
    } else
      t.nodeType === 1 &&
        t.nodeName !== "BR" &&
        ((n = Uu(t, n)), t.textContent || t.remove());
  }
  return n;
}
function X3(i) {
  for (
    ;
    i.firstChild &&
    (i.firstChild.nodeName === "BR" ||
      (i.firstChild.nodeType === 3 && !i.firstChild.nodeValue.trim()));
  )
    i.firstChild.remove();
  if (i.firstChild?.nodeType === 3) {
    i.firstChild.nodeValue = i.firstChild.nodeValue.replace(/^\s+/, "");
  }
}
function installNpcDialogStyles(i, n = globalThis.document) {
  let t = i?.querySelector?.(".npc-dlg"),
    e = t?.querySelector("#dlg-npc"),
    o = t?.querySelector("#dlg-msg"),
    a = t?.querySelector("#dlg-opts");
  if (!t || !e || !o || !a || t.querySelector(".dlg-head") || !n?.createElement)
    return null;
  if (n.head && !n.getElementById("dialog-style")) {
    let v = n.createElement("style");
    v.id = "dialog-style";
    v.textContent = G3;
    n.head.appendChild(v);
  }
  let r = (v, y) => {
      let k = n.createElement(v);
      k.className = y;
      return k;
    },
    l = r("div", "dlg-head"),
    d = r("div", "dlg-face"),
    s = r("div", "dlg-main"),
    p = r("div", "dlg-list"),
    h = r("div", "dlg-fade"),
    g = r("div", "dlg-foot");
  d.setAttribute("aria-hidden", "true");
  let u = t.querySelector("[data-dialog-close]");
  t.insertBefore(l, t.firstChild);
  s.append(e, o);
  l.append(d, s);
  if (u) {
    l.append(u);
  }
  t.insertBefore(p, l.nextSibling);
  p.append(a, h);
  g.innerHTML =
    '<span class="dlg-count"></span><button type="button" class="dlg-more" hidden></button><span class="dlg-keys"><kbd>1–9</kbd>chọn ·<kbd>Esc</kbd>đóng</span>';
  t.append(g);
  let c = g.querySelector(".dlg-count"),
    m = g.querySelector(".dlg-more"),
    f = () => [...a.querySelectorAll("[data-option]")],
    w = () => {
      let v = f(),
        y = a.scrollTop + a.clientHeight;
      p.classList.toggle("more-down", a.scrollHeight - y > 2);
      let k = v.filter((C) => C.offsetTop + C.offsetHeight > y + 2).length;
      m.hidden = !k;
      m.textContent = `Còn ${k} lựa chọn ↓`;
      c.hidden = !!k;
      c.textContent = `${v.length} lựa chọn`;
    };
  m.addEventListener("click", (v) => {
    v.stopPropagation();
    a.scrollBy?.({
      top: Math.max(44, a.clientHeight - 44),
      behavior: "smooth",
    });
  });
  a.addEventListener("scroll", w, {
    passive: true,
  });
  globalThis.addEventListener?.("resize", w);
  let x = () => {
      let v = (e.textContent || "").trim();
      e.hidden = !v;
      d.hidden = !v;
      d.textContent = v.split(/\s+/)[0].slice(0, 3);
      let y =
        v && new RegExp(`^\\s*${V3(v)}\\s*[:：]\\s*`).exec(o.textContent || "");
      if (y) {
        Uu(o, y[0].length);
        X3(o);
      }
      let k = f();
      k.forEach((C, T) => {
        if (C.querySelector(".dlg-k")) return;
        let lastChild = C.lastChild,
          M =
            lastChild?.nodeType === 3 &&
            /^([\s\S]*?)\s*\(([^()]+)\)\s*$/.exec(lastChild.nodeValue),
          E = r("span", "dlg-t");
        if (M && (M[1].trim() || lastChild.previousSibling)) {
          lastChild.nodeValue = M[1];
          let P = r("small", "dlg-cost");
          P.textContent = M[2].trim();
          E.append(...C.childNodes, P);
        } else E.append(...C.childNodes);
        let S = r("kbd", T < 9 ? "dlg-k" : "dlg-k off");
        S.textContent = T < 9 ? String(T + 1) : "";
        C.append(S, E);
      });
      t.classList.toggle("dlg-noopts", !k.length);
      a.scrollTop = 0;
      w();
    },
    b =
      typeof MutationObserver == "function"
        ? new MutationObserver(() => {
            x();
            b.takeRecords();
          })
        : null;
  b?.observe(o, {
    childList: true,
  });
  b?.observe(a, {
    childList: true,
  });
  if (typeof ResizeObserver == "function") {
    new ResizeObserver(w).observe(a);
  }
  x();
  b?.takeRecords();
  return x;
}
function Qu(i, n, t = globalThis.document) {
  installNpcDialogStyles(i, t);
  let e = () => [...i.querySelectorAll("[data-option]")],
    o = (a, r = true) => {
      let l = e();
      l.forEach((d, s) => d.classList.toggle("sel", s === a));
      if (r) {
        l[a]?.scrollIntoView?.({
          block: "nearest",
        });
      }
    };
  i.addEventListener("pointerover", (a) => {
    let r = a.pointerType === "mouse" && a.target.closest?.("[data-option]");
    if (r) {
      o(e().indexOf(r), false);
    }
  });
  t.addEventListener(
    "keydown",
    (a) => {
      if (i.hidden || a.target?.closest?.("input,textarea,select")) return;
      let r = e();
      if (!r.length) return;
      let l = r.findIndex((d) => d.classList.contains("sel"));
      if (a.key === "ArrowDown" || a.key === "ArrowUp")
        o(
          l < 0
            ? a.key === "ArrowDown"
              ? 0
              : r.length - 1
            : (l + (a.key === "ArrowDown" ? 1 : r.length - 1)) % r.length,
        );
      else if (
        (a.key === "Enter" || a.key === " ") &&
        (l >= 0 || r.length === 1)
      )
        n(Math.max(0, l));
      else if (a.key === "Enter" || a.key === " ") o(0);
      else if (
        /^[1-9]$/.test(a.key) &&
        !a.ctrlKey &&
        !a.altKey &&
        !a.metaKey &&
        Number(a.key) <= r.length
      )
        (o(Number(a.key) - 1), n(Number(a.key) - 1));
      else return;
      a.preventDefault();
      a.stopImmediatePropagation();
    },
    true,
  );
}
function Yu(i, n) {
  if (i.type !== "number")
    return {
      value: n,
    };
  let t = Number(n);
  return !String(n).trim() || !Number.isSafeInteger(t) || t < i.min || t > i.max
    ? {
        error: `Nhập số nguyên từ ${i.min} đến ${i.max}.`,
      }
    : {
        value: t,
      };
}
var JXDAILY_STYLE = `
#jxdaily{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 12px));max-height:calc(100dvh - 12px);display:flex;flex-direction:column}
#jxdaily .jxp-body{display:flex;flex-direction:column;gap:6px;padding:6px 10px 10px;min-height:0;flex:1;color:#e9eef7;font:13px/1.4 var(--lg-font)}
.dg-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;flex:none}
.dg-tabs button{flex:none;min-height:30px;padding:2px 12px;border:1px solid rgba(255,255,255,.18);border-radius:6px;background:rgba(0,0,0,.25);color:#ffe35a;font:600 12px var(--lg-font);touch-action:manipulation}
.dg-tabs button.on{background:rgba(255,255,255,.16);color:#fff}
.dg-list{display:flex;flex-direction:column;gap:6px;overflow:auto;min-height:0;flex:1;max-height:min(60dvh,420px)}
.dg-row{display:grid;grid-template-columns:44px 1fr auto;gap:4px 8px;align-items:start;padding:6px;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:rgba(0,0,0,.22)}
.dg-row.off{opacity:.55}.dg-row img{width:40px;height:40px;object-fit:contain}
.dg-name{color:#a6ffca;font-weight:600}.dg-meta{display:flex;gap:4px 12px;flex-wrap:wrap;color:#cfd8e3;font-size:12px}
.dg-why{color:#ff8a76;font-size:12px}.dg-simple{grid-column:2/-1;color:#dfe6ef;font-size:12px}
.dg-out{display:flex;gap:2px 10px;flex-wrap:wrap;font-size:12px}.dg-out i{color:#ffd23a;font-style:normal;letter-spacing:-1px}
.dg-btns{display:flex;flex-direction:column;gap:4px}
.dg-btns button{min-height:28px;padding:0 10px;border:1px solid rgba(255,255,255,.2);border-radius:5px;background:rgba(255,255,255,.08);color:#fff;font:12px var(--lg-font);white-space:nowrap;touch-action:manipulation}
.dg-btns button:disabled{opacity:.4}
.dg-detail{grid-column:1/-1;padding:6px 8px;border-radius:6px;background:rgba(0,0,0,.3);font-size:12px}
.dg-auto{display:flex;gap:6px;align-items:center;flex:none;color:#cfd8e3;font-size:12px}
.dg-empty{opacity:.7;text-align:center;padding:12px}
@media (pointer:coarse){.dg-btns button{min-height:34px}}
`;
var Ju = "jx2web.dailyGuideAuto";
var Sp = {
  get() {
    try {
      return localStorage.getItem(Ju) === "1";
    } catch {
      return false;
    }
  },
  set(i) {
    try {
      localStorage.setItem(Ju, i ? "1" : "0");
    } catch {}
  },
};
var Zu = (i) => i.getFullYear() * 1e4 + (i.getMonth() + 1) * 100 + i.getDate();
var Y3 = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
var tg = {
  52: {
    name: "Đại hội tỷ võ - Đơn đấu",
    lv: [60, 0],
    join: "tyvo",
    link: "",
    output: "EXP<enter>Huân chương anh hùng",
    stars: [],
    simple:
      "Triều đình cử hành cuộc thi nhằm tuyển chọn người tài, tất cả đại hiệp có thành tích xuất sắc đều được triều đình ban thưởng.",
    detail:
      "<color=yellow>Điều kiện tham gia<color><enter/>    Người chơi cấp 60 trở lên, đã gia nhập môn phái<enter/><color=yellow>NPC tính năng:<color><enter/>    Đặc sứ Đại Hội Tỷ Võ (Biện Kinh [173,176])<enter/><color=yellow>Giới thiệu:<color><enter/>    Vào khu vực đơn đấu, hệ thống tự tìm đối thủ và đưa hai bên lên lôi đài: 20 giây chuẩn bị, 3 phút thi đấu. Thắng sẽ được cộng điểm tích lũy, thua sẽ trừ điểm tích lũy, điểm số liên quan đến khoảng cách điểm của hai bên. Tỷ võ đủ 10 trận trong tuần, hệ thống sẽ tự động đăng ký điểm tích lũy để xếp hạng theo lưu phái.<enter/><color=yellow>Phần thưởng:<color><enter/>    Tỷ võ đủ 10 trận trong tuần có thể nhận thưởng tuần ở Đặc sứ hoặc trong cửa sổ Đại hội tỷ võ.",
  },
};
var ng = (i) =>
  tg[i?.id]
    ? {
        ...i,
        ...tg[i.id],
      }
    : i;
function J3(i, n, t = new Date()) {
  let [e, o] = i.date || [];
  if (e > 0 && (Zu(t) < e || (o > 0 && Zu(t) > o))) return null;
  let [a, r] = i.lv || [];
  return a > 0 && n < a
    ? `Cần cấp ${a}`
    : r > 0 && n > r
      ? `Chỉ dưới cấp ${r + 1}`
      : i.week?.length &&
          !i.week.some((l) => l > 0 && l < 8 && l % 7 === t.getDay())
        ? `Mở vào ${i.week.map((l) => Y3[l % 7]).join(", ")}`
        : "";
}
export { JXDAILY_STYLE, gr, ng, J3, Sp, renderNpcDialog, Qu, Yu };
