import {
  AttackRecovery,
  AutoCombatController,
  mountActionForRoute,
} from "/src/game/auto-combat.js";
import { resolveHotbarSlot } from "/src/game/hotbar.js";
import { Ss } from "/src/ui/item-panels.js";
import { Ti, AUTO_ACTIONS, to } from "/src/ui/minimap.js";
import { Fa } from "/src/ui/skill-tooltips.js";
import { Ra, _u, O0, us } from "/src/game/teleport-routes.js";
import { _b, oc } from "/src/automation/entitlements.js";
import {
  Auto9yinSequence,
  nmkBuffAllowed,
  seedNmk,
  normalizeNmkBuff,
  LowHealthRetreat,
  observeQuota,
  startQuota,
  addonEntitlement,
  v5Glyph,
  quotaLimit,
  auto9yinCondition,
  resolveAuto9yinSkill,
} from "/src/automation/combat-policy.js";
import { Ed } from "/src/input/keymap.js";
import { createTreeFarming, zr } from "/src/automation/tree-farming.js";
import {
  CombatStepPlanner,
  Cp,
  G0,
  Tp,
  xs,
  K0,
  $p,
  kp,
} from "/src/automation/combat-movement.js";
import { factionJoinPlan } from "/src/automation/faction-joining.js";
var Xk = `/* Studio v5: compact metallic frame, gold action controls, grouped settings. */
#addon#addon#addon#addon#addon{--v5-gold:#e8c875;--v5-line:#4b5155;--v5-muted:#a8adb0;position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;box-sizing:border-box!important;width:min(1130px,calc(100vw - 30px))!important;height:min(730px,calc(100dvh - 28px))!important;max-height:calc(100dvh - 28px)!important;padding:0 0 52px!important;background:radial-gradient(ellipse at 60% 0%,#252c30,#161b1e 85%)!important;border:1px solid #89908b!important;border-radius:9px!important;box-shadow:0 16px 60px #0009,inset 0 0 0 2px #171b1e!important;overflow:hidden!important;color:#eeeae0!important;display:flex;flex-direction:column;font-family:system-ui!important;z-index:50!important}
#addon#addon#addon#addon#addon[hidden]{display:none!important}
#addon#addon#addon#addon#addon>.jxp-head{flex:0 0 48px!important;box-sizing:border-box;padding:7px 15px!important;background:linear-gradient(105deg,#282e32,#1c2327)!important;border-bottom:1px solid #727876!important;gap:16px!important;display:flex;align-items:center}
#addon#addon#addon#addon#addon .av5-brand{display:flex;align-items:center;gap:10px;flex:none;color:#f1dfa4!important;font:600 27px/1.1 Georgia,'Times New Roman',serif!important;letter-spacing:.2px}
#addon#addon#addon#addon#addon .av5-brand .av5-glyph{width:27px;height:27px}
#addon#addon#addon#addon#addon .av5-player{border-left:1px solid #737a79;padding-left:18px;font:13px system-ui;color:#ece7dc;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#addon#addon#addon#addon#addon .ad-theme-badge{margin-left:auto;font:12px system-ui!important;color:#d8ca9f!important;border:0!important;padding:0!important;white-space:nowrap}
#addon#addon#addon#addon#addon .ad-q,#addon#addon#addon#addon#addon>.jxp-head .jxp-x{position:static!important;display:grid!important;place-items:center!important;flex:none!important;align-self:center!important;width:28px!important;height:28px!important;min-height:28px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:#e9dcae!important;box-shadow:none!important;font-size:20px!important}
#addon#addon#addon#addon#addon>.jxp-body{flex:1!important;display:grid!important;grid-template-columns:170px minmax(0,1fr)!important;position:static!important;min-height:0!important;overflow:hidden!important;padding:0!important;gap:0!important}
#addon#addon#addon#addon#addon .ad-side{grid-column:1;grid-row:1;width:auto!important;min-width:0!important;padding:10px 7px!important;display:flex!important;flex-direction:column!important;gap:5px!important;overflow:auto!important;border-right:1px solid #505759!important;background:linear-gradient(100deg,#22292d,#171d21)!important}
#addon#addon#addon#addon#addon .ad-side button{display:flex!important;align-items:center!important;gap:11px!important;flex:none!important;box-sizing:border-box;min-height:43px!important;width:100%!important;padding:8px 9px!important;font:500 13px/1.25 system-ui!important;border:1px solid transparent!important;border-radius:4px!important;background:transparent!important;color:#e7e5dd!important;text-align:left!important;box-shadow:none!important}
#addon#addon#addon#addon#addon .ad-side button.on{background:linear-gradient(90deg,#51472c,#353329)!important;border-color:#7b6c43!important;box-shadow:inset 3px 0 #f2ce72!important;color:#fff1c8!important}
#addon#addon#addon#addon#addon .ad-side button:hover{background-color:#353a39!important}
#addon#addon#addon#addon#addon .av5-glyph{width:24px;height:24px;display:inline-block;vertical-align:middle;flex:none;color:#e9cb7c}
#addon#addon#addon#addon#addon .ad-side .av5-glyph{width:23px;height:23px}
#addon#addon#addon#addon#addon .av5-page-title,#addon#addon#addon#addon#addon .as-title h3,#addon#addon#addon#addon#addon .av5-recovery-title h3{font:600 25px/1.2 Georgia,'Times New Roman',serif!important;color:#eddfb2!important;margin:0 0 16px!important}
#addon#addon#addon#addon#addon .ac,#addon#addon#addon#addon#addon .ax,#addon#addon#addon#addon#addon #auto-modal{grid-column:2;grid-row:1;min-width:0!important;min-height:0!important;position:static!important}
#addon#addon#addon#addon#addon .ax{display:flex!important;flex-direction:column!important;padding:0!important;overflow:hidden!important}
#addon#addon#addon#addon#addon .v5-scroll{flex:1;min-height:0;overflow:auto;padding:16px 18px;overscroll-behavior:contain;scrollbar-width:thin}
#addon#addon#addon#addon#addon .ac-foot,#addon#addon#addon#addon#addon .am-foot{position:absolute!important;inset:auto 0 0!important;height:52px!important;min-height:52px!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:10px!important;padding:8px 14px!important;background:linear-gradient(110deg,#292f33,#22282c)!important;border:0!important;border-top:1px solid #6b716f!important;z-index:3!important;flex-wrap:nowrap!important}
#addon#addon#addon#addon#addon .ac-foot .ad-help{display:block!important;margin:0 auto 0 0!important;max-width:60%;font:12px/1.4 system-ui!important;color:#c1c1b8!important;max-height:34px;overflow:hidden}
#addon#addon#addon#addon#addon .ac-btn,#addon#addon#addon#addon#addon .ac-foot>button,#addon#addon#addon#addon#addon .ac-pick-foot>button{min-height:32px!important;height:auto!important;border:1px solid #666d6d!important;border-radius:5px!important;background:linear-gradient(#42494c,#2b3236)!important;color:#eeeae0!important;font:500 13px/1.3 system-ui!important;padding:6px 17px!important;box-shadow:inset 0 1px #ffffff0c!important;white-space:normal}
#addon#addon#addon#addon#addon .ac-btn.pri,#addon#addon#addon#addon#addon .ac-foot>.pri{background:linear-gradient(#f5d98a,#d3a74c)!important;border-color:#f3d78a!important;color:#241e12!important;box-shadow:inset 0 1px #fff2b7,0 1px 4px #0005!important;font-weight:700!important}
#addon#addon#addon#addon#addon button:disabled{opacity:.4!important;cursor:default!important}
#addon#addon#addon#addon#addon button:focus-visible,#addon#addon#addon#addon#addon input:focus-visible,#addon#addon#addon#addon#addon select:focus-visible{outline:2px solid #ffe5a0!important;outline-offset:2px}
#addon#addon#addon#addon#addon .av5-link,#addon#addon#addon#addon#addon .av5-subscription{background:transparent!important;border:0!important;color:#eac76f!important;padding:5px!important;font:500 13px/1.4 system-ui;cursor:pointer}
#addon#addon#addon#addon#addon .av5-subscription{margin-right:auto!important;color:#eadfb8!important;text-align:left;display:flex;align-items:center;gap:10px}
#addon#addon#addon#addon#addon #auto-modal{display:flex!important;flex-direction:column!important;inset:auto!important;width:auto!important;height:100%!important;max-height:none!important;overflow:hidden!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important}
#addon#addon#addon#addon#addon #auto-modal>.jxp-head{padding:14px 17px 8px!important;min-height:50px!important;flex:none!important;display:flex!important;align-items:center!important;gap:12px!important;background:transparent!important;border:0!important}
#addon#addon#addon#addon#addon #auto-modal>.jxp-head b{font:600 23px/1.2 Georgia,'Times New Roman',serif!important;color:#ede0b9!important;flex:1}
#addon#addon#addon#addon#addon .av5-back{background:none!important;color:#e8dfbd!important;border:0!important;font-size:25px!important;width:28px;padding:0!important;cursor:pointer}
#addon#addon#addon#addon#addon #auto-modal[data-kind=""] .av5-back{display:none!important}
#addon#addon#addon#addon#addon .am-state{margin:0!important;flex:none;font:500 12px/1.4 system-ui!important;padding:6px 10px!important;border:1px solid #51585b!important;border-radius:5px!important;background:linear-gradient(#2c3336,#20272b)!important;color:#cfcbc0!important;max-width:45%}
#addon#addon#addon#addon#addon #auto-modal.is-running .am-state{color:#b8df69!important;border-color:#66834c!important}
#addon#addon#addon#addon#addon #auto-modal .am-body{flex:1!important;min-height:0!important;overflow:auto!important;padding:5px 17px 16px!important;display:flex!important;flex-direction:column!important;gap:13px!important;overscroll-behavior:contain;scrollbar-width:thin}
#addon#addon#addon#addon#addon .am-menu{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;padding:0!important}
#addon#addon#addon#addon#addon .am-menu>.ac-btn{display:flex!important;align-items:center!important;gap:14px!important;text-align:left!important;min-height:86px!important;padding:12px 14px!important;border:1px solid #424b50!important;border-radius:6px!important;background:linear-gradient(120deg,#2b3338,#22292d)!important;box-shadow:inset 0 1px #ffffff08!important}
#addon#addon#addon#addon#addon .am-menu>.ac-btn:last-child{grid-column:auto!important}
#addon#addon#addon#addon#addon .am-menu>.ac-btn>.av5-glyph{width:37px;height:37px;color:#edcd7b}
#addon#addon#addon#addon#addon .am-card-copy{display:grid;gap:5px;flex:1;min-width:0}
#addon#addon#addon#addon#addon .am-card-copy b{font:600 15px/1.25 system-ui!important;color:#f3ede0!important}
#addon#addon#addon#addon#addon .am-card-copy small{font:12px/1.35 system-ui!important;color:#bfc1ba!important}
#addon#addon#addon#addon#addon .am-chevron{font-size:25px;color:#eee0ad}
#addon#addon#addon#addon#addon .am-menu>.pri{border-color:#c6a457!important;background:linear-gradient(120deg,#51472f,#2b302c)!important}
#addon#addon#addon#addon#addon .av5-section{border:1px solid #50595e;background:linear-gradient(110deg,#252d32,#20272b);border-radius:6px;padding:12px 14px;min-width:0;margin:0 0 12px}
#addon#addon#addon#addon#addon .am-body>.av5-section{margin:0!important}
#addon#addon#addon#addon#addon .av5-section h4{display:flex;align-items:center;gap:9px;font:600 19px/1.3 Georgia,'Times New Roman',serif;color:#ebdba9;margin:0 0 12px;border-bottom:1px solid #515a5d;padding-bottom:8px}
#addon#addon#addon#addon#addon .av5-section h4 .av5-glyph{width:23px;height:23px}
#addon#addon#addon#addon#addon .ax-ck{display:inline-flex!important;align-items:center!important;gap:8px!important;font:13px/1.35 system-ui!important;color:#e2e1d9!important;min-height:28px!important;margin:0!important;max-width:100%}
#addon#addon#addon#addon#addon input[type=checkbox],#addon#addon#addon#addon#addon input[type=radio]{appearance:auto!important;accent-color:#e8bd60!important;width:17px!important;height:17px!important;flex:none!important;margin:0!important}
#addon#addon#addon#addon#addon .ax-line{display:flex;align-items:center;gap:10px!important;min-height:34px!important;flex-wrap:wrap!important}
#addon#addon#addon#addon#addon input[type=range]{accent-color:#e8bd60!important}
#addon#addon#addon#addon#addon select,#addon#addon#addon#addon#addon input[type=number],#addon#addon#addon#addon#addon input[type=text]{font:13px system-ui!important;min-height:30px!important;padding:4px 8px!important;background:linear-gradient(#161c20,#22292c)!important;border:1px solid #687175!important;border-radius:4px!important;color:#f1ede0!important;box-sizing:border-box;max-width:100%}
#addon#addon#addon#addon#addon .v5-note{font:12px/1.5 system-ui!important;color:#bfc2ba!important;margin:8px 0 0}
#addon#addon#addon#addon#addon .av5-option{display:flex!important;min-height:38px!important;padding:7px 0!important;border-bottom:1px solid #444e52}
#addon#addon#addon#addon#addon .av5-option:last-child{border-bottom:0}
#addon#addon#addon#addon#addon .av5-option small{display:block;font-size:11px;color:#afb4b2;margin-top:3px}
#addon#addon#addon#addon#addon .av5-segments{display:flex;gap:4px;margin:5px 0 10px;min-width:0}
#addon#addon#addon#addon#addon .av5-segments label{flex:1;position:relative;min-width:0;padding:8px;text-align:center;border:1px solid #656d70;border-radius:4px;background:linear-gradient(#2f373b,#20272b);font:13px system-ui;cursor:pointer}
#addon#addon#addon#addon#addon .av5-segments label.on{background:linear-gradient(#f1d180,#cfa34e);color:#241f12;border-color:#ffe6a1;font-weight:600}
#addon#addon#addon#addon#addon .av5-segments input{position:absolute;opacity:0;inset:0;width:100%!important;height:100%!important;cursor:pointer}
#addon#addon#addon#addon#addon .av5-setting-row{display:flex;align-items:center;gap:15px;flex-wrap:wrap;padding:12px 0;border-bottom:1px solid #465055;font-size:13px;min-width:0}
#addon#addon#addon#addon#addon .av5-setting-row:first-child{padding-top:2px}
#addon#addon#addon#addon#addon .av5-setting-row:last-child{border-bottom:0;padding-bottom:2px}
#addon#addon#addon#addon#addon .av5-setting-row>b{font-weight:500;min-width:150px}
#addon#addon#addon#addon#addon .av5-setting-row>input[type=number]{width:100px}
#addon#addon#addon#addon#addon .av5-setting-row>input[type=text]{flex:1;min-width:140px}
#addon#addon#addon#addon#addon .av5-targets,#addon#addon#addon#addon#addon .av5-move,#addon#addon#addon#addon#addon .av5-pick-flags{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}
#addon#addon#addon#addon#addon .av5-targets label{padding:4px 8px;border:1px solid #61696b;border-radius:4px;background:#222a2e}
#addon#addon#addon#addon#addon .av5-order-preview{display:flex;align-items:center;gap:10px;flex:1}
#addon#addon#addon#addon#addon .av5-order-preview img{width:39px;height:39px;object-fit:contain;border:1px solid #b79a5a;border-radius:4px}
#addon#addon#addon#addon#addon .av5-order-preview i{font-size:20px;color:#d4cbad}
#addon#addon#addon#addon#addon .av5-plant-cards,#addon#addon#addon#addon#addon .av5-dungeon-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
#addon#addon#addon#addon#addon .av5-choice{position:relative;border:1px solid #657073;border-radius:6px;background:linear-gradient(#2c3438,#1d2529);padding:16px 10px;display:flex;flex-direction:column;align-items:center;gap:12px;color:#ede8d7;font-size:13px;cursor:pointer}
#addon#addon#addon#addon#addon .av5-choice.on{border-color:#e8c46b;background:linear-gradient(#554b31,#33352c)}
#addon#addon#addon#addon#addon .av5-choice>.av5-glyph{width:54px;height:54px}
#addon#addon#addon#addon#addon .av5-choice span{display:flex;align-items:center;gap:6px}
#addon#addon#addon#addon#addon .av5-dungeon-cards{grid-template-columns:repeat(2,minmax(0,1fr));margin:8px}
#addon#addon#addon#addon#addon .av5-dungeon-cards .av5-choice{padding:30px;min-height:150px;justify-content:center}
#addon#addon#addon#addon#addon .av5-dungeon-cards .av5-choice>input{position:absolute;right:12px;top:12px}
#addon#addon#addon#addon#addon .av5-dungeon-cards b{font:600 23px Georgia,serif;color:#eddfb4}
#addon#addon#addon#addon#addon .av5-stock{display:flex;gap:10px;align-items:center;padding:10px 14px;border:1px solid #545e62;border-radius:5px;color:#ded9c4;font-size:13px;margin:0}
#addon#addon#addon#addon#addon .av5-task-stages{display:flex;align-items:center;gap:10px;margin:12px 0}
#addon#addon#addon#addon#addon .av5-task-stages span{flex:1;text-align:center;border:1px solid #6c7371;border-radius:4px;padding:6px;color:#ddd9cb}
#addon#addon#addon#addon#addon .av5-task-stages .on{border-color:#e0b756;color:#f0ca72;background:#4c452f}
#addon#addon#addon#addon#addon .av5-quota-card{border:1px solid #c1a25b;border-radius:6px;padding:12px 15px;background:linear-gradient(100deg,#37372e,#252b2b)}
#addon#addon#addon#addon#addon .av5-quota-controls{display:flex;align-items:center;gap:20px;flex-wrap:wrap;font:14px system-ui}
#addon#addon#addon#addon#addon .av5-quota-controls>b{font-weight:500}
#addon#addon#addon#addon#addon .av5-stepper{display:flex;align-items:center;gap:2px}
#addon#addon#addon#addon#addon .av5-stepper button{width:30px;height:29px;padding:0;border:1px solid #8b8b7b;background:linear-gradient(#4a5255,#2e3538);border-radius:3px;color:#f2eddd;font-size:20px}
#addon#addon#addon#addon#addon .av5-stepper input{width:58px!important;text-align:center;min-height:29px!important}
#addon#addon#addon#addon#addon .av5-quota-bottom{display:flex;align-items:center;gap:20px;margin-top:12px}
#addon#addon#addon#addon#addon .av5-meter{height:10px;flex:1;border:1px solid #90917e;border-radius:7px;background:#171d20;overflow:hidden}
#addon#addon#addon#addon#addon .av5-meter i{display:block;height:100%;width:0;background:linear-gradient(#f3d581,#c99c43);border-radius:7px}
#addon#addon#addon#addon#addon .v5-progress{font:12px system-ui;color:#ebdfbc;min-width:150px;text-align:right}
#addon#addon#addon#addon#addon .av5-skills-link{align-self:flex-end}
#addon#addon#addon#addon#addon .av5-open-quests{align-self:center;min-width:220px;margin:0 0 4px}
#addon#addon#addon#addon#addon .as-tabs{display:flex!important;gap:0!important;border-bottom:1px solid #7a7d6c!important;margin:0 0 10px!important}
#addon#addon#addon#addon#addon .as-tabs button{flex:1;min-height:34px!important;padding:6px!important;border:0!important;border-radius:0!important;background:transparent!important;color:#dedbcf!important;font:13px system-ui!important;box-shadow:none!important}
#addon#addon#addon#addon#addon .as-tabs button.on{color:#ffdb79!important;box-shadow:inset 0 -3px #efc96b!important;font-weight:600!important}
#addon#addon#addon#addon#addon .as-options{background:transparent!important;border:0!important;padding:0!important;margin:0 0 8px!important}
#addon#addon#addon#addon#addon .as-options>summary{padding:7px!important;color:#d9c896!important;border:1px solid #535c60;border-radius:4px;font:12px system-ui}
#addon#addon#addon#addon#addon .as-options[open]>summary{display:none}
#addon#addon#addon#addon#addon .av5-skill-controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:2px 0 8px}
#addon#addon#addon#addon#addon .as-mode{display:flex!important;align-items:center!important;gap:9px!important;padding:0!important;flex:1;flex-wrap:wrap;font:12px system-ui}
#addon#addon#addon#addon#addon .as-mode>b{font-weight:400;color:#bfc0b7}
#addon#addon#addon#addon#addon .as-mode .ac-btn{margin-left:auto!important;color:#e9cb76!important;font-size:11px!important;padding:5px 7px!important}
#addon#addon#addon#addon#addon .av5-skill-controls .ax-ck{font-size:11px!important;gap:5px!important;min-height:24px!important}
#addon#addon#addon#addon#addon .av5-skill-controls input{width:14px!important;height:14px!important}
#addon#addon#addon#addon#addon .as-column-head,#addon#addon#addon#addon#addon .ax-auto-row{display:grid!important;grid-template-columns:24px 28px minmax(100px,1fr) 86px 80px!important;gap:8px!important;align-items:center!important;padding:4px 8px!important}
#addon#addon#addon#addon#addon .as-column-head{font:11px system-ui;color:#cbcabd;background:#30393e;border:1px solid #535d61;border-radius:4px 4px 0 0;min-height:28px!important}
#addon#addon#addon#addon#addon .as-skills{border:1px solid #4b555a!important;border-radius:5px!important;overflow:hidden!important}
#addon#addon#addon#addon#addon .ax-auto-row{min-height:35px!important;height:auto!important;border-bottom:1px solid #414b50!important;background:#242d32!important}
#addon#addon#addon#addon#addon .ax-auto-row:nth-child(odd){background:#20282d!important}
#addon#addon#addon#addon#addon .ax-auto-enable{display:contents!important}
#addon#addon#addon#addon#addon .ax-auto-enable>span{grid-column:1;grid-row:1;font:12px system-ui;color:#e9dfc1;text-align:center}
#addon#addon#addon#addon#addon .ax-auto-enable>input{grid-column:2;grid-row:1}
#addon#addon#addon#addon#addon .ax-auto-pick{grid-column:3;grid-row:1;min-width:0!important;min-height:30px!important;padding:0!important;border:0!important;background:transparent!important;display:flex!important;align-items:center!important;gap:10px!important;color:#ede9dc!important;text-align:left;font:12px system-ui!important}
#addon#addon#addon#addon#addon .ax-auto-pick img{width:28px!important;height:28px!important;object-fit:contain;border:1px solid #93815a;border-radius:3px}
#addon#addon#addon#addon#addon .ax-auto-pick>b{width:28px;font-size:23px;color:#9c9f93;text-align:center}
#addon#addon#addon#addon#addon .ax-auto-gap{grid-column:4;grid-row:1;display:flex;align-items:center;position:relative}
#addon#addon#addon#addon#addon .ax-auto-gap input{width:100%!important;min-height:25px!important;height:25px!important;padding:2px 15px 2px 7px!important;text-align:left}
#addon#addon#addon#addon#addon .ax-auto-gap span{font-size:10px;position:absolute;right:23px;pointer-events:none;color:#c9c7b7}
#addon#addon#addon#addon#addon .av5-order-buttons{grid-column:5;grid-row:1;display:flex;justify-content:center;gap:5px}
#addon#addon#addon#addon#addon .av5-order-buttons>.ac-btn{width:28px;min-width:0!important;min-height:24px!important;height:24px!important;padding:0!important;font-size:16px!important}
#addon#addon#addon#addon#addon .as-page{overflow:visible!important;height:auto!important;max-height:none!important;min-height:0!important}
#addon#addon#addon#addon#addon .as-backup{display:flex!important;align-items:center!important;gap:10px;padding:8px!important;background:#222a2e!important;border:1px solid #4d575a!important;margin-top:8px!important}
#addon#addon#addon#addon#addon .as-backup>b{display:none}
#addon#addon#addon#addon#addon .as-backup .ax-line{gap:10px!important}
#addon#addon#addon#addon#addon .as-backup .ag-use{width:30px!important;height:30px!important;flex-basis:30px!important}
#addon#addon#addon#addon#addon .as-backup .ax-ck,#addon#addon#addon#addon#addon .as-backup .ax-lbl{font-size:12px!important}
#addon#addon#addon#addon#addon .ax-box{padding:12px!important;background:#232c31!important;border:1px solid #4d575c!important;border-radius:5px!important;margin-bottom:12px!important}
#addon#addon#addon#addon#addon .ax-row{display:flex;gap:8px;flex-wrap:wrap}
#addon#addon#addon#addon#addon .ag-use{width:44px!important;height:44px!important;flex:0 0 44px!important;border-radius:4px!important;border:1px solid #a38b53!important;background:linear-gradient(#141b1f,#283138)!important;padding:2px!important;color:#cfc7ae!important}
#addon#addon#addon#addon#addon .ag-use img{width:100%!important;height:100%!important;object-fit:contain}
#addon#addon#addon#addon#addon .av5-recovery-title{display:flex;gap:15px;align-items:center;flex-wrap:wrap;margin-bottom:15px}
#addon#addon#addon#addon#addon .av5-recovery-title h3{margin:0!important}
#addon#addon#addon#addon#addon .av5-recovery-title>span{font:12px system-ui;color:#e4ca83;padding:5px 10px;border:1px solid #b99e59;border-radius:16px;background:#393426}
#addon#addon#addon#addon#addon .av5-recovery-title .av5-link{margin-left:auto}
#addon#addon#addon#addon#addon .av5-recovery-grid{display:grid;grid-template-columns:minmax(0,.43fr) minmax(0,.57fr);gap:14px;align-items:start}
#addon#addon#addon#addon#addon .av5-recovery-grid>.av5-section{min-width:0}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-line{gap:7px!important;padding:4px 0}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-range{width:85px!important;min-width:40px!important;flex:1}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-ctl{display:flex;align-items:center;gap:4px!important;flex:1;min-width:125px}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-step{display:none!important}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-pc{width:36px;font-size:12px;color:#f0dfa2}
#addon#addon#addon#addon#addon .ax-item{display:flex;align-items:center;gap:6px!important;min-width:0!important;padding:4px 6px!important;background:#151d21!important;border:1px solid #5b6568!important;border-radius:4px!important;color:#e7e5d6!important;font:11px system-ui!important;max-width:145px}
#addon#addon#addon#addon#addon .ax-item img{width:24px;height:24px;object-fit:contain}
#addon#addon#addon#addon#addon .av5-rec-flags{display:flex;flex-wrap:wrap;gap:4px 10px;border-top:1px solid #4c565b;margin-top:7px;padding-top:7px}
#addon#addon#addon#addon#addon .av5-safety{border-color:#b39753;background:linear-gradient(105deg,#303329,#20292b)}
#addon#addon#addon#addon#addon .av5-threshold{display:flex;align-items:center;gap:14px;font-size:13px;margin:9px 0}
#addon#addon#addon#addon#addon .av5-threshold b{font-size:17px;color:#ee8270;border:1px solid #7e7970;border-radius:4px;padding:5px 20px;background:#151d20}
#addon#addon#addon#addon#addon .v5-point{font:12px/1.5 system-ui;color:#e1d1a7;margin:8px 0}
#addon#addon#addon#addon#addon .v5-safety-actions{display:flex;gap:6px;flex-wrap:wrap}
#addon#addon#addon#addon#addon .v5-safety-actions>.ac-btn{font-size:12px!important;padding:6px 8px!important;color:#efd286!important;border-color:#a58c4e!important}
#addon#addon#addon#addon#addon .v5-safety-actions>.av5-link{font-size:11px!important}
#addon#addon#addon#addon#addon .ax-buffs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;margin-top:8px}
#addon#addon#addon#addon#addon .ax-buff{position:relative!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:7px!important;border:1px solid #535d60!important;border-radius:5px!important;background:#232c30!important;padding:10px 4px!important;min-width:0}
#addon#addon#addon#addon#addon .av5-buff-enable{position:absolute;top:3px;left:3px}
#addon#addon#addon#addon#addon .ax-buff>.ag-use{width:48px!important;height:48px!important;flex-basis:48px!important}
#addon#addon#addon#addon#addon .ax-buff>b{font:11px/1.2 system-ui;text-align:center;color:#e9e2cb;min-height:25px}
#addon#addon#addon#addon#addon .ax-buff .sm{font-size:10px!important}
#addon#addon#addon#addon#addon .ax-buff .sm input{width:13px!important;height:13px!important}
#addon#addon#addon#addon#addon .av5-heal-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #4e585d;font-size:12px}
#addon#addon#addon#addon#addon .av5-heal-row>.ag-use{width:38px!important;height:38px!important;flex-basis:38px!important}
#addon#addon#addon#addon#addon .av5-heal-row>b{font-weight:500;flex:1}
#addon#addon#addon#addon#addon .av5-heal-row>span{color:#c6c3ae;font-size:11px}
#addon#addon#addon#addon#addon .av5-heal-target{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:12px;margin-top:8px}
#addon#addon#addon#addon#addon .av5-visibility{margin-bottom:14px}
#addon#addon#addon#addon#addon .av5-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 6px;border-bottom:1px solid #414c51;font-size:13px}
#addon#addon#addon#addon#addon .av5-switch-row:last-child{border:0}
#addon#addon#addon#addon#addon .av5-switch-row input{appearance:none!important;position:relative;width:36px!important;height:20px!important;border:1px solid #707b7e!important;border-radius:12px!important;background:#1c2428!important;cursor:pointer}
#addon#addon#addon#addon#addon .av5-switch-row input:before{content:'';position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#b6bdbe;transition:transform .12s}
#addon#addon#addon#addon#addon .av5-switch-row input:checked{background:#d4ac53!important;border-color:#f4d584!important}
#addon#addon#addon#addon#addon .av5-switch-row input:checked:before{transform:translateX(16px);background:#fff0c3}
#addon#addon#addon#addon#addon .ac:not(.ax){padding:16px 17px!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}
#addon#addon#addon#addon#addon .ac-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;overflow:auto!important;min-height:0!important;padding:0!important;align-content:start}
#addon#addon#addon#addon#addon .ac-card{display:grid!important;grid-template-columns:20px minmax(40px,1fr) 20px minmax(40px,1fr)!important;gap:5px!important;align-items:center!important;position:relative!important;min-height:91px!important;padding:9px!important;border:1px solid #444f54!important;border-radius:6px!important;background:linear-gradient(120deg,#2a3338,#20292d)!important}
#addon#addon#addon#addon#addon .av5-combo-number{font:600 12px system-ui;background:#715c2d;color:#fff1bb;border-radius:3px;padding:3px;text-align:center;align-self:start}
#addon#addon#addon#addon#addon .av5-combo-arrow{text-align:center;color:#e2dbc1;font-size:20px}
#addon#addon#addon#addon#addon .ac-sk,#addon#addon#addon#addon#addon .ac-bk{min-width:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:5px!important;padding:0!important;border:0!important;background:transparent!important;color:#e7e3d2!important}
#addon#addon#addon#addon#addon .ac-card .ac-ico{width:45px!important;height:45px!important;border:1px solid #9d8754!important;border-radius:4px!important;background:#151e22!important;display:grid;place-items:center;font-size:24px}
#addon#addon#addon#addon#addon .ac-card .ac-ico img{max-width:100%;max-height:100%;object-fit:contain}
#addon#addon#addon#addon#addon .ac-sk b,#addon#addon#addon#addon#addon .ac-bk small{font:10px/1.25 system-ui!important;max-width:90px;text-align:center;min-height:24px}
#addon#addon#addon#addon#addon .ag-cols{min-height:0!important;overflow:auto!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;align-content:start!important}
#addon#addon#addon#addon#addon .ag-col{min-height:0!important;padding:10px!important;border:1px solid #515b5e!important;border-radius:6px!important;background:linear-gradient(120deg,#283137,#1d272b)!important;display:flex!important;flex-direction:column!important;gap:8px!important}
#addon#addon#addon#addon#addon .ag-hd b{font:600 17px Georgia,serif!important;color:#ead9a6!important}
#addon#addon#addon#addon#addon .ag-take{min-height:28px!important;font:11px system-ui!important;color:#dcca96!important;background:#30393e!important;border:1px solid #5b6568!important;border-radius:4px!important;padding:5px!important}
#addon#addon#addon#addon#addon .ag-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important;justify-items:center!important}
#addon#addon#addon#addon#addon .ag-sl{width:min(52px,100%)!important;height:52px!important;border:1px solid #a38b50!important;border-radius:4px!important;background:#151e23!important;box-shadow:none!important;padding:3px!important}
#addon#addon#addon#addon#addon .ag-sl small{font-size:9px!important;color:#a9b2b5!important}
#addon#addon#addon#addon#addon .ag-uses{display:flex!important;justify-content:center!important;gap:7px!important}
#addon#addon#addon#addon#addon .ag-uses .ag-use{width:38px!important;height:38px!important;flex-basis:38px!important}
#addon#addon#addon#addon#addon .ag-sec{font:11px system-ui!important;text-transform:none!important;color:#c8c9ba!important;margin:2px 0!important}
#addon#addon#addon#addon#addon .av5-wear{width:100%;margin-top:4px}
#addon#addon#addon#addon#addon .ag-pager{display:flex;align-items:center;gap:10px;margin-right:auto}
#addon#addon#addon#addon#addon .ag-pager button{width:30px;height:30px;border:1px solid #626d71;border-radius:4px;background:#303b41;color:#dfd7bd}
#addon#addon#addon#addon#addon .ac-pick{position:absolute!important;inset:58px 17px 62px auto!important;width:min(440px,calc(100% - 35px))!important;box-sizing:border-box!important;z-index:5!important;max-height:none!important;min-height:0!important;display:flex!important;flex-direction:column!important;background:linear-gradient(120deg,#2c353b,#1a2429)!important;border:1px solid #858b7a!important;border-radius:7px!important;padding:14px!important;box-shadow:0 8px 32px #000a!important;overflow:hidden!important}
#addon#addon#addon#addon#addon .ac-pick h3{font:600 22px/1.2 Georgia,serif!important;color:#ead9a7!important;margin:0 0 12px!important}
#addon#addon#addon#addon#addon .ac-opts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;overflow:auto!important;min-height:0!important;flex:1!important;align-content:start!important}
#addon#addon#addon#addon#addon .ac-opts>button{display:flex!important;align-items:center!important;gap:9px!important;min-height:61px!important;padding:7px!important;border:1px solid #556168!important;background:#222e34!important;color:#e9e4d5!important;border-radius:5px!important;text-align:left;font:12px system-ui!important;min-width:0}
#addon#addon#addon#addon#addon .ac-opts>button.on{border-color:#e3bf65!important;background:#48432e!important}
#addon#addon#addon#addon#addon .ac-opts .ac-ico{width:39px!important;height:39px!important;flex:none!important}
#addon#addon#addon#addon#addon .ac-opts img{width:100%!important;height:100%!important;object-fit:contain}
#addon#addon#addon#addon#addon .ac-pick-foot{flex:none;display:flex!important;gap:8px;justify-content:flex-end;padding-top:12px}
#addon#addon#addon#addon#addon .ap{grid-column:2;grid-row:1;min-height:0!important;min-width:0!important;display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)!important;grid-template-rows:auto minmax(140px,1fr) auto auto!important;gap:10px!important;padding:14px 17px!important;overflow:hidden!important;background:transparent!important}
#addon#addon#addon#addon#addon .ap>.av5-page-title{grid-column:1/-1;grid-row:1;margin:0!important}
#addon#addon#addon#addon#addon .ap-top{grid-column:1!important;grid-row:2!important;min-width:0!important;min-height:0!important;border:1px solid #4e5c62!important;background:#19242a!important;border-radius:6px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;padding:10px!important}
#addon#addon#addon#addon#addon .ap-list{grid-column:2!important;grid-row:2/5!important;display:flex!important;flex-direction:column!important;min-height:0!important;overflow:hidden!important;border:1px solid #4e5c62!important;border-radius:6px!important;background:#1d282e!important}
#addon#addon#addon#addon#addon .ap-card{grid-column:1!important;grid-row:3!important;min-height:0!important;max-height:110px!important;padding:8px!important;border:1px solid #4e5c62!important;background:#202b31!important;border-radius:5px!important;overflow:auto!important;display:flex!important;align-items:center!important;gap:8px!important}
#addon#addon#addon#addon#addon .ap-card .ap-body,#addon#addon#addon#addon#addon .ap-card .ap-lv{display:none!important}
#addon#addon#addon#addon#addon .ap-card .ap-hint{font-size:11px!important;margin:0!important}
#addon#addon#addon#addon#addon .ap-go{flex:none!important;margin:0 0 0 auto!important;font:600 11px system-ui!important;min-height:28px!important;padding:5px 10px!important;background:linear-gradient(#efd082,#cda047)!important;color:#231e13!important;border:1px solid #f5d98e!important;border-radius:4px!important}
#addon#addon#addon#addon#addon .ap-go.off{background:#303c42!important;color:#b4b8b1!important;border-color:#596368!important}
#addon#addon#addon#addon#addon .ap-rows{min-height:0!important;flex:1;overflow:auto!important;padding:7px!important}
#addon#addon#addon#addon#addon .ap-row{display:flex!important;align-items:center!important;gap:9px!important;min-height:44px!important;padding:5px 7px!important;margin:0 0 5px!important;background:#263239!important;border:1px solid #3f4d55!important;border-radius:4px!important;color:#e6e4d7!important}
#addon#addon#addon#addon#addon .ap-row img{width:33px!important;height:33px!important;object-fit:contain}
#addon#addon#addon#addon#addon .ap-row b{font:12px system-ui!important}
#addon#addon#addon#addon#addon .ap-row small{font-size:10px!important}
#addon#addon#addon#addon#addon .ad-sub{display:flex!important;gap:3px!important;padding:5px!important;background:#283339!important;border-bottom:1px solid #4e5b61!important}
#addon#addon#addon#addon#addon .ad-sub button{min-height:27px!important;padding:4px!important;flex:1!important;background:#263238!important;border:1px solid #58666c!important;border-radius:3px!important;color:#dbdfd5!important;font:11px system-ui!important}
#addon#addon#addon#addon#addon .ad-sub button.on{background:linear-gradient(#f0d181,#cda24b)!important;border-color:#f1d285!important;color:#252014!important}
#addon#addon#addon#addon#addon .ad-ring{max-width:100%!important;max-height:calc(100% - 34px)!important;flex:1;min-height:110px}
#addon#addon#addon#addon#addon .ap-pages,#addon#addon#addon#addon#addon .ad-pages{display:flex!important;justify-content:center;gap:15px!important;background:none!important;padding:5px!important;flex:none}
#addon#addon#addon#addon#addon .ap-pages button,#addon#addon#addon#addon#addon .ad-pages button{width:31px!important;height:31px!important;border:1px solid #7e8782!important;background:linear-gradient(#344147,#1d282e)!important;color:#ebe3ca!important;border-radius:50%!important;font:12px system-ui!important;padding:0!important;box-shadow:none!important}
#addon#addon#addon#addon#addon .ap-pages button.on,#addon#addon#addon#addon#addon .ad-pages button.on{border-color:#f6d581!important;color:#ffe5a0!important;background:#605332!important}
#addon#addon#addon#addon#addon .av5-med-strip{grid-column:1!important;grid-row:4!important;min-width:0!important;border:1px solid #525f64!important;border-radius:5px!important;background:#222e34!important}
#addon#addon#addon#addon#addon .mobile-med-settings{padding:9px!important;overflow:auto!important}
#addon#addon#addon#addon#addon .mobile-med-settings h3{font:600 14px Georgia,serif!important;color:#e8d8a3!important;margin:0 0 8px!important}
#addon#addon#addon#addon#addon .mobile-med-settings>p{display:none!important}
#addon#addon#addon#addon#addon .av5-med-strip .mobile-med-settings{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
#addon#addon#addon#addon#addon .av5-med-strip h3{grid-column:1/-1}
#addon#addon#addon#addon#addon .mobile-med-row{display:flex!important;align-items:center!important;gap:5px!important;margin:0!important;min-width:0!important;font:11px system-ui!important}
#addon#addon#addon#addon#addon .mobile-med-row>span{width:24px;flex:none}
#addon#addon#addon#addon#addon .mobile-med-row img{width:24px!important;height:24px!important;object-fit:contain}
#addon#addon#addon#addon#addon .mobile-med-row label{min-width:0;flex:1}
#addon#addon#addon#addon#addon .mobile-med-row select{font-size:10px!important;width:100%!important;min-height:25px!important;margin-top:3px!important;padding:2px!important}
#addon#addon#addon#addon#addon:has(.ad-mid)>.jxp-body{grid-template-columns:170px minmax(0,1fr) minmax(270px,.9fr)!important}
#addon#addon#addon#addon#addon .ad-mid,#addon#addon#addon#addon#addon .ad-right{min-height:0!important;min-width:0!important;padding:14px!important;border-color:#4e5a60!important}
#addon#addon#addon#addon#addon .ad-grid{overflow:auto!important;min-height:0!important;align-content:start}
#addon#addon#addon#addon#addon .ad-cell{border-color:#526067!important;background:#1d282f!important;border-radius:4px!important}
#addon#addon#addon#addon#addon .ad-pager button{background:#303f46!important;color:#ddd9c8!important;border:1px solid #5d6a70!important;border-radius:4px!important}
@media(max-width:1050px){#addon#addon#addon#addon#addon>.jxp-body{grid-template-columns:150px minmax(0,1fr)!important}#addon#addon#addon#addon#addon .ad-side button{font-size:12px!important;gap:8px!important;padding:8px 5px!important}#addon#addon#addon#addon#addon .av5-player{font-size:12px;padding-left:12px}#addon#addon#addon#addon#addon .av5-recovery-grid{grid-template-columns:minmax(0,.45fr) minmax(0,.55fr)}#addon#addon#addon#addon#addon .v5-scroll{padding:13px!important}#addon#addon#addon#addon#addon .av5-recovery-title{gap:8px}#addon#addon#addon#addon#addon .av5-recovery-title h3{font-size:23px!important}#addon#addon#addon#addon#addon .ac-grid{gap:7px!important}#addon#addon#addon#addon#addon .ac-card{padding:6px!important;grid-template-columns:16px minmax(35px,1fr) 15px minmax(35px,1fr)!important}}
@media(orientation:landscape) and (max-height:560px){
 #addon#addon#addon#addon#addon{width:calc(100vw - 16px)!important;height:calc(100dvh - 12px)!important;max-height:calc(100dvh - 12px)!important;border-radius:7px!important;padding-bottom:42px!important}
 #addon#addon#addon#addon#addon>.jxp-head{flex-basis:37px!important;padding:5px 10px!important;gap:10px!important}
 #addon#addon#addon#addon#addon .av5-brand{font-size:21px!important;gap:7px!important}
 #addon#addon#addon#addon#addon .av5-brand .av5-glyph{width:21px;height:21px}
 #addon#addon#addon#addon#addon .av5-player{font-size:11px;padding-left:10px}
 #addon#addon#addon#addon#addon .ad-theme-badge{font-size:10px!important}
 #addon#addon#addon#addon#addon>.jxp-body{grid-template-columns:127px minmax(0,1fr)!important}
 #addon#addon#addon#addon#addon .ad-side{padding:6px 5px!important;gap:3px!important}
 #addon#addon#addon#addon#addon .ad-side button{min-height:32px!important;padding:5px!important;font-size:10px!important;gap:7px!important}
 #addon#addon#addon#addon#addon .ad-side .av5-glyph{width:18px;height:18px}
 #addon#addon#addon#addon#addon #auto-modal>.jxp-head{padding:8px 12px 4px!important;min-height:37px!important}
 #addon#addon#addon#addon#addon #auto-modal>.jxp-head b{font-size:19px!important}
 #addon#addon#addon#addon#addon .am-state{font-size:10px!important;padding:4px 7px!important}
 #addon#addon#addon#addon#addon #auto-modal .am-body{padding:5px 12px 10px!important;gap:9px!important}
 #addon#addon#addon#addon#addon .am-menu{gap:7px!important}
 #addon#addon#addon#addon#addon .am-menu>.ac-btn{min-height:61px!important;padding:8px 10px!important;gap:10px!important}
 #addon#addon#addon#addon#addon .am-menu>.ac-btn>.av5-glyph{width:27px;height:27px}
 #addon#addon#addon#addon#addon .am-card-copy b{font-size:12px!important}
 #addon#addon#addon#addon#addon .am-card-copy small{font-size:10px!important;line-height:1.2!important}
 #addon#addon#addon#addon#addon .ac-foot,#addon#addon#addon#addon#addon .am-foot{height:42px!important;min-height:42px!important;padding:6px 11px!important;gap:8px!important}
 #addon#addon#addon#addon#addon .ac-foot>button,#addon#addon#addon#addon#addon .am-foot>.ac-btn{min-height:29px!important;padding:5px 13px!important;font-size:11px!important}
 #addon#addon#addon#addon#addon .ac-foot .ad-help{font-size:10px!important;max-width:55%;max-height:27px}
 #addon#addon#addon#addon#addon .v5-scroll{padding:10px 12px!important}
 #addon#addon#addon#addon#addon .av5-section{padding:9px 10px;margin-bottom:9px}
 #addon#addon#addon#addon#addon .av5-section h4{font-size:17px;margin-bottom:8px;padding-bottom:6px}
 #addon#addon#addon#addon#addon .av5-page-title,#addon#addon#addon#addon#addon .as-title h3,#addon#addon#addon#addon#addon .av5-recovery-title h3{font-size:20px!important;margin-bottom:9px!important}
 #addon#addon#addon#addon#addon .ax-ck{font-size:11px!important;min-height:25px!important}
 #addon#addon#addon#addon#addon .av5-setting-row{padding:8px 0;gap:9px;font-size:11px}
 #addon#addon#addon#addon#addon .av5-setting-row>b{min-width:126px}
 #addon#addon#addon#addon#addon .av5-recovery-grid{grid-template-columns:minmax(0,.46fr) minmax(0,.54fr);gap:10px}
 #addon#addon#addon#addon#addon .av5-recovery-title>span{font-size:10px}
 #addon#addon#addon#addon#addon .as-tabs button{font-size:11px!important;min-height:30px!important}
 #addon#addon#addon#addon#addon .as-options>summary{font-size:11px;padding:6px!important}
 #addon#addon#addon#addon#addon .as-options[open]>summary{display:list-item}
 #addon#addon#addon#addon#addon .av5-skill-controls{padding-top:8px}
 #addon#addon#addon#addon#addon .as-column-head,#addon#addon#addon#addon#addon .ax-auto-row{grid-template-columns:20px 25px minmax(80px,1fr) 75px 64px!important;gap:6px!important;padding:4px 6px!important}
 #addon#addon#addon#addon#addon .ax-auto-pick{font-size:11px!important}
 #addon#addon#addon#addon#addon .av5-order-buttons>.ac-btn{width:26px!important}
 #addon#addon#addon#addon#addon .ac:not(.ax){padding:10px 12px!important}
 #addon#addon#addon#addon#addon .ac-card{min-height:78px!important}
 #addon#addon#addon#addon#addon .ac-card .ac-ico{width:34px!important;height:34px!important}
 #addon#addon#addon#addon#addon .ac-sk b,#addon#addon#addon#addon#addon .ac-bk small{font-size:9px!important;min-height:20px}
 #addon#addon#addon#addon#addon .ac-pick{inset:43px 10px 50px auto!important;width:min(390px,calc(100% - 145px))!important;padding:10px!important}
 #addon#addon#addon#addon#addon .ac-pick h3{font-size:18px!important}
 #addon#addon#addon#addon#addon .ac-opts>button{min-height:48px!important;font-size:11px!important}
 #addon#addon#addon#addon#addon .ac-opts .ac-ico{width:30px!important;height:30px!important}
 #addon#addon#addon#addon#addon .ap{padding:8px 12px!important;gap:6px!important;grid-template-rows:auto minmax(110px,1fr) auto auto!important}
 #addon#addon#addon#addon#addon .ap-top{padding:5px!important}
 #addon#addon#addon#addon#addon .ap-card{padding:5px!important;max-height:45px!important}
 #addon#addon#addon#addon#addon .ap-pages{gap:12px!important;padding:2px!important}
 #addon#addon#addon#addon#addon .ap-pages button{width:24px!important;height:24px!important;font-size:10px!important}
 #addon#addon#addon#addon#addon .av5-med-strip .mobile-med-settings{padding:5px!important;gap:3px!important}
 #addon#addon#addon#addon#addon .av5-med-strip h3{font-size:11px!important;margin-bottom:2px!important}
 #addon#addon#addon#addon#addon .mobile-med-row label{font-size:9px!important}
 #addon#addon#addon#addon#addon .mobile-med-row select{min-height:21px!important;font-size:9px!important}
 #addon#addon#addon#addon#addon .ap-row{min-height:36px!important;margin-bottom:4px!important;padding:4px!important}
 #addon#addon#addon#addon#addon .ap-row img{width:27px!important;height:27px!important}
 #addon#addon#addon#addon#addon .ap-row b{font-size:10px!important}
 #addon#addon#addon#addon#addon .ap-row small{font-size:9px!important}
 #addon#addon#addon#addon#addon:has(.ad-mid)>.jxp-body{grid-template-columns:127px minmax(0,1fr) minmax(220px,.85fr)!important}
}
@media(max-width:600px) and (orientation:portrait){#addon#addon#addon#addon#addon{width:calc(100vw - 16px)!important;height:calc(100dvh - 18px)!important}#addon#addon#addon#addon#addon .av5-player{display:none}#addon#addon#addon#addon#addon>.jxp-body{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:48px minmax(0,1fr)!important}#addon#addon#addon#addon#addon .ad-side{grid-column:1!important;grid-row:1!important;flex-direction:row!important;padding:4px!important;border-right:0!important;border-bottom:1px solid #586165}#addon#addon#addon#addon#addon .ad-side button{width:auto!important;min-width:max-content!important;min-height:36px!important;font-size:11px!important;gap:5px!important}#addon#addon#addon#addon#addon .ac,#addon#addon#addon#addon#addon #auto-modal,#addon#addon#addon#addon#addon .ap{grid-column:1!important;grid-row:2!important}#addon#addon#addon#addon#addon .am-menu{grid-template-columns:1fr!important}#addon#addon#addon#addon#addon .av5-recovery-grid{grid-template-columns:1fr!important}#addon#addon#addon#addon#addon .ac-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#addon#addon#addon#addon#addon .av5-quota-controls{gap:9px}#addon#addon#addon#addon#addon .as-column-head,#addon#addon#addon#addon#addon .ax-auto-row{grid-template-columns:17px 22px minmax(60px,1fr) 59px 54px!important;gap:4px!important}#addon#addon#addon#addon#addon .ax-auto-pick{gap:5px!important;font-size:10px!important}#addon#addon#addon#addon#addon .av5-order-buttons>.ac-btn{width:23px!important}#addon#addon#addon#addon#addon .ac-pick{inset:58px 10px 60px!important;width:auto!important}#addon#addon#addon#addon#addon .ac-foot .ad-help{max-width:50%;font-size:10px!important}#addon#addon#addon#addon#addon .ap{grid-template-columns:1fr!important;grid-template-rows:auto minmax(160px,1fr) auto auto minmax(180px,1fr)!important;overflow:auto!important}#addon#addon#addon#addon#addon .ap-list{grid-column:1!important;grid-row:5!important}#addon#addon#addon#addon#addon .ap-top{grid-row:2!important}#addon#addon#addon#addon#addon .ap-card{grid-row:3!important}#addon#addon#addon#addon#addon .ag-cols{grid-template-columns:1fr!important}}

/* The embedded Auto footer must anchor to the window, rather than the content pane. */
#addon#addon#addon#addon#addon #auto-modal>.am-foot{position:absolute!important;inset:auto 0 0!important;width:auto!important;height:52px!important;min-height:52px!important;padding:8px 14px!important;z-index:3!important;display:flex!important;flex-wrap:nowrap!important;background:linear-gradient(110deg,#292f33,#22282c)!important}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon #auto-modal>.am-foot{height:42px!important;min-height:42px!important;padding:6px 11px!important}}

#addon#addon#addon#addon#addon .am-foot:before{content:none!important;display:none!important}
#addon#addon#addon#addon#addon .av5-brand{font-style:normal!important}

#addon#addon#addon#addon#addon .ax-buffs{grid-template-columns:repeat(5,minmax(0,1fr))!important}
#addon#addon#addon#addon#addon .ax-buff{padding:8px 3px!important}
#addon#addon#addon#addon#addon .ax-buff>.ag-use{width:44px!important;height:44px!important;flex-basis:44px!important}
#addon#addon#addon#addon#addon .ax-buff>b{font-size:10px!important;min-height:25px}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-ctl{min-width:94px!important}
#addon#addon#addon#addon#addon .av5-recovery-grid .ax-item{max-width:116px!important;font-size:10px!important}
#addon#addon#addon#addon#addon .av5-all-sets{display:flex!important;gap:4px!important;flex:none!important;margin:0 0 12px!important}
#addon#addon#addon#addon#addon .av5-all-sets button{flex:1!important;min-height:35px!important;padding:5px!important;border:1px solid #57656b!important;background:linear-gradient(#2f3b42,#1c282e)!important;color:#e6e1cf!important;border-radius:4px!important;font:12px system-ui!important}
#addon#addon#addon#addon#addon .av5-all-sets button.sel{border-color:#d2b05b!important;background:linear-gradient(#514932,#33372f)!important;color:#ffe2a1!important}
#addon#addon#addon#addon#addon .av5-all-sets small{display:block;font-size:9px;color:#b9df7c}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .ax-buffs{gap:4px!important}#addon#addon#addon#addon#addon .ax-buff>.ag-use{width:36px!important;height:36px!important;flex-basis:36px!important}#addon#addon#addon#addon#addon .ax-buff>b{font-size:9px!important}#addon#addon#addon#addon#addon .ax-buff .sm{font-size:8px!important;gap:3px!important}#addon#addon#addon#addon#addon .ax-buff .sm input{width:10px!important;height:10px!important}#addon#addon#addon#addon#addon .av5-all-sets{margin-bottom:8px!important}}
#addon#addon#addon#addon#addon .av5-med-open{display:flex;align-items:center;justify-content:space-between;gap:4px;width:100%;min-width:0;padding:5px 6px;margin-top:4px;border:1px solid #69787e;border-radius:3px;background:#16232a;color:#e6dfc5;font:10px/1.3 system-ui;text-align:left}
#addon#addon#addon#addon#addon .av5-med-open i{font-size:16px;font-style:normal;color:#e7c875}
#addon#addon#addon#addon#addon .av5-med-picker .ac-opts{display:flex!important;flex-direction:column!important;gap:8px!important}
#addon#addon#addon#addon#addon .av5-med-picker .ac-opts>button{flex:none!important;min-height:60px!important}
#addon#addon#addon#addon#addon .av5-med-picker .ac-opts>button>span:nth-child(2){flex:1!important}
#addon#addon#addon#addon#addon .av5-empty-med{display:grid;place-items:center;color:#8f9c9d;font-size:32px}
#addon#addon#addon#addon#addon .av5-picker-search{flex:none;min-height:33px;background:#152128;border:1px solid #617278;border-radius:4px;padding:6px 9px;color:#eee9db;margin-bottom:10px;font:12px system-ui}
#addon#addon#addon#addon#addon .ac-opts>button.av5-filtered{display:none!important}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .av5-med-open{font-size:9px;padding:3px;margin-top:2px}#addon#addon#addon#addon#addon .av5-med-picker .ac-opts>button{min-height:43px!important}#addon#addon#addon#addon#addon .av5-picker-search{min-height:27px;margin-bottom:7px}}
/* The wheel measures its own viewport; centering must not collapse its inline-size container. */
#addon#addon#addon#addon#addon .ap .ad-ring{width:100%!important;align-self:stretch!important;container-type:size!important;min-height:100px!important;position:relative!important}
#addon#addon#addon#addon#addon .ap .ad-wheel{--r:clamp(30px,5vw,56px)}
@supports(width:1cqw){#addon#addon#addon#addon#addon .ap .ad-wheel{--r:min(58px,calc((100cqw - 18px) * 50 / var(--ww)),calc((100cqh - 16px) * 50 / var(--wh)))}}
/* Touch shortcuts: medicines in a vertical rail to the left of the larger wheel. */
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip){grid-template-areas:none!important;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr)!important;grid-template-rows:auto minmax(0,1fr) auto!important}
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-top{grid-column:1!important;grid-row:2/4!important;display:grid!important;grid-template-columns:76px minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) auto!important;gap:6px!important;overflow:hidden!important}
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-list{grid-column:2!important;grid-row:2!important}
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-card{grid-column:2!important;grid-row:3!important;max-height:56px!important}
#addon#addon#addon#addon#addon .ap-top>.av5-med-strip{grid-column:1!important;grid-row:1/3!important;align-self:stretch!important;display:grid!important;align-items:center!important;min-width:0!important;border:0!important;background:none!important}
#addon#addon#addon#addon#addon .ap-top>.av5-med-strip .av5-med-slots{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;height:100%!important;padding:0!important;gap:8px!important;overflow:visible!important}
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip) .ad-ring{grid-column:2!important;grid-row:1!important;width:100%!important;height:100%!important;max-height:none!important;min-height:0!important}
#addon#addon#addon#addon#addon .ap:has(.av5-med-strip) .ap-pages{grid-column:2!important;grid-row:2!important}
#addon#addon#addon#addon#addon .av5-med-slot{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:2px!important;box-sizing:border-box!important;width:100%!important;height:58px!important;min-height:44px!important;margin:0!important;padding:3px!important;border-radius:5px!important}
#addon#addon#addon#addon#addon .av5-med-slot-art{display:grid;place-items:center;width:34px;height:34px;font:24px/1 system-ui;color:#e7c875}
#addon#addon#addon#addon#addon .av5-med-slot-art img{width:100%!important;height:100%!important;object-fit:contain!important}
#addon#addon#addon#addon#addon .av5-med-slot-label{font:11px/13px system-ui!important;white-space:nowrap!important;color:#eee6ca}
@supports(width:1cqw){#addon#addon#addon#addon#addon .ap:has(.av5-med-strip) .ad-wheel{--r:min(76px,calc((100cqw - 18px) * 50 / var(--ww)),calc((100cqh - 16px) * 50 / var(--wh)))}}
@media(orientation:landscape) and (max-height:560px){
 #addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-top{grid-template-columns:60px minmax(0,1fr)!important;gap:5px!important}
 #addon#addon#addon#addon#addon .av5-med-slot{height:44px!important;padding:2px!important;gap:1px!important}
 #addon#addon#addon#addon#addon .av5-med-slot-art{width:26px;height:26px}
 #addon#addon#addon#addon#addon .av5-med-slot-label{font-size:9px!important;line-height:11px!important}
}
@media(max-width:600px) and (orientation:portrait){
 #addon#addon#addon#addon#addon .ap:has(.av5-med-strip){grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(220px,1.1fr) minmax(160px,1fr) auto!important}
 #addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-top{grid-column:1!important;grid-row:2!important}
 #addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-list{grid-column:1!important;grid-row:3!important}
 #addon#addon#addon#addon#addon .ap:has(.av5-med-strip)>.ap-card{grid-column:1!important;grid-row:4!important}
}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .ap{grid-template-rows:auto minmax(170px,1fr) auto auto!important;overflow:auto!important}}
#addon#addon#addon#addon#addon .as-skills{display:block!important;gap:0!important;padding:0!important}
#addon#addon#addon#addon#addon .as-column-head,#addon#addon#addon#addon#addon .ax-auto-row{box-sizing:border-box!important}
#addon#addon#addon#addon#addon .ax-auto-row{min-height:34px!important;padding:2px 8px!important}
#addon#addon#addon#addon#addon .ax-auto-pick{min-height:28px!important}
#addon#addon#addon#addon#addon .ax-auto-pick img{box-sizing:border-box!important;width:27px!important;height:27px!important}
#addon#addon#addon#addon#addon .am-menu>.ac-btn>.av5-auto-art{width:55px!important;height:55px!important;object-fit:contain!important;flex:none!important;filter:drop-shadow(0 2px 2px #0009)!important}
#addon#addon#addon#addon#addon .av5-nav-art{width:28px!important;height:28px!important;flex:none!important;object-fit:contain;filter:drop-shadow(0 1px 1px #0009)}
#addon#addon#addon#addon#addon .av5-brand-art{width:31px!important;height:31px!important;object-fit:contain;filter:drop-shadow(0 1px 1px #0009)}
#addon#addon#addon#addon#addon .av5-dungeon-art{width:74px!important;height:74px!important;object-fit:contain;filter:drop-shadow(0 2px 2px #0009)}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .am-menu>.ac-btn>.av5-auto-art{width:39px!important;height:39px!important}#addon#addon#addon#addon#addon .av5-nav-art{width:22px!important;height:22px!important}#addon#addon#addon#addon#addon .av5-brand-art{width:24px!important;height:24px!important}}

/* Equal square equipment slots and centered secondary row. Native actions are unchanged. */
#addon#addon#addon#addon#addon .ag-col{--gear-size:52px;--gear-gap:8px}
#addon#addon#addon#addon#addon .ag-hd{min-height:30px!important;display:flex!important;align-items:center!important;gap:6px!important}
#addon#addon#addon#addon#addon .ag-key{min-width:64px!important;height:26px!important;padding:3px 8px!important;font-size:11px!important}
#addon#addon#addon#addon#addon .ag-grid{width:max-content!important;max-width:100%!important;align-self:center!important;grid-template-columns:repeat(3,var(--gear-size))!important;gap:var(--gear-gap)!important;margin:0!important}
#addon#addon#addon#addon#addon .av5-gear-pair{display:flex!important;justify-content:center!important;gap:var(--gear-gap)!important}
#addon#addon#addon#addon#addon .ag-sl,#addon#addon#addon#addon#addon .ag-uses .ag-use{box-sizing:border-box!important;width:var(--gear-size)!important;height:var(--gear-size)!important;min-width:var(--gear-size)!important;min-height:var(--gear-size)!important;flex:0 0 var(--gear-size)!important;aspect-ratio:1!important}
#addon#addon#addon#addon#addon .ag-uses{gap:var(--gear-gap)!important}
#addon#addon#addon#addon#addon .ag-take,#addon#addon#addon#addon#addon .av5-wear{box-sizing:border-box!important;width:100%!important;min-height:34px!important;height:34px!important;display:flex!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:5px 8px!important;font-size:11px!important}
@media(max-width:1000px){#addon#addon#addon#addon#addon .ag-col{--gear-size:42px;--gear-gap:6px;padding:8px!important}#addon#addon#addon#addon#addon .ag-cols{gap:8px!important}}
@media(max-width:720px){#addon#addon#addon#addon#addon .ag-cols{grid-template-columns:repeat(2,minmax(0,1fr))!important}#addon#addon#addon#addon .ag-col{--gear-size:40px;--gear-gap:5px}}

/* Combo pairs share one row: explicitly clear legacy book row/column spans. */
#addon#addon#addon#addon#addon .ac-grid{grid-auto-rows:max-content!important;align-content:start!important;gap:10px!important}
#addon#addon#addon#addon#addon .ac-card{box-sizing:border-box!important;grid-template-columns:minmax(0,1fr) 20px minmax(0,1fr)!important;grid-template-rows:auto!important;gap:8px!important;min-height:122px!important;padding:24px 10px 12px!important;align-items:start!important}
#addon#addon#addon#addon#addon .av5-combo-number{position:absolute!important;left:8px!important;top:7px!important;min-width:18px!important;box-sizing:border-box!important;font-size:10px!important;padding:2px 4px!important;line-height:14px!important}
#addon#addon#addon#addon#addon .ac-card>.ac-sk,#addon#addon#addon#addon#addon .ac-card>.ac-bk{grid-row:1!important;grid-column:auto!important;min-height:0!important;width:100%!important;box-sizing:border-box!important;align-self:start!important;border:0!important;border-radius:4px!important;box-shadow:none!important;gap:7px!important;text-align:center!important}
#addon#addon#addon#addon#addon .ac-card>.ac-sk{grid-column:1!important}
#addon#addon#addon#addon#addon .ac-card>.av5-combo-arrow{grid-row:1!important;grid-column:2!important;align-self:start!important;line-height:46px!important;font-size:22px!important}
#addon#addon#addon#addon#addon .ac-card>.ac-bk{grid-column:3!important}
#addon#addon#addon#addon#addon .ac-card .ac-ico{box-sizing:border-box!important;grid-row:auto!important;grid-column:auto!important;width:46px!important;height:46px!important;min-width:46px!important;flex:none!important;aspect-ratio:1!important;border-radius:5px!important;box-shadow:none!important}
#addon#addon#addon#addon#addon .ac-card .ac-ico img{width:100%!important;height:100%!important;object-fit:contain!important}
#addon#addon#addon#addon#addon .ac-card .ac-sk b,#addon#addon#addon#addon#addon .ac-card .ac-bk small{box-sizing:border-box!important;width:100%!important;min-height:28px!important;margin:0!important;font:500 11px/14px system-ui!important;white-space:normal!important;overflow:hidden!important;display:-webkit-box!important;-webkit-box-orient:vertical!important;-webkit-line-clamp:2!important;overflow-wrap:anywhere!important}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .ac-card{min-height:106px!important;padding:20px 7px 9px!important;gap:5px!important}#addon#addon#addon#addon#addon .ac-card .ac-ico{width:38px!important;height:38px!important;min-width:38px!important}#addon#addon#addon#addon#addon .ac-card>.av5-combo-arrow{line-height:38px!important;font-size:19px!important}#addon#addon#addon#addon#addon .ac-card .ac-sk b,#addon#addon#addon#addon#addon .ac-card .ac-bk small{font-size:10px!important;line-height:13px!important;min-height:26px!important}}
@media(max-width:720px){#addon#addon#addon#addon#addon .ac-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}

/* Let each gear set occupy its full content height inside the scrolling grid. */
#addon#addon#addon#addon#addon .ag-cols{grid-auto-rows:max-content!important;align-items:start!important;align-content:start!important}
#addon#addon#addon#addon#addon .ag-col{height:max-content!important;min-height:max-content!important;align-self:start!important;box-sizing:border-box!important}
#addon#addon#addon#addon#addon .ag-col>*{flex-shrink:0!important}
#addon#addon#addon#addon#addon .ag-grid{grid-auto-rows:var(--gear-size)!important;grid-template-rows:repeat(2,var(--gear-size))!important;height:auto!important}
@media(max-width:600px) and (orientation:portrait){#addon#addon#addon#addon#addon .ag-cols{grid-template-columns:1fr!important}}

/* Access status is a compact second line in the Auto footer. */
#addon#addon#addon#addon#addon .av5-subscription-info{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:3px!important;min-width:0!important;flex:1!important}
#addon#addon#addon#addon#addon .av5-subscription-info>.av5-subscription{margin:0!important;padding:0!important;min-height:0!important;text-align:left!important;white-space:normal!important}
#addon#addon#addon#addon#addon .av5-license{display:block!important;font:11px/1.35 system-ui!important;color:#bfc6c7!important;white-space:normal!important;overflow-wrap:anywhere!important}
#addon#addon#addon#addon#addon .av5-license[data-license="expired"]{color:#efb4a8!important}
@media(orientation:landscape) and (max-height:560px){#addon#addon#addon#addon#addon .av5-license{font-size:9px!important}#addon#addon#addon#addon#addon .am-foot{gap:8px!important}}

#addon#addon#addon#addon#addon .av5-paid-notice{box-sizing:border-box;padding:10px 12px;margin:0 0 10px;border:1px solid #897347;border-radius:5px;background:#363023;color:#ead6a3;font:12px/1.45 system-ui}
#addon#addon#addon#addon#addon .av5-paid-notice>.av5-link{display:inline-block;margin-left:6px;color:#ffe4a0;text-decoration:underline}
#addon#addon#addon#addon#addon button[data-paid-locked]{opacity:.5!important;cursor:not-allowed!important}

/* Auto9Yin skill board: e16ce04a.ini has 10 attack, 5 support, one weapon slot. */
#addon#addon#addon#addon#addon .a9-title{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
#addon#addon#addon#addon#addon .a9-title h3{margin:0!important}
#addon#addon#addon#addon#addon .a9-title>.ac-btn{font:12px system-ui;padding:7px 12px!important;min-height:32px!important;white-space:nowrap}
#addon#addon#addon#addon#addon .a9-import-mobile{display:none}
#addon#addon#addon#addon#addon .a9-controls{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;font:13px system-ui}
#addon#addon#addon#addon#addon .a9-controls>div,#addon#addon#addon#addon#addon .a9-mode{display:flex;align-items:center;gap:18px}
#addon#addon#addon#addon#addon .a9-board{max-width:900px;margin:0 auto;font:13px system-ui}
#addon#addon#addon#addon#addon .a9-group{min-width:0;margin:0 0 16px}
#addon#addon#addon#addon#addon .a9-group h4,#addon#addon#addon#addon#addon .a9-base h4{display:flex;align-items:center;gap:10px;color:#ebd59a;font:600 14px system-ui;margin:0 0 9px}
#addon#addon#addon#addon#addon .a9-group h4 small{font:11px system-ui;color:#9babae}
#addon#addon#addon#addon#addon .a9-slot-row{display:grid;gap:8px;grid-template-columns:repeat(10,minmax(0,1fr))}
#addon#addon#addon#addon#addon .a9-slot-row.aid{grid-template-columns:repeat(5,minmax(0,1fr))}
#addon#addon#addon#addon#addon .a9-slot{position:relative;min-width:0;text-align:center}
#addon#addon#addon#addon#addon .a9-slot-pick{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;padding:4px!important;border:1px solid #697476!important;border-radius:5px!important;background:linear-gradient(#182024,#11171b)!important;color:#8b9698!important;box-shadow:inset 0 1px #ffffff0b!important;cursor:pointer}
#addon#addon#addon#addon#addon .a9-slot-pick img{display:block;width:48px;height:48px;object-fit:contain;pointer-events:none}
#addon#addon#addon#addon#addon .a9-slot-pick>b{font:30px system-ui!important}
#addon#addon#addon#addon#addon .a9-slot.empty .a9-slot-pick{border-style:dashed!important}
#addon#addon#addon#addon#addon .a9-slot.selected .a9-slot-pick{border:2px solid #e6c36d!important;box-shadow:0 0 0 1px #d8b45c38,inset 0 0 16px #d9b45b15!important}
#addon#addon#addon#addon#addon .a9-slot.off .a9-slot-pick img{filter:grayscale(1);opacity:.45}
#addon#addon#addon#addon#addon .a9-number{position:absolute;left:4px;top:3px;font:600 10px system-ui;color:#efe3c5;background:#11191ec9;border-radius:2px;padding:0 3px;pointer-events:none}
#addon#addon#addon#addon#addon .a9-enable{position:absolute;right:0;top:42px;display:flex;align-items:center;justify-content:center;width:25px;height:25px;border-radius:4px;background:#151e22e8;cursor:pointer}
#addon#addon#addon#addon#addon .a9-enable input{width:15px!important;height:15px!important;min-width:0!important;min-height:0!important;margin:0!important;accent-color:#ddbc67}
#addon#addon#addon#addon#addon .a9-skill-name{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin-top:5px;line-height:15px;font-size:10px;color:#cbd3d3}
#addon#addon#addon#addon#addon .a9-support{display:grid;grid-template-columns:minmax(0,5fr) minmax(150px,3fr);align-items:start;gap:36px}
#addon#addon#addon#addon#addon .a9-base>div{display:flex;align-items:center;gap:12px}
#addon#addon#addon#addon#addon .a9-base .ag-use{width:62px!important;height:66px!important;flex-basis:62px!important}
#addon#addon#addon#addon#addon .a9-detail{display:grid;grid-template-columns:minmax(120px,1fr) auto auto;gap:16px;align-items:center;padding:12px 14px;border:1px solid #586368;border-radius:5px;background:#20292e}
#addon#addon#addon#addon#addon .a9-detail-name{min-width:0}
#addon#addon#addon#addon#addon .a9-detail-name b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;color:#eee4c9}
#addon#addon#addon#addon#addon .a9-detail-name small{display:block;font-size:11px;color:#a5b1b4;margin-top:5px}
#addon#addon#addon#addon#addon .a9-delay{display:flex;align-items:center;gap:7px;white-space:nowrap;font-size:12px;color:#aebbbd}
#addon#addon#addon#addon#addon .a9-delay input{width:55px!important;min-height:30px!important;padding:4px 6px!important;text-align:center}
#addon#addon#addon#addon#addon .a9-edit{display:flex;gap:5px;align-items:center}
#addon#addon#addon#addon#addon .a9-edit .ac-btn{font:12px system-ui;padding:5px 9px!important;min-height:30px!important}
#addon#addon#addon#addon#addon .a9-edit .ac-btn[aria-label]{font-size:16px;padding:3px 9px!important}
#addon#addon#addon#addon#addon .a9-note{font:11px system-ui;color:#99a9ac;margin:9px 0 0}
@media(orientation:landscape) and (max-height:560px){
 #addon#addon#addon#addon#addon .a9-title{margin-bottom:3px}
 #addon#addon#addon#addon#addon .a9-title h3{font-size:18px!important}
 #addon#addon#addon#addon#addon .a9-title>.ac-btn{min-height:25px!important;padding:4px 7px!important;font-size:10px}
 #addon#addon#addon#addon#addon .a9-import-mobile{display:inline-flex;min-height:23px!important;padding:3px 6px!important;font-size:10px}
 #addon#addon#addon#addon#addon .a9-controls{margin-bottom:6px;gap:8px;font-size:11px}
 #addon#addon#addon#addon#addon .a9-controls .ax-ck{min-height:20px!important;font-size:11px!important;gap:5px}
 #addon#addon#addon#addon#addon .a9-group{margin-bottom:7px}
 #addon#addon#addon#addon#addon .a9-group h4,#addon#addon#addon#addon#addon .a9-base h4{font-size:12px;margin-bottom:4px}
 #addon#addon#addon#addon#addon .a9-slot-row{gap:4px}
 #addon#addon#addon#addon#addon .a9-slot-pick{height:45px;border-radius:4px!important;padding:2px!important}
 #addon#addon#addon#addon#addon .a9-slot-pick img{width:36px;height:36px}
 #addon#addon#addon#addon#addon .a9-enable{width:23px;height:23px;top:24px}
 #addon#addon#addon#addon#addon .a9-enable input{width:13px!important;height:13px!important}
 #addon#addon#addon#addon#addon .a9-skill-name{display:none}
 #addon#addon#addon#addon#addon .a9-support{grid-template-columns:minmax(0,5fr) minmax(120px,3fr);gap:20px}
 #addon#addon#addon#addon#addon .a9-base .ag-use{width:43px!important;height:45px!important;flex-basis:43px!important}
 #addon#addon#addon#addon#addon .a9-base .ax-ck{font-size:10px!important;max-width:90px}
 #addon#addon#addon#addon#addon .a9-detail{grid-template-columns:minmax(80px,1fr) auto auto;gap:8px;padding:5px 8px}
 #addon#addon#addon#addon#addon .a9-detail-name{grid-column:auto}
 #addon#addon#addon#addon#addon .a9-detail-name b{font-size:11px}
 #addon#addon#addon#addon#addon .a9-detail-name small,#addon#addon#addon#addon#addon .a9-note{display:none}
 #addon#addon#addon#addon#addon .a9-delay{font-size:10px;gap:4px}
 #addon#addon#addon#addon#addon .a9-delay input{min-height:25px!important;width:43px!important}
 #addon#addon#addon#addon#addon .a9-edit{justify-content:flex-end}
 #addon#addon#addon#addon#addon .a9-edit .ac-btn{min-height:25px!important;font-size:10px;padding:3px 7px!important}
}
@media(max-width:600px) and (orientation:portrait){
 #addon#addon#addon#addon#addon .a9-slot-row.atk{grid-template-columns:repeat(5,minmax(0,1fr))}
 #addon#addon#addon#addon#addon .a9-support{grid-template-columns:minmax(0,1fr);gap:4px}
 #addon#addon#addon#addon#addon .a9-slot-pick{height:50px}
 #addon#addon#addon#addon#addon .a9-slot-pick img{width:37px;height:37px}
 #addon#addon#addon#addon#addon .a9-enable{top:28px}
 #addon#addon#addon#addon#addon .a9-detail{grid-template-columns:1fr;gap:10px}
 #addon#addon#addon#addon#addon .a9-edit{justify-content:flex-start}
}

/* Skill settings own their surfaces; global section styles belong to the site shell. */
#addon#addon#addon#addon#addon :is(.a9-group,.a9-base){background:#20292e!important;color:#e8e9e5!important}
#addon#addon#addon#addon#addon :is(.a9-group,.a9-base) :is(label,small){color:#cbd3d3!important}
@media(pointer:coarse){#addon#addon#addon#addon#addon .ad-q,#addon#addon#addon#addon#addon>.jxp-head .jxp-x{width:36px!important;height:36px!important;min-height:36px!important}}
`;
var Uk = (() => {
  let i = ["Máu", "Sinh lực", "Nội lực"],
    n = (r) =>
      r.dataset.input === "touch" &&
      ["phone", "phone-landscape", "phone-portrait", "tablet"].includes(
        r.dataset.layout,
      ),
    t = (r) => `${r.g},${r.d},${r.p}`,
    e = (r) =>
      (r?.inventory || []).filter(
        (l) => l.g === 1 && l.d === 0 && !l.slot && (l.n ?? 1) > 0,
      );
  function o(r) {
    let l = new Map();
    for (let d of e(r)) {
      let s = t(d),
        p = l.get(s);
      if (p) {
        p.count += d.n ?? 1;
      } else {
        l.set(s, {
          ...d,
          key: s,
          count: d.n ?? 1,
        });
      }
    }
    return [...l.values()];
  }
  function a({ getState, send, text, escape: s, toast, onConfigure }) {
    let g = document.createElement("style");
    g.textContent = `
 #mobile-medicines{position:fixed;inset:0;pointer-events:none;z-index:9}#mobile-medicines[hidden]{display:none!important}
 html:not([data-input="touch"]) #mobile-medicines,html[data-layout="desktop"] #mobile-medicines,html:not([data-input="touch"]) #addon [data-side="meds"],html[data-layout="desktop"] #addon [data-side="meds"],html[data-layout="desktop"] #addon .mobile-med-settings,html:not([data-input="touch"]) #addon .mobile-med-settings{display:none!important}
 #mobile-medicines button{position:absolute;box-sizing:border-box;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;width:var(--med-size);height:var(--med-size);padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;color:#fff4dc}
 #mobile-medicines button *{pointer-events:none}
 #mobile-medicines img{width:100%;height:100%;object-fit:contain}#mobile-medicines small{position:absolute;left:-10px;right:-10px;top:100%;font:600 9px/14px system-ui;text-shadow:0 1px 2px #000;white-space:nowrap}#mobile-medicines em{position:absolute;bottom:0;right:1px;font:600 10px system-ui;color:white;text-shadow:0 1px 2px #000}#mobile-medicines button:disabled{opacity:.5}#mobile-medicines button:focus-visible{outline:2px solid white}
 #addon .mobile-med-settings{overflow:auto;padding:16px;min-width:0}#addon .mobile-med-row{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;margin:14px 0;align-items:center}#addon .mobile-med-row img{width:38px;height:38px;object-fit:contain}#addon .mobile-med-row select{display:block;width:100%;min-height:40px;background:#20242a;color:#fff4dc;border:1px solid #716344;border-radius:5px;margin-top:5px}#addon .mobile-med-row label{min-width:0}#addon .mobile-med-settings p{color:#b9bdc4;font-size:12px}
 `;
    document.head.append(g);
    let u = document.createElement("div");
    u.id = "mobile-medicines";
    u.hidden = true;
    let c = i.map((E, S) => {
      let P = document.createElement("button");
      P.type = "button";
      P.innerHTML = "<span>+</span><em></em><small>" + E + "</small>";
      let q = null,
        N = -1 / 0;
      P.addEventListener("pointerdown", (D) => {
        if (!(D.pointerType === "mouse" || D.button > 0 || P.disabled || q)) {
          D.preventDefault();
          D.stopPropagation();
          q = {
            id: D.pointerId,
            x: D.clientX,
            y: D.clientY,
          };
          try {
            P.setPointerCapture(D.pointerId);
          } catch {}
        }
      });
      P.addEventListener("pointerup", (D) => {
        if (!q || q.id !== D.pointerId) return;
        let V = q;
        q = null;
        N = performance.now();
        D.preventDefault();
        D.stopPropagation();
        try {
          P.releasePointerCapture(D.pointerId);
        } catch {}
        if (
          !P.disabled &&
          !P.hidden &&
          Math.hypot(D.clientX - V.x, D.clientY - V.y) <= 12
        ) {
          k(S);
        }
      });
      for (let D of ["pointercancel", "lostpointercapture"])
        P.addEventListener(D, (V) => {
          if (q?.id === V.pointerId) {
            q = null;
            N = performance.now();
          }
        });
      P.onclick = (D) => {
        if (
          D.pointerType === "mouse" ||
          D.detail === 0 ||
          performance.now() - N > 750
        ) {
          k(S);
        }
      };
      u.append(P);
      return P;
    });
    document.body.append(u);
    for (let E of [
      "pointerdown",
      "pointerup",
      "touchstart",
      "touchend",
      "mousedown",
      "click",
    ])
      u.addEventListener(E, (S) => S.stopPropagation());
    let m = "",
      f = ["", "", ""],
      w = "",
      x = null,
      b = "",
      v = () => n(document.documentElement);
    function y() {
      let E = getState()?.player,
        S = E ? "jx2web.mobile-medicines.v1:" + String(E.name || E.id) : "";
      if (S !== m) {
        m = S;
        f = ["", "", ""];
        try {
          let P = JSON.parse(localStorage.getItem(S));
          if (Array.isArray(P)) {
            f = f.map((q, N) => (/^1,0,\d+$/.test(P[N]) ? P[N] : ""));
          }
        } catch {}
        w = "";
      }
    }
    function k(E) {
      if (!v()) return;
      y();
      let S = getState();
      if (!f[E]) {
        onConfigure();
        return;
      }
      if (!S?.player || S.player.dead) return;
      let P = e(S).find((N) => t(N) === f[E]);
      if (!P) {
        toast("Hết dược phẩm này trong hành trang");
        return;
      }
      let q = S.itemCd?.[f[E]];
      if (!(q && q[0] > S.time)) {
        send("item", {
          item: P.idx,
        });
      }
    }
    function C() {
      y();
      let mwheelElement = document.querySelector("#mwheel"),
        S = getState();
      u.hidden =
        !v() ||
        !S?.player ||
        !mwheelElement ||
        getComputedStyle(mwheelElement).display === "none";
      if (u.hidden) return;
      let P = [5, 6, 7].map((B) =>
        mwheelElement.querySelector(`[data-k="${B}"]`)?.getBoundingClientRect(),
      );
      if (P.some((B) => !B?.width)) {
        u.hidden = true;
        return;
      }
      let [[q, N], [D, V], [ft, Q]] = P.map((B) => [
          B.x + B.width / 2,
          B.y + B.height / 2,
        ]),
        X = 2 * (q * (V - Q) + D * (Q - N) + ft * (N - V));
      if (Math.abs(X) < 0.001) {
        u.hidden = true;
        return;
      }
      let lt = q * q + N * N,
        jt = D * D + V * V,
        _t = ft * ft + Q * Q,
        st = (lt * (V - Q) + jt * (Q - N) + _t * (N - V)) / X,
        ot = (lt * (ft - D) + jt * (q - ft) + _t * (D - q)) / X,
        xt = Math.atan2(V - ot, D - st),
        I = document.documentElement.dataset.layout === "tablet" ? 36 : 32,
        A = o(S);
      P.forEach((B, j) => {
        let F = B.x + B.width / 2 - st,
          J = B.y + B.height / 2 - ot,
          _ = Math.atan2(J, F),
          et = Math.atan2(Math.sin(_ - xt), Math.cos(_ - xt)),
          O = xt + et * 0.64,
          ct = Math.hypot(F, J) + B.width / 2 + I / 2 + 16,
          yt = c[j];
        yt.style.cssText = `--med-size:${I}px;left:${st + Math.cos(O) * ct - I / 2}px;top:${ot + Math.sin(O) * ct - I / 2}px`;
        let at = A.find((kt) => kt.key === f[j]),
          tt = f[j] ? Ti(...f[j].split(",").map(Number)) : "";
        yt.hidden = !f[j] || !tt;
        let firstElementChild = yt.firstElementChild;
        if (firstElementChild.dataset.src !== (tt || "+"))
          if (
            ((firstElementChild.dataset.src = tt || "+"),
            firstElementChild.replaceChildren(),
            tt)
          ) {
            let kt = document.createElement("img");
            kt.src = tt;
            kt.alt = "";
            firstElementChild.append(kt);
          } else firstElementChild.textContent = "+";
        let L = S.itemCd?.[f[j]],
          K = L && L[0] > S.time;
        yt.disabled = !!(f[j] && (!at || K || S.player.dead));
        yt.querySelector("em").textContent = K
          ? String(Math.ceil((L[0] - S.time) / 1e3))
          : at
            ? String(at.count)
            : "";
        yt.setAttribute(
          "aria-label",
          i[j] +
            ": " +
            (at
              ? text(at.name)
              : f[j]
                ? "Hết dược phẩm"
                : "Chọn dược trong Add-on"),
        );
      });
    }
    let T = -1;
    function $(E, S) {
      if (!E) return;
      y();
      x = E;
      b = S;
      let P = E.classList.contains("av5-med-strip"),
        q = o(getState()),
        N = JSON.stringify([
          P,
          f,
          q.map((D) => [D.key, D.name, D.count, Ti(D.g, D.d, D.p)]),
        ]);
      if (!(N === w && E.querySelector(".mobile-med-settings"))) {
        w = N;
        if (P) {
          E.innerHTML = `<div class="mobile-med-settings av5-med-slots" role="group" aria-label="Dược phẩm trên HUD mobile">${i
            .map((D, V) => {
              let ft = q.find((X) => X.key === f[V]),
                Q = f[V] ? text(ft?.name || "Hết dược phẩm") : "Chọn dược phẩm";
              return `<button type="button" class="av5-med-open av5-med-slot" data-mobile-med-open="${V}" aria-label="${D}: ${s(Q)}" title="${s(Q)}"><span class="av5-med-slot-art">${f[V] ? `<img src="${Ti(...f[V].split(",").map(Number))}" alt="">` : "+"}</span><span class="av5-med-slot-label">${D}</span></button>`;
            })
            .join("")}</div>`;
          return;
        }
        E.innerHTML = `${S ? `<nav class="ad-side">${S}</nav>` : ""}<div class="mobile-med-settings"><h3>Dược phẩm trên HUD mobile</h3>${i
          .map((D, V) => {
            let ft = q.find((Q) => Q.key === f[V]);
            return `<div class="mobile-med-row"><span>${f[V] ? `<img src="${Ti(...f[V].split(",").map(Number))}" alt="">` : ""}</span><label>${D}<button type="button" class="av5-med-open" data-mobile-med-open="${V}">${f[V] ? s(ft ? text(ft.name) : "Hết dược phẩm") : "Chọn dược phẩm"} <i>›</i></button></label></div>`;
          })
          .join("")}<p>Ô chưa chọn sẽ không hiện trên HUD.</p></div>`;
      }
    }
    function M() {
      document.querySelector("#addon .av5-med-picker")?.remove();
      if (T < 0) return;
      let addonElement = document.getElementById("addon");
      if (!addonElement) return;
      let S = f[T],
        P = o(getState()),
        q = document.createElement("section");
      q.className = "ac-pick av5-med-picker";
      q.setAttribute("role", "dialog");
      q.setAttribute("aria-label", "Chọn dược phẩm · " + i[T]);
      q.innerHTML = `<h3>Chọn dược phẩm · ${i[T]}</h3><div class="ac-opts"><button type="button" data-med-value="" class="${S ? "" : "on"}"><span class="ac-ico av5-empty-med">∅</span><span>Để trống</span></button>${P.map((N) => `<button type="button" data-med-value="${N.key}" class="${N.key === S ? "on" : ""}" aria-pressed="${N.key === S}"><span class="ac-ico"><img src="${Ti(N.g, N.d, N.p)}" alt=""></span><span>${s(text(N.name))}</span><b>×${N.count}</b></button>`).join("")}</div><p class="v5-note">ⓘ Icon hiện trên HUD sau khi chọn vật phẩm. Ô trống được ẩn.</p><div class="ac-pick-foot"><button type="button" data-med-close>Đóng</button></div>`;
      addonElement.append(q);
    }
    document.addEventListener("click", (E) => {
      let S = E.target.closest?.("#addon [data-mobile-med-open]");
      if (S && v()) {
        y();
        T = Number(S.dataset.mobileMedOpen);
        if (T >= 0 && T < 3) {
          M();
        }
        return;
      }
      let P = E.target.closest?.("#addon .av5-med-picker [data-med-value]");
      if (P && v() && T >= 0) {
        y();
        let medValue = P.dataset.medValue;
        if (medValue && !o(getState()).some((N) => N.key === medValue)) return;
        f[T] = medValue;
        try {
          localStorage.setItem(m, JSON.stringify(f));
        } catch {
          toast("Không lưu được thiết lập trên thiết bị");
        }
        T = -1;
        M();
        w = "";
        C();
        $(x, b);
        return;
      }
      if (E.target.closest?.("#addon [data-med-close]")) {
        T = -1;
        M();
      }
    });
    document.addEventListener(
      "keydown",
      (E) => {
        if (
          E.key === "Escape" &&
          document.querySelector("#addon .av5-med-picker")
        ) {
          E.stopPropagation();
          E.preventDefault();
          T = -1;
          M();
        }
      },
      true,
    );
    document.addEventListener("change", (E) => {
      let S = E.target.closest?.("#addon [data-mobile-med]");
      if (!S || !v()) return;
      y();
      let P = Number(S.dataset.mobileMed);
      if (P < 0 || P > 2 || !Number.isInteger(P)) return;
      let q = S.value;
      if (!(q && !o(getState()).some((N) => N.key === q))) {
        f[P] = q;
        try {
          localStorage.setItem(m, JSON.stringify(f));
        } catch {
          toast("Không lưu được thiết lập trên thiết bị");
        }
        w = "";
        C();
        $(x, b);
      }
    });
    new MutationObserver(C).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-layout", "data-input"],
    });
    addEventListener("resize", C);
    return {
      update: C,
      renderSettings: $,
      mobile: v,
    };
  }
  return a;
})();
var Ub = 9;
var l2 = 5;
var Qk = 12;
var Qb = 400;
var Yb = 18;
var s0 = 6;
var tx = 4;
function nx(i = {}) {
  let n = (a, r) => {
      let l = new Set();
      return Array.from(
        {
          length: r,
        },
        (d, s) => {
          let p = Number(i[a]?.[s]);
          return !Number.isSafeInteger(p) || p <= 0 || l.has(p)
            ? 0
            : (l.add(p), p);
        },
      );
    },
    t = (a, r) =>
      Array.from(
        {
          length: r,
        },
        (l, d) => i[a]?.[d] !== false,
      ),
    e = (a, r, l) =>
      Array.from(
        {
          length: r,
        },
        (d, s) => {
          let p = Number(i[a]?.[s]);
          return i[a]?.[s] == null || !Number.isFinite(p)
            ? l
            : Math.max(0, Math.min(3600, p));
        },
      ),
    o = Number(i.baseSkill);
  return {
    atk: n("atk", 10),
    aid: n("aid", 5),
    atkOn: t("atkOn", 10),
    aidOn: t("aidOn", 5),
    atkGap: e("atkGap", 10, 0),
    aidGap: e("aidGap", 5, 0),
    atkMode: i.atkMode === "cycle" ? "cycle" : "priority",
    baseSkill: Number.isSafeInteger(o) && o > 0 ? o : 0,
    basicOn: i.basicOn !== false,
    hitMonsters: i.hitMonsters !== false,
    hitPlayers: i.hitPlayers === true,
  };
}
var za = {
  hunt: "Đánh quái / PK",
  sumon: "Sư môn",
  thuong: "Thương hội",
  plant: "Trồng cây",
  dungeon: "Vượt ải",
  battle: "Báo danh chiến trường",
  quest: "Nhiệm vụ",
};
var l0 = ["fire", "seed", "small", "big"];
function wa(i = {}) {
  return i.battle
    ? "battle"
    : i.on
      ? i.sumon
        ? "sumon"
        : i.thuong
          ? "thuong"
          : i.tk || i.th
            ? "dungeon"
            : l0.some((n) => i[n])
              ? "plant"
              : ""
      : "";
}
function Jb(i, n = {}) {
  return (
    i === "sumon" ||
    i === "thuong" ||
    i === "pk" ||
    i === "quest" ||
    (i === "dungeon" && (n.tk !== false || n.th === true))
  );
}
function sc(i, n, t = i) {
  let e = {
    ...i,
    on: ["sumon", "thuong", "plant", "dungeon", "battle"].includes(n),
    sumon: n === "sumon",
    thuong: n === "thuong",
    battle: n === "battle",
  };
  for (let o of l0) e[o] = n === "plant" && t[o] === true;
  e.tk = n === "dungeon" && t.tk !== false;
  e.th = n === "dungeon" && t.th === true;
  return e;
}
var Yk = {
  50010001: 200,
  50010002: 200,
  50010003: 200,
  50010004: 200,
  50010005: 200,
  50010006: 200,
  50010007: 200,
  50010008: 200,
  50010009: 200,
  50010010: 200,
  50010012: 200,
  50010013: 200,
  50010014: 200,
  50010015: 200,
  50010016: 200,
  50010017: 200,
  50010018: 200,
  50010019: 200,
  50010020: 200,
  50010021: 200,
  50010022: 200,
  50010023: 200,
  50010024: 200,
  50010025: 200,
  50010026: 200,
  50010027: 200,
  50010028: 200,
  50010029: 200,
  50010030: 200,
  50010032: 200,
  50010033: 200,
  50010034: 200,
  50010035: 200,
  50010036: 200,
  50010037: 219,
  50010038: 200,
  50010039: 200,
  50010040: 300,
  50010041: 300,
  50010042: 300,
  50010043: 300,
  50010044: 300,
  50010045: 300,
  50010046: 300,
  50010047: 300,
  50010048: 300,
  50010049: 300,
  50010050: 300,
  50010051: 300,
  50010052: 300,
  50010053: 300,
  50010054: 300,
  50010055: 300,
  50010056: 300,
  50010057: 300,
  50010058: 300,
  50010059: 300,
  50010060: 300,
  50010062: 300,
  50010063: 300,
  50010064: 300,
  50010065: 300,
  50010066: 300,
  50010067: 300,
  50010068: 300,
  50010069: 300,
  50010070: 300,
  50010071: 300,
  50010072: 300,
  50010073: 300,
  50010074: 300,
  50010075: 300,
  50010076: 300,
  50010077: 350,
  50010078: 350,
  50010079: 350,
  50010080: 350,
  50010081: 350,
  50010082: 350,
  50010083: 350,
  50010084: 350,
  50010085: 350,
  50010086: 350,
  50010087: 350,
  50010088: 350,
  50010089: 350,
  50010090: 350,
  50010091: 350,
  50010092: 350,
  50010093: 350,
  50010094: 350,
  50010095: 350,
  50010096: 350,
  50010097: 350,
  50010098: 204,
  50010099: 204,
  50010100: 204,
  50010101: 204,
  50010102: 204,
  50010103: 204,
  50010104: 204,
  50010105: 204,
  50010106: 204,
  50010107: 204,
  50010108: 204,
  50010109: 204,
  50010110: 204,
  50010111: 312,
  50010112: 312,
  50010113: 312,
  50010114: 312,
  50010115: 312,
  50010117: 312,
  50010119: 312,
  50010120: 312,
  50010121: 303,
  50010122: 303,
  50010123: 303,
  50010124: 303,
  50010125: 303,
  50010126: 303,
  50010127: 303,
  50010128: 303,
  50010129: 303,
  50010130: 209,
  50010132: 209,
  50010133: 209,
  50010134: 209,
  50010136: 209,
  50010137: 209,
  50010138: 305,
  50010139: 305,
  50010140: 305,
  50010141: 305,
  50010142: 305,
  50010143: 305,
  50010144: 305,
  50010145: 305,
  50010146: 400,
  50010147: 400,
  50010148: 400,
  50010149: 400,
  50010151: 400,
  50010152: 400,
  50010153: 400,
  50010154: 400,
  50010155: 400,
  50010156: 407,
  50010157: 407,
  50010158: 407,
  50010159: 407,
  50010160: 407,
  50010162: 407,
  50010163: 407,
  50010164: 407,
  50010165: 404,
  50010166: 404,
  50010167: 404,
  50010168: 404,
  50010169: 404,
  50010170: 404,
  50010171: 404,
  50010172: 202,
  50010173: 202,
  50010174: 202,
  50010175: 203,
  50010176: 205,
  50010177: 205,
  50010178: 205,
  50010179: 205,
  50010180: 205,
  50010181: 205,
  50010182: 208,
  50010183: 218,
  50010184: 301,
  50010185: 304,
  50010186: 304,
  50010187: 304,
  50010188: 304,
  50010189: 306,
  50010190: 308,
  50010191: 308,
  50010192: 308,
  50010193: 309,
  50010194: 310,
  50010195: 311,
  50010196: 319,
  50010197: 326,
  50010198: 102,
  50010199: 104,
  50010200: 106,
  50010201: 107,
  50010202: 604,
  50010203: 604,
  50010204: 601,
  50010205: 602,
  50010206: 600,
  50010207: 600,
  50010208: 408,
  50010209: 403,
  50010210: 400,
  50010211: 400,
  50010212: 400,
  50010213: 400,
  50010214: 400,
  50010215: 150,
  50010216: 150,
  50010217: 150,
  50010218: 150,
  50010219: 150,
  50010220: 150,
  50010221: 150,
  50010222: 150,
  50010223: 150,
  50010224: 150,
  50010225: 150,
  50010226: 150,
  50010227: 150,
  50010228: 150,
  50010229: 150,
  50010230: 150,
  50010231: 150,
  50010232: 150,
  50010233: 150,
  50010234: 150,
  50010235: 150,
  50010236: 150,
  50010237: 150,
  50010238: 150,
  50010239: 150,
  50010240: 100,
  50010241: 100,
  50010242: 100,
  50010243: 100,
  50010244: 100,
  50010245: 100,
  50010246: 100,
  50010247: 100,
  50010248: 100,
  50010249: 100,
  50010250: 100,
  50010251: 100,
  50010253: 100,
  50010254: 100,
  50010255: 100,
  50010256: 100,
  50010257: 100,
  50010258: 100,
  50010259: 100,
  50010260: 100,
  50010261: 100,
  50010262: 100,
  50010263: 100,
  50010264: 100,
  50010265: 100,
  50010266: 100,
  50010267: 100,
  50010268: 100,
  50010269: 100,
  50010270: 100,
};
var Jk = (i) => (Number(i?.map) > 0 ? Number(i.map) : Yk[i?.id] || 0);
var Zb = "Thương nhân Tây Vực";
function Zk(i, n = false) {
  if (!i) return "get";
  if (i.done) return "done";
  if (i.kind === 2) return "hunt";
  if (i.kind === 5) return "mail";
  let [t, e, o] = i.item || [];
  return i.kind === 1 && t === 2 && e === 1 && o >= 510 && o <= 525
    ? "merchant"
    : n
      ? "cancel"
      : "hand";
}
function t8(i, n) {
  if (
    !n ||
    !i?.mapLoaded ||
    n.map !== i.mapId ||
    !i.player?.group ||
    i.player.group.visible === false
  )
    return null;
  let t = i.renderer?.domElement?.getBoundingClientRect(),
    e = i.cam,
    o = i.pos;
  if (!t?.width || !t.height || !i.vw || !i.vh || !e || !o) return null;
  let a = Number(e.zoom),
    r = i.labelLift?.(null);
  if (!(a > 0) || ![o.x, o.y, e.x, e.y, r].every(Number.isFinite)) return null;
  let l = 13 + (n.tong ? 15 : 0);
  if (Array.isArray(n.title) && n.title[0] !== void 0) {
    let p = Number(i.tagIndex?.[n.title[1]]?.[2]);
    l += n.title[2] & 4 ? 8 + (p > 0 ? p : 20) : 15;
  }
  if (n.teamRole === "captain") {
    l += 22;
  }
  let d = (o.x - e.x) * a + i.vw / 2,
    s = (o.y / 2 - r - e.y) * a + i.vh / 2 - l;
  return d < 0 || d > i.vw || s < 0 || s > i.vh
    ? null
    : {
        x: t.left + (d * t.width) / i.vw,
        y: t.top + (s * t.height) / i.vh,
      };
}
function ri(i) {
  let n = Number(i?.time);
  return (
    Number(i?.player?.addonPaid) >
    (Number.isFinite(n) && n > 0 ? n : Date.now())
  );
}
function n8(i, n, t, e = false) {
  return e
    ? n === "monster"
    : n === "monster"
      ? i.hitMonsters !== false
      : n === "player" && i.hitPlayers === true && t;
}
function e8({ npcs, player, zid }, e) {
  return Number.isSafeInteger(zid)
    ? Fa(
        npcs,
        {
          x: player.fx ?? player.x,
          y: player.fy ?? player.y,
        },
        1 / 0,
      ).filter(
        (o) => o.kind === "monster" && o.n.mon.target === zid && e(o.idx),
      )
    : [];
}
function i8(
  i,
  {
    skills,
    ready,
    reach,
    distance,
    now,
    lastUsed,
    cursor = 0,
    resolve = (s) => s,
  },
) {
  let s = (u, c) => {
    let m = skills.find((f) => f.id === u);
    return (
      m &&
      (m.attack || (u === 34 && u !== c)) &&
      ready(m) &&
      (u === 34 || distance <= reach(u))
    );
  };
  for (let u = 0; u < i.atk.length; u++) {
    let c =
        i.atkMode === "cycle"
          ? ((cursor % i.atk.length) + i.atk.length + u) % i.atk.length
          : u,
      m = i.atk[c],
      f = m && resolve(m);
    if (
      !(!f || !i.atkOn[c] || !s(f, m)) &&
      !(f === m && lastUsed.has(f) && now - lastUsed.get(f) < i.atkGap[c] * 1e3)
    )
      return {
        id: f,
        requested: m,
        prepare: f !== m,
        index: c,
        cursor: (c + 1) % i.atk.length,
      };
  }
  if (!i.basicOn) return null;
  if (!i.baseSkill)
    return {
      id: 0,
      index: -1,
      cursor,
    };
  let baseSkill = i.baseSkill,
    h = resolve(baseSkill),
    g = i.atk.indexOf(baseSkill);
  return h === baseSkill &&
    g >= 0 &&
    lastUsed.has(h) &&
    now - lastUsed.get(h) < i.atkGap[g] * 1e3
    ? null
    : h && s(h, baseSkill)
      ? {
          id: h,
          requested: baseSkill,
          prepare: h !== baseSkill,
          index: -1,
          cursor,
        }
      : null;
}
var t2 = () => ({
  ext: Array(l2).fill(0),
  repeat: Array(Ub).fill(0),
  ground: Array(Ub).fill(0),
  huntSet: false,
  hunt: {
    ...nx(),
    move: "range",
    range: 2e3,
    gear: true,
    item: true,
    gearAll: false,
    itemAll: false,
    pickList: "",
    near: true,
    far: false,
  },
  autoSaved: {},
  autoKind: "",
  quotas: {},
  quotaRun: null,
  safety: {
    on: false,
    point: null,
  },
  events: {
    fire: false,
    seed: false,
    small: false,
    big: false,
    move: true,
    fruit: true,
    buyWater: true,
    sumon: false,
    sumonTier: "low",
    sumonLimit: 0,
    sumonCancel: false,
    thuong: false,
    thuongCancel: false,
    tk: false,
    th: false,
    on: false,
    battle: false,
    main: true,
    sub: "",
    side: "song",
  },
  rec: {
    on: false,
    hpOn: true,
    hp: 30,
    hpItem: "",
    hpBackup: "",
    mpOn: true,
    mp: 30,
    mpItem: "",
    food: Array(tx).fill(""),
    foodState: Array(tx).fill(""),
    heal: 0,
    healAlt: 0,
    healOn: true,
    healAltOn: true,
    healPct: 60,
    healTeam: true,
    sit: true,
    revive: true,
    reviveWait: 30,
  },
  buff: {
    on: false,
    userSet: false,
    list: Array(s0).fill(0),
    enabled: Array(s0).fill(true),
    team: Array(s0).fill(false),
  },
});
var Uh = [
  ["near", "Ẩn người chơi xung quanh", true],
  ["npc", "Ẩn NPC", true],
  ["mon", "Ẩn quái", true],
  ["fx", "Ẩn hiệu ứng chiêu của người khác", true],
  ["orn", "Ẩn trang sức (cánh…) của người khác", true],
  ["dmg", "Ẩn số sát thương", true],
  ["names", "Tên người chơi khác", false],
  ["lifebars", "Thanh máu người chơi khác", false],
];
var o8 = new Set([
  "2,1,30297",
  "2,1,189",
  "2,1,190",
  "2,1,191",
  "2,1,192",
  "2,1,193",
  "2,1,194",
  "2,1,554",
]);
var n2 = {
  fire: [(i) => o8.has(`${i.g},${i.d},${i.p}`), 61e3],
  seed: [/^Hạt giống/i, 6e4],
  small: [/^Cây Bát Nhã nhỏ$/i, 6e4],
  big: [/^Cây Bát Nhã$/i, 6e4],
};
var a8 = /Nhạn Môn[^,]*(chiến dịch chính|chỉ còn).*báo danh/i;
var r8 =
  /Nhạn Môn Quan sắp khai chiến, mời các vị anh hùng nhanh chóng báo danh/i;
var lc = {
  village: "Giải Cứu Nông Trang",
  resource: "Thu Thập Lương Thảo",
  emplacement: "Bảo Vệ Thành Trì",
  main: "Nhạn Môn Rực Lửa",
};
var e2 = () => ({
  map: 100,
  x: 1438,
  y: 2948,
  label: "Tuyền Châu",
});
var dc = {
  big: {
    maps: [108, 301],
    go: (i) =>
      [300, 301].includes(i.map)
        ? {
            map: 301,
            x: 1569,
            y: 3190,
            label: "Tây Thành Đô",
          }
        : {
            map: 108,
            x: 1414,
            y: 3188,
            label: "Bắc Tuyền Châu",
          },
  },
  small: {
    maps: [100, 200, 300],
    go: e2,
  },
  seed: {
    maps: [100, 150, 200, 300, 350, 400],
    go: e2,
  },
};
var cc = {
  fire: "Pháo hoa",
  seed: "Hạt giống",
  small: "Bát Nhã nhỏ",
  big: "Bát Nhã lớn",
  sumon: "Sư môn",
  thuong: "Thương hội",
  tk: "Vượt ải Tàng Kiếm",
  th: "Vượt ải Thái Hư",
};
var d0 = {
  low: "Sơ cấp",
  middle: "Trung cấp",
  high: "Cao cấp",
};
var ex = (i) => (Object.hasOwn(d0, i) ? i : "low");
function Qh(i) {
  let n = Number(i);
  return Number.isSafeInteger(n) && n > 0 ? n : 0;
}
function s8(i, n) {
  let t = i.map(Ra),
    e = Ra(`Nhiệm vụ ${d0[ex(n)]}`);
  return t.some((o) => /^nhiệm vụ (sơ|trung|cao) cấp\b/u.test(o))
    ? t.findIndex((o) => o.startsWith(e))
    : null;
}
var i2 = [
  /^Ta muốn làm nhiệm vụ Sư Môn/i,
  /cống hiến cho sư môn/i,
  /^Đệ tử đồng ý/i,
];
var l8 = /^Phiền sư phụ đưa đệ tử đến nơi làm nhiệm vụ/i;
var d8 = {
  1: 10,
  2: 8,
  3: 11,
  4: 9,
  5: 12,
  6: 14,
  7: 13,
};
var c8 = [
  /^Ta muốn làm nhiệm vụ Sư Môn/i,
  /cống hiến cho sư môn/i,
  /lập lại lần này đã hoàn thành/i,
];
var p8 = [
  /^Ta muốn làm nhiệm vụ Sư Môn/i,
  /cống hiến cho sư môn/i,
  /xin được hủy nhiệm vụ/i,
  /^Nhiệm vụ này ta không muốn làm/i,
];
var hc = {
  1: {
    start: [1529, 3476],
    end: [1597, 3216],
    mons: ["Gia đinh", "Tổng quản ngoại viện", "Gia đinh phẫn nộ"],
  },
  2: {
    start: [1613, 3182],
    end: [1659, 3128],
    mons: ["Giáo đầu", "Tổng quản nội viện"],
    talk: "Tổng quản nội viện",
  },
  3: {
    start: [1605, 3170],
    end: [1667, 3104],
    mons: ["Gia đinh", "Lão bộc", "Đại tiểu thư", "Hậu Hoa Viên nghi trượng"],
  },
  4: {
    start: [1697, 3067],
    end: [1860, 2899],
    mons: ["Đại trang chủ", "Tàng Kiếm đệ tử"],
    hand: "ải 4: đốt lư hương",
  },
  5: {
    start: [1698, 3441],
    end: [1592, 3180],
    mons: ["Bảo vệ ngũ hành", "Đệ tử sơn trang", "Trưởng lão Tàng Kiếm Các"],
    hand: "ải 5: rút và cắm kiếm",
  },
  8: {
    start: [1477, 3170],
    end: null,
    mons: [],
    hand: "ải 6: mê cung",
  },
  9: {
    start: [1567, 3236],
    end: [1567, 3236],
    mons: ["Cửu Tuyệt Kiếm Ma"],
  },
};
var Cr = (i) => (i >= 3011 && i <= 3059 && hc[i % 10] ? i % 10 : 0);
var Yh = [/^bắt đầu thử thách/i, /^vào ải kế tiếp/i, /^Lời tổng quản/i];
var Jh = /đã đánh bại|vượt ải thành công/i;
var Rs = 3010;
var o2 = [
  {
    c: [1543, 3297],
    box: [1515, 3235, 1570, 3330],
  },
  {
    c: [1625, 3300],
    box: [1600, 3230, 1650, 3330],
  },
  {
    c: [1542, 3458],
    box: [1515, 3395, 1570, 3495],
  },
  {
    c: [1625, 3470],
    box: [1600, 3390, 1650, 3500],
  },
];
var a2 = (i) => i.g === 2 && i.d === 0 && i.p === 351;
var h8 = {
  song: "Tiểu Phương",
  liao: "Tiểu Ngọc",
};
var x8 = /Báo danh|Đồng ý|Hãy mau|Tưới nước/i;
var r2 =
  /Sau này|suy nghĩ|Kết thúc|VIP|không|\bvàng\b|\bxu\b|(?<!\p{L})tốn(?!\p{L})|(?<!\p{L})Hủy/iu;
var u8 = /^Hãy nhổ cây đi/i;
var s2 = 24;
var g8 = 12;
var a0 = 12;
var pc = 6;
var Kr = 3;
var m8 = 3;
var f8 = {
  "2,1,61001": 7,
  "2,1,61002": 30,
};
var b8 =
  '<svg class="ax-lock-i" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var r0 = [
  ["cap", "Mũ"],
  ["cloth", "Áo"],
  ["book1", "Mật tịch"],
  ["shoe", "Quần"],
  ["jewel1", "Trang sức 1"],
  ["jewel2", "Trang sức 2"],
  ["weapon", "Vũ khí"],
  ["book2", "Phụ mật tịch"],
];
var Qi = (i) => (i ? `${i.g},${i.d},${i.p}` : "");
var y8 = (i, n) =>
  i === "book1"
    ? n.slot === "book" && n.d !== 112
    : i === "book2"
      ? n.slot === "book" && n.d === 112
      : /^jewel[12]$/.test(i)
        ? n.slot === "jewel"
        : n.slot === i;
var v8 =
  '<img class="gq-icon" src="/assets/ui/hud-redraw/btn/gear-swap.webp" width="28" height="28" alt="" draggable="false">';
var Zh = 25;
var w8 = {
  atk: 1.14,
  slots: [
    [-72, 21],
    [-53, -32],
    [-8, -63],
    [45, -76],
    [-133, 19],
    [-118, -33],
    [-87, -75],
    [-41, -105],
  ].map(([i, n]) => [i, n, 1]),
};
function k8() {
  let i = document.querySelector("#mwheel .mw-atk")?.getBoundingClientRect(),
    t = [...document.querySelectorAll("#mwheel .mw-s")]
      .slice(0, 8)
      .map((l) => l.getBoundingClientRect()),
    e = t[0]?.width;
  if (!i?.width || !e || t.length < 8 || t.some((l) => !l.width)) return w8;
  let o = i.left + i.width / 2,
    a = i.top + i.height / 2,
    r = (l) => Math.round(l * 10) / 10;
  return {
    atk: r(i.width / e),
    slots: t.map((l) => [
      r(((l.left + l.width / 2 - o) / e) * 50),
      r(((l.top + l.height / 2 - a) / e) * 50),
      r(l.width / e),
    ]),
  };
}
var $8 = `
#addon .ax-stack{display:flex;flex-direction:column;gap:10px;min-width:0}
#addon .ax-activity-state{display:flex;align-items:center;flex-wrap:wrap;gap:12px;padding:8px 0}
#addon .ax-activity-state > b{margin-right:auto;color:#E6C27A}
#addon{left:50%;top:calc(6px + env(safe-area-inset-top,0px));transform:translateX(-50%);width:min(980px,calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));
  height:min(600px,calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))}
#addon .ad-side{flex:none;width:clamp(100px,16vw,150px);display:flex;flex-direction:column;gap:7px;overflow:auto}
#addon .ad-side button{min-height:42px;padding:4px;border:1px solid #616367;border-radius:4px;background:#303236;color:#e9f3ec;font:600 14px/1.15 var(--lg-font)}
#addon .ad-side button.on{background:linear-gradient(180deg,#9fe0c1,#64666a);border-color:#d7efe3;color:#fff;text-shadow:0 1px 2px #000;box-shadow:0 0 6px rgba(159,224,193,.6)}
#addon .ad-mid{flex:none;display:flex;flex-direction:column;gap:6px;padding:6px;border:1px solid #616367;border-radius:4px;background:#27292d;--ac:clamp(36px,calc((100dvh - 230px) / 5.6),64px)}
#addon .ad-sub{display:flex;gap:4px}
#addon .ad-lv{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:6px 0}
#addon .ad-lv span{font:600 13px var(--lg-font);color:#e9f3ec;margin-right:2px}
#addon .ad-lv button{min-width:34px;min-height:34px;border:1px solid #616367;border-radius:4px;background:#303236;color:#e9f3ec;font:600 14px var(--lg-font);touch-action:manipulation}
#addon .ad-lv button.on{background:linear-gradient(180deg,#9fe0c1,#64666a);color:#fff}
#addon .ad-sub button{flex:1;min-height:34px;border:0;border-radius:3px;background:#2f3135;color:#e9f3ec;font:600 14px var(--lg-font)}
#addon .ad-sub button.on{background:linear-gradient(180deg,#7fd0a6,#595b5f)}
#addon .ad-grid{display:grid;grid-template-columns:repeat(5,var(--ac));grid-auto-rows:var(--ac);gap:5px}
#addon .ad-cell{position:relative;padding:0;border:1px solid #3a3c40;border-radius:3px;background:#202226;box-shadow:inset 0 0 6px rgba(0,0,0,.5);overflow:hidden;touch-action:manipulation}
#addon .ad-cell img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#addon .ad-cell i{position:absolute;right:2px;bottom:0;color:#ffe36b;font:700 11px system-ui;font-style:normal;text-shadow:0 1px 2px #000}
#addon .ad-cell.on{outline:2px solid #ffd23a}
#addon .ad-cell.used::after{content:'';position:absolute;left:3px;top:3px;width:8px;height:8px;border-radius:50%;background:#7fe09a;box-shadow:0 0 3px #000}
#addon .ad-pager{display:flex;justify-content:space-between;gap:6px}
#addon .ad-pager button{flex:1;min-height:36px;border:1px solid #a9abaf;border-radius:4px;background:linear-gradient(180deg,#e8eaee,#9aa9ae);color:#27292d;font:600 13px var(--lg-font)}
#addon .ad-pager button:first-child{background:linear-gradient(180deg,#9fe0c1,#64666a);color:#fff;text-shadow:0 1px 2px #000}
#addon .ad-right{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
#addon .ad-ring{position:relative;flex:1;min-height:0}
#addon{--r:clamp(34px,min(5.2vw,8.5dvh),58px)}
#addon .ad-ring{min-height:calc(var(--wh) * var(--r) / 50 + 16px)}
#addon .ad-wheel{position:absolute;left:calc(50% - var(--cx) * var(--r) / 50);top:calc(50% - var(--cy) * var(--r) / 50)}
#addon .ad-wheel::before{content:'';position:absolute;left:calc(var(--r) * -2.6);top:calc(var(--r) * -2.6);width:calc(var(--r) * 5.2);height:calc(var(--r) * 5.2);border-radius:50%;
  background:radial-gradient(circle,rgba(127,208,166,.12),transparent 70%)}
#addon .ad-slot{position:absolute;width:calc(var(--r) * var(--s));height:calc(var(--r) * var(--s));margin:calc(var(--r) * var(--s) / -2) 0 0 calc(var(--r) * var(--s) / -2);padding:0;border:2px solid #c9a24a;border-radius:50%;
  background:#1d1f23;color:#fff;font:700 calc(var(--r) * .38) var(--lg-font);overflow:hidden;touch-action:manipulation;
  left:calc(var(--x) * var(--r) / 50);top:calc(var(--y) * var(--r) / 50)}
#addon .ad-slot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
#addon .ad-slot b{position:relative;text-shadow:0 0 3px #000,0 0 3px #000}
#addon .ad-slot.has b{position:absolute;right:16%;bottom:4%;font-size:calc(var(--r) * .26);color:#ffe36b}
#addon .ad-slot.on{border-color:#fff7b0;box-shadow:0 0 0 3px rgba(255,236,140,.55),0 0 14px #ffe36b}
#addon .ad-atk{position:absolute;width:calc(var(--r) * var(--a));height:calc(var(--r) * var(--a));margin:calc(var(--r) * var(--a) / -2) 0 0 calc(var(--r) * var(--a) / -2);left:0;top:0;border:3px solid #f3d27a;border-radius:50%;
  background:radial-gradient(circle at 40% 35%,#ffe9a8,#b37a1c);color:#fff;font:700 calc(var(--r) * .55) system-ui;display:flex;align-items:center;justify-content:center;opacity:.85}
#addon .ad-pages{flex:none;display:flex;justify-content:space-around;align-items:center;padding:4px 10px;border-radius:20px;background:#1b1d21}
#addon .ad-pages button{width:44px;height:44px;border:2px solid #616367;border-radius:50%;background:radial-gradient(circle,#414347,#212327);color:#fff;font:700 18px var(--lg-font)}
#addon .ad-pages button.on{background:radial-gradient(circle,#8fe0b4,#595b5f);border-color:#e9f3a8;box-shadow:0 0 8px #bff5c9}
#addon .ad-help{flex:none;margin:0;padding:0 4px;color:#f5f5ee;font:13px/1.35 var(--lg-font)}
/* touch screens (Thinh 2026-11-05: "làm lại phần add on skill chọn skill trên điện thoại và cho phép người chơi xem thông tin
   skill đó"): the wheel copy with its pages, the list as rows and the info card, each a pane of a window of fixed height —
   the list scrolls, the card keeps its button in view, nothing sits below the fold and no button lies under the wheel */
#addon .ad-q,#addon .ad-qtip{display:none}
html[data-input="touch"] #addon:is([data-side="keys"],[data-side="ext"]){height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));max-height:600px;overflow:hidden}
html[data-input="touch"][data-layout="phone-portrait"] #addon:is([data-side="keys"],[data-side="ext"]){max-height:none}
html[data-input="touch"] #addon:is([data-side="keys"],[data-side="ext"]) .ad-q{display:grid;place-items:center;position:absolute;right:52px;top:8px;width:32px;height:32px;padding:0}
html.lg body #addon .jxp-head .ad-q{width:36px!important;height:36px!important;top:6px!important;border:0!important;border-radius:8px!important;font:600 15px/1 var(--lg-font)!important}
#addon .ad-qtip:not([hidden]){display:block;position:absolute;z-index:3;right:8px;top:46px;width:min(300px,calc(100% - 16px));box-sizing:border-box;padding:10px 12px;border:1px solid rgba(255,255,255,.10);border-radius:12px;
  background:#2A2C30;box-shadow:0 8px 24px rgba(0,0,0,.4);color:#D8DADE;font:400 12.5px/1.5 var(--lg-font)}
#addon .ap{flex:1;min-width:0;min-height:0;display:grid;gap:6px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);grid-template-areas:"list top card";
  --r:clamp(40px,min(5.6vw,11dvh),52px);font-family:var(--lg-font)}
/* Thinh 2026-11-05: the ring is as big as the screen lets it, but no wider than its own column: on a large phone held sideways (932 × 430) --r reached 47 px, the ring 200+ px in a 180 px column, and its slots lay over the list and the card */
@supports (width:1cqw){#addon .ap .ad-ring{container-type:inline-size}
html:not([data-layout="phone-portrait"]) #addon .ap .ad-wheel{--r:min(clamp(40px,min(5.6vw,11dvh),52px),calc((100cqw - 8px) * 50 / var(--ww)))}}
#addon .ap-top{grid-area:top;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px;padding:6px;border:1px solid rgba(255,255,255,.06);border-radius:12px;background:#18191C}
#addon .ap-top .ad-wheel::before{content:none}
#addon .ap-top .ax-wheel{min-height:150px}
#addon .ap-pages{flex:none;display:flex;justify-content:space-around;align-items:center;gap:6px}
#addon .ap-list{grid-area:list;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px}
#addon .ap-list .ad-sub button{min-height:40px;padding:0 4px;white-space:nowrap}
#addon .ap-rows{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:4px;padding-right:2px}
#addon .ap-row{flex:none;display:flex;align-items:center;gap:8px;min-height:48px;padding:4px 8px 4px 6px;text-align:left;touch-action:manipulation;cursor:pointer}
#addon .ap-row img{flex:none;width:36px;height:36px;border-radius:8px;background:#2A2C30;object-fit:cover;pointer-events:none}
#addon .ap-row span{flex:1;min-width:0;display:flex;flex-direction:column;pointer-events:none}
#addon .ap-row b{font:600 13.5px/18px var(--lg-font);color:#F2F3F5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#addon .ap-row small{font:400 11px/15px var(--lg-font);color:#8C9199;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#addon .ap-row i{flex:none;padding:0 7px;border-radius:999px;background:rgba(230,194,122,.14);color:#F2D9A6;font:600 10.5px/20px var(--lg-font);font-style:normal;pointer-events:none}
#addon .ap-none{margin:auto;padding:12px;color:#8C9199;font:400 13px/1.45 var(--lg-font);text-align:center}
#addon .ap-card{grid-area:card;min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#26282C}
#addon .ap-body{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain}
#addon .ap-hint{margin:auto 0;color:#8C9199;font:400 13px/1.45 var(--lg-font);text-align:center}
#addon .ap-card{overflow:hidden}
#addon .ap-lv{flex:none;min-width:0;display:flex;align-items:center;gap:8px}
#addon .ap-lv>span{flex:none;color:#B9BDC4;font:600 12px var(--lg-font)}
#addon .ap-lv .ad-lv{flex:1;min-width:0;margin:0;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
#addon .ap-lv .ad-lv::-webkit-scrollbar{display:none}
#addon .ap-lv .ad-lv button{flex:none}
#addon .ap-more{align-self:flex-start;min-height:36px;padding:0 12px}
#addon .ap-go{flex:none;height:44px;padding:0 10px;touch-action:manipulation;cursor:pointer}
html.lg body #addon .ap-row{border:1px solid rgba(255,255,255,.06)!important;border-radius:10px!important;background:#202225!important;box-shadow:none!important}
html.lg body #addon .ap-row.on{border-color:#E6C27A!important;background:#2A2C30!important}
html.lg body #addon .ap .ad-slot{border:1.5px dashed rgba(255,255,255,.28)!important;border-radius:50%!important;background:#1D1F23!important;box-shadow:none!important;color:#8C9199!important}
html.lg body #addon .ap .ad-slot.has{border-style:solid!important;border-color:rgba(255,255,255,.22)!important}
html.lg body #addon .ap :is(.ad-slot,.ax-wheel button).on{border:2px solid #E6C27A!important;box-shadow:0 0 0 3px rgba(230,194,122,.28)!important;color:#F2D9A6!important}
html.lg body #addon .ap-pages button{width:44px!important;height:44px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:50%!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;font:600 15px var(--lg-font)!important}
html.lg body #addon .ap-pages button.on{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important}
html.lg body #addon .ap-card .ad-lv button{min-width:36px;min-height:36px;border:1px solid transparent!important;border-radius:8px!important;background:#34373C!important;box-shadow:none!important;color:#F2F3F5!important}
html.lg body #addon .ap-card .ad-lv button.on{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important}
html.lg body #addon .ap-go{border:1px solid #E6C27A!important;border-radius:10px!important;background:rgba(230,194,122,.14)!important;box-shadow:none!important;color:#F2D9A6!important;font:600 14px var(--lg-font)!important}
html.lg body #addon .ap-go.off{border-color:transparent!important;background:#34373C!important;color:#F2F3F5!important}
html[data-layout="phone-portrait"] #addon .ap{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(250px,1fr) auto;grid-template-areas:"top" "list" "card";--r:clamp(40px,10.3vw,44px)}
html[data-input="touch"][data-layout="phone-portrait"] #addon .ad-side button{min-height:40px}
html[data-layout="phone-portrait"] #addon .ap-top{flex-direction:row;align-items:center}
html[data-layout="phone-portrait"] #addon .ap-top :is(.ad-ring,.ax-wheel){flex:1}
html[data-layout="phone-portrait"] #addon .ap-pages{display:grid;grid-template-columns:repeat(2,44px);gap:8px;margin-right:6px}
/* the card takes what the wheel and four rows of the list leave (its text scrolls, its buttons stay), at most 45 % of the screen */
html[data-layout="phone-portrait"] #addon .ap-card{max-height:45dvh;border-radius:16px 16px 12px 12px;border-top-color:rgba(230,194,122,.45)}
@media (max-height:700px){ html[data-layout="phone-portrait"] #addon .ap{grid-template-rows:auto minmax(146px,1fr) auto} }
#addon .ac{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;gap:7px;padding:8px;border:1px solid rgba(255,255,255,.06);border-radius:12px;background:#18191C;font-family:var(--lg-font)}
#addon .ac-grid{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));grid-auto-rows:minmax(52px,1fr);gap:6px}
#addon .ac-card{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:1fr 1fr;column-gap:8px;row-gap:2px;align-items:center;padding:4px 8px 4px 6px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:#202225}
#addon .ac-card.empty{background:transparent;border-style:dashed;border-color:rgba(255,255,255,.12)}
#addon .ac-card button{display:flex;align-items:center;gap:5px;min-width:0;padding:0;border:0;background:none;color:#F2F3F5;text-align:left;touch-action:manipulation;cursor:pointer}
#addon .ac-sk{display:contents!important}
#addon .ac-ico{position:relative;flex:none;display:grid;place-items:center;overflow:hidden;background:#2A2C30;color:#5A5E66;font:400 18px/1 system-ui}
#addon .ac-ico img{width:100%;height:100%;object-fit:cover}
#addon .ac-sk .ac-ico{grid-row:1 / 3;width:40px;height:40px;border-radius:50%;box-shadow:0 0 0 1.5px #E6C27A}
#addon .ac-sk.empty .ac-ico{box-shadow:none;border:1px dashed rgba(255,255,255,.22);background:transparent;box-sizing:border-box}
#addon .ac-sk b{grid-column:2;font:600 13px/1.25 var(--lg-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#addon .ac-bk{grid-column:2}
#addon .ac-bk .ac-ico{width:20px;height:20px;border-radius:4px;font-size:12px}
#addon .ac-bk.empty .ac-ico{border:1px dashed rgba(255,255,255,.22);background:transparent;box-sizing:border-box}
#addon .ac-bk small{font:500 11.5px/1.3 var(--lg-font);color:#F2D9A6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#addon .ac-card .empty b{color:#8C9199;font-weight:500}
#addon .ac-card .empty small{color:#6E737B}
#addon .ac-card button:hover .ac-ico,#addon .ac-card button:focus-visible .ac-ico{outline:2px solid rgba(230,194,122,.6);outline-offset:1px}
#addon .ac-foot{flex:none;display:flex;align-items:center;gap:8px}
#addon .ac-foot .ad-help{flex:1;min-width:0;color:#8C9199;font:400 11px/1.35 var(--lg-font)}
#addon .ac .ac-btn,#addon .ac-pick-foot button{flex:none;min-height:34px;padding:0 14px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#2A2C30;color:#F2F3F5;font:600 13px var(--lg-font);white-space:nowrap;text-shadow:none}
#addon .ac .ac-btn.pri{background:#E6C27A;border-color:#E6C27A;color:#1B1A17}
#addon .ac .ac-btn.gold{border-color:#E6C27A;color:#F2D9A6}
#addon .ac .ac-btn:disabled,#addon .ac-pick-foot button:disabled{opacity:.4}
#addon .ac-pick{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;background:rgba(24,25,28,.98)}
#addon .ac-pick h3{margin:0;color:#F2F3F5;font:600 14px var(--lg-font)}
#addon .ac-opts{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));grid-auto-rows:min-content;gap:6px;align-content:start}
#addon .ac-opts button{display:flex;align-items:center;gap:8px;min-width:0;padding:5px 8px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:#202225;color:#F2F3F5;font:500 13px/1.2 var(--lg-font);text-align:left;touch-action:manipulation}
#addon .ac-opts button.on{border-color:#E6C27A;background:#2A2C30}
#addon .ac-opts button.peek{border-color:#F2F3F5;background:#2A2C30}
#addon .ac-tap{margin:0;color:#A7ABB2;font:12px/1.3 var(--lg-font)}
#addon .ac-opts button span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#addon .ac-opts button small{display:block;margin-top:2px;color:#B5BAC1;font-size:11px;font-weight:400}
#addon .ac-opts .ac-ico{width:34px;height:34px;border-radius:8px}
#addon .ac-pick-foot{flex:none;display:flex;justify-content:flex-end;gap:8px}
#addon .ac-none{margin:auto;color:#8C9199;text-align:center;font:400 13px/1.4 var(--lg-font)}
#addon .ag{--gs:clamp(28px,min(5.2vw,10.2dvh),56px)}
#addon .ag-cols{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#addon .ag-col{position:relative;display:flex;flex-direction:column;align-items:center;gap:calc(var(--gs) * .1);min-width:0;padding:5px 6px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:#202225}
#addon .ag-col.worn{border-color:rgba(230,194,122,.45)}
#addon .ag-hd{align-self:stretch;display:flex;align-items:center;justify-content:center;gap:6px;min-height:22px}
#addon .ag-hd b{color:#F2F3F5;font:600 13px/1 var(--lg-font);white-space:nowrap}
#addon .ag-col.worn .ag-hd b{color:#F2D9A6}
#addon .ag-hd i{font:600 9.5px/14px var(--lg-font);font-style:normal;color:#1B1A17;background:#E6C27A;border-radius:6px;padding:0 5px;white-space:nowrap}
#addon .ag-fill{flex:1}
#addon .ag-key{flex:none;min-width:52px;min-height:24px;padding:0 8px;border:1px solid rgba(255,255,255,.16);border-radius:7px;background:#18191C;color:#E8EAED;font:600 11.5px var(--lg-font);white-space:nowrap;text-shadow:none}
#addon .ag-key.none{border-style:dashed;color:#8C9199}
#addon .ag-key.rec{border-color:#E6C27A;color:#F2D9A6;background:#2A2C30;box-shadow:0 0 0 3px rgba(230,194,122,.18)}
#addon .ag-take{align-self:stretch;min-height:26px;padding:0 6px;border:1px solid rgba(255,255,255,.10);border-radius:7px;background:#2A2C30;color:#F2D9A6;font:600 11.5px var(--lg-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:none}
#addon .ag-grid{display:grid;grid-template-columns:repeat(3,var(--gs));grid-auto-rows:var(--gs);gap:4px 6px}
#addon .ag-sl{position:relative;width:var(--gs);height:var(--gs);box-sizing:border-box;padding:0;border:1px dashed rgba(255,255,255,.13);border-radius:7px;background:#18191C;display:grid;place-items:center;overflow:hidden;touch-action:manipulation}
#addon .ag-sl img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#addon .ag-sl small{color:#6E737B;font:500 9px/11px var(--lg-font);text-align:center;pointer-events:none}
#addon .ag-sl.has{border:1px solid rgba(255,255,255,.10);background:#2A2C30}
#addon .ag-sl.worn{border-color:rgba(124,196,140,.6)}
#addon .ag-sl.worn::after{content:'';position:absolute;right:3px;top:3px;width:6px;height:6px;border-radius:50%;background:#8FCB9B;box-shadow:0 0 0 1.5px #18191C}
#addon .ag-sl.miss img{opacity:.35;filter:grayscale(1)}
#addon .ag-sl.sm{width:calc(var(--gs) * .52);height:calc(var(--gs) * .52);align-self:center;border-radius:5px}
#addon .ag-sl.sm small{font-size:7.5px;line-height:8px}
#addon .ag-sl:hover,#addon .ag-use:hover{outline:2px solid rgba(230,194,122,.5);outline-offset:1px}
#addon .ag-sec{color:#8C9199;font:700 9.5px/1.2 var(--lg-font);letter-spacing:.05em;text-transform:uppercase;text-align:center}
#addon .ag-uses{display:flex;gap:8px}
#addon .ag-use{width:calc(var(--gs) * .82);height:calc(var(--gs) * .82);box-sizing:border-box;padding:0;border:1px dashed rgba(255,255,255,.22);border-radius:50%;background:transparent;color:#8C9199;font:400 18px/1 system-ui;display:grid;place-items:center;overflow:hidden;touch-action:manipulation}
#addon .ag-use img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#addon .ag-use.sk{border:0;box-shadow:0 0 0 1.5px #E6C27A}
#addon .ag-use.it{border:1px solid rgba(255,255,255,.12);border-radius:9px;background:#2A2C30}
#addon .ag-conf{position:absolute;left:4px;right:4px;top:30px;z-index:1;display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid #E6C27A;border-radius:9px;background:rgba(24,25,28,.97);color:#D5D8DD;font:400 12px/1.4 var(--lg-font)}
#addon .ag-conf p{margin:0} #addon .ag-conf b{color:#F2D9A6} #addon .ag-conf div{display:flex;gap:6px;justify-content:flex-end}
#addon .ag-pager{flex:none;display:flex;align-items:center;gap:6px}
#addon .ag-pager button{width:32px;height:32px;padding:0;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#2A2C30;color:#D5D8DD;font:600 15px var(--lg-font);text-shadow:none}
#addon .ag-pager button:disabled{opacity:.35}
#addon .ag-pager b{min-width:30px;color:#F2F3F5;font:600 12.5px var(--lg-font);text-align:center}
/* the glass theme (liquid-glass.css) makes every window button a capsule; these tiles keep their own shape */
html.lg body #addon .ag :is(.ag-sl,.ag-use,.ag-take,.ag-key,.ag-pager button){box-shadow:none!important;text-shadow:none!important;font-family:var(--lg-font)!important}
html.lg body #addon .ag .ag-sl{border:1px dashed rgba(255,255,255,.13)!important;border-radius:7px!important;background:#18191C!important;padding:0!important}
html.lg body #addon .ag .ag-sl.has{border:1px solid rgba(255,255,255,.10)!important;background:#2A2C30!important}
html.lg body #addon .ag .ag-sl.worn{border-color:rgba(124,196,140,.6)!important}
html.lg body #addon .ag .ag-sl.sm{border-radius:5px!important}
html.lg body #addon .ag .ag-use{border:1px dashed rgba(255,255,255,.22)!important;border-radius:50%!important;background:transparent!important;padding:0!important;color:#8C9199!important}
html.lg body #addon .ag .ag-use.sk{border:0!important;box-shadow:0 0 0 1.5px #E6C27A!important}
html.lg body #addon .ag .ag-use.it{border:1px solid rgba(255,255,255,.12)!important;border-radius:9px!important;background:#2A2C30!important}
html.lg body #addon .ag :is(.ag-take,.ag-pager button){border:1px solid rgba(255,255,255,.10)!important;border-radius:8px!important;background:#2A2C30!important}
html.lg body #addon .ag .ag-take{color:#F2D9A6!important}
html.lg body #addon .ag .ag-key{border:1px solid rgba(255,255,255,.16)!important;border-radius:7px!important;background:#18191C!important;color:#E8EAED!important}
html.lg body #addon .ag .ag-key.none{border-style:dashed!important;color:#8C9199!important}
html.lg body #addon .ag .ag-key.rec{border-color:#E6C27A!important;color:#F2D9A6!important;background:#2A2C30!important;box-shadow:0 0 0 3px rgba(230,194,122,.18)!important}
html[data-layout="desktop"] #addon .ag-hd b{font-size:15px} html[data-layout="desktop"] #addon .ag-take{min-height:30px;font-size:13px}
html[data-layout="desktop"] #addon .ag-sl small{font-size:10.5px;line-height:13px} html[data-layout="desktop"] #addon .ag-sec{font-size:10.5px}
/* the HUD's swap button: above the Add-on button (touch) or left of the quick bar (mouse); its list opens upwards */
#gearq{position:fixed;z-index:25;width:40px;height:40px}
#gearq[data-mode="pc"]{width:44px;height:44px}
#gearq .gq-btn{position:relative;width:100%;height:100%;padding:0;border:1.5px solid rgba(255,255,255,.22);border-radius:50%;background:rgba(24,25,28,.88);color:#E8EAED;display:grid;place-items:center;cursor:pointer;touch-action:manipulation}
#gearq .gq-icon{display:block;pointer-events:none}
#gearq.open .gq-btn{border-color:#E6C27A;color:#F2D9A6}
#gearq .gq-btn em{position:absolute;right:-3px;bottom:-3px;min-width:16px;height:16px;border-radius:8px;background:#E6C27A;color:#1B1A17;font:700 10px/16px var(--lg-font,system-ui);font-style:normal;text-align:center}
#gearq .gq-list{position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);display:flex;flex-direction:column-reverse;gap:6px}
#gearq .gq-list button{width:32px;height:32px;padding:0;box-sizing:border-box;border:1.5px solid rgba(255,255,255,.18);border-radius:16px;background:rgba(24,25,28,.94);color:#E8EAED;font:700 13px var(--lg-font,system-ui);display:flex;align-items:center;justify-content:center;gap:8px;touch-action:manipulation;cursor:pointer}
#gearq .gq-list button.on{border-color:#E6C27A;color:#F2D9A6}
#gearq .gq-list button:disabled{opacity:.4;border-style:dashed}
#gearq[data-mode="pc"] .gq-list{left:0;transform:none}
#gearq[data-mode="pc"] .gq-list button{width:auto;min-width:104px;padding:0 10px 0 4px;justify-content:flex-start;font-size:12.5px}
#gearq[data-mode="pc"] .gq-list button b{width:24px;height:24px;border-radius:50%;background:#2A2C30;display:grid;place-items:center;font-size:12px}
#gearq[data-mode="pc"] .gq-list button.on b{background:#E6C27A;color:#1B1A17}
#gearq[data-mode="pc"] .gq-list kbd{margin-left:auto;color:#8C9199;font:600 10.5px var(--lg-font,system-ui)}
#gearq[data-mode="pc"] .gq-list button:hover:not(:disabled){border-color:#E6C27A}
@media (max-width:760px) and (orientation:portrait){
  #addon{height:auto;max-height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow:auto}
  #addon .jxp-body{flex-direction:column}
  #addon .ad-side{width:auto;flex-direction:row;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#addon .ad-side button{flex:none;min-height:36px;font-size:12px;padding:4px 8px}
  #addon .ad-mid{--ac:clamp(34px,calc((100vw - 70px) / 5.4),60px);align-self:center}
  #addon{--r:clamp(36px,11vw,50px)}#addon .ad-ring{flex:none}
  #addon .ac{min-height:min(560px,calc(100dvh - 120px))} #addon .ac-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))} #addon .ac-foot{flex-wrap:wrap} #addon .ac-foot .ad-help{flex-basis:100%}
}
/* phone portrait: one set (1–6 row above, gold dot = worn), 64 px tiles; the picker slides up as a bottom sheet */
#addon .ag-sets{display:none}
html[data-layout="phone-portrait"] #addon .ag.one{--gs:64px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-sets{flex:none;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:4px;border-radius:10px;background:#18191C}
html[data-layout="phone-portrait"] #addon .ag-sets button{position:relative;height:38px;padding:0;border:0;border-radius:8px;background:transparent;color:#B9BDC4;font:600 15px var(--lg-font);touch-action:manipulation}
html[data-layout="phone-portrait"] #addon .ag-sets button.none{color:#6E737B}
html[data-layout="phone-portrait"] #addon .ag-sets button.sel{background:#2A2C30;color:#F2F3F5;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)}
html[data-layout="phone-portrait"] #addon .ag-sets button.worn::after{content:'';position:absolute;right:9px;top:7px;width:6px;height:6px;border-radius:50%;background:#E6C27A}
html[data-layout="phone-portrait"] #addon .ag.one .ag-cols{grid-template-columns:1fr;align-content:start}
html[data-layout="phone-portrait"] #addon .ag.one .ag-col{gap:10px;padding:12px 12px 14px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-hd{justify-content:flex-start}
html[data-layout="phone-portrait"] #addon .ag.one .ag-hd b{font-size:16px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-take{min-height:40px;font-size:13.5px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-grid{gap:8px 12px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-sl small{font-size:11px;line-height:13px}
html[data-layout="phone-portrait"] #addon .ag.one .ag-uses{gap:14px}
html[data-layout="phone-portrait"] #addon .ag.one .ac-pick{inset:auto 0 0 0;top:56px;border-radius:16px 16px 0 0;box-shadow:0 -8px 24px rgba(0,0,0,.45);padding:18px 12px 12px;animation:agsheet .18s ease-out}
html[data-layout="phone-portrait"] #addon .ag.one .ac-pick::before{content:'';position:absolute;left:50%;top:6px;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:rgba(255,255,255,.18)}
html[data-layout="phone-portrait"] #addon .ag.one .ac-opts button{min-height:52px}
html[data-layout="phone-portrait"] #addon .ag.one .ac-pick-foot button{flex:1;min-height:44px}
html.lg body #addon .ag .ag-sets button{border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;text-shadow:none!important;padding:0!important}
html[data-layout="phone-portrait"] #addon .ag.one .ac-pick{background:#202225}
html.lg body #addon .ag.one .ac-opts button{border-radius:10px!important}
html.lg body #addon .ag .ag-sets button.sel{background:#2A2C30!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)!important}
#addon .ax{gap:8px;overflow:auto;color:#F2F3F5;font:500 13px/1.35 var(--lg-font);--gs:52px}
#addon .ax .ac-foot{position:sticky;bottom:-8px;z-index:1;margin:auto -8px -8px;padding:6px 8px;background:#18191C}
#addon .ax-sec{margin:2px 0 0;color:#E6C27A;font:600 13px var(--lg-font)}
#addon .ax-box{display:flex;flex-direction:column;gap:7px;padding:8px 10px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:#202225}
#addon .ax-line{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px}
#addon .ax-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}
#addon .ax-group{display:flex;align-items:center;gap:8px}
#addon .ax-lbl{flex:none;color:#B9BDC4;font:500 12px/1.25 var(--lg-font)}
#addon .ax .ag-use.miss,#addon .ax-item.miss{opacity:.45}
#addon .ax-item{display:inline-flex;align-items:center;gap:6px;max-width:190px;height:32px;box-sizing:border-box;padding:0 10px 0 4px;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:#2A2C30;color:#D5D8DD;font:500 12px var(--lg-font)}
#addon .ax-item img{width:24px;height:24px;border-radius:5px;object-fit:cover;pointer-events:none}
#addon .ax-item span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;pointer-events:none}
#addon .ax-buffs{display:flex;flex-wrap:wrap;gap:8px 14px}
#addon .ac-card.lock{display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer;touch-action:manipulation}
#addon .ac-card.lock .ac-ico{width:40px;height:40px;border-radius:50%;color:#B9A27A}
#addon .ac-card.lock b{display:block;color:#B9BDC4;font:600 13px/1.25 var(--lg-font)}
#addon .ac-card.lock small{display:block;color:#B9A27A;font:500 11.5px/1.3 var(--lg-font)}
#addon .ag-col.lock>:not(.ag-hd):not(.ax-lock){opacity:.28;pointer-events:none}
#addon .ax-lock{position:absolute;left:0;right:0;top:30px;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#F2D9A6;font:600 13px/1.3 var(--lg-font);cursor:pointer;touch-action:manipulation}
/* the skin's button look off: the locked pair is a card like its neighbours, the set's lock a plain label over the column */
html.lg body #addon .ac-card.lock{padding:4px 8px 4px 6px!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:10px!important;background:#202225!important;box-shadow:none!important;text-shadow:none!important}
html.lg body #addon .ax-lock{padding:0!important;border:0!important;border-radius:0 0 10px 10px!important;background:transparent!important;box-shadow:none!important;text-shadow:none!important}
#addon .ax-paid.on{border-color:rgba(230,194,122,.45)}
#addon .ax-paid b{color:#F2F3F5;font:600 15px var(--lg-font)}
#addon .ax-paid-s{color:#B9BDC4}
#addon .ax-paid.on .ax-paid-s{color:#F2D9A6}
#addon .ax-note{margin:0;color:#B9BDC4}
#addon .ax-feat{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;color:#D5D8DD}
#addon .ax-feat b{color:#F2F3F5;font-weight:600}
#addon .ax-feat.dim{color:#8C9199}
#addon .ax-buff{display:flex;flex-direction:column;align-items:center;gap:2px}
#addon .ax-ck.sm{min-height:22px;gap:4px;color:#B9BDC4;font-size:11px}
#addon .ax-ck.sm input{width:14px;height:14px}
#addon .ax-group>small{flex:none;width:64px;color:#B9BDC4;font:500 12px/1.25 var(--lg-font)}
#addon .ax-auto-row{display:grid;grid-template-columns:28px minmax(0,1fr)64px 36px 36px;align-items:center;gap:5px;padding:7px 0;border-bottom:1px solid #ffffff12}
#addon .ax-auto-row.is-off{opacity:.58}
#addon .ax-auto-enable{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:#b9bdc4}
#addon .ax-auto-enable input{width:18px;height:18px;accent-color:#d5b76d}
#addon .ax-auto-pick{display:flex;align-items:center;gap:8px;min-width:0;min-height:46px;padding:4px 6px;text-align:left;color:inherit;background:#ffffff08;border:1px solid #ffffff15;border-radius:8px;font:inherit}
#addon .ax-auto-pick img{width:36px;height:36px;object-fit:contain;flex:none}
#addon .ax-auto-pick span{min-width:0;overflow-wrap:anywhere;font-size:13px;line-height:1.3}
#addon .ax-auto-gap{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;color:#b9bdc4}
#addon .ax-auto-gap input{width:100%;min-height:36px;padding:0 4px;text-align:center}
#addon .ax-auto-row .ac-btn{min-width:0;padding:0;min-height:40px}
#addon .ax-manual summary{cursor:pointer;font-weight:600;padding:12px 0}
#addon .ax-row{display:flex;flex-wrap:wrap;gap:6px}
#addon .ax-ck{display:inline-flex;align-items:center;gap:6px;min-height:30px;cursor:pointer}
#addon .ax-ck input{width:18px;height:18px;margin:0;accent-color:#E6C27A}
#addon .ax-ck.off{opacity:.45}
#addon .ax-range{flex:1 1 120px;min-width:90px;accent-color:#E6C27A}
#addon .ax-ctl{flex:1 1 240px;min-width:220px;display:flex;align-items:center;gap:6px}
#addon .ax-num.ax-list{width:min(260px,100%)}
#addon .ax-num{width:84px;height:30px;box-sizing:border-box;padding:0 8px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#18191C;color:#F2F3F5;font:500 13px var(--lg-font)}
#addon .ax-pc{width:40px;text-align:right;color:#F2D9A6}
#addon .ax-step{width:30px;height:30px;padding:0;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#2A2C30;color:#F2F3F5;font:600 15px var(--lg-font)}
#addon .ax-wheel{position:relative;flex:1;min-height:150px}
#addon .ax-wheel button{position:absolute;width:56px;height:56px;margin:-28px 0 0 -28px;padding:0;overflow:hidden;border:1px dashed rgba(255,255,255,.25);border-radius:50%;background:#18191C;color:#B9BDC4;font:600 16px var(--lg-font);touch-action:manipulation}
#addon .ax-wheel button.has{border:1px solid #E6C27A}
#addon .ax-wheel button.on{border:2px solid #F2D9A6;box-shadow:0 0 10px rgba(230,194,122,.6)}
#addon .ax-wheel img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#autoq,.extq{position:fixed;z-index:21;width:40px;height:40px;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,.10);border-radius:50%;background:rgb(22 23 26 / .90);color:#F2F3F5;font:600 11px/1 var(--lg-font);touch-action:manipulation}
#autoq.on{border:2px solid #E6C27A;color:#F2D9A6;box-shadow:0 0 8px rgba(230,194,122,.5)}
.extq{border-color:#E6C27A}.extq img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.extq i{position:absolute;right:3px;bottom:1px;color:#F2D9A6;font:600 10px var(--lg-font);text-shadow:0 1px 2px #000}
#autoq[hidden],.extq[hidden]{display:none}
@keyframes agsheet{from{transform:translateY(40%);opacity:.4}}
@media (max-height:560px) and (orientation:landscape) and (pointer:coarse){ #addon .ad-help{font-size:11px} #addon .ad-pages button{width:38px;height:38px}
  #addon .ap-row{min-height:44px} #addon .ap-row img{width:32px;height:32px} #addon .ap-card{padding:8px;gap:6px} #addon .ap-top .ax-wheel{min-height:120px}
  #addon .ap-lv{flex-direction:column;align-items:stretch;gap:4px}
  #addon .ac-grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(44px,1fr);gap:5px} #addon .ac-card{padding:3px 6px} #addon .ac-sk .ac-ico{width:34px;height:34px}
  #addon .ac-sk b{font-size:12px} #addon .ac-bk small{font-size:11px} #addon .ac-bk .ac-ico{width:18px;height:18px} #addon .ac .ac-btn{min-height:32px;padding:0 12px}
  #addon .ag .ac-foot .ad-help{font-size:10.5px} }
/* Thinh 2026-11-13 "Sửa lại UI add on", every tab measured on desktop 1440×900 / 1280×720, iPad 1180×820 / 820×1180 and
   phone 390×844 / 844×390 (ui-audit addon-audit.mjs). Same colours and parts; what changes is room and touch size:
   - desktop: the window sat at the top under the HUD's name bar (its text showed through the glass); it now starts below it
     where the screen is tall enough, and is up to 680 px tall, so Hồi phục & Buff no longer hides its Buff row
   - iPad: up to 680 px tall sideways and 880 px upright (it stayed 600 on a 1180 px tall screen)
   - phone held upright: one height for every tab (it grew and shrank from tab to tab)
   - touch screens: the foot's help text goes behind "?" (it covered the last settings: Tổ đội, the Khi máu dưới slider),
     buttons 40 px (Đóng, Bắt đầu, − / +, Thuốc, Lấy trang bị đang mặc, the swap pager, Phụ and the use slots), slot names 11 px
   - Combo mật tịch: the card keeps its skill and its mật tịch together, the mật tịch button a full row (it was 22 px tall,
     its name cut on phones) */
html[data-layout="desktop"] #addon{top:clamp(6px,calc((100dvh - 680px) / 2),112px);height:min(680px,calc(100dvh - 120px))}
html[data-layout="tablet"] #addon#addon{height:min(680px,calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)));max-height:none}
@media (orientation:portrait){ html[data-layout="tablet"] #addon#addon{height:min(880px,calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))} }
html[data-layout="phone-portrait"] #addon#addon{height:calc(100dvh - 12px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));max-height:none;overflow:hidden}
html[data-layout="phone-portrait"] #addon .jxp-body{min-height:0}
html[data-layout="phone-portrait"] #addon .jxp-body > .ac{flex:1;min-height:0}
html[data-input="touch"] #addon#addon .ad-q{display:grid;place-items:center;position:absolute;right:52px;top:8px;padding:0}
html[data-input="touch"] #addon .ac-foot .ad-help{display:none}
html[data-input="touch"] #addon .ac-foot{justify-content:flex-end}
html[data-input="touch"] #addon :is(.ac .ac-btn,.ac-pick-foot button){min-height:40px}
html[data-input="touch"] #addon .ax .ax-step{width:40px;height:40px}
html[data-input="touch"] #addon .ax :is(.ax-item,.ax-num){height:40px}
html[data-input="touch"] #addon .ax .ax-ck{min-height:36px}
html[data-input="touch"] #addon .ag .ag-take{min-height:40px}
html[data-input="touch"] #addon .ag .ag-pager button{width:40px;height:40px}
html[data-input="touch"] #addon .ag .ag-sl.sm{width:max(40px,calc(var(--gs) * .52));height:max(40px,calc(var(--gs) * .52))}
html[data-input="touch"] #addon .ag .ag-use{width:max(40px,calc(var(--gs) * .82));height:max(40px,calc(var(--gs) * .82))}
html[data-input="touch"] #addon .ag .ag-sl small{font-size:11px;line-height:13px}
html[data-input="touch"] #addon .ag .ag-sl.sm small{font-size:10px;line-height:11px}
html[data-input="touch"] #addon .ag .ag-sec{font-size:10.5px}
#addon .ad-slot.has b{font-size:max(11px,calc(var(--r) * .26))}
#addon .ac-grid{grid-auto-rows:minmax(min-content,1fr)}
#addon .ac-card{grid-template-rows:auto auto;align-content:center;row-gap:6px;padding:8px}
#addon .ac-sk .ac-ico{grid-row:1}
#addon .ac-card .ac-bk{grid-column:1 / -1;min-height:32px;justify-content:center}
html[data-input="touch"] #addon .ac-card .ac-bk{min-height:40px}
@media (max-height:560px) and (orientation:landscape) and (pointer:coarse){ #addon#addon .ac-grid{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(min-content,1fr)} #addon .ac-card{padding:4px 6px;row-gap:4px}
  /* a phone held sideways: the nine tabs wrapped into a second column out of sight (Cài đặt kỹ năng, Hoạt động, Hiển thị);
     one column of 34 px tabs shows them all on a 390 px tall screen */
  #addon#addon .ad-side{flex-wrap:nowrap!important;overflow-x:hidden;overflow-y:auto;gap:2px}
  #addon#addon .ad-side button{flex:none;min-height:34px;padding:2px 4px} }
html[data-input="touch"] #addon .ag{--gs:clamp(40px,min(5.2vw,10.2dvh),56px)}
html[data-layout="phone-portrait"] #addon#addon .ag-sets button{height:40px}
/* an iPad held upright: the 880 px tall window takes the phone's order (wheel and pages, the list, the card) so the
   wheel's slots are 44 px and the names no longer cut in a third of the width */
@media (orientation:portrait){
  html[data-layout="tablet"] #addon .ap{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(220px,1fr) auto;grid-template-areas:"top" "list" "card"}
  html[data-layout="tablet"] #addon .ap-top{flex-direction:row;align-items:center}
  html[data-layout="tablet"] #addon .ap-top :is(.ad-ring,.ax-wheel){flex:1}
  html[data-layout="tablet"] #addon .ap-pages{display:grid;grid-template-columns:repeat(2,44px);gap:8px;margin-right:6px}
  html[data-layout="tablet"] #addon .ap-card{max-height:300px}
  html[data-layout="tablet"] #addon .ap .ad-wheel{--r:min(56px,calc((100cqw - 8px) * 50 / var(--ww)))} }

#autoq{z-index:12;display:inline-flex;align-items:center;gap:4px;left:0;top:0;width:auto;min-width:0;max-width:min(210px,calc(100vw - 16px));height:28px;border-radius:7px;padding:2px 7px 2px 3px;transform:translate(-50%,-100%);background:rgba(18,20,23,.86);white-space:nowrap;box-sizing:border-box}
#autoq.on{border:1px solid rgba(230,194,122,.65);box-shadow:0 1px 5px #0007}#autoq img{width:22px;height:22px;flex:none;object-fit:contain;pointer-events:none}#autoq span{overflow:hidden;text-overflow:ellipsis;pointer-events:none}
#auto-modal{position:fixed;z-index:10020;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:min(480px,calc(100vw - 16px));max-height:calc(100dvh - 16px);display:flex;flex-direction:column;border:1px solid #62666b;border-radius:18px;background:#202225;color:#f2f3f5;box-shadow:0 16px 60px #0009;box-sizing:border-box;font:14px/1.45 var(--lg-font,system-ui)}
#auto-modal[hidden]{display:none}#auto-modal .jxp-head{display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 12px;border-bottom:1px solid #ffffff15}#auto-modal .jxp-head b{flex:1}#auto-modal button,#auto-modal select{font:inherit;cursor:pointer}#auto-modal button{min-height:40px;border:1px solid #ffffff22;border-radius:12px;padding:8px 12px;background:#303338;color:inherit}#auto-modal button.pri{color:#efd298;border-color:#b99a5b}#auto-modal button:disabled{opacity:.45;cursor:default}#auto-modal .jxp-x{position:static;width:38px}#auto-modal .am-body{padding:14px 18px;overflow:auto;min-height:0}#auto-modal .am-body label{display:flex;gap:10px;align-items:center;min-height:42px}#auto-modal input[type=checkbox]{width:20px;height:20px;accent-color:#dfbd76}#auto-modal select{background:#303338;color:inherit;border:1px solid #777;border-radius:8px;padding:6px}#auto-modal .am-foot{display:flex;gap:8px;justify-content:flex-end;padding:12px;border-top:1px solid #ffffff15}.am-state{padding:10px 12px;border-radius:10px;background:#141517;color:#e7c98a}.am-menu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.am-menu button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:5px;min-height:68px}.am-menu small{opacity:.7;font-weight:400}#auto-modal .am-body>button{margin-top:12px}
#addon #auto-modal{position:relative!important;inset:auto!important;transform:none!important;z-index:auto!important;flex:1;width:auto!important;height:100%!important;max-height:none!important;min-width:0;min-height:0;border:0;border-radius:0;box-shadow:none;background:transparent;overflow:hidden}#addon #auto-modal .am-body{flex:1;min-height:0;overflow:auto}#addon #auto-modal .am-foot{flex:none;flex-wrap:wrap}#addon #auto-modal .jxp-head{flex:none}#addon #auto-modal>.jxp-head>.jxp-x{display:none}html[data-layout="phone-portrait"] #addon #auto-modal .am-menu{grid-template-columns:1fr}
/* Gray / champagne Add-on, matching the approved ImageGen references. */
#addon#addon#addon{width:min(1120px,calc(100vw - 24px))!important;height:min(720px,calc(100dvh - 24px))!important;max-height:calc(100dvh - 24px)!important;top:max(12px,calc((100dvh - 720px)/2))!important;border:1px solid #727477!important;border-radius:16px!important;background:linear-gradient(130deg,#303234,#202224 60%,#27292b)!important;color:#eeede9!important;overflow:hidden!important;box-shadow:0 18px 60px #0009!important}
#addon#addon#addon>.jxp-head{height:56px;flex:none;display:flex;gap:14px;align-items:center;padding:8px 18px!important;border-bottom:1px solid #747576!important;background:linear-gradient(#36383a,#292b2d)!important}
#addon#addon#addon>.jxp-head>b{font:italic 30px Georgia,serif!important;color:#eee5d3!important;flex:none}
#addon .ad-theme-badge{font:600 12px system-ui;color:#e3c587;border:1px solid #a48b55;border-radius:16px;padding:4px 10px;margin-right:auto;white-space:nowrap}
#addon#addon#addon>.jxp-body{padding:10px!important;gap:14px!important;overflow:hidden!important}
#addon#addon#addon .ad-side{width:clamp(120px,16vw,190px)!important;min-width:100px;gap:6px;padding-right:10px;border-right:1px solid #73757855}
#addon#addon#addon .ad-side button{border:1px solid #6c6d7066!important;background:linear-gradient(#343638,#292b2d)!important;border-radius:7px!important;color:#e7e6e1!important;min-height:48px!important;font:600 14px/1.2 system-ui!important;text-shadow:none!important;box-shadow:none!important}
#addon#addon#addon .ad-side button.on{color:#fff1ce!important;border-color:#bda472!important;background:linear-gradient(110deg,#766342,#3b3932)!important;box-shadow:inset 3px 0 #eed394!important}
#addon#addon#addon button{touch-action:manipulation}
#addon#addon#addon #auto-modal{border:0!important;padding:0!important;font-family:system-ui!important}
#addon#addon#addon #auto-modal>.jxp-head{padding:6px 8px!important;min-height:46px!important;border-bottom:0!important;background:none!important}
#addon#addon#addon #auto-modal>.jxp-head b{font-size:21px!important;color:#f0eee8}
#addon#addon#addon #auto-modal .am-body{padding:4px 8px 12px!important;display:flex;flex-direction:column;gap:10px}
#addon .am-state{margin:0!important;padding:12px 16px!important;border:1px solid #686a6d!important;border-radius:8px!important;background:#1c1e20!important;color:#e4c98c!important;font-size:14px;flex:none}
#addon .am-intro{margin:0 0 2px;color:#bdbdb9;font-size:12px}
#addon#addon#addon .am-menu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#addon#addon#addon .am-menu .ac-btn{display:flex;flex-direction:row;gap:14px;align-items:center;min-width:0;min-height:80px!important;padding:12px!important;border:1px solid #77797b!important;border-radius:10px!important;background:linear-gradient(125deg,#3b3d3f,#2b2d2f)!important;box-shadow:0 2px 3px #0004!important;text-align:left}
#addon#addon#addon .am-menu .ac-btn:last-child{grid-column:1/-1}
#addon .am-menu img{width:42px;height:42px;object-fit:contain;flex:none;filter:drop-shadow(0 2px 2px #0007)}
#addon .am-menu .am-card-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:5px}
#addon .am-menu b{font:600 15px/1.2 system-ui!important;color:#f0eee8}
#addon .am-menu small{font:12px system-ui!important;color:#babbb9}
#addon .am-chevron{font:24px Georgia;color:#e4dac4}
#addon#addon#addon .am-foot{margin-top:auto!important;padding:10px 8px!important;border-top:1px solid #74757688!important;gap:8px!important}
#addon#addon#addon .am-foot:before{content:'Chỉ chạy sau khi bạn bắt đầu.';font:italic 11px system-ui;color:#bdbdb9;margin-right:auto;align-self:center}
#addon#addon#addon .ac-btn.pri{background:linear-gradient(#6c5b3b,#3f392c)!important;border:1px solid #d6bc83!important;color:#fff1d0!important}
#addon#addon#addon .ac.ax[data-xtab=skillset]{display:flex!important;flex-direction:column!important;gap:8px!important;padding:4px!important;overflow:hidden!important;min-height:0}
#addon .as-title h3{margin:0;color:#f3efe5;font-size:21px}#addon .as-title p{margin:4px 0 0;color:#bcbdbb;font-size:12px}
#addon .as-mode{display:flex;align-items:center;gap:12px;flex-wrap:wrap}#addon .as-mode>.ac-btn{margin-left:auto}
#addon .as-mode .ax-ck{padding:6px 10px;background:#2a2c2e;border-radius:18px;border:1px solid #74757888}
#addon .as-tabs{display:flex;gap:5px;flex:none}#addon#addon#addon .as-tabs button{flex:1;min-height:38px;border-radius:8px 8px 0 0;background:#303234;border:1px solid #66686b;color:#dfdfda;font:600 13px system-ui}
#addon#addon#addon .as-tabs button.on{background:linear-gradient(#77613d,#51462f)!important;border-color:#d9bf83!important;color:#fff0d2!important}
#addon .as-skills{flex:1;min-height:100px;overflow:auto;border:1px solid #6f7174;border-radius:8px;padding:0 10px;overscroll-behavior:contain}
#addon .as-column-head{position:sticky;top:0;z-index:2;display:grid;grid-template-columns:42px minmax(0,1fr) 102px 82px;gap:8px;padding:8px 0;background:#303234;color:#c8c6bf;font:600 11px system-ui}
#addon#addon#addon .ax-auto-row{display:grid!important;grid-template-columns:42px minmax(0,1fr) 102px 36px 36px!important;gap:8px!important;align-items:center!important;min-height:60px!important;padding:6px 0!important;border-bottom:1px solid #77797b55!important}
#addon#addon#addon .ax-auto-pick{min-height:44px!important;border:0!important;border-radius:5px!important;padding:2px!important;background:none!important;box-shadow:none!important;font:600 13px system-ui!important;min-width:0;display:flex;align-items:center;gap:10px}
#addon#addon#addon .ax-auto-pick img{width:36px!important;height:36px!important;object-fit:contain;border-radius:4px}
#addon#addon#addon .ax-auto-pick>b{display:grid;place-items:center;width:36px;height:36px;border:1px dashed #858788;color:#c0c1bb;font:24px system-ui;flex:none}
#addon#addon#addon .ax-auto-pick span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
#addon#addon#addon .ax-auto-gap{display:flex!important;gap:6px;align-items:center;justify-content:flex-end;font-size:11px;color:#bfc0ba}
#addon#addon#addon .ax-auto-gap input{width:60px!important;height:34px!important;min-height:34px!important;border:1px solid #747678!important;border-radius:6px!important;background:#191b1d!important;color:#f5f1e8!important;text-align:center;padding:2px!important;font:600 15px system-ui!important}
#addon#addon#addon .ax-auto-row>.ac-btn{width:34px!important;min-width:34px!important;min-height:34px!important;height:34px!important;padding:0!important;border-radius:50%!important;background:#353739!important;border:1px solid #777!important}
#addon#addon#addon .ax-auto-enable{display:flex;flex-direction:column;align-items:center;gap:2px;font:10px system-ui}
#addon#addon#addon .ax-auto-enable input{appearance:auto!important;position:static!important;opacity:1!important;clip-path:none!important;width:19px!important;height:19px!important;accent-color:#d5b573}
#addon#addon#addon .as-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 10px;border:1px solid #696b6e;border-radius:7px;background:#2d2f31;flex:none}
#addon#addon#addon .as-controls .ax-box{border:0!important;padding:0!important;background:none!important;margin:0!important}
#addon#addon#addon .as-backup{flex:none;padding:8px 10px;border:1px solid #6c6d6e;border-radius:7px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#d7bd83;font-size:12px}
#addon#addon#addon .as-backup .ax-line{flex:1;min-width:0;display:flex;align-items:center;gap:8px;color:#d3d3ce}
#addon#addon#addon .as-backup .ag-use{width:32px;height:32px;min-width:32px;min-height:32px}
#addon#addon#addon [data-xtab=skillset]>.ac-foot{flex:none;margin:0!important;padding:8px 0 0!important;border-top:1px solid #737477!important;display:flex!important;gap:8px!important;align-items:center!important}
#addon#addon#addon [data-xtab=skillset]>.ac-foot .ad-help{display:block!important;font:italic 10px system-ui!important;color:#bcbdb8!important;flex:1!important}
#addon .as-manual{flex:1;min-height:0;overflow:auto}
@media(max-height:500px){#addon#addon#addon>.jxp-head{height:42px!important;padding:4px 12px!important}#addon#addon#addon>.jxp-head>b{font-size:23px!important}#addon#addon#addon>.jxp-body{padding:6px!important;gap:8px!important}#addon#addon#addon .ad-side{width:128px!important}#addon#addon#addon .ad-side button{min-height:35px!important;font-size:11px!important}#addon#addon#addon .am-menu .ac-btn{min-height:62px!important;padding:8px!important}#addon .am-menu img{width:34px;height:34px}#addon .am-menu b{font-size:12px!important}#addon .as-title h3{font-size:16px}#addon .as-title p{display:none}#addon .as-mode{gap:5px;font-size:11px}#addon .as-mode .ax-ck{padding:3px 5px}#addon#addon#addon .as-tabs button{min-height:30px;font-size:11px}#addon .as-controls{padding:4px 6px!important}#addon .as-backup{padding:4px 6px!important;font-size:10px!important}#addon#addon#addon .as-backup .ax-lbl{display:none}#addon .as-skills{min-height:54px}#addon#addon#addon .ax-auto-row{min-height:51px!important}#addon .as-mode>.ac-btn{font-size:10px;padding:4px}}
@media(max-width:600px){#addon#addon#addon>.jxp-body{flex-direction:column!important}#addon#addon#addon .ad-side{flex-direction:row!important;width:auto!important;min-height:36px;max-height:40px;border-right:0;overflow:auto;padding:0;white-space:nowrap}#addon#addon#addon .ad-side button{padding:6px!important;min-width:max-content;font-size:11px!important;min-height:32px!important}#addon .am-menu{grid-template-columns:1fr!important}#addon .as-column-head{grid-template-columns:30px minmax(0,1fr) 70px 60px}#addon#addon#addon .ax-auto-row{grid-template-columns:30px minmax(0,1fr) 70px 27px 27px!important;gap:4px!important}#addon#addon#addon .ax-auto-gap input{width:44px!important}#addon#addon#addon .ax-auto-row>.ac-btn{width:26px!important;min-width:26px!important}#addon#addon#addon .am-foot:before{display:none}}
@media(max-height:500px){#addon#addon#addon .ac.ax[data-xtab=skillset]{gap:4px!important}#addon#addon#addon .as-title{display:none}#addon#addon#addon .as-controls{min-height:0!important;margin:0!important;padding:2px 6px!important;gap:6px!important;font-size:10px!important}#addon#addon#addon .as-controls .ax-line{min-height:0!important;gap:6px!important;margin:0!important;flex-wrap:nowrap!important}#addon#addon#addon .as-controls .ax-ck{min-height:24px!important;font-size:10px!important;padding:1px 5px!important;gap:5px!important;margin:0!important}#addon#addon#addon .as-controls .ax-lbl{display:none}#addon#addon#addon .as-controls .ax-box{margin:0!important}#addon#addon#addon .as-mode>.ac-btn{min-height:26px!important;height:26px!important;margin:0 0 0 auto!important}#addon#addon#addon .as-tabs button{height:28px!important;min-height:28px!important}#addon#addon#addon .as-skills{min-height:98px!important;padding:0 6px!important}#addon .as-column-head{padding:4px 0!important;font-size:9px!important}#addon#addon#addon .ax-auto-row{min-height:44px!important;padding:2px 0!important}#addon#addon#addon .ax-auto-pick{min-height:36px!important;font-size:11px!important}#addon#addon#addon .ax-auto-pick img{width:28px!important;height:28px!important}#addon#addon#addon .ax-auto-gap{flex-direction:row!important}#addon#addon#addon .ax-auto-gap input{height:28px!important;min-height:28px!important}#addon#addon#addon .as-backup{gap:4px!important;padding:2px 6px!important;margin:0!important}#addon#addon#addon .as-backup>b{display:none}#addon#addon#addon .as-backup .ax-ck{min-height:22px!important;font-size:10px!important;margin:0!important}#addon#addon#addon .as-backup .ag-use{height:24px!important;width:24px!important;min-height:24px!important}#addon#addon#addon [data-xtab=skillset]>.ac-foot{padding-top:4px!important}#addon#addon#addon [data-xtab=skillset]>.ac-foot button{min-height:29px!important;height:29px!important;font-size:11px!important;padding:3px 10px!important}}
#addon#addon#addon .ax-auto-gap{flex-direction:row!important}
/* Phone landscape: keep navigation/actions outside one scrollable settings page. */
#addon .as-page,#addon .as-options{display:contents}#addon .as-options>summary{display:none}
@media (orientation:landscape) and (max-height:560px){
 #addon#addon#addon{left:max(8px,env(safe-area-inset-left,0px))!important;right:max(8px,env(safe-area-inset-right,0px))!important;top:max(8px,env(safe-area-inset-top,0px))!important;bottom:max(8px,env(safe-area-inset-bottom,0px))!important;transform:none!important;width:auto!important;height:calc(100dvh - max(8px,env(safe-area-inset-top,0px)) - max(8px,env(safe-area-inset-bottom,0px)))!important;max-height:none!important;border-radius:12px!important;box-sizing:border-box!important}
 #addon#addon#addon>.jxp-head{height:40px!important;min-height:40px!important;padding:3px 10px!important;box-sizing:border-box!important;gap:10px!important}
 #addon#addon#addon>.jxp-head :is(.ad-q,.jxp-x){position:static!important;flex:none!important;width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;display:grid!important;place-items:center!important}
 #addon#addon#addon>.jxp-body{min-height:0!important;flex:1!important;flex-direction:row!important;padding:6px!important;gap:8px!important;box-sizing:border-box!important;overflow:hidden!important}
 #addon#addon#addon .ad-side{width:112px!important;min-width:112px!important;max-height:none!important;min-height:0!important;flex-direction:column!important;flex-shrink:0!important;padding:0 6px 0 0!important;gap:4px!important;overflow-y:auto!important;overflow-x:hidden!important;border-right:1px solid #73757855!important;overscroll-behavior:contain}
 #addon#addon#addon .ad-side button{flex:none!important;min-width:0!important;min-height:32px!important;padding:5px!important;font:600 11px/1.25 system-ui!important;white-space:normal!important}
 #addon#addon#addon>.jxp-body>.ac{min-height:0!important;min-width:0!important;box-sizing:border-box!important}
 #addon#addon#addon .ac.ax[data-xtab=skillset]{padding:4px!important;gap:6px!important}
 #addon#addon#addon .as-title{display:none!important}
 #addon#addon#addon .as-tabs{flex:none!important;gap:4px!important}
 #addon#addon#addon .as-tabs button{height:auto!important;min-height:34px!important;padding:5px!important;font:600 12px/1.2 system-ui!important;white-space:normal!important}
 #addon#addon#addon .as-page{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding-right:4px;scroll-padding-block:8px}
 #addon#addon#addon .as-options{display:block!important;border:1px solid #696b6e;border-radius:7px;background:#2d2f31}
 #addon#addon#addon .as-options>summary{display:list-item!important;cursor:pointer;padding:8px 10px;font:600 12px/1.3 system-ui;color:#e3c587;min-height:32px;box-sizing:border-box}
 #addon#addon#addon .as-options .as-controls{border:0!important;margin:0!important}
 #addon#addon#addon .as-page>*{flex:none!important;min-width:0!important}
 #addon#addon#addon .as-controls{padding:6px 8px!important;gap:8px!important;font:12px/1.35 system-ui!important;flex-wrap:wrap!important}
 #addon#addon#addon .as-controls .ax-line{min-height:0!important;flex-wrap:wrap!important;gap:6px 12px!important}
 #addon#addon#addon .as-controls .ax-ck{min-height:30px!important;font:12px/1.3 system-ui!important;padding:2px 6px!important;white-space:normal!important}
 #addon#addon#addon .as-controls .ax-lbl{display:inline!important;font:11px/1.35 system-ui!important;white-space:normal!important;flex:1 1 160px!important}
 #addon#addon#addon .as-mode>.ac-btn{height:auto!important;min-height:32px!important;padding:5px 8px!important;font:11px/1.3 system-ui!important;white-space:normal!important}
 #addon#addon#addon .as-skills{height:auto!important;max-height:none!important;min-height:0!important;overflow:visible!important;padding:0 6px!important}
 #addon#addon#addon .as-column-head{position:static!important;grid-template-columns:32px minmax(0,1fr) 82px 72px!important;gap:6px!important;padding:7px 0!important;font:600 11px/1.25 system-ui!important}
 #addon#addon#addon .ax-auto-row{grid-template-columns:32px minmax(0,1fr) 82px 32px 32px!important;gap:6px!important;min-height:48px!important;padding:4px 0!important}
 #addon#addon#addon .ax-auto-pick{min-height:40px!important;gap:7px!important;font:600 12px/1.25 system-ui!important}
 #addon#addon#addon .ax-auto-pick img{width:30px!important;height:30px!important}
 #addon#addon#addon .ax-auto-pick span{white-space:normal!important;overflow:visible!important;overflow-wrap:anywhere!important}
 #addon#addon#addon .ax-auto-gap{font-size:11px!important;gap:4px!important}
 #addon#addon#addon .ax-auto-gap input{height:32px!important;min-height:32px!important;width:52px!important;font-size:14px!important}
 #addon#addon#addon .ax-auto-row>.ac-btn{height:32px!important;width:32px!important;min-width:32px!important;min-height:32px!important}
 #addon#addon#addon .as-backup{padding:6px 8px!important;gap:6px!important;font-size:12px!important}
 #addon#addon#addon .as-backup>b{display:block!important;font-size:12px!important;flex-basis:100%}
 #addon#addon#addon .as-backup .ax-line{flex-wrap:wrap!important;gap:6px!important}
 #addon#addon#addon .as-backup .ax-ck{min-height:32px!important;font-size:12px!important}
 #addon#addon#addon .as-backup .ax-lbl{display:inline!important;white-space:normal!important;flex:1 1 140px!important}
 #addon#addon#addon .as-backup .ag-use{width:32px!important;height:32px!important;min-height:32px!important}
 #addon#addon#addon .as-manual{overflow:visible!important;min-height:0!important}
 #addon#addon#addon .as-manual .ax-group{flex-wrap:wrap!important}
 #addon#addon#addon [data-xtab=skillset]>.ac-foot{flex:none!important;min-height:36px!important;gap:6px!important;padding:5px 0 0!important;box-sizing:border-box!important;flex-wrap:nowrap!important}
 #addon#addon#addon [data-xtab=skillset]>.ac-foot .ad-help{font:10px/1.3 system-ui!important;margin:0!important}
 #addon#addon#addon [data-xtab=skillset]>.ac-foot button{height:auto!important;min-height:34px!important;font:600 12px/1.2 system-ui!important;padding:5px 10px!important}
 #addon#addon#addon .ac-pick{box-sizing:border-box!important;min-height:0!important;overflow:hidden!important}
 #addon#addon#addon .ac-opts{min-height:0!important;overscroll-behavior:contain;scrollbar-width:thin}
 #addon#addon#addon .ac-pick-foot{flex:none!important}
 #addon#addon#addon #auto-modal{height:auto!important;min-height:0!important}
 #addon#addon#addon #auto-modal>.jxp-head{min-height:32px!important;height:auto!important;gap:8px!important;padding:0 4px 4px!important}
 #addon#addon#addon #auto-modal>.jxp-head b{font:600 16px/1.2 system-ui!important}
 #addon#addon#addon #auto-modal>.jxp-head>.ac-btn{min-height:30px!important;padding:2px 10px!important}
 #addon#addon#addon #auto-modal[data-kind=""]>.jxp-head>[data-am=menu]{display:none!important}
 #addon#addon#addon #auto-modal .am-body{padding:4px!important;gap:6px!important;scrollbar-width:thin;overscroll-behavior:contain}
 #addon#addon#addon .am-intro{display:none!important}
 #addon#addon#addon .am-state{padding:6px 10px!important;font:12px/1.3 system-ui!important}
 #addon#addon#addon .am-menu{gap:6px!important;flex:none!important}
 #addon#addon#addon .am-menu .ac-btn{min-height:54px!important;padding:6px!important;gap:8px!important}
 #addon#addon#addon .am-menu img{height:28px!important;width:28px!important}
 #addon#addon#addon .am-menu b{font:600 12px/1.25 system-ui!important}
 #addon#addon#addon .am-menu small{display:none!important}
 #addon#addon#addon .am-foot{padding:5px 4px 0!important;min-height:38px!important;box-sizing:border-box!important;gap:6px!important;flex-wrap:nowrap!important}
 #addon#addon#addon .am-foot button{min-height:32px!important;padding:4px 10px!important;font:600 12px/1.2 system-ui!important}
 #addon#addon#addon .am-foot:before{font-size:10px!important}
}
@media (orientation:landscape) and (max-height:560px) and (min-width:700px){#addon#addon#addon .am-menu{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media (orientation:landscape) and (max-height:560px) and (max-width:699px){#addon#addon#addon .am-menu{grid-template-columns:repeat(2,minmax(0,1fr))!important}#addon#addon#addon [data-xtab=skillset]>.ac-foot .ad-help{display:none!important}#addon#addon#addon [data-xtab=skillset]>.ac-foot{justify-content:flex-end!important}#addon#addon#addon .ad-theme-badge{font-size:10px!important;padding:3px 6px!important}}


/* Sweep one gold highlight left to right across the head badge's icon and caption. */
body[data-auto-kind]:not([data-auto-kind=""]) #autoq#autoq::after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;background:linear-gradient(110deg,transparent 42%,rgba(255,220,126,.18) 47%,rgba(255,247,211,.75) 50%,rgba(255,220,126,.18) 53%,transparent 58%);background-size:300% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:jx-auto-quest-sheen 2.8s linear infinite}
body.mobile-hud-modal-open #autoq#autoq::after{animation-play-state:paused}
@keyframes jx-auto-quest-sheen{0%{background-position:100% 0;opacity:0}8%{opacity:1}65%{background-position:0% 0;opacity:1}70%,100%{background-position:0% 0;opacity:0}}
@media(prefers-reduced-motion:reduce){body[data-auto-kind]:not([data-auto-kind=""]) #autoq#autoq::after{animation:none;content:none}}

/* Auto Nhiệm vụ: rotate only the rim, keep the AUTO artwork and caption still. */
.auto-running-mark{display:inline-grid;place-items:center;position:relative;isolation:isolate;flex:none;border-radius:50%;width:32px;height:32px}
.auto-running-mark::before,.auto-running-mark::after{content:"";position:absolute;border-radius:50%;pointer-events:none}
.auto-running-mark::before{inset:-1px;z-index:2;border:1.5px solid rgba(213,172,75,.25);border-top-color:rgba(255,226,141,.55);opacity:.4}
.auto-running-mark::after{inset:1px;z-index:0;box-shadow:0 0 6px 2px rgba(238,182,67,.65);opacity:0}
.auto-running-mark>img{z-index:1}
#autoq#autoq .auto-running-mark>img,#mobile-chat-auto#mobile-chat-auto .auto-running-mark>img{filter:brightness(.72) drop-shadow(0 1px 1px #0008)!important}
body[data-auto-kind]:not([data-auto-kind=""]) :is(#autoq#autoq,#mobile-chat-auto#mobile-chat-auto) .auto-running-mark>img{filter:brightness(1) drop-shadow(0 1px 1px #0008)!important}
body[data-auto-kind="quest"] .auto-running-mark::before{border-color:rgba(221,174,65,.32);border-top-color:#ffe8a2;border-right-color:#e4b845;opacity:1;animation:jx-auto-quest-rim 3s linear infinite}
body[data-auto-kind="quest"] .auto-running-mark::after{animation:jx-auto-quest-glow 2.6s ease-in-out infinite}
#autoq .auto-running-mark{width:22px;height:22px;overflow:visible}
#autoq#autoq{z-index:12!important;overflow:visible}
body.mobile-hud-modal-open .auto-running-mark::before,body.mobile-hud-modal-open .auto-running-mark::after{animation-play-state:paused}
@keyframes jx-auto-quest-rim{to{transform:rotate(360deg)}}
@keyframes jx-auto-quest-glow{0%,100%{opacity:.25}50%{opacity:.75}}
@media(prefers-reduced-motion:reduce){.auto-running-mark::before,.auto-running-mark::after{animation:none!important}body[data-auto-kind="quest"] .auto-running-mark::after{opacity:.5}}

`;
function createAutomationPanel({
  api,
  reviveOffer = () => "",
  send,
  getState,
  text,
  escape: a,
  toast,
  notifyStopped = toast,
  getStage = () => null,
  cast,
  keys,
  castOn,
  castFor,
  view = () => null,
  attack,
  quiet,
  paused = () => false,
  questRunning = () => false,
  onActivityStart = () => {},
  editQuest = () => {},
  pickRetreatPoint = () => {},
  cancelPath = () => {},
  prefs,
  goNpc,
  goTo,
  pathBusy = () => false,
  reach = () => 2,
  skillReady,
  skillModel = () => null,
}) {
  let P = _b({
      api,
      getState,
      toast,
    }),
    auto9yinSequence = new Auto9yinSequence(),
    N = (H, G, rt) =>
      nmkBuffAllowed(Lt, getState(), H) &&
      auto9yinSequence.send(H, getState(), G, rt),
    D = (H) => ["sumon", "thuong", "dungeon", "swap", "pk"].includes(H),
    V = (H) =>
      !D(H) || ri(getState())
        ? true
        : (toast("Chức năng này cần Add-on trả phí còn hạn"), P.open(), false),
    ft = document.createElement("style");
  ft.textContent = $8 + Xk;
  document.head.appendChild(ft);
  let Q = document.createElement("section");
  Q.id = "addon";
  Q.className = "jxp";
  Q.hidden = true;
  Q.innerHTML =
    '<div class="jxp-head"><b class="av5-brand"><img class="av5-brand-art" src="/assets/ui/addon-auto-v5-20261119/quest.webp" alt=""> Add-on</b><span class="av5-player"></span><span class="ad-theme-badge" data-ui-version="auto9yin-skills-20261119r1">◷ Tự lưu · V5.1</span><button type="button" class="ad-q" aria-label="Hướng dẫn" aria-expanded="false">?</button><button type="button" class="jxp-x" aria-label="Đóng"><span>✕</span></button></div><div class="jxp-body"></div><p class="ad-qtip" hidden>Chạm một ô trên vòng, chạm một dòng trong danh sách để xem thông tin, rồi bấm Gán.<br>Chạm ô đã có kỹ năng để gỡ hoặc chọn cấp chiêu thấp hơn.</p>';
  for (let H of [
    "pointerdown",
    "pointerup",
    "pointermove",
    "touchstart",
    "touchend",
    "mousedown",
    "dblclick",
    "wheel",
  ])
    Q.addEventListener(H, (G) => G.stopPropagation());
  document.body.appendChild(Q);
  Q.addEventListener("keydown", (H) => {
    if (H.target.matches?.("input")) {
      H.stopPropagation();
      if (H.key === "Enter" || H.key === "Escape") {
        H.target.blur();
      }
    }
  });
  let X = Q.querySelector(".jxp-body"),
    lt = Uk({
      getState,
      send,
      text,
      escape: a,
      toast,
      onConfigure: () => {
        B = "keys";
        j = "meds";
        et = "";
        Q.hidden = false;
        ci();
      },
    });
  Q.querySelector(".jxp-x").onclick = () => {
    Q.hidden = true;
  };
  let jt = Q.querySelector(".ad-qtip"),
    _t = Q.querySelector(".ad-q"),
    st = (H) => {
      jt.hidden = !H;
      _t.setAttribute("aria-expanded", String(H));
    },
    innerHTML = jt.innerHTML;
  _t.onclick = () => {
    let H = X.querySelector(".ac-foot .ad-help");
    jt.innerHTML = H ? H.dataset.fullHelp || H.innerHTML : innerHTML;
    st(jt.hidden);
  };
  Q.addEventListener(
    "pointerdown",
    (H) => {
      if (!jt.hidden && !H.target.closest(".ad-q")) {
        st(false);
      }
    },
    true,
  );
  new MutationObserver(() => {
    let H = X.querySelector(".ad-side"),
      G = H?.querySelector("button.on");
    if (!G) return;
    let rt = H.getBoundingClientRect(),
      pt = G.getBoundingClientRect();
    if (getComputedStyle(H).flexDirection === "row") {
      if (pt.left < rt.left) {
        H.scrollLeft -= rt.left - pt.left + 8;
      } else {
        if (pt.right > rt.right) {
          H.scrollLeft += pt.right - rt.right + 8;
        }
      }
    } else {
      H.scrollLeft = 0;
      if (pt.top < rt.top) {
        H.scrollTop -= rt.top - pt.top + 4;
      } else {
        if (pt.bottom > rt.bottom) {
          H.scrollTop += pt.bottom - rt.bottom + 4;
        }
      }
    }
  }).observe(X, {
    childList: true,
  });
  let xt = "atk",
    I = {
      list: "atk",
      i: 0,
    },
    A = {};
  X.addEventListener("input", (H) => {
    if (!H.target.matches(".av5-picker-search")) return;
    let G = H.target.value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("vi");
    for (let rt of H.target
      .closest(".ac-pick")
      .querySelectorAll(".ac-opts>button"))
      rt.classList.toggle(
        "av5-filtered",
        !rt.textContent
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLocaleLowerCase("vi")
          .includes(G),
      );
  });
  let B = "events",
    j = "skill",
    F = 0,
    J = 0,
    _ = -1,
    et = "",
    O = "",
    ct = "",
    yt = false,
    at = () => document.documentElement.dataset.input === "touch",
    tt = null,
    Y = null,
    L = "",
    K = "mouse";
  Q.addEventListener("pointerdown", (H) => {
    K = H.pointerType || "mouse";
  });
  let kt = () =>
      K === "mouse"
        ? ""
        : '<p class="ac-tap">Chạm để xem thông tin, chạm lần nữa hoặc bấm Chọn để chọn.</p>',
    Bt = (H) =>
      Array.from(
        {
          length: s2,
        },
        (G, rt) => {
          let pt = H.player.addon?.bookCombo?.[rt];
          return {
            skill: Number(pt?.skill) || 0,
            book: String(pt?.book || ""),
          };
        },
      ),
    Nt = (H) =>
      Math.max(0, (Number(H?.player?.addonPaid) || 0) - (Number(H?.time) || 0)),
    ht = (H) => Nt(H) > 0,
    Kt = (H) => (H?.inventory || []).filter((G) => !G.slot && f8[Qi(G)]),
    $t = (H) =>
      !!(
        H?.systems?.addonCard ||
        H?.player?.addonPaid ||
        H?.gm ||
        Kt(H).length
      ),
    Ct = (H, G, rt) => [$t(H) ? rt : G, ht(H) ? rt : G],
    Ot = null,
    Z = 0,
    nt = -1,
    R = null,
    dt = -1,
    U = null,
    vt = (H) =>
      (typeof H == "number" && H > 0) ||
      (typeof H == "string" && /^\d+,\d+,\d+$/.test(H))
        ? H
        : null,
    At = (H) =>
      Array.from(
        {
          length: a0,
        },
        (G, rt) => {
          let pt = H.player.addon?.gearSets?.[rt],
            mt = Array.isArray(pt?.use) ? pt.use : pt?.skills || [];
          return {
            name: String(pt?.name || ""),
            gear: {
              ...(pt?.gear || {}),
            },
            use: Array.from(
              {
                length: m8,
              },
              (Ht, qt) => vt(mt[qt]),
            ),
          };
        },
      ),
    it = (H) => Object.keys(H.gear).length > 0 || H.use.some(Boolean),
    Et = (H, G, rt) =>
      Promise.resolve(
        send("addon", {
          key: H,
          value: G,
        }),
      ).then((pt) => {
        if (pt && rt) {
          toast(rt);
        }
        return pt;
      }),
    Ft = (H) => {
      if (V("swap")) {
        Ot = H;
        Et(
          "gearSets",
          H.map((G) =>
            it(G)
              ? {
                  name: G.name,
                  gear: G.gear,
                  use: G.use,
                }
              : null,
          ),
        );
      }
    },
    Wt = {
      book: "",
      at: 0,
    },
    Gt = {
      set: -1,
      at: 0,
    };
  function nn(H, G) {
    let rt = H.equipment || {},
      pt = [Qi(rt.jewel1), Qi(rt.jewel2)];
    return Object.entries(G.gear).filter(([mt, Ht]) => {
      if (!/^jewel[12]$/.test(mt)) return Qi(rt[mt]) !== Ht;
      let qt = pt.indexOf(Ht);
      return qt < 0 ? true : ((pt[qt] = null), false);
    });
  }
  let Yt = (H, G) =>
    G.findIndex((rt) => Object.keys(rt.gear).length && !nn(H, rt).length);
  function Qt(H, G) {
    if (!ri(H)) return [0, 0];
    let rt = H.equipment || {},
      pt = (H.inventory || []).filter((ln) => ln.slot),
      mt = new Set(),
      Ht = 0,
      qt = 0,
      Dt = Object.entries(G.gear)
        .filter(([ln]) => /^jewel/.test(ln))
        .map(([, ln]) => ln),
      Zt = ["jewel1", "jewel2"].filter((ln) => !Dt.includes(Qi(rt[ln])));
    for (let [ln, xn] of nn(H, G)) {
      let pn = pt.find((on) => Qi(on) === xn && !mt.has(on.idx));
      if (!pn) {
        qt++;
        continue;
      }
      mt.add(pn.idx);
      if (/^jewel[12]$/.test(ln)) {
        let on = Zt.shift();
        if (on && rt[on]) {
          send("unequip", {
            slot: on,
            addonAuto: "swap",
          });
        }
      }
      send("equip", {
        item: pn.idx,
        addonAuto: "swap",
      });
      Ht++;
    }
    return [Ht, qt];
  }
  function zt(H) {
    if (!ri(getState())) return;
    if (typeof H == "number") {
      cast?.(H, {
        addonAuto: "swap",
      });
      return;
    }
    let G = (getState()?.inventory || []).find(
      (rt) => !rt.slot && Qi(rt) === H,
    );
    if (G) {
      send("item", {
        item: G.idx,
        addonAuto: "swap",
      });
    } else {
      toast("Hết vật phẩm này trong hành trang");
    }
  }
  function rn(H) {
    if (!V("swap")) return false;
    let G = getState();
    if (!G) return;
    if (H >= Ct(G, pc, a0)[1]) {
      toast(`Bộ ${H + 1} cần Add-on trả phí`);
      return;
    }
    let rt = (Ot || At(G))[H];
    if (!rt || !it(rt)) {
      toast(`Bộ ${H + 1} chưa thiết lập`);
      return;
    }
    let [pt, mt] = Qt(G, rt);
    Gt = {
      set: H,
      at: Date.now(),
    };
    if (Object.keys(rt.gear).length) {
      toast(
        pt
          ? `Đang mặc Bộ ${H + 1}${mt ? `, thiếu ${mt} món` : ""}`
          : mt
            ? `Bộ ${H + 1}: thiếu ${mt} món trong hành trang`
            : `Bộ ${H + 1} đang mặc sẵn`,
      );
    }
    rt.use
      .filter(Boolean)
      .forEach((Ht, qt) => setTimeout(() => zt(Ht), (pt ? 250 : 0) + qt * 700));
    kn();
  }
  let dn = document.createElement("div");
  dn.id = "gearq";
  dn.hidden = true;
  dn.innerHTML = `<div class="gq-list" hidden></div><button type="button" class="gq-btn" title="Thay đồ nhanh" aria-label="Thay đồ nhanh" aria-expanded="false">${v8}<em hidden></em></button>`;
  for (let H of [
    "pointerdown",
    "pointerup",
    "pointermove",
    "touchstart",
    "touchend",
    "mousedown",
    "dblclick",
    "wheel",
  ])
    dn.addEventListener(H, (G) => G.stopPropagation());
  document.body.appendChild(dn);
  let Sn = false,
    ee = "",
    Un = (H) => {
      Sn = H;
      ee = "";
      kn();
    };
  dn.addEventListener("click", (H) => {
    let G = H.target.closest("[data-gq]");
    if (G) {
      Un(false);
      rn(Number(G.dataset.gq));
      return;
    }
    if (H.target.closest(".gq-btn")) {
      if (!V("swap")) return;
      Un(!Sn);
    }
  });
  document.addEventListener(
    "pointerdown",
    (H) => {
      if (Sn && !dn.contains(H.target)) {
        Un(false);
      }
    },
    true,
  );
  function kn() {
    let H = getState(),
      G = document.documentElement.dataset.input === "mouse",
      rt = H?.player ? At(H).slice(0, Ct(H, pc, a0)[1]) : [],
      pt = rt.map(it).lastIndexOf(true),
      mt = !G && document.documentElement.dataset.layout === "phone-portrait",
      Ht = document.querySelector(
        G
          ? "#hotbar"
          : mt
            ? '[data-action="talk"]'
            : '#mdock [data-action="equip"]',
      ),
      qt = Ht?.getBoundingClientRect(),
      Dt = pt >= 0 && qt && qt.width > 0 && qt.height > 0;
    if (dn.hidden !== !Dt) {
      dn.hidden = !Dt;
    }
    if (!Dt) {
      Sn = false;
      return;
    }
    let Zt = G ? 44 : 40;
    if (mt) {
      let mobileChatAutoElement = document.getElementById("mobile-chat-auto"),
        Xn = mobileChatAutoElement?.getBoundingClientRect(),
        In = Xn?.width ? Xn.left + Xn.width / 2 - Zt / 2 : qt.right + 10,
        Bn = qt.top + qt.height / 2 - Zt / 2;
      dn.style.left = `${Math.round(In)}px`;
      dn.style.top = `${Math.round(Bn)}px`;
    } else
      ((dn.style.left = `${Math.round(G ? qt.left - Zt - 8 : qt.left + qt.width / 2 - Zt / 2)}px`),
        (dn.style.top = `${Math.round(G ? qt.top + qt.height / 2 - Zt / 2 : qt.top - Zt - 6)}px`));
    let ln = Yt(H, rt),
      xn = G ? keys?.() : null,
      pn = JSON.stringify([
        pt,
        ln,
        G,
        Sn,
        rt.map(it),
        rt.map((oe, Xn) => xn?.keyFor(`gear${Xn}`) || ""),
      ]);
    if (pn === ee) return;
    ee = pn;
    dn.dataset.mode = G ? "pc" : "touch";
    dn.classList.toggle("open", Sn);
    let on = dn.querySelector("em");
    on.hidden = ln < 0;
    on.textContent = ln + 1;
    dn.querySelector(".gq-btn").setAttribute("aria-expanded", String(Sn));
    let qn = dn.querySelector(".gq-list");
    qn.hidden = !Sn;
    qn.innerHTML = rt
      .slice(0, pt + 1)
      .map((oe, Xn) => {
        let In = it(oe),
          Bn = xn?.keyFor(`gear${Xn}`) || "";
        return (
          `<button type="button" data-gq="${Xn}" class="${Xn === ln ? "on" : ""}" ${In ? "" : "disabled"} aria-label="Bộ ${Xn + 1}${In ? "" : " (chưa thiết lập)"}">` +
          (G
            ? `<b>${Xn + 1}</b>Bộ ${Xn + 1}<kbd>${a(Bn) || "—"}</kbd>`
            : `${Xn + 1}`) +
          "</button>"
        );
      })
      .join("");
  }
  addEventListener(
    "keydown",
    (H) => {
      if (Sn && H.key === "Escape") {
        Un(false);
        return;
      }
      if (dt < 0 || Q.hidden || B !== "swap") return;
      H.preventDefault();
      H.stopPropagation();
      let G = keys?.(),
        rt = dt;
      if (G) {
        if (H.key === "Escape") dt = -1;
        else if (H.key === "Backspace" || H.key === "Delete")
          (G.bind(`gear${rt}`, ""),
            toast(`Bộ ${rt + 1}: đã bỏ phím`),
            (dt = -1));
        else {
          let pt = Ed(H);
          if (!pt) return;
          let mt = G.actionAt(pt);
          dt = -1;
          if (mt && mt.id !== `gear${rt}`) {
            U = {
              set: rt,
              key: pt,
              label: mt.label,
            };
          } else {
            G.bind(`gear${rt}`, pt);
            toast(`Bộ ${rt + 1}: phím ${pt}`);
          }
        }
        et = "";
        ci();
        ee = "";
        kn();
      }
    },
    true,
  );
  let Zn = new Map(),
    On = 0,
    attackRecovery = new AttackRecovery(),
    autoCombatController = new AutoCombatController(),
    bt = null,
    Lt = t2(),
    sn = null,
    An = -1,
    ce = null,
    le = (H) => `jx2.addon.${H || ""}`;
  function St(H, G) {
    let { hpOn, hp: hp, mpOn, mp: mp, ...qt } = G.hunt || {},
      Dt =
        G.rec ||
        (hpOn !== void 0
          ? {
              hpOn,
              hp: hp,
              mpOn,
              mp: mp,
            }
          : {}),
      Zt = {
        ...H,
        ...G,
        autoSaved: {
          ...(G.autoSaved || {}),
        },
        quotas: {
          ...(G.quotas || {}),
        },
        safety: {
          ...H.safety,
          ...G.safety,
        },
        hunt: {
          ...H.hunt,
          ...qt,
          ...nx(qt),
        },
        events: {
          ...H.events,
          ...G.events,
        },
        rec: {
          ...H.rec,
          ...Dt,
        },
        buff: {
          ...H.buff,
          ...G.buff,
        },
      },
      ln = wa(Zt.events);
    if (ln) {
      Zt.autoSaved[ln] ||= {
        ...Zt.events,
      };
    }
    Zt.events = sc(Zt.events, ln);
    if (G.events?.sumonLimit !== void 0 && !G.quotas?.sumon) {
      Zt.quotas.sumon = {
        limit: Qh(G.events.sumonLimit) || 10,
        unlimited: !Qh(G.events.sumonLimit),
      };
    }
    return Zt;
  }
  function gt() {
    let H = getState(),
      G = H?.player?.name || "";
    if (G !== bt) {
      bt = G;
      Lt = t2();
      Zn.clear();
      On = 0;
      ce = null;
      let mt = H?.player?.addon?.prefs || null,
        Ht = false;
      if (!mt)
        try {
          mt = JSON.parse(localStorage.getItem(le(G)) || "null");
          Ht = !!mt;
        } catch {}
      if (mt) {
        Lt = St(Lt, mt);
      }
      try {
        let qt = JSON.parse(localStorage.getItem(le(G)) || "null")?.quotaRun;
        if (
          qt &&
          qt.startedAt === Lt.quotaRun?.startedAt &&
          qt.completed >= Lt.quotaRun.completed
        ) {
          Lt.quotaRun = qt;
        }
      } catch {}
      if (Ht) {
        Ut();
      }
    }
    let rt = seedNmk(Lt, H),
      pt = normalizeNmkBuff(Lt, H);
    if (rt || pt) {
      Ut();
    }
    return Lt;
  }
  let It = 0;
  function Ut() {
    clearTimeout(It);
    let H = bt;
    It = setTimeout(() => {
      if (H && getState()?.player?.name === H) {
        quiet("addon", {
          key: "prefs",
          value: {
            ...Lt,
            quotaRun: Lt.quotaRun
              ? {
                  ...Lt.quotaRun,
                  cursor: void 0,
                }
              : null,
          },
        });
      }
    }, 800);
  }
  let Xt = () => {
      if (!ri(getState())) {
        Lt.hunt.hitPlayers = false;
      }
      try {
        localStorage.setItem(le(bt), JSON.stringify(Lt));
      } catch {}
      Ut();
      et = "";
      rs = "";
    },
    un = () => {
      so.tick(getState(), {
        on: false,
      });
      pr = null;
    },
    hn = null;
  fetch(
    globalThis.__JX2_DIST?.journal || "/client/generated/quest-journal.json",
  )
    .then((H) => (H.ok ? H.json() : null))
    .then((H) => {
      hn = H;
    })
    .catch(() => {});
  let lowHealthRetreat = new LowHealthRetreat({
      stop: () => {
        onActivityStart("safety");
        Se();
        if (getState()?.player?.sit) {
          quiet("sit", {
            enabled: false,
          });
        }
      },
      go: (H) => goTo?.(H) ?? false,
      cancel: () => {
        cancelPath();
        quiet("stop", {});
      },
      notify: (H) => {
        toast(H);
        et = "";
      },
    }),
    En = false,
    te = "",
    Kn = null,
    Qn = "";
  function Ke() {
    auto9yinSequence.observe(getState());
    if (En || !getState()?.player) return lowHealthRetreat.active || !!Qn;
    En = true;
    try {
      gt();
      let H = wa(Lt.events);
      if (D(H) && !ri(getState())) {
        Se();
        toast("Auto đã dừng: gói Add-on trả phí đã hết hạn");
      }
      if (Ge && Lt.hunt.hitPlayers && !ri(getState())) {
        Ln("Auto đánh người đã dừng: gói trả phí đã hết hạn");
        Lt.hunt.hitPlayers = false;
        Xt();
      }
      let quotaRun = Lt.quotaRun,
        rt = yi();
      if (quotaRun && quotaRun.kind === rt) {
        if (observeQuota(quotaRun, getState(), hn)) {
          Xt();
        }
        if (!quotaRun.unlimited && quotaRun.completed >= quotaRun.limit) {
          onActivityStart("quota");
          Se();
          toast(
            `Đã hoàn thành ${quotaRun.completed}/${quotaRun.limit} nhiệm vụ · Auto đã tắt`,
          );
        }
      }
      let pt = JSON.stringify(Lt.quotaRun);
      if (pt !== te) {
        te = pt;
        try {
          localStorage.setItem(le(bt), JSON.stringify(Lt));
        } catch {}
      }
      let mt = lowHealthRetreat.tick(getState(), Lt.safety, pathBusy()),
        Ht = X.querySelector("[data-safety-status]");
      if (Ht) {
        Ht.textContent = lowHealthRetreat.status;
      }
      Qn = mt ? "" : cr(getState(), yi());
      return mt || !!Qn;
    } finally {
      En = false;
    }
  }
  function Te(H) {
    Lt.quotaRun = startQuota(H, getState(), Lt.quotas[H]);
    Xt();
  }
  function ii(H) {
    gt();
    let G = getState()?.player;
    return !G ||
      H.map !== G.map ||
      !Number.isFinite(H.x) ||
      !Number.isFinite(H.y)
      ? (toast("Chọn một điểm trên bản đồ hiện tại"), false)
      : ((Lt.safety.point = {
          map: G.map,
          x: Math.round(H.x),
          y: Math.round(H.y),
        }),
        Xt(),
        (B = "rec"),
        (Q.hidden = false),
        ci(),
        toast("Đã lưu điểm rút lui"),
        true);
  }
  function yi() {
    return questRunning() ? "quest" : wa(Lt.events) || (Ge ? "hunt" : "");
  }
  function wo() {
    Lt.autoSaved ||= {};
    let H = wa(Lt.events);
    if (H) {
      Lt.autoSaved[H] = {
        ...Lt.events,
      };
    }
  }
  function Se(H = true) {
    gt();
    wo();
    auto9yinSequence.reset();
    let G = Ge;
    Ln();
    Lt.events = sc(Lt.events, "");
    ke = {
      want: "",
    };
    ce = null;
    Ce = {
      want: "",
    };
    ai = {
      map: 0,
    };
    Bo = 0;
    Ei = "";
    Ci = 0;
    hl = 0;
    as = 0;
    un();
    Hi = null;
    ta = null;
    Kn = null;
    Qn = "";
    lo = false;
    if (!G) {
      quiet("autoMode", {
        kind: "",
      });
      quiet("stop", {});
    }
    if (H) {
      Xt();
    }
    et = "";
    rs = "";
    P0();
  }
  function vi(H) {
    onActivityStart("stop");
    Se();
    notifyStopped(H);
  }
  function go(H, G = null) {
    if (!V(H)) return false;
    gt();
    let rt = yi() === H,
      pt = {
        ...(G || Lt.autoSaved?.[H] || Lt.events),
      };
    lowHealthRetreat.interrupt("Đã chuyển chức năng Auto");
    if (!rt && ["sumon", "thuong", "quest"].includes(H)) {
      Te(H);
    }
    onActivityStart(H);
    Se(false);
    Lt.events = sc(
      {
        ...Lt.events,
        ...pt,
      },
      H,
      pt,
    );
    if (H === "sumon") {
      ce = getState()?.player?.sumonCompleted ?? 0;
    }
    Lt.autoKind = H;
    Lt.autoSaved[H] = {
      ...Lt.events,
    };
    Xt();
    P0();
    return true;
  }
  function _i(H, G) {
    if (!V(H)) return false;
    if (H === "hunt") {
      xe();
      return;
    }
    if (H === "quest") {
      editQuest();
      return;
    }
    if (H === "plant" && !l0.some((rt) => G[rt])) {
      toast("Chọn loại cây hoặc pháo muốn dùng");
      return;
    }
    if (H === "dungeon" && !G.tk && !G.th) {
      toast("Chọn Tàng Kiếm hoặc Thái Hư");
      return;
    }
    if (go(H, G)) {
      toast(`Đã bật Auto ${za[H]}`);
    }
  }
  function ge(H) {
    if (!(!AUTO_ACTIONS.some(([G]) => G === H) || !getState()?.player)) {
      gt();
      if (H === "autoBuff")
        ((Lt.buff.on = !Lt.buff.on),
          (Lt.buff.userSet = true),
          (Lt.nmkCustom = true),
          Xt(),
          toast(`Auto buff: ${Lt.buff.on ? "Bật" : "Tắt"}`));
      else {
        let G = {
          autoCombat: "hunt",
          autoDungeon: "dungeon",
          autoSumon: "sumon",
        }[H];
        if (yi() === G)
          (lowHealthRetreat.interrupt(),
            onActivityStart("stop"),
            Se(),
            toast(`Đã tắt Auto ${za[G]}`));
        else {
          if (getState().player.dead) {
            toast("Cần hồi sinh trước khi bật Auto");
            return;
          }
          let rt = {
            ...Lt.events,
            ...(Lt.autoSaved?.[G] || {}),
          };
          if (G === "dungeon" && !rt.tk && !rt.th) {
            if (V(G)) {
              ro(G);
              toast(
                "Chọn và bắt đầu vượt ải lần đầu; phím tắt sẽ dùng lựa chọn đã lưu",
              );
            }
            return;
          }
          _i(G, rt);
        }
      }
      et = "";
      if (!Q.hidden) {
        ci();
      }
      P0();
    }
  }
  let fn = document.createElement("section");
  fn.id = "auto-modal";
  fn.className = "auto-embedded";
  fn.hidden = true;
  fn.setAttribute("role", "region");
  fn.setAttribute("aria-label", "Thiết lập Auto");
  for (let H of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "touchend",
    "wheel",
  ])
    fn.addEventListener(H, (G) => G.stopPropagation());
  let Dn = "",
    me = {},
    ko = Object.fromEntries(
      Object.keys(za).map((H) => [
        H,
        `/assets/ui/addon-auto-v5-20261119/${H}.webp`,
      ]),
    ),
    Ji = {
      keys: "keys",
      combo: "combo",
      swap: "swap",
      rec: "rec",
      skillset: "skills-hud",
      show: "show",
    },
    Uo = (H) => {
      let G = addonEntitlement(H),
        rt = {
          loading: "Đang tải quyền Add-on…",
          unknown: "Chưa xác định quyền Add-on",
          free: "Cơ bản · Miễn phí",
          paid: "Trả phí · Còn hạn",
          expired: "Gói trả phí đã hết hạn",
        },
        pt = G.until
          ? new Date(G.until).toLocaleString("vi-VN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            })
          : "",
        mt =
          G.kind === "paid"
            ? `Hết hạn: ${pt} · Còn ${G.days} ngày`
            : G.kind === "expired"
              ? `Đã hết hạn: ${pt}`
              : G.kind === "free"
                ? "Chưa kích hoạt gói trả phí · Auto cơ bản vẫn dùng được."
                : "Đang chờ dữ liệu từ server.";
      return `<small class="av5-license" data-license="${G.kind}" data-license-key="${G.kind}:${G.until}:${G.days}" title="Ngày giờ theo thiết bị">${G.kind === "free" ? "Cơ bản · Miễn phí" : G.kind === "paid" ? `Trả phí · ${a(mt)}` : G.kind === "expired" ? a(mt) : rt[G.kind]}</small>`;
    },
    Rn = () => {
      let H = fn.querySelector(".av5-license");
      if (!H) return;
      let G = addonEntitlement(getState()),
        rt = `${G.kind}:${G.until}:${G.days}`;
      if (H.dataset.licenseKey !== rt) {
        H.outerHTML = Uo(getState());
      }
    },
    li = {
      hunt: "Tự động đánh quái hoặc đánh người.",
      sumon: "Tự động làm nhiệm vụ Sư môn.",
      thuong: "Tự động làm nhiệm vụ Thương hội.",
      plant: "Tự động trồng, chăm sóc và thu hoạch cây.",
      dungeon: "Tự động tham gia và vượt ải.",
      battle: "Tự động báo danh vào chiến trường.",
      quest: "Tự động làm các nhiệm vụ thường.",
    },
    Bi = () =>
      `<div class="am-menu">${Object.entries(za)
        .map(
          ([H, G]) =>
            `<button type="button" class="ac-btn ${yi() === H ? "pri" : ""}" data-x="automodal:${H}"><img class="av5-auto-art" src="${ko[H]}" alt="" width="52" height="52" decoding="async"><span class="am-card-copy"><b>${G}</b><small>${D(H) && !ri(getState()) ? "🔒 Add-on trả phí" : H === "quest" ? "Tân thủ / Nhập môn miễn phí · Nhiệm vụ khác trả phí" : yi() === H ? "Đang chạy · Mở thiết lập" : li[H]}</small></span><span class="am-chevron" aria-hidden="true">›</span></button>`,
        )
        .join("")}</div>`;
  function ro(H = "") {
    gt();
    Dn = za[H] ? H : "";
    me = {
      ...Lt.events,
      ...(Lt.autoSaved?.[Dn] || {}),
    };
    if (Dn === "plant" && !l0.some((G) => me[G])) {
      me.small = true;
    }
    if (Dn === "dungeon" && !me.tk && !me.th) {
      me.tk = true;
    }
    B = "events";
    Q.hidden = false;
    et = "";
    st(false);
    ci();
    Ie();
    fn.querySelector("button")?.focus();
  }
  function Ie() {
    let H =
      (fn.dataset.kind === Dn && fn.querySelector(".am-body")?.scrollTop) || 0;
    fn.dataset.kind = Dn;
    let G = !!(Dn && yi() === Dn),
      rt = getState(),
      hunt = Lt.hunt;
    fn.dataset.running = String(G);
    let mt = (xn, pn, on = "") =>
        `<label class="ax-ck av5-option"><input type="checkbox" data-am-field="${xn}" ${me[xn] ? "checked" : ""}><span>${pn}${on ? `<small>${on}</small>` : ""}</span></label>`,
      Ht = (xn, pn) =>
        `<div class="av5-segments">${pn.map(([on, qn]) => `<label class="${String(me[xn]) === on ? "on" : ""}"><input type="radio" name="am-${xn}" data-am-field="${xn}" value="${on}" ${String(me[xn]) === on ? "checked" : ""}><span>${qn}</span></label>`).join("")}</div>`,
      qt = (xn, pn, on = "") =>
        `<section class="av5-section ${on}">${xn ? `<h4>${xn}</h4>` : ""}${pn}</section>`,
      Dt = "";
    if (!Dn) Dt = Bi().replaceAll('data-x="automodal:', 'data-am-kind="');
    else if (Dn === "hunt") {
      let xn = (on, qn) =>
          `<label class="ax-ck"><input type="checkbox" data-am-hunt="${on}" ${hunt[on] ? "checked" : ""} ${on === "hitPlayers" && !ri(rt) ? "disabled" : ""}>${qn}</label>`,
        pn = hunt.atk.filter((on) => on && Li(on)).slice(0, 4);
      Dt = qt(
        "",
        `<div class="av5-setting-row"><b>Mục tiêu</b><div class="av5-targets">${xn("hitMonsters", "Đánh quái")}${xn("hitPlayers", "Đánh người · Trả phí")}</div></div><div class="av5-setting-row"><b>Thứ tự tấn công hiện tại</b><div class="av5-order-preview">${pn.map((on, qn) => `${qn ? "<i>›</i>" : ""}<img src="${to(Li(on))}" alt="${a(text(Li(on)?.s?.name || ""))}">`).join("") || "<span>Chưa chọn kỹ năng</span>"}</div><button class="av5-link" data-am="skills">Cài đặt kỹ năng →</button></div><div class="av5-setting-row"><b>Di chuyển</b><div class="av5-move">${[
          ["chase", "Bám tiếp cận"],
          ["range", "Quanh phạm vi"],
          ["all", "Toàn bản đồ"],
        ]
          .map(
            ([on, qn]) =>
              `<label class="ax-ck"><input type="radio" name="am-move" data-am-hunt="move" value="${on}" ${hunt.move === on ? "checked" : ""}>${qn}</label>`,
          )
          .join(
            "",
          )}</div></div><div class="av5-setting-row"><b>Phạm vi (bán kính)</b><input type="number" min="100" max="9999" step="100" value="${hunt.range}" data-am-hunt="range"><small>Đơn vị: bước</small></div><div class="av5-setting-row"><b>Nhặt vật phẩm</b><div class="av5-pick-flags">${xn("gear", "Trang bị xanh")}${xn("gearAll", "Trang bị trắng")}${xn("item", "Thuốc & vật phẩm nhiệm vụ")}${xn("itemAll", "Mọi vật phẩm")}${xn("near", "Nhặt gần")}${xn("far", "Nhặt xa")}</div></div><div class="av5-setting-row"><b>Nhặt theo tên</b><input type="text" maxlength="64" data-am-hunt="pickList" value="${a(hunt.pickList || "")}" placeholder="Tên, cách nhau dấu phẩy"></div>`,
      );
    } else
      Dn === "sumon"
        ? (Dt = qt(
            "Loại nhiệm vụ",
            Ht("sumonTier", Object.entries(d0)) +
              mt(
                "sumonCancel",
                "Hủy nhiệm vụ không phải đánh quái",
                "Tốn 5 cống hiến.",
              ) +
              '<p class="v5-note">ⓘ Hoàn thành nhiệm vụ đang nhận trước khi đổi loại.</p>',
          ))
        : Dn === "thuong"
          ? (Dt = qt(
              "Nhiệm vụ hiện tại",
              '<p data-am-task>Chưa nhận nhiệm vụ Thương hội.</p><div class="av5-task-stages"><span>Nhận</span><i>→</i><span>Thực hiện</span><i>→</i><span>Trả</span></div>' +
                mt(
                  "thuongCancel",
                  "Hủy loại nhiệm vụ khác",
                  "Tốn 5 danh vọng.",
                ),
            ))
          : Dn === "plant"
            ? (Dt =
                `<div class="av5-plant-cards">${[
                  ["fire", "Pháo hoa", "battle"],
                  ["seed", "Hạt giống", "plant"],
                  ["small", "Bát Nhã nhỏ", "plant"],
                  ["big", "Bát Nhã lớn", "plant"],
                ]
                  .map(
                    ([xn, pn, on]) =>
                      `<label class="av5-choice ${me[xn] ? "on" : ""}">${v5Glyph(on)}<span><input type="checkbox" data-am-field="${xn}" ${me[xn] ? "checked" : ""}>${pn}</span></label>`,
                  )
                  .join("")}</div>` +
                qt(
                  "",
                  mt("buyWater", "Tự mua Lộ Thủy") +
                    mt("move", "Tự đến gần cây") +
                    mt("fruit", "Nhặt túi trái cây"),
                ) +
                `<p class="av5-stock">${v5Glyph("rec")} Lộ Thủy trong hành trang · ${(rt?.inventory || []).filter((xn) => /Lộ Thủy/i.test(text(xn.name || ""))).reduce((xn, pn) => xn + (pn.n || 1), 0)}</p>`)
            : Dn === "dungeon"
              ? (Dt =
                  `<div class="av5-dungeon-cards">${[
                    ["tk", "Tàng Kiếm"],
                    ["th", "Thái Hư"],
                  ]
                    .map(
                      ([xn, pn]) =>
                        `<label class="av5-choice ${me[xn] ? "on" : ""}"><input type="checkbox" data-am-field="${xn}" ${me[xn] ? "checked" : ""}><img class="av5-dungeon-art" src="${ko.dungeon}" alt=""><b>${pn}</b></label>`,
                    )
                    .join(
                      "",
                    )}</div><p class="v5-note">ⓘ Vào bản đồ ải trước khi bật Auto.</p>` +
                  qt("", "Một số cơ quan trong ải cần thao tác tay."))
              : Dn === "battle"
                ? (Dt =
                    qt("", mt("main", "Chiến trường chính · 19:30")) +
                    qt(
                      "Trận phụ",
                      Ht("sub", [
                        ["", "Không"],
                        ["village", "Nông Trang"],
                        ["resource", "Thảo Cốc"],
                        ["emplacement", "Pháo Đài"],
                      ]),
                    ) +
                    qt(
                      "Phe tham chiến",
                      Ht("side", [
                        ["song", "⚔ Tống"],
                        ["lieu", "Liêu"],
                      ]),
                    ) +
                    '<p class="v5-note">ⓘ Cần nhận quân hàm tuần này trước khi báo danh.</p>')
                : (Dt =
                    qt(
                      "Nhiệm vụ đã chọn",
                      "<p>Chọn nhiệm vụ trong Trang nhiệm vụ rồi bấm Tự động. Tiến độ dưới đây chỉ tính nhiệm vụ đã trả thành công.</p>",
                    ) +
                    '<button class="ac-btn pri av5-open-quests" data-am="quests">▤ Mở trang nhiệm vụ</button>');
    if (["sumon", "thuong", "quest"].includes(Dn)) {
      let xn = Lt.quotas[Dn] || {
        limit: 10,
        unlimited: false,
      };
      Dt += `<section class="av5-quota-card"><div class="av5-quota-controls"><b>Số nhiệm vụ</b><div class="av5-stepper"><button type="button" data-quota-step="-1" ${xn.unlimited ? "disabled" : ""} aria-label="Giảm số nhiệm vụ">−</button><input type="number" min="1" max="9999" value="${quotaLimit(xn.limit)}" data-quota="limit" ${xn.unlimited ? "disabled" : ""}><button type="button" data-quota-step="1" ${xn.unlimited ? "disabled" : ""} aria-label="Tăng số nhiệm vụ">+</button></div><label class="ax-ck"><input type="checkbox" data-quota="unlimited" ${xn.unlimited ? "checked" : ""}>Không giới hạn</label></div><div class="av5-quota-bottom"><div class="av5-meter"><i data-quota-fill></i></div><span class="v5-progress" data-quota-progress></span></div><p class="v5-note">ⓘ Chỉ tính nhiệm vụ đã trả thành công. Tự dừng khi đủ số lượng.</p></section>`;
    }
    if (["sumon", "thuong", "dungeon"].includes(Dn)) {
      Dt +=
        '<button class="av5-link av5-skills-link" data-am="skills">Cài đặt kỹ năng →</button>';
    }
    let Zt = Dn
      ? `<button class="ac-btn" data-am="menu">Quay lại</button>${Dn === "quest" ? '<button class="ac-btn" data-am="close">Đóng</button>' : `<button class="ac-btn pri" data-am="${G ? "stop" : "start"}">${G ? "■ Dừng Auto" : "▶ Bắt đầu Auto"}</button>`}`
      : `<div class="av5-subscription-info"><button class="av5-subscription" data-am="paid">◉ Auto người chơi · 1.000 Xu / tháng</button>${Uo(rt)}</div><button class="ac-btn" data-am="hotkeys">Gán phím Auto</button><button class="ac-btn" data-am="close">Đóng</button>`;
    if (D(Dn) && !ri(rt)) {
      Dt =
        '<div class="av5-paid-notice">🔒 Chức năng cần Add-on trả phí còn hạn. <button class="av5-link" data-am="paid">Kích hoạt gói</button></div>' +
        Dt;
    }
    fn.innerHTML = `<div class="jxp-head av5-content-heading"><button class="av5-back" data-am="menu" aria-label="Danh sách Auto">←</button><b>${Dn ? "Auto / " + za[Dn] : "Tự động hành động"}</b><p class="am-state" role="status"></p></div><div class="am-body">${Dt}</div><div class="am-foot">${Zt}</div>`;
    Qo();
    let ln = fn.querySelector(".am-body");
    if (ln) {
      ln.scrollTop = H;
    }
  }
  function Qo() {
    if (fn.hidden || Q.hidden || B !== "events") return;
    Rn();
    let H = yi(),
      G = fn.querySelector(".am-state");
    if (Dn && fn.dataset.running !== String(H === Dn)) {
      Ie();
      return;
    }
    let rt = (getState()?.chainTrack || []).find((xn) =>
        Dn === "thuong"
          ? xn.chain === 11
          : Dn === "sumon"
            ? xn.chain !== 11
            : false,
      ),
      pt = lowHealthRetreat.active
        ? lowHealthRetreat.status
        : Qn || (H ? `Đang chạy: Auto ${za[H]}` : "Auto đã tắt"),
      mt = fn.querySelector("[data-quota-progress]"),
      quotaRun = Lt.quotaRun;
    if (mt) {
      mt.textContent = `Đã hoàn thành: ${quotaRun?.kind === Dn ? quotaRun.completed : 0} / ${Lt.quotas[Dn]?.unlimited ? "∞" : quotaLimit(Lt.quotas[Dn]?.limit)}`;
    }
    if (G) {
      G.textContent = pt;
    }
    let qt = fn.querySelector('[data-am="start"]');
    if (qt) {
      qt.disabled = D(Dn) && !ri(getState());
    }
    if (qt) {
      qt.textContent = H === Dn ? "Lưu & chạy" : "▶ Bắt đầu Auto";
    }
    let Dt = fn.querySelector('[data-am="stop"]');
    if (Dt) {
      Dt.disabled = !H;
    }
    fn.classList.toggle("is-running", !!H);
    let Zt = fn.querySelector("[data-quota-fill]");
    if (Zt) {
      Zt.style.width = `${quotaRun?.kind === Dn && !quotaRun.unlimited ? Math.min(100, (quotaRun.completed / quotaRun.limit) * 100) : 0}%`;
    }
    let ln = fn.querySelector("[data-am-task]");
    if (ln) {
      ln.textContent = rt
        ? `${text(rt.npc || rt.itemName || "Nhiệm vụ Thương hội")}${rt.need ? ` · ${rt.have}/${rt.need}` : ""}`
        : "Chưa nhận nhiệm vụ Thương hội.";
    }
    fn.querySelectorAll(".av5-task-stages span").forEach((xn, pn) =>
      xn.classList.toggle("on", pn === (rt ? (rt.done ? 2 : 1) : 0)),
    );
  }
  fn.addEventListener("change", (H) => {
    let amHunt = H.target.dataset.amHunt;
    if (amHunt) {
      gt();
      if (amHunt === "hitPlayers" && H.target.checked && !ri(getState())) {
        H.target.checked = false;
        toast("Đánh người cần Add-on trả phí còn hạn");
        return;
      }
      Lt.hunt[amHunt] =
        H.target.type === "checkbox"
          ? H.target.checked
          : amHunt === "range"
            ? Math.max(100, Math.min(9999, Number(H.target.value) || 2e3))
            : H.target.value;
      Xt();
      return;
    }
    let quota = H.target.dataset.quota;
    if (quota) {
      gt();
      let mt = (Lt.quotas[Dn] ||= {
        limit: 10,
        unlimited: false,
      });
      mt[quota] =
        quota === "unlimited" ? H.target.checked : quotaLimit(H.target.value);
      if (Dn === "sumon") {
        Lt.events.sumonLimit = mt.unlimited ? 0 : mt.limit;
      }
      if (Lt.quotaRun?.kind === Dn) {
        Lt.quotaRun.limit = mt.limit;
        Lt.quotaRun.unlimited = mt.unlimited;
      }
      Xt();
      Ie();
      Ke();
      return;
    }
    let amField = H.target.dataset.amField;
    if (amField) {
      me[amField] =
        H.target.type === "checkbox" ? H.target.checked : H.target.value;
      Lt.autoSaved[Dn] = {
        ...me,
      };
      if (yi() === Dn) {
        Lt.events = sc(
          {
            ...Lt.events,
            ...me,
          },
          Dn,
          me,
        );
      }
      Xt();
      Ie();
    }
  });
  fn.addEventListener("keydown", (H) => {
    if (H.key === "Escape") {
      H.stopPropagation();
      Q.hidden = true;
      po.focus();
    }
  });
  fn.addEventListener("click", (H) => {
    H.stopPropagation();
    let G = H.target.closest("[data-quota-step]")?.dataset.quotaStep;
    if (G) {
      let mt = fn.querySelector('[data-quota="limit"]');
      mt.value = quotaLimit(Number(mt.value) + Number(G));
      mt.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
      return;
    }
    let rt = H.target.closest("[data-am-kind]")?.dataset.amKind;
    if (rt) {
      ro(rt);
      return;
    }
    let pt = H.target.closest("[data-am]")?.dataset.am;
    if (pt === "close") {
      Q.hidden = true;
    } else {
      if (pt === "menu") {
        ro();
      } else {
        if (pt === "stop") {
          lowHealthRetreat.interrupt();
          onActivityStart("stop");
          Se();
          Ie();
        } else {
          if (pt === "start") {
            _i(Dn, me);
            Ie();
          } else {
            if (pt === "addon") {
              fn.hidden = true;
              Q.hidden = false;
              et = "";
              ci();
            } else {
              if (pt === "paid") {
                P.open();
              } else {
                if (pt === "hotkeys") {
                  Q.hidden = true;
                  keys?.()?.open("auto");
                } else {
                  if (pt === "skills") {
                    B = "skillset";
                    fn.hidden = true;
                    Q.hidden = false;
                    et = "";
                    ci();
                  } else {
                    if (pt === "quests") {
                      Q.hidden = true;
                      editQuest();
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  });
  let Li = (H) => getState()?.skills?.find((G) => G.id === H),
    pa = (H, G) =>
      G &&
      (skillReady
        ? skillReady(G.id)
        : (G.cdAt || 0) <= H.time &&
          (G.readyAt || 0) <= H.time &&
          (!G.gasNeed || (H.player.gas || 0) >= G.gasNeed)),
    di = (H) => ({
      x: H.fx ?? H.x,
      y: H.fy ?? H.y,
    }),
    Ni = (H, G) => Math.hypot(G.x - (H.fx ?? H.x), G.y - (H.fy ?? H.y)),
    so = createTreeFarming({
      send: (H, G) => quiet(H, G),
      text,
      toast,
      onLimit: vi,
    }),
    Ge = false,
    be = null,
    mo = 0,
    Ba = 0,
    Nr = {
      hp: 0,
      mp: 0,
    },
    sr = new Map(),
    Zi = 0,
    is = new Map(),
    qo = new Map(),
    lr = 0;
  function os(H) {
    return H?.mounted
      ? (Date.now() - lr > 2e3 &&
          ((lr = Date.now()),
          quiet("mount", {
            enabled: false,
          })),
        false)
      : true;
  }
  let dr = null,
    ji = "",
    Ao = null,
    combatStepPlanner = new CombatStepPlanner(),
    z = null,
    wt = 0,
    ut = 0,
    Rt = 0,
    tn = null,
    an = 0,
    Tn = [],
    gn = new Map();
  function Pn() {
    wt++;
    autoCombatController.reset();
    combatStepPlanner.reset();
    auto9yinSequence.reset();
    attackRecovery.reset();
    qo.clear();
    Zn.clear();
    sr.clear();
    On = 0;
    ut = 0;
    Tn.length = 0;
    Rt = 0;
    tn = null;
    an = 0;
    gn.clear();
  }
  function Ln(H) {
    Pn();
    dr = null;
    Ao = null;
    ji = "";
    if (Ge) {
      Ge = false;
      mo = 0;
      rs = "";
      et = "";
      quiet("autoMode", {
        kind: "",
      });
      quiet("stop", {});
      if (H) {
        toast(H);
      }
    }
  }
  function xe() {
    let H = getState();
    if (!(!H?.player || H.player.dead)) {
      gt();
      Lt.huntSet = true;
      Xt();
      if (H.player.fight !== void 0 && !Number(H.player.fight)) {
        toast("Đang ở khu vực an toàn: ra bãi quái rồi bật Auto");
        et = "";
        ci();
        return;
      }
      go("hunt");
      Ge = true;
      be = {
        map: H.player.map,
        ...di(H.player),
      };
      mo = 0;
      toast("Bắt đầu đánh quái");
      quiet("autoMode", {
        kind: Lt.hunt.hitPlayers && ri(H) ? "pk" : "hunt",
      });
    }
  }
  function Hn(H, G, rt, pt = "") {
    if (
      (G === "hp" ? H.player.medicineHpUntil : H.player.medicineMpUntil) >
      H.time
    )
      return;
    let Ht = Date.now();
    if (Ht - Nr[G] < 3e3) return;
    let qt = Cp(H.player),
      [Dt, Zt, ln] = String(rt || "")
        .split(",")
        .map(Number),
      [xn, pn, on] = pt.split(",").map(Number),
      qn = G === "hp" && xn === 1 && pn === 0 ? on : 0,
      oe =
        Dt === 1 && Zt === 0 && ln
          ? [ln]
          : [
              ...(qt ? (G === "hp" ? G0 : Tp) : []),
              ...(G === "hp" ? xs : K0),
            ].filter((Xn) => Xn !== qn);
    if (qn && !oe.includes(qn)) {
      oe.push(qn);
    }
    for (let Xn of oe) {
      if (qt ? $p.has(Xn) : kp.has(Xn)) continue;
      let In = (H.inventory || []).find(
        (pe) =>
          !pe.slot &&
          pe.g === 1 &&
          pe.d === 0 &&
          pe.p === Xn &&
          (pe.n ?? 1) > 0 &&
          !(pe.expire > 0 && pe.expire * 1e3 <= H.time),
      );
      if (!In) continue;
      let Bn = H.itemCd?.[`1,0,${Xn}`];
      if (Bn && Bn[0] > H.time) {
        if (qn && Xn !== qn) return;
        continue;
      }
      Nr[G] = Ht;
      quiet("item", {
        item: In.idx,
      });
      return true;
    }
    Yn[G] = Ht;
  }
  let Yn = {
    hp: 0,
    mp: 0,
  };
  function Ae(H) {
    let G = gt().rec,
      player = H.player,
      pt = H.stats || {};
    return G.hpOn &&
      pt.maxLife &&
      (player.life / pt.maxLife) * 100 < G.hp &&
      Hn(H, "hp", G.hpItem, G.hpBackup)
      ? true
      : G.mpOn &&
          pt.maxMana &&
          (player.mana / pt.maxMana) * 100 < G.mp &&
          Hn(H, "mp", G.mpItem);
  }
  let ue = (H) =>
      text(H || "")
        .normalize("NFC")
        .trim()
        .toLowerCase(),
    Wn = (H) =>
      (getState()?.chainTrack || []).some(
        (G) =>
          (G.kind === 1 || G.kind === 4) &&
          !G.done &&
          ue(G.itemName || G.npc) === ue(H.name),
      ),
    we = (H) => {
      let G = String(Lt.hunt.pickList || "")
        .split(/[,;\n]/)
        .map(ue)
        .filter(Boolean);
      return G.length > 0 && G.some((rt) => ue(H.name).includes(rt));
    };
  function Nn() {
    if (Ke() || questRunning() || !Ge) return;
    let H = getState(),
      G = H?.player,
      hunt = gt().hunt;
    if (!G || !pl(H) || G.dead) return;
    if (hunt.hitPlayers && !hunt.hitMonsters && !dr && !ri(H)) {
      vi("Auto PK cần gói trả phí còn hạn.");
      return;
    }
    if (G.map !== be.map) {
      Ln("Đổi bản đồ, đã dừng đánh quái");
      return;
    }
    if (H.dialog || paused() || so.busy()) return;
    let pt = Date.now(),
      mt = !!dr,
      Ht = Ee(H, pt);
    if (!Ht.length && (lo || pathBusy() || !auto9yinSequence.ready(H))) return;
    if (!Ht.length && (hunt.near || hunt.far)) {
      let Xn = (Bn) =>
          Bn.cash ||
          (Bn.g === 0
            ? hunt.gearAll || (hunt.gear && (Bn.q > 0 || Bn.d === 107))
            : hunt.itemAll || (hunt.item && (Bn.g === 1 || Wn(Bn))) || we(Bn)),
        In = (H.ground || [])
          .filter((Bn) => Xn(Bn) && !(is.get(Bn.id) > Date.now()))
          .map((Bn) => [Bn, Ni(G, Bn)])
          .filter(([, Bn]) => Bn <= (hunt.far ? Qk : 4))
          .sort((Bn, pe) => Bn[1] - pe[1]);
      if (In[0]) {
        let [Bn, pe] = In[0];
        if (pe <= 4) {
          is.set(Bn.id, Date.now() + 8e3);
          quiet("pickup", {
            item: Bn.id,
          });
          return;
        }
        if (!G.moving && pt - Zi > 1200) {
          Zi = pt;
          let wi = () => is.set(Bn.id, Date.now() + 8e3);
          Promise.resolve(
            quiet("travel", {
              x: Math.round(Bn.x),
              y: Math.round(Bn.y),
            }),
          ).then((pi) => {
            if (!pi) {
              wi();
            }
          }, wi);
        }
        return;
      }
    }
    let qt = di(G),
      Dt = (Xn) =>
        !(qo.get(Xn.idx) > pt) &&
        (hunt.move !== "range" ||
          Math.hypot(Xn.x - be.x, Xn.y - be.y) <= hunt.range / 32),
      Zt = ri(H),
      ln = Fa(H.npcs, qt, 999).filter(
        (Xn) =>
          n8(hunt, Xn.kind, Zt, mt) &&
          (mt
            ? dr(text(Xn.n.name || ""), Xn.x, Xn.y) && !(qo.get(Xn.idx) > pt)
            : Dt(Xn)),
      ),
      xn = ln.filter((Xn) => Xn.kind === "player"),
      pn = Ht.length ? Ht : xn.length ? xn : ln,
      on = pn.find((Xn) => Xn.idx === mo),
      qn = mt && !Ht.length,
      oe =
        on && (qn || pt < attackRecovery.waitUntil || on.d <= pn[0].d + 2)
          ? on
          : pn[0];
    if (!oe) {
      mo = 0;
      let Xn = hunt.move === "range" || mt;
      if (
        (mt
          ? Ao || (ji === "ai" && qo.size)
          : hunt.hitMonsters !== false || (Zt && hunt.hitPlayers)) &&
        qe(
          G,
          Xn && !Ao ? be : qt,
          Ao ? 24 : Xn ? hunt.range / 32 : 28,
          pt,
          Ao?.where?.spots,
        )
      )
        return;
      if (!G.moving) {
        ki(H, hunt, pt);
      }
      return;
    }
    mo = oe.idx;
    if (oi(H, hunt, oe, Ht, pt) === "stuck") {
      mo = 0;
    }
  }
  function fe(H, G) {
    Tn.push(H);
    if (Tn.length > 8) {
      Tn.shift();
    }
    Zi = G;
    quiet("travel", {
      x: H[0],
      y: H[1],
    });
  }
  function qe(H, G, rt, pt, mt = []) {
    if (H.moving || H.blocked || pt - Zi < 1500) return false;
    let Ht = di(H),
      qt = getStage()?.grid,
      Dt = mt.length ? ut % mt.length : 0;
    for (let ln = 0; ln < mt.length; ln++) {
      let xn = mt[(Dt + ln) % mt.length];
      if (!(
        !Array.isArray(xn) ||
        xn.length !== 2 ||
        !xn.every(Number.isFinite) ||
        Math.hypot(xn[0] - Ht.x, xn[1] - Ht.y) < 4 ||
        Tn.some(([pn, on]) => Math.hypot(pn - xn[0], on - xn[1]) < 4)
      ))
        return ((ut += ln + 1), fe(xn.map(Math.round), pt), true);
    }
    let Zt = _u(qt, Ht, G, rt, ut++, Tn);
    if (Zt) {
      fe(Zt, pt);
    } else {
      Zi = pt;
      Tn.shift();
    }
    return !!Zt;
  }
  function Ee(H, G) {
    if (z !== H.player.map) {
      z = H.player.map;
      Pn();
    }
    let rt = e8(H, (pt) => !(qo.get(pt) > G));
    if (Rt && !rt.some((pt) => pt.idx === Rt)) {
      Rt = 0;
    }
    return rt;
  }
  function ze(H, G, rt) {
    if (H.player.fight === 0) return false;
    let pt = Ee(H, rt),
      mt =
        pt[0] ||
        (G && Fa([G], di(H.player), 1 / 0).find((qt) => qt.kind === "monster"));
    if (!mt) return false;
    if (qo.get(mt.idx) > rt) return "stuck";
    if (H.dialog || paused()) return true;
    let Ht = oi(H, gt().hunt, mt, pt, rt);
    return Ht === "stuck" && !pt.length ? "stuck" : Ht !== false;
  }
  function ki(H, G, rt) {
    for (let pt = 0; pt < G.aid.length; pt++) {
      let mt = G.aid[pt],
        Ht = mt && Li(mt);
      if (
        G.aidOn[pt] &&
        Ht &&
        !Ht.attack &&
        mt !== 34 &&
        nmkBuffAllowed(Lt, H, mt) &&
        auto9yinCondition(mt, H) &&
        pa(H, Ht) &&
        (!sr.has(mt) || rt - sr.get(mt) >= G.aidGap[pt] * 1e3)
      )
        return (
          N(
            mt,
            () => cast?.(mt),
            (qt) => sr.set(mt, qt),
          ),
          true
        );
    }
    return false;
  }
  function oi(H, G, rt, pt, mt) {
    let player = H.player,
      qt = rt.kind === "player",
      Dt = pt.some((Cn) => Cn.idx === rt.idx),
      Zt = Dt && Rt !== rt.idx;
    if (Dt && pathBusy()) {
      cancelPath();
    }
    if (Dt && player.sit) {
      if (mt - Jo >= 500) {
        Jo = mt;
        quiet("sit", {
          enabled: false,
        });
      }
      return;
    }
    if (
      (!auto9yinSequence.ready(H) && !(Zt && !casting(H) && !player.channel)) ||
      (Zt &&
        ((Rt = rt.idx),
        combatStepPlanner.reset(),
        (tn = null),
        (an = 0),
        auto9yinSequence.pending &&
          auto9yinSequence.refused(auto9yinSequence.pending.id)),
      !Dt && ki(H, G, mt))
    )
      return;
    let ln = (Cn = 6e4) => {
        qo.set(rt.idx, mt + Cn);
        autoCombatController.reset();
        attackRecovery.reset();
        tn = null;
        an = 0;
        return "stuck";
      },
      xn = () => {
        if (tn?.idx !== rt.idx) {
          tn = {
            idx: rt.idx,
            at: mt,
          };
        }
        return !player.moving && mt - tn.at >= 6500;
      },
      pn = G.atk.filter((Cn, je) => G.atkOn[je] && Li(Cn)?.attack);
    if (G.basicOn && Li(G.baseSkill)?.attack) {
      pn.push(G.baseSkill);
    }
    if (!pn.length && !G.basicOn) return ln(15e3);
    let on = pn.length > 0,
      qn = getStage()?.grid,
      oe = (Cn) => Cn && !(gn.get(Cn.id) > mt) && pa(H, Cn),
      Xn = (Cn) => {
        let je = resolveAuto9yinSkill(Cn, H, auto9yinSequence.completed);
        return Zt && G.basicOn && je === 34 && Cn !== je ? 0 : je;
      },
      In = on
        ? i8(G, {
            skills: H.skills || [],
            ready: oe,
            reach,
            distance: rt.d,
            now: mt,
            lastUsed: Zn,
            cursor: On,
            resolve: Xn,
          })
        : null,
      Bn = !on && Li(H.mouseSkills?.right),
      pe = Bn?.attack ? Bn.id : 0,
      wi = Math.max(2, reach(H.basicSkill)),
      pi = !!(pe && oe(Bn)),
      Ki = pe && reach(pe) > wi && (!Zt || pi) ? pe : 0,
      Gn = In?.id || (pi ? pe : 0),
      Jt = on ? attackRecovery : autoCombatController.recovery,
      wn = Math.max(G.basicOn ? wi : 2, ...pn.map(reach), Ki ? reach(Ki) : 0),
      _n = rt.d <= wn && (!Ki || pi);
    if (on) {
      _n = In?.id ? mt - Ba > 700 : !!(In && rt.d <= wi && mt - Ba > 1500);
    }
    let zn = mountActionForRoute(player, H.equipment);
    if (zn) {
      if (mt - lr > 2e3) {
        lr = mt;
        quiet(...zn);
      }
      attackRecovery.reset();
      return;
    }
    let Vn = Dt ? pt : [...pt, rt].sort((Cn, je) => Cn.d - je.d),
      re =
        !Zt &&
        !Jt.obstructed &&
        combatStepPlanner.step(H, rt, Vn, {
          now: mt,
          grid: qn,
          range: wn,
          canAttack: _n,
          skill: Gn,
        });
    if (re?.point) {
      autoCombatController.moved();
      Zi = mt;
      quiet("travel", {
        x: re.point[0],
        y: re.point[1],
      });
      return;
    }
    if (re?.wait) return;
    let Ne = () => {
        let Cn = wt;
        Promise.resolve(
          attack?.(rt.idx, {
            player: qt,
          }),
        ).then(
          () => {
            if (
              rt.d <= wi &&
              Cn === wt &&
              getState()?.player?.map === player.map
            ) {
              combatStepPlanner.attacked(player.map, rt.idx);
            }
          },
          (je) => {
            if (Cn !== wt || getState()?.player?.map !== player.map) return;
            let ho = String(je?.message || je || "");
            if (Ge && /SAFE_ZONE|an toàn/i.test(ho)) {
              Ln("Khu vực an toàn, không thể đánh quái");
            } else {
              if (ho === "INVALID_TARGET") {
                qo.set(rt.idx, Date.now() + 15e3);
              }
            }
          },
        );
      },
      Me = (Cn) => {
        if (player.blocked) return;
        let je = wt;
        Zi = mt;
        Promise.resolve(
          quiet("travel", Cn, {
            raw: true,
          }),
        ).catch((ho) => {
          if (!(
            ho?.message !== "NO_PATH" ||
            je !== wt ||
            getState()?.player?.map !== player.map
          )) {
            qo.set(rt.idx, Date.now() + 12e3);
          }
        });
      },
      Mi = (Cn) => {
        let je = wt;
        return castOn?.(Cn, rt.idx, {
          player: qt,
          onRefusal: (ho) => {
            let hr = /vật cản chặn/i.test(ho?.message || "");
            if (je === wt && getState()?.player?.map === player.map) {
              auto9yinSequence.refused(Cn);
              if (hr) {
                Jt.noteObstruction(player.map, rt.idx, Cn);
              } else {
                gn.set(Cn, Date.now() + 2500);
              }
            }
            return hr;
          },
        });
      };
    if (!on) {
      let Cn = autoCombatController.step(H, rt.n, {
        now: mt,
        grid: qn,
        range: wn,
        basicRange: wi,
        rightSkill: pi ? pe : 0,
        rangedSkill: Ki,
        ready: pi,
        allowPlayer: qt,
      });
      if (!Cn && !player.blocked && Ki && !pi && rt.d > wi && xn())
        return ln(12e3);
      if (Cn) {
        tn = null;
      }
      if (Cn?.stuck) return ln();
      if (Cn?.type === "attack") {
        Ne();
      } else {
        if (Cn?.type === "cast" && castOn) {
          N(
            Cn.payload.skill,
            () => Mi(Cn.payload.skill),
            () => combatStepPlanner.attacked(player.map, rt.idx),
          );
        } else {
          if (Cn?.type === "travel") {
            Me(Cn.payload);
          } else {
            if (Cn?.type) {
              quiet(Cn.type, Cn.payload);
            }
          }
        }
      }
      return;
    }
    let Ui = Dt || wn < 6,
      Ve = Ui ? Yb : wi,
      $i = G.basicOn && Ui ? Yb : wn;
    if (!In?.id && rt.d > $i) {
      attackRecovery.reset();
      if (
        !player.blocked &&
        (!player.moving || (Dt && an !== rt.idx)) &&
        mt - Zi > (Dt ? 550 : 1200)
      ) {
        an = rt.idx;
        Me({
          x: Math.round(rt.x),
          y: Math.round(rt.y),
        });
      }
      return;
    }
    if (!In?.id && (!G.basicOn || rt.d > Ve)) return xn() ? ln(12e3) : void 0;
    tn = null;
    let We =
      In?.id === 34
        ? {}
        : attackRecovery.step({
            map: player.map,
            target: rt,
            hp: rt.hp,
            now: mt,
            player,
            grid: qn,
            range: In?.id ? reach(In.id) : wi,
            checkLine: true,
            skill: Gn,
          });
    if (We.stuck) return ln();
    if (We.wait) {
      if (We.point) {
        Zi = mt;
        quiet("travel", {
          x: We.point[0],
          y: We.point[1],
        });
      }
      return;
    }
    if (In?.id) {
      if (Zt || mt - Ba > 700) {
        let Cn = () => (In.id === 34 ? cast?.(34) : Mi(In.id));
        if (
          N(In.id, Cn, (je) => {
            Zn.set(In.id, je);
            if (In.index >= 0) {
              On = In.prepare ? In.index : In.cursor;
            }
            if (In.id !== 34) {
              attackRecovery.attacked(je);
              combatStepPlanner.attacked(player.map, rt.idx);
            }
          })
        ) {
          Ba = mt;
        }
      }
      return;
    }
    if (Zt || mt - Ba > 1500) {
      Ba = mt;
      attackRecovery.attacked(mt);
      Ne();
    }
  }
  setInterval(Nn, Qb);
  let Xi = 0,
    Po = 0,
    fo = new Map(),
    Ro = new Map(),
    La = new Map(),
    sl = () =>
      Ge ||
      (Lt.events.on &&
        (Lt.events.sumon || Lt.events.thuong || Lt.events.tk || Lt.events.th)),
    lo = false,
    Jo = 0;
  function ll() {
    if (Ke()) {
      if (!lowHealthRetreat.active) return;
      let mt = getState(),
        Ht = gt().rec;
      if (mt?.player && !mt.player.dead) {
        if (Ht.hpOn) {
          Hn(mt, "hp", Ht.hpItem);
        }
        if (
          Ht.mpOn &&
          mt.stats?.maxMana &&
          (mt.player.mana / mt.stats.maxMana) * 100 < Ht.mp
        ) {
          Hn(mt, "mp", Ht.mpItem);
        }
      }
      return;
    }
    if (questRunning()) return;
    let H = getState(),
      G = H?.player;
    if (!G) return;
    let rt = gt().rec,
      pt = H.stats || {};
    if (!G.dead) {
      if (rt.on || sl()) {
        let mt = pt.maxLife ? (G.life / pt.maxLife) * 100 : 100,
          Ht = pt.maxMana ? (G.mana / pt.maxMana) * 100 : 100;
        if (rt.hpOn && mt < rt.hp) {
          Hn(H, "hp", rt.hpItem, rt.hpBackup);
        }
        if (rt.mpOn && Ht < rt.mp) {
          Hn(H, "mp", rt.mpItem);
        }
        let qt = Date.now(),
          Dt = Fa(H.npcs, di(G), 8).some((ln) => ln.kind === "monster"),
          Zt =
            (rt.hpOn && mt < rt.hp && qt - Yn.hp < 4e3) ||
            (rt.mpOn && Ht < rt.mp && qt - Yn.mp < 4e3);
        if (lo && !G.sit && qt - Jo > 800) {
          lo = false;
        }
        if (
          rt.sit &&
          !G.sit &&
          Zt &&
          !Dt &&
          !Ee(H, qt).length &&
          !G.moving &&
          !H.dialog &&
          !G.mounted &&
          qt - Jo > 3e3
        ) {
          Jo = qt;
          lo = true;
          quiet("sit", {
            enabled: true,
          });
          return;
        }
        if (lo && G.sit && (Dt || (mt >= 90 && Ht >= 90)) && qt - Jo > 2e3) {
          Jo = qt;
          lo = false;
          quiet("sit", {
            enabled: false,
          });
        }
        if ((lo && G.sit) || Zo(H, rt)) return;
        if (!H.dialog) {
          de(H, rt);
        }
      }
      if (Lt.buff.on && !H.dialog && !paused()) {
        co(H, Lt.buff);
      }
    }
  }
  setInterval(ll, Qb);
  function cr(H, G, rt = Date.now()) {
    let player = H.player,
      mt = Lt.rec,
      Ht = G === "dungeon";
    if (Kn && (Kn.name !== player.name || Kn.kind !== G)) {
      Kn = null;
    }
    if (
      (!player.dead && !Kn) ||
      !["quest", "sumon", "thuong", "hunt", "dungeon"].includes(G)
    )
      return "";
    if (player.dead && !Kn?.dead) {
      Kn = {
        name: player.name,
        kind: G,
        map: player.map,
        at: rt,
        dead: true,
        sent: -1 / 0,
        goAt: -1 / 0,
        healed: false,
      };
      cancelPath();
      if (ji === "sumon" || ji === "thuong") {
        Ln();
      } else {
        Pn();
      }
      mo = 0;
      lo = false;
    }
    let qt = Kn;
    if (!qt) return "";
    if (player.dead) {
      if (mt.revive === false) return "Đang chờ hồi sinh";
      let Dt = Ht ? reviveOffer() : "";
      if (
        rt - qt.sent >= 3e3 &&
        (Dt || !Ht || rt - qt.at >= (mt.reviveWait || 30) * 1e3)
      ) {
        qt.sent = rt;
        quiet(Dt === "charm" ? "reviveCharm" : Dt ? "reviveHere" : "revive");
      }
      return Ht ? "Đang chờ hồi sinh" : "Đang hồi sinh về thành";
    }
    if (qt.dead) {
      qt.dead = false;
      qt.sent = -1 / 0;
    }
    if (Ht && player.map === qt.map && player.fight !== 0)
      return ((Kn = null), "");
    if (!qt.healed) {
      let Dt = H.stats?.maxLife;
      if (!(Dt > 0) || player.life < Math.ceil(Dt * 0.9))
        return (
          Dt > 0 &&
            !player.moving &&
            !player.blocked &&
            !H.dialog &&
            !(mt.hpOn && Hn(H, "hp", mt.hpItem, mt.hpBackup)) &&
            !player.sit &&
            rt - qt.sent >= 1200 &&
            ((qt.sent = rt),
            quiet(player.mounted ? "mount" : "sit", {
              enabled: !player.mounted,
            })),
          "Đang hồi máu sau khi hồi sinh"
        );
      if (player.sit)
        return (
          rt - qt.sent >= 1200 &&
            ((qt.sent = rt),
            quiet("sit", {
              enabled: false,
            })),
          "Đang đứng dậy để tiếp tục Auto"
        );
      qt.healed = true;
    }
    return G === "hunt" && be && (player.map !== be.map || Ni(player, be) >= 6)
      ? rt - qt.at > 9e5
        ? ((Kn = null),
          cancelPath(),
          Ln("Hồi sinh xong nhưng chưa về được bãi luyện công"),
          "")
        : (!player.moving &&
            !pathBusy() &&
            rt - qt.goAt >= 15e3 &&
            ((qt.goAt = rt),
            goTo?.({
              map: be.map,
              x: Math.round(be.x),
              y: Math.round(be.y),
              label: "bãi luyện công",
            })),
          "Đang quay lại bãi luyện công")
      : (G === "sumon" &&
          ((ke = {
            want: "",
          }),
          (xl = 0)),
        G === "thuong" &&
          (Ce = {
            want: "",
          }),
        (Kn = null),
        "");
  }
  function Na(H) {
    let G = H.team?.team,
      rt = new Set(
        (G?.members || []).map((pt) => pt.zid).filter((pt) => pt !== G?.self),
      );
    return rt.size
      ? (H.npcs || []).filter(
          (pt) => pt.player && !pt.player.dead && rt.has(pt.player.id),
        )
      : [];
  }
  function Zo(H, G) {
    if (!auto9yinSequence.ready(H)) return;
    let rt = [
        G.healOn !== false ? G.heal : 0,
        G.healAltOn !== false ? G.healAlt : 0,
      ].find((Zt) => Zt && Li(Zt) && pa(H, Li(Zt))),
      pt = rt && Li(rt),
      player = H.player,
      Ht = H.stats || {},
      qt = Date.now();
    if (!pt || qt - Xi < 900) return false;
    if (Ht.maxLife && (player.life / Ht.maxLife) * 100 < G.healPct)
      return ((Xi = qt), N(rt, () => cast?.(rt)), true);
    if (!G.healTeam || !(pt.valid & 4)) return false;
    let Dt = Na(H).find(
      (Zt) => (Zt.player.hp ?? 100) < G.healPct && Ni(player, Zt) <= reach(rt),
    );
    return Dt ? ((Xi = qt), N(rt, () => castFor?.(rt, Dt.idx)), true) : false;
  }
  let jr = (H, G = 0) =>
    new Set(
      (H.player.scriptStates || [])
        .filter(
          (rt) =>
            String(rt.id || "").startsWith("usable:") &&
            (rt.until < 0 || rt.until > H.time + G),
        )
        .map((rt) => rt.id),
    );
  function de(H, G) {
    let rt = Date.now();
    for (let pt = 0; pt < tx; pt++) {
      let mt = G.food[pt];
      if (!mt || rt < (fo.get(mt) || 0)) continue;
      let Ht = jr(H, 1500);
      if (G.foodState[pt] && Ht.has(G.foodState[pt])) continue;
      let qt = (H.inventory || []).find((Dt) => !Dt.slot && Qi(Dt) === mt);
      if (qt) {
        fo.set(mt, rt + 5e3);
        quiet("item", {
          item: qt.idx,
        });
        setTimeout(() => {
          let Dt = getState();
          if (!Dt?.player) return;
          let Zt = [...jr(Dt)].filter((ln) => !Ht.has(ln));
          if (Zt.length) {
            if (Lt.rec.food[pt] === mt && Lt.rec.foodState[pt] !== Zt[0]) {
              Lt.rec.foodState[pt] = Zt[0];
              Xt();
            }
          } else {
            fo.set(mt, Date.now() + 6e4);
          }
        }, 2e3);
        return;
      }
    }
  }
  function co(H, G) {
    if (!auto9yinSequence.ready(H)) return;
    let player = H.player,
      pt = Date.now();
    if (pt - Po < 900) return;
    let mt = new Set(
        (player.buffs || [])
          .filter((qt) => qt.until > H.time + 3e3)
          .map((qt) => qt.id),
      ),
      Ht = G.team.some(Boolean) ? Na(H) : [];
    for (let qt = 0; qt < s0; qt++) {
      if (G.enabled?.[qt] === false) continue;
      let Dt = G.list[qt],
        Zt = Dt && Li(Dt);
      if (!Zt || !pa(H, Zt)) continue;
      let ln = La.get(Dt) || Dt;
      if (!mt.has(ln) && pt > (Ro.get(`${Dt}:0`) || 0)) {
        Po = pt;
        N(
          Dt,
          () => cast?.(Dt),
          (xn) => {
            Ro.set(`${Dt}:0`, xn + 4e3);
            setTimeout(() => {
              let pn = (getState()?.player?.buffs || [])
                .map((on) => on.id)
                .filter((on) => !mt.has(on));
              if (pn.length) {
                La.set(Dt, pn.includes(Dt) ? Dt : pn[0]);
              } else {
                Ro.set(`${Dt}:0`, Date.now() + 3e4);
              }
            }, 1500);
          },
        );
        return;
      }
      if (!(!G.team[qt] || !(Zt.valid & 4))) {
        for (let xn of Ht)
          if (!(
            (xn.player.buffs || []).some(
              (on) => on[0] === ln && on[1] > H.time + 3e3,
            ) ||
            Ni(player, xn) > reach(Dt) ||
            pt < (Ro.get(`${Dt}:${xn.idx}`) || 0)
          )) {
            Po = pt;
            N(
              Dt,
              () => castFor?.(Dt, xn.idx),
              (on) => Ro.set(`${Dt}:${xn.idx}`, on + 6e3),
            );
            return;
          }
      }
    }
  }
  let Bo = 0,
    Ei = "",
    jn = {},
    De = 0,
    Ci = 0,
    ha = 0,
    dl = "",
    Hi = null,
    cl = 0,
    ta = null,
    np = 0,
    pr = null;
  function Yx(H) {
    Ci = Date.now() + 3e5;
    dl = H;
    Bo = Ci;
    Ei = "";
    pr = null;
    toast(`Đi báo danh ${lc[H]}`);
    goNpc?.(h8[Lt.events.side]);
  }
  let Jx = {},
    q0 = (H, G, rt = 3e5) => {
      if (Date.now() > (Jx[H] || 0)) {
        Jx[H] = Date.now() + rt;
        toast(G);
      }
    };
  function Zx(H) {
    let dialog = H.dialog;
    if (!dialog || Date.now() > Bo || pathBusy()) return false;
    let rt = text(dialog.msg || "")
      .replace(/<[^>]*>/g, "")
      .trim();
    if (dc[Ei]) {
      if (/rời khỏi chúng sẽ chết|còn trồng được/i.test(rt)) {
        cl = Date.now();
        ta = null;
        if (/còn trồng được\s*0\b/i.test(rt)) {
          jn[Ei] = Date.now() + 10800000;
        }
        Ei = "";
      } else {
        if (dialog.kind === "talk") {
          toast(`${cc[Ei]}: ${rt.slice(0, 140)}`);
          if (/ngày mai|cây rồi|hết/i.test(rt)) {
            jn[Ei] = Date.now() + 10800000;
            Ei = "";
          }
        }
      }
    }
    if (dialog.kind === "talk") {
      if (Ei) {
        jn[Ei] = Date.now() + 3e5;
      }
      if (Ci) {
        let Ht = text(dialog.msg).replace(/<[^>]*>/g, "");
        toast(Ht.slice(0, 120));
        if (/đã báo danh/i.test(Ht)) {
          ha = Date.now() + 12e5;
        }
        Ci = 0;
        Bo = 0;
      }
      send("choose", {
        dialog: dialog.id,
        option: 0,
      });
      return true;
    }
    let pt = (dialog.options || []).map((Ht) =>
        text(Ht).replace(/<[^>]*>/g, ""),
      ),
      mt = pt.findIndex((Ht) => u8.test(Ht));
    if (Ci && dl && mt < 0) {
      mt = pt.findIndex((Ht) => Ht.startsWith(`Báo danh ${lc[dl]}`));
      if (mt < 0 && pt.some((Ht) => Ht.startsWith("Báo danh "))) {
        toast(`Chưa báo danh được ${lc[dl]} lúc này`);
        Ci = 0;
        mt = pt.length - 1;
      }
    }
    if (mt < 0) {
      mt = pt.findIndex((Ht) => x8.test(Ht) && !r2.test(Ht));
    }
    if (mt < 0 && !Ci) {
      mt = pt.findIndex((Ht) => !r2.test(Ht));
    }
    if (mt < 0) {
      mt = pt.length - 1;
      Ci = 0;
      if (Ei) {
        jn[Ei] = Date.now() + 3e5;
      }
    }
    if (mt >= 0) {
      send("choose", {
        dialog: dialog.id,
        option: mt,
      });
    } else {
      send("dismissDialog", {
        dialog: dialog.id,
      });
    }
    return true;
  }
  function pl(H) {
    return !Jb(wa(Lt.events), Lt.events) || ri(H)
      ? true
      : (vi("Auto cần gói trả phí còn hạn. Gói 30 ngày có giá 1.000 Xu."),
        false);
  }
  function m3() {
    if (Ke() || questRunning()) return;
    let H = getState(),
      G = H?.player;
    if (!G) {
      so.tick(H, {
        on: false,
      });
      return;
    }
    gt();
    let events = Lt.events,
      pt = Date.now(),
      mt = H.inventory || [];
    if (!pl(H)) return;
    if (G.dead) {
      so.tick(H, events);
      return;
    }
    let Ht = wa(events);
    if (Ht !== "plant") {
      if (H.dialog) {
        if (Ht === "sumon") {
          nu(H);
        } else {
          if (Ht === "thuong") {
            ip(H);
          } else {
            if (Ht === "battle") {
              Zx(H);
            }
          }
        }
      }
      return;
    }
    let qt =
        H.shop && document.getElementById("jxshop")?.hidden
          ? {
              ...H,
              shop: null,
            }
          : H,
      Dt = {
        ...events,
        fire: false,
      };
    if (
      so.tick(qt, Dt, {
        allowPlant: false,
        paused: paused() || pathBusy(),
        blocked: !!Ci,
      }) ||
      so.busy()
    )
      return;
    if (H.dialog) {
      if (
        !ip(H) &&
        !nu(H) &&
        !(
          Lt.events.on &&
          ((Lt.events.tk && Cr(G.map)) || (Lt.events.th && G.map === Rs))
        )
      ) {
        Zx(H);
      }
      return;
    }
    if (Ci && pt > Ci) {
      Ci = 0;
    }
    if (pr && (!events.battle || pr.until < pt)) {
      pr = null;
    }
    if (pr && !Hi && !so.busy() && !H.dialog && !paused() && !pathBusy()) {
      Yx(pr.want);
    }
    if (!events.on || paused() || pathBusy()) return;
    let Zt = events.seed || events.small || events.big,
      ln = (H.npcs || [])
        .map((Bn) => ({
          n: Bn,
          kind: oc(Bn, G, text),
        }))
        .filter((Bn) => Bn.kind),
      xn = ln.find((Bn) => events[Bn.kind])?.n;
    if (xn) {
      Hi = {
        map: G.map,
        x: xn.fx ?? xn.x,
        y: xn.fy ?? xn.y,
        at: pt,
      };
    } else {
      if (Hi && (Hi.map !== G.map || pt - Hi.at > 33e4 || Ni(G, Hi) < 16)) {
        Hi = null;
      }
    }
    let pn = mt.filter(a2).reduce((Bn, pe) => Bn + (pe.n || 1), 0),
      on = (Bn) =>
        events[Bn] &&
        mt.some((pe) => !pe.slot && n2[Bn][0].test(text(pe.name)));
    if (
      events.buyWater &&
      !Hi &&
      !Ge &&
      pt > ep &&
      G.map !== Rs &&
      !Cr(G.map) &&
      ((on("big") && pn < 7) || (on("small") && pn < 3))
    ) {
      f3(H, G, pt);
      return;
    }
    if (ta && ta.map === G.map && Ni(G, ta) > 6 && pt - np < 9e4) return;
    let qn = {
        small: [2, 0, 504],
        big: [2, 0, 398],
        seed: [2, 1, 30086],
      },
      oe = {
        ...Dt,
      };
    for (let Bn of Object.keys(qn))
      oe[Bn] = !!(events[Bn] && dc[Bn].maps.includes(G.map));
    if (
      (Object.keys(qn).some(
        (Bn) =>
          oe[Bn] &&
          !ln.some((pe) => pe.kind === Bn) &&
          mt.some(
            (pe) =>
              !pe.slot &&
              [pe.g, pe.d, pe.p].every((wi, pi) => wi === qn[Bn][pi]),
          ),
      ) &&
        !os(G)) ||
      so.tick(qt, oe)
    )
      return;
    let In = null;
    for (let [Bn, [pe, wi]] of Object.entries(n2)) {
      if (!events[Bn] || ln.some((Gn) => Gn.kind === Bn) || pt < (jn[Bn] || 0))
        continue;
      let pi = mt.find(
        (Gn) =>
          !Gn.slot &&
          (typeof pe == "function" ? pe(Gn) : pe.test(text(Gn.name))),
      );
      if (!pi) continue;
      let Ki = dc[Bn];
      if (Ki && !Ki.maps.includes(G.map)) {
        In ||= Bn;
        continue;
      }
      if (Bn === "fire") {
        if (Bn === "small" && !mt.some(a2)) {
          q0(
            "water-small",
            "Bát Nhã nhỏ cần Lộ Thủy để trồng, mua ở Dược điếm",
          );
          continue;
        }
        if (Ki && !os(G)) return;
        jn[Bn] = pt + wi;
        Bo = pt + 2500;
        Ei = Bn;
        quiet("item", {
          item: pi.idx,
        });
        return;
      }
    }
    if (In && !Hi && !Ge && G.map !== Rs && !Cr(G.map) && pt - np > 6e4) {
      np = pt;
      ta = dc[In].go(G);
      if (goTo?.(ta) !== false) {
        toast(`${cc[In]}: đi tới ${ta.label} để trồng`);
      } else {
        ta = null;
        q0(
          `place-${In}`,
          `${cc[In]} chỉ trồng được ở ${In === "big" ? "Bắc Tuyền Châu hoặc Tây Thành Đô" : "Tuyền Châu, Biện Kinh, Thành Đô"}`,
        );
      }
    }
  }
  setInterval(m3, 1e3);
  let hl = 0,
    ep = 0,
    as = 0;
  function f3(H, G, rt) {
    let pt = H.shop
      ? (H.shop.items || []).findIndex(
          (mt) => mt.g === 2 && mt.d === 0 && mt.p === 351,
        )
      : -1;
    if (pt >= 0 && hl) {
      let mt = Number(H.shop.items[pt].price) || 0,
        Ht = Math.min(99, mt ? Math.floor((Number(G.cash) || 0) / mt) : 99);
      hl = 0;
      as = 0;
      if (Ht < 1) {
        vi("Không đủ tiền mua Lộ Thủy.");
        return;
      }
      let qt = () => {
        ep = Date.now() + 6e5;
        if (wa(Lt.events) === "plant") {
          vi(
            "Không mua được Lộ Thủy. Hãy kiểm tra tiền và chỗ trống trong hành trang.",
          );
        }
      };
      Promise.resolve(
        send("buy", {
          shop: H.shop.id,
          item: pt,
          count: Ht,
          closeAfterBuy: true,
        }),
      ).then((Dt) => {
        if (Dt) {
          toast(`Đã mua ${Ht} Lộ Thủy`);
        } else {
          qt();
        }
      }, qt);
      return;
    }
    if (!(rt - hl < 3e4)) {
      if (as >= 4) {
        as = 0;
        ep = rt + 18e5;
        toast("Không mở được Dược điếm để mua Lộ Thủy, thử lại sau 30 phút");
        return;
      }
      as++;
      hl = rt;
      Bo = rt + 3e4;
      Ei = "";
      if (as === 1) {
        toast("Thiếu Lộ Thủy: đi mua 99 cái ở Dược điếm");
      }
      goNpc?.("Chủ Dược điếm");
    }
  }
  let ke = {
      want: "",
    },
    xl = 0;
  function b3(H) {
    let G = H?.sumonCompleted ?? 0;
    if (ce === null || G < ce) {
      ce = G;
    }
    return G - ce;
  }
  function tu(H) {
    let G = b3(H),
      rt = Qh(Lt.events.sumonLimit);
    return !rt || G < rt
      ? false
      : (vi(`Sư môn: đã trả ${G}/${rt} nhiệm vụ.`), true);
  }
  let y3 = (H) => (H === "done" ? c8 : H === "cancel" ? p8 : i2);
  function nu(H) {
    let events = Lt.events,
      dialog = H.dialog,
      pt = Date.now();
    if (
      questRunning() ||
      !events.on ||
      !events.sumon ||
      !ke.want ||
      pathBusy() ||
      H.player.map !== zr[H.player.faction]
    )
      return false;
    if (tu(H.player)) return true;
    let mt = text(dialog.msg || "")
        .replace(/<[^>]*>/g, "")
        .trim(),
      Ht = (dialog.options || []).map((Zt) => text(Zt).replace(/<[^>]*>/g, ""));
    if (!Ht.length)
      return (
        pt - (ke.closeAt || 0) > 1200 &&
          ((ke.closeAt = pt),
          (ke.talkAt = pt),
          send(
            dialog.kind === "talk" ? "choose" : "dismissDialog",
            dialog.kind === "talk"
              ? {
                  dialog: dialog.id,
                  option: 0,
                }
              : {
                  dialog: dialog.id,
                },
          )),
        true
      );
    let qt = Ht.findIndex((Zt) => l8.test(Zt));
    if (qt >= 0 && (ke.want === "get" || ke.want === "hunt"))
      return (
        (ke.talkAt = 0),
        (ke.goAt = pt),
        send("choose", {
          dialog: dialog.id,
          option: qt,
        }),
        true
      );
    if (ke.want === "get") {
      let Zt = s8(Ht, Lt.events.sumonTier);
      if (Zt !== null) {
        if (Zt < 0) {
          let ln = d0[ex(Lt.events.sumonTier)];
          vi(`Sư môn: chưa thể nhận nhiệm vụ ${ln}, hãy chọn loại phù hợp.`);
          send("dismissDialog", {
            dialog: dialog.id,
          });
        } else
          ((ke.talkAt = pt),
            send("choose", {
              dialog: dialog.id,
              option: Zt,
            }));
        return true;
      }
    }
    if (
      ke.want === "hunt" ||
      (!Ht.some((Zt) => i2[0].test(Zt)) && pt - (ke.talkAt || 0) > 2e4)
    )
      return false;
    if (/chưa đủ, cố gắng thêm/i.test(mt))
      return (
        (xl = pt + 72e5),
        (ke.talkAt = 0),
        toast(`Sư môn: ${mt.slice(0, 120)}`),
        send("dismissDialog", {
          dialog: dialog.id,
        }),
        true
      );
    let Dt = -1;
    for (let Zt of y3(ke.want))
      if (((Dt = Ht.findIndex((ln) => Zt.test(ln))), Dt >= 0)) break;
    return Dt < 0 && dialog.kind !== "talk"
      ? false
      : ((ke.talkAt = pt),
        (ke.said = mt),
        send("choose", {
          dialog: dialog.id,
          option: Math.max(0, Dt),
        }),
        true);
  }
  function v3() {
    if (Ke() || questRunning()) return;
    let H = getState(),
      G = H?.player;
    if (!G || G.dead) return;
    let events = gt().events,
      pt = Date.now();
    if (!pl(H)) return;
    if (!events.on || !events.sumon) {
      if (ji === "sumon") {
        Ln();
      }
      ke = {
        want: "",
      };
      return;
    }
    if (
      tu(G) ||
      paused() ||
      Hi ||
      so.busy() ||
      G.map === Rs ||
      Cr(G.map) ||
      (Ge && ji !== "sumon")
    )
      return;
    if (!(G.faction > 0) || !factionJoinPlan[G.faction]) {
      vi("Sư môn: cần gia nhập môn phái trước.");
      return;
    }
    let mt = (H.chainTrack || []).find((Dt) => Dt.chain !== 11) || null,
      Ht = mt
        ? mt.done
          ? "done"
          : mt.kind === 2
            ? "hunt"
            : events.sumonCancel
              ? "cancel"
              : "hand"
        : "get";
    if (
      Ht !== ke.want ||
      (mt?.id || 0) !== ke.id ||
      (Ht === "hunt" && text(mt.npc || "") !== ke.name)
    ) {
      if (Ht === "done" && ke.want && ke.want !== "done") {
        if (ke.want === "hunt" && pathBusy()) {
          cancelPath();
        }
        xl = 0;
      }
      if (ji === "sumon") {
        Ln();
      }
      ke = {
        want: Ht,
        id: mt?.id || 0,
        at: pt,
        tries: 0,
        goAt: 0,
        spot: 0,
        name: mt ? text(mt.npc || mt.itemName || "") : "",
      };
    }
    if (H.dialog || pt < xl) return;
    if (!Ge && pt >= (ke.returnUntil || 0) && ze(H, null, pt)) {
      if (!pathBusy()) {
        ke.goAt = 0;
      }
      return;
    }
    if (pathBusy()) return;
    if (Ht === "hand") {
      vi(
        `Sư môn: "${ke.name || "nhiệm vụ này"}" cần tự làm hoặc bật tùy chọn hủy nhiệm vụ khác.`,
      );
      return;
    }
    if (Ht === "hunt") {
      w3(H, G, mt, pt);
      return;
    }
    let qt = zr[G.faction];
    if (G.map !== qt) {
      if (pt < (ke.returnUntil || 0)) return;
      let Dt = (H.inventory || []).find(
        (ln) =>
          !ln.slot &&
          !ln.equipped &&
          ln.g === 1 &&
          ln.d === 5 &&
          ln.p === d8[G.faction] &&
          !(ln.expire > 0 && ln.expire * 1e3 <= pt),
      );
      if (Dt && !ke.scrollTried) {
        if (!os(G)) return;
        ke.scrollTried = true;
        eu(
          "item",
          {
            item: Dt.idx,
          },
          pt,
        );
        toast(
          `Sư môn: dùng ${text(Dt.name || "Hồi phù môn phái")} về gặp chưởng môn`,
        );
        return;
      }
      let Zt =
        Ht === "done" &&
        !factionJoinPlan[G.faction].closed &&
        !ke.bookTried &&
        O0(H, qt);
      if (Zt) {
        ke.bookTried = true;
        eu(
          "teleBook",
          {
            path: Zt.at,
          },
          pt,
        );
        return;
      }
    }
    if (!(pt - ke.goAt < 25e3)) {
      if (ke.tries >= 4) {
        xl = pt + 18e5;
        let Dt = ke.said
          ? ke.said.slice(0, 100)
          : Ht === "done"
            ? "chưa gặp được chưởng môn để trả nhiệm vụ"
            : "sư phụ chưa giao thêm nhiệm vụ";
        toast(`Sư môn: ${Dt}. Thử lại sau 30 phút`);
        ke = {
          want: "",
        };
        return;
      }
      ke.goAt = pt;
      ke.tries++;
      ke.talkAt = pt;
      goNpc?.(factionJoinPlan[G.faction].master, qt);
    }
  }
  function eu(H, G, rt) {
    let pt = ke;
    pt.returnUntil = rt + 8e3;
    pt.goAt = 0;
    let mt = () => {
      pt.returnUntil = 0;
    };
    Promise.resolve(quiet(H, G)).then((Ht) => {
      if (!Ht) {
        mt();
      }
    }, mt);
  }
  function w3(H, G, rt, pt) {
    iu(H, G, rt, pt, ke, "sumon", "Sư môn");
  }
  function iu(H, G, rt, pt, mt, Ht, qt) {
    let name = mt.name;
    if (!mt.where && !mt.asking && pt >= (mt.findAt || 0)) {
      mt.asking = true;
      mt.findAt = pt + 5e3;
      let xn = mt;
      Promise.resolve(
        send("npcFind", {
          name,
          mon: true,
          map: rt.map,
        }),
      ).then(
        (pn) => {
          xn.asking = false;
          xn.where = pn?.found?.[0] || null;
        },
        () => {
          xn.asking = false;
        },
      );
    }
    let Zt = mt.where?.map || Number(rt.map) || G.map,
      ln = mt.where?.spots || [];
    if (pt - mt.at > 12e5) {
      Se();
      toast(`${qt}: 20 phút chưa diệt đủ ${name}, đã tắt Auto`);
      return;
    }
    if (G.map !== Zt) {
      if (ji === Ht) {
        Ln();
      }
      if (pt - mt.at > 6e3 && pt - mt.goAt > 3e4) {
        mt.goAt = pt;
        let [xn, pn] = ln[0] || [];
        goTo?.(
          xn == null
            ? {
                map: Zt,
                label: name,
              }
            : {
                map: Zt,
                x: xn,
                y: pn,
                label: name,
              },
        );
      }
      return;
    }
    if (G.fight === 0 && us[G.map]) {
      if (ji === Ht) {
        Ln();
      }
      if (pt - mt.goAt > 3e3) {
        mt.goAt = pt;
        let [xn, pn] = us[G.map];
        quiet("travel", {
          x: xn,
          y: pn,
        });
      }
      return;
    }
    if (!(G.fight === 0 && !ln.length)) {
      Ao = mt;
      if (!Ge) {
        op(Ht, (xn) => Ra(xn) === Ra(name), G);
        toast(`${qt}: diệt ${name}`);
      }
    }
  }
  setInterval(v3, 1e3);
  let Ce = {
      want: "",
    },
    k3 = {
      get: [/^Vì triều đình cống hiến/i, /^Phiền đưa ta/i],
      done: [/^Nhiệm vụ đã hoàn thành/i],
      cancel: [/^Ta muốn hủy bỏ nhiệm vụ/i, /^Hủy bỏ nhiệm vụ/i],
    };
  function ip(H) {
    let dialog = H.dialog,
      rt = Date.now();
    if (
      !dialog ||
      !Lt.events.on ||
      !Lt.events.thuong ||
      !Ce.want ||
      questRunning() ||
      pathBusy()
    )
      return false;
    let pt = (dialog.options || []).map((qt) =>
      text(qt)
        .replace(/<[^>]*>/g, "")
        .trim(),
    );
    if (Ce.want === "merchant") {
      if (Ra(text(dialog.npc)) !== Ra(Zb)) return false;
      let qt = pt.findIndex((Dt) => /^Đồng ý mua$/i.test(Dt));
      return qt < 0
        ? false
        : ((Ce.dialog !== dialog.id || rt - (Ce.answered || 0) >= 2e3) &&
            ((Ce.dialog = dialog.id),
            (Ce.answered = rt),
            (Ce.previousShop = H.shop?.id),
            (Ce.shopUntil = rt + 5e3),
            quiet("choose", {
              dialog: dialog.id,
              option: qt,
            })),
          true);
    }
    if (!Ce.talkAt || rt - Ce.talkAt > 25e3) return false;
    if (Ce.dialog === dialog.id && rt - (Ce.answered || 0) < 2e3) return true;
    Ce.dialog = dialog.id;
    Ce.answered = rt;
    let mt = text(dialog.msg || "")
      .replace(/<[^>]*>/g, "")
      .trim();
    if (/đã làm đủ|còn kém lắm|chưa đủ.*(?:cấp|danh vọng)/i.test(mt))
      return (vi(`Thương hội: ${mt.slice(0, 160)}`), true);
    let Ht = -1;
    for (let qt of k3[Ce.want] || [])
      if (((Ht = pt.findIndex((Dt) => qt.test(Dt))), Ht >= 0)) break;
    Ce.talkAt = rt;
    if (Ht >= 0 || dialog.kind === "talk") {
      quiet("choose", {
        dialog: dialog.id,
        option: Math.max(0, Ht),
      });
    } else {
      quiet("dismissDialog", {
        dialog: dialog.id,
      });
    }
    return true;
  }
  function $3(H, G, rt) {
    if (Ce.buying) return true;
    if (rt >= (Ce.shopUntil || 0)) return false;
    if (!H.shop || H.shop.id === Ce.previousShop) return true;
    Ce.shopUntil = 0;
    let pt = (H.shop.items || []).findIndex(
      ({ g, d, p }) => G.item[0] === g && G.item[1] === d && G.item[2] === p,
    );
    if (pt < 0)
      return (vi("Thương hội: quầy Tây Vực không có vật phẩm nhiệm vụ."), true);
    let mt = Math.min(99, Math.max(1, G.need - G.have));
    if (H.shop.items[pt].price * mt > H.player.cash)
      return (vi("Thương hội: không đủ tiền mua vật phẩm Tây Vực."), true);
    let Ht = Ce;
    Ht.buying = true;
    let qt = (Dt) => {
      Ht.buying = false;
      Ht.talkAt = Date.now();
      if (!Dt && Ce === Ht && Lt.events.on && Lt.events.thuong) {
        vi(
          "Thương hội: không mua được vật phẩm Tây Vực. Kiểm tra ngân lượng và hành trang.",
        );
      }
    };
    Promise.resolve(
      quiet("buy", {
        shop: H.shop.id,
        item: pt,
        count: mt,
        closeAfterBuy: true,
      }),
    ).then(qt, () => qt(null));
    return true;
  }
  function T3() {
    if (Ke()) return;
    let H = getState(),
      G = H?.player;
    if (!G || G.dead || questRunning()) return;
    let events = gt().events,
      pt = Date.now();
    if (!pl(H)) return;
    if (!events.on || !events.thuong) {
      if (ji === "thuong") {
        Ln();
      }
      Ce = {
        want: "",
      };
      return;
    }
    if (H.dialog) {
      ip(H);
      return;
    }
    if (paused() || (Ge && ji !== "thuong")) return;
    if (!Ge && ze(H, null, pt)) {
      Ce.goAt = 0;
      return;
    }
    if (pathBusy()) return;
    let mt = (H.chainTrack || []).find((pn) => pn.chain === 11),
      Ht = Zk(mt, events.thuongCancel);
    if (Ht !== Ce.want || (mt?.id || 0) !== Ce.id) {
      if (ji === "thuong") {
        Ln();
      }
      Ce = {
        want: Ht,
        id: mt?.id || 0,
        at: pt,
        goAt: 0,
        spot: 0,
        name: text(mt?.npc || ""),
      };
    }
    if (Ht === "hand") {
      q0(
        "th-hand",
        "Thương hội: loại nhiệm vụ này cần tự làm, hoặc bật Hủy nhiệm vụ khác trong thiết lập",
      );
      return;
    }
    if (Ht === "hunt") {
      iu(H, G, mt, pt, Ce, "thuong", "Thương hội");
      return;
    }
    let qt = Ht === "merchant",
      Dt = qt ? Zb : Ht === "mail" ? Ce.name : "Chủ thương hội",
      Zt = Jk(mt);
    if (!Dt || (Ht === "mail" && !Zt)) {
      Se();
      toast("Thương hội: thiếu thông tin NPC nhận thư");
      return;
    }
    if (pt - Ce.at > 12e5) {
      Se();
      toast("Thương hội: 20 phút chưa hoàn tất, đã tắt Auto");
      return;
    }
    if (qt && $3(H, mt, pt)) return;
    let ln = (H.npcs || []).find(
      (pn) =>
        !pn.mon &&
        !pn.player &&
        Ra(text(pn.name || "")) === Ra(Dt) &&
        (Ht !== "mail" || G.map === Zt),
    );
    if (ln && Ni(G, ln) <= 5) {
      if (pt - (Ce.talkAt || 0) > 3e3) {
        Ce.talkAt = pt;
        quiet("talk", {
          target: ln.idx,
        });
      }
      return;
    }
    let xn =
      qt && ln
        ? {
            map: G.map,
            x: ln.x,
            y: ln.y,
          }
        : Ce.destination;
    if (!xn) {
      if (Ce.asking || pt < (Ce.findAt || 0)) return;
      let pn = Ce;
      pn.asking = true;
      pn.findAt = pt + 5e3;
      Promise.resolve(
        quiet("npcFind", {
          name: Dt,
          ...(Ht === "mail"
            ? {
                map: Zt,
              }
            : {}),
        }),
      ).then(
        (on) => {
          pn.asking = false;
          let qn = on?.found || [];
          pn.destination =
            Ht === "mail"
              ? qn.find((oe) => oe.map === Zt)
              : qn.find((oe) => oe.map === G.map) || qn[0];
          if (qt && !pn.destination && pn === Ce && Lt.events.thuong) {
            q0(
              "th-merchant",
              "Thương hội: đang chờ Thương nhân Tây Vực xuất hiện.",
            );
          }
        },
        () => {
          pn.asking = false;
        },
      );
      return;
    }
    if (pt - Ce.goAt > (qt ? 5e3 : 25e3)) {
      Ce.goAt = pt;
      if (qt) {
        Ce.destination = null;
        goTo?.({
          ...xn,
          label: Dt,
        });
      } else {
        Ce.talkAt = pt;
        goTo?.({
          ...xn,
          npc: Dt,
          label: Dt,
        });
      }
    }
  }
  setInterval(T3, 1e3);
  function op(H, G, rt) {
    Pn();
    Ge = true;
    ji = H;
    dr = G;
    be = {
      map: rt.map,
      ...di(rt),
    };
    mo = 0;
    rs = "";
    quiet("autoMode", {
      kind: "hunt",
    });
  }
  let ai = {
    map: 0,
  };
  function C3(H) {
    let events = Lt.events,
      player = H.player,
      dialog = H.dialog;
    if (!events.on || !(events.tk && Cr(player.map))) return false;
    let mt = (dialog.options || []).map((Ht) =>
      text(Ht)
        .replace(/<[^>]*>/g, "")
        .trim(),
    );
    if (Jh.test(text(dialog.msg || ""))) {
      ai.beaten = Date.now();
    }
    for (let Ht of Yh) {
      let qt = mt.findIndex((Dt) => Ht.test(Dt));
      if (!(qt < 0))
        return (
          Date.now() - (ai.pickAt || 0) < 1500 ||
            ((ai.pickAt = Date.now()),
            ji === "ai" && Ln(),
            Ht === Yh[0]
              ? (ai.started = Date.now())
              : Ht === Yh[1]
                ? (ai.done = Date.now())
                : (ai.talked = Date.now()),
            send("choose", {
              dialog: dialog.id,
              option: qt,
            })),
          true
        );
    }
    return false;
  }
  function M3() {
    if (Ke() || questRunning()) return;
    let H = getState(),
      G = H?.player;
    if (!G || G.dead) return;
    let events = gt().events,
      pt = Date.now(),
      mt = Cr(G.map),
      Ht = G.map === Rs;
    if (!pl(H)) return;
    if (!events.on || !((events.tk && mt) || (events.th && Ht))) {
      if (ji === "ai") {
        Ln();
      }
      ai = {
        map: 0,
      };
      return;
    }
    if (paused()) return;
    if (ai.map !== G.map) {
      if (ji === "ai") {
        Ln();
      }
      ai = {
        map: G.map,
        at: pt,
      };
      if (mt && hc[mt].hand) {
        toast(
          `Vượt ải: ${hc[mt].hand} cần tự làm (bot Tàng Kiếm trong đội làm phần kiếm)`,
        );
      }
    }
    if (H.dialog) {
      if (!C3(H) && H.dialog.kind === "talk" && pt - (ai.closeAt || 0) > 1500) {
        ai.closeAt = pt;
        if (Jh.test(text(H.dialog.msg || ""))) {
          ai.beaten = pt;
        }
        send("choose", {
          dialog: H.dialog.id,
          option: 0,
        });
      }
      return;
    }
    if (
      ai.done ||
      (Ge && ji !== "ai") ||
      (Ge ? Ee(H, pt).length : ze(H, null, pt)) ||
      pathBusy()
    )
      return;
    let qt = (pn, on) => {
      if (pt - (ai.walkAt || 0) > 1500) {
        ai.walkAt = pt;
        quiet("travel", {
          x: Math.round(pn),
          y: Math.round(on),
        });
      }
    };
    if (Ht) {
      let [pn, on] = [G.fx ?? G.x, G.fy ?? G.y],
        qn = o2.findIndex(
          (In) =>
            pn >= In.box[0] - 8 &&
            pn <= In.box[2] + 8 &&
            on >= In.box[1] - 8 &&
            on <= In.box[3] + 8,
        );
      if (qn < 0) return;
      let oe = o2[qn],
        Xn = (In, Bn, pe) =>
          Bn >= oe.box[0] &&
          Bn <= oe.box[2] &&
          pe >= oe.box[1] &&
          pe <= oe.box[3];
      if (!Ge) {
        op("ai", Xn, G);
        toast("Vượt ải: đánh quái Thái Hư");
      }
      if (
        !(H.npcs || []).some(
          (In) => In.mon && !In.mon.dead && Xn("", In.x, In.y),
        ) &&
        Math.hypot(pn - oe.c[0], on - oe.c[1]) > 6
      ) {
        qt(oe.c[0], oe.c[1]);
      }
      return;
    }
    let Dt = hc[mt],
      Zt = (H.npcs || [])
        .filter(
          (pn) =>
            !pn.mon && !pn.player && text(pn.name || "") === "Sứ giả Tàng Kiếm",
        )
        .sort((pn, on) => Ni(G, pn) - Ni(G, on))[0],
      ln = (pn) => {
        if (Ni(G, pn) > 5) {
          qt(pn.x + 1, pn.y + 2);
        } else {
          if (pt - (ai.talkAt || 0) > 3e3) {
            ai.talkAt = pt;
            quiet("talk", {
              target: pn.idx,
            });
          }
        }
      },
      xn = !H.team?.team || H.team.team.captain === H.team.team.self;
    if (!ai.started) {
      if (
        (H.npcs || []).some(
          (on) =>
            on.mon && !on.mon.dead && Dt.mons.includes(text(on.name || "")),
        ) ||
        pt - ai.at > 6e4 ||
        !xn
      ) {
        ai.started = pt;
        return;
      }
      if (Zt && Math.hypot(Zt.x - Dt.start[0], Zt.y - Dt.start[1]) < 15) {
        ln(Zt);
        return;
      }
      if (
        Math.hypot((G.fx ?? G.x) - Dt.start[0], (G.fy ?? G.y) - Dt.start[1]) >
        12
      ) {
        qt(Dt.start[0], Dt.start[1]);
      }
      return;
    }
    if (
      xn &&
      Zt &&
      Dt.end &&
      (ai.beaten || mt !== 9) &&
      Math.hypot(Zt.x - Dt.end[0], Zt.y - Dt.end[1]) < 20 &&
      (ai.beaten || !(H.npcs || []).some((pn) => pn.mon && !pn.mon.dead))
    ) {
      if (ji === "ai") {
        Ln();
      }
      ln(Zt);
      return;
    }
    if (ai.beaten && Dt.end && xn) {
      if (ji === "ai") {
        Ln();
      }
      qt(Dt.end[0], Dt.end[1]);
      return;
    }
    if (Dt.talk && !ai.talked) {
      let pn = (H.npcs || []).find((on) => text(on.name || "") === Dt.talk);
      if (pn && !pn.mon?.aggroed && pt - ai.at < 24e4) {
        ln(pn);
        return;
      }
    }
    if (Dt.mons.length) {
      if (!Ge) {
        op("ai", (pn) => Dt.mons.includes(pn), G);
        toast(`Vượt ải: đánh ải ${mt === 9 ? 7 : mt}`);
      }
      if (
        !(H.npcs || []).some(
          (pn) =>
            pn.mon && !pn.mon.dead && Dt.mons.includes(text(pn.name || "")),
        ) &&
        Dt.end
      ) {
        qt(Dt.end[0], Dt.end[1]);
      }
    }
  }
  setInterval(M3, 1e3);
  function ou() {
    let chatElement = document.getElementById("chat");
    if (!chatElement) {
      setTimeout(ou, 2e3);
      return;
    }
    new MutationObserver((G) => {
      for (let rt of G)
        for (let pt of rt.addedNodes) {
          let mt = pt.textContent || "",
            Ht = a8.test(mt);
          if (Jh.test(mt) && Cr(getState()?.player?.map)) {
            ai.beaten ||= Date.now();
          }
          if (!Ht && !r8.test(mt)) continue;
          gt();
          let events = Lt.events,
            Dt = Ht
              ? events.main
                ? "main"
                : ""
              : lc[events.sub]
                ? events.sub
                : "";
          if (!(
            questRunning() ||
            !events.battle ||
            !Dt ||
            Ci ||
            Date.now() < ha
          )) {
            if (Hi || so.busy()) {
              pr = {
                want: Dt,
                until: Date.now() + 3e5,
              };
              toast("Chăm xong cây đang trồng rồi đi báo danh");
            } else {
              Yx(Dt);
            }
          }
        }
    }).observe(chatElement, {
      childList: true,
    });
  }
  ou();
  let po = document.createElement("button");
  po.type = "button";
  po.id = "autoq";
  po.dataset.anchor = "character";
  po.hidden = true;
  po.innerHTML =
    '<span class="auto-running-mark"><img alt="" width="22" height="22"></span><span class="autoq-caption"></span>';
  let au = po.querySelector("img"),
    ru = po.querySelector(".autoq-caption");
  po.onclick = () => ro();
  let su = Array.from(
    {
      length: l2,
    },
    (H, G) => {
      let rt = document.createElement("button");
      rt.type = "button";
      rt.className = "extq";
      rt.hidden = true;
      rt.onclick = () => {
        let pt = gt().ext[G];
        if (pt) {
          zt(pt);
        }
      };
      return rt;
    },
  );
  for (let H of [po, ...su]) {
    for (let G of [
      "pointerdown",
      "pointerup",
      "touchstart",
      "touchend",
      "mousedown",
      "dblclick",
    ])
      H.addEventListener(G, (rt) => rt.stopPropagation());
    document.body.appendChild(H);
  }
  let rs = "",
    ap = (H, G, rt) => {
      H.style.left = `${Math.round(G - 20)}px`;
      H.style.top = `${Math.round(rt - 20)}px`;
    },
    ss = 0;
  function lu() {
    let H = getState(),
      G = H?.player ? yi() : "";
    if (document.body.dataset.autoKind !== G) {
      document.body.dataset.autoKind = G;
    }
    let rt = G && t8(view(), H?.player);
    po.hidden = !rt;
    if (rt) {
      let mt = `Auto ${G === "hunt" ? (Lt.hunt.hitPlayers ? (Lt.hunt.hitMonsters ? "Đánh quái / PK" : "Đánh người") : "Đánh quái") : G === "dungeon" ? (H.player.map === Rs ? "Thái Hư" : Cr(H.player.map) ? "Tàng Kiếm" : za[G]) : za[G]}`;
      if (ru.textContent !== mt) {
        ru.textContent = mt;
        po.setAttribute("aria-label", mt + " — cài đặt hoặc tắt");
        po.title = mt + " · Bấm để cài đặt hoặc tắt";
      }
      if (!au.getAttribute("src")) {
        au.src = "/assets/ui/hud-redraw/btn/auto-v4.webp";
      }
      po.classList.add("on");
      let Ht = `translate3d(${rt.x.toFixed(2)}px,${rt.y.toFixed(2)}px,0) translate(-50%,-100%)`;
      if (po.style.transform !== Ht) {
        po.style.transform = Ht;
      }
    }
    if (G && !ss) {
      ss = requestAnimationFrame(() => {
        ss = 0;
        lu();
      });
    } else {
      if (!G && ss) {
        cancelAnimationFrame(ss);
        ss = 0;
      }
    }
  }
  function P0() {
    let H = getState();
    gt();
    lu();
    let G = !!H?.player,
      rt = document.documentElement.dataset.input === "mouse",
      layout = document.documentElement.dataset.layout,
      mt = (H?.inventory || []).length,
      Ht = yi(),
      qt = JSON.stringify([
        G,
        Ht,
        Lt.huntSet,
        Ge,
        Lt.ext,
        rt,
        layout,
        innerWidth,
        innerHeight,
        dn.hidden,
        dn.style.top,
        mt,
      ]);
    if (qt === rs) return;
    rs = qt;
    let Dt = document.querySelector("#hotbar")?.getBoundingClientRect(),
      Zt = document.querySelector("#mwheel .mw-atk")?.getBoundingClientRect();
    su.forEach((ln, xn) => {
      let pn = G ? Lt.ext[xn] : 0;
      ln.hidden = !pn;
      if (!pn) return;
      let on = typeof pn == "number" ? Li(pn) : null,
        [qn, oe, Xn] = typeof pn == "string" ? pn.split(",").map(Number) : [],
        In = on ? to(on) : pn && typeof pn == "string" ? Ti(qn, oe, Xn) : "",
        Bn = on ? text(on.s.name) : "";
      if (ln.dataset.u !== String(pn)) {
        ln.dataset.u = String(pn);
        ln.innerHTML = In ? `<img src="${In}" alt="">` : String(xn + 1);
        ln.setAttribute("aria-label", Bn || `Phím tắt mở rộng ${xn + 1}`);
        ln.title = Bn;
      }
      if (rt && Dt?.width) ap(ln, Dt.left + 24 + xn * 46, Dt.top - 26);
      else if (layout === "phone-portrait")
        ap(ln, innerWidth - 26, 600 - xn * 46);
      else if (Zt?.width) {
        let pe = ((190 + xn * 20) * Math.PI) / 180,
          wi = Zt.left + Zt.width / 2,
          pi = Zt.top + Zt.height / 2;
        ap(ln, wi + 160 * Math.cos(pe), pi + 160 * Math.sin(pe));
      }
    });
  }
  let du = new Set(["food", "hpItem", "hpBackup", "mpItem"]),
    S3 = new Set(["aid", "buff", "heal", "healAlt"]);
  function rp(H) {
    return H === "atk" || H === "aid"
      ? Lt.hunt[H]
      : H === "buff"
        ? Lt.buff.list
        : H === "food"
          ? Lt.rec.food
          : H === "hpItem" || H === "hpBackup" || H === "mpItem"
            ? [Lt.rec[H]]
            : H === "heal" || H === "healAlt"
              ? [Lt.rec[H]]
              : H === "baseSkill"
                ? [Lt.hunt.baseSkill]
                : Lt[H];
  }
  function A3(H, G) {
    gt();
    let rt = new Map(
        ls(
          {
            ...H,
          },
          "skill",
        ).map((Jt) => [Jt.value, Jt]),
      ),
      pt = H.skills?.find((Jt) => Jt.id === H.basicSkill);
    if (pt) {
      rt.set(pt.id, {
        value: pt.id,
        name: text(pt.s?.name || "Chiêu vũ khí"),
        icon: to(pt),
      });
    }
    let mt = view(),
      Ht = Uh.map(([Jt]) => !!mt?.othersHidden?.(Jt)),
      qt = JSON.stringify([
        "x",
        B,
        xt,
        I,
        document.documentElement.dataset.layout,
        ri(H),
        !!questRunning(),
        {
          ...Lt,
          quotaRun: Lt.quotaRun
            ? {
                ...Lt.quotaRun,
                cursor: void 0,
              }
            : null,
        },
        sn,
        Ge,
        [...rt.keys()],
        prefs?.all?.(),
        Ht,
        B === "rec" ? (H.inventory || []).map(Qi) : 0,
      ]);
    if (qt === et) return;
    et = qt;
    let Dt = (Jt) =>
        Jt
          ? `<img src="${Jt}" alt="" onerror="this.style.visibility='hidden'">`
          : "",
      Zt = (Jt, wn, _n) => {
        let zn = _n && rt.get(_n);
        return `<button type="button" class="ag-use ${_n ? "sk" : ""}" data-x="pick:${Jt}:${wn}" ${zn ? `title="${a(zn.name)}"` : ""} aria-label="${zn ? a(zn.name) : "Chọn kỹ năng"}">${
          _n
            ? Dt(
                zn?.icon ||
                  to({
                    id: _n,
                  }),
              )
            : "+"
        }</button>`;
      },
      ln = (Jt, wn, _n, zn) => {
        if (!_n)
          return `<button type="button" class="ag-use it" data-x="pick:${Jt}:${wn}" aria-label="${zn}: chọn vật phẩm">+</button>`;
        let [Vn, re, Ne] = _n.split(",").map(Number),
          Me = (H.inventory || []).find((Mi) => Qi(Mi) === _n);
        return `<button type="button" class="ag-use it ${Me ? "" : "miss"}" data-x="pick:${Jt}:${wn}" ${Me ? `data-itip="${_n}"` : 'title="Hết trong hành trang"'} aria-label="${zn}: ${a(Me ? text(Me.name) : _n)}">${Dt(Ti(Vn, re, Ne))}</button>`;
      },
      xn = (Jt, wn, _n) => {
        let [zn, Vn, re] = String(wn || "")
            .split(",")
            .map(Number),
          Ne = wn && (H.inventory || []).find((Me) => Qi(Me) === wn);
        return `<button type="button" class="ax-item ${wn && !Ne ? "miss" : ""}" data-x="pick:${Jt}:0" ${Ne ? `data-itip="${wn}"` : ""} aria-label="${_n}">${wn ? Dt(Ti(zn, Vn, re)) : ""}<span>${wn ? a(Ne ? text(Ne.name) : "Hết trong hành trang") : `${_n}: Tự chọn`}</span></button>`;
      },
      pn = (Jt, wn, _n, zn, Vn, re = "", Ne = false) =>
        `<div class="ax-line">${Ne ? `<span class="ax-lbl">${_n}</span>` : on(`${Jt}:${wn}On`, _n, zn)}<span class="ax-ctl"><input class="ax-range" type="range" min="5" max="95" step="5" value="${Vn}" data-xn="${Jt}:${wn}" aria-label="${_n}"><span class="ax-pc">${Vn}%</span><button type="button" class="ax-step" data-x="step:${Jt}.${wn}:-5" aria-label="Giảm">−</button><button type="button" class="ax-step" data-x="step:${Jt}.${wn}:5" aria-label="Tăng">+</button></span>${re}</div>`,
      on = (Jt, wn, _n, zn = false) =>
        `<label class="ax-ck ${zn ? "off" : ""}"><input type="checkbox" data-xc="${Jt}" ${_n ? "checked" : ""} ${zn ? "disabled" : ""}>${wn}</label>`,
      qn = (Jt, wn, _n, zn) =>
        `<label class="ax-ck"><input type="radio" name="${Jt}" data-xr="${Jt}" value="${wn}" ${zn === wn ? "checked" : ""}>${_n}</label>`,
      oe = () =>
        `<div class="ax-box"><div class="ax-line">${on("h:hitMonsters", "Đánh quái", Lt.hunt.hitMonsters)}${on("h:hitPlayers", "Đánh người · Trả phí", Lt.hunt.hitPlayers && ri(H), !ri(H))}<span class="ax-lbl">${ri(H) ? "Add-on trả phí đang còn hạn" : "Đánh người cần kích hoạt thời gian Add-on trả phí"}</span></div></div>`,
      Xn = "",
      In = "",
      Bn = "";
    if (B === "skillset") {
      let Jt = prefs?.all?.() || {},
        hunt = Lt.hunt,
        _n = `<div class="a9-mode">${qn("h:atkMode", "priority", "Ưu tiên", hunt.atkMode)}${qn("h:atkMode", "cycle", "Luân phiên", hunt.atkMode)}</div>`,
        zn = (We, Cn) => {
          let je = hunt[We][Cn],
            ho = rt.get(je),
            hr = hunt[We + "On"][Cn],
            ul = I.list === We && I.i === Cn,
            Er = je ? ho?.name || `Kỹ năng ${je}` : "Chọn kỹ năng";
          return `<div class="a9-slot ${ul ? "selected" : ""} ${je ? "has" : "empty"} ${hr ? "" : "off"}" data-a9-slot="${We}:${Cn}"><button type="button" class="a9-slot-pick" data-x="skillselect:${We}:${Cn}" aria-pressed="${ul}" aria-label="${We === "atk" ? "Tấn công" : "Hỗ trợ"} ${Cn + 1}: ${a(Er)}" title="${a(Er)}"><span class="a9-number">${Cn + 1}</span>${
            je
              ? Dt(
                  ho?.icon ||
                    to({
                      id: je,
                    }),
                )
              : "<b>＋</b>"
          }</button><label class="a9-enable"><input type="checkbox" data-auto-on="${We}:${Cn}" ${je && hr ? "checked" : ""} ${je ? "" : "disabled"} aria-label="Dùng ${a(Er)}"></label><small class="a9-skill-name">${a(Er)}</small></div>`;
        },
        Vn = (We, Cn) =>
          `<section class="a9-group"><h4>${Cn}<small>${hunt[We].filter((je, ho) => je && hunt[We + "On"][ho]).length}/${hunt[We].length}</small></h4><div class="a9-slot-row ${We}">${hunt[We].map((je, ho) => zn(We, ho)).join("")}</div></section>`,
        list = I.list,
        Ne = I.i,
        Me = hunt[list][Ne],
        Mi = rt.get(Me),
        Ui = Me ? Mi?.name || `Kỹ năng ${Me}` : "Chưa chọn kỹ năng",
        Ve = `<section class="a9-detail" aria-label="Thiết lập ô đã chọn"><div class="a9-detail-name"><b>${list === "atk" ? "Tấn công" : "Hỗ trợ"} ${Ne + 1} · ${a(Ui)}</b><small>${list === "aid" ? "Tự kiểm tra điều kiện và hiệu lực buff" : "Xét thứ tự từ trái sang phải"}</small></div><label class="a9-delay">Giãn cách <input class="ax-num" type="number" min="0" max="3600" value="${hunt[list + "Gap"][Ne]}" data-auto-gap="${list}:${Ne}" ${Me ? "" : "disabled"} aria-label="Giãn cách ô ${Ne + 1}"> giây</label><div class="a9-edit"><button type="button" class="ac-btn" data-x="skillup:${list}:${Ne}" ${Ne ? "" : "disabled"} aria-label="Dời ô sang trái">←</button><button type="button" class="ac-btn" data-x="skilldown:${list}:${Ne}" ${Ne < hunt[list].length - 1 ? "" : "disabled"} aria-label="Dời ô sang phải">→</button><button type="button" class="ac-btn" data-x="pick:${list}:${Ne}">${Me ? "Đổi chiêu" : "Chọn chiêu"}</button><button type="button" class="ac-btn a9-clear" data-x="skillclear:${list}:${Ne}" ${Me ? "" : "disabled"}>Gỡ</button></div></section>`,
        $i = `<section class="a9-base"><h4>Chiêu vũ khí</h4><div>${Zt("baseSkill", 0, hunt.baseSkill)}${on("h:basicOn", "Dùng dự phòng", hunt.basicOn)}</div></section>`;
      Xn = `<div class="as-title a9-title"><h3>Cài đặt kỹ năng</h3><button type="button" class="ac-btn" data-x="skillbar">Lấy từ thanh kỹ năng</button></div><div class="as-tabs" role="tablist" aria-label="Nhóm kỹ năng">${[
        ["atk", "Tự động · 10 tấn công / 5 hỗ trợ"],
        ["manual", "Dùng chiêu bằng tay"],
      ]
        .map(
          ([We, Cn]) =>
            `<button type="button" role="tab" data-skilltab="${We}" aria-selected="${xt === We}" class="${xt === We ? "on" : ""}">${Cn}</button>`,
        )
        .join(
          "",
        )}</div><div class="as-page" data-skill-page="${xt}"><div class="a9-controls"><div>${on("h:hitMonsters", "Đánh quái", hunt.hitMonsters)}${on("h:hitPlayers", "Đánh người", hunt.hitPlayers && ri(H), !ri(H))}</div>${_n}<button type="button" class="ac-btn a9-import-mobile" data-x="skillbar">Lấy từ thanh kỹ năng</button></div>`;
      Xn +=
        xt === "manual"
          ? `<div class="as-manual"><details class="ax-manual" open><summary>Thiết lập khi dùng chiêu bằng tay</summary><div class="ax-box"><div class="ax-group"><small>Liên tục sử dụng</small><div class="ax-row">${Lt.repeat.map((We, Cn) => Zt("repeat", Cn, We)).join("")}</div></div></div>
        <div class="ax-box"><div class="ax-group"><small>Đánh khi không có mục tiêu</small><div class="ax-row">${Lt.ground.map((We, Cn) => Zt("ground", Cn, We)).join("")}</div></div></div>
        <div class="ax-box"><div class="ax-line">${on("p:aimLine", "Hiện đường kẻ định hướng", Jt.aimLine)}${on("p:oneTapLock", "Khóa mục tiêu 1 chạm", Jt.oneTapLock)}${on("p:rail", "Hiện gợi ý mục tiêu", Jt.rail === "arc")}</div>
        <div class="ax-line">${on("p:mode", "Khi dùng kỹ năng, di chuyển đến mục tiêu nếu ngoài tầm", Jt.mode !== "manual")}${on("p:ring", "Hiện tầm khi dùng kỹ năng", Jt.ring)}</div></div></details></div>`
          : `<div class="a9-board">${Vn("atk", "Chiêu thức tấn công")}<div class="a9-support">${Vn("aid", "Chiêu thức hỗ trợ")}${$i}</div>${Ve}<p class="a9-note">Chọn ô để đổi chiêu · ← → đổi thứ tự · 0 giây: theo hồi chiêu</p></div>`;
      Xn += "</div>";
      In =
        "10 ô tấn công, 5 ô hỗ trợ và chiêu vũ khí dự phòng. Ưu tiên xét từ trái sang phải; luân phiên chuyển ô sau khi game xác nhận xuất chiêu. Buff đang có sẽ được bỏ qua; chiêu hồi phục chỉ dùng khi đủ điều kiện. Thiết lập tự lưu theo nhân vật.";
      Bn = `<button type="button" class="ac-btn pri" data-x="hunt">${Ge ? "Dừng Auto" : "Bắt đầu Auto"}</button>`;
    } else if (B === "hunt") {
      let hunt = Lt.hunt;
      Xn =
        oe() +
        `<div class="ax-cols"><div class="ax-box"><div class="ax-group"><small>Kỹ năng tấn công</small><div class="ax-row">${hunt.atk.map((wn, _n) => Zt("atk", _n, wn)).join("")}</div></div></div>
        <div class="ax-box"><div class="ax-group"><small>Kỹ năng hỗ trợ</small><div class="ax-row">${hunt.aid.map((wn, _n) => Zt("aid", _n, wn)).join("")}</div></div></div></div>
        <p class="ax-sec">Di chuyển</p><div class="ax-box"><div class="ax-line">${qn("h:move", "chase", "Bám tiếp cận", hunt.move)}${qn("h:move", "all", "Toàn bản đồ", hunt.move)}${qn("h:move", "range", "Quanh phạm vi", hunt.move)}<input class="ax-num" type="number" min="100" max="9999" step="100" value="${hunt.range}" data-xn="h:range" aria-label="Phạm vi"></div></div>
        <p class="ax-sec">Phục hồi</p><div class="ax-box"><div class="ax-line"><span>Máu ${Lt.rec.hpOn ? `dưới ${Lt.rec.hp}%` : "tắt"} · Nội lực ${Lt.rec.mpOn ? `dưới ${Lt.rec.mp}%` : "tắt"}</span><button type="button" class="ac-btn" data-x="tab:rec">Thiết lập ở Hồi phục & Buff</button></div></div>
        <p class="ax-sec">Nhặt</p><div class="ax-box"><div class="ax-line">${on("h:gear", "Trang bị xanh", hunt.gear)}${on("h:gearAll", "Trang bị trắng", hunt.gearAll)}${on("h:item", "Thuốc, vật phẩm nhiệm vụ", hunt.item)}${on("h:itemAll", "Mọi vật phẩm", hunt.itemAll)}</div>
          <div class="ax-line">${on("h:near", "Nhặt gần", hunt.near)}${on("h:far", "Nhặt xa", hunt.far)}</div>
          <div class="ax-line"><span class="ax-lbl">Nhặt theo tên</span><input type="text" class="ax-num ax-list" data-xn="h:pickList" value="${a(hunt.pickList || "")}" placeholder="Tên, cách nhau dấu phẩy" maxlength="300"></div></div>`;
      Xn =
        '<div class="ax-box"><button type="button" class="ac-btn" data-x="tab:skillset">Thiết lập thứ tự và giãn cách kỹ năng</button></div>' +
        Xn;
      In =
        "Bấm Auto ở màn hình chính hoặc nút bên phải để bật, tắt. Chế độ Quanh phạm vi đánh quái quanh điểm bật Auto. Sau khi hồi sinh, Auto hồi máu rồi trở lại điểm đó.";
      Bn = `<button type="button" class="ac-btn pri" data-x="hunt">${Ge ? "Dừng" : "Bắt đầu"}</button>`;
    } else if (B === "rec") {
      let Jt = Lt.rec,
        buff = Lt.buff,
        point = Lt.safety.point,
        zn = (Ve, $i, We = "") =>
          `<section class="av5-section ${We}"><h4>${Ve}</h4>${$i}</section>`,
        Vn = (Ve) => a(rt.get(Ve)?.name || "Chọn kỹ năng"),
        re = zn(
          `${v5Glyph("retreat")} Rút lui khẩn cấp`,
          `${on("s:on", "Tự chạy tới điểm rút lui", Lt.safety.on)}<p class="av5-threshold">Khi máu dưới <b>10%</b></p><div class="v5-point">${point ? `Bản đồ ${point.map} · ${point.x}, ${point.y}` : "Chưa chọn điểm trên bản đồ"}</div><div class="v5-safety-actions"><button type="button" class="ac-btn" data-x="safetymap">Chọn trên bản đồ</button><button type="button" class="av5-link" data-x="safetyhere">Lấy vị trí hiện tại</button><button type="button" class="av5-link" data-x="safetycancel" ${lowHealthRetreat.active ? "" : "disabled"}>Dừng rút lui</button></div><p class="v5-note">Tạm ngừng đánh · Đến nơi dừng Auto.<br>Cùng bản đồ; điểm rút lui do bạn chọn.</p><p class="v5-note" data-safety-status role="status">${a(lowHealthRetreat.status)}</p>`,
          "av5-safety",
        ),
        Ne = zn(
          `${v5Glyph("rec")} Dược phẩm`,
          `${pn("r", "hp", "Máu dưới", Jt.hpOn, Jt.hp, xn("hpItem", Jt.hpItem, "Thuốc máu"))}<div class="ax-line"><span>Thuốc máu dự phòng</span>${xn("hpBackup", Jt.hpBackup, "Chọn thuốc")}</div>${pn("r", "mp", "Nội lực dưới", Jt.mpOn, Jt.mp, xn("mpItem", Jt.mpItem, "Thuốc nội lực"))}<div class="av5-rec-flags">${on("r:on", "Luôn bật hồi phục", Jt.on)}${on("r:sit", "Ngồi khi hết thuốc", Jt.sit)}${on("r:revive", "Tự hồi sinh khi Auto", Jt.revive)}</div>`,
        ),
        Me = zn(
          "Dùng lại khi hết hiệu lực",
          `<div class="ax-row av5-foods">${Jt.food.map((Ve, $i) => ln("food", $i, Ve, `Vật phẩm ${$i + 1}`)).join("")}</div>`,
        ),
        Mi = zn(
          `${v5Glyph("shield")} Buff tự động`,
          `${on("b:on", "Auto buff · Tự buff khi hết hiệu quả", buff.on)}<button type="button" class="av5-link" data-x="autohotkeys">Gán phím Auto</button><div class="ax-buffs">${buff.list.map((Ve, $i) => (Ve ? `<div class="ax-buff"><label class="av5-buff-enable"><input type="checkbox" data-buff-enable="${$i}" ${Ve && buff.enabled?.[$i] !== false ? "checked" : ""} ${Ve ? "" : "disabled"} aria-label="Dùng ${Vn(Ve)}"></label>${Zt("buff", $i, Ve)}<b>${Ve ? Vn(Ve) : "Thêm buff"}</b><label class="ax-ck sm"><input type="checkbox" data-xc="b:team.${$i}" ${buff.team[$i] ? "checked" : ""}>Tổ đội</label></div>` : "")).join("")}</div>${buff.list.includes(0) ? `<button class="av5-link" data-x="pick:buff:${buff.list.indexOf(0)}">+ Thêm buff</button>` : ""}<p class="v5-note">Chỉ tự buff khi đã bật Auto buff. Nạp lại bộ mặc định không tự bật.</p>`,
        ),
        Ui = zn(
          `${v5Glyph("heal")} Hồi máu bằng kỹ năng`,
          [
            ["heal", "healOn"],
            ["healAlt", "healAltOn"],
          ]
            .map(
              ([Ve, $i]) =>
                `<div class="av5-heal-row">${on("r:" + $i, "", Jt[$i] !== false)}${Zt(Ve, 0, Jt[Ve])}<b>${Vn(Jt[Ve])}</b><span>Máu dưới ${Jt.healPct}%</span></div>`,
            )
            .join("") +
            pn("r", "heal", "Ngưỡng máu chung", true, Jt.healPct, "", true) +
            `<div class="av5-heal-target"><span>Đối tượng</span>${qn("r:healTeam", "false", "Tự thân", String(Jt.healTeam))}${qn("r:healTeam", "true", "Tổ đội", String(Jt.healTeam))}</div><p class="v5-note">Tổ đội chỉ áp dụng với chiêu cho phép hồi phục đồng đội trong tầm.</p>`,
        );
      Xn = `<div class="av5-recovery-title"><h3>Hồi phục & Buff</h3>${Number(H.player.route) === 8 ? '<span>Nga Mi Kiếm · Auto9Yin</span><button type="button" class="av5-link" data-x="nmkreset">↶ Dùng bộ mặc định</button>' : ""}</div><div class="av5-recovery-grid"><div>${Ne}${re}${Me}</div><div>${Mi}${Ui}</div></div>`;
      In =
        "Tự lưu theo nhân vật · Chỉ bật kỹ năng đã học. Giữ các lựa chọn người chơi đã chỉnh.";
    } else if (B === "show") {
      let Jt = (wn, _n) =>
        `<section class="av5-section av5-visibility"><h4>${wn}</h4>${Uh.map(([zn, Vn, re], Ne) => (_n.includes(zn) ? `<label class="av5-switch-row"><span>${Vn}</span><input type="checkbox" data-xv="${zn}" ${Ht[Ne] === re ? "checked" : ""}></label>` : "")).join("")}</section>`;
      Xn =
        '<h3 class="av5-page-title">Hiển thị</h3>' +
        Jt("Nhân vật & đối tượng", ["near", "npc", "mon"]) +
        Jt("Hiệu ứng", ["fx", "orn", "dmg"]) +
        Jt("Thông tin trên đầu", ["names", "lifebars"]) +
        '<p class="v5-note">ⓘ Đồng đội và mục tiêu đang chọn luôn hiện. Lưu trên thiết bị này.</p>';
      In =
        "Ẩn bớt để nhẹ máy khi đông người. Đồng đội, mục tiêu đang chọn và đối thủ tỉ võ luôn hiện. Thiết lập này lưu trên thiết bị này.";
    } else {
      let events = Lt.events;
      Xn = `<h3>Auto / Chọn chức năng</h3><div class="ax-activity-state"><b>Auto</b>${qn("e:on", "true", "Bật", String(events.on))}${qn("e:on", "false", "Tắt", String(events.on))}</div>
        <div class="ax-cols"><div class="ax-stack">
          <div class="ax-box"><p class="ax-sec">Trồng cây</p>${on("e:fire", "Pháo hoa / Pháo chiến thắng", events.fire)}${on("e:seed", "Hạt giống", events.seed)}${on("e:small", "Bát Nhã nhỏ", events.small)}${on("e:big", "Bát Nhã lớn", events.big)}${on("e:buyWater", "Tự mua Lộ Thủy (99 cái)", events.buyWater)}${on("e:move", "Tự đến gần cây", events.move)}${on("e:fruit", "Nhặt túi trái cây sau Bát Nhã lớn (cấp 73)", events.fruit)}
            <p class="ad-help" data-plant-status role="status">${a(so.status())}</p></div>
          <div class="ax-box"><p class="ax-sec">Nhiệm vụ sư môn</p>${on("e:sumon", "Tự làm nhiệm vụ sư môn", events.sumon)}${
            events.sumon
              ? `<div class="ax-line">Loại nhiệm vụ ${Object.entries(d0)
                  .map(([wn, _n]) =>
                    qn("e:sumonTier", wn, _n, ex(events.sumonTier)),
                  )
                  .join("")}</div>`
              : ""
          }${events.sumon ? on("e:sumonCancel", "Hủy nhiệm vụ không phải đánh quái (mất 5 cống hiến)", events.sumonCancel) : ""}</div>
        </div><div class="ax-stack">
          <div class="ax-box"><p class="ax-sec">Vượt ải</p>${on("e:tk", "Tàng Kiếm", events.tk)}${on("e:th", "Thái Hư", events.th)}</div>
          <div class="ax-box"><p class="ax-sec">Báo danh chiến trường</p>${on("e:main", "Nhạn Môn Quan (15:30, 19:30 giờ server)", events.main)}
            <div class="ax-line"><span class="ax-lbl">Trận phụ</span>${qn("e:sub", "", "Không", events.sub)}${qn("e:sub", "village", "Nông Trang", events.sub)}${qn("e:sub", "resource", "Thảo Cốc", events.sub)}${qn("e:sub", "emplacement", "Pháo Đài", events.sub)}</div>
            <div class="ax-line">${qn("e:side", "song", "Tống", events.side)}${qn("e:side", "liao", "Liêu", events.side)}</div>
            <div class="ax-line">${qn("e:battle", "true", "Bật", String(events.battle))}${qn("e:battle", "false", "Tắt", String(events.battle))}</div></div>
        </div></div>`;
      In =
        "Trồng cây: tự gieo, chờ đồng hồ, tưới và thu; cần 3 Lộ Thủy cho Bát Nhã nhỏ, 7 cho cây lớn, dự trữ 5 cho Hạt giống. Bật Tự mua để bổ sung nước trước khi gieo. Sư môn: nhận, diệt quái Truy sát, trả ở chưởng môn. Vượt ải: vào ải trước; lư hương ải 4, kiếm ải 5, mê cung ải 6 cần tự làm. Báo danh giữ lịch và phe đã chọn; cần nhận quân hàm tuần này.";
    }
    let pe = "";
    if (sn && du.has(sn.list)) {
      let Jt = rp(sn.list)[sn.i],
        wn = sn.list !== "food",
        _n = new Set([
          ...(sn.list === "hpItem" ? [...xs, ...G0] : [...K0, ...Tp]),
        ]),
        zn = ls(
          {
            ...H,
          },
          "other",
        ).filter((Vn) => {
          let [re, Ne, Me] = Vn.value.split(",").map(Number);
          return wn
            ? re === 1 && Ne === 0 && _n.has(Me)
            : !(re === 1 && Ne === 0 && (xs.includes(Me) || K0.includes(Me)));
        });
      pe =
        `<div class="ac-pick" role="dialog" aria-label="Chọn vật phẩm"><h3>${wn ? (sn.list === "hpItem" ? "Chọn thuốc máu" : "Chọn thuốc nội lực") : "Chọn vật phẩm dùng lại khi hết hiệu lực"}</h3>` +
        (zn.length
          ? `<div class="ac-opts">${zn.map((Vn) => `<button type="button" data-x="set:${Vn.value}" class="${Vn.value === Jt ? "on" : ""}" data-itip="${Vn.value}"><span class="ac-ico">${Dt(Vn.icon)}</span><span>${a(Vn.name)}<small>Số lượng ${Vn.count}</small></span></button>`).join("")}</div>`
          : `<p class="ac-none">${wn ? "Hành trang không có thuốc loại này." : "Hành trang không có vật phẩm dùng được."}</p>`) +
        `<div class="ac-pick-foot"><button type="button" data-x="set:" ${Jt ? "" : "disabled"}>${wn ? "Tự chọn loại mạnh nhất" : "Hủy thiết lập"}</button><button type="button" data-x="back">Quay lại</button></div></div>`;
    } else if (sn) {
      let Jt = rp(sn.list)[sn.i],
        wn = S3.has(sn.list),
        _n = (zn) => {
          let Vn = Li(zn.value);
          return wn ? !Vn?.attack && zn.value !== 20 : !!Vn?.attack;
        };
      pe = `<div class="ac-pick" role="dialog" aria-label="Chọn kỹ năng"><h3>${wn ? "Chọn kỹ năng hỗ trợ" : "Chọn kỹ năng tấn công"}</h3><div class="ac-opts">${
        [...rt.values()]
          .filter(
            (zn) =>
              (sn.list === "baseSkill" || zn.value !== H.basicSkill) && _n(zn),
          )
          .map(
            (zn) =>
              `<button type="button" data-x="set:${zn.value}" class="${zn.value === Jt ? "on" : ""}"><span class="ac-ico">${Dt(zn.icon)}</span><span>${a(zn.name)}</span></button>`,
          )
          .join("") || ""
      }</div>
        <div class="ac-pick-foot"><button type="button" data-x="set:0" ${Jt ? "" : "disabled"}>Hủy thiết lập</button><button type="button" data-x="back">Quay lại</button></div></div>`;
    }
    let wi = X.querySelector(".ax"),
      pi =
        (wi?.dataset.xtab === B && wi.querySelector(".v5-scroll")?.scrollTop) ||
        0;
    if (questRunning()) {
      In =
        "Auto nhiệm vụ đang chạy. Bắt đầu Auto khác sẽ tắt Auto nhiệm vụ. " +
        In;
    }
    let Ki = X.querySelector(".as-page");
    if (Ki) {
      A[Ki.dataset.skillPage] = Ki.scrollTop;
    }
    X.innerHTML = `<nav class="ad-side">${G}</nav><div class="ac ax" data-xtab="${B}"><div class="v5-scroll">${Xn}</div><div class="ac-foot"><p class="ad-help" ${B === "skillset" ? `data-full-help="${a(In)}"` : ""}>${B === "skillset" ? "Tự lưu theo nhân vật · 0 giây: theo hồi chiêu" : In}</p>${Bn}<button type="button" class="ac-btn" data-x="close">Đóng</button></div>${pe}</div>`;
    let Gn = X.querySelector(".as-page");
    if (Gn) {
      Gn.scrollTop = A[xt] || 0;
    }
    if (pi) {
      X.querySelector(".v5-scroll").scrollTop = pi;
    }
  }
  function cu() {
    let H = [
      [12, 80],
      [28, 44],
      [50, 22],
      [72, 44],
      [88, 80],
    ];
    return Lt.ext
      .map((G, rt) => {
        let pt = typeof G == "number" && G ? Li(G) : null,
          [mt, Ht, qt] = typeof G == "string" ? G.split(",").map(Number) : [],
          Dt = pt ? to(pt) : typeof G == "string" ? Ti(mt, Ht, qt) : "";
        return `<button type="button" class="${G ? "has" : ""} ${An === rt ? "on" : ""}" data-xs="${rt}" style="left:calc(30px + (100% - 60px) * ${(H[rt][0] - 12) / 76});top:${H[rt][1]}%" aria-label="Phím tắt mở rộng ${rt + 1}">${Dt ? `<img src="${Dt}" alt="">` : rt + 1}</button>`;
      })
      .join("");
  }
  function B3(H, G, rt, pt) {
    let mt = cu();
    X.innerHTML = `<nav class="ad-side">${G}</nav>
      <div class="ad-mid"><div class="ad-sub">${[
        ["skill", "Kỹ năng"],
        ["equip", "Trang bị"],
        ["other", "Khác"],
      ]
        .map(
          ([Ht, qt]) =>
            `<button type="button" data-sub="${Ht}" class="${j === Ht ? "on" : ""}">${qt}</button>`,
        )
        .join("")}</div>
        <div class="ad-grid">${rt}</div>
        <div class="ad-pager"><button type="button" data-lp="0">Làm mới</button><button type="button" data-lp="-1" ${F ? "" : "disabled"}>Trang trước</button><button type="button" data-lp="1" ${F + 1 < pt ? "" : "disabled"}>Trang sau</button></div></div>
      <div class="ad-right"><div class="ax-wheel">${mt}</div>
        <p class="ad-help">1. Chọn một ô bên trên, khi có vòng sáng thì bắt đầu thiết lập.<br>2. Nhấn 2 lần vào vật phẩm hoặc kỹ năng để đưa vào ô đang chọn.<br>3. Nhấn 2 lần vào ô để bỏ thiết lập. Ô đã đặt hiện ở màn hình chính.</p></div>`;
  }
  X.addEventListener("click", (H) => {
    let G = H.target.closest("[data-skilltab]");
    if (G) {
      xt = ["atk", "aid", "manual"].includes(G.dataset.skilltab)
        ? G.dataset.skilltab
        : "atk";
      et = "";
      ci();
    }
  });
  X.addEventListener("click", (H) => {
    let G = H.target.closest("[data-x],[data-xs]");
    if (!G) return;
    gt();
    if (G.dataset.xs !== void 0) {
      let Ht = Number(G.dataset.xs);
      if (lp("xs" + Ht)) {
        Lt.ext[Ht] = 0;
        Xt();
      } else {
        if (An === Ht) {
          O = "";
        }
        An = Ht;
        et = "";
      }
      ci();
      return;
    }
    let [rt, pt, mt] = G.dataset.x.split(":");
    if (rt === "paid") {
      P.open();
      return;
    }
    if (rt === "close") {
      Q.hidden = true;
      sn = null;
      return;
    }
    if (rt === "automodal") {
      ro(pt);
      return;
    }
    if (rt === "hunt") Ge ? Se() : xe();
    else if (rt === "nmkreset")
      (seedNmk(Lt, getState(), true),
        Xt(),
        toast("Đã khôi phục các chiêu Nga Mi Kiếm đã học"));
    else if (rt === "autohotkeys") ((Q.hidden = true), keys?.()?.open("auto"));
    else if (rt === "safetyhere") {
      let Ht = getState()?.player;
      if (Ht) {
        ii({
          map: Ht.map,
          x: Ht.fx ?? Ht.x,
          y: Ht.fy ?? Ht.y,
        });
      }
    } else if (rt === "safetymap") {
      Q.hidden = true;
      pickRetreatPoint();
      return;
    } else if (rt === "safetycancel") lowHealthRetreat.interrupt();
    else if (rt === "tab")
      ((B = pt),
        (sn = null),
        (tt = null),
        (Y = null),
        (R = null),
        (dt = -1),
        (U = null));
    else if (rt === "skillselect")
      ["atk", "aid"].includes(pt) &&
        Number.isInteger(Number(mt)) &&
        Number(mt) >= 0 &&
        Number(mt) < Lt.hunt[pt].length &&
        ((I = {
          list: pt,
          i: Number(mt),
        }),
        (sn = Lt.hunt[pt][Number(mt)]
          ? null
          : {
              list: pt,
              i: Number(mt),
            }));
    else if (rt === "skillclear")
      ["atk", "aid"].includes(pt) &&
        Number.isInteger(Number(mt)) &&
        Number(mt) >= 0 &&
        Number(mt) < Lt.hunt[pt].length &&
        ((Lt.hunt[pt][Number(mt)] = 0), Xt());
    else if (rt === "pick")
      sn = {
        list: pt,
        i: Number(mt),
      };
    else if (rt === "back") sn = null;
    else if (rt === "skillup" || rt === "skilldown") {
      let Ht = Number(mt),
        qt = Ht + (rt === "skillup" ? -1 : 1);
      if (["atk", "aid"].includes(pt) && qt >= 0 && qt < Lt.hunt[pt].length) {
        for (let Dt of [pt, pt + "On", pt + "Gap"])
          [Lt.hunt[Dt][Ht], Lt.hunt[Dt][qt]] = [
            Lt.hunt[Dt][qt],
            Lt.hunt[Dt][Ht],
          ];
        I = {
          list: pt,
          i: qt,
        };
        Xt();
      }
    } else if (rt === "skillbar") {
      let Ht = [
        ...new Set(
          (getState()?.player?.hotbar || []).filter(
            (qt) =>
              typeof qt == "number" &&
              qt !== getState()?.basicSkill &&
              Li(qt)?.attack,
          ),
        ),
      ].slice(0, 10);
      if (Ht.length) {
        Object.assign(
          Lt.hunt,
          nx({
            ...Lt.hunt,
            atk: Ht,
            atkOn: void 0,
            atkGap: void 0,
          }),
        );
        Xt();
        toast(`Đã lấy ${Ht.length} chiêu từ thanh kỹ năng`);
      } else {
        toast("Thanh kỹ năng chưa có chiêu tấn công đã học");
      }
    } else if (rt === "set" && sn) {
      let Ht = rp(sn.list),
        qt = du.has(sn.list),
        Dt = qt ? String(pt || "") : Number(pt);
      if (sn.list === "baseSkill") Lt.hunt.baseSkill = Dt;
      else if (
        sn.list === "hpItem" ||
        sn.list === "hpBackup" ||
        sn.list === "mpItem" ||
        sn.list === "heal" ||
        sn.list === "healAlt"
      ) {
        let list = sn.list;
        Lt.rec[list] = Dt;
      } else
        (Dt &&
          Ht.forEach((Zt, ln) => {
            if (Zt === Dt) {
              Ht[ln] = qt ? "" : 0;
              if (sn.list === "food") {
                Lt.rec.foodState[ln] = "";
              }
            }
          }),
          (Ht[sn.i] = Dt),
          sn.list === "food" && (Lt.rec.foodState[sn.i] = ""));
      if (["buff", "heal", "healAlt"].includes(sn.list)) {
        Lt.nmkCustom = true;
      }
      sn = null;
      Xt();
    } else if (rt === "step") {
      let [Ht, qt] = pt.split("."),
        Dt = Ht === "r" ? Lt.rec : Lt.hunt,
        Zt = qt === "heal" ? "healPct" : qt;
      Dt[Zt] = Math.max(5, Math.min(95, Dt[Zt] + Number(mt)));
      Xt();
    }
    et = "";
    ci();
  });
  X.addEventListener("change", (H) => {
    let target = H.target,
      dataset = target.dataset;
    if (dataset.xv) {
      let qt = view(),
        Dt = Uh.find(([Zt]) => Zt === dataset.xv);
      if (
        qt?.toggleOthers &&
        Dt &&
        !!qt.othersHidden(dataset.xv) != (target.checked === Dt[2])
      ) {
        qt.toggleOthers(dataset.xv);
      }
      et = "";
      ci();
      return;
    }
    if (dataset.buffEnable !== void 0) {
      gt();
      Lt.buff.enabled ||= Array(s0).fill(true);
      Lt.buff.enabled[Number(dataset.buffEnable)] = target.checked;
      Lt.nmkCustom = true;
      Xt();
      ci();
      return;
    }
    if (dataset.autoOn || dataset.autoGap) {
      gt();
      let [qt, Dt] = (dataset.autoOn || dataset.autoGap).split(":"),
        Zt = Number(Dt);
      if (
        ["atk", "aid"].includes(qt) &&
        Number.isInteger(Zt) &&
        Zt >= 0 &&
        Zt < Lt.hunt[qt].length
      ) {
        if (dataset.autoOn) {
          Lt.hunt[qt + "On"][Zt] = target.checked;
        } else {
          Lt.hunt[qt + "Gap"][Zt] = Math.max(
            0,
            Math.min(3600, Number(target.value) || 0),
          );
        }
        Xt();
        et = "";
        ci();
      }
      return;
    }
    if (!dataset.xc && !dataset.xr && !dataset.xn) return;
    gt();
    let [pt, mt] = (dataset.xc || dataset.xr || dataset.xn).split(":");
    if (pt === "b" && mt.startsWith("team.")) {
      Lt.nmkCustom = true;
      Lt.buff.team[Number(mt.slice(5))] = target.checked;
      Xt();
      et = "";
      ci();
      return;
    }
    if (
      pt === "b" ||
      (pt === "r" && ["heal", "healTeam", "healOn", "healAltOn"].includes(mt))
    ) {
      Lt.nmkCustom = true;
    }
    let Ht = pt === "r" && mt === "heal" ? "healPct" : mt;
    if (pt === "b" && Ht === "on") {
      Lt.buff.userSet = true;
    }
    if (pt === "p") {
      let checked = target.checked;
      prefs?.set(
        Ht,
        Ht === "rail"
          ? checked
            ? "arc"
            : "off"
          : Ht === "mode"
            ? checked
              ? "auto"
              : "manual"
            : checked,
      );
    } else {
      let qt =
        pt === "h"
          ? Lt.hunt
          : pt === "r"
            ? Lt.rec
            : pt === "b"
              ? Lt.buff
              : pt === "s"
                ? Lt.safety
                : Lt.events;
      if (dataset.xc) {
        if (
          pt === "h" &&
          Ht === "hitPlayers" &&
          target.checked &&
          !ri(getState())
        ) {
          target.checked = false;
          toast("Đánh người cần Add-on trả phí còn hạn");
          return;
        }
        let Dt = {
            ...qt,
            [Ht]: target.checked,
            on: true,
          },
          Zt =
            Ht === "sumon" || Ht === "thuong"
              ? Ht
              : Ht === "tk" || Ht === "th"
                ? "dungeon"
                : Ht === "on"
                  ? wa(Dt)
                  : "";
        if (pt === "e" && target.checked && Jb(Zt, Dt) && !ri(getState())) {
          target.checked = false;
          P.open();
          return;
        }
        qt[Ht] = target.checked;
        if (pt === "e" && target.checked && cc[Ht] && !qt.on) {
          qt.on = true;
          toast("Hoạt động: đã Bật");
        }
      } else
        dataset.xr
          ? (qt[Ht] =
              target.value === "true"
                ? true
                : target.value === "false"
                  ? false
                  : target.value)
          : (qt[Ht] =
              Ht === "pickList"
                ? String(target.value || "").slice(0, 300)
                : Ht === "range"
                  ? Math.max(100, Math.min(9999, Number(target.value) || 2e3))
                  : Number(target.value));
      if (pt === "e") {
        let Dt = l0.includes(Ht)
          ? "plant"
          : Ht === "sumon"
            ? "sumon"
            : Ht === "thuong"
              ? "thuong"
              : Ht === "tk" || Ht === "th"
                ? "dungeon"
                : Ht === "battle"
                  ? "battle"
                  : "";
        if ((Dt && qt[Ht]) || (Ht === "on" && qt.on)) {
          go(Dt || wa(qt) || Lt.autoKind || "sumon", {
            ...qt,
          });
        } else {
          if (Ht === "on" && !qt.on) {
            Se(false);
          }
        }
      }
      Xt();
    }
    et = "";
    ci();
  });
  X.addEventListener("input", (H) => {
    if (H.target.matches(".ax-range")) {
      let G = H.target.parentElement.querySelector(".ax-pc");
      if (G) {
        G.textContent = `${H.target.value}%`;
      }
    }
  });
  let sp = {
      k: "",
      at: 0,
    },
    lp = (H) => {
      let G = Date.now(),
        rt = sp.k === H && G - sp.at < 450;
      sp = rt
        ? {
            k: "",
            at: 0,
          }
        : {
            k: H,
            at: G,
          };
      return rt;
    };
  function ls(H, G = j) {
    if (G === "skill")
      return H.skills
        .filter(
          (pt) =>
            pt.id !== H.basicSkill && pt.bar !== false && pt.s.type !== "3",
        )
        .map((pt) => ({
          value: pt.id,
          id: "s" + pt.id,
          name: text(pt.s.name),
          icon: to(pt),
          lv: pt.lv,
          note: `Cấp ${pt.lv} · ${pt.attack ? "Tấn công" : "Hỗ trợ"}`,
        }));
    let rt = new Map();
    for (let pt of H.inventory) {
      let mt = !!pt.slot;
      if ((G === "equip") !== mt) continue;
      let Ht = `${pt.g},${pt.d},${pt.p}${pt.slot === "book" ? `#${pt.idx}` : ""}`,
        qt = rt.get(Ht);
      if (qt) {
        qt.count += pt.n || 1;
      } else {
        rt.set(Ht, {
          value: Ht,
          id: "i" + Ht,
          name: text(pt.name),
          icon: Ti(pt.g, pt.d, pt.p),
          count: pt.n || 1,
          note: pt.slot === "book" ? "Mật tịch" : mt ? "Trang bị" : "",
        });
      }
    }
    return [...rt.values()];
  }
  function L3(H) {
    let G = new Map(),
      rt = [H.equipment?.book1, H.equipment?.book2].filter(Boolean);
    for (let pt of [
      ...rt,
      ...(H.inventory || []).filter((mt) => mt.slot === "book"),
    ]) {
      let mt = `${pt.g},${pt.d},${pt.p}#${pt.idx}`,
        Ht = pt.book?.level ?? pt.lv,
        qt = rt.includes(pt);
      G.set(mt, {
        value: mt,
        name: text(pt.name),
        icon: Ti(pt.g, pt.d, pt.p),
        note: [Ht ? `Cấp ${Ht}` : "", qt ? "đang mang" : ""]
          .filter(Boolean)
          .join(", "),
      });
    }
    return G;
  }
  let N3 = (H, G) =>
    H.get(G) ||
    [...H.values()].find((rt) => rt.value.split("#")[0] === G) ||
    null;
  function j3(H, G) {
    let rt = Ot || At(H),
      pt = document.documentElement.dataset.input === "mouse",
      mt = pt ? keys?.() : null,
      Ht = new Map(
        ls(
          {
            ...H,
          },
          "skill",
        ).map((Gn) => [Gn.value, Gn]),
      ),
      qt = new Map();
    for (let Gn of [
      ...Object.values(H.equipment || {}),
      ...(H.inventory || []),
    ])
      Gn && !qt.has(Qi(Gn)) && qt.set(Qi(Gn), Gn);
    let Dt = (Gn) => mt?.keyFor(`gear${Gn}`) || "",
      Zt = !pt && document.documentElement.dataset.layout === "phone-portrait",
      ln = Yt(H, rt),
      [xn, pn] = Ct(H, pc, a0),
      on = xn / Kr;
    if (nt < 0) {
      nt = Math.max(0, ln);
    }
    if (nt >= xn) {
      nt = 0;
    }
    if (Z >= on) {
      Z = on - 1;
    }
    let qn = JSON.stringify([
      "gear",
      rt,
      Z,
      xn,
      pn,
      Zt && nt,
      R,
      dt,
      U,
      pt,
      Object.values(H.equipment || {}).map(Qi),
      [...qt.keys()],
      [...Ht.keys()],
      rt.map((Gn, Jt) => Dt(Jt)),
    ]);
    if (qn === et) return;
    et = qn;
    let oe = (Gn) =>
        Gn
          ? `<img src="${Gn}" alt="" onerror="this.style.visibility='hidden'">`
          : "",
      Xn = (Gn) =>
        qt.has(Gn) ? text(qt.get(Gn).name) : "Không còn trong hành trang",
      In = (Gn) => {
        if (typeof Gn == "number") {
          let zn = Ht.get(Gn);
          return {
            cls: "sk",
            name: zn?.name || `Kỹ năng ${Gn}`,
            icon:
              zn?.icon ||
              to({
                id: Gn,
              }),
          };
        }
        let [Jt, wn, _n] = Gn.split(",").map(Number);
        return {
          cls: "it",
          name: qt.has(Gn)
            ? text(qt.get(Gn).name)
            : "Vật phẩm không còn trong hành trang",
          icon: Ti(Jt, wn, _n),
        };
      },
      Bn = (
        Zt
          ? [nt]
          : Array.from(
              {
                length: Kr,
              },
              (Gn, Jt) => Z * Kr + Jt,
            )
      )
        .map((Gn) => {
          let Jt = rt[Gn],
            wn = new Set(nn(H, Jt).map(([Me]) => Me)),
            _n = Object.keys(Jt.gear).length > 0 && !wn.size,
            zn = ([Me, Mi], Ui = "") => {
              let Ve = Jt.gear[Me];
              if (!Ve)
                return `<button type="button" class="ag-sl ${Ui}" data-gslot="${Gn}:${Me}" title="${Mi}: chọn trang bị" aria-label="Bộ ${Gn + 1}, ${Mi}: trống"><small>${Me === "book2" ? "Phụ" : Mi.replace(" ", "<br>")}</small></button>`;
              let [$i, We, Cn] = Ve.split(",").map(Number),
                je = a(Xn(Ve));
              return `<button type="button" class="ag-sl has ${Ui} ${wn.has(Me) ? (qt.has(Ve) ? "" : "miss") : "worn"}" data-gslot="${Gn}:${Me}" ${qt.has(Ve) ? `data-itip="${Ve}"` : `title="${Mi}: ${je}"`} aria-label="Bộ ${Gn + 1}, ${Mi}: ${je}${wn.has(Me) ? "" : " (đang mặc)"}">${oe(Ti($i, We, Cn))}</button>`;
            },
            Vn = Jt.use
              .map((Me, Mi) => {
                if (!Me)
                  return `<button type="button" class="ag-use" data-guse="${Gn}:${Mi}" title="Chọn kỹ năng hoặc vật phẩm" aria-label="Bộ ${Gn + 1}, ô ${Mi + 1}: trống">+</button>`;
                let Ui = In(Me);
                return `<button type="button" class="ag-use ${Ui.cls}" data-guse="${Gn}:${Mi}" ${Ui.cls === "it" && qt.has(Me) ? `data-itip="${Me}"` : `title="${a(Ui.name)}"`} aria-label="Bộ ${Gn + 1}, ô ${Mi + 1}: ${a(Ui.name)}">${oe(Ui.icon)}</button>`;
              })
              .join(""),
            re = pt
              ? `<span class="ag-fill"></span><button type="button" class="ag-key ${dt === Gn ? "rec" : Dt(Gn) ? "" : "none"}" data-gkey="${Gn}" title="Phím thay sang Bộ ${Gn + 1}">${dt === Gn ? "Nhấn phím…" : a(Dt(Gn)) || "Đặt phím"}</button>`
              : "",
            Ne =
              U?.set === Gn
                ? `<div class="ag-conf" role="alertdialog"><p>Phím <b>${a(U.key)}</b> đang là “${a(U.label)}”. Đổi sang Bộ ${Gn + 1}?</p><div><button type="button" class="ac-btn pri" data-gconf="1">Đổi</button><button type="button" class="ac-btn" data-gconf="0">Hủy</button></div></div>`
                : "";
          return `<div class="ag-col ${_n ? "worn" : ""}"><div class="ag-hd"><b>Bộ ${Gn + 1}</b>${_n ? "<i>Đang mặc</i>" : ""}${re}</div>
        <button type="button" class="ag-take" data-gcap="${Gn}">Lấy trang bị đang mặc</button>
        <div class="ag-grid">${r0
          .slice(0, 6)
          .map((Me) => zn(Me))
          .join(
            "",
          )}</div><div class="av5-gear-pair">${zn(r0[6])}${zn(r0[7])}</div>
        <span class="ag-sec">Kỹ năng và vật phẩm</span><div class="ag-uses">${Vn}</div><button type="button" class="ac-btn pri av5-wear" data-gwear="${Gn}">Mặc bộ</button>${Ne}</div>`;
        })
        .join(""),
      pe = "";
    if (R) {
      let Gn = rt[R.set],
        Jt = R.kind === "gear",
        wn = Jt ? r0.find((Vn) => Vn[0] === R.key)[1] : `ô ${R.key + 1}`,
        _n = Jt ? Gn.gear[R.key] || "" : Gn.use[R.key],
        zn = Jt
          ? [...qt.values()]
              .filter((Vn) => y8(R.key, Vn))
              .map((Vn) => ({
                v: "g:" + Qi(Vn),
                tip: Qi(Vn),
                on: Qi(Vn) === _n,
                name: text(Vn.name),
                icon: Ti(Vn.g, Vn.d, Vn.p),
              }))
          : [...Ht.values()]
              .map((Vn) => ({
                v: "s:" + Vn.value,
                on: Vn.value === _n,
                name: Vn.name,
                icon: Vn.icon,
              }))
              .concat(
                ls(
                  {
                    ...H,
                  },
                  "other",
                ).map((Vn) => ({
                  v: "i:" + Vn.value,
                  tip: Vn.value,
                  on: Vn.value === _n,
                  name: Vn.name,
                  icon: Vn.icon,
                })),
              );
      pe =
        `<div class="ac-pick" role="dialog" aria-label="Chọn"><h3>Bộ ${R.set + 1} · ${wn}: ${Jt ? "chọn trang bị" : "chọn kỹ năng hoặc vật phẩm"}</h3>${Jt && R.key.startsWith("book") ? kt() : ""}` +
        (zn.length
          ? `<div class="ac-opts">${zn.map((Vn) => `<button type="button" data-gv="${a(Vn.v)}" class="${Vn.on ? "on" : ""}" ${Vn.tip ? `data-itip="${Vn.tip}"` : ""} ${Jt && R.key.startsWith("book") ? 'data-itip-tap="Chọn"' : ""}><span class="ac-ico">${oe(Vn.icon)}</span><span>${a(Vn.name)}</span></button>`).join("")}</div>`
          : `<p class="ac-none">${Jt ? "Không có trang bị hợp ô này trên người hay trong hành trang." : "Chưa có kỹ năng hay vật phẩm dùng được."}</p>`) +
        `<div class="ac-pick-foot"><button type="button" data-gv="" ${_n ? "" : "disabled"}>Hủy thiết lập</button><button type="button" data-gback>Quay lại</button></div></div>`;
    }
    let wi = `<div class="ag-sets av5-all-sets" role="tablist">${rt.map((Gn, Jt) => `<button type="button" role="tab" data-gfocus="${Jt}" class="${(Zt ? Jt === nt : Math.floor(Jt / Kr) === Z) ? "sel" : ""} ${Jt === ln ? "worn" : ""}" aria-selected="${Zt ? Jt === nt : Math.floor(Jt / Kr) === Z}">Bộ ${Jt + 1}${Jt === ln ? "<small>Đang mặc</small>" : ""}</button>`).join("")}</div>`;
    X.innerHTML = `<nav class="ad-side">${G}</nav><div class="ac ag ${Zt ? "one" : ""}">${wi}<div class="ag-cols">${Bn}</div>
      <div class="ac-foot"><p class="ad-help">1. Chạm vào ô để chọn trang bị, mật tịch, kỹ năng, vật phẩm hoặc hủy thiết lập.<br>
        2. Dùng nút thay đồ ở màn hình chính${pt ? " hoặc phím của bộ" : ""} để thay đồ.<br>
        3. Món không còn trên người hay trong hành trang sẽ tự bị bỏ khỏi bộ.</p>
        ${Zt ? "" : `<div class="ag-pager"><button type="button" data-gpg="-1" ${Z ? "" : "disabled"} aria-label="Trang trước">‹</button><b>${Z + 1} / ${on}</b><button type="button" data-gpg="1" ${Z + 1 < on ? "" : "disabled"} aria-label="Trang sau">›</button></div>`}<button type="button" class="ac-btn" data-x="close">Đóng</button></div>${pe}</div>`;
    let pi = X.querySelector(".ad-side"),
      Ki = pi?.querySelector(".on");
    if (Ki && pi.scrollWidth > pi.clientWidth) {
      let Gn = pi.getBoundingClientRect(),
        Jt = Ki.getBoundingClientRect();
      pi.scrollLeft += Jt.left - Gn.left - (Gn.width - Jt.width) / 2;
    }
  }
  function E3(H, G) {
    let rt = tt || Bt(H),
      pt = new Map(
        ls(
          {
            ...H,
          },
          "skill",
        ).map((on) => [on.value, on]),
      ),
      mt = L3(H),
      Ht = !!tt && JSON.stringify(rt) !== JSON.stringify(Bt(H)),
      [qt, Dt] = Ct(H, g8, s2),
      Zt = JSON.stringify([
        "combo",
        rt,
        qt,
        Dt,
        Y,
        Ht,
        [...pt.keys()],
        [...mt.keys()],
      ]);
    if (Zt === et) return;
    et = Zt;
    let ln = (on, qn) =>
        on
          ? `<img src="${on}" alt="" onerror="this.style.visibility='hidden'">`
          : qn
            ? "+"
            : "",
      xn = rt
        .slice(0, qt)
        .map((on, qn) => {
          if (qn >= Dt)
            return `<button type="button" class="ac-card lock" data-x="tab:paid" aria-label="Ô ${qn + 1}: cần Add-on trả phí"><span class="ac-ico">${b8}</span><span><b>Ô ${qn + 1}</b><small>Cần Add-on trả phí</small></span></button>`;
          let oe = on.skill ? pt.get(on.skill) : null,
            Xn = on.book ? N3(mt, on.book) : null,
            In = on.skill ? oe?.name || `Kỹ năng ${on.skill}` : "Chọn kỹ năng",
            Bn = on.book
              ? Xn?.name || "Mật tịch không còn trong hành trang"
              : "Chọn mật tịch";
          return `<div class="ac-card ${on.skill || on.book ? "" : "empty"}"><span class="av5-combo-number">${qn + 1}</span><button type="button" class="ac-sk ${on.skill ? "" : "empty"}" data-acp="${qn}" data-half="skill" aria-label="Ô ${qn + 1}: ${a(In)}"><span class="ac-ico">${ln(oe?.icon, !on.skill)}</span><b>${a(In)}</b></button><span class="av5-combo-arrow">→</span><button type="button" class="ac-bk ${on.book ? "" : "empty"}" data-acp="${qn}" data-half="book" ${on.book ? `data-itip="${on.book}"` : ""} aria-label="Ô ${qn + 1}: ${a(Bn)}"><span class="ac-ico">${ln(Xn?.icon, !on.book)}</span><small>${a(Bn)}</small></button></div>`;
        })
        .join(""),
      pn = "";
    if (Y) {
      let on = Y.half === "skill" ? [...pt.values()] : [...mt.values()],
        qn = rt[Y.slot][Y.half];
      pn =
        `<div class="ac-pick" role="dialog" aria-label="Chọn"><h3>Ô ${Y.slot + 1}: ${Y.half === "skill" ? "chọn kỹ năng" : "chọn mật tịch"}</h3>${Y.half === "book" ? kt() : ""}` +
        (on.length
          ? `<div class="ac-opts">${on.map((oe) => `<button type="button" data-acv="${a(String(oe.value))}" class="${oe.value === qn ? "on" : ""}" ${Y.half === "book" ? `data-itip="${oe.value}" data-itip-tap="Chọn"` : ""}><span class="ac-ico">${ln(oe.icon)}</span><span>${a(oe.name)}${oe.note ? `<small>${a(oe.note)}</small>` : ""}</span></button>`).join("")}</div>`
          : `<p class="ac-none">${Y.half === "skill" ? "Chưa học kỹ năng nào dùng được." : "Chưa có mật tịch nào trong hành trang."}</p>`) +
        `<div class="ac-pick-foot"><button type="button" data-acv="" ${qn ? "" : "disabled"}>Hủy thiết lập</button><button type="button" data-acback>Quay lại</button></div></div>`;
    }
    X.innerHTML = `<nav class="ad-side">${G}</nav><div class="ac"><div class="ac-grid">${xn}</div>
      <div class="ac-foot"><p class="ad-help">1. Chạm vào kỹ năng hoặc mật tịch của một ô để chọn, hoặc hủy thiết lập của ô đó.<br>
        2. Kết hợp mật tịch: dùng kỹ năng trong thiết lập sẽ trang bị mật tịch tương ứng.</p>
        <button type="button" class="ac-btn pri" data-acsave ${Ht ? "" : "disabled"}>Lưu lại</button><button type="button" class="ac-btn" data-acclose>Đóng</button></div>${pn}</div>`;
  }
  let dp = (H, G) => {
    let rt = resolveHotbarSlot(H, G);
    return rt ? (rt.kind === "skill" ? "s" + rt.skill.id : "i" + rt.ref) : "";
  };
  function ci() {
    q3();
    H3();
  }
  function H3() {
    if (Q.hidden) return;
    let H = getState()?.player,
      G = Q.querySelector(".av5-player");
    if (G) {
      G.textContent = H ? `${text(H.name)} · Cấp ${H.level ?? H.lv ?? ""}` : "";
    }
    let rt = X.querySelector(":scope > .ac"),
      pt = X.querySelector(":scope > .ap");
    for (let mt of X.querySelectorAll(".ac-pick"))
      mt.querySelector(".av5-picker-search") ||
        mt
          .querySelector("h3")
          ?.insertAdjacentHTML(
            "afterend",
            '<input class="av5-picker-search" type="search" placeholder="Tìm trong danh sách…" aria-label="Tìm trong danh sách">',
          );
    if (rt && B === "swap") {
      let mt = ri(getState()),
        Ht = rt.querySelector(".av5-paid-notice");
      if (!mt && !Ht) {
        Ht = document.createElement("div");
        Ht.className = "av5-paid-notice";
        Ht.innerHTML =
          '🔒 Thay đồ nhanh cần Add-on trả phí còn hạn. <button class="av5-link" data-x="paid">Kích hoạt gói</button>';
        rt.prepend(Ht);
      } else {
        if (mt) {
          Ht?.remove();
        }
      }
      for (let qt of rt.querySelectorAll(
        "[data-gcap],[data-gslot],[data-guse],[data-gwear],[data-gkey]",
      ))
        !mt && !qt.disabled
          ? ((qt.dataset.paidLocked = "1"), (qt.disabled = true))
          : mt &&
            qt.dataset.paidLocked &&
            ((qt.disabled = false), delete qt.dataset.paidLocked);
    }
    if (
      rt &&
      !rt.querySelector(":scope > .av5-page-title") &&
      ["combo", "swap"].includes(B)
    ) {
      rt.insertAdjacentHTML(
        "afterbegin",
        `<h3 class="av5-page-title">${B === "combo" ? "Combo mật tịch" : "Thay đồ nhanh"}</h3>`,
      );
    }
    if ((pt || X.querySelector(".ad-mid")) && !X.querySelector(".ac-foot")) {
      X.insertAdjacentHTML(
        "beforeend",
        '<div class="ac-foot av5-keys-foot"><p class="ad-help">Tự lưu theo nhân vật · Vị trí ô giống HUD mobile</p><button type="button" class="ac-btn" data-x="close">Đóng</button></div>',
      );
    }
    if (pt && !pt.querySelector(".av5-page-title")) {
      pt.insertAdjacentHTML(
        "afterbegin",
        '<h3 class="av5-page-title">Phím tắt</h3>',
      );
    }
    if (pt && lt.mobile() && j !== "meds") {
      let mt = pt.querySelector(".av5-med-strip");
      if (!mt) {
        mt = document.createElement("div");
        mt.className = "av5-med-strip";
        pt.querySelector(".ap-top")?.prepend(mt);
      }
      lt.renderSettings(mt, "");
    }
  }
  function q3() {
    lt.update();
    if (
      B === "keys" &&
      j === "meds" &&
      lt.mobile() &&
      X.querySelector(".mobile-med-settings")
    ) {
      lt.renderSettings(X.querySelector(".ap-rows"), "");
    }
    if (B === "meds" && !lt.mobile()) {
      B = "keys";
    }
    if (j === "meds" && !lt.mobile()) {
      j = "skill";
    }
    let H = getState();
    if (Q.hidden || !H) return;
    Q.dataset.side = B;
    let G = [
      ["events", "Auto"],
      ["keys", "Phím tắt"],
      ["combo", "Combo mật tịch"],
      ["swap", "Thay đồ nhanh"],
      ["rec", "Hồi phục & Buff"],
      ["skillset", "Cài đặt kỹ năng"],
      ["show", "Hiển thị"],
    ]
      .map(
        ([Jt, wn]) =>
          `<button type="button" data-side="${Jt}" class="${B === Jt ? "on" : ""}"><img class="av5-nav-art" src="${Jt === "events" ? ko.hunt : `/assets/ui/addon-sidebar-v5-20261119/${Ji[Jt]}.webp`}" alt="" draggable="false"><span>${wn}</span></button>`,
      )
      .join("");
    if (B === "meds") {
      B = "keys";
      j = "meds";
      et = "";
    }
    if (B === "events") {
      if (!X.contains(fn)) {
        X.innerHTML = `<nav class="ad-side">${G}</nav>`;
        X.appendChild(fn);
        fn.hidden = false;
        Ie();
      }
      fn.hidden = false;
      if (fn.dataset.kind !== Dn) {
        Ie();
      }
      Qo();
      return;
    }
    if (B === "combo") {
      E3(H, G);
      return;
    }
    if (B === "swap") {
      j3(H, G);
      return;
    }
    if (
      B === "hunt" ||
      B === "rec" ||
      B === "skillset" ||
      B === "events" ||
      B === "show"
    ) {
      A3(H, G);
      return;
    }
    let rt = ls(H),
      pt = Math.max(1, Math.ceil(rt.length / Zh));
    F = Math.min(F, pt - 1);
    let mt = new Set(
        Array.from(
          {
            length: 32,
          },
          (Jt, wn) => dp(H, wn),
        ),
      ),
      Ht = k8(),
      qt = at() || B === "keys",
      Dt = B === "ext";
    if (qt) {
      if (Dt) {
        gt();
        if (An < 0) {
          An = Lt.ext.findIndex((Jt) => !Jt);
        }
      } else {
        if (_ < 0 || Math.floor(_ / 8) !== J) {
          _ =
            Array.from(
              {
                length: 8,
              },
              (Jt, wn) => J * 8 + wn,
            ).find((Jt) => !resolveHotbarSlot(H, Jt)) ?? -1;
        }
      }
      if (O && !rt.some((Jt) => String(Jt.value) === O)) {
        O = "";
      }
    }
    let Zt = Dt
        ? An >= 0 && Lt.ext[An]
          ? (typeof Lt.ext[An] == "number" ? "s" : "i") + Lt.ext[An]
          : ""
        : _ >= 0
          ? dp(H, _)
          : "",
      ln = qt ? (O ? (j === "skill" ? "s" : "i") + O : Zt) : "",
      xn = ln[0] === "s" ? skillModel(Number(ln.slice(1))) : null,
      pn = JSON.stringify([
        B,
        j,
        F,
        J,
        _,
        rt,
        H.player.hotbar,
        Ht,
        Dt ? [gt().ext, An] : 0,
        qt ? [ln, xn, H.player.hotbarLv] : 0,
      ]);
    if (pn === et) return;
    et = pn;
    let on = qt
      ? ""
      : Array.from(
          {
            length: Zh,
          },
          (Jt, wn) => {
            let _n = rt[F * Zh + wn];
            return _n
              ? `<button type="button" class="ad-cell ${mt.has(_n.id) ? "used" : ""}" data-v="${a(String(_n.value))}" ${_n.id[0] === "i" ? `data-itip="${_n.value}" data-itip-tap` : `data-tip-skill="${_n.value}" aria-label="${a(_n.name)}"`}>${_n.icon ? `<img src="${_n.icon}" alt="" onerror="this.style.visibility='hidden'">` : ""}<i>${_n.lv ?? (_n.count > 1 ? _n.count : "")}</i></button>`
              : '<div class="ad-cell"></div>';
          },
        ).join("");
    if (Dt && !qt) {
      B3(H, G, on, pt);
      return;
    }
    let qn = Ht.atk * 25,
      oe = Ht.slots.reduce(
        (Jt, [wn, _n, zn]) => [
          Math.min(Jt[0], wn - zn * 25),
          Math.min(Jt[1], _n - zn * 25),
          Math.max(Jt[2], wn + zn * 25),
          Math.max(Jt[3], _n + zn * 25),
        ],
        [-qn, -qn, qn, qn],
      ),
      Xn = Ht.slots
        .map(([Jt, wn, _n], zn) => {
          let Vn = J * 8 + zn,
            re = resolveHotbarSlot(H, Vn),
            Ne = re
              ? re.kind === "skill"
                ? to(re.skill)
                : Ti(re.g, re.d, re.p)
              : "",
            Me = re
              ? re.kind === "skill"
                ? text(re.skill.s.name)
                : text(re.named?.name || re.key)
              : `Phím tắt ${zn + 1} trống`;
          return `<button type="button" class="ad-slot ${re ? "has" : ""} ${_ === Vn ? "on" : ""}" data-slot="${Vn}" style="--x:${Jt};--y:${wn};--s:${_n}" ${re?.kind === "item" ? `data-itip="${re.ref}"` : re && !qt ? `data-tip-skill="${re.skill.id}"` : qt ? "" : `title="${a(Me)}"`} aria-label="${a(Me)}">${Ne ? `<img src="${Ne}" alt="">` : ""}<b>${re ? (re.kind === "item" ? re.count : re.lv || re.skill.lv || "") : zn + 1}</b></button>`;
        })
        .join(""),
      In = !Dt && _ >= 0 ? resolveHotbarSlot(H, _) : null,
      Bn =
        (In?.kind === "skill" &&
          ((H.availableSkills || []).find((Jt) => Jt.id === In.skill.id)
            ?.level ||
            In.skill.lv)) ||
        0,
      pe =
        Bn > 1
          ? Array.from(
              {
                length: Bn,
              },
              (Jt, wn) => wn + 1,
            )
              .map(
                (Jt) =>
                  `<button type="button" data-slv="${Jt}" class="${(In.lv || Bn) === Jt ? "on" : ""}">${Jt}</button>`,
              )
              .join("")
          : "",
      wi = pe
        ? `<div class="ad-lv"><span>Cấp chiêu ô ${(_ % 8) + 1}:</span>${pe}</div>`
        : "",
      pi = `<div class="ad-sub">${[
        ["skill", "Kỹ năng"],
        ["equip", "Trang bị"],
        ["other", "Khác"],
      ]
        .concat(lt.mobile() ? [["meds", "Dược HUD"]] : [])
        .map(
          ([Jt, wn]) =>
            `<button type="button" data-sub="${Jt}" class="${j === Jt ? "on" : ""}">${wn}</button>`,
        )
        .join("")}</div>`,
      Ki = `<div class="ad-ring" style="--wh:${oe[3] - oe[1]};--ww:${oe[2] - oe[0]}"><div class="ad-wheel" style="--cx:${(oe[0] + oe[2]) / 2};--cy:${(oe[1] + oe[3]) / 2};--a:${Ht.atk}">${Xn}<div class="ad-atk">⚔</div></div></div>`,
      Gn = `${[0, 1, 2, 3].map((Jt) => `<button type="button" data-page="${Jt}" class="${J === Jt ? "on" : ""}" aria-label="Trang phím tắt ${Jt + 1}">${Jt + 1}</button>`).join("")}`;
    if (qt) {
      let Jt = new Map(),
        wn = (Cn, je) => {
          if (Cn) {
            Jt.set(Cn, [...new Set([...(Jt.get(Cn) || []), je])]);
          }
        };
      if (Dt)
        Lt.ext.forEach((Cn, je) =>
          wn(Cn ? (typeof Cn == "number" ? "s" : "i") + Cn : "", `Ô ${je + 1}`),
        );
      else
        for (let Cn = 0; Cn < 32; Cn++)
          wn(
            dp(H, Cn),
            Math.floor(Cn / 8) === J
              ? `Ô ${(Cn % 8) + 1}`
              : `Trang ${Math.floor(Cn / 8) + 1}`,
          );
      let _n =
          rt
            .map(
              (Cn) =>
                `<button type="button" class="ap-row ${Cn.id === ln && O ? "on" : ""}" data-v="${a(String(Cn.value))}"><img src="${Cn.icon || ""}" alt="" onerror="this.style.visibility='hidden'"><span><b>${a(Cn.name)}</b><small>${a(Cn.note || (Cn.count > 1 ? `Số lượng ${Cn.count}` : "Vật phẩm"))}</small></span>${Jt.has(Cn.id) ? `<i>${Jt.get(Cn.id).join(", ")}</i>` : ""}</button>`,
            )
            .join("") ||
          `<p class="ap-none">${j === "skill" ? "Chưa học kỹ năng chủ động nào. Gia nhập môn phái để học võ công." : "Hành trang không có vật phẩm loại này."}</p>`,
        zn = Dt ? An + 1 : (_ % 8) + 1,
        Vn = Dt ? An >= 0 : _ >= 0,
        re = Ss(xn),
        Ne = `<p class="ap-hint">${Vn ? `Chạm một dòng trong danh sách để xem thông tin và gán vào ô ${zn}.` : "Chạm một ô trên vòng, rồi chạm một dòng trong danh sách."}</p>`;
      if (re)
        Ne = `<div class="skinfo">${re.head}</div><div class="ap-body skinfo">${re.body}</div>`;
      else if (ln) {
        let Cn = ln.slice(1),
          [je, ho] = Cn.split("#"),
          [hr, ul, Er] = je.split(",").map(Number),
          pu = (Hr) =>
            Hr &&
            Hr.g === hr &&
            Hr.d === ul &&
            Hr.p === Er &&
            (!ho || Hr.idx === Number(ho)),
          hu = (H.inventory || []).filter(pu),
          xu = [H.equipment?.book1, H.equipment?.book2].find(pu),
          gl = xu || hu[0],
          cp = xu ? 1 : hu.reduce((Hr, P3) => Hr + (P3.n || 1), 0);
        Ne = `<div class="skinfo"><div class="st-head"><img src="${Ti(hr, ul, Er)}" alt="" onerror="this.style.visibility='hidden'"><div><b>${a(gl ? text(gl.name) : je)}</b><small>${gl?.slot === "book" ? "Mật tịch" : gl?.slot ? "Trang bị" : "Vật phẩm"}${cp > 1 ? ` · số lượng ${cp}` : cp ? "" : " · đã hết trong hành trang"}</small></div></div></div><div class="ap-body">${gl?.slot === "book" ? `<button type="button" class="ap-more" data-itip="${a(Cn)}" data-itip-tap>Xem mật tịch</button>` : ""}</div>`;
      }
      let Me = ln
          ? Vn
            ? ln === Zt
              ? `<button type="button" class="ap-go off" data-apgo="clear">Gỡ khỏi ô ${zn}</button>`
              : `<button type="button" class="ap-go" data-apgo="set">Gán vào ô ${zn}</button>`
            : '<button type="button" class="ap-go off" disabled>Chọn một ô trước</button>'
          : "",
        Mi = [
          X.querySelector(".ap-rows")?.scrollTop || 0,
          (ct === ln && X.querySelector(".ap-body")?.scrollTop) || 0,
        ];
      ct = ln;
      X.innerHTML = `<nav class="ad-side">${G}</nav><div class="ap">
        <div class="ap-top">${Dt ? `<div class="ax-wheel">${cu()}</div>` : `${Ki}<div class="ap-pages" role="group" aria-label="Trang phím tắt">${Gn}</div>`}</div>
        <div class="ap-list">${pi}<div class="ap-rows">${j === "meds" ? "" : _n}</div></div>
        <div class="ap-card">${Ne}${ln === Zt && pe ? `<div class="ap-lv"><span>Cấp chiêu ô ${zn}</span><div class="ad-lv">${pe}</div></div>` : ""}${Me}</div></div>`;
      if (j === "meds") {
        lt.renderSettings(X.querySelector(".ap-rows"), "");
      }
      let Ui = X.querySelector(".ap-rows"),
        Ve = X.querySelector(".ap-body");
      if (Ui) {
        Ui.scrollTop = Mi[0];
      }
      if (Ve) {
        Ve.scrollTop = Mi[1];
      }
      let $i = X.querySelector(".ap-card .ad-lv .on"),
        We = $i?.parentElement;
      if ($i) {
        let Cn =
          $i.getBoundingClientRect().right - We.getBoundingClientRect().right;
        if (Cn > 0) {
          We.scrollLeft += Cn + 8;
        }
      }
      if (yt) {
        yt = false;
        X.querySelector(".ap-row.on")?.scrollIntoView({
          block: "nearest",
        });
      }
      return;
    }
    X.innerHTML = `<nav class="ad-side">${G}</nav>
      <div class="ad-mid"><div class="ad-sub">${[
        ["skill", "Kỹ năng"],
        ["equip", "Trang bị"],
        ["other", "Khác"],
      ]
        .map(
          ([Jt, wn]) =>
            `<button type="button" data-sub="${Jt}" class="${j === Jt ? "on" : ""}">${wn}</button>`,
        )
        .join("")}</div>
        <div class="ad-grid">${on}</div>
        <div class="ad-pager"><button type="button" data-lp="0">Làm mới</button><button type="button" data-lp="-1" ${F ? "" : "disabled"}>Trang trước</button><button type="button" data-lp="1" ${F + 1 < pt ? "" : "disabled"}>Trang sau</button></div></div>
      <div class="ad-right">${Ki}
        ${wi}
        <div class="ad-pages">${Gn}</div>
        <p class="ad-help">1. Chọn vào phím tắt bất kỳ, khi xuất hiện vòng sáng có thể bắt đầu thiết lập phím.<br>
          2. Nhấn 2 lần vào vật phẩm/kỹ năng để thiết lập vào phím tắt đang chọn.<br>3. Nhấn 2 lần vào phím tắt để hủy thiết lập phím tắt đó.<br>4. Chọn cấp chiêu bên dưới để ô đó xuất chiêu ở cấp thấp hơn.</p></div>`;
  }
  X.addEventListener("click", (H) => {
    if (
      H.target.closest(
        "[data-gcap],[data-gslot],[data-guse],[data-gwear],[data-gkey]",
      ) &&
      !V("swap")
    )
      return;
    let G = H.target.closest("[data-gfocus]");
    if (G) {
      nt = Number(G.dataset.gfocus);
      Z = Math.floor(nt / Kr);
      et = "";
      ci();
      return;
    }
    let rt = H.target.closest("[data-gwear]");
    if (rt) {
      rn(Number(rt.dataset.gwear));
      return;
    }
    let pt = H.target.closest(
      "[data-side],[data-sub],[data-lp],[data-page],[data-slot],[data-v],[data-slv],[data-apgo],[data-acp],[data-acv],[data-acback],[data-acsave],[data-acclose],[data-gpg],[data-gone],[data-gslot],[data-guse],[data-gv],[data-gback],[data-gcap],[data-gkey],[data-gconf]",
    );
    if (!pt || !X.contains(pt)) return;
    let dataset = pt.dataset,
      Ht =
        (Y?.half === "book" && dataset.acv) ||
        (R?.kind === "gear" &&
          R.key.startsWith("book") &&
          dataset.gv?.slice(2)) ||
        "";
    if (Ht && K !== "mouse" && L !== Ht) {
      L = Ht;
      X.querySelector(".ac-opts .peek")?.classList.remove("peek");
      pt.classList.add("peek");
      return;
    }
    L = "";
    if (B === "swap" && !dataset.side) {
      let qt = getState();
      if (!qt) return;
      let Dt = (Ot || At(qt)).map((Zt) => ({
        ...Zt,
        gear: {
          ...Zt.gear,
        },
        use: [...Zt.use],
      }));
      if (dataset.gone) ((nt = Number(dataset.gone)), (R = null), (U = null));
      else if (dataset.gpg)
        ((Z = Math.max(
          0,
          Math.min(Ct(qt, pc, a0)[0] / Kr - 1, Z + Number(dataset.gpg)),
        )),
          (R = null),
          (dt = -1),
          (U = null));
      else if (dataset.gslot) {
        let [Zt, ln] = dataset.gslot.split(":");
        R = {
          set: Number(Zt),
          kind: "gear",
          key: ln,
        };
        dt = -1;
      } else if (dataset.guse) {
        let [Zt, ln] = dataset.guse.split(":").map(Number);
        R = {
          set: Zt,
          kind: "use",
          key: ln,
        };
        dt = -1;
      } else if (dataset.gback !== void 0) R = null;
      else if (dataset.gv !== void 0 && R) {
        let Zt = Dt[R.set],
          ln = dataset.gv.slice(2);
        if (R.kind === "gear")
          ln ? (Zt.gear[R.key] = ln) : delete Zt.gear[R.key];
        else {
          let xn = dataset.gv.startsWith("s:") ? Number(ln) : ln || null;
          if (typeof xn == "number")
            for (let pn of Dt)
              pn.use = pn.use.map((on) => (on === xn ? null : on));
          Zt.use[R.key] = xn;
        }
        R = null;
        Ft(Dt);
      } else if (dataset.gcap !== void 0) {
        let Zt = Number(dataset.gcap),
          ln = qt.equipment || {};
        Dt[Zt].gear = Object.fromEntries(
          r0.filter(([pn]) => ln[pn]).map(([pn]) => [pn, Qi(ln[pn])]),
        );
        let xn = Object.keys(Dt[Zt].gear).length;
        toast(
          xn
            ? `Bộ ${Zt + 1}: đã ghi ${xn} món đang mặc`
            : "Chưa mặc trang bị nào",
        );
        Ft(Dt);
      } else if (dataset.gkey !== void 0) {
        let Zt = Number(dataset.gkey);
        dt = dt === Zt ? -1 : Zt;
        U = null;
      } else
        dataset.gconf !== void 0 &&
          (dataset.gconf === "1" &&
            U &&
            (keys?.()?.bind(`gear${U.set}`, U.key),
            toast(`Bộ ${U.set + 1}: phím ${U.key}`)),
          (U = null));
      et = "";
      ci();
      return;
    }
    if (B === "combo" && !dataset.side) {
      let qt = getState();
      if (!qt) return;
      if (dataset.acp !== void 0)
        Y = {
          slot: Number(dataset.acp),
          half: dataset.half,
        };
      else if (dataset.acback !== void 0) Y = null;
      else if (dataset.acv !== void 0 && Y) {
        let Dt = (tt || Bt(qt)).map((ln) => ({
            ...ln,
          })),
          Zt = Y.half === "skill" ? Number(dataset.acv) || 0 : dataset.acv;
        if (Zt && Y.half === "skill")
          for (let ln of Dt) ln.skill === Zt && (ln.skill = 0);
        Dt[Y.slot][Y.half] = Zt;
        tt = Dt;
        Y = null;
      } else if (dataset.acsave !== void 0 && tt)
        Et(
          "bookCombo",
          tt.map((Dt) => (Dt.skill || Dt.book ? Dt : null)),
          "Đã lưu combo mật tịch",
        );
      else if (dataset.acclose !== void 0) {
        tt = null;
        Y = null;
        Q.hidden = true;
        return;
      }
      et = "";
      ci();
      return;
    }
    if (dataset.slv) {
      if (_ >= 0) {
        send("hotbarLevel", {
          slot: _,
          level: Number(dataset.slv),
        });
      }
      et = "";
      ci();
      return;
    }
    if (dataset.apgo) {
      let qt = dataset.apgo === "set" ? (j === "skill" ? Number(O) : O) : 0;
      if (B === "ext") {
        if (An >= 0) {
          gt().ext[An] = qt;
          Xt();
        }
      } else {
        if (_ >= 0) {
          send("hotbar", {
            slot: _,
            value: qt,
          });
        }
      }
      et = "";
      ci();
      return;
    }
    if (dataset.side)
      (dataset.side === "events" && (Dn = ""),
        (B = dataset.side),
        (tt = null),
        (Y = null),
        (R = null),
        (dt = -1),
        (U = null),
        (O = ""));
    else if (dataset.sub) ((j = dataset.sub), (F = 0), (O = ""));
    else if (dataset.lp !== void 0)
      F = dataset.lp === "0" ? F : Math.max(0, F + Number(dataset.lp));
    else if (dataset.page) ((J = Number(dataset.page)), (_ = -1));
    else if (dataset.slot) {
      let qt = Number(dataset.slot);
      if (lp("slot" + qt)) {
        if (resolveHotbarSlot(getState(), qt)) {
          send("hotbar", {
            slot: qt,
            value: 0,
          });
        }
      } else {
        if (_ === qt || !at()) {
          O = "";
        }
        _ = qt;
      }
    } else if (dataset.v) {
      let qt = lp("v" + dataset.v);
      if (at() || B === "keys") {
        O = dataset.v;
        if (!qt) {
          et = "";
          ci();
          return;
        }
      } else if (!qt) {
        pt.classList.add("on");
        setTimeout(() => pt.classList.remove("on"), 300);
        return;
      }
      if (B === "ext") {
        if (An < 0) {
          toast("Chọn một ô bên phải trước");
          return;
        }
        Lt.ext[An] = j === "skill" ? Number(dataset.v) : dataset.v;
        Xt();
        ci();
        return;
      }
      if (_ < 0) {
        toast("Chọn một phím tắt bên phải trước");
        return;
      }
      send("hotbar", {
        slot: _,
        value: j === "skill" ? Number(dataset.v) : dataset.v,
      });
    }
    et = "";
    ci();
  });
  return {
    hunting: () => Ge,
    openSubscription: P.open,
    recoverQuestPotions: Ae,
    recoveryStatus: () => Qn,
    fightQuestTarget: ze,
    suspendForQuest(H = false) {
      lowHealthRetreat.interrupt("Đã chuyển sang Auto nhiệm vụ");
      Se();
      if (!H || Lt.quotaRun?.kind !== "quest") {
        Te("quest");
      } else {
        Lt.quotaRun.cursor = startQuota("quest", getState()).cursor;
      }
    },
    observe: Ke,
    interruptRetreat() {
      lowHealthRetreat.interrupt();
    },
    setRetreatPoint: ii,
    openAuto: ro,
    toggleShortcut: ge,
    stopAuto() {
      lowHealthRetreat.interrupt();
      onActivityStart("stop");
      Se();
    },
    open() {
      Q.hidden = false;
      tt = null;
      Y = null;
      Ot = null;
      R = null;
      dt = -1;
      U = null;
      et = "";
      st(false);
      ci();
    },
    openSkill(H) {
      B = "keys";
      j = "skill";
      O = String(H);
      yt = true;
      this.open();
    },
    runSet: rn,
    openPaid: () => P.open(),
    autoScope: () => {
      gt();
      let H = wa(Lt.events);
      return D(H) ? H : Ge && Lt.hunt.hitPlayers ? "pk" : "";
    },
    beforeCast(H) {
      let G = getState() && H ? At(getState()) : [],
        rt = G.findIndex((Zt) => Zt.use.includes(H));
      if (
        ri(getState()) &&
        rt >= 0 &&
        !(Gt.set === rt && Date.now() - Gt.at < 1500) &&
        Qt(getState(), G[rt])[0]
      ) {
        Gt = {
          set: rt,
          at: Date.now(),
        };
      }
      let pt = getState(),
        mt = pt && H ? Bt(pt).find((Zt) => Zt.skill === H)?.book : "";
      if (!mt) return;
      let Ht = (Zt) =>
        Zt &&
        (`${Zt.g},${Zt.d},${Zt.p}#${Zt.idx}` === mt ||
          `${Zt.g},${Zt.d},${Zt.p}` === mt);
      if (Ht(pt.equipment?.book1) || Ht(pt.equipment?.book2)) return;
      let qt = (pt.inventory || []).find((Zt) => Zt.slot === "book" && Ht(Zt));
      if (!qt) return;
      let Dt = Date.now();
      if (!(Wt.book === mt && Dt - Wt.at < 1500)) {
        Wt = {
          book: mt,
          at: Dt,
        };
        send("equip", {
          item: qt.idx,
        });
      }
    },
    toggle() {
      if (Q.hidden) {
        this.open();
      } else {
        Q.hidden = true;
      }
    },
    refresh() {
      Ke();
      ci();
      kn();
      P0();
      Qo();
    },
    repeats: (H) => gt().repeat.includes(+H),
    groundCast: (H) => gt().ground.includes(+H),
    isOpen: () => !Q.hidden,
  };
}
export { createAutomationPanel, ri };
