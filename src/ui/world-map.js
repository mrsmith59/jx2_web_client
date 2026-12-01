import { TELEPORT_DESTINATIONS } from "/src/game/teleport-destinations.js";
import { FACTION_NPC_ROUTES } from "/src/data/faction-npc-routes.js";
import { Wr } from "/src/engine/bow-animation.js";
var eo = {
  w: 800,
  h: 600,
  points: {
    100: [655, 414, "Giang Nam"],
    101: [516, 553, "Giang Nam"],
    102: [780, 313, "Giang Nam"],
    103: [715, 426, "Giang Nam"],
    104: [724, 368, "Giang Nam"],
    105: [614, 407, "Giang Nam"],
    106: [689, 311, "Giang Nam"],
    107: [708, 342, "Giang Nam"],
    108: [677, 387, "Giang Nam"],
    109: [780, 313, "Giang Nam"],
    110: [780, 313, "Giang Nam"],
    111: [689, 311, "Giang Nam"],
    112: [708, 342, "Giang Nam"],
    113: [708, 342, "Giang Nam"],
    114: [647, 294, "Giang Nam"],
    115: [647, 294, "Giang Nam"],
    116: [647, 294, "Giang Nam"],
    150: [733, 263, "Giang Nam"],
    151: [647, 294, "Giang Nam"],
    152: [573, 446, "Giang Nam"],
    200: [617, 195, "Trung Nguyên 1"],
    201: [621, 241, "Trung Nguyên 1"],
    202: [611, 266, "Trung Nguyên 1"],
    203: [572, 223, "Trung Nguyên 1"],
    204: [532, 206, "Trung Nguyên 1"],
    205: [637, 174, "Trung Nguyên 1"],
    207: [673, 200, "Trung Nguyên 1"],
    208: [712, 151, "Trung Nguyên 1"],
    209: [712, 223, "Trung Nguyên 1"],
    210: [611, 266, "Trung Nguyên 1"],
    211: [611, 266, "Trung Nguyên 1"],
    212: [611, 266, "Trung Nguyên 1"],
    213: [532, 206, "Trung Nguyên 1"],
    214: [532, 206, "Trung Nguyên 1"],
    215: [712, 151, "Trung Nguyên 1"],
    216: [712, 223, "Trung Nguyên 1"],
    217: [709, 179, "Trung Nguyên 1"],
    218: [543, 248, "Trung Nguyên 1"],
    219: [677, 137, "Trung Nguyên 1"],
    300: [349, 320, "Trung Nguyên 2"],
    301: [297, 296, "Trung Nguyên 2"],
    302: [250, 256, "Trung Nguyên 2"],
    303: [260, 328, "Trung Nguyên 2"],
    304: [326, 352, "Trung Nguyên 2"],
    305: [301, 379, "Trung Nguyên 2"],
    306: [328, 410, "Trung Nguyên 2"],
    307: [364, 375, "Trung Nguyên 2"],
    308: [349, 283, "Trung Nguyên 2"],
    309: [305, 264, "Trung Nguyên 2"],
    310: [425, 263, "Trung Nguyên 2"],
    311: [462, 243, "Trung Nguyên 2"],
    312: [511, 269, "Trung Nguyên 2"],
    313: [250, 256, "Trung Nguyên 2"],
    314: [250, 256, "Trung Nguyên 2"],
    315: [260, 328, "Trung Nguyên 2"],
    316: [260, 328, "Trung Nguyên 2"],
    317: [301, 379, "Trung Nguyên 2"],
    318: [301, 379, "Trung Nguyên 2"],
    319: [328, 410, "Trung Nguyên 2"],
    320: [328, 410, "Trung Nguyên 2"],
    321: [305, 264, "Trung Nguyên 2"],
    322: [462, 243, "Trung Nguyên 2"],
    323: [462, 243, "Trung Nguyên 2"],
    324: [511, 269, "Trung Nguyên 2"],
    325: [511, 269, "Trung Nguyên 2"],
    326: [466, 299, "Trung Nguyên 2"],
    327: [165, 410, "Trung Nguyên 2"],
    350: [578, 312, "Trung Nguyên 2"],
    400: [253, 418, "Tây Nam"],
    401: [233, 455, "Tây Nam"],
    402: [189, 479, "Tây Nam"],
    403: [218, 528, "Tây Nam"],
    404: [369, 470, "Tây Nam"],
    405: [525, 378, "Tây Nam"],
    406: [499, 332, "Tây Nam"],
    407: [617, 363, "Tây Nam"],
    408: [527, 427, "Tây Nam"],
    409: [37, 404, "Tây Nam"],
    410: [63, 425, "Tây Nam"],
    411: [63, 425, "Tây Nam"],
    412: [233, 455, "Tây Nam"],
    413: [233, 455, "Tây Nam"],
    414: [233, 455, "Tây Nam"],
    415: [233, 455, "Tây Nam"],
    416: [499, 332, "Tây Nam"],
    417: [499, 332, "Tây Nam"],
    418: [617, 363, "Tây Nam"],
    419: [617, 363, "Tây Nam"],
    420: [527, 427, "Tây Nam"],
    421: [527, 427, "Tây Nam"],
    425: [196, 311, "Tây Nam"],
    426: [169, 350, "Tây Nam"],
    428: [92, 313, "Tây Nam"],
    429: [120, 259, "Tây Nam"],
    500: [354, 189, "Tây Bắc"],
    501: [366, 235, "Tây Bắc"],
    503: [430, 193, "Tây Bắc"],
    504: [409, 164, "Tây Bắc"],
    505: [267, 137, "Tây Bắc"],
    506: [188, 74, "Tây Bắc"],
    507: [300, 157, "Tây Bắc"],
    508: [245, 181, "Tây Bắc"],
    509: [306, 95, "Tây Bắc"],
    510: [267, 137, "Tây Bắc"],
    511: [300, 157, "Tây Bắc"],
    512: [300, 157, "Tây Bắc"],
    600: [385, 28, "Bắc"],
    601: [471, 34, "Bắc"],
    602: [527, 53, "Bắc"],
    604: [586, 129, "Bắc"],
    969: [464, 216, "Tây Bắc"],
    6e3: [111, 389, "Tam Quốc"],
    6100: [27, 340, "Tam Quốc"],
    6200: [230, 118, "Tam Quốc"],
    6300: [75, 238, "Tam Quốc"],
    6400: [174, 219, "Tam Quốc"],
  },
};
var Pk = `
#worldmap{position:fixed;z-index:32;inset:0;margin:auto;width:min(1180px,calc(100vw - 12px));height:min(720px,calc(100dvh - 12px));display:flex;flex-direction:column;
  background:#1F2124;border:1px solid rgba(255,255,255,.10);border-radius:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 24px 60px rgba(0,0,0,.55);color:#F2F3F5;
  font:14px/1.3 var(--lg-font,system-ui);overflow:hidden}
#worldmap[hidden]{display:none!important}
#worldmap .wm-h{flex:none;display:flex;align-items:center;gap:10px;height:48px;padding:0 10px 0 16px;border-bottom:1px solid rgba(255,255,255,.07)}
#worldmap .wm-h b{font:600 16px/1.3 var(--lg-font,system-ui);white-space:nowrap}
#worldmap .wm-h .wm-hint{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#B9BDC4;font-size:12px}
#worldmap .wm-h .wm-hint em{font-style:normal;color:#E6C27A}
#worldmap .wm-x{flex:none;margin-left:auto;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:#2A2C30;color:#D5D8DD;font:600 15px/32px system-ui;cursor:pointer}
#worldmap .wm-x:hover{background:#34373C}
#worldmap .wm-local{flex:none;margin-left:auto;height:32px;padding:0 12px;border:1px solid rgba(230,194,122,.45);border-radius:8px;background:rgba(230,194,122,.12);color:#F2D9A6;font:600 13px var(--lg-font,system-ui);cursor:pointer;white-space:nowrap}
#worldmap .wm-local:not([hidden])+.wm-x{margin-left:0}
#worldmap .wm-local[hidden]{display:none}
#worldmap .wm-b{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:12px;padding:14px}
#worldmap .wm-well{position:relative;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:#18191C;border:1px solid rgba(255,255,255,.06);overflow:hidden;touch-action:none;cursor:grab}
#worldmap .wm-well.drag{cursor:grabbing}
#worldmap .wm-art{position:relative;aspect-ratio:4/3;width:100%;max-height:100%;max-width:calc((100dvh - 120px) * 4 / 3);container-type:inline-size}
#worldmap .wm-zoom{position:absolute;right:10px;bottom:10px;z-index:4;display:flex;flex-direction:column;gap:6px}
#worldmap .wm-zoom button{width:34px;height:34px;padding:0;border:1px solid rgba(230,194,122,.35);border-radius:8px;background:rgba(22,23,26,.9);color:#F2F3F5;font:600 18px/1 system-ui;cursor:pointer}
#worldmap .wm-zoom button:hover{color:#F2D9A6}
#worldmap .wm-city{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;background:#18191C;cursor:default}
#worldmap .wm-city[hidden]{display:none}
#worldmap .wm-city-h{flex:none;display:flex;align-items:center;gap:10px;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.06)}
#worldmap .wm-city-h b{font:700 15px var(--lg-font,system-ui);color:#F2D9A6}
#worldmap .wm-city-h small{color:#8C9199;font-size:12px}
#worldmap .wm-back{flex:none;height:32px;padding:0 12px;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:#2A2C30;color:#E8EAED;font:600 13px var(--lg-font,system-ui);cursor:pointer}
#worldmap .wm-back:hover{color:#F2D9A6}
#worldmap .wm-city-v{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px;container-type:size}
#worldmap .wm-city-art{position:relative;width:min(100cqw,100cqh * var(--ar,1.6));aspect-ratio:var(--ar,1.6);overflow:hidden;border-radius:6px}
#worldmap .wm-city-in{position:absolute}
#worldmap .wm-city-in img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}
#worldmap .wm-cp{position:absolute;width:24px;height:24px;margin:-12px 0 0 -12px;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation}
#worldmap .wm-cp::before{content:'';position:absolute;inset:6px;border-radius:50%;background:#E6C27A;box-shadow:0 0 0 2px #5a3d0c,0 0 8px 2px rgba(230,194,122,.8)}
#worldmap .wm-cp span{position:absolute;left:50%;top:100%;transform:translateX(-50%);padding:1px 4px;border-radius:4px;white-space:nowrap;pointer-events:none;background:rgba(22,23,26,.82);color:#F2F3F5;font:600 11px/1.2 var(--lg-font,system-ui)}
#worldmap .wm-cp:is(:hover,.hot){z-index:2}#worldmap .wm-cp:is(:hover,.hot) span{background:#E6C27A;color:#231804}
#worldmap .wm-cp.me{pointer-events:none}#worldmap .wm-cp.me::before{inset:7px;background:#FFE14D;box-shadow:0 0 0 2px #d6331f}
#worldmap.in-city .wm-zoom,#worldmap.in-city .wm-tools{display:none}
#worldmap .wm-art canvas,#worldmap .wm-painting{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:6px;pointer-events:none}
#worldmap .wm-art canvas[hidden],#worldmap .wm-painting[hidden]{display:none}
#worldmap .wm-pt{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation}
#worldmap .wm-pt::before{content:'';position:absolute;inset:6px;border-radius:50%;background:#7a8f5a;box-shadow:0 0 0 1.5px #3b2f18}
#worldmap .wm-pt.city::before{inset:4px;background:#c8902e;box-shadow:0 0 0 2px #3b2f18}
#worldmap .wm-pt.city,#worldmap .wm-pt.here{z-index:1}
#worldmap .wm-pt:hover,#worldmap .wm-pt.hot{z-index:2}
#worldmap.book .wm-pt.go::before{background:#E6C27A;box-shadow:0 0 0 2px #5a3d0c,0 0 8px 2px rgba(230,194,122,.85)}
#worldmap.book .wm-pt:not(.go)::before{opacity:.55}
#worldmap .wm-pt.here::after{content:'';position:absolute;inset:-1px;border-radius:50%;border:2.5px solid #d6331f;animation:wm-ping 1.6s ease-out infinite}
@keyframes wm-ping{0%{transform:scale(.7);opacity:1}100%{transform:scale(1.35);opacity:.25}}
#worldmap .wm-pt span{position:absolute;left:50%;top:-4px;transform:translate(-50%,-100%);padding:1px 5px;border-radius:4px;white-space:nowrap;pointer-events:none;
  font:600 clamp(10px,1.45cqi,13px)/1.2 var(--lg-font,system-ui);color:#2b2008;text-shadow:0 0 3px #f5ebcd,0 0 3px #f5ebcd,0 0 2px #f5ebcd;display:none}
#worldmap .wm-pt.city span,#worldmap .wm-pt.here span,#worldmap .wm-pt:hover span,#worldmap .wm-pt.hot span{display:block}
#worldmap.painted .wm-pt:not(:hover):not(.hot) span{display:none}
#worldmap.painted .wm-pt::before{inset:7px}#worldmap.painted .wm-pt.city::before{inset:6px}
#worldmap .wm-pt:hover span,#worldmap .wm-pt.hot span{z-index:2;background:rgba(31,33,36,.92);color:#F2D9A6;text-shadow:none}
#worldmap .wm-pt.hot::before{background:#fff4d0}
#worldmap .wm-tools{position:absolute;left:10px;bottom:10px;z-index:4;display:flex;align-items:center;gap:6px;padding:6px 9px;border:1px solid #e6c27a44;border-radius:6px;background:#16171ae8;color:#f2d9a6;font:12px/1.3 var(--lg-font,system-ui)}
#worldmap .wm-tools input{margin:0;accent-color:#b68b42}
#worldmap .wm-tools[hidden]{display:none}
#worldmap.illustrated .wm-pt span{display:block;font-size:clamp(8px,1.25cqi,12px);font-weight:600;letter-spacing:0;color:#35250e;background:rgba(246,232,196,.78);text-shadow:0 1px 1px #fff9;box-shadow:0 1px 3px #3f2a1022;padding:1px 3px;line-height:1.15}
#worldmap.illustrated .wm-pt.city span{color:#231804;font-size:clamp(9px,1.65cqi,15px);font-weight:800;background:rgba(251,235,194,.92)}
#worldmap.illustrated .wm-pt.landmark span{color:#15506b;font-weight:750;background:rgba(235,239,211,.88)}
#worldmap.illustrated .wm-pt::before{inset:auto;left:50%;top:50%;width:clamp(4px,.9cqi,8px);height:clamp(4px,.9cqi,8px);transform:translate(-50%,-50%)}
#worldmap.illustrated .wm-pt.city::before{width:clamp(7px,1.35cqi,12px);height:clamp(7px,1.35cqi,12px)}
#worldmap.illustrated .wm-pt.label-below span{top:auto;bottom:-4px;transform:translate(-50%,100%)}
#worldmap.illustrated .wm-pt.label-left span{left:auto;right:0;transform:translateY(-100%)}
#worldmap.illustrated .wm-pt.label-right span{left:0;transform:translateY(-100%)}
#worldmap.illustrated .wm-pt .wm-extra{display:none}
#worldmap.illustrated .wm-pt:is(:hover,:focus-visible,.hot) span{z-index:2;background:#202124f2;color:#ffe1a0;text-shadow:none;font-size:12px}
#worldmap .wm-pt:focus-visible{outline:2px solid #e6c27a;outline-offset:2px;border-radius:50%;z-index:5}
#worldmap .wm-pt:is(:hover,:focus-visible,.hot) .wm-extra{display:inline}
#worldmap.illustrated .wm-pt.label-crowded:not(:hover):not(:focus-visible):not(.hot):not(.here) span{display:none}
#worldmap.illustrated.labels-off .wm-pt:not(:hover):not(:focus-visible):not(.hot):not(.here) span{display:none}
#worldmap .wm-pop{position:absolute;z-index:3;min-width:150px;max-width:240px;padding:4px;border-radius:10px;background:rgba(22,23,26,.96);border:1px solid rgba(230,194,122,.45);box-shadow:0 8px 24px rgba(0,0,0,.5)}
#worldmap .wm-pop[hidden]{display:none}
#worldmap .wm-pop button{display:block;width:100%;padding:7px 10px;border:0;border-radius:7px;background:none;color:#E8EAED;text-align:left;font:500 13px var(--lg-font,system-ui);cursor:pointer}
#worldmap .wm-pop button:hover{background:#2A2C30;color:#F2D9A6}
#worldmap .wm-pop button small{color:#8C9199;margin-left:6px}
#worldmap .wm-side{min-height:0;display:flex;flex-direction:column;gap:10px;padding:12px;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#worldmap .wm-q{flex:none;height:36px;padding:0 10px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#1F2124;color:#F2F3F5;font:400 13px var(--lg-font,system-ui);outline:none}
#worldmap .wm-q:focus{border-color:rgba(230,194,122,.6)}
#worldmap .wm-list{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;margin:0;padding:0;list-style:none}
#worldmap .wm-list li{display:flex;align-items:center;gap:8px;min-height:34px;padding:0 8px 0 10px;border-radius:8px;color:#E8EAED;font:500 13px/1.3 var(--lg-font,system-ui);cursor:pointer}
#worldmap .wm-list li:not(.dim):hover{background:rgba(255,255,255,.05);color:#F2D9A6}
#worldmap .wm-list li small{margin-left:auto;padding-left:8px;color:#8C9199;font-size:11.5px;white-space:nowrap}
#worldmap .wm-list li.dim{min-height:0;padding:8px 10px 4px;color:#8C9199;font:700 10.5px/1.4 var(--lg-font,system-ui);letter-spacing:.06em;text-transform:uppercase;cursor:default}
#worldmap .wm-list li.recent{color:#F2D9A6}
@media (pointer:coarse){#worldmap .wm-pt{width:28px;height:28px;margin:-14px 0 0 -14px}#worldmap .wm-pt::before{inset:10px}#worldmap .wm-pt.city::before{inset:8px}#worldmap .wm-pt.here::after{inset:3px}#worldmap .wm-list li{min-height:44px}#worldmap .wm-x{width:40px;height:40px}}
@media (max-width:900px),(max-height:560px){#worldmap{width:auto;height:auto;inset:calc(6px + env(safe-area-inset-top,0px)) calc(6px + env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) calc(6px + env(safe-area-inset-left,0px));margin:0}
  #worldmap .wm-b{grid-template-columns:minmax(0,1fr) clamp(200px,30vw,270px);gap:8px;padding:8px}#worldmap .wm-side{padding:8px}#worldmap .wm-h .wm-hint{display:none}}
@media (max-width:760px) and (orientation:portrait){#worldmap .wm-b{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1.7fr) minmax(0,1fr)}}
@media (pointer:coarse){#worldmap .wm-zoom button{width:42px;height:42px}}
`;
var Kh = new Set([100, 150, 200, 300, 350, 400, 500]);
var Rk = new Set([152, 204, 209, 219, 303, 305, 312, 404, 407, 509, 6e3]);
var _k = (i, n) =>
  i.find((t) => !/động|mật thất|mê cung.*tầng/i.test(n(t))) ?? i[0];
var va = (function i(n, t, e) {
  return n.flatMap((o, a) =>
    o.groups
      ? i(o.groups, o.name, [...e, a + 1])
      : o.items.map(([r, l, d, s], p) => ({
          name: r,
          group: t && t !== o.name ? `${t} · ${o.name}` : o.name,
          map: l,
          x: d,
          y: s,
          at: [...e, a + 1, p + 1],
        })),
  );
})(TELEPORT_DESTINATIONS.groups, "", []);
var ic = (i) => va.filter((n) => n.map === i);
var e0 = (() => {
  let i = new Map();
  for (let [n, [t, e]] of Object.entries(eo.points)) {
    let o = `${t},${e}`;
    if (!i.has(o)) {
      i.set(o, [t, e, []]);
    }
    i.get(o)[2].push(Number(n));
  }
  return [...i.values()].map(([n, t, e]) => [
    n,
    t,
    e.sort((o, a) => Kh.has(a) - Kh.has(o) || o - a),
  ]);
})();
function createWorldMap({
  getState,
  mapIndex,
  text,
  escape: e,
  toast,
  teleport,
  navigate,
  teleBook,
  openLocal,
}) {
  let s = document.createElement("style");
  s.textContent = Pk;
  document.head.appendChild(s);
  let p = document.createElement("section");
  p.id = "worldmap";
  p.hidden = true;
  p.innerHTML = `<div class="wm-h"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E6C27A" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.5 6.5c3.5 2 9.5 2 13 0M5.5 17.5c3.5-2 9.5-2 13 0"/></svg>
      <b>Sơn Hà Xã Tắc</b><span class="wm-hint"></span><button type="button" class="wm-local" hidden>Bản đồ khu vực</button><button type="button" class="wm-x" aria-label="Đóng">✕</button></div>
    <div class="wm-b"><div class="wm-well"><div class="wm-art"><canvas width="1600" height="1200" role="img" aria-label="Bản đồ thế giới Sơn Hà Xã Tắc"></canvas><img class="wm-painting" alt="Bản đồ thế giới Sơn Hà Xã Tắc" draggable="false" hidden></div><div class="wm-pop" hidden></div><div class="wm-city" hidden><div class="wm-city-h"><button type="button" class="wm-back">← Sơn Hà Xã Tắc</button><b></b><small>Chọn nơi để dịch chuyển</small></div><div class="wm-city-v"><div class="wm-city-art"><div class="wm-city-in"><img alt=""></div></div></div></div><div class="wm-zoom"><button type="button" data-z="1" aria-label="Phóng to">+</button><button type="button" data-z="-1" aria-label="Thu nhỏ">−</button><button type="button" data-z="0" aria-label="Về vị trí của bạn">⌖</button></div><label class="wm-tools" hidden><input type="checkbox" data-labels checked>Tên địa danh</label></div>
      <div class="wm-side"><input class="wm-q" type="search" placeholder="Tìm nơi đến" aria-label="Tìm nơi đến"><ul class="wm-list"></ul></div></div>`;
  for (let ht of [
    "pointerdown",
    "pointerup",
    "pointermove",
    "touchstart",
    "touchend",
    "mousedown",
    "dblclick",
    "wheel",
    "keydown",
  ])
    p.addEventListener(ht, (Kt) => Kt.stopPropagation());
  document.body.appendChild(p);
  let h = (ht) => p.querySelector(ht),
    g = h(".wm-well"),
    u = h(".wm-art"),
    c = h("canvas"),
    m = h(".wm-pop"),
    f = h(".wm-list"),
    w = h(".wm-q"),
    x = false,
    b = [],
    v = false,
    y = 0,
    k = null,
    C = 0,
    T = (ht) => text(mapIndex()?.[ht]?.name || "") || `Bản đồ ${ht}`,
    $ = (ht) => ic(ht).length > 0,
    M = (ht) =>
      ht
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[đĐ]/g, "d")
        .toLowerCase(),
    E = 0,
    S = () => {
      cancelAnimationFrame(E);
      E = requestAnimationFrame(() => {
        if (
          p.hidden ||
          !p.classList.contains("illustrated") ||
          p.classList.contains("labels-off")
        )
          return;
        let ht = [...u.querySelectorAll(".wm-pt")];
        ht.forEach((Ot) => Ot.classList.remove("label-crowded"));
        let Kt = (Ot) =>
            Ot.classList.contains("here")
              ? 4
              : Ot.classList.contains("city")
                ? 3
                : Ot.classList.contains("landmark")
                  ? 2
                  : 1,
          $t = g.getBoundingClientRect(),
          Ct = [];
        for (let Ot of ht.sort((Z, nt) => Kt(nt) - Kt(Z))) {
          let Z = Ot.querySelector("span").getBoundingClientRect(),
            nt =
              Z.left < $t.left ||
              Z.right > $t.right ||
              Z.top < $t.top ||
              Z.bottom > $t.bottom,
            R = Ct.some(
              (dt) =>
                Z.left < dt.right + 2 &&
                Z.right + 2 > dt.left &&
                Z.top < dt.bottom + 2 &&
                Z.bottom + 2 > dt.top,
            );
          if ((nt || R) && !Ot.classList.contains("here")) {
            Ot.classList.add("label-crowded");
          } else {
            Ct.push(Z);
          }
        }
      });
    };
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(S).observe(u);
  } else {
    addEventListener("resize", S);
  }
  function P() {
    let ht = c.getContext("2d"),
      Kt = c.width / eo.w,
      $t = ht.createRadialGradient(800, 600, 200, 800, 600, 1e3);
    $t.addColorStop(0, "#efe2bd");
    $t.addColorStop(1, "#cdb47c");
    ht.fillStyle = $t;
    ht.fillRect(0, 0, c.width, c.height);
    for (let Ot = 0; Ot < 2600; Ot++) {
      ht.fillStyle = `rgba(${90 + (Ot % 50)},${60 + (Ot % 30)},20,${0.025 + (Ot % 7) / 400})`;
      let Z = (Ot * 7919) % 1600,
        nt = (Ot * 104729) % 1200;
      ht.fillRect(Z, nt, 2 + (Ot % 3), 1 + (Ot % 2));
    }
    ht.setLineDash([8, 8]);
    ht.lineWidth = 2.5;
    ht.strokeStyle = "rgba(105,75,35,.45)";
    let Ct = new Set();
    for (let [Ot, Z, nt] of FACTION_NPC_ROUTES) {
      let R = eo.points[Ot],
        dt = eo.points[Z],
        U = Ot < Z ? `${Ot}-${Z}` : `${Z}-${Ot}`;
      if (!(
        nt !== 3 ||
        !R ||
        !dt ||
        Ct.has(U) ||
        (R[0] === dt[0] && R[1] === dt[1])
      )) {
        Ct.add(U);
        ht.beginPath();
        ht.moveTo(R[0] * Kt, R[1] * Kt);
        ht.lineTo(dt[0] * Kt, dt[1] * Kt);
        ht.stroke();
      }
    }
    ht.setLineDash([]);
    ht.save();
    ht.translate(120, 1080);
    ht.strokeStyle = "rgba(95,65,25,.55)";
    ht.fillStyle = "rgba(95,65,25,.45)";
    ht.lineWidth = 2;
    ht.beginPath();
    ht.arc(0, 0, 54, 0, 7);
    ht.stroke();
    for (let Ot = 0; Ot < 4; Ot++)
      (ht.rotate(Math.PI / 2),
        ht.beginPath(),
        ht.moveTo(0, -70),
        ht.lineTo(12, 0),
        ht.lineTo(-12, 0),
        ht.closePath(),
        ht.fill());
    ht.restore();
    ht.font = '700 30px "Times New Roman", serif';
    ht.textAlign = "center";
    ht.fillStyle = "rgba(95,65,25,.7)";
    ht.fillText("Bắc", 120, 990);
    ht.lineWidth = 10;
    ht.strokeStyle = "rgba(80,55,20,.55)";
    ht.strokeRect(5, 5, 1590, 1190);
  }
  let q = h(".wm-painting"),
    N = false;
  q.onload = () => {
    q.hidden = false;
    c.hidden = true;
    p.classList.toggle("painted", N);
    p.classList.toggle("illustrated", !N);
    h(".wm-tools").hidden = N;
    S();
  };
  q.onerror = () => {
    if (!N) {
      N = true;
      q.src = "/assets/ui/world-map.jpg";
    }
  };
  let D = false,
    V = () => {
      if (!D) {
        D = true;
        P();
        q.src = "/assets/ui/world-map/world-map-hd.webp";
      }
    };
  function ft() {
    u.querySelectorAll(".wm-pt").forEach((Kt) => Kt.remove());
    let ht = getState()?.player.map;
    u.insertAdjacentHTML(
      "beforeend",
      e0
        .map(([Kt, $t, Ct], Ot) => {
          let Z = _k(Ct, T),
            nt = Ct.some($),
            R = [
              "wm-pt",
              Kh.has(Ct[0]) ? "city" : "",
              Rk.has(Z) ? "landmark" : "",
              $t < 60 ? "label-below" : "",
              Kt > eo.w * 0.9
                ? "label-left"
                : Kt < eo.w * 0.1
                  ? "label-right"
                  : "",
              nt ? "go" : "",
              Ct.includes(ht) ? "here" : "",
            ].join(" "),
            dt = Ct.includes(ht)
              ? `${T(ht)} · Bạn đang ở đây`
              : Ct.map(T).join(" / ");
          return `<button type="button" class="${R}" data-s="${Ot}" style="left:${(Kt / eo.w) * 100}%;top:${($t / eo.h) * 100}%" aria-label="${e(dt)}"><span>${e(Ct.includes(ht) ? T(ht) : T(Z))}${Ct.length > 1 && !Ct.includes(ht) ? ` <small class="wm-extra">+${Ct.length - 1}</small>` : ""}</span></button>`;
        })
        .join(""),
    );
  }
  function Q() {
    let ht = M(w.value.trim()),
      Kt = va
        .map((Z, nt) => [nt, Z])
        .filter(
          ([, Z]) =>
            (!y || Z.map === y) &&
            (!ht ||
              M(Z.name).includes(ht) ||
              M(Z.group).includes(ht) ||
              M(T(Z.map)).includes(ht)),
        ),
      $t = "",
      Ct =
        ht || y
          ? []
          : b
              .map((Z) => va.findIndex((nt) => nt.at.join() === Z.join()))
              .filter((Z) => Z >= 0);
    if (Ct.length) {
      $t +=
        '<li class="dim">Nơi đi gần đây</li>' +
        Ct.map(
          (Z) =>
            `<li class="recent" data-p="${Z}">${e(va[Z].name)}${T(va[Z].map) === va[Z].name ? "" : `<small>${e(T(va[Z].map))}</small>`}</li>`,
        ).join("");
    }
    let Ot = "";
    $t += Kt.map(
      ([Z, nt]) =>
        (nt.group !== Ot ? `<li class="dim">${e((Ot = nt.group))}</li>` : "") +
        `<li data-p="${Z}">${e(nt.name)}</li>`,
    ).join("");
    f.innerHTML = $t || '<li class="dim">Không có nơi phù hợp</li>';
  }
  let X = {
    NO_TELEPORT_BOOK: "Cần Thần Hành Bảo Điển còn độ bền trong hành trang.",
    TELE_BOOK_FORBIDDEN: "",
    INVALID_PLACE: "Thần Hành Bảo Điển không đến được nơi này.",
  };
  function lt(ht, Kt, $t, Ct) {
    if (ht === getState()?.player.map && !$t) {
      toast(`Bạn đang ở ${Kt}`);
      return;
    }
    if (navigate?.(ht, Kt, $t, Ct)) {
      Nt();
    } else {
      toast(`Không tìm được đường đến ${Kt}`);
    }
  }
  async function jt(ht) {
    if (!v) {
      if (getState()?.gm && !x) {
        teleport(ht.map, ht.x, ht.y);
        Nt();
        return;
      }
      v = true;
      try {
        await teleBook(ht.at);
        Nt();
      } catch (error) {
        let $t = X[error?.message];
        if (x && $t !== void 0) {
          if ($t) {
            toast($t);
          }
        } else {
          if (x) {
            toast(String(error?.message || "Không dịch chuyển được"));
          } else {
            lt(ht.map, ht.name, ht.x, ht.y);
          }
        }
      } finally {
        v = false;
      }
    }
  }
  function _t(ht) {
    let Kt = ic(ht);
    if (Kt.length > 1) {
      xt(ht);
      return;
    }
    if (Kt.length) {
      jt(Kt[0]);
      return;
    }
    if (getState()?.gm) {
      teleport(ht);
      Nt();
      return;
    }
    if (x) {
      toast(`Thần Hành Bảo Điển không đến được ${T(ht)}, tự tìm đường đến đó.`);
    }
    lt(ht, T(ht));
  }
  let st = h(".wm-city"),
    ot = h(".wm-city-art");
  function xt(ht) {
    let Kt = mapIndex()?.[ht],
      $t = Kt?.mm,
      Ct = Kt?.mini,
      Ot = Kt?.hd,
      Z = Ot || (Ct?.hi ? Ct : $t || Ct);
    if (!Z) {
      jt(ic(ht)[0]);
      return;
    }
    y = ht;
    k = Z;
    m.hidden = true;
    let nt = (Yt, Qt) => [
        ((Yt * 32 + 16 - Z.x0) / Z.scale / Z.w) * 100,
        ((Qt * 16 + 8 - Z.y0) / Z.scale / Z.h) * 100,
      ],
      R = ot.querySelector(".wm-city-in");
    ot.querySelector("img").src = Ot
      ? Wr(ht, Ot, {
          big: true,
        }).at(-1).src
      : Ct?.hi
        ? `/assets/maps/${ht}_hi.webp`
        : $t
          ? `/assets/maps/${ht}_mm.jpg`
          : `/assets/maps/${ht}_mini.webp`;
    R.querySelectorAll(".wm-cp").forEach((Yt) => Yt.remove());
    let dt = T(ht),
      U = (Yt) => (Yt.startsWith(dt + " ") ? Yt.slice(dt.length + 1) : Yt),
      vt = va.map((Yt, Qt) => [Yt, Qt]).filter(([Yt]) => Yt.map === ht),
      At = vt.map(([Yt]) => nt(Yt.x, Yt.y)),
      [it, Et, Ft, Wt] = [
        Math.min(...At.map((Yt) => Yt[0])) - 10,
        Math.max(...At.map((Yt) => Yt[0])) + 10,
        Math.min(...At.map((Yt) => Yt[1])) - 10,
        Math.max(...At.map((Yt) => Yt[1])) + 10,
      ],
      Gt = (Yt, Qt, zt) => {
        let rn = Math.max(0, zt - (Qt - Yt)) / 2;
        Yt -= rn;
        Qt += rn;
        if (Yt < 0) {
          Qt -= Yt;
          Yt = 0;
        }
        if (Qt > 100) {
          Yt -= Qt - 100;
          Qt = 100;
        }
        return [Math.max(0, Yt), Math.min(100, Qt)];
      };
    [it, Et] = Gt(it, Et, 35);
    [Ft, Wt] = Gt(Ft, Wt, 35);
    ot.style.setProperty("--ar", ((Et - it) * Z.w) / ((Wt - Ft) * Z.h));
    Object.assign(R.style, {
      left: `${(-it / (Et - it)) * 100}%`,
      top: `${(-Ft / (Wt - Ft)) * 100}%`,
      width: `${(100 / (Et - it)) * 100}%`,
      height: `${(100 / (Wt - Ft)) * 100}%`,
    });
    R.insertAdjacentHTML(
      "beforeend",
      vt
        .map(([Yt, Qt], zt) => {
          let [rn, dn] = At[zt];
          return `<button type="button" class="wm-cp" data-p="${Qt}" style="left:${rn}%;top:${dn}%" aria-label="${e(Yt.name)}"><span>${e(U(Yt.name))}</span></button>`;
        })
        .join(""),
    );
    let nn = getState()?.player;
    if (nn && nn.map === ht) {
      let [Yt, Qt] = nt(nn.x, nn.y);
      R.insertAdjacentHTML(
        "beforeend",
        `<i class="wm-cp me" style="left:${Yt}%;top:${Qt}%"></i>`,
      );
    }
    h(".wm-city-h b").textContent = dt;
    h(".wm-city-h small").textContent =
      "Bấm một điểm để Thần Hành rồi dẫn đường";
    st.hidden = false;
    p.classList.add("in-city");
    w.value = "";
    Q();
  }
  function I() {
    y = 0;
    k = null;
    st.hidden = true;
    p.classList.remove("in-city");
    Q();
  }
  async function A(ht, Kt) {
    if (v || !y) return;
    let $t = y,
      Ct = `${T($t)} ${Math.floor(ht / 8)},${Math.floor(Kt / 16)}`;
    if (getState()?.gm && !x) {
      teleport($t, ht, Kt);
      Nt();
      return;
    }
    let Z = ic($t).reduce(
      (R, dt) =>
        !R || Math.hypot(dt.x - ht, dt.y - Kt) < Math.hypot(R.x - ht, R.y - Kt)
          ? dt
          : R,
      null,
    );
    if (!Z) {
      lt($t, Ct, ht, Kt);
      return;
    }
    let nt = ++C;
    v = true;
    try {
      await teleBook(Z.at);
      Nt();
      let R = Date.now(),
        dt = () => {
          if (C !== nt) return;
          let U = getState()?.player;
          if (
            Date.now() - R >= 150 &&
            U?.map === $t &&
            Math.hypot(U.x - Z.x, U.y - Z.y) < 48
          ) {
            if (
              Math.hypot(U.x - ht, U.y - Kt) > 12 &&
              !navigate?.($t, Ct, ht, Kt)
            ) {
              toast(`Không tìm được đường đến ${Ct}`);
            }
          } else {
            if (Date.now() - R < 8e3) {
              setTimeout(dt, 100);
            } else {
              toast(
                `Đã Thần Hành tới ${Z.name}, nhưng chưa thể dẫn đường tiếp.`,
              );
            }
          }
        };
      dt();
    } catch (error) {
      if (x && X[error?.message] !== void 0 && X[error?.message]) {
        toast(X[error.message]);
      }
      lt($t, Ct, ht, Kt);
    } finally {
      v = false;
    }
  }
  ot.addEventListener("click", (ht) => {
    if (!k || ht.target.closest("[data-p]")) return;
    let Kt = ot.querySelector(".wm-city-in").getBoundingClientRect(),
      $t = (ht.clientX - Kt.left) / Kt.width,
      Ct = (ht.clientY - Kt.top) / Kt.height;
    if ($t < 0 || Ct < 0 || $t > 1 || Ct > 1) return;
    let Ot = Math.round(($t * k.w * k.scale + k.x0 - 16) / 32),
      Z = Math.round((Ct * k.h * k.scale + k.y0 - 8) / 16);
    A(Ot, Z);
  });
  function B(ht, Kt) {
    let [, , $t] = e0[ht];
    m.innerHTML = $t
      .map(
        (Z) =>
          `<button type="button" data-m="${Z}">${e(T(Z))}${$(Z) ? "" : "<small>đi bộ</small>"}</button>`,
      )
      .join("");
    m.hidden = false;
    let Ct = g.getBoundingClientRect(),
      Ot = Kt.getBoundingClientRect();
    m.style.left = `${Math.min(Ct.width - m.offsetWidth - 4, Math.max(4, Ot.left - Ct.left + Ot.width / 2 - m.offsetWidth / 2))}px`;
    m.style.top = `${Ot.top - Ct.top + Ot.height + 4 + m.offsetHeight > Ct.height ? Ot.top - Ct.top - m.offsetHeight - 4 : Ot.top - Ct.top + Ot.height + 4}px`;
  }
  let j = 1,
    F = 0,
    J = 0,
    _ = false,
    et = 5,
    O = () => ({
      w: u.offsetWidth,
      h: u.offsetHeight,
      x: u.offsetLeft,
      y: u.offsetTop,
      W: g.clientWidth,
      H: g.clientHeight,
    });
  function ct() {
    let ht = O(),
      Kt = ($t, Ct, Ot, Z) =>
        Ct * j <= Z
          ? (Z - Ct * j) / 2 - Ot
          : Math.min(-Ot, Math.max(Z - Ot - Ct * j, $t));
    F = Kt(F, ht.w, ht.x, ht.W);
    J = Kt(J, ht.h, ht.y, ht.H);
    for (let $t of [c, q])
      (($t.style.left = `${F}px`),
        ($t.style.top = `${J}px`),
        ($t.style.width = `${ht.w * j}px`),
        ($t.style.height = `${ht.h * j}px`));
    for (let $t of u.querySelectorAll(".wm-pt")) {
      let [Ct, Ot] = e0[Number($t.dataset.s)];
      $t.style.left = `${F + (Ct / eo.w) * ht.w * j}px`;
      $t.style.top = `${J + (Ot / eo.h) * ht.h * j}px`;
    }
    m.hidden = true;
    S();
  }
  function yt(ht, Kt, $t) {
    let Ct = O(),
      Ot = Math.min(et, Math.max(1, ht)),
      Z = (Kt - Ct.x - F) / j,
      nt = ($t - Ct.y - J) / j;
    j = Ot;
    F = Kt - Ct.x - Z * j;
    J = $t - Ct.y - nt * j;
    ct();
  }
  function at(ht, Kt, $t = j) {
    let Ct = O();
    j = Math.min(et, Math.max(1, $t));
    F = Ct.W / 2 - Ct.x - (ht / eo.w) * Ct.w * j;
    J = Ct.H / 2 - Ct.y - (Kt / eo.h) * Ct.h * j;
    ct();
  }
  function tt() {
    let ht = O(),
      Kt = eo.points[getState()?.player.map],
      $t = Math.max(ht.W / ht.w, ht.H / ht.h),
      [Ct, Ot] = Kt || [eo.w / 2, eo.h / 2];
    if (ht.W < 700) {
      at(Ct, Ot, Math.min(et, Math.max(1.6, $t)));
    } else {
      j = 1;
      F = J = 0;
      ct();
    }
  }
  let Y = new Map(),
    L = 0,
    K = 0,
    kt = (ht) =>
      /Mac|iPhone|iPad/.test(navigator.platform) ? ht.metaKey : ht.ctrlKey;
  g.addEventListener("pointerdown", (ht) => {
    if (!(
      ht.target.closest(".wm-zoom,.wm-pop,.wm-tools,.wm-city") ||
      (ht.pointerType === "mouse" && (ht.button !== 0 || !kt(ht)))
    )) {
      Y.set(ht.pointerId, [ht.clientX, ht.clientY]);
      L = 0;
      K = 0;
      _ = false;
    }
  });
  g.addEventListener("pointermove", (ht) => {
    if (!Y.has(ht.pointerId)) return;
    let [Kt, $t] = Y.get(ht.pointerId);
    Y.set(ht.pointerId, [ht.clientX, ht.clientY]);
    let Ct = g.getBoundingClientRect();
    if (Y.size === 2) {
      let [Ot, Z] = [...Y.values()],
        nt = Math.hypot(Ot[0] - Z[0], Ot[1] - Z[1]);
      if (K) {
        yt(
          (j * nt) / K,
          (Ot[0] + Z[0]) / 2 - Ct.left,
          (Ot[1] + Z[1]) / 2 - Ct.top,
        );
      }
      K = nt;
      _ = true;
      return;
    }
    L += Math.abs(ht.clientX - Kt) + Math.abs(ht.clientY - $t);
    if (!(L < 6)) {
      if (!_) {
        _ = true;
        g.classList.add("drag");
        try {
          g.setPointerCapture(ht.pointerId);
        } catch {}
      }
      F += ht.clientX - Kt;
      J += ht.clientY - $t;
      ct();
    }
  });
  let Bt = (ht) => {
    Y.delete(ht.pointerId);
    if (Y.size < 2) {
      K = 0;
    }
    if (!Y.size) {
      g.classList.remove("drag");
    }
  };
  g.addEventListener("pointerup", Bt);
  g.addEventListener("pointercancel", Bt);
  g.addEventListener(
    "wheel",
    (ht) => {
      if (y) return;
      ht.preventDefault();
      let Kt = g.getBoundingClientRect();
      yt(
        j * (ht.deltaY < 0 ? 1.25 : 0.8),
        ht.clientX - Kt.left,
        ht.clientY - Kt.top,
      );
    },
    {
      passive: false,
    },
  );
  p.addEventListener(
    "click",
    (ht) => {
      if (
        (_ && ht.target.closest(".wm-well")) ||
        (kt(ht) && ht.target.closest(".wm-art"))
      ) {
        ht.stopPropagation();
        ht.preventDefault();
        _ = false;
      }
    },
    true,
  );
  h(".wm-zoom").addEventListener("click", (ht) => {
    let Kt = ht.target.closest("[data-z]");
    if (!Kt) return;
    ht.stopPropagation();
    let $t = Number(Kt.dataset.z),
      clientWidth = g.clientWidth,
      clientHeight = g.clientHeight;
    if ($t)
      yt(
        j * ($t > 0 ? 1.5 : 0.6666666666666666),
        clientWidth / 2,
        clientHeight / 2,
      );
    else {
      let Z = eo.points[getState()?.player.map];
      if (Z) {
        at(Z[0], Z[1], Math.max(j, 2));
      } else {
        tt();
      }
    }
  });
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      if (!p.hidden) {
        ct();
      }
    }).observe(g);
  }
  p.addEventListener("click", (ht) => {
    if (ht.target.closest(".wm-x")) {
      Nt();
      return;
    }
    if (ht.target.closest(".wm-local")) {
      Nt();
      openLocal?.();
      return;
    }
    if (ht.target.closest(".wm-back")) {
      I();
      return;
    }
    let Kt = ht.target.closest("[data-m]");
    if (Kt) {
      m.hidden = true;
      _t(Number(Kt.dataset.m));
      return;
    }
    let $t = ht.target.closest("[data-s]");
    if ($t) {
      let Ot = e0[Number($t.dataset.s)][2];
      if (Ot.length > 1) {
        B(Number($t.dataset.s), $t);
      } else {
        m.hidden = true;
        _t(Ot[0]);
      }
      return;
    }
    m.hidden = true;
    let Ct = ht.target.closest("[data-p]");
    if (Ct) {
      jt(va[Number(Ct.dataset.p)]);
    }
  });
  f.addEventListener("pointerover", (ht) => {
    let Kt = ht.target.closest("[data-p]"),
      $t = Kt && va[Number(Kt.dataset.p)]?.map;
    p.querySelectorAll(".wm-pt.hot,.wm-cp.hot").forEach((Ot) =>
      Ot.classList.remove("hot"),
    );
    if (y) {
      if (Kt) {
        ot.querySelector(`.wm-cp[data-p="${Kt.dataset.p}"]`)?.classList.add(
          "hot",
        );
      }
      return;
    }
    let Ct = $t ? e0.findIndex((Ot) => Ot[2].includes($t)) : -1;
    if (Ct >= 0) {
      u.querySelector(`[data-s="${Ct}"]`)?.classList.add("hot");
    }
  });
  p.addEventListener("keydown", (ht) => {
    if (ht.key === "Escape") {
      Nt();
    }
  });
  w.addEventListener("input", Q);
  h("[data-labels]").addEventListener("change", (ht) => {
    p.classList.toggle("labels-off", !ht.target.checked);
    S();
  });
  function Nt() {
    p.hidden = true;
    m.hidden = true;
  }
  return {
    open({ book = false, recent = [] } = {}) {
      C++;
      x = book;
      b = recent || [];
      p.classList.toggle("book", x);
      h(".wm-hint").innerHTML = x
        ? "Thần Hành Bảo Điển: bấm vào nơi <em>sáng vàng</em> để dịch chuyển ngay (tiêu hao độ bền)"
        : "Bấm vào một nơi để tự tìm đường đến đó";
      y = 0;
      st.hidden = true;
      p.classList.remove("in-city");
      h(".wm-local").hidden = !openLocal;
      V();
      w.value = "";
      ft();
      Q();
      m.hidden = true;
      p.hidden = false;
      tt();
    },
    close: Nt,
    isOpen: () => !p.hidden,
  };
}
var Dk = Object.freeze({
  price: 1e3,
  days: 30,
});
export { Dk, createWorldMap };
