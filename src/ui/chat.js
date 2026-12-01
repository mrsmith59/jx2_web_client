import { Gu, U0, zu, Vu } from "/src/ui/chat-faces.js";
import { CHAT_EMOTES } from "/src/data/chat-emotes.js";
var Ko = {
  name: [220, 220, 220],
  nameBorder: [0, 0, 0],
  text: [255, 249, 148],
  maxLines: 120,
  system: {
    color: [255, 0, 0],
    border: [0, 0, 0],
  },
  channels: {
    near: {
      menu: "Gần",
      format: "Cận",
      color: [255, 255, 255],
      border: [49, 21, 0],
      icon: [47, 13],
      interval: 3e3,
    },
    team: {
      menu: "Đội ngũ",
      format: "Tổ",
      color: [64, 190, 255],
      border: [11, 0, 134],
      icon: [47, 13],
      interval: 1e3,
    },
    world: {
      menu: "Thế giới",
      format: "Thế giới",
      color: [146, 255, 143],
      border: [0, 45, 0],
      icon: [47, 13],
      interval: 1e4,
    },
    faction: {
      menu: "Môn phái",
      format: "\\F<Faction#>",
      color: [255, 244, 0],
      border: [73, 0, 0],
      icon: [47, 13],
      interval: 1e4,
    },
    sys: {
      menu: "Kênh hệ thống",
      format: "GM",
      color: [255, 0, 0],
      border: [0, 0, 0],
      icon: [13, 12],
      interval: 15e3,
    },
    city: {
      menu: "Kênh thành thị",
      format: "Thành",
      color: [169, 255, 224],
      border: [19, 19, 19],
      icon: [23, 13],
      interval: 1e9,
    },
    tong: {
      menu: "Bang phái",
      format: "Bang hội",
      color: [0, 255, 255],
      border: [22, 22, 22],
      icon: [47, 13],
      interval: 1e4,
    },
    union: {
      menu: "Kênh liên minh bang hội",
      format: "\\U<TongUnion#>",
      color: [0, 255, 255],
      border: [22, 22, 22],
      icon: [23, 13],
      interval: 1e4,
    },
  },
  whisper: {
    self: {
      color: [255, 226, 168],
      border: [204, 88, 0],
      icon: [47, 13],
    },
    friend: {
      color: [255, 202, 255],
      border: [167, 0, 146],
      icon: [47, 13],
    },
    stranger: {
      color: [252, 151, 255],
      border: [80, 17, 117],
      icon: [23, 21],
    },
  },
  tabs: [
    ["Tổng hợp", 3, 0],
    ["Mật", 2, 0],
    ["Hệ thống", 0, 0],
    ["Môn phái", 1, 2],
    ["Bang phái", 1, 4],
  ],
};
var W9 = (i, n) =>
  i === 3
    ? "all"
    : i === 2
      ? "whisper"
      : i === 0
        ? "sys"
        : n === 2
          ? "faction"
          : n === 4
            ? "tong"
            : "all";
var I9 = Ko.tabs.map(([i, n, t]) => [W9(n, t), i]);
var oy = ["near", "team", "world", "faction", "tong"]
  .map((i) => [i, Ko.channels[i].menu])
  .concat([["whisper", "Mật"]]);
var F9 = {
  faction: "faction",
  tong: "tong",
  whisper: "whisper",
  sys: "sys",
};
var O9 = new Set(["near", "team", "world", "faction", "tong", "city", "union"]);
function ry(i, n = (t) => String(t ?? "")) {
  if (
    !i ||
    !["sys", "tip"].includes(i.kind) ||
    i.name != null ||
    i.body != null
  )
    return false;
  let t = String(n(i.text))
    .normalize("NFC")
    .replace(/<[^>]*>/g, "")
    .trim();
  return /^Hiệu lực\s+.+\(\s*\d+(?:[.,]\d+)?\s*(?:giây|phút|giờ)\s*\)\s*$/iu.test(
    t,
  );
}
var sy = (i) =>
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
var ly = (i) => `rgb(${i.join(",")})`;
var dy = (i) => {
  let n = ly(i);
  return `-1px 0 ${n},1px 0 ${n},0 -1px ${n},0 1px ${n}`;
};
var ay = (i) => `color:${ly(i.color)};text-shadow:${dy(i.border)}`;
function z9(i) {
  let n = i?.kind || "sys",
    t = !!i?.body || !!i?.name;
  if (n === "whisper") {
    let e = i.self ? "self" : i.friend ? "friend" : "stranger";
    return {
      ...Ko.whisper[e],
      kind: "whisper",
      icon: `whisper-${e}`,
    };
  }
  return O9.has(n) && Ko.channels[n] && (t || n === "team" || n === "tong")
    ? {
        ...Ko.channels[n],
        kind: n,
        icon: n,
      }
    : {
        ...Ko.system,
        kind: "sys",
        icon: "sys",
      };
}
function cy(i, { text = (e) => String(e ?? ""), markup = null } = {}) {
  let e = z9(i),
    o = document.createElement("div");
  o.className = "chl";
  o.dataset.kind = e.kind;
  let a =
      e.kind === "whisper"
        ? Ko.whisper[e.icon.slice(8)]?.icon
        : Ko.channels[e.icon]?.icon,
    r = a
      ? `<img class="chi" src="/assets/ui/orig/chat/${e.icon}.png" width="${a[0]}" height="${a[1]}" alt="">`
      : "",
    l = i.body !== void 0 || i.name !== void 0,
    d = l ? text(i.name) : "";
  if (e.kind === "whisper" && i.self && i.to) {
    d = `Tới ${text(i.to)}`;
  }
  let s = text(l ? i.body : i.text),
    p =
      e.kind === "sys" && markup && /<color/i.test(s)
        ? markup(s)
        : Gu(
            s.replace(/<(?!pic=\d{1,3}>)[^>]*>/g, "").replace(
              /\|/g,
              `
`,
            ),
          );
  if (/<pic=\d/.test(s)) {
    U0();
  }
  o.innerHTML =
    r +
    (d
      ? `<span class="chn" style="${ay({
          color: Ko.name,
          border: Ko.nameBorder,
        })}">${sy(d)}:</span>`
      : "") +
    `<span class="chw" style="${ay(e)}">${p}</span>`;
  return o;
}
var maxLines = Ko.maxLines;
var K9 = 5555.555555555556;
var G9 = 3;
var Ua = null;
function hy(i) {
  if (!Ua) {
    Ua = document.createElement("div");
    Ua.id = "gain-msg";
    Ua.setAttribute("role", "status");
    Ua.setAttribute("aria-live", "polite");
    document.body.appendChild(Ua);
  }
  let n = document.createElement("div");
  for (
    n.className = "gain-line lg-glass",
      n.innerHTML = i,
      n.style.cssText = `color:rgb(166,255,202);text-shadow:${dy([0, 0, 0])}`,
      Ua.prepend(n);
    Ua.children.length > G9;
  )
    Ua.lastChild.remove();
  setTimeout(() => n.remove(), K9);
}
var vx = (i, n = false) => {
  let t = `/assets/ui/hud-redraw/main-bar/${i}${n ? "-mobile" : ""}`,
    e = (o) => `image-set(url(${t}-${o}.webp) 1x,url(${t}-${o}@2x.webp) 2x)`;
  return `<i class="btn-art hud-frame-art" aria-hidden="true" style="--hud-a:${e(0)};--hud-d:${e(1)};--hud-h:${e(2)};border:0!important;border-radius:0!important;box-shadow:none!important;background-color:transparent!important"></i>`;
};
function V9(i, n, t) {
  let e = CHAT_EMOTES.list[i];
  return e
    ? (t && t !== n ? e[1] : e[2]).replace(/\$N/g, n).replace(/\$n/g, t || "")
    : "";
}
function X9(i) {
  let n = /^\/(\S+)(?:\s+(.+))?$/.exec(i.trim());
  if (!n) return null;
  let t = CHAT_EMOTES.aliases[n[1]] ?? CHAT_EMOTES.aliases[n[1].toLowerCase()];
  return t === void 0
    ? null
    : {
        index: t,
        target: (n[2] || "").trim(),
      };
}
function U9(i, n = () => performance.now()) {
  let t;
  return (e) => {
    let o = n(),
      a = JSON.stringify([e.channel, e.to, e.text, !!e.emote]);
    if (!(t?.key === a && o - t.at < 300))
      return (
        (t = {
          key: a,
          at: o,
        }),
        i("chat", e)
      );
  };
}
function Q9(i, n) {
  let t = false,
    e = false,
    o = false,
    a = false,
    r = () => {
      if (!a) {
        a = true;
        if (t) {
          i.blur();
        }
        setTimeout(() => {
          a = false;
          if (!t) {
            n();
          }
        }, 0);
      }
    };
  i.addEventListener("compositionstart", () => {
    t = true;
    o = false;
  });
  i.addEventListener("compositionend", () => {
    t = false;
    o = false;
    e = true;
    setTimeout(() => {
      e = false;
    }, 0);
  });
  i.addEventListener("blur", () => {
    t = false;
    o = false;
  });
  let l = (d) => t || e || d.isComposing || d.keyCode === 229;
  i.addEventListener("keydown", (d) => {
    if (d.key === "Enter") {
      d.stopPropagation();
      if (l(d)) {
        o = false;
        return;
      }
      d.preventDefault();
      if (!d.repeat) {
        o = true;
      }
    }
  });
  i.addEventListener("keyup", (d) => {
    if (d.key !== "Enter") return;
    d.stopPropagation();
    let s = o;
    o = false;
    if (!(!s || l(d))) {
      d.preventDefault();
      r();
    }
  });
  return r;
}
function createChat({
  send,
  readable,
  toast,
  game,
  state,
  recentPlayer = () => "",
}) {
  let r = (X) => document.querySelector(X),
    l = r("#chat"),
    d = r("#chat-text"),
    s = r("#chat-ch"),
    p = r("#chat-in");
  if (!l || !d || !s) return null;
  let h = globalThis.__JX2_DIST?.socialCss || "/client/social.css";
  if (!document.querySelector(`link[href="${h}"]`)) {
    let X = document.createElement("link");
    X.rel = "stylesheet";
    X.href = h;
    document.head.appendChild(X);
  }
  s.innerHTML = oy
    .map(([X, lt]) => `<option value="${X}">${sy(lt)}</option>`)
    .join("");
  let g = document.createElement("input");
  g.id = "chat-to";
  g.maxLength = 24;
  g.placeholder = "Tên";
  g.autocomplete = "off";
  g.hidden = true;
  s.after(g);
  let u = () => {
    g.hidden = s.value !== "whisper";
  };
  s.onchange = u;
  let c = document.createElement("div");
  c.id = "chat-tabs";
  c.setAttribute("role", "tablist");
  c.innerHTML = I9.map(
    ([X, lt], jt) =>
      `<button type="button" role="tab" data-chf="${X}" aria-selected="${!jt}" class="${jt ? "" : "on"}">${lt}</button>`,
  ).join("");
  c.onclick = (X) => {
    let lt = X.target.closest("[data-chf]");
    if (lt) {
      c.querySelectorAll("button").forEach((jt) => {
        jt.classList.toggle("on", jt === lt);
        jt.setAttribute("aria-selected", String(jt === lt));
      });
      l.dataset.filter = lt.dataset.chf;
      l.scrollTop = l.scrollHeight;
      if (oy.some(([jt]) => jt === lt.dataset.chf)) {
        s.value = lt.dataset.chf;
        u();
      }
    }
  };
  l.before(c);
  let m = "",
    f = U9(send);
  function w(X, lt = {}) {
    let jt = s.value;
    if (!lt.emote) {
      X = zu(X);
    }
    if (jt === "whisper") {
      let _t = g.value.trim() || m;
      if (!_t)
        return (
          toast("Mật đàm: nhập tên người nhận."),
          (g.hidden = false),
          g.focus(),
          false
        );
      g.value = _t;
      f({
        text: X,
        channel: jt,
        to: _t,
        ...lt,
      });
    } else
      f({
        text: X,
        channel: jt,
        to: "",
        ...lt,
      });
    return true;
  }
  function x(X, lt) {
    let jt = readable(state()?.player?.name || "");
    if (!jt) return;
    let _t =
      lt || recentPlayer() || (s.value === "whisper" ? g.value.trim() : "");
    w(V9(X, jt, _t), {
      emote: true,
    });
  }
  let v = Q9(d, () => {
      if (!d.value.trim()) return;
      let X = d.value,
        lt = X9(X);
      d.value = "";
      if (lt) {
        x(lt.index, lt.target);
      } else {
        if (!w(X)) {
          d.value = X;
        }
      }
    }),
    y = (X) => {
      let lt = [...c.querySelectorAll("button")],
        jt = lt.findIndex((_t) => _t.classList.contains("on"));
      lt[(jt + X + lt.length) % lt.length].click();
    },
    k = (X) => {
      let lt = [...s.options],
        selectedIndex = s.selectedIndex;
      for (
        let _t = 0;
        _t < lt.length &&
        ((selectedIndex = (selectedIndex + X + lt.length) % lt.length),
        !!lt[selectedIndex].disabled);
        _t++
      );
      s.selectedIndex = selectedIndex;
      u();
      toast(`Kênh nói: ${lt[selectedIndex].textContent}`);
    },
    C = () => {
      l.replaceChildren();
    },
    T = null;
  function $(X, lt, jt = "") {
    if (!T) {
      T = document.createElement("div");
      T.id = "emote-menu";
      T.hidden = true;
      T.setAttribute("role", "menu");
      document.body.appendChild(T);
      T.addEventListener("click", (ot) => {
        let xt = ot.target.closest("[data-em]");
        if (xt) {
          T.hidden = true;
          x(+xt.dataset.em, T.dataset.target);
        }
      });
      for (let ot of ["pointerdown", "pointerup", "contextmenu", "wheel"])
        T.addEventListener(ot, (xt) => xt.stopPropagation());
      addEventListener("pointerdown", () => {
        if (T) {
          T.hidden = true;
        }
      });
      addEventListener(
        "keydown",
        (ot) => {
          if (ot.key === "Escape" && T && !T.hidden) {
            T.hidden = true;
            ot.stopPropagation();
          }
        },
        true,
      );
    }
    let _t = (ot, xt) =>
      `<button type="button" role="menuitem" data-em="${xt}" title="/${ot[3]}">${readable(ot[0])}</button>`;
    T.innerHTML = `<b>${jt ? `Biểu cảm với ${readable(jt)}` : "Biểu cảm"}</b><div class="em-main">${CHAT_EMOTES.list.slice(0, CHAT_EMOTES.menu).map(_t).join("")}</div><div class="em-more">${CHAT_EMOTES.list
      .slice(CHAT_EMOTES.menu)
      .map((ot, xt) => _t(ot, xt + CHAT_EMOTES.menu))
      .join("")}</div>`;
    T.dataset.target = jt;
    T.hidden = false;
    let st = T.getBoundingClientRect();
    T.style.left = Math.max(4, Math.min(innerWidth - st.width - 4, X)) + "px";
    T.style.top = Math.max(4, Math.min(innerHeight - st.height - 4, lt)) + "px";
  }
  game.on("chat", (X) => {
    if (X.kind === "whisper" && X.whisperFrom) {
      m = X.whisperFrom;
      if (!g.value) {
        g.value = m;
      }
    }
  });
  let M = (X) => {
      s.value = "whisper";
      g.value = X;
      u();
      d.focus();
    },
    E = () => {
      let X = state()?.social?.chat;
      if (X) {
        for (let lt of s.options)
          lt.value === "team"
            ? (lt.disabled = !X.team)
            : lt.value === "faction"
              ? (lt.disabled = !X.faction)
              : lt.value === "tong" && (lt.disabled = !X.tong);
        if (s.selectedOptions[0]?.disabled) {
          s.value = "near";
          u();
        }
      }
    };
  p.classList.add("chat-channels");
  U0();
  let S = document.createElement("button");
  S.type = "button";
  S.id = "chat-face";
  S.title = "Biểu tượng cảm xúc";
  S.setAttribute("aria-label", "Biểu tượng cảm xúc");
  let P = matchMedia(
      "(pointer:coarse) and (max-width:1400px), (max-width:760px)",
    ),
    q = () => {
      S.innerHTML = vx("emotes", P.matches);
    };
  q();
  P.addEventListener("change", q);
  let N = document.createElement("button");
  N.type = "button";
  N.id = "chat-actions";
  N.title = "Động tác";
  N.setAttribute("aria-label", "Động tác");
  N.innerHTML = vx("character-actions");
  let D = document.createElement("button");
  D.type = "button";
  D.id = "chat-send";
  D.title = "Gửi tin";
  D.setAttribute("aria-label", "Gửi tin");
  D.innerHTML = vx("send-message");
  d.after(S, N, D);
  S.addEventListener("click", () =>
    Vu(S, (X) => {
      let lt = d.selectionStart ?? d.value.length,
        jt = d.selectionEnd ?? lt;
      d.value = d.value.slice(0, lt) + X + d.value.slice(jt);
      d.focus();
      d.setSelectionRange(lt + X.length, lt + X.length);
    }),
  );
  N.addEventListener("click", () => {
    let X = N.getBoundingClientRect();
    $(X.left, X.top - 8);
  });
  D.addEventListener("click", v);
  let V = [],
    ft = null;
  function Q(X, lt = 1) {
    if (
      !X ||
      (V.push(...Array(Math.min(5, Math.max(1, lt))).fill(X)), ft && !ft.hidden)
    )
      return;
    if (!ft) {
      ft = document.createElement("div");
      ft.id = "news-strip";
      ft.setAttribute("role", "status");
      ft.innerHTML = "<span></span>";
      document.body.appendChild(ft);
    }
    let jt = () => {
      let _t = V.shift();
      if (_t === void 0) {
        ft.hidden = true;
        return;
      }
      let firstChild = ft.firstChild;
      firstChild.textContent = _t;
      ft.hidden = false;
      if (
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !firstChild.animate
      ) {
        setTimeout(jt, 6e3);
        return;
      }
      firstChild.animate(
        [
          {
            transform: "translateX(100vw)",
          },
          {
            transform: "translateX(-100%)",
          },
        ],
        {
          duration: Math.max(8e3, (_t.length + 40) * 140),
          easing: "linear",
        },
      ).onfinish = jt;
    };
    jt();
  }
  return {
    news: Q,
    whisperTo: M,
    sync: E,
    tabOf: (X) => F9[X] || "sys",
    say: w,
    emote: x,
    emoteMenu: $,
    tabStep: y,
    channelStep: k,
    clear: C,
  };
}
var JXCHAT_STYLE = `
#jxchat{left:calc(6px + var(--sa-l,0px));right:calc(6px + var(--sa-r,0px));top:calc(var(--cm-top,0px) + 6px + var(--sa-t,0px));
  height:calc(var(--cm-h,100dvh) - 12px - var(--sa-t,0px) - var(--sa-b,0px));max-width:760px;margin:0 auto;z-index:60}
#jxchat .jxp-body{flex-direction:column;gap:6px;padding:2px 8px 8px;min-height:0}
#jxchat .cm-tabs{display:flex;gap:6px;flex:none;overflow-x:auto;scrollbar-width:none}
#jxchat .cm-tabs::-webkit-scrollbar{display:none}
#jxchat .cm-tabs button{flex:none;min-height:36px;padding:0 14px;white-space:nowrap;font:600 14px var(--lg-font);touch-action:manipulation}
#jxchat .cm-wrap{position:relative;flex:1;min-height:0;display:flex}
#jxchat-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px 10px;border-radius:10px;
  background:rgba(0,0,0,.34);font:16px/1.45 var(--lg-font);overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
#jxchat-list > .chl{padding:2px 0}
#jxchat-list > .chl .chi{vertical-align:-3px;margin-right:4px}
#jxchat-list[data-filter="faction"] > .chl:not([data-kind="faction"]),#jxchat-list[data-filter="tong"] > .chl:not([data-kind="tong"]),
#jxchat-list[data-filter="whisper"] > .chl:not([data-kind="whisper"]),#jxchat-list[data-filter="sys"] > .chl:not([data-kind="sys"]){display:none}
#jxchat .cm-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;margin:0;pointer-events:none;color:var(--lg-text-2,#b9c0ca);font:14px var(--lg-font)}
#jxchat .cm-new{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);min-height:32px;padding:0 14px;font:600 13px var(--lg-font)}
#jxchat .cm-new[hidden]{display:none}
html body #jxchat #chat-in{display:flex!important;flex:none;gap:6px;align-items:center;min-height:0!important;padding:0!important;background:none!important}
html body #jxchat #chat-in :is(select,input){height:40px!important;min-height:0!important;padding:0 12px!important;font:16px var(--lg-font)!important}
html body #jxchat #chat-in select{flex:none;width:auto!important;max-width:110px}
html body #jxchat #chat-in #chat-to{width:96px;flex:none}
html body #jxchat #chat-in #chat-text{flex:1 1 auto!important;min-width:0!important;width:auto!important}
html body #jxchat #chat-in > button{display:grid!important;place-items:center;flex:none;width:40px!important;height:40px!important;min-width:0!important;padding:0!important}
html body #jxchat #chat-in > button .btn-art{width:100%;height:100%}
`;
function createChatWindow({
  frame,
  isPhone = () => document.documentElement.dataset.layout !== "desktop",
  env = globalThis,
}) {
  let e = env.document,
    o = (S) => e.querySelector(S),
    a = o("#side"),
    r = o("#chat"),
    l = o("#chat-in"),
    d = o("#chat-tabs");
  if (!a || !r || !l) return null;
  let s = e.createElement("style");
  s.id = "jxchat-style";
  s.textContent = JXCHAT_STYLE;
  e.head.appendChild(s);
  let p = frame("jxchat", "Trò chuyện"),
    h = p.querySelector(".jxp-body");
  p.setAttribute("role", "dialog");
  p.setAttribute("aria-label", "Trò chuyện");
  let g = e.createElement("div");
  g.className = "cm-tabs";
  g.setAttribute("role", "tablist");
  let u = e.createElement("div");
  u.className = "cm-wrap";
  let c = e.createElement("div");
  c.id = "jxchat-list";
  c.setAttribute("role", "log");
  c.setAttribute("aria-live", "polite");
  let m = e.createElement("button");
  m.type = "button";
  m.className = "cm-new lg-btn";
  m.hidden = true;
  m.textContent = "↓ Tin mới";
  u.append(c, m);
  h.append(g, u);
  let f = null,
    w = null,
    x = null;
  function b() {
    let S = d?.querySelector("button.on")?.dataset.chf || "all";
    c.dataset.filter = S;
    for (let P of g.children) {
      let q = P.dataset.chf === S;
      P.classList.toggle("on", q);
      P.setAttribute("aria-selected", String(q));
    }
    k();
  }
  g.innerHTML = [...(d?.querySelectorAll("button[data-chf]") || [])]
    .map(
      (S) =>
        `<button type="button" role="tab" data-chf="${S.dataset.chf}">${S.textContent}</button>`,
    )
    .join("");
  g.addEventListener("click", (S) => {
    let P = S.target.closest("[data-chf]");
    if (P) {
      d?.querySelector(`[data-chf="${P.dataset.chf}"]`)?.click();
      b();
      y();
    }
  });
  let v = () => c.scrollHeight - c.scrollTop - c.clientHeight < 24,
    y = () => {
      c.scrollTop = c.scrollHeight;
      m.hidden = true;
    };
  m.addEventListener("click", y);
  c.addEventListener(
    "scroll",
    () => {
      if (v()) {
        m.hidden = true;
      }
    },
    {
      passive: true,
    },
  );
  function k() {
    let S = [...c.children].some(
        (q) => q.classList.contains("chl") && q.offsetParent !== null,
      ),
      P = u.querySelector(".cm-empty");
    if (S) {
      P?.remove();
      return;
    }
    if (!P) {
      P = e.createElement("p");
      P.className = "cm-empty";
      P.textContent = "Chưa có tin nhắn.";
      c.after(P);
    }
  }
  function C(S) {
    let P = v(),
      q = 0;
    for (let N of S)
      for (let D of N.addedNodes)
        D.nodeType === 1 && (c.appendChild(D.cloneNode(true)), q++);
    for (; c.children.length > r.children.length;) c.firstChild.remove();
    if (q) {
      if (P) {
        y();
      } else {
        m.hidden = false;
      }
    }
    k();
  }
  let visualViewport = env.visualViewport,
    $ = () => {
      if (visualViewport) {
        p.style.setProperty("--cm-top", `${visualViewport.offsetTop}px`);
        p.style.setProperty("--cm-h", `${visualViewport.height}px`);
        if (v() || e.activeElement?.id === "chat-text") {
          c.scrollTop = c.scrollHeight;
        }
      }
    };
  function M(S = false) {
    if (!p.hidden) {
      if (S) {
        o("#chat-text")?.focus();
      }
      return;
    }
    c.replaceChildren(...[...r.children].map((P) => P.cloneNode(true)));
    f = l.parentElement;
    w = l.nextSibling;
    h.appendChild(l);
    x = new env.MutationObserver(C);
    x.observe(r, {
      childList: true,
    });
    p.hidden = false;
    e.body.classList.add("jxchat-open");
    $();
    visualViewport?.addEventListener("resize", $);
    visualViewport?.addEventListener("scroll", $);
    b();
    y();
    if (S) {
      o("#chat-text")?.focus();
    }
  }
  function E() {
    if (!p.hidden) {
      if (e.activeElement && l.contains(e.activeElement)) {
        e.activeElement.blur();
      }
      x?.disconnect();
      x = null;
      visualViewport?.removeEventListener("resize", $);
      visualViewport?.removeEventListener("scroll", $);
      if (f) {
        f.insertBefore(l, w?.parentNode === f ? w : null);
      }
      p.hidden = true;
      e.body.classList.remove("jxchat-open");
      c.replaceChildren();
      r.scrollTop = r.scrollHeight;
    }
  }
  p.querySelector(".jxp-x").onclick = E;
  env.addEventListener(
    "keydown",
    (S) => {
      if (S.key === "Escape" && !p.hidden) {
        S.stopPropagation();
        S.preventDefault();
        E();
      }
    },
    true,
  );
  a.addEventListener(
    "click",
    (S) => {
      if (a.dataset.woke !== "1") {
        if (
          p.hidden &&
          e.documentElement.dataset.layout?.startsWith("phone") &&
          a.classList.contains("collapsed") &&
          S.target.closest("#chat-toggle")
        ) {
          M(false);
          return;
        }
        if (!(
          !p.hidden ||
          !isPhone() ||
          a.classList.contains("collapsed") ||
          S.target.closest(".chat-fold, #chat-toggle") ||
          (e.documentElement.dataset.layout?.startsWith("phone") &&
            S.target.closest("#chat-tabs"))
        )) {
          S.preventDefault();
          S.stopPropagation();
          M(S.target.closest("#chat-in") !== null);
        }
      }
    },
    true,
  );
  env.addEventListener("resize", () => {
    if (!p.hidden && !isPhone()) {
      E();
    }
  });
  return {
    open: M,
    close: E,
    isOpen: () => !p.hidden,
  };
}
var DICE_STACK_STYLE = `
#dice-stack{position:fixed;z-index:44;left:50%;bottom:calc(150px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;width:min(312px,calc(100vw - 16px))}
.dice-box{display:grid;grid-template-columns:44px 1fr;gap:4px 10px;align-items:center;padding:8px 10px;border:1px solid #818387;border-radius:6px;background:rgba(21,23,27,.94);box-shadow:0 6px 18px rgba(0,0,0,.5);color:#f3f0e0;font:13px var(--lg-font)}
.dice-box .ico{grid-row:1 / span 2;width:38px;height:38px;border:1px solid rgba(255,255,255,.35);border-radius:4px;background:rgba(200,200,200,.12);position:relative}
.dice-box .ico img{width:100%;height:100%;object-fit:contain}.dice-box .ico b{position:absolute;right:1px;bottom:0;font:600 11px system-ui;text-shadow:0 1px 2px #000}
.dice-box .top{display:flex;justify-content:space-between;gap:6px;min-width:0}.dice-box .top span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#ffe08a}
.dice-box .top em{flex:none;font-style:normal;color:#b9c7e0;font:12px system-ui}
.dice-box .act{display:flex;gap:6px}.dice-box button{flex:1;min-height:24px;border:1px solid #f3dc9a;border-radius:4px;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;font:600 12px var(--lg-font);touch-action:manipulation}
.dice-box button[data-c="0"]{background:rgba(255,255,255,.12);color:#f3f0e0;border-color:rgba(255,255,255,.35)}
.dice-box button:disabled{opacity:.45}
`;
var Z9 = {
  DICE_CANNOT_NEED: "Không dùng được vật phẩm này, chỉ có thể chọn Tham lam",
  DICE_DONE: "Đã chọn rồi",
  NO_DICE: "Đã hết thời gian",
};
function createDiceWindow({ send, escape: n, text, icon, toast }) {
  let a = document.createElement("style");
  a.id = "dice-style";
  a.textContent = DICE_STACK_STYLE;
  document.head.appendChild(a);
  let r = document.createElement("div");
  r.id = "dice-stack";
  document.body.appendChild(r);
  let l = new Map(),
    d = (h) => {
      let g = String(h?.message || h || ""),
        u = g.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      return Z9[u] || g;
    };
  function s(h) {
    let g = l.get(h);
    if (g) {
      clearInterval(g.timer);
      g.el.remove();
      l.delete(h);
    }
  }
  function p(h) {
    if (!h?.id || l.has(h.id)) return;
    let g = h.item || {},
      u = g.g !== void 0 ? icon(g.g, g.d, g.p) : "",
      c = document.createElement("div");
    c.className = "dice-box";
    c.setAttribute("role", "dialog");
    c.setAttribute("aria-label", "Ném xúc xắc");
    c.innerHTML = `<span class="ico">${u ? `<img src="${n(u)}" alt="">` : ""}${(g.n || 1) > 1 ? `<b>${g.n}</b>` : ""}</span><div class="top"><span>${n(text(g.name || ""))}</span><em></em></div><div class="act"><button type="button" data-c="1">Cần</button><button type="button" data-c="2">Tham lam</button><button type="button" data-c="0">Bỏ qua</button></div>`;
    let m = Date.now() + (h.left || 60) * 1e3,
      f = c.querySelector("em"),
      w = () => {
        let b = Math.max(0, Math.ceil((m - Date.now()) / 1e3));
        f.textContent = `Còn ${b} giây`;
        if (b <= 0) {
          s(h.id);
        }
      },
      x = {
        el: c,
        timer: setInterval(w, 500),
      };
    l.set(h.id, x);
    w();
    c.addEventListener("click", (b) => {
      let v = b.target.closest("[data-c]");
      if (v) {
        c.querySelectorAll("button").forEach((y) => {
          y.disabled = true;
        });
        Promise.resolve(
          send("diceRoll", {
            id: h.id,
            choice: Number(v.dataset.c),
          }),
        )
          .then((y) => {
            if (v.dataset.c !== "0" && y?.points !== void 0) {
              toast?.(`Bạn ném được ${y.points} điểm`);
            }
            s(h.id);
          })
          .catch((y) => {
            toast?.(d(y));
            if (/CANNOT_NEED/.test(String(y?.message || y))) {
              c.querySelectorAll("button").forEach((k) => {
                k.disabled = k.dataset.c === "1";
              });
            } else {
              s(h.id);
            }
          });
      }
    });
    r.appendChild(c);
  }
  return {
    open: p,
    close: s,
  };
}
export { createChat, createChatWindow, ry, hy, cy, maxLines, createDiceWindow };
