import { decodeLegacyText } from "/src/engine/assets-renderer.js";
import { resolveHotbarSlot } from "/src/game/hotbar.js";
import { f1, qd } from "/src/input/keymap.js";
import { to, Ti, createMinimap } from "/src/ui/minimap.js";
import { Nd } from "/src/ui/area-map.js";
import { hh, Wr } from "/src/engine/bow-animation.js";
function b1(
  i,
  n = typeof globalThis.createImageBitmap == "function" ? f1 : null,
) {
  let t = null,
    e = false,
    o = null,
    weakSet = new WeakSet(),
    r =
      new URLSearchParams(globalThis.location?.search || "").get("perf") ===
      "1";
  return {
    draw(l, d, s, p, h, g) {
      let u = d.naturalWidth || d.width,
        c = d.naturalHeight || d.height;
      o = d;
      if (t && t.image !== d) {
        t.bitmap.close?.();
        t = null;
      }
      if (
        !n ||
        weakSet.has(d) ||
        u * c <= Math.max(262144, l.canvas.width * l.canvas.height * 2)
      )
        return (qd(l, d, s, p, h, g), true);
      if (!(h > 0 && g > 0 && u > 0 && c > 0)) return false;
      let m = h / u,
        f = g / c,
        w = Math.max(0, -s / m),
        x = Math.max(0, -p / f),
        b = Math.min(u, (l.canvas.width - s) / m),
        v = Math.min(c, (l.canvas.height - p) / f);
      if (
        t?.image === d &&
        Math.abs(t.sx - m) < 1e-8 &&
        Math.abs(t.sy - f) < 1e-8 &&
        t.x <= w &&
        t.y <= x &&
        t.x + t.w >= b &&
        t.y + t.h >= v
      )
        return (
          l.drawImage(t.bitmap, s + t.x * m, p + t.y * f, t.w * m, t.h * f),
          true
        );
      if (!e && b > w && v > x) {
        let C = Math.max(0, Math.floor(w - 64 / m)),
          T = Math.max(0, Math.floor(x - 64 / f)),
          $ = Math.min(u, Math.ceil(b + 64 / m)) - C,
          M = Math.min(c, Math.ceil(v + 64 / f)) - T,
          E = Math.max(1, Math.ceil($ * m)),
          S = Math.max(1, Math.ceil(M * f));
        if (E > 4096 || S > 4096) return (qd(l, d, s, p, h, g), true);
        e = true;
        let P = r ? performance.now() : 0;
        Promise.resolve()
          .then(() =>
            n(d, C, T, $, M, {
              resizeWidth: E,
              resizeHeight: S,
              resizeQuality: "high",
            }),
          )
          .then((q) => {
            if (o !== d) {
              q.close?.();
              return;
            }
            t?.bitmap.close?.();
            t = {
              image: d,
              bitmap: q,
              x: C,
              y: T,
              w: $,
              h: M,
              sx: m,
              sy: f,
            };
            if (r) {
              console.info(
                "JX2_RADAR_TILE " +
                  JSON.stringify({
                    sourcePixels: u * c,
                    width: E,
                    height: S,
                    wallMs: performance.now() - P,
                  }),
              );
            }
          })
          .catch(() => {
            weakSet.add(d);
            if (r) {
              console.info('JX2_RADAR_TILE {"error":true}');
            }
          })
          .finally(() => {
            e = false;
            i();
          });
      }
      return false;
    },
  };
}
var mh = (i) =>
  typeof i == "string" && [...i].some((n) => n.charCodeAt(0) > 255)
    ? i
    : decodeLegacyText(i ?? "");
var y1 = (i) =>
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
var yh = "(pointer:coarse) and (max-width:1400px), (max-width:760px)";
var Pv = "(pointer:fine) and (min-width:761px)";
var bh = {
  equip: "nhanvat",
  inv: "hanhtrang",
  skills: "kinang",
  quest: "nhiemvu",
  mount: "ngua",
  run: "dichuyen",
  npc: "bando",
  settings: "caidat",
  guild: "banghoi",
  shop: "ngucac",
  team: "toidoi",
  addon: "auto-v4",
  talk: "chat",
};
var Rv = new Set(["meridian", "pearl", "fair", "seal"]);
var Pd = (i) =>
  i === "skills"
    ? '<img class="btn-art" src="/assets/ui/addon-sidebar-v5-20261119/skills-hud.webp" alt="" draggable="false">'
    : Rv.has(i)
      ? `<img class="btn-art" src="/assets/ui/hud-redraw/menu-systems/${i}.webp" srcset="/assets/ui/hud-redraw/menu-systems/${i}.webp 1x, /assets/ui/hud-redraw/menu-systems/${i}@2x.webp 2x" alt="" draggable="false">`
      : bh[i]
        ? `<img class="btn-art" src="/assets/ui/hud-redraw/btn/${bh[i]}.webp" alt="" draggable="false">`
        : "";
var ma = (i, n = false) => {
  if (i === "martial-skills")
    return '<img class="btn-art" src="/assets/ui/addon-sidebar-v5-20261119/skills-hud.webp" alt="" draggable="false">';
  let t = `/assets/ui/hud-redraw/main-bar/${i}${n ? "-mobile" : ""}`,
    e = (o) => `image-set(url(${t}-${o}.webp) 1x,url(${t}-${o}@2x.webp) 2x)`;
  return `<i class="btn-art hud-frame-art" aria-hidden="true" style="--hud-a:${e(0)};--hud-d:${e(1)};--hud-h:${e(2)};border:0!important;border-radius:0!important;box-shadow:none!important;background-color:transparent!important"></i>`;
};
var w1 = new Set(["mm-flag", "mm-world", "mm-large", "mm-pos", "mm-up"]);
var fh = (i, n) =>
  w1.has(i)
    ? `image-set(url(/assets/ui/hud-redraw/${i}-${n}.webp) 1x,url(/assets/ui/hud-redraw/${i}-${n}@2x.webp) 2x)`
    : `url(/assets/ui/orig/${i}-${n}.png)`;
var _v = [
  [-72, 0],
  [-51, -51],
  [0, -72],
  [-132, 0],
  [-122, -51],
  [-93, -93],
  [-51, -122],
  [0, -132],
];
var Dv = `
#ibdock{position:fixed;z-index:12;display:grid;grid-template-columns:auto 34px;grid-template-rows:34px 34px 34px 34px 34px;gap:4px 2px;align-items:center}
#ibdock[hidden],#ibdock button[hidden]{display:none}
#ibdock button{position:relative;grid-column:2;width:34px;height:34px;padding:0;border:0;background:var(--a) center/contain no-repeat;image-rendering:pixelated;cursor:pointer}
#ibdock .ib-open{image-rendering:auto;--a:url(/assets/ui/hud-redraw/btn/ngucac.webp)}#ibdock .ib-open:hover{filter:brightness(1.15)}
#ibdock .ib-lock{grid-row:5;width:30px;image-rendering:auto;--a:image-set(url(/assets/ui/hud-redraw/btn/chest-lock-v2-open.webp) 1x,url(/assets/ui/hud-redraw/btn/chest-lock-v2-open@2x.webp) 2x)}
#ibdock .ib-lock.on{--a:image-set(url(/assets/ui/hud-redraw/btn/chest-lock-v2-closed.webp) 1x,url(/assets/ui/hud-redraw/btn/chest-lock-v2-closed@2x.webp) 2x)}
#ibdock .ib-lock:hover{filter:brightness(1.12)}
html:not([data-layout="desktop"]) #ibdock .ib-addon{display:none}
#ibdock .ib-buff{grid-row:3;width:30px;justify-self:center;border:0;border-radius:0;image-rendering:auto;--a:url(/assets/ui/hud-redraw/btn/buff-v3.webp)}#ibdock .ib-buff:hover{filter:brightness(1.18)}
#ibdock .ib-uudai{grid-row:2}
#ibdock .ib-uudai > img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;box-sizing:border-box;position:static;margin:0;pointer-events:none}
#ibdock .ib-addon{grid-row:4;image-rendering:auto;--a:url(/assets/ui/hud-redraw/btn/auto-v4.webp)}#ibdock .ib-addon:hover{filter:brightness(1.15)}
#ibdock .ib-pk{display:none}
#ibdock .ib-time{grid-column:1;grid-row:5;color:#b1b3b7;font:600 12px/1.2 system-ui;text-shadow:0 1px 2px #000;text-align:right;white-space:nowrap}
#ibdock button[data-tip]:hover::after{content:attr(data-tip);position:absolute;right:calc(100% + 6px);top:50%;transform:translateY(-50%);padding:3px 8px;border:1px solid #c9a24a;border-radius:3px;
  background:rgba(13,15,19,.95);color:#f3e2b8;font:13px var(--lg-font);white-space:nowrap;pointer-events:none}
#minimap .mm-help,#minimap .mm-pos,#minimap .mm-side,#minimap .mm-arrow,#minimap .mm-flagpos,#minimap .mm-des{display:none}
@media (pointer:fine) and (min-width:761px){
  html.hud-skin.server-hud body #minimap.mm-rect{width:248px !important}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-bar{display:flex !important;align-items:center;gap:6px;height:auto !important;padding:2px 2px 3px !important;
    background:url(/assets/ui/orig/mm-panel-0.png) top/100% 200% no-repeat !important;min-height:26px}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-bar span{flex:1;min-width:0;text-align:center;color:#cccc75 !important;font:700 14px var(--lg-font)}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-help{display:block;flex:none;width:20px;height:20px;padding:0;border:1px solid #a9abaf;border-radius:50%;
    background:linear-gradient(180deg,#535559,#34363a);color:#f3f0e0;font:700 12px/1 var(--lg-font);cursor:pointer}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-pos{display:block;flex:none;color:#c1ffa4;font:600 12px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-wrap{display:flex;gap:3px;align-items:flex-start;margin-top:2px}
  html.hud-skin.server-hud body #minimap.mm-rect canvas{width:212px !important;height:212px !important;margin:0 !important;border:3px double #d9d2bd !important;box-sizing:border-box}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-side{display:flex;flex-direction:column;gap:5px;padding-top:2px}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-side button{width:26px;height:26px;padding:0;border:0;background:var(--a) center/contain no-repeat;image-rendering:pixelated;cursor:pointer}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-side button:hover{background-image:var(--h)}
  html.hud-skin.server-hud body #minimap.mm-rect .mm-side button:active{background-image:var(--d)}
  html.hud-skin.server-hud body #minimap.mm-rect.mm-folded .mm-side [data-mm="fold"]{transform:scaleY(-1)}
  html.hud-skin.server-hud body #minimap.mm-rect.mm-folded canvas{display:none !important}
  html.hud-skin.server-hud body #minimap.mm-rect.mm-folded .mm-side{flex-direction:row;margin-left:auto}
  html.hud-skin.server-hud body #minimap.mm-rect :is(.mm-zoom,.mm-coords){display:none !important}
}`;
function createHud({
  root,
  onAttack,
  onInteract,
  onAction,
  onSkill,
  onSlot,
  onLeftSkill,
  getStage,
  targetManual = () => false,
  targetLabel = null,
  skillTip = null,
  mmGo = {},
}) {
  document.documentElement.classList.add("hud-skin", "server-hud");
  {
    let $t = document.createElement("style");
    $t.id = "hud-orig-style";
    $t.textContent = Dv;
    document.head.appendChild($t);
  }
  let g = matchMedia(yh),
    u = matchMedia(Pv),
    c = document.createElement("div");
  c.id = "vitals";
  c.innerHTML =
    '<div class="vtrow"><button id="avatar" type="button" aria-label="Mở nhân vật"><img alt="" hidden><b>1</b></button><button type="button" class="pkbtn lc" data-action="pk" title="Chế độ chiến đấu: Luyện công [F9]" aria-label="Chế độ chiến đấu: Luyện công">' +
    ma("pk-training") +
    '</button><i class="carry" hidden role="img" title="Hành trang đã đầy, không thể thi triển võ công!" aria-label="Hành trang quá nặng"><img src="/assets/ui/orig/overweight.png" alt=""></i><div class="vtmain"><div class="who"><span></span><small></small><button type="button" class="rankbtn" title="Xếp hạng" aria-label="Xếp hạng">0</button><button type="button" class="dgbtn" title="Hướng dẫn hằng ngày" aria-label="Hướng dẫn hằng ngày"><img src="/assets/ui/orig/daily-guide-0.png" alt=""></button></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div></div></div>';
  c.querySelector("#avatar").onclick = () => onAction("equip");
  c.querySelector(".rankbtn").onclick = ($t) => {
    $t.stopPropagation();
    onAction("rank");
  };
  c.querySelector(".dgbtn").onclick = ($t) => {
    $t.stopPropagation();
    onAction("daily");
  };
  let m = document.createElement("button");
  m.type = "button";
  m.className = "lvup";
  m.hidden = true;
  m.innerHTML = "<span>Lên cấp</span><b></b>";
  m.onclick = ($t) => {
    $t.stopPropagation();
    onAction("levelUp");
  };
  c.querySelector(".vtrow").appendChild(m);
  let f = c.querySelector(".pkbtn");
  f.onclick = ($t) => {
    $t.stopPropagation();
    onAction("pk", f);
  };
  new ResizeObserver(() => {
    let offsetWidth = c.querySelector("#avatar").offsetWidth;
    if (offsetWidth) {
      c.style.setProperty("--pk-at", `${offsetWidth}px`);
    }
  }).observe(c.querySelector("#avatar"));
  let w = document.createElement("div");
  w.id = "qibar";
  w.hidden = true;
  w.innerHTML = "<i></i><span></span>";
  for (let $t of ["ex", "st"]) {
    let Ct = document.createElement("div");
    Ct.className = `bar ${$t}`;
    Ct.innerHTML = "<i></i><span></span>";
    c.querySelector(".vtmain").appendChild(Ct);
  }
  let x = document.createElement("div");
  x.id = "joy";
  x.setAttribute("role", "group");
  x.setAttribute("aria-label", "Cần điều khiển di chuyển");
  x.innerHTML = "<i></i>";
  let b = document.createElement("div");
  b.id = "actions";
  for (let [$t, Ct, Ot] of [
    ["run", "⇧", "Chạy"],
    ["sit", "☯", "Ngồi"],
    ["mount", "♞", "Lên ngựa"],
    ["talk", "💬", "Nói chuyện"],
    ["target", "🎯", "Mục tiêu: Tự động"],
    ["pk", "⚔", "Chế độ chiến đấu: Luyện công"],
  ]) {
    let Z = document.createElement("button");
    Z.type = "button";
    Z.dataset.action = $t;
    if (bh[$t]) {
      Z.innerHTML = Pd($t);
      Z.classList.add("has-art");
    } else {
      Z.textContent = Ct;
    }
    Z.title = Ot;
    Z.setAttribute("aria-label", Ot);
    b.appendChild(Z);
  }
  let v = document.createElement("div");
  v.id = "mwheel";
  v.innerHTML =
    '<button type="button" class="mw-atk" aria-label="Đánh — giữ để chọn kỹ năng chuột trái"><span class="mw-ico"></span><i>⚔</i><b class="cdsweep"></b><u class="mw-lv"></u><em></em></button>' +
    _v
      .map(
        ([$t, Ct], Ot) =>
          `<button type="button" class="mw-s" data-k="${Ot}" style="--x:${$t}px;--y:${Ct}px"><span data-n="${Ot + 1}"></span><b class="cdsweep"></b><u class="mw-lv"></u><em></em></button>`,
      )
      .join("") +
    '<button type="button" class="mw-pg"></button><div class="mw-pages" role="group" aria-label="Trang phím tắt">' +
    [0, 1, 2, 3]
      .map(
        ($t) =>
          `<button type="button" data-pg="${$t}" aria-label="Trang phím tắt ${$t + 1}">${$t + 1}</button>`,
      )
      .join("") +
    '</div><div id="mw-left" role="dialog" aria-label="Kỹ năng chuột trái" hidden></div>';
  let y = document.createElement("div");
  y.id = "minimap";
  y.innerHTML =
    '<div class="mm-date"></div><div class="mm-bar"><button type="button" class="mm-help" aria-label="Hướng dẫn">?</button><span></span><em class="mm-pos"></em></div><div class="mm-wrap"><canvas width="264" height="164" aria-label="Bản đồ thu nhỏ"></canvas><div class="mm-side">' +
    [
      ["fold", "mm-up", "Ẩn bản đồ nhỏ"],
      ["locate", "mm-flag", "Định vị tọa độ"],
      ["coords", "mm-pos", "Nhập tọa độ"],
      ["world", "mm-world", "Bản đồ thế giới"],
      ["large", "mm-large", "Phóng lớn bản đồ"],
    ]
      .map(
        ([$t, Ct, Ot]) =>
          `<button type="button" data-mm="${$t}" title="${Ot}" aria-label="${Ot}" style="--a:${fh(Ct, 0)};--h:${fh(Ct, 2)};--d:${fh(Ct, 1)};${w1.has(Ct) ? "image-rendering:auto" : ""}"></button>`,
      )
      .join("") +
    '</div></div><div class="mm-coords"></div>';
  y.querySelector(".mm-help").title =
    "Bản đồ nhỏ: lăn chuột để phóng to / thu nhỏ, nhấp vào bản đồ để mở bản đồ lớn. Tên vàng là NPC có thể trò chuyện.";
  y.querySelector(".mm-help").onclick = ($t) => {
    $t.stopPropagation();
    onAction("npc");
  };
  y.querySelector(".mm-side").addEventListener("click", ($t) => {
    let Ct = $t.target.closest("[data-mm]");
    if (!Ct) return;
    $t.stopPropagation();
    let Ot = Ct.dataset.mm;
    if (
      document.documentElement.dataset.layout !== "desktop" &&
      !Ot.startsWith("zoom-")
    ) {
      y.classList.remove("mm-tools-open");
      y.querySelector(".mm-tools-toggle")?.setAttribute(
        "aria-expanded",
        "false",
      );
    }
    if (
      document.documentElement.dataset.layout !== "desktop" &&
      (Ot === "world" || Ot === "npc") &&
      y.classList.contains("mm-large")
    ) {
      L.button("large", y.querySelector('[data-mm="large"]'));
    }
    if (Ot === "npc") {
      onAction("npc");
      return;
    }
    if (Ot === "fold") {
      let Z = y.classList.toggle("mm-folded");
      Ct.title = Z ? "Hiện bản đồ nhỏ" : "Ẩn bản đồ nhỏ";
      Ct.setAttribute("aria-label", Ct.title);
      try {
        localStorage.setItem("jx2web.mm.folded", Z ? "1" : "");
      } catch {}
    } else
      Ot === "world"
        ? onAction("worldmap")
        : L.on()
          ? L.button(Ot, Ct)
          : onAction(Ot === "locate" ? "npc" : "bigmap");
  });
  try {
    if (localStorage.getItem("jx2web.mm.folded")) {
      y.classList.add("mm-folded");
    }
  } catch {}
  let k = document.createElement("div");
  k.id = "ibdock";
  k.innerHTML =
    '<button type="button" class="ib-pk" data-tip="Chế độ chiến đấu" aria-label="Chế độ chiến đấu"></button><button type="button" class="ib-open" data-tip="Ngự các" aria-label="Ngự các"></button><button type="button" class="ib-uudai" data-action="uudai" data-tip="Ưu đãi" aria-label="Ưu đãi"><img src="/assets/ui/hud-redraw/btn/uudai.webp" alt="" draggable="false"></button><button type="button" class="ib-buff" data-tip="Nhận buff Nga My" aria-label="Nhận buff Nga My"></button><button type="button" class="ib-addon" data-tip="Tự động" aria-label="Tự động"></button><span class="ib-time"></span><button type="button" class="ib-lock" data-tip="Khóa rương" aria-label="Khóa rương"></button>';
  k.querySelector(".ib-open").onclick = () => onAction("shop");
  k.querySelector(".ib-lock").onclick = ($t) =>
    onAction("boxlock", $t.currentTarget);
  k.querySelector(".ib-buff").onclick = () => onAction("buff");
  k.querySelector(".ib-addon").onclick = () => onAction("addon");
  k.querySelector(".ib-uudai").onclick = () => onAction("uudai");
  {
    let $t = k.querySelector(".ib-pk");
    $t.onclick = (Ct) => {
      Ct.stopPropagation();
      onAction("pk", $t);
    };
  }
  let C = () => {
    let $t = new Date(),
      Ct = String($t.getHours()).padStart(2, "0"),
      Ot = String($t.getMinutes()).padStart(2, "0");
    y.querySelector(".mm-date").textContent =
      `tháng ${$t.getMonth() + 1} ngày ${$t.getDate()} · ${Ct}:${Ot}`;
  };
  C();
  setInterval(C, 3e4);
  let T = document.createElement("div");
  T.id = "sysdock";
  let $ = {
    skills: "martial-skills",
    quest: "quests",
    friends: "friends",
    guild: "guild",
    team: "party",
    battle: "battlefield",
    settings: "system",
    pet: "pet",
    gm: "gm",
  };
  for (let [$t, Ct, Ot, Z] of [
    ["equip", "👤", "Bản thân", "F3"],
    ["inv", "🎒", "Hành trang", "F4"],
    ["skills", "⚔", "Kỹ năng", "F5"],
    ["pk", "⚔", "Luyện công", "F9"],
    ["quest", "📜", "Nhiệm vụ", "F11"],
    ["friends", "👥", "Hảo hữu", "F6"],
    ["battle", "🏯", "Chiến trường", ""],
    ["guild", "🚩", "Bang hội", ""],
    ["team", "⚔", "Đội ngũ", "P"],
    [
      "master",
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:middle"><circle cx="8" cy="7" r="3.5"/><path d="M2 21v-2a6 6 0 0 1 12 0v2"/><circle cx="17.5" cy="11" r="2.5"/><path d="M14.5 21v-1.5a3.5 3.5 0 0 1 7 0V21"/></svg>',
      "Sư đồ",
      "",
    ],
    ["interact", "🤝", "Trao đổi nhanh", ""],
    ["settings", "⚙", "Hệ thống", ""],
    ["meridian", "☯", "Kinh mạch", "J"],
    ["pearl", "◍", "Thương Hải Châu", ""],
    ["fair", "✦", "Hóa Cảnh", ""],
    ["seal", "✪", "Chiến Ấn", ""],
    ["gm", "🛠", "Tester", ""],
  ]) {
    let nt = document.createElement("button");
    nt.type = "button";
    nt.dataset.action = $t;
    nt.title = Z ? `${Ot} (${Z})` : Ot;
    nt.setAttribute("aria-label", Ot);
    let R =
      $t === "interact"
        ? '<img class="btn-art" src="/assets/ui/hud-redraw/interact/bar.webp" alt="" draggable="false">'
        : $t === "equip"
          ? ma("character")
          : $t === "inv"
            ? ma("inventory")
            : $t === "pk"
              ? ma("pk-training")
              : $[$t]
                ? ma($[$t])
                : Pd($t);
    nt.innerHTML = `${R || `<i>${Ct}</i>`}<span>${Ot}</span>${Z ? `<kbd>${Z}</kbd>` : ""}`;
    nt.classList.toggle("has-art", !!R);
    nt.onclick =
      $t === "pk"
        ? (dt) => {
            dt.stopPropagation();
            onAction("pk", nt);
          }
        : () => onAction($t);
    T.appendChild(nt);
  }
  let M = document.createElement("div");
  M.id = "mdock";
  M.setAttribute("role", "toolbar");
  M.setAttribute("aria-label", "Chức năng nhanh");
  let E = {
    equip: "/assets/ui/hud-redraw/main-bar/character-0@2x.webp",
    pickup: "/assets/ui/mobile-v2/pickup.png",
    target: "/assets/ui/mobile-v2/target-lock.png",
    buff: "/assets/ui/hud-redraw/btn/buff-v3.webp",
  };
  for (let [$t, Ct, Ot] of [
    ["pickup", "Nhặt vật phẩm gần nhất", "Nhặt"],
    ["inv", "Hành trang", "Túi đồ"],
    ["mount", "Lên ngựa", "Ngựa"],
    ["target", "Mục tiêu: Tự động", "Khóa"],
    ["buff", "Nhận buff Nga My", "Buff"],
    ["equip", "Bản thân", "Nhân vật"],
    ["addon", "Add-on (Tự động)", "Add-on"],
  ]) {
    let Z = document.createElement("button");
    Z.type = "button";
    Z.className = "has-art";
    Z.title = Ct;
    Z.setAttribute("aria-label", Ct);
    Z.dataset.action = $t;
    Z.innerHTML =
      ($t === "inv"
        ? ma("inventory", true)
        : E[$t]
          ? `<img class="btn-art" src="${E[$t]}" alt="" draggable="false">`
          : Pd($t)) + `<span class="quick-label">${Ot}</span>`;
    M.appendChild(Z);
  }
  let S = document.createElement("button");
  S.id = "mobile-shop";
  S.type = "button";
  S.title = "Ngự Các";
  S.setAttribute("aria-label", "Ngự Các");
  S.innerHTML = Pd("shop");
  root.append(c, w, x, b, v, y, k, T, M, S);
  for (let $t of [c, x, b, v, y, k, T, M, S])
    for (let Ct of [
      "pointerdown",
      "pointerup",
      "pointermove",
      "pointercancel",
      "dblclick",
    ])
      $t.addEventListener(Ct, (Ot) => Ot.stopPropagation());
  let P = false,
    q,
    N,
    D = 0,
    V,
    ft = 0,
    Q,
    X,
    lt,
    jt = new Map(),
    _t = ($t, Ct) => {
      if (!(Ct > 0)) return (jt.delete($t), 0);
      let Ot = Math.max(jt.get($t) || 0, Ct);
      jt.set($t, Ot);
      return Ct / Ot;
    };
  function st() {
    let $t = N?.player.run ? "walk" : "run",
      redraw = fa(N?.player).redraw,
      Ot = `${g.matches}:${$t}:${redraw}`;
    if (lt !== Ot) {
      lt = Ot;
      for (let [Z, nt, R] of [
        ["run", $t, "⇧"],
        ["sit", "sit", "☯"],
        ["pk", redraw, "⚔"],
      ]) {
        let dt = b.querySelector(`[data-action="${Z}"]`),
          U = `${g.matches}:${nt}`;
        if (dt.dataset.artKey === U) continue;
        dt.dataset.artKey = U;
        let vt = ma(nt, g.matches);
        dt.innerHTML = vt || R;
        dt.classList.toggle("has-art", !!vt);
      }
    }
  }
  try {
    D = Math.min(
      3,
      Math.max(0, Number(localStorage.getItem("jx2web.hud.page")) || 0),
    );
  } catch {}
  function ot() {
    x.hidden = !g.matches;
    st();
  }
  g.addEventListener("change", ot);
  ot();
  function xt($t) {
    let Ct = (Ot) => {
      if (!$t.contains(Ot.target)) {
        Ot.stopImmediatePropagation();
        Ot.preventDefault();
      }
    };
    window.addEventListener("click", Ct, {
      capture: true,
      once: true,
    });
    setTimeout(
      () =>
        window.removeEventListener("click", Ct, {
          capture: true,
        }),
      500,
    );
  }
  function I($t, Ct) {
    let Ot = new Map();
    $t.addEventListener("pointerdown", (Z) => {
      let nt = Z.target.closest("button");
      if (nt && !nt.disabled) {
        Ot.set(Z.pointerId, nt);
      }
    });
    $t.addEventListener("pointerup", (Z) => {
      let nt = Ot.get(Z.pointerId);
      Ot.delete(Z.pointerId);
      if (skillTip?.wasHeld(Z.pointerId)) {
        Z.preventDefault();
        return;
      }
      if (nt && !nt.disabled) {
        Z.preventDefault();
        Ct(nt);
        if (Z.pointerType !== "mouse") {
          xt($t);
        }
      }
    });
    $t.addEventListener("pointercancel", (Z) => Ot.delete(Z.pointerId));
    $t.addEventListener("click", (Z) => {
      Z.stopPropagation();
      if (Z.detail === 0) {
        let nt = Z.target.closest("button");
        if (nt && !nt.disabled) {
          Ct(nt);
        }
      }
    });
  }
  I(M, ($t) => {
    if (P || $t.dataset.action === "buff") {
      onAction($t.dataset.action);
    }
  });
  I(S, () => {
    if (P) {
      onAction("mobile-shop");
    }
  });
  I(b, ($t) => {
    let action = $t.dataset.action;
    if (!(!P || !action)) {
      if (action === "talk") {
        onInteract();
      } else {
        onAction(action);
      }
    }
  });
  let A = v.querySelector(".mw-atk"),
    B = v.querySelector("#mw-left"),
    j = 0,
    F = false;
  A.addEventListener("pointerdown", () => {
    F = false;
    clearTimeout(j);
    j = setTimeout(() => {
      F = true;
      _();
    }, 450);
  });
  for (let $t of ["pointerup", "pointercancel", "pointerleave"])
    A.addEventListener($t, () => clearTimeout(j));
  A.addEventListener("contextmenu", ($t) => $t.preventDefault());
  let J = ($t) => {
    B.hidden = !$t;
    v.classList.toggle("picking", $t);
  };
  document.addEventListener(
    "pointerdown",
    ($t) => {
      if (!B.hidden && !B.contains($t.target) && !A.contains($t.target)) {
        J(false);
      }
    },
    true,
  );
  function _() {
    if (!P || !N) return;
    let $t = N.skills?.find((nt) => nt.id === N.basicSkill),
      Ct = N.mouseSkills?.left || 0,
      Ot = (N.availableSkills || []).filter((nt) => nt.left && nt.level > 0),
      Z = (nt, R, dt, U) =>
        `<button type="button" data-left="${nt}" class="${U ? "on" : ""}" title="${y1(R)}"><img src="${dt}" alt="" onerror="this.style.visibility='hidden'"><span>${y1(R)}</span></button>`;
    B.innerHTML =
      '<div class="mwl-head"><span>Kỹ năng chuột trái</span><small>chạm để chọn</small></div><div class="mwl-grid">' +
      ($t ? Z(0, "Đánh thường", to($t), !Ct) : "") +
      Ot.map((nt) => Z(nt.id, mh(nt.name), to(nt), Ct === nt.id)).join("") +
      "</div>" +
      (Ot.length
        ? ""
        : "<p>Chưa học kỹ năng đánh chuột trái nào của môn phái (ví dụ La Hán Quyền, Võ Đang kiếm pháp).</p>");
    J(true);
  }
  I(v, ($t) => {
    if (!P) return;
    if ($t.dataset.left !== void 0)
      return (J(false), onLeftSkill?.(Number($t.dataset.left)));
    if ($t.classList.contains("mw-atk")) {
      if (F) {
        F = false;
        return;
      }
      J(false);
      return onAttack();
    }
    if ($t.classList.contains("mw-pg") || $t.dataset.pg !== void 0) {
      D = $t.dataset.pg !== void 0 ? Number($t.dataset.pg) : (D + 1) % 4;
      try {
        localStorage.setItem("jx2web.hud.page", String(D));
      } catch {}
      return et();
    }
    let Ct = D * 8 + Number($t.dataset.k);
    if (resolveHotbarSlot(N, Ct)) {
      if (onSlot) {
        onSlot(Ct);
      } else {
        onSkill(resolveHotbarSlot(N, Ct).skill?.id);
      }
    } else {
      onAction("addon");
    }
  });
  function et() {
    if (!N) return;
    {
      let Ct = N.mouseSkills?.left || N.basicSkill,
        Ot = N.skills?.find((nt) => nt.id === Ct);
      if (A.dataset.skill !== String(Ct)) {
        A.dataset.skill = String(Ct);
        let nt = A.querySelector(".mw-ico");
        nt.replaceChildren();
        A.classList.toggle("has-ico", !!Ot);
        if (Ot) {
          let image = new Image();
          image.alt = "";
          image.src = to(Ot);
          image.onerror = () => A.classList.remove("has-ico");
          nt.appendChild(image);
        }
        let R = Ot ? mh(Ot.s?.name || "") : "Đánh thường";
        A.title = `${R} (chuột trái) — giữ để chọn`;
        A.setAttribute("aria-label", A.title);
      }
      let Z =
        N.mouseSkills?.left && Ot ? Math.max(0, (Ot.cdAt ?? 0) - N.time) : 0;
      A.classList.toggle("cd", Z > 0);
      A.querySelector("em").textContent = Z ? (Z / 1e3).toFixed(1) : "";
      A.querySelector(".mw-lv").textContent =
        (N.mouseSkills?.left && Ot?.lv) || "";
      A.style.setProperty("--cd", _t("atk:" + Ct, Z).toFixed(3));
    }
    v.querySelectorAll(".mw-pages button").forEach((Ct) => {
      Ct.classList.toggle("on", Number(Ct.dataset.pg) === D);
      Ct.setAttribute("aria-pressed", String(Number(Ct.dataset.pg) === D));
    });
    let $t = v.querySelector(".mw-pg");
    $t.textContent = `${D + 1}/4 ↻`;
    $t.setAttribute(
      "aria-label",
      `Trang phím tắt ${D + 1} trên 4, bấm để đổi trang`,
    );
    v.querySelectorAll(".mw-s").forEach((Ct, Ot) => {
      let Z = D * 8 + Ot,
        nt = resolveHotbarSlot(N, Z),
        R = nt?.kind === "skill" ? nt.skill : null,
        dt = R
          ? R.s.name
          : nt
            ? `Vật phẩm ${nt.key}`
            : `Phím tắt ${Z + 1} trống, mở Add-on để gán`;
      if (R) {
        Ct.removeAttribute("title");
        Ct.dataset.tipSkill = String(R.id);
      } else {
        Ct.title = dt;
        delete Ct.dataset.tipSkill;
      }
      Ct.setAttribute("aria-label", dt);
      let U = nt ? (R ? "s" + R.id : "i" + nt.key) : "";
      if (Ct.dataset.slotKey !== U) {
        Ct.dataset.slotKey = U;
        Ct.firstChild.replaceChildren();
        let it = R ? to(R) : nt ? Ti(nt.g, nt.d, nt.p) : "";
        if (it) {
          let image = new Image();
          image.alt = "";
          image.src = it;
          image.onerror = () => {
            Ct.firstChild.textContent = R?.s.name || "?";
          };
          Ct.firstChild.appendChild(image);
        }
      }
      let vt = nt?.kind === "item" ? N.itemCd?.[nt.key] : null,
        At = R
          ? Math.max(0, (R.cdAt ?? R.readyAt ?? 0) - N.time)
          : vt
            ? Math.max(0, vt[0] - N.time)
            : 0;
      Ct.classList.toggle("empty", !nt);
      Ct.classList.toggle("cd", At > 0);
      Ct.classList.toggle("none", nt?.kind === "item" && !nt.count);
      Ct.querySelector(".mw-lv").textContent = (R && (nt.lv || R.lv)) || "";
      Ct.style.setProperty(
        "--cd",
        (vt
          ? At > 0
            ? Math.min(1, At / (vt[1] || At))
            : 0
          : _t("s:" + (R?.id || Z), At)
        ).toFixed(3),
      );
      Ct.lastChild.textContent = At
        ? At >= 1e4
          ? String(Math.ceil(At / 1e3))
          : (At / 1e3).toFixed(1)
        : nt?.kind === "item"
          ? String(nt.count)
          : "";
      Ct.disabled = !P || At > 0;
    });
  }
  let O = [0.35, 0.5, 0.75, 1, 1.5, 2, 3],
    ct = g.matches ? 1 : 3;
  try {
    let $t = localStorage.getItem("jx2web.mm.zoom3");
    if ($t !== null) {
      ct = Math.min(O.length - 1, Math.max(0, Number($t) || 0));
    }
  } catch {}
  let yt = y.querySelector("canvas"),
    at = b1(() => {
      if (N) {
        ht();
      }
    }),
    tt = null;
  if (globalThis.ResizeObserver) {
    new ResizeObserver(() => {
      let clientWidth = yt.clientWidth;
      if (clientWidth !== tt) {
        tt = clientWidth;
        if (N) {
          ht();
        }
      }
    }).observe(yt);
  }
  let Y = () => tt ?? yt.clientWidth,
    L = createMinimap({
      canvas: yt,
      root: y,
      getState: () => N,
      redraw: () => {
        if (N) {
          ht();
        }
      },
      ...mmGo,
      zoomBy: ($t) => K($t),
    });
  yt.title =
    "Nhấp: mở bản đồ thế giới Sơn Hà Xã Tắc · Lăn chuột hoặc +/−: phóng to / thu nhỏ";
  yt.addEventListener("click", ($t) => {
    if (L.on()) {
      L.click($t);
    } else {
      onAction("worldmap");
    }
  });
  let K = ($t) => {
    ct = Math.min(O.length - 1, Math.max(0, ct + $t));
    try {
      localStorage.setItem("jx2web.mm.zoom3", String(ct));
    } catch {}
    ht();
  };
  yt.addEventListener(
    "wheel",
    ($t) => {
      $t.preventDefault();
      K($t.deltaY < 0 ? 1 : -1);
    },
    {
      passive: false,
    },
  );
  let kt = document.createElement("div");
  kt.className = "mm-zoom";
  kt.innerHTML =
    '<button type="button" data-mz="-1" aria-label="Thu nhỏ bản đồ">−</button><button type="button" data-mz="1" aria-label="Phóng to bản đồ">+</button><button type="button" class="mm-npc" data-mnpc="1" aria-label="Danh sách NPC" title="Danh sách NPC">☰</button>';
  kt.addEventListener("click", ($t) => {
    let Ct = $t.target.closest("[data-mz],[data-mnpc]");
    if (Ct) {
      $t.stopPropagation();
      if (Ct.dataset.mnpc) {
        onAction("npc");
      } else {
        K(Number(Ct.dataset.mz));
      }
    }
  });
  yt.after(kt);
  let Bt = -1000000000;
  function Nt($t = performance.now()) {
    if (!u.matches) {
      k.hidden = !g.matches;
      if (k.dataset.at) {
        k.dataset.at = "";
        k.style.left = k.style.top = "";
      }
      return;
    }
    if ($t - Bt < 250) return;
    Bt = $t;
    let Ct = y.getBoundingClientRect();
    k.hidden = !Ct.width;
    let Ot = `${Math.round(Ct.left)},${Math.round(Ct.top)}`;
    if (k.dataset.at !== Ot) {
      k.dataset.at = Ot;
      k.style.left = `${Math.round(Ct.left - k.offsetWidth - 4)}px`;
      k.style.top = `${Math.round(Ct.top + 2)}px`;
    }
  }
  addEventListener("resize", () => {
    k.dataset.at = "";
    Bt = -1000000000;
    Nt();
  });
  function ht() {
    let $t = yt,
      Ct = $t.getContext("2d"),
      matches = g.matches,
      Z = y.classList.contains("mm-large")
        ? [792, 792]
        : matches
          ? [300, 300]
          : u.matches
            ? [400, 400]
            : [360, 240];
    if ($t.width !== Z[0] || $t.height !== Z[1]) {
      $t.width = Z[0];
      $t.height = Z[1];
    }
    y.classList.toggle("mm-round", matches);
    y.classList.toggle("mm-rect", !matches);
    let nt = X?.layer,
      player = N.player;
    Ct.fillStyle = "#14110e";
    Ct.fillRect(0, 0, $t.width, $t.height);
    let dt = L.on(),
      U = dt && L.previewed(),
      vt = U ? U.image : X,
      At = U ? U.layer : nt;
    if (!At || !vt.naturalWidth) return;
    let it = (O[ct] * $t.width) / (Y() || $t.width) / 16,
      Et = (rn) => rn * 32 + 16,
      Ft = (rn) => rn * 16 + 8,
      [Wt, Gt] = dt
        ? L.center(
            Et(player.fx ?? player.x),
            Ft(player.fy ?? player.y),
            it,
            vt,
            At,
          )
        : [Et(player.fx ?? player.x), Ft(player.fy ?? player.y)],
      nn = $t.width / 2 - Wt * it,
      Yt = $t.height / 2 - Gt * it;
    Ct.imageSmoothingEnabled = true;
    Ct.imageSmoothingQuality = "high";
    if (
      !at.draw(
        Ct,
        vt,
        nn + At.x0 * it,
        Yt + At.y0 * it,
        vt.naturalWidth * At.scale * it,
        vt.naturalHeight * At.scale * it,
      )
    ) {
      let radarFallback = vt.radarFallback,
        dn = radarFallback?.layer;
      if (radarFallback?.naturalWidth && dn) {
        qd(
          Ct,
          radarFallback,
          nn + dn.x0 * it,
          Yt + dn.y0 * it,
          radarFallback.naturalWidth * dn.scale * it,
          radarFallback.naturalHeight * dn.scale * it,
        );
      }
    }
    if (dt) {
      L.drawDots(Ct, nn, Yt, it);
    }
    let Qt = u.matches ? 3 : 2.2,
      zt = (rn, dn, Sn) => Nd(Ct, Sn, nn + Et(rn) * it, Yt + Ft(dn) * it, Qt);
    if (!U)
      for (let rn of N.npcs)
        rn.template === "__player" ||
          !v1(rn) ||
          zt(rn.fx ?? rn.x, rn.fy ?? rn.y, rn.mon ? "mon" : "npc");
    if (!U) {
      let rn = new Set((N.team?.team?.members || []).map((dn) => dn.zid));
      for (let dn of N.players || [])
        dn.map !== player.map ||
          !v1(dn) ||
          zt(
            dn.fx ?? dn.x,
            dn.fy ?? dn.y,
            rn.has(dn.id)
              ? "mate"
              : Iv(player, dn)
                ? "enemy"
                : player.pkCamp && dn.pk?.[1] === player.pkCamp
                  ? "camp"
                  : "near",
          );
    }
    if (
      !(
        dt &&
        (u.matches || y.classList.contains("mm-large")) &&
        L.drawLabels(Ct, nn, Yt, it)
      ) &&
      !U &&
      (u.matches || y.classList.contains("mm-large")) &&
      (Y() || 0) >= 200
    ) {
      Ct.font =
        '600 21px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
      Ct.textAlign = "center";
      Ct.textBaseline = "bottom";
      Ct.lineWidth = 4;
      Ct.strokeStyle = "rgba(0,0,0,.85)";
      Ct.fillStyle = "#ffe14d";
      let rn = [],
        dn = $t.width / 2,
        Sn = $t.height / 2,
        ee = [];
      for (let Un of N.npcs) {
        if (!Un.talkable || Un.mon) continue;
        let kn = mh(Un.name).trim();
        if (!kn) continue;
        let Zn = nn + Et(Un.fx ?? Un.x) * it,
          On = Yt + Ft(Un.fy ?? Un.y) * it - 5;
        if (!(
          Zn < -60 ||
          On < 0 ||
          Zn > $t.width + 60 ||
          On > $t.height + 20
        )) {
          ee.push([(Zn - dn) ** 2 + (On - Sn) ** 2, kn, Zn, On]);
        }
      }
      ee.sort((Un, kn) => Un[0] - kn[0]);
      for (let [, Un, kn, Zn] of ee) {
        let On = Ct.measureText(Un).width / 2 + 4,
          ae = [kn - On, Zn - 22, kn + On, Zn + 2];
        if (
          !rn.some(
            (_e) =>
              ae[0] < _e[2] && ae[2] > _e[0] && ae[1] < _e[3] && ae[3] > _e[1],
          )
        ) {
          rn.push(ae);
          Ct.strokeText(Un, kn, Zn);
          Ct.fillText(Un, kn, Zn);
        }
      }
    }
    if (!U) {
      if (dt) {
        L.drawFlag(
          Ct,
          nn,
          Yt,
          it,
          Et(player.fx ?? player.x),
          Ft(player.fy ?? player.y),
        );
      }
      Nd(
        Ct,
        "self",
        nn + Et(player.fx ?? player.x) * it,
        Yt + Ft(player.fy ?? player.y) * it,
        Qt * 1.25,
      );
    }
  }
  function Kt() {
    let $t = [
        document.getElementById("hotbar"),
        document.getElementById("side"),
      ]
        .map((Ot) => Ot && Ot.getBoundingClientRect())
        .find(
          (Ot) =>
            Ot &&
            Ot.height > 0 &&
            Ot.left < innerWidth / 2 + w.offsetWidth / 2 &&
            Ot.right > innerWidth / 2 - w.offsetWidth / 2,
        ),
      Ct = $t ? Math.max(8, Math.round(innerHeight - $t.top + 6)) : 12;
    if (w.dataset.bottom !== String(Ct)) {
      w.dataset.bottom = Ct;
      w.style.bottom = Ct + "px";
    }
  }
  addEventListener("resize", () => {
    if (!w.hidden) {
      Kt();
    }
  });
  return {
    minimapCycle: ($t) => L.cycle($t),
    stop() {},
    setEnabled($t) {
      if ($t !== q) {
        q = $t;
        P = $t;
        b.querySelectorAll("button").forEach((Ct) => (Ct.disabled = !$t));
        M.querySelectorAll("button").forEach(
          (Ct) => (Ct.disabled = !$t && Ct.dataset.action !== "buff"),
        );
        S.disabled = !$t;
        v.querySelectorAll("button").forEach((Ct) => (Ct.disabled = !$t));
        x.classList.toggle("disabled", !$t);
      }
    },
    update($t) {
      N = $t;
      let player = N.player,
        Ot = player.fx ?? player.x,
        Z = player.fy ?? player.y;
      M.querySelector('[data-action="pickup"]').disabled =
        !P || !N.ground?.some((Wt) => Math.hypot(Wt.x - Ot, Wt.y - Z) <= 4);
      c.querySelector(".who span").textContent = player.name;
      c.querySelector(".who small").textContent =
        `Lv.${player.level}` +
        (N.taLinh
          ? ` · Tà Linh ${N.taLinh[0].toFixed(1)}/${N.taLinh[1].toFixed(1)}`
          : "");
      c.querySelector("#avatar b").textContent = player.level;
      {
        let Wt = !!N.canLevelUp,
          Gt = String(player.level + 1);
        if (m.hidden === Wt) {
          m.hidden = !Wt;
        }
        if (Wt && m.dataset.lv !== Gt) {
          m.dataset.lv = Gt;
          m.lastChild.textContent = Gt;
          m.title = `Lên cấp ${Gt}`;
          m.setAttribute("aria-label", m.title);
        }
      }
      {
        let Wt = N.gasMax || 0,
          Gt = Math.max(0, Math.min(Wt, Math.round(player.gas || 0)));
        w.hidden = !Wt;
        if (Wt) {
          let nn = Gt + "/" + Wt;
          if (w.dataset.key !== nn) {
            w.dataset.key = nn;
            w.firstChild.style.width = `${(Gt / Wt) * 100}%`;
            w.lastChild.textContent = `Tụ khí (${nn})`;
          }
          Kt();
        }
      }
      let nt = N.stats.maxStamina || 100,
        R = player.stamina ?? nt,
        dt = N.expNext || 0,
        U = c.classList.contains("vt-full"),
        vt = c.querySelector(".bar.ex");
      vt.querySelector("i").style.width =
        `${dt ? Math.max(0, Math.min(100, (player.exp / dt) * 100)) : 0}%`;
      {
        let Wt = N.levelCap != null,
          Gt = dt ? Math.min(100, (player.exp / dt) * 100).toFixed(2) : "0.00",
          nn =
            (Wt ? `Đã đạt trần cấp ${N.levelCap} · ` : "") +
            `${player.exp.toLocaleString("vi-VN")}(${Gt}%)/${dt ? dt.toLocaleString("vi-VN") : "—"}`,
          Yt = vt.querySelector("span");
        Yt.textContent = U ? nn : `${Gt}%`;
        Yt.title = nn;
      }
      let At = (Wt, Gt) => {
          let nn = `${Math.ceil(Wt)}/${Gt}`;
          return [U ? nn : `${hh(Math.ceil(Wt))}/${hh(Gt)}`, nn];
        },
        it = c.querySelector(".bar.st");
      it.querySelector("i").style.width =
        `${Math.max(0, Math.min(100, (R / nt) * 100))}%`;
      {
        let [Wt, Gt] = At(R, nt),
          nn = it.querySelector("span");
        nn.textContent = Wt;
        nn.title = Gt;
      }
      for (let [Wt, Gt, nn] of [
        ["hp", player.life, N.stats.maxLife],
        ["mp", player.mana, N.stats.maxMana],
      ]) {
        let Yt = c.querySelector(`.${Wt}`);
        Yt.querySelector("i").style.width =
          `${Math.max(0, Math.min(100, (Gt / Math.max(1, nn)) * 100))}%`;
        let [Qt, zt] = At(Gt, nn),
          rn = Yt.querySelector("span");
        rn.textContent = Qt;
        rn.title = zt;
      }
      for (let [Wt, Gt, nn] of [
        ["run", player.run ? "Đi bộ" : "Chạy", player.run],
        ["sit", player.sit ? "Đứng" : "Ngồi", player.sit],
        ["mount", player.mounted ? "Xuống ngựa" : "Lên ngựa", player.mounted],
        [
          "target",
          targetLabel
            ? targetLabel()
            : targetManual()
              ? "Mục tiêu: Thủ công"
              : "Mục tiêu: Tự động",
          targetManual(),
        ],
        ["pk", "Chế độ chiến đấu: " + fa(player).label, +player.pk > 0],
      ]) {
        let Yt = b.querySelector(`[data-action="${Wt}"]`);
        Yt.title = Gt;
        Yt.setAttribute("aria-label", Gt);
        Yt.classList.toggle("on", nn);
        Yt.setAttribute("aria-pressed", String(!!nn));
        if (Wt === "pk") {
          Yt.dataset.mode = fa(player).label;
        }
        if (Wt === "pk") {
          let Qt = N.stats?.native?.carry || 0,
            zt = Qt > 0 && (player.weight || 0) >= Qt * 0.95,
            rn = c.querySelector(".carry");
          if (rn.hidden === zt) {
            rn.hidden = !zt;
          }
        }
        if (Wt === "pk") {
          let Qt = fa(player),
            zt = `Chế độ chiến đấu: ${Qt.label}${Qt.key ? ` [${Qt.key}]` : ""}`;
          if (f.dataset.cls !== Qt.cls) {
            f.dataset.cls = Qt.cls;
            f.className = `pkbtn ${Qt.cls}`;
            f.innerHTML = ma(Qt.redraw);
            f.title = zt;
            f.setAttribute("aria-label", zt);
            let rn = T.querySelector('[data-action="pk"]');
            if (rn) {
              rn.querySelector(".hud-frame-art")?.remove();
              rn.insertAdjacentHTML("afterbegin", ma(Qt.redraw));
              rn.querySelector("span").textContent = Qt.label;
              rn.title = zt;
              rn.setAttribute("aria-label", zt);
            }
            let dn = k.querySelector(".ib-pk");
            dn.style.setProperty(
              "--a",
              `image-set(url(/assets/ui/hud-redraw/main-bar/${Qt.redraw}-bare-0.webp) 1x,url(/assets/ui/hud-redraw/main-bar/${Qt.redraw}-bare-0@2x.webp) 2x)`,
            );
            dn.dataset.mode = Qt.cls;
            dn.dataset.tip = zt;
            dn.setAttribute("aria-label", zt);
          }
        }
        if (Wt === "mount" || Wt === "target") {
          let Qt = M.querySelector(`[data-action="${Wt}"]`);
          Qt.title = Gt;
          Qt.setAttribute("aria-label", Gt);
          Qt.classList.toggle("on", nn);
          Qt.setAttribute("aria-pressed", String(nn));
        }
      }
      st();
      let Et = JSON.stringify(player.look),
        Ft = getStage();
      if (Ft?.avatarImage && Et !== V) {
        V = Et;
        let Wt = ++ft;
        Ft.avatarImage(player.look?.type)
          .then((Gt) => {
            if (!Gt || Wt !== ft) return;
            let nn = c.querySelector("#avatar img");
            nn.src = Gt;
            nn.hidden = false;
          })
          .catch(() => {
            V = void 0;
          });
      }
      y.querySelector(".mm-bar span").textContent =
        L.previewed()?.name || N.mapName;
      y.querySelector(".mm-coords").textContent =
        `${Math.floor(player.x / 8)},${Math.floor(player.y / 16)}`;
      y.querySelector(".mm-pos").textContent =
        `${Math.floor(player.x / 8)}/${Math.floor(player.y / 16)}`;
      {
        let boxLock = N.boxLock,
          Gt = k.querySelector(".ib-lock"),
          nn = k.querySelector(".ib-time");
        Gt.hidden = !boxLock?.lockable;
        Gt.classList.toggle("on", !!boxLock?.locked);
        Gt.dataset.tip = boxLock?.locked ? "Mở khóa rương" : "Khóa rương";
        Gt.setAttribute("aria-label", Gt.dataset.tip);
        let Yt = boxLock?.forgetLeft || 0;
        nn.textContent = Yt
          ? Yt >= 86400
            ? `${Math.ceil(Yt / 86400)} ngày`
            : `${Math.ceil(Yt / 3600)} giờ`
          : "";
        nn.title = Yt ? "Thời gian còn lại đến khi rương tự mở khóa" : "";
      }
      Nt();
      if (Q !== player.map || (!X?.layer && (N.mapMm || N.mapMini))) {
        let mapMm = N.mapMm,
          mapMini = N.mapMini;
        Q = player.map;
        X = new Image();
        X.layer = mapMm || mapMini;
        X.onload = ht;
        X.src = `/assets/maps/${Q}${mapMm ? "_mm.jpg" : "_mini.webp"}`;
        L.mapChanged();
        for (let nn of Wr(Q, N.mapHd)) {
          let image = new Image(),
            Qt = Q;
          image.onload = () => {
            if (Q === Qt && !(X?.hdScale <= nn.scale)) {
              image.hdScale = nn.scale;
              image.layer = {
                x0: N.mapHd.x0,
                y0: N.mapHd.y0,
                scale: nn.scale,
              };
              image.radarFallback = X.radarFallback || X;
              X = image;
              ht();
            }
          };
          image.src = nn.src;
        }
      }
      ht();
      et();
    },
  };
}
var Ia = [
  {
    mode: 0,
    camp: 0,
    label: "Luyện công",
    cls: "lc",
    redraw: "pk-training",
  },
  {
    mode: 1,
    camp: 1,
    label: "Chiến đấu 1",
    key: "F9",
    cls: "c1",
    redraw: "pk-combat-1",
  },
  {
    mode: 1,
    camp: 2,
    label: "Chiến đấu 2",
    cls: "c2",
    redraw: "pk-combat-2",
  },
  {
    mode: 1,
    camp: 3,
    label: "Chiến đấu 3",
    cls: "c3",
    redraw: "pk-combat-3",
  },
  {
    mode: 2,
    camp: 0,
    label: "Đồ sát",
    cls: "ds",
    redraw: "pk-slaughter",
  },
  {
    mode: 3,
    camp: 0,
    label: "Mô hình bang chiến",
    cls: "bc",
    redraw: "pk-guild-war",
  },
];
var Wv = [
  "Bạn đang ở trạng thái luyện công!",
  "Bạn đang ở trạng thái chiến đấu!",
  "Bạn đang ở trạng thái đồ sát!",
  "Trạng thái PK trở thành chiến đấu bang hội!",
];
var v1 = (i) => !i?.dead && !i?.mon?.dead;
var Iv = (i, n) => {
  let [t, e] = Array.isArray(n?.pk)
      ? n.pk
      : [Number(n?.pk) || 0, Number(n?.pkCamp) || 0],
    o = Number(i?.pk) || 0,
    a = Number(i?.pkCamp) || 0;
  return o === 2
    ? true
    : t
      ? t === 2 || t !== o
        ? true
        : t === 3
          ? String(i?.tong || "") !== String(n?.tong || "")
          : (Number(e) || 0) !== a
      : false;
};
var fa = (i) => {
  let n = Number(i?.pk) || 0,
    t = Number(i?.pkCamp) || 1;
  return Ia.find((e) => e.mode === n && (n !== 1 || e.camp === t)) || Ia[0];
};
var PKMENU_STYLE = `
#pkmenu{position:fixed;z-index:200;display:flex;flex-direction:column;gap:3px;min-width:206px;padding:6px;border:1px solid #17191d;border-radius:6px;
  background:linear-gradient(180deg,#424448,#2b2d31);box-shadow:0 0 0 1px #818387 inset,0 8px 22px rgba(0,0,0,.6)}
#pkmenu[hidden]{display:none}
#pkmenu button{position:relative;display:flex;align-items:center;gap:8px;min-height:30px;padding:0 10px 0 3px;border:1px solid rgba(0,0,0,.55);border-radius:3px;
  background:var(--b);color:var(--t,#fff);font:600 14px var(--lg-font);text-align:left;text-shadow:0 1px 2px #000;cursor:pointer;touch-action:manipulation}
#pkmenu button:hover{filter:brightness(1.2)}
#pkmenu button.on{box-shadow:0 0 0 2px #ffd23a,0 0 8px rgba(255,210,58,.6)}
#pkmenu button .hud-frame-art{flex:none;width:23px;height:26px}
#pkmenu button kbd{margin-left:auto;color:#ffe7a6;font:600 12px system-ui}
@media (pointer:coarse){#pkmenu kbd{display:none}#pkmenu button{min-height:38px;padding:0 12px 0 6px}}
#pkmenu .lc{--b:#0c2a1c;--t:#7dff8a}#pkmenu .c1{--b:#f0a52a}#pkmenu .c2{--b:#f01ef0}#pkmenu .c3{--b:#16e6ef}#pkmenu .ds{--b:#141414}#pkmenu .bc{--b:#141414}
`;
export { PKMENU_STYLE, Ia, ma, fa, Wv, yh, createHud };
