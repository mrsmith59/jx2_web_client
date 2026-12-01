/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import {
  formatMoneyText,
  installMoneyStyles,
  renderMoney,
  renderMoneyInputs,
  readMoneyInputs,
  renderMoneyTag,
} from "/src/ui/item-helpers.js";
import { itemHotbarKey, resolveHotbarSlot } from "/src/game/hotbar.js";
import { characterPicture } from "/src/engine/assets-renderer.js";
var Bl = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg";
var yn = `${Bl} body #jxud`;
var hi = `${Bl}[data-layout="phone-portrait"] body #jxud`;
var Je = `${Bl}[data-layout="phone-landscape"] body #jxud`;
var Be = `${Bl}:is([data-layout="desktop"],[data-layout="tablet"]) body #jxud`;
var Op = `${Bl}[data-layout="tablet"][data-input="touch"] body #jxud`;
var a4 = 6e4;
var UI_HUD_REDRAW_UUDAI_BASE = "/assets/ui/hud-redraw/uudai/";
var ea = '"Noto Serif", Georgia, "Times New Roman", serif';
var xd =
  "linear-gradient(180deg,#FFF4C6 0%,#F7D67E 36%,#E4AC41 68%,#C38427 100%)";
var hd = `border:1px solid #FFF0B8!important;border-radius:999px!important;background:${xd}!important;color:#3A2108!important;
  box-shadow:0 0 0 1.5px #6E4512,0 3px 8px rgba(0,0,0,.55),inset 0 1px 0 #FFFBE8,inset 0 -3px 4px rgba(140,82,18,.45)!important;text-shadow:0 1px 0 rgba(255,248,220,.55)`;
var ys = {
  A: UI_HUD_REDRAW_UUDAI_BASE,
  SERIF: ea,
  GOLD: xd,
  PILL: hd,
};
var r4 = `
${yn}{left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;
  width:min(780px,calc(100vw - 24px))!important;height:min(600px,calc(100dvh - 24px))!important;max-width:none!important;max-height:none!important;
  overflow:hidden!important;isolation:isolate;color:#E9E1CB;font:13px/1.4 var(--lg-font);
  background:radial-gradient(130% 70% at 50% 0%,#2A2D31 0%,#202327 55%,#1A1D21 100%)!important;border:1px solid #C9A04F!important;border-radius:14px!important;
  box-shadow:0 0 0 1px #05060D,inset 0 0 0 1px rgba(0,0,0,.55),inset 0 0 0 3px rgba(214,170,90,.2),0 24px 60px rgba(0,0,0,.6)!important}
${yn} .ud-mtn{position:absolute;left:0;right:0;bottom:0;height:42%;z-index:0;pointer-events:none;opacity:.85;
  background:url(${UI_HUD_REDRAW_UUDAI_BASE}mtn.webp) left bottom/100% auto no-repeat;-webkit-mask-image:linear-gradient(to top,#000 50%,transparent);mask-image:linear-gradient(to top,#000 50%,transparent)}
${yn} .ud-cn{position:absolute;left:-1px;bottom:-1px;width:120px;height:85px;z-index:4;pointer-events:none;background:url(${UI_HUD_REDRAW_UUDAI_BASE}corner.webp) left bottom/contain no-repeat;filter:drop-shadow(0 1px 2px #000)}
${yn} .ud-cn.r{left:auto;right:-1px;transform:scaleX(-1)}
${yn} .jxp-body{display:flex!important;flex-direction:row;gap:12px!important;padding:4px 12px 14px 10px!important;min-height:0;flex:1 1 auto;overflow:hidden;position:relative;z-index:1}
${yn} .jxp-head{position:relative;z-index:2;display:flex;align-items:center;gap:8px;min-height:64px;padding:0 60px 0 14px!important;border:0!important;
  background:linear-gradient(to bottom,transparent 60%,#24272B 100%),url(${UI_HUD_REDRAW_UUDAI_BASE}scene.webp) right 184px center/auto 100% no-repeat,#1D2024!important}
${yn} .jxp-head>b{position:relative;display:flex!important;align-items:center;gap:6px;margin-right:auto;min-width:0}
${yn} .jxp-head>b img{position:relative;z-index:2;width:46px;height:46px;margin:-4px 0 -6px -4px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.7))}
${yn} .ud-br{position:absolute;z-index:0;left:24px;top:52%;width:210px;height:44px;transform:translateY(-50%);background:url(${UI_HUD_REDRAW_UUDAI_BASE}brush.webp) left center/100% 100% no-repeat;opacity:.92;pointer-events:none}
${yn} .ud-ttl{position:relative;z-index:1;padding:0 18px 0 4px;white-space:nowrap;font:italic 700 28px/1.15 ${ea};letter-spacing:.5px;
  color:#F7D67E;-webkit-text-fill-color:transparent!important;background:linear-gradient(180deg,#FFF6D2 0%,#F6D27A 46%,#C98E2E 100%);-webkit-background-clip:text;background-clip:text;
  filter:drop-shadow(0 1px 0 #3B1C06) drop-shadow(0 2px 3px rgba(0,0,0,.75))}
${yn} .ud-all{flex:none;height:38px;padding:0 18px;${hd};font:700 16px/1 ${ea};display:flex;align-items:center;gap:8px;cursor:pointer}
${yn} .ud-all[hidden]{display:none}
${yn} .ud-all b{min-width:0;height:auto;padding:0;border-radius:0;background:none;color:#3A2108;font:italic 700 22px/1 ${ea}}
${yn} .ud-all:disabled{opacity:.6;cursor:default}
${yn} .jxp-x{top:13px!important;right:12px!important;width:38px!important;height:38px!important;border-radius:50%!important;border:1.5px solid #D9B064!important;
  background:radial-gradient(circle at 50% 35%,#3B3E42,#1E2125 72%)!important;color:#F6EBD0!important;font:400 18px/35px var(--lg-font)!important;
  box-shadow:0 0 0 1px #000,0 2px 6px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,230,160,.22)!important}
${yn} .jxp-x:hover{border-color:#FFE3A0!important;box-shadow:0 0 0 1px #000,0 0 10px rgba(255,205,110,.55)!important}
/* liquid-glass.css puts every window's words in --lg-font (!important): the mockup's serif words take theirs back */
${yn} :is(.ud-ttl,.ud-all,.ud-all b,.ud-strip b,.ud-nm b,.ud-act button,.ud-mk b,.ud-gift p,.ud-gift button){font-family:${ea}!important}
${yn} .ud-strip .m b{font-family:var(--lg-font)!important}
/* tabs: a rail on desktop and in landscape, a row of pills that scrolls sideways upright (canvas board UuDai, Thinh 2026-11-05);
   each with its glyph, the picked one a dark bronze plate in a lit gold edge as the mockup */
${yn} .ud-tabs{flex:none;width:150px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;padding:4px 0;border:0;background:transparent;overflow-y:auto;scrollbar-width:none}
${yn} .ud-tabs button{position:relative;flex:none;display:flex;align-items:center;gap:10px;min-height:48px;padding:4px 16px 4px 12px;text-align:left;border-radius:8px!important;
  border:1px solid rgba(214,170,90,.16)!important;background:linear-gradient(180deg,rgba(50,53,57,.94),rgba(32,35,39,.94))!important;color:#E4DCC6!important;
  font:500 13.5px/1.2 var(--lg-font);cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 1px 2px rgba(0,0,0,.45)}
${yn} .ud-tabs button.on{background:radial-gradient(120% 150% at 50% 50%,#5E4024 0%,#3C2814 75%)!important;border-color:#F2CF78!important;color:#FFF3D6!important;
  box-shadow:0 0 0 1px #6B4818,0 0 10px rgba(242,190,90,.5),inset 0 0 9px rgba(255,210,120,.32)}
${yn} .ud-ti{flex:none;width:26px;height:26px;background:var(--ti) center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
${yn} .ud-tabs button.on .ud-ti{filter:brightness(1.12) sepia(.25) drop-shadow(0 0 3px rgba(255,214,130,.45))}
${yn} .ud-tabs i{position:absolute;right:5px;top:5px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF9A8E,#E3262C 58%,#A1121A);box-shadow:0 0 0 1px rgba(0,0,0,.55)}
/* the list: a panel in a thin gold edge */
${yn} .ud-list{flex:1 1 auto;min-width:0;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#6B5530 transparent;
  border:1px solid rgba(214,170,90,.38);border-radius:12px;background:linear-gradient(180deg,rgba(42,45,49,.97),rgba(31,34,38,.97));
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,235,180,.07),0 4px 14px rgba(0,0,0,.45)}
${yn} .ud-list>*{flex:none}
${yn} .ud-strip{display:flex;justify-content:space-between;align-items:baseline;gap:4px 10px;flex-wrap:wrap;min-height:34px;padding:4px 6px;box-sizing:border-box;font-size:14px;color:#E4DCC6}
${yn} .ud-strip b{color:#F6C95C;font:700 19px/1.2 ${ea};text-shadow:0 1px 2px #000}
${yn} .ud-strip .m{color:#D6CFBB} ${yn} .ud-strip .m b{color:#FF8A4C;font:600 14px/1 var(--lg-font)}
/* a milestone (canvas board UuDaiLamLai C, Thinh 2026-11-07): one line as the PC client's tables, the milestone, its rewards,
   its button; one bar for the tab at the top, which stays with the column names while the list scrolls */
${yn} .ud-top{position:sticky;top:-12px;z-index:2;margin:-12px -14px 0;padding:10px 14px 4px;border-radius:12px 12px 0 0;background:#2A2D31;display:flex;flex-direction:column;gap:6px}
${yn} .ud-bar{height:10px;margin:0 4px 4px;border-radius:6px;background:#15181C;overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.8),0 0 0 1px rgba(214,170,90,.45)}
${yn} .ud-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(180deg,#FFF2B8,#F2C452 50%,#C98E2C);box-shadow:0 0 8px rgba(255,200,90,.65)}
${yn} .ud-th,${yn} .ud-row{display:grid;grid-template-columns:164px minmax(0,1fr) auto;align-items:center;gap:6px 12px}
${yn} .ud-th{padding:6px 12px;border-radius:6px;background:linear-gradient(90deg,rgba(60,63,67,.95),rgba(44,47,51,.6));font-size:13px;color:#D6CFBB}
${yn} .ud-th>span:first-child::before{content:"◈";margin-right:8px;color:#E2B866;font-size:11px;vertical-align:1px}
${yn} .ud-th :last-child{text-align:right}
${yn} .ud-row{min-height:58px;padding:6px 12px 6px 6px;box-sizing:border-box;border-radius:8px;border:1px solid rgba(214,170,90,.13);
  background:linear-gradient(180deg,rgba(52,55,59,.96),rgba(38,41,45,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 1px 3px rgba(0,0,0,.4)}
${yn} .ud-row.ready{border-color:rgba(230,184,92,.34)}
${yn} .ud-row.claimed{opacity:.55}
${yn} .ud-nm{position:relative;min-width:0;min-height:42px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:1px;padding:4px 8px 4px 24px;border-radius:6px;
  border-left:2px solid rgba(230,184,92,.55);background:linear-gradient(90deg,rgba(86,58,30,.5),rgba(52,40,44,.18) 85%,transparent);box-shadow:inset 0 1px 0 rgba(255,225,150,.08)}
${yn} .ud-nm::before{content:"";position:absolute;left:6px;top:50%;width:12px;height:34px;transform:translateY(-50%);background:url(${UI_HUD_REDRAW_UUDAI_BASE}laurel.webp) center/contain no-repeat;opacity:.5}
${yn} .ud-row.ready .ud-nm{border-left-color:#F4CD72;box-shadow:inset 0 1px 0 rgba(255,225,150,.12),-3px 0 8px -2px rgba(244,190,90,.6)}
${yn} .ud-row.ready .ud-nm::before{opacity:.8}
${yn} .ud-nm b{font:600 15px/1.25 ${ea};color:#EBD9AE;overflow-wrap:anywhere;text-shadow:0 1px 2px #000}
${yn} .ud-row.ready .ud-nm b{color:#FBE3A6}
${yn} .ud-nm small{font-size:11px;color:#B5AE9B}
${yn} .ud-rew{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
${yn} .ud-act{text-align:right;font-size:12.5px;color:#A9A6B4;font-variant-numeric:tabular-nums;white-space:nowrap}
${yn} .ud-act button{min-width:92px;min-height:40px;padding:0 16px;${hd};font:700 16px/1 ${ea};cursor:pointer}
${yn} .ud-act button:disabled{opacity:.5;cursor:default}
${yn} .ud-act .ud-lock b{color:#F2E6C8;font-weight:600}
${yn} .ud-done{color:#D2C49C}
${yn} .ud-tile{position:relative;flex:none;box-sizing:border-box;width:44px;height:44px;border-radius:7px;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 50% 38%,#4C4F53 0%,#2F3236 68%,#23262A 100%);border:1px solid rgba(214,170,90,.6);box-shadow:inset 0 0 0 1px rgba(0,0,0,.45),0 1px 3px rgba(0,0,0,.5)}
${yn} .ud-tile img{width:36px;height:36px;object-fit:contain;pointer-events:none}
${yn} .ud-tile b{position:absolute;right:3px;bottom:1px;font:700 13px/1 var(--lg-font);color:#fff;text-shadow:0 1px 1px #000,0 0 2px #000,0 0 3px #000;pointer-events:none}
${yn} .ud-tile.pick{cursor:pointer}${yn} .ud-tile.pick.on{box-shadow:0 0 0 2px #F2C14E,0 0 10px rgba(242,193,78,.6)}${yn} .ud-pick-hint{flex:1 1 100%;color:#F2C14E;font-size:12px}
${yn} .ud-tile .ud-rate{position:absolute;left:-1px;top:-7px;padding:0 4px;border-radius:5px;background:#7A5BC7;color:#fff;font:600 10.5px/14px var(--lg-font);font-style:normal;white-space:nowrap;pointer-events:none}
${yn} .ud-tile small{position:absolute;left:-1px;top:-7px;padding:0 4px;border-radius:5px;background:#3B6EA8;color:#fff;font:600 10.5px/14px var(--lg-font);white-space:nowrap;pointer-events:none}
${yn} .ud-tile.t{width:auto;min-width:44px;padding:0 10px;flex-direction:column;align-items:flex-start;justify-content:center;border-color:rgba(230,190,110,.6);
  background:linear-gradient(180deg,rgba(96,66,32,.5),rgba(52,38,26,.5));color:#F7E3B0;font:600 13px/1.2 var(--lg-font);white-space:nowrap}
${yn} .ud-tile.t span{font-size:11px;font-weight:500;color:#C8BFA8}
${yn} .ud-tile.t b{position:static;text-shadow:none;color:#FFF1CF;font-size:13px}
${yn} .ud-napc{padding:12px 14px 30px;border-radius:10px;border:1px solid rgba(214,170,90,.25);background:rgba(23,26,30,.6)}
${yn} .ud-napc .ud-nt{display:flex;justify-content:space-between;gap:4px 12px;flex-wrap:wrap;font-size:13px;color:#E4DCC6}
${yn} .ud-napc b{color:#F6C95C}
${yn} .ud-napc .m{color:#B5AE9B}
${yn} .ud-trk{position:relative;margin:14px 10px 0}
${yn} .ud-trk .ln{height:6px;border-radius:3px;background:#15181C;overflow:hidden;box-shadow:0 0 0 1px rgba(214,170,90,.4)} ${yn} .ud-trk .ln i{display:block;height:100%;background:linear-gradient(180deg,#FFF2B8,#E4AC41)}
${yn} .ud-nd{position:absolute;top:-5px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none}
${yn} .ud-nd i{width:16px;height:16px;border-radius:50%;background:#393C40;box-shadow:0 0 0 2px #1D2024,0 0 0 3px rgba(214,170,90,.45)}
${yn} .ud-nd small{margin-top:3px;font-size:11px;color:#B5AE9B} ${yn} .ud-nd.on i{background:${xd}} ${yn} .ud-nd.on small{color:#FBE3A6;font-weight:600}
/* Quà Online (canvas board QuaOnline, Thinh 2026-11-05): the minute marks as chips on a bar, the tiers as milestone rows */
${yn} .ud-otrk{position:relative;height:62px;margin:2px 36px 4px}
${yn} .ud-otrk .ln{position:absolute;left:0;right:0;top:22px;height:6px;border-radius:3px;background:#15181C;overflow:hidden;box-shadow:0 0 0 1px rgba(214,170,90,.4)}
${yn} .ud-otrk .ln i{display:block;height:100%;background:linear-gradient(180deg,#FFF2B8,#E4AC41)}
${yn} .ud-mk{position:absolute;top:0;transform:translateX(-50%);box-sizing:border-box;width:72px;height:50px;padding:0;border-radius:10px!important;background:linear-gradient(180deg,#35383C,#26292D)!important;
  border:1px solid rgba(214,170,90,.3)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;color:#B5AE9B!important;font:500 11px/1.05 var(--lg-font);cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.5)}
${yn} .ud-mk b{font:700 17px/1.05 ${ea};color:#EBD9AE;font-variant-numeric:tabular-nums}
${yn} .ud-mk.got{background:radial-gradient(120% 150% at 50% 50%,#5E4024,#3C2814 75%)!important;border-color:rgba(242,207,120,.6)!important} ${yn} .ud-mk.got b{color:#FBE3A6}
${yn} .ud-mk.on{border:2px solid #F2CF78!important;box-shadow:0 0 10px rgba(242,190,90,.5)}
${yn} .ud-mk i{position:absolute;right:4px;top:4px;width:8px;height:8px;border-radius:50%;background:#E5484D}
${yn} .ud-mk em{position:absolute;right:-6px;top:-6px;width:18px;height:18px;border-radius:50%;background:${xd};color:#3A2108;font:700 11px/18px var(--lg-font);font-style:normal;text-align:center}
${yn} .ud-tier{display:inline-block;margin-right:4px;padding:0 7px;border-radius:6px;font:600 12px/20px var(--lg-font);background:color-mix(in srgb,var(--tc) 30%,#2A2D31);color:var(--tl)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tc) 70%,transparent)}
${yn} .ud-row.ready .ud-tier{background:var(--tc);color:#fff!important}
${yn} .ud-need{flex:1 1 100%;font-size:11.5px;line-height:1.45;color:#B5AE9B} ${yn} .ud-need b{color:#FBE3A6} ${yn} .ud-need .ok b{color:#8FDCAE}
${yn} .ud-tip{position:absolute;z-index:3;max-width:240px;padding:8px 10px;border-radius:8px;background:#2A2D31;border:1px solid rgba(214,170,90,.55);box-shadow:0 8px 20px rgba(0,0,0,.55);font-size:13px;color:#F2E6C8;pointer-events:none}
${yn} .ud-tip[hidden]{display:none}
${yn} .ud-empty{margin:auto;color:#B5AE9B}
${yn} .ud-gift{margin:auto;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:24px 8px;max-width:440px;width:100%}
${yn} .ud-gift p{margin:0;font:600 16px/1.4 ${ea};color:#EBD9AE}
${yn} .ud-gift input{width:100%;min-height:44px;padding:0 12px;box-sizing:border-box;border-radius:8px;border:1px solid rgba(214,170,90,.5);background:#191C20;color:#F2E6C8;font-size:15px;text-transform:uppercase}
${yn} .ud-gift button{min-height:44px;padding:0 28px;${hd};font:700 16px/1 ${ea};cursor:pointer}
${yn} .ud-gift small{color:#B5AE9B!important}
/* desktop and tablet (Thinh 2026-11-06: the content "too big", not the window): rows a size under the mockup's, 40 px cells */
${Be} .ud-all{height:34px;padding:0 16px;font-size:15px} ${Be} .ud-all b{font-size:20px}
${Be} .ud-tabs{width:160px;gap:5px} ${Be} .ud-tabs button{min-height:42px;padding:3px 10px 3px 10px;gap:8px;font-size:13px}
${Be} .ud-ti{width:24px;height:24px}
${Be} .ud-list{padding:10px 12px;gap:5px}
${Be} .ud-top{top:-10px;margin:-10px -12px 0;padding:8px 12px 4px;gap:5px}
${Be} .ud-strip{min-height:30px;padding:2px 4px;font-size:13px} ${Be} .ud-strip b{font-size:17px}
${Be} .ud-th{font-size:12px;padding:4px 10px} ${Be} .ud-th,${Be} .ud-row{grid-template-columns:172px minmax(0,1fr) auto;gap:4px 10px}
${Be} .ud-row{min-height:52px;padding:4px 10px 4px 5px}
${Be} .ud-nm{min-height:40px} ${Be} .ud-nm b{font-size:14px} ${Be} .ud-nm small{font-size:10.5px}
${Be} .ud-rew{gap:5px}
${Be} .ud-act{font-size:12px} ${Be} .ud-act button{min-width:80px;min-height:34px;font-size:15px}
${Be} .ud-tile{width:40px;height:40px;border-radius:6px} ${Be} .ud-tile img{width:33px;height:33px} ${Be} .ud-tile b{right:2px;bottom:0;font-size:12px}
${Be} .ud-tile .ud-rate,${Be} .ud-tile small{top:-6px;padding:0 3px;font-size:9px;line-height:12px}
${Be} .ud-tile.t{width:auto;min-width:40px;height:40px;padding:0 8px;font-size:11.5px;line-height:1.15} ${Be} .ud-tile.t span{font-size:10px} ${Be} .ud-tile.t b{font-size:11.5px}
${Be} .ud-pick-hint,${Be} .ud-need{font-size:11px}
${Be} .ud-tier{font-size:11.5px;line-height:18px}
${Be} .ud-napc{padding:8px 12px 24px;border-radius:9px} ${Be} .ud-napc .ud-nt{font-size:11.5px}
${Be} .ud-otrk{height:46px;margin:0 30px 2px} ${Be} .ud-otrk .ln{top:16px;height:4px}
${Be} .ud-mk{width:56px;height:36px;border-radius:9px!important;font-size:9.5px} ${Be} .ud-mk b{font-size:14px}
${Be} .ud-tip{font-size:11.5px;padding:6px 9px}
${Be} .ud-gift{gap:10px;padding:18px 8px;max-width:400px} ${Be} .ud-gift p{font-size:14px}
${Be} .ud-gift input,${Be} .ud-gift button{min-height:36px;font-size:14px}
/* a touch tablet keeps fingers' room on what is pressed */
${Op} .ud-act button,${Op} .ud-tabs button,${Op} .ud-all{min-height:38px}
/* phone upright: a sheet across the foot, tabs as pills; a milestone's name and button on its first line, the rewards across under them */
${hi}{left:0!important;right:0!important;top:auto!important;bottom:0!important;transform:none!important;width:100vw!important;
  height:min(724px,calc(100dvh - var(--sa-t,0px) - 96px))!important;border-radius:20px 20px 0 0!important;padding-bottom:var(--sa-b,0px)}
${hi} .jxp-body{flex-direction:column;gap:8px!important;padding:0 10px 10px!important}
${hi} .jxp-head{min-height:60px;padding-left:10px!important}
${hi} .jxp-head>b img{width:40px;height:40px}
${hi} .ud-ttl{font-size:24px;padding-right:10px} ${hi} .ud-br{width:160px;height:36px}
${hi} .jxp-head{background-position:0 0,right 150px center,0 0!important}
${hi} .ud-all{height:40px;padding:0 14px;font-size:15px} ${hi} .ud-all b{font-size:20px}
${hi} .ud-cn{width:72px;height:52px}
${hi} .ud-tabs{width:auto;flex-direction:row;gap:6px;margin:0;padding:2px 0 4px;overflow-x:auto;overflow-y:hidden}
${hi} .ud-tabs button{min-height:44px;padding:0 14px 0 10px;gap:7px;white-space:nowrap}
${hi} .ud-ti{width:20px;height:20px}
${hi} .ud-list{padding:10px}
${hi} .ud-top{top:-10px;margin:-10px -10px 0;padding:8px 10px 4px}
${hi} .ud-row{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n a" "r r";gap:6px 8px;padding:6px 8px 8px 6px}
${hi} .ud-nm{grid-area:n} ${hi} .ud-rew{grid-area:r;padding-left:4px} ${hi} .ud-act{grid-area:a}
${hi} .ud-th{display:none}
${hi} .ud-nm b{font-size:14px} ${hi} .ud-strip b{font-size:16px}
${hi} .ud-act button{min-width:76px;min-height:44px;padding:0 12px}
${hi} .ud-tile{width:42px;height:42px} ${hi} .ud-tile img{width:34px;height:34px} ${hi} .ud-tile.t{width:auto;height:42px;padding:0 8px;font-size:12px}
/* phone landscape: one line a milestone, so four show at once */
${Je}{width:min(760px,calc(100vw - 84px))!important;height:calc(100dvh - 24px)!important}
${Je} .jxp-head{min-height:50px}
${Je} .jxp-head>b img{width:38px;height:38px} ${Je} .ud-ttl{font-size:22px} ${Je} .ud-br{left:20px;width:150px;height:32px}
${Je} .jxp-x{top:6px!important}
${Je} .ud-all{height:40px}
${Je} .jxp-body{gap:8px!important;padding:2px 8px 8px 6px!important}
${Je} .ud-cn{width:64px;height:46px}
${Je} .ud-tabs{width:128px;gap:4px;padding:0}
${Je} .ud-tabs button{min-height:44px;font-size:12px;padding:2px 14px 2px 8px;gap:7px}
${Je} .ud-ti{width:20px;height:20px}
${Je} .ud-list{padding:8px 10px;gap:6px}
${Je} .ud-top{top:-8px;margin:-8px -10px 0;padding:6px 10px 4px}
${Je} .ud-th,${Je} .ud-row{grid-template-columns:166px minmax(0,1fr) auto;gap:6px 10px}
${Je} .ud-row{padding:4px 10px 4px 5px}
${Je} .ud-nm b{font-size:13.5px}
${Je} .ud-act button{min-height:44px}
${Je} .ud-tile{width:40px;height:40px} ${Je} .ud-tile img{width:33px;height:33px} ${Je} .ud-tile.t{width:auto;height:40px}
${Je} .ud-strip{min-height:30px;font-size:12.5px} ${Je} .ud-strip b{font-size:16px}
${Je} .ud-pills{display:none}
${Je} .ud-otrk{height:48px;margin:0 34px 2px} ${Je} .ud-otrk .ln{top:19px} ${Je} .ud-mk{width:64px;height:44px} ${Je} .ud-napc{padding:8px 12px 26px}
#ibdock .ib-uudai img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 1px 2px #000)}
#ibdock .ib-uudai.ud-on,#sysmore [data-action="uudai"].ud-on,#mobile-menu-toggle.ud-on,#mobile-menu-panel [data-action="uudai"].ud-on{position:relative}
#ibdock .ib-uudai.ud-on::after,#sysmore [data-action="uudai"].ud-on::after,#mobile-menu-toggle.ud-on::after,#mobile-menu-panel [data-action="uudai"].ud-on::after{
  content:"";position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#E5484D;box-shadow:0 0 0 1.5px #17181B;pointer-events:none}
`;
var s4 = new Set([
  "cap",
  "sumon",
  "danhvong",
  "online",
  "tieu-ngay",
  "tieu-thang",
  "nap",
  "duatop",
  "giftcode",
]);
var l4 = {
  day: "Mỗi ngày",
  month: "Mỗi tháng",
};
var Al = (i) =>
  `$${Number(i || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
var Ai = (i) => Number(i || 0).toLocaleString("vi-VN");
var d4 = (i) => new Date(i * 1e3).toLocaleDateString("vi-VN");
function rm({ frame, escape: n, icon, api, toast }) {
  if (!document.getElementById("jxud-style")) {
    let O = document.createElement("style");
    O.id = "jxud-style";
    O.textContent = r4;
    document.head.appendChild(O);
  }
  let a = frame("jxud", "Ưu đãi"),
    r = a.querySelector(".jxp-body"),
    l = null,
    d = "",
    s = "",
    p = false,
    h = true,
    g = a.querySelector(".jxp-head");
  g.querySelector("b").innerHTML =
    '<img src="/assets/ui/hud-redraw/btn/uudai.webp" alt="" draggable="false"><i class="ud-br"></i><span class="ud-ttl">Ưu đãi</span>';
  a.insertAdjacentHTML(
    "beforeend",
    '<i class="ud-mtn"></i><i class="ud-cn"></i><i class="ud-cn r"></i>',
  );
  g.querySelector(".jxp-x").insertAdjacentHTML(
    "beforebegin",
    '<button type="button" class="ud-all" hidden>Nhận hết <b>0</b></button>',
  );
  let u = g.querySelector(".ud-all"),
    c = () => {
      a.hidden = true;
    };
  a.querySelector(".jxp-x").onclick = c;
  let m = 0;
  function f() {
    let O = m > 0;
    for (let ct of document.querySelectorAll(
      '[data-action="uudai"],#mobile-menu-toggle',
    ))
      ct.classList.toggle("ud-on", O);
  }
  let w = (O) =>
      `${O.title ? `Danh hiệu ${O.title}` : O.point ? `${O.point} ${Ai(O.count)}` : O.name}${!O.point && O.count > 1 ? ` × ${Ai(O.count)}` : ""}${O.days ? `, ${O.days} ngày` : ""}${O.rate != null ? ", nhận ngẫu nhiên 1 món" : ""}`,
    x = {
      "Hiệu úy": 9990,
      "Tiên Phong": 9986,
      "Tướng quân": 9984,
      "Nguyên Soái": 9982,
    },
    b = (O) => {
      let ct = /^(Mũ|Áo|Quần|Nhẫn|Vũ khí) Sư Môn (\d)/.exec(O || "");
      return ct
        ? {
            g: 0,
            d: {
              Mũ: 103,
              Áo: 100,
              Quần: 101,
              Nhẫn: 102,
              "Vũ khí": 2,
            }[ct[1]],
            p: 1400 + (ct[2] - 1) * 10 + 1,
          }
        : (ct = /^Đô Thống chiến (bào|trang|khôi)/.exec(O))
          ? {
              g: 0,
              d: {
                bào: 100,
                trang: 101,
                khôi: 103,
              }[ct[1]],
              p: 2231,
            }
          : (ct = /^Phong thưởng lệnh.*\((.+)\)/.exec(O)) && x[ct[1]]
            ? {
                g: 2,
                d: 1,
                p: x[ct[1]],
              }
            : /^Quân trang/.test(O)
              ? {
                  g: 0,
                  d: 109,
                  p: 992,
                }
              : /^Tâm pháp/.test(O)
                ? {
                    g: 0,
                    d: 107,
                    p: 2,
                  }
                : /^Mật tịch/.test(O)
                  ? {
                      g: 0,
                      d: 107,
                      p: 1,
                    }
                  : /^Yếu quyết/.test(O)
                    ? {
                        g: 2,
                        d: 6,
                        p: 1,
                      }
                    : /^Hồi phù/.test(O)
                      ? {
                          g: 1,
                          d: 5,
                          p: 10,
                        }
                      : /^Lệnh bài/.test(O)
                        ? {
                            g: 2,
                            d: 0,
                            p: 205,
                          }
                        : null;
    },
    v = (O) => "",
    y = {},
    k = (O) => O.rewards.some((ct) => ct.pick && ct.item),
    C = (O, ct) => {
      let yt = n(w(O)),
        at = O.days ? `<small>${O.days} ngày</small>` : "";
      if (O.pick && O.item && ct?.state === "ready") {
        let L = O.item.join(","),
          K = icon({
            g: O.item[0],
            d: O.item[1],
            p: O.item[2],
          }),
          kt = K
            ? `<img src="${K}" alt="${n(O.name)}" draggable="false">${O.count > 1 ? `<b>${Ai(O.count)}</b>` : ""}`
            : `<span>Chọn</span>${n(O.name)}`;
        return `<span class="ud-tile pick${K ? "" : " t"}${y[ct.key] === L ? " on" : ""}" data-ud-pick="${n(ct.key)}|${L}" data-ud-tip="${yt}" title="${yt}">${kt}</span>`;
      }
      if (O.title)
        return `<span class="ud-tile t" data-ud-tip="${yt}" title="${yt}"><span>Danh hiệu${O.days ? ` · ${O.days} ngày` : ""}</span>${n(O.title)}</span>`;
      if (O.point)
        return `<span class="ud-tile t" data-ud-tip="${yt}" title="${yt}"><span>${n(O.point)}</span><b>${Ai(O.count)}</b></span>`;
      let tt = O.item ? null : b(O.name),
        Y = O.item
          ? icon({
              g: O.item[0],
              d: O.item[1],
              p: O.item[2],
            })
          : tt
            ? icon(tt)
            : "";
      if (tt && Y) {
        let L = n(
          `${w(O)}${/theo/.test(O.name) ? "" : ", theo môn phái của nhân vật"}`,
        );
        return `<span class="ud-tile" data-ud-tip="${L}" title="${L}"><img src="${Y}" alt="${n(O.name)}" draggable="false">${O.count > 1 ? `<b>${Ai(O.count)}</b>` : ""}${at}</span>`;
      }
      return Y
        ? `<span class="ud-tile" data-ud-tip="${yt}" title="${yt}"><img src="${Y}" alt="${n(O.name)}" draggable="false">${O.count > 1 ? `<b>${Ai(O.count)}</b>` : ""}${at}${v(O)}</span>`
        : `<span class="ud-tile t" data-ud-tip="${yt}" title="${yt}"><span>${O.rate != null ? "Ngẫu nhiên" : "Vật phẩm"}${O.count > 1 ? ` × ${Ai(O.count)}` : ""}</span>${n(O.name)}</span>`;
    },
    $ = (O) =>
      O >= 1e6
        ? `${+(O / 1e6).toFixed(1)}tr`.replace(".", ",")
        : O >= 1e3
          ? `${+(O / 1e3).toFixed(1)}k`.replace(".", ",")
          : String(O),
    E = {
      sumon: "Sư môn",
      danhvong: "Danh vọng",
      tichluy: "Tích lũy chiến trường",
      congtrang: "Công trạng",
      level: "Cấp",
    },
    S = (O) =>
      O.state === "claimed" || !O.also?.length
        ? ""
        : `<div class="ud-need">Cần thêm: ${O.also.map((ct) => `<span class="${ct.value_now >= ct.min ? "ok" : ""}">${E[ct.type] || ct.type} <b>${Ai(Math.min(ct.value_now, ct.min))}/${Ai(ct.min)}</b></span>`).join(" · ")}</div>`,
    P = (O) =>
      O.cond.type === "tieu_ngay" || O.cond.type === "tieu_thang"
        ? `Tiêu ${Ai(O.cond.min)} Xu`
        : O.name,
    q = (O, ct) => {
      let cond = O.cond,
        at = cond.type === "nap_usd" ? Al : Ai,
        state = O.state,
        Y =
          state === "claimed" && O.claimed_at
            ? `Nhận ${d4(O.claimed_at)}`
            : (O.period && l4[O.period]) || "",
        L = state === "ready" && k(O) && !y[O.key],
        K =
          state === "ready"
            ? `<button type="button" data-ud-key="${n(O.key)}" ${s || L ? "disabled" : ""}>Nhận</button>`
            : state === "claimed"
              ? '<span class="ud-done">Đã nhận ✓</span>'
              : cond.value_now >= cond.min
                ? '<span class="ud-lock">Chưa đạt</span>'
                : `<span class="ud-lock"><b>${at(cond.value_now)}</b>/${at(cond.min)}</span>`;
      return `<div class="ud-row ${state}${ct % 2 ? " alt" : ""}"><div class="ud-nm"><b>${n(P(O))}</b>${Y ? `<small>${Y}</small>` : ""}</div>
      <div class="ud-rew">${O.rewards.map((kt) => C(kt, O)).join("")}${state === "ready" && k(O) ? `<div class="ud-pick-hint">${y[O.key] ? "Đã chọn · bấm Nhận" : "Chọn 1 Yếu quyết rồi bấm Nhận"}</div>` : ""}${S(O)}</div><div class="ud-act">${K}</div></div>`;
    },
    N = (O) => O.map(q).join(""),
    D =
      '<div class="ud-th"><span>Mốc</span><span>Phần thưởng</span><span></span></div>',
    V = {
      level: "Cấp của bạn",
      sumon: "Điểm sư môn",
      danhvong: "Danh vọng",
      congtrang: "Công trạng",
      tieu_ngay: "Xu đã tiêu hôm nay",
      tieu_thang: "Xu đã tiêu tháng này",
    },
    ft = (O) => {
      let ct = O[0]?.cond;
      if (!ct || !V[ct.type])
        return O.length ? `<div class="ud-top">${D}</div>` : "";
      let yt = O.filter((L) => L.state === "claimed").length,
        at = O.find((L) => L.state === "locked"),
        tt = Math.max(1, ...O.map((L) => L.cond.min)),
        Y = Math.min(100, (ct.value_now / tt) * 100);
      return `<div class="ud-top"><div class="ud-strip"><span>${V[ct.type]} <b>${Ai(ct.value_now)}</b>${at ? ` · mốc sau <b>${n(P(at))}</b>` : ""}</span><span class="m">Đã nhận <b>${yt}/${O.length}</b> mốc</span></div>
      <div class="ud-bar"><i style="width:${Y}%"></i></div>${D}</div>`;
    },
    Q = (O) => {
      let ct = Number(l.nap?.usd || 0),
        yt = [...new Set(O.map((L) => L.cond.min))].sort((L, K) => L - K),
        at = yt.find((L) => L > ct),
        tt = 100;
      if (at !== void 0) {
        let L = yt.indexOf(at),
          K = L ? yt[L - 1] : 0;
        tt =
          ((Math.max(0, L - 1) + (L ? (ct - K) / (at - K) : 0)) /
            Math.max(1, yt.length - 1)) *
          100;
      }
      let Y = yt
        .map(
          (L, K) =>
            `<span class="ud-nd ${ct >= L ? "on" : ""}" style="left:${yt.length > 1 ? (K / (yt.length - 1)) * 100 : 0}%"><i></i><small>${Al(L)}</small></span>`,
        )
        .join("");
      return `<div class="ud-napc"><div class="ud-nt"><span>Tài khoản đã nạp <b>${Al(ct)}</b> · <b>${Ai(l.nap?.xu)} Xu</b></span>${at !== void 0 ? `<span class="m">Mốc kế tiếp ${Al(at)}, còn <b>${Al(at - ct)}</b></span>` : '<span class="m">Đã đạt mọi mốc</span>'}</div>
      ${yt.length ? `<div class="ud-trk"><div class="ln"><i style="width:${Math.max(0, Math.min(100, tt))}%"></i></div>${Y}</div>` : ""}</div>${O.length ? D : ""}`;
    },
    X = 0,
    lt = {
      so: ["Sơ", "#3E9B6C", "#8FDCAE"],
      cao: ["Cao", "#7A5BC7", "#C3AEF5"],
      sieu: ["Siêu", "#D9712B", "#F5B27E"],
    },
    jt = {
      cao: "Đại Bạch Câu Hoàn, Cường Lục Thần Hoàn, Cường Tam Thanh Hoàn",
      sieu: "Bạch Câu Tiên Đơn, Lục Thần Tiên Đơn, Tam Thanh Tiên Đơn",
    },
    _t = (O, ct) => {
      let [yt, at, tt] = lt[O.tier] || [O.tier || "", "#555", "#C9CCD1"],
        cond = O.cond,
        state = O.state,
        value_now = cond.value_now,
        kt = O.pill || cond.pill,
        Bt =
          state !== "locked"
            ? ""
            : kt && O.pills?.length
              ? `<div class="ud-need">Online ${Ai(Math.min(value_now, cond.min))}/${Ai(cond.min)} phút · cần ủy thác hôm nay: ${O.pills.map((ht) => `<span class="${ht.used >= ht.need ? "ok" : ""}">${n(ht.name)} <b>${Ai(Math.min(ht.used, ht.need))}/${Ai(ht.need)}</b> phút</span>`).join(" · ")}</div>`
              : kt
                ? `<div class="ud-need">Online ${Ai(cond.min)} phút và dùng mỗi loại thuốc <b>2 giờ</b><span class="ud-pills"> hôm nay: ${n(jt[kt] || "")}</span></div>`
                : "",
        Nt =
          state === "ready"
            ? `<button type="button" data-ud-key="${n(O.key)}" ${s ? "disabled" : ""}>Nhận</button>`
            : state === "claimed"
              ? '<span class="ud-done">Đã nhận ✓</span>'
              : value_now >= cond.min
                ? '<span class="ud-lock">Chưa đạt</span>'
                : `<span class="ud-lock"><b>${Ai(value_now)}</b>/${Ai(cond.min)} phút</span>`;
      return `<div class="ud-row ${state}${ct % 2 ? " alt" : ""}"><div class="ud-nm"><b><span class="ud-tier" style="--tc:${at};--tl:${tt}">${n(yt)}</span>cấp</b><small>${Ai(cond.min)} phút${state === "claimed" ? " · hôm nay" : ""}</small></div>
      <div class="ud-rew">${O.rewards.map(C).join("")}${Bt}</div><div class="ud-act">${Nt}</div></div>`;
    },
    st = (O) => {
      let ct = [...new Set(O.map((kt) => kt.cond.min))].sort(
          (kt, Bt) => kt - Bt,
        ),
        yt = O[0]?.cond.value_now || 0;
      if (!ct.includes(X)) {
        X =
          ct.find((kt) =>
            O.some((Bt) => Bt.cond.min === kt && Bt.state === "ready"),
          ) ||
          ct.find((kt) => kt > yt) ||
          ct[ct.length - 1];
      }
      let at = (kt) => (ct.length > 1 ? (kt / (ct.length - 1)) * 100 : 0),
        tt = ct.findIndex((kt) => kt > yt),
        Y =
          tt < 0
            ? 100
            : tt === 0
              ? 0
              : at(tt - 1) +
                ((yt - ct[tt - 1]) / (ct[tt] - ct[tt - 1])) *
                  (at(tt) - at(tt - 1)),
        L = (kt, Bt) => {
          let Nt = O.filter((ht) => ht.cond.min === kt);
          return `<button type="button" class="ud-mk ${yt >= kt ? "got" : ""} ${kt === X ? "on" : ""}" data-ud-min="${kt}" style="left:${at(Bt)}%" aria-label="${kt} phút"><b>${kt}</b>phút${Nt.some((ht) => ht.state === "ready") ? "<i></i>" : ""}${Nt.length && Nt.every((ht) => ht.state === "claimed") ? "<em>✓</em>" : ""}</button>`;
        },
        K = {
          so: 0,
          cao: 1,
          sieu: 2,
        };
      return `<div class="ud-strip"><span>Online hôm nay <b>${Ai(yt)}</b> phút</span><span class="m">Tính lại mỗi ngày (giờ máy chủ)</span></div>
      <div class="ud-otrk"><div class="ln"><i style="width:${Y}%"></i></div>${ct.map(L).join("")}</div>
      ${D}${O.filter((kt) => kt.cond.min === X)
        .sort((kt, Bt) => (K[kt.tier] ?? 9) - (K[Bt.tier] ?? 9))
        .map(_t)
        .join("")}`;
    },
    ot = () =>
      `<div class="ud-gift"><p>Các hạ hãy nhập mã giftcode vào đây để nhận thưởng</p><input type="text" data-ud-code maxlength="24" autocomplete="off" placeholder="Nhập code vào đây" aria-label="Giftcode"><button type="button" data-ud-gift ${s ? "disabled" : ""}>Nhận thưởng</button><small style="color:#9CA1A9">Mỗi mã dùng được một lần cho mỗi tài khoản; phần thưởng vào nhân vật đang chơi.</small></div>`,
    xt = () =>
      `<div class="ud-nap"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input type="text" data-ud-code maxlength="24" autocomplete="off" placeholder="Nhập giftcode" aria-label="Giftcode" style="flex:1 1 160px;min-width:0;min-height:38px;padding:0 10px;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:#17181B;color:#F2F3F5;text-transform:uppercase"><button type="button" data-ud-gift style="min-height:38px;padding:0 16px;border:0;border-radius:8px;background:#E6C27A;color:#17181B;font-weight:700;cursor:pointer" ${s ? "disabled" : ""}>Nhận</button></div><small style="display:block;margin-top:6px;color:#9CA1A9">Mỗi mã dùng được một lần cho mỗi tài khoản; phần thưởng vào nhân vật đang chơi.</small></div>`;
  async function I() {
    let ct = r.querySelector("[data-ud-code]")?.value.trim();
    if (!(!ct || s)) {
      s = "gift";
      B();
      try {
        let yt = await api("POST", "/api/uu-dai/giftcode", {
          code: ct,
        });
        toast?.(
          `Đã nhận quà ${yt.name || ct}${yt.level ? ` · lên cấp ${yt.level}` : ""}`,
        );
      } catch (error) {
        toast?.(error.message || "Mã không dùng được");
      } finally {
        s = "";
        B();
      }
    }
  }
  let A = () =>
    l.milestones.filter((O) => O.state === "ready").map((O) => O.key);
  function B() {
    if (l) {
      m = l.ready || 0;
    }
    f();
    let O = l ? A().length : 0;
    u.hidden = !O;
    u.disabled = !!s;
    u.querySelector("b").textContent = O;
    if (a.hidden) return;
    if (!l) {
      r.innerHTML = '<div class="ud-empty">Đang tải…</div>';
      return;
    }
    if (!l.groups.some((kt) => kt.id === d)) {
      d = l.groups[0]?.id || "";
    }
    let ct = (kt) =>
        l.milestones.some((Bt) => Bt.group === kt && Bt.state === "ready"),
      yt = l.milestones.filter((kt) => kt.group === d),
      at = r.querySelector(".ud-list"),
      tt = at?.scrollTop || 0,
      Y = r.querySelector(".ud-tabs")?.scrollLeft || 0;
    r.innerHTML = `<div class="ud-tabs" role="tablist">${l.groups.map((kt) => `<button type="button" role="tab" data-ud-tab="${n(kt.id)}" class="${kt.id === d ? "on" : ""}">${s4.has(kt.id) ? `<span class="ud-ti" style="--ti:url(${UI_HUD_REDRAW_UUDAI_BASE}t-${kt.id}.webp)"></span>` : ""}${n(kt.name)}${ct(kt.id) ? "<i></i>" : ""}</button>`).join("")}</div>
      <div class="ud-list">${d === "giftcode" ? ot() : d === "online" ? st(yt) : (d === "nap" ? Q(yt) : ft(yt)) + (N(yt) || '<div class="ud-empty">Chưa có mốc nào</div>')}</div><div class="ud-tip" hidden></div>`;
    let L = r.querySelector(".ud-list");
    L.scrollTop = tt;
    if (h) {
      h = false;
      let kt = L.querySelector(".ud-row:not(.claimed)"),
        Bt = kt?.previousElementSibling?.classList.contains("ud-row")
          ? kt.previousElementSibling
          : kt,
        Nt = L.querySelector(".ud-top"),
        ht = () =>
          Nt
            ? Nt.getBoundingClientRect().bottom
            : L.getBoundingClientRect().top;
      L.scrollTop = 0;
      if (Bt)
        for (let Kt = 0; Kt < 2; Kt++)
          L.scrollTop = Math.max(
            0,
            L.scrollTop + Bt.getBoundingClientRect().top - ht() - 3,
          );
    }
    let K = r.querySelector(".ud-tabs");
    K.scrollLeft = Y;
    if (p) {
      p = false;
      K.querySelector(".on")?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  }
  let j = () =>
    api("GET", "/api/uu-dai").then((O) => {
      l = O;
      B();
    });
  async function F(O) {
    if (s) return;
    s = O;
    B();
    let ct = y[O]?.split(",").map(Number);
    try {
      l = await api(
        "POST",
        "/api/uu-dai/nhan",
        ct
          ? {
              key: O,
              pick: ct,
            }
          : {
              key: O,
            },
      );
      toast?.("Đã nhận thưởng");
    } catch (error) {
      toast?.(error.message || "Lỗi phát thưởng");
      j().catch(() => {});
    } finally {
      s = "";
      B();
    }
  }
  async function J() {
    if (s || !l) return;
    let O = 0;
    s = "all";
    B();
    try {
      for (let ct of A().filter(
        (yt) => y[yt] || !k(l.milestones.find((at) => at.key === yt)),
      ))
        try {
          l = await api("POST", "/api/uu-dai/nhan", {
            key: ct,
          });
          O++;
          B();
        } catch (error) {
          toast?.(error.message || "Lỗi phát thưởng");
          break;
        }
    } finally {
      s = "";
      if (O) {
        toast?.(`Đã nhận ${O} mốc`);
      }
      j().catch(() => {});
      B();
    }
  }
  u.onclick = J;
  let _ = 0;
  r.addEventListener("click", (O) => {
    let ct = O.target.closest("[data-ud-tip]"),
      yt = r.querySelector(".ud-tip");
    if (!ct || !yt) return;
    let at = ct.getBoundingClientRect(),
      tt = r.getBoundingClientRect();
    yt.textContent = ct.dataset.udTip;
    yt.hidden = false;
    yt.style.left = `${Math.max(4, Math.min(tt.width - yt.offsetWidth - 4, at.left - tt.left))}px`;
    yt.style.top = `${at.top - tt.top > yt.offsetHeight + 8 ? at.top - tt.top - yt.offsetHeight - 6 : at.bottom - tt.top + 6}px`;
    clearTimeout(_);
    _ = setTimeout(() => {
      yt.hidden = true;
    }, 2200);
  });
  r.addEventListener("click", (O) => {
    if (O.target.closest("[data-ud-gift]")) {
      I();
      return;
    }
    {
      let yt = O.target.closest("[data-ud-min]");
      if (yt) {
        X = Number(yt.dataset.udMin);
        B();
        return;
      }
    }
    {
      let yt = O.target.closest("[data-ud-pick]");
      if (yt) {
        let [at, tt] = yt.dataset.udPick.split("|");
        y[at] = tt;
        B();
        return;
      }
    }
    let ct = O.target.closest("[data-ud-tab],[data-ud-key]");
    if (ct) {
      if (ct.dataset.udTab) {
        d = ct.dataset.udTab;
        p = true;
        h = true;
        B();
      } else {
        F(ct.dataset.udKey);
      }
    }
  });
  let et = () => {
    if (!(document.hidden || s)) {
      if (!a.hidden) {
        j().catch(() => {});
        return;
      }
      api("GET", "/api/uu-dai?dot=1")
        .then((O) => {
          m = O.ready || 0;
          f();
        })
        .catch(() => {});
    }
  };
  et();
  setInterval(et, a4);
  return {
    open() {
      if (!a.hidden) {
        c();
        return;
      }
      a.hidden = false;
      h = true;
      B();
      j().catch((O) => toast?.(O.message || "Không mở được Ưu đãi"));
    },
    close: c,
    isOpen: () => !a.hidden,
  };
}
var bn = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh";
var { A, SERIF, PILL } = ys;
var UI_HUD_REDRAW_NGUCAC_BASE = "/assets/ui/hud-redraw/ngucac/";
var UI_HUD_REDRAW_THOREN_BASE = "/assets/ui/hud-redraw/thoren/";
var h4 = {
  enh: "f-enh",
  adv: "f-adv",
  ding: "f-ding",
  repair: "f-repair",
};
var sm = {
  "Tỉ lệ thành công": `${UI_HUD_REDRAW_THOREN_BASE}f-odds`,
  "Tỉ lệ": `${UI_HUD_REDRAW_THOREN_BASE}f-odds`,
  Phí: `${UI_HUD_REDRAW_THOREN_BASE}f-fee`,
  "Thất bại": `${UI_HUD_REDRAW_THOREN_BASE}f-fail`,
  "Bạn có": `${A}t-tieu-ngay`,
  "Định hồn": `${UI_HUD_REDRAW_THOREN_BASE}f-ding`,
  "Độ bền sau khi sửa": `${UI_HUD_REDRAW_THOREN_BASE}f-repair`,
  "Tăng ngoại": `${UI_HUD_REDRAW_THOREN_BASE}f-enh`,
  "Tăng nội": `${UI_HUD_REDRAW_THOREN_BASE}f-enh`,
  "Tăng thêm": `${UI_HUD_REDRAW_THOREN_BASE}f-enh`,
};
var lm = (i) =>
  `<span class="fg-k">${sm[i] ? `<i style="--ti:url(${sm[i]}.webp)"></i>` : ""}${i}</span>`;
var x4 = `
#jxenh{overflow-x:hidden}#jxenh .jxp-body{display:block;padding:4px 8px 8px}
.fg{display:flex;flex-direction:column;gap:6px}
.fg-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.fg-tabs button,.fg-sub button{min-height:34px;padding:2px 4px;border:1px solid #33558f;border-radius:4px;background:linear-gradient(180deg,#183a73,#0b1f46);
  color:#cfdcf5;font:600 13px var(--lg-font);touch-action:manipulation}
.fg-tabs button.on{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05;box-shadow:0 0 8px rgba(233,196,106,.45)}
.fg-sub{display:flex;gap:4px;flex-wrap:wrap}.fg-sub button{flex:1;min-height:30px;font-size:12px}
.fg-sub button.on{border-color:#4fb6ff;color:#fff;box-shadow:inset 0 0 0 1px #4fb6ff,0 0 6px rgba(79,182,255,.45)}
.fg-desc{margin:0;color:#9db3d9;font:12px/1.35 var(--lg-font);text-align:center}
.fg-top{display:flex;gap:10px;align-items:center;padding:8px;border:1px solid #33558f;border-radius:6px;
  background:radial-gradient(circle at 18% 50%,rgba(92,194,255,.16),transparent 60%),#060f23}
.fg-slot{position:relative;flex:none;width:clamp(58px,13dvh,84px);height:clamp(58px,13dvh,84px);padding:4px;border:2px solid #456aa6;border-radius:6px;
  background:#06102a;box-shadow:inset 0 0 14px rgba(0,0,0,.7);touch-action:manipulation}
.fg-slot.has{border-color:#e9c46a;box-shadow:inset 0 0 14px rgba(0,0,0,.7),0 0 10px rgba(233,196,106,.35)}
.fg-slot img{width:100%;height:100%;object-fit:contain}
.fg-slot .lv{position:absolute;right:3px;top:1px;color:#ffd23a;font:700 14px system-ui;text-shadow:0 1px 2px #000}
.fg-slot .lk{position:absolute;left:2px;bottom:1px;padding:0 3px;border-radius:3px;background:#5a2b8f;color:#fff;font:700 10px/14px system-ui}
.fg-slot .ph{display:flex;align-items:center;justify-content:center;height:100%;color:#5a77ad;font:12px var(--lg-font);text-align:center}
.fg-id{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.fg-name{color:#f0cf7a;font:600 15px var(--lg-font);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fg-track{display:grid;grid-template-columns:repeat(15,1fr);gap:2px}
.fg-track i{height:9px;border-radius:2px;background:#1a2c52}
.fg-track i.on{background:linear-gradient(180deg,#ffe28a,#d79a2b)}.fg-track i.nx{background:#4fb6ff;animation:fgPulse 1.1s ease-in-out infinite}
.fg-track i.fl{box-shadow:inset 0 -3px 0 #b07cff}
.fg-legend{display:flex;gap:10px;color:#8ea6cf;font:11px system-ui}.fg-legend b{color:#cfdcf5;font-weight:600}
.fg-worn{display:flex;align-items:center;gap:4px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding:2px}
.fg-worn span{flex:none;color:#8ea6cf;font-size:12px}
.fg-worn button{position:relative;flex:none;width:38px;height:38px;padding:1px;border:1px solid #33558f;border-radius:4px;background:#071127}
.fg-worn button.on{outline:2px solid #ffd23a}.fg-worn img{width:100%;height:100%;object-fit:contain}
.fg-worn button i{position:absolute;right:1px;top:0;color:#ffd23a;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.fg-card{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;padding:7px 9px;border:1px solid #33558f;border-radius:6px;background:#0b1c3d}
.fg-card .w{grid-column:1/-1}
.fg-k{display:block;color:#8ea6cf;font:11px system-ui}.fg-v{color:#f3f0e0;font:600 14px var(--lg-font)}
.fg-v.good{color:#7fe09a}.fg-v.bad{color:#ff8a76}.fg-v.warn{color:#f0cf7a}.fg-v.lock{color:#c9a4ff}
.fg-odds{display:flex;align-items:center;gap:8px}.fg-bar{flex:1;height:8px;border-radius:4px;background:#1a2c52;overflow:hidden}
.fg-bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#d0573e,#e9c46a 50%,#56c97b)}
.fg-mats{display:flex;gap:6px;flex-wrap:wrap}
.fg-mat{display:flex;align-items:center;gap:6px;min-width:0;padding:3px 7px 3px 3px;border:1px solid #33558f;border-radius:5px;background:#071127}
.fg-mat img{width:34px;height:34px;object-fit:contain}.fg-mat b{display:block;color:#e3ebfb;font:12px var(--lg-font);white-space:nowrap}
.fg-mat small{font:700 12px system-ui}.fg-mat.ok small{color:#7fe09a}.fg-mat.no{border-color:#8c3a32}.fg-mat.no small{color:#ff8a76}
.fg-safe{display:flex;gap:8px;align-items:center;padding:6px 8px;border:1px dashed #4f6fa8;border-radius:5px;color:#cfdcf5;font:12px var(--lg-font)}
.fg-safe input{width:18px;height:18px;accent-color:#e9c46a}.fg-safe.off{opacity:.55}
.fg-note{margin:0;text-align:center;color:#ffd23a;font:13px var(--lg-font)}
.fg-res{margin:0;padding:6px;border-radius:5px;text-align:center;font:700 14px var(--lg-font);animation:fgIn .35s ease-out}
.fg-res.ok{color:#0e2a16;background:linear-gradient(180deg,#9fe8b3,#4fbf74);box-shadow:0 0 14px rgba(111,224,154,.5)}
.fg-res.no{color:#fff;background:linear-gradient(180deg,#b9493a,#7a2219);animation:fgShake .4s ease-out}
.fg-btns{display:flex;gap:10px}.fg-btns button{flex:1;min-height:42px;border:1px solid #33558f;border-radius:5px;background:linear-gradient(180deg,#183a73,#0b1f46);
  color:#fff;font:600 15px var(--lg-font);touch-action:manipulation}
.fg-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05}
.fg-btns button:disabled{opacity:.45}
@keyframes fgPulse{50%{opacity:.45}}
@keyframes fgIn{from{opacity:0;transform:scale(.96)}}
@keyframes fgShake{20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
@media (prefers-reduced-motion:reduce){.fg-track i.nx,.fg-res{animation:none}}
@media (max-height:560px){.fg{gap:4px}.fg-worn span{display:none}.fg-slot{width:50px;height:50px}.fg-tabs button{min-height:30px;font-size:12px}.fg-top{padding:5px}.fg-desc{display:none}
  .fg-card{grid-template-columns:repeat(3,1fr)}.fg-btns button{min-height:36px}}
/* ---- Mực đá (artifact "JX2 Web UI Redesign", Forge F1–F3, 2026-10-30) ----
   F1: one 640 px column beside Hành trang instead of the 980 px two-column frame over the bag (a top sheet on a portrait
   phone, the bag below it; the left half on a sideways phone, the bag on the right). F2: the guide line wraps instead of
   being cut. F3: the reason the main button is off sits right above it; odds / fee / failure / totals / cash in one well. */
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh{left:calc(12px + env(safe-area-inset-left,0px))!important;top:calc(12px + env(safe-area-inset-top,0px))!important;right:auto!important;bottom:auto!important;transform:none!important;
  width:min(640px,calc(100vw - 24px))!important;max-width:none!important;height:auto!important;max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))!important;
  overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain;border-radius:16px!important;scrollbar-width:thin;scrollbar-color:#43464C transparent}
@media (min-width:900px){html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh{width:clamp(380px,calc(100vw - 460px),640px)!important}}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .jxp-body{display:block!important;padding:14px 16px 0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg{gap:12px!important;color:#F2F3F5;font-family:var(--lg-font);font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-cols,.fg-l,.fg-r){display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:12px!important;min-width:0}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub){display:flex!important;gap:2px!important;padding:3px!important;border:0!important;border-radius:9px!important;background:#16171A!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub) button{flex:1 1 0;min-width:0;min-height:32px!important;padding:0 8px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 13px/1.2 var(--lg-font)!important;text-shadow:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub) button:hover{background:rgba(255,255,255,.05)!important;color:#F2F3F5!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub) button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-desc{margin:0!important;color:#B9BDC4!important;font:400 12.5px/1.5 var(--lg-font)!important;text-align:left!important;display:block!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-top{gap:16px!important;padding:12px!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;background:#18191C!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot{width:88px!important;height:88px!important;padding:6px!important;border:1px dashed rgba(255,255,255,.14)!important;border-radius:12px!important;background:#202225!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot.has{border:1px solid #E6C27A!important;background:radial-gradient(circle at 50% 40%,#3A3C41,#202225)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot .lv{right:6px;top:3px;color:#F2D9A6;font:700 14px/1.2 var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot .lk{left:4px;bottom:4px;padding:0 5px;border-radius:5px;background:#34373C;color:#F2D9A6;font:700 10px/16px var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot .ph{color:#8C9199;font:500 11.5px/1.3 var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-id{gap:8px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-name{color:#F2F3F5!important;font:600 16px/1.35 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-name.ph{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;color:#B9BDC4!important;font:400 13px/1.5 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step{display:flex;align-items:baseline;gap:10px;color:#F2F3F5;font:700 20px/1.2 var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step i{font-style:normal;color:#8C9199;font-size:15px}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step b{color:#E6C27A}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step small{margin-left:auto;color:#9CA1A9;font:500 12px var(--lg-font)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-track{gap:3px!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-track i{height:8px!important;border-radius:3px!important;background:#34373C!important;box-shadow:none!important;animation:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-track i.on{background:#E6C27A!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-track i.nx{background:#7A6A47!important;outline:1px solid #E6C27A}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-track i.fl{box-shadow:inset 0 -3px 0 #F2F3F5!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-legend{flex-wrap:wrap;gap:4px 12px!important;color:#8C9199!important;font:400 11.5px/1.4 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-legend b{color:#F2F3F5!important;font-weight:600!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn{flex-wrap:wrap!important;overflow:visible!important;gap:5px!important;padding:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn span{display:block!important;flex:0 0 100%;color:#8C9199!important;font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn button{width:44px!important;height:44px!important;padding:3px!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:10px!important;background:#2A2C30!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn button.on{outline:2px solid #E6C27A!important;outline-offset:-1px}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn button i{right:3px!important;top:1px!important;color:#F2D9A6!important;font:700 10px/1.2 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card{grid-template-columns:1fr 1fr!important;gap:2px 20px!important;padding:8px 14px!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;background:#18191C!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card>div{display:flex;justify-content:space-between;align-items:baseline;gap:8px;min-height:24px;min-width:0}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card>div.w{grid-column:1/-1}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-k{display:inline!important;flex:none;color:#B9BDC4!important;font:400 13px/24px var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v{min-width:0;color:#F2F3F5!important;font:600 13.5px/24px var(--lg-font)!important;text-align:right;font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v.good{color:#7FD68C!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v.bad{color:#FF8A80!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v.warn{color:#F2D9A6!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v.lock{color:#D5D8DD!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v.dim{color:#8C9199!important;font-weight:500!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-odds{flex:1;justify-content:flex-end;gap:10px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-bar{flex:0 1 160px!important;height:6px!important;border-radius:3px!important;background:#34373C!important;border:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-bar i{border-radius:3px!important;background:#E6C27A!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mats{gap:6px!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat{gap:8px!important;padding:4px 10px 4px 4px!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:10px!important;background:#2A2C30!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat img{width:36px!important;height:36px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat b{color:#F2F3F5!important;font:500 12.5px/1.3 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat small{font:600 12px/1.3 var(--lg-font)!important;font-variant-numeric:tabular-nums}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat.ok small{color:#7FD68C!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat.no{border-color:rgba(229,84,75,.55)!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-mat.no small{color:#FF8A80!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-safe{gap:10px!important;padding:10px 14px!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;background:#18191C!important;color:#F2F3F5!important;font:400 13px/1.45 var(--lg-font)!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-safe img{width:28px;height:28px;object-fit:contain}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-safe input{flex:none;width:18px;height:18px;margin:0;accent-color:#E6C27A}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-why{flex:1 0 100%;box-sizing:border-box;margin:0;padding:7px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:#2A2C30;color:#F2F3F5;font:400 13px/1.45 var(--lg-font);text-align:left}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-res{padding:9px 12px!important;border-radius:10px!important;font:600 14px/1.4 var(--lg-font)!important;text-shadow:none!important;box-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-res.ok{color:#BFF0C8!important;background:rgba(127,214,140,.12)!important;border:1px solid rgba(127,214,140,.55)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-res.no{color:#FFB3AB!important;background:rgba(229,84,75,.12)!important;border:1px solid rgba(229,84,75,.55)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns{position:sticky;bottom:0;z-index:1;flex-wrap:wrap;gap:8px!important;margin:0 -16px;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px));background:#1F2124;border-top:1px solid rgba(255,255,255,.07)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns button{flex:none!important;min-height:44px!important;padding:0 18px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#2A2C30!important;box-shadow:none!important;
  color:#F2F3F5!important;font:600 14px/1 var(--lg-font)!important;text-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns button.go{flex:1 1 auto!important;font-size:15px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns button.go:not(:disabled){background:rgba(230,194,122,.14)!important;border-color:#E6C27A!important;color:#F2D9A6!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns button:disabled{opacity:.5!important;cursor:not-allowed}
/* portrait phone: a top sheet over half the screen, the bag below it (jx-panels.js puts #fbag at the bottom while open) */
@media (orientation:portrait) and (max-width:760px){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh{left:calc(6px + var(--sa-l,0px))!important;right:calc(6px + var(--sa-r,0px))!important;top:calc(6px + var(--sa-t,0px))!important;width:auto!important;
    max-height:calc(48dvh - var(--sa-t,0px))!important;border-radius:16px!important;padding-bottom:0!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .jxp-body{padding:10px 12px 0!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg{gap:10px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-cols,.fg-l,.fg-r){gap:10px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot{width:60px!important;height:60px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-top{gap:12px!important;padding:10px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step{font-size:17px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn span{display:none!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns{margin:0 -12px;padding:8px 12px 10px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub) button{padding:0 4px!important;font-size:12.5px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card{gap:0 14px!important;padding:6px 12px!important}
}
/* sideways phone: the left half (the bag keeps the right half); tighter rows so the button shows without scrolling far */
@media (orientation:landscape) and (max-height:540px){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh{left:calc(6px + var(--sa-l,0px))!important;top:calc(6px + var(--sa-t,0px))!important;width:min(440px,calc(50vw - 12px - var(--sa-l,0px)))!important;
    max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .jxp-body{padding:8px 12px 0!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg{gap:8px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-cols,.fg-l,.fg-r){gap:8px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-desc{display:none!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn span{display:none!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-slot{width:52px!important;height:52px!important;padding:4px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-top{gap:10px!important;padding:8px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-step{font-size:16px}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh :is(.fg-tabs,.fg-sub) button{min-height:30px!important;font-size:12.5px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-worn button{width:38px!important;height:38px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card{grid-template-columns:1fr!important;gap:0!important;padding:4px 10px!important}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-k,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-v{line-height:22px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns{margin:0 -12px;padding:6px 12px 8px}html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-btns button{min-height:40px!important}
}
@media (max-width:420px){ html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxenh .fg-card{grid-template-columns:1fr!important} }
/* the gold skin in grey of Thinh's mockup (2026-11-08, "làm UI thợ rèn lưu"), as Ưu đãi / Ngự Các / Nhiệm Vụ (client/uu-dai.js
   SKIN): a charcoal window in a gold frame, the title in the middle between gold flourishes, tab plates with ivory icons, the
   item square over a glowing forge, the +0 … +15 track between two plaques, the numbers as a table with an icon a row */
${bn}{isolation:isolate;background:radial-gradient(130% 70% at 50% 0%,#2A2D31 0%,#202327 55%,#1A1D21 100%)!important;border:1px solid #C9A04F!important;border-radius:14px!important;
  box-shadow:0 0 0 1px #05060D,inset 0 0 0 1px rgba(0,0,0,.55),inset 0 0 0 3px rgba(214,170,90,.2),0 24px 60px rgba(0,0,0,.6)!important;scrollbar-color:#6B5530 transparent!important;color:#E9E1CB}
${bn} .jxp-head{position:sticky;top:0;z-index:3;justify-content:center!important;height:60px;padding:0 56px!important;border:0!important;
  background:linear-gradient(to bottom,transparent 60%,#24272B 100%),url(${A}scene.webp) right 40px center/auto 100% no-repeat,url(${A}scene.webp) left -90px center/auto 100% no-repeat,#1D2024!important}
${bn} .jxp-head>b{display:flex!important;align-items:center;gap:10px;margin:0!important}
${bn} .fg-wing{flex:none;width:92px;height:14px;background:url(${UI_HUD_REDRAW_NGUCAC_BASE}cloud.webp) right center/contain no-repeat;opacity:.9}
${bn} .fg-wing.l{transform:scaleX(-1)}
${bn} .fg-ttl{white-space:nowrap;font:italic 700 27px/1.15 ${SERIF}!important;letter-spacing:.5px;color:#F7D67E;-webkit-text-fill-color:transparent!important;
  background:linear-gradient(180deg,#FFF6D2 0%,#F6D27A 46%,#C98E2E 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 1px 0 #3B1C06) drop-shadow(0 2px 3px rgba(0,0,0,.75))}
${bn} .jxp-x{top:11px!important;right:12px!important;width:38px!important;height:38px!important;border-radius:50%!important;border:1.5px solid #D9B064!important;
  background:radial-gradient(circle at 50% 35%,#3A3D42,#1C1F23 72%)!important;color:#F6EBD0!important;font:400 18px/35px var(--lg-font)!important;
  box-shadow:0 0 0 1px #000,0 2px 6px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,230,160,.22)!important}
${bn} :is(.fg-tabs,.fg-sub){gap:8px!important;padding:0!important;background:transparent!important}
${bn} :is(.fg-tabs,.fg-sub) button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px!important;border:1px solid rgba(214,170,90,.22)!important;border-radius:8px!important;
  background:linear-gradient(180deg,rgba(54,57,61,.96),rgba(33,36,40,.96))!important;color:#E4DCC6!important;font:500 14.5px/1.2 var(--lg-font)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 1px 2px rgba(0,0,0,.45)!important}
${bn} .fg-sub button{min-height:36px!important;font-size:13px!important}
${bn} :is(.fg-tabs,.fg-sub) button:hover{border-color:rgba(230,184,92,.5)!important;color:#FFF3D6!important}
${bn} :is(.fg-tabs,.fg-sub) button.on{background:radial-gradient(120% 150% at 50% 50%,#6A4826 0%,#3F2A14 80%)!important;border-color:#F2CF78!important;color:#FFF3D6!important;font-weight:600!important;
  box-shadow:0 0 0 1px #6B4818,0 0 10px rgba(242,190,90,.5),inset 0 0 9px rgba(255,210,120,.32)!important}
${bn} .fg-ti{flex:none;width:24px;height:24px;background:var(--ti) center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
${bn} .fg-desc{color:#B0B3B8!important;text-align:center!important;font-size:12.5px!important}
${bn} :is(.fg-top,.fg-card,.fg-worn,.fg-safe){border:1px solid rgba(214,170,90,.3)!important;border-radius:12px!important;background:linear-gradient(180deg,rgba(46,49,53,.97),rgba(33,36,40,.97))!important;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,235,180,.06)!important}
${bn} .fg-top{align-items:center!important;gap:14px!important;padding:8px 16px 8px 8px!important}
${bn} .fg-forge{flex:none;width:200px;height:170px;display:grid;place-items:center;background:url(${UI_HUD_REDRAW_THOREN_BASE}forge.webp) center/contain no-repeat}
${bn} .fg-slot{width:82px!important;height:82px!important;margin-top:-34px;border:2px solid #E6B85C!important;border-radius:8px!important;background:radial-gradient(circle at 50% 45%,rgba(60,40,20,.85),rgba(20,16,12,.92))!important;
  box-shadow:0 0 0 1px #3B2A12,0 0 14px rgba(255,190,90,.55),inset 0 0 12px rgba(255,170,60,.25)!important}
${bn} .fg-slot.has{border-color:#FFE3A0!important}
${bn} .fg-slot .ph{flex-direction:column;gap:2px;color:#F2E6C8!important;font:500 12.5px/1.25 var(--lg-font)!important}
${bn} .fg-slot .ph::before{content:"+";font:300 30px/1 var(--lg-font);color:#FBE3A6}
${bn} .fg-slot .lv{color:#FBE3A6!important;text-shadow:0 1px 2px #000}
${bn} .fg-name{color:#F6D27A!important;font:700 17px/1.35 ${SERIF}!important}
${bn} .fg-name.ph{display:flex;align-items:flex-start;gap:12px;color:#E4DCC6!important;font:400 14px/1.55 var(--lg-font)!important}
${bn} .fg-name.ph::before{content:"";flex:none;width:30px;height:30px;background:url(${UI_HUD_REDRAW_THOREN_BASE}f-enh.webp) center/contain no-repeat}
${bn} .fg-trk{display:flex;align-items:center;gap:6px}
${bn} .fg-trk>b{flex:none;min-width:40px;height:26px;padding:0 8px;box-sizing:border-box;display:grid;place-items:center;clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%);
  background:linear-gradient(180deg,#E6B85C,#9C6E2A);color:#2A1A06;font:700 13.5px/1 ${SERIF}}
${bn} .fg-trk>.fg-track{flex:1;min-width:0}
${bn} .fg-track{gap:3px!important}
${bn} .fg-track i{height:12px!important;border-radius:6px!important;background:#15181B!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.8),0 0 0 1px rgba(214,170,90,.25)!important}
${bn} .fg-track i.on{background:linear-gradient(180deg,#FFF2B8,#F2C452 50%,#C98E2C)!important;box-shadow:0 0 6px rgba(255,200,90,.55)!important}
${bn} .fg-track i.nx{background:#6E5A33!important;outline:1px solid #F2C462}
${bn} .fg-legend{justify-content:center;color:#D6CFBB!important;font-size:13px!important}
${bn} .fg-legend>span:first-child::before,${bn} .fg-legend>span:first-child::after{content:"◇";margin:0 8px;color:#C9A04F;font-size:10px}
${bn} .fg-legend b{color:#FBE3A6!important;font:700 15px ${SERIF}!important}
${bn} .fg-step b{color:#F6D27A}
${bn} .fg-worn{justify-content:center;gap:12px!important;padding:12px!important}
${bn} .fg-worn span{display:none!important}
${bn} .fg-worn button{width:60px!important;height:60px!important;padding:5px!important;border:1.5px solid #C9A04F!important;border-radius:8px!important;background:radial-gradient(circle at 50% 40%,#34373C,#17191C)!important;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.5),0 1px 3px rgba(0,0,0,.5)!important}
${bn} .fg-worn button.on{outline:2px solid #FFE3A0!important;box-shadow:0 0 10px rgba(255,200,90,.5)!important}
${bn} .fg-worn button i{right:4px!important;top:2px!important;color:#FBE3A6!important;font:700 13px/1.2 ${SERIF}!important;text-shadow:0 1px 2px #000,0 0 2px #000}
${bn} .fg-card{grid-template-columns:1fr!important;gap:0!important;padding:6px 18px!important}
${bn} .fg-card>div{display:grid!important;grid-template-columns:minmax(0,44%) minmax(0,1fr);align-items:center;min-height:42px;border-bottom:1px solid rgba(214,170,90,.14)}
${bn} .fg-card>div:last-child{border-bottom:0}
${bn} .fg-k{display:flex!important;align-items:center;gap:12px;color:#E4DCC6!important;font:500 14px/1.3 var(--lg-font)!important}
${bn} .fg-k i{flex:none;width:24px;height:24px;background:var(--ti) center/contain no-repeat}
${bn} .fg-v{text-align:center!important;font:600 14.5px/1.3 var(--lg-font)!important;color:#F2E6C8!important;border-left:1px solid rgba(214,170,90,.18);padding:8px 0}
${bn} .fg-v.dim{color:#B0B3B8!important;font-weight:400!important}
${bn} .fg-v.cash{color:#F6C95C!important;font:700 17px/1.3 ${SERIF}!important}
${bn} .fg-odds{justify-content:center!important;border-left:1px solid rgba(214,170,90,.18);padding:8px 0}
${bn} .fg-odds .fg-v{border:0;padding:0}
${bn} .fg-bar{background:#15181B!important;box-shadow:0 0 0 1px rgba(214,170,90,.35)}
${bn} .fg-bar i{background:linear-gradient(180deg,#FFF2B8,#E4AC41)!important}
${bn} .fg-mat{border:1px solid rgba(214,170,90,.35)!important;background:linear-gradient(180deg,rgba(54,57,61,.96),rgba(33,36,40,.96))!important}
${bn} .fg-btns{justify-content:center;gap:16px!important;background:linear-gradient(180deg,rgba(32,35,39,.6),#1E2125 40%)!important;border-top:0!important}
${bn} .fg-why{display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 14px!important;border:1px solid rgba(214,170,90,.3)!important;border-radius:12px!important;
  background:linear-gradient(180deg,rgba(46,49,53,.97),rgba(33,36,40,.97))!important;color:#F2E6C8!important;font-size:14.5px!important;text-align:center!important}
${bn} .fg-why::before{content:"i";flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid #E6B85C;color:#F2C462;display:grid;place-items:center;font:700 14px/1 ${SERIF}}
${bn} .fg-btns button{min-height:50px!important;padding:0 34px!important;border:1.5px solid #8C8F94!important;border-radius:10px!important;
  background:linear-gradient(180deg,#45484D,#24272B)!important;color:#F2E6C8!important;font:700 18px/1 ${SERIF}!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 rgba(255,255,255,.08),0 2px 6px rgba(0,0,0,.5)!important}
/* the buttons stay one row and stick to the window's foot from anywhere in the content: in .fg-r a sticky row could not rise
   above that column, and a sideways phone lost Cường hóa under the fold (Thinh 2026-11-08: "điện thoại nằm ngang sẽ mất nút cường hoá") */
${bn} .fg-btns button.go{display:flex;align-items:center;justify-content:center;gap:12px;flex:1 1 0!important;max-width:380px;font-size:20px!important}
${bn} .fg-btns button.go::before{content:"";flex:none;width:30px;height:30px;background:url(${UI_HUD_REDRAW_THOREN_BASE}f-enh.webp) center/contain no-repeat}
${bn} .fg-btns button.go:not(:disabled){${PILL};border-radius:10px!important;font:700 20px/1 ${SERIF}!important}
${bn} .fg-btns button.go:disabled{opacity:.55!important}
${bn} .fg-btns button.go:disabled::before{filter:grayscale(1)}
${bn} .fg-res.ok{border-color:rgba(127,214,140,.6)!important}
@media (orientation:portrait) and (max-width:760px){
  ${bn} .jxp-head{height:50px}${bn} .fg-ttl{font-size:22px!important}${bn} .fg-wing{width:48px}${bn} .jxp-x{top:6px!important}
  ${bn} :is(.fg-tabs,.fg-sub){gap:4px!important}${bn} :is(.fg-tabs,.fg-sub) button{gap:4px;flex-direction:column;min-height:52px!important;font-size:12px!important}${bn} .fg-ti{width:20px;height:20px}
  ${bn} .fg-forge{width:136px;height:116px}${bn} .fg-slot{width:62px!important;height:62px!important;margin-top:-24px}${bn} .fg-slot .lk{font-size:9px!important;line-height:13px!important}${bn} .fg-slot .ph::before{font-size:20px}
  ${bn} .fg-name.ph{font-size:12.5px!important}${bn} .fg-name.ph::before{display:none}${bn} .fg-worn button{width:46px!important;height:46px!important}${bn} .fg-worn{gap:6px!important;padding:8px!important}
  ${bn} .fg-btns button{min-height:44px!important;padding:0 18px!important;font-size:16px!important}${bn} .fg-btns button.go{font-size:17px!important}
}
@media (orientation:landscape) and (max-height:540px){
  ${bn} .jxp-head{height:44px}${bn} .fg-ttl{font-size:20px!important}${bn} .fg-wing{width:44px}${bn} .jxp-x{top:3px!important}
  ${bn} :is(.fg-tabs,.fg-sub) button{min-height:36px!important;font-size:12px!important;gap:4px}${bn} .fg-ti{width:18px;height:18px}
  ${bn} .fg-forge{width:128px;height:106px}${bn} .fg-slot{width:58px!important;height:58px!important;margin-top:-22px}${bn} .fg-slot .lk{font-size:9px!important;line-height:13px!important}${bn} .fg-slot .ph{font-size:10.5px!important}${bn} .fg-slot .ph::before{font-size:18px}
  ${bn} .fg-name.ph{font-size:12px!important}${bn} .fg-name.ph::before{display:none}${bn} .fg-worn button{width:40px!important;height:40px!important}${bn} .fg-worn{gap:5px!important;padding:6px!important}
  ${bn} .fg-card>div{min-height:32px}${bn} .fg-v{padding:4px 0}${bn} .fg-btns button{min-height:38px!important;padding:0 14px!important;font-size:15px!important}${bn} .fg-btns button.go::before{width:22px;height:22px}
  ${bn} .fg-btns{gap:8px!important}${bn} .fg-why{padding:5px 10px!important;gap:8px;font-size:12.5px!important}${bn} .fg-why::before{width:18px;height:18px;font-size:11px}
}
`;
var u4 = [
  ["enh", "Cường hóa"],
  ["adv", "Cao cấp"],
  ["ding", "Định hồn"],
  ["repair", "Sửa chữa"],
];
var ud = {
  ding: [
    ["ding7", "Định hồn +7"],
    ["ding10", "Đại định hồn +10"],
  ],
  repair: [
    ["repair1", "Còn bền"],
    ["repair3", "Đã hỏng"],
    ["repair2", "Tăng bền"],
    ["repair4", "Tỷ võ bài"],
  ],
};
var g4 = {
  enh: "Mỗi lần tăng 1 cấp. Thất bại trang bị trở về +0, hoặc về mốc định hồn (+7 / +10).",
  adv: "Dùng Thiên Thạch linh thạch đưa trang bị dưới +7 lên thẳng +7, chắc chắn thành công.",
  ding7: "Khóa hồn +7: từ +7 trở lên, cường hóa thất bại chỉ rơi về +7.",
  ding10: "Khóa hồn +10: từ +10 trở lên, cường hóa thất bại chỉ rơi về +10.",
  repair1: "Phục hồi độ bền đầy, không làm giảm độ bền tối đa.",
  repair3: "Sửa trang bị đã hỏng (độ bền 0) về độ bền tối đa.",
  repair2: "Phục hồi độ bền tối đa bị mất do sửa thường (mỗi lần 10%).",
  repair4: "Như Tăng độ bền, dùng 2 Tỷ võ đại hội bài, không mất phí.",
};
var m4 = {
  NOT_ENHANCEABLE: "Trang bị này không cường hóa được",
  MAX_LEVEL: "Trang bị đã đạt +15, không thể cường hóa thêm",
  ADV_DONE: "Cường hóa cao cấp chỉ dùng cho trang bị dưới +7",
  ALREADY_LOCKED: "Trang bị đã được định hồn mức này",
  NOT_REPAIRABLE: "Trang bị này không có độ bền",
  NOT_WORN: "Độ bền đang đầy, không cần sửa",
  BROKEN: 'Trang bị đã hỏng: chọn "Đã hỏng"',
  NOT_BROKEN: 'Trang bị chưa hỏng: chọn "Còn bền"',
  MAX_FULL: "Độ bền tối đa chưa giảm",
};
var zp = {
  enh: "Cường hóa",
  adv: "Cường hóa",
  ding7: "Định hồn",
  ding10: "Định hồn",
  repair1: "Sửa",
  repair2: "Tăng độ bền",
  repair3: "Sửa",
  repair4: "Tăng độ bền",
};
var dm = (i) =>
  i.startsWith("ding") ? "ding" : i.startsWith("repair") ? "repair" : i;
function Da(i) {
  return Math.trunc(i || 0) > 0 ? formatMoneyText(i) : "Miễn phí";
}
var f4 = new Set([100, 101, 103, 152, 153, 154]);
var Gp = (i) =>
  !!i?.slot && i.g === 0 && (i.d < 15 || f4.has(i.d) || !!i.facts?.dura);
function cm({ frame, send, getState, text, escape: o, icon, openBag }) {
  let l = document.createElement("style");
  l.id = "forge-style";
  l.textContent = x4;
  document.head.appendChild(l);
  let d = frame("jxenh", "Thợ rèn Lưu"),
    s = d.querySelector(".jxp-body");
  d.querySelector(".jxp-head>b").innerHTML =
    '<i class="fg-wing l"></i><span class="fg-ttl">Thợ rèn Lưu</span><i class="fg-wing"></i>';
  let p = null,
    h = "",
    g = false,
    u = false,
    c = false,
    m = false,
    f = () => {
      if (p) {
        send("enhanceClose", {
          ui: p,
        });
      }
      d.hidden = true;
      document.body.classList.remove("jxenh-open");
    };
  d.querySelector(".jxp-x").onclick = f;
  let w = (C) => {
      let T = C && icon(C);
      return T ? `<img src="${T}" alt="">` : "";
    },
    x = (C) => o(text(C || ""));
  function b() {
    let C = getState(),
      T = C?.enhance;
    if (d.hidden || !T) return;
    if (c) {
      m = true;
      return;
    }
    let view = T.view,
      M = Object.values(C.equipment || {}).filter((O) => O && Gp(O)),
      E = [...M, ...(C.inventory || [])],
      S = view && E.find((O) => O.idx === view.idx),
      P = JSON.stringify([
        T,
        M.map((O) => [O.idx, O.enh]),
        S && [S.name, w(S)],
        g,
        C.player.cash,
        u,
        !!icon({
          g: 2,
          d: 2,
          p: 7,
        }),
      ]);
    if (P === h) return;
    h = P;
    let mode = T.mode,
      N = dm(mode),
      D = N === "repair",
      V = u4
        .map(
          ([O, ct]) =>
            `<button type="button" data-fg-tab="${O}" class="${O === N ? "on" : ""}"><span class="fg-ti" style="--ti:url(${UI_HUD_REDRAW_THOREN_BASE}${h4[O]}.webp)"></span>${ct}</button>`,
        )
        .join(""),
      ft = ud[N]
        ? `<div class="fg-sub">${ud[N].map(([O, ct]) => `<button type="button" data-fg-mode="${O}" class="${O === mode ? "on" : ""}">${ct}</button>`).join("")}</div>`
        : "",
      Q = view?.enh || 0,
      X = view ? (view.ding & 1048576 ? 10 : view.ding & 4096 ? 7 : 0) : 0,
      lt = Array.from(
        {
          length: 15,
        },
        (O, ct) => {
          let yt = ct + 1;
          return `<i class="${[yt <= Q && "on", view && !view.error && view.next && yt > Q && yt <= view.next && "nx", X === yt && "fl"].filter(Boolean).join(" ")}"></i>`;
        },
      ).join(""),
      jt = `<div class="fg-top"><div class="fg-forge"><button type="button" class="fg-slot ${S ? "has" : ""}" data-fg-clear title="${S ? "Chạm để lấy ra" : "Đặt trang bị từ Hành trang"}">
        ${S ? `${w(S)}${Q ? `<span class="lv">+${Q}</span>` : ""}${X ? `<span class="lk">Hồn +${X}</span>` : ""}` : '<span class="ph">Đặt trang bị</span>'}</button></div>
      <div class="fg-id">${S ? `<span class="fg-name">${x(S.name)}</span>` : '<span class="fg-name ph">Chọn trang bị đang mặc bên dưới, hoặc bấm "Đặt vào" trên trang bị trong Hành trang.</span>'}
        ${(mode === "enh" || mode === "adv") && view && !view.error && view.next ? `<div class="fg-step"><span>+${Q}</span><i>→</i><b>+${view.next}</b><small>tối đa +15</small></div>` : ""}
        ${D ? (view?.dura ? `<div class="fg-legend">Độ bền <b>${view.dura.cur}/${view.dura.max}</b> · tối đa gốc <b>${view.dura.base}</b></div>` : "") : `<div class="fg-trk"><b>+0</b><div class="fg-track">${lt}</div><b>+15</b></div><div class="fg-legend"><span>Hiện tại <b>+${Q}</b> / +15</span>${X ? `<span>Định hồn <b>+${X}</b></span>` : ""}</div>`}</div></div>`,
      _t = M.length
        ? `<div class="fg-worn"><span>Đang mặc</span>${M.map((O) => `<button type="button" data-fg-put="${O.idx}" class="${O.idx === view?.idx ? "on" : ""}" title="${x(O.name)}">${w(O)}${O.enh ? `<i>+${O.enh}</i>` : ""}</button>`).join("")}</div>`
        : "",
      st = (O, ct, yt = "", at = false) =>
        `<div class="${at ? "w" : ""}">${lm(O)}<span class="fg-v ${yt}">${ct}</span></div>`,
      ot = "",
      xt = C.player.cash || 0,
      I = st("Bạn có", o(formatMoneyText(xt)), "cash");
    if (view && !view.error) {
      let O = st("Phí", `${Da(view.fee)}`, xt >= (view.fee || 0) ? "" : "bad");
      if (mode === "enh" || mode === "adv") {
        let ct = `<div class="w">${lm("Tỉ lệ thành công")}<div class="fg-odds"><span class="fg-v ${view.odds >= 50 ? "good" : view.odds >= 20 ? "warn" : "bad"}">${view.odds}%</span><div class="fg-bar"><i style="width:${view.odds}%"></i></div></div></div>`,
          yt =
            view.gain && view.total
              ? st(
                  "Tăng ngoại",
                  `+${view.total[0] - view.gain[0]}% → +${view.total[0]}%`,
                ) +
                st(
                  "Tăng nội",
                  `+${view.total[1] - view.gain[1]}% → +${view.total[1]}%`,
                )
              : view.gain
                ? st(
                    "Tăng thêm",
                    `+${view.gain[0]}% ngoại · +${view.gain[1]}% nội`,
                  )
                : "",
          at =
            mode === "adv"
              ? st("Thất bại", "Không thể thất bại", "good")
              : st(
                  "Thất bại",
                  (g && view.safe) || T.type === 3
                    ? `Giữ +${Q} (bảo hộ)`
                    : view.failTo
                      ? `Rơi về +${view.failTo} (định hồn)`
                      : "Trở về +0",
                  (g && view.safe) || T.type === 3
                    ? "good"
                    : view.failTo
                      ? "lock"
                      : "bad",
                );
        ot = ct + at + O + I + yt;
      } else
        view.lock
          ? (ot =
              st("Định hồn", `Mốc +${view.lock}`, "lock") +
              O +
              st("Tỉ lệ", "100%", "good"))
          : view.after &&
            (ot =
              st(
                "Độ bền sau khi sửa",
                `${view.after.cur}/${view.after.max}`,
                "good",
              ) +
              O +
              I);
      ot = `<div class="fg-card">${ot}</div>`;
    } else
      !view && (mode === "enh" || mode === "adv")
        ? (ot = `<div class="fg-card">${st("Tỉ lệ thành công", "đặt trang bị để xem", "dim")}${st("Phí", "—", "dim")}
        ${st("Thất bại", mode === "adv" ? "Không thể thất bại" : "Về +0 hoặc mốc định hồn", mode === "adv" ? "good" : "dim")}${I}</div>`)
        : !view &&
          D &&
          (ot = `<div class="fg-card">${st("Phí", "đặt trang bị để xem", "dim")}${I}</div>`);
    let A = view?.mats?.length
        ? `<div class="fg-mats">${view.mats.map((O) => `<div class="fg-mat ${O.have >= O.n ? "ok" : "no"}">${w(O)}<span><b>${x(O.name)}</b><small>${O.have}/${O.n}</small></span></div>`).join("")}</div>`
        : "",
      B =
        mode === "enh" && view?.safe
          ? `<label class="fg-safe ${view.safe.have >= view.safe.n ? "" : "off"}"><input type="checkbox" data-fg-safe ${g || T.type === 3 ? "checked" : ""} ${T.type !== 3 && view.safe.have >= view.safe.n ? "" : "disabled"}>
        ${w(view.safe)}<span>Dùng ${x(view.safe.name)} ×${view.safe.n} (có ${view.safe.have}): thất bại không mất cấp</span></label>`
          : "",
      j = T.result,
      F = j
        ? `<p class="fg-res ${j.ok ? "ok" : "no"}">${j.mode === "enh" || j.mode === "adv" ? (j.ok ? `Thành công! Trang bị đạt +${j.enh}` : j.safe ? `Thất bại, bảo hộ giữ +${j.enh}` : `Thất bại, trang bị về +${j.enh}`) : j.lock ? `Định hồn +${j.lock} thành công` : `Đã sửa: độ bền ${j.dura.cur}/${j.dura.max}`}</p>`
        : "",
      J = [
        xt < (view?.fee || 0) &&
          `phí ${formatMoneyText(view.fee)}, bạn có ${formatMoneyText(xt)}`,
        ...(view?.mats || [])
          .filter((O) => O.have < O.n)
          .map((O) => `thiếu ${text(O.name || "")} ×${O.n - O.have}`),
      ].filter(Boolean),
      _ = u
        ? "Đang thực hiện…"
        : view
          ? view.error
            ? m4[view.error] || view.error
            : view.ready
              ? ""
              : J.length
                ? `Chưa đủ: ${J.join(" · ")}.`
                : xt < (view.fee || 0)
                  ? "Không đủ ngân lượng"
                  : "Thiếu nguyên liệu"
          : "Chưa đặt trang bị vào lò.",
      et =
        (mode === "enh" || mode === "adv") && view?.next && !view.error
          ? `${zp[mode]} +${view.next}`
          : view?.lock && !view.error
            ? `${zp[mode]} +${view.lock}`
            : zp[mode] || "Bắt đầu";
    s.innerHTML = `<div class="fg"><div class="fg-tabs">${V}</div>${ft}<p class="fg-desc">${g4[mode] || ""}</p>
      <div class="fg-cols"><div class="fg-l">${jt}${_t}</div><div class="fg-r">${ot}${A}${B}
      ${F}</div></div>
      <div class="fg-btns">${_ ? `<p class="fg-note fg-why" role="status">${o(_)}</p>` : ""}<button type="button" data-fg-close>Rời khỏi</button><button type="button" class="go" data-fg-go ${view?.ready && !view.error && !u ? "" : "disabled"}>${et}</button></div></div>`;
  }
  let v = () => {
      c = false;
      if (m) {
        m = false;
        b();
      }
    },
    y = 0;
  s.addEventListener("pointerdown", () => {
    c = true;
    y++;
  });
  for (let C of ["pointerup", "pointercancel"])
    addEventListener(
      C,
      () => {
        let T = y;
        if (c) {
          setTimeout(() => {
            if (T === y) {
              v();
            }
          }, 400);
        }
      },
      true,
    );
  s.addEventListener(
    "click",
    () => {
      c = false;
    },
    true,
  );
  s.addEventListener("click", (C) => {
    let T = C.target.closest(
      "[data-fg-tab],[data-fg-mode],[data-fg-put],[data-fg-clear],[data-fg-go],[data-fg-close],[data-fg-safe]",
    );
    if (!T || !p) return;
    let dataset = T.dataset;
    if (dataset.fgSafe !== void 0) {
      g = T.checked;
      h = "";
      b();
      return;
    }
    if (dataset.fgClose !== void 0) {
      f();
      return;
    }
    if (dataset.fgTab) {
      let M = ud[dataset.fgTab] ? ud[dataset.fgTab][0][0] : dataset.fgTab;
      if (dm(getState()?.enhance?.mode || "") !== dataset.fgTab) {
        send("forgeMode", {
          ui: p,
          mode: M,
        });
      }
      return;
    }
    if (dataset.fgMode) {
      send("forgeMode", {
        ui: p,
        mode: dataset.fgMode,
      });
      return;
    }
    if (dataset.fgClear !== void 0) {
      if (getState()?.enhance?.view) {
        send("enhancePut", {
          ui: p,
          item: 0,
        });
      } else {
        openBag?.();
      }
      return;
    }
    if (dataset.fgPut) {
      g = false;
      send("enhancePut", {
        ui: p,
        item: Number(dataset.fgPut),
      });
      return;
    }
    if (dataset.fgGo !== void 0 && !u) {
      u = true;
      h = "";
      b();
      Promise.resolve(
        send("enhance", {
          ui: p,
          safe: !!g,
        }),
      ).finally(() => {
        u = false;
        h = "";
        b();
      });
    }
  });
  s.addEventListener("click", v);
  function k(C) {
    let T = C?.enhance?.id || null;
    if (T !== p) {
      p = T;
      h = "";
      g = false;
      if (p) {
        d.hidden = false;
        document.body.classList.add("jxenh-open");
        openBag?.();
      } else {
        d.hidden = true;
        document.body.classList.remove("jxenh-open");
      }
    }
    b();
  }
  return {
    sync: k,
    render: b,
    open: () => !!p && !d.hidden,
    put: (C) =>
      p &&
      ((g = false),
      send("enhancePut", {
        ui: p,
        item: C,
      })),
    el: d,
  };
}
var Mn = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body";
var Io = `${Mn} :is(#jxtrade,#jxstallm,#jxstall,#jxstall-price)`;
var ie = `${Io} .jxp-body`;
var b4 = `
#jxtrade,#jxstallm,#jxstall{left:calc(6px + var(--sa-l,0px));top:calc(6px + var(--sa-t,0px));width:min(400px,calc(100vw - 12px));
  max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px));overflow:auto}
#ts-split{position:fixed;left:50%;top:24%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:12px;min-width:240px;padding:16px;text-align:center}
#ts-split .row{display:flex;gap:8px}
${Io}{max-height:calc(100dvh - 48px)!important;overflow:auto!important;scrollbar-width:thin;color:#F2F3F5;font:13px/1.35 var(--lg-font);--c:56px}
${Io} .jxp-head{justify-content:flex-start!important;gap:10px;height:48px!important;padding:0 54px 0 16px!important;box-sizing:border-box}
${Io} .jxp-head>b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${Io} .jxp-x{top:6px!important;right:8px!important}
${Io} .ts-hico{flex:none}
${Io} .ts-chip{flex:none;padding:2px 8px;border-radius:6px;background:#2A2C30;color:#B9BDC4;font:500 12px/18px var(--lg-font)!important;white-space:nowrap}
${Io} .ts-chip.on{background:rgba(230,194,122,.14);color:#F2D9A6}
${ie}{display:block!important;padding:14px!important}
${ie} .ts{display:flex;flex-direction:column;gap:12px;color:#F2F3F5;font:13px/1.35 var(--lg-font)}
${ie} .ts-well{min-width:0;display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;background:#18191C!important;box-shadow:none!important}
${ie} .ts-well.ok{border-color:rgba(230,194,122,.45)!important}
${ie} .ts-sec{display:block;color:#8C9199!important;font:700 10.5px/1.3 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase}
${ie} .ts-hd{display:flex;align-items:baseline;gap:8px;min-width:0}
${ie} .ts-who{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#F2F3F5!important;font:600 13.5px var(--lg-font)!important}
${ie} .ts-cnt,${ie} .ts-state{margin-left:auto;flex:none;color:#B9BDC4!important;font:500 12px var(--lg-font)!important;font-variant-numeric:tabular-nums}
${ie} .ts-state.lk{color:#F2D9A6!important}
${ie} .ts-grid{--c:inherit!important;display:grid!important;grid-template-columns:repeat(var(--cols,5),var(--c))!important;grid-auto-rows:var(--c)!important;gap:6px!important;justify-content:center;
  padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}
${ie} .ts-cell{position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:4px!important;border:1px solid rgba(255,255,255,.07)!important;
  border-radius:10px!important;background:#232528!important;box-shadow:none!important;outline:0!important;user-select:none}
${ie} .ts-cell.has{border-color:rgba(255,255,255,.10)!important;background:#2A2C30!important;cursor:pointer}
${ie} .ts-cell.has:hover{border-color:rgba(255,255,255,.24)!important}
${ie} .ts-cell.on{border:2px solid #E6C27A!important;padding:3px!important}
${ie} .ts-cell img{width:84%;height:84%;object-fit:contain;pointer-events:none}
${ie} .ts-cell i{position:absolute;right:3px;top:1px;color:#F2F3F5;font:700 10px/13px var(--lg-font)!important;font-style:normal;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000;pointer-events:none}
${ie} .ts-cell em{position:absolute;left:2px;right:2px;bottom:2px;overflow:hidden;white-space:nowrap;border-radius:4px;background:rgba(0,0,0,.66)!important;color:#F2D9A6;
  font:700 9.5px/13px var(--lg-font)!important;font-style:normal;text-align:center;font-variant-numeric:tabular-nums;pointer-events:none}
${ie} .ts-cell em.no{color:#B9BDC4}
/* the price with its coin (money.js moneyTag), sized by the cell: 34 px cells on a sideways phone, 56–66 on a desktop */
${ie} .ts-cell em{left:1px;right:1px}
${ie} .ts-cell em .mny-tag{font-size:clamp(8px,calc(var(--c) * .27),10px)}${ie} .ts-cell em .mny-tag.long{font-size:clamp(7.5px,calc(var(--c) * .23),9.5px);letter-spacing:-.2px}
${ie} .ts-cell em img{width:auto;height:clamp(7px,calc(var(--c) * .2),9px);flex:none;object-fit:contain}
${ie} button{height:36px;min-height:36px;padding:0 16px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#34373C!important;
  box-shadow:none!important;color:#F2F3F5!important;font:500 13px/1 var(--lg-font)!important;white-space:nowrap;filter:none!important;touch-action:manipulation}
${ie} button:hover:not(:disabled){background:#3C3F44!important}
${ie} button.go{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important;font-weight:600!important}
${ie} button.go:hover:not(:disabled){background:rgba(230,194,122,.22)!important}
${ie} button.ts-danger{border-color:rgba(229,84,75,.45)!important;background:rgba(229,84,75,.10)!important;color:#FF9B91!important;font-weight:600!important}
${ie} button:disabled{opacity:.4!important;cursor:default}
${ie} .mny{font:600 13px var(--lg-font);font-variant-numeric:tabular-nums}
${ie} .mny-ins{flex:1;min-width:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
${ie} .mny-in{min-width:0;display:flex;align-items:center;gap:6px;height:36px;padding:0 10px;box-sizing:border-box;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:#1F2124}
${ie} .mny-in:focus-within{border-color:rgba(230,194,122,.6)}
${ie} .mny-in:has(input:disabled){opacity:.55}
${ie} .mny-in input{flex:1;width:100%!important;min-width:0;height:32px;min-height:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;
  box-shadow:none!important;outline:none!important;color:#F2F3F5!important;font:600 13px var(--lg-font)!important;text-align:right;font-variant-numeric:tabular-nums;-moz-appearance:textfield;appearance:textfield}
${ie} .mny-in input::-webkit-inner-spin-button,${ie} .mny-in input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
${ie} .mny-in img{flex:none;height:12px;width:auto}
${ie} .ts-text{flex:1;min-width:0;height:36px;min-height:36px;padding:0 10px!important;box-sizing:border-box;border:1px solid rgba(255,255,255,.12)!important;border-radius:8px!important;
  background:#1F2124!important;box-shadow:none!important;outline:none!important;color:#F2F3F5!important;font:400 13px var(--lg-font)!important}
${ie} .ts-text:focus{border-color:rgba(230,194,122,.6)!important}
${ie} .ts-text:disabled{opacity:.55}
${ie} .ts-row{display:flex;gap:8px;align-items:center;min-width:0}
${ie} .ts-money{display:flex;gap:8px;align-items:center;min-width:0;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
${ie} .ts-kv{display:flex;justify-content:space-between;align-items:center;gap:8px;min-width:0;font:13px/22px var(--lg-font)}
${ie} .ts-kv>span:first-child{color:#B9BDC4;min-width:0}
${ie} .ts-note.bad{color:#FF9B91!important}
${ie} .ts-hint,${ie} .ts-note{margin:0;color:#8C9199!important;font:400 12px/18px var(--lg-font)!important;text-align:left}
${ie} .ts-note{font-size:11.5px!important}
${ie} .ts-btns{display:flex;gap:8px}
${ie} .ts-btns button{flex:1;padding:0 10px!important}
${ie} .ts-btns .go{flex:1.4}
${ie} .ts-btns [data-tb]{display:none}
/* Cửa hiệu */
${Mn} #jxstall{left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;width:min(460px,calc(100vw - 24px))!important;max-width:none!important}
${Mn} #jxstall .jxp-body .ts-banner{margin:0;padding:8px 10px;border:1px solid rgba(230,194,122,.25);border-radius:8px;background:rgba(230,194,122,.10);color:#F2D9A6;font:12.5px/18px var(--lg-font)!important;overflow-wrap:anywhere}
${Mn} #jxstall .jxp-body .ts-room{padding:10px}
${Mn} #jxstall .jxp-body .ts-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${Mn} #jxstall .jxp-body .ts-buy{width:100%;height:40px;min-height:40px}
/* Giao dịch */
${Mn} #jxtrade{left:calc(24px + var(--sa-l,0px))!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translateY(-50%)!important;width:min(400px,calc(100vw - 48px))!important;
  max-width:none!important;height:auto!important;--c:48px}
/* Tách */
${Mn} #ts-split{border:1px solid rgba(255,255,255,.10)!important;border-radius:16px!important;background:#1F2124!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 24px 60px rgba(0,0,0,.55)!important;
  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#F2F3F5!important;font:13px/1.4 var(--lg-font)!important}
${Mn} #ts-split b{color:#F2F3F5!important;font-weight:600}
${Mn} #ts-split input{height:40px;min-height:40px;box-sizing:border-box;border:1px solid rgba(255,255,255,.12)!important;border-radius:8px!important;background:#18191C!important;box-shadow:none!important;
  color:#F2F3F5!important;font:600 16px var(--lg-font)!important;text-align:center;font-variant-numeric:tabular-nums}
${Mn} #ts-split button{flex:1;height:36px;min-height:36px;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#34373C!important;box-shadow:none!important;
  color:#F2F3F5!important;font:500 13px var(--lg-font)!important;filter:none!important}
${Mn} #ts-split button.go{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important;font-weight:600!important}
/* phones, the Giao dịch window beside or under Hành trang: the two offers side by side, the buttons always in sight.
   A money field sets the money when it is left, so the Đặt button makes way */
@media (orientation:landscape) and (max-height:540px),(orientation:portrait) and (max-width:760px){
  ${Mn} #jxtrade .jxp-body{padding:8px!important}
  ${Mn} #jxtrade .jxp-body .ts{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
  ${Mn} #jxtrade .jxp-body .ts-well{padding:8px;gap:6px}
  ${Mn} #jxtrade .jxp-body :is(.ts-btns){grid-column:1 / 3}
  ${Mn} #jxtrade .jxp-body .ts-hint,${Mn} #jxtrade .jxp-body .ts-sec,${Mn} #jxtrade .jxp-body [data-tm]{display:none}
  ${Mn} #jxtrade .jxp-body .ts-btns [data-tb]{display:block}
  ${Mn} #jxtrade .jxp-body .mny-ins{gap:4px}
  ${Mn} #jxtrade .jxp-body .mny-in{height:32px;padding:0 4px;gap:2px}${Mn} #jxtrade .jxp-body .mny-in input{height:28px}${Mn} #jxtrade .jxp-body .mny-in img{height:10px}
  ${Mn} #jxtrade .jxp-body .ts-kv{min-height:32px}
  ${Mn} #jxtrade .jxp-body .ts-btns button{height:36px;min-height:36px;padding:0 4px!important}
}
/* landscape phone (844 × 390): shorter cells, the windows from the top-left corner, two columns where they fit */
@media (orientation:landscape) and (max-height:540px){
  ${Io}{max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))!important;--c:clamp(28px,calc((100dvh - 150px) / 7),40px)}
  ${Io} .jxp-head{height:40px!important}${Io} .jxp-x{top:2px!important}
  ${ie}{padding:8px 10px!important}
  ${ie} .ts{gap:8px}
  ${ie} .ts-well{padding:8px;gap:6px}
  ${ie} button{height:32px;min-height:32px;padding:0 10px!important}
  ${ie} .mny-in{height:32px;padding:0 6px;gap:4px}${ie} .mny-in input{height:28px}${ie} .ts-text{height:32px;min-height:32px}
  ${ie} .ts-grid{gap:4px!important}
  ${Mn} #jxstallm{left:calc(6px + var(--sa-l,0px))!important;top:calc(6px + var(--sa-t,0px))!important;transform:none!important;width:min(700px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)))!important}
  ${Mn} #jxstallm .jxp-body .ts{gap:8px!important}
  ${Mn} #jxstallm .jxp-body .ts-room .ts-hint,${Mn} #jxstallm .jxp-body .ts-note{display:none}
  ${Mn} #jxstallm .jxp-body .ts-col{gap:8px}
  ${Mn} #jxstallm .jxp-body .ts-sel .ts-cell.has{width:44px;height:44px}${Mn} #jxstallm .jxp-body .ts-selt b{font-size:13.5px!important}
  ${Mn} #jxstall{width:min(640px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)))!important}
  ${Mn} #jxstall .jxp-body .ts{display:grid!important;grid-template-columns:auto minmax(0,1fr);align-items:start}
  ${Mn} #jxstall .jxp-body .ts>*{grid-column:2}
  ${Mn} #jxstall .jxp-body .ts>.ts-room{grid-column:1;grid-row:1 / span 4;padding:8px}
  ${Mn} #jxstall .jxp-body .ts-buy{height:36px;min-height:36px}
  ${Mn} #jxtrade{left:calc(6px + var(--sa-l,0px))!important;top:calc(6px + var(--sa-t,0px))!important;transform:none!important;width:clamp(320px,calc(100vw - 431px - var(--sa-l,0px) - var(--sa-r,0px)),413px)!important;
    --c:clamp(24px,calc((100dvh - 212px - var(--sa-t,0px) - var(--sa-b,0px)) / 5),36px)}
  ${Mn} #jxtrade .jxp-body .ts-grid{gap:4px!important}
}
/* portrait phone (390 × 844): bottom sheets, one column */
@media (orientation:portrait) and (max-width:760px){
  ${Io}{left:0!important;right:0!important;top:auto!important;bottom:0!important;transform:none!important;width:100%!important;max-width:none!important;height:auto!important;
    max-height:88dvh!important;border-radius:16px 16px 0 0!important;padding-bottom:env(safe-area-inset-bottom,0px);--c:clamp(40px,calc((100vw - 84px) / 5),56px)}
  ${ie}{padding:10px 12px!important}
  /* Cửa hiệu: the 7 rows of cells shrink with the screen's height, so the info and Mua stay in the sheet (a phone in Safari
     is ~664 px tall: Mua sat 70 px under the sheet's bottom, Thinh 2026-11-10 "nút mua bị che"); Mua sticks to the bottom if
     the sheet still scrolls */
  ${Mn} #jxstall{--c:clamp(32px,min(calc((100vw - 84px) / 5),calc((88dvh - 330px) / 7)),56px)}
  ${Mn} #jxstall .jxp-body .ts-buy{position:sticky;bottom:0;z-index:1}
  ${Mn} #jxstallm .jxp-body .ts{display:flex!important;flex-direction:column}
  ${Mn} #jxtrade{--c:clamp(28px,calc((100vw - 84px) / 8),34px)}
  ${Mn} #jxtrade .jxp-body .ts-grid{gap:4px!important}
}

/* Original PC structure: 5x7 room, advert, then one compact action row. */
${Mn} #jxstallm#jxstallm{width:320px;height:548px;max-height:none!important;overflow:hidden!important;display:flex;flex-direction:column}
${Mn} #jxstallm#jxstallm[hidden]{display:none!important}
${Mn} #jxstallm#jxstallm>.jxp-head{flex:0 0 var(--stall-head,40px)!important;height:var(--stall-head,40px)!important;padding:0 38px 0 10px!important;gap:6px!important}
${Mn} #jxstallm#jxstallm .jxp-head>b{font-size:14px!important}
${Mn} #jxstallm#jxstallm .ts-hico{width:18px;height:18px}
${Mn} #jxstallm#jxstallm .ts-chip{font-size:10px!important;padding:1px 5px}
${Mn} #jxstallm#jxstallm .jxp-x{top:3px!important;right:4px!important;width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important}
${Mn} #jxstallm#jxstallm>.jxp-body{flex:1;min-height:0;height:auto!important;padding:var(--stall-pad,10px)!important;box-sizing:border-box;overflow:hidden!important}
${Mn} #jxstallm#jxstallm .ts{height:100%;min-height:0;display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) auto auto;gap:var(--stall-gap,6px)!important}
${Mn} #jxstallm#jxstallm .ts>*{grid-column:1!important;grid-row:auto!important}
${Mn} #jxstallm#jxstallm .ts-room{grid-column:1!important;grid-row:auto!important;min-height:0;display:flex;flex-direction:column;gap:var(--stall-gap,6px);padding:0;border:0!important;border-radius:0!important;background:none!important;overflow:hidden!important}
${Mn} #jxstallm#jxstallm .ts-hd{height:16px;flex:none}
${Mn} #jxstallm#jxstallm .ts-sec{font-size:10px!important;letter-spacing:0}
${Mn} #jxstallm#jxstallm .ts-cnt{font-size:11px!important}
${Mn} #jxstallm#jxstallm .ts-grid{flex:none;gap:var(--stall-gap,6px)!important;align-self:center}
${Mn} #jxstallm#jxstallm .ts-cell{border-radius:4px!important;padding:2px!important}
${Mn} #jxstallm#jxstallm .ts-cell:focus-visible{outline:2px solid #e6c27a!important;outline-offset:-2px}
${Mn} #jxstallm#jxstallm .ts-adv{display:flex;gap:var(--stall-gap,6px);min-width:0}
${Mn} #jxstallm#jxstallm .ts-text{height:var(--stall-control,30px)!important;min-height:var(--stall-control,30px)!important;padding:0 7px!important;font-size:12px!important;border-radius:4px!important}
${Mn} #jxstallm#jxstallm button{height:var(--stall-control,32px)!important;min-height:var(--stall-control,32px)!important;padding:0 8px!important;font-size:12px!important;border-radius:4px!important}
${Mn} #jxstallm#jxstallm .ts-act{display:flex;gap:var(--stall-gap,6px);margin:0;padding:0;position:static;background:none}
${Mn} #jxstallm#jxstallm .ts-act button{flex:1;min-width:0}
${Mn} #jxstallm#jxstallm .ts-act [data-mgo],${Mn} #jxstallm#jxstallm .ts-act [data-mstop]{flex:1.5}
${Mn} #jxstallm .ts-cell.drag-over{outline:2px solid #e6c27a!important;background:#4b4230!important}
#jxstall-price-shade{position:fixed;inset:0;z-index:10060;background:#0005;display:grid;place-items:center}
#jxstall-price-shade[hidden]{display:none!important}
${Mn} #jxstall-price#jxstall-price{position:fixed!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;width:min(360px,calc(100vw - 24px))!important;max-height:calc(100dvh - 24px)!important;z-index:10061;overflow:auto!important}
${Mn} #jxstall-price .ts{gap:10px}
${Mn} #jxstall-price .ts-sel{display:flex;align-items:center;gap:10px}
${Mn} #jxstall-price .ts-sel>.ts-cell{width:48px;height:48px;flex:none}
${Mn} #jxstall-price .ts-selt{display:flex;flex-direction:column;min-width:0;gap:4px}
${Mn} #jxstall-price .ts-selt b{overflow-wrap:anywhere}
${Mn} #jxstall-price .ts-selt span{color:#b9bdc4;font-size:12px}
${Mn} #jxstall-price .ts-money .mny-ins{width:100%}
${Mn} #jxstall-price .ts-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
${Mn} #jxstall-price input{font-size:16px!important}
html[data-input="touch"] body #jxstallm#jxstallm#jxstallm .ts-text{font-size:16px!important}
${Mn} #jxstall .ts-confirm-panel{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:12px;padding:10px;overflow:auto;overscroll-behavior:contain}
${Mn} #jxstall .ts-confirm-item{display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #716344;border-radius:10px;background:#18191c}
${Mn} #jxstall .ts-confirm-item>img{width:54px;height:54px;object-fit:contain;flex:none}
${Mn} #jxstall .ts-confirm-item b{overflow-wrap:anywhere;color:#f2d9a6;font:600 15px/1.35 var(--lg-font)}
${Mn} #jxstall .ts-confirm-panel h3,${Mn} #jxstall .ts-confirm-panel p{margin:0}
${Mn} #jxstall .ts-confirm-panel .ts-btns{position:sticky;bottom:0;margin-top:auto;padding-top:8px;background:#202225}
${Mn} #jxstall .ts-buy-error{color:#ffb3a8;padding:8px;border:1px solid #985950;border-radius:6px;background:#382624;overflow-wrap:anywhere}
`;
var gd = (i) => {
  let n = String(i?.message || i || "");
  return (
    {
      NOT_LOCKED: "Hãy khóa giao dịch trước",
      NOT_ENOUGH_MONEY: "Không đủ ngân lượng",
      BAD_COUNT: "Số lượng tách không hợp lệ",
      CANNOT_SPLIT: "Vật phẩm này không thể tách",
      BAG_FULL: "Hành trang đã đầy",
      STALL_FULL: "Rương hàng bán đã đầy",
      TRADE_FULL: "Ô giao dịch đã đầy",
      ALREADY_OFFERED: "Vật phẩm đã đặt vào giao dịch",
    }[n] || n
  );
};
function y4(i, n, t = 5, e = 7) {
  let o = n <= 450,
    a = o ? 32 : 40,
    r = o ? 6 : 10,
    l = o ? 4 : 6,
    d = o ? 28 : 32,
    s = n - a - r * 2 - 16 - l * 3 - d * 2,
    p = Math.max(
      1,
      Math.floor(
        Math.min(64, (i - r * 2 - l * (t - 1)) / t, (s - l * (e - 1)) / e),
      ),
    );
  return {
    compact: o,
    head: a,
    pad: r,
    gap: l,
    control: d,
    cell: p,
  };
}
function pm({
  frame,
  send,
  getState,
  text,
  escape: o,
  icon,
  itemTip = () => {},
  hideTip = () => {},
  toast,
  openBag,
}) {
  installMoneyStyles();
  let p = document.createElement("style");
  p.id = "trade-stall-style";
  p.textContent = b4;
  document.head.appendChild(p);
  let h = (it, Et = {}) =>
      Promise.resolve(send(it, Et)).catch((Ft) => {
        toast?.(gd(Ft));
        throw Ft;
      }),
    g = (it) => it.catch(() => {}),
    u = (it) => {
      let Et = it && icon(it);
      return Et ? `<img src="${Et}" alt="">` : "";
    },
    c = (it) => o(text(it?.name || "").replace(/<[^>]*>/g, "")),
    m = (it, Et, Ft, Wt, Gt = () => "", nn = -1) =>
      Array.from(
        {
          length: Et * Ft,
        },
        (Yt, Qt) => {
          let zt = it.find((rn) => rn.pos === Qt);
          return `<div class="ts-cell ${zt ? "has" : ""} ${Qt === nn ? "on" : ""}" ${Wt(Qt, zt)}>${u(zt)}${zt?.n > 1 ? `<i>${zt.n}</i>` : ""}${Gt(zt)}</div>`;
        },
      ).join(""),
    f = (it, Et, Ft = false, Wt = () => "") => {
      let Gt = (Qt, zt) =>
          itemTip(
            {
              ...Qt,
              slot: Qt.slot || "",
            },
            zt,
            Qt.price ? `Giá: ${Da(Qt.price)}` : "",
            Wt(Qt),
          ),
        nn = false,
        Yt = "";
      it.addEventListener("pointerover", (Qt) => {
        if (Qt.pointerType !== "mouse") return;
        let zt = Qt.target.closest(".ts-cell.has"),
          rn = zt && Et(zt);
        if (rn) {
          Gt(rn, zt);
        }
      });
      it.addEventListener("pointerout", (Qt) => {
        let zt = Qt.target.closest(".ts-cell.has");
        if (
          Qt.pointerType === "mouse" &&
          zt &&
          !zt.contains(Qt.relatedTarget)
        ) {
          hideTip(zt);
        }
      });
      it.addEventListener("pointerdown", (Qt) => {
        nn = Qt.pointerType !== "mouse";
      });
      it.addEventListener("click", (Qt) => {
        if (!nn) return;
        let zt = Qt.target.closest(".ts-cell");
        if (!zt) return;
        let rn = [...zt.attributes]
            .filter((ee) => ee.name.startsWith("data-"))
            .map((ee) => `[${ee.name}="${CSS.escape(ee.value)}"]`)
            .join(""),
          dn =
            (zt.isConnected ? zt : rn && it.querySelector(".ts-cell" + rn)) ||
            zt,
          Sn = dn.classList.contains("has") && Et(dn);
        if (Sn && (Ft ? dn.classList.contains("on") : Yt !== rn)) {
          Gt(Sn, dn);
          Yt = rn;
        } else {
          hideTip();
          Yt = "";
        }
      });
    },
    w = frame("jxtrade", "Giao dịch"),
    x = w.querySelector(".jxp-body"),
    b = null,
    v = "",
    y = null;
  w.querySelector(".jxp-x").onclick = () => g(h("tradeCancel"));
  function k() {
    let it = getState()?.trade;
    if (!it || w.hidden) return;
    let Et = JSON.stringify([
      it,
      !!icon({
        g: 2,
        d: 2,
        p: 7,
      }),
    ]);
    if (Et === v) return;
    v = Et;
    let Ft = (zt) =>
        zt.confirmed
          ? '<small class="ts-state lk">Đã xác nhận</small>'
          : zt.locked
            ? '<small class="ts-state lk">Đã khóa</small>'
            : '<small class="ts-state">Chưa khóa</small>',
      Wt = (zt, rn) =>
        `<div class="ts-grid" style="--cols:${it.cols}">${m(zt.items, it.cols, it.rows, (dn, Sn) => `data-ts="${rn ? "mine" : "theirs"}" data-pos="${dn}"`)}</div>`,
      mine = it.mine,
      theirs = it.theirs,
      Yt = x.contains(document.activeElement)
        ? document.activeElement.name
        : "",
      Qt = /^money-/.test(Yt || "");
    x.innerHTML = `<div class="ts">
      <div class="ts-well ts-side ${theirs.locked ? "ok" : ""}"><div class="ts-hd"><b class="ts-who">${o(it.partner.name)}</b>${Ft(theirs)}</div>${Wt(theirs, false)}
        <div class="ts-kv"><span>Ngân lượng</span>${renderMoney(theirs.money)}</div></div>
      <div class="ts-well ts-side ${mine.locked ? "ok" : ""}"><div class="ts-hd"><b class="ts-who">Bạn</b>${Ft(mine)}</div>${Wt(mine, true)}
        <span class="ts-sec">Ngân lượng</span><div class="ts-money">${renderMoneyInputs(
          "money",
          y ?? mine.money,
          {
            disabled: mine.locked,
          },
        )}
          <button type="button" data-tm ${mine.locked ? "disabled" : ""}>Đặt</button></div></div>
      <div class="ts-btns"><button type="button" data-tb>Túi đồ</button><button type="button" data-tl ${mine.locked ? "disabled" : ""}>Khóa</button>
        <button type="button" class="go" data-tc ${!mine.locked || mine.confirmed || !theirs.locked ? "disabled" : ""}>Giao dịch</button><button type="button" data-tx>Hủy</button></div>
      <p class="ts-hint">${mine.locked ? (theirs.locked ? "Cả hai đã khóa: bấm Giao dịch để hoàn tất." : "Chờ đối phương khóa giao dịch.") : 'Bấm "Đặt vào" trong Hành trang để đưa vật phẩm vào · nhấp đúp để lấy lại · khóa khi xong.'}</p></div>`;
    if (Qt) {
      x.querySelector(`[name="${Yt}"]`)?.focus();
    }
  }
  let C = () => {
    let it = readMoneyInputs(x, "money");
    g(
      h("tradeMoney", {
        amount: it,
      }).then(() => {
        if (y === it) {
          y = null;
        }
      }),
    );
  };
  x.addEventListener("input", (it) => {
    if (/^money-/.test(it.target.name)) {
      y = readMoneyInputs(x, "money");
    }
  });
  x.addEventListener("change", (it) => {
    if (/^money-/.test(it.target.name) && !getState()?.trade?.mine.locked) {
      C();
    }
  });
  x.addEventListener("click", (it) => {
    let Et = it.target.closest(
      "[data-tb],[data-tm],[data-tl],[data-tc],[data-tx]",
    );
    if (Et) {
      if (Et.dataset.tb !== void 0) {
        let fbagElement = document.getElementById("fbag");
        if (fbagElement && !fbagElement.hidden) {
          fbagElement.querySelector("[data-close]")?.click();
        } else {
          openBag?.();
        }
        return;
      }
      if (Et.dataset.tm !== void 0) C();
      else if (Et.dataset.tl !== void 0) {
        let Ft = y != null ? Math.max(0, Math.floor(Number(y) || 0)) : null;
        g(
          (Ft != null && Ft !== getState()?.trade?.mine.money
            ? h("tradeMoney", {
                amount: Ft,
              })
            : Promise.resolve()
          ).then(() => {
            y = null;
            return h("tradeLock");
          }),
        );
      } else
        Et.dataset.tc !== void 0 ? g(h("tradeConfirm")) : g(h("tradeCancel"));
    }
  });
  x.addEventListener("dblclick", (it) => {
    let Et = it.target.closest('[data-ts="mine"].has');
    if (Et) {
      hideTip();
      g(
        h("tradeTake", {
          pos: Number(Et.dataset.pos),
        }),
      );
    }
  });
  f(x, (it) => {
    let Et = getState()?.trade;
    return (
      Et &&
      Et[it.dataset.ts]?.items.find((Ft) => Ft.pos === Number(it.dataset.pos))
    );
  });
  function T(it) {
    document.getElementById("ts-split")?.remove();
    if (!it) {
      toast?.("Chọn một chồng vật phẩm trong Hành trang rồi bấm Tách");
      return;
    }
    if (!((it.n || 1) > 1)) {
      toast?.(gd("CANNOT_SPLIT"));
      return;
    }
    let Et = document.createElement("div");
    Et.id = "ts-split";
    Et.innerHTML = `<div>Tách <b>${c(it)}</b> (có ${it.n})</div><input type="number" min="1" max="${it.n - 1}" value="1" inputmode="numeric" aria-label="Số lượng tách">
      <div class="row"><button type="button" class="go" data-y>Đồng ý</button><button type="button" data-n>Hủy</button></div>`;
    let Ft = Et.querySelector("input"),
      Wt = () => {
        let Gt = Math.floor(Number(Ft.value));
        if (!(Gt >= 1 && Gt < it.n)) {
          toast?.(gd("BAD_COUNT"));
          return;
        }
        Et.remove();
        g(
          h("splitItem", {
            item: it.idx,
            count: Gt,
            to: -1,
          }),
        );
      };
    Et.querySelector("[data-y]").onclick = Wt;
    Et.querySelector("[data-n]").onclick = () => Et.remove();
    Ft.onkeydown = (Gt) => {
      if (Gt.key === "Enter") {
        Wt();
      }
      if (Gt.key === "Escape") {
        Et.remove();
      }
      Gt.stopPropagation();
    };
    for (let Gt of ["pointerdown", "pointerup", "mousedown", "touchstart"])
      Et.addEventListener(Gt, (nn) => nn.stopPropagation());
    document.body.appendChild(Et);
    Ft.select();
  }
  let $ = frame("jxstallm", "Bày bán"),
    M = $.querySelector(".jxp-body"),
    E = "",
    S = -1,
    P = null,
    q = "",
    N = false,
    D = "",
    V = false,
    ft = () => document.getElementById("fbag"),
    Q = 0,
    X = false,
    lt = null,
    jt = (it, Et, Ft) => {
      if (it.style.getPropertyValue(Et) !== Ft) {
        it.style.setProperty(Et, Ft, "important");
      }
    };
  function _t(it) {
    if (lt) {
      for (let [Et, Ft] of Object.entries(lt.applied))
        if (it.style.getPropertyValue(Et) === Ft) {
          let [Wt, Gt] = lt.original[Et];
          if (Wt) {
            it.style.setProperty(Et, Wt, Gt);
          } else {
            it.style.removeProperty(Et);
          }
        }
      lt = null;
    }
  }
  function st() {
    Q = 0;
    let it = ft(),
      Et = !$.hidden && it && !it.hidden;
    document.body.classList.toggle("jxstall-pair", !!Et);
    if (it && (!Et || innerWidth > innerHeight)) {
      _t(it);
    }
    if ($.hidden) {
      ct();
      return;
    }
    let Ft = getComputedStyle(document.documentElement),
      Wt = (kn) => parseFloat(Ft.getPropertyValue("--s" + kn)) || 0,
      Gt = Wt("l") + 8,
      nn = Wt("t") + 8,
      Yt = innerWidth - Wt("r") - 8,
      Qt = innerHeight - Wt("b") - 8,
      zt,
      rn,
      dn = 1,
      Sn,
      ee;
    if (Et && innerWidth > innerHeight) {
      let kn = it.getBoundingClientRect();
      dn = kn.width / it.offsetWidth;
      if (!(dn > 0)) return;
      zt = Math.min(it.offsetWidth, (kn.left - Gt) / dn - 12);
      rn = kn.height / dn;
      Sn = kn.left - (zt + 12) * dn;
      ee = kn.top;
    } else if (Et) {
      zt = Math.min(it.offsetWidth, Yt - Gt);
      rn = Math.min(380, (Qt - nn) * 0.42);
      Sn = (innerWidth - zt) / 2;
      ee = nn;
      let kn = {
        left: Sn + "px",
        right: "auto",
        top: ee + rn + 8 + "px",
        bottom: "auto",
        width: zt + "px",
        height: Math.max(1, Qt - ee - rn - 8) + "px",
        transform: "none",
      };
      if (!lt) {
        lt = {
          original: Object.fromEntries(
            Object.keys(kn).map((Zn) => [
              Zn,
              [it.style.getPropertyValue(Zn), it.style.getPropertyPriority(Zn)],
            ]),
          ),
          applied: {},
        };
      }
      for (let [Zn, On] of Object.entries(kn)) jt(it, Zn, On);
      lt.applied = Object.fromEntries(
        Object.keys(kn).map((Zn) => [Zn, it.style.getPropertyValue(Zn)]),
      );
    } else
      ((zt = Math.min(Et ? it.offsetWidth : 335, Yt - Gt)),
        (rn = Math.min(548, Qt - nn)),
        (Sn = Et
          ? Math.max(Gt, it.getBoundingClientRect().left - zt - 12)
          : (innerWidth - zt) / 2),
        (ee = nn));
    let Un = y4(zt, rn, getState()?.stall?.cols, getState()?.stall?.rows);
    for (let [kn, Zn] of Object.entries({
      position: "fixed",
      left: Sn + "px",
      top: ee + "px",
      right: "auto",
      bottom: "auto",
      width: zt + "px",
      height: rn + "px",
      "max-height": "none",
      "transform-origin": "0 0",
      transform: "scale(" + dn + ")",
    }))
      jt($, kn, Zn);
    for (let [kn, Zn] of Object.entries({
      c: Un.cell,
      "stall-head": Un.head,
      "stall-pad": Un.pad,
      "stall-gap": Un.gap,
      "stall-control": Un.control,
    }))
      jt($, "--" + kn, Zn + "px");
    $.classList.toggle("ts-compact", Un.compact);
  }
  let ot = () => {
      if (!Q) {
        Q = requestAnimationFrame(st);
      }
    },
    xt = () => {
      let it = !$.hidden;
      if (it !== X) {
        X = it;
        document.dispatchEvent(new CustomEvent("jxstall-layout"));
      }
      ot();
    };
  new MutationObserver(xt).observe($, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  let I = ft();
  if (I) {
    new MutationObserver(ot).observe(I, {
      attributes: true,
      attributeFilter: ["style", "class", "hidden"],
    });
    if (globalThis.ResizeObserver) {
      new ResizeObserver(ot).observe(I);
    }
  }
  addEventListener("resize", ot);
  let A = (it, Et = -1) => {
    let Ft = getState(),
      Wt = Ft?.stall;
    if (!(
      $.hidden ||
      !Wt ||
      Wt.selling ||
      !Ft.inventory?.some((Gt) => Gt.idx === it)
    )) {
      if (
        Et >= 0 &&
        (!Number.isInteger(Et) ||
          Et >= Wt.cols * Wt.rows ||
          Wt.items.some((Gt) => Gt.pos === Et))
      ) {
        toast?.("Ô bán đã có vật phẩm hoặc không hợp lệ");
        return;
      }
      return g(
        h("stallPut", {
          item: it,
          pos: Et,
        }),
      );
    }
  };
  $.querySelector(".jxp-x").onclick = () => {
    ct();
    $.hidden = true;
    hideTip();
    g(h("stallClose"));
  };
  let B = $.querySelector(".jxp-head"),
    j = document.createElement("span");
  j.className = "ts-chip";
  B.insertAdjacentHTML(
    "afterbegin",
    '<svg class="ts-hico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E6C27A" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11z"/><path d="M5 14v6h14v-6"/></svg>',
  );
  B.querySelector("b").after(j);
  function F() {
    let it = getState()?.stall;
    if (!it || $.hidden) return;
    let Et = JSON.stringify([
      it,
      S,
      !!icon({
        g: 2,
        d: 2,
        p: 7,
      }),
    ]);
    if (Et === E) return;
    E = Et;
    let Ft = it.items.find((nn) => nn.pos === S);
    if (!Ft) {
      S = -1;
    }
    let Wt = document.activeElement?.name,
      Gt = M.contains(document.activeElement);
    j.textContent = it.selling ? "Đang bán" : "Chưa mở";
    j.classList.toggle("on", !!it.selling);
    M.innerHTML = `<div class="ts">
      <div class="ts-room"><div class="ts-hd"><span class="ts-sec">Hàng bán</span><span class="ts-cnt">${it.items.length} / ${it.cols * it.rows}</span></div>
        <div class="ts-grid" style="--cols:${it.cols}" aria-label="Vật phẩm bày bán">${m(
          it.items,
          it.cols,
          it.rows,
          (nn, Yt) =>
            `data-mp="${nn}" ${Yt ? `role="button" tabindex="0" aria-label="Ô ${nn + 1}: ${c(Yt)}"` : ""}`,
          (nn) =>
            nn
              ? `<em class="${nn.price ? "" : "no"}">${nn.price ? renderMoneyTag(nn.price) : "Chưa giá"}</em>`
              : "",
          S,
        )}</div></div>
      <div class="ts-adv"><input id="ts-adv-in" class="ts-text" name="adv" maxlength="32" value="${o(P ?? it.adv)}" placeholder="Lời rao cửa hàng" aria-label="Lời rao cửa hàng" ${it.selling ? "disabled" : ""}>
        <button type="button" data-ma title="Lưu lời rao" ${it.selling ? "disabled" : ""}>Lưu</button></div>
      <div class="ts-act"><button type="button" class="${it.selling ? "ts-danger" : "go"}" ${it.selling ? "data-mstop" : "data-mgo"}>${it.selling ? "Thu dọn" : "Bày bán"}</button>
        <button type="button" data-mprice ${!Ft || it.selling ? "disabled" : ""}>Giá</button><button type="button" data-mt ${!Ft || it.selling ? "disabled" : ""}>Lấy ra</button></div>
      </div>`;
    at();
    ot();
    if (Gt && Wt) {
      let nn = M.querySelector(`[name="${Wt}"]`);
      if (nn) {
        nn.focus();
        try {
          nn.setSelectionRange?.(nn.value.length, nn.value.length);
        } catch {}
      }
    }
  }
  let J = document.createElement("div");
  J.id = "jxstall-price-shade";
  J.hidden = true;
  document.body.appendChild(J);
  let _ = frame("jxstall-price", "Định giá"),
    et = _.querySelector(".jxp-body");
  J.appendChild(_);
  _.setAttribute("role", "dialog");
  _.setAttribute("aria-modal", "true");
  _.setAttribute("aria-label", "Định giá vật phẩm");
  let O = null;
  function ct() {
    if (!N && _.hidden && J.hidden) return;
    N = false;
    D = "";
    _.hidden = true;
    J.hidden = true;
    hideTip();
    let it = O?.isConnected ? O : M.querySelector(`[data-mp="${S}"]`);
    if (!$.hidden) {
      it?.focus({
        preventScroll: true,
      });
    }
    O = null;
  }
  function yt() {
    let it = getState()?.stall;
    if (!(V || it?.selling || !it?.items.some((Et) => Et.pos === S))) {
      hideTip();
      N = true;
      D = "";
      O = M.querySelector(`[data-mp="${S}"]`);
      J.hidden = false;
      _.hidden = false;
      at();
      et.querySelector("input")?.focus({
        preventScroll: true,
      });
    }
  }
  function at() {
    if (!N) return;
    let it = getState()?.stall,
      Et = it?.items.find((nn) => nn.pos === S);
    if (!Et || it.selling || $.hidden) {
      ct();
      return;
    }
    let Ft = JSON.stringify([Et, it.tax, V]);
    if (Ft === D) return;
    D = Ft;
    let Wt = _.contains(document.activeElement) && document.activeElement.name,
      Gt = q !== "" ? q : Et.price || 0;
    et.innerHTML = `<div class="ts"><div class="ts-sel"><div class="ts-cell has">${u(Et)}</div><div class="ts-selt"><b>${c(Et)}</b><span>Số lượng ${Et.n || 1} · Giá cho cả chồng</span></div></div>
      <div class="ts-money">${renderMoneyInputs("price", Gt, {
        disabled: V,
      })}</div>
      <div class="ts-kv"><span>Giá bán gồm thuế ${it.tax}%</span><span data-price-total>${renderMoney(Gt + Math.trunc((Gt * it.tax) / 100))}</span></div>
      <div class="ts-two"><button type="button" data-price-take ${V ? "disabled" : ""}>Lấy ra</button><button type="button" class="go" data-mr ${V ? "disabled" : ""}>${V ? "Đang lưu…" : "Đặt giá"}</button></div></div>`;
    if (!V) {
      (
        (Wt && et.querySelector(`[name="${Wt}"]`)) ||
        et.querySelector("input")
      )?.focus({
        preventScroll: true,
      });
    }
  }
  function tt() {
    let it = getState()?.stall,
      Et = S,
      Ft = readMoneyInputs(et, "price");
    if (!(V || it?.selling || !it?.items.some((Wt) => Wt.pos === Et))) {
      if (!Number.isSafeInteger(Ft) || Ft <= 0) {
        toast?.("Nhập giá bán hợp lệ lớn hơn 0");
        return;
      }
      V = true;
      at();
      g(
        h("stallPrice", {
          pos: Et,
          price: Ft,
        })
          .then(() => {
            q = "";
            ct();
          })
          .finally(() => {
            V = false;
            at();
          }),
      );
    }
  }
  function Y() {
    let it = getState()?.stall;
    if (V || it?.selling || !it?.items.some((Ft) => Ft.pos === S)) return;
    let Et = S;
    hideTip();
    g(
      h("stallTake", {
        pos: Et,
        to: -1,
      }).then(() => {
        S = -1;
        ct();
        E = "";
        F();
      }),
    );
  }
  _.querySelector(".jxp-x").onclick = () => {
    if (!V) {
      ct();
    }
  };
  J.addEventListener("click", (it) => {
    if (it.target === J && !V) {
      ct();
    }
  });
  addEventListener(
    "keydown",
    (it) => {
      if (N && it.key === "Escape") {
        it.preventDefault();
        it.stopPropagation();
        if (!V) {
          ct();
        }
      }
    },
    true,
  );
  _.addEventListener("keydown", (it) => {
    if (it.key === "Escape")
      (it.preventDefault(), it.stopPropagation(), V || ct());
    else if (it.key === "Enter" && it.target.matches("input"))
      (it.preventDefault(), it.stopPropagation(), tt());
    else if (it.key === "Tab") {
      let Et = [
          ..._.querySelectorAll("button:not(:disabled),input:not(:disabled)"),
        ],
        Ft = Et.indexOf(document.activeElement);
      if (it.shiftKey && Ft <= 0) {
        it.preventDefault();
        Et.at(-1)?.focus();
      } else {
        if (!it.shiftKey && Ft === Et.length - 1) {
          it.preventDefault();
          Et[0]?.focus();
        }
      }
    }
  });
  et.addEventListener("input", (it) => {
    if (/^price-/.test(it.target.name)) {
      q = readMoneyInputs(et, "price");
      let Et = getState()?.stall?.tax || 0;
      et.querySelector("[data-price-total]").innerHTML = renderMoney(
        q + Math.trunc((q * Et) / 100),
      );
    }
  });
  et.addEventListener("click", (it) => {
    if (it.target.closest("[data-mr]")) {
      tt();
    } else {
      if (it.target.closest("[data-price-take]")) {
        Y();
      }
    }
  });
  M.addEventListener("input", (it) => {
    if (it.target.name === "adv") {
      P = it.target.value;
    }
  });
  M.addEventListener("keydown", (it) => {
    if (["Enter", " "].includes(it.key) && it.target.matches("[data-mp]")) {
      it.preventDefault();
      it.stopPropagation();
      it.target.click();
    }
  });
  M.addEventListener("click", (it) => {
    let Et = it.target.closest(
      "[data-mp],[data-ma],[data-mprice],[data-mt],[data-mgo],[data-mstop]",
    );
    if (!Et) return;
    let dataset = Et.dataset,
      Wt = getState()?.stall;
    if (dataset.mp !== void 0) {
      let Gt = Number(dataset.mp);
      S = Wt?.items.some((nn) => nn.pos === Gt) ? Gt : -1;
      q = "";
      E = "";
      F();
      if (S >= 0) {
        yt();
      }
      return;
    }
    if (dataset.mprice !== void 0) yt();
    else if (dataset.ma !== void 0)
      g(
        h("stallAdv", {
          text: M.querySelector("[name=adv]").value,
        }).then(() => {
          P = null;
        }),
      );
    else if (dataset.mt !== void 0) Y();
    else if (dataset.mgo !== void 0) {
      let Gt = M.querySelector("[name=adv]")?.value ?? "";
      g(
        (P != null && Gt !== Wt?.adv
          ? h("stallAdv", {
              text: Gt,
            })
          : Promise.resolve()
        ).then(() => {
          P = null;
          return h("stallStart");
        }),
      );
    } else dataset.mstop !== void 0 && g(h("stallStop"));
  });
  f(
    M,
    (it) =>
      N
        ? null
        : getState()?.stall?.items.find(
            (Et) => Et.pos === Number(it.dataset.mp),
          ),
    true,
  );
  let L = frame("jxstall", "Cửa hiệu"),
    K = L.querySelector(".jxp-body"),
    kt = "",
    Bt = -1,
    Nt = null,
    ht = null,
    Kt = null,
    $t = "",
    Ct = (it) => JSON.stringify(it),
    Ot = (it) => getState()?.player?.cash || 0,
    Z = (it) => renderMoney(it.price),
    nt = (it) => renderMoney(Ot(it));
  L.querySelector(".jxp-x").onclick = () => {
    L.hidden = true;
    ht = null;
    $t = "";
    kt = "";
    hideTip();
    g(h("stallLeave"));
  };
  function R() {
    let it = getState()?.stallShop;
    if (!it || L.hidden) return;
    let Et = ht && it.items.find((Yt) => Yt.pos === ht.item.pos);
    if (ht && !Kt && (it.owner.id !== ht.owner || !Et || Ct(Et) !== ht.stamp)) {
      ht = null;
      $t = "Vật phẩm hoặc giá đã thay đổi. Hãy chọn lại món cần mua.";
    }
    let Ft = JSON.stringify([
      it,
      Bt,
      getState()?.player?.cash,
      getState()?.knb,
      ht,
      !!Kt,
      $t,
      !!icon({
        g: 2,
        d: 2,
        p: 7,
      }),
    ]);
    if (Ft === kt) return;
    kt = Ft;
    L.querySelector(".jxp-head b").textContent = `Cửa hiệu ${it.owner.name}`;
    if (ht) {
      let item = ht.item,
        Qt = item.price > Ot(item);
      K.innerHTML = `<div class="ts-confirm-panel" role="group" aria-label="Xác nhận mua vật phẩm" aria-busy="${!!Kt}"><h3>Xác nhận mua</h3>
        <div class="ts-confirm-item">${u(item)}<b>${c(item)}${item.n > 1 ? ` ×${item.n}` : ""}</b></div>
        <div class="ts-well"><div class="ts-kv"><span>Tổng giá</span>${Z(item)}</div><div class="ts-kv"><span>Bạn có</span>${nt(item)}</div></div>
        <p class="ts-hint">Mua toàn bộ số lượng đang bày ở ô này.</p>${Qt ? '<p class="ts-note bad">Không đủ tiền để mua vật phẩm này.</p>' : ""}
        ${$t ? `<p class="ts-buy-error" role="alert">${o($t)}</p>` : ""}
        <p role="status">${Kt ? "Đang mua…" : ""}</p><div class="ts-btns"><button type="button" data-sbuy-cancel ${Kt ? "disabled" : ""}>Quay lại</button><button type="button" class="go" data-sbuy-confirm ${Kt || Qt ? "disabled" : ""}>${Kt ? "Đang mua…" : "Xác nhận mua"}</button></div></div>`;
      return;
    }
    let Wt = it.items.find((Yt) => Yt.pos === Bt);
    if (!Wt) {
      Bt = -1;
    }
    let Gt = getState().player.cash || 0,
      nn = Wt && Wt.price > Gt;
    K.innerHTML = `<div class="ts">${it.adv ? `<p class="ts-banner">${o(it.adv)}</p>` : ""}
      <div class="ts-well ts-room"><div class="ts-grid" style="--cols:${it.cols}">${m(
        it.items,
        it.cols,
        it.rows,
        (Yt) => `data-sp="${Yt}"`,
        (Yt) => (Yt ? `<em>${renderMoneyTag(Yt.price)}</em>` : ""),
        Bt,
      )}</div></div>
      <div class="ts-well">${Wt ? `<div class="ts-kv"><span class="ts-nm">${c(Wt)}${Wt.n > 1 ? ` ×${Wt.n}` : ""}</span>${renderMoney(Wt.price)}</div>` : '<p class="ts-hint">Chọn vật phẩm để mua.</p>'}
        <div class="ts-kv"><span>Bạn có</span>${renderMoney(Gt)}</div>${nn ? '<p class="ts-note bad">Không đủ ngân lượng</p>' : ""}</div>
      ${$t ? `<p class="ts-buy-error" role="alert">${o($t)}</p>` : ""}
      <button type="button" class="go ts-buy" data-sbuy ${Wt && !nn && !Kt ? "" : "disabled"}>${Kt ? "Đang mua…" : "Mua"}</button></div>`;
  }
  K.addEventListener("click", (it) => {
    let Et = it.target.closest(
      "[data-sp],[data-sbuy],[data-sbuy-confirm],[data-sbuy-cancel]",
    );
    if (!Et) return;
    let Ft = getState()?.stallShop;
    if (Ft) {
      if (Et.dataset.sbuyCancel !== void 0) {
        if (!Kt) {
          ht = null;
          $t = "";
          kt = "";
          R();
        }
        return;
      }
      if (Et.dataset.sbuyConfirm !== void 0) {
        U();
        return;
      }
      if (!Kt) {
        if (Et.dataset.sp !== void 0) {
          let Wt = Number(Et.dataset.sp);
          Bt = Ft.items.some((Gt) => Gt.pos === Wt) && Bt !== Wt ? Wt : -1;
          kt = "";
          R();
          return;
        }
        dt(Bt);
      }
    }
  });
  function dt(it, Et = getState()?.stallShop?.owner.id) {
    if (Kt) return;
    let Ft = getState()?.stallShop,
      Wt = Ft?.items.find((Gt) => Gt.pos === it);
    if (!(!Wt || Ft.owner.id !== Et)) {
      if (Wt.price > Ot(Wt)) {
        toast?.("Không đủ tiền để mua vật phẩm này.");
        return;
      }
      ht = {
        owner: Ft.owner.id,
        item: {
          ...Wt,
        },
        stamp: Ct(Wt),
      };
      $t = "";
      hideTip();
      kt = "";
      R();
    }
  }
  async function U() {
    if (!ht || Kt) return;
    let it = ht,
      Et = getState()?.stallShop,
      Ft = Et?.items.find((Wt) => Wt.pos === it.item.pos);
    if (!Ft || Et.owner.id !== it.owner || Ct(Ft) !== it.stamp) {
      ht = null;
      $t = "Vật phẩm hoặc giá đã thay đổi. Hãy chọn lại món cần mua.";
      kt = "";
      R();
      return;
    }
    if (Ft.price > Ot(Ft)) {
      $t = "Không đủ tiền để mua vật phẩm này.";
      kt = "";
      R();
      return;
    }
    Kt = it;
    $t = "";
    kt = "";
    R();
    try {
      await h("stallBuy", {
        owner: it.owner,
        pos: it.item.pos,
        price: it.item.price,
      });
      if (ht === it) {
        ht = null;
        Bt = -1;
        $t = "";
      }
      toast?.(
        `Đã mua ${text(it.item.name).replace(/<[^>]*>/g, "")}${it.item.n > 1 ? ` ×${it.item.n}` : ""}.`,
      );
    } catch (error) {
      if (ht === it) {
        $t = gd(error);
      }
    } finally {
      Kt = null;
      kt = "";
      R();
    }
  }
  f(
    K,
    (it) =>
      getState()?.stallShop?.items.find(
        (Et) => Et.pos === Number(it.dataset.sp),
      ),
    true,
    (it) =>
      `<button type="button" class="tip-buy" data-ts-buy="${it.pos}" data-ts-owner="${getState()?.stallShop?.owner.id}" ${it.price > Ot(it) ? 'disabled title="Không đủ ngân lượng"' : ""}>Mua</button>`,
  );
  document.addEventListener("click", (it) => {
    let Et = it.target.closest?.("#itemtip [data-ts-buy]");
    if (Et && !Et.disabled) {
      dt(Number(Et.dataset.tsBuy), Number(Et.dataset.tsOwner));
    }
  });
  function vt(it) {
    let Et = it?.trade?.id || null;
    if (Et !== b) {
      b = Et;
      v = "";
      y = null;
      w.hidden = !Et;
      if (Et) {
        openBag?.();
      } else {
        hideTip();
      }
    }
    k();
    if (it?.stall) {
      if ($.hidden) {
        $.hidden = false;
        E = "";
        openBag?.();
      }
      F();
    } else {
      if (!$.hidden) {
        ct();
        $.hidden = true;
      }
    }
    let Ft = it?.stallShop?.owner.id ?? null;
    if (Ft !== Nt) {
      Nt = Ft;
      kt = "";
      Bt = -1;
      ht = null;
      $t = "";
      L.hidden = Ft == null;
    }
    R();
    xt();
  }
  return {
    sync: vt,
    puts: () => !!b || !$.hidden,
    put: (it) =>
      b
        ? g(
            h("tradePut", {
              item: it,
              pos: -1,
            }),
          )
        : $.hidden
          ? void 0
          : A(it),
    putAt: A,
    split: T,
    openStall: () => g(h("stallOpen")),
    apply: (it) =>
      g(
        h("tradeApply", {
          target: it,
        }),
      ),
    browse: (it) =>
      g(
        h("stallBrowse", {
          owner: it,
        }),
      ),
    isOpen: () => !w.hidden || !$.hidden || !L.hidden,
  };
}
var Pi = {};
var d1 = false;
var Av = (i) => (/^(2,14|1,6),\d+$/.test(i) ? i.replace(/\d+$/, "1") : i);
var vr = fetch("/assets/icons.json")
  .then((i) => i.json())
  .then((i) => {
    Pi = new Proxy(i, {
      get: (n, t) => (typeof t == "string" && !(t in n) ? n[Av(t)] : n[t]),
    });
    d1 = true;
  })
  .catch(() => {});
var Fo = (i) => `/assets/icons/hd/${i}.webp`;
var $s = new Map();
var Bv = 240;
function Cs(i) {
  let n = i.filter((o) => o && !$s.has(o) && $s.set(o, null));
  if (!n.length) return;
  let t = (o) =>
      globalThis.requestIdleCallback
        ? requestIdleCallback(o, {
            timeout: 1500,
          })
        : setTimeout(o, 200),
    e = () => {
      for (let o of n.splice(0, 8)) {
        let image = new Image();
        image.decoding = "async";
        image.fetchPriority = "low";
        image.src = o;
        $s.set(o, image);
      }
      for (let o of $s.keys()) {
        if ($s.size <= Bv) break;
        $s.delete(o);
      }
      if (n.length) {
        t(e);
      }
    };
  t(e);
}
var weakMap = new WeakMap();
var vh = (i) =>
  i.nodeType === 1
    ? i.localName +
      ":" +
      (i.id ||
        ["data-i", "data-un", "data-pos", "data-wbtab", "data-cat", "data-pg"]
          .map((n) => (i.hasAttribute(n) ? n + "=" + i.getAttribute(n) : ""))
          .filter(Boolean)
          .join("|"))
    : "#" + i.nodeType;
function Ov(i, n) {
  if (n.nodeType !== 1) {
    if (i.nodeValue !== n.nodeValue) {
      i.nodeValue = n.nodeValue;
    }
    return;
  }
  weakMap.delete(i);
  let t = i.getAttribute("value") !== n.getAttribute("value");
  for (let e of Array.from(i.attributes))
    n.hasAttribute(e.name) || i.removeAttribute(e.name);
  for (let e of n.attributes)
    i.getAttribute(e.name) !== e.value && i.setAttribute(e.name, e.value);
  T1(i, n);
  if (
    n.localName === "input" &&
    (n.type === "checkbox" || n.type === "radio")
  ) {
    if (i.checked !== n.checked) {
      i.checked = n.checked;
    }
  } else {
    if (n.localName === "select") {
      if (i.value !== n.value) {
        i.value = n.value;
      }
    } else {
      if (
        n.localName === "input" &&
        t &&
        i !== i.ownerDocument.activeElement &&
        i.value !== n.value
      ) {
        i.value = n.value;
      }
    }
  }
}
function T1(i, n) {
  let firstChild = i.firstChild;
  for (let e of Array.from(n.childNodes)) {
    let o = vh(e);
    if (firstChild && vh(firstChild) !== o) {
      let nextSibling = firstChild.nextSibling;
      for (; nextSibling && vh(nextSibling) !== o;)
        nextSibling = nextSibling.nextSibling;
      if (nextSibling) {
        i.insertBefore(nextSibling, firstChild);
      } else {
        i.insertBefore(e.cloneNode(true), firstChild);
      }
      firstChild = firstChild.previousSibling;
    } else
      firstChild ||
        (i.appendChild(e.cloneNode(true)), (firstChild = i.lastChild));
    Ov(firstChild, e);
    firstChild = firstChild.nextSibling;
  }
  for (; firstChild;) {
    let e = firstChild;
    firstChild = firstChild.nextSibling;
    i.removeChild(e);
  }
}
function Fi(i, n) {
  let t = weakMap.get(i);
  return t?.html === n
    ? false
    : (t ||
        ((t = {
          template: i.ownerDocument.createElement("template"),
        }),
        weakMap.set(i, t)),
      (t.template.innerHTML = n),
      T1(i, t.template.content),
      t.template.content.replaceChildren(),
      (t.html = n),
      true);
}
var oa = (i) =>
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
var S1 = {
  White: "#f3eee0",
  Red: "#ff5a4a",
  Red0: "#ff7a5a",
  Red1: "#ff4a3a",
  Blue: "#6fb6ff",
  Blue0: "#8cc8ff",
  Blue1: "#5ab0ff",
  Green: "#6fe08a",
  Green1: "#7fe36f",
  Green2: "#5fd07f",
  Green3: "#4fd38f",
  Gray: "#a7a29a",
  Gold: "#f0cf7a",
  Yellow: "#ffe066",
  Orange: "#ffaa44",
  Purple: "#c58cff",
  Pink: "#ff8cc8",
  Cyan: "#6fe6e6",
};
function Il(i) {
  let n = "",
    t = false;
  for (let e of String(i || "").split(/(<color=[^>]*>|<enter>)/i)) {
    if (!e) continue;
    if (/^<enter>$/i.test(e)) {
      n += "<br>";
      continue;
    }
    let o = /^<color=([^>]*)>$/i.exec(e);
    if (o) {
      if (t) {
        n += "</span>";
      }
      n += `<span style="color:${S1[o[1].trim()] || "#f3eee0"}">`;
      t = true;
      continue;
    }
    n += oa(e);
  }
  return t ? n + "</span>" : n;
}
function Ss(i) {
  if (!i) return null;
  let n = i.max > 0 && i.level >= i.max,
    t = i.max
      ? `Cấp ${i.level}/${i.max}${n ? ' <span class="st-top">(Cao nhất)</span>' : ""}${i.use ? ` (đang dùng cấp ${i.use})` : ""}`
      : "",
    e = `<img src="/assets/skill/${encodeURIComponent(i.icon)}.webp" alt="" onerror="this.style.visibility='hidden'">`,
    o = i.chieu?.length
      ? `<p class="st-words">Chữ chiêu: ${oa(i.chieu.join(" · "))}</p>`
      : "",
    a = i.lines.length
      ? `<dl>${i.lines.map((r) => `<dt>${oa(r.label)}</dt><dd>${oa(r.value)}</dd>`).join("")}</dl>`
      : "";
  if (i.orig) {
    let orig = i.orig;
    return {
      head: `<div class="st-head">${e}<div><b style="color:${S1[orig.nameColor] || "#f0cf7a"}">${oa(i.name)}</b><small>${[t, i.learned ? "" : "chưa học"].filter(Boolean).join(" · ")}</small></div></div>`,
      body:
        (orig.type ? `<p class="st-type">${Il(orig.type)}</p>` : "") +
        (orig.now ? `<p class="st-eff">${Il(orig.now)}</p>` : "") +
        (orig.next && !n
          ? `<p class="st-next"><span class="st-label">Cấp kế tiếp</span><br>${Il(orig.next)}</p>`
          : "") +
        a +
        (orig.subs || [])
          .map(
            (l) =>
              `<p class="st-sub"><b>${oa(l.name)}</b><br>${Il(l.desc)}</p>`,
          )
          .join("") +
        (orig.desc ? `<p class="st-desc">${Il(orig.desc)}</p>` : "") +
        o,
    };
  }
  return {
    head: `<div class="st-head">${e}<div><b>${oa(i.name)}</b><small>${[t, i.kind, i.learned ? "" : "chưa học"].filter(Boolean).join(" · ")}</small></div></div>`,
    body:
      (i.desc ? `<p class="st-desc">${oa(i.desc)}</p>` : "") +
      a +
      (i.subs?.length
        ? i.subs
            .map(
              (r) =>
                `<p class="st-sub"><b>${oa(r.name)}</b>${r.effect ? ` — ${oa(r.effect)}` : ""}</p>`,
            )
            .join("")
        : "") +
      o,
  };
}
function Gl(i) {
  if (i.locked || i.unlocking || i.dropReason === "ITEM_LOCKED")
    return {
      allowed: false,
      text: "Không thể vứt bỏ (vật phẩm đang khóa)",
    };
  if (i.equipped || i.dropReason === "ITEM_EQUIPPED")
    return {
      allowed: false,
      text: "Không thể vứt bỏ khi đang trang bị",
    };
  if (i.bound || i.bookRestricted || i.rules?.drop === false)
    return {
      allowed: false,
      text: "Vật phẩm này không thể vứt bỏ",
    };
  let n =
    typeof i.canDrop == "boolean"
      ? i.canDrop
      : typeof i.facts?.drop == "number"
        ? i.facts.drop === 0
        : null;
  return {
    allowed: n,
    text:
      n === true
        ? "Có thể vứt bỏ"
        : n === false
          ? "Không thể vứt bỏ"
          : "Chưa có thông tin vứt bỏ",
  };
}
function hf({ getState, send, toast = () => {} }) {
  let e = new Set();
  return async (o) => {
    if (!o || e.has(o.idx)) return false;
    let a = getState()?.inventory?.find(
      (l) => l.idx === o.idx && l.g === o.g && l.d === o.d && l.p === o.p,
    );
    if (!a) return (toast("Vật phẩm không còn trong hành trang."), false);
    let r = Gl(a);
    if (r.allowed === false) return (toast(r.text), false);
    e.add(a.idx);
    try {
      let l = await send("dropItem", {
        item: a.idx,
      });
      if (l?.error) throw Error(l.error);
      return true;
    } catch (error) {
      let d = error?.message || String(error);
      toast(
        {
          ITEM_NO_DROP: "Vật phẩm này không thể vứt bỏ.",
          ITEM_LOCKED: "Vật phẩm hoặc hành trang đang khóa, không thể vứt bỏ.",
          ITEM_NOT_OWNED: "Vật phẩm không còn trong hành trang.",
          BUSY: "Hãy kết thúc giao dịch hoặc bày bán rồi thử lại.",
          DEAD: "Không thể vứt vật phẩm khi đang trọng thương.",
        }[d] || `Không vứt được vật phẩm: ${d}`,
      );
      return false;
    } finally {
      e.delete(a.idx);
    }
  };
}
var Vl;
var xf = false;
function Lh() {
  if (!Vl?.isConnected) {
    Vl = document.createElement("i");
    Vl.style.cssText =
      "position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;box-sizing:content-box;padding:var(--st,env(safe-area-inset-top,0px)) var(--sr,env(safe-area-inset-right,0px)) var(--sb,env(safe-area-inset-bottom,0px)) var(--sl,env(safe-area-inset-left,0px))";
    document.body.appendChild(Vl);
  }
  let i = getComputedStyle(Vl),
    n = (t) => Math.max(0, parseFloat(i[t]) || 0);
  return {
    left: n("paddingLeft"),
    right: n("paddingRight"),
    top: n("paddingTop"),
    bottom: n("paddingBottom"),
  };
}
function _w(i, n, t, e = 8) {
  let o = t.left + e,
    a = t.top + e;
  return {
    left: o,
    top: a,
    right: Math.max(o, i - t.right - e),
    bottom: Math.max(a, n - t.bottom - e),
    width: Math.max(1, i - t.left - t.right - e * 2),
    height: Math.max(1, n - t.top - t.bottom - e * 2),
  };
}
function Dw(i, n) {
  return {
    x: Math.max(n.left, Math.min(n.right - i.width, i.left)) - i.left,
    y: Math.max(n.top, Math.min(n.bottom - i.height, i.top)) - i.top,
  };
}
function uf() {
  if (xf) return;
  xf = true;
  let i =
      '.jxp,.fwin,.modal>.box,.npc-dlg,#bigmap,#worldmap,#controls-menu,#rpick,#lvpick,#mobile-menu-panel,#itemlock,[role="dialog"]',
    n = "#dialog,#win,#shop,#prompt,#net-lock,.modal",
    t = new Map(),
    e = 0,
    o = (s, p, h) => {
      if (s.style.getPropertyValue(p) !== h) {
        s.style.setProperty(p, h, "important");
      }
    },
    a = (s, p) => {
      for (let [h, [g, u]] of Object.entries(p.original))
        g ? s.style.setProperty(h, g, u) : s.style.removeProperty(h);
    },
    resizeObserver = new ResizeObserver(() => d());
  function l() {
    e = 0;
    let s = document.documentElement.dataset.layout === "phone-landscape",
      p = s ? Lh() : null;
    if (!(s && Object.values(p).some((u) => u > 0))) {
      for (let [u, c] of t) a(u, c);
      t.clear();
      resizeObserver.disconnect();
      return;
    }
    let g = _w(innerWidth, innerHeight, p);
    for (let u of document.querySelectorAll(i)) {
      if (u.matches(n) || u.parentElement?.closest(i)?.matches(":not(.modal)"))
        continue;
      let c = u.getBoundingClientRect();
      if (!c.width || !c.height || getComputedStyle(u).visibility === "hidden")
        continue;
      if (!t.has(u)) {
        let x = Object.fromEntries(
          [
            "translate",
            "max-width",
            "max-height",
            "box-sizing",
            "overflow",
          ].map((b) => [
            b,
            [u.style.getPropertyValue(b), u.style.getPropertyPriority(b)],
          ]),
        );
        t.set(u, {
          original: x,
          x: 0,
          y: 0,
        });
        resizeObserver.observe(u);
      }
      let m = t.get(u);
      if (
        !u.classList.contains("wb-window") &&
        (c.width > g.width + 0.5 || c.height > g.height + 0.5)
      ) {
        o(u, "box-sizing", "border-box");
        o(u, "max-width", g.width + "px");
        o(u, "max-height", g.height + "px");
        o(u, "overflow", "auto");
        c = u.getBoundingClientRect();
      }
      let f = Dw(
        {
          left: c.left - m.x,
          top: c.top - m.y,
          width: c.width,
          height: c.height,
        },
        g,
      );
      f.x = Math.round(f.x * 1e3) / 1e3;
      f.y = Math.round(f.y * 1e3) / 1e3;
      let w = `${f.x}px ${f.y}px`;
      if (m.applied !== w) {
        o(u, "translate", w);
        m.applied = w;
      }
      m.x = f.x;
      m.y = f.y;
    }
    for (let [u, c] of t)
      u.isConnected || (resizeObserver.unobserve(u), t.delete(u));
  }
  function d() {
    if (!e) {
      e = requestAnimationFrame(l);
    }
  }
  new MutationObserver((s) => {
    if (
      s.some(
        (p) =>
          p.target === document.documentElement ||
          p.target.matches?.(i) ||
          (p.type === "childList" &&
            (p.target.closest?.(i) ||
              [...p.addedNodes].some(
                (h) => h.matches?.(i) || h.querySelector?.(i),
              ))),
      )
    ) {
      d();
    }
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["class", "style", "hidden", "data-layout"],
  });
  addEventListener("resize", () => {
    for (let [s, p] of t) a(s, p);
    t.clear();
    resizeObserver.disconnect();
    d();
  });
  d();
}
function Ww(i, n) {
  if (!i || i.g === 0 || i.slot) return null;
  let t = (i.g === 2 && i.d === 14) || (i.g === 1 && i.d === 6) ? 1 : i.p,
    e = n?.items?.[`${i.g},${i.d},${t}`];
  if (!e) return null;
  let o = Number(i.iflags) || 0,
    a = !!(i.locked || i.unlocking),
    r = !!i.bound || !!(o & 8),
    l = i.canTrade ?? i.rules?.trade,
    d =
      typeof l == "boolean"
        ? l
        : !r &&
          (i.qkFree != null || !!(o & 36) || [0, 3, 4, 5].includes(e.trade)),
    s =
      typeof i.canSell == "boolean"
        ? i.canSell
        : !i.noSell && ![1, 3, 5].includes(e.trade) && !(o & 131088),
    p = i.canDrop ?? i.rules?.drop,
    h = typeof p == "boolean" ? p : !r && !a && e.drop === 0,
    g = e.use,
    u = [];
  if (g) {
    for (let [c, m] of g.groups.entries())
      if (m.length) {
        let f = c === 0 ? g.pk > 0 : g.pk !== 0,
          w =
            g.cooldown < 0 || (f && g.cooldown > 0)
              ? Math.abs(g.cooldown) / 18
              : 0;
        u.push({
          label: f ? "Dạng PK" : "Dạng hòa bình",
          lines: m,
          cooldown: w,
        });
      }
  }
  return {
    ...e,
    canTrade: d && !a,
    canSell: s && !a,
    canDrop: h && !a,
    sections: u,
    restriction:
      g?.pk === 0
        ? "Không thể sử dụng vật phẩm này khi ở trạng thái PK!"
        : g?.pk > 0
          ? "Vật phẩm này không thể sử dụng trong trạng thái hòa bình."
          : "",
    cooldown: g && !u.length ? Math.abs(g.cooldown) / 18 : 0,
  };
}
function gf(
  i,
  n = () =>
    fetch("/assets/effects/item-tooltips.json", {
      cache: "no-cache",
    }),
) {
  let t = null,
    e = null;
  return {
    get(o) {
      return !o || o.g === 0 || o.slot
        ? null
        : (!t &&
            !e &&
            (e = Promise.resolve()
              .then(n)
              .then((a) => {
                if (!a.ok) throw Error("Tooltip catalog unavailable");
                return a.json();
              })
              .then((a) => {
                if (a?.version !== 1 || !a.items)
                  throw Error("Invalid tooltip catalog");
                t = a;
                i();
              })
              .catch(() => {
                e = null;
              })),
          Ww(o, t));
    },
  };
}
function bf(
  i,
  n = (t, e) => `<div class="tr"><span>${t}</span><b>${e}</b></div>`,
) {
  if (!(i?.expire > 0)) return "";
  let t = new Date(i.expire * 1e3);
  return n(
    "Có hiệu lực đến",
    `${t.getDate()}-${t.getMonth() + 1}-${t.getFullYear()} ${t.getHours()} giờ`,
  );
}
var wf = (i) => (i <= 5 ? 1 : i <= 10 ? 2 : 3);
var ba = (i) => Number(i?.player?.bagCells) || 60;
var Xl = (i, n = 60) => Math.max(1, Math.ceil(n / i));
var $f = (i, n = 60) =>
  Array.from(
    {
      length: 3,
    },
    (t, e) => ({
      page: e,
      locked: e * i >= n,
    }),
  );
var Xd = (i, n, t = 60) => Math.max(0, Math.min(n, t - i * n));
var ITEMLOCK_STYLE = `
#itemlock{position:fixed;z-index:1090;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;gap:7px;width:min(270px,calc(100vw - 16px));
  max-height:calc(100dvh - 16px);overflow:auto;padding:10px 12px 12px;border:2px solid #b8913a;border-radius:8px;background:linear-gradient(180deg,#24384a,#101c28);
  box-shadow:0 8px 24px rgba(0,0,0,.65);color:#e9eef3;font:14px var(--lg-font)}
#itemlock[hidden]{display:none}
#itemlock b.t{color:#ffe7a6;text-align:center}
#itemlock p{margin:0;color:#cfd8e3;font-size:12px;line-height:1.45}
#itemlock .ok{color:#a6ffca;text-align:center}
#itemlock label{display:flex;flex-direction:column;gap:2px;font-size:12px;color:#bfd3e6}
#itemlock input{min-height:32px;padding:0 8px;border:1px solid #9fb0c4;border-radius:4px;background:#0a1824;color:#fff;font:15px system-ui}
#itemlock .row{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#itemlock button{min-height:34px;border:1px solid #9fb0c4;border-radius:4px;background:linear-gradient(180deg,#3b5a6c,#1d3341);color:#fff;font:600 13px var(--lg-font);touch-action:manipulation}
#itemlock button.go{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05}
#itemlock button.on{outline:2px solid #ffd23a}
#itemlock .x{position:absolute;right:4px;top:2px;min-height:0;width:26px;height:26px;padding:0;border:0;background:none;font-size:18px}
#lock-pick{position:fixed;z-index:1090;left:50%;bottom:calc(env(safe-area-inset-bottom) + 86px);transform:translateX(-50%);padding:6px 12px;border:1px solid #e9c46a;border-radius:16px;
  background:rgba(16,28,40,.92);color:#ffe7a6;font:13px var(--lg-font);pointer-events:auto}
#lock-pick[hidden]{display:none}
#lock-pick button{margin-left:8px;border:0;background:none;color:#fff;font-size:15px}
body.lock-picking #fbag .jx-slot.full{cursor:crosshair}
.jx-slot i.lk{position:absolute;left:1px;top:0;font-style:normal;font-size:11px;line-height:1;filter:drop-shadow(0 1px 1px #000)}
.jx-slot i.lk.u{opacity:.6}
`;
var Ul = {
  NO_PASSWORD: "Chưa thiết lập mật mã!",
  HAS_PASSWORD: "Đã thiết lập mật mã!",
  BAD_PASSWORD: "Độ dài mật khẩu phải từ 3 đến 8 ký tự",
  WRONG_PASSWORD: "Mật mã không đúng!",
  TOO_MANY_TRIES: "Nhập sai mật mã quá 10 lần, ngày mai hãy thử lại.",
  NEED_PASSWORD: "Hãy nhập mật mã trước.",
  NOT_LOCKABLE: "Vật phẩm này không thể khóa.",
  ALREADY_LOCKED: "Vật phẩm đã bị khóa",
  NOT_LOCKED: "Vật phẩm chưa bị khóa.",
  ALREADY_UNLOCKING: "Vật phẩm đang chờ mở khóa.",
  ITEM_NOT_OWNED: "Không tìm thấy vật phẩm.",
};
var Jw = (i) => {
  let n = Math.floor(i / 86400),
    t = Math.ceil((i % 86400) / 3600);
  return n ? `${n} ngày ${t} giờ` : `${t} giờ`;
};
function Cf({
  send,
  getState,
  toast,
  readable,
  escape: o,
  refresh = () => {},
}) {
  let r = document.createElement("style");
  r.textContent = ITEMLOCK_STYLE;
  document.head.appendChild(r);
  let l = document.createElement("div");
  l.id = "itemlock";
  l.hidden = true;
  let d = document.createElement("div");
  d.id = "lock-pick";
  d.hidden = true;
  for (let $ of [l, d]) {
    for (let M of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "keydown",
    ])
      $.addEventListener(M, (E) => E.stopPropagation());
    document.body.appendChild($);
  }
  let s = null,
    p = false,
    h = null,
    g = () => getState()?.itemLock || {},
    u = ($) => {
      let M = String($?.message || $ || ""),
        E = M.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      toast(Ul[E] || M);
    },
    c = ($, M = {}) =>
      Promise.resolve(
        send("itemLock", {
          op: $,
          ...M,
        }),
      ).then((E) => E?.result ?? {}),
    m = () => {
      l.hidden = true;
      l.innerHTML = "";
    },
    f = ($) => {
      s = $;
      document.body.classList.toggle("lock-picking", !!$);
      document.body.classList.toggle("unlock-picking", $ === "unlock");
      d.hidden = !$;
      if ($) {
        d.innerHTML = `${$ === "lock" ? "Chọn vật phẩm muốn khóa" : "Chọn vật phẩm muốn mở khóa"}<button type="button" aria-label="Thôi">✕</button>`;
      }
    };
  d.addEventListener("click", ($) => {
    if ($.target.closest("button")) {
      f(null);
    }
  });
  addEventListener("keydown", ($) => {
    if ($.key === "Escape" && s) {
      f(null);
    }
  });
  let w = ($, M) =>
    `<label>${M}<input type="password" data-il="${$}" maxlength="8" autocomplete="off"></label>`;
  function x($, M) {
    l.innerHTML = `<button type="button" class="x" data-il-x aria-label="Đóng">✕</button>${$}`;
    l.hidden = false;
    let E = (S) => l.querySelector(`[data-il="${S}"]`)?.value || "";
    l.querySelector("input")?.focus();
    l.onkeydown = (S) => {
      if (S.key === "Enter" && M) {
        M(E);
      }
      if (S.key === "Escape") {
        m();
      }
    };
    l.onclick = (S) => {
      let P = S.target.closest("button");
      if (!P) return;
      if (P.dataset.ilX !== void 0 || P.dataset.ilNo !== void 0) {
        m();
        return;
      }
      if (P.dataset.ilOk !== void 0 && M) {
        M(E);
        return;
      }
      let ilDo = P.dataset.ilDo;
      if (ilDo) {
        T(ilDo);
      }
    };
  }
  let b = ($ = "Đồng ý") =>
    `<div class="row"><button type="button" class="go" data-il-ok>${$}</button><button type="button" data-il-no>Hủy bỏ</button></div>`;
  function v() {
    x(
      `<b class="t">Lập mật mã</b><p>Thiết lập mật mã xong, có thể bảo vệ bạn đồng hành và vật phẩm trong hành trang, độ dài mật mã từ 3-8 ký tự hoặc chữ số.</p>
      ${w("pw", "Mật mã:")}${w("again", "Đồng ý:")}${b()}`,
      ($) => {
        if ($("pw") !== $("again")) {
          toast("Mật khẩu không trùng khớp!");
          return;
        }
        if (/\s/.test($("pw"))) {
          toast("Mật khẩu không được phép có khoảng trắng!");
          return;
        }
        c("set", {
          password: $("pw"),
        }).then(() => {
          toast("Thiết lập mật mã thành công!");
          k();
        }, u);
      },
    );
  }
  function y($) {
    h = $;
    x(
      `<b class="t">Mật mã</b>${w("pw", "Mật mã:")}${g().tries < 10 ? `<p>Còn ${g().tries} lần nhập.</p>` : ""}${b()}`,
      (M) => {
        let E = M("pw"),
          S = h;
        h = null;
        S(E);
      },
    );
  }
  function k() {
    let $ = g();
    x(`<b class="t">Khóa vật phẩm</b><p class="ok">Đã thiết lập mật mã!</p>
      ${$.forceLeft ? `<p>Đang chống mở: mật mã sẽ mất sau ${Jw($.forceLeft)}.</p>` : ""}
      ${$.waiting || $.ready ? `<p>${$.waiting ? `${$.waiting} vật phẩm đang chờ mở khóa. ` : ""}${$.ready ? `${$.ready} vật phẩm đã đủ 7 ngày.` : ""}</p>` : ""}
      <div class="row"><button type="button" data-il-do="lock" title="Khóa vật phẩm đơn">Khóa</button><button type="button" data-il-do="unlock" title="Mở khóa vật phẩm đơn">Mở khóa</button>
        <button type="button" data-il-do="check" class="${p ? "on" : ""}" title="Kiểm tra">Kiểm tra</button><button type="button" data-il-do="release" title="Mở khóa vật phẩm đã đủ 7 ngày có thể nhập mật mã để mở">Mở khóa (7 ngày)</button>
        <button type="button" data-il-do="change">Đổi mật mã</button><button type="button" data-il-no>Đóng</button></div>`);
  }
  function C() {
    let $ = g();
    x(
      `<b class="t">Đổi mật mã</b><p>Mật mã từ 3-8 ký tự.</p>${w("old", "Cũ:")}${w("pw", "Đổi mật mã:")}${w("again", "Xác nhận mật mã mới:")}
      ${b()}<div class="row">${$.forceLeft ? '<button type="button" data-il-do="cancelForce">Hủy mở khóa</button>' : '<button type="button" data-il-do="force">Chống mở</button>'}<span></span></div>`,
      (M) => {
        if (M("pw") !== M("again")) {
          toast("Mật khẩu không trùng khớp!");
          return;
        }
        c("change", {
          password: M("old"),
          next: M("pw"),
        }).then(() => {
          toast("Thay đổi mật mã thành công!");
          k();
        }, u);
      },
    );
  }
  function T($) {
    if ($ === "lock") (m(), f("lock"), refresh());
    else if ($ === "unlock") {
      if (g().ok) {
        m();
        f("unlock");
        refresh();
        return;
      }
      y((M) =>
        c("verify", {
          password: M,
        }).then(() => {
          m();
          f("unlock");
          refresh();
        }, u),
      );
    } else
      $ === "check"
        ? ((p = !p), refresh(), k())
        : $ === "release"
          ? y((M) =>
              c("release", {
                password: M,
              }).then((E) => {
                toast(
                  E.freed
                    ? `Đã mở khóa ${E.freed} vật phẩm.`
                    : E.waiting
                      ? "Chưa có vật phẩm nào đủ 7 ngày."
                      : "Không có vật phẩm chờ mở khóa.",
                );
                k();
              }, u),
            )
          : $ === "change"
            ? C()
            : $ === "force"
              ? x(
                  `<b class="t">Chống mở</b><p>Mật mã 14 ngày sau sẽ mất! Xác định chống mở khóa?</p>${b()}`,
                  () =>
                    c("force").then(() => {
                      toast("Mật mã sẽ mất sau 14 ngày.");
                      k();
                    }, u),
                )
              : $ === "cancelForce" &&
                x(
                  `<b class="t">Chỉnh</b><p>Bạn sẽ hủy chống mở khóa! Xác định hủy không?</p>${b()}`,
                  () =>
                    c("cancelForce").then(() => {
                      toast("Đã hủy chống mở khóa.");
                      k();
                    }, u),
                );
  }
  return {
    open() {
      if (!l.hidden) {
        m();
        return;
      }
      f(null);
      if (g().password) {
        k();
      } else {
        v();
      }
    },
    change() {
      if (g().password) {
        C();
      } else {
        v();
      }
    },
    picking: () => !!s,
    checking: () => p,
    pick($) {
      if (!$ || !s) return;
      if (s === "lock") {
        if (!$.lockable) {
          toast(Ul.NOT_LOCKABLE);
          return;
        }
        if ($.locked === 1) {
          toast(Ul.ALREADY_LOCKED);
          return;
        }
        if (!confirm(`Khóa ${readable($.name)}?`)) return;
        c("lock", {
          item: $.idx,
        }).then((E) => {
          toast(
            E.forceCancelled
              ? "Đã khóa vật phẩm. Chống mở khóa đã hủy."
              : "Đã khóa vật phẩm.",
          );
          f(null);
          refresh();
        }, u);
      } else {
        if (!$.locked) {
          toast(Ul.NOT_LOCKED);
          return;
        }
        if ($.locked === 2) {
          toast(Ul.ALREADY_UNLOCKING);
          return;
        }
        c("unlock", {
          item: $.idx,
        }).then(() => {
          toast("Vật phẩm sẽ mở khóa được sau 7 ngày.");
          f(null);
          refresh();
        }, u);
      }
    },
    cancel: () => f(null),
    mark: ($) =>
      p && $?.locked
        ? `<i class="lk ${$.locked === 2 ? "u" : ""}" title="${$.locked === 2 ? "Đang chờ mở khóa" : "Đã khóa"}">🔒</i>`
        : "",
  };
}
var Mf = ["", "Âm", "Dương"];
var Ns = {
  1: "Khảm",
  2: "Khôn",
  3: "Chấn",
  4: "Tốn",
  6: "Càn",
  7: "Đoài",
  8: "Cấn",
  9: "Ly",
};
var js = ["Nón", "Áo", "Vũ khí", "Quần"];
function Zw(i, n, t) {
  if (!i) return "";
  if (i.stone)
    return `<div class="set"><b>Linh thạch cấp ${i.lv} · ${Mf[i.y]} · Linh khí ${i.lq}</b><div class="on">${t(n(i.text))}</div><div>Khảm vào: ${js[i.pos] || "?"}</div><div>Phí khảm: ${renderMoney(i.price || 0)}</div></div>`;
  let e = i.lines
    .map((o) =>
      o
        ? `<div class="on">[${Mf[o.y]}] ${t(n(o.text))}</div>`
        : "<div>— Chưa khảm —</div>",
    )
    .join("");
  return `<div class="set"><b>Linh khí ${i.cur}/${i.max}</b>${e}${i.gua ? `<div class="on">Bát quái: ${Ns[i.gua] || i.gua}${i.jh ? " (đã kích hoạt)" : ""}</div>` : ""}</div>`;
}
var Nh = ["cap", "cloth", "shoe"];
var Ql = [
  ["outfitCap", "Phục trang nón"],
  ["outfitCloth", "Áo khoác"],
  ["outfitShoe", "Ngoại trang"],
];
var jh = [
  ["badge", "Huy Hiệu"],
  ["foot", "Đôi giày"],
  ["token", "Lệnh Bài"],
  ["vanQuan", "Văn Sức-Quán"],
  ["vanY", "Hoa văn-y"],
  ["vanTrang", "Hoa văn-trang"],
  ["vanRing1", "Văn Sức-Giới chỉ 1"],
  ["vanRing2", "Văn Sức-Giới chỉ 2"],
];
var t6 = {
  ...Object.fromEntries(jh),
  pet: "Linh thú",
  outfitCap: "Phục trang nón",
  outfitCloth: "Áo khoác",
  outfitShoe: "Ngoại trang",
  weapon: "Vũ khí",
  cap: "Nón",
  cloth: "Áo",
  shoe: "Quần",
  jewel: "Trang sức",
  book: "Mật tịch",
  horse: "Ngựa",
  cape: "Áo choàng",
  addenda: "Yếu quyết",
  assist: "Ám khí",
};
var wr = 30;
var n6 = (i) =>
  i >= 1e4
    ? `${Math.floor(i / 1e3)}k`
    : i >= 1e3
      ? `${Math.floor(i / 100) / 10}k`
      : `x${i}`;
var kr = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body";
var ne = `${kr} #fchar.fwin.pc`;
var ve = `${kr} #fbag.fwin.pc`;
var Co = `${kr} #fbag-ext.fwin.pc`;
var e6 = `
${kr} :is(#fchar, #fbag).fwin.pc > .win-head { height:48px !important; box-sizing:border-box !important; padding:0 10px 0 16px !important; gap:8px !important; align-items:center !important; }
${kr} :is(#fchar, #fbag).fwin.pc > .win-head > b { flex:1 1 auto !important; text-align:left !important; color:#F2F3F5 !important; -webkit-text-fill-color:#F2F3F5 !important;
  font:600 16px/1.3 var(--lg-font) !important; letter-spacing:0 !important; text-shadow:none !important; }
${kr} :is(#fchar, #fbag).fwin.pc > .win-head > button { width:32px !important; height:32px !important; min-width:0 !important; min-height:0 !important; margin:0 !important;
  border-radius:8px !important; font:600 15px/32px var(--lg-font) !important; }
${kr} :is(#fchar, #fbag).fwin.pc .pc-tabs > button, ${ve} .pc-cats > button { height:30px !important; min-height:0 !important; padding:0 14px !important; font-size:13px !important; }

/* ---- Nhân vật: one size for Thuộc tính and Tin tức (668 × 716 before the scale) ---- */
${ne} { width:668px !important; max-width:none !important; }
${ne} > .fbody { height:668px !important; box-sizing:border-box !important; padding:14px !important; overflow:hidden !important; position:static !important; }
${ne} .pc-char { position:static !important; height:100%; display:flex; flex-direction:column; }
/* the segmented Thuộc tính / Tin tức sits in the title bar, after the title */
${ne} .pc-tabs { position:absolute !important; top:6px !important; left:108px !important; z-index:4; margin:0 !important; border:0 !important; display:flex !important; }
${ne} .pc-body { flex:1 1 auto; min-height:0; display:grid !important; grid-template-columns:236px minmax(0, 1fr) !important; grid-template-rows:minmax(0, 1fr) auto !important; gap:12px !important; }
${ne} :is(.pc-box, .pc-gw, .pc-foot) { background:#18191C !important; border:1px solid rgba(255,255,255,.06) !important; border-radius:12px !important; box-shadow:none !important;
  padding:10px 12px !important; margin:0 !important; }
${ne} .pc-stats { grid-row:1 / 3 !important; grid-column:1 !important; display:flex !important; flex-direction:column !important; gap:12px !important; min-height:0; }
${ne} :is(.pc-stats, .nw-side) .r { display:flex !important; justify-content:space-between !important; align-items:baseline !important; gap:8px !important; min-height:0 !important;
  padding:0 !important; border:0 !important; font:400 13px/22px var(--lg-font) !important; }
${ne} :is(.pc-stats, .nw-side) .r > span { flex:1 1 auto !important; min-width:0; color:#B9BDC4 !important; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
${ne} :is(.pc-stats, .nw-side) .r > b { flex:none; color:#F2F3F5 !important; font-weight:600 !important; font-variant-numeric:tabular-nums; white-space:nowrap; text-align:right; }
${ne} .pc-stats .r > b i { font-style:normal; font-weight:500; color:#8C9199 !important; }
${ne} .pc-stats .r > b i.pc-gadd { color:#7FD68C !important; }
${ne} .pc-dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:1px; }
${ne} .pc-sec { display:flex; align-items:baseline; margin:0 0 4px; }
${ne} .pc-sec > span { font:700 10.5px/18px var(--lg-font); letter-spacing:.06em; color:#8C9199; text-transform:uppercase; }
${ne} .pc-sec > b { margin-left:auto; font:700 13px/18px var(--lg-font); color:#E6C27A; font-variant-numeric:tabular-nums; }
${ne} .pc-stats .attrs .r { display:grid !important; grid-template-columns:minmax(0, 1fr) auto 24px 24px; column-gap:6px !important; align-items:center !important; line-height:28px !important; }
${ne} .pc-stats .attrs button { display:block !important; width:24px !important; height:24px !important; min-width:0 !important; min-height:0 !important; padding:0 !important; border:0 !important;
  border-radius:6px !important; background:#34373C !important; box-shadow:none !important; color:#F2F3F5 !important; font:600 15px/24px var(--lg-font) !important; text-align:center; }
${ne} .pc-stats .attrs button:not(:disabled):hover { background:#43464C !important; }
${ne} .pc-stats .attrs button:disabled { opacity:.35 !important; }
${ne} .pc-stats .cmb { flex:1 1 auto; min-height:0; overflow:auto; }
${ne} .pc-note { margin:6px 0 0; font:400 11px/16px var(--lg-font); color:#8C9199; }
${ne} .pc-note i { font-style:normal; color:#7FD68C; }
/* equipment: 6 slots down the left, the figure, the slot row under it; Phó vũ khí in the figure's corner */
${ne} .pc-gw { grid-column:2 !important; grid-row:1 !important; min-height:0; display:flex !important; flex-direction:column; gap:10px; padding:12px !important; }
${ne} .pc-gear { flex:1 1 auto; min-height:0; display:flex !important; gap:10px !important; grid-column:auto !important; }
${ne} .pc-col { display:flex !important; flex-direction:column !important; justify-content:space-between !important; gap:6px !important; }
${ne} .pc-model { flex:1 1 auto !important; min-width:0; min-height:0 !important; position:relative !important; overflow:hidden; border-radius:10px !important; background:#24262A !important;
  border:1px solid rgba(255,255,255,.06) !important; box-shadow:none !important; }
${ne} .pc-model::before { content:''; position:absolute; left:0; right:0; top:0; height:40px; z-index:1; pointer-events:none; background:linear-gradient(rgba(24,25,28,.75), transparent); }
${ne} .pc-model #jx-prev { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; object-position:50% 100%; transform:scale(1.1); transform-origin:50% 100%; }
${ne} .pc-fz { position:absolute !important; top:8px !important; right:10px !important; bottom:auto !important; left:auto !important; z-index:2 !important; display:flex !important; align-items:center;
  gap:6px; margin:0 !important; font:400 11.5px/16px var(--lg-font); color:#D5D8DD; cursor:pointer; }
${ne} .pc-fz input { width:16px !important; height:16px !important; margin:0 !important; accent-color:#E6C27A; }
${ne} .pc-anqi { position:absolute !important; left:8px !important; bottom:8px !important; z-index:2 !important; }
${ne} .pc-row { display:flex !important; justify-content:space-between !important; gap:6px !important; grid-column:auto !important; }
${ne} > .fbody:has(.pc-x26) { height:710px !important; }
${ne} .pc-row.pc-x26 { gap:4px !important; }
${ne} .pc-row.pc-x26 .jx-slot.jx-slot { width:36px !important; height:36px !important; border-radius:7px !important; }
${ne} .pc-row.pc-x26 .jx-slot .ico { width:32px; height:32px; }
${ne} .jx-slot.jx-slot { flex:none !important; width:56px !important; height:56px !important; aspect-ratio:auto !important; box-sizing:border-box !important; border-radius:10px !important;
  background:#2A2C30 !important; border:1px solid rgba(255,255,255,.08) !important; box-shadow:none !important; outline:0 !important; }
${ne} .jx-slot.jx-slot:not(.full) { background:#202225 !important; border:1px dashed rgba(255,255,255,.14) !important; }
${ne} .jx-slot .ico { width:48px; height:48px; }
${ne} .jx-slot .enh { top:2px !important; right:4px !important; color:#F2D9A6 !important; font:700 11px/1 var(--lg-font) !important; text-shadow:0 1px 2px #000 !important; }
/* EXP: the % on the right, the bar, what is left to the next level */
${ne} .pc-foot { grid-column:2 !important; grid-row:2 !important; display:flex !important; flex-direction:column !important; flex-wrap:nowrap !important; align-items:stretch !important;
  gap:6px !important; font:400 13px/22px var(--lg-font) !important; }
${ne} .pc-xprow { display:flex; justify-content:space-between; align-items:baseline; }
${ne} .pc-xprow > span { color:#B9BDC4 !important; }
${ne} .pc-foot .pc-xpp { margin:0 !important; font-style:normal; font-weight:600; color:#F2F3F5 !important; font-variant-numeric:tabular-nums; }
${ne} .pc-foot .pc-xp { flex:none !important; height:6px !important; border-radius:3px; background:rgba(255,255,255,.08) !important; overflow:hidden; }
${ne} .pc-foot .pc-xp i { display:block; height:100%; border-radius:3px; background:#E6C27A !important; }
${ne} .pc-foot small { font:400 11.5px/16px var(--lg-font); color:#8C9199; font-variant-numeric:tabular-nums; }
${ne} .pc-foot small.pc-xpok { color:#F2D9A6; }
${ne} .pc-lvup { all:unset; box-sizing:border-box; align-self:flex-start; height:32px; padding:0 16px; border:1px solid #E6C27A; border-radius:10px; background:rgba(230,194,122,.14);
  color:#F2D9A6; font:600 13px/30px var(--lg-font); cursor:pointer; }
${ne} .pc-lvup:hover { filter:brightness(1.15); } ${ne} .pc-lvup:active { filter:brightness(.85); }
${ne} .pc-lvup:focus-visible { outline:2px solid #E6C27A; outline-offset:1px; }
/* Tin tức: the figure big on the left with name and level over it, the stats in three groups */
${ne} .pc-body.news { grid-template-columns:300px minmax(0, 1fr) !important; grid-template-rows:minmax(0, 1fr) !important; }
${ne} .nw-fig { position:relative; min-height:0; overflow:hidden; border-radius:12px; background:#24262A; border:1px solid rgba(255,255,255,.06); }
${ne} .nw-fig img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; object-position:50% 100%; }
${ne} .nw-id { position:absolute; left:0; right:0; top:0; z-index:1; display:flex; flex-direction:column; gap:2px; padding:12px 14px 30px; background:linear-gradient(rgba(24,25,28,.88), transparent); }
${ne} .nw-id b { font:600 16px/22px var(--lg-font); color:#F2F3F5; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
${ne} .nw-id small { font:500 12.5px/18px var(--lg-font); color:#B9BDC4; font-variant-numeric:tabular-nums; }
${ne} .nw-side { min-width:0; min-height:0; overflow:auto; display:flex; flex-direction:column; gap:12px; }
${ne} .nw-side .nw-title { display:flex !important; align-items:center; gap:10px; margin:0 !important; color:#B9BDC4 !important; font:400 13px var(--lg-font) !important; }
${ne} .nw-side .nw-title span { flex:none; min-width:0; }
${ne} .nw-side .nw-title select { flex:1 1 auto; min-width:0; height:32px; min-height:0; padding:0 24px 0 8px !important; line-height:30px !important; border:1px solid rgba(255,255,255,.10) !important; border-radius:8px;
  background:#2A2C30 !important; color:#F2F3F5 !important; font:400 13px/30px var(--lg-font) !important; }

/* ---- Hành trang: larger items, an icon-only tool rail, weight and four money cells ---- */
${ve} { --bag-cell:56px; width:400px !important; max-width:none !important; }
${ve} > .fbody { padding:12px 14px 14px !important; }
${ve} .pc-bag { display:flex; flex-direction:column; gap:12px; }
${ve} .pc-bagnav { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
${ve} .pc-cats { margin:0 !important; border:0 !important; display:flex !important; }
${ve} .pc-pages { margin-left:auto; display:flex; gap:2px; padding:3px; border-radius:9px; background:#16171A; }
${ve} .pc-pages > button { width:auto !important; height:30px !important; min-width:0 !important; min-height:0 !important; padding:0 12px !important; border:0 !important; border-radius:7px !important;
  background:transparent !important; box-shadow:none !important; color:#B9BDC4 !important; font:500 13px/30px var(--lg-font) !important; font-variant-numeric:tabular-nums; }
${ve} .pc-pages > button:hover { background:rgba(255,255,255,.05) !important; color:#F2F3F5 !important; }
${ve} .pc-pages > button.on { background:#43464C !important; color:#F2F3F5 !important; font-weight:600 !important; }
${ve} .pc-bagmain { display:flex; gap:12px; align-items:stretch; }
${Co} { --bag-cell:56px; width:324px !important; max-width:none !important; }
${Co} > .fbody { padding:12px 14px 14px !important; }
${Co} .pc-bag { display:flex; flex-direction:column; gap:12px; }
${Co} .pc-pages { display:flex; flex-wrap:wrap; gap:2px; padding:3px; border-radius:9px; background:#16171A; }
${Co} .pc-pages > button { width:auto !important; height:30px !important; min-width:0 !important; min-height:0 !important; padding:0 12px !important; border:0 !important; border-radius:7px !important;
  background:none !important; box-shadow:none !important; color:#B9BDC4 !important; font:500 13px/1 var(--lg-font) !important; cursor:pointer; }
${Co} .pc-pages > button.on { background:#43464C !important; color:#F2F3F5 !important; font-weight:600 !important; }
${Co} .pc-grid > * { border-radius:10px !important; background-color:var(--ink-3) !important; border-color:rgba(255,255,255,.07) !important; }
:is(${ve}, ${Co}) .pc-grid { flex:none; display:grid !important; grid-template-columns:repeat(5, var(--bag-cell)) !important; grid-auto-rows:var(--bag-cell); gap:4px !important; align-content:start;
  padding:0 !important; margin:0 !important; background:none !important; border:0 !important; box-shadow:none !important; }
:is(${ve}, ${Co}) .pc-grid > .jx-slot { width:var(--bag-cell) !important; height:var(--bag-cell) !important; box-sizing:border-box !important; border-radius:6px !important; background:#2A2C30 !important;
  border:1px solid rgba(255,255,255,.07) !important; box-shadow:none !important; outline:0 !important; }
:is(${ve}, ${Co}) .pc-grid > .jx-slot:not(.full) { background:#232528 !important; }
:is(${ve}, ${Co}) .pc-grid > .jx-slot[data-sel] { border:2px solid #E6C27A !important; }
:is(${ve}, ${Co}) .pc-grid > .jx-slot .ico { width:calc(var(--bag-cell) - 6px); height:calc(var(--bag-cell) - 6px); }
:is(${ve}, ${Co}) .pc-grid > .jx-slot .cnt { right:4px !important; bottom:2px !important; color:#F2F3F5 !important; font:700 11px/1 var(--lg-font) !important; text-shadow:0 1px 2px #000 !important; font-variant-numeric:tabular-nums; }
:is(${ve}, ${Co}) .pc-grid > .jx-slot .enh { top:2px !important; right:4px !important; color:#F2D9A6 !important; font:700 11px/1 var(--lg-font) !important; text-shadow:0 1px 2px #000 !important; }
${ve} .pc-tools { flex:0 0 44px; width:44px; min-width:0; display:flex; flex-direction:column; gap:6px; }
${ve} .pc-btool { flex:none; width:44px !important; height:44px !important; min-width:0 !important; min-height:0 !important; display:flex !important; align-items:center; justify-content:center; padding:0 !important;
  border-radius:9px !important; border:1px solid rgba(255,255,255,.07) !important; background:#2A2C30 !important; box-shadow:none !important; color:#E8EAED !important;
  font:500 13px/1 var(--lg-font) !important; white-space:nowrap; text-align:left; cursor:pointer; }
${ve} .pc-btool:hover { background:#34373C !important; }
${ve} .pc-btool > span { display:none; }
${ve} .pc-btool > i { flex:none; width:32px; height:32px; background:var(--ba) center / contain no-repeat; pointer-events:none; }
${ve} .pc-btool:is(:hover, :focus-visible) > i { background-image:var(--bh); }
${ve} .pc-btool:active > i { background-image:var(--bd); }
${ve} .pc-btool.ext { margin-top:auto; border-color:rgba(230,194,122,.5) !important; background:rgba(230,194,122,.12) !important; color:#F2D9A6 !important; }
${ve} .pc-btool.ext:hover, ${ve} .pc-btool.ext.on { background:rgba(230,194,122,.24) !important; }
${ve} .pc-tsep { height:1px; margin:4px 0; background:rgba(255,255,255,.07); }
${ve} .pc-weight { display:flex !important; align-items:center; gap:10px; margin:0 !important; color:#B9BDC4 !important; font:400 12px/18px var(--lg-font) !important; }
${ve} .pc-weight .pc-wbar { position:relative; flex:1 1 auto; height:6px !important; border:0 !important; border-radius:3px !important; background:rgba(255,255,255,.08) !important; box-shadow:none !important; overflow:hidden; }
${ve} .pc-weight .pc-wbar i { position:absolute; inset:0 auto 0 0; border-radius:3px !important; background:#B9BDC4 !important; }
${ve} .pc-weight > b { color:#F2F3F5 !important; font-weight:600; font-variant-numeric:tabular-nums; }
${ve} .pc-money { display:grid !important; grid-template-columns:minmax(0, 1.6fr) repeat(3, minmax(0, 1fr)) !important; gap:0 !important; margin:0 !important; padding:0 !important;
  background:#18191C !important; border:1px solid rgba(255,255,255,.06) !important; border-radius:12px !important; box-shadow:none !important; }
${ve} .pc-cur { min-width:0; display:flex; flex-direction:column; gap:2px; padding:8px 10px; border-right:1px solid rgba(255,255,255,.06); }
${ve} .pc-cur:last-child { border-right:0; }
${ve} .pc-cur > span { font:400 10.5px/14px var(--lg-font) !important; color:#8C9199 !important; white-space:nowrap; }
${ve} .pc-cur > b { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font:600 13px/18px var(--lg-font) !important; color:#F2F3F5 !important; font-variant-numeric:tabular-nums; }
${ve} .pc-cur .mny { gap:4px; } ${ve} .pc-cur .mny > span { color:#F2F3F5 !important; }
${ve} .pc-sel { display:flex !important; align-items:center; gap:6px; margin:0 !important; padding:8px 10px !important; background:#18191C !important; border:1px solid rgba(255,255,255,.06) !important;
  border-radius:12px !important; box-shadow:none !important; }
${ve} .pc-sel b { flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#F2F3F5 !important; font:600 13px var(--lg-font) !important; }
${ve} .pc-sel button { height:30px; min-height:0 !important; padding:0 12px !important; border:1px solid rgba(255,255,255,.10) !important; border-radius:8px !important; background:#2A2C30 !important;
  box-shadow:none !important; color:#F2F3F5 !important; font:600 12.5px var(--lg-font) !important; text-shadow:none !important; }
${ve} .pc-sel button:hover:not(:disabled) { background:#34373C !important; }
${ve} .pc-sel button:disabled { opacity:.4; }
`;
function i6() {
  if (
    typeof document === "undefined" ||
    document.getElementById("jx-windows-pc")
  )
    return;
  let i = document.createElement("style");
  i.id = "jx-windows-pc";
  i.textContent = e6;
  document.head.appendChild(i);
}
var Le = `${kr} #itemtip.ic`;
var o6 = `
${Le}{--ic-bronze:#8d6e3d;--ic-gold:#c9a35a;--ic-text:#ffff00;--ic-yellow:#fad782;color:var(--ic-text);text-shadow:1px 1px 0 #000}
${Le}:not(.dock){width:auto!important;max-width:calc(100vw - 12px);padding:0!important;overflow:visible!important;background:none!important;border:0!important;
  border-radius:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${Le} .ic-card,${Le}.dock{box-sizing:border-box;background:linear-gradient(180deg,#323235,#28282a 30%,#252527)!important;border:1px solid #0b0b0c!important;border-radius:4px!important;
  box-shadow:inset 0 0 0 2px #19191a,inset 0 0 0 3px var(--ic-bronze),inset 0 0 0 4px #2b2316,2px 4px 14px rgba(0,0,0,.6)!important}
${Le} .ic-card{width:236px!important;padding:8px 8px 9px!important;font:12px/1.45 Tahoma,Arial,sans-serif}
${Le} .ic-card :is(div,b,span,small,i,em){font-family:Tahoma,Arial,sans-serif}
${Le} .tp-wrap{display:flex;flex-wrap:nowrap;gap:4px;align-items:flex-start}
${Le} .tp-wrap>.tp{min-width:0}
${Le} .tp-cmp{opacity:1;border-left:1px solid #0b0b0c}
${Le} .tp-cap{margin:0 0 4px;color:#b2b4b8;font:700 10px/1.2 Tahoma,Arial,sans-serif;letter-spacing:.3px;text-transform:uppercase}
${Le} .ic-pic{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:1.2;margin:0;border-radius:2px;
  background:radial-gradient(circle at 50% 44%,#45464a,#202124 62%,#18191b)!important;border:1px solid #0c0c0c!important;
  box-shadow:inset 0 0 0 2px #4d3b22,inset 0 0 0 3px var(--ic-gold),inset 0 0 0 4px #1b1610,inset 0 0 18px rgba(0,0,0,.75)!important}
${Le} .ic-pic .ic-big{width:78%;height:78%;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
${Le} .ic-pic .tp-worn{position:absolute;left:6px;top:6px}${Le} .ic-pic .tp-lock{position:absolute;right:8px;top:6px;left:auto}
${Le} .th{display:block;margin:7px 0 5px!important;padding:4px 6px!important;text-align:center;border-radius:7px;
  background:linear-gradient(180deg,#48484c,#2b2b2e 55%,#232325)!important;border:1px solid #121213!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 1px 0 rgba(255,255,255,.04)}
${Le} .th b{color:var(--ic-yellow);font-weight:700}
${Le} :is(.facts,.ops){margin:0!important;padding:0 2px!important;border:0!important}
${Le} .facts .tr{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:0}
${Le} .facts .tr span::after{content:':'}
${Le} .facts .tr b{font-weight:400;text-align:right;color:var(--ic-text)}
${Le} .facts .tr.bad :is(span,b),${Le} .who.bad,${Le} .req{color:#ff5a4a}
${Le} :is(.flags,.who,.kind,.desc,.exp,.price,.hint,.req,.set,.op){padding:0 2px;margin:0}
${Le} .flags{color:var(--ic-text);font-size:1em}${Le} .flags .no{color:#80868b}
${Le} .who,${Le} .kind{color:var(--ic-text)}
${Le} .base{padding:0 2px;color:var(--ic-yellow)}
${Le} .sep{height:1px;margin:9px 4px 8px;background:linear-gradient(90deg,transparent,var(--ic-bronze) 10%,var(--ic-gold) 50%,var(--ic-bronze) 90%,transparent);box-shadow:0 1px 0 #111}
${Le} .desc{color:var(--ic-text)}
${Le} .op{padding:1px 2px}
${Le} .set{margin-top:6px}
${Le} .hint{margin-top:6px;color:#9aa3a8}
${Le} .price{margin-top:4px}
/* phones: the frame is the docked panel, the picture box holds the ✕ */
${Le}.dock{padding:7px!important}
${Le}.dock .ic-pic{flex:none;max-height:34%;margin:0 0 0}
${Le}.dock .tip-x{right:6px;top:6px}
${Le}.dock .tip-body{padding:0 2px 4px}
${Le}.dock .th{margin:6px 0 5px!important}
${Le}.dock .tip-acts{margin:6px -7px -7px;padding:7px 8px 8px;border-top:1px solid #3d3324}
`;
var Ud = 8;
function a6(i, n) {
  let t = null,
    e = null,
    o = (a, r) => {
      let l = t || i.getBoundingClientRect();
      return (
        a >= l.left - Ud &&
        a <= l.right + Ud &&
        r >= l.top - Ud &&
        r <= l.bottom + Ud
      );
    };
  i.addEventListener(
    "touchstart",
    () => {
      t = i.getBoundingClientRect();
    },
    {
      passive: true,
    },
  );
  i.addEventListener("pointerdown", (a) => {
    if (!(a.button > 0 || a.pointerType === "touch")) {
      e = a.pointerId;
      t = i.getBoundingClientRect();
      try {
        i.setPointerCapture(a.pointerId);
      } catch {}
    }
  });
  i.addEventListener("pointerup", (a) => {
    if (a.pointerId === e) {
      e = null;
      if (o(a.clientX, a.clientY)) {
        n();
      }
      t = null;
    }
  });
  i.addEventListener("pointercancel", () => {
    e = null;
  });
  i.addEventListener("touchend", (a) => {
    let r = a.changedTouches?.[0],
      l = !r || o(r.clientX, r.clientY);
    t = null;
    if (l) {
      if (a.cancelable) {
        a.preventDefault();
      }
      n();
    }
  });
  i.addEventListener("click", n);
}
var r6 = "tapdebug 3";
function s6(i) {
  let n = /[?&]tapdebug=([01])/.exec(location.search);
  try {
    if (n) {
      localStorage.setItem("jx2-tapdebug", n[1]);
    }
    if (localStorage.getItem("jx2-tapdebug") !== "1") return;
  } catch {
    if (n?.[1] !== "1") return;
  }
  let t = document.createElement("pre");
  t.style.cssText =
    "position:fixed;left:50%;top:4px;transform:translateX(-50%);width:min(70vw,600px);z-index:2147483647;margin:0;padding:4px 6px;max-height:40vh;overflow:hidden;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.3 ui-monospace,Menlo,monospace;white-space:pre-wrap;pointer-events:none";
  document.body.appendChild(t);
  let e = (s) =>
      s
        ? s.id
          ? "#" + s.id
          : s.tagName?.toLowerCase() +
            (typeof s.className == "string" && s.className
              ? "." + s.className.trim().split(/\s+/).join(".")
              : "")
        : "-",
    o = (s) => {
      let p = [];
      for (
        let h = s;
        h && h !== document.body && p.length < 4;
        h = h.parentElement
      )
        p.push(e(h));
      return p.join(" < ");
    },
    a = [],
    r = document.createElement("div");
  r.style.cssText =
    "position:fixed;top:env(safe-area-inset-top);left:0;width:1px;height:1px;pointer-events:none;visibility:hidden";
  document.body.appendChild(r);
  let l = () => {
      let s = i
        .filter((p) => !p.hidden)
        .map((p) => {
          let h = p.querySelector("[data-close]").getBoundingClientRect();
          return `${p.id} ✕ ${Math.round(h.left)},${Math.round(h.top)} ${Math.round(h.width)}x${Math.round(h.height)} z${getComputedStyle(p).zIndex}`;
        });
      return `${r6} · vv ${innerWidth}x${innerHeight} sa-top ${Math.round(r.getBoundingClientRect().top)} | ${s.join(" | ") || "no window"}`;
    },
    d = (s) => {
      let p = s.changedTouches?.[0] || s,
        h = Math.round(p.clientX),
        g = Math.round(p.clientY),
        u = Number.isFinite(h) ? document.elementFromPoint(h, g) : null;
      for (
        a.push(
          `${s.type}${s.pointerType ? "/" + s.pointerType : ""} ${h},${g} t=${e(s.target)} at=${o(u)}${s.defaultPrevented ? " PREVENTED" : ""}`,
        );
        a.length > 12;
      )
        a.shift();
      t.textContent =
        l() +
        `
` +
        a.join(`
`);
    };
  for (let s of [
    "touchstart",
    "touchend",
    "touchcancel",
    "pointerdown",
    "pointerup",
    "pointercancel",
    "click",
  ])
    addEventListener(s, d, {
      capture: true,
      passive: true,
    });
  setInterval(() => {
    t.textContent =
      l() +
      `
` +
      a.join(`
`);
  }, 1e3);
}
function createCharacterInventory({
  $: i,
  send,
  sendRaw = send,
  getState,
  getStage,
  readable,
  escape: r,
  openPanel,
  toast,
  enhance,
}) {
  installMoneyStyles();
  i6();
  uf();
  let p = i("#fchar"),
    h = i("#fbag"),
    fbagExtElement = document.getElementById("fbag-ext");
  if (!fbagExtElement) {
    fbagExtElement = document.createElement("div");
    fbagExtElement.id = "fbag-ext";
    fbagExtElement.className = "fwin jx pc";
    fbagExtElement.hidden = true;
    Fi(
      fbagExtElement,
      '<div class="win-head"><b>Mở rộng hành trang</b><button data-close>✕</button></div><div class="fbody"></div>',
    );
    document.body.appendChild(fbagExtElement);
  }
  let u = () => matchMedia("(pointer: fine) and (min-width: 1000px)").matches;
  for (let z of [p, h, fbagExtElement]) {
    let wt = document.createElement("button");
    wt.type = "button";
    wt.className = "win-help";
    wt.textContent = "?";
    wt.title =
      z === fbagExtElement
        ? "Túi mở rộng phụ"
        : "Nhấp vào ô để xem thông tin, nhấp đúp để mặc / tháo / sử dụng";
    wt.addEventListener("click", () => toast(wt.title));
    z.querySelector("[data-close]").before(wt);
  }
  let c = 0.8,
    m = 0.85,
    f = () => {
      let z = Math.max(
          c,
          Math.min(1.25, innerWidth / 1250, (innerHeight - 100) / 720),
        ),
        wt = Math.max(m, Math.min(1.35, innerWidth / 1440, innerHeight / 900));
      document.documentElement.style.setProperty("--jx-ui", z.toFixed(3));
      document.documentElement.style.setProperty("--hud-ui", wt.toFixed(3));
    };
  f();
  addEventListener("resize", f);
  let w = () =>
      matchMedia("(orientation: landscape) and (max-height: 560px)").matches,
    x = w();
  addEventListener("resize", () => {
    if (w() !== x) {
      x = w();
      b = v = "";
      N.hidden = true;
      Yo();
    }
  });
  let b = "",
    v = "",
    y = 0,
    k = 0,
    C = "equip",
    T = "equip",
    $ = "",
    M = "",
    E = 0,
    S = false;
  try {
    S = localStorage.getItem("jx2-public-stats") === "1";
  } catch {}
  vr.then(() => {
    b = v = "";
    Yo();
  });
  let P = {
      key: "",
      at: 0,
    },
    q = (z, wt) => {
      let ut = Date.now(),
        Rt = z.detail >= 2 || (P.key === wt && ut - P.at < 400);
      P = Rt
        ? {
            key: "",
            at: 0,
          }
        : {
            key: wt,
            at: ut,
          };
      return Rt;
    },
    N = document.createElement("div");
  N.id = "itemtip";
  N.hidden = true;
  document.body.appendChild(N);
  let D = null,
    V = null,
    ft = false,
    Q = gf(() => {
      if (!N.hidden && D && V?.isConnected) {
        $t(D, V, ft);
      }
    });
  if (!document.getElementById("item-card-style")) {
    let z = document.createElement("style");
    z.id = "item-card-style";
    z.textContent = o6;
    document.head.appendChild(z);
  }
  let X = hf({
      getState,
      send: sendRaw,
      toast,
    }),
    lt = Cf({
      send: sendRaw,
      getState,
      toast,
      readable,
      escape: r,
      refresh: () => {
        v = "";
        Ut();
      },
    }),
    jt = (z) => {
      let wt = z && Pi[`${z.g},${z.d},${z.p}`];
      return wt
        ? `<img class="ico" src="${Fo(wt)}" alt="" decoding="async">`
        : '<span class="ico"></span>';
    },
    _t = (z, wt = "", ut = "", Rt = "") =>
      `<div class="jx-slot ${z ? "full" : ""} ${Rt}" ${ut} title="${z ? r(readable(z.name)) : ""}">${z ? jt(z) : ""}${lt.mark(z)}${z?.enh ? `<i class="enh enh-${wf(z.enh)}">+${z.enh}</i>` : ""}${z?.n > 1 ? `<i class="cnt">${n6(z.n)}</i>` : ""}${wt}</div>`,
    st = () => document.documentElement.dataset.layout === "phone-landscape",
    ot = () => innerWidth >= 740 || (st() && innerWidth >= 560),
    xt = () => st() || (innerHeight <= 560 && innerWidth / innerHeight >= 1.8),
    I = () => document.documentElement.dataset.layout === "desktop" && !xt(),
    A = "equip",
    B = 0,
    j = "";
  function F() {
    if (document.getElementById("jx-workbench-gray-v1")) return;
    let z = document.createElement("style");
    z.id = "jx-workbench-gray-v1";
    let wt =
        ":root".repeat(30) +
        " body .wb-window:is(#fchar,#fbag):is(#fchar,#fbag)",
      ut = `
@W {background:#25282c;border:2px solid #51565d;border-radius:12px;color:#e6e8ec;box-shadow:0 12px 40px #0006;overflow:hidden;transform-origin:0 0;max-width:none;max-height:none;padding:0;min-width:0;min-height:0;box-sizing:border-box;font:13.5px/1.3 var(--lg-font,Arial,sans-serif)}
@W[hidden] {display:none}
@W * {box-sizing:border-box;min-width:0;min-height:0;text-shadow:none;letter-spacing:normal}
@W button {display:inline-flex;align-items:center;justify-content:center;position:relative;flex:none;background:#34383d;border:1px solid #555b63;border-radius:5px;color:#e6e8ec;box-shadow:none;padding:0;min-width:0;min-height:0;font:inherit;cursor:pointer;touch-action:manipulation}
@W button:disabled {opacity:.35;cursor:default}
@W button:hover:not(:disabled) {background:#454b52}
@W button.on {background:#484e56;border-color:#929aa5}
@W .win-head {position:absolute;inset:0 0 auto;height:57px;display:flex;align-items:center;gap:8px;background:linear-gradient(#34383d,#272a2e);border:0;border-bottom:1px solid #555b63;border-radius:0;margin:0;padding:0 12px;z-index:2;font:700 23px/1.2 var(--lg-font,Arial,sans-serif)}
@W .win-head>b {position:static;margin:0;padding:0;color:#e6e8ec;font:inherit}
@W .win-head [data-close], @W .win-help {position:absolute;top:6px;width:44px;height:44px;padding:0;right:10px;font-size:22px}
@W#fchar .win-head [data-close] {left:8px;right:auto}
@W#fchar .win-head>b {margin-left:48px}
@W#fchar .win-help {right:8px}
@W#fbag .win-help {display:none}
@W .wb-name {margin-left:auto;margin-right:56px;font-size:12px;font-weight:400;color:#a9b2bf;white-space:nowrap}
@W .fbody {position:absolute;inset:0;display:block;width:auto;height:auto;margin:0;padding:0;background:none;border:0;overflow:visible;max-height:none}
@W .wb-content {display:contents}
@W .wb-tabs {position:absolute;top:66px;left:10px;right:10px;height:44px;display:flex;gap:4px}
@W .wb-tabs button {flex:1;height:100%;font-size:13px;font-weight:600;background:#1c1f22}
@W .wb-tabs button.on {background:#484e56}
@W .wb-left {position:absolute;left:14px;top:126px;width:284px;height:606px;display:flex;flex-direction:column;gap:8px}
@W .wb-box {background:#1c1f22;border:2px solid #383e45;border-radius:7px;padding:9px 10px;overflow:hidden}
@W .wb-vitals {height:86px;flex:none;display:flex;flex-direction:column;justify-content:space-around}
@W .wb-row {display:flex;align-items:center;justify-content:space-between;gap:5px;line-height:21px;white-space:nowrap}
@W .wb-row b {font-weight:600;font-variant-numeric:tabular-nums;font-size:inherit;color:#e6e8ec}
@W .wb-row i {font-style:normal;color:#80c78a}
@W .wb-vitals .wb-row>span {color:#b2bbc7}
@W .wb-dot {display:inline-block;width:7px;height:7px;margin-right:8px;border-radius:50%}
@W .wb-section {display:flex;align-items:center;justify-content:space-between;color:#a9b2bf;font-size:10px;font-weight:700;line-height:16px;text-transform:uppercase;margin-bottom:4px}
@W .wb-section>b {color:#e3bf69;text-transform:none;font-size:13px;font-weight:500}
@W .wb-combat {height:344px;flex:none;position:relative}
@W .wb-power {margin:0 0 6px;background:#282c31;border-radius:5px;padding:2px 4px;color:#e3bf69}
@W .wb-power b {color:#e3bf69;font-size:16px}
@W .wb-note {font-size:11px;color:#80c78a;position:absolute;bottom:8px;left:10px;margin:0}
@W .wb-potential {height:160px;flex:none;padding-top:6px;padding-bottom:6px}
@W .wb-potrow {display:grid;grid-template-columns:1fr 28px 30px 26px 26px;align-items:center;gap:4px;height:26px;line-height:1;font-size:12px}
@W .wb-potrow>b {text-align:right;font-variant-numeric:tabular-nums}
@W .wb-potrow>i {font-style:normal;color:#a9b2bf;font-size:11px}
@W .wb-potrow button {width:26px;height:26px;font-size:14px}
@W .pt-wait {color:#e3bf69}
@W .wb-pending {position:absolute;top:12px;right:66px;z-index:3}
@W .wb-pending:empty {display:none}
@W .wb-pending .pt-trial {display:flex;gap:6px;align-items:center;margin:0;padding:4px;background:#25282c;border-radius:5px;font-size:11px}
@W .wb-pending button {height:26px;padding:0 8px}
@W .wb-gear {position:absolute;left:306px;top:126px;width:406px;height:598px;border:2px solid #383e45;border-radius:8px;background:#1b1e21;overflow:hidden}
@W .wb-gear-content {position:relative;width:100%;height:594px}
@W .wb-eq {position:absolute;width:52px;height:52px;z-index:1}
@W .wb-eq .jx-slot, @W .wb-grid .jx-slot {position:relative;display:block;width:100%;height:100%;margin:0;padding:3px;border:2px solid #565d66;border-radius:5px;background:#171b1f;box-shadow:none;overflow:hidden;aspect-ratio:auto}
@W .wb-eq .jx-slot.sil {background-image:var(--sil);background-position:center;background-repeat:no-repeat;background-size:80%}
@W .wb-eq .jx-slot img.ico, @W .wb-grid .jx-slot img.ico {display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;position:static;margin:0;filter:none;transform:none}
@W .wb-grid [data-sel="1"] {border-color:#e3bf69}
@W .wb-eq .cnt, @W .wb-grid .cnt {position:absolute;bottom:1px;right:2px;font-size:11px;color:#eee}
@W .wb-disabled {opacity:.34}
@W .wb-anqi {width:32px;height:32px}
@W .wb-model::before {content:none}
@W .wb-model {border:0;border-radius:0;overflow:visible;position:absolute;left:105px;top:38px;width:242px;height:386px;display:flex;justify-content:center;align-items:center;margin:0;padding:0;pointer-events:auto;background:radial-gradient(ellipse at center,#272d33,transparent 70%)}
@W .wb-model #jx-prev {position:static;display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;transform:none;margin:0;border:0;background:none}
@W .wb-fashion {position:absolute;top:434px;left:100px;right:55px;height:30px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:12px;white-space:nowrap}
@W .wb-fashion input {width:24px;height:24px;margin:0;accent-color:#68747c}
@W .wb-elements {position:absolute;left:56px;top:476px;display:flex;gap:8px}
@W .wb-element {width:52px;text-align:center;font-size:12px;line-height:20px}
@W .wb-element b {display:block;font-weight:500}
@W .wb-van {position:absolute;top:524px;left:56px;display:flex;gap:8px;height:52px}
@W .wb-van .wb-eq {position:relative}
@W .wb-exp {position:absolute;left:14px;right:14px;bottom:14px;height:48px;padding:6px 48px 6px 10px;background:#1b1e21;border:2px solid #383e45;border-radius:6px;font-size:10px;color:#b2bbc7}
@W .wb-exptext {display:flex;justify-content:space-between;gap:6px;white-space:nowrap}
@W .wb-expbar {height:12px;position:relative;margin-top:6px;background:#121619;border:2px solid #626b72;border-radius:4px;overflow:hidden}
@W .wb-expbar i {display:block;height:100%;background:#829f8d}
@W .wb-expbar b {position:absolute;inset:0;text-align:center;font-size:8px;line-height:8px;color:#fff}
@W .wb-exp button {position:absolute;right:0;top:0;height:44px;width:40px;font-size:26px}
@W .wb-info {position:absolute;left:14px;right:14px;top:126px;bottom:76px;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:start}
@W .wb-info .wb-box {overflow:visible}
@W .wb-info .wb-row {white-space:normal;line-height:26px}
@W .wb-info label {grid-column:1/-1;display:flex;align-items:center;gap:16px}
@W select {height:28px;flex:1;background:#272c32;color:#eee;border:1px solid #565d66;border-radius:4px;font:inherit;padding:0 22px 0 8px;line-height:26px}
@W .wb-btools {position:absolute;top:76px;left:18px;right:18px;height:44px;display:flex;gap:4px}
@W .wb-btools button {flex:1;height:44px;width:auto;padding:0}
@W .wb-btools button span {display:none}
@W .wb-btools button i {display:block;width:31px;height:35px;background:var(--ba) center/contain no-repeat}
@W .wb-btools button:active i {background-image:var(--bd)}
@W .wb-btools button:hover i {background-image:var(--bh)}
@W .wb-grid {position:absolute;left:34px;top:140px;width:344px;height:414px;display:grid;grid-template-columns:repeat(5,64px);grid-auto-rows:64px;gap:6px}
@W .wb-bnav {position:absolute;left:18px;right:18px;top:554px;height:24px;display:flex;gap:4px;align-items:center;justify-content:flex-end;font-size:11px}
@W .wb-bnav button {height:24px;padding:0 8px;font-size:11px}
@W .wb-bnav .wb-filter {margin-right:auto;max-width:170px;height:24px;font-size:12px;line-height:22px;padding:0 22px 0 8px}
@W .wb-weight, @W .wb-money, @W .wb-currencies {position:absolute;left:18px;right:18px;height:34px;background:#1b1e21;border:2px solid #383e45;border-radius:6px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;font-size:12px}
@W .wb-weight {top:581px;color:#adb6c3}
@W .wb-weight b {color:#e3bf69;font-weight:500}
@W .wb-money {top:623px}
@W .wb-currencies {top:665px;gap:5px;padding:3px 6px}
@W .wb-currencies button, @W .wb-currencies>span {display:flex;align-items:center;gap:5px;flex:1;border:0;background:none;font-size:10px;white-space:nowrap;justify-content:center}
@W .wb-currencies b {color:#e3bf69;font-size:12px;font-weight:500}
@W .wb-currencies small {color:#a9b2bf;font-size:9px}
@W.wb-compact {border-radius:7px;font-size:8px}
@W.wb-compact .win-head {height:36px;padding:0 8px;font-size:16px}
@W.wb-compact .win-head [data-close], @W.wb-compact .win-help {top:2px;width:30px;height:30px;right:4px;font-size:16px}
@W.wb-compact#fchar .win-head [data-close] {left:4px}
@W.wb-compact#fchar .win-head>b {margin-left:33px}
@W.wb-compact .wb-name {font-size:8px;margin-right:32px}
@W.wb-compact .wb-tabs {top:42px;left:8px;right:8px;height:26px;gap:3px}
@W.wb-compact .wb-tabs button {font-size:9px}
@W.wb-compact .wb-left {left:8px;top:78px;width:202px;height:272px;gap:6px}
@W.wb-compact .wb-box {border-width:1px;border-radius:4px;padding:5px 6px}
@W.wb-compact .wb-vitals {height:50px}
@W.wb-compact .wb-row {line-height:12px;gap:2px;font-size:8px}
@W.wb-compact .wb-dot {width:4px;height:4px;margin-right:4px}
@W.wb-compact .wb-section {font-size:7px;line-height:12px;margin-bottom:3px}
@W.wb-compact .wb-section>b {font-size:9px}
@W.wb-compact .wb-combat {height:216px}
@W.wb-compact .wb-combat .wb-row {line-height:12.5px}
@W.wb-compact .wb-power {padding:1px 3px;margin-bottom:4px}
@W.wb-compact .wb-power b {font-size:11px}
@W.wb-compact .wb-note {bottom:4px;left:6px;font-size:7px}
@W.wb-compact .wb-gear {left:222px;top:78px;width:280px;height:272px;border-width:1px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#60666e #1b1e21}
@W.wb-compact .wb-gear-content {height:368px}
@W.wb-compact .wb-eq {width:32px;height:32px}
@W.wb-compact .wb-eq .jx-slot, @W.wb-compact .wb-grid .jx-slot {border-width:1px;border-radius:4px;padding:2px}
@W.wb-compact .wb-anqi {width:16px;height:16px}
@W.wb-compact .wb-model {left:66px;top:18px;width:160px;height:225px}
@W.wb-compact .wb-fashion {top:264px;left:50px;right:28px;height:24px;font-size:9px;gap:6px}
@W.wb-compact .wb-fashion input {width:18px;height:18px}
@W.wb-compact .wb-elements {left:44px;top:296px;gap:6px}
@W.wb-compact .wb-element {width:32px;font-size:9px;line-height:14px}
@W.wb-compact .wb-van {left:44px;top:328px;gap:6px;height:32px}
@W.wb-compact .wb-exp {left:8px;right:8px;bottom:5px;height:14px;border-width:1px;padding:1px 21px 1px 4px;font-size:6px;display:flex;align-items:center;gap:6px}
@W.wb-compact .wb-exptext {width:60%;font-size:5.5px}
@W.wb-compact .wb-expbar {margin:0;width:40%;height:7px;border-width:1px}
@W.wb-compact .wb-expbar b {font-size:5px;line-height:5px}
@W.wb-compact .wb-exp button {width:17px;height:12px;font-size:12px}
@W.wb-compact .wb-potpage {position:absolute;top:78px;left:8px;right:8px;height:272px;display:grid;grid-template-columns:180px 1fr;gap:10px}
@W.wb-compact .wb-potpage .wb-potential {height:272px;padding:12px}
@W.wb-compact .wb-potpage .wb-potrow {height:42px;font-size:12px;grid-template-columns:1fr 28px 32px 30px 30px;gap:5px}
@W.wb-compact .wb-potpage .wb-potrow button {width:30px;height:30px;font-size:15px}
@W.wb-compact .wb-potpage .wb-section {font-size:10px;line-height:22px}
@W.wb-compact .wb-potpage .wb-vitals {height:100px}
@W.wb-compact .wb-potpage .wb-vitals .wb-row {font-size:11px;line-height:24px}
@W.wb-compact .wb-pending {top:190px;left:18px;right:auto;max-width:165px}
@W.wb-compact .wb-pending .pt-trial {flex-wrap:wrap;font-size:8px}
@W.wb-compact .wb-pending small {width:100%}
@W.wb-compact .wb-info {top:78px;bottom:24px;left:8px;right:8px;gap:8px}
@W.wb-compact .wb-info .wb-row {line-height:18px;font-size:9px}
@W.wb-compact .wb-info select {height:22px;font-size:10px}
@W.wb-compact .wb-btools {top:45px;left:10px;right:10px;height:26px;gap:3px}
@W.wb-compact .wb-btools button {height:26px}
@W.wb-compact .wb-btools button i {width:23px;height:26px}
@W.wb-compact .wb-grid {top:76px;left:40px;width:192px;height:226px;grid-template-columns:repeat(5,36px);grid-auto-rows:36px;gap:3px}
@W.wb-compact .wb-grid .cnt {font-size:7px}
@W.wb-compact .wb-bnav {top:306px;left:10px;right:10px;height:22px;font-size:10px;gap:3px}
@W.wb-compact .wb-bnav button {height:22px;font-size:10px;padding:0 6px}
@W.wb-compact .wb-bnav .wb-filter {height:22px;font-size:10px;line-height:20px;padding:0 18px 0 6px;max-width:128px}
@W.wb-compact .wb-weight, @W.wb-compact .wb-money, @W.wb-compact .wb-currencies {left:10px;right:10px;height:13px;border-width:1px;border-radius:3px;padding:0 5px;font-size:7.5px}
@W.wb-compact .wb-weight {top:331px}
@W.wb-compact .wb-money {top:345px}
@W.wb-compact .wb-currencies {top:359px;gap:3px}
@W.wb-compact .wb-currencies button, @W.wb-compact .wb-currencies>span {font-size:6px;gap:3px}
@W.wb-compact .wb-currencies b {font-size:7px}
@W.wb-compact .wb-currencies small {font-size:6px}
/* Mouse desktop: PC-sized controls with the expanded web stats kept in two panes. */
@W.wb-desktop {font-size:12.5px;border-radius:7px}
@W.wb-desktop .win-head {height:40px;padding:0 10px;font-size:18px}
@W.wb-desktop .win-head [data-close], @W.wb-desktop .win-help {top:5px;width:28px;height:28px;font-size:17px}
@W.wb-desktop#fchar .win-head>b {margin-left:34px}
@W.wb-desktop .wb-name {font-size:11px;margin-right:36px}
@W.wb-desktop .wb-tabs {top:48px;height:30px;gap:3px}
@W.wb-desktop .wb-tabs button {font-size:12px}
@W.wb-desktop .wb-left {left:10px;top:90px;width:228px;height:484px;gap:6px}
@W.wb-desktop .wb-box {border-width:1px;border-radius:4px;padding:6px 8px}
@W.wb-desktop .wb-vitals {height:64px}
@W.wb-desktop .wb-row {line-height:17px}
@W.wb-desktop .wb-dot {width:6px;height:6px;margin-right:5px}
@W.wb-desktop .wb-section {font-size:10px;line-height:16px;margin-bottom:4px}
@W.wb-desktop .wb-section>b {font-size:12px}
@W.wb-desktop .wb-combat {height:278px}
@W.wb-desktop .wb-power {margin-bottom:4px;padding:2px 3px}
@W.wb-desktop .wb-power b {font-size:14px}
@W.wb-desktop .wb-note {font-size:10px;bottom:6px;left:8px}
@W.wb-desktop .wb-potential {height:130px;padding-top:5px;padding-bottom:5px}
@W.wb-desktop .wb-potrow {height:21px;grid-template-columns:1fr 26px 27px 20px 20px;gap:3px;font-size:12px}
@W.wb-desktop .wb-potrow button {width:20px;height:20px;font-size:13px}
@W.wb-desktop .wb-potrow>i {font-size:10px}
@W.wb-desktop .wb-pending {top:8px;right:44px}
@W.wb-desktop .wb-pending button {height:24px}
@W.wb-desktop .wb-gear {left:246px;top:90px;width:304px;height:484px;border-width:1px;border-radius:4px}
@W.wb-desktop .wb-gear-content {height:480px}
@W.wb-desktop .wb-eq {width:40px;height:40px}
@W.wb-desktop .wb-eq .jx-slot, @W.wb-desktop .wb-grid .jx-slot {border-width:1px;border-radius:3px;padding:2px}
@W.wb-desktop .wb-model {left:80px;top:24px;width:186px;height:302px}
@W.wb-desktop .wb-fashion {top:340px;left:65px;right:8px;height:24px;font-size:11px;gap:6px}
@W.wb-desktop .wb-fashion input {width:18px;height:18px}
@W.wb-desktop .wb-elements {left:34px;top:380px;gap:6px}
@W.wb-desktop .wb-element {width:40px;font-size:11px;line-height:18px}
@W.wb-desktop .wb-van {left:34px;top:428px;gap:6px;height:40px}
@W.wb-desktop .wb-exp {left:10px;right:10px;bottom:10px;height:46px;font-size:10px;padding:5px 34px 5px 7px;border-width:1px;border-radius:4px}
@W.wb-desktop .wb-exptext {white-space:normal;line-height:12px}
@W.wb-desktop .wb-exp button {width:28px;height:43px;font-size:20px}
@W.wb-desktop .wb-expbar {margin-top:4px}
@W.wb-desktop .wb-info {left:10px;right:10px;top:90px;bottom:66px;gap:8px}
@W.wb-desktop .wb-info .wb-row {line-height:22px}
@W.wb-desktop .wb-btools {top:52px;left:12px;right:12px;height:32px;gap:3px}
@W.wb-desktop .wb-btools button {height:32px}
@W.wb-desktop .wb-btools button i {width:24px;height:27px}
@W.wb-desktop .wb-grid {left:22px;top:96px;width:276px;height:332px;grid-template-columns:repeat(5,52px);grid-auto-rows:52px;gap:4px}
@W.wb-desktop .wb-bnav {left:12px;right:12px;top:434px;height:24px}
@W.wb-desktop .wb-bnav .wb-filter {max-width:168px}
@W.wb-desktop .wb-weight, @W.wb-desktop .wb-money, @W.wb-desktop .wb-currencies {left:12px;right:12px;height:24px;border-width:1px;border-radius:4px;padding:3px 7px;font-size:12px}
@W.wb-desktop .wb-weight {top:464px}
@W.wb-desktop .wb-money {top:492px}
@W.wb-desktop .wb-currencies {top:520px;padding:2px 4px}
/* Mobile landscape proportions from the VHTK2 reference, independent of desktop. */
@W.wb-vhtk {font-size:10px;border-radius:5px}
@W.wb-vhtk .win-head {height:28px;font-size:14px;padding:0 7px}
@W.wb-vhtk .win-head [data-close], @W.wb-vhtk .win-help {width:22px;height:22px;top:2px;font-size:14px}
@W.wb-vhtk .wb-tabs {top:34px;left:6px;right:6px;height:24px;gap:3px}
@W.wb-vhtk .wb-tabs button {font-size:9px}
@W.wb-vhtk .wb-name {font-size:8px;margin-right:26px}
@W.wb-vhtk .wb-left {left:240px;top:65px;width:155px;height:265px;gap:4px}
@W.wb-vhtk .wb-vitals {height:48px}
@W.wb-vhtk .wb-row {font-size:9px;line-height:13px;gap:2px}
@W.wb-vhtk .wb-vitals .wb-row {font-size:9px;line-height:12px}
@W.wb-vhtk .wb-combat {height:213px}
@W.wb-vhtk .wb-combat .wb-row {line-height:13px}
@W.wb-vhtk .wb-gear {left:6px;top:65px;width:228px;height:265px}
@W.wb-vhtk .wb-gear-content {height:344px}
@W.wb-vhtk .wb-eq {width:28px;height:28px}
@W.wb-vhtk .wb-model {left:58px;top:10px;width:132px;height:190px}
@W.wb-vhtk .wb-fashion {top:242px;left:42px;right:8px;height:20px;font-size:8px;gap:5px}
@W.wb-vhtk .wb-fashion input {width:16px;height:16px}
@W.wb-vhtk .wb-elements {left:25px;top:274px;gap:7px}
@W.wb-vhtk .wb-element {width:28px;font-size:8px}
@W.wb-vhtk .wb-van {left:25px;top:306px;gap:7px;height:28px}
@W.wb-vhtk .wb-potpage {top:65px;height:265px;left:6px;right:6px;grid-template-columns:132px 1fr;gap:6px}
@W.wb-vhtk .wb-potpage .wb-potential {height:265px;padding:8px}
@W.wb-vhtk .wb-potpage .wb-potrow {height:42px;font-size:11px;grid-template-columns:1fr 24px 26px 28px 28px;gap:4px}
@W.wb-vhtk .wb-potpage .wb-potrow button {width:28px;height:28px}
@W.wb-vhtk .wb-pending {top:180px;left:12px;max-width:120px}
@W.wb-vhtk .wb-info {top:65px;bottom:24px;left:6px;right:6px;gap:6px}
@W.wb-vhtk .wb-info .wb-row {font-size:9px;line-height:17px}
@W.wb-vhtk .wb-btools {top:40px;left:257px;right:8px;height:auto;display:flex;flex-direction:column;gap:3px}
@W.wb-vhtk .wb-btools button {flex:none;width:100%;height:42px;justify-content:flex-start;padding:2px 4px;gap:4px}
@W.wb-vhtk .wb-btools button i {flex:none;width:24px;height:27px}
@W.wb-vhtk .wb-btools button span {display:block;font-size:9px;line-height:11px;text-align:left;white-space:normal}
@W.wb-vhtk .wb-btools select {flex:0 0 42px;width:100%;height:42px;min-width:0;max-width:none;font-size:9px;padding:0 3px;appearance:auto;cursor:pointer}
@W.wb-vhtk .wb-grid {left:8px;top:40px;width:217px;height:261px;grid-template-columns:repeat(5,41px);grid-auto-rows:41px;gap:3px}
@W.wb-vhtk .wb-bnav {left:257px;right:8px;top:278px;height:23px;flex-wrap:wrap;align-content:start;gap:3px}
@W.wb-vhtk .wb-bnav .wb-filter {flex:0 0 100%;height:20px;max-width:none;font-size:9px;line-height:18px}
@W.wb-vhtk .wb-bnav button {height:20px;padding:0 7px;font-size:9px}
@W.wb-vhtk .wb-bag-pages {position:absolute;left:229px;top:40px;width:22px;height:261px;display:flex;flex-direction:column;gap:3px;overflow:auto;scrollbar-width:none}
@W.wb-vhtk .wb-bag-pages button {flex:0 0 85px;width:22px;min-width:0;height:85px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:11px;padding:2px 0;border-radius:3px}
@W.wb-vhtk .wb-bag-pages .bm-ic {display:block;width:18px;height:20px;background:var(--ba) center/contain no-repeat}
@W.wb-vhtk .wb-bag-pages button:disabled {opacity:.4}
@W.wb-vhtk .wb-weight, @W.wb-vhtk .wb-money {left:8px;right:8px;height:18px;font-size:10px;padding:2px 6px}
@W.wb-vhtk .wb-weight {top:304px}
@W.wb-vhtk .wb-money {top:326px;justify-content:center}
@W.wb-vhtk .wb-currencies {top:347px;left:8px;right:8px;height:15px;font-size:10px;padding:0 3px}
@W.wb-vhtk .wb-currencies button, @W.wb-vhtk .wb-currencies>span {font-size:9px;gap:3px}
@W.wb-vhtk .wb-currencies b {font-size:11px}
@W.wb-vhtk .wb-currencies small {font-size:9px}
`;
    z.textContent = ut
      .replace(
        /([^{};]+):([^{};]+)(;|(?=}))/g,
        (Rt, tn, an, Tn) => `${tn}:${an.trim()} !important${Tn}`,
      )
      .replaceAll("@W", wt);
    document.head.appendChild(z);
  }
  function J() {
    let jxstallmElement = document.getElementById("jxstallm"),
      wt = jxstallmElement && !jxstallmElement.hidden,
      ut = ot(),
      Rt = xt(),
      tn = I(),
      an = st(),
      Tn = [
        innerWidth,
        innerHeight,
        document.documentElement.dataset.layout,
        ut,
        Rt,
        tn,
        an,
        !!wt,
        At.has(p),
        At.has(h),
      ].join("|");
    if (Tn === j) return;
    let gn = an
      ? Lh()
      : {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        };
    for (let Pn of [p, h]) {
      let Ln = Pn.classList.contains("wb-window");
      Pn.classList.toggle("wb-window", ut);
      Pn.classList.toggle("wb-compact", ut && xt());
      Pn.classList.toggle("wb-desktop", ut && I());
      Pn.classList.toggle("wb-vhtk", ut && st());
      if (!ut) {
        if (Ln) {
          Ft(Pn);
          for (let ki of ["max-width", "max-height", "transform-origin"])
            Pn.style.removeProperty(ki);
        }
        continue;
      }
      F();
      let xe = an
          ? wt
            ? 335
            : 401
          : wt
            ? tn
              ? 320
              : Rt
                ? 280
                : 416
            : tn
              ? 560
              : Rt
                ? 512
                : 730,
        Hn = an ? 335 : tn ? 320 : Rt ? 280 : 416,
        Yn = an
          ? wt
            ? 365
            : 352
          : wt
            ? tn
              ? 548
              : Rt
                ? 374
                : 712
            : tn
              ? 640
              : Rt
                ? 374
                : 800,
        Ae = an ? 365 : tn ? 548 : Rt ? 374 : 712,
        ue = tn || Rt ? 12 : 16,
        Wn = innerHeight > innerWidth,
        we = Pn === p ? xe : Hn,
        Nn = Pn === p ? Yn : Ae,
        fe = tn
          ? Math.min(
              1.24,
              1.08 *
                Math.max(1, Math.min(innerWidth / 1920, innerHeight / 1080)),
              (innerHeight - 120) / Yn,
            )
          : 1,
        qe = innerWidth - gn.left - gn.right,
        Ee = innerHeight - gn.top - gn.bottom,
        ze = an
          ? Math.min(Ee / 422, (qe - 24) / (xe + Hn + 12))
          : Wn
            ? Math.min(fe, (innerWidth - 32) / we, (innerHeight - 32) / Nn)
            : Math.min(
                fe,
                (innerWidth - (Rt ? 20 : 32)) / (xe + Hn + ue),
                (innerHeight - (Rt ? 12 : 24)) / Yn,
              );
      vt(Pn, "position", "fixed");
      vt(Pn, "width", we + "px");
      vt(Pn, "height", Nn + "px");
      vt(Pn, "max-width", "none");
      vt(Pn, "max-height", "none");
      vt(Pn, "right", "auto");
      vt(Pn, "bottom", "auto");
      vt(Pn, "transform-origin", "0 0");
      vt(Pn, "transform", `scale(${ze})`);
      if (!At.has(Pn)) {
        let ki = Math.max(8, qe / 64),
          oi = an
            ? gn.left + (Pn === h ? qe - ki - we * ze : ki)
            : Wn
              ? (innerWidth - we * ze) / 2
              : (innerWidth - (xe + Hn + ue) * ze) / 2 +
                (Pn === h ? (xe + ue) * ze : 0),
          Xi = an
            ? gn.top + Ee * (Pn === h ? 0.10625 : 0.096875)
            : tn
              ? Math.max(12, (innerHeight - 100 - Yn * ze) / 2)
              : Wn
                ? (innerHeight - Nn * ze) / 2
                : (innerHeight - Yn * ze) / 2;
        vt(Pn, "left", oi + "px");
        vt(Pn, "top", Xi + "px");
      }
    }
    j = Tn;
  }
  addEventListener("resize", () => {
    j = "";
    B = 0;
    At.delete(p);
    At.delete(h);
    b = v = "";
    J();
    Yo();
  });
  p.querySelector(".fbody").addEventListener("click", (z) => {
    let wt = z.target.closest("[data-wbtab]");
    if (!wt) return;
    let wbtab = wt.dataset.wbtab;
    if (wbtab !== A) {
      A = wbtab;
      b = "";
      Yt();
    }
  });
  h.querySelector(".fbody").addEventListener("change", (z) => {
    if (z.target.matches("[data-bag-utility]")) {
      let wt = z.target.value;
      z.target.value = "";
      z.stopPropagation();
      hn(wt);
      return;
    }
    if (z.target.matches("[data-wbfilter]")) {
      Ie = z.target.value;
      y = 0;
      v = "";
      Ut();
    }
  });
  function _({
    s,
    p: wt,
    st: ut,
    nat,
    range,
    xpPct,
    gearSlot,
    outfitSlot,
    potMain,
    potBonus,
    pot,
  }) {
    J();
    let Hn = xt(),
      Yn = (jn) => r(String(jn ?? "—")),
      Ae = (jn) => (jn == null ? "—" : Number(jn).toLocaleString("vi-VN")),
      ue = (jn, De, Ci = "") =>
        `<div class="wb-row ${Ci}"><span>${jn}</span><b>${De}</b></div>`,
      Wn = `<section class="wb-box wb-vitals">${[
        ["Sinh lực", "#d36666", wt.life, ut.maxLife],
        ["Nội lực", "#70a4d4", wt.mana, ut.maxMana],
        ["Thể lực", "#7cbc8a", wt.stamina ?? ut.maxStamina, ut.maxStamina],
      ]
        .map(([jn, De, Ci, ha]) =>
          ue(
            `<i class="wb-dot" style="background:${De}"></i>${jn}`,
            `${Ae(Math.ceil(Ci))} / ${Ae(ha)}`,
          ),
        )
        .join("")}</section>`,
      we = (jn) =>
        nat
          ? `${Yn(nat.armorPct?.[jn])}% · ${Yn(nat.defence?.[jn])} <i>+${Yn(nat.armor?.[jn] ?? 0)}</i>`
          : `${Yn(ut.defRate?.[jn] ?? 0)}% · ${Yn(ut.def?.[jn] ?? 0)}`,
      Nn = `<section class="wb-box wb-combat"><div class="wb-section">Chiến đấu</div>${ue("Lực chiến", Yn(ut.combatPower), "wb-power")}${[
        ["Ngoại công", Yn(range(ut.atk))],
        ["Nội công", Yn(range(ut.inner))],
        ["Sát thương", Yn(ut.damage ?? 0)],
        ["Chính xác", Yn(ut.hit)],
        ["Ngoại phòng", we(0)],
        ["Nội phòng", we(1)],
        ["Né tránh", Yn(ut.dodge)],
        [
          "Khắc né",
          `${Yn(ut.khacne ?? 0)} · ${Math.min(
            100,
            Math.max(0, ut.khacne ?? 0) / 15,
          ).toLocaleString("vi-VN", {
            maximumFractionDigits: 2,
          })}%`,
        ],
        ["Chí mạng", `${Yn(ut.crit ?? 0)}%`],
        ["Xuất chiêu", Yn(ut.castSpeed ?? 0)],
        ["Tốc độ đánh", Yn(nat?.attackSpeed ?? ut.attackSpeed ?? ut.speed)],
        [
          "Tốc độ di chuyển",
          wt.rates ? `${Yn(wt.rates.walk)} / ${Yn(wt.rates.run)}` : "—",
        ],
      ]
        .map(([jn, De]) => ue(jn, De))
        .join("")}<p class="wb-note">+xanh = cộng từ trang bị</p></section>`,
      fe = `<section class="wb-box wb-potential"><div class="wb-section"><span>Tiềm năng</span><b>${Yn(pot?.left ?? s.freePoints)} điểm</b></div>${ii.map(([jn, De]) => `<div class="wb-potrow"><span>${De}</span><b class="${pot?.cls(jn) || ""}">${Yn(pot ? pot.val(jn) : potMain(jn))}</b><i>+${Yn(potBonus(jn))}</i>${pot ? pot.minus(jn, De) + pot.plus(jn, De) : `<button type="button" disabled aria-label="Giảm ${De}" title="Không hỗ trợ trả điểm">−</button><button type="button" data-pt="${jn}" data-label="${De}" ${Lt(s, jn) ? "" : "disabled"} aria-label="Tăng ${De}">+</button>`}</div>`).join("")}</section>`,
      qe = !!s.systems?.edition2026,
      Ee = new Set([
        "cape",
        "badge",
        "foot",
        "token",
        "vanQuan",
        "vanY",
        "vanTrang",
        "vanRing1",
        "vanRing2",
      ]),
      ze = ([jn, De]) =>
        !qe && Ee.has(jn)
          ? `<div class="jx-slot sil wb-disabled" title="${De}: không dùng trong bản 2008–2010" aria-label="${De} (không sử dụng)"></div>`
          : gearSlot([jn, De]),
      ki = I(),
      oi = st(),
      Xi = oi ? 28 : ki ? 40 : Hn ? 32 : 52,
      Po = oi ? 34 : ki ? 46 : Hn ? 36 : 60,
      fo = oi ? 6 : ki || Hn ? 8 : 10,
      Ro = oi ? 16 : ki ? 24 : Hn ? 16 : 32,
      La = (jn, De, Ci, ha = false) =>
        `<div class="wb-eq${ha ? " wb-anqi" : ""}" style="left:${De}px;top:${Ci}px;${ha ? `width:${Ro}px;height:${Ro}px` : ""}">${jn}</div>`,
      sl = [...Vt, ["token", "Lệnh Bài"]],
      lo = [
        ["cape", "Áo choàng"],
        ["badge", "Huy hiệu"],
        ["foot", "Đôi giày"],
        ...te,
      ],
      Jo = `<div class="wb-gear"><div class="wb-gear-content">${sl.map((jn, De) => La(ze(jn), fo, fo + De * Po)).join("")}${Nh.map((jn, De) => La(outfitSlot(jn, De), fo + Po, fo + De * Po)).join("")}${La(gearSlot(Kn), fo + Po + (Xi - Ro) / 2, fo + 5 * Po + (Xi - Ro) / 2, true)}<div class="pc-model wb-model"><img id="jx-prev" src="${$}" alt="Nhân vật trong game" ${$ ? "" : 'style="visibility:hidden"'}></div>${lo.map((jn, De) => La(ze(jn), oi ? 192 : ki ? 252 : Hn ? 236 : 340, fo + De * Po)).join("")}<label class="wb-fashion"><input type="checkbox" data-a="fashion" ${wt.showFashion ? "checked" : ""}><span>Hiện ngoại trang</span></label><div class="wb-elements">${["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].map((jn, De) => `<div class="wb-element" style="color:${["#efc349", "#91c88c", "#7eb8ee", "#f28b71", "#cba976"][De]}" title="Máy chủ chưa cung cấp chỉ số ngũ hành">${jn}<b>—</b></div>`).join("")}</div><div class="wb-van">${jh
        .slice(3)
        .map((jn) => `<div class="wb-eq">${ze(jn)}</div>`)
        .join("")}</div></div></div>`,
      ll = () => {
        let jn = wt.info || {},
          De = jn.matches ? Math.round(((jn.wins || 0) * 100) / jn.matches) : 0,
          Ci = (jn.cur || [0, 0]).join(","),
          ha = [
            ["Cấp", wt.level],
            ["Thắng", jn.wins ?? 0],
            ["Thua", jn.loses ?? 0],
            ["Tỉ lệ thắng", `${De}%`],
            ["Môn phái", jn.faction || "Vô môn phái"],
            ["Quân hàm", jn.rank || "Binh sĩ"],
            ["Công trạng", jn.merit ?? 0],
            ["Trị PK", jn.pk ?? 0],
            ["Danh vọng", jn.rep ?? 0],
            ["Điểm sư môn", jn.shimen ?? 0],
            ["Bang phái", readable(jn.tong || "") || "Chưa"],
            ["Chức vụ", readable(jn.tongDuty || "") || "Chưa"],
            ["Danh vọng sư môn", jn.factionPrestige],
            ["Cảnh giới", jn.realm],
            ["Chân khí", jn.genuineQi],
            ["Môn hội", jn.association],
            ["Kết nghĩa", jn.brotherhood],
            ["Sức quyến rũ", jn.charm],
            ["Chiến đội", jn.team],
            ["Bạn đời", readable(s.marriage?.mate || "") || "Chưa kết hôn"],
            ["Độ tình cảm", s.marriage?.love],
            ["ID nhân vật", wt.id],
          ];
        return `<div class="wb-info"><label class="wb-box">Hiệu<select data-a="title" aria-label="Danh hiệu">${[
          ["0,0", "Không"],
          ...(jn.titles || []).map((Hi) => [
            `${Hi[0]},${Hi[1]}`,
            readable(Hi[2] || "")
              .replace(/<[^>]*>/g, "")
              .trim(),
          ]),
        ]
          .map(
            ([Hi, cl]) =>
              `<option value="${Hi}" ${Hi === Ci ? "selected" : ""}>${Yn(cl)}</option>`,
          )
          .join(
            "",
          )}</select></label>${[ha.slice(0, 11), ha.slice(11)].map((Hi) => `<section class="wb-box">${Hi.map(([cl, ta]) => ue(cl, Yn(ta))).join("")}</section>`).join("")}${s.equipment?.pet ? `<section class="wb-box">${En()}</section>` : ""}</div>`;
      },
      cr = [
        ["equip", "Thuộc tính"],
        ...(Hn ? [["pot", "Tiềm năng"]] : []),
        ["info", "Tin tức"],
      ];
    if (!Hn && A === "pot") {
      A = "equip";
    }
    let Na = p.querySelector(".wb-gear");
    if (Na) {
      B = Na.scrollTop;
    }
    p.dataset.tab = A;
    let Zo = p.querySelector(".fbody"),
      jr = Hn ? "phone" : "wide",
      de = Zo.querySelector(":scope > .wb-tabs"),
      co = Zo.querySelector(":scope > .wb-content");
    if (!de || !co || de.dataset.profile !== jr) {
      Fi(
        Zo,
        `<div class="wb-tabs" data-profile="${jr}">${cr.map(([jn, De]) => `<button type="button" data-wbtab="${jn}" class="${A === jn ? "on" : ""}" aria-pressed="${A === jn}">${De}</button>`).join("")}<button type="button" data-a="artifact" ${s.systems?.artifact ? "" : "disabled"}>Dung luyện</button><button type="button" data-a="marriage">Kết hôn</button></div><div class="wb-content"></div>`,
      );
      de = Zo.querySelector(":scope > .wb-tabs");
      co = Zo.querySelector(":scope > .wb-content");
    }
    for (let jn of de.querySelectorAll("[data-wbtab]")) {
      let De = jn.dataset.wbtab === A;
      jn.classList.toggle("on", De);
      jn.setAttribute("aria-pressed", String(De));
    }
    de.querySelector('[data-a="artifact"]').disabled = !s.systems?.artifact;
    Fi(
      co,
      `${A === "info" ? ll() : A === "pot" ? `<div class="wb-potpage">${Wn}${fe}</div>` : `<div class="wb-left">${Wn}${Nn}${Hn ? "" : fe}</div>${Jo}`}<div class="wb-pending">${pot?.foot() || ""}</div><div class="wb-exp"><div class="wb-exptext"><span>Kinh nghiệm: ${Ae(wt.exp)} / ${Ae(s.expNext)}</span><span>Còn ${Ae(Math.max(0, (s.expNext || 0) - wt.exp))} điểm để lên cấp ${Yn(wt.level + 1)}</span></div><div class="wb-expbar"><i style="width:${xpPct}%"></i><b>${xpPct.toFixed(2).replace(".", ",")}%</b></div><button type="button" data-a="levelUp" ${s.canLevelUp ? "" : "disabled"} aria-label="Lên cấp">↑</button></div>`,
    );
    let Bo = p.querySelector(".wb-gear");
    if (Bo) {
      Bo.scrollTop = B;
      Bo.addEventListener(
        "scroll",
        () => {
          B = Bo.scrollTop;
        },
        {
          passive: true,
        },
      );
    }
    let Ei = p.querySelector(".wb-name");
    if (!Ei) {
      Ei = document.createElement("span");
      Ei.className = "wb-name";
      p.querySelector(".win-head").append(Ei);
    }
    Ei.textContent = `${readable(wt.name || "")} · Cấp ${wt.level}`;
    Ei.style.visibility = pot?.foot() && !Hn ? "hidden" : "";
  }
  function et() {
    J();
    let z = getState(),
      wt = ba(z),
      ut = wr,
      inventory = z.inventory,
      tn = Ie === "all" ? inventory : inventory.filter((Wn) => ro(Wn, Ie)),
      an = st(),
      Tn =
        Ie === "all"
          ? an || fbagExtElement.hidden
            ? Xl(ut, wt)
            : 1
          : Math.max(1, Math.ceil(tn.length / ut)),
      gn = an ? Math.min(3, Tn) : Tn;
    y = Math.min(y, gn - 1);
    let Pn = JSON.stringify([
      "workbench",
      xt(),
      inventory,
      y,
      wt,
      Ie,
      k,
      fn?.idx,
      z.player.cash,
      enhance?.xu?.(),
      It(z, 3138),
      It(z, 3139),
      fbagExtElement.hidden,
      Object.keys(Pi).length,
      z.itemLock,
    ]);
    if (Pn === v) return;
    v = Pn;
    let Ln = O(inventory),
      xe = Array.from(
        {
          length: 30,
        },
        (Wn, we) => {
          let Nn = y * ut + we,
            fe = Ie === "all" ? Ln.get(Nn) : tn[Nn];
          return _t(
            fe,
            "",
            `${Ie === "all" && Nn < wt ? `data-pos="${Nn}"` : fe ? `data-pos="${fe.cell}"` : 'data-put="1"'} ${fe ? `data-i="${fe.idx}" ${fe.idx === k ? 'data-sel="1"' : ""} ${fe.idx === fn?.idx ? 'data-held="1"' : ""}` : ""}`,
          );
        },
      ).join(""),
      Hn = [
        ["ext", "Mở rộng túi", "main-bar/inventory"],
        ["sort", "Sắp xếp", "bag/sort"],
        ["char", "Nhân vật", "main-bar/character"],
        ["split", "Tách", "bag/split"],
        ["stall", "Bày bán", "bag/stall"],
        ["wardrobe", "Tủ ngoại trang", "bag/wardrobe"],
        ["lock", "Khóa vật phẩm", "bag/lock"],
        ["lockpw", "Đổi mật mã", "bag/lock-password"],
      ],
      Yn = ["split", "sort", "lock", "lockpw"],
      Ae =
        (an ? Hn.filter(([Wn]) => !Yn.includes(Wn)) : Hn)
          .map(([Wn, we, Nn]) =>
            le(
              Wn,
              we,
              we,
              Nn,
              Wn === "ext" ? `ext${fbagExtElement.hidden ? "" : " on"}` : "",
            ),
          )
          .join("") +
        (an
          ? '<select data-bag-utility aria-label="Tiện ích hành trang"><option value="">Tiện ích</option><option value="split">Tách</option><option value="sort">Sắp xếp</option><option value="lock">Khóa vật phẩm</option><option value="lockpw">Đổi mã</option></select>'
          : ""),
      ue = an
        ? $f(ut, Ie === "all" ? wt : gn * ut)
            .map(
              ({ page, locked }) =>
                `<button type="button" data-pg="${page}" class="${page === y ? "on" : ""}" aria-label="Túi ${page + 1}${locked ? " · chưa mở" : ""}" aria-pressed="${page === y}" ${locked ? 'disabled title="Dùng vật phẩm Mở rộng hành trang để mở thêm túi"' : ""}>${gt("main-bar/inventory-mobile")}<b>${page + 1}</b></button>`,
            )
            .join("")
        : "";
    Fi(
      h.querySelector(".fbody"),
      `<div class="wb-btools">${Ae}</div><div class="wb-grid">${xe}</div>${an ? `<div class="wb-bag-pages" role="group" aria-label="Túi hành trang">${ue}</div>` : ""}<div class="wb-bnav"><select class="wb-filter" data-wbfilter aria-label="Lọc hành trang">${Bi.map(([Wn, we]) => `<option value="${Wn}" ${Wn === Ie ? "selected" : ""}>${we}</option>`).join("")}</select>${
        an
          ? ""
          : Array.from(
              {
                length: gn,
              },
              (Wn, we) =>
                `<button type="button" data-pg="${we}" class="${we === y ? "on" : ""}" aria-label="Trang ${we + 1}">${we + 1}</button>`,
            ).join("")
      }</div><div class="wb-weight"><span>Sức nặng</span><b>${inventory.length} / ${wt}</b></div><div class="wb-money">${renderMoney(
        z.player.cash,
        {
          full: true,
        },
      )}</div><div class="wb-currencies"><span>Xu <b>${(enhance?.xu?.() ?? 0).toLocaleString("vi-VN")}</b></span><button type="button" data-soon="Shop Ngân Phiếu">Ngân phiếu <b>${It(z, 3139)}</b></button><button type="button" data-soon="Shop Kim Phiếu">Kim phiếu <b>${It(z, 3138)}</b></button></div>`,
    );
    if (!fbagExtElement.hidden) {
      ge = "";
      go();
      nt();
    }
    Ao(h);
  }
  let O = (z) => {
      let wt = new Map();
      for (let ut of z) wt.set(ut.cell ?? wt.size, ut);
      return wt;
    },
    ct = {
      nor: "#f3e7c4",
      white: "#ffffff",
      battr: "#6fb6ff",
      blue: "#6fb6ff",
      blue2: "#8fc9ff",
      hblue: "#8fc9ff",
      green: "#7dff7d",
      green1: "#9cff9c",
      green2: "#5fe08a",
      green3: "#8fd39c",
      purple: "#c98bff",
      gold: "#ffd23a",
      yellow: "#ffe066",
      fire: "#ff8a3d",
      red: "#ff6b5b",
      red1: "#ff6b5b",
      gray: "#9fb0a0",
      grey: "#9fb0a0",
    },
    yt = (z) => {
      let wt = "",
        ut = false;
      for (let Rt of String(z ?? "").split(/(<[^>]*>)/)) {
        let tn = /^<(\/?)(\w+)(?:=([^>]*))?>$/.exec(Rt);
        if (!tn) {
          wt += r(readable(Rt)).replace(/\n|\|/g, "<br>");
          continue;
        }
        let an = tn[2].toLowerCase();
        if (an === "enter") {
          wt += "<br>";
          continue;
        }
        if (an !== "color") continue;
        if (ut) {
          wt += "</span>";
          ut = false;
        }
        let Tn =
          ct[
            String(tn[3] || "")
              .trim()
              .toLowerCase()
          ];
        if (Tn && !tn[1]) {
          wt += `<span style="color:${Tn}">`;
          ut = true;
        }
      }
      return wt + (ut ? "</span>" : "");
    },
    at = [
      "Có thể bán shop, Có thể giao dịch",
      "Không thể giao dịch",
      "Chỉ có thể bán ở tiệm",
      "Chỉ có thể bán",
      "Không thể giao dịch",
    ],
    tt = ["", "Nam tiêu chuẩn", "Nam khôi ngô", "Nữ gợi cảm", "Nữ kiều nhỏ"],
    Y = ["nor", "battr", "green2", "purple", "gold", "fire"],
    L = ["", "Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
    K = (z) => {
      let wt = z?.gemSockets || [];
      return wt.length && wt.every((ut) => ut.open)
        ? wt.some((ut) => !ut.gem)
          ? 8
          : 11
        : 5;
    };
  function kt(z, wt) {
    if (!z) return "";
    let facts = z.facts,
      Rt = Q.get(z),
      suit = z.suit,
      bookInfo = z.bookInfo,
      Tn = getState()?.player || {},
      gn = (de, co, Bo = "") =>
        `<div class="tr ${Bo}"><span>${de}</span><b>${r(String(co))}</b></div>`,
      Pn = (de) =>
        Array.isArray(de) ? (de[0] === de[1] ? de[0] : de.join("-")) : de,
      Ln = String(z.description || Rt?.description || "").replace(
        /^<color=[^>]*>[^<]*<color>\s*<enter>/i,
        "",
      ),
      xe = bf(z, (de, co) => `<div class="exp">${de} ${co}</div>`),
      Hn =
        (Ln ? `<div class="desc">${yt(Ln)}</div>` : "") +
        Zw(z.linhkhi, readable, r) +
        xe,
      Yn = bookInfo
        ? gn("Luyện", `${bookInfo.exp}/${bookInfo.need}`) +
          (bookInfo.cap
            ? gn("Bảng phụ lục", `${bookInfo.count % 10}/${bookInfo.cap % 10}`)
            : "")
        : "",
      Ae =
        (bookInfo
          ? gn("Cấp", bookInfo.lv) + Yn
          : facts?.ilv
            ? gn("Cấp", facts.ilv)
            : "") +
        (facts
          ? (z.series > 0 && L[z.series] ? gn("Ngũ hành", L[z.series]) : "") +
            (facts.atk
              ? gn("Ngoại công", Pn(facts.atk)) +
                (facts.inner && Math.max(...[].concat(facts.inner)) > 0
                  ? gn("Nội kích", Pn(facts.inner))
                  : "")
              : facts.def && (facts.def[0] || facts.def[1])
                ? gn("Ngoại phòng", facts.def[0]) +
                  gn("Nội phòng", facts.def[1])
                : "") +
            (facts.weight ? gn("Nặng", facts.weight) : "") +
            (facts.dura
              ? gn(
                  "Độ bền",
                  facts.dur
                    ? `${facts.dur[0]}/${facts.dur[1]}`
                    : `${facts.dura}/${facts.dura}`,
                  facts.dur && facts.dur[0] <= 0 ? "bad" : "",
                )
              : "") +
            (facts.ding ? gn("Định hồn", `+${facts.ding}`) : "")
          : "") +
        (facts?.req
          ? gn(
              "Đẳng cấp yêu cầu",
              facts.req >= 100
                ? `${Math.floor(facts.req / 100)} chuyển ${facts.req % 100}`
                : facts.req,
              facts.reqOk === false ? "bad" : "",
            )
          : ""),
      ue = Rt
        ? (Rt.level ? gn("Cấp", Rt.level) : "") +
          gn("Nặng", Rt.weight) +
          (Rt.use?.duration > 0 ? gn("Duy trì", `${Rt.use.duration} giây`) : "")
        : "",
      Wn = Ae || ue ? `<div class="facts">${Ae}${ue}</div>` : "",
      we = facts
        ? (facts.sex
            ? `<div class="who ${facts.sexOk ? "" : "bad"}">Chỉ dành cho ${facts.sex === 1 ? "Nam" : "Nữ"}</div>`
            : "") +
          (tt[facts.body]
            ? `<div class="who ${facts.bodyOk ? "" : "bad"}">Chỉ dành cho ${tt[facts.body]}</div>`
            : "")
        : "",
      Nn = facts
        ? `<div class="kind">Loại trang bị:</div><div class="base">${r(readable(facts.base || z.name))}</div>`
        : !bookInfo && z.slot
          ? `<div class="kind">${r(`${t6[z.slot] || z.slot}${z.level ? ` · Cấp ${z.level}` : ""}`)}</div>`
          : "",
      fe =
        z.g === 0 && z.d >= 123 && z.d <= 127
          ? ct.white
          : z.g === 0
            ? ct[Y[z.q] || "nor"]
            : "",
      qe =
        ((z.options || []).length
          ? `<div class="ops">${z.options.map((de) => `<div class="op" style="color:${fe || ct.nor}">${r(readable(de))}</div>`).join("")}</div>`
          : "") +
        (z.wfx
          ? `<div class="set"><b>Hiệu ứng vũ khí: ${r(readable(z.wfx.name))}${z.wfx.until > 0 ? ` (còn ${Math.max(0, Math.ceil((z.wfx.until * 1e3 - Date.now()) / 864e5))} ngày)` : ""}</b>${z.wfx.lines.map((de) => `<div class="on">${r(readable(de))}</div>`).join("")}</div>`
          : "") +
        (z.feed && (z.feed.lines.length || z.feed.need > 0)
          ? `<div class="set"><b>Dưỡng thành cấp ${z.feed.lv}/${z.feed.max}${z.feed.need ? ` · ${z.feed.exp}/${z.feed.need}` : ""}</b>${z.feed.lines.map((de) => `<div class="${de.on ? "on" : ""}">${de.grow ? "" : `(Cấp ${de.unlock}) `}${r(readable(de.text))}</div>`).join("")}</div>`
          : "") +
        (suit
          ? `<div class="set"><b>${r(readable(suit.name))} (${suit.count}/${suit.total})</b>${suit.lines.map((de) => `<div class="${de.on ? "on" : ""}">(${de.need}) ${r(readable(de.text))}</div>`).join("")}</div>`
          : ""),
      Ee = [
        "Công kích ngoại công chủ động tăng",
        "Công kích nội công chủ động tăng",
        "Hỗ trợ tấn công tăng",
        "Hỗ trợ phòng ngự tăng",
      ],
      ze = bookInfo
        ? (bookInfo.skill?.level
            ? `<div>Tâm pháp võ công <span style="color:${ct.gold}">${r(readable(bookInfo.skill.name))}</span> lĩnh hội được <span style="color:${ct.hblue}">${bookInfo.skill.level}</span> thành.</div>`
            : "") +
          (bookInfo.cap
            ? bookInfo.lines
                .map(
                  (de) =>
                    `<div style="color:${ct.hblue}">${Ee[de.line - 1]} ${de.pct}%${de.bonus ? `${de.bonus > 0 ? "+" : "-"}${Math.abs(de.bonus)}%` : ""}</div>` +
                    de.jue
                      .map(
                        (co) =>
                          `<div style="color:${ct.gold}">${r(readable(co.name))}</div>`,
                      )
                      .join(""),
                )
                .join("")
            : "")
        : "",
      ki = z.requirement
        ? `<div class="req">${r(readable(z.requirement))}</div>`
        : "",
      oi = (de, co) => (de ? co : `<span class="no">${co}</span>`),
      gemSockets = z.gemSockets,
      Po = gemSockets
        ? `<div class="set"><b>Số lỗ: ${gemSockets.filter((de) => de.open).length}</b>${gemSockets.map((de) => `<div class="${de.gem ? "on" : ""}">${de.gem ? `${r(readable(de.name))}: ${r(readable(de.line))}` : de.open ? "Chưa khảm" : "Chưa đục lỗ"}</div>`).join("")}</div>`
        : "",
      fo = z.iflags & 4 && !z.bound ? "bị khóa sau khi trang bị xong" : "",
      Ro =
        (z.bookRestricted
          ? `<div class="flags">Mật tịch cấp 30 trở lên: ${z.rules?.trade ? "không thể vứt bỏ" : "không thể giao dịch hoặc vứt bỏ"}.</div>`
          : "") +
        (facts
          ? `<div class="flags">${[oi(!z.locked && !z.noSell, "Có thể bán shop"), oi(z.rules?.trade ?? (!facts.trade && !z.locked), "Có thể giao dịch"), fo, Gl(z).text].filter(Boolean).join(", ")}</div>`
          : Rt
            ? `<div class="flags">${[oi(Rt.canSell, "Có thể bán shop"), oi(Rt.canTrade, "Có thể giao dịch"), fo, oi(Rt.canDrop, "Có thể vứt đi")].filter(Boolean).join(", ")}</div>`
            : `<div class="flags">${[fo, Gl(z).text].filter(Boolean).join(", ")}</div>`),
      La =
        z.shopBuy > 0
          ? `<div class="price">Giá: ${renderMoney(z.shopBuy)} / cái</div>`
          : getState()?.shop && !z.equipped && !z.noSell && z.sellPrice > 0
            ? `<div class="price">Giá: ${renderMoney(z.sellPrice)}</div>`
            : "",
      sl = z.locked
        ? `<div class="req">Vật phẩm đã bị khóa${z.locked === 2 ? ` · mở khóa sau ${z.unlockLeft >= 86400 ? `${Math.floor(z.unlockLeft / 86400)} ngày ` : ""}${Math.ceil((z.unlockLeft % 86400) / 3600)} giờ` : ""}</div>`
        : "",
      durability = z.durability,
      Jo =
        !facts?.dura && z.g !== 1 && !Rt?.use && Array.isArray(durability)
          ? `<div class="facts">${gn("Độ bền", `${durability[0]}/${durability[1]}`, durability[0] <= 0 ? "bad" : "")}</div>`
          : "",
      ll = Rt
        ? Rt.sections
            .map(
              (de) =>
                `<div class="set"><b>${de.label}:</b>${de.cooldown ? `<div>Giãn cách sử dụng: ${de.cooldown} giây</div>` : ""}${de.lines.map((co) => `<div class="on">${yt(co)}</div>`).join("")}</div>`,
            )
            .join("") +
          (Rt.cooldown
            ? `<div class="set">Giãn cách sử dụng: ${Rt.cooldown} giây</div>`
            : "") +
          (Rt.restriction ? `<div class="req">${Rt.restriction}</div>` : "")
        : "",
      cr = Wn + Jo + sl + Ro + we + Nn,
      Na = qe + ll + (ze ? `<div class="ops">${ze}</div>` : "") + Po,
      Zo = '<div class="sep"></div>',
      jr = u()
        ? [Hn, cr, Na].filter(Boolean).join(Zo)
        : cr +
          (Hn ? (cr ? Zo : "") + Hn : "") +
          (Na ? (cr || Hn ? Zo : "") + Na : "");
    return (
      `<div class="th"><b style="${fe ? `color:${fe} !important` : ""}">${r(readable(z.name))}</b>${z.n > 1 ? ` x${z.n}` : ""}</div>` +
      jr +
      ki +
      La +
      (wt ? `<div class="hint">${wt}</div>` : "")
    );
  }
  function Bt(z) {
    if (!z || z.equipped || !z.slot) return [];
    let wt = getState()?.equipment || {};
    return (
      z.slot === "jewel"
        ? ["jewel1", "jewel2"]
        : z.slot === "book"
          ? [z.d === 112 ? "book2" : "book1"]
          : [z.slot]
    )
      .map((Rt) => wt[Rt])
      .filter(Boolean);
  }
  let Nt = (z) => {
      let wt = Pi[`${z.g},${z.d},${z.p}`];
      return wt ? `/assets/icons/large/${wt}.webp` : "";
    },
    ht = (z, wt = true, ut = false) => {
      let Rt = Pi[`${z.g},${z.d},${z.p}`],
        tn = Nt(z),
        an = Rt ? Fo(Rt) : "";
      return `<div class="ic-pic${ut ? " tip-ico" : ""}">${tn || an ? `<img class="ic-big" src="${tn || an}" data-fb="${an}" alt="">` : ""}${wt && z.equipped ? '<i class="tp-worn" title="Đã trang bị">Đã trang bị</i>' : ""}${z.locked ? '<i class="tp-lock" title="Đã khóa">🔒</i>' : ""}${ut ? '<button type="button" class="tip-x" data-tb="close" aria-label="Đóng">✕</button>' : ""}</div>`;
    };
  function Kt(z, wt) {
    if (!z) return "";
    let ut = `<div class="tp ic-card">${ht(z)}${kt(z, wt)}</div>`,
      Rt = Bt(z);
    return Rt.length
      ? `<div class="tp-wrap">${Rt.map((tn) => `<div class="tp ic-card tp-cmp"><div class="tp-cap">Đang trang bị</div>${ht(tn, false)}${kt(tn)}</div>`).join("")}${ut}</div>`
      : ut;
  }
  function $t(z, wt, ut = false) {
    let Rt = typeof z == "function" ? z() : z;
    D = typeof z == "function" ? z : null;
    V = wt;
    ft = ut;
    if (!Rt || !wt) {
      N.hidden = true;
      return;
    }
    let tn = ut && !u() ? wt.closest(".fwin, .jxp") : null;
    N.classList.toggle("dock", !!tn);
    N.classList.toggle("cmp", Rt.includes("tp-wrap"));
    N.classList.toggle("ic", Rt.includes("ic-pic"));
    N.style.height = "";
    Fi(N, Rt);
    N.hidden = false;
    let an = N.querySelector(".tp-wrap");
    if (an && u()) {
      an.style.alignItems = "flex-start";
    }
    for (let Hn of N.querySelectorAll("img[data-fb]"))
      Hn.onerror = () => {
        Hn.onerror = null;
        if (Hn.dataset.fb && !Hn.src.endsWith(Hn.dataset.fb)) {
          Hn.src = Hn.dataset.fb;
        } else {
          Hn.remove();
        }
      };
    if (tn) {
      let Hn = tn.getBoundingClientRect(),
        offsetWidth = N.offsetWidth,
        offsetHeight = N.offsetHeight,
        ue =
          Hn.left - offsetWidth - 4 >= 4
            ? Hn.left - offsetWidth - 4
            : Hn.right + offsetWidth + 4 <= innerWidth - 4
              ? Hn.right + 4
              : Hn.left + 4,
        Wn = ue === Hn.left + 4,
        we = Math.min(
          innerHeight - 12,
          Math.max(160, Hn.height - (Wn ? 8 : 0), offsetHeight),
        );
      N.style.left = ue + "px";
      N.style.top =
        Math.max(6, Math.min(Hn.top + (Wn ? 4 : 0), innerHeight - 6 - we)) +
        "px";
      N.style.height = we + "px";
      return;
    }
    let Tn = wt.getBoundingClientRect(),
      gn = Tn.left < innerWidth / 2;
    if (an && u()) {
      an.style.flexDirection = gn ? "row-reverse" : "row";
      let Hn = [...an.children];
      for (let Ae of Hn) Ae.style.marginTop = "0px";
      let Yn = Math.max(6, Math.min(Tn.top, innerHeight - N.offsetHeight - 6));
      for (let Ae of Hn)
        Ae.style.marginTop =
          Math.max(
            0,
            Math.min(Tn.top, innerHeight - Ae.offsetHeight - 6) - Yn,
          ) + "px";
    }
    let offsetWidth = N.offsetWidth,
      offsetHeight = N.offsetHeight,
      xe = gn ? Tn.right + 4 : Tn.left - offsetWidth - 4;
    N.style.left =
      Math.max(6, Math.min(xe, innerWidth - offsetWidth - 6)) + "px";
    N.style.top =
      Math.max(6, Math.min(innerHeight - offsetHeight - 6, Tn.top)) + "px";
  }
  function Ct(z, wt, ut, Rt) {
    if (!z) {
      N.hidden = true;
      return;
    }
    let tn = ht(z, true, true),
      an = Bt(z)
        .map(
          (Tn) =>
            `<details class="tp-cmpbox"><summary>So sánh: đang trang bị ${r(readable(Tn.name))}</summary>${kt(Tn)}</details>`,
        )
        .join("");
    $t(
      () =>
        tn +
        `<div class="tip-body">${kt(z, Rt)}${an}</div>` +
        (ut ? `<div class="tip-acts">${ut}</div>` : ""),
      wt,
      true,
    );
  }
  document.addEventListener("mousedown", (z) => {
    if (!z.target.closest(".jx-slot,#itemtip")) {
      N.hidden = true;
    }
  });
  let Ot = (z) => {
      let wt = [p, h, fbagExtElement];
      for (let Rt of wt) Rt.style.zIndex = "";
      let ut = wt.map((Rt) =>
        Math.max(20, parseInt(getComputedStyle(Rt).zIndex, 10) || 0),
      );
      wt.forEach((Rt, tn) => {
        Rt.style.zIndex = Rt === z ? ut[tn] + 1 : ut[tn];
      });
    },
    Z = (z, wt) => {
      let ut = z.getBoundingClientRect(),
        Rt = wt.getBoundingClientRect();
      return (
        ut.width &&
        Rt.width &&
        ut.left < Rt.right - 8 &&
        Rt.left < ut.right - 8 &&
        ut.top < Rt.bottom - 8 &&
        Rt.top < ut.bottom - 8
      );
    },
    nt = () => {
      if (fbagExtElement.hidden) return;
      let z = h.getBoundingClientRect(),
        width = fbagExtElement.getBoundingClientRect().width;
      fbagExtElement.style.transformOrigin = "0 0";
      fbagExtElement.style.setProperty(
        "left",
        (z.left >= width
          ? z.left - width
          : Math.min(z.right, innerWidth - width)) + "px",
        "important",
      );
      fbagExtElement.style.setProperty("top", z.top + "px", "important");
      fbagExtElement.style.setProperty("right", "auto", "important");
    };
  addEventListener("resize", nt);
  document.addEventListener("jxstall-layout", () => {
    if (!document.getElementById("jxstallm")?.hidden) {
      p.hidden = true;
      fbagExtElement.hidden = true;
    }
    At.delete(h);
    j = "";
    J();
  });
  let R = (z) => {
    Ot(z);
    if (ot()) {
      J();
      return;
    }
    for (let wt of [p, h])
      wt !== z &&
        !wt.hidden &&
        Z(z, wt) &&
        ((wt.hidden = true),
        wt === h && (fbagExtElement.hidden = true),
        (N.hidden = true));
  };
  s6([p, h, fbagExtElement]);
  let dt =
      ".jxp-head,.win-head,.bgm-h,.wm-h,.shop-head,.lg-head,.rp-head,.dlg-head",
    U =
      ".jxp,.fwin,.modal>.box,#bigmap,#worldmap,#controls-menu,#rpick,#lvpick,.npc-dlg",
    vt = (z, wt, ut) => {
      if (
        z.style.getPropertyValue(wt) !== ut ||
        z.style.getPropertyPriority(wt) !== "important"
      ) {
        z.style.setProperty(wt, ut, "important");
      }
    },
    At = new Set(),
    it = [],
    Et = (z) => {
      if (!(!it.includes(z) && parseInt(getComputedStyle(z).zIndex, 10) > 60)) {
        if (it.includes(z)) {
          it.splice(it.indexOf(z), 1);
        }
        it.push(z);
        it.forEach((wt, ut) => {
          wt.style.zIndex = 33 + ut;
        });
      }
    },
    Ft = (z) => {
      for (let wt of [
        "left",
        "top",
        "right",
        "bottom",
        "width",
        "height",
        "transform",
        "position",
      ])
        z.style.removeProperty(wt);
      At.delete(z);
    },
    Wt = (z, wt) => {
      let ut = getComputedStyle(z),
        offsetWidth = z.offsetWidth,
        offsetHeight = z.offsetHeight,
        width = ut.width,
        height = ut.height,
        dOMMatrixReadOnly = new DOMMatrixReadOnly(ut.transform),
        Pn = parseFloat(ut.left) || 0,
        Ln = parseFloat(ut.top) || 0;
      if (ut.position === "static") {
        vt(z, "position", "relative");
      }
      if (
        dOMMatrixReadOnly.a === 1 &&
        dOMMatrixReadOnly.d === 1 &&
        !dOMMatrixReadOnly.b &&
        !dOMMatrixReadOnly.c &&
        (dOMMatrixReadOnly.e || dOMMatrixReadOnly.f)
      ) {
        vt(z, "transform", "none");
        Pn += dOMMatrixReadOnly.e;
        Ln += dOMMatrixReadOnly.f;
      }
      vt(z, "right", "auto");
      vt(z, "bottom", "auto");
      vt(z, "left", Pn + "px");
      vt(z, "top", Ln + "px");
      if (z.offsetWidth !== offsetWidth) {
        vt(z, "width", width);
      }
      if (z.offsetHeight !== offsetHeight) {
        vt(z, "height", height);
      }
      let xe = z.getBoundingClientRect();
      Pn += wt.left - xe.left;
      Ln += wt.top - xe.top;
      At.add(z);
      return [Pn, Ln];
    };
  addEventListener(
    "pointerdown",
    (z) => {
      if (z.button !== 0) return;
      let wt = z.target.closest?.(dt),
        ut = wt?.closest(U);
      if (
        !ut ||
        z.target.closest("button,input,select,textarea,a,label,[role=button]")
      )
        return;
      Et(ut);
      z.preventDefault();
      try {
        wt.setPointerCapture(z.pointerId);
      } catch {}
      let Rt = ut.getBoundingClientRect(),
        tn = null,
        an = (gn) => {
          if (gn.pointerId !== z.pointerId) return;
          let Pn = gn.clientX - z.clientX,
            Ln = gn.clientY - z.clientY;
          if (!tn) {
            if (Math.hypot(Pn, Ln) < 3) return;
            tn = Wt(ut, Rt);
            ut.classList.add("dragging");
          }
          vt(
            ut,
            "left",
            tn[0] +
              Math.max(0, Math.min(innerWidth - 80, Rt.left + Pn)) -
              Rt.left +
              "px",
          );
          vt(
            ut,
            "top",
            tn[1] +
              Math.max(0, Math.min(innerHeight - 40, Rt.top + Ln)) -
              Rt.top +
              "px",
          );
          if (ut === h) {
            nt();
          }
        },
        Tn = (gn) => {
          if (gn.pointerId === z.pointerId) {
            ut.classList.remove("dragging");
            for (let [Pn, Ln] of [
              ["pointermove", an],
              ["pointerup", Tn],
              ["pointercancel", Tn],
            ])
              removeEventListener(Pn, Ln, true);
          }
        };
      addEventListener("pointermove", an, true);
      addEventListener("pointerup", Tn, true);
      addEventListener("pointercancel", Tn, true);
    },
    true,
  );
  let Gt = innerWidth > innerHeight;
  addEventListener("resize", () => {
    let z = innerWidth > innerHeight,
      wt = z !== Gt;
    Gt = z;
    for (let ut of [...At])
      (wt ||
        parseFloat(ut.style.left) > innerWidth - 80 ||
        parseFloat(ut.style.top) > innerHeight - 40) &&
        Ft(ut);
    nt();
  });
  for (let z of [p, h, fbagExtElement])
    a6(z.querySelector("[data-close]"), () => {
      z.hidden = true;
      if (z === h) {
        fbagExtElement.hidden = true;
      }
      N.hidden = true;
    });
  function nn(z) {
    if (!z) return null;
    let [wt, ut, Rt] = z.split(",").map(Number),
      tn = getState().wardrobe.find((an) => an.key === z);
    return {
      g: wt,
      d: ut,
      p: Rt,
      n: 1,
      name: tn?.name || z,
      slot: tn?.slot,
    };
  }
  function Yt() {
    J();
    let z = u() || ot(),
      wt = !z && w();
    p.classList.toggle("pc", z);
    p.classList.toggle("pcm", !z);
    p.classList.toggle("land", wt);
    p.dataset.tab = ot() ? A : z ? T : C;
    Se(z);
    if (wt && C === "equip") {
      requestAnimationFrame(() => {
        let offsetWidth = p.offsetWidth;
        if (offsetWidth) {
          p.style.setProperty("--eqw", `${offsetWidth}px`);
        }
      });
    }
    Un();
    Zn();
  }
  let Qt = [308, 448];
  function zt(z = 0) {
    let wt = getState(),
      ut = JSON.stringify([
        wt.player.look,
        wt.equipment,
        wt.player.fashion,
        wt.player.showFashion,
      ]);
    if (!((ut === M && $) || E)) {
      E++;
      Promise.resolve(getStage()?.previewImage?.(Qt[0], Qt[1]))
        .then((Rt) => {
          if (Rt) {
            M = ut;
            if (Rt !== $) {
              $ = Rt;
              b = "";
              if (!p.hidden) {
                Yt();
              }
            }
          } else {
            if (z < 20 && !p.hidden) {
              setTimeout(() => zt(z + 1), 700);
            }
          }
        })
        .catch(() => {})
        .finally(() => {
          E--;
        });
    }
  }
  let rn = 0,
    dn = 0,
    Sn = null,
    ee = () =>
      !p.hidden && p.dataset.tab === "equip" && !document.hidden
        ? p.querySelector(".pc-model")
        : null;
  function Un() {
    let z = Sn && ee()?.querySelector("#jx-prev");
    if (!(!z || z === Sn)) {
      Sn.id = "jx-prev";
      Sn.style.width = Sn.style.height = "";
      z.replaceWith(Sn);
    }
  }
  function kn() {
    rn = 0;
    let z = ee();
    if (!z) return;
    let wt = performance.now(),
      ut = z.getBoundingClientRect(),
      tn =
        ut.width > 0 &&
        z.contains(
          document.elementFromPoint(
            ut.left + ut.width / 2,
            ut.top + ut.height / 2,
          ),
        ) &&
        $ &&
        !E
          ? getStage()?.previewStep?.(Math.min(400, wt - dn))
          : null;
    dn = wt;
    if (tn) {
      Sn = tn;
      Un();
    }
    rn = setTimeout(kn, tn ? (u() ? 100 : 200) : 1e3);
  }
  function Zn() {
    if (!rn && ee()) {
      dn = performance.now();
      rn = setTimeout(kn, 0);
    }
  }
  document.addEventListener("visibilitychange", Zn);
  let On = document.createElement("form");
  On.className = "pt-quick";
  On.hidden = true;
  p.appendChild(On);
  let ae = 0,
    _e = false,
    bt = "",
    Lt = (z, wt) =>
      Math.min(z?.freePoints || 0, z?.stats?.native?.potRoom?.[wt] ?? 1 / 0);
  function sn(z, wt) {
    let ut = getState(),
      Rt = Lt(ut, z);
    if (!Rt) {
      if (ut?.freePoints) {
        toast(`${wt} đã cộng tối đa ${ut.stats.native.potMax} điểm tiềm năng`);
      }
      return;
    }
    bt = z;
    Fi(
      On,
      `<b>Cộng vào ${r(wt)}</b><small>Tiềm năng còn ${ut.freePoints}${Rt < ut.freePoints ? ` · tối đa ${Rt} cho thuộc tính này` : ""}</small><div><button type="button" data-q="-">−</button><input type="number" inputmode="numeric" min="1" max="${Rt}" value="${Rt}" aria-label="Số điểm"><button type="button" data-q="+">+</button><button type="button" data-q="max">Tối đa</button></div><div><button type="button" data-q="cancel">Hủy</button><button type="submit">Cộng</button></div>`,
    );
    On.hidden = false;
    let tn = On.querySelector("input");
    tn.focus();
    tn.select();
  }
  On.addEventListener("click", (z) => {
    let wt = z.target.closest("[data-q]");
    if (!wt) return;
    let ut = On.querySelector("input"),
      Rt = Number(ut.max),
      tn = Number(ut.value) || 0;
    if (wt.dataset.q === "cancel") {
      On.hidden = true;
      return;
    }
    ut.value =
      wt.dataset.q === "max"
        ? Rt
        : Math.max(1, Math.min(Rt, tn + (wt.dataset.q === "+" ? 1 : -1)));
  });
  On.addEventListener("submit", (z) => {
    z.preventDefault();
    let wt = On.querySelector("input"),
      ut = Math.floor(Number(wt.value)),
      Rt = Lt(getState(), bt);
    if (!(ut >= 1 && ut <= Rt)) {
      toast(`Nhập từ 1 đến ${Rt}`);
      return;
    }
    send("points", {
      stat: bt,
      count: ut,
    });
    On.hidden = true;
  });
  let An = p.querySelector(".fbody"),
    ce = () => {
      clearTimeout(ae);
      ae = 0;
    };
  An.addEventListener("pointerdown", (z) => {
    let wt = z.target.closest("[data-pt]");
    if (!(!wt || wt.disabled)) {
      _e = false;
      ce();
      ae = setTimeout(() => {
        _e = true;
        ae = 0;
        sn(wt.dataset.pt, wt.dataset.label || "");
      }, 500);
    }
  });
  for (let z of ["pointerup", "pointercancel", "pointerleave"])
    An.addEventListener(z, ce);
  An.addEventListener("contextmenu", (z) => {
    if (z.target.closest("[data-pt]")) {
      z.preventDefault();
    }
  });
  p.querySelector(".fbody").addEventListener("click", (z) => {
    let wt = z.target.closest("button[data-tab]");
    if (wt) {
      C = wt.dataset.tab === C ? "equip" : wt.dataset.tab;
      b = "";
      Yt();
      R(p);
      return;
    }
    let ut = z.target.closest("[data-fz]"),
      Rt = z.target.closest("[data-un]"),
      tn = z.target.closest("[data-a],[data-pt]");
    if (ut) {
      if (q(z, "fz:" + ut.dataset.fz)) {
        N.hidden = true;
        send("wardrobeUnwear", {
          slot: ut.dataset.fz,
        });
        return;
      }
      let Tn = nn(getState().player.fashion[ut.dataset.fz]),
        gn = matchMedia("(pointer:coarse)").matches
          ? "Chạm 2 lần để tháo ngoại trang"
          : "Nhấp đúp để tháo ngoại trang";
      if (u()) {
        $t(() => Kt(Tn, gn), ut);
      } else {
        Ct(
          Tn,
          ut,
          `<button type="button" data-tb="unfz" data-slot="${ut.dataset.fz}">Cởi ra</button>`,
          gn,
        );
      }
      return;
    }
    if (Rt) {
      if (q(z, "un:" + Rt.dataset.un)) {
        N.hidden = true;
        Rn();
        send("unequip", {
          slot: Rt.dataset.un,
        });
        return;
      }
      if (u() && !fn) {
        let Pn = getState().equipment[Rt.dataset.un];
        if (Pn) {
          Uo(
            {
              ...Pn,
              unSlot: Rt.dataset.un,
            },
            z,
          );
          return;
        }
      }
      let Tn = getState().equipment[Rt.dataset.un],
        gn = matchMedia("(pointer:coarse)").matches
          ? "Chạm 2 lần để tháo"
          : "Nhấp đúp để tháo";
      if (u()) {
        $t(() => Kt(Tn, gn), Rt);
      } else {
        Ct(
          Tn,
          Rt,
          `<button type="button" data-tb="unequip" data-slot="${Rt.dataset.un}">Cởi ra</button>`,
          gn,
        );
      }
      return;
    }
    if (!tn) return;
    if (tn.dataset.pt) {
      if (_e) {
        _e = false;
        return;
      }
      send("point", {
        stat: tn.dataset.pt,
      });
      return;
    }
    let an = tn.dataset.a;
    if (an === "petTrain") {
      send("petTrain", {
        on: !getState().equipment?.pet?.petTrain,
      });
      b = "";
      return;
    }
    if (an === "levelUp") {
      send("levelUp");
      return;
    }
    if (an === "info" || an === "equip") ((T = an), (b = ""), Yt());
    else if (an === "artifact") enhance?.dungLuyen?.open();
    else if (an === "marriage") {
      let Tn = u() || ot(),
        gn = i("#jxmarriage"),
        Pn = p.getBoundingClientRect();
      enhance?.marriage?.open(Tn);
      if (Tn) {
        if (gn && !gn.hidden && !At.has(gn)) {
          let Ln = p.getBoundingClientRect(),
            xe = gn.getBoundingClientRect();
          if (Ln.right + 8 + xe.width <= innerWidth - 6) {
            vt(gn, "transform", "none");
            vt(gn, "left", Ln.right + 8 + "px");
            vt(
              gn,
              "top",
              Math.max(6, Math.min(Ln.top, innerHeight - xe.height - 6)) + "px",
            );
          }
        }
      } else if (
        ((p.hidden = true), (N.hidden = true), gn && w() && Pn.width)
      ) {
        gn.classList.add("f3");
        for (let [Ln, xe] of [
          ["transform", "none"],
          ["left", `${Pn.left}px`],
          ["top", `${Pn.top}px`],
          ["width", `${Pn.width}px`],
          ["height", `${Pn.height}px`],
          ["max-height", `${Pn.height}px`],
        ])
          vt(gn, Ln, xe);
      }
    } else if (an === "fashion")
      send("fashionShow", {
        enabled: tn.checked,
      });
    else if (an === "pub") {
      S = tn.checked;
      try {
        localStorage.setItem("jx2-public-stats", S ? "1" : "0");
      } catch {}
    }
  });
  p.querySelector(".fbody").addEventListener("change", (z) => {
    let wt = z.target.closest('select[data-a="title"]');
    if (!wt) return;
    let [ut, Rt] = wt.value.split(",").map(Number);
    Promise.resolve(
      send("titleSet", {
        g: ut,
        d: Rt,
      }),
    ).catch(() => toast("Không đổi được danh hiệu"));
  });
  let le = (z, wt, ut, Rt, tn = "") => {
      let an = (Tn) =>
        `image-set(url(/assets/ui/hud-redraw/inventory-hud-ivory-v1/${Rt}-${Tn}.webp) 1x,url(/assets/ui/hud-redraw/inventory-hud-ivory-v1/${Rt}-${Tn}@2x.webp) 2x)`;
      return `<button type="button" data-m="${z}" class="pc-btool${tn ? ` ${tn}` : ""}" aria-label="${wt}" title="${wt}: ${ut}"${tn.includes("ext") ? ` aria-pressed="${tn.includes("on")}"` : ""}>${Rt ? `<i aria-hidden="true" style="--ba:${an(0)};--bd:${an(1)};--bh:${an(2)}"></i>` : ""}<span>${wt}</span></button>`;
    },
    St = new Set([
      "bag/sort",
      "bag/split",
      "bag/stall",
      "bag/lock",
      "bag/lock-password",
      "bag/wardrobe",
      "main-bar/character",
    ]),
    gt = (z) =>
      `<i class="bm-ic" aria-hidden="true" style="--ba:image-set(url(/assets/ui/hud-redraw/inventory-hud-ivory-v1/${z}-0.webp) 1x,url(/assets/ui/hud-redraw/inventory-hud-ivory-v1/${z}-0@2x.webp) 2x${St.has(z) ? `,url(/assets/ui/hud-redraw/inventory-hud-ivory-v1/${z}-0@3x.webp) 3x` : ""})"></i>`,
    It = (z, wt) => {
      for (let [ut, Rt] of z.player.tasks || [])
        if (ut === wt)
          return Math.trunc(Number(Rt) || 0).toLocaleString("vi-VN");
      return "0";
    };
  function Ut() {
    J();
    if (ot()) return (h.classList.add("pc"), h.classList.remove("bagm"), et());
    let z = u();
    h.classList.toggle("pc", z);
    h.classList.toggle("bagm", !z);
    if (z) return Qo();
    let wt = wr,
      ut = getState(),
      inventory = ut.inventory,
      tn = ba(ut),
      an = Xl(wt, tn);
    y = Math.min(y, an - 1);
    let Tn = JSON.stringify([
      "m",
      inventory,
      y,
      wt,
      tn,
      k,
      ut.player.cash,
      It(ut, 3138),
      It(ut, 3139),
      Object.keys(Pi).length,
    ]);
    if (Tn === v) return;
    v = Tn;
    let gn = O(inventory),
      Pn = Array.from(
        {
          length: Xd(y, wt, tn),
        },
        (xe, Hn) => {
          let Yn = y * wt + Hn,
            Ae = gn.get(Yn);
          return _t(
            Ae,
            "",
            `data-pos="${Yn}" ` +
              (Ae
                ? `data-i="${Ae.idx}" ${Ae.idx === k ? 'data-sel="1"' : ""}`
                : ""),
          );
        },
      ).join(""),
      Ln = (xe, Hn = "") =>
        `<button type="button" class="bm-soon ${Hn}" data-soon="${xe}" title="${xe}"><i class="bm-ic" aria-hidden="true" style="--ba:url(/assets/ui/orig/coin-${Hn || "gold"}.png)"></i>${xe}</button>`;
    Fi(
      h.querySelector(".fbody"),
      `<div class="bm">
      <div class="bm-grid">${Pn}</div>
      <div class="bm-pages">${Array.from(
        {
          length: an,
        },
        (xe, Hn) =>
          `<button type="button" data-pg="${Hn}" class="${Hn === y ? "on" : ""}" aria-label="Túi ${Hn + 1}">${gt("main-bar/inventory-mobile")}<b>${Hn + 1}</b></button>`,
      ).join("")}</div>
      <div class="bm-menu"><button type="button" data-m="sort">${gt("bag/sort")}Sắp xếp</button><button type="button" data-m="char">${gt("main-bar/character")}Thông tin</button><button type="button" data-m="split">${gt("bag/split")}Tách</button><button type="button" data-m="stall">${gt("bag/stall")}Bày bán</button>
        <button type="button" data-m="wardrobe">${gt("bag/wardrobe")}Tủ ngoại trang</button>${Ln("Shop Kim Phiếu", "gold")}${Ln("Shop Ngân Phiếu", "silver")}<span class="bm-sp"></span><button type="button" data-m="lock">${gt("bag/lock")}${ut.itemLock?.locked ? "Khóa" : "Không khóa"}</button><button type="button" data-m="lockpw">${gt("bag/lock-password")}Đổi mã</button></div>
      <div class="bm-foot"><span title="Số ô đã dùng"><i>KG</i>${inventory.length}/${tn}</span><span title="Ngân lượng">${renderMoney(ut.player.cash)}</span>
        <span title="Xu của tài khoản (Ngự Các)">Xu ${(enhance?.xu?.() ?? 0).toLocaleString("vi-VN")}</span><span class="dim bm-tiem" role="button" data-soon="Shop Kim Phiếu" title="Tiệm Kim Phiếu">Kim phiếu ${It(ut, 3138)}</span><span class="dim bm-tiem" role="button" data-soon="Shop Ngân Phiếu" title="Tiệm Ngân Phiếu">Ngân phiếu ${It(ut, 3139)}</span></div></div>`,
    );
    Ao(h);
  }
  function Xt(z, wt) {
    let ut = (
      enhance?.canPut
        ? enhance.canPut(z)
        : enhance?.putsAny?.() ||
          (enhance?.enhancing() &&
            ["weapon", "cloth", "cap", "shoe", "cape"].includes(z.slot))
    )
      ? '<button type="button" data-tb="put">Đặt vào</button>'
      : "";
    Ct(
      z,
      wt,
      `${ut}${z.fashion && !(z.expire > 0) ? '<button type="button" data-tb="store">Cất tủ</button>' : ""}${z.gemOk ? '<button type="button" data-tb="gem">Đá quý</button>' : ""}<button type="button" data-tb="use" ${z.requirement ? "disabled" : ""}>${z.slot ? "Trang bị" : "Sử dụng"}</button><button type="button" data-tb="drop">Vứt</button>${getState()?.shop ? '<button type="button" data-tb="sell">Bán</button>' : ""}`,
      matchMedia("(pointer:coarse)").matches
        ? "Chạm 2 lần để sử dụng / mặc"
        : "Nhấp đúp để sử dụng / mặc",
    );
  }
  N.addEventListener("click", (z) => {
    let wt = z.target.closest("[data-tb]");
    if (!wt) return;
    if (wt.dataset.tb === "close") {
      N.hidden = true;
      return;
    }
    if (wt.dataset.tb === "itip") {
      N.hidden = true;
      di = "mouse";
      Ni?.click();
      return;
    }
    if (wt.dataset.tb === "unequip" || wt.dataset.tb === "unfz") {
      N.hidden = true;
      send(wt.dataset.tb === "unequip" ? "unequip" : "wardrobeUnwear", {
        slot: wt.dataset.slot,
      });
      return;
    }
    let ut = getState()?.inventory.find((Rt) => Rt.idx === k);
    N.hidden = true;
    if (ut) {
      if (wt.dataset.tb === "put") {
        enhance?.enhancePut(ut.idx);
      } else {
        if (wt.dataset.tb === "use") {
          send("item", {
            item: ut.idx,
          });
        } else {
          if (wt.dataset.tb === "store") {
            send("wardrobeStore", {
              item: ut.idx,
            });
          } else {
            if (wt.dataset.tb === "gem") {
              N.hidden = true;
              send("ceGem", {
                kind: K(ut),
                item: ut.idx,
              });
            } else {
              if (wt.dataset.tb === "drop") {
                X(ut);
              } else {
                if (
                  wt.dataset.tb === "sell" &&
                  confirm(`Bán ${readable(ut.name)}?`)
                ) {
                  send("sell", {
                    item: ut.idx,
                  });
                }
              }
            }
          }
        }
      }
    }
  });
  let un = (z, wt) => {
    let ut = getState(),
      Rt = wt.i ? Number(wt.i) : 0,
      tn = Rt && ut.inventory.find((an) => an.idx === Rt);
    if (fn) {
      let an = fn,
        Tn = Number(wt.pos);
      if (an.unSlot) {
        send("unequip", {
          slot: an.unSlot,
          to: Tn,
        });
      } else {
        if (an.idx !== Rt) {
          send("moveItem", {
            item: an.idx,
            to: Tn,
          });
        }
      }
      Rn();
      if (tn && an.idx !== Rt) {
        k = Rt;
        Uo(tn, z);
      }
      return;
    }
    if (tn) {
      if (z.shiftKey) {
        k = Rt;
        v = "";
        Ut();
        enhance?.tradeStall?.split(tn);
        return;
      }
      if (q(z, "i:" + Rt) && !tn.requirement) {
        send("item", {
          item: Rt,
        });
        return;
      }
      k = Rt;
      Uo(tn, z);
    }
  };
  h.querySelector(".fbody").addEventListener("click", (z) => {
    let wt = z.target.closest(
      "[data-i],[data-pos],[data-put],[data-pg],[data-m],[data-b],[data-soon],[data-cat]",
    );
    if (!wt) return;
    let dataset = wt.dataset,
      Rt = getState();
    if (dataset.put) {
      if (fn?.unSlot) {
        send("unequip", {
          slot: fn.unSlot,
        });
      }
      Rn();
      return;
    }
    if (dataset.cat) {
      Ie = dataset.cat;
      y = 0;
      v = "";
      Ut();
      return;
    }
    if (lt.picking() && dataset.i) {
      if (fn) {
        Rn();
      }
      lt.pick(Rt.inventory.find((an) => an.idx === Number(dataset.i)));
      return;
    }
    if (u() && dataset.pos !== void 0) {
      un(z, dataset);
      return;
    }
    if (dataset.soon) {
      h.hidden = true;
      fbagExtElement.hidden = true;
      send("voucherShop", {
        call: dataset.soon === "Shop Kim Phiếu" ? 43 : 44,
      });
      return;
    }
    if (dataset.i) {
      let an = Number(dataset.i),
        Tn = Rt.inventory.find((gn) => gn.idx === an);
      if (q(z, "i:" + an) && Tn && !Tn.requirement) {
        N.hidden = true;
        send("item", {
          item: an,
        });
        return;
      }
      k = an;
      v = "";
      Ut();
      if (Tn && !u()) {
        Xt(Tn, h.querySelector(`[data-i="${an}"]`));
      }
      return;
    }
    if (dataset.pg) {
      let an = Number(dataset.pg);
      if (st() && Ie === "all" && an >= Xl(wr, ba(Rt))) return;
      if (st()) {
        fbagExtElement.hidden = true;
      }
      y = an;
      v = "";
      Ut();
      return;
    }
    if (hn(dataset.m)) return;
    if (dataset.m === "char") dr();
    else if (dataset.m === "wardrobe")
      (u() || ((h.hidden = true), (fbagExtElement.hidden = true)),
        enhance?.collection?.open());
    else if (dataset.m === "stall") {
      if (fn) {
        Rn();
      }
      enhance?.tradeStall?.openStall();
      return;
    } else if (dataset.m === "ext") {
      fbagExtElement.hidden = !fbagExtElement.hidden;
      if (!fbagExtElement.hidden) {
        go();
        nt();
      }
      v = "";
      Ut();
      return;
    }
    let tn = Rt.inventory.find((an) => an.idx === k);
    if (tn) {
      if (dataset.b === "put") {
        enhance?.enhancePut(tn.idx);
      } else {
        if (dataset.b === "use") {
          send("item", {
            item: tn.idx,
          });
        } else {
          if (dataset.b === "store") {
            send("wardrobeStore", {
              item: tn.idx,
            });
          } else {
            if (dataset.b === "gem") {
              send("ceGem", {
                kind: K(tn),
                item: tn.idx,
              });
            } else {
              if (dataset.b === "drop") {
                X(tn);
              } else {
                if (
                  dataset.b === "sell" &&
                  confirm(`Bán ${readable(tn.name)}?`)
                ) {
                  send("sell", {
                    item: tn.idx,
                  });
                }
              }
            }
          }
        }
      }
    }
  });
  function hn(z) {
    if (z === "sort") send("sortItems", {});
    else if (z === "lock") lt.open();
    else if (z === "lockpw") lt.change();
    else if (z === "split") {
      let wt = getState(),
        ut = fn && !fn.unSlot ? fn : wt.inventory.find((Rt) => Rt.idx === k);
      if (fn) {
        Rn();
      }
      enhance?.tradeStall?.split(ut);
    } else return false;
    return true;
  }
  fbagExtElement.querySelector(".fbody").addEventListener("click", (z) => {
    let wt = z.target.closest("[data-i],[data-pos],[data-xpg]");
    if (!wt) return;
    let dataset = wt.dataset,
      Rt = getState();
    if (dataset.xpg) {
      _i = Number(dataset.xpg);
      ge = "";
      go();
      v = "";
      Ut();
      return;
    }
    if (lt.picking() && dataset.i) {
      if (fn) {
        Rn();
      }
      lt.pick(Rt.inventory.find((Tn) => Tn.idx === Number(dataset.i)));
      return;
    }
    if (u() && dataset.pos !== void 0) {
      un(z, dataset);
      return;
    }
    if (!dataset.i) return;
    let tn = Number(dataset.i),
      an = Rt.inventory.find((Tn) => Tn.idx === tn);
    if (q(z, "i:" + tn) && an && !an.requirement) {
      N.hidden = true;
      send("item", {
        item: tn,
      });
      return;
    }
    k = tn;
    v = "";
    Ut();
    go();
  });
  let Vt = [
      ["cap", "Đầu khôi"],
      ["cloth", "Áo"],
      ["shoe", "Quần"],
      ["jewel1", "Trang sức 1"],
      ["jewel2", "Trang sức 2"],
      ["weapon", "Vũ khí"],
    ],
    En = () => {
      let z = getState().equipment?.pet;
      if (!z) return "";
      let wt = Math.round((z.petVit ?? 100) / 100);
      return `<div class="pc-pet" style="display:flex;gap:8px;align-items:center;font-size:12px;margin:4px 0"><span>Linh thú cấp ${z.lv ?? 1} · Độ no ${wt}% · Linh tính ${z.petAbility ?? 0} · KN ${z.petExp ?? 0}</span><button type="button" data-a="petTrain">${z.petTrain ? "Dừng huấn luyện" : "Huấn luyện"}</button></div>`;
    },
    te = [
      ["book1", "Mật tịch"],
      ["book2", "Phụ mật tịch"],
      ["horse", "Ngựa"],
      ["pet", "Linh thú"],
    ],
    Kn = ["assist", "Phó vũ khí"],
    Qn = [["cape", "Áo choàng"], ...jh],
    Ke = new Set(Qn.map((z) => z[0])),
    Te = (z) =>
      z === "assist" || z === "pet" || Ke.has(z)
        ? ""
        : `style="--sil:url(/assets/ui/orig/slots-gray/${z}.webp)"`,
    ii = [
      ["str", "Sức mạnh"],
      ["eng", "Nội công"],
      ["vit", "Gân cốt"],
      ["dex", "Thân pháp"],
      ["obs", "Linh hoạt"],
    ],
    yi = {
      str: 0,
      dex: 1,
      eng: 2,
      vit: 3,
      obs: 4,
    },
    wo = () =>
      [
        ["artifact", "Dung luyện"],
        ["marriage", "Kết hôn"],
      ]
        .filter(([z]) => z === "marriage" || getState()?.systems?.[z])
        .map(
          ([z, wt]) =>
            `<button type="button" data-a="${z}" class="pc-sys">${wt}</button>`,
        )
        .join("");
  function Se(z = true) {
    let wt = getState(),
      player = wt.player,
      stats = wt.stats,
      tn = player.fashion || {},
      native = stats.native,
      Tn = (Nn) => (native?.bounce ? (native.bounce[yi[Nn]] ?? 0) : 0),
      gn = (Nn) =>
        native?.potentials
          ? (native.potentials[Nn] ?? 0) - Tn(Nn)
          : (stats.pot?.[Nn] ?? 0) + (stats.gear?.[Nn] ?? 0),
      Pn = JSON.stringify([
        "pc",
        z,
        ot() ? A : z ? T : C,
        player.info,
        player.name,
        wt.equipment,
        tn,
        player.showFashion,
        player.level,
        player.exp,
        wt.expNext,
        wt.canLevelUp,
        ot() && A === "info"
          ? null
          : [player.life, player.mana, player.stamina, stats],
        wt.freePoints,
        wt.systems,
        Object.keys(Pi).length,
        $,
        fn?.unSlot,
      ]);
    if (Pn === b) return;
    b = Pn;
    let Ln = (Nn, fe, qe = "") =>
        `<div class="r"><span>${Nn}</span><b class="${qe}">${r(fe ?? "")}</b></div>`,
      xe = (Nn) => (Array.isArray(Nn) ? Nn.join("-") : Nn),
      Hn =
        wt.expNext > 0
          ? Math.max(0, Math.min(100, (player.exp * 100) / wt.expNext))
          : 0,
      Yn = wt.canLevelUp
        ? `<button type="button" class="pc-lvup" data-a="levelUp">Lên cấp ${r(String(player.level + 1))}</button>`
        : "",
      Ae = ([Nn, fe]) => {
        let qe = wt.equipment[Nn];
        return _t(
          qe,
          "",
          qe
            ? `data-un="${Nn}" ${fn?.unSlot === Nn ? 'data-held="1"' : ""}`
            : `title="${fe}" aria-label="${fe}" ${Te(Nn)}`,
          qe ? "" : "sil",
        );
      },
      ue = (Nn, fe) => {
        let qe = nn(tn[Nn]);
        return _t(
          qe,
          "",
          qe
            ? `data-fz="${Nn}"`
            : `title="${Ql[fe][1]}" aria-label="${Ql[fe][1]}" ${Te(Ql[fe][0])}`,
          qe ? "" : "sil",
        );
      },
      Wn = (Nn, fe) => (wt.equipment[Ql[fe][0]] ? Ae(Ql[fe]) : ue(Nn, fe)),
      we = () => {
        let Nn = player.info || {},
          fe = (Nn.cur || [0, 0]).join(","),
          qe = "Chưa",
          Ee = (oi, Xi) =>
            `<div class="r"><span>${oi}</span><b>${r(String(Xi ?? ""))}</b></div>`,
          ze = Nn.matches ? Math.round(((Nn.wins || 0) * 100) / Nn.matches) : 0,
          ki = [["0,0", "Không"]].concat(
            (Nn.titles || []).map((oi) => [
              `${oi[0]},${oi[1]}`,
              readable(oi[2] || "")
                .replace(/<[^>]*>/g, "")
                .trim(),
            ]),
          );
        return `<div class="pc-news">
        <div class="nw-top"><img src="${$}" alt="" ${$ ? "" : 'style="visibility:hidden"'}><div class="nw-name">${r(readable(player.name || ""))}</div></div>
        <label class="nw-title"><span>Hiệu</span><select data-a="title" aria-label="Danh hiệu">${ki.map(([oi, Xi]) => `<option value="${oi}" ${oi === fe ? "selected" : ""}>${r(Xi)}</option>`).join("")}</select></label>
        <div class="nw-grid"><div>${Ee("Cấp", player.level)}${Ee("Thắng", Nn.wins || 0)}${Ee("Thua", Nn.loses || 0)}${Ee("Tỉ lệ thắng", `${ze}%`)}${Ee("Bang phái", readable(Nn.tong || "") || qe)}${Ee("Chức vụ", readable(Nn.tongDuty || "") || qe)}</div>
          <div>${Ee("Môn phái", Nn.faction || "Vô môn phái")}${Ee("Quân hàm", Nn.rank || "Binh sĩ")}${Ee("Công trạng", Nn.merit || 0)}${Ee("Trị PK", Nn.pk || 0)}${Ee("Danh vọng", Nn.rep || 0)}${Ee("Điểm sư môn", Nn.shimen || 0)}</div></div>
      </div>`;
      };
    if (ot()) {
      _({
        s: wt,
        p: player,
        st: stats,
        nat: native,
        range: xe,
        xpPct: Hn,
        gearSlot: Ae,
        outfitSlot: Wn,
        potMain: gn,
        potBonus: Tn,
      });
      if (A === "equip") {
        zt();
      }
      return;
    }
    if (z) {
      vi({
        s: wt,
        p: player,
        st: stats,
        nat: native,
        row: Ln,
        range: xe,
        xpPct: Hn,
        lvUp: Yn,
        gearSlot: Ae,
        outfitSlot: Wn,
        potMain: gn,
        potBonus: Tn,
      });
      zt();
      return;
    }
    Fi(
      p.querySelector(".fbody"),
      `<div class="pc-char">
      <div class="pc-tabs">${
        z
          ? [
              ["equip", "Trang bị"],
              ["info", "Tin tức"],
            ]
              .map(
                ([Nn, fe]) =>
                  `<button type="button" data-a="${Nn}" class="${T === Nn ? "on" : ""}" aria-pressed="${T === Nn}">${fe}</button>`,
              )
              .join("") + wo()
          : [
              ["equip", "Trang bị"],
              ["info", "Tin tức"],
              ["pot", "Tiềm năng"],
            ]
              .map(
                ([Nn, fe]) =>
                  `<button type="button" data-tab="${Nn}" class="${C === Nn ? "on" : ""}" aria-pressed="${C === Nn}">${fe}</button>`,
              )
              .join("") + wo()
      }</div>
      <div class="pc-body tab-${z ? "all" : C}${z && T === "info" ? " news" : ""}">
        <div class="pc-stats">
          ${z ? "" : we()}
          <div class="pc-box info vit">${Ln("Sinh lực", `${Math.ceil(player.life)}/${stats.maxLife}`, "hp")}${Ln("Nội lực", `${Math.ceil(player.mana)}/${stats.maxMana}`, "mp")}${Ln("Thể lực", `${player.stamina ?? stats.maxStamina}/${stats.maxStamina}`, "st")}</div>
          <div class="pc-box info cmb">${Ln("Lực chiến", Number.isSafeInteger(stats.combatPower) ? stats.combatPower.toLocaleString("vi-VN") : "—")}${Ln("Ngoại công", xe(stats.atk))}${Ln("Nội công", xe(stats.inner))}${Ln("Sát thương", stats.damage ?? 0)}${Ln("Chính xác", stats.hit)}
            ${native ? Ln("Ngoại phòng", `${native.armorPct[0]}% · ${native.armor?.[0] ?? 0}+${native.defence[0]}`) + Ln("Nội phòng", `${native.armorPct[1]}% · ${native.armor?.[1] ?? 0}+${native.defence[1]}`) : Ln("Ngoại phòng", `${stats.defRate?.[0] ?? 0}%+${stats.def?.[0] ?? 0}`) + Ln("Nội phòng", `${stats.defRate?.[1] ?? 0}%+${stats.def?.[1] ?? 0}`)}${Ln("Né tránh", stats.dodge)}
            ${Ln("Khắc né", `${stats.khacne ?? 0}`)}${Ln("Chí mạng", `${stats.crit ?? 0}%`)}${Ln("Xuất chiêu", stats.castSpeed ?? 0)}${Ln("Tốc độ đánh", native ? native.attackSpeed : stats.speed)}
            ${Ln("Tốc độ di chuyển", player.rates ? `${player.rates.walk}/${player.rates.run}` : "—")}
            ${stats.lifeReg || stats.manaReg ? Ln("Hồi phục", `${stats.lifeReg || 0} / ${stats.manaReg || 0}`) : ""}${!native && stats.resist ? Ln("Kháng", stats.resist) : ""}${stats.reflect ? Ln("Phản đòn", stats.reflect) : ""}</div>
          <div class="pc-box attrs pot">${ii.map(([Nn, fe]) => `<div class="r"><span>${fe}</span><b>${gn(Nn)}<i>+${Tn(Nn)}</i></b><button type="button" data-pt="${Nn}" data-label="${fe}" ${Lt(wt, Nn) ? "" : "disabled"} aria-label="Tăng ${fe}" title="Nhấp: +1 · Nhấn giữ: nhập số điểm">+</button><button type="button" disabled aria-label="Giảm ${fe}" title="Không hỗ trợ trả điểm">−</button></div>`).join("")}</div>
          <div class="r pot"><span>Tiềm năng</span><b>${wt.freePoints}</b></div>
        </div>
        ${z && T === "info" ? we() : ""}
        <div class="pc-gear"><div class="pc-col">${Vt.map(Ae).join("")}</div>
          <div class="pc-model"><img id="jx-prev" src="${$}" alt="" ${$ ? "" : 'style="visibility:hidden"'}>
            <div class="pc-anqi">${Ae(Kn)}</div>
            <label class="pc-fz" title="Hiển thị ngoại trang"><input type="checkbox" data-a="fashion" ${player.showFashion ? "checked" : ""} aria-label="Hiển thị ngoại trang"></label></div></div>
        <div class="pc-row">${Nh.map(Wn).join("")}${te.map(Ae).join("")}</div>
        ${wt.systems?.edition2026 ? `<div class="pc-row pc-x26">${Qn.map(Ae).join("")}</div>` : ""}
        ${En()}
        <div class="pc-foot"><div><span>Kinh nghiệm:</span> <b>${player.exp}</b></div><div><span>Lên cấp cần:</span> <b>${wt.expNext || "—"}</b></div>${Yn}
          <em class="pc-xpp">${Hn.toFixed(2).replace(".", ",")}%</em><div class="pc-xp" aria-hidden="true"><i style="width:${Hn}%"></i></div></div>
      </div></div>`,
    );
    zt();
  }
  function vi({
    s,
    p: wt,
    st: ut,
    nat,
    row,
    range,
    xpPct,
    lvUp,
    gearSlot,
    outfitSlot,
    potMain,
    potBonus,
  }) {
    let Yn = (Wn) => r(String(Wn ?? 0)),
      Ae = `<div class="pc-tabs">${[
        ["equip", "Thuộc tính"],
        ["info", "Tin tức"],
      ]
        .map(
          ([Wn, we]) =>
            `<button type="button" data-a="${Wn}" class="${T === Wn ? "on" : ""}" aria-pressed="${T === Wn}">${we}</button>`,
        )
        .join("")}${wo()}</div>`,
      ue;
    if (T === "info") {
      let Wn = wt.info || {},
        we = (Wn.cur || [0, 0]).join(","),
        Nn = "Chưa",
        fe = Wn.matches ? Math.round(((Wn.wins || 0) * 100) / Wn.matches) : 0,
        qe = [["0,0", "Không"]].concat(
          (Wn.titles || []).map((ze) => [
            `${ze[0]},${ze[1]}`,
            readable(ze[2] || "")
              .replace(/<[^>]*>/g, "")
              .trim(),
          ]),
        ),
        Ee = (ze, ki) =>
          `<div class="pc-box nw-grp"><div class="pc-sec"><span>${ze}</span></div>${ki.map(([oi, Xi]) => row(oi, String(Xi ?? ""))).join("")}</div>`;
      ue = `<div class="pc-body news">
        <div class="nw-fig">${$ ? `<img src="${$}" alt="">` : ""}<div class="nw-id"><b>${r(readable(wt.name || ""))}</b><small>Cấp ${Yn(wt.level)}</small></div></div>
        <div class="nw-side">
          <label class="pc-box nw-title"><span>Hiệu</span><select data-a="title" aria-label="Danh hiệu">${qe.map(([ze, ki]) => `<option value="${ze}" ${ze === we ? "selected" : ""}>${r(ki)}</option>`).join("")}</select></label>
          ${Ee("Tỷ võ", [
            ["Thắng", Wn.wins || 0],
            ["Thua", Wn.loses || 0],
            ["Tỉ lệ thắng", `${fe}%`],
          ])}
          ${Ee("Môn phái", [
            ["Môn phái", Wn.faction || "Vô môn phái"],
            ["Điểm sư môn", Wn.shimen || 0],
          ])}
          ${Ee("Giang hồ", [
            ["Bang phái", readable(Wn.tong || "") || Nn],
            ["Chức vụ", readable(Wn.tongDuty || "") || Nn],
            ["Quân hàm", Wn.rank || "Binh sĩ"],
            ["Công trạng", Wn.merit || 0],
            ["Trị PK", Wn.pk || 0],
            ["Danh vọng", Wn.rep || 0],
          ])}
        </div></div>`;
    } else {
      let Wn = (qe, Ee, ze, ki) =>
          `<div class="r"><span><i class="pc-dot" style="background:${Ee}" aria-hidden="true"></i>${qe}</span><b class="${ki}">${r(ze)}</b></div>`,
        we = (qe, Ee) =>
          nat
            ? `<div class="r"><span>${Ee}</span><b>${Yn(nat.armorPct[qe])}% · ${Yn(nat.defence[qe])} <i class="pc-gadd" title="Cộng từ trang bị">+${Yn(nat.armor?.[qe] ?? 0)}</i></b></div>`
            : row(Ee, `${ut.defRate?.[qe] ?? 0}%+${ut.def?.[qe] ?? 0}`),
        Nn = ii
          .map(
            ([qe, Ee]) =>
              `<div class="r"><span>${Ee}</span><b>${Yn(potMain(qe))} <i title="Cộng theo môn phái và cấp">+${Yn(potBonus(qe))}</i></b><button type="button" disabled aria-label="Giảm ${Ee}" title="Không hỗ trợ trả điểm">−</button><button type="button" data-pt="${qe}" data-label="${Ee}" ${Lt(s, qe) ? "" : "disabled"} aria-label="Tăng ${Ee}" title="Nhấp: +1 · Nhấn giữ: nhập số điểm">+</button></div>`,
          )
          .join(""),
        fe = s.expNext > 0 ? Math.max(0, s.expNext - wt.exp) : 0;
      ue = `<div class="pc-body tab-all">
        <div class="pc-stats">
          <div class="pc-box info vit">${Wn("Sinh lực", "#E35A50", `${Math.ceil(wt.life)} / ${ut.maxLife}`, "hp")}${Wn("Nội lực", "#4D8CEB", `${Math.ceil(wt.mana)} / ${ut.maxMana}`, "mp")}${Wn("Thể lực", "#5CC26B", `${wt.stamina ?? ut.maxStamina} / ${ut.maxStamina}`, "st")}</div>
          <div class="pc-box attrs pot"><div class="pc-sec"><span>Tiềm năng</span><b>${Yn(s.freePoints)} điểm</b></div>${Nn}</div>
          <div class="pc-box info cmb"><div class="pc-sec"><span>Chiến đấu</span></div>
            ${row("Lực chiến", Number.isSafeInteger(ut.combatPower) ? ut.combatPower.toLocaleString("vi-VN") : "—")}${row("Ngoại công", range(ut.atk))}${row("Nội công", range(ut.inner))}${row("Sát thương", ut.damage ?? 0)}${row("Chính xác", ut.hit)}${we(0, "Ngoại phòng")}${we(1, "Nội phòng")}${row("Né tránh", ut.dodge)}
            ${row("Khắc né", `${ut.khacne ?? 0}`)}${row("Chí mạng", `${ut.crit ?? 0}%`)}${row("Xuất chiêu", ut.castSpeed ?? 0)}${row("Tốc độ đánh", nat ? nat.attackSpeed : ut.speed)}
            ${row("Tốc độ di chuyển", wt.rates ? `${wt.rates.walk} / ${wt.rates.run}` : "—")}
            ${ut.lifeReg || ut.manaReg ? row("Hồi phục", `${ut.lifeReg || 0} / ${ut.manaReg || 0}`) : ""}${!nat && ut.resist ? row("Kháng", ut.resist) : ""}${ut.reflect ? row("Phản đòn", ut.reflect) : ""}
            ${nat ? '<p class="pc-note"><i>+xanh</i> = cộng từ trang bị</p>' : ""}</div>
        </div>
        <div class="pc-gw">
          <div class="pc-gear"><div class="pc-col">${Vt.map(gearSlot).join("")}</div>
            <div class="pc-model"><img id="jx-prev" src="${$}" alt="" ${$ ? "" : 'style="visibility:hidden"'}>
              <div class="pc-anqi">${gearSlot(Kn)}</div>
              <label class="pc-fz" title="Hiển thị ngoại trang"><input type="checkbox" data-a="fashion" ${wt.showFashion ? "checked" : ""}><span>Hiện ngoại trang</span></label></div></div>
          <div class="pc-row">${Nh.map(outfitSlot).join("")}${te.map(gearSlot).join("")}</div>
          ${s.systems?.edition2026 ? `<div class="pc-row pc-x26">${Qn.map(gearSlot).join("")}</div>` : ""}
          ${En()}
        </div>
        <div class="pc-foot" title="Kinh nghiệm: ${Yn(wt.exp)}${s.expNext > 0 ? ` / ${Yn(s.expNext)}` : ""}"><div class="pc-xprow"><span>Kinh nghiệm</span><em class="pc-xpp">${xpPct.toFixed(2).replace(".", ",")}%</em></div>
          <div class="pc-xp" aria-hidden="true"><i style="width:${xpPct}%"></i></div>
          ${s.canLevelUp ? `<small class="pc-xpok">Đã đủ kinh nghiệm lên cấp ${Yn(wt.level + 1)} · dư ${(wt.exp - s.expNext).toLocaleString("vi-VN")} điểm</small>${lvUp}` : s.expNext > 0 ? `<small>Còn ${fe.toLocaleString("vi-VN")} điểm để lên cấp ${Yn(wt.level + 1)}</small>` : ""}</div>
      </div>`;
    }
    Fi(p.querySelector(".fbody"), `<div class="pc-char">${Ae}${ue}</div>`);
  }
  function go() {
    if (fbagExtElement.hidden) return;
    let z = getState(),
      inventory = z.inventory,
      ut = ba(z),
      Rt = Xl(wr, ut);
    _i = Math.max(1, Math.min(_i, Rt - 1));
    let tn = JSON.stringify([
      inventory,
      _i,
      ut,
      k,
      fn?.idx,
      Object.keys(Pi).length,
    ]);
    if (tn !== ge) {
      ge = tn;
      let an = O(inventory),
        Tn = Array.from(
          {
            length: Xd(_i, wr, ut),
          },
          (Pn, Ln) => {
            let xe = _i * wr + Ln,
              Hn = an.get(xe);
            return _t(
              Hn,
              "",
              `data-pos="${xe}" ` +
                (Hn
                  ? `data-i="${Hn.idx}" ${Hn.idx === k ? 'data-sel="1"' : ""} ${Hn.idx === fn?.idx ? 'data-held="1"' : ""}`
                  : ""),
            );
          },
        ).join(""),
        gn =
          Rt > 2
            ? `<div class="pc-pages" role="group" aria-label="Trang túi">${Array.from(
                {
                  length: Rt - 1,
                },
                (Pn, Ln) =>
                  `<button type="button" data-xpg="${Ln + 1}" class="${Ln + 1 === _i ? "on" : ""}" aria-pressed="${Ln + 1 === _i}">Túi ${Ln + 1}</button>`,
              ).join("")}</div>`
            : "";
      Fi(
        fbagExtElement.querySelector(".fbody"),
        `<div class="pc-bag">${gn}<div class="pc-grid">${Tn}</div></div>`,
      );
    }
    Ao(fbagExtElement);
  }
  let _i = 1,
    ge = "",
    fn = null,
    Dn = null,
    me = false,
    ko = false,
    Ji = (z) => {
      if (Dn) {
        Dn.style.left = z.clientX - 18 + "px";
        Dn.style.top = z.clientY - 18 + "px";
      }
    };
  function Uo(z, wt) {
    Rn();
    fn = z;
    N.hidden = true;
    let ut = Pi[`${z.g},${z.d},${z.p}`];
    Dn = document.createElement(ut ? "img" : "div");
    Dn.id = "item-held";
    if (ut) {
      Dn.src = Fo(ut);
    }
    document.body.appendChild(Dn);
    document.body.classList.add("item-held");
    Ji(wt);
    v = "";
    Ut();
    if (!p.hidden) {
      Yt();
    }
  }
  function Rn() {
    if (fn) {
      fn = null;
      Dn?.remove();
      Dn = null;
      document.body.classList.remove("item-held");
      v = "";
      Ut();
      if (!p.hidden) {
        Yt();
      }
    }
  }
  addEventListener("pointermove", Ji, true);
  addEventListener(
    "keydown",
    (z) => {
      if (z.key === "Escape" && fn) {
        z.stopPropagation();
        Rn();
      }
    },
    true,
  );
  addEventListener(
    "click",
    (z) => {
      if (me && !ko) {
        me = false;
        z.preventDefault();
        z.stopPropagation();
        return;
      }
      if (!fn || z.target.closest("#fbag, #fbag-ext")) return;
      z.preventDefault();
      z.stopPropagation();
      let wt = fn,
        ut = z.target.closest("#fchar .jx-slot"),
        Rt = z.target.closest("#hotbar [data-hb-i]");
      if (wt.unSlot) {
        Rn();
        return;
      }
      if (z.target.closest("#jxstallm .ts-room")) {
        let tn = z.target.closest("[data-mp]");
        enhance?.tradeStall?.putAt(wt.idx, tn ? Number(tn.dataset.mp) : -1);
        Rn();
        return;
      }
      if (z.target.closest("#jxstore")) {
        let tn = z.target.closest("[data-sb-slot]");
        document.dispatchEvent(
          new CustomEvent("jxstore-drop", {
            detail: {
              item: wt.idx,
              slot: tn ? Number(tn.dataset.sbSlot) : null,
            },
          }),
        );
        Rn();
        return;
      }
      if (ut) {
        send("item", {
          item: wt.idx,
        });
      } else {
        if (Rt) {
          send("hotbar", {
            slot: Number(Rt.dataset.hbI),
            value: itemHotbarKey(wt),
          });
        }
      }
      Rn();
    },
    true,
  );
  for (let z of [h, fbagExtElement])
    z.addEventListener("contextmenu", (wt) => {
      if (wt.pointerType === "touch" || (wt.button !== 2 && !wt.ctrlKey))
        return;
      wt.preventDefault();
      if (fn) {
        Rn();
        return;
      }
      let ut = wt.target.closest("[data-i]");
      if (!ut) return;
      let Rt = getState().inventory.find(
        (an) => an.idx === Number(ut.dataset.i),
      );
      if (!Rt) return;
      let jxstoreElement = document.getElementById("jxstore");
      if (jxstoreElement && !jxstoreElement.hidden) {
        document.dispatchEvent(
          new CustomEvent("jxstore-drop", {
            detail: {
              item: Rt.idx,
              slot: null,
            },
          }),
        );
        return;
      }
      if (!wt.shiftKey) {
        if (Rt.requirement) {
          toast(readable(Rt.requirement));
        } else {
          send("item", {
            item: Rt.idx,
          });
        }
      }
    });
  let li = wr,
    Bi = [
      ["all", "Tất cả"],
      ["gear", "Trang bị"],
      ["med", "Dược phẩm"],
      ["other", "Khác"],
    ],
    ro = (z, wt) =>
      wt === "all" ||
      (wt === "gear"
        ? !!z.slot
        : wt === "med"
          ? !z.slot && z.g === 1
          : !z.slot && z.g !== 1),
    Ie = "all";
  function Qo() {
    let z = getState(),
      inventory = z.inventory,
      ut = ba(z);
    if (
      fn &&
      !(fn.unSlot
        ? z.equipment[fn.unSlot]
        : inventory.some((ue) => ue.idx === fn.idx))
    ) {
      Rn();
      return;
    }
    let Rt = (ue) =>
        !fbagExtElement.hidden &&
        Ie !== "all" &&
        Math.floor(ue.cell / wr) === _i,
      tn = inventory.filter((ue) => ro(ue, Ie) && !Rt(ue)),
      an = Ie === "all" ? 1 : Math.max(1, Math.ceil(tn.length / li));
    y = Math.min(y, an - 1);
    let Tn = JSON.stringify([
      "pc",
      inventory,
      Ie,
      y,
      ut,
      k,
      fn?.idx,
      fbagExtElement.hidden,
      _i,
      z.player.cash,
      It(z, 3138),
      It(z, 3139),
      Object.keys(Pi).length,
    ]);
    if (Tn === v) return;
    v = Tn;
    let gn = inventory.find((ue) => ue.idx === k),
      Pn = O(inventory),
      Ln = tn.slice(y * li, y * li + li),
      xe = (ue) =>
        Ie === "all"
          ? [y * li + ue, Pn.get(y * li + ue)]
          : [Ln[ue]?.cell, Ln[ue]],
      Hn = Array.from(
        {
          length: Ie === "all" ? Xd(y, li, ut) : li,
        },
        (ue, Wn) => {
          let [we, Nn] = xe(Wn);
          return _t(
            Nn,
            "",
            (we !== void 0 ? `data-pos="${we}" ` : 'data-put="1" ') +
              (Nn
                ? `data-i="${Nn.idx}" ${Nn.idx === k ? 'data-sel="1"' : ""} ${Nn.idx === fn?.idx ? 'data-held="1"' : ""}`
                : ""),
          );
        },
      ).join(""),
      Yn = inventory.length,
      Ae = (ue, Wn, we = ue) =>
        `<div class="pc-cur" title="${we}"><span>${ue}</span><b>${Wn}</b></div>`;
    Fi(
      h.querySelector(".fbody"),
      `<div class="pc-bag">
      <div class="pc-bagnav"><div class="pc-cats" role="tablist">${Bi.map(([ue, Wn]) => `<button type="button" role="tab" data-cat="${ue}" aria-selected="${ue === Ie}" class="${ue === Ie ? "on" : ""}">${Wn}</button>`).join("")}</div>
        ${
          an > 1
            ? `<div class="pc-pages" role="group" aria-label="Trang túi">${Array.from(
                {
                  length: an,
                },
                (ue, Wn) =>
                  `<button type="button" data-pg="${Wn}" class="${Wn === y ? "on" : ""}" aria-pressed="${Wn === y}">Trang ${Wn + 1}</button>`,
              ).join("")}</div>`
            : ""
        }</div>
      <div class="pc-bagmain"><div class="pc-grid">${Hn}</div>
        <div class="pc-tools">${le("sort", "Sắp xếp", "Tự động sắp xếp", "bag/sort")}${le("split", "Tách", "Tách ra (hoặc Shift + nhấp vào vật phẩm)", "bag/split")}${le("stall", "Bày bán", "Giao diện quản lý bày bán", "bag/stall")}${le("wardrobe", "Tủ ngoại trang", "Tủ ngoại trang", "bag/wardrobe")}${le("char", "Nhân vật", "Xem trang bị", "main-bar/character")}
          <span class="pc-tsep" aria-hidden="true"></span>${le("lock", "Khóa vật phẩm", "Khóa", "bag/lock")}${le("lockpw", "Đổi mật mã", "Đổi mật mã", "bag/lock-password")}
          ${le("ext", "Mở rộng túi", "Mở rộng hành trang", "", `ext${fbagExtElement.hidden ? "" : " on"}`)}</div></div>
      <div class="pc-weight" title="Số ô đã dùng"><span>Sức nặng</span><div class="pc-wbar"><i style="width:${Math.min(100, (Yn / ut) * 100)}%"></i></div><b>${Yn} / ${ut}</b></div>
      <div class="pc-money">${Ae(
        "Ngân lượng",
        renderMoney(z.player.cash, {
          full: true,
        }),
      )}${Ae("Kim phiếu", `${It(z, 3138)} <button type="button" class="pc-tiem" data-soon="Shop Kim Phiếu" title="Tiệm Kim Phiếu">[Tiệm]</button>`)}${Ae("Ngân phiếu", `${It(z, 3139)} <button type="button" class="pc-tiem" data-soon="Shop Ngân Phiếu" title="Tiệm Ngân Phiếu">[Tiệm]</button>`)}${Ae("Xu", (enhance?.xu?.() ?? 0).toLocaleString("vi-VN"), "Xu của tài khoản (Ngự Các)")}</div>
      ${gn ? `<div class="pc-sel"><b>${r(readable(gn.name))}</b>${(enhance?.canPut ? enhance.canPut(gn) : enhance?.putsAny?.() || (enhance?.enhancing() && gn.slot)) ? '<button type="button" data-b="put">Đặt vào</button>' : ""}${gn.fashion && !(gn.expire > 0) ? '<button type="button" data-b="store">Cất tủ</button>' : ""}${gn.gemOk ? '<button type="button" data-b="gem">Đá quý</button>' : ""}<button type="button" data-b="use" ${gn.requirement ? "disabled" : ""}>${gn.slot ? "Trang bị" : "Sử dụng"}</button><button type="button" data-b="drop">Vứt</button><button type="button" data-b="sell">Bán</button></div>` : ""}
    </div>`,
    );
    if (!fbagExtElement.hidden) {
      ge = "";
      go();
    }
    Ao(h);
  }
  for (let [z, wt] of [
    [
      p,
      (ut) =>
        ut.dataset.un
          ? getState().equipment[ut.dataset.un]
          : nn(getState().player.fashion?.[ut.dataset.fz]),
    ],
    [
      h,
      (ut) =>
        getState().inventory.find((Rt) => Rt.idx === Number(ut.dataset.i)),
    ],
    [
      fbagExtElement,
      (ut) =>
        getState().inventory.find((Rt) => Rt.idx === Number(ut.dataset.i)),
    ],
  ])
    (z.addEventListener("mouseover", (ut) => {
      if (!z.classList.contains("pc") || fn) return;
      let Rt = ut.target.closest("[data-un],[data-fz],[data-i]");
      if (Rt) {
        $t(
          () =>
            Kt(
              wt(Rt),
              matchMedia("(pointer:coarse)").matches
                ? Rt.dataset.i
                  ? "Chạm 2 lần để sử dụng / mặc"
                  : "Chạm 2 lần để tháo"
                : Rt.dataset.i
                  ? "Nhấp đúp để sử dụng / mặc"
                  : "Nhấp đúp để tháo",
            ),
          Rt,
        );
      }
    }),
      z.addEventListener("mouseout", (ut) => {
        if (!z.classList.contains("pc")) return;
        let Rt = ut.target.closest("[data-un],[data-fz],[data-i]");
        if (Rt && V === Rt && !Rt.contains(ut.relatedTarget)) {
          N.hidden = true;
        }
      }));
  let Li = (z) => {
      let wt = getState();
      if (!wt) return null;
      if (z.dataset.hslot !== void 0)
        return resolveHotbarSlot(wt, Number(z.dataset.hslot))?.named || null;
      let itip = z.dataset.itip,
        Rt = wt.inventory || [];
      if (itip.startsWith("w:")) return wt.equipment?.[itip.slice(2)] || null;
      if (itip.startsWith("s:")) {
        let gn = wt.shop?.items?.[Number(itip.slice(2))];
        return gn?.tip
          ? {
              ...gn.tip,
              shopBuy: gn.price,
            }
          : null;
      }
      if (/^\d+$/.test(itip))
        return Rt.find((gn) => String(gn.idx) === itip) || null;
      let [tn, an] = itip.split("#"),
        Tn = (gn) => gn && `${gn.g},${gn.d},${gn.p}` === tn;
      return (
        (an && Rt.find((gn) => String(gn.idx) === an && Tn(gn))) ||
        Object.values(wt.equipment || {}).find(Tn) ||
        Rt.find(Tn) ||
        null
      );
    },
    pa = false,
    di = "mouse",
    Ni = null,
    so = (z, wt, ut = "") => {
      pa = true;
      Ni = wt;
      if (u()) {
        $t(() => Kt(z), wt);
      } else {
        Ct(z, wt, ut && `<button type="button" data-tb="itip">${ut}</button>`);
      }
    },
    Ge = () => {
      if (pa) {
        pa = false;
        if (V === Ni) {
          N.hidden = true;
        }
      }
    };
  addEventListener(
    "pointerover",
    (z) => {
      if (z.pointerType !== "mouse" || fn || z.target.closest?.("#itemtip"))
        return;
      let wt = z.target.closest?.("[data-itip],[data-hslot]"),
        ut = wt && Li(wt);
      if (ut) {
        so(ut, wt);
      } else {
        Ge();
      }
    },
    true,
  );
  addEventListener(
    "pointerdown",
    (z) => {
      di = z.pointerType || "mouse";
      if (!z.target.closest?.("#itemtip")) {
        Ge();
      }
    },
    true,
  );
  addEventListener(
    "click",
    (z) => {
      if (di === "mouse") return;
      let wt = z.target.closest?.("[data-itip-tap]"),
        ut = wt && !wt.classList.contains("peek") && Li(wt);
      if (ut?.slot === "book") {
        so(ut, wt, wt.dataset.itipTap);
      }
    },
    true,
  );
  let be = null,
    mo = false;
  addEventListener(
    "pointerdown",
    (z) => {
      if (z.pointerType !== "mouse" || z.button !== 0 || !u()) return;
      if (fn && !fn.unSlot && z.target === getStage()?.renderer?.domElement) {
        z.preventDefault();
        z.stopImmediatePropagation();
        let Rt = getState()?.inventory.find((tn) => tn.idx === fn.idx);
        Rn();
        sr();
        if (Rt) {
          X(Rt);
        }
        return;
      }
      if (
        !z.target.closest?.(
          "#fbag [data-pos], #fbag-ext [data-pos], #fchar [data-un], #fchar [data-fz]",
        ) &&
        !fn
      )
        return;
      let ut = !!fn;
      clearTimeout(Nr);
      mo = false;
      me = ko = true;
      try {
        z.target.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            view: window,
            clientX: z.clientX,
            clientY: z.clientY,
            shiftKey: z.shiftKey,
            ctrlKey: z.ctrlKey,
            altKey: z.altKey,
            detail: 1,
          }),
        );
      } finally {
        ko = false;
      }
      if (!ut && fn && !fn.unSlot && !z.shiftKey) {
        be = {
          idx: fn.idx,
          g: fn.g,
          d: fn.d,
          p: fn.p,
          x: z.clientX,
          y: z.clientY,
          ghost: null,
          mouse: true,
          id: z.pointerId,
        };
      }
    },
    true,
  );
  addEventListener(
    "pointerup",
    () => {
      if (me) {
        setTimeout(() => {
          me = false;
        }, 0);
      }
    },
    true,
  );
  let Ba = document.createElement("style");
  Ba.textContent = `#fbag [data-i],#fbag-ext [data-i]{touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
#bag-ghost{position:fixed;z-index:10003;width:52px;height:52px;object-fit:contain;transform:translate(-50%,-115%);pointer-events:none;filter:drop-shadow(0 3px 4px #000);opacity:.9}`;
  document.head.append(Ba);
  let Nr = 0,
    sr = () => {
      clearTimeout(Nr);
      mo = true;
      Nr = setTimeout(() => {
        mo = false;
      }, 700);
    },
    Zi = () => {
      let z = be;
      be = null;
      if (z?.ghost) {
        sr();
      }
      z?.ghost?.remove();
      is(null);
      if (z?.mouse && Dn) {
        Dn.style.visibility = "";
      }
      if (z?.host)
        try {
          z.host.releasePointerCapture(z.id);
        } catch {}
      return z;
    };
  addEventListener(
    "pointerdown",
    (z) => {
      if (z.isPrimary !== false) {
        clearTimeout(Nr);
        mo = false;
      }
      if (be && z.pointerId !== be.id) {
        Zi();
      }
    },
    true,
  );
  for (let z of [h, fbagExtElement])
    z.addEventListener("dragstart", (wt) => {
      if (wt.target.closest?.("[data-i]")) {
        wt.preventDefault();
      }
    });
  for (let z of [h, fbagExtElement])
    z.addEventListener("pointerdown", (wt) => {
      let ut = wt.target.closest("[data-i]");
      if (
        !ut ||
        fn ||
        be ||
        wt.button > 0 ||
        wt.shiftKey ||
        wt.isPrimary === false ||
        lt.picking()
      )
        return;
      let Rt = getState()?.inventory.find(
        (tn) => tn.idx === Number(ut.dataset.i),
      );
      if (Rt) {
        be = {
          idx: Rt.idx,
          g: Rt.g,
          d: Rt.d,
          p: Rt.p,
          x: wt.clientX,
          y: wt.clientY,
          ghost: null,
          id: wt.pointerId,
          host: z,
          mouse: wt.pointerType === "mouse",
        };
      }
    });
  let is = (z) => {
      for (let wt of document.querySelectorAll(".drag-over"))
        wt.classList.remove("drag-over");
      z?.classList.add("drag-over");
    },
    qo = (z, wt) => {
      let ut = document.elementFromPoint(z, wt);
      return (
        ut?.closest?.("#hotbar [data-hb-i]") ||
        ut?.closest?.("#jxstallm [data-mp]") ||
        ut?.closest?.("#jxstallm .ts-room") ||
        ut?.closest?.("#jxstore [data-sb-slot]") ||
        ut?.closest?.("#fbag [data-pos], #fbag-ext [data-pos]") ||
        ut?.closest?.("#jxstore")
      );
    },
    lr = (z) =>
      getState()?.inventory.find(
        (wt) =>
          wt.idx === z.idx && wt.g === z.g && wt.d === z.d && wt.p === z.p,
      );
  addEventListener(
    "pointermove",
    (z) => {
      if (!be || z.pointerId !== be.id) return;
      if (be.host?.hidden || !lr(be)) {
        Zi();
        return;
      }
      if (!be.ghost) {
        if (Math.hypot(z.clientX - be.x, z.clientY - be.y) < 8) return;
        let ut = lr(be);
        if (!ut) {
          Zi();
          return;
        }
        if (be.host)
          try {
            be.host.setPointerCapture(z.pointerId);
          } catch {}
        let Rt = Pi[`${ut.g},${ut.d},${ut.p}`];
        be.ghost = document.createElement(Rt ? "img" : "div");
        be.ghost.id = "bag-ghost";
        if (Rt) {
          be.ghost.src = Fo(Rt);
        }
        document.body.appendChild(be.ghost);
        N.hidden = true;
        if (be.mouse && Dn) {
          Dn.style.visibility = "hidden";
        }
      }
      z.preventDefault();
      z.stopPropagation();
      be.ghost.style.left = z.clientX + "px";
      be.ghost.style.top = z.clientY + "px";
      let wt = qo(z.clientX, z.clientY);
      is(
        wt?.matches("[data-hb-i],[data-sb-slot],[data-pos],[data-mp]")
          ? wt
          : null,
      );
    },
    {
      capture: true,
      passive: false,
    },
  );
  let os = (z) => {
    if (!be || z.pointerId !== be.id) return;
    let wt = be,
      ut = !!wt.ghost,
      Rt = lr(wt),
      tn = z.type === "pointerup" && ut ? qo(z.clientX, z.clientY) : null;
    Zi();
    if (
      !!ut &&
      (sr(),
      z.preventDefault(),
      z.stopPropagation(),
      !(z.type !== "pointerup" || !Rt || wt.host?.hidden))
    ) {
      if (!tn) {
        if (wt.mouse) {
          Rn();
        }
        return;
      }
      if (wt.mouse) {
        Rn();
      }
      if (tn.closest("#hotbar")) {
        send("hotbar", {
          slot: Number(tn.dataset.hbI),
          value: itemHotbarKey(Rt),
        });
      } else {
        if (tn.closest("#jxstallm")) {
          enhance?.tradeStall?.putAt(
            wt.idx,
            tn.dataset.mp !== void 0 ? Number(tn.dataset.mp) : -1,
          );
        } else {
          if (tn.closest("#jxstore")) {
            document.dispatchEvent(
              new CustomEvent("jxstore-drop", {
                detail: {
                  item: wt.idx,
                  slot:
                    tn.dataset.sbSlot !== void 0
                      ? Number(tn.dataset.sbSlot)
                      : null,
                },
              }),
            );
          } else {
            if (tn.dataset.pos !== void 0 && Number(tn.dataset.i) !== wt.idx) {
              send("moveItem", {
                item: wt.idx,
                to: Number(tn.dataset.pos),
              });
            }
          }
        }
      }
    }
  };
  addEventListener("pointerup", os, true);
  addEventListener("pointercancel", os, true);
  addEventListener("blur", () => {
    if (be && !be.mouse) {
      Zi();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && be && !be.mouse) {
      Zi();
    }
  });
  addEventListener(
    "keydown",
    (z) => {
      if (z.key === "Escape" && be && !be.mouse) {
        Zi();
      }
    },
    true,
  );
  addEventListener(
    "click",
    (z) => {
      if (mo) {
        z.preventDefault();
        z.stopImmediatePropagation();
        mo = false;
      }
    },
    true,
  );
  function dr(z = false) {
    if (z && !p.hidden) {
      p.hidden = true;
      return;
    }
    p.hidden = false;
    Yt();
    R(p);
  }
  function ji(z = false) {
    if (z && !h.hidden) {
      h.hidden = true;
      fbagExtElement.hidden = true;
      return;
    }
    h.hidden = false;
    Ut();
    R(h);
  }
  function Ao(z) {
    let wt = getState(),
      ut = wt.itemCd || {};
    for (let Rt of z.querySelectorAll(".jx-slot[data-i]")) {
      let tn = wt.inventory.find((Pn) => Pn.idx === Number(Rt.dataset.i)),
        an = tn && ut[`${tn.g},${tn.d},${tn.p}`],
        Tn = an ? Math.max(0, an[0] - wt.time) : 0,
        gn = Rt.querySelector(":scope > .icd");
      Rt.classList.toggle("cd", Tn > 0);
      if (!(Tn > 0)) {
        gn?.remove();
        continue;
      }
      if (!gn) {
        gn = document.createElement("b");
        gn.className = "icd";
        Fi(gn, "<em></em>");
        Rt.appendChild(gn);
      }
      gn.style.setProperty("--cd", Math.min(1, Tn / (an[1] || Tn)).toFixed(3));
      gn.firstChild.textContent =
        Tn >= 1e4 ? String(Math.ceil(Tn / 1e3)) : (Tn / 1e3).toFixed(1);
    }
  }
  function Yo() {
    if (getState()) {
      if (!p.hidden) {
        Yt();
      }
      if (!h.hidden) {
        Ut();
        Ao(h);
      }
      if (!fbagExtElement.hidden) {
        go();
        Ao(fbagExtElement);
      }
    }
  }
  return {
    openChar: dr,
    openBag: ji,
    refresh: Yo,
    isOpen: () => !p.hidden || !h.hidden || !fbagExtElement.hidden,
    itemTip: (z, wt, ut = "", Rt = "") => {
      if (!z) {
        N.hidden = true;
        return;
      }
      if (u()) {
        $t(() => Kt(z, ut), wt);
      } else {
        Ct(z, wt, Rt, ut);
      }
    },
    hideTip: (z) => {
      if (!z || z === V) {
        N.hidden = true;
      }
    },
  };
}
var x6 = `
#jxstore{left:calc(6px + var(--sa-l,0px));top:calc(6px + var(--sa-t,0px));width:min(360px,calc(50vw - 12px));
  max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px));overflow:auto;--c:clamp(36px,calc((100dvh - 230px) / 7.4),56px)}
#jxstore .jxp-body{display:block;padding:4px 8px 8px}
.sb{position:relative;display:flex;flex-direction:column;gap:6px}.sb-main,.sb-side{display:flex;flex-direction:column;gap:6px;min-width:0}
.sb-pages{display:flex;gap:3px;flex-wrap:wrap;justify-content:center}
.sb-pages button{min-width:30px;height:28px;padding:0 6px;border:1px solid #818387;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);
  color:#fff;font:600 13px var(--lg-font);touch-action:manipulation}
.sb-pages button.on{background:linear-gradient(180deg,#9fe0c1,#64666a);border-color:#d7efe3;box-shadow:0 0 6px rgba(159,224,193,.6)}
.sb-pages button.lk::after{content:'🔒';margin-left:2px;font-size:10px}
.sb-pages button:disabled{opacity:.35}
.sb-grid{position:relative;display:grid;grid-template-columns:repeat(5,var(--c));grid-auto-rows:var(--c);gap:3px;justify-content:center;padding:5px;
  border:1px solid #616367;border-radius:4px;background:#27292d;box-shadow:inset 0 0 10px rgba(0,0,0,.45)}
.sb-cell{position:relative;padding:2px;border:1px solid #3c3e42;border-radius:3px;background:radial-gradient(circle at 50% 40%,#3f4145,#232529);touch-action:none;user-select:none}
.sb-cell img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.sb-cell i{position:absolute;right:2px;bottom:0;color:#fff;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000;pointer-events:none}
.sb-cell.on{outline:2px solid #ffd23a}.sb-cell.over{outline:2px dashed #9fe0c1}
#fbag .jx-slot.over,#fbag-ext .jx-slot.over{outline:2px dashed #9fe0c1;outline-offset:-2px}
.sb-cell.has{background:radial-gradient(circle at 50% 40%,#6b2724,#3e1513);border-color:#3a1714;cursor:grab}
.sb-veil{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:4px;
  background:rgba(11,13,17,.78);color:#f3d27a;font:600 14px var(--lg-font);text-align:center}
.sb-veil b{font-size:30px}
.sb-money{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:5px 8px;border:1px solid #616367;border-radius:4px;background:#24262a;font:13px var(--lg-font)}
.sb-money span{flex:1;min-width:120px}.sb-money b{color:#f3d27a}
.sb-btns{display:flex;gap:6px;flex-wrap:wrap}
.sb-btns button,.sb-money button{flex:1;min-height:34px;padding:0 8px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);
  color:#fff;font:600 13px var(--lg-font);touch-action:manipulation}
.sb-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;border-color:#e4bd69}
.sb-btns button:disabled,.sb-money button:disabled{opacity:.4}
.sb-hint{margin:0;text-align:center;color:#bfe0c9;font:12px var(--lg-font)}
.sb-pop form{display:flex;flex-direction:column;gap:7px}
.sb-pop label{display:flex;gap:6px;align-items:center;color:#d8eadf;font:13px var(--lg-font)}
.sb-pop input[type=password],.sb-pop input[type=number]{min-height:36px;padding:0 8px;font-size:16px;text-align:left}
.sb-pop input[type=checkbox]{width:18px;height:18px;accent-color:#e9c46a}
.sb-pop p{margin:0;color:#bfe0c9;font:12px/1.35 var(--lg-font)}
.sb-pop .row{display:flex;gap:6px}.sb-pop .row button{flex:1}
.sb-pop .err{color:#ff8a76}
#sb-ghost{position:fixed;z-index:100;width:44px;height:44px;margin:-22px 0 0 -22px;pointer-events:none;opacity:.85;filter:drop-shadow(0 3px 6px #000)}
@media (max-width:760px) and (orientation:portrait){#jxstore{left:6px;right:6px;width:auto;max-height:50dvh;--c:clamp(28px,calc((50dvh - 190px) / 7.2),48px)}}
@media (max-height:560px){#jxstore{width:min(470px,calc(50vw - 12px));--c:clamp(26px,calc((100dvh - 132px - var(--sa-t,0px) - var(--sa-b,0px)) / 7.3),44px)}
  #jxstore .jxp-head{height:32px}#jxstore .jxp-head b{font-size:15px;line-height:22px}
  .sb{flex-direction:row;align-items:flex-start}.sb-main{flex:none}.sb-side{flex:1}
  .sb-pages{display:grid;grid-template-columns:repeat(5,1fr);gap:2px}.sb-pages button{min-width:0;height:22px;font-size:11px;padding:0}
  .sb-money span{min-width:0;flex-basis:100%}.sb-side .sb-btns{flex-direction:column}.sb-hint{display:none}.sb-btns button,.sb-money button{min-height:30px;font-size:12px}}
`;
var Eh = {
  BOX_LOCKED: "Rương đang khóa",
  BOX_FULL: "Rương đã đầy",
  BAG_FULL: "Hành trang đầy; bấm vào ô có đồ để đổi chỗ",
  NOT_ENOUGH_MONEY: "Không đủ ngân lượng",
  MONEY_LIMIT: "Vượt quá số tiền tối đa",
  WRONG_PASSWORD: "Sai mật khẩu",
  NOT_ENOUGH_CASH: "Không đủ ngân lượng trả phí",
  BAD_PASSWORD: "Mật khẩu 1–16 ký tự (chữ, số, ký hiệu không dấu)",
  HAS_PASSWORD: "Rương đã có mật khẩu",
  NO_PASSWORD: "Rương chưa đặt mật khẩu",
  NO_PAGES: "Chọn trang cần khóa",
  BAD_SLOT: "Ô này chưa mở",
  LOCK_DISABLED: "Rương này không dùng được khóa",
  STALE_BOX: "Rương đã đóng",
};
function Hf({
  frame,
  send,
  getState,
  text,
  escape: o,
  icon,
  openBag,
  toast,
  itemTip = () => {},
  hideTip = () => {},
}) {
  installMoneyStyles();
  let p = document.createElement("style");
  p.id = "storebox-style";
  p.textContent = x6;
  document.head.appendChild(p);
  let h = frame("jxstore", "Rương chứa đồ"),
    g = h.querySelector(".jxp-body");
  g.innerHTML =
    '<div class="sb"><div class="sb-main"></div><div class="sb-side"></div></div>';
  let u = g.querySelector(".sb"),
    c = u.querySelector(".sb-main"),
    m = u.querySelector(".sb-side"),
    f = "",
    w = false,
    x = null,
    b = "",
    v = 0,
    y = -1,
    k = null,
    C = "",
    T = -1,
    $ = null,
    M = false,
    E = () => {
      T = -1;
      $?.remove();
      $ = null;
      document.body.classList.remove("storebox-held");
    },
    S = () => getState()?.storeBox,
    P = () => {
      if (x) {
        send("storeClose", {
          box: x,
        });
      }
      x = null;
      k = null;
      f = "";
      w = false;
      u.querySelector(".sb-pop")?.remove();
      h.hidden = true;
      hideTip();
      E();
      document.body.classList.remove("jxenh-open");
    };
  h.querySelector(".jxp-x").onclick = P;
  let q = (A) => {
      let B = A && icon(A);
      return B ? `<img src="${B}" alt="">` : "";
    },
    N = (A) => o(text(A?.name || "").replace(/<[^>]*>/g, "")),
    D = (A) => {
      let B = String(A?.message || A || ""),
        j = B.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      return Eh[j] || B;
    },
    V = (A, B, { silent = false } = {}) =>
      Promise.resolve(
        send(A, {
          box: x,
          ...B,
        }),
      ).catch((F) => {
        if (!silent) {
          toast?.(D(F));
        }
        throw F;
      }),
    ft = (A, B) => A.locked && (B === 0 ? A.page1Locked : A.pagesLocked);
  function Q(A) {
    let B = (O, ct) => `<p>${O}: <b>${Da(ct)}</b></p>`,
      j = (O, ct) =>
        `<input type="password" name="${O}" autocomplete="off" maxlength="16" placeholder="${ct}">`,
      F = '<p class="err" data-sb-error role="alert" hidden></p>',
      J =
        '<label><input type="checkbox" name="p1" checked>Trang 1</label><label><input type="checkbox" name="p2" checked>Trang 2 trở đi</label>',
      _ = {
        deposit: `<b>Gửi tiền vào rương</b><p>Hành trang: <span data-sb-available>${renderMoney(getState().player.cash)}</span></p>${renderMoneyInputs("amount", 0)}`,
        withdraw: `<b>Rút tiền từ rương</b><p>Trong rương: <span data-sb-available>${renderMoney(A.money)}</span></p>${renderMoneyInputs("amount", 0)}`,
        unlock: `<b>Mở khóa rương</b>${j("password", "Mật khẩu")}${J}`,
        lock: A.password
          ? `<b>Khóa rương</b>${J}`
          : `<b>Đặt mật khẩu và khóa rương</b>${B("Phí đặt mật khẩu", 2e3)}${j("password", "Mật khẩu mới")}${j("again", "Nhập lại")}${J}`,
        set: `<b>Đặt mật khẩu rương</b>${B("Phí", 2e3)}${j("password", "Mật khẩu mới")}${j("again", "Nhập lại")}`,
        change: `<b>Đổi mật khẩu</b>${B("Phí", 200)}${j("password", "Mật khẩu cũ")}${j("next", "Mật khẩu mới")}${j("again", "Nhập lại")}`,
        clear: `<b>Hủy mật khẩu</b>${B("Phí", 200)}${j("password", "Mật khẩu")}`,
        forget: A.forgetting
          ? "<b>Quên mật khẩu</b><p data-sb-forget-left></p>"
          : "<b>Quên mật khẩu</b><p>Gửi yêu cầu xóa mật khẩu: sau 7 ngày, lần vào game kế tiếp rương được mở khóa và mật khẩu bị xóa.</p>",
      },
      et =
        {
          forget: A.forgetting ? "Hủy yêu cầu" : "Gửi yêu cầu",
        }[k] || "Xác nhận";
    return `<div class="jxp-pop sb-pop"><form data-sb-form="${k}">${_[k]}${F}<div class="row"><button type="submit" class="go">${et}</button><button type="button" data-sb-cancel>Đóng</button></div></form></div>`;
  }
  function X() {
    let A = S();
    if (h.hidden || !A) return;
    let B = getState(),
      j = JSON.stringify([
        A,
        v,
        y,
        B.player.cash,
        !!icon({
          g: 2,
          d: 2,
          p: 7,
        }),
      ]);
    if (j !== b) {
      b = j;
      v = Math.min(v, A.pages - 1);
      let ct = A.cols * A.rows,
        yt = v * ct,
        at = Array.from(
          {
            length: ct,
          },
          (kt, Bt) => {
            let Nt = yt + Bt,
              ht = A.items.find((Kt) => Kt.slot === Nt);
            return `<div class="sb-cell ${ht ? "has" : ""} ${Nt === y ? "on" : ""}" data-sb-slot="${Nt}">${q(ht)}${ht?.n > 1 ? `<i>${ht.n}</i>` : ""}</div>`;
          },
        ).join(""),
        tt = Array.from(
          {
            length: A.maxPages,
          },
          (kt, Bt) =>
            Bt < A.pages
              ? `<button type="button" data-sb-page="${Bt}" class="${Bt === v ? "on" : ""} ${ft(A, Bt) ? "lk" : ""}">${Bt + 1}</button>`
              : `<button type="button" disabled title="Chưa mở rộng">${Bt + 1}</button>`,
        ).join(""),
        Y = ft(A, v)
          ? '<div class="sb-veil"><b>🔒</b>Trang đang khóa<button type="button" data-sb-pop="unlock">Mở khóa</button></div>'
          : "",
        L = y >= 0 && A.items.find((kt) => kt.slot === y),
        K = A.lockable
          ? A.locked
            ? '<button type="button" class="go" data-sb-pop="unlock">Mở khóa</button><button type="button" data-sb-pop="forget">Quên mật khẩu</button>'
            : `<button type="button" data-sb-pop="lock">Khóa rương</button>${A.password ? '<button type="button" data-sb-pop="change">Đổi mật khẩu</button><button type="button" data-sb-pop="clear">Hủy mật khẩu</button>' : '<button type="button" data-sb-pop="set">Đặt mật khẩu</button>'}`
          : "";
      c.innerHTML = `<div class="sb-pages">${tt}</div><div class="sb-grid">${at}${Y}</div>`;
      m.innerHTML = `${L ? `<div class="sb-btns"><button type="button" class="go" data-sb-out="${L.slot}" ${A.locked ? "disabled" : ""}>Lấy ra: ${N(L)}</button></div>` : ""}
      <div class="sb-money"><span>Tiền trong rương: ${renderMoney(A.money)}</span>
        <button type="button" data-sb-pop="deposit" ${A.locked ? "disabled" : ""}>Gửi tiền</button><button type="button" data-sb-pop="withdraw" ${A.locked || !A.money ? "disabled" : ""}>Rút tiền</button></div>
      <div class="sb-btns">${K}</div>
      <p class="sb-hint">${A.locked ? "Rương đang khóa: nhập mật khẩu để lấy đồ." : "Nhấp chuột phải vào đồ trong Hành Trang để cất. Kéo đồ sang Hành Trang để lấy ra."}</p>`;
    }
    let F = k
      ? JSON.stringify([
          x,
          k,
          k === "lock" && A.password,
          k === "forget" && A.forgetting,
        ])
      : "";
    if (F !== f) {
      u.querySelector(".sb-pop")?.remove();
      f = F;
      if (k) {
        u.insertAdjacentHTML("beforeend", Q(A));
        u.querySelector(".sb-pop input")?.focus({
          preventScroll: true,
        });
      }
    }
    let J = u.querySelector("[data-sb-error]");
    if (J) {
      J.textContent = C;
      J.hidden = !C;
    }
    let _ = u.querySelector("[data-sb-available]");
    if (_) {
      _.innerHTML = renderMoney(k === "deposit" ? B.player.cash : A.money);
    }
    let et = u.querySelector("[data-sb-forget-left]");
    if (et) {
      et.textContent = `Đang chờ xóa mật khẩu: còn ${Math.ceil(A.forgetLeft / 86400)} ngày (kiểm tra khi vào game).`;
    }
    let O = u.querySelector('[type="submit"]');
    if (O) {
      O.disabled = w;
    }
  }
  g.addEventListener("click", (A) => {
    let B = A.target.closest(
      "[data-sb-page],[data-sb-pop],[data-sb-cancel],[data-sb-out],[data-sb-slot]",
    );
    if (!B || !x) return;
    let dataset = B.dataset;
    if (dataset.sbPage !== void 0) ((v = Number(dataset.sbPage)), (y = -1));
    else if (dataset.sbPop !== void 0) ((k = dataset.sbPop), (C = ""));
    else if (dataset.sbCancel !== void 0) ((k = null), (C = ""));
    else if (dataset.sbOut !== void 0)
      (V("storeOut", {
        slot: Number(dataset.sbOut),
        to: -1,
      }).catch(() => {}),
        (y = -1));
    else if (dataset.sbSlot !== void 0) {
      if (ot) return;
      let F = Number(dataset.sbSlot),
        J = S()?.items.some((_) => _.slot === F);
      if (y >= 0 && y !== F) {
        V("storeMove", {
          from: y,
          to: F,
        }).catch(() => {});
        y = -1;
      } else {
        y = J && y !== F ? F : -1;
      }
    }
    b = "";
    X();
    if (dataset.sbSlot !== void 0 && y >= 0 && lt !== "mouse") {
      _t(y);
    } else {
      if (dataset.sbSlot !== void 0 && lt !== "mouse") {
        hideTip();
      }
    }
  });
  g.addEventListener("dblclick", (A) => {
    let B = A.target.closest("[data-sb-slot]");
    if (!(
      !B ||
      !x ||
      !S()?.items.some((j) => j.slot === Number(B.dataset.sbSlot))
    )) {
      y = -1;
      hideTip();
      V("storeOut", {
        slot: Number(B.dataset.sbSlot),
        to: -1,
      }).catch(() => {});
    }
  });
  addEventListener(
    "pointerdown",
    (A) => {
      if (A.pointerType !== "mouse" || !x || h.hidden) return;
      if (A.button === 2 && T >= 0) {
        A.preventDefault();
        A.stopImmediatePropagation();
        E();
        y = -1;
        b = "";
        X();
        return;
      }
      if (A.button !== 0) return;
      let B = A.target.closest?.("#jxstore [data-sb-slot]"),
        j = A.target.closest?.("#fbag [data-pos], #fbag-ext [data-pos]");
      if (T < 0) {
        if (!B || document.body.classList.contains("item-held") || S()?.locked)
          return;
        let F = Number(B.dataset.sbSlot),
          J = S()?.items.find((et) => et.slot === F);
        if (!J) return;
        T = F;
        y = F;
        b = "";
        X();
        hideTip();
        let _ = icon(J);
        $ = document.createElement(_ ? "img" : "div");
        $.id = "sb-ghost";
        if (_) {
          $.src = _;
        }
        document.body.appendChild($);
        document.body.classList.add("storebox-held");
        $.style.left = `${A.clientX}px`;
        $.style.top = `${A.clientY}px`;
      } else if (j)
        (V("storeOut", {
          slot: T,
          to: Number(j.dataset.pos),
        }).catch(() => {}),
          E(),
          (y = -1),
          (b = ""),
          X());
      else if (B) {
        let F = Number(B.dataset.sbSlot);
        if (F !== T) {
          V("storeMove", {
            from: T,
            to: F,
          }).catch(() => {});
        }
        E();
        y = -1;
        b = "";
        X();
      } else {
        E();
        y = -1;
        b = "";
        X();
        return;
      }
      M = true;
      A.preventDefault();
      A.stopImmediatePropagation();
    },
    true,
  );
  addEventListener(
    "pointermove",
    (A) => {
      if ($) {
        $.style.left = `${A.clientX}px`;
        $.style.top = `${A.clientY}px`;
      }
    },
    true,
  );
  addEventListener(
    "pointerup",
    () => {
      if (M) {
        setTimeout(() => {
          M = false;
        }, 0);
      }
    },
    true,
  );
  addEventListener(
    "click",
    (A) => {
      if (M) {
        M = false;
        A.preventDefault();
        A.stopImmediatePropagation();
      }
    },
    true,
  );
  addEventListener(
    "keydown",
    (A) => {
      if (A.key === "Escape" && T >= 0) {
        A.stopImmediatePropagation();
        E();
        y = -1;
        b = "";
        X();
      }
    },
    true,
  );
  g.addEventListener("submit", (A) => {
    let B = A.target.closest("[data-sb-form]");
    if (!B || (A.preventDefault(), w)) return;
    let j = (tt) => B.elements[tt]?.value ?? "",
      F = (tt) => B.elements[tt]?.checked,
      J = S(),
      _ = (F("p1") ? 1 : 0) | (F("p2") ? 2 : 0),
      et = (tt, Y) =>
        V(
          "storeLock",
          {
            op: tt,
            password: "",
            next: "",
            mask: 0,
            ...Y,
          },
          {
            silent: true,
          },
        ),
      sbForm = B.dataset.sbForm;
    if (
      (["set", "change"].includes(sbForm) ||
        (sbForm === "lock" && !J.password)) &&
      j(sbForm === "change" ? "next" : "password") !== j("again")
    ) {
      C = "Hai lần nhập không khớp";
      b = "";
      X();
      return;
    }
    let ct = readMoneyInputs(B, "amount"),
      yt = {
        deposit: () =>
          V(
            "storeMoney",
            {
              amount: ct,
            },
            {
              silent: true,
            },
          ),
        withdraw: () =>
          V(
            "storeMoney",
            {
              amount: -ct,
            },
            {
              silent: true,
            },
          ),
        unlock: () =>
          et("unlock", {
            password: j("password"),
            mask: _,
          }),
        lock: () =>
          et("lock", {
            password: j("password"),
            mask: _,
          }),
        set: () =>
          et("set", {
            password: j("password"),
          }),
        change: () =>
          et("change", {
            password: j("password"),
            next: j("next"),
          }),
        clear: () =>
          et("clear", {
            password: j("password"),
          }),
        forget: () => et(J.forgetting ? "cancelForget" : "forget"),
      }[sbForm];
    if ((sbForm === "deposit" || sbForm === "withdraw") && !(ct > 0)) {
      C = "Nhập số tiền";
      b = "";
      X();
      return;
    }
    let at = {
      box: x,
      form: f,
    };
    w = at;
    X();
    yt()
      .then(
        () => {
          if (w === at) {
            k = null;
            C = "";
          }
        },
        (tt) => {
          if (w === at) {
            C = D(tt);
          }
        },
      )
      .finally(() => {
        if (w === at) {
          w = false;
          X();
        }
      });
  });
  let lt = "mouse",
    jt = () => S() || {},
    _t = (A) => {
      let B = S()?.items.find((F) => F.slot === A),
        j = g.querySelector(`[data-sb-slot="${A}"]`);
      if (B && j) {
        itemTip(
          {
            ...B,
            slot: "",
          },
          j,
          jt().locked ? "" : "Nhấp đúp hoặc kéo sang Hành trang để lấy ra",
        );
      } else {
        hideTip();
      }
    };
  g.addEventListener("pointerover", (A) => {
    if (A.pointerType !== "mouse" || st?.ghost) return;
    let B = A.target.closest(".sb-cell.has");
    if (B) {
      _t(Number(B.dataset.sbSlot));
    }
  });
  g.addEventListener("pointerout", (A) => {
    if (A.pointerType !== "mouse") return;
    let B = A.target.closest(".sb-cell.has");
    if (B && !B.contains(A.relatedTarget)) {
      hideTip(B);
    }
  });
  let st = null,
    ot = false;
  g.addEventListener("pointerdown", (A) => {
    lt = A.pointerType || "mouse";
    if (lt !== "mouse" && !A.target.closest("#itemtip")) {
      hideTip();
    }
    let B = A.target.closest(".sb-cell.has");
    if (!(!B || !x || A.button > 0)) {
      st = {
        slot: Number(B.dataset.sbSlot),
        x: A.clientX,
        y: A.clientY,
        ghost: null,
      };
      ot = false;
    }
  });
  addEventListener(
    "pointermove",
    (A) => {
      if (!st) return;
      if (!st.ghost) {
        if (Math.hypot(A.clientX - st.x, A.clientY - st.y) < 8) return;
        let j = S()?.items.find((J) => J.slot === st.slot),
          F = j && icon(j);
        st.ghost = document.createElement(F ? "img" : "div");
        st.ghost.id = "sb-ghost";
        if (F) {
          st.ghost.src = F;
        }
        document.body.appendChild(st.ghost);
        hideTip();
      }
      st.ghost.style.left = A.clientX + "px";
      st.ghost.style.top = A.clientY + "px";
      for (let j of document.querySelectorAll(".sb-cell.over, .jx-slot.over"))
        j.classList.remove("over");
      let B = document.elementFromPoint(A.clientX, A.clientY);
      (
        B?.closest?.("#jxstore .sb-cell") ||
        B?.closest?.("#fbag [data-pos], #fbag-ext [data-pos]")
      )?.classList.add("over");
    },
    true,
  );
  let xt = (A) => {
    if (!st) return;
    let B = st;
    st = null;
    if (!B.ghost) return;
    B.ghost.remove();
    ot = true;
    setTimeout(() => {
      ot = false;
    }, 0);
    for (let et of document.querySelectorAll(".sb-cell.over, .jx-slot.over"))
      et.classList.remove("over");
    let j =
        A.type === "pointerup"
          ? document.elementFromPoint(A.clientX, A.clientY)
          : null,
      F = j?.closest?.("#jxstore .sb-cell"),
      J = j?.closest?.("#fbag, #fbag-ext"),
      _ = j?.closest?.("#fbag [data-pos], #fbag-ext [data-pos]");
    if (F && Number(F.dataset.sbSlot) !== B.slot) {
      V("storeMove", {
        from: B.slot,
        to: Number(F.dataset.sbSlot),
      }).catch(() => {});
    } else {
      if (J) {
        V("storeOut", {
          slot: B.slot,
          to: _ ? Number(_.dataset.pos) : -1,
        }).catch(() => {});
      }
    }
    y = -1;
    b = "";
    X();
  };
  addEventListener("pointerup", xt, true);
  addEventListener("pointercancel", xt, true);
  document.addEventListener("jxstore-drop", (A) => {
    if (!x) return;
    let B = Number.isInteger(A.detail?.slot) ? A.detail.slot : -(v + 1);
    V("storeIn", {
      item: A.detail.item,
      slot: B,
    }).catch(() => {});
  });
  function I(A) {
    let B = A?.storeBox?.id || null;
    if (B !== x) {
      E();
      x = B;
      b = "";
      y = -1;
      k = null;
      C = "";
      v = 0;
      u.querySelector(".sb-pop")?.remove();
      f = "";
      w = false;
      if (x) {
        h.hidden = false;
        document.body.classList.add("jxenh-open");
        openBag?.();
      } else {
        h.hidden = true;
        document.body.classList.remove("jxenh-open");
      }
    }
    if (T >= 0 && !A?.storeBox?.items?.some((j) => j.slot === T)) {
      E();
      y = -1;
    }
    X();
  }
  return {
    sync: I,
    render: X,
    open: () => !!x && !h.hidden,
    put: (A) =>
      x &&
      V("storeIn", {
        item: A,
        slot: -(v + 1),
      }).catch(() => {}),
    el: h,
  };
}
function qf({ send, getState, toast }) {
  let e = document.createElement("div");
  e.id = "boxlock";
  e.hidden = true;
  e.style.cssText =
    "position:fixed;z-index:61;display:flex;flex-direction:column;gap:6px;width:220px;padding:10px;border:2px solid #b8913a;border-radius:8px;background:linear-gradient(180deg,#34363a,#191b1f);box-shadow:0 8px 24px rgba(0,0,0,.65);color:#e9f3ec;font:14px var(--lg-font)";
  for (let s of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "keydown",
  ])
    e.addEventListener(s, (p) => p.stopPropagation());
  document.body.appendChild(e);
  let o = () => {
      e.hidden = true;
      e.innerHTML = "";
    },
    a = (s, p) =>
      Promise.resolve(
        send("boxLock", {
          op: s,
          password: p,
        }),
      ).then(
        () => {
          o();
          toast(s === "lock" ? "Đã khóa rương." : "Đã mở khóa rương.");
          return true;
        },
        (h) => {
          let g = String(h?.message || h || ""),
            u = g.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
          toast(Eh[u] || g);
          return false;
        },
      ),
    r = (s, p) =>
      `<input type="password" data-bl="${s}" maxlength="16" placeholder="${p}" style="min-height:32px;padding:0 8px;border:1px solid #a9abaf;border-radius:4px;background:#14161a;color:#fff">`,
    l =
      "flex:1;min-height:32px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#515357,#2c2e32);color:#fff;font:600 14px var(--lg-font)";
  function d(s, p, h) {
    e.innerHTML =
      p +
      `<div style="display:flex;gap:6px"><button type="button" data-bl-x style="${l}">Hủy</button><button type="button" data-bl-ok style="${l};background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05">Đồng ý</button></div>`;
    e.hidden = false;
    let g = s?.getBoundingClientRect?.(),
      offsetWidth = e.offsetWidth;
    e.style.left = `${Math.max(6, Math.min(innerWidth - offsetWidth - 6, g ? g.left - offsetWidth - 8 : (innerWidth - offsetWidth) / 2))}px`;
    e.style.top = `${Math.max(6, g ? g.top - 10 : innerHeight / 3)}px`;
    let c = (m) => e.querySelector(`[data-bl="${m}"]`)?.value || "";
    e.querySelector("[data-bl-x]").onclick = o;
    e.querySelector("[data-bl-ok]").onclick = () => h(c);
    e.querySelector("input")?.focus();
    e.onkeydown = (m) => {
      if (m.key === "Enter") {
        h(c);
      }
      if (m.key === "Escape") {
        o();
      }
    };
  }
  return {
    click(s) {
      if (!e.hidden) {
        o();
        return;
      }
      let p = getState()?.boxLock;
      if (!p?.lockable) {
        toast(Eh.LOCK_DISABLED);
        return;
      }
      if (p.locked) {
        d(
          s,
          `<b style="color:#ffe7a6">Mở khóa rương</b>${r("pw", "Mật khẩu")}`,
          (h) => a("unlock", h("pw")),
        );
      } else {
        if (p.password) {
          a("lock", "");
        } else {
          d(
            s,
            `<b style="color:#ffe7a6">Đặt mật khẩu và khóa rương</b><small style="color:#bfe0c9">Phí đặt mật khẩu ${formatMoneyText(2e3)}.</small>${r("pw", "Mật khẩu mới")}${r("again", "Nhập lại")}`,
            (h) => {
              if (h("pw") !== h("again")) {
                toast("Hai lần nhập mật khẩu không khớp");
                return;
              }
              a("lock", h("pw"));
            },
          );
        }
      }
    },
    close: o,
  };
}
var Mt = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxib";
var { A: Hh, SERIF: Oo, GOLD, PILL: g6 } = ys;
var ya = "/assets/ui/hud-redraw/ngucac/";
var m6 = `
${Mt}{left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;
  width:min(1200px,calc(100vw - 40px))!important;height:min(680px,calc(100dvh - 40px))!important;max-width:none!important;max-height:none!important;
  overflow:hidden!important;color:#F2F3F5;font:13px/1.35 var(--lg-font)}
${Mt} .jxp-head{justify-content:flex-start!important;gap:10px;height:48px!important;padding:0 54px 0 16px!important;box-sizing:border-box}
${Mt} .jxp-head>b{flex:none}
${Mt} .jxp-x{top:6px!important;right:8px!important}
${Mt} .ib-sub{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#9CA1A9;font:400 12.5px/1.3 var(--lg-font)!important}
${Mt} .ib-xu{margin-left:auto;flex:none;display:flex;align-items:center;gap:6px;height:32px;padding:0 12px!important;box-sizing:border-box;border:0!important;border-radius:8px!important;
  background:#18191C!important;box-shadow:none!important;color:#F2F3F5;font:700 13.5px/1 var(--lg-font)!important;font-variant-numeric:tabular-nums}
${Mt} .ib-xu[hidden]{display:none}
${Mt} .ib-xu i{width:12px;height:12px;border-radius:50%;background:#E6C27A;flex:none}
${Mt} .jxp-body{display:flex!important;flex-direction:row;gap:0!important;padding:0!important;min-height:0}
${Mt} .ib-note{margin:auto;color:#B9BDC4;text-align:center;font:13px var(--lg-font)}
${Mt} .ib-nav{flex:none;width:176px!important;display:flex;flex-direction:column;flex-wrap:nowrap;gap:2px;padding:12px 10px!important;box-sizing:border-box;overflow:auto;scrollbar-width:none;
  border:0!important;border-right:1px solid rgba(255,255,255,.07)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}
${Mt} .ib-nav button{flex:none;width:100%;height:40px;min-height:40px;padding:0 12px!important;border:0!important;border-radius:9px!important;background:transparent!important;
  box-shadow:none!important;color:#B9BDC4!important;font:500 13.5px/1.2 var(--lg-font)!important;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;filter:none!important;touch-action:manipulation}
${Mt} .ib-nav button:hover{background:rgba(255,255,255,.05)!important;color:#F2F3F5!important}
${Mt} .ib-nav button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important;box-shadow:inset 3px 0 0 #E6C27A!important}
${Mt} .ib-nav .ib-gm{margin-top:auto;height:34px;min-height:34px;border:1px dashed rgba(255,255,255,.18)!important;color:#8C9199!important;font:500 12px/1.2 var(--lg-font)!important;text-align:center}
${Mt} .ib-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:10px;padding:12px 14px}
${Mt} .ib-bar{flex:none;display:flex;align-items:center;gap:10px}
${Mt} .ib-find{position:relative;flex:1;min-width:0;display:block;margin:0}
${Mt} .ib-find svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#8C9199;pointer-events:none}
${Mt} .ib-find input{display:block;width:100%;height:36px!important;min-height:0!important;margin:0;padding:0 12px 0 34px!important;box-sizing:border-box;border:1px solid rgba(255,255,255,.07)!important;
  border-radius:9px!important;background:#18191C!important;box-shadow:none!important;outline:0!important;color:#F2F3F5!important;font:400 13px/1 var(--lg-font)!important;-webkit-appearance:none;appearance:none}
${Mt} .ib-find input::placeholder{color:#8C9199!important;opacity:1}
${Mt} .ib-find input:focus{border-color:rgba(255,255,255,.2)!important;box-shadow:none!important}
${Mt} .ib-seg{flex:none;display:flex;gap:2px;padding:3px;border-radius:9px;background:#16171A}
${Mt} .ib-seg button{flex:none;height:30px;min-height:30px;padding:0 14px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 13px/1 var(--lg-font)!important;white-space:nowrap;filter:none!important;touch-action:manipulation}
${Mt} .ib-seg button:hover{color:#F2F3F5!important}
${Mt} .ib-seg button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
${Mt} .ib-hint{flex:none;margin:-2px 0 0;color:#8C9199;font:400 12px/1.3 var(--lg-font)!important}
${Mt} .ib-grid>.ib-note{grid-column:1/-1;justify-self:center;margin:48px 0 0;color:#8C9199}
${Mt} .ib-grid{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;display:grid!important;
  grid-template-columns:repeat(auto-fill,minmax(200px,1fr))!important;grid-template-rows:none!important;grid-auto-rows:84px;align-content:start;gap:8px!important}
${Mt} .ib-cell{min-width:0;height:auto;min-height:0;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;
  padding:0 12px!important;box-sizing:border-box;border:1px solid rgba(255,255,255,.07)!important;border-radius:12px!important;background:#25272B!important;box-shadow:none!important;
  outline:0!important;color:#F2F3F5!important;text-align:left;font:inherit;cursor:pointer;filter:none!important;transform:none!important;touch-action:manipulation}
${Mt} .ib-cell:hover{background:#2A2C30!important;border-color:rgba(255,255,255,.14)!important}
${Mt} .ib-cell.on{background:#2E2B24!important;border-color:#E6C27A!important}
${Mt} .ib-cell.soon .ib-ic,${Mt} .ib-cell.soon .ib-ct{opacity:.45}
${Mt} .ib-ic{position:relative;flex:none;width:56px;height:56px;display:flex;align-items:center;justify-content:center}
${Mt} .ib-ic img{width:100%;height:100%;object-fit:contain;pointer-events:none}
${Mt} .ib-ic em{position:absolute;right:-3px;bottom:-3px;padding:0 4px;border-radius:5px;background:rgba(0,0,0,.72);color:#F2F3F5;font:700 10.5px/15px var(--lg-font)!important;font-style:normal;font-variant-numeric:tabular-nums}
${Mt} .ph{width:100%;height:100%;box-sizing:border-box;border-radius:10px;background:#34373C;display:flex;align-items:center;justify-content:center;color:#B9BDC4;font:700 18px/1 var(--lg-font)!important}
${Mt} .ib-ct{min-width:0;display:flex;flex-direction:column;gap:4px}
${Mt} .ib-ct b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;color:#F2F3F5!important;font:600 13.5px/18px var(--lg-font)!important}
${Mt} .ib-pr{display:flex;align-items:center;gap:5px;color:#E6C27A;font:700 13px/1.2 var(--lg-font)!important;font-variant-numeric:tabular-nums}
${Mt} .ib-pr i{width:10px;height:10px;border-radius:50%;background:#E6C27A;flex:none}
${Mt} .ib-pager{flex:none;display:flex;align-items:center;justify-content:center;gap:10px}
${Mt} .ib-pager button{width:32px;height:32px;min-height:32px;padding:0!important;border:0!important;border-radius:8px!important;background:#2A2C30!important;box-shadow:none!important;
  color:#D5D8DD!important;font:600 18px/1 var(--lg-font)!important}
${Mt} .ib-pager button:disabled{opacity:.35!important}
${Mt} .ib-pager b{min-width:52px;text-align:center;color:#F2F3F5;font:600 13px var(--lg-font)!important;font-variant-numeric:tabular-nums}
${Mt} .ib-msg{flex:none;margin:0;padding:8px 12px;border-radius:8px;border:1px solid rgba(230,194,122,.25);background:rgba(230,194,122,.10);color:#F2D9A6;text-align:center;font:600 13px var(--lg-font)!important}
${Mt} .ib-msg.bad{border-color:rgba(229,84,75,.45);background:rgba(229,84,75,.10);color:#FF9B91}
${Mt} .ib-side{position:relative;flex:none;width:300px;min-height:0;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;display:flex;flex-direction:column;gap:12px;
  padding:16px;border-left:1px solid rgba(255,255,255,.07);background:#1B1C1F}
${Mt} .ib-side.empty{align-items:center;justify-content:center;text-align:center;color:#8C9199}
${Mt} .ib-side.empty p{margin:0;font:13px/20px var(--lg-font)}
${Mt} .ib-x{display:none;position:absolute;top:10px;right:10px;z-index:1;width:32px;height:32px;min-height:32px;padding:0!important;align-items:center;justify-content:center;
  border:0!important;border-radius:8px!important;background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important}
${Mt} .ib-shot{flex:none;height:150px;border-radius:12px;background:radial-gradient(circle at 50% 45%,#3A3C41,#202225);display:flex;align-items:center;justify-content:center}
${Mt} .ib-shot img{width:96px;height:96px;object-fit:contain}
${Mt} .ib-shot .ph{width:96px;height:96px;font-size:34px!important}
${Mt} .ib-sec{color:#8C9199;font:700 10.5px/1.3 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase}
${Mt} .ib-try{flex:none;display:flex;flex-direction:column;gap:6px}
${Mt} .ib-try-h{display:flex;align-items:center;justify-content:space-between;gap:8px}
${Mt} .ib-turn{display:flex;gap:6px}
${Mt} .ib-turn button,${Mt} .ib-q button{width:28px;height:28px;min-width:28px;min-height:28px;padding:0!important;border:0!important;border-radius:8px!important;background:#2A2C30!important;
  box-shadow:none!important;color:#D5D8DD!important;font:600 15px/1 var(--lg-font)!important;filter:none!important}
${Mt} .ib-q button:disabled{opacity:.35!important}
${Mt} .ib-fig{height:240px;display:grid;place-items:center;overflow:hidden;border-radius:12px;background:radial-gradient(circle at 50% 40%,#3A3C41,#202225);color:#8C9199;font:12px var(--lg-font)}
${Mt} .ib-fig img{width:160px;height:320px;object-fit:cover;object-position:50% 20%}
${Mt} .ib-side h3{margin:0;color:#F2F3F5;font:700 16px/1.3 var(--lg-font)!important}
${Mt} .ib-side h3 small{color:#B9BDC4;font:600 13px var(--lg-font)!important;font-variant-numeric:tabular-nums}
${Mt} .ib-side .sub{display:block;margin-top:2px;color:#9CA1A9;font:400 12px/1.4 var(--lg-font)!important}
${Mt} .ib-side .d{margin:0;max-height:140px;overflow:auto;flex:none;color:#D5D8DD;font:400 13px/20px var(--lg-font)!important;white-space:pre-line}
${Mt} .ib-well{flex:none;padding:8px 12px;border:1px solid rgba(255,255,255,.06);border-radius:12px;background:#18191C}
${Mt} .ib-r{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:30px;font:13px var(--lg-font)}
${Mt} .ib-r>span:first-child{color:#B9BDC4}
${Mt} .ib-r b{color:#F2F3F5;font:600 13px var(--lg-font)!important;font-variant-numeric:tabular-nums}
${Mt} .ib-r.tot{margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,255,255,.06)}
${Mt} .ib-r.tot b{color:#E6C27A}
${Mt} .ib-r.tot b.bad,${Mt} .ib-warn{color:#FF9B91!important}
${Mt} .ib-warn{font:500 12px/18px var(--lg-font)!important;text-align:right}
${Mt} .ib-q{display:flex;align-items:center;gap:6px}
${Mt} .ib-q input{width:52px;height:28px;min-height:28px;padding:0 4px!important;box-sizing:border-box;border:1px solid rgba(255,255,255,.12)!important;border-radius:8px!important;
  background:#1F2124!important;box-shadow:none!important;color:#F2F3F5!important;font:600 13px var(--lg-font)!important;text-align:center;font-variant-numeric:tabular-nums;-moz-appearance:textfield;appearance:textfield}
${Mt} .ib-q input::-webkit-inner-spin-button,${Mt} .ib-q input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
${Mt} .ib-go{flex:none;margin-top:auto;width:100%;height:44px;min-height:44px;border:1px solid #E6C27A!important;border-radius:10px!important;background:rgba(230,194,122,.14)!important;
  box-shadow:none!important;color:#F2D9A6!important;font:600 14px/1 var(--lg-font)!important;filter:none!important}
${Mt} .ib-go:hover:not(:disabled){background:rgba(230,194,122,.22)!important}
${Mt} .ib-go:disabled{opacity:.45!important}
@media (max-width:1100px){${Mt} .ib-nav{width:140px!important}${Mt} .ib-side{width:260px}}
/* landscape phone (844 × 390): everything shorter, two card columns */
@media (orientation:landscape) and (max-height:540px){
  /* centred in the safe area, not the screen: the foot ran 5 px into a sideways iPhone's home bar (Thinh 2026-11-05, UI audit) */
  ${Mt}{top:calc(50% + (var(--sa-t,0px) - var(--sa-b,0px)) / 2)!important;width:calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px))!important;height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))!important}
  ${Mt} .jxp-head{height:40px!important}${Mt} .jxp-x{top:2px!important}${Mt} .ib-sub{display:none}${Mt} .ib-xu{height:28px}
  ${Mt} .ib-nav{width:104px!important;padding:8px 6px!important}${Mt} .ib-nav button{height:34px;min-height:34px;padding:0 8px!important;font-size:12.5px!important}
  ${Mt} .ib-nav .ib-gm{height:30px;min-height:30px;font-size:11px!important;white-space:normal}
  ${Mt} .ib-main{padding:8px 10px;gap:6px}
  ${Mt} .ib-bar{gap:6px}${Mt} .ib-find input{height:38px!important}${Mt} .ib-seg button{height:32px;min-height:32px;padding:0 10px!important;font-size:12.5px!important}
  ${Mt} .ib-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))!important;grid-auto-rows:60px;gap:6px!important}
  ${Mt} .ib-cell{padding:0 8px!important;gap:8px!important;border-radius:10px!important}${Mt} .ib-ic{width:44px;height:44px}
  ${Mt} .ib-ct{gap:2px}${Mt} .ib-ct b{font-size:12.5px!important;line-height:16px!important}${Mt} .ib-pr{font-size:12px!important}
  ${Mt} .ib-pager button{width:30px;height:28px;min-height:28px}
  ${Mt} .ib-side{width:236px;padding:10px;gap:8px}
  ${Mt} .ib-shot{height:76px}${Mt} .ib-shot img,${Mt} .ib-shot .ph{width:60px;height:60px;font-size:24px!important}
  ${Mt} .ib-fig{height:150px}${Mt} .ib-fig img{height:226px}
  ${Mt} .ib-side h3{font-size:14px!important}${Mt} .ib-side .d{max-height:60px;font-size:12px!important;line-height:17px!important}
  ${Mt} .ib-well{padding:4px 10px}${Mt} .ib-r{min-height:28px}
  ${Mt} .ib-go{height:38px;min-height:38px}
}
/* portrait phone (390 × 844): a bottom sheet, the categories a scrolling row, the detail a sheet over the cards */
@media (orientation:portrait) and (max-width:760px){
  ${Mt}{left:0!important;right:0!important;top:auto!important;bottom:0!important;transform:none!important;width:100%!important;height:min(86dvh,760px)!important;
    border-radius:16px 16px 0 0!important;padding-bottom:0!important}
  ${Mt} .ib-sub{display:none}
  ${Mt} .jxp-body{flex-direction:column}
  ${Mt} .ib-nav{width:auto!important;flex-direction:row;margin:8px 10px 0;padding:3px!important;border:0!important;border-radius:9px!important;background:#16171A!important;
    overflow-x:auto;overflow-y:hidden;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent)}
  ${Mt} .ib-nav button{width:auto;height:34px;min-height:34px;padding:0 12px!important;border-radius:7px!important;text-align:center;overflow:visible}
  ${Mt} .ib-nav button.on{box-shadow:none!important}
  ${Mt} .ib-nav .ib-gm{margin-top:0;margin-left:6px;height:34px;min-height:34px}
  ${Mt} .ib-main{padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));gap:8px}
  /* the search takes the whole width, the sort segment a full row under it */
  ${Mt} .ib-bar{flex-wrap:wrap;gap:8px}${Mt} .ib-find{flex:1 1 100%}${Mt} .ib-find input{height:40px!important}
  ${Mt} .ib-seg{flex:1 1 100%}${Mt} .ib-seg button{flex:1;height:36px;min-height:36px;padding:0 8px!important}
  ${Mt} .ib-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:64px;gap:6px!important}
  ${Mt} .ib-cell{padding:0 8px!important;gap:8px!important;border-radius:10px!important}${Mt} .ib-ic{width:44px;height:44px}
  ${Mt} .ib-ct{gap:2px}${Mt} .ib-ct b{font-size:12.5px!important;line-height:16px!important}${Mt} .ib-pr{font-size:12px!important}
  ${Mt} .ib-side{position:absolute;left:0;right:0;bottom:0;z-index:3;width:auto;max-height:80%;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px));
    border-left:0;border-top:1px solid rgba(255,255,255,.10);border-radius:16px 16px 0 0;background:#1F2124;box-shadow:0 -16px 40px rgba(0,0,0,.55)}
  ${Mt} .ib-side.empty{display:none}
  ${Mt} .ib-x{display:flex}
  ${Mt} .ib-shot{height:96px}${Mt} .ib-shot img,${Mt} .ib-shot .ph{width:72px;height:72px;font-size:26px!important}
  ${Mt} .ib-fig{height:200px}${Mt} .ib-fig img{height:300px}
  ${Mt} .ib-side .d{max-height:80px}
}
/* the gold skin of Thinh's mockup (2026-11-08, "làm cả ngự các"), the Ưu đãi window's (client/uu-dai.js SKIN): a navy window in
   an antique gold frame, a moonlit palace with plum blossom behind the title, ivory category icons, cards with a gold cloud,
   the picked row on a glowing pedestal, gold Mua. Art by Codex (site/assets/ui/hud-redraw/ngucac, the frame's in uudai) */
${Mt}{isolation:isolate;color:#E9E1CB;background:radial-gradient(130% 70% at 50% 0%,#2A2D31 0%,#202327 55%,#1A1D21 100%)!important;border:1px solid #C9A04F!important;border-radius:14px!important;
  box-shadow:0 0 0 1px #05060D,inset 0 0 0 1px rgba(0,0,0,.55),inset 0 0 0 3px rgba(214,170,90,.2),0 24px 60px rgba(0,0,0,.6)!important}
${Mt} .ib-mtn{position:absolute;left:0;right:0;bottom:0;height:40%;z-index:0;pointer-events:none;opacity:.8;background:url(${Hh}mtn.webp) left bottom/min(100%,1152px) auto no-repeat;
  -webkit-mask-image:linear-gradient(to top,#000 50%,transparent);mask-image:linear-gradient(to top,#000 50%,transparent)}
${Mt} .ib-bl{position:absolute;right:340px;bottom:0;width:150px;height:210px;z-index:0;pointer-events:none;background:url(${ya}blossom.webp) right bottom/contain no-repeat;opacity:.9}
${Mt} .ib-cn{position:absolute;left:-1px;bottom:-1px;width:120px;height:85px;z-index:4;pointer-events:none;background:url(${Hh}corner.webp) left bottom/contain no-repeat;filter:drop-shadow(0 1px 2px #000)}
${Mt} .ib-cn.r{left:auto;right:-1px;transform:scaleX(-1)}
${Mt} .jxp-head{position:relative;z-index:2;height:64px!important;padding:0 62px 0 14px!important;border:0!important;
  background:linear-gradient(to bottom,transparent 60%,#24272B 100%),url(${ya}ngc-scene.webp) right 230px center/auto 100% no-repeat,#1D2024!important}
${Mt} .jxp-head>b{position:relative;display:flex!important;align-items:center;gap:6px}
${Mt} .jxp-head>b img{position:relative;z-index:2;width:46px;height:46px;margin:-4px 0 -6px -4px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.7))}
${Mt} .ib-br{position:absolute;z-index:0;left:24px;top:52%;width:230px;height:44px;transform:translateY(-50%);background:url(${Hh}brush.webp) left center/100% 100% no-repeat;opacity:.92;pointer-events:none}
${Mt} .ib-ttl{position:relative;z-index:1;padding:0 18px 0 4px;white-space:nowrap;font:italic 700 28px/1.15 ${Oo}!important;letter-spacing:.5px;color:#F7D67E;-webkit-text-fill-color:transparent!important;
  background:linear-gradient(180deg,#FFF6D2 0%,#F6D27A 46%,#C98E2E 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 1px 0 #3B1C06) drop-shadow(0 2px 3px rgba(0,0,0,.75))}
${Mt} .ib-sub{display:none}
${Mt} .ib-xu{height:40px;min-width:150px;justify-content:center;gap:10px;padding:0 18px 0 8px!important;border:1.5px solid #D9B064!important;border-radius:999px!important;
  background:linear-gradient(180deg,#34373B,#1E2125)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px rgba(255,230,160,.18),0 2px 6px rgba(0,0,0,.6)!important;color:#F6EBD0;font:700 17px/1 ${Oo}!important}
${Mt} .ib-xu i{width:28px;height:28px;border-radius:0;background:url(${ya}coin.webp) center/contain no-repeat}
${Mt} .jxp-x{top:13px!important;right:12px!important;width:38px!important;height:38px!important;border-radius:50%!important;border:1.5px solid #D9B064!important;
  background:radial-gradient(circle at 50% 35%,#3B3E42,#1E2125 72%)!important;color:#F6EBD0!important;font:400 18px/35px var(--lg-font)!important;
  box-shadow:0 0 0 1px #000,0 2px 6px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,230,160,.22)!important}
${Mt} .jxp-body{position:relative;z-index:1;gap:12px!important;padding:4px 12px 14px 10px!important}
${Mt} .ib-nav{width:172px!important;gap:6px;padding:2px 0 6px!important;border:0!important}
${Mt} .ib-nav button{display:flex;align-items:center;gap:10px;height:46px;min-height:46px;padding:0 12px!important;border:1px solid rgba(214,170,90,.16)!important;border-radius:8px!important;
  background:linear-gradient(180deg,rgba(50,53,57,.94),rgba(32,35,39,.94))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 1px 2px rgba(0,0,0,.45)!important;color:#E4DCC6!important;font:500 14px/1.2 var(--lg-font)!important}
${Mt} .ib-nav button:hover{border-color:rgba(230,184,92,.45)!important;color:#FFF3D6!important}
${Mt} .ib-nav button.on{background:radial-gradient(120% 150% at 50% 50%,#5E4024 0%,#3C2814 75%)!important;border-color:#F2CF78!important;color:#FFF3D6!important;font-weight:600!important;
  box-shadow:0 0 0 1px #6B4818,0 0 10px rgba(242,190,90,.5),inset 0 0 9px rgba(255,210,120,.32)!important}
${Mt} .ib-tn{min-width:0;overflow:hidden;text-overflow:ellipsis}
${Mt} .ib-ti{flex:none;width:26px;height:26px;background:var(--ti) center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
${Mt} .ib-nav button.on .ib-ti{filter:brightness(1.08) drop-shadow(0 0 4px rgba(255,214,130,.55))}
${Mt} .ib-nav .ib-gm{justify-content:center;height:44px;min-height:44px;border:1.5px solid #C9A04F!important;background:linear-gradient(180deg,#2A2414,#16130B)!important;color:#F6D27A!important;font:600 13px/1.2 ${Oo}!important;white-space:normal}
${Mt} .ib-gm::before{content:"";flex:none;width:24px;height:24px;margin-right:6px;background:url(${ya}coin.webp) center/contain no-repeat}
${Mt} .ib-main{padding:2px 0 0;gap:10px}
${Mt} .ib-find svg{color:#D8CDB0}
${Mt} .ib-find input{height:40px!important;border:1px solid rgba(214,170,90,.45)!important;border-radius:10px!important;background:#191C20!important;color:#F2E6C8!important;font-size:14px!important;
  box-shadow:inset 0 1px 3px rgba(0,0,0,.6)!important}
${Mt} .ib-find input::placeholder{color:#8E8A99!important}
${Mt} .ib-find input:focus{border-color:#E6B85C!important}
${Mt} .ib-seg{padding:2px;gap:0;border:1px solid rgba(214,170,90,.45);border-radius:10px;background:#191C20}
${Mt} .ib-seg button{height:34px;min-height:34px;padding:0 16px!important;border-radius:8px!important;color:#D6CFBB!important;font:600 14px/1 var(--lg-font)!important}
${Mt} .ib-seg button.on{background:radial-gradient(120% 150% at 50% 50%,#6A4826 0%,#3F2A14 80%)!important;color:#FFE9B5!important;box-shadow:inset 0 0 0 1px #E6B85C,0 0 8px rgba(242,190,90,.35)!important}
${Mt} .ib-hint{color:#B5AE9B}
${Mt} .ib-grid{grid-template-columns:repeat(auto-fill,minmax(196px,1fr))!important;grid-auto-rows:88px;gap:10px!important;padding:2px}
${Mt} .ib-grid>.ib-note{color:#B5AE9B}
${Mt} .ib-cell{position:relative;overflow:hidden;gap:12px!important;padding:0 12px!important;border:1px solid rgba(214,170,90,.22)!important;border-radius:10px!important;
  background:linear-gradient(180deg,rgba(53,56,60,.96),rgba(34,37,41,.96))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 2px 6px rgba(0,0,0,.45)!important}
${Mt} .ib-cell::after{content:"";position:absolute;right:4px;bottom:5px;width:120px;height:15px;background:url(${ya}cloud.webp) right bottom/contain no-repeat;opacity:.4;pointer-events:none}
${Mt} .ib-cell:hover{background:linear-gradient(180deg,rgba(60,63,67,.98),rgba(38,41,45,.98))!important;border-color:rgba(230,184,92,.5)!important}
${Mt} .ib-cell.on{background:radial-gradient(120% 150% at 50% 50%,#4E3720 0%,#2E2214 80%)!important;border-color:#F2CF78!important;
  box-shadow:0 0 0 1px #6B4818,0 0 12px rgba(242,190,90,.45),inset 0 0 10px rgba(255,210,120,.25)!important}
${Mt} .ib-ic{width:58px;height:58px} ${Mt} .ib-ic img{filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}
${Mt} .ib-ic em{background:rgba(21,24,28,.85);color:#F2E6C8}
${Mt} .ph{background:#35383C;color:#D8CDB0}
${Mt} .ib-ct{gap:6px} ${Mt} .ib-ct b{color:#F3E9CF!important;font:600 14px/18px var(--lg-font)!important}
${Mt} .ib-cell.soon .ib-ct b{color:#A9A6B4!important}
${Mt} .ib-pr{gap:7px;color:#F6C95C;font:700 16px/1.2 ${Oo}!important;text-shadow:0 1px 2px #000}
${Mt} .ib-pr i{width:20px;height:20px;border-radius:0;background:url(${ya}coin.webp) center/contain no-repeat}
${Mt} .ib-pager{gap:16px}
${Mt} .ib-pager button{width:44px;height:36px;min-height:36px;border:1.5px solid #C9A04F!important;border-radius:10px!important;background:linear-gradient(180deg,#34373B,#1E2125)!important;
  color:#F6D27A!important;box-shadow:0 0 0 1px #000,0 2px 5px rgba(0,0,0,.5)!important;font:600 20px/1 ${Oo}!important}
${Mt} .ib-pager b{min-width:70px;color:#F2E6C8;font:600 17px ${Oo}!important}
${Mt} .ib-msg{border-color:rgba(214,170,90,.45);background:rgba(94,64,36,.45);color:#FBE3A6}
${Mt} .ib-side{width:320px;gap:10px;padding:14px 16px;border:1px solid rgba(214,170,90,.45);border-radius:12px;
  background:linear-gradient(180deg,rgba(42,45,49,.97),rgba(28,31,35,.97));box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,235,180,.07),0 4px 14px rgba(0,0,0,.45)}
${Mt} .ib-side.empty{color:#B5AE9B}
${Mt} .ib-side>div:not([class]){order:-1;text-align:center}
${Mt} .ib-side h3{color:#F6D27A!important;font:700 18px/1.3 ${Oo}!important;text-shadow:0 1px 2px #000;text-wrap:balance}
${Mt} .ib-side h3::before,${Mt} .ib-side h3::after{content:"◈";margin:0 6px;color:#C9A04F;font-size:10px;vertical-align:3px;padding-left:20px;background:linear-gradient(90deg,transparent,#C9A04F) left center/17px 1px no-repeat}
${Mt} .ib-side h3::after{padding:0 20px 0 0;background:linear-gradient(270deg,transparent,#C9A04F) right center/17px 1px no-repeat}
${Mt} .ib-side h3 small{color:#D6CFBB}
${Mt} .ib-side .sub{color:#B5AE9B}
${Mt} .ib-shot{height:200px;padding-bottom:34px;box-sizing:border-box;border-radius:0;
  background:url(${ya}pedestal.webp) center bottom/92% auto no-repeat,radial-gradient(closest-side at 50% 48%,rgba(255,206,120,.22),transparent)}
${Mt} .ib-shot img,${Mt} .ib-shot .ph{width:116px;height:116px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6)) drop-shadow(0 0 12px rgba(255,214,140,.35))}
${Mt} .ib-sec{color:#E2B866}
${Mt} .ib-fig{background:url(${ya}pedestal.webp) center bottom/96% auto no-repeat,radial-gradient(closest-side at 50% 45%,rgba(255,206,120,.16),transparent),#1E2125;border:1px solid rgba(214,170,90,.25)}
${Mt} :is(.ib-turn,.ib-q) button{border:1.5px solid #C9A04F!important;background:linear-gradient(180deg,#34373B,#1E2125)!important;color:#F6EBD0!important}
${Mt} .ib-side .d{position:relative;margin:12px 0 0;padding:20px 12px 10px;max-height:150px;border:1px solid rgba(214,170,90,.35);border-radius:10px;background:rgba(21,24,28,.55);color:#E4DCC6;font-size:13.5px!important}
${Mt} .ib-side .d::before{content:"Mô tả";position:absolute;left:10px;top:-11px;padding:1px 14px;border:1px solid #D9B064;border-radius:4px;background:linear-gradient(180deg,#5E4024,#3C2814);color:#FBE3A6;font:600 13px/18px ${Oo}}
${Mt} .ib-side .d{overflow:visible}
${Mt} .ib-well{padding:2px 2px 0;border:0;border-radius:0;background:transparent}
${Mt} .ib-r{min-height:38px;font-size:14px} ${Mt} .ib-r>span:first-child{color:#D6CFBB;white-space:nowrap}
${Mt} .ib-r b{color:#F2E6C8;font:600 15px ${Oo}!important}
${Mt} .ib-r.tot{border-top:1px solid rgba(214,170,90,.25)}
${Mt} .ib-r.tot b{display:flex;align-items:center;gap:8px;color:#F6C95C;font:700 21px ${Oo}!important;text-shadow:0 1px 2px #000}
${Mt} .ib-r.tot b::before{content:"";width:22px;height:22px;background:url(${ya}coin.webp) center/contain no-repeat}
${Mt} .ib-q{gap:8px} ${Mt} .ib-q button{width:32px;height:32px;min-width:32px;min-height:32px}
${Mt} .ib-q input{width:58px;height:32px;min-height:32px;border:1px solid rgba(214,170,90,.45)!important;background:#191C20!important;color:#F2E6C8!important;font:600 15px ${Oo}!important}
${Mt} .ib-q .ib-max{width:auto;padding:0 10px!important;font:700 13px/1 var(--lg-font)!important;color:#F6D27A!important}
/* design-ui.css paints every .go at (1,16,3) through :is(…#bigmap…): Mua takes the gold back one class above it */
${Mt} :is(.ib-go,.ib-go.go:not(:disabled)){height:52px;min-height:52px;${g6};font:700 22px/1 ${Oo}!important;letter-spacing:1px}
${Mt} .ib-go.go:hover:not(:disabled){filter:brightness(1.06)!important;background:${GOLD}!important}
${Mt} .ib-go:disabled{opacity:.5!important}
${Mt} .ib-x{border:1.5px solid #D9B064!important;border-radius:50%!important;background:radial-gradient(circle at 50% 35%,#3B3E42,#1E2125 72%)!important;color:#F6EBD0!important}
@media (max-width:1100px){${Mt} .ib-nav{width:148px!important}${Mt} .ib-side{width:280px}${Mt} .ib-bl{right:300px}}
@media (orientation:landscape) and (max-height:540px){
  ${Mt} .jxp-head{height:48px!important;padding-left:10px!important}${Mt} .jxp-x{top:5px!important}
  ${Mt} .jxp-head>b img{width:36px;height:36px} ${Mt} .ib-ttl{font-size:21px!important} ${Mt} .ib-br{left:18px;width:150px;height:30px}
  ${Mt} .ib-xu{height:34px;min-width:0;font-size:15px!important}${Mt} .ib-xu i{width:22px;height:22px}
  ${Mt} .jxp-body{gap:8px!important;padding:2px 8px 8px 6px!important}
  ${Mt} .ib-nav{width:112px!important;gap:4px}${Mt} .ib-nav button{height:38px;min-height:38px;gap:6px;padding:0 6px!important;font-size:12px!important}${Mt} .ib-ti{width:20px;height:20px}
  ${Mt} .ib-nav .ib-gm{height:34px;min-height:34px;font-size:11px!important}${Mt} .ib-gm::before{width:18px;height:18px;margin-right:3px}
  ${Mt} .ib-main{gap:6px}${Mt} .ib-find input{height:36px!important}${Mt} .ib-seg button{height:30px;min-height:30px;padding:0 10px!important;font-size:12.5px!important}
  ${Mt} .ib-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))!important;grid-auto-rows:62px;gap:6px!important}
  ${Mt} .ib-cell{gap:8px!important;padding:0 8px!important}${Mt} .ib-ic{width:44px;height:44px}${Mt} .ib-cell::after{width:80px;height:10px}
  ${Mt} .ib-ct{gap:2px}${Mt} .ib-pr{font-size:13.5px!important}${Mt} .ib-pr i{width:15px;height:15px}
  ${Mt} .ib-pager b{font-size:14px!important}${Mt} .ib-pager button{width:36px;height:28px;min-height:28px}
  ${Mt} .ib-side{width:236px;padding:8px 10px;gap:6px}${Mt} .ib-side h3{font-size:15px!important}${Mt} .ib-side h3::before,${Mt} .ib-side h3::after{display:none}
  ${Mt} .ib-shot{height:96px;padding-bottom:16px}${Mt} .ib-shot img,${Mt} .ib-shot .ph{width:60px;height:60px}
  ${Mt} .ib-side .d{margin-top:10px;padding:14px 10px 6px;max-height:64px;overflow:auto}${Mt} .ib-side .d::before{display:none}
  ${Mt} .ib-r{min-height:30px}${Mt} .ib-r.tot b{font-size:17px!important}${Mt} :is(.ib-go,.ib-go.go:not(:disabled)){height:40px;min-height:40px;font-size:18px!important}
  ${Mt} .ib-well>.ib-r:first-child{display:none}${Mt} .ib-q{gap:4px}${Mt} .ib-q button{width:28px;height:28px;min-width:28px;min-height:28px}${Mt} .ib-q input{width:42px;height:28px;min-height:28px}
  ${Mt} .ib-q .ib-max{padding:0 6px!important;font-size:11px!important}${Mt} .ib-shot{height:84px}
  ${Mt} .ib-bl,${Mt} .ib-cn{display:none}
}
@media (orientation:portrait) and (max-width:760px){
  ${Mt}{border-radius:16px 16px 0 0!important}
  ${Mt} .jxp-head{height:58px!important;padding-left:10px!important;background-position:0 0,right 170px center,0 0!important}
  ${Mt} .jxp-head>b img{width:40px;height:40px} ${Mt} .ib-ttl{font-size:23px!important} ${Mt} .ib-br{width:170px;height:36px}
  ${Mt} .ib-xu{height:36px;min-width:0;font-size:15px!important}${Mt} .ib-xu i{width:22px;height:22px}
  ${Mt} .jxp-x{top:10px!important}
  ${Mt} .jxp-body{gap:6px!important;padding:0 8px 0!important}
  ${Mt} .ib-nav{width:auto!important;margin:0;padding:2px 0 4px!important;border-radius:0!important;background:transparent!important}
  ${Mt} .ib-nav button{width:auto;height:42px;min-height:42px;gap:7px;padding:0 12px 0 8px!important;overflow:visible}
  ${Mt} .ib-nav .ib-gm{width:auto;margin-left:0;height:42px;min-height:42px;padding:0 10px!important;white-space:nowrap}
  ${Mt} .ib-ti{width:22px;height:22px}
  ${Mt} .ib-main{padding:4px 0 calc(8px + env(safe-area-inset-bottom,0px))}
  ${Mt} .ib-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:70px;gap:6px!important}
  ${Mt} .ib-cell{gap:8px!important;padding:0 8px!important}${Mt} .ib-ic{width:46px;height:46px}${Mt} .ib-cell::after{width:80px;height:10px}
  ${Mt} .ib-ct{gap:3px}${Mt} .ib-ct b{font-size:13px!important;line-height:17px!important}${Mt} .ib-pr{font-size:14px!important}${Mt} .ib-pr i{width:16px;height:16px}
  ${Mt} .ib-side{border-radius:16px 16px 0 0;border-bottom:0;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px))}
  ${Mt} .ib-shot{height:130px;padding-bottom:22px}${Mt} .ib-shot img,${Mt} .ib-shot .ph{width:78px;height:78px}
  ${Mt} .ib-side>div:not([class]){padding:0 34px}
  ${Mt} .ib-bl{right:6px;width:110px;height:150px;opacity:.6}
}
`;
var f6 = {
  NOT_ENOUGH_XU: "Không đủ Xu",
  BAG_FULL: "Hành trang không đủ chỗ",
  NO_SUCH_ITEM: "Vật phẩm không còn bán",
  NOT_ON_SALE: "Vật phẩm chưa mở bán",
  INVALID_COUNT: "Số lượng không hợp lệ",
  PLAYER_DEAD: "Đang trọng thương, không thể mua",
  RATE_LIMIT: "Thao tác quá nhanh",
  GM_DENIED: "Chỉ GM",
};
var Yl = 12;
var _f = (i) => Math.max(0, Math.trunc(i || 0)).toLocaleString("vi-VN");
var qh = (i) => `${_f(i)} Xu`;
var Pf = (i) =>
  String(i || "")
    .replace(
      /<enter>|\|/gi,
      `
`,
    )
    .replace(/<[^>]*>/g, "")
    .trim();
var b6 =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var y6 =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>';
var v6 = [
  ["new", "Mới"],
  ["up", "Giá ↑"],
  ["down", "Giá ↓"],
];
var Rf = (i) =>
  String(i || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
function Df({ frame, escape: n, icon, api, toast, getState }) {
  let r = document.createElement("style");
  r.id = "ngucac-style";
  r.textContent = m6;
  document.head.appendChild(r);
  let l = frame("jxib", "Ngự Các"),
    d = l.querySelector(".jxp-body"),
    s = document.createElement("span");
  s.className = "ib-sub";
  let p = document.createElement("span");
  p.className = "ib-xu";
  p.title = "Xu của tài khoản";
  p.hidden = true;
  l.querySelector(".jxp-x").before(s, p);
  l.querySelector(".jxp-head>b").innerHTML =
    '<img src="/assets/ui/hud-redraw/btn/ngucac.webp" alt="" draggable="false"><i class="ib-br"></i><span class="ib-ttl">Ngự Các</span>';
  l.insertAdjacentHTML(
    "beforeend",
    '<i class="ib-mtn"></i><i class="ib-bl"></i><i class="ib-cn"></i><i class="ib-cn r"></i>',
  );
  let h = null,
    g = 0,
    u = 1,
    c = 0,
    m = 1,
    f = false,
    w = null,
    x = null,
    b = 0,
    v = "",
    y = "new",
    k = document.createElement("div");
  k.className = "ib-bar";
  k.innerHTML = `<label class="ib-find">${y6}<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Tìm trong Ngự Các…" aria-label="Tìm vật phẩm"></label><div class="ib-seg" role="group" aria-label="Sắp xếp">${v6.map(([X, lt]) => `<button type="button" data-ib-sort="${X}">${lt}</button>`).join("")}</div>`;
  let C = k.querySelector("input");
  C.addEventListener("input", () => {
    v = C.value;
    u = 1;
    P();
  });
  C.addEventListener("keydown", (X) => {
    X.stopPropagation();
    if (!X.isComposing && (X.key === "Escape" || X.key === "Enter")) {
      X.preventDefault();
      C.blur();
    }
  });
  let T = () => {
    l.hidden = true;
    c = 0;
  };
  l.querySelector(".jxp-x").onclick = T;
  let $ = (X) => {
      let lt = X && icon(X);
      return lt
        ? `<img src="${lt}" alt="" decoding="async">`
        : `<span class="ph" aria-hidden="true">${n([...String(X?.name || "").trim()][0]?.toUpperCase() || "")}</span>`;
    },
    M = (X) => h.rows.filter((lt) => lt.sort === X),
    E = (X) => Math.max(1, ...M(X).map((lt) => lt.page));
  function S() {
    if (l.hidden) return;
    p.hidden = !h;
    if (h) {
      p.innerHTML = `<i></i>${qh(h.xu)}`;
    }
    if (!h) {
      s.textContent = "";
      d.innerHTML = `<p class="ib-note">${x ? "Đang mở Ngự Các…" : "Không mở được Ngự Các"}</p>`;
      return;
    }
    let X = h.tabs.find((_t) => _t.sort === g) || h.tabs[0];
    if (!X) {
      s.textContent = "";
      d.innerHTML = '<p class="ib-note">Ngự Các chưa có hàng.</p>';
      return;
    }
    g = X.sort;
    s.textContent = X.desc || "";
    let lt =
      h.tabs
        .map(
          (_t) =>
            `<button type="button" data-ib-tab="${_t.sort}" class="${_t.sort === g ? "on" : ""}" title="${n(_t.desc || _t.name)}"><span class="ib-ti" style="--ti:url(${ya}n-${_t.sort}.webp)"></span><span class="ib-tn">${n(_t.name)}</span></button>`,
        )
        .join("") +
      (h.gm || h.tester
        ? `<button type="button" class="ib-gm" data-ib-gm title="Thêm 10.000 Xu vào tài khoản">+10.000 Xu (${h.gm ? "GM" : "Tester"})</button>`
        : "");
    if (!d.querySelector(":scope>.ib-main")) {
      d.innerHTML =
        '<nav class="ib-nav" aria-label="Danh mục"></nav><div class="ib-main"></div><aside class="ib-side"></aside>';
      d.querySelector(".ib-main").append(k);
    }
    d.querySelector(":scope>.ib-nav").innerHTML = lt;
    P();
    let jt = c && h.rows.find((_t) => _t.id === c);
    d.querySelector(":scope>.ib-side").outerHTML = D(jt);
    if (jt?.look) {
      q(jt);
    }
  }
  function P() {
    let X = d.querySelector(":scope>.ib-main");
    if (!X || !h) return;
    for (let I of k.querySelectorAll("[data-ib-sort]")) {
      let A = I.dataset.ibSort === y;
      I.classList.toggle("on", A);
      I.setAttribute("aria-pressed", A);
    }
    let lt = Rf(v).split(/\s+/).filter(Boolean),
      jt = [],
      _t,
      st = 0;
    if (!lt.length && y === "new") {
      _t = E(g);
      u = Math.min(Math.max(1, u), _t);
      let I = M(g).filter((A) => A.page === u);
      for (let A = 1; A <= 3; A++)
        for (let B = 1; B <= 4; B++) {
          let j = I.find((F) => F.x === A && F.y === B);
          if (j) {
            jt.push(j);
          }
        }
      Cs(
        M(g)
          .filter((A) => A.page === u + 1)
          .map((A) => icon(A)),
      );
    } else {
      let I = new Map(h.tabs.map((B, j) => [B.sort, j])),
        A = (
          lt.length
            ? h.rows.filter(
                (B) => I.has(B.sort) && lt.every((j) => Rf(B.name).includes(j)),
              )
            : M(g).slice()
        ).sort(
          (B, j) =>
            I.get(B.sort) - I.get(j.sort) ||
            B.page - j.page ||
            B.x - j.x ||
            B.y - j.y,
        );
      if (y !== "new") {
        A.sort((B, j) => (y === "up" ? B.price - j.price : j.price - B.price));
      }
      st = A.length;
      _t = Math.max(1, Math.ceil(st / Yl));
      u = Math.min(Math.max(1, u), _t);
      jt = A.slice((u - 1) * Yl, u * Yl);
      Cs(A.slice(u * Yl, (u + 1) * Yl).map((B) => icon(B)));
    }
    let ot = jt
        .map(
          (I) =>
            `<button type="button" class="ib-cell ${I.id === c ? "on" : ""} ${I.soon ? "soon" : ""}" data-ib-row="${I.id}" title="${n(I.name)}"><span class="ib-ic">${$(I)}${I.n > 1 ? `<em>×${I.n}</em>` : ""}</span><span class="ib-ct"><b>${n(I.name)}${I.soon ? " (chưa mở bán)" : ""}</b><span class="ib-pr"><i></i>${_f(I.price)}</span></span></button>`,
        )
        .join(""),
      xt = lt.length
        ? `Không có vật phẩm nào khớp “${n(v.trim())}”`
        : "Trang này chưa có hàng.";
    for (let I of [...X.children]) I !== k && I.remove();
    X.insertAdjacentHTML(
      "beforeend",
      `${lt.length && st ? `<p class="ib-hint">Kết quả trong mọi mục · ${st} vật phẩm</p>` : ""}
      <div class="ib-grid">${ot || `<p class="ib-note">${xt}</p>`}</div>
      <div class="ib-pager"><button type="button" data-ib-page="-1" ${u <= 1 ? "disabled" : ""} aria-label="Trang trước">‹</button><b>${u} / ${_t}</b><button type="button" data-ib-page="1" ${u >= _t ? "disabled" : ""} aria-label="Trang sau">›</button></div>
      ${w ? `<p class="ib-msg ${w.bad ? "bad" : ""}">${n(w.text)}</p>` : ""}`,
    );
  }
  function q(X) {
    let lt = getState?.(),
      jt = lt?.player;
    if (!jt) return;
    let _t = `${X.g},${X.d},${X.p}`,
      st = {
        look: jt.look,
        equip: jt.equip || lt.equipment || {},
        fashion: {
          ...(jt.fashion || {}),
          [X.look.s]: _t,
        },
        showFashion: true,
        appearance: lt.appearance || {},
        fashionDB: {
          ...(lt.fashionDB || {}),
          [_t]: {
            w: X.look.w,
            s: X.look.s,
          },
        },
        angle: b,
      },
      ot = `${X.id}:${b}`;
    characterPicture(st, 160, 320).then((I) => {
      let A = d.querySelector(`[data-ib-fig="${X.id}"]`);
      if (!(!A || (A.dataset.want !== ot && A.dataset.want))) {
        A.dataset.want = ot;
        A.innerHTML = I
          ? `<img src="${I}" alt="Thử y phòng">`
          : "<span>Không vẽ được</span>";
      }
    });
    let xt = d.querySelector(`[data-ib-fig="${X.id}"]`);
    if (xt) {
      xt.dataset.want = ot;
    }
  }
  let N = (X) =>
    X.stack > 1
      ? Math.max(1, Math.min(999, Math.floor(X.stack / X.n) || 1))
      : 1;
  function D(X) {
    if (!X)
      return '<aside class="ib-side empty"><p>Chọn một vật phẩm để xem chi tiết và mua.</p></aside>';
    let lt = N(X);
    m = Math.min(Math.max(1, m), lt);
    let jt = X.price * m,
      _t = Pf(X.desc) || Pf(X.info),
      st = jt > h.xu,
      ot = X.look
        ? `<div class="ib-try"><div class="ib-try-h"><span class="ib-sec">Thử y phòng</span><span class="ib-turn"><button type="button" data-ib-turn="-1" title="Xoay trái" aria-label="Xoay trái">‹</button><button type="button" data-ib-turn="1" title="Xoay phải" aria-label="Xoay phải">›</button></span></div><div class="ib-fig" data-ib-fig="${X.id}"><span>Đang mặc thử…</span></div></div>`
        : `<div class="ib-shot">${$(X)}</div>`,
      xt = [
        X.n > 1 ? `Mỗi lần mua được ${X.n} cái` : "",
        X.known ? "" : "Chưa có trong bảng vật phẩm",
      ]
        .filter(Boolean)
        .join(" · "),
      I =
        lt > 1
          ? `<span class="ib-q"><button type="button" data-ib-q="-" aria-label="Bớt 1" ${m <= 1 ? "disabled" : ""}>−</button><input type="number" inputmode="numeric" min="1" max="${lt}" value="${m}" aria-label="Số lượng" data-ib-count><button type="button" data-ib-q="+" aria-label="Thêm 1" ${m >= lt ? "disabled" : ""}>+</button><button type="button" class="ib-max" data-ib-q="max" aria-label="Mua nhiều nhất" ${m >= lt ? "disabled" : ""}>MAX</button></span>`
          : "<b>1</b>";
    return `<aside class="ib-side ${X.look ? "has-try" : ""}"><button type="button" class="ib-x" data-ib-q="x" aria-label="Đóng chi tiết">${b6}</button>${ot}
      <div><h3>${n(X.name)}${X.n > 1 ? ` <small>×${X.n}</small>` : ""}${X.soon ? " <small>(chưa mở bán)</small>" : ""}</h3>${xt ? `<span class="sub">${n(xt)}</span>` : ""}</div>
      ${_t ? `<p class="d">${n(_t)}</p>` : ""}
      <div class="ib-well"><div class="ib-r"><span>Đơn giá</span><b>${qh(X.price)}</b></div>
        <div class="ib-r"><span>Số lượng</span>${I}</div>
        <div class="ib-r tot"><span>Thành tiền</span><b class="${st ? "bad" : ""}">${qh(jt)}</b></div>
        ${st ? '<div class="ib-warn">Không đủ Xu</div>' : ""}</div>
      <button type="button" class="go ib-go" data-ib-q="buy" ${f || !X.known || st || X.soon ? "disabled" : ""}>${X.soon ? "Chưa mở bán" : "Mua"}</button></aside>`;
  }
  async function V() {
    x = api("GET", "/api/ngucac")
      .then((X) => {
        h = X;
        if (!h.tabs.some((lt) => lt.sort === g)) {
          g = h.tabs[0]?.sort ?? 0;
        }
      })
      .catch((X) => {
        h = null;
        toast?.(X.message || "Không mở được Ngự Các");
      })
      .finally(() => {
        x = null;
        S();
      });
    S();
    return x;
  }
  async function ft(X) {
    if (!f) {
      f = true;
      S();
      try {
        let lt = await api("POST", "/api/ngucac/buy", {
          id: X.id,
          count: m,
        });
        h.xu = lt.xu;
        w = {
          text: `Đã mua ${m > 1 ? m + " × " : ""}${X.name}`,
          bad: false,
        };
        c = 0;
        m = 1;
      } catch (error) {
        w = {
          text: f6[error.message] || error.message || "Mua không thành công",
          bad: true,
        };
      } finally {
        f = false;
        S();
      }
    }
  }
  d.addEventListener("click", (X) => {
    let lt = X.target.closest(
      "[data-ib-tab],[data-ib-row],[data-ib-page],[data-ib-q],[data-ib-gm],[data-ib-turn],[data-ib-sort]",
    );
    if (!lt || !h) return;
    let dataset = lt.dataset;
    if (dataset.ibSort) {
      y = dataset.ibSort;
      u = 1;
      P();
      return;
    }
    if (dataset.ibTab)
      ((g = Number(dataset.ibTab)),
        (u = 1),
        (c = 0),
        (w = null),
        (v = C.value = ""));
    else if (dataset.ibPage) ((u += Number(dataset.ibPage)), (c = 0));
    else if (dataset.ibRow)
      ((c = Number(dataset.ibRow)), (m = 1), (w = null), (b = 0));
    else if (dataset.ibTurn) {
      b += (Number(dataset.ibTurn) * Math.PI) / 4;
      let _t = h.rows.find((st) => st.id === c);
      if (_t?.look) {
        q(_t);
      }
      return;
    } else if (dataset.ibGm !== void 0) {
      api("POST", h.gm ? "/api/ngucac/gm" : "/api/ngucac/tester-xu", {
        amount: 1e4,
      })
        .then((_t) => {
          h.xu = _t.xu;
          S();
        })
        .catch((_t) => toast?.(_t.message));
      return;
    } else if (dataset.ibQ === "x") c = 0;
    else if (dataset.ibQ === "-" || dataset.ibQ === "+")
      m += dataset.ibQ === "+" ? 1 : -1;
    else if (dataset.ibQ === "max") {
      let _t = h.rows.find((st) => st.id === c);
      if (_t) {
        m = Math.max(
          1,
          Math.min(N(_t), Math.floor(h.xu / Math.max(1, _t.price)) || 1),
        );
      }
    } else if (dataset.ibQ === "buy") {
      let _t = h.rows.find((st) => st.id === c);
      if (_t) {
        ft(_t);
      }
      return;
    }
    S();
  });
  d.addEventListener("change", (X) => {
    if (X.target.matches("[data-ib-count]")) {
      m = Math.trunc(Number(X.target.value)) || 1;
      S();
    }
  });
  let Q = 0;
  api("GET", "/api/ngucac/xu")
    .then((X) => {
      Q = X.xu;
    })
    .catch(() => {});
  return {
    xu: () => (h ? h.xu : Q),
    open() {
      if (!l.hidden) {
        T();
        return;
      }
      l.hidden = false;
      w = null;
      v = C.value = "";
      V();
    },
    close: T,
    el: l,
    isOpen: () => !l.hidden,
  };
}
var w6 = `
#jxeqs{left:50%;top:50%;transform:translate(-50%,-50%);width:min(780px,calc(100vw - 12px));height:min(540px,calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))}
#jxeqs .jxp-body{display:flex;flex-direction:column;gap:6px;padding:4px 8px 8px;min-height:0}
.eqs-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.eqs-top input{flex:1;min-width:120px;min-height:32px;padding:0 10px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(0,0,0,.28);color:#fff;font:13px system-ui}
.eqs-money{display:flex;flex-wrap:wrap;gap:6px;margin-left:auto;min-width:0}
.eqs-money span{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:rgba(0,0,0,.3);color:#ffe7a6;font:700 12px system-ui;white-space:nowrap}
.eqs-money i{display:inline-block;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3b0,#e9b52c 55%,#8a5a0c)}
.eqs-money i.xu{background:radial-gradient(circle at 35% 35%,#d7f0ff,#4fa8ff 55%,#17508f)}
.eqs-main{flex:1;min-height:0;display:flex;gap:8px}
.eqs-list{flex:1 1 44%;min-width:0;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:4px;padding-right:2px;scrollbar-width:thin}
.eqs-row{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 8px;border:1px solid rgba(255,255,255,.18);border-radius:10px;background:rgba(0,0,0,.22);color:#e9eef7;text-align:left;touch-action:manipulation}
.eqs-row:hover,.eqs-row.on{border-color:#e9c46a;box-shadow:0 0 10px rgba(233,196,106,.35)}
.eqs-row.off{opacity:.55}
.eqs-row img,.eqs-row .ph,.eqs-head img,.eqs-head .ph{flex:none;width:34px;height:34px;object-fit:contain;border-radius:6px;background:rgba(0,0,0,.35)}
.eqs-row b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 13px var(--lg-font);color:#f0cf7a}
.eqs-row small{flex:none;max-width:56%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cfe3ff;font:12px system-ui}
.eqs-row small.bad{color:#ff8a76}
.eqs-detail{flex:1 1 56%;min-width:0;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:8px;border:1px solid rgba(255,255,255,.18);border-radius:12px;background:rgba(0,0,0,.2);scrollbar-width:thin}
.eqs-head{display:flex;gap:10px;align-items:center}.eqs-head img,.eqs-head .ph{width:48px;height:48px}
.eqs-head b{display:block;color:#ffe7a6;font:600 15px var(--lg-font)}.eqs-head small{display:block;color:#b9c7e0;font:12px system-ui}
.eqs-note{margin:0;color:#b9c7e0;font:12px/1.35 system-ui}
.eqs-mode{display:flex;flex-direction:column;gap:4px;padding:6px 8px;border:1px solid rgba(255,255,255,.2);border-radius:10px;background:rgba(255,255,255,.05);color:#e9eef7;text-align:left;touch-action:manipulation}
.eqs-mode.on{border-color:#e9c46a;background:rgba(233,196,106,.12)}
.eqs-mode .t{display:flex;justify-content:space-between;gap:8px;font:600 13px var(--lg-font);color:#f0cf7a}.eqs-mode .t em{font-style:normal;color:#b9c7e0;font:12px system-ui}
.eqs-mode .r{color:#b9c7e0;font:12px/1.3 system-ui}
.eqs-cost{display:flex;flex-wrap:wrap;gap:4px 10px;font:12px system-ui;color:#cfe3ff}.eqs-cost span.bad{color:#ff8a76}.eqs-cost span.ok{color:#8fe3a0}
.eqs-act{display:flex;align-items:center;gap:6px;margin-top:auto;flex-wrap:wrap}
.eqs-act input{width:72px;min-height:36px;text-align:center;font-size:16px;border:1px solid rgba(255,255,255,.3);border-radius:8px;background:rgba(0,0,0,.3);color:#fff}
.eqs-act button{min-width:36px;min-height:36px;padding:0 10px;border:1px solid rgba(255,255,255,.3);border-radius:8px;background:rgba(255,255,255,.1);color:#fff;font:700 14px system-ui;touch-action:manipulation}
.eqs-act .go{flex:1;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;border-color:#f3dc9a}.eqs-act .go:disabled{opacity:.45}
.eqs-act{position:sticky;bottom:-8px;margin:auto -8px -8px;padding:8px;background:#1F2124;border-top:1px solid rgba(255,255,255,.07)}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxeqs .eqs-mode{flex:none;border-radius:12px!important}
@media (pointer:coarse){.eqs-top input{min-height:40px}.eqs-act input,.eqs-act button{min-height:44px}}
.eqs-msg{margin:0;text-align:center;font:600 13px var(--lg-font);color:#7fe09a}.eqs-msg.bad{color:#ff8a76}
.eqs-empty{margin:auto;color:#b9c7e0;text-align:center;font:13px var(--lg-font)}
@media (max-width:620px){.eqs-main{flex-direction:column}.eqs-list{flex:0 0 42%}.eqs-detail{flex:1}.eqs-row small{display:none}}
`;
var Wf = {
  NO_SHOP_OPEN: "Cửa hàng chưa mở",
  NO_SUCH_GOOD: "Vật phẩm không có trong cửa hàng",
  INVALID_COUNT: "Số lượng không hợp lệ",
  INVALID_FIELDS: "Yêu cầu không hợp lệ",
  NOT_ENOUGH_KIM_PHIEU: "Không đủ Kim Phiếu (Xu)",
  PLAYER_DEAD: "Đang trọng thương, không thể đổi",
  PLAYER_LEFT: "Đã rời trò chơi",
  SCRIPT_ERROR: "Đổi không thành công",
  NO_SHOP_SCRIPT: "Cửa hàng chưa sẵn sàng",
  RATE_LIMIT: "Thao tác quá nhanh",
  CSRF_DENIED: "Phiên không hợp lệ",
};
var xo = (i) => Math.max(0, Math.trunc(i || 0)).toLocaleString("vi-VN");
var k6 = {
  3138: "Kim Phiếu",
  3135: "ViP cấp",
};
var Ph = (i, n) => k6[i] || `${n} ${i}`;
var Qd = (i) => i.exchanges.filter((n) => n.id !== 3e4);
var If = (i) => (i.type === 1 ? formatMoneyText(i.n) : `${xo(i.n)} ${i.name}`);
var Ff = (i) => (/\p{Script=Han}/u.test(i.remark || "") ? "" : i.remark);
function Of({ frame, escape: n, icon, api, toast }) {
  installMoneyStyles();
  let a = document.createElement("style");
  a.id = "equip-shop-style";
  a.textContent = w6;
  document.head.appendChild(a);
  let r = frame("jxeqs", "Đổi vật phẩm"),
    l = r.querySelector(".jxp-body"),
    d = r.querySelector(".jxp-head b"),
    s = null,
    p = 0,
    h = 0,
    g = 1,
    u = "",
    c = false,
    m = null,
    f = null,
    w = () => {
      r.hidden = true;
      p = 0;
      m = null;
    };
  r.querySelector(".jxp-x").onclick = w;
  let x = (M) => {
      let E = M && icon(M);
      return E ? `<img src="${E}" alt="">` : '<span class="ph"></span>';
    },
    b = (M, E = false) => {
      let S = [];
      for (let P of M.money)
        S.push(
          `<span class="${P.have >= P.n ? "ok" : "bad"}">${n(If(P))}${E && P.type !== 1 ? ` (có ${xo(P.have)})` : ""}</span>`,
        );
      M.items.forEach((P, q) => {
        if (M.type === 1 && q === 0) {
          S.push(
            `<span class="${M.worn ? "ok" : "bad"}">${n(P.name)}${P.lv ? ` cấp ${P.lv}` : ""} đang mặc${E ? (M.worn ? ` (${M.worn.enh ? `+${M.worn.enh}` : "có"})` : " (chưa mang)") : ""}</span>`,
          );
        } else {
          S.push(
            `<span class="${P.have >= P.n ? "ok" : "bad"}">${n(P.name)} ×${xo(P.n)}${E ? ` (có ${xo(P.have)})` : ""}</span>`,
          );
        }
      });
      for (let P of M.tasks)
        S.push(
          `<span class="${P.have >= P.n ? "ok" : "bad"}">${n(Ph(P.id, "Điểm"))}: ${xo(P.n)}${E ? ` (có ${xo(P.have)})` : ""}</span>`,
        );
      if (E)
        for (let P of M.limits)
          S.push(
            `<span class="${(P.min <= 0 || P.have >= P.min) && (P.max <= 0 || P.have <= P.max) ? "ok" : "bad"}">${n(Ph(P.id, "Điều kiện"))}: ${P.min > 0 ? `≥ ${xo(P.min)}` : ""}${P.max > 0 ? ` ≤ ${xo(P.max)}` : ""} (${xo(P.have)})</span>`,
          );
      return S.join("");
    },
    v = (M) => {
      let E = M.money[0],
        S = M.items[0];
      return E
        ? {
            text: [
              ...M.money.map(If),
              ...M.tasks.map((P) => `${xo(P.n)} ${Ph(P.id, "Điểm")}`),
            ].join(" · "),
            ok:
              M.money.every((P) => P.have >= P.n) &&
              M.tasks.every((P) => P.have >= P.n),
          }
        : S
          ? {
              text: `${S.name} ×${xo(S.n)}`,
              ok: M.type === 1 ? !!M.worn : S.have >= S.n,
            }
          : {
              text: M.title || "Đổi",
              ok: M.can,
            };
    };
  function y() {
    if (r.hidden) return;
    if (!s) {
      l.innerHTML = `<p class="eqs-empty">${f ? "Đang mở cửa hàng…" : "Không mở được cửa hàng"}</p>`;
      return;
    }
    d.textContent = s.title || "Đổi vật phẩm";
    let M = u.trim().toLowerCase(),
      E = s.goods.filter((N) => !M || N.name.toLowerCase().includes(M)),
      S = p && s.goods.find((N) => N.id === p),
      P = E.map((N) => {
        let D = Qd(N)[0],
          V = D
            ? v(D)
            : {
                text: "",
                ok: false,
              },
          ft = N.exchanges.some((Q) => Q.can);
        return `<button type="button" class="eqs-row ${N.id === p ? "on" : ""} ${ft ? "" : "off"}" data-eqs-good="${N.id}">${x(N.item)}<b>${n(N.name)}${N.item.n > 1 ? ` ×${N.item.n}` : ""}</b><small class="${V.ok ? "" : "bad"}">${n(V.text)}</small></button>`;
      }).join("");
    l.innerHTML = `<div class="eqs-top"><input type="search" placeholder="Tìm vật phẩm…" value="${n(u)}" data-eqs-filter aria-label="Tìm vật phẩm">
        <span class="eqs-money"><span title="Ngân lượng">${renderMoney(s.cash)}</span>${s.vouchers ? `<span title="Kim Phiếu">${xo(s.vouchers.kim)} Kim Phiếu</span><span title="Ngân Phiếu">${xo(s.vouchers.ngan)} Ngân Phiếu</span>` : `<span title="Kim Phiếu (Xu của tài khoản)"><i class="xu"></i>${xo(s.xu)} KP</span>`}</span></div>
      ${s.open === false ? '<p class="eqs-msg bad">Cửa hàng đã quá hạn, không thể đổi.</p>' : ""}
      <div class="eqs-main"><div class="eqs-list">${P || '<p class="eqs-empty">Không có vật phẩm nào.</p>'}</div>
      <div class="eqs-detail">${S ? C(S) : '<p class="eqs-empty">Chọn một vật phẩm để xem cách đổi.</p>'}</div></div>`;
    let q = l.querySelector("[data-eqs-filter]");
    if (q && document.activeElement !== q && k) {
      q.focus();
      q.setSelectionRange(q.value.length, q.value.length);
    }
    k = false;
  }
  let k = false;
  function C(M) {
    let E = Qd(M).find((N) => N.id === h) || Qd(M)[0];
    if (E && E.id !== h) {
      h = E.id;
      g = 1;
    }
    let S = E
      ? Math.max(1, Math.min(999, E.batch, M.stack > 1 ? 999 : E.batch))
      : 1;
    g = Math.min(Math.max(1, g), S);
    let P = Qd(M)
        .map(
          (N) =>
            `<button type="button" class="eqs-mode ${N.id === E?.id ? "on" : ""}" data-eqs-mode="${N.id}"><span class="t"><span>${n(N.title || "Đổi")}</span>${N.bound ? "<em>khóa</em>" : ""}</span>${Ff(N) ? `<span class="r">${n(Ff(N))}</span>` : ""}${N.desc ? `<span class="r">${n(N.desc)}</span>` : ""}${N.limit ? `<span class="r">${n(N.limit)}</span>` : ""}<span class="eqs-cost">${b(N, N.id === E?.id)}</span></button>`,
        )
        .join(""),
      q = [];
    if (M.hours > 0) {
      q.push(
        `Hạn dùng ${M.hours >= 24 ? `${Math.round(M.hours / 24)} ngày` : `${M.hours} giờ`} sau khi đổi`,
      );
    }
    if (M.times) {
      q.push(`Còn đổi được ${xo(M.times.left)}/${xo(M.times.max)} lần`);
    }
    if (!M.known) {
      q.push("Vật phẩm chưa có trong bảng vật phẩm");
    }
    return `<div class="eqs-head">${x(M.item)}<div><b>${n(M.name)}${M.item.n > 1 ? ` ×${M.item.n}` : ""}</b>${q.length ? `<small>${n(q.join(" · "))}</small>` : ""}</div></div>
      ${P || '<p class="eqs-note">Không có cách đổi.</p>'}
      ${
        E
          ? `<div class="eqs-act">${S > 1 ? `<button type="button" data-eqs-q="-" aria-label="Bớt">−</button><input type="number" inputmode="numeric" min="1" max="${S}" value="${g}" aria-label="Số lần đổi" data-eqs-count><button type="button" data-eqs-q="+" aria-label="Thêm">+</button>` : ""}
        <button type="button" class="go" data-eqs-q="go" ${c || !E.can || s.open === false ? "disabled" : ""}>Đổi${g > 1 ? ` ×${g}` : ""}</button></div>`
          : ""
      }
      ${m ? `<p class="eqs-msg ${m.bad ? "bad" : ""}">${n(m.text)}</p>` : ""}`;
  }
  async function T() {
    f = api("GET", "/api/equipshop")
      .then((M) => {
        s = M;
        if (p && !s.goods.some((E) => E.id === p)) {
          p = 0;
        }
      })
      .catch((M) => {
        s = null;
        toast?.(Wf[M.message] || M.message || "Không mở được cửa hàng");
      })
      .finally(() => {
        f = null;
        y();
      });
    y();
    return f;
  }
  async function $(M, E) {
    if (!c) {
      c = true;
      m = null;
      y();
      try {
        let S = await api("POST", "/api/equipshop/exchange", {
            good: M.id,
            exchange: E.id,
            batch: g,
          }),
          { got, spent, message, ...D } = S;
        s = D;
        m =
          got > 0
            ? {
                text: `Đã đổi ${g > 1 ? `${g} lần ` : ""}${M.name}${message ? ` — ${message}` : ""}`,
                bad: false,
              }
            : {
                text: message || "Không đổi được",
                bad: true,
              };
        g = 1;
      } catch (error) {
        m = {
          text: Wf[error.message] || error.message || "Đổi không thành công",
          bad: true,
        };
      } finally {
        c = false;
        y();
      }
    }
  }
  l.addEventListener("click", (M) => {
    let E = M.target.closest("[data-eqs-good],[data-eqs-mode],[data-eqs-q]");
    if (!E || !s) return;
    let dataset = E.dataset;
    if (dataset.eqsGood)
      ((p = Number(dataset.eqsGood)), (h = 0), (g = 1), (m = null));
    else if (dataset.eqsMode)
      ((h = Number(dataset.eqsMode)), (g = 1), (m = null));
    else if (dataset.eqsQ === "-" || dataset.eqsQ === "+")
      g += dataset.eqsQ === "+" ? 1 : -1;
    else if (dataset.eqsQ === "go") {
      let P = s.goods.find((N) => N.id === p),
        q = P?.exchanges.find((N) => N.id === h) || P?.exchanges[0];
      if (P && q) {
        $(P, q);
      }
      return;
    }
    y();
  });
  l.addEventListener("input", (M) => {
    if (M.target.matches("[data-eqs-filter]")) {
      u = M.target.value;
      k = true;
      y();
    }
  });
  l.addEventListener("change", (M) => {
    if (M.target.matches("[data-eqs-count]")) {
      g = Math.trunc(Number(M.target.value)) || 1;
      y();
    }
  });
  return {
    open(M) {
      r.hidden = false;
      d.textContent = M?.title || "Đổi vật phẩm";
      s = null;
      p = 0;
      h = 0;
      g = 1;
      u = "";
      m = null;
      T();
    },
    close: w,
    el: r,
    isOpen: () => !r.hidden,
  };
}
var $6 = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxshop";
var T6 = `
#jxshop .sv{flex:1 1 auto;min-height:0;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;
  width:max(calc(var(--c) * 5 + 16px),250px);height:max(calc(var(--c) * 7 + 24px),250px);color:#F2F3F5;font:13px/1.3 var(--lg-font)}
/* upright the column is narrow: the short word, and the shop ends above the bag under it (its height is 80 px + 7 cells, the
   bag's 225 px + 6 of its cells, jx-panels.js --b): at 390 × 844 the two overlapped by 12 px, over Sửa tất cả and the page arrows */
@media (max-width:760px) and (orientation:portrait){
  #jxshop .sv{width:auto}#jxshop .long{display:none}#jxshop .short{display:inline}
  body.jxshop-open #jxshop{--c:min(clamp(30px,calc((100vw - 150px) / 5.3),56px),calc((100dvh - 323px - var(--sa-t) - var(--sa-b) - 6 * clamp(28px,calc((100vw - 190px) / 5.4),52px)) / 7))}
}
#jxshop .sv-list{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:4px;padding:4px;box-sizing:border-box;overflow:auto;overscroll-behavior:contain}
#jxshop .sv-row{flex:none;display:flex;align-items:center;gap:8px;min-height:56px;padding:4px 6px;box-sizing:border-box;border-radius:10px;background:#26272A}
#jxshop .sv-row.off{opacity:.62}
#jxshop .sv-ic{flex:none;display:grid;place-items:center;width:40px;height:40px;box-sizing:border-box;overflow:hidden;border:1px solid rgba(255,255,255,.08);border-radius:8px;background:#34373C}
#jxshop .sv-ic img{width:100%;height:100%;object-fit:contain;pointer-events:none}
#jxshop .sv-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
#jxshop .sv-tx b{color:#F2F3F5;font:600 13px/1.3 var(--lg-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#jxshop .sv-tx small{color:#B9BDC4;font:400 11.5px/1.35 var(--lg-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
#jxshop .short{display:none}
#jxshop .sv-tx small u{color:#F2D9A6;text-decoration:none}
#jxshop .sv-tx small em{margin-left:8px;color:#8C9199;font:500 11px/1.3 var(--lg-font);font-style:normal}
#jxshop .sv-tx small.bad{color:#F0A08A;white-space:normal}
#jxshop .sv button{flex:none;box-sizing:border-box;min-width:56px;min-height:34px;padding:0 10px;border:1px solid #E6C27A;border-radius:10px;background:rgba(230,194,122,.14);
  color:#F2D9A6;font:600 13px/1 var(--lg-font);touch-action:manipulation}
#jxshop .sv button:disabled{opacity:.4}
#jxshop .sv-hint,#jxshop .sv-msg{flex:none;margin:0;color:#B9BDC4;font:400 11.5px/16px var(--lg-font)}
#jxshop .sv-msg{color:#F0A08A;font-weight:500}
#jxshop .sv-foot{flex:none;display:flex;align-items:center;gap:8px}
#jxshop .sv-sum{flex:1;min-width:0;display:flex;flex-direction:column;color:#B9BDC4;font:400 11.5px/1.35 var(--lg-font)}
#jxshop .sv-foot button{min-height:38px;padding:0 14px;font-size:13.5px}
#jxshop .sv-none{margin:auto;padding:12px;text-align:center;color:#B9BDC4;font:400 12.5px/19px var(--lg-font)}
#jxshop .sv-none b{display:block;margin-bottom:6px;color:#F2F3F5;font:600 14px/1.3 var(--lg-font)}
#jxshop .sv-none i{display:block;margin-top:8px;color:#F2D9A6;font-style:normal}
#jxshop .sv-kv{display:flex;justify-content:space-between;gap:8px;color:#B9BDC4;font:400 12.5px/1.35 var(--lg-font)}
#jxshop .sv-kv b{color:#F2F3F5;font-weight:600;font-variant-numeric:tabular-nums}
#jxshop .sv-kv b u{color:#F2D9A6;text-decoration:none}
#jxshop .sv-kv.bad,#jxshop .sv-kv.bad b{color:#F0A08A}
/* a finger: 44 px to press, in the list and in the question */
@media (pointer:coarse){#jxshop .sv button,#jxshop .sv-foot button,#jxshop .jxp-pop [data-sv]{min-height:44px}#jxshop .sv-row{min-height:58px}}
/* sideways on a phone the bag stands beside the shop, 413 px wide at 844 × 390: the window is the body + 104 px, the body takes
   what is left up to 290 px and the note keeps its first sentence; a narrow screen drops the pictures. Four tabs and the arrows
   fit at the 40 px a finger needs; the two long labels of the bag's column wrap, they were cut at its edge */
@media (orientation:landscape) and (pointer:coarse) and (max-height:560px){
  #jxshop .sv{width:max(calc(var(--c) * 5 + 16px),min(290px,calc(100vw - 535px - var(--sa-l) - var(--sa-r))))}
  body.jxshop-open #jxshop .jxp-tabs{gap:6px}body.jxshop-open #jxshop .jxp-tabs button{min-height:40px}
  #jxshop small em .long{display:none}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #fbag.bagm.fwin .bm-menu .bm-soon{white-space:normal!important;font-size:11.5px!important;line-height:13px!important}
  #jxshop .sv-hint .more{display:none}
}
@media (orientation:landscape) and (pointer:coarse) and (max-width:700px){#jxshop .sv-ic{display:none}}
/* the bag's two shop buttons work now: not dimmed as the unbuilt ones were (jx-panels.js .bm-soon, .gold, .silver) */
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #fbag.fwin.fwin .bm-menu .bm-soon{opacity:1;background:var(--lg-btn)!important;border-color:rgba(255,255,255,.16)!important;color:var(--lg-text,#eee)!important}
/* the windows' main-action look (.go) is theirs; liquid-glass.css would make them pills */
${$6} .sv button{border-radius:10px!important}
`;
var Yd = {
  NOT_ENOUGH_CASH: "Ngân lượng không đủ!",
  CANT_REPAIR: "Vật phẩm này không thể sửa chữa!",
  ITEM_LOCKED:
    "Vật phẩm khóa không thể sửa chữa thông thường, chỉ có thể xử lý hư hại và phục hồi độ bền",
  BROKEN: "Trang bị đã hư: đến Thợ rèn Lưu ở Tương Dương",
  NOT_WORN: "Không có trang bị nào cần sửa.",
  STALE_SHOP: "Cửa hiệu đã đóng.",
  ITEM_NOT_OWNED: "Không còn vật phẩm này.",
  INVALID_ITEM: "Không còn vật phẩm này.",
  PLAYER_DEAD: "Nhân vật đã trọng thương.",
};
var C6 = {
  BROKEN: "Đã hư: đến Thợ rèn Lưu ở Tương Dương",
  ITEM_LOCKED: "Vật phẩm đã bị khóa",
};
var M6 =
  'Sửa thường làm giảm đi độ bền tối đa.<span class="more"> Thợ rèn Lưu ở Tương Dương sửa thì duy trì độ bền tối đa vốn có.</span>';
function zf({ send, getState, text, escape: e, icon, toast, redraw }) {
  if (!document.getElementById("shop-fix-style")) {
    let v = document.createElement("style");
    v.id = "shop-fix-style";
    v.textContent = T6;
    document.head.appendChild(v);
  }
  let l = null,
    d = "",
    s = false,
    p = 0,
    h = (v) => (Array.isArray(v?.shopFix) ? v.shopFix : []),
    g = (v) => Math.trunc(Number(v?.player?.cash) || 0),
    u = (v) => {
      let y = icon(v);
      return y ? `<img src="${y}" alt="">` : "";
    },
    c = (v) =>
      v.dur
        ? `<span class="long">Độ bền</span><span class="short">Bền</span> ${v.dur[0]}/${v.dur[1]}`
        : "Bộ trang bị Bát Quái",
    m = (v) => (v.slot ? '<em><span class="long">đang </span>mặc</em>' : "");
  function f(v) {
    p = document.querySelector("#jxshop .sv-list")?.scrollTop || 0;
    let y = h(v),
      k = y.filter((E) => !E.why),
      C = k.reduce((E, S) => E + S.fee, 0),
      T = C > g(v),
      $ = (E) => {
        let S = `<span class="sv-ic" data-itip="${E.slot ? `w:${e(E.slot)}` : E.idx}">${u(E)}</span><span class="sv-tx"><b>${e(text(E.name))}</b>`;
        return E.why
          ? `<div class="sv-row off">${S}<small>${c(E)}${m(E)}</small><small class="bad">${C6[E.why] || Yd.CANT_REPAIR}</small></span></div>`
          : `<div class="sv-row">${S}<small>${c(E)}${E.dur ? ` → <u>${E.top}/${E.top}</u>` : ""}</small><small>${renderMoney(E.fee)}${m(E)}</small></span><button type="button" class="go" data-sv="one" data-idx="${E.idx}" ${s ? "disabled" : ""}>Sửa</button></div>`;
      },
      M = d || (T ? Yd.NOT_ENOUGH_CASH : "");
    return `<div class="sv"><div class="jxp-panel sv-list">${y.map($).join("") || '<p class="sv-none">Không có trang bị nào cần sửa.</p>'}</div>
      <p class="sv-hint">${M6}</p>${M ? `<p class="sv-msg">${e(M)}</p>` : ""}
      <div class="sv-foot"><span class="sv-sum"><span>${k.length} món sửa được</span>${renderMoney(C)}</span>
        <button type="button" class="go" data-sv="all" ${s || !k.length || T ? "disabled" : ""}>Sửa tất cả</button></div></div>`;
  }
  let w = () =>
    '<div class="sv"><div class="jxp-panel sv-list"><p class="sv-none"><b>Không có trang bị chưa giám định</b>Trang bị phải qua giám định mới hiển thị thuộc tính và sử dụng được. Đến các thương điếm giám định trang bị từ cấp 1-4, mỗi lần giám định phải trả một khoản tiền nhất định. Trang bị cấp 5-7 phải có giám định phù đồng cấp trở lên để giám định.<i>Trang bị trên máy chủ này đều đã giám định sẵn.</i></p></div></div>';
  function x(v, y) {
    if (v !== "repair" || l === null) return "";
    let k = h(y).filter((S) => !S.why),
      C = l === "all" ? null : k.find((S) => S.idx === l);
    if (l !== "all" && !C) return ((l = null), "");
    let T = C ? C.fee : k.reduce((S, P) => S + P.fee, 0),
      $ = g(y),
      M = T > $;
    return !C && !k.length
      ? ((l = null), "")
      : `<div class="jxp-pop"><div class="h">${C ? `${u(C)}<div><b>${e(text(C.name))}</b><br><small>${c(C)}${C.dur ? ` → ${C.top}/${C.top}` : ""}</small></div>` : `<div><b>Sửa tất cả</b><br><small>${k.length} món trang bị</small></div>`}</div>
      <div class="sv-kv"><span>Giá sửa chữa:</span><b>${renderMoney(T)}</b></div>
      <div class="sv-kv ${M ? "bad" : ""}"><span>${M ? Yd.NOT_ENOUGH_CASH : "Ngân lượng"}</span><b>${renderMoney($)}</b></div>
      <div class="q"><button type="button" data-sv="x">Hủy bỏ</button><button type="button" class="go" data-sv="ok" ${M || s ? "disabled" : ""}>Sửa</button></div></div>`;
  }
  function b(v) {
    let y = v?.shop?.id,
      k = l;
    l = null;
    if (!(!y || k === null || s)) {
      s = true;
      d = "";
      Promise.resolve(
        send(
          "shopFix",
          k === "all"
            ? {
                shop: y,
                all: true,
              }
            : {
                shop: y,
                item: k,
              },
        ),
      )
        .catch((C) => {
          d = Yd[C?.message] || C?.message || "Sửa không thành công.";
          toast?.(d);
        })
        .finally(() => {
          s = false;
          redraw();
        });
    }
  }
  return {
    key: (v, y) =>
      v === "repair"
        ? [h(y), g(y), l, d, s]
        : v === "appraise"
          ? ["appraise"]
          : null,
    body: (v, y) => (v === "repair" ? f(y) : w()),
    question: x,
    restoreScroll(v) {
      let y = v.querySelector(".sv-list");
      if (y) {
        y.scrollTop = p;
      }
    },
    click(v) {
      let y = v.dataset.sv,
        k = getState();
      if (y === "one") {
        l = Number(v.dataset.idx);
        d = "";
      } else {
        if (y === "all") {
          l = "all";
          d = "";
        } else {
          if (y === "x") {
            l = null;
          } else {
            if (y === "ok") {
              b(k);
            }
          }
        }
      }
    },
    reset() {
      l = null;
      d = "";
      p = 0;
    },
  };
}
var JXMAIL_STYLE = `
#jxmail{left:50%;top:50%;transform:translate(-50%,-50%);width:min(720px,calc(100vw - 12px));height:min(500px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxmail .jxp-body{display:flex;flex-direction:column;gap:6px;padding:4px 8px 8px;min-height:0}
.ml-tabs{display:flex;gap:6px}.ml-tabs button{min-height:32px;padding:0 14px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(0,0,0,.25);color:#e9eef7;font:600 13px var(--lg-font);touch-action:manipulation}
.ml-tabs button.on{border-color:#e9c46a;color:#f0cf7a;box-shadow:0 0 8px rgba(233,196,106,.35)}
.ml-tabs span{margin-left:auto;align-self:center;color:#b9c7e0;font:12px system-ui}
.ml-main{flex:1;min-height:0;display:flex;gap:8px}
.ml-list{flex:1 1 42%;min-width:0;overflow:auto;display:flex;flex-direction:column;gap:4px;scrollbar-width:thin}
.ml-row{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border:1px solid rgba(255,255,255,.16);border-radius:10px;background:rgba(0,0,0,.22);color:#e9eef7;text-align:left;touch-action:manipulation}
.ml-row.on{border-color:#e9c46a;box-shadow:0 0 10px rgba(233,196,106,.3)}
.ml-row b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 13px var(--lg-font);color:#cfd8e6}
.ml-row.new b{color:#ffe7a6}.ml-row.new b::before{content:'● ';color:#7fe09a}
.ml-row small{display:flex;gap:6px;color:#b9c7e0;font:11px system-ui}.ml-row small em{margin-left:auto;font-style:normal;color:#f0cf7a}
.ml-detail{flex:1 1 58%;min-width:0;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:8px;border:1px solid rgba(255,255,255,.18);border-radius:12px;background:rgba(0,0,0,.2);scrollbar-width:thin}
.ml-detail h3{margin:0;color:#ffe7a6;font:600 15px var(--lg-font)}.ml-detail .meta{color:#b9c7e0;font:12px system-ui}
.ml-detail .txt{margin:0;white-space:pre-wrap;color:#e9eef7;font:13px/1.45 var(--lg-font)}
.ml-att{display:flex;flex-wrap:wrap;gap:6px}.ml-att span{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid rgba(255,255,255,.25);border-radius:999px;background:rgba(0,0,0,.25);color:#e9eef7;font:12px system-ui}
.ml-att span.done{opacity:.45;text-decoration:line-through}.ml-att img{width:22px;height:22px;object-fit:contain}
.ml-act{display:flex;gap:6px;margin-top:auto}.ml-act button,.ml-form button{flex:1;min-height:36px;border:1px solid rgba(255,255,255,.3);border-radius:8px;background:rgba(255,255,255,.1);color:#fff;font:600 13px var(--lg-font);touch-action:manipulation}
.ml-act .go,.ml-form .go{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;border-color:#f3dc9a}.ml-act button:disabled,.ml-form button:disabled{opacity:.45}
.ml-form{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}
.ml-form input,.ml-form textarea{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid rgba(255,255,255,.28);border-radius:8px;background:rgba(0,0,0,.3);color:#fff;font:16px system-ui}
.ml-form textarea{flex:1;min-height:80px;resize:none}
.ml-form p{margin:0;color:#b9c7e0;font:12px/1.35 system-ui}
.ml-empty{margin:auto;color:#b9c7e0;text-align:center;font:13px var(--lg-font)}
@media (max-width:620px){.ml-main{flex-direction:column}.ml-list{flex:0 0 40%}}
`;
var A6 = {
  NO_SUCH_MAIL: "Thư không còn",
  MAIL_HAS_ATTACHMENTS: "Hãy nhận đính kèm trước khi xóa",
  MAIL_CONDITION: "Chưa đủ điều kiện nhận đính kèm",
  MAIL_REFUSED: "Chưa gửi được thư",
  MAIL_TO_SELF: "Không thể gửi thư cho chính mình",
  MAIL_CLOSED: "Hãy mở hộp thư trước",
  INVALID_FIELDS: "Nhập người nhận và tiêu đề",
  RATE_LIMIT: "Thao tác quá nhanh",
};
var Kf = (i) => {
  let n = new Date(i * 1e3);
  return `${n.getDate()}/${n.getMonth() + 1} ${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
};
function Gf({ frame, send, getState, text, escape: o, icon, toast }) {
  let l = document.createElement("style");
  l.id = "mail-style";
  l.textContent = JXMAIL_STYLE;
  document.head.appendChild(l);
  let d = frame("jxmail", "Hộp thư"),
    s = d.querySelector(".jxp-body"),
    p = false,
    h = "in",
    g = null,
    u = "",
    c = {
      to: "",
      title: "",
      text: "",
    },
    m = false,
    f = (C) => o(text(C || "").replace(/<[^>]*>/g, "")),
    w = (C) => {
      let T = String(C?.message || C || ""),
        $ = T.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      return A6[$] || T;
    },
    x = (C, T) =>
      Promise.resolve(send(C, T)).catch(($) => {
        toast?.(w($));
        throw $;
      }),
    b = () => {
      if (p) {
        send("mailClose", {});
      }
      p = false;
      d.hidden = true;
    };
  d.querySelector(".jxp-x").onclick = b;
  let v = (C) =>
    C.t === 4
      ? `${Da(C.v)}`
      : C.t === 5
        ? `${Number(C.v) || 0} Kim Phiếu`
        : C.t === 2
          ? (() => {
              let T = C.v && icon(C.v);
              return `${T ? `<img src="${T}" alt="">` : ""}Vật phẩm`;
            })()
          : "Quà tặng";
  function y() {
    let C = getState()?.mailBox;
    if (!C || d.hidden) return;
    let T = C.mails || [];
    if (g != null && !T.some((N) => N.id === g)) {
      g = null;
    }
    let $ = JSON.stringify([h, g, T, C.sent, m]);
    if ($ === u) return;
    u = $;
    let M = `<div class="ml-tabs"><button type="button" data-tab="in" class="${h === "in" ? "on" : ""}">Thư đến (${T.length})</button><button type="button" data-tab="out" class="${h === "out" ? "on" : ""}">Viết thư</button><span>Hôm nay đã gửi ${C.sent}/${C.max}</span></div>`;
    if (h === "out") {
      s.innerHTML =
        M +
        `<form class="ml-form"><input name="to" maxlength="32" placeholder="Người nhận" value="${o(c.to)}"><input name="title" maxlength="30" placeholder="Tiêu đề" value="${o(c.title)}">
        <textarea name="text" maxlength="500" placeholder="Nội dung">${o(c.text)}</textarea><p>Cấp 10 trở lên mới gửi được thư, mỗi ngày tối đa ${C.max} thư. Tạm thời không gửi kèm vật phẩm hay tiền.</p>
        <button type="submit" class="go" ${m ? "disabled" : ""}>Gửi thư</button></form>`;
      return;
    }
    let E = T.find((N) => N.id === g),
      S = T.length
        ? T.map(
            (
              N,
            ) => `<button type="button" class="ml-row ${N.read ? "" : "new"} ${N.id === g ? "on" : ""}" data-id="${N.id}"><b>${f(N.title) || "(không tiêu đề)"}</b>
      <small>${f(N.from)}<span>${Kf(N.at)}</span>${(N.att || []).some((D) => !D.done) ? "<em>📎</em>" : ""}</small></button>`,
          ).join("")
        : '<p class="ml-empty">Chưa có thư</p>',
      P = E ? (E.att || []).some((N) => !N.done) : false,
      q = E
        ? `<h3>${f(E.title) || "(không tiêu đề)"}</h3><div class="meta">Từ ${f(E.from)} · ${Kf(E.at)}</div><p class="txt">${f(E.text)}</p>
      ${(E.att || []).length ? `<div class="ml-att">${E.att.map((N) => `<span class="${N.done ? "done" : ""}">${v(N)}</span>`).join("")}</div>` : ""}
      <div class="ml-act">${P ? `<button type="button" class="go" data-act="take" ${m ? "disabled" : ""}>Nhận đính kèm</button>` : ""}<button type="button" data-act="del" ${m || P ? "disabled" : ""}>Xóa thư</button></div>`
        : '<p class="ml-empty">Chọn một thư để đọc</p>';
    s.innerHTML =
      M +
      `<div class="ml-main"><div class="ml-list">${S}</div><div class="ml-detail">${q}</div></div>`;
  }
  s.addEventListener("click", (C) => {
    let T = C.target.closest("[data-tab]");
    if (T) {
      h = T.dataset.tab;
      u = "";
      y();
      return;
    }
    let $ = C.target.closest(".ml-row");
    if ($) {
      g = Number($.dataset.id);
      u = "";
      y();
      let E = getState()?.mailBox?.mails?.find((S) => S.id === g);
      if (E && !E.read) {
        x("mailRead", {
          mail: g,
        }).catch(() => {});
      }
      return;
    }
    let M = C.target.closest("[data-act]");
    if (!(!M || m || g == null)) {
      m = true;
      u = "";
      y();
      x(M.dataset.act === "take" ? "mailTake" : "mailDelete", {
        mail: g,
      })
        .then(
          () => {
            if (M.dataset.act === "del") {
              g = null;
            }
          },
          () => {},
        )
        .finally(() => {
          m = false;
          u = "";
          y();
        });
    }
  });
  s.addEventListener("input", (C) => {
    if (C.target.name in c) {
      c[C.target.name] = C.target.value;
    }
  });
  s.addEventListener("submit", (C) => {
    C.preventDefault();
    if (!m) {
      m = true;
      u = "";
      y();
      x("mailSend", {
        ...c,
      })
        .then(
          () => {
            toast?.("Đã gửi thư.");
            c = {
              to: "",
              title: "",
              text: "",
            };
            h = "in";
          },
          () => {},
        )
        .finally(() => {
          m = false;
          u = "";
          y();
        });
    }
  });
  function k(C) {
    let T = !!C?.mailBox;
    if (T !== p) {
      p = T;
      d.hidden = !T;
      u = "";
      if (!T) {
        g = null;
      }
    }
    y();
  }
  return {
    sync: k,
    isOpen: () => p && !d.hidden,
    el: d,
  };
}
var JXPET_STYLE = `
#jxpet{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 12px));max-height:min(520px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxpet .jxp-body{display:flex;flex-direction:column;gap:8px;padding:4px 8px 8px;overflow:auto;min-height:0;scrollbar-width:thin}
.pt-card{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border:1px solid rgba(255,255,255,.18);border-radius:12px;background:rgba(0,0,0,.22)}
.pt-card.on{border-color:#e9c46a;box-shadow:0 0 10px rgba(233,196,106,.3)}
.pt-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.pt-head b{color:#ffe7a6;font:600 15px var(--lg-font)}
.pt-head small{color:#b9c7e0;font:12px system-ui}.pt-head em{margin-left:auto;font-style:normal;color:#7fe09a;font:600 12px system-ui}
.pt-skills{display:flex;flex-wrap:wrap;gap:6px}
.pt-skill{display:inline-flex;align-items:center;gap:6px;padding:3px 9px 3px 3px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:rgba(0,0,0,.25);color:#e9eef7;font:12px system-ui}
.pt-skill img{width:24px;height:24px;border-radius:50%;object-fit:cover}
.pt-act{display:flex;gap:6px}.pt-act button{flex:1;min-height:34px;border:1px solid rgba(255,255,255,.3);border-radius:8px;background:rgba(255,255,255,.1);color:#fff;font:600 13px var(--lg-font);touch-action:manipulation}
.pt-act .go{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;border-color:#f3dc9a}.pt-act button:disabled{opacity:.45}
.pt-empty{margin:24px auto;color:#b9c7e0;text-align:center;font:13px/1.5 var(--lg-font)}
`;
var L6 = {
  PET_REFUSED: "Không thực hiện được",
  INVALID_FIELDS: "Thiếu thông tin",
  RATE_LIMIT: "Thao tác quá nhanh",
};
function Vf({ frame, send, getState, text, escape: o, skillIcon, toast }) {
  let l = document.createElement("style");
  l.id = "pets-style";
  l.textContent = JXPET_STYLE;
  document.head.appendChild(l);
  let d = frame("jxpet", "Bạn đồng hành"),
    s = d.querySelector(".jxp-body"),
    p = "",
    h = false,
    g = null,
    u = (w) => o(text(w || "").replace(/<[^>]*>/g, "")),
    c = (w) => {
      let x = String(w?.message || w || ""),
        b = x.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      return L6[b] || x;
    },
    m = (w, x) =>
      Promise.resolve(send(w, x)).catch((b) => {
        toast?.(c(b));
        throw b;
      });
  d.querySelector(".jxp-x").onclick = () => {
    d.hidden = true;
  };
  function f() {
    if (d.hidden) return;
    let w = getState()?.pets,
      x = w?.list || [],
      b = JSON.stringify([x, h, g]);
    if (b !== p) {
      p = b;
      if (!x.length) {
        s.innerHTML =
          '<p class="pt-empty">Chưa có bạn đồng hành.<br>Bạn đồng hành nhận được từ sự kiện, vật phẩm hoặc nhiệm vụ.</p>';
        return;
      }
      s.innerHTML = x
        .map((v) => {
          let y = (v.skills || [])
              .map(
                (C) =>
                  `<span class="pt-skill" title="Cần ${C.need} tiên tư"><img src="${o(skillIcon(C.id))}" alt="" onerror="this.remove()">${u(C.name)} cấp ${C.lv}</span>`,
              )
              .join(""),
            k = g === v.slot;
          return `<div class="pt-card ${v.working ? "on" : ""}"><div class="pt-head"><b>${u(v.name)}</b><small>Cấp ${v.level} · Tiên tư ${v.tz}/${v.tzMax}</small>${v.working ? "<em>Đang xuất chiến</em>" : v.training ? "<em>Đang tu luyện</em>" : ""}</div>
        ${y ? `<div class="pt-skills">${y}</div>` : ""}
        <div class="pt-act"><button type="button" class="go" data-act="work" data-slot="${v.slot}" ${h ? "disabled" : ""}>${v.working ? "Cho nghỉ" : "Xuất chiến"}</button>
        <button type="button" data-act="summon" data-slot="${v.slot}" ${h || !v.working ? "disabled" : ""}>Gọi ra / cho về</button>
        <button type="button" data-act="free" data-slot="${v.slot}" ${h || v.working ? "disabled" : ""}>${k ? "Bấm lần nữa để phóng sinh" : "Phóng sinh"}</button></div></div>`;
        })
        .join("");
    }
  }
  s.addEventListener("click", (w) => {
    let x = w.target.closest("[data-act]");
    if (!x || h) return;
    let b = Number(x.dataset.slot),
      v = x.dataset.act;
    if (v === "free" && g !== b) {
      g = b;
      p = "";
      f();
      return;
    }
    g = null;
    h = true;
    p = "";
    f();
    m(v === "work" ? "petWork" : v === "summon" ? "petSummon" : "petFree", {
      slot: b,
    })
      .catch(() => {})
      .finally(() => {
        h = false;
        p = "";
        f();
      });
  });
  return {
    sync: () => f(),
    open(w = true) {
      if (w && !d.hidden) {
        d.hidden = true;
        return;
      }
      d.hidden = false;
      g = null;
      p = "";
      f();
    },
    isOpen: () => !d.hidden,
    el: d,
  };
}
var JXLUCKY_STYLE = `
#jxlucky{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 12px))}
#jxlucky .jxp-body{display:flex;flex-direction:column;gap:8px;padding:6px 8px 10px}
.lk-ring{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,auto);gap:4px}
.lk-cell{position:relative;aspect-ratio:1;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;overflow:hidden}
.lk-cell img{width:78%;height:78%;object-fit:contain}.lk-cell b{position:absolute;right:3px;bottom:1px;color:#fff;font:600 10px system-ui;text-shadow:0 0 2px #000}
.lk-cell.on{border-color:#ffe08a;box-shadow:0 0 12px #ffd34d,inset 0 0 10px rgba(255,211,77,.5)}
.lk-mid{grid-column:2/8;grid-row:2/8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;color:#e9eef7;font:13px/1.4 var(--lg-font)}
.lk-mid strong{color:#ffe7a6;font:600 15px var(--lg-font)}
.lk-act{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.lk-act button{min-height:34px;padding:0 12px;border:1px solid #f3dc9a;border-radius:8px;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;font:600 13px var(--lg-font);touch-action:manipulation}
.lk-act button:disabled{opacity:.45}
@media(max-height:600px){
 #jxlucky{width:min(440px,calc(100vw - 16px - var(--sa-l,0px) - var(--sa-r,0px)));max-height:calc(100dvh - 16px - var(--sa-t,0px) - var(--sa-b,0px));left:calc(50% + (var(--sa-l,0px) - var(--sa-r,0px))/2);top:calc(50% + (var(--sa-t,0px) - var(--sa-b,0px))/2);display:flex;flex-direction:column;overflow:hidden}
 #jxlucky .jxp-head{flex:none;min-height:36px;height:36px}
 #jxlucky .jxp-body{min-height:0;overflow:auto;align-items:center;padding:6px 8px}
 #jxlucky .lk-ring{width:min(100%,calc(100dvh - 74px - var(--sa-t,0px) - var(--sa-b,0px)));aspect-ratio:1;grid-template-rows:repeat(8,minmax(0,1fr));gap:3px}
 #jxlucky .lk-cell{min-height:0;aspect-ratio:auto;border-radius:5px;font-size:9px}
 #jxlucky .lk-mid{gap:5px;font-size:11px;line-height:1.25}
 #jxlucky .lk-mid strong{font-size:13px}
 #jxlucky .lk-act{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;width:100%}
 #jxlucky .lk-act button{min-height:34px;padding:3px;font-size:11px}
}
`;
var j6 = [...Array(8).keys()]
  .map((i) => [1, i + 1])
  .concat(
    [...Array(6).keys()].map((i) => [i + 2, 8]),
    [...Array(8).keys()].reverse().map((i) => [8, i + 1]),
    [...Array(6).keys()].reverse().map((i) => [i + 2, 1]),
  );
function Xf({ frame, send, getState, text, escape: o, icon, toast }) {
  let l = document.createElement("style");
  l.textContent = JXLUCKY_STYLE;
  document.head.appendChild(l);
  let d = frame("jxlucky", "Rương may mắn"),
    s = d.querySelector(".jxp-body"),
    p = false,
    h = "",
    g = null,
    u = -1,
    c = 0,
    m = (y) => o(text(y || "").replace(/<[^>]*>/g, "")),
    f = (y, k) =>
      Promise.resolve(send(y, k)).catch((C) =>
        toast?.(
          String(C?.message || C).includes("BUSY")
            ? "Đang quay, xin chờ"
            : "Không thực hiện được",
        ),
      );
  d.querySelector(".jxp-x").onclick = () => {
    send("luckyClose", {});
  };
  function w() {
    s.querySelectorAll(".lk-cell").forEach((y, k) =>
      y.classList.toggle("on", k === u),
    );
  }
  function x(y) {
    clearTimeout(c);
    let k = y.cell - 1,
      C = 56 + ((k - Math.max(u, 0) + 28) % 28),
      T = 0,
      $ = Math.max(u, 0),
      M = 40,
      E = () => {
        u = ($ + T) % 28;
        w();
        T++;
        if (T > C) {
          setTimeout(() => f("luckyDone", {}), 500);
          return;
        }
        M = T > C - 10 ? M + 25 : M;
        c = setTimeout(E, M);
      };
    E();
  }
  function b() {
    let y = getState()?.lucky;
    if (!y) return;
    d.querySelector(".jxp-t, .jxp-title, h2")?.replaceChildren(
      document.createTextNode(y.title),
    );
    let k = JSON.stringify([y.kind, y.items]);
    if (k !== h) {
      h = k;
      let T = (y.items || [])
          .map((M, E) => {
            let [S, P] = j6[E] || [1, 1],
              q = icon(M);
            return `<div class="lk-cell" style="grid-row:${S};grid-column:${P}" title="${m(M.name)} ×${M.n}">${q ? `<img src="${q}" alt="">` : `<small>${m(M.name)}</small>`}${M.n > 1 ? `<b>${M.n}</b>` : ""}</div>`;
          })
          .join(""),
        $ =
          y.kind === "jbz"
            ? '<button type="button" data-t="1" data-c="1">Huyền Thạch ×1</button><button type="button" data-t="1" data-c="10">Huyền Thạch ×10</button><button type="button" data-t="2" data-c="1">Thiên Kiêu Lệnh ×1</button><button type="button" data-t="2" data-c="10">Thiên Kiêu Lệnh ×10</button>'
            : '<button type="button" data-t="1" data-c="1">Mở 1 lần</button><button type="button" data-t="2" data-c="10">Mở 10 lần</button>';
      s.innerHTML = `<div class="lk-ring">${T}<div class="lk-mid"><strong>${o(y.title)}</strong><span>Mỗi lần mở tiêu hao vật phẩm, phần thưởng tự vào hành trang.</span><div class="lk-act">${$}</div></div></div>`;
      w();
    }
    let C = !!y.spin;
    s.querySelectorAll(".lk-act button").forEach((T) => {
      T.disabled = C;
    });
    if (y.spin && y.spin.id !== g) {
      g = y.spin.id;
      x(y.spin);
    }
  }
  s.addEventListener("click", (y) => {
    let k = y.target.closest(".lk-act button");
    if (k) {
      f("luckyDraw", {
        mode: Number(k.dataset.t),
        count: Number(k.dataset.c),
      });
    }
  });
  function v(y) {
    let k = !!y?.lucky;
    if (k !== p) {
      p = k;
      d.hidden = !k;
      h = "";
      if (!k) {
        clearTimeout(c);
        g = null;
      }
    }
    if (k) {
      b();
    }
  }
  return {
    sync: v,
    isOpen: () => p && !d.hidden,
  };
}
var JXTRUST_STYLE = `
#jxtrust{left:calc(50% + (var(--sa-l,0px) - var(--sa-r,0px))/2);top:calc(50% + (var(--sa-t,0px) - var(--sa-b,0px))/2);transform:translate(-50%,-50%);width:min(440px,calc(100vw - 16px - var(--sa-l,0px) - var(--sa-r,0px)));max-height:calc(100dvh - 16px - var(--sa-t,0px) - var(--sa-b,0px));display:flex;flex-direction:column;overflow:hidden}
#jxtrust .jxp-head,#jxtrust>.ut-act{flex:none}
#jxtrust>.ut-act{padding:8px 10px;border-top:1px solid #ffffff24}
#jxtrust .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font);min-height:0;overflow:auto;overscroll-behavior:contain}
.ut-row{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:6px 8px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(0,0,0,.22)}
.ut-row b{color:#ffe7a6;font-weight:600}.ut-row small{color:#b9c3d3}.ut-row input{width:18px;height:18px}
.ut-sub{display:flex;align-items:center;gap:6px;margin-left:28px;color:#b9c3d3;font-size:12px}
.ut-note{color:#b9c3d3;font-size:12px}.ut-on{color:#9ff0a8;font-weight:600}
.ut-act{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.ut-act button{min-height:34px;padding:0 12px;border:1px solid #f3dc9a;border-radius:8px;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;font:600 13px var(--lg-font);touch-action:manipulation}
.ut-act button:disabled{opacity:.45}
`;
var Jd = (i) => {
  i = Math.max(0, i | 0);
  let n = Math.floor(i / 60);
  return n ? `${n} giờ ${i % 60} phút` : `${i} phút`;
};
function Uf({ frame, send, getState, escape: e, toast }) {
  let a = document.createElement("style");
  a.textContent = JXTRUST_STYLE;
  document.head.appendChild(a);
  let r = frame("jxtrust", "Ủy thác rời mạng"),
    l = r.querySelector(".jxp-body"),
    d = document.createElement("div");
  d.className = "ut-act";
  r.appendChild(d);
  let s = false,
    p = "",
    h = {
      baiju: 1,
      noBaijuLeave: 1,
      liushen: 0,
      noLiushenExp: 0,
      sanqin: 0,
      noSanqinExp: 0,
      zhenqi: 0,
      leaveNoZhenqi: 0,
      shennong: 0,
    },
    g = (f, w = {}) =>
      Promise.resolve(send(f, w)).catch(() => toast?.("Không thực hiện được"));
  r.querySelector(".jxp-x").onclick = () => g("trusteeClose");
  let u = (f, w, x, b) =>
    `<label class="ut-row"><input type="checkbox" data-k="${f}" ${h[f] ? "checked" : ""}><span><b>${w}</b><br><small>Còn ${Jd(x)}</small></span><span></span></label>` +
    (b
      ? `<label class="ut-sub"><input type="checkbox" data-k="${b[0]}" ${h[b[0]] ? "checked" : ""}>${b[1]}</label>`
      : "");
  function c() {
    let f = getState()?.trustee;
    if (!f) return;
    let w = JSON.stringify([f, h]);
    if (w === p) return;
    p = w;
    let x = (f.baiju || []).reduce((y, k) => y + k, 0),
      b = (y) => (y || []).reduce((k, C) => k + C, 0),
      v = f.bank || [0, 0, 0];
    l.innerHTML = f.active
      ? `<p class="ut-on">Đang ủy thác rời mạng.</p><p class="ut-note">Có thể đóng trang, nhân vật vẫn tu luyện và tự rời mạng khi hết thời gian đã chọn. Đăng nhập lại sẽ kết thúc ủy thác.</p>
         `
      : `${u("baiju", "Bạch Câu Hoàn (kinh nghiệm)", x, ["noBaijuLeave", "Rời mạng khi hết Bạch Câu Hoàn"])}
         ${u("liushen", "Lục Thần Hoàn (danh vọng)", b(f.liushen), ["noLiushenExp", "Rời mạng khi hết Lục Thần Hoàn"])}
         ${u("sanqin", "Tam Thanh Hoàn (cống hiến sư môn)", b(f.sanqin), ["noSanqinExp", "Rời mạng khi hết Tam Thanh Hoàn"])}
         ${u("zhenqi", "Tụ Linh Hoàn (chân khí)", f.juling || 0, ["leaveNoZhenqi", "Rời mạng khi hết Tụ Linh Hoàn"])}
         ${u("shennong", "Thần Nông Đơn (thu thập)", f.shennong || 0)}
         <p class="ut-note">${f.can ? "Có thể bắt đầu ủy thác." : "Hãy bày bán, tu luyện mật tịch hoặc thu thập trước rồi mới ủy thác."}</p>
         <p class="ut-note">Thời gian rời mạng tích lũy: Bạch Câu ${Jd(v[0])}, Lục Thần ${Jd(v[1])}, Tam Thanh ${Jd(v[2])}.</p>
         `;
    d.innerHTML = f.active
      ? '<button type="button" data-a="trusteeStop">Hủy ủy thác</button>'
      : '<button type="button" data-a="trusteeStart">Ủy thác</button><button type="button" data-a="trusteeExchange">Đổi thưởng ủy thác</button>';
  }
  l.addEventListener("change", (f) => {
    let w = f.target?.dataset?.k;
    if (w) {
      h[w] = f.target.checked ? 1 : 0;
      p = "";
      c();
    }
  });
  d.addEventListener("click", (f) => {
    let w = f.target.closest("[data-a]")?.dataset.a;
    if (w) {
      g(
        w,
        w === "trusteeStart"
          ? {
              ...h,
            }
          : {},
      );
    }
  });
  function m(f) {
    let w = !!f?.trustee?.open;
    if (w !== s) {
      s = w;
      r.hidden = !w;
      p = "";
    }
    if (w) {
      c();
    }
  }
  return {
    sync: m,
    open: () => g("trusteeOpen"),
    isOpen: () => s && !r.hidden,
  };
}
var JXLINGSHI_STYLE = `
#jxlingshi{left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,calc(100vw - 12px))}
#jxlingshi .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font)}
.ls-stone{display:flex;gap:10px;align-items:center}.ls-stone img{width:40px;height:40px;object-fit:contain}
.ls-stone b{color:#ffe7a6}.ls-hint{opacity:.8;font-size:12px}
.ls-list{display:flex;flex-direction:column;gap:6px;max-height:min(46vh,320px);overflow:auto}
.ls-row{display:flex;gap:8px;align-items:center;text-align:left;min-height:44px;padding:4px 8px;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:rgba(0,0,0,.28);color:inherit;font:inherit;touch-action:manipulation}
.ls-row img{width:32px;height:32px;object-fit:contain}.ls-row:disabled{opacity:.45}.ls-row small{display:block;opacity:.8}
`;
var q6 = (i) =>
  i === 103 ? 0 : i === 100 ? 1 : i === 101 ? 3 : i >= 0 && i <= 14 ? 2 : -1;
function Qf({ frame, send, getState, text, escape: o, icon, toast }) {
  let l = document.createElement("style");
  l.textContent = JXLINGSHI_STYLE;
  document.head.appendChild(l);
  let d = frame("jxlingshi", "Khảm linh thạch"),
    s = d.querySelector(".jxp-body"),
    p = false,
    h = "",
    g = (m) => o(text(m || "").replace(/<[^>]*>/g, ""));
  d.querySelector(".jxp-x").onclick = () => {
    send("lingshiClose", {});
  };
  s.addEventListener("click", (m) => {
    let f = m.target.closest(".ls-row");
    if (!(!f || f.disabled)) {
      Promise.resolve(
        send("lsEnchase", {
          item: Number(f.dataset.item),
        }),
      ).catch(() => toast?.("Không khảm được"));
    }
  });
  function u(m) {
    let lingshi = m.lingshi,
      w = lingshi.tip || {},
      x = [...(m.inventory || []), ...Object.values(m.equipment || {})].filter(
        (k) => k && k.g === 0 && q6(k.d) === w.pos && k.linhkhi,
      ),
      b = JSON.stringify([
        lingshi,
        x.map((k) => [k.idx, k.linhkhi, k.equipped]),
        m.player?.cash,
      ]);
    if (b === h) return;
    h = b;
    let v = x
        .map((k) => {
          let linhkhi = k.linhkhi,
            T = linhkhi.max - linhkhi.cur,
            $ = linhkhi.lines.filter((P) => !P).length,
            M = T >= w.lq && $ > 0,
            E = $
              ? T < w.lq
                ? `linh khí còn ${T}`
                : `linh khí ${linhkhi.cur}/${linhkhi.max}, còn ${$} chỗ`
              : "đã đủ 3 dòng",
            S = icon(k);
          return `<button type="button" class="ls-row" data-item="${k.idx}" ${M ? "" : "disabled"}>${S ? `<img src="${S}" alt="">` : ""}<span>${g(k.name)}${k.equipped ? " (đang mặc)" : ""}<small>${E}${linhkhi.gua ? ` · ${Ns[linhkhi.gua] || ""}` : ""}</small></span></button>`;
        })
        .join(""),
      y = icon({
        g: 2,
        d: 18,
        p: 1,
        ...(m.inventory || []).find((k) => k.idx === lingshi.stone),
      });
    s.innerHTML = `<div class="ls-stone">${y ? `<img src="${y}" alt="">` : ""}<div><b>${g(lingshi.name)}</b><div>${g(w.text)}</div><div class="ls-hint">Cấp ${w.lv} · ${w.y === 2 ? "Dương" : "Âm"} · linh khí ${w.lq} · khảm vào ${js[w.pos] || "?"}</div><div class="ls-hint">Phí khảm: ${renderMoney(w.price || 0)}</div></div></div><div class="ls-hint">Chọn trang bị có linh khí để khảm. Dòng âm/dương của 3 lần khảm tạo thành quẻ bát quái khi linh khí đầy.</div><div class="ls-list">${v || '<div class="ls-hint">Không có trang bị linh khí nào hợp vị trí này.</div>'}</div>`;
  }
  function c(m) {
    let f = !!m?.lingshi;
    if (f !== p) {
      p = f;
      d.hidden = !f;
      h = "";
    }
    if (f) {
      u(m);
    }
  }
  return {
    sync: c,
    isOpen: () => p && !d.hidden,
  };
}
var JXARTIFACT_STYLE = `
#jxartifact{left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,calc(100vw - 12px));height:min(600px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)));
  background:#1F2124;border:1px solid rgba(255,255,255,.10);border-radius:14px;color:#F2F3F5;font:13px/1.4 var(--lg-font)}
#jxartifact .jxp-body{display:flex;flex-direction:column;gap:10px;padding:10px;min-height:0;overflow:hidden}
#jxartifact .dl-top{flex:none;display:flex;align-items:center;gap:10px}
#jxartifact .dl-top p{flex:1;margin:0;color:#8C9199;font-size:12px}
#jxartifact .dl-grid{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;align-content:start}
#jxartifact .dl-card{display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:12px;background:#18191C;border:1px solid rgba(255,255,255,.06)}
#jxartifact .dl-card.off{opacity:.7}
#jxartifact .dl-card b{color:#F2D9A6}
#jxartifact .dl-card small{color:#8C9199}
#jxartifact .dl-bar{height:6px;border-radius:3px;background:#2A2C30;overflow:hidden}#jxartifact .dl-bar i{display:block;height:100%;background:#E6C27A}
#jxartifact .dl-at{margin:0;padding-left:16px;color:#8FCB9B;font-size:12px}
#jxartifact .dl-nx{color:#B9BDC4;font-size:12px}
#jxartifact .dl-req{font-size:12px}#jxartifact .dl-req .no{color:#E8837A}#jxartifact .dl-req .ok{color:#8FCB9B}
#jxartifact button.dl-btn{min-height:32px;padding:0 14px;border-radius:8px;border:1px solid #E6C27A;background:#E6C27A;color:#1B1A17;font:600 13px var(--lg-font);touch-action:manipulation}
#jxartifact button.dl-btn.ghost{background:#2A2C30;color:#F2D9A6}
#jxartifact button.dl-btn:disabled{opacity:.4}
#jxartifact .dl-msg{flex:none;color:#F2D9A6;font-size:12px;min-height:16px}
`;
function Yf({ frame, send, getState, escape: e, toast }) {
  let a = document.createElement("style");
  a.textContent = JXARTIFACT_STYLE;
  document.head.appendChild(a);
  let r = frame("jxartifact", "Dung luyện"),
    l = r.querySelector(".jxp-body");
  r.hidden = true;
  let d = null,
    s = "",
    p = false,
    h = (f) => e(String(f ?? "")),
    g = (f) => Math.trunc(Number(f) || 0).toLocaleString("vi-VN");
  r.querySelector(".jxp-x").onclick = () => {
    r.hidden = true;
  };
  async function u(f, w = {}) {
    p = true;
    m();
    let x;
    try {
      x = await send("artifact", {
        op: f,
        ...w,
      });
    } catch (error) {
      x = {
        ok: false,
        msg: String(error?.message || error || ""),
      };
    }
    p = false;
    if (x?.artifact) {
      d = x.artifact;
    }
    if (f !== "state") {
      s = x?.msg || "";
      if (x?.ok && x.msg) {
        toast?.(x.msg);
      }
    } else {
      if (!x?.artifact) {
        s = x?.msg || "Dung luyện chưa mở";
      }
    }
    m();
  }
  function c(f) {
    let w = f.nextExp ? Math.min(100, (f.exp / f.nextExp) * 100) : 100,
      x = f.level >= f.max,
      b = (f.breakItems || [])
        .map(
          (y) =>
            `<span class="${y.have >= y.n ? "ok" : "no"}">${h(y.name)} ${g(y.have)}/${g(y.n)}</span>`,
        )
        .join(" · "),
      v = (f.cond || [])
        .filter(() => x)
        .map((y) => `<span class="${y.ok ? "ok" : "no"}">${h(y.text)}</span>`)
        .join(" · ");
    return `<div class="dl-card${f.worn ? "" : " off"}"><div><b>${h(f.name)}</b> · cấp ${f.level}/${f.max} · bậc ${f.rank}</div>
      <div class="dl-bar"><i style="width:${w}%"></i></div><small>${x ? "Đã tới cấp tối đa của bậc này" : `Kinh nghiệm ${g(f.exp)} / ${g(f.nextExp)}`}${f.worn ? "" : " · chưa mặc trang bị ở vị trí này (chưa có hiệu lực)"}</small>
      ${f.attrs?.length ? `<ul class="dl-at">${f.attrs.map((y) => `<li>${h(y)}</li>`).join("")}</ul>` : ""}
      ${!x && f.next?.length ? `<div class="dl-nx">Cấp sau: ${f.next.map(h).join(", ")}</div>` : ""}
      ${x && (b || v) ? `<div class="dl-req">${b}${b && v ? " · " : ""}${v}</div>` : ""}
      ${x ? `<button type="button" class="dl-btn ghost" data-break="${f.part}" ${f.canBreak && !p ? "" : "disabled"}>Tăng bậc</button>` : ""}</div>`;
  }
  function m() {
    if (r.hidden) return;
    let f = d?.parts || [];
    l.innerHTML = `<div class="dl-top"><p>Dung luyện đưa mọi nguyên liệu dung luyện trong hành trang vào 8 vị trí. Thuộc tính chỉ có hiệu lực khi vị trí đó đang mặc trang bị.</p>
        <button type="button" class="dl-btn" data-inject ${p || !d ? "disabled" : ""}>${p ? "Đang dung luyện…" : "Dung luyện"}</button></div>
      <div class="dl-msg">${h(s)}</div>
      <div class="dl-grid">${f.length ? f.map(c).join("") : `<small>${h(s || "Đang tải…")}</small>`}</div>`;
  }
  l.addEventListener("click", (f) => {
    let w = f.target.closest("button");
    if (!(!w || w.disabled || p)) {
      if (w.dataset.inject !== void 0) {
        u("inject");
      } else {
        if (w.dataset.break) {
          u("break", {
            part: Number(w.dataset.break),
          });
        }
      }
    }
  });
  return {
    open() {
      if (!getState()?.systems?.artifact) {
        toast?.("Tính năng này chưa mở");
        return;
      }
      r.hidden = false;
      s = "";
      m();
      u("state");
    },
    isOpen: () => !r.hidden,
    sync() {},
  };
}
var R6 = `
#jxmarriage{left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));
  max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px));background:#1F2124;border:1px solid rgba(255,255,255,.10);border-radius:14px;
  color:#F2F3F5;font:13px/1.45 var(--lg-font)}
#jxmarriage .jxp-body{display:flex;flex-direction:column;gap:10px;padding:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain}
#jxmarriage .mr-pair{display:grid;grid-template-columns:1fr 28px 1fr;align-items:stretch;gap:6px}
#jxmarriage .mr-who{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border-radius:12px;background:#26272A;border:1px solid rgba(255,255,255,.06);min-width:0}
#jxmarriage .mr-face{position:relative;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#2B2D31;border:2px solid #5A5E66;color:#F2D9A6;font:600 18px/1 var(--lg-font)}
#jxmarriage .mr-who.on .mr-face{border-color:#E6C27A}
#jxmarriage .mr-face i{position:absolute;right:2px;bottom:2px;width:12px;height:12px;border-radius:50%;background:#6B6F77;border:2px solid #26272A}
#jxmarriage .mr-who.on .mr-face i{background:#8FCB9B}
#jxmarriage .mr-name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 14px/1.3 var(--lg-font);color:#8C9199}
#jxmarriage .mr-who.on .mr-name{color:#8FCB9B}
#jxmarriage .mr-who small{color:#B9BDC4;font-size:11px;text-align:center}
#jxmarriage .mr-knot{align-self:center;text-align:center;color:#E6C27A;font-size:18px}
#jxmarriage .mr-rows{display:flex;flex-direction:column;border-radius:12px;background:#26272A;border:1px solid rgba(255,255,255,.06)}
#jxmarriage .mr-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:40px;padding:0 12px;border-top:1px solid rgba(255,255,255,.06)}
#jxmarriage .mr-row:first-child{border-top:0}
#jxmarriage .mr-row span{color:#B9BDC4}
#jxmarriage .mr-row b{color:#F2D9A6;font-weight:600;text-align:right}
#jxmarriage .mr-sec{margin:2px 2px -4px;color:#B9BDC4;font:600 12px/1.3 var(--lg-font)}
#jxmarriage .mr-skills{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#jxmarriage button.mr-skill{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:92px;padding:8px 4px!important;border-radius:12px!important;background:#26272A!important;border:1px solid rgba(255,255,255,.06)!important;
  box-shadow:none!important;color:#F2F3F5;font:12px/1.3 var(--lg-font);cursor:pointer;touch-action:manipulation}
#jxmarriage button.mr-skill.sel{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important}
#jxmarriage .mr-skill img{width:40px;height:40px;border-radius:8px;object-fit:contain;background:#1F2124}
#jxmarriage .mr-skill.off img{filter:grayscale(1);opacity:.45}
#jxmarriage .mr-skill em{font-style:normal;color:#F2D9A6;font-size:11px}
#jxmarriage .mr-skill.off em{color:#8C9199}
#jxmarriage .mr-tip{margin:0;padding:10px 12px;border-radius:12px;background:#26272A;border:1px solid rgba(255,255,255,.06);color:#D5D8DD;font-size:12.5px}
#jxmarriage .mr-note{margin:0;color:#B9BDC4;font-size:12px}
#jxmarriage .mr-steps{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
#jxmarriage .mr-steps li{display:flex;gap:10px;padding:9px 12px;border-radius:12px;background:#26272A;border:1px solid rgba(255,255,255,.06);color:#B9BDC4;font-size:12.5px}
#jxmarriage .mr-steps li b{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#34373C;color:#F2F3F5;font:600 12px/1 var(--lg-font)}
#jxmarriage .mr-steps li strong{display:block;color:#F2F3F5;font-weight:600}
#jxmarriage .mr-steps li.done{opacity:.6}
#jxmarriage .mr-steps li.done b{background:#3B4A40;color:#8FCB9B}
#jxmarriage .mr-steps li.now{border-color:#E6C27A;background:rgba(230,194,122,.14);color:#F2F3F5}
#jxmarriage .mr-steps li.now b{background:#E6C27A;color:#1B1A17}
#jxmarriage button.mr-btn{flex:none;min-height:44px;padding:0 16px!important;border-radius:10px!important;border:1px solid #E6C27A!important;background:#E6C27A!important;box-shadow:none!important;color:#1B1A17!important;-webkit-text-fill-color:#1B1A17;font:600 14px var(--lg-font);touch-action:manipulation;cursor:pointer}
#jxmarriage button.mr-btn:disabled{opacity:.45}
/* a phone held sideways: the couple left, the numbers and skills right, both inside the screen */
html[data-layout="phone-landscape"] #jxmarriage{width:min(680px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)))}
html[data-layout="phone-landscape"] #jxmarriage .jxp-body.wed{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);grid-auto-rows:min-content;align-items:start;column-gap:12px}
html[data-layout="phone-landscape"] #jxmarriage .jxp-body.wed .mr-pair{grid-row:1 / span 4}
html[data-layout="phone-landscape"] #jxmarriage .jxp-body.wed > :not(.mr-pair){grid-column:2}
html[data-layout="phone-landscape"] #jxmarriage .mr-steps{display:grid;grid-template-columns:1fr 1fr}
/* opened from Nhân vật on a sideways phone it takes that window's narrow size (client/jx-windows.js): one column again */
html[data-layout="phone-landscape"] #jxmarriage.f3 .jxp-body.wed{display:flex;flex-direction:column}
html[data-layout="phone-landscape"] #jxmarriage.f3 .mr-steps{grid-template-columns:1fr}
`;
var Jf = ["", "Nam tiêu chuẩn", "Nam khôi ngô", "Nữ gợi cảm", "Kiều nữ"];
var _6 = [
  [
    "Nạp thái",
    "Bên nam gặp Bà mai ở Dương Châu, giao 100 lượng vàng và 10 Gấm lam. Nam từ cấp 15, nữ từ cấp 13; cả hai đã vào môn phái và đã xuất sư ở chưởng môn.",
  ],
  [
    "Vấn danh",
    "Hai người tổ đội, bên nam làm đội trưởng, tới gặp Bà mai. Bên nữ đồng ý thì hai người đính hôn.",
  ],
  [
    "Nạp cát",
    "Bên nam giao lễ hỏi: 36 Đạo Hoa Hương, 36 Bánh Bột vàng, 36 Gấm vàng, 36 Tơ ngũ sắc và 1 Dạ Minh Châu.",
  ],
  [
    "Thỉnh kỳ",
    "Chọn ngày, giờ và đặt sân khấu hôn lễ bằng Lễ kim (Lễ rương ở Ngự Các), rồi nhận thiệp mời.",
  ],
  [
    "Thân nghênh",
    "Đúng giờ vào sân khấu qua Sứ giả hôn lễ và bái thiên địa, hoặc hai người tổ đội tới Nguyệt Lão ở Thúy Yên.",
  ],
];
var Rh = (i) => (i <= 1 ? 0 : Math.min(4, i - 1));
function Zf({ frame, send, getState, text, escape: o, toast, skillInfo }) {
  let l = document.createElement("style");
  l.textContent = R6;
  document.head.appendChild(l);
  let d = frame("jxmarriage", "Thông tin kết hôn"),
    s = d.querySelector(".jxp-body");
  d.hidden = true;
  d.querySelector(".jxp-x").onclick = () => {
    d.hidden = true;
  };
  let p = "",
    h = 0,
    g = false,
    u = (y) => o(String(y ?? "")),
    c = (y) => u(text(y ?? "")),
    m = (y) => Math.trunc(Number(y) || 0).toLocaleString("vi-VN"),
    f = () => getState()?.marriage || null;
  function w(y, k, C, T) {
    let $ = [...String(k || "?").trim()][0] || "?";
    return `<div class="mr-who${T ? " on" : ""}"><div class="mr-face">${u($.toUpperCase())}<i></i></div>
      <div class="mr-name">${u(k)}</div><small>${y}${Jf[C] ? " · " + Jf[C] : ""}${T ? "" : " · rời mạng"}</small></div>`;
  }
  function x(y) {
    let k = text(getState()?.player?.name ?? ""),
      C = text(y.mate),
      T = y.sex === 1,
      $ = w(T ? "Trượng phu" : "Thê tử", k, y.body, true),
      M = w(T ? "Thê tử" : "Trượng phu", C, y.mateBody, y.online),
      [E, S, P] = y.date || [],
      q = (y.skills || [])
        .map(([D, V]) => {
          let ft = skillInfo?.(D);
          return `<button type="button" class="mr-skill${V > 0 ? "" : " off"}${h === D ? " sel" : ""}" data-mskill="${D}" aria-pressed="${h === D}">
        <img src="/assets/skill/${encodeURIComponent(ft?.icon || D)}.webp" alt="" loading="lazy"><span>${c(ft?.name ?? String(D))}</span><em>${V > 0 ? "Cấp " + V : "Chưa học"}</em></button>`;
        })
        .join(""),
      N = h ? skillInfo?.(h) : null;
    return `<div class="mr-pair">${T ? $ : M}<div class="mr-knot" aria-hidden="true">♥</div>${T ? M : $}</div>
      <div class="mr-rows">
        <div class="mr-row"><span>Ngày nào kết hôn</span><b>${E ? `năm ${E} tháng ${S} ngày ${P}` : "—"}</b></div>
        <div class="mr-row"><span>Trị đồng tâm</span><b>${m(y.love)}</b></div>
        <div class="mr-row"><span>Thân thiện</span><b>${m(y.friendly)}</b></div>
      </div>
      <div class="mr-sec">Kỹ năng phu thê</div>
      <div class="mr-skills">${q}</div>
      ${
        N
          ? `<p class="mr-tip">${u(
              text(N.desc || N.name || "")
                .replace(/<[^>]*>/g, "")
                .replace(/\|/g, " ")
                .trim(),
            )}</p>`
          : ""
      }
      <p class="mr-note">Nhiệm vụ và kỹ năng phu thê: Xảo nữ ở Dương Châu, gần Bà mai. Ly hôn: Nguyệt Lão ở Thúy Yên.</p>`;
  }
  function b(y) {
    let k = y.lover && y.step < 3,
      C = y.parted
        ? 0
        : y.lover
          ? Math.max(2, Rh(y.step))
          : y.step > 0
            ? Rh(y.step)
            : 0,
      T = y.parted || k ? -1 : y.lover || y.step > 0 ? Rh(y.step) : -1,
      $ = _6
        .map(
          ([M, E], S) =>
            `<li class="${S < C ? "done" : S === T ? "now" : ""}"><b>${S < C ? "✓" : S + 1}</b><span><strong>${M}</strong>${E}</span></li>`,
        )
        .join("");
    return `${
      y.field
        ? `<p class="mr-tip">Khi Hỷ Nương cho bái thiên địa, tân lang và tân nương tổ đội, đứng trước lễ đường rồi cùng bái.</p>
        <button type="button" class="mr-btn" data-kotow ${g ? "disabled" : ""}>Bái thiên địa</button>`
        : ""
    }
      <p class="mr-note">${y.parted ? "Đã ly hôn. Gặp Nguyệt Lão ở Thúy Yên một lần để xóa hôn ước cũ, rồi mới đính hôn lại được." : `${y.lover ? "Đã đính hôn, chưa thành thân." : "Chưa kết hôn."} Hôn sự theo lục lễ, do Bà mai ở Dương Châu lo liệu${k ? "; các lễ còn lại do bên nam làm" : ""}:`}</p>
      <ol class="mr-steps">${$}</ol>`;
  }
  function v() {
    if (d.hidden) return;
    let y = f(),
      k = JSON.stringify([y, h, g, getState()?.player?.name]);
    if (k !== p) {
      p = k;
      s.classList.toggle("wed", !!y?.mate);
      s.innerHTML = y
        ? y.mate
          ? x(y)
          : b(y)
        : '<p class="mr-note">Đang tải…</p>';
    }
  }
  s.addEventListener("click", async (y) => {
    let k = y.target.closest("button");
    if (!(!k || k.disabled)) {
      if (k.dataset.mskill) {
        let C = Number(k.dataset.mskill);
        h = h === C ? 0 : C;
        v();
        return;
      }
      if (k.dataset.kotow !== void 0 && !g) {
        g = true;
        v();
        try {
          await send("interact", {
            index: 6,
          });
          toast?.(
            "Đã bái. Cả hai cùng bái trong giờ hôn lễ của mình mới thành phu thê.",
          );
        } catch (error) {
          toast?.(String(error?.message || error || "Không thực hiện được"));
        }
        g = false;
        v();
      }
    }
  });
  return {
    open(y = true) {
      if (y && !d.hidden) {
        d.hidden = true;
        return;
      }
      d.hidden = false;
      p = "";
      v();
    },
    isOpen: () => !d.hidden,
    sync() {
      v();
    },
  };
}
var JXKNIFE_STYLE = `
#jxknife,#jxlscompose{left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,calc(100vw - 12px))}
#jxknife .jxp-body,#jxlscompose .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font)}
.ic-hint{opacity:.8;font-size:12px}
.ic-list{display:flex;flex-direction:column;gap:6px;max-height:min(46vh,320px);overflow:auto}
.ic-row{display:flex;gap:8px;align-items:center;text-align:left;min-height:44px;padding:4px 8px;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:rgba(0,0,0,.28);color:inherit;font:inherit;touch-action:manipulation}
.ic-row.on{border-color:#ffd56a;background:rgba(255,213,106,.18)}.ic-go{min-height:40px;border-radius:8px;border:1px solid rgba(255,255,255,.3);background:rgba(255,213,106,.25);color:inherit;font:inherit}.ic-go:disabled{opacity:.45}
.ic-row img{width:32px;height:32px;object-fit:contain}.ic-row:disabled{opacity:.45}.ic-row small{display:block;opacity:.8}
`;
function tb({ frame, send, text, escape: e, icon, toast }) {
  let r = document.createElement("style");
  r.textContent = JXKNIFE_STYLE;
  document.head.appendChild(r);
  let l = (m) => e(text(m || "").replace(/<[^>]*>/g, "")),
    d = frame("jxknife", "Ma Đao Thạch"),
    s = d.querySelector(".jxp-body"),
    p = false,
    h = "";
  d.querySelector(".jxp-x").onclick = () => {
    send("knifeClose", {});
  };
  s.addEventListener("click", (m) => {
    let f = m.target.closest(".ic-row");
    if (!(!f || f.disabled)) {
      Promise.resolve(
        send("knifeDo", {
          item: Number(f.dataset.item),
        }),
      ).catch(() => toast?.("Không mài được"));
    }
  });
  function g(m) {
    let knife = m.knife,
      w = (m.inventory || []).filter((v) => v && v.g === 0 && v.d < 15),
      x = JSON.stringify([knife, w.map((v) => [v.idx, v.enh, v.rv])]);
    if (x === h) return;
    h = x;
    let b = w
      .map((v) => {
        let y = knife.rows[v.enh || 0],
          k = y && y.have >= y.n && knife.cash >= y.money,
          C = y
            ? `${y.n} ${l(y.name)} (có ${y.have}) · ${renderMoney(y.money)}`
            : "không thể mài",
          T = icon(v);
        return `<button type="button" class="ic-row" data-item="${v.idx}" ${k ? "" : "disabled"}>${T ? `<img src="${T}" alt="">` : ""}<span>${l(v.name)}<small>${C}</small></span></button>`;
      })
      .join("");
    s.innerHTML = `<div class="ic-hint">Ma Đao Thạch điều chỉnh ngẫu nhiên thuộc tính của vũ khí trong hành trang. Số đá và phí theo cấp cường hóa.</div><div class="ic-list">${b || '<div class="ic-hint">Hành trang không có vũ khí.</div>'}</div>`;
  }
  function u(m) {
    let f = !!m?.knife;
    if (f !== p) {
      p = f;
      d.hidden = !f;
      h = "";
    }
    if (f) {
      g(m);
    }
  }
  let c = W6({
    frame,
    send,
    text,
    clean: l,
    icon,
    toast,
  });
  return {
    sync: (m) => {
      u(m);
      c.sync(m);
    },
    isOpen: () => (p && !d.hidden) || c.isOpen(),
  };
}
function W6({ frame, send, clean, icon, toast }) {
  let a = frame("jxlscompose", "Hợp thành linh thạch"),
    r = a.querySelector(".jxp-body"),
    l = false,
    d = "",
    s = [];
  a.querySelector(".jxp-x").onclick = () => {
    send("lsComposeClose", {});
  };
  let p = null;
  r.addEventListener("click", (c) => {
    let m = c.target.closest(".ic-go");
    if (m && !m.disabled) {
      let b = s.slice();
      s = [];
      Promise.resolve(
        send("lsCompose", {
          items: b,
        }),
      ).catch(() => toast?.("Không hợp thành được"));
      d = "";
      if (p) {
        g(p);
      }
      return;
    }
    let f = c.target.closest(".ic-row");
    if (!f) return;
    let w = Number(f.dataset.item),
      x = s.indexOf(w);
    if (x >= 0) {
      s.splice(x, 1);
    } else {
      if (s.length < 10) {
        s.push(w);
      }
    }
    d = "";
    if (p) {
      g(p);
    }
  });
  let h = (c) => c.ls?.lq || 0;
  function g(c) {
    p = c;
    let lsCompose = c.lsCompose,
      f = (c.inventory || []).filter(
        (k) => k && k.g === 2 && (k.d === 18 || k.d === 21),
      );
    s = s.filter((k) => f.some((C) => C.idx === k));
    let w = JSON.stringify([lsCompose, s, f.map((k) => [k.idx, k.n])]);
    if (w === d) return;
    d = w;
    let x = s
        .map((k) => f.find((C) => C.idx === k))
        .filter((k) => k && k.d === 18),
      b = x.reduce(
        (k, C) =>
          k +
          ((h(C) > 0 &&
            lsCompose.price[Math.min(11, Math.max(0, Math.floor(h(C) / 5)))]) ||
            0),
        0,
      ),
      v = f
        .map((k) => {
          let C = icon(k),
            T = s.includes(k.idx),
            $ =
              k.d === 18
                ? `linh khí ${h(k)} · cấp ${k.ls?.lv || "?"}`
                : "phối phương";
          return `<button type="button" class="ic-row${T ? " on" : ""}" data-item="${k.idx}">${C ? `<img src="${C}" alt="">` : ""}<span>${clean(k.name)}<small>${$}</small></span></button>`;
        })
        .join(""),
      y = x.length >= 2 && lsCompose.cash >= b;
    r.innerHTML = `<div class="ic-hint">Chọn từ 2 linh thạch (và phối phương nếu có), tối đa 10 vật phẩm. Mọi vật phẩm đã chọn sẽ mất khi hợp thành.</div><div class="ic-list">${v || '<div class="ic-hint">Hành trang không có linh thạch.</div>'}</div><div class="ic-hint">Đã chọn ${s.length}/10 · phí ${renderMoney(b)}</div><button type="button" class="ic-go" ${y ? "" : "disabled"}>Hợp thành</button>`;
  }
  function u(c) {
    let m = !!c?.lsCompose;
    if (m !== l) {
      l = m;
      a.hidden = !m;
      d = "";
      s = [];
    }
    if (m) {
      g(c);
    }
  }
  return {
    sync: u,
    isOpen: () => l && !a.hidden,
  };
}
var JXRECYCLE_STYLE = `
#jxrecycle{left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,calc(100vw - 12px));max-height:calc(100dvh - 12px);overflow:auto}
#jxrecycle .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font)}
#jxrecycle .jxp-body>*{flex:none}
.rc-top{display:flex;gap:10px;align-items:center}
.rc-slot{flex:none;width:64px;height:64px;padding:4px;border:2px solid #456aa6;border-radius:6px;background:#06102a;color:#5a77ad;font:12px var(--lg-font);touch-action:manipulation}
.rc-slot.has{border-color:#e9c46a}.rc-slot img{width:100%;height:100%;object-fit:contain}
.rc-name{color:#f0cf7a;font-weight:600;overflow-wrap:anywhere}.rc-k{color:#a6ffca}
.rc-cost{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rc-cell{position:relative;flex:none;width:38px;height:38px;padding:1px;border:1px solid #33558f;border-radius:4px;background:#071127}
.rc-cell img{width:100%;height:100%;object-fit:contain}
.rc-cell i{position:absolute;right:1px;bottom:0;color:#fff;font:700 11px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.rc-cell.no{border-color:#8c3a32}.rc-have{font:700 12px system-ui}.rc-have.no{color:#ff8a76}.rc-have.ok{color:#7fe09a}
.rc-gifts{display:flex;gap:6px;flex-wrap:wrap}
.rc-bag{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:2px}
.rc-bag button{position:relative;flex:none;width:38px;height:38px;padding:1px;border:1px solid #33558f;border-radius:4px;background:#071127;touch-action:manipulation}
.rc-bag button.on{outline:2px solid #ffd23a}.rc-bag img{width:100%;height:100%;object-fit:contain}
.rc-note{margin:0;color:#ffd23a;text-align:center}.rc-ask{margin:0;color:#fff;text-align:center}
.rc-btns{display:flex;gap:10px}.rc-btns button{flex:1;min-height:38px;border:1px solid #33558f;border-radius:5px;background:linear-gradient(180deg,#183a73,#0b1f46);color:#fff;font:600 14px var(--lg-font);touch-action:manipulation}
.rc-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05}.rc-btns button:disabled{opacity:.45}
`;
var F6 = {
  NO_CFG: (i) => `[${i}] không thể bị tách`,
  BOOK_LEVEL: () => "Mật tịch cấp 99 mới được tách",
};
function nb({ frame, send, getState, text, escape: o, icon, openBag }) {
  let l = document.createElement("style");
  l.textContent = JXRECYCLE_STYLE;
  document.head.appendChild(l);
  let d = frame("jxrecycle", "Tách trang bị"),
    s = d.querySelector(".jxp-body"),
    p = null,
    h = "",
    g = false,
    u = false,
    c = () => {
      if (p) {
        send("recycleClose", {
          ui: p,
        });
      }
      d.hidden = true;
    };
  d.querySelector(".jxp-x").onclick = c;
  let m = (v) => {
      let y = v && icon(v);
      return y ? `<img src="${y}" alt="">` : "";
    },
    f = (v) => o(text(v || "").replace(/<[^>]*>/g, ""));
  function w() {
    let v = getState(),
      y = v?.recycle;
    if (d.hidden || !y) return;
    let view = y.view,
      C = (v.inventory || []).filter((N) => N.g === 0),
      T = JSON.stringify([y, C.map((N) => N.idx), v.player?.cash, g, u]);
    if (T === h) return;
    h = T;
    let $ = view && (v.inventory || []).find((N) => N.idx === view.idx),
      M =
        view &&
        !view.error &&
        ((view.coin || 0) > (v.player?.cash || 0) ||
          (view.stuff && view.stuff.have < view.stuff.n) ||
          view.cells > y.free),
      E = view
        ? view.error
          ? F6[view.error]?.(f(view.name)) || view.error
          : view.cells > y.free
            ? `Tách trang bị nhận vật phẩm cần ${view.cells} ô trống, túi không đủ chỗ`
            : (view.coin || 0) > (v.player?.cash || 0)
              ? "Số tiền cần tiêu hao không đủ, không thế tách trang bị"
              : view.stuff && view.stuff.have < view.stuff.n
                ? `Số lượng đạo cụ [${f(view.stuff.name)}] cần tiêu hao không đủ ${view.stuff.n} cái, không thế tách trang bị`
                : ""
        : C.length
          ? "Chọn trang bị ở hàng trên"
          : "Hành trang không có trang bị",
      S =
        view && !view.error
          ? `<div class="rc-cost">${view.stuff ? `<span class="rc-cell ${view.stuff.have >= view.stuff.n ? "" : "no"}" title="${f(view.stuff.name)}">${m(view.stuff)}<i>${view.stuff.n}</i></span><span class="rc-have ${view.stuff.have >= view.stuff.n ? "ok" : "no"}">${view.stuff.have}/${view.stuff.n}</span>` : ""}
      <span>${view.coin ? renderMoney(view.coin) : "Không tốn tiền"}</span></div>`
          : "",
      P =
        view && !view.error
          ? `<div><span class="rc-k">Sản vật tách trang bị:</span><div class="rc-gifts">${(view.gifts || []).map((N) => `<span class="rc-cell" title="${f(N.name)}${N.bind ? " (khóa)" : ""}">${m(N)}<i>${N.n}</i></span>`).join("") || "—"}</div></div>`
          : "",
      q = y.result?.ok
        ? `<p class="rc-note">[${f(y.result.name)}] đã bị tách</p>`
        : "";
    s.innerHTML = `<div class="rc-top"><button type="button" class="rc-slot ${$ ? "has" : ""}" data-rc-clear title="${$ ? "Chạm để lấy ra" : "Chọn trang bị ở hàng dưới"}">${$ ? m($) : "Đặt trang bị"}</button>
      <div><div class="rc-name">${view ? f(view.name) : "Chưa có trang bị"}</div>${view ? `<div><span class="rc-k">Cấp cường hóa:</span> <b style="color:#0f0">${view.enh || 0}</b></div>` : ""}</div></div>
      ${C.length ? `<div class="rc-bag">${C.map((N) => `<button type="button" data-rc-put="${N.idx}" class="${N.idx === view?.idx ? "on" : ""}" data-itip="${N.idx}" data-itip-tap>${m(N)}</button>`).join("")}</div>` : ""}
      ${S}${P}${E ? `<p class="rc-note">${E}</p>` : ""}${q}
      ${
        g
          ? `<p class="rc-ask">Trang bị này sẽ bị tiêu hủy, đồng ý tách [${f(view?.name)}] không?</p>
        <div class="rc-btns"><button type="button" class="go" data-rc-yes>Đồng ý</button><button type="button" data-rc-no>Hủy bỏ</button></div>`
          : `<div class="rc-btns"><button type="button" class="go" data-rc-go ${view && !view.error && !M && !u ? "" : "disabled"}>Tách trang bị</button><button type="button" data-rc-close>Ra khỏi</button></div>`
      }`;
  }
  let x = () => {
    u = true;
    g = false;
    h = "";
    w();
    Promise.resolve(
      send("recycle", {
        ui: p,
      }),
    )
      .catch(() => {})
      .finally(() => {
        u = false;
        h = "";
        w();
      });
  };
  s.addEventListener("click", (v) => {
    let y = v.target.closest(
      "[data-rc-put],[data-rc-clear],[data-rc-go],[data-rc-yes],[data-rc-no],[data-rc-close]",
    );
    if (!y || !p) return;
    let dataset = y.dataset;
    if (dataset.rcClose !== void 0) {
      c();
    } else {
      if (dataset.rcPut) {
        g = false;
        send("recyclePut", {
          ui: p,
          item: Number(dataset.rcPut),
        });
      } else {
        if (dataset.rcClear !== void 0) {
          g = false;
          if (getState()?.recycle?.view) {
            send("recyclePut", {
              ui: p,
              item: 0,
            });
          }
        } else {
          if (dataset.rcGo !== void 0) {
            if (getState()?.recycle?.view?.confirm) {
              g = true;
              h = "";
              w();
            } else {
              x();
            }
          } else {
            if (dataset.rcYes !== void 0) {
              x();
            } else {
              if (dataset.rcNo !== void 0) {
                g = false;
                h = "";
                w();
              }
            }
          }
        }
      }
    }
  });
  function b(v) {
    let y = v?.recycle?.id || null;
    if (y !== p) {
      p = y;
      h = "";
      g = false;
      d.hidden = !p;
    }
    w();
  }
  return {
    sync: b,
    open: () => !!p && !d.hidden,
    put: (v) =>
      p &&
      send("recyclePut", {
        ui: p,
        item: v,
      }),
    isOpen: () => !!p && !d.hidden,
  };
}
var JXCENH_STYLE = `
#jxcenh{left:50%;top:50%;transform:translate(-50%,-50%);width:min(320px,calc(100vw - 12px));max-height:calc(100dvh - 12px);overflow:auto}
#jxcenh .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font)}
#jxcenh .jxp-body>*{flex:none}
.ce-desc{margin:0;color:#cfd8e3;font-size:12px}
.ce-top{display:flex;gap:10px;align-items:center}
.ce-slot{flex:none;width:64px;height:64px;padding:4px;border:2px solid #456aa6;border-radius:6px;background:#06102a;color:#5a77ad;font:12px var(--lg-font);touch-action:manipulation}
.ce-slot.has{border-color:#e9c46a}.ce-slot img{width:100%;height:100%;object-fit:contain}
.ce-name{color:#f0cf7a;font-weight:600;overflow-wrap:anywhere}
.ce-stuffs{display:flex;gap:8px;flex-wrap:wrap}
.ce-stuff{display:flex;gap:6px;align-items:center;padding:3px 7px 3px 3px;border:1px solid #33558f;border-radius:5px;background:#071127}
.ce-stuff.no{border-color:#8c3a32}.ce-stuff img{width:34px;height:34px;object-fit:contain}
.ce-stuff b{display:block;font:12px var(--lg-font)}.ce-stuff button{margin-left:2px;padding:0 6px;border:0;background:none;color:#ff8a76;font:700 13px system-ui}.ce-stuff small{font:700 12px system-ui}.ce-stuff.ok small{color:#7fe09a}.ce-stuff.no small{color:#ff8a76}
.ce-bag{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:2px}
.ce-bag button{position:relative;flex:none;width:38px;height:38px;padding:1px;border:1px solid #33558f;border-radius:4px;background:#071127;touch-action:manipulation}
.ce-bag button.on{outline:2px solid #ffd23a}.ce-bag img{width:100%;height:100%;object-fit:contain}
.ce-note{margin:0;color:#ffd23a;text-align:center}.ce-ok{margin:0;color:#7fe09a;text-align:center}
.ce-tabs{display:flex;gap:4px}.ce-tabs button{flex:1;min-height:30px;border:1px solid #33558f;border-radius:5px;background:#0b1f46;color:#cfdcf5;font:600 12px var(--lg-font);touch-action:manipulation}.ce-tabs button.on{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05}
.ce-stuff input{width:18px;height:18px;accent-color:#e9c46a}
.ce-btns{display:flex;gap:10px}.ce-btns button{flex:1;min-height:38px;border:1px solid #33558f;border-radius:5px;background:linear-gradient(180deg,#183a73,#0b1f46);color:#fff;font:600 14px var(--lg-font);touch-action:manipulation}
.ce-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05}.ce-btns button:disabled{opacity:.45}
`;
var z6 = {
  2: [
    "Giải khóa trang bị",
    "Giải khóa giúp trang bị bị khóa có thuộc tính tự khóa sau khi được trang bị",
    "Hãy cho trang bị khóa vào",
  ],
  13: [
    "Giải khóa trang bị",
    "Giải khóa giúp trang bị bị khóa có thuộc tính tự khóa sau khi được trang bị",
    "Hãy cho trang bị khóa vào",
  ],
  5: [
    "Đục lỗ trang bị",
    "Trang bị đục lỗ có thể nhận được 1 ô khảm đá quý",
    "Xin hãy đặt đạo cụ chính vào",
  ],
  8: [
    "Khảm đá quý",
    "Khảm đá quý có thể khảm trên trang bị đã đục lỗ",
    "Xin hãy đặt đạo cụ chính vào",
  ],
  11: [
    "Tháo đá quý",
    "Tháo đá quý có thể rút ra đá quý khảm trên trang bị",
    "Xin hãy đặt đạo cụ chính vào",
  ],
  205: ["Tăng cấp", "", "Xin hãy đặt đạo cụ chính vào"],
  101: [
    "Nuôi dưỡng trang bị",
    "Dưỡng thành trang bị có thể thông qua việc thêm vào dưỡng thành trang bị không dùng đến hoặc Thiết Tinh để nâng cấp.",
    "Xin hãy đặt đạo cụ chính vào",
  ],
};
var eb = "Xin hãy đặt đạo cụ chính vào";
function ib({ frame, send, getState, text, escape: o, icon }) {
  let r = document.createElement("style");
  r.textContent = JXCENH_STYLE;
  document.head.appendChild(r);
  let l = frame("jxcenh", "Tăng cấp"),
    d = l.querySelector(".jxp-body"),
    s = null,
    p = "",
    h = false,
    g = 0,
    u = () => {
      if (s) {
        send("ceClose", {
          ui: s,
        });
      }
      l.hidden = true;
    };
  l.querySelector(".jxp-x").onclick = u;
  let c = (x) => {
      let b = x && icon(x);
      return b ? `<img src="${b}" alt="">` : "";
    },
    m = (x) => o(text(x || "").replace(/<[^>]*>/g, ""));
  function f() {
    let x = getState(),
      b = x?.commonEnhance;
    if (l.hidden || !b) return;
    let v = x.inventory || [],
      y = JSON.stringify([b, v.map((Q) => [Q.idx, Q.n]), x.player?.cash, h, g]);
    if (y === p) return;
    p = y;
    let [k, C, T] = z6[b.type] || ["Tăng cấp", "", eb];
    l.querySelector(".jxp-head b").textContent = k;
    let $ = b.main && v.find((Q) => Q.idx === b.main.idx),
      M = (b.candidates || [])
        .map((Q) => v.find((X) => X.idx === Q))
        .filter(Boolean),
      E = (b.stuffs || [])
        .map(
          (Q) =>
            `<div class="ce-stuff ${(!Q.consume || Q.have >= Q.n) && Q.item ? "ok" : "no"}" title="${m(Q.name)}">${c(Q.g >= 0 ? Q : v.find((lt) => lt.idx === Q.item))}<span><b>${m(Q.name)}</b><small>${Q.consume ? `${Q.have}/${Q.n}` : `cần ${Q.n}`}</small></span></div>`,
        )
        .join(""),
      S = b.result?.ok
        ? `<p class="ce-ok">Thao tác thành công${b.result.exp ? `: +${b.result.exp} kinh nghiệm dưỡng thành` : ""}</p>`
        : "",
      P = [5, 8, 11].includes(b.type),
      q = (Q, X) => {
        let lt = b.main?.gems?.[X];
        return (
          `<div class="ce-stuff ${Q > 1 ? "ok" : ""}">${Q > 1 ? c(lt) : ""}<span><b>Lỗ ${X + 1}</b><small>${Q === 0 ? "Chưa đục lỗ" : Q === 1 ? "Chưa khảm" : m(lt?.name)}</small>${Q > 1 && lt?.line ? `<div class="ce-desc">${m(lt.line)}</div>` : ""}</span>` +
          (b.type === 11 && Q > 1
            ? `<input type="checkbox" data-ce-mask="${X}" ${g & (1 << X) ? "checked" : ""} aria-label="Tháo lỗ ${X + 1}">`
            : "") +
          "</div>"
        );
      },
      N = P
        ? `<div class="ce-tabs">${[
            [5, "Đục lỗ"],
            [8, "Khảm đá quý"],
            [11, "Tháo đá quý"],
          ]
            .map(
              ([Q, X]) =>
                `<button type="button" data-ce-gem="${Q}" class="${Q === b.type ? "on" : ""}">${X}</button>`,
            )
            .join("")}</div>`
        : "",
      D =
        P && $
          ? `<div class="ce-stuffs">${(b.sockets || [0, 0, 0]).map(q).join("")}</div>` +
            (b.type === 5 && b.hole
              ? `<div class="ce-desc">Đục lỗ ${b.hole} cần:</div><div class="ce-stuffs">${(b.stuffs || []).map((Q) => `<div class="ce-stuff ${Q.have >= Q.n ? "ok" : "no"}" title="${m(Q.name)}">${c(Q)}<span><b>${m(Q.name)}</b><small>${Q.have}/${Q.n}</small></span></div>`).join("")}</div>`
              : "") +
            (b.type === 8
              ? `<div class="ce-desc">Đá quý đặt vào (lỗ 1–3):</div><div class="ce-stuffs">${[
                  1, 2, 3,
                ]
                  .map((Q) => {
                    let X = b.gemsIn?.[Q - 1];
                    return `<div class="ce-stuff ${X ? "ok" : ""}">${X ? c(X) : ""}<span><b>Lỗ ${Q}</b><small>${X ? m(X.name) : "—"}</small></span>${X ? `<button type="button" data-ce-out="${Q}" aria-label="Lấy ra">✕</button>` : ""}</div>`;
                  })
                  .join("")}</div>` +
                ((b.bagGems || []).length
                  ? `<div class="ce-bag">${b.bagGems
                      .map((Q) => v.find((X) => X.idx === Q))
                      .filter(Boolean)
                      .map(
                        (Q) =>
                          `<button type="button" data-ce-put="${Q.idx}" title="${m(Q.name)}">${c(Q)}</button>`,
                      )
                      .join("")}</div>`
                  : '<div class="ce-desc">Không có đá quý hợp với trang bị này</div>') +
                '<div class="ce-desc">Khảm đá quý xong trang bị sẽ bị khóa</div>'
              : "") +
            (b.type === 11
              ? `<div class="ce-desc">Tiêu hao Vật phẩm Xu: ${[0, 1, 2].reduce((Q, X) => Q + ((g & (1 << X) && b.removeCost?.[X]) || 0), 0)} (có ${b.xu || 0})</div>`
              : "")
          : "",
      V = b.main?.feed,
      ft =
        b.type === 101 && $
          ? `<div class="ce-desc">Dưỡng thành cấp ${V?.lv ?? 1}/${V?.max ?? "?"}${V?.need ? ` · ${V.exp}/${V.need}` : ""}</div><div class="ce-stuffs">${(
              b.foods || []
            )
              .map((Q) => {
                let X = v.find((lt) => lt.idx === Q.item);
                return `<div class="ce-stuff ok" title="${m(Q.name)}">${c(X || Q)}<span><b>${m(Q.name)}</b><small>+${Q.exp}</small></span><button type="button" data-ce-out="${Q.slot}" aria-label="Lấy ra">✕</button></div>`;
              })
              .join("")}</div>` +
            ((b.food || []).length
              ? `<div class="ce-desc">Thức ăn trong hành trang:</div><div class="ce-bag">${b.food
                  .map((Q) => v.find((X) => X.idx === Q))
                  .filter(Boolean)
                  .map(
                    (Q) =>
                      `<button type="button" data-ce-put="${Q.idx}" title="${m(Q.name)}">${c(Q)}</button>`,
                  )
                  .join("")}</div>`
              : "") +
            `<div class="ce-desc">Tổng kinh nghiệm: ${b.exp || 0}</div>`
          : "";
    d.innerHTML = `${C ? `<p class="ce-desc">${o(C)}</p>` : ""}
      <div class="ce-top"><button type="button" class="ce-slot ${$ ? "has" : ""}" data-ce-clear title="${$ ? "Chạm để lấy ra" : o(T)}">${$ ? c($) : "Đặt vào"}</button>
        <div class="ce-name">${$ ? m($.name) : o(T)}</div></div>
      ${M.length ? `<div class="ce-bag">${M.map((Q) => `<button type="button" data-ce-put="${Q.idx}" class="${Q.idx === b.main?.idx ? "on" : ""}" title="${m(Q.name)}">${c(Q)}</button>`).join("")}</div>` : ""}
      ${b.type === 205 && $ ? `<div class="ce-desc">Cấp hiện tại: ${b.main.lv ?? 0}</div><div class="ce-desc">Tỷ lệ thành công: 100</div>${b.award ? `<div class="ce-desc">Vật phẩm nhận được: ${m(b.award.name)}</div>` : ""}` : ""}
      ${N}${E && !P ? `<div class="ce-stuffs">${E}</div>` : ""}${ft}${D}${b.money ? `<div>${renderMoney(b.money)}</div>` : ""}
      ${$ && b.why ? `<p class="ce-note">${o(b.why)}</p>` : !$ && !M.length ? `<p class="ce-note">${o(b.type === 2 || b.type === 13 ? "Trang bị này không thể giải khóa" : eb)}</p>` : ""}${S}
      <div class="ce-btns"><button type="button" class="go" data-ce-go ${$ && (b.type === 11 ? g && (b.code === 0 || b.code === 7) : !b.code) && !h ? "" : "disabled"}>Bắt đầu</button><button type="button" data-ce-close>Ra khỏi</button></div>`;
  }
  d.addEventListener("click", (x) => {
    let b = x.target.closest(
      "[data-ce-put],[data-ce-out],[data-ce-clear],[data-ce-go],[data-ce-close],[data-ce-gem],[data-ce-mask]",
    );
    if (!b || !s) return;
    let dataset = b.dataset;
    if (dataset.ceMask !== void 0) {
      g = b.checked
        ? g | (1 << Number(dataset.ceMask))
        : g & ~(1 << Number(dataset.ceMask));
      p = "";
      f();
      return;
    }
    if (dataset.ceGem) {
      g = 0;
      send("ceGem", {
        kind: Number(dataset.ceGem),
        item: getState()?.commonEnhance?.main?.idx || 0,
      });
      return;
    }
    if (dataset.ceClose !== void 0) {
      u();
    } else {
      if (dataset.cePut) {
        send("cePut", {
          ui: s,
          item: Number(dataset.cePut),
        });
      } else {
        if (dataset.ceOut) {
          send("cePut", {
            ui: s,
            item: 0,
            slot: Number(dataset.ceOut),
          });
        } else {
          if (dataset.ceClear !== void 0) {
            if (getState()?.commonEnhance?.main) {
              send("cePut", {
                ui: s,
                item: 0,
                slot: 0,
              });
            }
          } else {
            if (dataset.ceGo !== void 0 && !h) {
              h = true;
              p = "";
              f();
              Promise.resolve(
                send("ceDo", {
                  ui: s,
                  mask: g,
                }),
              )
                .catch(() => {})
                .finally(() => {
                  h = false;
                  g = 0;
                  p = "";
                  f();
                });
            }
          }
        }
      }
    }
  });
  function w(x) {
    let b = x?.commonEnhance?.id || null;
    if (b !== s) {
      s = b;
      p = "";
      g = 0;
      l.hidden = !s;
    }
    f();
  }
  return {
    sync: w,
    open: () => !!s && !l.hidden,
    isOpen: () => !!s && !l.hidden,
    put: (x) =>
      s &&
      send("cePut", {
        ui: s,
        item: x,
      }),
  };
}
var JXEVO_STYLE = `
#jxevo{left:50%;top:50%;transform:translate(-50%,-50%);width:min(360px,calc(100vw - 12px));max-height:calc(100dvh - 12px);overflow:auto}
#jxevo .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font)}
#jxevo .jxp-body>*{flex:none}
.ev-desc{margin:0;color:#cfd8e3;font-size:12px}
.ev-top{display:flex;gap:10px;align-items:center}
.ev-slot{flex:none;width:64px;height:64px;padding:4px;border:2px solid #456aa6;border-radius:6px;background:#06102a;color:#5a77ad;font:12px var(--lg-font);touch-action:manipulation}
.ev-slot.has{border-color:#e9c46a}.ev-slot img{width:100%;height:100%;object-fit:contain}
.ev-name{color:#f0cf7a;font-weight:600;overflow-wrap:anywhere}
.ev-row{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:2px}
.ev-row button{position:relative;flex:none;width:38px;height:38px;padding:1px;border:1px solid #33558f;border-radius:4px;background:#071127;touch-action:manipulation}
.ev-row button.on{outline:2px solid #ffd23a}.ev-row img{width:100%;height:100%;object-fit:contain}
.ev-row button i{position:absolute;right:1px;bottom:0;color:#fff;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.ev-lines{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ev-lines>div{padding:5px 7px;border:1px solid #33558f;border-radius:5px;background:#071127;font-size:12px}
.ev-lines b{display:block;color:#a6ffca;font-size:12px}.ev-lines .g{color:#ffe680}.ev-lines .u{color:#9fd3ff}.ev-lines .off{opacity:.55}
.ev-note{margin:0;color:#ffd23a;text-align:center}
.ev-btns{display:flex;gap:10px}.ev-btns button{flex:1;min-height:38px;border:1px solid #33558f;border-radius:5px;background:linear-gradient(180deg,#183a73,#0b1f46);color:#fff;font:600 14px var(--lg-font);touch-action:manipulation}
.ev-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05}.ev-btns button:disabled{opacity:.45}
`;
var G6 = {
  2: "Trùng luyện trang bị",
  3: "Tinh luyện trang bị",
  4: "Tẩy luyện trang bị",
};
var ob = (i) =>
  i < 3 ? `Dòng trưởng thành ${i + 1}` : `Dòng giải khóa ${i - 2}`;
function ab({ frame, send, getState, text, escape: o, icon }) {
  let r = document.createElement("style");
  r.textContent = JXEVO_STYLE;
  document.head.appendChild(r);
  let l = frame("jxevo", "Trùng luyện trang bị"),
    d = l.querySelector(".jxp-body"),
    s = null,
    p = "",
    h = false,
    g = () => {
      if (s) {
        send("evoClose", {
          ui: s,
        });
      }
      l.hidden = true;
    };
  l.querySelector(".jxp-x").onclick = g;
  let u = (b) => {
      let v = b && icon(b);
      return v ? `<img src="${v}" alt="">` : "";
    },
    c = (b) => o(text(b || "").replace(/<[^>]*>/g, "")),
    m = (b, v, y) =>
      `<div><b class="${v < 3 ? "g" : "u"}">${ob(v)}${y ? " · giữ lại" : ""}</b><span class="${b?.on === false ? "off" : ""}">${c(b?.text) || "—"}</span></div>`;
  function f() {
    let b = getState(),
      v = b?.equipEvolution;
    if (l.hidden || !v) return;
    let y = b.inventory || [],
      k = JSON.stringify([v, y.map((D) => [D.idx, D.n]), b.player?.cash, h]);
    if (k === p) return;
    p = k;
    l.querySelector(".jxp-head b").textContent =
      G6[v.type] || "Trùng luyện trang bị";
    let C = v.main && y.find((D) => D.idx === v.main.idx),
      T = (v.candidates || [])
        .map((D) => y.find((V) => V.idx === D))
        .filter(Boolean),
      $ = v.main?.feed,
      M = $
        ? [...$.lines.filter((D) => D.grow), ...$.lines.filter((D) => !D.grow)]
        : [],
      E = M.filter((D) => D.grow),
      S = M.filter((D) => !D.grow),
      P = [0, 1, 2].map((D) => E[D]).concat([0, 1, 2].map((D) => S[D])),
      preview = v.preview,
      N = (v.needs || [])
        .map(
          (D) =>
            `<div class="ev-desc">${c(D.name)} ×${D.n} (có ${D.have})${v.type === 4 && D.lock ? ` · giữ ${ob(D.lock - 1).toLowerCase()}` : ""}</div>` +
            (D.choices?.length > 1
              ? `<div class="ev-row">${D.choices
                  .map((V) => y.find((ft) => ft.idx === V))
                  .filter(Boolean)
                  .map(
                    (V) =>
                      `<button type="button" data-ev-need="${D.slot}" data-ev-item="${V.idx}" class="${V.idx === D.item ? "on" : ""}" title="${c(V.name)}">${u(V)}<i>${v.type === 4 ? `#${V.p - D.p + 1}` : ""}</i></button>`,
                  )
                  .join("")}</div>`
              : ""),
        )
        .join("");
    d.innerHTML = `${v.desc ? `<p class="ev-desc">${c(v.desc)}</p>` : ""}
      <div class="ev-top"><button type="button" class="ev-slot ${C ? "has" : ""}" data-ev-clear>${C ? u(C) : "Đặt vào"}</button>
        <div><div class="ev-name">${C ? c(C.name) : "Xin hãy đặt trang bị dưỡng thành vào"}</div>${$ ? `<div class="ev-desc">Dưỡng thành cấp ${$.lv}/${$.max}</div>` : ""}</div></div>
      ${T.length && !preview ? `<div class="ev-row">${T.map((D) => `<button type="button" data-ev-put="${D.idx}" class="${D.idx === v.main?.idx ? "on" : ""}" title="${c(D.name)}">${u(D)}</button>`).join("")}</div>` : ""}
      ${C ? `<div class="ev-lines">${P.map((D, V) => m(D, V)).join("")}</div>` : ""}
      ${preview ? `<p class="ev-note">Thuộc tính mới:</p><div class="ev-lines">${preview.lines.map((D, V) => m(D, V, v.type === 4 && preview.lock === V + 1)).join("")}</div>` : C ? N : ""}
      ${C && !preview && v.money ? `<div>${renderMoney(v.money)}</div>` : ""}
      ${C && !preview && v.why ? `<p class="ev-note">${o(v.why)}</p>` : ""}${v.result?.applied ? '<p class="ev-note">Thao tác thành công</p>' : ""}
      <div class="ev-btns">${preview ? `<button type="button" class="go" data-ev-apply ${h ? "disabled" : ""}>Xác nhận</button><button type="button" data-ev-cancel>Giữ thuộc tính cũ</button>` : `<button type="button" class="go" data-ev-preview ${C && !v.code && !h ? "" : "disabled"}>Xem trước</button><button type="button" data-ev-close>Ra khỏi</button>`}</div>`;
  }
  let w = (b, v = {}) => {
    h = true;
    p = "";
    f();
    Promise.resolve(
      send(b, {
        ui: s,
        ...v,
      }),
    )
      .catch(() => {})
      .finally(() => {
        h = false;
        p = "";
        f();
      });
  };
  d.addEventListener("click", (b) => {
    let v = b.target.closest(
      "[data-ev-put],[data-ev-need],[data-ev-clear],[data-ev-preview],[data-ev-apply],[data-ev-cancel],[data-ev-close]",
    );
    if (!v || !s || h) return;
    let dataset = v.dataset;
    if (dataset.evClose !== void 0) {
      g();
    } else {
      if (dataset.evPut) {
        send("evoPut", {
          ui: s,
          item: Number(dataset.evPut),
        });
      } else {
        if (dataset.evNeed) {
          send("evoPut", {
            ui: s,
            item: Number(dataset.evItem),
            slot: Number(dataset.evNeed),
          });
        } else {
          if (dataset.evClear !== void 0) {
            if (
              getState()?.equipEvolution?.main &&
              !getState().equipEvolution.preview
            ) {
              send("evoPut", {
                ui: s,
                item: 0,
                slot: 0,
              });
            }
          } else {
            if (dataset.evPreview !== void 0) {
              w("evoPreview");
            } else {
              if (dataset.evApply !== void 0) {
                w("evoApply");
              } else {
                if (dataset.evCancel !== void 0) {
                  w("evoCancel");
                }
              }
            }
          }
        }
      }
    }
  });
  function x(b) {
    let v = b?.equipEvolution?.id || null;
    if (v !== s) {
      s = v;
      p = "";
      l.hidden = !s;
    }
    f();
  }
  return {
    sync: x,
    open: () => !!s && !l.hidden,
    isOpen: () => !!s && !l.hidden,
    put: (b) =>
      s &&
      send("evoPut", {
        ui: s,
        item: b,
      }),
  };
}
var JXBAGUA_STYLE = `
#jxbagua{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 12px))}
#jxbagua .jxp-body{display:flex;flex-direction:column;gap:8px;padding:8px 10px 12px;color:#e9eef7;font:13px/1.45 var(--lg-font);max-height:min(78vh,620px);overflow:auto}
.bg-sec{border:1px solid rgba(255,255,255,.16);border-radius:8px;padding:6px 8px;background:rgba(0,0,0,.22)}
.bg-sec h4{margin:0 0 4px;color:#ffe7a6;font:600 13px var(--lg-font)}
.bg-row{display:flex;gap:8px;align-items:center;width:100%;text-align:left;min-height:40px;padding:3px 6px;margin:3px 0;border:1px solid rgba(255,255,255,.18);border-radius:8px;background:rgba(0,0,0,.25);color:inherit;font:inherit;touch-action:manipulation}
.bg-row img{width:30px;height:30px;object-fit:contain}.bg-row small{display:block;opacity:.8}.bg-row:disabled{opacity:.45}
.bg-hint{opacity:.8;font-size:12px}.bg-ok{color:#9be89b}.bg-bad{color:#ffb4a0}
.bg-do{min-height:36px;padding:0 18px;border:1px solid #f3dc9a;border-radius:8px;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;font:600 14px var(--lg-font);touch-action:manipulation}
.bg-do:disabled{opacity:.45}.bg-suits{display:grid;grid-template-columns:1fr;gap:3px;font-size:12px}
.bg-suits div b{color:#ffe7a6}
`;
var rb = (i) =>
  i === 103 ? 0 : i === 100 ? 1 : i === 101 ? 3 : i >= 0 && i <= 14 ? 2 : -1;
function sb({ frame, send, getState, text, escape: o, icon, toast }) {
  let l = document.createElement("style");
  l.textContent = JXBAGUA_STYLE;
  document.head.appendChild(l);
  let d = frame("jxbagua", "Bộ Bát Quái"),
    s = d.querySelector(".jxp-body"),
    p = false,
    h = "",
    g = false,
    u = (b) => o(text(b || "").replace(/<[^>]*>/g, "")),
    c = (b, v = {}) =>
      Promise.resolve(send(b, v)).catch(() => toast?.("Không thực hiện được"));
  d.querySelector(".jxp-x").onclick = () => c("bgClose");
  s.addEventListener("click", (b) => {
    let v = b.target.closest("[data-act]");
    if (!(!v || v.disabled)) {
      if (v.dataset.act === "suits") {
        g = !g;
        h = "";
        w(getState());
        return;
      }
      c(
        v.dataset.act,
        v.dataset.item
          ? {
              item: Number(v.dataset.item),
            }
          : {},
      );
    }
  });
  let m = (b, v, y) => {
      let k = icon(b);
      return `<button type="button" class="bg-row" data-act="${v}" data-item="${b.idx}">${k ? `<img src="${k}" alt="">` : ""}<span>${u(b.name)}${b.n > 1 ? ` ×${b.n}` : ""}<small>${y}</small></span></button>`;
    },
    f = (b) =>
      b.pack
        ? "Bộ bát quái"
        : `${js[rb(b.d)] || ""} · ${b.gua ? `quẻ ${Ns[b.gua] || b.gua}` : "chưa thành quẻ"} · ${b.jh ? "đã kích hoạt" : "chưa kích hoạt"} · linh khí ${b.lq}`;
  function w(b) {
    let v = b?.bagua;
    if (!v) return;
    let y = b.inventory || [],
      k = JSON.stringify([v, g, y.map((q) => [q.idx, q.n])]);
    if (k === h) return;
    h = k;
    let C = v.mode === "scatter";
    d.querySelector(".jxp-t, .jxp-title, h2")?.replaceChildren(
      document.createTextNode(C ? "Tách bộ Bát Quái" : "Ghép bộ Bát Quái"),
    );
    let T = new Set([...v.slots, ...v.mats].map((q) => q.idx)),
      $ = y.filter(
        (q) =>
          !T.has(q.idx) &&
          (C ? q.bgs : q.g === 0 && rb(q.d) >= 0 && q.linhkhi?.max > 0),
      ),
      M = y.filter((q) => (v.matOk || []).includes(q.idx)),
      E = "";
    if (C) {
      let q =
        (v.lost || [])
          .map((N, D) => (N ? `mất ${D + 1} món: ${N}%` : ""))
          .filter(Boolean)
          .join(" · ") || "không mất món nào";
      E = v.slots.length
        ? `<div>Trả lại: ${(v.pieces || []).map(u).join(", ")}</div><div class="${(v.lost || []).some(Boolean) ? "bg-bad" : "bg-ok"}">Rủi ro: ${q}</div><div>Phí: ${renderMoney(v.fee || 0)}</div>`
        : '<div class="bg-hint">Đặt một bộ bát quái vào để tách.</div>';
    } else {
      let q = v.suit && v.suits.find((D) => D.id === v.suit),
        N = (v.levels || [])
          .map((D, V) => (D ? `cấp ${V + 1}` : ""))
          .filter(Boolean);
      E = q
        ? `<div class="bg-ok">Thành bộ: <b>${u(q.name)}</b> → ${u(q.pack)}</div><div>Phí: ${renderMoney(v.fee || 0)}</div>`
        : `<div class="bg-bad">${o(v.why || "")}</div>`;
      E += `<div class="bg-hint">Thuộc tính bộ được tung trong ${N.length ? `${N[0]} – ${N[N.length - 1]}` : "—"}, không vượt cấp trung bình các dòng linh khí.</div>`;
    }
    let S = C ? v.slots.length > 0 : !!v.suit,
      P = g
        ? `<div class="bg-suits">${v.suits.map((q) => `<div><b>${u(q.name)}</b> (linh khí ${q.lq[0]}–${q.lq[1]}): ${q.pieces.map((N) => `${js[N.pos] || "?"} ${Ns[N.gua] || N.gua}`).join(" · ")}</div>`).join("")}</div>`
        : "";
    s.innerHTML = `<div class="bg-sec"><h4>${C ? "Bộ cần tách" : "Trang bị đã đặt"}</h4>${v.slots.map((q) => m(q, "bgTake", f(q) + " · bấm để lấy ra")).join("") || '<div class="bg-hint">Chưa đặt gì.</div>'}${E}</div><div class="bg-sec"><h4>Nguyên liệu tăng giá trị: ${v.value}</h4>${v.mats.map((q) => m(q, "bgTake", `giá trị ${q.value} / 100 cái · bấm để lấy ra`)).join("")}<div class="bg-hint">${C ? "Giá trị 10000 trở lên thì không mất món nào." : "Giá trị cao giúp thuộc tính bộ lên cấp cao hơn."} Nguyên liệu sẽ bị dùng hết.</div></div><div style="text-align:center"><button type="button" class="bg-do" data-act="bgDo" ${S ? "" : "disabled"}>${C ? "Tách bộ" : "Ghép bộ"}</button></div><div class="bg-sec"><h4>Hành trang</h4>${$.map(
      (q) =>
        m(
          q,
          "bgPut",
          C
            ? "Bộ bát quái"
            : f(
                q.linhkhi
                  ? {
                      ...q,
                      gua: q.linhkhi.gua,
                      jh: q.linhkhi.jh,
                      lq: q.linhkhi.cur,
                    }
                  : q,
              ),
        ),
    ).join(
      "",
    )}${M.map((q) => m(q, "bgPut", "Nguyên liệu")).join("")}${$.length || M.length ? "" : '<div class="bg-hint">Không có vật phẩm phù hợp.</div>'}</div><div class="bg-sec"><button type="button" class="bg-row" data-act="suits">${g ? "Ẩn" : "Xem"} danh sách bộ bát quái</button>${P}</div>`;
  }
  function x(b) {
    let v = !!b?.bagua;
    if (v !== p) {
      p = v;
      d.hidden = !v;
      h = "";
    }
    if (v) {
      w(b);
    }
  }
  return {
    sync: x,
    isOpen: () => p && !d.hidden,
  };
}
var JXAWARD_STYLE = `
#jxaward{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 12px));max-height:min(470px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxaward .jxp-body{display:flex;flex-direction:column;gap:8px;padding:6px 10px 10px;overflow:auto;min-height:0;scrollbar-width:thin}
.aw-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.aw-split{height:2px;background:linear-gradient(90deg,transparent,#e9c46a,transparent);margin:2px 0}
.aw-card{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:90px;padding:6px 4px;
  border:1px solid rgba(233,196,106,.45);border-radius:8px;background:radial-gradient(circle at 50% 35%,rgba(233,196,106,.18),rgba(0,0,0,.35))}
.aw-card.paid{border-color:rgba(127,208,166,.5);background:radial-gradient(circle at 50% 35%,rgba(127,208,166,.16),rgba(0,0,0,.35))}
.aw-card.open{border-style:solid;border-color:#ffe08a;box-shadow:0 0 10px rgba(255,224,138,.35)}
.aw-ico{position:relative;width:40px;height:40px;border:1px solid rgba(255,255,255,.35);border-radius:4px;background:rgba(200,200,200,.12)}
.aw-ico img{width:100%;height:100%;object-fit:contain}.aw-ico b{position:absolute;right:1px;bottom:0;color:#fff;font:600 11px system-ui;text-shadow:0 1px 2px #000}
.aw-card button{min-width:72px;min-height:24px;padding:2px 8px;border:1px solid #f3dc9a;border-radius:4px;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;font:600 12px var(--lg-font);touch-action:manipulation}
.aw-card button:disabled{opacity:.45}
.aw-name{max-width:100%;color:#ffe08a;font:12px var(--lg-font);text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.aw-who{color:#b9c7e0;font:11px system-ui}
@media (max-width:480px){.aw-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
var U6 = {
  NO_AWARD_WINDOW: "Bảng phần thưởng đã đóng",
  CARD_OPENED: "Thẻ này đã mở",
  INVALID_FIELDS: "Thẻ không hợp lệ",
};
function lb({ frame, send, getState, text, escape: o, icon, toast }) {
  let l = document.createElement("style");
  l.id = "award-style";
  l.textContent = JXAWARD_STYLE;
  document.head.appendChild(l);
  let d = frame("jxaward", "Chọn phần thưởng"),
    s = d.querySelector(".jxp-body"),
    p = "",
    h = false,
    g = (f) => o(text(f || "").replace(/<[^>]*>/g, "")),
    u = (f) => {
      let w = String(f?.message || f || ""),
        x = w.replace(/^.*?([A-Z_]{4,}).*$/, "$1");
      return U6[x] || w;
    };
  d.querySelector(".jxp-x").onclick = () => {
    d.hidden = true;
    send("missionAwardClose", {}).catch(() => {});
  };
  let c = (f, w, x, b) => {
    let v = icon(f, w, x);
    return `<span class="aw-ico">${v ? `<img src="${o(v)}" alt="">` : ""}${b > 1 ? `<b>${b}</b>` : ""}</span>`;
  };
  function m() {
    let f = getState()?.missionAward;
    if (!f) {
      d.hidden = true;
      p = "";
      return;
    }
    d.hidden = false;
    let w = JSON.stringify([f, h]);
    if (w === p) return;
    p = w;
    let x = new Map((f.cards || []).map((y) => [y[0], y])),
      b = (y) => {
        let k = x.get(y),
          C = y >= 8,
          T = C ? f.require?.[y - 8] : null;
        return k
          ? `<div class="aw-card open ${C ? "paid" : ""}">${c(k[1], k[2], k[3], k[4])}<span class="aw-name">${g(k[6])}</span><span class="aw-who">${g(k[5])}</span></div>`
          : C && !T
            ? '<div class="aw-card paid"></div>'
            : `<div class="aw-card ${C ? "paid" : ""}">${T ? c(T[0], T[1], T[2], T[3]) : ""}<button type="button" data-card="${y}" ${h ? "disabled" : ""}>${C ? "Mở" : "Mở miễn phí"}</button></div>`;
      },
      v = (y) =>
        Array.from(
          {
            length: 8,
          },
          (k, C) => b(y + C),
        ).join("");
    s.innerHTML = `<div class="aw-grid">${v(0)}</div><div class="aw-split"></div><div class="aw-grid">${v(8)}</div>`;
  }
  s.addEventListener("click", (f) => {
    let w = f.target.closest("[data-card]");
    if (!(!w || h)) {
      h = true;
      p = "";
      m();
      Promise.resolve(
        send("missionAward", {
          card: Number(w.dataset.card),
        }),
      )
        .catch((x) => toast?.(u(x)))
        .finally(() => {
          h = false;
          p = "";
          m();
        });
    }
  });
  return {
    sync: () => m(),
    isOpen: () => !d.hidden,
    el: d,
  };
}
var _h = [
  [1, "Tập hợp Thập Đại Cao thủ", "Cấp", 1],
  [2, "Võ lâm thập đại phú hộ", "", 0],
  [3, "Võ lâm thập đại danh vọng", "", 0],
  [4, "Hạng Hóa Cảnh", "Cấp", 1],
  [5, "Thiếu Lâm thập đại cao thủ", "Cấp", 1],
  [6, "Thiếu Lâm thập đại phú hộ", "", 0],
  [7, "Võ Đang thập đại cao thủ", "Cấp", 1],
  [8, "Võ Đang thập đại phú hộ", "", 0],
  [9, "Nga My thập đại cao thủ", "Cấp", 1],
  [10, "Nga My thập đại phú hộ", "", 0],
  [11, "Cái Bang thập đại cao thủ", "Cấp", 1],
  [12, "Cái Bang thập đại phú hộ", "", 0],
  [13, "Đường Môn thập đại cao thủ", "Cấp", 1],
  [14, "Đường Môn thập đại phú hộ", "", 0],
  [15, "Dương Môn thập đại cao thủ", "Cấp", 1],
  [16, "Dương Môn thập đại phú hộ", "", 0],
  [17, "Ngũ Độc thập đại cao thủ", "Cấp", 1],
  [18, "Ngũ Độc thập đại phú hộ", "", 0],
  [19, "Tàng Kiếm Anh Hùng bảng", "Thời gian vượt ải", 1],
  [20, "Bảng điểm tích lũy Tàng Kiếm", "Điểm tích lũy", 1],
];
var Q6 = {
  1: "Xếp hạng và đẳng cấp, kinh nghiệm, chiến công, danh vọng, thời gian thiết lập nhân vật",
  2: "xếp hạng và ngân lượng",
  3: "xếp hạng và danh vọng",
};
var db = (i) =>
  Q6[i] ||
  (i >= 5 && i <= 18
    ? i % 2
      ? "xếp hạng và đẳng cấp, kinh nghiệm, điểm cống hiến sư môn"
      : "xếp hạng và ngân lượng"
    : "");
var Y6 = [
  "",
  "Thiếu Lâm",
  "Võ Đang",
  "Nga My",
  "Cái Bang",
  "Đường Môn",
  "Dương Môn",
  "Ngũ Độc",
  "Côn Lôn",
  "Minh Giáo",
  "Thúy Yên",
];
var JXLADDER_STYLE = `
#jxladder{left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100vw - 12px));max-height:min(480px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxladder .jxp-body{display:grid;grid-template-columns:minmax(150px,220px) minmax(0,1fr);gap:8px;padding:6px 8px 8px;min-height:0;overflow:hidden}
.ld-idx{overflow:auto;min-height:0;margin:0;padding:0;list-style:none;border:1px solid rgba(255,255,255,.18);border-radius:6px;scrollbar-width:thin}
.ld-idx button{display:block;width:100%;padding:6px 8px;border:0;border-bottom:1px solid rgba(255,255,255,.08);background:none;color:#e9eef7;font:13px var(--lg-font);text-align:left;cursor:pointer}
.ld-idx button.on{background:rgba(233,196,106,.22);color:#f5e664}
.ld-main{display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0;overflow:auto}
.ld-main h4{margin:0;color:#ffe7a6;font:600 15px var(--lg-font)}
.ld-tip{margin:0;color:#ffff2f;font:12px var(--lg-font)}
.ld-tab{width:100%;border-collapse:collapse;font:13px var(--lg-font);color:#82ca9c}
.ld-tab th,.ld-tab td{padding:4px 6px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left}
.ld-tab th{color:#b9c7e0;font:600 11px system-ui;text-transform:uppercase}
.ld-tab td.n{text-align:right;font-variant-numeric:tabular-nums}
.ld-tab tr.me td{color:#f5e664}
.ld-empty{margin:24px 0;color:#b9c7e0;text-align:center;font:13px/1.5 var(--lg-font)}
.ld-foot{margin-top:auto;color:#95979b;font:11px system-ui}
@media (max-width:520px){#jxladder .jxp-body{grid-template-columns:1fr;overflow:auto}.ld-idx{max-height:150px}}
`;
function cb({ frame, getState, text, escape: e, toast }) {
  let a = document.createElement("style");
  a.id = "ladder-style";
  a.textContent = JXLADDER_STYLE;
  document.head.appendChild(a);
  let r = frame("jxladder", "Xếp hạng"),
    l = r.querySelector(".jxp-body"),
    d = null,
    s = 1,
    p = null;
  r.querySelector(".jxp-x").onclick = () => {
    r.hidden = true;
  };
  let h = () => text(getState()?.player?.name || "").trim(),
    g = (f) => Math.trunc(f).toLocaleString("vi-VN");
  function u(f = false) {
    if (!(p || (!f && d && Date.now() - (d.fetched || 0) < 6e4))) {
      p = fetch("/api/ladder", {
        cache: "no-store",
      })
        .then((w) => w.json())
        .then((w) => {
          d = {
            ...w,
            fetched: Date.now(),
          };
          m();
          c?.();
        })
        .catch(() => toast?.("Không tải được bảng xếp hạng"))
        .finally(() => {
          p = null;
        });
    }
    return p;
  }
  let c = null;
  function m() {
    if (r.hidden) return;
    let [, f, w, x] = _h.find((C) => C[0] === s) || _h[0],
      b = d?.lists?.[s] || [],
      v = h(),
      y = d
        ? b.length
          ? `<table class="ld-tab"><thead><tr><th>Hạng</th><th>Tên</th><th>Môn phái</th>${x ? `<th class="n">${e(w)}</th>` : ""}</tr></thead><tbody>` +
            b
              .map(
                (C, T) =>
                  `<tr class="${C[0] === v ? "me" : ""}"><td>${T + 1}</td><td>${e(C[0])}</td><td>${Y6[C[2]] || "—"}</td>${x ? `<td class="n">${w === "Cấp" ? C[1] : g(C[1])}</td>` : ""}</tr>`,
              )
              .join("") +
            "</tbody></table>"
          : '<p class="ld-empty">Bảng này chưa có ai.</p>'
        : '<p class="ld-empty">Đang tải…</p>',
      k = d?.at
        ? new Date(d.at).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "";
    l.innerHTML = `<div class="ld-idx" role="listbox">${_h.map(([C, T]) => `<button type="button" role="option" data-ld="${C}" class="${C === s ? "on" : ""}" aria-selected="${C === s}">${e(T)}</button>`).join("")}</div><div class="ld-main"><h4>${e(f)}</h4>${db(s) ? `<p class="ld-tip">${e(db(s))}</p>` : ""}${y}${k ? `<p class="ld-foot">Cập nhật lúc ${k} · 10 phút một lần</p>` : ""}</div>`;
  }
  l.addEventListener("click", (f) => {
    let w = f.target.closest("[data-ld]");
    if (w) {
      s = Number(w.dataset.ld);
      m();
    }
  });
  return {
    open(f = true) {
      if (f && !r.hidden) {
        r.hidden = true;
        return;
      }
      r.hidden = false;
      m();
      u(true);
    },
    isOpen: () => !r.hidden,
    place: () => d?.places?.[h()] || 0,
    refresh: () => u(),
    onPlace: (f) => {
      c = f;
    },
    el: r,
  };
}
var JXBT_STYLE = `
#jxbt{left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,calc(100vw - 12px));max-height:min(560px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxbt .jxp-body{display:flex;flex-direction:column;gap:8px;padding:6px 10px 10px;min-height:0;overflow:auto;color:#e9eef7;font:13px/1.4 var(--lg-font)}
#jxbt .jxp-body>*{flex:none}
.bt-tabs{display:flex;gap:4px}
.bt-tabs button{flex:1;min-height:32px;border:1px solid #33558f;border-radius:5px 5px 0 0;background:#0b1f46;color:#cfd8e3;font:600 13px var(--lg-font);touch-action:manipulation}
.bt-tabs button.on{background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05}
.bt-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:2px 8px;align-items:baseline}
.bt-grid .h{color:#b9c7e0;font:600 11px system-ui;text-transform:uppercase}
.bt-grid .v{color:#fff;text-align:right;font-variant-numeric:tabular-nums}.bt-grid .w{color:#80ff00;text-align:right;font-variant-numeric:tabular-nums}
.bt-sec{padding:6px 8px;border:1px solid rgba(255,255,255,.14);border-radius:6px;background:rgba(4,12,30,.45)}
.bt-sec b{display:block;margin-bottom:2px;color:#ffe7a6}
.bt-kv{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px}.bt-kv span{white-space:nowrap}
.bt-kv span:nth-child(even){text-align:right;color:#fff;font-variant-numeric:tabular-nums}
.bt-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bt-sel{min-height:32px;width:100%;border:1px solid #33558f;border-radius:5px;background:#071127;color:#fff;font:13px var(--lg-font)}
.bt-tab{width:100%;border-collapse:collapse;color:#82ca9c}
.bt-tab th,.bt-tab td{padding:4px 5px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;white-space:nowrap}
.bt-tab th{color:#b9c7e0;font:600 11px system-ui}
.bt-tab td.n{text-align:right;font-variant-numeric:tabular-nums}.bt-tab tr.me td{color:#f5e664}
.bt-empty{margin:20px 0;color:#b9c7e0;text-align:center}
@media (max-width:520px){.bt-two{grid-template-columns:1fr}}
@media (max-height:500px) and (min-width:600px){#jxbt{width:min(640px,calc(100vw - 12px))}#jxbt .bt-page{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}#jxbt .bt-page .bt-two{grid-column:1/-1}}
`;
var Dh = [
  "",
  "Binh sĩ",
  "Hiệu úy",
  "Đô thống",
  "Tiên phong",
  "Đại Tướng",
  "Nguyên Soái",
];
var tk = [
  "",
  "Thiếu Lâm",
  "Võ Đang",
  "Nga My",
  "Cái Bang",
  "Đường Môn",
  "Dương Môn",
  "Ngũ Độc",
  "Côn Lôn",
  "Minh Giáo",
  "Thúy Yên",
];
var pb = [
  ["Nhạn Môn bảng: Tống", "Điểm tích lũy"],
  ["Nhạn Môn bảng: Liêu", "Điểm tích lũy"],
  ["Xếp hạng tích lũy phe Tống", "Điểm tích lũy"],
  ["Xếp hạng tích lũy phe Liêu", "Điểm tích lũy"],
  ["Xếp hạng công trạng phe Tống", "Công trạng"],
  ["Xếp hạng công trạng phe Liêu", "Công trạng"],
  ["Anh hùng bảng đối kháng", "lần"],
  ["Ngôi sao chiến trường", "lần"],
];
function hb({ frame, send, getState, text, escape: o, toast }) {
  let r = document.createElement("style");
  r.id = "battle-info-style";
  r.textContent = JXBT_STYLE;
  document.head.appendChild(r);
  let l = frame("jxbt", "Chiến trường"),
    d = l.querySelector(".jxp-body"),
    s = "self",
    p = null,
    h = null,
    g = 0;
  l.querySelector(".jxp-x").onclick = () => {
    l.hidden = true;
  };
  let u = (y) => Number(p?.[y] || 0),
    c = (y) => Math.trunc(y).toLocaleString("vi-VN"),
    m = (y) => Dh[Math.abs(y)] || "Chưa";
  function f() {
    let y = u(65),
      k = u(66),
      C = u(67),
      T = y >= 15 ? 6 : k + y >= 10 ? 5 : C + k + y >= 10 ? 4 : 0;
    return T > Math.abs(u(4)) ? T : 0;
  }
  function w() {
    if (!p) return '<p class="bt-empty">Đang tải…</p>';
    let y = (C, T, $) =>
        `<span>${C}</span><span class="v">${c(u(T))}</span><span class="w">${c(u($))}</span>`,
      k = u(1) > 0 ? "Tống" : u(1) < 0 ? "Liêu" : "Chưa";
    return `<div class="bt-page"><div class="bt-sec"><div class="bt-grid"><span></span><span class="h v">Tham chiến</span><span class="h w">Thắng</span>
        ${y("Thôn trang chiến:", 17, 13)}${y("Tài nguyên chiến:", 18, 14)}${y("Pháo đài chiến:", 19, 15)}${y("Nhạn Môn quan:", 20, 16)}</div></div>
      <div class="bt-sec"><b>Tổng điểm tích lũy: ${c(u(7))}</b><div class="bt-kv"><span>Thôn trang:</span><span>${c(u(21))}</span><span>Tài nguyên:</span><span>${c(u(22))}</span>
        <span>Pháo đài:</span><span>${c(u(23))}</span><span>Nhạn Môn Quan:</span><span>${c(u(24))}</span></div></div>
      <div class="bt-two"><div class="bt-sec bt-kv"><span>Thắng:</span><span>${c(u(38))}</span><span>Quân hàm:</span><span>${m(u(4))}</span>
        <span>Hàm vĩnh viễn:</span><span>${f() ? Dh[f()] : "Chưa"}</span><span>Ngự phẩm:</span><span>${c(u(8))}</span>
        <span>Ngôi sao chiến trường:</span><span>${c(u(9))}</span></div>
        <div class="bt-sec"><b>Cao nhất</b><div class="bt-kv"><span>Tống:</span><span>${m(u(45))}</span><span>Liêu:</span><span>${m(u(46))}</span>
        <span>Trận doanh:</span><span>${k}</span><span>Công:</span><span>${c(Math.abs(u(1)))}</span></div></div></div></div>`;
  }
  function x() {
    let y = h?.[g + 1] || [],
      k = text(getState()?.player?.name || "").trim(),
      C = h
        ? y.length
          ? `<table class="bt-tab"><thead><tr><th>Hạng</th><th>Tên</th><th>Phái</th><th class="n">Cấp</th><th>Quân hàm</th><th class="n">${pb[g][1]}</th></tr></thead><tbody>` +
            y
              .map(
                (T, $) =>
                  `<tr class="${T[0] === k ? "me" : ""}"><td>${$ + 1}</td><td>${o(T[0])}</td><td>${tk[T[2]] || "—"}</td><td class="n">${T[3]}</td><td>${Dh[T[4]] || "—"}</td><td class="n">${c(T[1])}</td></tr>`,
              )
              .join("") +
            "</tbody></table>"
          : '<p class="bt-empty">Bảng này chưa có ai.</p>'
        : '<p class="bt-empty">Đang tải…</p>';
    return `<select class="bt-sel" data-bt-list aria-label="Bảng xếp hạng">${pb.map(([T], $) => `<option value="${$}" ${$ === g ? "selected" : ""}>${T}</option>`).join("")}</select>${C}`;
  }
  function b() {
    if (!l.hidden) {
      d.innerHTML = `<div class="bt-tabs" role="tablist"><button type="button" role="tab" data-bt-tab="self" class="${s === "self" ? "on" : ""}" title="Tin tức chiến đấu">Bản thân</button><button type="button" role="tab" data-bt-tab="rank" class="${s === "rank" ? "on" : ""}" title="Xếp hạng">Hạng</button></div>${s === "self" ? w() : x()}`;
    }
  }
  function v() {
    Promise.resolve(send("battleInfo", {})).then(
      (y) => {
        p = y?.tasks || {};
        b();
      },
      () => toast?.("Không tải được tin tức chiến trường"),
    );
    fetch("/api/ladder", {
      cache: "no-store",
    })
      .then((y) => y.json())
      .then((y) => {
        h = y.battle || {};
        b();
      })
      .catch(() => {});
  }
  d.addEventListener("click", (y) => {
    let k = y.target.closest("[data-bt-tab]");
    if (k) {
      s = k.dataset.btTab;
      b();
    }
  });
  d.addEventListener("change", (y) => {
    if (y.target.matches("[data-bt-list]")) {
      g = Number(y.target.value);
      b();
    }
  });
  return {
    open(y = true) {
      if (y && !l.hidden) {
        l.hidden = true;
        return;
      }
      l.hidden = false;
      b();
      v();
    },
    isOpen: () => !l.hidden,
    el: l,
  };
}
var Wh = null;
var Ih = false;
var ornamentPreview = [];
var mb = new Map();
function setOrnamentPreview(i) {
  ornamentPreview = i;
}
function updateOrnamentEffects(i, n) {
  if (!i?.playStateSfx) return;
  let t = [];
  if (!i.othersHidden?.("orn"))
    for (let l of i.here || []) {
      let d = i.npcs.get(l.idx);
      if (l.player?.orn?.length && d && d.sx !== void 0 && d.ready !== false) {
        t.push([
          l.idx,
          l.player.orn,
          {
            npc: l.idx,
          },
          d.sx,
          d.sy,
          (d.h || 70) * 0.5,
        ]);
      }
    }
  if (ornamentPreview.length && document.getElementById("jxcol")?.hidden) {
    ornamentPreview = [];
  }
  let e = new Set(ornamentPreview.map((l) => l.split(",")[0])),
    o = i.P,
    a = [
      ...(n?.player?.orn || []).filter((l) => !e.has(l.split(",")[0])),
      ...ornamentPreview,
    ];
  if (a.length && o?.map === i.mapId) {
    t.push([
      "self",
      a,
      {
        player: true,
      },
      i.pos.x,
      i.pos.y / 2,
      (i.ph || 88) * 0.5,
    ]);
  }
  let r = new Set();
  if (t.length && !i.sfxData) {
    if (!i.sfxLoading) {
      i.sfxLoading = true;
      Promise.resolve(i.loadSfx?.()).finally(() => {
        i.sfxLoading = false;
      });
    }
    return;
  }
  if (t.length && !Wh) {
    if (!Ih) {
      Ih = true;
      fetch("/assets/ornaments.json")
        .then((l) => l.json())
        .then((l) => {
          i.addOrnamentFx(l);
          Wh = l;
        })
        .catch(() => {
          Ih = false;
        });
    }
    return;
  }
  for (let [l, d, s, p, h, g] of t)
    for (let u of d)
      (Wh.items[u] || []).forEach(([c, m, f], w) => {
        if (!m) return;
        let x = `orn:${l}:${u}:${w}`;
        r.add(x);
        if (!(
          mb.get(x) > performance.now() &&
          !i.sfxList?.some((b) => b.opt?.stateKey === x)
        )) {
          mb.set(x, performance.now() + 3e3);
          i.playStateSfx(
            c,
            p,
            h,
            g,
            {
              actor: true,
              bone: [m],
              owner: s,
              orn: f,
              scale: i.player?.group?.scale?.x || 1,
              stateKey: x,
            },
            (i.sfxData.sfx[c]?.dur || 0) + 600,
          );
        }
      });
  for (let l of i.sfxList || [])
    l.opt?.stateKey?.startsWith("orn:") &&
      !r.has(l.opt.stateKey) &&
      (l.dur = 0);
}
var xk = `
#jxcol{left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,calc(100vw - 12px));height:min(600px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)));background:#1F2124;color:#F2F3F5}
/* liquid-glass.css paints every .jxp as see-through glass at (1,6,1); the board's window is the flat #1F2124 */
html.lg.lg.lg.lg.lg.lg.lg body #jxcol{background:#1F2124!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
#jxcol .jxp-head{height:44px;padding:0 96px}
#jxcol .col-charm{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;box-sizing:border-box;border-radius:13px;
  background:#2A2C30;border:1px solid rgba(255,255,255,.10);color:#E8EAED;font:600 12px/24px var(--lg-font);white-space:nowrap}
#jxcol .col-charm b{color:#F2D9A6}
#jxcol .jxp-head button.col-help{position:absolute;right:48px;top:7px;width:30px!important;height:30px!important;min-width:0!important;min-height:0!important;padding:0!important;border:0!important;border-radius:8px!important;
  background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important;font:600 14px/30px var(--lg-font)!important}
#jxcol .jxp-head button.col-help.sel{color:#F2D9A6!important;box-shadow:inset 0 0 0 1px #E6C27A!important}
#jxcol .jxp-body{display:flex;flex-direction:column;gap:10px;padding:0 10px 10px;min-height:0;overflow:hidden;color:#F2F3F5;font:13px/1.4 var(--lg-font)}
#jxcol .jxp-body>*{flex:none}
#jxcol button{text-shadow:none!important;filter:none!important;font-family:var(--lg-font)!important;touch-action:manipulation;cursor:pointer}
#jxcol button:disabled{cursor:default}
/* tabs (btnType_n) left, pages (btnPage_n) as a segmented control right */
#jxcol .col-top{display:flex;align-items:flex-end;gap:8px;margin:0 -10px;padding:0 10px;border-bottom:1px solid rgba(255,255,255,.07)}
#jxcol .col-kinds{display:flex;gap:4px;min-width:0}
#jxcol button.col-kind{height:40px!important;min-height:0!important;padding:0 14px!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:9px 9px 0 0!important;background:transparent!important;
  box-shadow:none!important;color:#B9BDC4!important;font:600 13px/38px var(--lg-font)!important;white-space:nowrap}
#jxcol button.col-kind.sel{color:#F2D9A6!important;border-bottom-color:#E6C27A!important;background:rgba(255,255,255,.03)!important}
#jxcol .col-fill{flex:1;min-width:0}
#jxcol .col-seg{display:flex;gap:2px;padding:3px;border-radius:9px;background:#141518;flex:none}
#jxcol .col-top>.col-seg{margin-bottom:5px}
#jxcol .col-seg button{height:28px!important;min-height:0!important;padding:0 12px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 12.5px/28px var(--lg-font)!important;white-space:nowrap}
#jxcol .col-seg button.sel{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
#jxcol .col-seg button:disabled{opacity:.35!important}
/* the try-on figure (exhibit_bg) and the body types (标准男 / 魁梧男 / 标准女 / 娇小女, the new-character sprites) */
#jxcol .col-main{flex:1 1 auto!important;min-height:0;display:flex;gap:10px}
#jxcol .col-left{width:250px;flex:none;display:flex;flex-direction:column;gap:8px;min-height:0}
#jxcol .col-pv{position:relative;flex:1;min-height:0;border-radius:10px;background:radial-gradient(ellipse at 50% 40%,#34373C,#18191C 75%);border:1px solid rgba(255,255,255,.06);overflow:hidden}
#jxcol .col-fig{position:absolute;inset:6px 6px 36px;display:grid;place-items:center}
#jxcol .col-fig img.fig{height:100%;max-width:100%;object-fit:contain}
#jxcol .col-fig .col-mirror{width:100%;height:100%;border-radius:6px;display:block}
#jxcol .col-fig img.big{width:96px;height:96px;object-fit:contain;border-radius:12px}
#jxcol .col-fig span{color:#8C9199;font-size:12px;text-align:center;padding:0 16px}
#jxcol .col-pv button.col-rot{position:absolute;bottom:8px;width:30px!important;height:30px!important;min-height:0!important;padding:0!important;border-radius:50%!important;background:rgba(42,44,48,.9)!important;
  border:1px solid rgba(255,255,255,.12)!important;box-shadow:none!important;color:#D5D8DD!important;font:400 15px/28px var(--lg-font)!important}
#jxcol .col-pv .col-rot.l{left:8px}#jxcol .col-pv .col-rot.r{right:8px}
#jxcol .col-tag{position:absolute;left:44px;right:44px;bottom:12px;text-align:center;font-size:11px;color:#B9BDC4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#jxcol .col-bts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;flex:none}
#jxcol .col-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;flex:none}
#jxcol .col-slot{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border-radius:10px;background:#202225;border:1px solid rgba(255,255,255,.08)}
#jxcol .col-slot.has{border-color:rgba(230,194,122,.6)}
#jxcol .col-slot small{font:600 11.5px var(--lg-font);color:#8C9199;white-space:nowrap}
#jxcol .col-slot.has small{color:#F2D9A6}
#jxcol .col-slot .col-cell{width:52px;height:52px}
#jxcol .col-slot .col-cell.empty{display:block!important}
#jxcol .col-slot button.col-x{position:absolute;right:3px;top:3px;width:24px!important;height:24px!important;min-width:0!important;min-height:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:#34373C!important;box-shadow:none!important;color:#D5D8DD!important;font:600 12px/24px var(--lg-font)!important}
#jxcol button.col-bt{display:flex;flex-direction:column;align-items:center;gap:3px;height:auto!important;min-height:0!important;min-width:0;padding:4px 2px!important;border-radius:8px!important;background:#202225!important;
  border:1px solid rgba(255,255,255,.06)!important;box-shadow:none!important;color:#B9BDC4!important;font:500 10.5px/14px var(--lg-font)!important}
#jxcol .col-bt img{width:100%;aspect-ratio:124/74;object-fit:cover;border-radius:5px;opacity:.75}
#jxcol .col-bt small{font-size:10px;letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#jxcol button.col-bt.sel{border-color:#E6C27A!important;color:#F2D9A6!important}#jxcol .col-bt.sel img{opacity:1}
/* the row tree (收藏系统-展示页面.ini TreeView: the group in gold, its rows under it) */
#jxcol .col-well{flex:1;min-width:0;display:flex;flex-direction:column;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px;overflow:hidden}
#jxcol .col-find{flex:none;display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid rgba(255,255,255,.06)}
#jxcol .col-find input{flex:1;min-width:0;height:32px;box-sizing:border-box;padding:0 10px;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#202225!important;box-shadow:none!important;
  color:#F2F3F5!important;font:12.5px var(--lg-font)!important;outline:none}
#jxcol .col-find input::placeholder{color:#8C9199}
#jxcol .col-find input:focus{border-color:rgba(230,194,122,.6)!important}
#jxcol .col-count{font-size:12px;color:#8C9199;white-space:nowrap}#jxcol .col-count b{color:#F2D9A6}
#jxcol .col-tree{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
#jxcol :is(button.col-set,button.col-it){display:flex;align-items:center;gap:8px;width:100%;min-height:0!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.05)!important;border-radius:0!important;
  background:transparent!important;box-shadow:none!important;text-align:left;transform:none!important}
#jxcol button.col-set{height:34px!important;padding:0 10px!important;color:#F2F3F5!important;font:400 13px/34px var(--lg-font)!important}
#jxcol .col-set i{font-style:normal;color:#8C9199;width:10px;flex:none;font-size:10px}
#jxcol .col-set b{color:#F2D9A6;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#jxcol button.col-set.open{background:rgba(255,255,255,.025)!important}
#jxcol .col-own{flex:none;font-size:11px;color:#8C9199;padding:0 6px;border-radius:6px;background:#2A2C30;line-height:18px}
#jxcol .col-own.all{color:#8FCB9B}
#jxcol .col-ch{flex:none;font-size:11px;color:#E8837A;min-width:38px;text-align:right}
#jxcol button.col-it{height:38px!important;padding:0 10px 0 28px!important;color:#E8EAED!important;font:400 12.5px/38px var(--lg-font)!important}
#jxcol button.col-it.top{padding-left:10px!important}
#jxcol .col-it img{width:28px;height:28px;border-radius:6px;background:#2A2C30;object-fit:cover;flex:none}
#jxcol .col-it .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#jxcol button.col-it.sel{background:#2A2C30!important;box-shadow:inset 2px 0 0 #E6C27A!important}
#jxcol button.col-it.no{color:#8C9199!important}#jxcol .col-it.no img{opacity:.45;filter:grayscale(.6)}
#jxcol .col-st{flex:none;font-size:11px;color:#8C9199;white-space:nowrap}
#jxcol .col-st.on{color:#8FCB9B}#jxcol .col-st.ns{color:#E8837A}
#jxcol .col-empty{margin:0;padding:28px 12px;color:#8C9199;text-align:center;font-size:12.5px}
/* the action strip */
#jxcol .col-foot{display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;background:#18191C;border:1px solid rgba(255,255,255,.06);min-width:0}
#jxcol .col-cells{display:flex;gap:8px;flex:none}
#jxcol .col-foot .col-seg button{padding:0 10px!important}
#jxcol button.col-cell,#jxcol .col-cell{position:relative;width:48px;height:48px;flex:none;box-sizing:border-box;padding:0!important;min-height:0!important;border-radius:8px!important;background:#2A2C30!important;
  border:1px solid rgba(255,255,255,.10)!important;box-shadow:none!important;overflow:hidden;display:grid;place-items:center}
#jxcol .col-cell img{width:100%;height:100%;object-fit:cover}
#jxcol .col-cell.empty{background:#18191C!important;border:1px dashed rgba(255,255,255,.13)!important}
#jxcol button.col-cell.sel{border-color:#E6C27A!important;box-shadow:0 0 0 2px rgba(230,194,122,.3)!important}
#jxcol .col-cell.dim img{opacity:.5;filter:grayscale(.5)}
#jxcol .col-cost{flex:0 1 auto;display:flex;flex-direction:column;gap:2px;font-size:12px;color:#B9BDC4;white-space:nowrap;min-width:0;overflow:hidden}
#jxcol .col-cost>*{overflow:hidden;text-overflow:ellipsis}
#jxcol .col-cost b{font-size:15px;color:#F2F3F5}
#jxcol .col-cost .mny{font-size:13px;color:#F2F3F5}
#jxcol .col-cost em{font-style:normal;color:#8C9199}
#jxcol button.col-btn{height:34px!important;min-height:0!important;padding:0 16px!important;box-sizing:border-box;border-radius:8px!important;border:1px solid rgba(255,255,255,.10)!important;background:#2A2C30!important;
  box-shadow:none!important;color:#F2F3F5!important;font:600 13px/32px var(--lg-font)!important;white-space:nowrap;flex:none}
#jxcol button.col-btn.alt{border-color:#E6C27A!important;color:#F2D9A6!important}
#jxcol button.col-btn.alt.sel{background:rgba(230,194,122,.14)!important}
#jxcol button.col-btn.pri{background:#E6C27A!important;border-color:#E6C27A!important;color:#1B1A17!important}
#jxcol button.col-btn.big{height:52px!important;min-width:88px;font-size:15px!important;border-radius:10px!important}
#jxcol button.col-btn:disabled{opacity:.4!important}
#jxcol .col-msg{margin:-4px 2px 0;color:#F2D9A6;font-size:12px}
/* the basket (objItemRooms 5×1), the row's + and the hint line under the tree (txtTips) */
#jxcol .col-cart .col-cell{width:44px;height:44px}
#jxcol .col-cart .col-cell.empty{display:block!important}
#jxcol .col-cost em.col-red{color:#E8837A}
#jxcol button.col-btn small{margin-left:4px;font-size:12px;font-weight:600}
#jxcol .col-add{flex:none;display:grid;place-items:center;width:26px;height:26px;box-sizing:border-box;border-radius:50%;background:#2A2C30;border:1px solid rgba(255,255,255,.18);color:#F2F3F5;font:600 16px/1 var(--lg-font)}
#jxcol .col-add:hover{border-color:#E6C27A}
#jxcol .col-add.in{background:#E6C27A;border-color:#E6C27A;color:#1B1A17;font-size:13px}
#jxcol .col-add.off{opacity:.35}
#jxcol .col-tip{flex:none;min-height:26px;padding:5px 12px;box-sizing:border-box;border-top:1px solid rgba(255,255,255,.06);font-size:12px;line-height:16px;color:#B9BDC4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#jxcol .col-tip.err{color:#E8837A}
#jxcol .col-pv button.col-pill{position:absolute;top:8px;height:26px!important;min-height:0!important;padding:0 10px!important;border-radius:13px!important;background:rgba(42,44,48,.92)!important;
  border:1px solid rgba(255,255,255,.14)!important;box-shadow:none!important;color:#E8EAED!important;font:600 11.5px/24px var(--lg-font)!important;white-space:nowrap}
#jxcol .col-pv .col-pill.l{left:8px}#jxcol .col-pv .col-pill.r{right:8px}
#jxcol .col-pv button.col-pill.g{border-color:#E6C27A!important;color:#F2D9A6!important}
@media (pointer:coarse){#jxcol .col-add{width:30px;height:30px}}
/* Thu thập (收藏系统-收录界面.ini) */
#jxcol .col-push{flex:1 1 auto!important;min-height:0;display:flex;flex-direction:column;gap:10px;overflow:auto;scrollbar-width:thin}
#jxcol .col-push>*{flex:none}
#jxcol .col-card{display:flex;gap:16px;align-items:center;padding:14px;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxcol .col-drop{width:140px;height:140px;flex:none;border-radius:14px;border:1.5px dashed rgba(230,194,122,.55);background:#18191C;display:grid;place-items:center;text-align:center;color:#8C9199;font-size:12px;line-height:17px;padding:8px;box-sizing:border-box}
#jxcol .col-drop img{width:72px;height:72px;border-radius:10px;object-fit:contain}
#jxcol .col-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
#jxcol .col-sec{font-size:10.5px;font-weight:700;letter-spacing:.05em;color:#8C9199;text-transform:uppercase}
#jxcol .col-kv{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:12.5px;line-height:18px}
#jxcol .col-kv>span:nth-child(odd){color:#8C9199;white-space:nowrap}
#jxcol .col-kv b{color:#F2D9A6;font-weight:600}
#jxcol .col-pick{display:grid;grid-template-columns:repeat(auto-fill,48px);gap:6px}
#jxcol .muted{color:#8C9199}#jxcol .col-green{color:#8FCB9B}#jxcol .col-red{color:#E8837A}
#jxcol .col-warn{margin:0;color:#E8837A;font-size:12px}
#jxcol .col-acts{display:flex;justify-content:flex-end;gap:8px}
#jxcol .col-acts .col-btn.pri{height:40px!important}
/* Giới thiệu */
#jxcol .col-note{flex:1 1 auto!important;min-height:0;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start}
#jxcol .col-note p{margin:0;padding:12px 14px;font-size:13px;line-height:20px;color:#D5D8DD;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxcol .col-note p b{color:#E6C27A}
/* phone held sideways (the board's 844 × 390): a smaller head, both rows as segments, a 170 px figure */
@media (max-height:500px){
  #jxcol{width:min(760px,calc(100vw - 88px - var(--sa-l,0px) - var(--sa-r,0px)));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxcol .jxp-head{height:38px}
  #jxcol .jxp-head>b{font-size:15px!important}
  #jxcol .jxp-head .jxp-x{top:4px!important}
  #jxcol .jxp-head button.col-help{top:4px}
  #jxcol .col-charm{height:24px;line-height:22px}
  #jxcol .col-charm .lbl{display:none}
  #jxcol .jxp-body{padding:6px 8px 8px;gap:6px}
  #jxcol .col-top{margin:0;padding:0;border:0;align-items:center}
  #jxcol .col-top>.col-seg{margin:0}
  #jxcol .col-kinds{gap:2px;padding:3px;border-radius:9px;background:#141518}
  #jxcol button.col-kind{height:28px!important;padding:0 12px!important;border:0!important;border-radius:7px!important;font:500 12.5px/28px var(--lg-font)!important}
  #jxcol button.col-kind.sel{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
  #jxcol .col-main{gap:8px}
  #jxcol .col-left{width:170px;gap:5px}
  #jxcol .col-bts{gap:4px}
  #jxcol .col-slots{gap:4px}
  #jxcol .col-slot{padding:3px;gap:1px}
  #jxcol .col-slot .col-cell{width:44px;height:44px}
  #jxcol .col-slot small{font-size:10.5px}
  #jxcol .col-bt small{display:none}
  #jxcol .col-find{padding:5px 6px}
  #jxcol .col-find input{height:28px}
  #jxcol button.col-set{height:32px!important;line-height:32px!important}
  #jxcol button.col-it{height:36px!important;line-height:36px!important}
  #jxcol .col-foot{padding:6px 8px;gap:8px}
  #jxcol button.col-cell,#jxcol .col-cell{width:40px;height:40px}
  #jxcol .col-cells{gap:6px}
  #jxcol .col-cell.empty{display:none}
  #jxcol .col-cart .col-cell{width:40px;height:40px}
  #jxcol .col-tip{min-height:22px;padding:3px 10px;font-size:11.5px}
  #jxcol .col-pv button.col-pill{top:6px;height:22px!important;padding:0 8px!important;font-size:10.5px!important;line-height:20px!important}
  #jxcol .col-pv .col-pill.l{left:6px}#jxcol .col-pv .col-pill.r{right:6px}
  #jxcol button.col-btn.big{height:40px!important;min-width:72px;font-size:14px!important}
  #jxcol .col-card{padding:8px;gap:10px}
  #jxcol .col-drop{width:96px;height:96px}
  #jxcol .col-drop img{width:56px;height:56px}
  #jxcol .col-note{grid-template-columns:1fr 1fr}
}
/* phone upright: the columns stacked, the window body scrolls */
@media (max-width:560px){
  #jxcol{width:calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxcol .jxp-head{padding:0 84px}
  #jxcol .col-charm .lbl{display:none}
  #jxcol .jxp-body{overflow-y:auto;overscroll-behavior:contain;padding:0 8px 8px;gap:8px}
  #jxcol .col-top{flex-wrap:wrap;margin:0 -8px;padding:0 8px 6px}
  #jxcol .col-kinds{width:100%;justify-content:space-between}
  #jxcol button.col-kind{padding:0 8px!important;flex:1}
  #jxcol .col-top>.col-fill{display:none}
  #jxcol .col-top>.col-seg{margin:0 auto}
  #jxcol .col-main{flex-direction:column;min-height:min-content}
  #jxcol .col-left{width:auto}
  #jxcol .col-pv{flex:none;height:230px}
  #jxcol .col-left:has(.col-slots) .col-pv{height:170px}
  #jxcol .col-well{flex:1 1 140px;min-height:140px}
  /* Thinh 2026-11-04: wings tried on and gone on closing, an upright phone had Đeo / Mua below the window's edge. The list
     gives way; on a screen too short even so the body scrolls with the button on top of it */
  #jxcol .col-foot{flex:none;flex-wrap:wrap;position:sticky;bottom:0;z-index:2}
  #jxcol .col-foot>.col-fill{display:none}
  #jxcol .col-cells{width:100%}
  #jxcol .col-cell.empty{display:none}
  #jxcol .col-cart{justify-content:space-between}
  #jxcol .col-cart .col-cell{width:calc((100% - 24px) / 5);height:auto;aspect-ratio:1;max-width:60px}
  #jxcol .col-foot .col-seg{order:1}
  #jxcol .col-foot .col-seg:has(+ .col-cost){flex:1 1 100%}
  #jxcol .col-foot .col-seg:has(+ .col-cost) button{flex:1}
  #jxcol .col-foot .col-cost{flex:1}
  #jxcol .col-push{flex:none!important;overflow:visible}
  #jxcol .col-card{flex-direction:column;align-items:stretch}
  #jxcol .col-drop{align-self:center}
  #jxcol .col-note{flex:none!important;grid-template-columns:1fr;overflow:visible}
}
@media (max-width:560px) and (max-height:720px){
  #jxcol .col-pv,#jxcol .col-left:has(.col-slots) .col-pv{height:120px}
}
`;
var kb = [
  [1, "Ngoại trang"],
  [3, "Thú cưỡi"],
  [4, "Thú nuôi"],
  [5, "Trang sức"],
];
var uk = {
  1: ["Thời trang mới", "Tủ áo nhỏ", "Thu ngoại trang"],
  3: ["Trà mã hộ thị", "Tiểu tiểu mã cứu", "Dẫn mã nhập cứu"],
  4: ["Chân thú phạm hữu", "Tiểu tiểu thú hạm", "Thu sủng nhập hạm"],
  5: ["Thất bảo tháp thụ", "Tiểu tiểu ngọc lâu", "Thu bảo nhập lâu"],
};
var gk = [
  ["sell", "Bán", 0],
  ["have", "Đã có", 1],
  ["push", "Thu thập", 2],
];
var mk = [
  ["Tiêu chuẩn", "Nam"],
  ["Khôi ngô", "Nam"],
  ["Gợi cảm", "Nữ"],
  ["Yêu kiều", "Nữ"],
];
var fk = (i) => `/assets/ui/page3/collection/body-${i}.webp`;
var bk = {
  108: "Nón",
  109: "Áo",
  110: "Hạ y",
};
var yk = {
  cap: "Nón",
  cloth: "Áo",
  shoe: "Hạ y",
};
var Oa = [
  "Lỗi chưa rõ",
  "Thành công",
  "Vật phẩm này không thể lưu trữ",
  "Trên người không có đủ tiền",
  "Không gian hành trang không đủ",
  "Vật phẩm này không thể lưu trữ",
  "Vật phẩm này đã khóa hoặc trong thời gian chờ giải khóa, không thể lưu trữ",
  "Vật phẩm này không phải là vật phẩm vĩnh cữu, không thể lưu trữ",
  "Vật phẩm này đã bị đóng băng, không thể lưu trữ",
  "Vật phẩm này không thể lưu trữ",
  "Người được tặng biểu hiện khác thường, tặng thất bại",
  "Vật phẩm này không bán",
  "Vật tiêu hao Uẩn Linh không đủ",
  "Đã thu thập vật phẩm này",
];
var ec = [
  [1, "1 Tuần", 0],
  [2, "1 Tháng", 1],
  [4, "Vĩnh cửu", 2],
];
var vk = {
  1: "điểm Tiếu Y Phương",
  3: "Xu",
  5: "Điểm Phong Hoa",
};
var Cb = [
  ["vai", "Vai"],
  ["lung", "Lưng"],
  ["chan", "Chân"],
];
var $b = Object.fromEntries(Cb);
var Tb = (i) =>
  String(i || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
function Mb({
  frame,
  send,
  getState,
  text,
  escape: o,
  icon,
  toast,
  openLooks,
}) {
  let d = document.createElement("style");
  d.id = "collection-style";
  d.textContent = xk;
  document.head.appendChild(d);
  let s = frame("jxcol", "Tủ áo Thiên Biến Tiếu"),
    p = s.querySelector(".jxp-body"),
    h = s.querySelector(".jxp-head");
  h.insertAdjacentHTML(
    "afterbegin",
    '<span class="col-charm" title="Sức quyến rũ"></span>',
  );
  h.querySelector(".jxp-x").insertAdjacentHTML(
    "beforebegin",
    '<button type="button" class="col-help" data-col-help aria-label="Giới thiệu">?</button>',
  );
  let g = h.querySelector(".col-charm"),
    u = h.querySelector(".col-help"),
    c = 1,
    m = "sell",
    f = 0,
    w = null,
    x = 0,
    b = 4,
    v = 0,
    y = "",
    k = false,
    C = 0,
    T = "",
    $ = false,
    M = {
      want: "",
      html: "",
    },
    E = {},
    S = [],
    P = {
      i: 0,
      t: 0,
    },
    q = (R) => setOrnamentPreview(R.map((dt) => `${dt.d},${dt.p}`)),
    N = new Set(),
    D = new Set();
  s.querySelector(".jxp-x").onclick = () => {
    s.hidden = true;
    E = {};
    S = [];
    q([]);
    if (globalThis.stage) {
      globalThis.stage.mirror = null;
    }
  };
  let V = (R, dt = "") => {
      let U = icon(R);
      return U
        ? `<img${dt ? ` class="${dt}"` : ""} src="${U}" alt="" decoding="async">`
        : "";
    },
    ft = (R) => Math.trunc(R).toLocaleString("vi-VN"),
    Q = (R) => text(R).replace(/<[^>]*>/g, "");
  function X(R, dt = {}) {
    k = true;
    nt();
    return Promise.resolve(
      send("collection", {
        op: R,
        kind: c,
        body: f,
        ...dt,
      }),
    )
      .then(
        (U) => {
          w = U?.view || w;
          if (R !== "view") {
            y = Oa[U?.code] || Oa[0];
            if (U?.code === 1) {
              toast?.(y);
            }
          }
        },
        (U) => {
          y = String(U?.message || U || "");
        },
      )
      .finally(() => {
        k = false;
        nt();
      });
  }
  function lt(R) {
    let dt = new Map();
    for (let U of R) {
      let vt = U.name || `#${U.i}`;
      if (!dt.has(vt)) {
        dt.set(vt, []);
      }
      dt.get(vt).push(U);
    }
    return [...dt].map(([U, vt]) => ({
      name: U,
      list: vt,
      key: `${c}:${U}`,
    }));
  }
  let jt = (R) => R && lt(w?.rows || []).find((dt) => dt.list.includes(R));
  function _t(R, dt = jt(R)) {
    return R.slot
      ? `${R.name} · ${$b[R.slot]}`
      : !dt || dt.list.length < 2
        ? R.name
        : `${R.name} · ${yk[R.look?.s] || (c === 1 && bk[R.d]) || dt.list.indexOf(R) + 1}`;
  }
  let st = (R) => `${R.g},${R.d},${R.p}`,
    ot = (R) => {
      if (R.slot) return w?.worn?.[R.slot] === R.i;
      let dt = getState?.()?.player?.fashion;
      return !!(R.look && dt && dt[R.look.s] === st(R));
    },
    xt = (R) =>
      R.until > 0
        ? `Còn ${Math.max(1, Math.ceil((R.until - (w?.now || 0)) / 86400))} ngày`
        : "",
    I = () => !w || w.body === w.myBody,
    A = (R) => (w?.rows || []).find((dt) => dt.i === R),
    B = (R) => (c === 5 ? R?.slot : R?.look?.s),
    j = () => Object.values(E).map(A).filter(Boolean);
  function F(R) {
    for (let dt of R) {
      let U = B(dt);
      if (U) {
        E[U] = dt.i;
      }
    }
    if (c === 5) {
      q(j());
    }
  }
  function J() {
    E = {};
    if (c === 5) {
      q([]);
    }
  }
  let _ = 5,
    et = () => m === "sell" || (m === "have" && c !== 5),
    O = () => ec.find((R) => R[0] === b)[1],
    ct = (R) =>
      m === "have" ? R.pop : R.prices[ec.find((dt) => dt[0] === b)[2]],
    yt = (R, dt) =>
      R && R.type & dt && R.prices[ec.find((U) => U[0] === dt)[2]] >= 0;
  function at(R) {
    return R
      ? I()
        ? m === "have"
          ? R.have
            ? ""
            : "Chưa có món này"
          : R.noSale
            ? Oa[11]
            : !yt(R, b) && (S.length || ![4, 2, 1].some((dt) => yt(R, dt)))
              ? `Món này không bán loại ${O()}`
              : c === 5 && R.have && !R.until
                ? Oa[13]
                : ""
        : "Chỉ mua được món của dáng mình"
      : Oa[0];
  }
  function tt(R) {
    let dt = S.indexOf(R);
    if (dt >= 0) {
      S.splice(dt, 1);
      y = "";
      return;
    }
    let U = A(R),
      vt = at(U);
    if (vt) {
      y = vt;
    } else {
      if (S.length >= _) {
        y = `Giỏ đã đầy ${_} món`;
      } else {
        if (m === "sell" && !yt(U, b)) {
          b = [4, 2, 1].find((At) => yt(U, At));
        }
        S.push(R);
        y = "";
      }
    }
  }
  function Y() {
    let R = S.map(A).filter(Boolean),
      dt = getState?.(),
      U = R.reduce((it, Et) => it + Math.max(0, ct(Et)), 0),
      vt =
        m === "have"
          ? Math.floor((w?.cash ?? dt?.player?.cash ?? 0) / 1e4)
          : (w?.money ?? -1),
      At = c === 5 ? 1 / 0 : ba(dt) - (dt?.inventory?.length || 0);
    return {
      list: R,
      total: U,
      have: vt,
      why: R.length ? (vt < U ? Oa[3] : R.length > At ? Oa[4] : "") : "",
    };
  }
  async function L() {
    let R = m === "have" ? "pop" : "buy",
      dt = 0;
    k = true;
    nt();
    try {
      for (let U of [...S]) {
        let vt = await send("collection", {
          op: R,
          kind: c,
          body: f,
          index: U,
          sell: b,
        });
        w = vt?.view || w;
        if (vt?.code !== 1) {
          y = Oa[vt?.code] || Oa[0];
          break;
        }
        S = S.filter((At) => At !== U);
        dt++;
        y = "";
      }
    } catch (error) {
      y = String(error?.message || error || "");
    }
    k = false;
    if (dt) {
      toast?.(`${R === "pop" ? "Đã lấy ra" : "Đã mua"} ${dt} món`);
    }
    nt();
  }
  function K(R) {
    return `${c}:${R.map((dt) => dt.i).join("+")}:${C}`;
  }
  function kt(R) {
    let dt = getState?.(),
      U = dt?.player;
    R = R.filter((Wt) => Wt?.look);
    if (!U) return;
    let vt = {
        ...(U.fashion || {}),
      },
      At = {
        ...(dt.fashionDB || {}),
      };
    for (let Wt of R) {
      let Gt = st(Wt);
      vt[Wt.look.s] = Gt;
      At[Gt] = {
        w: Wt.look.w,
        s: Wt.look.s,
      };
    }
    let it = K(R),
      Et = p.querySelector(".col-fig");
    if (Et) {
      Et.dataset.want = it;
    }
    if (M.want === it) return;
    let Ft = {
      look: U.look,
      equip: U.equip || dt.equipment || {},
      fashion: vt,
      showFashion: true,
      appearance: dt.appearance || {},
      fashionDB: At,
      angle: C,
    };
    characterPicture(Ft, 180, 330).then((Wt) => {
      let Gt = Wt
        ? `<img class="fig" src="${Wt}" alt="Thử áo">`
        : R[0]
          ? V(R[0], "big")
          : "<span>Không vẽ được nhân vật</span>";
      if (Wt) {
        M = {
          want: it,
          html: Gt,
        };
      }
      let nn = p.querySelector(".col-fig");
      if (nn && nn.dataset.want === it) {
        nn.innerHTML = Gt;
      }
    });
  }
  function Bt(R) {
    let dt = R.find((it) => it.i === x),
      U = j(),
      vt = jt(U[0]),
      At = U.length
        ? U.length === 1
          ? `Đang thử: ${_t(U[0])}`
          : vt && U.every((it) => vt.list.includes(it))
            ? `Đang thử: ${vt.name}`
            : `Đang thử ${U.length} món`
        : "";
    return dt && c !== 5 && !B(dt)
      ? {
          icon: dt,
          tag: _t(dt),
        }
      : c === 1 && U.length
        ? {
            list: U,
            tag: At,
          }
        : c === 5 && I() && globalThis.stage
          ? {
              mirror: true,
              tag: At || "Nhân vật của bạn",
            }
          : dt
            ? {
                icon: dt,
                tag: _t(dt),
              }
            : c === 1 && I() && getState?.()?.player
              ? {
                  list: [],
                  tag: "Nhân vật của bạn",
                }
              : {
                  tag: "",
                  empty:
                    m === "sell"
                      ? c === 1
                        ? "Nhấn chọn thử áo, nhấp đôi cho vào giỏ"
                        : "Chọn một món, nhấp đôi cho vào giỏ"
                      : "Chọn một món",
                };
  }
  function Nt(R) {
    let dt = Bt(R),
      U = dt.list ? K(dt.list) : "",
      vt = dt.mirror
        ? '<canvas class="col-mirror"></canvas>'
        : dt.list
          ? M.want === U
            ? M.html
            : "<span>Đang mặc thử…</span>"
          : dt.icon
            ? V(dt.icon, "big")
            : `<span>${dt.empty || ""}</span>`,
      At = dt.list
        ? '<button type="button" class="col-rot l" data-col-turn="-1" aria-label="Xoay trái">↺</button><button type="button" class="col-rot r" data-col-turn="1" aria-label="Xoay phải">↻</button>'
        : "",
      it = jt(R.find((Yt) => Yt.i === x)),
      Et = it ? it.list.filter(B) : [],
      Ft = c !== 5 || I(),
      Wt =
        (j().length && Ft
          ? '<button type="button" class="col-pill l" data-col-untry>✕ Cởi đồ thử</button>'
          : "") +
        (Et.length > 1 && Ft && !Et.every((Yt) => E[B(Yt)] === Yt.i)
          ? '<button type="button" class="col-pill r g" data-col-try>Thử cả bộ</button>'
          : ""),
      Gt =
        c === 5 && m === "have"
          ? `<div class="col-slots">${Cb.map(([Yt, Qt]) => {
              let zt = R.find((rn) => rn.i === w?.worn?.[Yt]);
              return `<div class="col-slot${zt ? " has" : ""}">${zt ? `<button type="button" class="col-cell" data-col-row="${zt.i}" title="${o(_t(zt))}">${V(zt)}</button><button type="button" class="col-x" data-col-off="${zt.i}" aria-label="Tháo ${Qt}">✕</button>` : '<span class="col-cell empty"></span>'}<small>${Qt}</small></div>`;
            }).join("")}</div>`
          : "",
      nn =
        Gt || c === 1 || c === 5
          ? Gt ||
            `<div class="col-bts">${mk.map(([Yt, Qt], zt) => `<button type="button" class="col-bt${(w?.body || 0) === zt + 1 ? " sel" : ""}" data-col-body="${zt + 1}" title="${Yt} [${Qt}]"><img src="${fk(zt + 1)}" alt=""><small>${Yt}</small></button>`).join("")}</div>`
          : "";
    return `<div class="col-left"><div class="col-pv"><div class="col-fig" data-want="${U}">${vt}</div>${At}${Wt}<span class="col-tag">${o(dt.tag)}</span></div>${nn}</div>`;
  }
  function ht(R) {
    if (!w) return `<p class="col-empty">${k ? "Đang tải…" : "Chưa mở"}</p>`;
    let dt = lt(R);
    if (m === "have") {
      dt = dt.filter((it) => it.list.some((Et) => Et.have));
    }
    let U = Tb(T.trim());
    if (U) {
      dt = dt.filter((it) => Tb(it.name).includes(U));
    }
    if (!dt.length)
      return `<p class="col-empty">${U ? "Không tìm thấy." : "Chưa có món nào."}</p>`;
    let vt = R.find((it) => it.i === x);
    if (!D.has(`${c}:${m}`) && !vt) {
      D.add(`${c}:${m}`);
      N.add(dt[0].key);
    }
    let At = (it, Et, Ft) => {
      let Wt = ot(it)
          ? `<span class="col-st on">${it.slot ? "Đang đeo" : "Đang mặc"}</span>`
          : it.have
            ? `<span class="col-st">${xt(it) || "Đã có"}</span>`
            : m === "sell" && it.noSale
              ? '<span class="col-st ns">Không bán</span>'
              : "",
        Gt = m === "have" ? !it.have : it.noSale,
        nn = S.includes(it.i),
        Yt = !nn && at(it),
        Qt = et()
          ? `<span class="col-add${nn ? " in" : ""}${Yt ? " off" : ""}" data-col-cart="${it.i}" role="button" title="${nn ? "Bỏ khỏi giỏ" : o(Yt || "Cho vào giỏ")}">${nn ? "✓" : "+"}</span>`
          : "";
      return `<button type="button" class="col-it${Ft ? " top" : ""}${it.i === x ? " sel" : ""}${Gt ? " no" : ""}" data-col-row="${it.i}" title="${o(_t(it, Et))}">${V(it)}<span class="nm">${o(_t(it, Et))}</span><span class="col-fill"></span>${Wt}${Qt}</button>`;
    };
    return dt
      .map((it) => {
        if (it.list.length < 2) return At(it.list[0], it, true);
        let Et = N.has(it.key) || !!U,
          Ft = it.list.filter((Gt) => Gt.have).length,
          Wt = it.list.reduce((Gt, nn) => Gt + (nn.charm || 0), 0);
        return (
          `<button type="button" class="col-set${Et ? " open" : ""}" data-col-set="${o(it.key)}" aria-expanded="${Et}"><i>${Et ? "▼" : "▶"}</i><b>${o(it.name)}</b><span class="col-fill"></span><span class="col-own${Ft === it.list.length ? " all" : ""}">${Ft}/${it.list.length}</span>${Wt ? `<span class="col-ch">♥ ${ft(Wt)}</span>` : ""}</button>` +
          (Et ? it.list.map((Gt) => At(Gt, it, false)).join("") : "")
        );
      })
      .join("");
  }
  function Kt(R) {
    if (c === 1 || c === 5) {
      let dt = lt(R);
      return `Đã có <b>${dt.filter((U) => U.list.some((vt) => vt.have)).length}</b> / ${ft(dt.length)} bộ`;
    }
    return `Đã có <b>${R.filter((dt) => dt.have).length}</b> / ${ft(R.length)} món`;
  }
  function $t(R) {
    let dt = I() ? "" : "<em>Chỉ xem: dáng người khác</em>";
    if (m === "have" && c === 5) {
      let Gt = R.find((dn) => dn.i === x),
        nn = jt(Gt),
        Yt = Gt ? (nn && nn.list.length <= 6 ? nn.list : [Gt]) : [],
        Qt = Gt && ot(Gt),
        zt =
          Yt.map(
            (dn) =>
              `<button type="button" class="col-cell${dn.i === x ? " sel" : ""}${dn.have ? "" : " dim"}" data-col-row="${dn.i}" title="${o(_t(dn, nn))}">${V(dn)}</button>`,
          ).join("") +
          '<span class="col-cell empty"></span>'.repeat(
            Math.max(0, 5 - Yt.length),
          ),
        rn = Gt
          ? `<span>${Qt ? "Đang đeo ở" : "Đeo vào"} ô <b style="font-size:13px">${$b[Gt.slot]}</b></span><span>Miễn phí · không chiếm hành trang</span>`
          : "<span>Chọn một món đã có</span>";
      return `<div class="col-foot"><div class="col-cells">${zt}</div><span class="col-fill"></span><div class="col-cost">${rn}${dt}</div>
        <button type="button" class="col-btn pri big" data-col-go ${Gt?.have && !k && I() ? "" : "disabled"}>${Qt ? "Tháo" : "Đeo"}</button></div>`;
    }
    let U = Y(),
      vt = U.list.length,
      At = Array.from(
        {
          length: _,
        },
        (Gt, nn) => {
          let Yt = U.list[nn];
          return Yt
            ? `<button type="button" class="col-cell" data-col-uncart="${Yt.i}" title="Bỏ khỏi giỏ: ${o(_t(Yt))}">${V(Yt)}</button>`
            : '<span class="col-cell empty"></span>';
        },
      ).join(""),
      it =
        m === "sell"
          ? `<div class="col-seg">${ec.map(([Gt, nn]) => `<button type="button" data-col-sell="${Gt}" class="${b === Gt ? "sel" : ""}">${nn}</button>`).join("")}</div>`
          : "",
      Et = m === "have" ? "vàng · mỗi món dùng 30 ngày" : vk[c] || "",
      Ft = `<span>Tiêu hao <b>${ft(U.total)}</b> <em${U.have < U.total ? ' class="col-red"' : ""}>/ ${U.have >= 0 ? ft(U.have) : "—"}</em></span><span>${Et}</span>`,
      Wt = vt && !U.why && !k && I();
    return `<div class="col-foot"><div class="col-cells col-cart">${At}</div><span class="col-fill"></span>${it}<div class="col-cost">${Ft}${dt}</div>
      <button type="button" class="col-btn pri big" data-col-go ${Wt ? "" : "disabled"}>${m === "have" ? "Lấy ra" : "Mua"}${vt ? `<small>(${vt})</small>` : ""}</button></div>`;
  }
  function Ct() {
    let R = y || Y().why,
      dt =
        R ||
        (m === "have"
          ? "Nhấn chọn thử, nhấp đôi hoặc + cho vào giỏ để lấy ra, bấm ô giỏ để bỏ ra"
          : `Nhấn chọn ${c === 3 || c === 4 ? "xem" : "thử"}, nhấp đôi hoặc + cho vào giỏ, bấm ô giỏ để bỏ ra`);
    return `<div class="col-tip${R ? " err" : ""}" title="${o(dt)}">${o(dt)}</div>`;
  }
  function Ot(R) {
    let dt = new Set(R.map(st)),
      U = (getState()?.inventory || []).filter((Wt) => dt.has(st(Wt))),
      vt = U.find((Wt) => Wt.idx === v),
      At = kb.find((Wt) => Wt[0] === c)[1],
      it = vt && vt.expire > 0,
      Et = vt
        ? `<div class="col-kv"><span>Lưu trữ vật phẩm</span><b>${o(Q(vt.name))}</b><span>Hạn dùng</span>${it ? '<span class="col-red">Có hạn dùng: không cất được</span>' : '<span class="col-green">Vĩnh cửu: cất được</span>'}
        <span>Hiệu quả</span><span>Vật phẩm cất vào sẽ biến mất khỏi hành trang, nhưng có thể lấy ra lại bất cứ lúc nào.</span></div>`
        : '<div class="col-kv"><span>Lưu trữ vật phẩm</span><span class="muted">Chọn một món bên dưới</span><span>Hiệu quả</span><span>Vật phẩm cất vào sẽ biến mất khỏi hành trang, nhưng có thể lấy ra lại bất cứ lúc nào.</span></div>',
      Ft =
        U.map(
          (Wt) =>
            `<button type="button" class="col-cell${Wt.idx === v ? " sel" : ""}${Wt.expire > 0 ? " dim" : ""}" data-col-item="${Wt.idx}" title="${o(Q(Wt.name))}">${V(Wt)}</button>`,
        ).join("") +
        '<span class="col-cell empty"></span>'.repeat(
          Math.max(0, 12 - U.length),
        );
    return `<div class="col-push"><div class="col-card"><div class="col-drop">${vt ? V(vt) : "Chạm một món trong hành trang"}</div>
        <div class="col-info"><span class="col-sec">Mang vật phẩm đặt vào tủ</span>${Et}</div></div>
      <span class="col-sec">${o(At)} trong hành trang · chạm để chọn</span>
      ${U.length ? "" : '<p class="col-empty" style="padding:6px 0;text-align:left">Hành trang không có vật phẩm nào lưu trữ được.</p>'}
      <div class="col-pick">${Ft}</div>
      <p class="col-warn">Vật phẩm có hạn dùng (1 Tuần, 1 Tháng) không thể lưu trữ.</p></div>
      <div class="col-acts"><button type="button" class="col-btn" data-col-help>Giới thiệu</button><button type="button" class="col-btn pri big" data-col-go ${vt && !k ? "" : "disabled"}>Thu thập</button></div>`;
  }
  let Z = `<div class="col-note">
    <p><b>Tủ áo Thiên Biến Tiếu</b><br>4 loại: Ngoại trang · Thú cưỡi · Thú nuôi · Trang sức; 3 trang: Bán · Đã có · Thu thập. Ngoại trang và trang sức xem theo 4 dáng người (Tiêu chuẩn, Khôi ngô [Nam], Gợi cảm, Yêu kiều [Nữ]); chỉ mua / lấy được món của dáng mình.</p>
    <p><b>Bán</b>: nhấn một dòng để mặc thử (chỉ đổi ô của món đó, các ô khác giữ nguyên), nhấp đôi hoặc bấm + để cho vào giỏ 5 ô, bấm lại hoặc bấm ô giỏ để bỏ ra. Chọn 1 Tuần / 1 Tháng / Vĩnh cửu (đổi thời hạn thì giỏ xoá) rồi Mua cả giỏ. Ngoại trang trả điểm Tiếu Y Phương, thú cưỡi trả Xu, trang sức trả điểm. Mua vĩnh cửu thì món đó vào tủ.</p>
    <p><b>Đã có</b>: cho vào giỏ như trang Bán rồi Lấy ra, mỗi món một bản dùng 30 ngày, tiêu hao vàng theo từng món. Thử cả bộ ở góc hình mặc cả bộ, Cởi đồ thử về lại đồ đang mặc. Trang sức (Vai, Lưng, Chân) đeo ngay trong tủ, miễn phí; mua xong vào thẳng tủ, món 1 Tuần / 1 Tháng hết hạn tự tháo; đồ thử hiện trên nhân vật ngoài bản đồ.</p>
    <p><b>Thu thập</b>: chọn một món vĩnh cửu trong hành trang rồi bấm Thu thập; món đã khóa, có hạn dùng hoặc đã thu thập thì không cất được. ♥ là sức quyến rũ.</p>
    <p style="grid-column:1/-1;text-align:right;background:none;border:0;padding:0"><button type="button" class="col-btn" data-col-help>Đóng giới thiệu</button></p></div>`;
  function nt() {
    if (s.hidden) return;
    if (w && w.kind != null && w.kind !== c) {
      w = null;
    }
    let R = w?.rows || [];
    g.innerHTML = `♥ <span class="lbl">Sức quyến rũ</span> <b>${ft(w?.charm || 0)}</b>`;
    u.classList.toggle("sel", $);
    let dt = p.querySelector(".col-tree")?.scrollTop || 0,
      scrollTop = p.scrollTop,
      vt = document.activeElement?.matches?.("#jxcol .col-find input"),
      At = `<div class="col-top"><div class="col-kinds" role="tablist">${kb.map(([Wt, Gt]) => `<button type="button" role="tab" class="col-kind${Wt === c ? " sel" : ""}" data-col-kind="${Wt}">${Gt}</button>`).join("")}</div>
      <span class="col-fill"></span>${c === 1 && openLooks ? '<button type="button" class="col-btn" data-col-looks title="Mặc hoặc tháo ngoại trang đã cất">Đồ đã cất</button>' : ""}<div class="col-seg">${gk.map(([Wt, Gt, nn]) => `<button type="button" data-col-page="${Wt}" class="${Wt === m ? "sel" : ""}" title="${uk[c][nn]}">${Gt}</button>`).join("")}</div></div>`,
      it = y && !et() ? `<p class="col-msg">${o(y)}</p>` : "",
      Et;
    if ($) {
      Et = Z;
    } else {
      if (m === "push") {
        Et =
          (w
            ? Ot(R)
            : `<p class="col-empty">${k ? "Đang tải…" : "Chưa mở"}</p>`) + it;
      } else {
        Et = `<div class="col-main">${Nt(R)}<div class="col-well"><div class="col-find"><input type="search" placeholder="⌕ Tìm ${c === 1 ? "bộ ngoại trang" : "theo tên"}…" value="${o(T)}" aria-label="Tìm"><span class="col-count">${w ? Kt(R) : ""}</span></div>
      <div class="col-tree">${ht(R)}</div>${w && et() ? Ct() : ""}</div></div>${it}${w ? $t(R) : ""}`;
      }
    }
    p.innerHTML = At + Et;
    let Ft = p.querySelector(".col-tree");
    if (Ft) {
      Ft.scrollTop = dt;
    }
    p.scrollTop = scrollTop;
    if (vt) {
      let Wt = p.querySelector(".col-find input");
      Wt?.focus();
      Wt?.setSelectionRange(T.length, T.length);
    }
    if (!$ && m !== "push") {
      let Wt = Bt(R);
      if (Wt.list) {
        kt(Wt.list);
      }
    }
    if (globalThis.stage) {
      globalThis.stage.mirror = p.querySelector(".col-mirror");
    }
  }
  s.addEventListener("click", (R) => {
    let dt = R.target.closest("[data-col-cart]");
    if (dt && s.contains(dt)) {
      if (!k) {
        tt(Number(dt.dataset.colCart));
        nt();
      }
      return;
    }
    let U = R.target.closest("button");
    if (!U || !s.contains(U)) return;
    let dataset = U.dataset;
    if (dataset.colHelp !== void 0) {
      $ = !$;
      nt();
      return;
    }
    if (dataset.colLooks !== void 0) {
      openLooks?.();
      return;
    }
    if (dataset.colSet) {
      if (N.has(dataset.colSet)) {
        N.delete(dataset.colSet);
      } else {
        N.add(dataset.colSet);
      }
      nt();
      return;
    }
    if (!k) {
      if (dataset.colOff) {
        X("unwear", {
          index: Number(dataset.colOff),
        });
        return;
      }
      if (dataset.colKind)
        ((c = Number(dataset.colKind)),
          (x = 0),
          (v = 0),
          (y = ""),
          (f = 0),
          ($ = false),
          (S = []),
          (E = {}),
          q([]),
          X("view"));
      else if (dataset.colPage)
        ((m = dataset.colPage),
          (x = 0),
          (v = 0),
          (y = ""),
          ($ = false),
          (S = []),
          J(),
          nt());
      else if (dataset.colBody)
        ((f = Number(dataset.colBody)),
          (x = 0),
          (y = ""),
          (S = []),
          J(),
          X("view"));
      else if (dataset.colRow) {
        let At = Number(dataset.colRow),
          it = performance.now(),
          Et = P.i === At && it - P.t < 450;
        P = {
          i: At,
          t: Et ? 0 : it,
        };
        if (Et) {
          if (et()) tt(At);
          else if (m === "have" && c === 5 && A(At)?.have && I()) {
            J();
            X("wear", {
              index: At,
            });
            return;
          }
          nt();
          return;
        }
        x = At;
        y = "";
        let Ft = A(x);
        if (Ft && !S.length && !yt(Ft, b)) {
          b = [4, 2, 1].find((Gt) => yt(Ft, Gt)) || b;
        }
        let Wt = jt(Ft);
        if (Wt) {
          N.add(Wt.key);
        }
        if (Ft && B(Ft) && (c !== 5 || I())) {
          F([Ft]);
        }
        nt();
      } else if (dataset.colUncart) (tt(Number(dataset.colUncart)), nt());
      else if (dataset.colSell) {
        let At = Number(dataset.colSell);
        if (At !== b) {
          b = At;
          S = [];
          y = "";
        }
        nt();
      } else if (dataset.colTry !== void 0) {
        let At = jt(A(x));
        if (At) {
          F(At.list.filter(B));
        }
        nt();
      } else if (dataset.colUntry !== void 0) (J(), nt());
      else if (dataset.colItem) ((v = Number(dataset.colItem)), (y = ""), nt());
      else if (dataset.colTurn)
        ((C += (Number(dataset.colTurn) * Math.PI) / 4), nt());
      else if (dataset.colGo !== void 0)
        if (et()) L();
        else if (m === "have" && c === 5) {
          let At = A(x);
          J();
          X(At && ot(At) ? "unwear" : "wear", {
            index: x,
          });
        } else
          m === "push" &&
            X("push", {
              item: v,
            }).then(() => {
              v = 0;
              nt();
            });
    }
  });
  p.addEventListener("input", (R) => {
    if (!R.target.matches(".col-find input")) return;
    T = R.target.value;
    let dt = p.querySelector(".col-tree");
    if (dt) {
      dt.innerHTML = ht(w?.rows || []);
      dt.scrollTop = 0;
    }
  });
  return {
    open() {
      s.hidden = false;
      y = "";
      $ = false;
      S = [];
      E = {};
      X("view");
    },
    refresh() {
      if (!s.hidden) {
        X("view");
      }
    },
    isOpen: () => !s.hidden,
    el: s,
  };
}
var wk = `
.jxls{flex:1;min-height:0;overflow:auto;overflow-x:hidden;overscroll-behavior:contain}
.ls{display:flex;flex-direction:column;gap:6px}
.ls-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.ls-tabs button,.ls-pick button{min-height:34px;padding:2px 4px;border:1px solid #33558f;border-radius:4px;background:linear-gradient(180deg,#183a73,#0b1f46);
  color:#cfdcf5;font:600 13px var(--lg-font);touch-action:manipulation}
.ls-tabs button.on{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05;box-shadow:0 0 8px rgba(233,196,106,.45)}
.ls-info{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;color:#8ea6cf;font:12px system-ui}.ls-info b{color:#e3ebfb;font-weight:600}
.ls-card{display:grid;grid-template-columns:1fr auto;gap:3px 8px;padding:7px 9px;border:1px solid #33558f;border-radius:6px;background:#0b1c3d}
.ls-card b{color:#f0cf7a;font:600 14px var(--lg-font)}.ls-card small{color:#8ea6cf;font:11px system-ui;text-align:right}
.ls-card .w{grid-column:1/-1}.ls-tag{margin-left:6px;padding:0 5px;border-radius:3px;background:#5a2b8f;color:#fff;font:700 10px/15px system-ui;vertical-align:2px}
.ls-bar{height:8px;border-radius:4px;background:#1a2c52;overflow:hidden}.ls-bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#4fb6ff,#7fe09a)}
.ls-empty{margin:10px 0;text-align:center;color:#9db3d9;font:13px/1.45 var(--lg-font)}
.ls-split{display:grid;grid-template-columns:minmax(120px,38%) 1fr;gap:6px;min-height:0}
.ls-list{display:flex;flex-direction:column;gap:3px;max-height:min(52dvh,360px);overflow:auto;overscroll-behavior:contain;padding-right:2px}
.ls-list h5{margin:4px 0 0;color:#8ea6cf;font:700 11px system-ui;border-bottom:1px solid #26406f}
.ls-list button{display:flex;align-items:center;gap:5px;min-height:34px;padding:2px 5px;border:1px solid #26406f;border-radius:4px;background:#071127;color:#e3ebfb;
  font:13px var(--lg-font);text-align:left;touch-action:manipulation}
.ls-list button img{width:26px;height:26px;object-fit:contain;flex:none}.ls-list button span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ls-list button i{color:#7fe09a;font:700 11px system-ui;font-style:normal}.ls-list button.no i{color:#ff8a76}
.ls-list button.on{border-color:#e9c46a;box-shadow:inset 0 0 0 1px #e9c46a}
.ls-detail{display:flex;flex-direction:column;gap:6px;min-width:0}
.ls-prod{display:flex;gap:8px;align-items:center;padding:6px;border:1px solid #33558f;border-radius:6px;background:radial-gradient(circle at 18% 50%,rgba(92,194,255,.16),transparent 60%),#060f23}
.ls-prod img{width:48px;height:48px;object-fit:contain;flex:none}.ls-prod b{display:block;color:#f0cf7a;font:600 15px var(--lg-font)}.ls-prod small{color:#9db3d9;font:12px system-ui}
.ls-mats{display:flex;gap:5px;flex-wrap:wrap}
.ls-mat{display:flex;align-items:center;gap:5px;min-width:0;padding:2px 6px 2px 2px;border:1px solid #33558f;border-radius:5px;background:#071127}
.ls-mat img{width:30px;height:30px;object-fit:contain}.ls-mat b{display:block;color:#e3ebfb;font:12px var(--lg-font);white-space:nowrap}
.ls-mat small{font:700 12px system-ui}.ls-mat.ok small{color:#7fe09a}.ls-mat.no{border-color:#8c3a32}.ls-mat.no small{color:#ff8a76}
.ls-kv{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 8px;padding:6px 8px;border:1px solid #33558f;border-radius:6px;background:#0b1c3d}
.ls-kv span{display:block;color:#8ea6cf;font:11px system-ui}.ls-kv b{color:#f3f0e0;font:600 13px var(--lg-font)}
.ls-count{display:flex;gap:6px;align-items:center;color:#cfdcf5;font:13px var(--lg-font)}
.ls-count button{width:34px;height:34px;border:1px solid #33558f;border-radius:4px;background:#0b1f46;color:#fff;font:700 16px system-ui}
.ls-count input{width:64px;height:34px;text-align:center;border:1px solid #33558f;border-radius:4px;background:#060f23;color:#fff;font:600 15px system-ui}
.ls-count small{color:#8ea6cf;font:11px system-ui}
.ls-pick{display:flex;gap:4px;flex-wrap:wrap}.ls-pick button{flex:1;min-width:30%}
.ls-pick button.on{border-color:#4fb6ff;color:#fff;box-shadow:inset 0 0 0 1px #4fb6ff,0 0 6px rgba(79,182,255,.45)}
.ls-pick button:disabled{opacity:.45}
.ls-sel{width:100%;min-height:34px;border:1px solid #33558f;border-radius:4px;background:#060f23;color:#e3ebfb;font:13px var(--lg-font)}
.ls-prog{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border:1px solid #e9c46a;border-radius:6px;background:#2b2108}
.ls-prog span{color:#f0cf7a;font:600 13px var(--lg-font);text-align:center}.ls-prog .ls-bar i{background:linear-gradient(90deg,#d79a2b,#ffe28a);transition:width .25s linear}
.ls-note{margin:0;text-align:center;color:#ffd23a;font:13px var(--lg-font)}
.ls-res{margin:0;padding:5px;border-radius:5px;text-align:center;font:700 13px var(--lg-font)}.ls-res.new{animation:lsIn .35s ease-out}
.ls-res.ok{color:#0e2a16;background:linear-gradient(180deg,#9fe8b3,#4fbf74)}.ls-res.no{color:#fff;background:linear-gradient(180deg,#b9493a,#7a2219)}
.ls-btns{display:flex;gap:10px}.ls-btns button{flex:1;min-height:42px;border:1px solid #33558f;border-radius:5px;background:linear-gradient(180deg,#183a73,#0b1f46);
  color:#fff;font:600 15px var(--lg-font);touch-action:manipulation}
.ls-btns .go{background:linear-gradient(180deg,#e9c46a,#a8741f);border-color:#f3dc9a;color:#2b1c05}.ls-btns button:disabled{opacity:.45}
/* Hợp thành (Chế tạo) */
.hc{display:flex;flex-direction:column;gap:6px;width:100%}
.hc-h{padding:3px 0;border:1px solid #616367;border-radius:3px;background:linear-gradient(180deg,#535559,#34363a);color:#f3f0e0;text-align:center;font:600 16px var(--lg-font);letter-spacing:.5px}
.hc-cols{display:flex;gap:8px;min-height:0}
.hc-tree{flex:1;min-width:0;height:min(330px,calc(100dvh - 240px));min-height:150px;overflow-y:auto;overscroll-behavior:contain;padding:3px;border:1px solid #616367;border-radius:3px;background:#131519;box-shadow:inset 0 0 10px rgba(0,0,0,.6);scrollbar-color:#818387 #24262a}
.hc-node{display:flex;align-items:center;gap:6px;width:100%;min-height:26px;padding:0 4px;border:0;background:none;color:#e9f3ec;font:600 14px var(--lg-font);text-align:left;cursor:pointer}
.hc-node i{width:14px;height:14px;border:1px solid #a9abaf;color:#e9f3ec;font:700 12px/12px system-ui;font-style:normal;text-align:center}
.hc-leaf{display:flex;align-items:center;gap:6px;width:100%;min-height:28px;padding:1px 6px 1px 24px;border:0;background:none;color:#ffd23a;font:14px var(--lg-font);text-align:left;cursor:pointer;touch-action:manipulation}
.hc-leaf img{width:22px;height:22px;object-fit:contain;flex:none}.hc-leaf span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hc-leaf small{color:#9fa1a5;font:11px system-ui}.hc-leaf.no{color:#b39a52}.hc-leaf:hover{background:#24262a}.hc-leaf.on{background:#3f4145;box-shadow:inset 0 0 0 1px #9fe0c1}
.hc-side{flex:1.15;display:flex;flex-direction:column;gap:6px;min-width:0}
.hc-exp,.hc-cnt{display:flex;align-items:baseline;gap:6px;white-space:nowrap;color:#e9f3ec;font:14px var(--lg-font)}.hc-exp b,.hc-cnt b{color:#ffd23a}
.hc-exp small,.hc-cnt small{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;color:#9fa1a5;font:11px system-ui;text-align:right}
.hc-req{display:flex;flex-direction:column}
.hc-tab{align-self:flex-start;padding:2px 14px;border:1px solid #616367;border-bottom:0;border-radius:4px 4px 0 0;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;font:600 13px var(--lg-font)}
.hc-box{display:flex;flex-wrap:wrap;gap:4px 18px;padding:7px 9px;border:1px solid #616367;border-radius:0 3px 3px 3px;background:#131519;color:#e9f3ec;font:14px var(--lg-font)}
.hc-box b{color:#ffd23a;font-weight:600}.hc-box b.ok{color:#7fe09a}.hc-box b.no{color:#ff8a76}
.hc-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
.hc-slot{position:relative;aspect-ratio:1;border:1px solid #3a1714;border-radius:3px;background:radial-gradient(circle at 50% 40%,#6b2724,#3e1513)}
.hc-slot img{width:100%;height:100%;object-fit:contain;padding:3px;box-sizing:border-box}
.hc-slot i{position:absolute;right:2px;bottom:0;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000}.hc-slot.ok i{color:#7fe09a}.hc-slot.no i{color:#ff8a76}
.hc-foot{display:flex;align-items:center;gap:6px}.hc-foot .sp{flex:1}
.hc-arrow{width:36px;height:30px;padding:0;border:1px solid #8a6a2a;border-radius:4px;background:linear-gradient(180deg,#f3d27a,#b8862c);color:#3a2205;font:700 14px system-ui;touch-action:manipulation}
.hc-arrow:disabled{opacity:.4}
.hc-go{min-width:110px;min-height:34px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;font:600 15px var(--lg-font);text-shadow:0 1px 2px #000;touch-action:manipulation}
.hc-go:disabled{opacity:.45}
@media (max-width:520px){.hc-cols{flex-direction:column}.hc-tree{flex:none;height:min(220px,30dvh)}}
@media (max-height:560px){.hc-h{display:none}.hc-tree{height:calc(100dvh - 150px);min-height:110px}.hc-slot{aspect-ratio:auto;height:min(40px,9dvh)}.hc-side{gap:4px}.hc-grid{gap:3px}.hc-box{padding:4px 8px}.hc-go{min-height:30px}}
@keyframes lsIn{from{opacity:0;transform:scale(.96)}}
@media (prefers-reduced-motion:reduce){.ls-res.new{animation:none}.ls-prog .ls-bar i{transition:none}}
@media (max-width:520px){.ls-split{grid-template-columns:1fr}.ls-list{max-height:28dvh}}
@media (max-height:560px){.ls-list{max-height:40dvh}.ls-prod img{width:36px;height:36px}.ls-btns button{min-height:36px}}
`;
var kk = [
  ["skills", "Kỹ năng"],
  ["craft", "Chế tạo"],
  ["gather", "Thu thập"],
];
var $k = ["Thu thập", "Sản xuất"];
var Tk = {
  LEVEL: "Cần đạt cấp 10",
  NOT_LEARNED: "Chưa học kỹ năng",
  WRONG_MAP: "Không thu thập được ở bản đồ này",
  TIER: "Cấp kỹ năng chưa đủ cho khu vực này",
  NO_SHENNONG: "Cần thời gian Thần Nông Đơn (dùng Thần Nông Đơn để nạp)",
};
var Ck = ["", "Tây Bắc", "Đông Bắc", "Tây Nam", "Đông Nam"];
function Sb({ send, getState, text, escape: e, icon, show, shown }) {
  let l = document.createElement("style");
  l.id = "ls-style";
  l.textContent = wk;
  document.head.appendChild(l);
  let d = document.createElement("div");
  d.className = "jxls";
  let s = new Set(),
    p = null,
    h = "",
    g = 0,
    u = 1,
    c = 0,
    m = 0,
    f = false,
    w = 0,
    x = false,
    b = 0,
    v = (q) => e(text(q || "")),
    y = (q) => {
      let N = q && icon(q);
      return N ? `<img src="${N}" alt="">` : "";
    },
    k = (q, N) => Promise.resolve(send(q, N));
  function C(q) {
    let N = q?.busy;
    if (!N) return "";
    let D = Date.now() + w,
      V = Math.max(
        0,
        Math.min(100, ((D - N.start) / Math.max(1, N.at - N.start)) * 100),
      ),
      ft = Math.max(0, Math.ceil((N.at - D) / 1e3));
    return `<div class="ls-prog"><span>${N.kind === "compose" ? `Đang chế tạo… ${ft}s` : `Đang thu thập… lần sau ${ft}s`}</span><div class="ls-bar"><i style="width:${V.toFixed(1)}%"></i></div></div>`;
  }
  function T(q) {
    let N = q?.last;
    if (!N) return "";
    let D = N.t !== b ? " new" : "";
    b = N.t;
    return N.kind === "compose"
      ? `<p class="ls-res${D} ${N.made ? "ok" : "no"}">${N.made ? `Chế tạo thành công ×${N.made}${N.second ? ` (${N.second} ra sản phẩm phụ)` : ""}` : "Chế tạo thất bại"}</p>`
      : `<p class="ls-res${D} ${N.item ? "ok" : "no"}">${N.item ? `Thu thập được ${v(N.item.name)} · +${N.exp} điểm` : "Lần này không thu thập được gì"}</p>`;
  }
  function $(q) {
    let N = q.skills || [];
    return N.length
      ? N.map(
          (
            D,
          ) => `<div class="ls-card"><b>${v(D.name)}${D.main ? '<span class="ls-tag">Chính</span>' : ""}</b><small>${$k[D.g]} · Cấp ${D.lv}/${D.max}</small>
      <div class="w ls-bar"><i style="width:${D.need ? Math.min(100, (D.exp / D.need) * 100).toFixed(1) : 100}%"></i></div>
      <small class="w" style="text-align:left">${D.lv >= D.max ? "Đã đạt cấp tối đa" : `Độ thuần thục ${D.exp}/${D.need}`}</small></div>`,
        ).join("")
      : '<p class="ls-empty">Chưa học kỹ năng sống nào. Từ cấp 10, hãy gặp Du Phương đại phu ở Thành Đô để tìm hiểu kỹ năng sống, rồi đến các sư phụ ở thành thị để học.</p>';
  }
  function M(q) {
    let N = q.recipes || [];
    if (!N.length)
      return '<div class="hc"><div class="hc-h">Hợp thành</div><p class="ls-empty">Chưa học phối chế nào. Học kỹ năng sản xuất và phối chế ở các sư phụ (Ngự Trù — nấu nướng, Du Phương đại phu — chế dược…).</p></div>';
    let D = new Map(
      (q.skills || []).filter((xt) => xt.g === 1).map((xt) => [xt.id, xt]),
    );
    if (!N.some((xt) => xt.id === g)) {
      g = N[0].id;
      u = 1;
    }
    let V = new Map();
    for (let xt of N) {
      let I = `${xt.belong}|${xt.type}`;
      if (!V.has(I)) {
        V.set(I, {
          label:
            text(xt.typeName) ||
            text(D.get(xt.belong)?.name || "") ||
            "Phối chế",
          list: [],
        });
      }
      V.get(I).list.push(xt);
    }
    let ft = [...V]
        .map(([xt, I]) => {
          let A = !s.has(xt);
          return (
            `<button type="button" class="hc-node" data-ls-fold="${xt}"><i>${A ? "−" : "+"}</i>${e(I.label)}</button>` +
            (A
              ? I.list
                  .sort((B, j) => B.level - j.level || B.id - j.id)
                  .map(
                    (B) =>
                      `<button type="button" data-ls-rec="${B.id}" class="hc-leaf${B.id === g ? " on" : ""}${B.can ? "" : " no"}" title="${v(B.product.name)}${B.second ? ` · ${B.second.rate}% ra ${v(B.second.name)}` : ""}">${y(B.product)}<span>${v(B.name)}</span><small>${B.level}</small></button>`,
                  )
                  .join("")
              : "")
          );
        })
        .join(""),
      Q = N.find((xt) => xt.id === g),
      busy = q.busy,
      lt = busy?.kind === "compose",
      jt = Math.max(0, q.multi ? Q.can : Math.min(1, Q.can));
    u = Math.max(jt ? 1 : 0, Math.min(u, jt));
    let _t = Math.max(1, u),
      st = Array.from(
        {
          length: Math.max(10, Math.ceil(Q.stuff.length / 5) * 5),
        },
        (xt, I) => {
          let A = Q.stuff[I];
          return A
            ? `<div class="hc-slot ${A.have >= A.n * _t ? "ok" : "no"}" title="${v(A.name)} ${A.have}/${A.n * _t}">${y(A)}<i>${A.have}/${A.n * _t}</i></div>`
            : '<div class="hc-slot"></div>';
        },
      ).join(""),
      ot = Q.tool
        ? `${v(Q.tool.name)} <b class="${Q.tool.have >= Q.tool.n ? "ok" : "no"}">${Q.tool.have >= Q.tool.n ? "Có" : "Chưa"}</b>`
        : "<b>Không cần</b>";
    return `<div class="hc"><div class="hc-h">Hợp thành</div>
      <div class="hc-cols"><div class="hc-tree">${ft}</div>
      <div class="hc-side"><div class="hc-exp">Nhận điểm: <b>${Q.exp}</b><small>${Q.secs}s / lần</small></div>
      <div class="hc-req"><span class="hc-tab">Yêu cầu</span><div class="hc-box"><span>Thể lực: <b>${Q.stamina || 0}</b></span><span>Công cụ: ${ot}</span></div></div>
      <div class="hc-cnt">Vật phẩm <b>${u}/${jt}</b>${q.multi ? "" : '<small title="Cơ quan nhân cho phép làm nhiều cái một lần">1 cái mỗi lần</small>'}</div>
      <div class="hc-grid">${st}</div>
      ${Q.learned ? (Q.can ? "" : '<p class="ls-note">Thiếu nguyên liệu, thể lực hoặc công cụ</p>') : '<p class="ls-note">Chưa học kỹ năng của phối chế này</p>'}
      <div class="hc-foot"><button type="button" class="hc-arrow" data-ls-n="-1" aria-label="Bớt" ${u > 1 ? "" : "disabled"}>◀</button><button type="button" class="hc-arrow" data-ls-n="1" aria-label="Thêm" ${u < jt ? "" : "disabled"}>▶</button>
        <span class="sp"></span>${lt ? '<button type="button" class="hc-go" data-ls-cancel>Hủy</button>' : `<button type="button" class="hc-go" data-ls-make ${Q.can && !busy && !f ? "" : "disabled"}>Chế tạo</button>`}</div></div></div></div>`;
  }
  function E(q) {
    let N = q.gather || [],
      V = `<div class="ls-info"><span>${q.spot ? `Khu ${Ck[q.spot.quarter]} · cấp khu vực ${q.spot.level}` : "Không phải khu thu thập"}</span><span>Thần Nông Đơn <b>${q.shennong} phút</b></span></div>`;
    if (!N.length)
      return (
        V +
        '<p class="ls-empty">Chưa học kỹ năng thu thập. Các sư phụ thu thập (Lâm Dược Sư, Lý Phong Thu, Đại Khoáng Công…) dạy kỹ năng và cho công cụ. Dùng công cụ ở khu thu thập để mở cửa sổ này.</p>'
      );
    if (!N.some((st) => st.id === c)) {
      c = (N.find((st) => !st.problem) || N[0]).id;
    }
    let ft = N.find((st) => st.id === c),
      busy = q.busy,
      X = busy?.kind === "gather";
    if (m && !ft.recipes.some((st) => st.id === m)) {
      m = 0;
    }
    let lt = `<div class="ls-pick">${N.map((st) => `<button type="button" data-ls-gs="${st.id}" class="${st.id === c ? "on" : ""}">${v(st.name)} ${st.lv}</button>`).join("")}</div>`,
      jt = ft.items.length
        ? `<div class="ls-mats">${ft.items.map((st) => `<div class="ls-mat ok">${y(st)}<span><b>${v(st.name)}</b></span></div>`).join("")}</div>`
        : "",
      _t = ft.recipes.length
        ? `<select class="ls-sel" data-ls-grec><option value="0">Thu thập ngẫu nhiên</option>${ft.recipes.map((st) => `<option value="${st.id}" ${st.id === m ? "selected" : ""}>Theo phối chế: ${v(st.name)}</option>`).join("")}</select>`
        : "";
    return `${V}${lt}<div class="ls-kv"><div><span>Cấp kỹ năng</span><b>${ft.lv}</b></div><div><span>Bậc</span><b>${ft.tier}</b></div><div><span>Mỗi lần</span><b>${ft.secs}s</b></div></div>
      ${jt}${_t}${ft.problem ? `<p class="ls-note">${e(Tk[ft.problem] || ft.why || ft.problem)}</p>` : ""}
      <div class="ls-btns">${X ? '<button type="button" data-ls-gstop>Ngừng thu thập</button>' : `<button type="button" class="go" data-ls-gstart ${ft.problem || busy || f ? "disabled" : ""}>Bắt đầu thu thập</button>`}</div>`;
  }
  function S() {
    let q = getState(),
      N = q?.lifeSkill;
    if (!shown()) return;
    if (!N?.tab) {
      if (h !== "wait") {
        h = "wait";
        d.innerHTML = '<p class="ls-empty">Đang mở kỹ năng sống…</p>';
      }
      return;
    }
    let D = JSON.stringify([
      N,
      g,
      u,
      c,
      m,
      f,
      [...s],
      !!icon({
        g: 2,
        d: 2,
        p: 7,
      }),
    ]);
    if (D === h) {
      let X = d.querySelector(".ls-prog");
      if (X && N.busy) {
        X.outerHTML = C(N);
      }
      return;
    }
    h = D;
    let V = kk
        .map(
          ([X, lt]) =>
            `<button type="button" data-ls-tab="${X}" class="${X === N.tab ? "on" : ""}">${lt}</button>`,
        )
        .join(""),
      ft = `<div class="ls-info"><span>Thể lực <b>${N.stamina[0]}/${N.stamina[1]}</b></span></div>`,
      Q = N.tab === "craft" ? M(N) : N.tab === "gather" ? E(N) : $(N);
    d.innerHTML = `<div class="ls"><div class="ls-tabs">${V}</div>${N.tab === "craft" ? ft : ""}${C(N)}${T(N)}${Q}</div>`;
  }
  d.addEventListener("click", (q) => {
    let N = q.target.closest(
      "[data-ls-tab],[data-ls-fold],[data-ls-rec],[data-ls-n],[data-ls-make],[data-ls-cancel],[data-ls-gs],[data-ls-gstart],[data-ls-gstop]",
    );
    if (!N) return;
    let dataset = N.dataset;
    if (dataset.lsTab) {
      send("lsOpen", {
        tab: dataset.lsTab,
      });
      return;
    }
    if (dataset.lsFold) {
      if (s.has(dataset.lsFold)) {
        s.delete(dataset.lsFold);
      } else {
        s.add(dataset.lsFold);
      }
      h = "";
      S();
      return;
    }
    if (dataset.lsRec) {
      g = +dataset.lsRec;
      u = 1;
      h = "";
      S();
      return;
    }
    if (dataset.lsN) {
      u += +dataset.lsN;
      h = "";
      S();
      return;
    }
    if (dataset.lsGs) {
      c = +dataset.lsGs;
      m = 0;
      h = "";
      S();
      return;
    }
    if (dataset.lsCancel !== void 0) {
      k("compose", {
        recipe: 0,
        count: 0,
      });
      return;
    }
    if (dataset.lsGstop !== void 0) {
      k("gather", {
        skill: 0,
        recipe: 0,
      });
      return;
    }
    if ((dataset.lsMake !== void 0 || dataset.lsGstart !== void 0) && !f) {
      f = true;
      h = "";
      S();
      (dataset.lsMake !== void 0
        ? k("compose", {
            recipe: g,
            count: u,
          })
        : k("gather", {
            skill: c,
            recipe: m,
          })
      ).finally(() => {
        f = false;
        h = "";
        S();
      });
    }
  });
  d.addEventListener("change", (q) => {
    if (q.target.matches("[data-ls-count]")) {
      u = Math.max(1, Math.trunc(+q.target.value) || 1);
      h = "";
      S();
    }
    if (q.target.matches("[data-ls-grec]")) {
      m = +q.target.value || 0;
      h = "";
      S();
    }
  });
  setInterval(() => {
    if (shown() && getState()?.lifeSkill?.busy) {
      S();
    }
  }, 250);
  function P(q) {
    let N = q?.lifeSkill;
    if (q?.time) {
      w = q.time - Date.now();
    }
    let D = N?.tab ? N.id : null;
    if (D !== p) {
      p = D;
      h = "";
      if (p && !shown()) {
        x = true;
        show(N.tab);
      }
    }
    S();
  }
  return {
    sync: P,
    el: d,
    open(q = getState()?.lifeSkill?.tab || "skills") {
      x = true;
      h = "";
      send("lsOpen", {
        tab: q,
      });
      S();
    },
    close() {
      if (x) {
        x = false;
        send("lsClose", {});
      }
    },
    render: () => {
      h = "";
      S();
    },
  };
}
var Mk = [
  "",
  "Thiếu Lâm",
  "Võ Đang",
  "Nga My",
  "Cái Bang",
  "Đường Môn",
  "Dương Môn",
  "Ngũ Độc",
  "Côn Lôn",
  "Minh Giáo",
  "Thúy Yên",
];
var Sk = "Chưa nhập môn";
var he =
  "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body :is(#jxteam, #win-body .tmw-panel)";
var Ak = `
/* shared with Bang hội / Hảo hữu (client/tong.js, client/social.js): kept as they were */
.tm-empty{padding:12px;text-align:center;color:#9fa1a5;font-size:13px}
.tm-check{display:flex;align-items:center;gap:8px;color:#e9f3ec;font:14px var(--lg-font);cursor:pointer;user-select:none}
.tm-check input{appearance:none;width:18px;height:18px;margin:0;border:1px solid #c9a24b;border-radius:2px;background:#2a0f0d;display:grid;place-items:center}
.tm-check input:checked{background:#a8261c}.tm-check input:checked::after{content:'✓';color:#ffe7a6;font:700 13px/1 system-ui}
.tm-check input:disabled{opacity:.45}
.tm-btn{min-height:32px;padding:0 10px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;
  font:600 14px var(--lg-font);text-shadow:0 1px 2px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;touch-action:manipulation}
.tm-btn:disabled{opacity:.4}
/* Quản lý đội ngũ */
#jxteam{left:50%;top:50%;transform:translate(-50%,-50%);width:min(660px,calc(100vw - 12px));height:min(640px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxteam .jxp-head{justify-content:flex-start;height:48px;padding:0 100px 0 14px}
#jxteam .jxp-head .help{position:absolute;right:52px;top:8px;display:flex;align-items:center;justify-content:center;padding:0}
#jxteam .jxp-body{display:grid;grid-template-columns:210px minmax(0,1fr);gap:12px;padding:14px;min-height:0}
.tmw-left{display:flex;flex-direction:column;gap:8px;padding:12px;min-height:0;min-width:0}
.tmw-nh{flex:none;display:flex;align-items:center;gap:8px}
.tmw-nh .tmw-ic{margin-left:auto}
.tmw-ic{display:flex;align-items:center;justify-content:center;flex:none}
.tmw-nlist{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:2px}
.tmw-near{display:flex;flex-direction:column;align-items:stretch;gap:1px;width:100%;flex:none;padding:8px 10px;text-align:left;touch-action:manipulation;cursor:pointer}
.tmw-near b,.tmw-near small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tmw-chk{flex:none;display:flex;align-items:center;gap:8px;cursor:pointer;user-select:none}
.tmw-main{flex:none;width:100%}
.tmw-right{display:flex;flex-direction:column;gap:10px;min-height:0;min-width:0}
.tmw-th{flex:none;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.tmw-mlist{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:6px}
.tmw-mem{flex:none;display:flex;align-items:center;gap:12px;padding:10px 12px}
.tmw-av{position:relative;flex:none;width:44px;height:44px}
.tmw-ini{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%}
.tmw-lv{position:absolute;left:-3px;bottom:-3px;min-width:22px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;text-align:center}
.tmw-mi{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.tmw-mn{display:flex;align-items:center;gap:8px;min-width:0}
.tmw-mn b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tmw-mn :is(.tmw-tag,small){flex:none}
.tmw-ms{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tmw-hp{height:6px;overflow:hidden}.tmw-hp i{display:block;height:100%}
.tmw-tools{display:flex;gap:6px;flex-wrap:wrap;margin-top:2px}
.tmw-slot{flex:1 0 30px;display:flex;align-items:center;padding:0 14px;box-sizing:border-box}
.tmw-foot{flex:none;display:flex;flex-direction:column;gap:8px;padding-top:4px}
.tmw-fr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tmw-fr .sp{flex:1}
.tmw-seg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:3px}
.tmw-panel .tmw-mlist{overflow:visible}
.tmw-panel .tmw-mem{margin-bottom:6px}
${he} .lg-well.tmw-left{background:#18191C!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;box-shadow:none!important}
${he} .tmw-sec{color:#8C9199;font:700 10.5px/1.4 var(--lg-font);letter-spacing:.06em;text-transform:uppercase}
${he} button{text-shadow:none!important;filter:none!important;font-family:var(--lg-font)!important}
${he} button.tmw-ic{width:28px!important;height:28px!important;min-width:0!important;min-height:0!important;padding:0!important;border:0!important;border-radius:8px!important;background:#2A2C30!important;
  box-shadow:none!important;color:#D5D8DD!important}
${he} button.tmw-ic:hover{background:#34373C!important}
${he} button.tmw-near{min-height:0!important;border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;color:#E8EAED!important;font:500 13px/18px var(--lg-font)!important}
${he} button.tmw-near:hover{background:rgba(255,255,255,.05)!important}
${he} button.tmw-near.on{background:#2A2C30!important;box-shadow:inset 0 0 0 1px #E6C27A!important;color:#F2F3F5!important}
${he} .tmw-near b{font-weight:500}
${he} .tmw-near small{color:#8C9199;font:400 11.5px/16px var(--lg-font);font-variant-numeric:tabular-nums}
${he} .tmw-near small .cap{color:#E6C27A}
${he} .tmw-empty{margin:0;padding:10px 4px;color:#8C9199;font:400 12px/18px var(--lg-font)}
${he} .tmw-chk{color:#B9BDC4;font:400 12px/18px var(--lg-font)}
${he} .tmw-chk input{width:16px;height:16px;margin:0;accent-color:#E6C27A}
${he} :is(.tmw-b,.tmw-bd,.go){height:32px!important;min-height:0!important;padding:0 12px!important;border-radius:8px!important;box-shadow:none!important;font:600 12.5px var(--lg-font)!important;white-space:nowrap}
${he} .tmw-b{border:1px solid rgba(255,255,255,.10)!important;background:#34373C!important;color:#F2F3F5!important;font-weight:500!important}
${he} .tmw-b:hover:not(:disabled){background:#3C3F45!important}
${he} .tmw-bd{border:1px solid rgba(229,84,75,.45)!important;background:rgba(229,84,75,.10)!important;color:#FF9B91!important}
${he} .tmw-bd:hover:not(:disabled){background:rgba(229,84,75,.18)!important}
${he} .go{border:1px solid #E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important}
${he} .go:hover:not(:disabled){background:rgba(230,194,122,.22)!important}
${he} .go:disabled{border-color:rgba(255,255,255,.10)!important;background:#2A2C30!important;color:#8C9199!important;opacity:1!important}
${he} .tmw-tools :is(.tmw-b,.tmw-bd){height:28px!important;padding:0 10px!important;font-size:12px!important}
${he} .tmw-tt{color:#F2F3F5;font:600 15px/1.3 var(--lg-font)}
${he} .tmw-sub{color:#B9BDC4;font:400 12px/1.3 var(--lg-font);font-variant-numeric:tabular-nums}
${he} .tmw-mem{border-radius:12px;background:#1F2124;border:1px solid rgba(255,255,255,.06);cursor:default}
${he} .tmw-mem.lead{border-color:rgba(230,194,122,.35)}
${he} .tmw-ini{background:#34373C;color:#D5D8DD;font:600 17px/1 var(--lg-font)}
${he} .tmw-ini.pic{background-color:#34373C;background-size:120%;background-position:50% 20%;background-repeat:no-repeat;color:transparent}
${he} .tmw-lv{background:#16171A;border:1.5px solid #8C9199;color:#D5D8DD;font:700 10.5px/15px var(--lg-font);font-variant-numeric:tabular-nums}
${he} .tmw-mem.lead .tmw-lv{border-color:#E6C27A;color:#E6C27A}
${he} .tmw-mn b{color:#F2F3F5;font:600 14px/1.3 var(--lg-font)}
${he} .tmw-tag{padding:1px 6px;border-radius:4px;background:#4A3A1A;color:#F2D9A6;font:700 10.5px/15px var(--lg-font)}
${he} .tmw-mn small{color:#8C9199;font:400 11.5px var(--lg-font)}
${he} .tmw-ms{color:#B9BDC4;font:400 12px/16px var(--lg-font)}
${he} .tmw-ms .dead{color:#FF9B91}
${he} .tmw-hp{border-radius:3px;background:#3A1A18}${he} .tmw-hp i{background:linear-gradient(#E35A50,#B9352D)}
${he} .tmw-slot{border:1px dashed rgba(255,255,255,.08);border-radius:10px;color:#8C9199;font:400 12px var(--lg-font)}
${he} .tmw-slot.first{border-color:rgba(255,255,255,.12)}
${he} .tmw-lbl{color:#B9BDC4;font:400 12px var(--lg-font)}
${he} .tmw-seg{border-radius:9px;background:#16171A}
${he} .tmw-seg button{height:28px!important;min-height:0!important;padding:0 6px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 12.5px var(--lg-font)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${he} .tmw-seg button:hover:not(:disabled){color:#F2F3F5!important;background:rgba(255,255,255,.05)!important}
${he} .tmw-seg button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
${he} .tmw-seg button:disabled{opacity:1!important;cursor:default}${he} .tmw-seg button:disabled:not(.on){color:#8C9199!important}
${he} :is(.tmw-nlist,.tmw-mlist){scrollbar-width:thin;scrollbar-color:#43464C transparent}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxteam .jxp-x{top:8px!important;right:10px!important;width:32px!important;height:32px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxteam .jxp-head .help{width:32px!important;height:32px!important;top:8px!important;right:52px!important;border:0!important;border-radius:8px!important;
  background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important}
@media (pointer:coarse){
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxteam :is(.jxp-x,.jxp-head .help){top:6px!important}
  html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxteam .jxp-head .help{right:54px!important}
  ${he} button.tmw-ic{width:36px!important;height:36px!important}
  ${he} :is(.tmw-b,.tmw-bd,.go){height:40px!important}${he} .tmw-tools :is(.tmw-b,.tmw-bd){height:36px!important}${he} .tmw-seg button{height:36px!important}
  .tmw-chk input{width:20px;height:20px}
}
@media (max-width:640px) and (orientation:portrait){
  /* stacked: one scrolling column, each block keeps its height */
  #jxteam{height:auto;max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxteam .jxp-body{display:flex;flex-direction:column;gap:12px;padding:10px;overflow-y:auto;min-height:0}
  #jxteam :is(.tmw-left,.tmw-right){flex:none}
  #jxteam .tmw-nlist{flex:none;max-height:28dvh}
  #jxteam .tmw-mlist{flex:none;overflow:visible}
  #jxteam .tmw-slot{flex:none;height:34px}#jxteam .tmw-slot:not(.first){display:none}
}
@media (max-height:500px){
  #jxteam{height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxteam .jxp-body{gap:10px;padding:8px 10px 10px}
  #jxteam .tmw-left{padding:8px;gap:6px}
  #jxteam .tmw-right{gap:6px}
  #jxteam .tmw-mem{padding:8px 10px;gap:10px}
  #jxteam .tmw-av{width:38px;height:38px}
  #jxteam .tmw-mi{gap:3px}
  #jxteam .tmw-slot{flex:none;height:30px}#jxteam .tmw-slot:not(.first){display:none}
  #jxteam .tmw-foot{gap:6px;padding-top:0}
}`;
var Ab = false;
var Nb = () => {
  if (Ab || typeof document === "undefined") return;
  Ab = true;
  let i = document.createElement("style");
  i.id = "team-panel-style";
  i.textContent = Ak;
  document.head.appendChild(i);
};
var Bk = (i) => Mk[i.faction] || (i.route || i.faction ? "" : Sk);
var Lk = (i) => [...String(i || "").trim()][0]?.toUpperCase() || "";
var zh = new Map();
function Nk(i) {
  if (!i) return "";
  let n = zh.get(i);
  if (n === void 0 && globalThis.stage?.avatarImage) {
    zh.set(i, "");
    Promise.resolve(globalThis.stage.avatarImage(i))
      .then((t) => {
        zh.set(i, t || "");
        if (t) {
          document
            .querySelectorAll(`.tmw-ini[data-type="${CSS.escape(i)}"]`)
            .forEach((e) => {
              e.style.backgroundImage = `url(${t})`;
              e.classList.add("pic");
            });
        }
      })
      .catch(() => {});
  }
  return n ? ` pic" style="background-image:url(${n})` : "";
}
function jb(i, n, t, e) {
  let o = i.zid === n.captain,
    a = i.zid === n.self,
    r = Math.max(0, Math.min(100, Number(i.hp) || 0)),
    l = [Bk(i), i.mapName || (i.map != null ? `bản đồ ${i.map}` : "")]
      .filter(Boolean)
      .map(t)
      .join(" · ");
  return (
    `<div class="tmw-mem${o ? " lead" : ""}" data-member="${i.zid}"><div class="tmw-av"><span class="tmw-ini${Nk(i.type)}" data-type="${t(i.type || "")}" aria-hidden="true">${t(Lk(i.name))}</span><span class="tmw-lv" title="Cấp ${i.level}">${i.level}</span></div><div class="tmw-mi"><div class="tmw-mn"><b title="${t(i.name)}">${t(i.name)}</b>${o ? '<span class="tmw-tag">Đội trưởng</span>' : ""}${a ? "<small>(bạn)</small>" : ""}</div><div class="tmw-ms">${l}${i.dead ? `${l ? " · " : ""}<span class="dead">trọng thương</span>` : ""}</div><div class="tmw-hp" role="img" aria-label="Sinh lực ${i.dead ? 0 : r}%" title="Sinh lực ${i.dead ? 0 : r}%"><i style="width:${i.dead ? 0 : r}%"></i></div>` +
    (e ? `<div class="tmw-tools">${e}</div>` : "") +
    "</div></div>"
  );
}
var Bb = (i) =>
  Array.from(
    {
      length: Math.max(0, i),
    },
    (n, t) =>
      `<div class="tmw-slot${t ? "" : " first"}" aria-hidden="true">${t ? "" : "Còn trống"}</div>`,
  ).join("");
var Eb = (i, n) => `${i.members.length} / 8${n ? " · bạn là đội trưởng" : ""}`;
var jk = [
  [0, "Tự do"],
  [2, "Luân phiên"],
  [3, "Tự nhặt"],
  [1, "Trưởng nhóm"],
];
var Lb =
  "Cột trái: người chơi quanh bạn (nút làm mới để cập nhật). Chọn một người rồi bấm Mời tổ đội, hoặc Xin gia nhập nếu họ đã có đội; chưa chọn ai thì Lập nhóm. Cột phải: đội của bạn; đội trưởng dùng Giao đội trưởng / Trục xuất dưới mỗi thành viên và chọn Cách thức nhặt. Đánh dấu Từ chối mọi lời mời để tự động từ chối lời mời tổ đội.";
var Ek =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><path d="M12 18h.01"/></svg>';
var Hk =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/></svg>';
function qb({ frame, send, getState, escape: e, toast }) {
  Nb();
  let a = frame("jxteam", "Quản lý đội ngũ"),
    r = a.querySelector(".jxp-body"),
    l = document.createElement("button");
  l.type = "button";
  l.className = "help";
  l.innerHTML = Ek;
  l.title = Lb;
  l.setAttribute("aria-label", "Trợ giúp");
  l.onclick = () => toast(Lb);
  a.querySelector(".jxp-head").appendChild(l);
  let d = [],
    s = null,
    p = null,
    h = "",
    g = false,
    u = () => {
      a.hidden = true;
      g = false;
    };
  a.querySelector(".jxp-x").onclick = u;
  let c = () => {
    d = getState()?.team?.nearby || [];
    if (!d.some((f) => f.zid === s)) {
      s = null;
    }
  };
  function m() {
    let f = getState();
    if (a.hidden || !f) return;
    let w = f.team || {},
      team = w.team,
      b = team?.self,
      v = !!team && team.captain === b;
    if (team && !team.members.some((E) => E.zid === p)) {
      p = null;
    }
    if (!team || !v) {
      g = false;
    }
    let y = JSON.stringify([team, w.refuse, d, s, p, g]);
    if (y === h) return;
    h = y;
    let k =
        d
          .map(
            (E) =>
              `<button type="button" class="tmw-near${E.zid === s ? " on" : ""}" data-near="${E.zid}" aria-pressed="${E.zid === s}"><b title="${e(E.name)}">${e(E.name)}</b><small>Cấp ${E.level}${E.team === "captain" ? ' · <span class="cap">đội trưởng</span>' : E.team ? " · có đội" : ""}</small></button>`,
          )
          .join("") || '<p class="tmw-empty">Không có ai quanh đây.</p>',
      C = d.find((E) => E.zid === s),
      T =
        C?.team && !team
          ? {
              act: "apply",
              label: "Xin gia nhập",
              on: true,
              title: "Xin gia nhập đội của người đã chọn",
            }
          : C
            ? {
                act: "build",
                label: "Mời tổ đội",
                on: !C.team && (!team || v),
                title: C.team
                  ? "Người này đã có đội"
                  : team && !v
                    ? "Chỉ đội trưởng mời được"
                    : "Mời người đã chọn vào đội",
              }
            : team
              ? {
                  act: "build",
                  label: "Mời tổ đội",
                  on: false,
                  title: "Chọn một người chơi quanh đây",
                }
              : {
                  act: "build",
                  label: "Lập nhóm",
                  on: true,
                  title: "Lập một đội mới",
                },
      $ = `<div class="tmw-left lg-well"><div class="tmw-nh"><span class="tmw-sec">Người chơi quanh đây</span><button type="button" class="tmw-ic" data-act="update" aria-label="Cập nhật" title="Cập nhật">${Hk}</button></div><div class="tmw-nlist">${k}</div><label class="tmw-chk"><input type="checkbox" data-refuse ${w.refuse ? "checked" : ""}>Từ chối mọi lời mời</label><button type="button" class="go tmw-main" data-act="${T.act}" ${T.on ? "" : "disabled"} title="${T.title}">${T.label}</button></div>`,
      M;
    if (!team)
      M = `<div class="tmw-th"><span class="tmw-tt">Tổ đội</span><span class="tmw-sub">Bạn chưa có tổ đội</span></div><div class="tmw-mlist"><p class="tmw-empty">Chọn người chơi quanh đây rồi bấm Mời tổ đội, hoặc bấm Lập nhóm để lập đội mới.</p>${Bb(8)}</div>`;
    else {
      let E = team.members
          .map((P) =>
            jb(
              P,
              team,
              e,
              v && P.zid !== b
                ? `<button type="button" class="tmw-b" data-act="appoint" data-zid="${P.zid}">Giao đội trưởng</button><button type="button" class="tmw-bd" data-act="kick" data-zid="${P.zid}">Trục xuất</button>`
                : "",
            ),
          )
          .join(""),
        S = team.loot ?? 3;
      M =
        `<div class="tmw-th"><span class="tmw-tt">Tổ đội</span><span class="tmw-sub">${Eb(team, v)}</span></div><div class="tmw-mlist">${E}${Bb(8 - team.members.length)}</div><div class="tmw-foot"><div class="tmw-fr"><span class="tmw-lbl">Cách thức nhặt</span><span class="sp"></span><button type="button" class="tmw-b" data-act="leave">Rời nhóm</button>` +
        (v
          ? `<button type="button" class="tmw-bd" data-act="disband">${g ? "Bấm lần nữa để giải tán" : "Giải tán"}</button>`
          : "") +
        `</div><div class="tmw-seg" role="group" aria-label="Cách thức nhặt">${jk.map(([P, q]) => `<button type="button" data-loot="${P}" class="${S === P ? "on" : ""}" aria-pressed="${S === P}" ${v ? "" : "disabled"} title="${v ? q : "Chỉ đội trưởng đổi được"}">${q}</button>`).join("")}</div></div>`;
    }
    r.innerHTML = $ + `<div class="tmw-right">${M}</div>`;
  }
  r.addEventListener("click", (f) => {
    let w = f.target.closest(
      "[data-near],[data-member],[data-act],[data-loot]",
    );
    if (!w) return;
    let dataset = w.dataset,
      b = getState(),
      v = b?.team?.team,
      y = dataset.zid !== void 0 ? Number(dataset.zid) : p;
    if (dataset.act !== "disband") {
      g = false;
    }
    if (dataset.near) {
      s = s === Number(dataset.near) ? null : Number(dataset.near);
    } else {
      if (dataset.member) {
        p = Number(dataset.member);
      } else {
        if (dataset.loot !== void 0) {
          send("teamLoot", {
            mode: Number(dataset.loot),
          });
        } else {
          if (dataset.act === "update") {
            c();
          } else {
            if (dataset.act === "build") {
              if (s != null) {
                send("teamInvite", {
                  target: s,
                });
              } else {
                send("teamCreate");
              }
            } else {
              if (dataset.act === "apply" && s != null) {
                send("teamInvite", {
                  target: s,
                });
              } else {
                if (dataset.act === "appoint" && y != null) {
                  send("teamLeader", {
                    target: y,
                  });
                } else {
                  if (dataset.act === "kick" && y != null) {
                    send("teamKick", {
                      target: y,
                    });
                  } else {
                    if (dataset.act === "leave" && v) {
                      send("teamLeave");
                    } else {
                      if (dataset.act === "disband" && v) {
                        if (g) {
                          g = false;
                          send("teamDisband");
                        } else {
                          g = true;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    h = "";
    m();
  });
  r.addEventListener("change", (f) => {
    if (f.target.dataset.refuse !== void 0) {
      send("teamRefuse", {
        refuse: f.target.checked,
      });
    }
    h = "";
    setTimeout(m, 0);
  });
  return {
    open(f = true) {
      if (f && !a.hidden) {
        u();
        return;
      }
      a.hidden = false;
      c();
      h = "";
      m();
    },
    close: u,
    render: m,
    isOpen: () => !a.hidden,
  };
}
var Hs = 35;
var qk = `
:root{--sa-t:env(safe-area-inset-top,0px);--sa-b:env(safe-area-inset-bottom,0px);--sa-l:env(safe-area-inset-left,0px);--sa-r:env(safe-area-inset-right,0px)}
.jxp{position:fixed;z-index:30;display:flex;flex-direction:column;background:linear-gradient(180deg,#424448,#2b2d31);border:2px solid #17191d;
  border-radius:10px;box-shadow:0 0 0 1px #818387 inset,0 10px 30px rgba(0,0,0,.6);color:#e9f3ec;font:14px/1.25 var(--lg-font)}
.jxp[hidden]{display:none!important}
.jxp-head{position:relative;display:flex;align-items:center;justify-content:center;height:40px;flex:none}
.jxp-head b{padding:2px 34px;border-radius:14px;background:linear-gradient(180deg,#535559,#34363a);box-shadow:0 0 0 1px #9fa1a5 inset;color:#f3f0e0;
  font:600 17px/26px var(--lg-font);letter-spacing:.5px}
.jxp-head b::before,.jxp-head b::after{content:'◇';margin:0 8px;color:#bfe0c9;font-size:11px;vertical-align:2px}
.jxp-x{position:absolute;right:6px;top:4px;width:34px;height:34px;padding:0;border:2px solid #d7efe3;border-radius:6px;transform:rotate(45deg);
  background:linear-gradient(135deg,#7dd6a8,#595b5f);color:#fff;font:700 18px/1 system-ui;box-shadow:0 2px 6px rgba(0,0,0,.5)}
.jxp-x span{display:block;transform:rotate(-45deg)}
.jxp-body{flex:1;min-height:0;display:flex;gap:8px;padding:6px 8px 8px}
.jxp-tabs{flex:none;width:96px;display:flex;flex-direction:column;gap:8px}
.jxp-tabs button{min-height:40px;padding:4px;border:1px solid #818387;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;
  font:600 15px var(--lg-font);text-shadow:0 1px 2px #000;box-shadow:inset 0 1px 0 rgba(255,255,255,.25);touch-action:manipulation}
.jxp-tabs button.on{background:linear-gradient(180deg,#9fe0c1,#64666a);border-color:#d7efe3;box-shadow:0 0 6px rgba(159,224,193,.6),inset 0 1px 0 rgba(255,255,255,.4)}
.jxp-tabs .sp{flex:1}
.jxp-pager{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:3px;border:1px solid #616367;border-radius:4px;background:#24262a}
.jxp-pager button{width:30px;height:30px;padding:0;border:1px solid #818387;border-radius:3px;background:#3f4145;color:#bfe0c9;font:700 14px system-ui}
.jxp-pager b{color:#fff;font:600 15px var(--lg-font)}
.jxp-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px}
.jxp-panel{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;border:1px solid #616367;border-radius:4px;background:#27292d;box-shadow:inset 0 0 10px rgba(0,0,0,.45)}
/* Cửa hiệu */
.jxp-grid{display:grid;grid-template-columns:repeat(5,var(--c));grid-auto-rows:var(--c);gap:4px;align-content:start}
.jxp-cell.jxp-empty{pointer-events:none;opacity:.45}
.jxp-pager b{white-space:nowrap;font-variant-numeric:tabular-nums}
/* Thinh 2026-11-05 (UI audit): on touch the two arrows, 17–20 px wide beside the page number, answer a touch about 44 px wide and 42 high: an unseen ::after reaches out to the window's edge and over the number, which takes no touch */
@media (pointer:coarse){.jxp-pager button{position:relative}.jxp-pager button::after{content:'';position:absolute;inset:-4px -16px -4px -11px}.jxp-pager button:last-child::after{inset:-4px -11px -4px -16px}}
.jxp-cell{position:relative;padding:2px;border:1px solid #3a1714;border-radius:3px;background:radial-gradient(circle at 50% 40%,#6b2724,#3e1513);cursor:pointer;touch-action:manipulation}
.jxp-cell img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.jxp-cell.on{outline:2px solid #ffd23a}
.jxp-cell i{position:absolute;right:2px;bottom:0;color:#fff;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.jxp-note{margin:auto;padding:16px;text-align:center;color:#bfe0c9}
.jxp-pop{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;width:min(270px,calc(100% - 20px));display:flex;flex-direction:column;gap:8px;padding:10px;
  border:2px solid #b8913a;border-radius:8px;background:linear-gradient(180deg,#34363a,#191b1f);box-shadow:0 8px 24px rgba(0,0,0,.65)}
.jxp-pop .h{display:flex;gap:8px;align-items:center}.jxp-pop .h img{width:44px;height:44px;object-fit:contain;border:1px solid #6b2724;background:#3e1513;border-radius:3px}
.jxp-pop .h b{color:#ffe7a6}.jxp-pop small{color:#bfe0c9}
.jxp-pop .q{display:flex;gap:6px}.jxp-pop input{flex:1;min-width:0;min-height:38px;text-align:center;font-size:17px;border:1px solid #a9abaf;border-radius:4px;background:#14161a;color:#fff}
.jxp-pop button{min-width:38px;min-height:38px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#515357,#2c2e32);color:#fff;font:700 14px system-ui}
.jxp-pop .go{flex:1;background:linear-gradient(180deg,#e9c46a,#a8741f);color:#2b1c05;border-color:#e4bd69}
/* Võ phái */
.jxp-title{display:flex;align-items:center;gap:8px;flex:none}
.jxp-title span{flex:1;padding:6px 10px;border:1px solid #616367;border-radius:3px;background:#24262a;color:#f3d27a;text-align:center;font:600 16px var(--lg-font)}
.jxp-title .ph{display:none}
.jxp-title img,.jxp-title .ph{width:52px;height:52px;flex:none;border:2px solid #616367;border-radius:4px;background:#17191d;object-fit:cover}
.jxp-sk{display:grid;grid-template-columns:repeat(auto-fill,52px);grid-auto-rows:auto;justify-content:center;gap:8px;padding:8px;flex:none;max-height:min(50%,260px);overflow:auto}
/* nothing picked yet: the grid takes the room and the help text shrinks to a note under it (UI audit U10) */
.jxp-sk.grow{flex:1 1 auto;max-height:none;min-height:120px}.jxp-help{flex:none}.jxp-help .jxp-desc{padding:8px 12px;font-size:13px;color:#c4c8ce}
.jxp-skg{grid-column:1/-1;align-self:end;color:#f3d27a;font:700 12px/16px system-ui;border-bottom:1px solid #616367;text-align:left}
.jxp-sk button{position:relative;width:52px;height:52px;padding:0;border:2px solid #616367;border-radius:50%;background:#17191d;overflow:hidden;touch-action:manipulation}
.jxp-sk button img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.jxp-sk button.new img{filter:grayscale(.85) brightness(.8)}
.jxp-sk button.on{border-color:#ffd23a;box-shadow:0 0 6px #ffd23a}
.jxp-sk button i{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.65);color:#f3d27a;font:700 10px/14px system-ui;font-style:normal}
.jxp-sk button em{position:absolute;right:6%;top:4%;color:#7fe09a;font:900 12px system-ui;font-style:normal;text-shadow:0 0 2px #000}
.jxp-desc{padding:14px 16px;white-space:pre-line;text-align:center;font:15px/1.5 var(--lg-font);color:#f5f5ee}
.jxp-desc b{color:#f3d27a}.jxp-desc .lv{color:#bfe0c9}
.jxp-acts{display:flex;justify-content:center;gap:8px;padding-top:10px}
.jxp-acts button{min-height:38px;padding:0 14px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;font:600 14px var(--lg-font)}
.jxp-acts button:disabled{opacity:.4}
/* Tăng cấp */
#jxenh{left:calc(6px + env(safe-area-inset-left,0px));top:calc(6px + env(safe-area-inset-top,0px));width:min(400px,calc(50vw - 12px));max-height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow:auto}
#jxenh .jxp-body{display:block}
#jxls{left:50%;top:calc(6px + env(safe-area-inset-top,0px));transform:translateX(-50%);width:min(560px,calc(100vw - 12px));max-height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow:auto}
.en{display:flex;flex-direction:column;gap:6px}
.en-slotwrap{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px;border:1px solid #616367;border-radius:4px;background:radial-gradient(circle,rgba(92,194,255,.12),transparent 70%)}
.en-slot{position:relative;width:clamp(64px,14dvh,96px);height:clamp(64px,14dvh,96px);padding:4px;border:2px solid #456aa6;border-radius:4px;background:#06102a;box-shadow:inset 0 0 14px rgba(0,0,0,.7)}
.en-slot img{width:100%;height:100%;object-fit:contain}.en-slot i{position:absolute;right:3px;top:1px;color:#ffd23a;font:700 13px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.en-name{color:#f0cf7a;font:600 14px var(--lg-font);text-align:center}
.en-worn{display:flex;align-items:center;gap:4px;flex-wrap:wrap;font-size:12px;color:#9db3d9}
.en-worn button{width:36px;height:36px;padding:1px;border:1px solid #33558f;border-radius:3px;background:#071127}.en-worn button.on{outline:2px solid #ffd23a}.en-worn img{width:100%;height:100%;object-fit:contain}
.en-sec{padding:6px 8px;border:1px solid #616367;border-radius:4px;background:#27292d}
.en-h{display:block;margin-bottom:4px;color:#e9f3ec}
.en-mats{display:flex;gap:6px;min-height:44px;padding:3px;border:1px solid #33558f;border-radius:3px;background:#071127}
.en-mat{position:relative;width:42px;height:42px}.en-mat img{width:100%;height:100%;object-fit:contain}.en-mat i{position:absolute;right:0;bottom:0;font:700 10px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
.en-mat.ok i{color:#7fe09a}.en-mat.no i{color:#ff7a66}
.en-r{display:flex;gap:8px;min-height:24px;align-items:center}.en-r span{flex:none;width:76px;color:#e9f3ec}.en-r b{color:#f0cf7a;font-weight:600}
.en-safe{display:flex;gap:6px;align-items:center;margin-top:4px;font-size:12px;color:#9db3d9}
.en-hint{margin:2px 0;text-align:center;color:#ffd23a}.en-res{margin:0;text-align:center;font-weight:700}.en-res.ok{color:#7fe09a}.en-res.no{color:#ff7a66}
.en-btns{display:flex;justify-content:space-between;gap:10px}.en-btns button{flex:1;max-width:140px;min-height:40px;border:1px solid #818387;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;font:600 15px var(--lg-font)}
.en-btns button:disabled{opacity:.45}
@media (max-height:560px){
  #jxenh .en-slotwrap{flex-direction:row;justify-content:center;padding:4px}#jxenh .en-slot{width:52px;height:52px}
  #jxenh .en-sec{padding:4px 8px}#jxenh .en-sec:has(.en-r){display:grid;grid-template-columns:1fr 1fr;column-gap:8px}#jxenh .en-r{min-height:20px;font-size:13px}#jxenh .en-r span{width:auto}
  #jxenh .en-safe{grid-column:1/-1}#jxenh .en-mats{min-height:40px}#jxenh .en-btns button{min-height:36px}#jxenh .en{gap:4px}
}
/* Bỏ vật phẩm */
#jxputin{left:calc(6px + env(safe-area-inset-left,0px));top:calc(6px + env(safe-area-inset-top,0px));width:min(400px,calc(50vw - 12px));max-height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow:auto}
#jxputin .jxp-body{display:block}
.pb-msg{margin:4px 2px;color:#e3ebfb;text-align:center;line-height:1.35}
.pb-slots{display:flex;flex-wrap:wrap;gap:6px}
.pb-slot{position:relative;width:52px;height:52px;padding:2px;border:2px solid #33558f;border-radius:4px;background:#06102a}
.pb-slot img{width:100%;height:100%;object-fit:contain}.pb-slot i{position:absolute;right:2px;bottom:0;color:#fff;font:700 11px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
@media (max-width:760px) and (orientation:portrait){#jxputin{left:6px;right:6px;width:auto;max-height:46dvh}}
/* Mật tịch tabs */
.bk{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:6px}
.bk-top{display:flex;flex-direction:column;align-items:center;gap:4px}
.bk-big{width:clamp(56px,12dvh,84px);height:clamp(56px,12dvh,84px);border:2px solid #456aa6;border-radius:4px;background:#06102a}.bk-big img{width:100%;height:100%;object-fit:contain}
.bk-top b{color:#f0cf7a;font:600 15px var(--lg-font)}
.bk-list{flex:1;min-height:60px;max-height:28dvh;overflow:auto;display:flex;flex-direction:column;gap:5px;padding:5px;border:1px solid #33558f;border-radius:4px;background:#060f23}
.bk-row{display:flex;align-items:center;gap:8px;min-height:50px;padding:4px;border:1px solid #1f3866;border-radius:3px;background:#0b1c3d;color:#e3ebfb;text-align:left;font:14px var(--lg-font)}
.bk-row.on{border-color:#4fb6ff;box-shadow:0 0 6px rgba(79,182,255,.5)}
.bk-ic{flex:none;width:44px;height:44px;border:1px solid #33558f;border-radius:3px;background:#071127}.bk-ic img{width:100%;height:100%;object-fit:contain}
.bk-nm small{display:block;color:#8ea6cf;font-size:11px}
.bk-foot{display:flex;align-items:center;gap:10px;padding:6px;border:1px solid #33558f;border-radius:4px;background:#060f23}
.bk-prog{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;color:#e3ebfb}.bk-prog small{color:#8ea6cf}
.bk-bar{height:10px;border-radius:2px;background:#0b1c3d;overflow:hidden}.bk-bar i{display:block;height:100%;background:linear-gradient(90deg,#2fae6a,#6fe07a)}
.bk-go{min-height:40px;padding:0 16px;border:1px solid #33558f;border-radius:4px;background:linear-gradient(180deg,#183a73,#0b1f46);color:#fff;font:600 15px var(--lg-font)}.bk-go:disabled{opacity:.45}
.bk-vals,.bk-app,.bk-skill{padding:5px 7px;border:1px solid #33558f;border-radius:4px;background:#060f23;color:#e3ebfb;font:13px var(--lg-font)}
.bk-vals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 10px}.bk-vals small,.bk-app>small{grid-column:1/-1;color:#8ea6cf;font-size:11px}
.bk-vals>span{min-width:0}.bk-vals>span>i{display:block;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bk-vals>span>em{display:block;font-style:normal;color:#9fd38a;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bk-app li b em{font-style:normal;font-weight:normal;color:#8ea6cf;font-size:11px;margin-left:6px}.bk-vals b,.bk-skill b{color:#f0cf7a}
.bk-app ul{margin:3px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:3px}
.bk-app li{padding:3px 5px;border:1px solid #1f3866;border-radius:3px;background:#0b1c3d}.bk-app li.free{color:#6f86b0;font-style:italic;font-size:12px}
.bk-app li small{display:block;color:#9fd38a;font-size:11px}
/* Placement */
#jxshop{left:calc(6px + env(safe-area-inset-left));top:6px;--c:clamp(30px,calc((100dvh - 120px) / 7.6),58px)}
#jxskill{left:50%;top:6px;transform:translateX(-50%);width:min(720px,calc(100vw - 12px));height:min(560px,calc(100dvh - 12px))}
@media (max-width:760px) and (orientation:portrait){
  #jxshop{left:6px;right:6px;top:6px;--c:clamp(30px,calc((100vw - 150px) / 5.3),56px)}
  #jxskill{height:auto;max-height:calc(100dvh - 12px);top:6px}
  .jxp-tabs{width:84px}.jxp-tabs button{font-size:13px}
}
/* Hành trang on phones / tablets (#fbag.bagm) */
#fbag.bagm{--b:clamp(28px,calc((100dvh - 180px) / 6.4),56px);background:linear-gradient(180deg,#424448,#2b2d31)!important;border:2px solid #17191d!important;
  box-shadow:0 0 0 1px #818387 inset,0 10px 30px rgba(0,0,0,.6);color:#e9f3ec;width:auto!important}
#fbag.bagm .win-head{justify-content:center;position:relative;background:none!important;border:0!important;min-height:0;padding:4px 44px!important}
#fbag.bagm .win-head b{padding:2px 34px;border-radius:14px;background:linear-gradient(180deg,#535559,#34363a);box-shadow:0 0 0 1px #9fa1a5 inset;color:#f3f0e0;font:600 17px/26px var(--lg-font)}
#fbag.bagm .win-head b::before,#fbag.bagm .win-head b::after{content:'◇';margin:0 8px;color:#bfe0c9;font-size:11px;vertical-align:2px}
#fbag.bagm .win-help{display:none}
html.server-hud #fbag.bagm .win-head [data-close]{position:absolute;right:6px;top:4px;width:34px!important;height:34px!important;min-width:0!important;min-height:0!important;padding:0!important;
  border:2px solid #d7efe3;border-radius:6px;transform:rotate(45deg);background:linear-gradient(135deg,#7dd6a8,#595b5f);color:#fff;font:700 0/1 system-ui!important}
html.server-hud #fbag.bagm .win-head [data-close]::after{content:'✕';display:block;transform:rotate(-45deg);font:700 18px/30px system-ui}
html.server-hud #fbag.bagm .fbody{padding:4px 8px 8px!important}
.bm{display:grid;grid-template-columns:auto auto auto;grid-template-areas:"grid pages menu" "foot foot foot";gap:6px}
.bm-grid{grid-area:grid;display:grid;grid-template-columns:repeat(5,var(--b));grid-auto-rows:var(--b);gap:3px;padding:3px;background:#24262a;border:1px solid #616367;border-radius:4px}
html.server-hud #fbag.bagm .bm-grid .jx-slot{width:var(--b)!important;height:var(--b)!important;min-width:0;border:1px solid #3a3c40;border-radius:2px;background:#2b2d31;box-shadow:inset 0 0 6px rgba(0,0,0,.5)}
#fbag.bagm .bm-grid .jx-slot.full{background:#34363a;border-color:#818387}
#fbag.bagm .bm-grid .jx-slot[data-sel]{outline:2px solid #ffd23a}
.bm-pages{grid-area:pages;display:flex;flex-direction:column;gap:6px;width:calc(var(--b) * .95)}
.bm-pages button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:2px;border:1px solid #616367;border-radius:4px;
  background:linear-gradient(180deg,#4f5155,#34363a);color:#fff;font:600 16px var(--lg-font)}
.bm-pages button.on{background:linear-gradient(180deg,#7fd0a6,#595b5f);border-color:#d7efe3}
.bm-pages i{font-style:normal;font-size:20px;filter:grayscale(.2)}
.bm-menu{grid-area:menu;display:flex;flex-direction:column;gap:5px;width:116px}
.bm-menu button{min-height:calc(var(--b) * .78);padding:2px 4px;border:1px solid #818387;border-radius:4px;background:linear-gradient(180deg,#727478,#3f4145);color:#fff;
  font:600 14px/1.1 var(--lg-font);text-shadow:0 1px 2px #000;touch-action:manipulation}
.bm-menu .bm-soon{opacity:.55}
.bm-menu .gold{background:linear-gradient(180deg,#f4c548,#b8781a);color:#3b2205;text-shadow:none;opacity:.7}
.bm-menu .silver{background:linear-gradient(180deg,#e8ecef,#9aa4ab);color:#2b2f33;text-shadow:none;opacity:.7}
.bm-sp{flex:1}
.bm-foot{grid-area:foot;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
.bm-foot span{grid-column:span 2;padding:3px 8px;border:1px solid #616367;border-radius:3px;background:#24262a;color:#fff;font:14px var(--lg-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-foot span:nth-child(-n+2){grid-column:span 3}
.bm-foot i{font-style:normal;margin-right:6px;color:#bfe0c9;font:700 11px system-ui}
.bm-foot .dim{color:#a9abaf}
@media (max-height:560px) and (orientation:landscape) and (pointer:coarse){
  .bm-foot{grid-template-columns:auto auto repeat(3,minmax(0,1fr))}.bm-foot span,.bm-foot span:nth-child(-n+2){grid-column:auto;font-size:12px;padding:2px 6px}
}
/* iPhone notch / Dynamic Island / home bar: keep every game window inside the safe area. */
#jxshop{top:calc(6px + var(--sa-t));left:calc(6px + var(--sa-l));max-height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))}
#jxskill{top:calc(6px + var(--sa-t));height:min(560px,calc(100dvh - 12px - var(--sa-t) - var(--sa-b)));width:min(720px,calc(100vw - 12px - var(--sa-l) - var(--sa-r)))}
@media (max-width:760px) and (orientation:portrait){
  #jxshop{left:calc(6px + var(--sa-l));right:calc(6px + var(--sa-r))}
  #jxskill{height:auto;max-height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))}
  html.server-hud #fbag.bagm{top:calc(6px + var(--sa-t))!important;max-height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))!important;overflow:auto}
  #jxenh{left:calc(6px + var(--sa-l,0px));right:calc(6px + var(--sa-r,0px));width:auto;max-height:calc(48dvh - var(--sa-t,0px))}
  #jxenh .en-slotwrap{flex-direction:row;justify-content:center;padding:6px}#jxenh .en-slot{width:56px;height:56px}
  #jxenh .en-sec:nth-of-type(2){display:grid;grid-template-columns:1fr 1fr;column-gap:8px}#jxenh .en-r span{width:auto}#jxenh .en-safe{grid-column:1/-1}
  html.server-hud body.jxenh-open #fbag.bagm{top:auto!important;bottom:calc(6px + var(--sa-b,0px))!important;max-height:calc(52dvh - 18px - var(--sa-b,0px))!important;overflow:auto}
  html.server-hud body.jxshop-open #fbag.bagm{top:auto!important;bottom:calc(6px + var(--sa-b))!important;max-height:calc(100dvh - 330px - var(--sa-t) - var(--sa-b))!important}
  html.server-hud #fchar.pcm{top:calc(6px + var(--sa-t))!important}
}
@media (orientation:landscape) and (pointer:coarse){
  html.server-hud #fbag.bagm{right:calc(6px + var(--sa-r))!important;top:calc(6px + var(--sa-t))!important;max-height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))!important}
  html.server-hud #fchar.pcm{left:calc(6px + var(--sa-l))!important}
}
/* Phone held sideways with the shop open: both windows side by side inside the safe area. */
@media (orientation:landscape) and (pointer:coarse) and (max-height:560px){
  body.jxshop-open #jxshop{--c:clamp(26px,calc((100dvh - 150px - var(--sa-t) - var(--sa-b)) / 8),46px)}
  body.jxshop-open #jxshop .jxp-tabs{width:78px}body.jxshop-open #jxshop .jxp-tabs button{font-size:13px;min-height:34px}
  html.server-hud body.jxshop-open #fbag.bagm{--b:clamp(24px,calc((100dvh - 190px - var(--sa-t) - var(--sa-b)) / 6.4),48px)}
  body.jxshop-open #fbag.bagm .bm-menu{width:96px}body.jxshop-open #fbag.bagm .bm-menu button{font-size:12px}
}
#itemtip .tip-acts{display:flex;gap:6px;margin-top:8px}
#itemtip .tip-acts button{flex:1;min-height:36px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#515357,#2c2e32);color:#fff;font:600 13px system-ui}
#itemtip .tip-acts button:disabled{opacity:.4}
@media (max-width:760px) and (orientation:portrait){
  #fbag.bagm{--b:clamp(28px,calc((100vw - 190px) / 5.4),52px)}
  html.server-hud #fbag.bagm{inset:auto calc(6px + var(--sa-r)) auto calc(6px + var(--sa-l))!important;top:calc(6px + var(--sa-t))!important;height:auto!important;max-height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))!important;border-radius:10px!important}
  .bm-menu{width:92px}.bm-menu button{font-size:12px}
  .bm-foot span{font-size:12px}
  html.server-hud body.jxshop-open #fbag.bagm{top:auto!important;bottom:calc(6px + var(--sa-b))!important;max-height:calc(100dvh - 330px - var(--sa-t) - var(--sa-b))!important;overflow:auto}
  /* Thinh 2026-11-05 (UI audit): the shop stops 6 px above the bag under it. The bag has at most 100dvh − 330px, so the shop keeps 312 px, or whatever a tall screen leaves over the bag's 409 px;
     they overlapped by 12 px on 390 × 844 and by about 100 px once the iPhone's top and bottom insets are counted */
  body.jxshop-open #jxshop{max-height:max(312px,calc(100dvh - 427px - var(--sa-t) - var(--sa-b)))!important;overflow:auto}
}
/* Cửa hiệu laid out as the PC's npc买卖界面.ini (Thinh 2026-11-13: "Ui điện thoại nằm ngang mở cửa hiệu khá nhỏ … làm lại UI
   cửa tiệm"): the wares on top, the page arrows bottom left and Sửa · Giám định · Mua · Bán bottom right (the PC's
   RepairBtn, JudgeBtn, BuyBtn, SellBtn) in place of the column of tabs, so the cells take the whole width. 5 × 7 as the PC
   on a desktop and a tablet; 7 × 5 on a phone, where height is short: held sideways the shop was a quarter of the screen
   with 30 px cells, now about half with 50 px ones beside the bag. One size for every tab (Sửa was wider than Mua). */
#jxshop{--cols:5;--rows:7;--c:clamp(30px,calc((100dvh - 150px - var(--sa-t) - var(--sa-b)) / 7.4),64px)}
#jxshop .jxp-body{flex-direction:column;gap:8px}
#jxshop .jxp-main{flex:none;align-items:center}
#jxshop .jxp-grid{grid-template-columns:repeat(var(--cols),var(--c));grid-auto-rows:var(--c)}
#jxshop .sh-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:330px}
#jxshop#jxshop .sh-modes{width:auto;flex-direction:row;gap:2px}
#jxshop .sh-modes button{min-height:34px;padding:0 10px;white-space:nowrap}
html[data-input="touch"] #jxshop .sh-modes button{min-height:40px}
#jxshop#jxshop .sv{width:max(calc(var(--c) * var(--cols) + (var(--cols) - 1) * 4px),330px);height:calc(var(--c) * var(--rows) + (var(--rows) - 1) * 4px)}
html[data-layout="phone-portrait"] body #jxshop#jxshop,html[data-layout="phone-landscape"] body #jxshop#jxshop{--cols:7;--rows:5}
html[data-layout="phone-portrait"] body.jxshop-open #jxshop#jxshop{--c:clamp(30px,calc((100vw - 54px - var(--sa-l) - var(--sa-r)) / 7),56px)}
html[data-layout="phone-landscape"] body #jxshop#jxshop{--c:clamp(30px,min(calc((100dvh - 136px - var(--sa-t) - var(--sa-b)) / 5),calc((100vw - 480px - var(--sa-l) - var(--sa-r)) / 7)),56px)}
html[data-layout^="phone"] #jxshop .sh-foot{min-width:0}
/* the buy box as the PC's 购买小界面.ini: the ware's name, "Chọn" with − and +, the price of all of them (it was the price
   of one, and the box's coins were drawn 44 px wide in red frames: the picture rule took every image), "Nặng", Mua / Hủy bỏ */
#jxshop .jxp-pop .h img{width:auto;height:auto;border:0;background:none}
#jxshop .jxp-pop .h img.it{width:44px;height:44px;object-fit:contain;box-sizing:border-box;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#2A2C30}
#jxshop .sh-buy{width:min(300px,calc(100% - 20px));gap:8px}
#jxshop .sh-buy .h small{display:block;color:#8C9199;font:500 11px var(--lg-font)}
#jxshop .sh-buy .h b{font:600 15px/1.3 var(--lg-font)}
#jxshop .sh-row{display:flex;align-items:center;gap:10px;min-height:34px;padding:0 10px;border-radius:8px;background:#18191C;color:#F2F3F5;font:600 13px var(--lg-font)}
#jxshop .sh-row.c{padding:3px 3px 3px 10px}
#jxshop .sh-row > span:first-child{flex:none;width:42px;color:#B9BDC4;font-weight:500}
#jxshop .sh-row .q{flex:1}
#jxshop .sh-row .mny img{height:14px}
#jxshop .sh-row .bad{color:#F0A08A}
html[data-input="touch"] #jxshop .jxp-pop :is(button,input){min-height:40px}
html[data-input="touch"] #jxshop .jxp-pop .q button{min-width:44px}
html[data-input="touch"] #jxshop .sh-foot .jxp-pager button{width:40px;height:40px}
/* Desktop shop cells match the compact inventory grid, including its window scale. */
@media (pointer:fine) and (min-width:1000px) {
  html body #jxshop { --c:40px !important; right:auto !important; width:max-content !important;
    max-width:calc(100vw - 24px) !important; transform:scale(calc(var(--jx-ui, 1) * .8)) !important; transform-origin:0 0; }
  html body #jxshop .jxp-grid { grid-template-columns:repeat(5,40px) !important; grid-auto-rows:40px !important; gap:4px !important; justify-content:center; }
  html body #jxshop .jxp-cell { width:40px !important; height:40px !important; min-width:0 !important; min-height:0 !important; box-sizing:border-box; padding:2px; }
  html body #jxshop .jxp-cell img { width:34px !important; height:34px !important; object-fit:contain; }
}

/* Desktop shop and inventory share readable 56px item cells at the normal window scale. */
@media (pointer:fine) and (min-width:1000px) {
  html body #jxshop { --c:56px !important; right:auto !important; width:max-content !important;
    max-width:calc(100vw - 24px) !important; transform:scale(var(--jx-ui, 1)) !important; transform-origin:0 0; }
  html body #jxshop .jxp-grid { grid-template-columns:repeat(5,var(--c)) !important; grid-auto-rows:var(--c) !important; gap:4px !important; justify-content:center; }
  html body #jxshop .jxp-cell { width:var(--c) !important; height:var(--c) !important; min-width:0 !important; min-height:0 !important; box-sizing:border-box; padding:2px; }
  html body #jxshop .jxp-cell img { width:100% !important; height:100% !important; object-fit:contain; }
}
`;
function createItemPanels({
  send,
  sendRaw = send,
  getState,
  text,
  escape: o,
  toast,
  openBag,
  openLooks,
  skillInfo,
  skillModel,
  openAddonSkill,
  api,
  itemTip,
  hideTip,
}) {
  installMoneyStyles();
  let c = document.createElement("style");
  c.id = "jxp-style";
  c.textContent = qk;
  document.head.appendChild(c);
  vr.then(() => {
    M = E = "";
    q();
  });
  let m = (bt) => {
      let Lt = bt && Pi[`${bt.g},${bt.d},${bt.p}`];
      return Lt ? Fo(Lt) : "";
    },
    f = (bt, Lt) => {
      let sn = document.createElement("section");
      sn.id = bt;
      sn.className = "jxp";
      sn.hidden = true;
      sn.innerHTML = `<div class="jxp-head"><b>${Lt}</b><button type="button" class="jxp-x" aria-label="Đóng"><span>✕</span></button></div><div class="jxp-body"></div>`;
      for (let An of [
        "pointerdown",
        "pointerup",
        "pointermove",
        "touchstart",
        "touchend",
        "mousedown",
        "dblclick",
        "wheel",
      ])
        sn.addEventListener(An, (ce) => ce.stopPropagation());
      document.body.appendChild(sn);
      return sn;
    },
    w = f("jxshop", "Cửa hiệu"),
    x = w.querySelector(".jxp-body");
  x.innerHTML =
    '<div class="jxp-main"></div><div class="sh-foot"></div><div style="display:contents"></div>';
  let [b, v, y] = x.children,
    k = null,
    C = "buy",
    T = 0,
    $ = -1,
    M = "",
    E = "",
    S = () => {
      w.hidden = true;
      hideTip?.();
      document.body.classList.remove("jxshop-open");
    };
  w.querySelector(".jxp-x").onclick = S;
  let P = zf({
    send: sendRaw,
    getState,
    text,
    escape: o,
    icon: m,
    toast,
    redraw: () => {
      M = "";
      q();
    },
  });
  function q() {
    let bt = getState();
    if (w.hidden || !bt) return;
    let Lt = C === "buy",
      sn = C === "sell",
      An = Lt ? bt.shop?.items || [] : sn ? bt.inventory : [],
      ce = Math.max(1, Math.ceil(An.length / Hs));
    T = Math.min(T, ce - 1);
    let le = T * Hs,
      St = An.slice(le, le + Hs),
      gt = sn ? An.find((Vt) => Vt.idx === $) : An[$];
    if (sn && !gt) {
      $ = -1;
    }
    let It = St.map((Vt) => [Vt.idx, Vt.g, Vt.d, Vt.p, Vt.n]),
      Ut = gt && [
        gt.idx,
        gt.g,
        gt.d,
        gt.p,
        gt.name,
        gt.n,
        gt.price,
        gt.tip?.facts?.weight,
        Lt ? bt.player.cash : null,
      ],
      Xt = JSON.stringify([C, T, It, P.key(C, bt)]),
      un = JSON.stringify([Xt, ce, $, Ut]);
    if (un === M) return;
    M = un;
    w.dataset.tab = C;
    let hn = (Vt, En) =>
      `<button type="button" data-st="${Vt}" class="${C === Vt ? "on" : ""}">${En}</button>`;
    if (Xt !== E)
      if (
        ((E = Xt), Lt && Cs(An.slice(le + Hs, le + 2 * Hs).map(m)), Lt || sn)
      ) {
        if (sn) {
          let Kn = new Set(St.map((Qn) => String(Qn.idx)));
          for (let Qn of b.querySelectorAll('[id^="jxshop-sell-"]'))
            Kn.has(Qn.dataset.si) || Qn.remove();
        }
        let Vt = St.map((Kn, Qn) => {
            let Ke = le + Qn,
              Te = m(Kn),
              ii = sn ? Number(Kn.idx) : Ke;
            return `<button type="button" id="jxshop-${sn ? `sell-${ii}` : `buy-${ii}`}" class="jxp-cell" data-si="${ii}" data-itip="${sn ? ii : `s:${Ke}`}">${Te ? `<img src="${Te}" alt="" decoding="async">` : ""}${Kn.n > 1 ? `<i>${Kn.n}</i>` : ""}</button>`;
          }).join(""),
          En =
            '<span class="jxp-cell jxp-empty" aria-hidden="true"></span>'.repeat(
              Hs - St.length,
            );
        Fi(
          b,
          `<div class="jxp-grid">${Vt ? Vt + En : `<p class="jxp-note" style="grid-column:1/-1">${sn ? "Hành trang trống." : "Cửa hàng không có hàng."}</p>`}</div>`,
        );
      } else (Fi(b, P.body(C, bt)), C === "repair" && P.restoreScroll(b));
    b.querySelector(".jxp-cell.on")?.classList.remove("on");
    if (gt) {
      b.querySelector(`[data-si="${$}"]`)?.classList.add("on");
    }
    Fi(
      v,
      `<div class="jxp-pager"><button type="button" data-sp="-1" aria-label="Trang trước">◀</button><b>${T + 1} / ${ce}</b><button type="button" data-sp="1" aria-label="Trang sau">▶</button></div>
      <div class="jxp-tabs sh-modes">${hn("repair", "Sửa")}${hn("appraise", "Giám định")}${hn("buy", "Mua")}${hn("sell", "Bán")}</div>`,
    );
    Fi(y, gt ? V(gt, bt) : P.question(C, bt));
    if (Lt && gt) {
      D();
    }
  }
  let N = (bt) => (Math.round(bt * 10) / 10).toLocaleString("vi-VN"),
    D = () => {
      let bt = x.querySelector(".sh-buy");
      if (!bt) return;
      let Lt = Math.max(
          1,
          Math.min(
            99,
            Math.floor(Number(bt.querySelector("input").value)) || 1,
          ),
        ),
        sn = Number(bt.dataset.price) * Lt,
        An = bt.querySelector(".sh-total");
      An.innerHTML = renderMoney(sn);
      An.classList.toggle("bad", sn > Number(bt.dataset.cash));
      let ce = bt.querySelector(".sh-wt");
      if (ce) {
        ce.textContent = N(Number(bt.dataset.wt) * Lt);
      }
    };
  x.addEventListener("input", (bt) => {
    if (bt.target.closest(".sh-buy")) {
      D();
    }
  });
  function V(bt, Lt) {
    let sn = o(text(bt.name)),
      An = m(bt);
    if (C === "buy") {
      let ce = Number(bt.tip?.facts?.weight) || 0;
      return (
        `<div id="jxshop-buy-pop-${$}" class="jxp-pop sh-buy" data-price="${Number(bt.price) || 0}" data-wt="${ce}" data-cash="${Number(Lt.player.cash) || 0}"><div class="h">${An ? `<img class="it" src="${An}" alt="">` : ""}<div><small>Tên vật phẩm</small><b>${sn}</b></div></div><div class="sh-row c"><span>Chọn</span><div class="q"><button type="button" data-q="-" aria-label="Bớt">−</button><input type="number" inputmode="numeric" min="1" max="99" value="1" aria-label="Số lượng"><button type="button" data-q="+" aria-label="Thêm">+</button></div></div><div class="sh-row"><span>Giá</span><span class="sh-total">${renderMoney(bt.price)}</span></div>` +
        (ce
          ? `<div class="sh-row"><span>Nặng</span><span class="sh-wt">${N(ce)}</span></div>`
          : "") +
        '<div class="q"><button type="button" data-q="x">Hủy bỏ</button><button type="button" class="go" data-q="buy">Mua</button></div></div>'
      );
    }
    return `<div class="jxp-pop"><div class="h">${An ? `<img class="it" src="${An}" alt="">` : ""}<div><b>${sn}</b>${bt.n > 1 ? ` x${bt.n}` : ""}<br><small>Bán cho cửa hàng?</small></div></div><div class="q"><button type="button" data-q="x">Hủy bỏ</button><button type="button" class="go" data-q="sell">Bán</button></div></div>`;
  }
  let ft = false;
  x.addEventListener("pointerdown", (bt) => {
    ft = bt.pointerType !== "mouse";
  });
  let Q = () => {
    let bt = getState(),
      Lt =
        C === "buy"
          ? bt?.shop?.items?.[$]
          : bt?.inventory?.find((ce) => ce.idx === $),
      sn =
        C === "buy"
          ? Lt?.tip && {
              ...Lt.tip,
              shopBuy: Lt.price,
            }
          : Lt,
      An = x.querySelector(`[data-si="${$}"]`);
    if (sn && An) {
      itemTip?.(sn, An);
    } else {
      hideTip?.();
    }
  };
  x.addEventListener("click", (bt) => {
    let Lt = bt.target.closest(
      "[data-st],[data-sp],[data-si],[data-q],[data-sv]",
    );
    if (!Lt) return;
    if (ft && !Lt.dataset.si && !Lt.dataset.q?.match(/^[+-]$/)) {
      hideTip?.();
    }
    let dataset = Lt.dataset,
      An = getState();
    if (dataset.sv) P.click(Lt);
    else if (dataset.st) ((C = dataset.st), (T = 0), ($ = -1), P.reset());
    else if (dataset.sp) T = Math.max(0, T + Number(dataset.sp));
    else if (dataset.si) $ = Number(dataset.si);
    else if (dataset.q === "x") $ = -1;
    else if (dataset.q === "+" || dataset.q === "-") {
      let ce = x.querySelector(".jxp-pop input");
      ce.value = Math.max(
        1,
        Math.min(99, (Number(ce.value) || 1) + (dataset.q === "+" ? 1 : -1)),
      );
      D();
      return;
    } else if (dataset.q === "buy" && An.shop) {
      let ce = Math.floor(Number(x.querySelector(".jxp-pop input").value));
      if (!(ce >= 1 && ce <= 99)) {
        toast("Số lượng từ 1 đến 99");
        return;
      }
      send("buy", {
        shop: An.shop.id,
        item: $,
        count: ce,
      });
      $ = -1;
    } else if (dataset.q === "sell") {
      let ce = An.inventory.find((le) => le.idx === $);
      if (ce) {
        send("sell", {
          item: ce.idx,
        });
      }
      $ = -1;
    }
    M = "";
    q();
    if (dataset.si && ft) {
      Q();
    }
  });
  function X(bt) {
    let Lt = bt.shop?.id || null;
    if (Lt === k) return q();
    k = Lt;
    M = "";
    $ = -1;
    T = 0;
    C = "buy";
    P.reset();
    if (!Lt) {
      S();
      return;
    }
    w.hidden = false;
    document.body.classList.add("jxshop-open");
    q();
    openBag?.();
  }
  let lt = Sb({
      send,
      getState,
      text,
      escape: o,
      icon: m,
      show: (bt) => O(bt),
      shown: () => !jt.hidden && ot === "life",
    }),
    jt = f("jxskill", "Võ công"),
    _t = jt.querySelector(".jxp-body");
  jt.querySelector(".jxp-head > b").insertAdjacentHTML(
    "afterend",
    '<span class="jxsk-key">F5</span><div class="jxsk-seg" role="tablist" aria-label="Loại kỹ năng"></div>',
  );
  let st = jt.querySelector(".jxsk-seg");
  if (!document.getElementById("jxskill-style")) {
    let bt = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxskill.jxp",
      Lt = document.createElement("style");
    Lt.id = "jxskill-style";
    Lt.textContent = `
${bt}{width:min(1040px,calc(100vw - 12px - var(--sa-l) - var(--sa-r)))!important;height:min(720px,calc(100dvh - 12px - var(--sa-t) - var(--sa-b)))!important;max-height:none!important;
  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#F2F3F5!important}
${bt} .jxp-head{height:48px!important;justify-content:flex-start!important;gap:10px;padding:0 54px 0 16px!important;border-radius:16px 16px 0 0!important}
${bt} .jxp-head>b{flex:none;white-space:nowrap}
${bt} .jxsk-key{flex:none;font:500 12px/1 var(--lg-font)!important;color:#8C9199!important}
${bt} .jxsk-seg{display:flex;gap:2px;min-width:0;margin-left:8px;padding:3px;border-radius:9px;background:#16171A;overflow-x:auto;scrollbar-width:none}
${bt} .jxsk-seg::-webkit-scrollbar{display:none}
${bt} .jxsk-seg button{flex:none;height:28px!important;min-height:0!important;padding:0 12px!important;border:0!important;border-radius:7px!important;background:transparent!important;box-shadow:none!important;
  color:#B9BDC4!important;font:500 12.5px/28px var(--lg-font)!important;white-space:nowrap;filter:none!important;transform:none!important}
${bt} .jxsk-seg button:hover{color:#F2F3F5!important}
${bt} .jxsk-seg button.on{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
${bt} .jxp-x{top:8px!important;right:10px!important;width:32px!important;height:32px!important}
${bt} .jxp-body{padding:14px!important;gap:12px}
${bt} .jxp-main{gap:12px}
${bt} .jxp-title{display:none}
${bt} .jxsk{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px}
${bt} .jxsk.solo{grid-template-columns:minmax(0,1fr)}
${bt} :is(.jxsk-list,.jxsk-info){min-height:0;overflow:auto;overscroll-behavior:contain;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
${bt} .jxsk-list{display:flex;flex-direction:column;gap:10px;padding:12px}
${bt} .jxsk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:4px;align-content:start}
${bt} .jxsk-sec{grid-column:1/-1;padding:6px 4px 2px;font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase;color:#8C9199!important}
${bt} .jxsk-grid .jxsk-sec:first-child{padding-top:0}
${bt} .jxsk-c{display:flex!important;align-items:center;gap:10px;width:100%;min-width:0;min-height:0!important;padding:8px!important;box-sizing:border-box;border:1px solid transparent!important;border-radius:10px!important;
  background:transparent!important;box-shadow:none!important;color:#F2F3F5!important;font:500 13px/1.3 var(--lg-font)!important;text-align:left;filter:none!important;transform:none!important;touch-action:manipulation}
${bt} .jxsk-c:hover{background:rgba(255,255,255,.04)!important}
${bt} .jxsk-c.on{background:#2A2C30!important;border-color:#E6C27A!important}
${bt} .jxsk-c img{flex:none;width:44px;height:44px;box-sizing:border-box;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#2A2C30;object-fit:cover;pointer-events:none}
${bt} .jxsk-c>span{display:flex;flex-direction:column;gap:2px;min-width:0;pointer-events:none}
${bt} .jxsk-c>span>span{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
${bt} .jxsk-c small{font:500 11px/1.3 var(--lg-font)!important;color:#8C9199!important;font-variant-numeric:tabular-nums}
${bt} .jxsk-c.lock{color:#8C9199!important}
${bt} .jxsk-c small.need{color:#D99A86!important}
${bt} .jxsk-c.need img{filter:grayscale(1) brightness(.6)}
${bt} .jxsk-need{display:flex;flex-direction:column;gap:4px;margin:0;padding:0;list-style:none}
${bt} .jxsk-need li{display:flex;justify-content:space-between;gap:10px;font:500 13px/1.4 var(--lg-font);color:#C9CCD1}
${bt} .jxsk-need li b{font-weight:600;color:#F2F3F5;text-align:right}
${bt} .jxsk-need li.no b{color:#E58A75}
${bt} .jxsk-need li.ok b::after{content:" ✓";color:#7FCB97}
${bt} .jxsk-c.lock img{filter:grayscale(1) brightness(.55)}
${bt} .jxsk-sum{display:flex;align-items:baseline;gap:8px;padding:0 4px}
${bt} .jxsk-sum>span:first-child{font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase;color:#8C9199!important}
${bt} .jxsk-sum>span+span{margin-left:auto;font:400 12px/1.4 var(--lg-font)!important;color:#B9BDC4!important;text-align:right}
${bt} .jxsk-sum b{font-weight:600;color:#E6C27A;font-variant-numeric:tabular-nums}
${bt} .jxsk-hint{margin:auto 0 0;padding:10px 4px 0;border-top:1px solid rgba(255,255,255,.06);font:400 12px/1.5 var(--lg-font)!important;color:#8C9199!important}
${bt} .jxsk-info{display:flex;flex-direction:column;gap:14px;padding:16px}
${bt} .jxsk-top{display:flex;gap:14px;align-items:center}
${bt} .jxsk-top img{flex:none;width:72px;height:72px;box-sizing:border-box;border:2px solid #E6C27A;border-radius:14px;background:#2A2C30;object-fit:cover}
${bt} .jxsk-top>div{display:flex;flex-direction:column;gap:4px;min-width:0}
${bt} .jxsk-top b{font:600 18px/22px var(--lg-font)!important;color:#F2F3F5!important}
${bt} .jxsk-top span{font:400 12px/1.4 var(--lg-font)!important;color:#B9BDC4!important}
${bt} .jxsk-kv{display:flex;justify-content:space-between;gap:12px;font:400 13px/22px var(--lg-font)!important}
${bt} .jxsk-kv>span{color:#B9BDC4!important}
${bt} .jxsk-kv>b{font-weight:600!important;color:#F2F3F5!important;font-variant-numeric:tabular-nums;text-align:right}
${bt} .jxsk-bar{margin-top:4px;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}
${bt} .jxsk-bar>i{display:block;height:100%;border-radius:2px;background:#E6C27A}
${bt} .jxsk-info .jxsk-sec{padding:0 0 4px}
${bt} .jxsk-desc{margin:0;white-space:pre-line;font:400 13px/20px var(--lg-font)!important;color:#8C9199!important}
${bt} .jxsk-acts{margin-top:auto;display:flex;flex-wrap:wrap;gap:8px}
${bt} .jxsk-acts button{flex:1 1 110px;min-width:0;height:36px!important;min-height:36px!important;padding:0 12px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;
  background:#34373C!important;box-shadow:none!important;color:#F2F3F5!important;font:500 13px/1 var(--lg-font)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${bt} .jxsk-acts button.go:not(:disabled){border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important;font-weight:600!important}
${bt} .mt{flex:1;min-height:0;height:100%;display:grid;grid-template-columns:300px minmax(0,1fr);gap:12px}
${bt} :is(.mt-side,.mt-main){min-height:0;overflow:auto;overscroll-behavior:contain;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px;scrollbar-width:thin;scrollbar-color:#43464C transparent}
${bt} .mt-side{display:flex;flex-direction:column;gap:6px;padding:12px}
${bt} .mt-side>*{flex:none}
${bt} .mt-main{display:flex;flex-direction:column;gap:14px;padding:16px}
${bt} .mt-sec{padding:6px 4px 2px;font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase;color:#8C9199!important}
${bt} .mt-side>.mt-sec:first-child{padding-top:0}
${bt} .mt-none{margin:0;padding:10px 8px;border:1px dashed rgba(255,255,255,.12);border-radius:10px;font:400 12px/18px var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-bk{display:flex!important;align-items:center;gap:10px;width:100%;min-height:0!important;padding:8px!important;box-sizing:border-box;border:1px solid transparent!important;border-radius:10px!important;
  background:transparent!important;box-shadow:none!important;color:#F2F3F5!important;text-align:left;filter:none!important;transform:none!important;touch-action:manipulation}
${bt} .mt-bk:hover{background:rgba(255,255,255,.04)!important}
${bt} .mt-bk.on{background:#2A2C30!important;border-color:#E6C27A!important}
${bt} :is(.mt-ic,.mt-big){flex:none;display:grid;place-items:center;box-sizing:border-box;border:1px solid rgba(255,255,255,.10);background:#2A2C30;overflow:hidden}
${bt} .mt-ic{width:48px;height:48px;border-radius:10px}
${bt} :is(.mt-ic,.mt-big) img{width:100%;height:100%;object-fit:contain;pointer-events:none}
${bt} .mt-nm{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;pointer-events:none}
${bt} .mt-nm b{font:500 13px/1.3 var(--lg-font)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${bt} .mt-nm small{font:500 11px/1.3 var(--lg-font)!important;color:#8C9199!important;font-variant-numeric:tabular-nums}
${bt} .mt-bar{display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}
${bt} .mt-bar>i{display:block;height:100%;border-radius:2px;background:#E6C27A}
${bt} .mt-bar.big{height:6px}
${bt} .mt-pool{margin-top:auto;position:sticky;bottom:0;z-index:1;box-shadow:0 12px 0 #18191C;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:10px;background:#202225;border:1px solid rgba(255,255,255,.06)}
${bt} .mt-pool>div{display:flex;align-items:baseline;justify-content:space-between}
${bt} .mt-pool .mt-sec{padding:0}
${bt} .mt-pool small{font:400 11.5px/1 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-pool p{margin:0;display:flex;align-items:baseline;gap:6px;font-variant-numeric:tabular-nums}
${bt} .mt-pool p b{font:700 22px/28px var(--lg-font)!important;color:#E6C27A!important}
${bt} .mt-pool p span{font:400 12.5px/1 var(--lg-font)!important;color:#9CA1A9!important}
${bt} .mt-top{display:flex;align-items:center;gap:14px}
${bt} .mt-big{width:72px;height:72px;border:2px solid #E6C27A;border-radius:14px}
${bt} .mt-top>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
${bt} .mt-top>div b{font:600 18px/22px var(--lg-font)!important;color:#F2F3F5!important}
${bt} .mt-top>div small{font:400 12px/1.3 var(--lg-font)!important;color:#B9BDC4!important}
${bt} .mt-top>p{margin:0;text-align:right;font-variant-numeric:tabular-nums}
${bt} .mt-top>p b{font:700 26px/30px var(--lg-font)!important;color:#F2F3F5!important}
${bt} .mt-top>p span{font:500 14px/1 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-top>p small{display:block;font:400 11.5px/1.3 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-prac{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:12px;background:#202225;border:1px solid rgba(255,255,255,.06)}
${bt} .mt-prac>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
${bt} .mt-kv{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:400 13px/22px var(--lg-font)!important}
${bt} .mt-kv span{color:#B9BDC4!important}
${bt} .mt-kv b{font-weight:600;color:#F2F3F5!important;font-variant-numeric:tabular-nums;white-space:nowrap}
${bt} .mt-kv b.nm{white-space:normal}
${bt} .mt-hint{margin:0;font:400 11.5px/1.45 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-acts{flex:none;display:flex;gap:8px}
${bt} :is(.mt-go,.mt-gm){height:44px!important;min-height:0!important;padding:0 22px!important;border-radius:10px!important;box-shadow:none!important;filter:none!important;transform:none!important;
  font:600 13.5px/1 var(--lg-font)!important;white-space:nowrap;touch-action:manipulation}
${bt} .mt-go{border:1px solid #E6C27A!important;background:#E6C27A!important;color:#1B1A17!important}
${bt} .mt-go:disabled{border-color:rgba(255,255,255,.10)!important;background:#2A2C30!important;color:#7D828A!important;cursor:not-allowed}
${bt} .mt-gm{padding:0 14px!important;border:1px solid rgba(255,255,255,.10)!important;background:#2A2C30!important;color:#D5D8DD!important}
${bt} .mt-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
${bt} .mt-tile{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:10px;background:#202225;border:1px solid rgba(255,255,255,.06)}
${bt} .mt-tile>div{display:flex;justify-content:space-between;align-items:baseline}
${bt} .mt-tile>div span{font:400 12.5px/1.3 var(--lg-font)!important;color:#B9BDC4!important}
${bt} .mt-tile>div b{font:700 18px/22px var(--lg-font)!important;color:#F2F3F5!important;font-variant-numeric:tabular-nums}
${bt} .mt-tile>div b em{margin-left:4px;font:600 12px/1 var(--lg-font)!important;font-style:normal;color:#8FD18A!important}
${bt} .mt-tile small{font:400 11.5px/1.3 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-tile p{margin:0;display:flex;flex-wrap:wrap;gap:4px}
${bt} .mt-chip{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:6px;background:rgba(230,194,122,.12);color:#F2D9A6;font:600 11.5px/1 var(--lg-font)}
${bt} .mt-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
${bt} .mt-two>div:only-child{grid-column:1/-1}
${bt} .mt-box{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:10px;background:#202225;border:1px solid rgba(255,255,255,.06)}
${bt} .mt-skill-row{display:flex;gap:10px;align-items:center;min-width:0}
${bt} button.mt-skill-icon{position:relative;flex:none;width:54px!important;height:54px!important;min-height:54px!important;padding:3px!important;border:1px solid #e6c27a!important;border-radius:6px!important;background:#18191c!important;cursor:pointer}
${bt} .mt-skill-icon img{width:100%;height:100%;object-fit:contain;pointer-events:none}
${bt} .mt-skill-icon em{position:absolute;right:2px;bottom:1px;color:#f2d9a6;font:700 11px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
${bt} .mt-skill-copy{flex:1;min-width:0}
${bt} button.mt-skill-more{margin-top:4px;padding:0!important;min-height:28px!important;border:0!important;background:none!important;color:#e6c27a!important;text-align:left;font:12px var(--lg-font)!important;cursor:pointer}
${bt} .mt-skill-info{padding:10px;border:1px solid #555b61;border-radius:6px;background:#18191c}
${bt} .mt-skill-info .st-head{display:flex;gap:8px;align-items:center;margin-bottom:10px}
${bt} .mt-skill-info .st-head>img{width:40px;height:40px;object-fit:contain}
${bt} .mt-skill-info .st-head small{display:block;color:#b9bdc4}
${bt} .mt-pips{margin:0;display:flex;gap:4px}
${bt} .mt-pips i{flex:1;max-width:18px;height:6px;border-radius:3px;background:rgba(255,255,255,.10)}
${bt} .mt-pips i.on{background:#E6C27A}
${bt} .mt-slots{display:flex;flex-wrap:wrap;gap:8px}
${bt} .mt-slot{flex:1 1 120px;min-height:64px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 8px;border-radius:10px;
  border:1px dashed rgba(255,255,255,.16);background:#1C1D20;text-align:center}
${bt} .mt-slot b{font:400 18px/1 var(--lg-font)!important;color:#5A5E66!important}
${bt} .mt-slot small{font:400 11.5px/1.3 var(--lg-font)!important;color:#8C9199!important}
${bt} .mt-slot.has{border-style:solid;border-color:rgba(230,194,122,.35);background:#24231F}
${bt} .mt-slot.has b{font:600 12.5px/1.3 var(--lg-font)!important;color:#F2D9A6!important}
@media (max-width:900px),(max-height:560px){
  ${bt} .mt{grid-template-columns:clamp(200px,34%,260px) minmax(0,1fr);gap:8px}
  ${bt} .mt-side{padding:8px;gap:4px}
  ${bt} .mt-main{padding:12px;gap:10px}
  ${bt} .mt-ic{width:40px;height:40px}
  ${bt} .mt-big{width:56px;height:56px;border-radius:12px}
  ${bt} .mt-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${bt} .mt-two{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:760px) and (orientation:portrait){
  ${bt} .mt{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
  ${bt} .mt-side{max-height:34dvh}
  ${bt} .mt-prac{flex-wrap:wrap}
  ${bt} .mt-acts{flex:1 0 100%}
  ${bt} .mt-acts .mt-go{flex:1}
}
@media (pointer:coarse){
  ${bt} .jxsk-key{display:none}
  ${bt} .jxsk-seg button{height:36px!important;line-height:36px!important}
  ${bt} .jxsk-acts button{height:44px!important;min-height:44px!important}
  /* the thuyết minh is long now (the original's text): the buttons stay at the pane's foot while it scrolls */
  ${bt} .jxsk-acts{position:sticky;bottom:-16px;margin:auto -16px -16px;padding:8px 16px 16px;background:#18191C}
}
@media (max-width:900px),(max-height:560px){
  ${bt} .jxp-body{padding:8px!important;gap:8px}
  ${bt} .jxsk{gap:8px;grid-template-columns:minmax(0,1fr) clamp(220px,38%,300px)}
  ${bt} .jxsk-list{padding:8px;gap:6px}
  ${bt} .jxsk-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
  ${bt} .jxsk-c{padding:6px!important;gap:8px}
  ${bt} .jxsk-c img{width:36px;height:36px}
  ${bt} .jxsk-info{padding:12px;gap:10px}
  ${bt} .jxsk-top img{width:56px;height:56px;border-radius:12px}
  ${bt} .jxsk-top b{font-size:16px!important;line-height:20px!important}
}
@media (pointer:coarse) and (max-width:900px),(pointer:coarse) and (max-height:560px){
  ${bt} .jxsk-acts{bottom:-12px;margin:auto -12px -12px;padding:8px 12px 12px;gap:6px}
  ${bt} .jxsk-acts button{flex:1 1 0;padding:0 2px!important;font-size:12px!important;white-space:nowrap}
}
@media (max-height:560px) and (orientation:landscape){
  ${bt}{height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))!important}
  ${bt} .jxp-head{height:44px!important}
  ${bt} .jxp-x{top:4px!important}
  ${bt} .jxsk-hint{display:none}
}
@media (max-width:760px) and (orientation:portrait){
  ${bt}{width:calc(100vw - 12px - var(--sa-l) - var(--sa-r))!important;height:calc(100dvh - 12px - var(--sa-t) - var(--sa-b))!important}
  ${bt} .jxp-head{flex-wrap:wrap;height:auto!important;min-height:48px;row-gap:8px;padding:8px 54px 8px 14px!important}
  ${bt} .jxsk-seg{order:3;flex:1 0 100%;margin-left:0}
  ${bt} .jxsk{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1.1fr) minmax(0,1fr)}
  ${bt} .jxsk.solo{grid-template-rows:minmax(0,1fr)}
  ${bt} .jxsk-grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}
  ${bt} .jxsk-hint{display:none}
}`;
    document.head.appendChild(Lt);
  }
  let ot = "martial",
    xt = 0,
    I = "",
    A = null,
    B = "",
    j = false;
  function F(bt) {
    let Lt = bt.player || {},
      sn = JSON.stringify([
        Lt.route,
        Lt.level,
        Math.floor(Lt.exp || 0),
        Lt.reputation,
        Lt.cash,
        (bt.availableSkills || []).map((An) => An.level),
      ]);
    if (!(sn === B || j)) {
      B = sn;
      j = true;
      Promise.resolve(send("learnNeeds"))
        .then((An) => {
          A = An?.needs || null;
        })
        .catch(() => {})
        .finally(() => {
          j = false;
          I = "";
          et();
        });
    }
  }
  jt.querySelector(".jxp-x").onclick = () => {
    jt.hidden = true;
    lt.close();
  };
  let J = `Chọn một võ công để xem thuyết minh.
Võ công đã học có màu, chưa học có màu xám; số dưới tên là cấp hiện tại / cấp tối đa.
Gia nhập môn phái để có bảng võ công của phái. Võ công chủ động đã học sẽ tự hiện trên vòng kỹ năng.`,
    _ = (bt) => `${+(bt / 1e3).toFixed(bt >= 1e4 ? 0 : 2)} giây`;
  function et() {
    let bt = getState();
    if (jt.hidden || !bt) return;
    let Lt = bt.availableSkills || [],
      sn = bt.mouseSkills?.right || 0,
      An = bt.mouseSkills?.left || 0,
      matches = matchMedia("(pointer:fine)").matches,
      le = (bt.skills || []).find((Vt) => Vt.id === xt),
      St = (ot === "martial" && xt && skillModel?.(xt)) || null;
    if (ot === "martial" && Lt.length) {
      F(bt);
    }
    let gt = (ot === "book" && yt && skillModel?.(yt)) || null,
      It = JSON.stringify([
        A,
        ot,
        xt,
        ot === "martial" ? bt.player?.exp : 0,
        Lt,
        sn,
        An,
        matches,
        le ? [le.mana, le.cast, le.cd] : 0,
        bt.gameSpeed,
        St,
        gt,
        yt,
        ot.startsWith("book")
          ? [
              bt.books,
              bt.popur,
              bt.equipment,
              bt.inventory.filter((Vt) => Vt.slot === "book"),
              ct,
            ]
          : 0,
      ]);
    if (It === I) return;
    I = It;
    let Ut = (Vt, En) =>
        `<button type="button" role="tab" aria-selected="${ot === Vt}" data-kt="${Vt}" class="${ot === Vt ? "on" : ""}">${En}</button>`,
      Xt = Lt.find((Vt) => Vt.id === xt),
      un = (Vt) => `/assets/skill/${encodeURIComponent(Vt.icon || Vt.id)}.webp`,
      hn;
    if (ot === "book") hn = Y(bt, gt);
    else if (ot === "book2")
      hn =
        '<div class="jxp-title"><span>Phó mật tịch</span><i class="ph"></i></div><div class="jxp-panel"><p class="jxp-desc">Phó mật tịch chưa có trên bản web. Mật tịch và phụ mật tịch đang mặc đều hiện ở tab Mật tịch.</p></div>';
    else if (ot === "life")
      hn =
        '<div class="jxp-title"><span>Kỹ năng sống</span><i class="ph"></i></div><div class="jxp-life"></div>';
    else if (!Lt.length)
      hn =
        '<div class="jxsk solo"><section class="jxsk-info"><div class="jxsk-sec">Võ công môn phái</div><p class="jxsk-desc">Chưa gia nhập môn phái. Hãy đối thoại với NPC môn phái để gia nhập; đánh thường đã có trên thanh kỹ năng.</p></section></div>';
    else {
      let Vt = (ge) => Lt.find((fn) => fn.id === ge)?.level || 0,
        En = (ge) => text(Lt.find((fn) => fn.id === ge)?.name || `#${ge}`),
        te = (ge) => (ge?.req || []).filter(([fn, Dn]) => Vt(fn) < Dn),
        Kn = (ge) => {
          let fn = A?.[ge.id];
          if (ge.level || !fn) return "";
          let Dn = te(fn);
          return Dn.length && (fn.all || Dn.length === fn.req.length)
            ? `Cần ${En(Dn[0][0])} ${Dn[0][1]}`
            : fn.lv > (bt.player?.level || 0)
              ? `Cần cấp ${fn.lv}`
              : "";
        },
        Qn = (ge) => {
          let fn = Kn(ge);
          return `<button type="button" data-kp="${ge.id}" class="jxsk-c ${ge.level ? "" : "lock"} ${fn ? "need" : ""} ${ge.id === xt ? "on" : ""}" data-tip-skill="${ge.id}" aria-label="${o(text(ge.name))}"><img src="${un(ge)}" alt="" onerror="this.style.visibility='hidden'"><span><span>${o(text(ge.name))}</span><small class="${fn ? "need" : ""}">${ge.level ? `Cấp ${ge.level}/${ge.max}` : fn ? o(fn) : "Chưa học"}${ge.passive && !fn ? " · bị động" : ""}</small></span></button>`;
        },
        Ke = [
          ["active", "Chủ động"],
          ["passive", "Bị động"],
          ["other", "Khác (đã học)"],
        ],
        Te = Lt.filter((ge) => ge.tree != null),
        ii =
          (Te.length
            ? `<div class="jxsk-sec">Theo cây võ công</div>${Te.map(Qn).join("")}`
            : "") +
          Ke.map(([ge, fn]) => {
            let Dn = Lt.filter(
              (me) =>
                me.tree == null &&
                (me.group || (me.passive ? "passive" : "active")) === ge,
            );
            return Dn.length
              ? `<div class="jxsk-sec">${fn}</div>${Dn.map(Qn).join("")}`
              : "";
          }).join(""),
        yi = `<div class="jxsk-sec">Thuyết minh</div><p class="jxsk-desc">${o(J)}</p>`;
      if (Xt) {
        let ge = skillInfo?.(Xt.id),
          fn = Xt.level > 0,
          Dn = Xt.level >= Xt.max,
          me = A?.[Xt.id],
          ko = bt.player || {},
          Ji = (di, Ni, so) =>
            `<li class="${so ? "ok" : "no"}"><span>${di}</span><b>${Ni}</b></li>`,
          Uo = me?.req || [],
          Rn = !me?.all && Uo.length > 1,
          li =
            !me || Dn
              ? ""
              : me.code === 0
                ? '<p class="jxsk-desc">Sư phụ đã dạy hết cấp của võ công này.</p>'
                : `<ul class="jxsk-need">${Ji("Cấp nhân vật", me.lv, (ko.level || 0) >= me.lv)}` +
                  Uo.map(([di, Ni]) =>
                    Ji(
                      Rn ? "Một trong: võ công" : "Võ công trước",
                      `${o(En(di))} cấp ${Ni}`,
                      Vt(di) >= Ni,
                    ),
                  ).join("") +
                  Ji(
                    "Kinh nghiệm",
                    Number(me.exp).toLocaleString("vi-VN"),
                    (ko.exp || 0) >= me.exp,
                  ) +
                  (me.rep > 0
                    ? Ji(
                        "Danh vọng",
                        Number(me.rep).toLocaleString("vi-VN"),
                        (ko.reputation || 0) >= me.rep,
                      )
                    : "") +
                  (me.cash > 0
                    ? Ji(
                        "Ngân lượng",
                        o(formatMoneyText(me.cash)),
                        (ko.cash || 0) >= me.cash,
                      )
                    : "") +
                  "</ul>",
          Bi = text(ge?.desc || "")
            .replace(/<[^>]*>/g, "")
            .replace(
              /\|/g,
              `
`,
            )
            .trim(),
          ro = (di, Ni) =>
            `<div class="jxsk-kv"><span>${di}</span><b>${Ni}</b></div>`,
          Ie = [
            le?.mana > 0 ? ro("Nội lực tiêu hao", le.mana) : "",
            !Xt.passive && le?.cast > 0
              ? ro("Thời gian xuất chiêu", _(le.cast))
              : "",
            !Xt.passive && +ge?.ci > 0
              ? ro(
                  "Thời gian hồi chiêu",
                  _(
                    le?.cd ??
                      Math.round((ge.ci * 1e3) / 18 / (bt.gameSpeed || 1)),
                  ),
                )
              : "",
          ].join(""),
          Qo =
            !matches &&
            (bt.skills || []).some(
              (di) =>
                di.id === Xt.id &&
                di.id !== bt.basicSkill &&
                di.bar !== false &&
                di.s.type !== "3",
            ),
          Li = Ss(St)?.body,
          pa =
            (Qo
              ? `<button type="button" data-addon-skill="${Xt.id}">Gán phím tắt</button>`
              : "") +
            (matches && !Xt.passive
              ? sn === Xt.id
                ? '<button type="button" data-mouse-clear="right">Bỏ chuột phải</button>'
                : `<button type="button" data-mouse-right="${Xt.id}" ${Xt.right ? "" : "disabled"}>Chuột phải</button>`
              : "") +
            (Xt.left
              ? An === Xt.id
                ? '<button type="button" data-mouse-clear="left">Bỏ chuột trái</button>'
                : `<button type="button" data-mouse-left="${Xt.id}">Chuột trái</button>`
              : "") +
            `<button type="button" class="go" data-learn="${Xt.id}" ${Dn || (me && me.code !== 1) ? "disabled" : ""}>${Dn || me?.code === 0 ? "Tối đa" : fn ? "Tăng cấp" : "Học"}</button>`;
        yi =
          `<div class="jxsk-top"><img src="${un(Xt)}" alt="" onerror="this.style.visibility='hidden'"><div><b>${o(text(Xt.name))}</b><span>${Xt.passive ? "Bị động" : "Chủ động"}${Xt.projectile ? " · tầm xa" : ""}${fn ? "" : " · chưa học"}</span></div></div><div>${ro("Cấp", `${Xt.level} / ${Xt.max}`)}<div class="jxsk-bar"><i style="width:${Xt.max ? Math.min(100, (Xt.level / Xt.max) * 100).toFixed(1) : 0}%"></i></div></div>` +
          (Li
            ? `<div><div class="jxsk-sec">Thuyết minh</div><div class="skinfo">${Li}</div></div>` +
              (!St.orig && Xt.subs?.length
                ? `<div><div class="jxsk-sec">Chiêu đi kèm</div><p class="jxsk-desc">${Xt.subs.map((di) => o(text(di))).join(", ")}</p></div>`
                : "")
            : (Ie
                ? `<div><div class="jxsk-sec">Thông số cấp hiện tại</div>${Ie}</div>`
                : "") +
              (Xt.subs?.length
                ? `<div><div class="jxsk-sec">Chiêu đi kèm</div><p class="jxsk-desc">${Xt.subs.map((di) => o(text(di))).join(", ")}</p></div>`
                : "") +
              `<div><div class="jxsk-sec">Mô tả</div><p class="jxsk-desc">${o(Bi || "Chưa có thuyết minh cho võ công này.")}</p></div>`) +
          (li
            ? `<div><div class="jxsk-sec">Điều kiện ${fn ? `lên cấp ${Xt.level + 1}` : "học"}</div>${li}</div>`
            : "") +
          `<div class="jxsk-acts">${pa}</div>`;
      }
      let wo = Lt.filter((ge) => ge.group !== "other"),
        Se = wo.filter((ge) => ge.level > 0).length,
        vi = Lt.reduce((ge, fn) => ge + (fn.level || 0), 0),
        go = Math.max(0, Number(bt.player?.exp) || 0);
      hn = `<div class="jxsk"><section class="jxsk-list">${`<div class="jxsk-sum"><span>Võ công môn phái</span><span>Đã học <b>${Se}/${wo.length}</b> · tổng <b>${vi}</b> cấp · kinh nghiệm còn <b>${go.toLocaleString("vi-VN")}</b></span></div>`}<div class="jxsk-grid">${ii}</div><p class="jxsk-hint">Võ công chủ động đã học tự hiện trên vòng kỹ năng.</p></section><section class="jxsk-info">${yi}</section></div>`;
    }
    st.innerHTML = `${Ut("martial", "Võ công")}${Ut("life", "Kỹ năng sống")}${Ut("book", "Mật tịch")}${Ut("book2", "Phó mật tịch")}`;
    _t.innerHTML = `<div class="jxp-main">${hn}</div>`;
    _t.querySelector(".jxp-life")?.replaceWith(lt.el);
    if (ot === "life") {
      lt.render();
    }
  }
  function O(bt, Lt = false) {
    if (Lt && !jt.hidden && ot === "life") {
      jt.hidden = true;
      lt.close();
      return;
    }
    jt.hidden = false;
    ot = "life";
    ct = "";
    I = "";
    lt.open(bt);
    et();
  }
  let ct = "",
    yt = 0,
    at = ["Ngoại công", "Nội công", "Phụ trợ công", "Phụ trợ phòng"],
    tt = (bt, Lt) =>
      text(bt || "")
        .replace(/\[=Value1(\/18)?\]/g, (sn, An) =>
          An ? (Lt / 18).toFixed(1) : Lt,
        )
        .replace(/<[^>]*>/g, "")
        .trim();
  function Y(bt, Lt) {
    let sn = {
        book1: "Mật tịch",
        book2: "Phụ mật tịch",
      },
      An = (bt.inventory || []).filter((Rn) => Rn.slot === "book"),
      ce = ["book1", "book2"]
        .filter((Rn) => bt.equipment?.[Rn])
        .map((Rn) => ({
          key: "w:" + Rn,
          it: bt.equipment[Rn],
          slot: Rn,
        })),
      le = [
        ...ce,
        ...An.map((Rn) => ({
          key: String(Rn.idx),
          it: Rn,
        })),
      ],
      St =
        le.find((Rn) => Rn.key === ct) ||
        le.find((Rn) => Rn.slot) ||
        le[0] ||
        null,
      gt = (Rn) => {
        let li = Rn && m(Rn);
        return li ? `<img src="${li}" alt="" decoding="async">` : "";
      },
      It = St?.slot && bt.books?.[St.slot],
      popur = bt.popur,
      Xt = popur?.value || 0,
      un = (Rn) => (Rn.slot && bt.books?.[Rn.slot]?.lv) || Rn.it.lv || 1,
      hn = (Rn) => Number(Rn || 0).toLocaleString("vi-VN"),
      Vt = (Rn) =>
        `<button type="button" class="mt-bk ${Rn === St ? "on" : ""}" data-bk="${Rn.key}" data-itip="${Rn.key}"><span class="mt-ic">${gt(Rn.it)}</span><span class="mt-nm"><b>${o(text(Rn.it.name))}</b><small>${Rn.slot ? sn[Rn.slot] : "Trong hành trang"} · tầng ${un(Rn)} / 99</small>` +
        (Rn.slot
          ? `<i class="mt-bar"><i style="width:${Math.min(100, (un(Rn) / 99) * 100).toFixed(1)}%"></i></i>`
          : "") +
        "</span></button>",
      En = `<section class="mt-side"><div class="mt-sec">Đang mặc</div>${ce.map(Vt).join("") || '<p class="mt-none">Chưa mặc mật tịch nào.</p>'}<div class="mt-sec">Trong hành trang</div>${
        le
          .filter((Rn) => !Rn.slot)
          .map(Vt)
          .join("") ||
        '<p class="mt-none">Không còn mật tịch nào trong hành trang. Mật tịch mua ở NPC môn phái hoặc nhận từ nhiệm vụ.</p>'
      }<div class="mt-pool"><div><span class="mt-sec">Tu vi</span><small>tăng mỗi 10 phút</small></div><p><b>${hn(Xt)}</b>${popur ? `<span>/ ${hn(popur.limit)}</span>` : ""}</p><i class="mt-bar"><i style="width:${popur?.limit ? Math.min(100, (Xt / popur.limit) * 100).toFixed(1) : 0}%"></i></i></div></section>`;
    if (!St)
      return `<div class="mt solo">${En}<section class="mt-main"><p class="mt-none">Chưa có mật tịch. Mật tịch là trang bị ô "Mật tịch" (mua hoặc nhận từ nhiệm vụ).</p></section></div>`;
    let te = It ? It.lv : un(St),
      Kn = `<div class="mt-top"><span class="mt-big" data-itip="${St.key}" data-itip-tap>${gt(St.it)}</span><div><b>${o(text(St.it.name))}</b><small>${St.slot ? `${sn[St.slot]} · đang mặc` : "Trong hành trang · chưa mặc"}</small></div><p><b>${te}</b><span> / 99</span><small>tầng</small></p></div>`;
    if (!It)
      return `<div class="mt">${En}<section class="mt-main">${Kn}<div class="mt-prac"><div><p class="mt-hint">Mặc quyển này vào ô ${St.it.d === 112 ? "Phụ mật tịch" : "Mật tịch"} để luyện bằng tu vi. Quyển đang mặc ở ô đó sẽ về hành trang.</p></div><button type="button" class="mt-go" data-bkgo>Mặc</button></div></section></div>`;
    let Qn = It.need || 0,
      Ke = It.exp || 0,
      Te = Qn ? Math.min(100, (Ke / Qn) * 100) : 100,
      ii = Qn
        ? Xt > 0
          ? ""
          : "Chưa có tu vi: tu vi tăng mỗi 10 phút khi online"
        : "Đã đạt tầng tối đa",
      yi = `<div class="mt-prac"><div><div class="mt-kv"><span>${Qn ? `Tiến độ tầng ${te + 1}` : "Tầng tối đa"}</span><b>${Qn ? `${hn(Ke)} / ${hn(Qn)} tu vi` : "99 / 99"}</b></div><i class="mt-bar big"><i style="width:${Te.toFixed(1)}%"></i></i><p class="mt-hint">${ii || "Tu vi chảy vào dần khi luyện · mỗi 10 tầng tăng 1 cấp kỹ năng bí kiếp"}</p></div><span class="mt-acts">${(bt.gm || bt.tester) && Qn ? `<button type="button" class="mt-gm" data-bkgm="${St.slot}" title="Luyện nhanh: lên 10 tầng ngay, không tốn tu vi">${bt.gm ? "GM +10" : "Luyện nhanh +10"}</button>` : ""}<button type="button" class="mt-go" data-bkpr="${St.slot}" ${ii ? "disabled" : ""} title="${ii || "Dùng tu vi để luyện mật tịch"}">Tu luyện</button></span></div>`,
      wo = (It.value || [])
        .map((Rn, li) => {
          let Bi = It.lines?.[li],
            ro = Bi?.bonus
              ? `<em>${Bi.bonus > 0 ? "+" : ""}${Bi.bonus}%</em>`
              : "",
            Ie = Bi?.jue || (It.jue || []).filter((Qo) => Qo.line - 1 === li);
          return `<div class="mt-tile"><div><span>${at[li]}</span><b>${Rn}%${ro}</b></div><i class="mt-bar"><i style="width:${Math.min(100, Rn)}%"></i></i>${Ie.length ? `<p>${Ie.map((Qo) => `<span class="mt-chip">${o(text(Qo.name))}</span>`).join("")}</p>` : "<small>Chưa có yếu quyết</small>"}</div>`;
        })
        .join(""),
      skill = It.skill,
      vi = skill && skill.level < 10 ? (skill.level + 1) * 10 : 0,
      go = skill && skillInfo?.(skill.id),
      _i = skill && yt === skill.id,
      ge =
        _i &&
        Ss(
          Lt && {
            ...Lt,
            level: skill.level,
            max: Lt.max || 10,
            learned: skill.level > 0,
          },
        ),
      fn = skill
        ? `<div><div class="mt-sec">Kỹ năng bí kiếp</div><div class="mt-box"><div class="mt-skill-row"><button type="button" class="mt-skill-icon" data-book-skill="${skill.id}" data-tip-skill="${skill.id}" aria-label="Xem kỹ năng ${o(text(skill.name))}" aria-expanded="${!!_i}" aria-controls="mt-book-skill-info"><img src="/assets/skill/${encodeURIComponent(go?.icon || skill.id)}.webp" alt="" onerror="this.style.visibility='hidden'"><em>${skill.level}</em></button><div class="mt-skill-copy"><div class="mt-kv"><b class="nm">${o(text(skill.name))}</b><b>cấp ${skill.level} / 10</b></div><button type="button" class="mt-skill-more" data-book-skill="${skill.id}" aria-expanded="${!!_i}">${_i ? "Ẩn thuyết minh" : "Xem thuyết minh"}</button></div></div><p class="mt-pips">${Array.from(
            {
              length: 10,
            },
            (Rn, li) => `<i class="${li < skill.level ? "on" : ""}"></i>`,
          ).join(
            "",
          )}</p><p class="mt-hint">${vi ? `Cấp kế ở tầng ${vi}` : "Đã đạt cấp tối đa"}</p>${_i ? `<div class="skinfo mt-skill-info" id="mt-book-skill-info" role="region" aria-label="Thuyết minh kỹ năng bí kiếp">${ge ? ge.head + ge.body : `<b>${o(text(skill.name))} · cấp ${skill.level} / 10</b><p>${o(text(go?.desc || "Đang tải thuyết minh kỹ năng…").replace(/<[^>]*>/g, ""))}</p>`}</div>` : ""}</div></div>`
        : "",
      Dn = Math.max(It.appendix || 0, (It.jue || []).length),
      me =
        Array.from(
          {
            length: Dn,
          },
          (Rn, li) => {
            let Bi = It.jue[li];
            return Bi
              ? `<div class="mt-slot has"><b>${o(text(Bi.name))}</b>${at[Bi.line - 1] ? `<small>${at[Bi.line - 1]}</small>` : ""}${Bi.text || Bi.effects?.length ? `<small>${o(tt(Bi.text || Bi.effects[0].desc, Bi.effects?.[0]?.value ?? 0))}</small>` : ""}</div>`
              : '<div class="mt-slot"><b>+</b><small>Ô trống</small></div>';
          },
        ).join("") ||
        '<p class="mt-hint">Chưa có ô phụ lục (tăng dần khi luyện).</p>',
      ko = `<div><div class="mt-sec">Phụ lục ${(It.jue || []).length} / ${It.appendix || 0}</div><div class="mt-slots">${me}</div></div>`,
      zhenwu = It.zhenwu,
      Uo = zhenwu
        ? `<div><div class="mt-sec">Chân Vũ · Lịch luyện ${hn(zhenwu.popur2)} / ${hn(zhenwu.max)} <button type="button" class="mt-gm" data-bkzx="1" title="${zhenwu.rate} tu vi đổi 1 lịch luyện">Đổi 10</button></div><div class="mt-tiles">` +
          zhenwu.lines
            .map(
              (Rn, li) =>
                `<div class="mt-tile"><div><span>${o(text(Rn.name))}</span><b>${Rn.v}% / ${Rn.hi}%</b></div><i class="mt-bar"><i style="width:${Rn.hi ? Math.min(100, (Rn.v / Rn.hi) * 100) : 0}%"></i></i><button type="button" class="mt-gm" data-bkzw="${li + 1}" data-slot="${St.slot}" ${Rn.v >= Rn.hi || zhenwu.popur2 < Rn.need ? "disabled" : ""}>Thăng cấp (${hn(Rn.need)})</button></div>`,
            )
            .join("") +
          "</div></div>"
        : "";
    return (
      `<div class="mt">${En}<section class="mt-main">${Kn}${yi}${Uo}` +
      (wo
        ? `<div><div class="mt-sec">Uy lực phụ lục</div><div class="mt-tiles">${wo}</div></div>`
        : "") +
      `<div class="mt-two">${fn}${ko}</div></section></div>`
    );
  }
  jt.addEventListener("click", (bt) => {
    let Lt = bt.target.closest(
      "[data-kt],[data-kp],[data-learn],[data-mouse-right],[data-mouse-left],[data-mouse-clear],[data-addon-skill],[data-bk],[data-bkgo],[data-bkpr],[data-bkgm],[data-bkzw],[data-bkzx],[data-book-skill]",
    );
    if (!Lt) return;
    let dataset = Lt.dataset;
    if (dataset.addonSkill) {
      jt.hidden = true;
      lt.close();
      openAddonSkill?.(Number(dataset.addonSkill));
      return;
    }
    if (dataset.bookSkill) {
      let An = Number(dataset.bookSkill);
      yt = yt === An ? 0 : An;
      I = "";
      et();
      return;
    }
    if (dataset.bk !== void 0) {
      ct = dataset.bk;
      yt = 0;
      I = "";
      et();
      return;
    }
    if (dataset.bkpr) {
      send("bookPractice", {
        slot: dataset.bkpr,
      });
      I = "";
      return;
    }
    if (dataset.bkzw) {
      send("bookAppUp", {
        slot: dataset.slot,
        line: Number(dataset.bkzw),
      });
      I = "";
      return;
    }
    if (dataset.bkzx) {
      send("bookAppExchange", {
        count: 10,
      });
      I = "";
      return;
    }
    if (dataset.bkgm) {
      let An = getState();
      send(An?.tester && !An?.gm ? "tester" : "gm", {
        action: "book",
        args: [10, dataset.bkgm],
      });
      I = "";
      return;
    }
    if (dataset.bkgo !== void 0) {
      let An = Number(ct);
      if (An) {
        send("equip", {
          item: An,
        });
      }
      ct = "";
      I = "";
      et();
      return;
    }
    if (dataset.kt) {
      if (dataset.kt === "life" && ot !== "life") {
        lt.open();
      } else {
        if (dataset.kt !== "life") {
          lt.close();
        }
      }
      ot = dataset.kt;
      ct = "";
      yt = 0;
    } else {
      if (dataset.kp) {
        xt = Number(dataset.kp);
      } else {
        if (dataset.learn) {
          send("learn", {
            skill: Number(dataset.learn),
          });
        } else {
          if (dataset.mouseRight) {
            send("mouseSkill", {
              button: "right",
              skill: Number(dataset.mouseRight),
            });
          } else {
            if (dataset.mouseLeft) {
              send("mouseSkill", {
                button: "left",
                skill: Number(dataset.mouseLeft),
              });
            } else {
              if (dataset.mouseClear) {
                send("mouseSkill", {
                  button: dataset.mouseClear,
                  skill: 0,
                });
              }
            }
          }
        }
      }
    }
    I = "";
    et();
  });
  let L = cm({
      frame: f,
      send,
      getState,
      text,
      escape: o,
      icon: m,
      openBag,
    }),
    K = L.el,
    kt = (bt) => L.sync(bt),
    Bt = f("jxputin", "Bỏ vật phẩm"),
    Nt = Bt.querySelector(".jxp-body"),
    ht = null,
    Kt = "";
  Bt.querySelector(".jxp-x").onclick = () => {
    if (ht) {
      send("putinClose", {
        box: ht,
      });
    }
    Bt.hidden = true;
    document.body.classList.remove("jxenh-open");
  };
  function $t() {
    let bt = getState(),
      Lt = bt?.putin;
    if (Bt.hidden || !Lt) return;
    let sn = bt.inventory || [],
      An = JSON.stringify([
        Lt,
        sn.map((St) => [St.idx, St.n]),
        Object.keys(Pi).length,
      ]);
    if (An === Kt) return;
    Kt = An;
    Bt.querySelector(".jxp-head b").textContent =
      text(Lt.title || "Bỏ vật phẩm").replace(/<[^>]*>/g, "") || "Bỏ vật phẩm";
    let ce = (St) => {
        let gt = St && m(St);
        return gt ? `<img src="${gt}" alt="" decoding="async">` : "";
      },
      le = Array.from(
        {
          length: Lt.max,
        },
        (St, gt) => {
          let It = sn.find((Ut) => Ut.idx === Lt.items[gt]);
          return `<button type="button" class="pb-slot" ${It ? `data-pb-out="${It.idx}" title="${o(text(It.name))} — chạm để lấy ra"` : "disabled"}>${ce(It)}${It?.n > 1 ? `<i>${It.n}</i>` : ""}</button>`;
        },
      ).join("");
    Nt.innerHTML = `<div class="en"><p class="pb-msg">${o(
      text(Lt.prompt || "")
        .replace(/<[^>]*>/g, "")
        .replace(/\|/g, " "),
    )}</p>
      <div class="en-sec"><span class="en-h">Vật phẩm đã bỏ vào (${Lt.items.length}/${Lt.max})</span><div class="pb-slots">${le}</div></div>
      <p class="en-hint">${Lt.items.length ? "Kiểm tra lại rồi bấm Xác nhận" : 'Chạm vật phẩm trong Hành trang rồi chọn "Đặt vào"'}</p>
      <div class="en-btns"><button type="button" data-pb-ok ${Lt.items.length ? "" : "disabled"}>Xác nhận</button><button type="button" data-pb-close>Hủy</button></div></div>`;
  }
  Nt.addEventListener("click", (bt) => {
    let Lt = bt.target.closest("[data-pb-out],[data-pb-ok],[data-pb-close]");
    if (!(!Lt || !ht)) {
      if (Lt.dataset.pbOut) {
        send("putinRemove", {
          box: ht,
          item: Number(Lt.dataset.pbOut),
        });
      } else {
        if (Lt.dataset.pbOk !== void 0) {
          send("putinConfirm", {
            box: ht,
          });
        } else {
          Bt.querySelector(".jxp-x").click();
        }
      }
    }
  });
  function Ct(bt) {
    let Lt = bt?.putin?.id || null;
    if (Lt !== ht) {
      ht = Lt;
      Kt = "";
      if (Lt) {
        Bt.hidden = false;
        document.body.classList.add("jxenh-open");
        openBag?.();
      } else {
        Bt.hidden = true;
        if (!L.open()) {
          document.body.classList.remove("jxenh-open");
        }
      }
    }
    $t();
  }
  let Ot = Hf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      openBag,
      toast,
      itemTip,
      hideTip,
    }),
    Z = Df({
      frame: f,
      escape: o,
      icon: m,
      api,
      toast,
      getState,
    }),
    nt = rm({
      frame: f,
      escape: o,
      icon: m,
      api,
      toast,
    }),
    R = Of({
      frame: f,
      escape: o,
      icon: m,
      api,
      toast,
    }),
    dt = Gf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      toast,
    }),
    U = Xf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      toast,
    }),
    vt = Uf({
      frame: f,
      send: sendRaw,
      getState,
      escape: o,
      toast,
    }),
    At = Qf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      toast,
    }),
    it = Yf({
      frame: f,
      send: sendRaw,
      getState,
      escape: o,
      toast,
    }),
    Et = Zf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      toast,
      skillInfo,
    }),
    Ft = tb({
      frame: f,
      send: sendRaw,
      text,
      escape: o,
      icon: m,
      toast,
    }),
    Wt = nb({
      frame: f,
      send,
      getState,
      text,
      escape: o,
      icon: m,
      openBag,
    }),
    Gt = ib({
      frame: f,
      send,
      getState,
      text,
      escape: o,
      icon: m,
    }),
    nn = ab({
      frame: f,
      send,
      getState,
      text,
      escape: o,
      icon: m,
    }),
    Yt = sb({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      toast,
    }),
    Qt = Vf({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      toast,
      skillIcon: (bt) => {
        let Lt = skillInfo?.(bt);
        return `/assets/skill/${encodeURIComponent(Lt?.icon || bt)}.webp`;
      },
    }),
    zt = lb({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      toast,
      icon: (bt, Lt, sn) =>
        m({
          g: bt,
          d: Lt,
          p: sn,
        }),
    }),
    rn = cb({
      frame: f,
      getState,
      text,
      escape: o,
      toast,
    }),
    dn = hb({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      toast,
    }),
    Sn = Mb({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      toast,
      openLooks,
    }),
    ee = {},
    Un = (bt, Lt) =>
      Promise.resolve(sendRaw(bt, Lt)).catch((sn) => {
        throw /UNKNOWN_COMMAND/.test(String(sn?.message || sn))
          ? new Error("Tính năng này chưa mở trên máy chủ")
          : sn;
      }),
    kn = {
      pearl: (bt) => !!bt?.thuongHai,
    },
    Zn = [
      ["meridian", () => import("/src/ui/meridian.js"), "createMeridian"],
      ["pearl", () => import("/src/ui/left-pearl.js"), "createLeftPearl"],
      ["fair", () => import("/src/ui/fair-star.js"), "createFairStar"],
      ["seal", () => import("/src/ui/war-seal.js"), "createWarSeal"],
    ];
  for (let [bt, Lt, sn] of Zn) {
    let An = null,
      ce = null,
      le = () =>
        (ce ||= Lt()
          .then(
            (St) =>
              (An = St[sn]({
                frame: f,
                send: Un,
                getState,
                text,
                escape: o,
                icon: m,
                toast,
              })),
          )
          .catch((St) => {
            ce = null;
            toast("Chưa mở được cửa sổ này");
            throw St;
          }));
    ee[bt] = {
      open: () =>
        getState()?.systems?.[bt]
          ? le().then(
              (St) => St.open(),
              () => {},
            )
          : toast("Tính năng này chưa mở"),
      isOpen: () => !!An?.isOpen(),
      onEvent: (St) => An?.onEvent?.(St),
      get el() {
        return An?.el;
      },
      close: () => {
        if (An?.close) {
          An.close();
        } else {
          if (An) {
            An.el.hidden = true;
          }
        }
      },
      sync: (St) => {
        if (An) {
          An.sync?.(St);
        } else {
          if (kn[bt]?.(St)) {
            le().then(
              (gt) => gt.sync?.(St),
              () => {},
            );
          }
        }
      },
    };
  }
  let On = qb({
      frame: f,
      send,
      getState,
      escape: o,
      toast,
    }),
    ae = qf({
      send: sendRaw,
      getState,
      toast,
    }),
    _e = pm({
      frame: f,
      send: sendRaw,
      getState,
      text,
      escape: o,
      icon: m,
      itemTip,
      hideTip,
      toast,
      openBag,
    });
  return {
    frame: f,
    openNguCac: () => Z.open(),
    openUuDai: () => nt.open(),
    openTrustee: () => vt.open(),
    openEquipShop: (bt) => R.open(bt),
    openTeam: (bt = true) => On.open(bt),
    boxLock: (bt) => ae.click(bt),
    xu: () => Z.xu(),
    syncShop: X,
    syncEnhance: (bt) => {
      kt(bt);
      Ct(bt);
      Ot.sync(bt);
      lt.sync(bt);
      _e.sync(bt);
      dt.sync(bt);
      Qt.sync(bt);
      zt.sync(bt);
      U.sync(bt);
      vt.sync(bt);
      At.sync(bt);
      Ft.sync(bt);
      Et.sync(bt);
      Yt.sync(bt);
      Wt.sync(bt);
      Gt.sync(bt);
      nn.sync(bt);
      for (let Lt of Object.values(ee)) Lt.sync(bt);
    },
    tradeStall: _e,
    openLifeSkills: (bt = "skills") => O(bt, true),
    openPets: (bt = true) => Qt.open(bt),
    collection: Sn,
    page3: ee,
    battleInfo: dn,
    dungLuyen: it,
    marriage: Et,
    ladder: rn,
    enhancing: () =>
      (!!ht && !Bt.hidden) ||
      L.open() ||
      Wt.open() ||
      Gt.open() ||
      nn.open() ||
      Ot.open() ||
      _e.puts(),
    canPut: (bt) =>
      (!!ht && !Bt.hidden) ||
      (L.open() && Gp(bt)) ||
      (Wt.open() && bt?.g === 0) ||
      Gt.open() ||
      nn.open() ||
      Ot.open() ||
      _e.puts(),
    putsAny: () => (!!ht && !Bt.hidden) || Ot.open() || _e.puts(),
    enhancePut: (bt) =>
      ht && !Bt.hidden
        ? send("putinAdd", {
            box: ht,
            item: bt,
          })
        : L.open()
          ? L.put(bt)
          : Wt.open()
            ? Wt.put(bt)
            : Gt.open()
              ? Gt.put(bt)
              : nn.open()
                ? nn.put(bt)
                : Ot.open()
                  ? Ot.put(bt)
                  : _e.put(bt),
    openSkills(bt = true) {
      if (bt && !jt.hidden) {
        jt.hidden = true;
        lt.close();
        return;
      }
      jt.hidden = false;
      if (ot === "life") {
        lt.open();
      }
      I = "";
      et();
    },
    refresh() {
      q();
      et();
      L.render();
      Ot.render();
      On.render();
    },
    isOpen: () =>
      !w.hidden ||
      !jt.hidden ||
      !K.hidden ||
      !Bt.hidden ||
      Ot.open() ||
      Z.isOpen() ||
      nt.isOpen() ||
      R.isOpen() ||
      On.isOpen() ||
      _e.isOpen() ||
      dt.isOpen() ||
      Qt.isOpen() ||
      zt.isOpen() ||
      rn.isOpen() ||
      dn.isOpen() ||
      Sn.isOpen() ||
      Object.values(ee).some((bt) => bt.isOpen()) ||
      U.isOpen() ||
      vt.isOpen() ||
      At.isOpen() ||
      it.isOpen() ||
      Et.isOpen() ||
      Ft.isOpen() ||
      Yt.isOpen() ||
      Wt.isOpen() ||
      Gt.isOpen() ||
      nn.isOpen(),
  };
}
export {
  ys,
  Da,
  Pi,
  d1,
  vr,
  Fo,
  Cs,
  Fi,
  oa,
  Ss,
  ba,
  createCharacterInventory,
  updateOrnamentEffects,
  Nb,
  jb,
  Eb,
  createItemPanels,
};
