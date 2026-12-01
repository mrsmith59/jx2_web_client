import { TELEPORT_DESTINATIONS } from "/src/game/teleport-destinations.js";
import { Wr } from "/src/engine/bow-animation.js";
var Cv = `
#bigmap{position:fixed;z-index:31;inset:calc(6px + env(safe-area-inset-top,0px)) calc(6px + env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) calc(6px + env(safe-area-inset-left,0px));
  display:flex;flex-direction:column;background:linear-gradient(180deg,#424448,#2b2d31);border:2px solid #17191d;border-radius:10px;
  box-shadow:0 0 0 1px #818387 inset,0 10px 30px rgba(0,0,0,.6);color:#e9f3ec;font:14px/1.25 var(--lg-font)}
#bigmap[hidden]{display:none!important}
#bigmap .bgm-h{position:relative;flex:none;display:flex;align-items:center;justify-content:center;height:38px}
#bigmap .bgm-h b{padding:2px 34px;border-radius:14px;background:linear-gradient(180deg,#535559,#34363a);box-shadow:0 0 0 1px #9fa1a5 inset;font:600 17px/26px var(--lg-font);color:#f3f0e0}
#bigmap .bgm-h b::before,#bigmap .bgm-h b::after{content:'◇';margin:0 8px;color:#bfe0c9;font-size:11px;vertical-align:2px}
#bigmap .bgm-x{position:absolute;right:6px;top:3px;width:32px;height:32px;padding:0;border:2px solid #d7efe3;border-radius:6px;transform:rotate(45deg);background:linear-gradient(135deg,#7dd6a8,#595b5f);color:#fff;font:700 17px/1 system-ui}
#bigmap .bgm-x span{display:block;transform:rotate(-45deg)}
#bigmap .bgm-b{flex:1;min-height:0;display:flex;gap:6px;padding:0 6px 6px}
#bigmap .bgm-side{flex:none;width:min(240px,30vw);display:flex;flex-direction:column;gap:4px;min-height:0}
#bigmap .bgm-tabs{display:flex;gap:3px}
#bigmap .bgm-tabs button{flex:1;min-height:34px;border:1px solid #616367;border-radius:4px 4px 0 0;background:#24262a;color:#e9f3ec;font:600 14px var(--lg-font)}
#bigmap .bgm-tabs button.on{background:linear-gradient(180deg,#7fd0a6,#595b5f);border-color:#d7efe3}
#bigmap .bgm-q{min-height:36px;padding:0 8px;border:1px solid #616367;border-radius:3px;background:#191b1f;color:#fff;font:15px var(--lg-font)}
#bigmap .bgm-list{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;margin:0;padding:0;list-style:none;border:1px solid #616367;border-radius:3px;background:#27292d}
#bigmap .bgm-list li{padding:8px 10px;border-bottom:1px solid #303236;color:#f3f0e0;cursor:pointer;touch-action:manipulation}
#bigmap .bgm-list li small{float:right;color:#95979b;font:11px system-ui}
#bigmap .bgm-list li.on,#bigmap .bgm-list li:active{background:#414347;color:#ffe7a6}
#bigmap .bgm-list .dim{color:#95979b;cursor:default}
#bigmap .bgm-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
#bigmap .bgm-view{position:relative;flex:1;min-height:0;overflow:hidden;border:1px solid #616367;border-radius:3px;background:#111317;touch-action:none;cursor:crosshair}
#bigmap .bgm-view.pan{cursor:grabbing}
#bigmap canvas{position:absolute;inset:0;width:100%;height:100%}
#bigmap .bgm-map{position:absolute;max-width:none;max-height:none;pointer-events:none}
#bigmap .bgm-zoom{position:absolute;right:6px;top:6px;display:flex;flex-direction:column;gap:4px}
#bigmap .bgm-zoom button{width:36px;height:36px;border:1px solid #a9abaf;border-radius:4px;background:rgba(44,46,50,.85);color:#fff;font:700 18px system-ui}
#bigmap .bgm-foot{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
#bigmap .bgm-foot span{color:#bfe0c9}
#bigmap .bgm-foot input{width:72px;min-height:34px;text-align:center;border:1px solid #616367;border-radius:3px;background:#191b1f;color:#fff;font:15px system-ui}
#bigmap .bgm-foot button{min-height:34px;padding:0 14px;border:1px solid #818387;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;font:600 14px var(--lg-font)}
#bigmap .bgm-foot .sp{flex:1;border:0;background:none}
@media (max-width:760px) and (orientation:portrait){
  #bigmap .bgm-b{flex-direction:column}#bigmap .bgm-side{width:auto;max-height:34%}
}
/* "Mực đá" Bản đồ lớn (canvas artboard BigMap.dc.html): the map in a well, the search / NPC list on the right,
   the map name and your coordinates in the title bar. liquid-glass.css and design-ui.css style #bigmap at
   html.lg×5…14, hence the prefix and !important. */
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm{inset:0!important;margin:auto!important;width:min(1140px,calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)))!important;
  height:min(740px,calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))!important;background:#1F2124!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:16px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 24px 60px rgba(0,0,0,.55)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#F2F3F5!important;overflow:hidden}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h{height:48px;justify-content:flex-start;gap:10px;padding:0 10px 0 16px;background:none!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.07)!important;
  border-radius:16px 16px 0 0!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h svg{flex:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h b{min-width:0;padding:0!important;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:none!important;box-shadow:none!important;color:#F2F3F5!important;
  font:600 16px/1.3 var(--lg-font)!important;letter-spacing:0!important;text-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h b::before,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h b::after{content:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-key{flex:none;font:500 12px/1 var(--lg-font)!important;color:#8C9199!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-pos{flex:none;margin-left:auto;font:400 12px/1 var(--lg-font)!important;color:#B9BDC4!important;font-variant-numeric:tabular-nums;white-space:nowrap}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-pos:has([data-pos]:empty){visibility:hidden}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-pos [data-pos]{color:#F2F3F5!important;font-weight:600!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-x{position:static!important;flex:none;width:32px!important;height:32px!important;min-width:0!important;min-height:0!important;padding:0!important;transform:none!important;
  border:0!important;border-radius:8px!important;background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important;font:600 15px/32px var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-x:hover{background:#34373C!important;filter:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-x span{transform:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-b{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:12px;padding:14px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-main{order:1;min-height:0}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-side{order:2;width:auto;min-height:0;gap:10px;padding:12px;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-view{border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;background:#18191C!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-search{flex:none;display:flex;align-items:center;gap:8px;height:36px;padding:0 10px;border-radius:8px;background:#1F2124;border:1px solid rgba(255,255,255,.10);color:#8C9199}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-search:focus-within{border-color:rgba(230,194,122,.6)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-search svg{flex:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-q{flex:1;min-width:0;min-height:0;height:34px;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
  color:#F2F3F5!important;font:400 13px var(--lg-font)!important;outline:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-tabs{flex:none;gap:2px;padding:3px;border:0!important;border-radius:9px!important;background:#16171A!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-tabs button{flex:1;height:28px;min-height:0;padding:0 12px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 12.5px/28px var(--lg-font)!important;filter:none!important;transform:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-tabs button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list{display:flex;flex-direction:column;gap:1px;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li{flex:none;display:flex;align-items:center;gap:10px;min-height:36px;padding:0 8px 0 10px;box-sizing:border-box;border:0;border-radius:8px;color:#E8EAED!important;
  font:500 13px/1.3 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li:not(.dim):hover{background:rgba(255,255,255,.04)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li i{flex:none;width:8px;height:8px;border-radius:50%;background:#B98CFF;pointer-events:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li small{float:none;margin-left:auto;padding-left:8px;color:#8C9199!important;font:400 11.5px var(--lg-font)!important;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li:is(.on,:active){background:#2A2C30;color:#F2F3F5!important;font-weight:600!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li.on small{color:#E6C27A!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li.dim{min-height:0;padding:6px 10px;color:#8C9199!important;font-weight:400!important;background:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-zoom{top:auto;right:12px;bottom:12px;gap:6px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-zoom button{display:flex;align-items:center;justify-content:center;width:32px;height:32px;min-height:0;padding:0!important;border:0!important;border-radius:8px!important;
  background:rgba(22,23,26,.88)!important;box-shadow:none!important;color:#F2F3F5!important;font:600 17px/1 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-legend{position:absolute;left:12px;bottom:12px;display:flex;flex-wrap:wrap;gap:6px 14px;max-width:calc(100% - 80px);padding:8px 12px;box-sizing:border-box;
  border-radius:10px;background:rgba(22,23,26,.88);color:#D5D8DD!important;font:400 12px/1.3 var(--lg-font)!important;pointer-events:none}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-legend span{display:flex;align-items:center;gap:6px;color:#D5D8DD!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-legend i{flex:none;width:10px;height:10px;box-sizing:border-box;border-radius:50%}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot{flex:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:6px;padding-top:10px;border-top:1px solid rgba(255,255,255,.06)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot>span{grid-column:1/-1;font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase;color:#8C9199!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot input{width:auto;min-width:0;height:36px;min-height:0;padding:0 8px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#1F2124!important;
  box-shadow:none!important;color:#F2F3F5!important;font:400 13px var(--lg-font)!important;font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot button{height:36px;min-height:0;padding:0 14px!important;border-radius:8px!important;box-shadow:none!important;font:600 13px var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot button.go:not(:disabled){border:1px solid #E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important}
@media (pointer:coarse){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-key{display:none}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm :is(.bgm-x,.bgm-zoom button){width:40px!important;height:40px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-tabs button{height:36px;line-height:36px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-list li{min-height:44px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm :is(.bgm-search,.bgm-foot input,.bgm-foot button){height:40px}
}
/* phones and small windows: the whole screen inside the safe area */
@media (max-width:900px),(max-height:560px){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm{inset:calc(6px + env(safe-area-inset-top,0px)) calc(6px + env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) calc(6px + env(safe-area-inset-left,0px))!important;
    margin:0!important;width:auto!important;height:auto!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-b{grid-template-columns:minmax(0,1fr) clamp(210px,32vw,280px);gap:8px;padding:8px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-side{padding:8px;gap:8px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-legend{display:none}
}
@media (max-height:560px) and (orientation:landscape){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-h{height:44px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot>span{display:none}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-foot{padding-top:8px}
}
@media (max-width:760px) and (orientation:portrait){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-b{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1.25fr) minmax(0,1fr)}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-side{max-height:none}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #bigmap.bgm .bgm-pos>span:first-child{display:none}
}
`;
var n1 = (i, n) => `${Math.floor(i / 8)},${Math.floor(n / 16)}`;
var e1 = (function i(n, t, e) {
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
function createAreaMap({
  getState,
  getStage,
  mapIndex,
  text,
  escape: o,
  toast,
  travel,
  teleport,
  navigate,
  teleBook,
}) {
  let p = document.createElement("style");
  p.textContent = Cv;
  document.head.appendChild(p);
  let h = document.createElement("section");
  h.id = "bigmap";
  h.className = "bgm";
  h.hidden = true;
  h.innerHTML = `<div class="bgm-h"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E6C27A" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>
      <b></b><span class="bgm-key">Tab</span><span class="bgm-pos"><span>Bạn đang ở </span><span data-pos></span></span><button type="button" class="bgm-x" aria-label="Đóng"><span>✕</span></button></div>
    <div class="bgm-b"><div class="bgm-main"><div class="bgm-view"><canvas></canvas>
        <div class="bgm-legend" aria-hidden="true"><span><i style="background:#FFE14D"></i>Bạn</span><span><i style="background:#B98CFF"></i>NPC</span><span><i style="border:2px solid #E6C27A"></i>Điểm đến</span></div>
        <div class="bgm-zoom"><button type="button" data-z="1" aria-label="Phóng to">+</button><button type="button" data-z="-1" aria-label="Thu nhỏ">−</button><button type="button" data-z="0" aria-label="Về vị trí của bạn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button></div></div></div>
      <div class="bgm-side"><label class="bgm-search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input class="bgm-q" type="search" placeholder="Tìm theo tên" aria-label="Tìm theo tên"></label>
        <div class="bgm-tabs"><button type="button" data-t="npc" class="on">NPC</button><button type="button" data-t="map">Bản đồ</button></div><ul class="bgm-list"></ul>
        <div class="bgm-foot"><span>Đi đến tọa độ</span><input data-x type="number" inputmode="numeric" placeholder="X" aria-label="X"><input data-y type="number" inputmode="numeric" placeholder="Y" aria-label="Y">
          <button type="button" class="go" data-go>Đi</button></div></div></div>`;
  for (let F of [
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
    h.addEventListener(F, (J) => J.stopPropagation());
  document.body.appendChild(h);
  let g = (F) => h.querySelector(F),
    u = g("canvas"),
    c = g(".bgm-view"),
    m = g(".bgm-list"),
    f = g(".bgm-q"),
    w = "npc",
    x = [],
    b = null,
    v = null,
    y = null,
    k = 1,
    C = 0,
    T = 0,
    $ = null,
    M = 0,
    E = null,
    S = "",
    P = (F, J) => [
      (F * 32 + 16 - y.x0) / y.scale,
      (J * 16 + 8 - y.y0) / y.scale,
    ],
    q = (F, J) => [
      Math.round((F * y.scale + y.x0 - 16) / 32),
      Math.round((J * y.scale + y.y0 - 8) / 16),
    ],
    N = () => Math.min(u.width / y.w, u.height / y.h),
    D = () => N() * k,
    V = () => {
      let F = D(),
        J = u.width / 2 / F,
        _ = u.height / 2 / F;
      C = y.w <= J * 2 ? y.w / 2 : Math.min(y.w - J, Math.max(J, C));
      T = y.h <= _ * 2 ? y.h / 2 : Math.min(y.h - _, Math.max(_, T));
    },
    ft = (F, J) => {
      let _ = D();
      return [C + (F - u.width / 2) / _, T + (J - u.height / 2) / _];
    };
  function Q() {
    M = 0;
    if (h.hidden) return;
    let F = c.getBoundingClientRect(),
      J = Math.min(2, devicePixelRatio || 1);
    if (
      u.width !== Math.round(F.width * J) ||
      u.height !== Math.round(F.height * J)
    ) {
      u.width = Math.round(F.width * J);
      u.height = Math.round(F.height * J);
    }
    let _ = u.getContext("2d");
    _.clearRect(0, 0, u.width, u.height);
    if (E && E !== v) {
      E.remove();
      E = null;
      S = "";
    }
    if (!y || !v?.naturalWidth) return;
    V();
    let et = D(),
      O = u.width / 2 - C * et,
      ct = u.height / 2 - T * et,
      [yt, at, tt, Y] = v.rect || [0, 0, y.w, y.h];
    if (E !== v) {
      v.className = "bgm-map";
      v.alt = "";
      v.draggable = false;
      c.insertBefore(v, u);
      E = v;
      S = "";
    }
    let L = `${O + yt * et},${ct + at * et},${tt * et},${Y * et},${J}`;
    if (L !== S) {
      S = L;
      v.style.left = `${(O + yt * et) / J}px`;
      v.style.top = `${(ct + at * et) / J}px`;
      v.style.width = `${(tt * et) / J}px`;
      v.style.height = `${(Y * et) / J}px`;
    }
    let K = (Nt, ht) => {
        let [Kt, $t] = P(Nt, ht);
        return [O + Kt * et, ct + $t * et];
      },
      kt = Math.round(11 * J);
    _.font = `600 ${kt}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
    _.textAlign = "center";
    _.lineWidth = 3 * J;
    _.strokeStyle = "rgba(0,0,0,.85)";
    for (let Nt of x) {
      let [ht, Kt] = K(Nt.x, Nt.y);
      if (!(ht < -40 || Kt < -20 || ht > u.width + 40 || Kt > u.height + 20)) {
        _.fillStyle = "#B98CFF";
        _.beginPath();
        _.arc(ht, Kt, 3 * J, 0, 7);
        _.fill();
        if (et * y.scale > 0.9 / J || k >= 2) {
          _.strokeText(Nt.name, ht, Kt - 5 * J);
          _.fillStyle = "#F2F3F5";
          _.fillText(Nt.name, ht, Kt - 5 * J);
        }
      }
    }
    if ($) {
      let [Nt, ht] = K(...$);
      _.strokeStyle = "#E6C27A";
      _.lineWidth = 2.5 * J;
      _.beginPath();
      _.arc(Nt, ht, 7 * J, 0, 7);
      _.stroke();
    }
    let Bt = getState()?.player;
    if (Bt) {
      let [Nt, ht] = K(Bt.fx ?? Bt.x, Bt.fy ?? Bt.y);
      _.fillStyle = "#FFE14D";
      _.strokeStyle = "rgba(0,0,0,.6)";
      _.lineWidth = 3 * J;
      _.beginPath();
      _.arc(Nt, ht, 6 * J, 0, 7);
      _.fill();
      _.stroke();
    }
  }
  let X = () => {
    M ||= requestAnimationFrame(Q);
  };
  function lt() {
    let F = jt(f.value.trim());
    if (w === "npc") {
      let J = x.filter((_) => !F || jt(_.name).includes(F));
      m.innerHTML =
        J.map(
          (_) =>
            `<li data-n="${_.idx}"><i></i>${o(_.name)}<small>${n1(_.x, _.y)}</small></li>`,
        ).join("") || '<li class="dim">Không có NPC phù hợp</li>';
    } else {
      let J = e1
          .map((et, O) => [O, et])
          .filter(
            ([, et]) =>
              !F || jt(et.name).includes(F) || jt(et.group).includes(F),
          ),
        _ = "";
      m.innerHTML =
        J.map(
          ([et, O]) =>
            (O.group !== _ ? `<li class="dim">${o((_ = O.group))}</li>` : "") +
            `<li data-p="${et}" class="${b === O.map ? "on" : ""}">${o(O.name)}</li>`,
        ).join("") || '<li class="dim">Không có nơi phù hợp</li>';
    }
  }
  let jt = (F) =>
    F.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
  async function _t() {
    let F = getState();
    if (!F) return;
    let J = F.player.map;
    g(".bgm-h b").textContent = text(F.mapName || "");
    if (J !== b) {
      b = J;
      x = [];
      let _ = mapIndex()?.[J]?.hd;
      y = _ || mapIndex()?.[J]?.mini || getStage()?.maps?.[J]?.mini || null;
      let et = mapIndex()?.[J]?.mm;
      v = new Image();
      v.onload = () => {
        st();
        X();
      };
      if (et && y)
        ((v.rect = [
          (et.x0 - y.x0) / y.scale,
          (et.y0 - y.y0) / y.scale,
          (et.w * et.scale) / y.scale,
          (et.h * et.scale) / y.scale,
        ]),
          (v.src = `/assets/maps/${J}_mm.jpg`));
      else {
        let ct = _ && mapIndex()?.[J]?.mini;
        if (ct) {
          v.rect = [
            (ct.x0 - y.x0) / y.scale,
            (ct.y0 - y.y0) / y.scale,
            (ct.w * ct.scale) / y.scale,
            (ct.h * ct.scale) / y.scale,
          ];
        }
        v.src = `/assets/maps/${J}_mini.webp`;
      }
      let O = Wr(J, _, {
        big: true,
      });
      for (let ct of O) {
        let image = new Image(),
          at = J;
        image.onload = () => {
          if (b === at && !(v?.hdScale <= ct.scale)) {
            image.hdScale = ct.scale;
            v = image;
            X();
          }
        };
        image.src = ct.src;
      }
      if (!_ && y?.hi) {
        let image = new Image(),
          yt = J;
        image.onload = () => {
          if (b === yt) {
            v = image;
            X();
          }
        };
        image.src = `/assets/maps/${J}_hi.webp`;
      }
      try {
        let response = await fetch("/api/map/npcs");
        if (response.ok) {
          let yt = await response.json();
          if (yt.map === b) {
            x = yt.npcs.sort((at, tt) => at.name.localeCompare(tt.name, "vi"));
          }
        }
      } catch {}
    }
    lt();
    X();
  }
  function st() {
    let F = getState()?.player;
    if (!(!F || !y)) {
      [C, T] = P(F.fx ?? F.x, F.fy ?? F.y);
    }
  }
  function ot(F, J, _) {
    $ = [F, J];
    g("[data-x]").value = Math.floor(F / 8);
    g("[data-y]").value = Math.floor(J / 16);
    X();
    travel(F, J, _);
  }
  h.addEventListener("click", (F) => {
    let J = F.target.closest(
      "[data-t],[data-n],[data-p],[data-z],[data-go],.bgm-x",
    );
    if (J) {
      if (J.classList.contains("bgm-x")) {
        h.hidden = true;
        return;
      }
      if (J.dataset.t) {
        w = J.dataset.t;
        h.querySelectorAll("[data-t]").forEach((_) =>
          _.classList.toggle("on", _ === J),
        );
        f.value = "";
        lt();
        return;
      }
      if (J.dataset.n) {
        let _ = x.find((et) => et.idx === Number(J.dataset.n));
        if (_) {
          ot(_.x, _.y, _.idx);
          h.hidden = true;
        }
        return;
      }
      if (J.dataset.p) {
        let _ = e1[Number(J.dataset.p)];
        if (!_) return;
        if (getState()?.gm) {
          teleport(_.map, _.x, _.y);
          h.hidden = true;
          return;
        }
        let et = () => {
          if (_.map === getState()?.player.map) {
            ot(_.x, _.y);
            h.hidden = true;
          } else {
            if (navigate?.(_.map, _.name, _.x, _.y)) {
              h.hidden = true;
            }
          }
        };
        Promise.resolve(teleBook?.(_.at)).then((O) => {
          if (O) {
            h.hidden = true;
          } else {
            et();
          }
        });
        return;
      }
      if (J.dataset.z !== void 0) {
        let _ = Number(J.dataset.z);
        if (_) {
          k = Math.min(8, Math.max(1, k * (_ > 0 ? 1.5 : 0.6666666666666666)));
        } else {
          k = Math.max(k, 2.5);
          st();
        }
        X();
        return;
      }
      if (J.dataset.go !== void 0) {
        let _ = Math.round(Number(g("[data-x]").value)),
          et = Math.round(Number(g("[data-y]").value));
        if (!(_ > 0 && et > 0)) {
          toast("Nhập tọa độ X, Y");
          return;
        }
        ot(_ * 8 + 4, et * 16 + 8);
      }
    }
  });
  f.addEventListener("input", lt);
  let xt = new Map(),
    I = 0,
    A = 0,
    B = (F) =>
      /Mac|iPhone|iPad/.test(navigator.platform) ? F.metaKey : F.ctrlKey;
  c.addEventListener("pointerdown", (F) => {
    if (
      (F.target !== c && F.target !== u) ||
      (F.pointerType === "mouse" && F.button !== 0)
    )
      return;
    let J = F.pointerType === "mouse",
      _ = !J || B(F);
    c.setPointerCapture(F.pointerId);
    xt.set(F.pointerId, {
      x: F.clientX,
      y: F.clientY,
      pan: _,
      walk: !J || !_,
    });
    I = 0;
    A = 0;
    c.classList.toggle("pan", _);
  });
  c.addEventListener("pointermove", (F) => {
    if (!xt.has(F.pointerId) || !y) return;
    let J = xt.get(F.pointerId),
      _ = u.width / c.clientWidth,
      et = J.x,
      O = J.y;
    J.x = F.clientX;
    J.y = F.clientY;
    if (xt.size === 2) {
      let [at, tt] = [...xt.values()],
        Y = Math.hypot(at.x - tt.x, at.y - tt.y);
      if (A) {
        k = Math.min(8, Math.max(1, (k * Y) / A));
      }
      A = Y;
      I = 99;
      X();
      return;
    }
    let ct = F.clientX - et,
      yt = F.clientY - O;
    I += Math.abs(ct) + Math.abs(yt);
    if (J.pan) {
      C -= (ct * _) / D();
      T -= (yt * _) / D();
      X();
    }
  });
  let j = (F) => {
    let J = xt.get(F.pointerId),
      _ = xt.size === 1 && I < 8 && F.type === "pointerup" && J?.walk;
    xt.delete(F.pointerId);
    if (xt.size < 2) {
      A = 0;
    }
    if (!xt.size) {
      c.classList.remove("pan");
    }
    if (!_ || !y) return;
    let et = c.getBoundingClientRect(),
      O = u.width / et.width,
      [ct, yt] = ft((F.clientX - et.left) * O, (F.clientY - et.top) * O);
    if (!(ct < 0 || yt < 0 || ct > y.w || yt > y.h)) {
      ot(...q(ct, yt));
    }
  };
  c.addEventListener("pointerup", j);
  c.addEventListener("pointercancel", j);
  c.addEventListener(
    "wheel",
    (F) => {
      F.preventDefault();
      k = Math.min(
        8,
        Math.max(1, k * (F.deltaY < 0 ? 1.2 : 0.8333333333333334)),
      );
      X();
    },
    {
      passive: false,
    },
  );
  addEventListener("resize", X);
  return {
    open() {
      h.hidden = false;
      k = 2.5;
      $ = null;
      let F = getState()?.player;
      g("[data-x]").value = "";
      g("[data-y]").value = "";
      if (b === getState()?.player.map) {
        st();
      }
      _t().then(() => {
        st();
        X();
      });
    },
    close() {
      h.hidden = true;
    },
    isOpen: () => !h.hidden,
    refresh() {
      if (h.hidden) return;
      let F = getState();
      if (F) {
        if (F.player.map !== b) {
          _t();
        }
        g("[data-pos]").textContent = n1(F.player.x, F.player.y);
        if ($ && Math.hypot($[0] - F.player.x, $[1] - F.player.y) < 2) {
          $ = null;
        }
        X();
      }
    },
  };
}
var i1 = new Map();
var Mv = (i) => {
  let n = i1.get(i);
  if (!n) {
    n = new Image();
    n.src = `/assets/ui/orig/minimap/${i}-0.png`;
    i1.set(i, n);
  }
  return n;
};
function Nd(i, n, t, e, o) {
  let a = Mv(n);
  if (a.naturalWidth) {
    i.drawImage(
      a,
      t - (a.naturalWidth * o) / 2,
      e - (a.naturalHeight * o) / 2,
      a.naturalWidth * o,
      a.naturalHeight * o,
    );
  }
}
var Bd = (i, n, t, e) =>
  e - t <= n * 2 ? (t + e) / 2 : Math.min(e - n, Math.max(t + n, i));
var UI_ORIG_MINIMAP_BASE = "/assets/ui/orig/minimap/";
var xh = 5e3;
var Ld = 8;
var o1 = 10;
var Sv = 60;
export { UI_ORIG_MINIMAP_BASE, Ld, o1, Sv, xh, Bd, Nd, createAreaMap };
