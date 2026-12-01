import { LoadingScreen } from "/src/ui/loading-screen.js";
var HUD_STYLE = `
/* =========================================================================
   7. DESKTOP FULL-BLEED HUD & SETTINGS MODAL
   ========================================================================= */
@media (pointer:fine) and (min-width:761px) {
  html.hud-skin header {
    position: fixed !important;
    inset: 0 0 auto !important;
    height: 0 !important;
    min-height: 0 !important;
    padding: 0 !important;
    z-index: 30 !important;
    overflow: visible !important;
    pointer-events: none !important;
  }
  html.hud-skin header > .brand,
  html.hud-skin header > #hud {
    display: none !important;
  }
  html.hud-skin header nav {
    display: none;
    position: fixed !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) !important;
    width: min(440px, calc(100vw - 32px)) !important;
    max-height: calc(100dvh - 60px) !important;
    overflow: auto !important;
    padding: 24px !important;
    flex-direction: column !important;
    gap: 12px !important;
    pointer-events: auto !important;
    z-index: 200 !important;
  }
  html.hud-skin body.nav-open header nav {
    display: flex !important;
    animation: jxModalIn 180ms cubic-bezier(0.16, 1, 0.3, 1) !important;
  }
  html.hud-skin header nav button,
  html.hud-skin header nav select {
    padding: 10px 14px !important;
    cursor: pointer !important;
    transition: transform 80ms var(--apple-spring) !important;
  }
  html.hud-skin header nav button:active {
    transform: scale(0.96) !important;
  }
  html.hud-skin header nav #audio-ctl {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding: 10px 14px !important;
  }
  html.hud-skin header nav #audio-ctl input[type="range"] {
    flex: 1 !important;
  }

  /* Floating Dock Island */
  html.hud-skin #dock {
    left: 410px !important;
    right: auto !important;
    top: 10px !important;
    height: 38px !important;
    max-width: calc(100vw - 420px - 280px) !important;
    padding: 3px 12px !important;
    align-items: center !important;
    gap: 8px !important;
    z-index: 15 !important;
  }
  html.hud-skin #dock select,
  html.hud-skin #dock input {
    padding: 3px 10px !important;
  }
  html.hud-skin #dock button {
    padding: 3px 10px !important;
    cursor: pointer !important;
    transition: transform 80ms var(--apple-spring) !important;
  }
  html.hud-skin #dock button:active {
    transform: scale(0.94) !important;
  }

  /* Desktop Clean Positions */
  html.hud-skin #vitals {
    left: 14px !important;
    top: 10px !important;
    width: 380px !important;
  }
  html.server-hud #fchar.pc, #fchar.pc {
    left: 14px !important;
    top: 86px !important;
    width: 640px !important;
    max-width: none !important;
  }
  #fbag.pc {
    right: 14px !important;
    left: auto !important;
    top: 120px !important;
    width: 360px !important;
  }
  #fbag-ext.pc {
    right: 385px !important;
    left: auto !important;
    top: 120px !important;
    width: 360px !important;
  }
  html.hud-skin #minimap {
    right: 14px !important;
    top: 10px !important;
    padding: 8px 10px !important;
    width: auto !important;
    z-index: 15 !important;
  }
  html.hud-skin #minimap .mm-date {
    display: block !important;
    text-align: center !important;
    padding-bottom: 4px !important;
    margin-bottom: 4px !important;
  }
  html.hud-skin #hotbar {
    left: 50% !important;
    transform: translateX(-50%) !important;
    bottom: 12px !important;
  }
  html.hud-skin #sysdock {
    right: 14px !important;
    bottom: 12px !important;
  }
  html.hud-skin #side {
    left: 14px !important;
    bottom: 12px !important;
    width: 360px !important;
    height: 220px !important;
  }
}
@keyframes jxModalIn {
  from { opacity: 0; transform: translate(-50%, -46%) scale(0.96); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
`;
function c2() {
  let jxNavyElement = document.getElementById("jx-navy");
  if (!jxNavyElement) {
    jxNavyElement = document.createElement("style");
    jxNavyElement.id = "jx-navy";
    document.head.appendChild(jxNavyElement);
  }
  jxNavyElement.textContent = HUD_STYLE;
}
LoadingScreen.STALL_MS = 2e4;
var loadingScreen = new LoadingScreen();
var x2 = "jx2_closed_beta_2_ack";
var mi = "#closed-beta-notice#closed-beta-notice#closed-beta-notice";
var A8 = `
${mi}{position:fixed;inset:0;z-index:12000;display:grid;place-items:center;box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));background:#0009;color:#eceef1;font:14px/1.5 system-ui,sans-serif;overscroll-behavior:contain}
${mi}[hidden]{display:none}
${mi} *{box-sizing:border-box}
${mi} .cb2-dialog{width:min(680px,calc(100vw - 24px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));max-width:100%;max-height:calc(100vh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;min-height:0;border:1px solid #666057;border-radius:16px;background:#242629;box-shadow:0 18px 70px #0009;overflow:hidden}
${mi} .cb2-head{display:flex;flex:none;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid #ffffff1a;background:linear-gradient(#343639,#292b2e)}
${mi} .cb2-head>div{flex:1;min-width:0}
${mi} .cb2-kicker{display:block;margin-bottom:3px;font-size:11px;letter-spacing:.1em;color:#b9b8b5}
${mi} h2{margin:0;color:#ecd095;font:700 24px/1.2 system-ui,sans-serif}
${mi} .cb2-close{flex:none;width:40px;height:40px;padding:0;border:1px solid #ffffff30;border-radius:50%;background:#303236;color:#f2f3f5;font:24px/1 system-ui,sans-serif;cursor:pointer}
${mi} .cb2-body{min-height:0;overflow:auto;overscroll-behavior:contain;padding:16px 20px;touch-action:pan-y;scrollbar-width:thin}
${mi} p{margin:0 0 12px}
${mi} h3{margin:16px 0 8px;color:#e7c786;font:650 15px/1.4 system-ui,sans-serif}
${mi} ul{margin:0;padding-left:20px;display:grid;gap:8px}
${mi} li{padding-left:2px}
${mi} b{color:#f1e2bf;font-weight:650}
${mi} .cb2-note{margin-top:16px;padding:12px;border:1px solid #b69a5a55;border-radius:8px;background:#c6a7650c;color:#c9cbd0}
${mi} .cb2-note p{margin:4px 0 0}
${mi} .cb2-foot{flex:none;display:flex;justify-content:flex-end;padding:12px 20px;border-top:1px solid #ffffff1a;background:#242629}
${mi} .cb2-confirm{min-height:42px;padding:9px 24px;border:1px solid #c7a86a;border-radius:9px;background:#6d5832;color:#fff0ca;font:650 14px/1.3 system-ui,sans-serif;cursor:pointer}
${mi} button:focus-visible{outline:2px solid #ffe3a4;outline-offset:2px}
@media(max-width:540px),(max-height:500px){${mi} .cb2-head{padding:10px 14px}${mi} h2{font-size:21px}${mi} .cb2-body{padding:12px 14px;font-size:13px}${mi} .cb2-foot{padding:9px 14px}${mi} .cb2-confirm{width:100%}}
`;
export { x2, A8, loadingScreen, c2 };
