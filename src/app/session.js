import {
  MAP_CELL_SIZE,
  GameAudio,
  requireSkillWasm,
  loadWorldPack,
  loadSkillPack,
  createAudioSettings,
  loadSkillData,
  setAssetKey,
} from "/src/engine/assets-renderer.js";
import {
  apiRequest as portalApiRequest,
  AuthPortal,
} from "/src/auth/portal.js";
import {
  mergeTupleDelta,
  mergeEntityDelta,
  DELTA_KEYS,
} from "/src/network/state-delta.js";
import { formatMoneyText } from "/src/ui/item-helpers.js";
import {
  resolveHotbarSlot,
  hotbarSkillLevel,
  findAvailableSkill,
  activateHotbarSlot,
} from "/src/game/hotbar.js";
import { createActionMenu } from "/src/ui/action-menu.js";
import {
  reflectedTargetPoint,
  isReflectedTargetSkill,
} from "/src/game/auto-combat.js";
import {
  createItemPanels,
  createCharacterInventory,
} from "/src/ui/item-panels.js";
import { resolveMouseAction } from "/src/input/mouse-bindings.js";
import { GameTransport } from "/src/network/transport.js";
import { GameState } from "/src/game/state.js";
import { CharacterHub } from "/src/ui/character-hub.js";
import { u1, x1, createKeymap } from "/src/input/keymap.js";
import {
  queryElement,
  plainUiText,
  escapeUiHtml,
  readableText,
} from "/src/app/text-helpers.js";
import {
  Ll,
  Fn,
  ni,
  He,
  _p,
  Qp,
  ym,
  Ad,
  Md,
  _l,
  Wa,
  em,
  ga,
} from "/src/engine/combat-effects.js";
import {
  of,
  ff,
  lf,
  pf,
  createControlSettings,
} from "/src/ui/control-settings.js";
import {
  ef,
  Q1,
  Mh,
  createPhoneCombatControls,
  createMobileTargetLock,
  Z1,
  J1,
  createTouchMovement,
} from "/src/input/touch-controls.js";
import {
  Ys,
  Sx,
  createNewbieGuide,
  Ly,
  Ny,
} from "/src/automation/newbie-guide.js";
import { Jm } from "/src/engine/bow-animation.js";
import { createBattleScore } from "/src/ui/battle-score.js";
import { loadingScreen, c2 } from "/src/ui/desktop-layout.js";
import { c1, Ti, to } from "/src/ui/minimap.js";
import { fa, yh, createHud } from "/src/ui/hud.js";
import { gr, renderNpcDialog, Qu, Yu } from "/src/ui/npc-dialog.js";
import { renderEquipmentSummary } from "/src/ui/equipment-summary.js";
import { Hb, createStatusBar } from "/src/game/status-effects.js";
import { ax, N2 } from "/src/quests/pack-reader.js";
import {
  Dd,
  Fl,
  E1,
  H1,
  Th,
  Fa,
  j1,
  Id,
  A1,
  describeSkill,
  installSkillTooltips,
  $h,
  Fr,
} from "/src/ui/skill-tooltips.js";
import {
  resolveCastAction,
  canAttackTarget,
  W0,
  installGameCursors,
  Ru,
  bp,
  yp,
  fl,
  qu,
  installSecondaryPointer,
} from "/src/input/combat-input.js";
import { createSkillAim } from "/src/ui/skill-aim.js";
import { createSystemSettings } from "/src/ui/system-settings.js";
import {
  createChat,
  createChatWindow,
  ry,
  hy,
  cy,
  maxLines,
  createDiceWindow,
} from "/src/ui/chat.js";
import { createHudShell } from "/src/ui/hud-shell.js";
import { createTargetFrame } from "/src/ui/target-frame.js";
import { createSkillProgress } from "/src/ui/skill-progress.js";
import { createWakeLock } from "/src/runtime/wake-lock.js";
import {
  createLoginMusic,
  c0,
  installWorldEntryRecovery,
} from "/src/ui/login-extras.js";
import { fs } from "/src/engine/texture-frames.js";
import { GameStage } from "/src/engine/game-stage.js";
import {
  createTesterCharacterPanel,
  createTesterTools,
} from "/src/ui/tester-tools.js";
import { createAutomationPanel, ri } from "/src/ui/automation-panel.js";
import { z0 } from "/src/game/teleport-routes.js";
import { createAreaMap } from "/src/ui/area-map.js";
import { createWorldMap } from "/src/ui/world-map.js";
import { createNavigationIndicator } from "/src/game/navigation.js";
import { createCombatModeMenu } from "/src/ui/combat-mode.js";
import { createDailyActivities } from "/src/ui/daily-activities.js";
import { createTournamentPanel } from "/src/ui/tournament.js";
import { createMasterApprenticePanel } from "/src/ui/master-apprentice.js";
import {
  createQuestJournal,
  createQuestTracker,
} from "/src/ui/quest-journal.js";
import { createSocialPanels } from "/src/ui/social.js";
import { X0 } from "/src/ui/chat-faces.js";
import { Z2 } from "/src/quests/chapters/mingjiao.js";
var Wc = null;
var Vo = null;
var Kc = null;
var Zy = null;
var csrfToken;
var Ic = "";
var Ta = "";
var Ax = null;
var activeGame;
var activeStage;
var currentState;
var Ey = Promise.resolve();
var Ye = null;
var oo = "";
var w0 = "";
function startAssetHeartbeat() {
  if (Ax) {
    clearInterval(Ax);
  }
  Ax = setInterval(() => {
    if (!(!csrfToken || or || document.hidden)) {
      fetch("/api/asset-token", {
        method: "POST",
        headers: {
          "X-JX2-CSRF": csrfToken,
        },
      }).catch(() => {});
    }
  }, 25e3);
}
var n3 = 32;
var w7 = n3 - 4;
var Hy = null;
var qy = null;
var Py = null;
var or = false;
var Ry = "";
var ts = "";
var Js = false;
var Za;
var Lr;
var nr;
var ca;
var $e;
var Sa;
var Px;
var fi;
var Gc = () => null;
var _y;
var m0;
var Dy = "";
var Ur = null;
var Qr = null;
var k7 = 0;
var Zs = u1({
  getName: () => currentState?.player?.name || "",
});
var Bx = new Map();
var k0 = 0;
var authPortal;
var characterHub;
var Ma = null;
var nl = null;
var e3 = null;
var Sr = null;
var il = null;
var i3 = null;
var f0 = null;
var $7 = null;
function $0() {
  return !!(
    activeStage &&
    currentState &&
    !currentState.player.dead &&
    !or &&
    !document.hidden &&
    ["#win", "#dialog", "#shop", "#prompt"].every(
      (i) => queryElement(i).hidden,
    ) &&
    !document.body.classList.contains("nav-open") &&
    !document.body.classList.contains("dock-open") &&
    !document.body.classList.contains("mobile-menu-open") &&
    !document.body.classList.contains("controls-open")
  );
}
function T7() {
  if (!activeStage || !currentState) return 0;
  let i = performance.now(),
    player = currentState.player;
  if (activeStage.gallopUntil > i) return player.blocked ? 100 : 0;
  let t = Math.max(activeStage.swingUntil || 0, activeStage.swingLocked || 0);
  if (activeStage.walkWaits?.(i)) {
    t = Math.max(t, activeStage.ownAction?.end || i + 100);
  }
  if (activeStage.actHolds?.(player.act) || player.blocked) {
    t = Math.max(t, i + 100);
  }
  return Math.max(0, Math.ceil(t - i));
}
function C7() {
  if (!activeStage || !currentState) return false;
  let i = performance.now(),
    player = currentState.player;
  if (player.blocked || activeStage.gallopUntil > i) return false;
  if (activeStage.actHolds?.(player.act)) return true;
  let ownAction = activeStage.ownAction;
  if (!ownAction || i >= ownAction.end || activeStage.curAnim !== "attack")
    return false;
  let e = ownAction.type < 0 ? 0 : ownAction.type;
  return (
    Ll(i < ownAction.burstEnd ? Fn.BURST : Fn.ANKYLOSE, ni.RUN, {
      skillType: e % 100,
      skillRawType: e,
      skillExtra: ownAction.es || 0,
    }) === He.WAIT
  );
}
var rr = of({
  getPlayer: () => currentState.player,
  canMove: $0,
  send: (i, n, t) => {
    if (!(i === "stop" && activeStage?.gallopUntil > performance.now()))
      return (
        A0(),
        sendCommand(i, n, t, {
          quiet: true,
        })
      );
  },
  gate: T7,
  queues: C7,
  origin: () =>
    activeStage?.pos && (activeStage.pos.x || activeStage.pos.y)
      ? {
          x: activeStage.pos.x / MAP_CELL_SIZE - 0.5,
          y: activeStage.pos.y / MAP_CELL_SIZE - 0.5,
        }
      : null,
  ahead: (i) =>
    activeStage?.gallopUntil > performance.now()
      ? 40
      : Math.min(14, Math.max(3, (i.speed || 0) * (H0() / 1e3 + 0.45))),
  ordered: () => !!ui?.ready,
  onWalk: (i, n, t) => {
    let e = performance.now();
    if (!(
      !activeStage ||
      activeStage.gallopUntil > e ||
      (t &&
        (activeStage.swingLocked > e ||
          activeStage.walkWaits?.(e) ||
          activeStage.actHolds?.(currentState?.player?.act)))
    )) {
      activeStage.cutSwing();
      activeStage.predictMove(i, n);
    }
  },
  aim: (i, n, t) =>
    !(activeStage?.gallopUntil > performance.now()) &&
    _7("wall") &&
    activeStage?.grid &&
    activeStage.gridFor === currentState?.player?.map
      ? ef(activeStage.grid, i, n, t)
      : {
          x: n.x + i.x * t,
          y: n.y + i.y * t,
        },
  resendMs: 250,
});
var ao = null;
function M7() {
  if (!ao || !currentState) return;
  let player = currentState.player,
    n = player.fx ?? player.x,
    t = player.fy ?? player.y,
    e = (l, d) => Math.hypot(l - n, d - t),
    o = (currentState.ground || []).some((l) => e(l.x, l.y) <= 4),
    a =
      !o &&
      currentState.npcs
        .filter((l) => !l.mon && l.talkable && e(l.x, l.y) <= 6)
        .sort((l, d) => e(l.x, l.y) - e(d.x, d.y))[0],
    r = o ? "pickup" : a ? "talk" : "";
  ao.hidden = !r || player.dead || !$0();
  if (ao.dataset.what !== r) {
    ao.dataset.what = r;
    ao.textContent = o ? "Nhặt" : a ? "Nói" : "";
    ao.setAttribute(
      "aria-label",
      o ? "Nhặt vật phẩm gần nhất" : "Nói chuyện với NPC gần nhất",
    );
  }
  ao.dataset.id = a ? String(a.idx) : "";
}
function b0(i) {
  let n = or;
  or = i;
  Ri();
  let t = queryElement("#net-lock");
  if (!(!t || n === i)) {
    t.hidden = !i;
    clearTimeout(b0.timer);
    if (i) {
      document.activeElement?.blur?.();
      queryElement("#net-lock-more").hidden = true;
      b0.timer = setTimeout(() => {
        queryElement("#net-lock-more").hidden = false;
      }, 2e4);
    }
  }
}
function Ri() {
  M7();
  if (!(!Lr || !currentState)) {
    Lr.setEnabled($0());
    il?.setEnabled($0());
    Sr?.update(currentState);
    i3?.update(currentState);
    if (currentState.canLevelUp && !Ri.levelReady) {
      Jn(
        `Đã đủ kinh nghiệm: bấm Lên cấp để lên cấp ${currentState.player.level + 1}`,
      );
    }
    Ri.levelReady = !!currentState.canLevelUp;
    Lr.update({
      ...currentState,
      player: {
        ...currentState.player,
        name: plainUiText(currentState.player.name),
      },
      mapName: plainUiText(currentState.mapName),
      mapMini: nr?.[currentState.player.map]?.mini,
      mapMm: nr?.[currentState.player.map]?.mm,
      mapHd: nr?.[currentState.player.map]?.hd,
      skills: currentState.skills.map((i) => ({
        ...i,
        s: {
          ...i.s,
          name: plainUiText(i.s.name),
        },
      })),
    });
  }
}
function Jn(i) {
  queryElement("#toast").textContent = i;
  queryElement("#toast").classList.add("on");
  clearTimeout(Jn.timer);
  Jn.timer = setTimeout(
    () => queryElement("#toast").classList.remove("on"),
    3500,
  );
}
var apiRequest = portalApiRequest;
var Qe = {
  tag: "",
  raw: null,
};
var ol = null;
var Rx = "";
var _x = null;
var Wy = new Map();
function Iy(i) {
  if (!ol || !i?.player || !i.stats) return i;
  let player = i.player,
    t = i.time || Date.now(),
    e = (player.buffs || [])
      .filter((a) => a.until > t && (a.from || 0) <= t)
      .map((a) => `${a.id}:${a.lv || 1}`)
      .sort(),
    o = JSON.stringify([
      player.skills,
      player.skillUse,
      player.level,
      player.route,
      player.faction,
      player.mounted,
      e,
      Object.values(player.equip || {}).map(
        (a) => a && [a.idx, a.lv, a.g, a.d, a.p, a.add],
      ),
      i.stats,
      i.skillAttrs,
      i.gameSpeed,
    ]);
  if (o !== Rx || !i.skills)
    try {
      i.skills = ol.list(i);
      Rx = o;
    } catch (error) {
      console.warn("skill calc failed, back to the server list", error);
      S7();
    }
  return i;
}
function S7() {
  ol = null;
  Rx = "";
  if (ui) {
    ui.skillCalc = false;
    if (ui.ready) {
      ui.drop();
      ui.schedule();
    }
  }
}
function Lx(i) {
  if (!i?.skills || !i.cooldown) return i;
  let [n, t] = i.cooldown;
  i.skills = i.skills.map((e) => ({
    ...e,
    readyAt: Math.max(n || 0, t?.[e.id] || 0),
    cdAt: t?.[e.id] || 0,
  }));
  return i;
}
function A7(i, n = false) {
  if (!i || i._s === void 0) return (i && (Qe.raw = Lx(Iy(i))), i);
  if (n && (ui?.ready || ui?.ws)) return null;
  let [t, e] = Qe.tag.split(".");
  if (i._e === t && i._v <= Number(e)) return null;
  if (!i._full && (i._e !== t || !Qe.raw))
    return (
      (Qe.tag = ""),
      (Qe.raw = null),
      Ys.resync(),
      ui?.ready && (ui.drop(), ui.schedule()),
      null
    );
  if (i._s.events) {
    i._s.events = _p(i._s.events, Wy);
  }
  if (i._s["events+"]) {
    i._s["events+"] = _p(i._s["events+"], Wy);
  }
  Qe.raw = i._full
    ? i._s
    : {
        ...Qe.raw,
        ...i._s,
      };
  for (let o of Object.keys(i._s))
    if (o.endsWith("~")) {
      let a = o.slice(0, -1),
        r = (Qe.raw[a] = {
          ...Qe.raw[a],
          ...i._s[o],
        });
      delete Qe.raw[o];
      for (let l of Object.keys(r))
        if (l.endsWith("#")) {
          let d = l.slice(0, -1);
          r[d] = mergeTupleDelta(r[d], r[l]);
          delete r[l];
        }
    }
  for (let o of Object.keys(i._s))
    if (o.endsWith("#")) {
      let a = o.slice(0, -1);
      Qe.raw[a] = mergeEntityDelta(Qe.raw[a], i._s[o], DELTA_KEYS[a]);
      delete Qe.raw[o];
    } else if (o.endsWith("+")) {
      let a = o.slice(0, -1);
      Qe.raw[a] = [...(Qe.raw[a] || []), ...i._s[o]].slice(-80);
      delete Qe.raw[o];
    }
  if (ol) {
    let skills = Qe.raw.skills;
    Iy(Qe.raw);
    if (Qe.raw.skills !== skills) {
      Lx(Qe.raw);
    }
  }
  if ("skills" in i._s || "cooldown" in i._s) {
    Lx(Qe.raw);
  }
  Qe.tag = `${i._e}.${i._v}`;
  return Qe.raw;
}
var Nx = new Set(["attack", "cast", "castAt", "stop", "pickup", "talk", "sit"]);
var Fy = new Set(["cast", "castAt", "stop", "sit"]);
var jx = 0;
function sendCommand(
  i,
  n = {},
  t = () => true,
  { quiet = false, raw = false, onRefusal } = {},
) {
  let r = n?.addonAuto || Ma?.autoScope?.() || fi?.autoScope?.();
  if (
    r &&
    [
      "move",
      "travel",
      "talk",
      "choose",
      "attack",
      "cast",
      "castAt",
      "equip",
      "unequip",
      "item",
      "buy",
      "compose",
      "task",
      "gtask",
      "pickup",
      "mount",
      "run",
      "teamCreate",
      "teleBook",
      "levelUp",
      "points",
    ].includes(i)
  ) {
    n = {
      ...n,
      addonAuto: r,
    };
  }
  let l = {
    id: Jm(),
    type: i,
    ...n,
  };
  if (i === "talk") {
    let h = activeStage?.npcs.get(n.target);
    if (h) {
      h.talkAt = performance.now();
    }
  }
  if (
    Fy.has(i) &&
    activeStage?.pos &&
    (currentState?.player?.moving || activeStage.predict)
  ) {
    l.stopX = activeStage.pos.x / MAP_CELL_SIZE - 0.5;
    l.stopY = activeStage.pos.y / MAP_CELL_SIZE - 0.5;
  }
  if (i === "move" && activeStage?.predict && !activeStage.predict.cmd) {
    activeStage.predict.cmd = l.id;
  }
  if (i !== "attack" && (i === "move" || Nx.has(i))) {
    er = 0;
  }
  if (
    i !== "cast" &&
    i !== "castAt" &&
    (i === "move" || i === "dash" || Nx.has(i))
  ) {
    bi = null;
  }
  if (i === "move" || i === "dash") {
    fi?.interruptRetreat();
    Ma?.interrupt();
  }
  if (i === "move" || i === "dash") {
    Vo?.cancel("Đã dừng tìm đường");
  }
  if (L7.has(i)) {
    rr.supersede();
    rr.hold(Math.min(500, H0() + 150));
  }
  if (Nx.has(i)) {
    (Fy.has(i)
      ? activeStage?.stopPrediction
      : activeStage?.cancelPrediction
    )?.call(activeStage);
    jx++;
  }
  if (i === "move") {
    let h = jx,
      g = t;
    t = () => h === jx && g();
  }
  let d = i === "mouseSkill" && B7(l),
    s = Ey.then(() =>
      t()
        ? ui?.open
          ? {
              reply: ui.command(l),
            }
          : {
              reply: apiRequest("/api/commands", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "X-JX2-CSRF": csrfToken,
                  "X-JX2-Since": Qe.tag,
                },
                body: JSON.stringify(l),
              }),
              http: true,
            }
        : {
            reply: void 0,
          },
    );
  Ey = s.then(
    (h) => (h.http ? h.reply.catch(() => {}) : void 0),
    () => {},
  );
  let p = s.then((h) =>
    Promise.resolve(h.reply).then((g) => {
      if (d) {
        d(true);
      }
      if (g) {
        vo(
          g.state,
          h.http
            ? {
                http: true,
              }
            : void 0,
        );
      }
      return g;
    }),
  );
  if (d) {
    p.catch(() => d(false));
  }
  return p.catch((h) => {
    if (raw) throw h;
    if (!onRefusal?.(h)) {
      if (bi && (i === "cast" || i === "castAt")) {
        if (/^(COOLDOWN|Đang hồi chiêu)$/.test(h.message)) return;
        if (!/^NO_MANA$|nội lực|tụ khí/.test(h.message)) {
          bi = null;
        }
      }
      if (!quiet) {
        Jn(j7(h.message));
      }
    }
  });
}
var Fc = {};
function B7(i) {
  let { button, skill } = i;
  if (!currentState || !["left", "right"].includes(button)) return null;
  let e =
      !skill || (button === "left" && skill === currentState.basicSkill)
        ? null
        : skill,
    o = currentState.mouseSkills?.[button] ?? null,
    a = (Fc[button] = {
      id: e,
    });
  currentState.mouseSkills = {
    ...currentState.mouseSkills,
    [button]: e,
  };
  vo(currentState);
  return (r) => {
    if (Fc[button] === a) {
      delete Fc[button];
      if (!r && currentState) {
        currentState.mouseSkills = {
          ...currentState.mouseSkills,
          [button]: o,
        };
        vo(currentState);
      }
    }
  };
}
var L7 = new Set([
  "attack",
  "cast",
  "castAt",
  "dash",
  "pickup",
  "talk",
  "sit",
  "mount",
]);
var N7 = {
  ADDON_PAID_REQUIRED: "Đánh người tự động cần Add-on trả phí còn hạn.",
  BUSY: "Đang bận: lệnh trước còn đang chờ.",
  NOT_NOW: "Chưa thể làm lúc này.",
  NO_PATH: "Không có đường đi tới đó.",
  MOVEMENT_BLOCKED: "Đang bị khống chế, không đi được.",
  BAG_FULL: "Hành trang của bạn không đủ chỗ trống!",
  ITEM_LOCKED: "Vật phẩm đã bị khóa",
  ITEM_NO_DROP: "Vật phẩm này không thể vứt bỏ",
  SELL_NO_SHOP: "Hãy mở cửa hàng để bán vật phẩm",
  SELL_IN_FIGHT: "Trạng thái chiến đấu không thể bán vật phẩm",
  DASH_COOLDOWN: "Khinh công chưa hồi.",
  OUT_OF_RANGE: "Ngoài tầm.",
  NEEDS_TARGET: "Chiêu này cần chọn mục tiêu.",
  INVALID_TARGET: "Mục tiêu không hợp lệ.",
  CHARGING: "Đang lao tới.",
  REVIVE_CD: "Chưa thể về thành lúc này.",
  NO_CHARM: "Không còn Thế Thân Phù hoặc khu vực này không dùng được.",
  CAST_FAILED: "Không xuất chiêu được.",
  SAFE_ZONE: "Không thể đánh trong vùng an toàn.",
  PLAYER_DEAD: "Nhân vật đã trọng thương.",
  RATE_LIMIT: "Thao tác quá nhanh.",
  INVALID_COORDINATES: "Vị trí không hợp lệ.",
  COOLDOWN: "Chiêu chưa hồi.",
  NO_MANA: "Không đủ nội lực.",
};
var j7 = (i) => N7[i] || i;
var ui = null;
var E7 = ff({
  readable: plainUiText,
  escape: escapeUiHtml,
});
var T0 = null;
var H7 = createBattleScore({
  readable: plainUiText,
});
var Oy = "";
var j0 = 0;
var zx = false;
var zy = null;
var Ky = 0;
function q7() {
  if (!activeStage || !currentState || or) return;
  let i = Math.min(
    70,
    Math.max(
      32,
      Math.ceil(activeStage.viewCells()) + 5,
      fi?.hunting() || Ma?.isRunning() ? 45 : 0,
    ),
  );
  if (!(
    Math.abs(i - (currentState.viewIn ?? 0)) < 2 || performance.now() - Ky < 2e3
  )) {
    Ky = performance.now();
    sendCommand(
      "viewRange",
      {
        cells: i,
      },
      void 0,
      {
        quiet: true,
      },
    );
  }
}
function Kx(i = false) {
  zx = false;
  if (currentState.mapModels && currentState.mapModels !== zy) {
    zy = currentState.mapModels;
    activeStage.preloadModels?.(
      currentState.mapModels,
      currentState.player.map,
    );
  }
  let player = currentState.player,
    t = Object.fromEntries(
      Object.entries(player.equip || {}).map(([a, r]) => [
        a,
        r && [r.g, r.d, r.p, r.idx],
      ]),
    ),
    e = JSON.stringify([
      player.look,
      t,
      player.fashion,
      player.showFashion,
      player.mounted,
    ]);
  if (e !== Dy) {
    Dy = e;
    activeStage.refreshLook?.();
  }
  let o = (currentState.skills || []).map((a) => a.id).join(",");
  if (o !== Oy) {
    Oy = o;
    activeStage.preloadSkills?.((currentState.skills || []).map((a) => a.id));
  }
  if (i || activeStage.mapId !== currentState.player.map) {
    let a = currentState.player.map,
      r = readableText(currentState.mapName) || "",
      l = loadingScreen.show({
        mapId: a,
        mapName: r,
        fromName: Jy,
        subtitle: "Đang dịch chuyển qua bản đồ mới...",
      });
    Jy = r;
    al();
    let d = (ns = activeStage
      .setMap(a)
      .then(() => loadingScreen.hide(350, l))
      .catch((s) => {
        if (!(ns !== d || currentState.player.map !== a)) {
          loadingScreen.fail(s.message || "Chưa tải được bản đồ mới.", [
            {
              label: "Thử lại",
              run: () => Kx(true),
            },
            {
              label: "Tải lại trang",
              run: () => location.reload(),
            },
          ]);
        }
      })
      .finally(() => {
        if (ns === d) {
          ns = null;
        }
      }));
  } else (activeStage.syncNpcs(), activeStage.syncBuilds());
}
function vo(i, n) {
  i = A7(i, n?.http);
  if (i) {
    j0 = performance.now();
  }
  if (!(!i || !activeGame.apply(i, n))) {
    if (
      currentState &&
      (currentState.player.map !== i.player.map ||
        currentState.motionEpoch !== i.motionEpoch)
    ) {
      Lr?.stop();
      il?.stop();
      rr.stop();
    }
    currentState = activeGame.state;
    for (let [t, e] of Object.entries(Fc))
      (currentState.mouseSkills?.[t] ?? null) !== e.id &&
        (currentState.mouseSkills = {
          ...currentState.mouseSkills,
          [t]: e.id,
        });
    Xo?.sync();
    if (activeStage) {
      activeStage.receiveMotion(currentState);
      if (document.hidden) {
        zx = true;
      } else {
        Kx();
      }
    }
    if (activeStage?.crowd) {
      let t = o3 + 120 - performance.now();
      if (t > 0) {
        y0 ??= setTimeout(() => {
          y0 = null;
          renderHud();
        }, t);
        return;
      }
    }
    renderHud();
  }
}
var o3 = 0;
var y0 = null;
function renderHud() {
  o3 = performance.now();
  if (y0 != null) {
    clearTimeout(y0);
    y0 = null;
  }
  if (activeStage && !ns) {
    c1(currentState);
  }
  let player = currentState.player,
    stats = currentState.stats;
  Jr();
  E7.sync(currentState);
  T0?.sync(currentState);
  let t = H7.sync(currentState);
  Ar?.wait(player.channel, currentState.time + (performance.now() - j0));
  Kc?.sync(currentState);
  queryElement("#hud").textContent =
    `${readableText(player.name)} · Cấp ${player.level} · HP ${Math.ceil(player.life)}/${stats.maxLife} · MP ${Math.ceil(player.mana)}/${stats.maxMana} · EXP ${player.exp} · ${formatMoneyText(player.cash)}`;
  queryElement("#map-info").textContent =
    `${readableText(currentState.mapName)} · ${Math.floor(player.x / 8)},${Math.floor(player.y / 16)}${or ? " · Mất kết nối" : ""}`;
  Y7();
  let e = queryElement("#npc-filter").value.toLowerCase(),
    o = currentState.npcs
      .filter((x) => plainUiText(x.name).toLowerCase().includes(e))
      .map(
        (x) =>
          `<li data-id="${x.idx}"><span>${escapeUiHtml(plainUiText(x.name))}</span><small>${x.mon ? "⚔" : "💬"} ${Math.floor(x.x / 8)},${Math.floor(x.y / 16)}</small></li>`,
      )
      .join("");
  if (o !== Ry) {
    queryElement("#npc-list").innerHTML = o;
    Ry = o;
  }
  queryElement("#server-actions").querySelector(
    '[data-command="run"]',
  ).textContent = player.run ? "Đi bộ" : "Chạy";
  queryElement("#server-actions").querySelector(
    '[data-command="sit"]',
  ).textContent = player.sit ? "Đứng" : "Ngồi";
  queryElement("#server-actions").querySelector(
    '[data-command="mount"]',
  ).textContent = player.mounted ? "Xuống ngựa" : "Lên ngựa";
  queryElement("#server-actions").querySelector(
    '[data-command="pk"]',
  ).textContent = fa(player).label;
  B0?.sync(currentState);
  queryElement("#server-actions").querySelector(
    '[data-command="targetMode"]',
  ).textContent = d3();
  if (So) {
    v0();
  }
  {
    let x = si.get("drop"),
      b = activeStage?.selected;
    if (x && b && b !== So) {
      let v = currentState.npcs.find((y) => y.idx === b);
      if (!v || M0(v) > x) {
        activeStage.select(0);
      }
    }
  }
  if (er) {
    let x = currentState.npcs.find((b) => b.idx === er);
    if (!x?.mon || x.mon.dead) {
      er = 0;
    } else {
      if (player.moving && M0(x) > tr(currentState.basicSkill) + 0.5) {
        er = 0;
        sendCommand("stop");
      }
    }
  }
  let a = Zs.page(),
    r = (x, b) => (Za?.keyFor(x) ?? b) || "·",
    l = currentState.mouseSkills?.right,
    d = (x) =>
      `<img src="assets/skill/${encodeURIComponent(x.s.icon || x.id)}.webp" alt="">`,
    s = (x) => (x ? Math.max(0, (x.cdAt || 0) - currentState.time) : 0),
    p = (x) => {
      let b = s(x);
      if (!(b > 0)) return (x && Bx.delete(x.id), 0);
      let v = Math.max(Bx.get(x.id) || 0, x.cd || 0, b);
      Bx.set(x.id, v);
      return b / v;
    },
    h = (x) => (s(x) > 0 ? " cd" : ""),
    g = (x) => {
      let b = p(x);
      return b > 0 ? ` style="--cd:${b.toFixed(3)}"` : "";
    },
    u = (x) => {
      let b = s(x);
      return b > 0
        ? `<b class="cdsweep"></b><em class="cdov">${b >= 1e4 ? Math.ceil(b / 1e3) : (b / 1e3).toFixed(1)}</em>`
        : "";
    },
    c = (x, b) => {
      let v = resolveHotbarSlot(currentState, x),
        y = b ? `<span>${escapeUiHtml(b)}</span>` : "";
      if (!v)
        return `<button class="slot empty" data-addon="1" data-hb-i="${x}" aria-label="Ô ${(x % 8) + 1}">${y}</button>`;
      if (v.kind === "item") {
        let M = Ti(v.g, v.d, v.p),
          E = currentState.itemCd?.[v.key],
          S = E ? Math.max(0, E[0] - currentState.time) : 0,
          P =
            S > 0
              ? `<b class="cdsweep"></b><em class="cdov">${S >= 1e4 ? Math.ceil(S / 1e3) : (S / 1e3).toFixed(1)}</em>`
              : "";
        return `<button class="slot ${v.count ? "" : "empty"}${v.worn ? " worn" : ""}${S > 0 ? " cd" : ""}" data-hslot="${x}" data-hb-i="${x}" aria-label="${escapeUiHtml(readableText(v.named?.name || v.key))}"${S > 0 ? ` style="--cd:${Math.min(1, S / (E[1] || S)).toFixed(3)}"` : ""}>${y}${M ? `<img src="${M}" alt="">` : ""}<b class="cnt">${v.count}</b>${P}</button>`;
      }
      let skill = v.skill,
        C = escapeUiHtml(readableText(skill.s.name)),
        T = Za?.letterFor(skill.id),
        $ = hotbarSkillLevel(currentState, v);
      return `<button class="slot ${skill.id === l ? "rsel" : ""}${h(skill)}" data-kslot="${x}" data-hb-i="${x}" data-tip-skill="${skill.id}" data-tip-level="${$}" aria-label="${C} · cấp ${$}"${g(skill)}>${y}${d(skill)}${T ? `<b class="kl">${T}</b>` : ""}<small class="hb-skill-level">Cấp ${$}</small>${u(skill)}</button>`;
    },
    m = (x) =>
      `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${x ? "M4.5 7V5a3.5 3.5 0 0 1 7 0v2" : "M4.5 7V5a3.5 3.5 0 0 1 6.6-1.6"}" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="7" width="10" height="7" rx="1.2" fill="currentColor"/></svg>`,
    f = Js
      ? Zs.rows()
          .slice()
          .reverse()
          .map(
            ({ page, locked }) =>
              `<div class="hb-row">${Array.from(
                {
                  length: 8,
                },
                (v, y) => c(page * 8 + y, ""),
              ).join(
                "",
              )}<b class="hb-pn">${page + 1}</b><button type="button" class="hb-lock${locked ? " on" : ""}" data-hblock="${page}" aria-pressed="${locked}" aria-label="${locked ? `Mở khóa trang ${page + 1}` : `Khóa trang ${page + 1}`}" title="${locked ? `Trang ${page + 1} đang khóa, bấm để mở` : `Khóa trang ${page + 1}: chuyển trang sẽ bỏ qua trang này`}">${m(locked)}</button></div>`,
          )
          .join("")
      : "",
    w =
      (f ? `<div class="hb-sub">${f}</div>` : "") +
      `<div class="hb-page"><button type="button" data-hb="-1" aria-label="Trang trước">▲</button><b>${a + 1}</b><button type="button" data-hb="1" aria-label="Trang sau">▼</button></div>` +
      Array.from(
        {
          length: 8,
        },
        (x, b) => c(a * 8 + b, r(`slot${b}`, String(b + 1))),
      ).join("") +
      `<button type="button" class="hb-all${Js ? " on" : ""}" data-hball="1" aria-label="${Js ? "Đóng các trang mở ra" : "Hiện tất cả trang"}">${Js ? "▼" : "▲"}</button>` +
      (() => {
        let x = currentState.skills.find(
            (v) =>
              v.id ===
              (currentState.mouseSkills?.left || currentState.basicSkill),
          ),
          b = currentState.skills.find(
            (v) => v.id === currentState.mouseSkills?.right,
          );
        return `<div class="hb-mouse"><button class="slot${h(x)}" data-mpick="left"${g(x)} ${x ? `data-tip-skill="${x.id}" data-tip-level="${x.lv || 1}"` : 'aria-label="Chuột trái"'}>${x ? d(x) : ""}<i>🖱 T</i>${u(x)}</button><button class="slot ${b ? "" : "empty"}${h(b)}" data-mpick="right"${g(b)} ${b ? `data-tip-skill="${b.id}" data-tip-level="${b.lv || 1}"` : 'aria-label="Chuột phải"'}>${b ? d(b) : ""}<i>🖱 P</i>${u(b)}</button></div>`;
      })();
  Za?.refreshPicker();
  {
    let practice = currentState.player.practice,
      practiceBarElement = document.getElementById("practice-bar");
    if (practice && !practiceBarElement) {
      practiceBarElement = document.createElement("div");
      practiceBarElement.id = "practice-bar";
      practiceBarElement.innerHTML = "<span>Tu luyện</span><i></i>";
      document.body.appendChild(practiceBarElement);
    }
    if (practiceBarElement) {
      practiceBarElement.hidden = !practice;
      if (practice) {
        practiceBarElement.querySelector("span").textContent =
          `Tu luyện ${practice.exp}/${practice.need}`;
        practiceBarElement.querySelector("i").style.width =
          `${Math.min(100, (practice.exp / Math.max(1, practice.need)) * 100)}%`;
      }
    }
  }
  if (w !== ts) {
    queryElement("#hotbar").innerHTML = w;
    ts = w;
  }
  if (currentState.dialog?.id !== Hy) {
    let x = performance.now();
    Hy = currentState.dialog?.id;
    queryElement("#dialog").hidden = !currentState.dialog;
    if (currentState.dialog) {
      let dialog = currentState.dialog,
        v = plainUiText(dialog.npc),
        y = dialog.kind === "talk";
      queryElement("#dialog .npc-dlg").dataset.kind = y ? "talk" : "say";
      queryElement("#dlg-npc").textContent = v;
      queryElement("#dlg-npc").hidden =
        !v ||
        plainUiText(dialog.msg)
          .slice(0, v.length + 24)
          .includes(v);
      queryElement("#dlg-msg").innerHTML = gr(readableText(dialog.msg));
      queryElement("#dlg-msg").scrollTop = 0;
      let k =
        /^(?:nhiệm vụ chuyển sinh\s*-\s*cải lão hoàn đồng|phụ tu môn phái|nhiệm vụ sư môn mới)$/iu;
      queryElement("#dlg-opts").innerHTML = dialog.options
        .map((M, E) =>
          k.test(readableText(M).trim())
            ? ""
            : `<button type="button" data-option="${E}">${gr(readableText(M))}</button>`,
        )
        .join("");
      let C = queryElement("#dialog .dlg-face"),
        T = dialog.id;
      if (C) {
        C.classList.remove("pic");
        C.style.backgroundImage = "";
      }
      let $ =
        v &&
        [...activeGame.npcs.values()]
          .filter((M) => M.talkable && !M.mon && plainUiText(M.name) === v)
          .sort(
            (M, E) =>
              Math.hypot(M.x - player.x, M.y - player.y) -
              Math.hypot(E.x - player.x, E.y - player.y),
          )[0];
      if (C && $ && activeStage?.npcPortrait) {
        activeStage
          .npcPortrait($.idx)
          .then((M) => {
            if (!(!M || currentState?.dialog?.id !== T)) {
              C.style.backgroundImage = `url(${M}), radial-gradient(circle at 50% 35%, #4A4D53, #24262A)`;
              C.classList.add("pic");
            }
          })
          .catch(() => {});
      }
      globalThis.__dlgOpenMs = Math.round(performance.now() - x);
    }
  }
  if (
    currentState.prompt?.id !== qy &&
    ((qy = currentState.prompt?.id),
    (queryElement("#prompt").hidden = !currentState.prompt),
    currentState.prompt)
  ) {
    let prompt = currentState.prompt,
      b = queryElement("#prompt-input"),
      v = prompt.type === "number";
    queryElement("#prompt-title").textContent = plainUiText(prompt.title);
    b.type = v ? "number" : "text";
    b.value = plainUiText(prompt.default ?? "");
    b.required = v;
    b.inputMode = v ? "numeric" : "text";
    for (let y of ["min", "max", "step", "maxlength"]) b.removeAttribute(y);
    if (v) {
      b.min = prompt.min;
      b.max = prompt.max;
      b.step = "1";
    } else {
      if (prompt.max > 0) {
        b.maxLength = prompt.max;
      }
    }
    b.removeAttribute("aria-invalid");
    queryElement("#prompt-help").textContent = v
      ? `Số lượng: từ ${prompt.min} đến ${prompt.max}.`
      : "";
    queryElement("#prompt-help").hidden = !v;
    queryElement("#prompt-error").hidden = true;
  }
  if ($e) {
    $e.syncShop(currentState);
    $e.syncEnhance(currentState);
    queryElement("#shop").hidden = true;
  } else {
    if (currentState.shop?.id !== Py) {
      Py = currentState.shop?.id;
      queryElement("#shop").hidden = !currentState.shop;
      if (currentState.shop) {
        queryElement("#shop-title").textContent = "Cửa hàng";
        queryElement("#shop-list").innerHTML = currentState.shop.items
          .map(
            (x, b) =>
              `<p>${escapeUiHtml(readableText(x.name))} · ${formatMoneyText(x.price)} <button data-buy="${b}">Mua 1</button></p>`,
          )
          .join("");
      }
    }
  }
  queryElement("#shop-cash").textContent = formatMoneyText(player.cash);
  nl?.sync();
  e3?.sync(t);
  if (Ye && activeStage) {
    let x = activeGame.npcs.get(Ye);
    if (x && Math.hypot(x.x - player.x, x.y - player.y) < w7) {
      let b = Ye,
        v = k0;
      Ye = null;
      sendCommand("stop").then(
        (y) =>
          y &&
          v === k0 &&
          sendCommand("talk", {
            target: b,
          }),
      );
    }
  }
  tp();
  q7();
  ca?.refresh();
  $e?.refresh();
  m0?.sync();
  Sa?.refresh();
  fi?.observe();
  Ma?.sync();
  Vo?.tick();
  fi?.refresh();
  ir?.refresh();
  Ri();
}
function el(i) {
  if (i === "gm" && !currentState?.gm && !currentState?.tester) {
    m0?.openReport();
    Ri();
    return;
  }
  if (ca && i === "equip") {
    ca.openChar(true);
    Ri();
    return;
  }
  if (ca && i === "inv") {
    ca.openBag(true);
    Ri();
    return;
  }
  if ($e && i === "skills") {
    $e.openSkills();
    Ri();
    return;
  }
  if ($e && i === "team") {
    $e.openTeam();
    Ri();
    return;
  }
  if (m0 && i === "gm" && (currentState.gm || currentState.tester)) {
    m0.open();
    Ri();
    return;
  }
  if (nl && i === "quest") {
    nl.open();
    Ri();
    return;
  }
  Ye = null;
  rr.stop();
  document.body.classList.remove("nav-open", "dock-open");
  oo = i;
  w0 = "";
  queryElement("#win").hidden = false;
  tp();
  Ri();
}
function tp() {
  if (!oo || queryElement("#win").hidden) return;
  let i = JSON.stringify(
    oo === "gm"
      ? [
          oo,
          currentState.gm,
          currentState.player.map,
          currentState.player.level,
          currentState.player.cash,
          currentState.player.faction,
          currentState.player.route,
        ]
      : [
          oo,
          characters,
          currentState.wardrobe,
          currentState.player.showFashion,
          currentState.gm,
          currentState.player.map,
          currentState.inventory,
          currentState.equipment,
          currentState.player.level,
          currentState.player.pot,
          currentState.stats,
          currentState.player.life,
          currentState.player.mana,
          currentState.player.cash,
          currentState.player.tasks,
          currentState.player.skills,
          currentState.freePoints,
          currentState.mouseSkills,
          currentState.gtasks,
          currentState.player.taskNotes,
          currentState.team?.team,
        ],
  );
  if (i === w0) return;
  w0 = i;
  let player = currentState.player,
    t;
  if (oo === "inv" || oo === "equip")
    ((queryElement("#win-title").textContent =
      oo === "inv" ? "Hành trang" : "Nhân vật · Trang bị"),
      (t =
        (oo === "inv"
          ? '<p class="char-row"><button data-win="wardrobe">👘 Tủ ngoại trang</button></p>'
          : "") + renderEquipmentSummary(currentState, oo, plainUiText)));
  else if (oo === "wardrobe")
    ((queryElement("#win-title").textContent = "Tủ ngoại trang"), (t = V7()));
  else if (oo === "chars")
    ((queryElement("#win-title").textContent = "Nhân vật của tôi"), (t = X7()));
  else if (oo === "gm")
    ((queryElement("#win-title").textContent = "GM"), (t = Q7()));
  else if (oo === "skills") {
    queryElement("#win-title").textContent = "Võ công";
    let e = currentState.mouseSkills?.right,
      o = e && readableText(activeGame.skillTable.get(e)?.name || ""),
      a = `<p class="char-row">🖱 Trái: <b>Đánh thường</b> (theo vũ khí) · 🖱 Phải: <b>${e ? escapeUiHtml(o) : "chưa chọn"}</b>${e ? ' <button data-mouse-clear="right">Bỏ</button>' : ""}</p>`,
      r = (d) => {
        let s = escapeUiHtml(readableText(d.name)),
          p = d.level > 0,
          h = d.level >= d.max,
          g = e === d.id,
          u = (d.subs || []).map((c) => escapeUiHtml(readableText(c))).join(`
`);
        return (
          `<div class="sk-card${p ? "" : " sk-new"}${g ? " sk-right" : ""}" title="${
            u
              ? `Đi kèm (lên cấp cùng):
` + u
              : s
          }"><img class="sk-ico" src="/assets/skill/${encodeURIComponent(d.icon || d.id)}.webp" alt="" onerror="this.style.visibility='hidden'"><div class="sk-info"><b>${s}</b><span class="sk-lv">${d.level}<i>/${d.max}</i>${d.passive ? " · bị động" : d.type === "15" ? " · trận" : ""}${d.subs?.length ? ` · +${d.subs.length} chiêu phụ` : ""}</span><span class="sk-btns"><button data-learn="${d.id}" ${h ? "disabled" : ""} title="${p ? "Nâng cấp" : "Học"}">${h ? "Tối đa" : p ? "+1" : "Học"}</button>` +
          (d.passive
            ? ""
            : `<button data-mouse-right="${d.id}" ${d.right ? "" : "disabled"} title="${d.right ? "Gán vào chuột phải" : "Học chiêu trước (chỉ chiêu chủ động của môn phái)"}">${g ? "✓ Chuột phải" : "Chuột phải"}</button>`) +
          "</span></div></div>"
        );
      },
      l = [
        ["active", "Chủ động"],
        ["passive", "Bị động"],
        ["other", "Khác (đã học)"],
      ]
        .map(([d, s]) => {
          let p = currentState.availableSkills.filter(
            (h) => (h.group || (h.passive ? "passive" : "active")) === d,
          );
          return p.length
            ? `<h4 class="sk-group">${s}</h4><div class="sk-grid">${p.map(r).join("")}</div>`
            : "";
        })
        .join("");
    t =
      a +
      (currentState.availableSkills.length
        ? l
        : "<p>Hãy đối thoại với NPC để gia nhập môn phái. Đánh thường đã có trên thanh kỹ năng.</p>");
  } else
    oo === "team"
      ? ((queryElement("#win-title").textContent = "Tổ đội"),
        (t = Hb(currentState, {
          escape: escapeUiHtml,
        })))
      : (t = "");
  queryElement("#win-body").innerHTML = t;
}
var Vc = 0;
var Xc = 0;
var a3 = false;
function Jr() {
  let i = !!currentState?.player?.dead,
    deadmsgElement = document.getElementById("deadmsg");
  if (!i) {
    Vc = 0;
    Xc = 0;
    if (deadmsgElement) {
      deadmsgElement.hidden = true;
    }
    return;
  }
  if (!deadmsgElement) {
    deadmsgElement = document.createElement("div");
    deadmsgElement.id = "deadmsg";
    deadmsgElement.style.pointerEvents = "auto";
    deadmsgElement.innerHTML =
      '<p style="margin:0 0 10px">Bạn đã bị hạ gục. Chờ Nga My hồi sinh (Đại Bi Chú) hoặc</p><button style="padding:6px 14px">Hồi sinh về thành</button><button class="revive-here" style="padding:6px 14px;margin-left:8px" hidden>Hồi sinh tại chỗ</button>';
    deadmsgElement.querySelector("button").onclick = () =>
      sendCommand("revive");
    deadmsgElement.querySelector(".revive-here").onclick = () =>
      sendCommand("reviveHere");
    let e = document.createElement("button");
    e.className = "revive-charm";
    e.style.cssText = "padding:6px 14px;margin-left:8px";
    e.onclick = () => sendCommand("reviveCharm");
    deadmsgElement.appendChild(e);
    document.body.appendChild(deadmsgElement);
  }
  deadmsgElement.querySelector(".revive-here").hidden = !(Vc > Date.now());
  let t = deadmsgElement.querySelector(".revive-charm");
  t.hidden = !(Xc > Date.now());
  t.textContent = a3
    ? "Hồi sinh tại chỗ (Thế Thân Phù đã dùng)"
    : "Dùng Thế Thân Phù hồi sinh tại chỗ";
  deadmsgElement.hidden = false;
}
function Vy(i) {
  let autoStoppedElement = document.getElementById("auto-stopped");
  if (!autoStoppedElement) {
    autoStoppedElement = document.createElement("dialog");
    autoStoppedElement.id = "auto-stopped";
    autoStoppedElement.className = "lg-glass";
    autoStoppedElement.setAttribute("aria-labelledby", "auto-stopped-title");
    autoStoppedElement.style.cssText =
      "margin:auto;box-sizing:border-box;width:min(400px,calc(100% - 32px));padding:20px;color:#fff;background:#242527;border:1px solid #817153;border-radius:12px";
    autoStoppedElement.innerHTML =
      '<strong id="auto-stopped-title">Auto đã dừng</strong><p></p><form method="dialog"><button class="lg-btn" autofocus>Đóng</button></form>';
    document.body.append(autoStoppedElement);
  }
  autoStoppedElement.querySelector("p").textContent = i;
  if (!autoStoppedElement.open) {
    autoStoppedElement.showModal();
  }
}
function Ex() {
  k0++;
  Ye = null;
  bi = null;
  er = 0;
  Vo?.cancel();
  if (currentState?.player?.sit) {
    sendCommand(
      "sit",
      {
        enabled: false,
      },
      void 0,
      {
        quiet: true,
      },
    );
  }
  if (currentState?.dialog) {
    sendCommand(
      "dismissDialog",
      {
        dialog: currentState.dialog.id,
      },
      void 0,
      {
        quiet: true,
      },
    );
  }
  document.getElementById("task-face")?.remove();
  sendCommand(
    "autoMode",
    {
      kind: "",
    },
    void 0,
    {
      quiet: true,
    },
  );
  sendCommand("stop", {}, void 0, {
    quiet: true,
  });
}
function u0(i, n) {
  let t = k0;
  sendCommand(
    "npcFind",
    {
      name: i,
      ...(n
        ? {
            map: n,
          }
        : {}),
    },
    void 0,
    {
      quiet: true,
    },
  ).then((e) => {
    if (t !== k0) return;
    let o = n ? e?.found?.find((a) => a.map === n) : e?.found?.[0];
    if (o && Vo) {
      Vo.go({
        map: o.map,
        x: o.x,
        y: o.y,
        npc: i,
        label: i,
      });
    } else {
      Jn(`Không tìm thấy ${i}`);
    }
  });
}
function Dc(i, n, t) {
  Ye = t || null;
  sendCommand(
    "travel",
    {
      x: i,
      y: n,
    },
    void 0,
    {
      quiet: true,
    },
  ).then((e) => {
    if (!e) {
      Ye = null;
    }
  });
}
function Uc(i, n) {
  if (i.player.stall) {
    $e?.tradeStall?.browse(i.player.id);
    return;
  }
  ir?.playerMenu(i, n);
}
function Qc(i, { chase = Ix() } = {}) {
  if (!i) {
    So = 0;
    return;
  }
  let t = activeGame.npcs.get(i);
  if (t) {
    document.body.classList.remove("dock-open");
    activeStage.select(i);
    if (t.player) {
      So = si.get("oneTapLock") ? i : 0;
      if (t.mon && !t.mon.dead) {
        Ye = null;
        S0(i, {
          chase,
        });
      } else {
        if (
          !matchMedia("(pointer:fine)").matches &&
          t.player.stall &&
          !currentState?.stall?.selling
        ) {
          $e?.tradeStall?.browse(t.player.id);
        } else {
          if (
            !matchMedia("(pointer:fine)").matches &&
            si.get("tapPlayer") === "menu"
          ) {
            Uc(t);
          }
        }
      }
      return;
    }
    if (t.mon) {
      So = si.get("oneTapLock") ? i : 0;
      Ye = null;
      S0(i, {
        chase,
      });
    } else {
      if (t.wall || t.summon) {
        Ye = null;
      } else {
        if (
          Math.hypot(t.x - currentState.player.x, t.y - currentState.player.y) <
          n3
        ) {
          sendCommand("talk", {
            target: i,
          });
        } else {
          Ye = i;
          activeStage.predictMove(t.x, t.y);
          sendCommand("move", {
            x: t.x,
            y: t.y,
          }).then((e) => {
            if (!e) {
              activeStage.cancelPrediction();
            }
          });
        }
      }
    }
  }
}
function Dx() {
  let i = activeStage?.mouse;
  return i &&
    performance.now() - i.at < 1e4 &&
    matchMedia("(pointer:fine)").matches
    ? i.cell
    : null;
}
function castSkill(i, n, t = null, e = {}) {
  let o = (y) => ({
      ...y,
      ...(e.addonPlayerAuto
        ? {
            addonPlayerAuto: true,
          }
        : {}),
      ...(e.addonAuto
        ? {
            addonAuto: e.addonAuto,
          }
        : {}),
    }),
    a = (y, k) =>
      sendCommand(y, o(k), void 0, {
        onRefusal: e.onRefusal,
      }),
    r = (y, k, C) => P7(y, o(k), C, e.onRefusal);
  if (bi && !e.keepSticky && +i !== bi.skill && !E0) {
    bi = null;
  }
  fi?.beforeCast(i);
  if (
    currentState?.player &&
    Qp(
      currentState.player,
      activeGame.skillTable.get(i)?.type,
      activeStage?.serverNow?.(),
    )
  )
    return;
  {
    let y = ax(currentState, i, activeGame.skillTable.get(i));
    if (y) {
      Jn(y);
      return;
    }
  }
  let l = !t && activeGame.npcs.get(n ?? (v0() || activeStage?.selected));
  if (Dd(i, l)) {
    r("cast", {
      skill: i,
      target: l.idx,
    });
    return;
  }
  let d = !t && Dx(),
    s = activeGame.skillTable.get(i),
    p = currentState?.skills?.find((y) => y.id === i);
  if (+i == 20) {
    g3(t || d);
    return;
  }
  if (
    !t &&
    !d &&
    C0() &&
    Fl(s) &&
    !(p?.attack !== false && (n ?? v0())) &&
    currentState?.player
  ) {
    let player = currentState.player,
      k = E1(
        [player.fx ?? player.x, player.fy ?? player.y],
        activeStage?.player?.group?.rotation?.y,
        Math.max(0.8, tr(i) - 0.05),
      );
    r("castAt", {
      skill: i,
      x: k[0],
      y: k[1],
    });
    return;
  }
  if (p?.attack === false && String(s?.type) !== "20") {
    if (p.valid === 16) {
      let player = currentState.player,
        $ = [player.fx ?? player.x, player.fy ?? player.y],
        M = tr(i),
        E = (P) =>
          P?.player?.dead &&
          Math.hypot((P.fx ?? P.x) - $[0], (P.fy ?? P.y) - $[1]) <= M,
        S =
          (n ?? activeStage?.selected) &&
          activeGame.npcs.get(n ?? activeStage?.selected);
      if (!E(S)) {
        S = [...activeGame.npcs.values()]
          .filter(E)
          .sort(
            (P, q) =>
              Math.hypot((P.fx ?? P.x) - $[0], (P.fy ?? P.y) - $[1]) -
              Math.hypot((q.fx ?? q.x) - $[0], (q.fy ?? q.y) - $[1]),
          )[0];
      }
      if (!S) {
        Jn("Đại Bi Chú: cần một người chơi đã bị hạ gục trong tầm.");
        return;
      }
      activeStage.select(S.idx);
      r("cast", {
        skill: i,
        target: S.idx,
      });
      return;
    }
    if (n === void 0) {
      n = activeStage?.selected || 0;
    }
    if (p.valid & 8192) {
      let T = n && activeGame.npcs.get(n),
        $ =
          (T?.summon &&
            (!(p.valid & 16384) ||
              T.summon.ownerName === currentState.player.name)) ||
          (p.valid & 48 && T?.mon?.dead && !T.player);
      r("cast", {
        skill: i,
        target: $ ? T.idx : 0,
      });
      return;
    }
    if (p.valid & 32) {
      let T = n && activeGame.npcs.get(n);
      r("cast", {
        skill: i,
        target: T?.mon?.dead ? T.idx : 0,
      });
      return;
    }
    let y = t || d;
    if (((s?.ref === 1 && +s.msl > 0) || Fl(s)) && y) {
      r("castAt", {
        skill: i,
        x: y[0],
        y: y[1],
      });
      return;
    }
    let k = n && activeGame.npcs.get(n),
      player = currentState.player;
    if (
      p.valid & 4 &&
      k?.player &&
      !k.player.dead &&
      Math.hypot(
        (k.fx ?? k.x) - (player.fx ?? player.x),
        (k.fy ?? k.y) - (player.fy ?? player.y),
      ) <= tr(i)
    ) {
      r("cast", {
        skill: i,
        target: k.idx,
      });
      return;
    }
    if (p.valid & 4 && si.get("ally") === "lowhp" && !e.aimed) {
      let T = H1(
        currentState.team?.team?.members?.filter(
          ($) => $.zid !== currentState.team.team.self,
        ),
        currentState.npcs,
        {
          x: player.fx ?? player.x,
          y: player.fy ?? player.y,
        },
        tr(i),
      );
      if (T) {
        r("cast", {
          skill: i,
          target: T.idx,
        });
        return;
      }
    }
    r("cast", {
      skill: i,
      target: 0,
    });
    return;
  }
  let h = String(s?.type) === "19";
  if (!t && d && (+s?.msl > 0 || String(s?.type) === "20" || h)) {
    let y = n && activeGame.npcs.get(n),
      k =
        (y?.mon && !y.mon.dead
          ? y
          : activeStage.pick?.(activeStage.mouse, true, 44)) ||
        activeStage.monsterNear?.(d[0], d[1], 1.5);
    if (k) {
      n = k.idx;
      activeStage.select(k.idx);
    } else {
      n = 0;
      t = d;
    }
  }
  if (n === void 0) {
    n = v0() || (Br() === "auto" && activeStage?.selected) || 0;
  }
  let g = n && activeGame.npcs.get(n),
    u = g?.mon && !g.mon.dead;
  if (+i == 366 && !u) {
    r("cast", {
      skill: i,
      target: 0,
    });
    return;
  }
  let c = e.aimed || fi?.groundCast(i) ? "manual" : Br();
  if (!u && !t) {
    let y = activeGame.skillTable.get(i),
      k = currentState?.skills.find((T) => T.id === i),
      C = +(k?.range ?? y?.range) || 96;
    if (k?.attack || +y?.msl > 0 || String(y?.type) === "20") {
      let player = currentState.player,
        $ = {
          x: player.fx ?? player.x,
          y: player.fy ?? player.y,
        },
        M = String(y?.target) === "2" && C <= 160,
        E = Th(Fa(currentState.npcs, $), {
          reach: j1(c, Math.min(15, Math.max(2, C / 32 + 0.5)), {
            melee: M,
          }),
          prio: si.get("prio"),
          kindOrder: si.get("kindOrder"),
          prefer: activeStage?.selected || 0,
        });
      if (E) {
        n = E.idx;
        g = E.n;
        u = true;
        if (c !== "manual") {
          activeStage.select(E.idx);
        }
      }
    }
  }
  if (u && !e.keepSticky && fi?.repeats(i)) {
    bi = {
      skill: +i,
      target: n,
      addon: true,
    };
    Yc = performance.now();
  }
  let m = activeGame.skillTable.get(i);
  {
    let y = t || (u && g ? [g.fx ?? g.x, g.fy ?? g.y] : Dx());
    if (y && activeStage?.player?.group && activeStage.pos) {
      activeStage.face(
        activeStage.player.group,
        y[0] * MAP_CELL_SIZE - activeStage.pos.x,
        (y[1] * MAP_CELL_SIZE - activeStage.pos.y) / 2,
      );
    }
  }
  if (
    (Br() === "manual" || (Xx() && si.get("moving") === "stand")) &&
    String(m?.type) !== "20"
  ) {
    let player = currentState.player,
      k = [player.fx ?? player.x, player.fy ?? player.y],
      C = Math.max(0.8, tr(i) - 0.3),
      T = u && g ? [g.fx ?? g.x, g.fy ?? g.y] : t,
      $ = u && T && Math.hypot(T[0] - k[0], T[1] - k[1]) <= C;
    if (!$ && !(+m?.msl > 0 || h)) {
      if (u) {
        Jn(
          Br() === "manual"
            ? "Mục tiêu ngoài tầm đánh (Mục tiêu: Thủ công) — đến gần rồi đánh."
            : "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh.",
        );
        f0?.flashRange?.(i);
        return;
      }
    } else if (!$) {
      if (!T) {
        let E = activeStage.player?.group?.rotation?.y || 0,
          S = -Math.sin(E),
          P = -2 * Math.cos(E),
          q = Math.hypot(S, P) || 1;
        T = [k[0] + (S / q) * C, k[1] + (P / q) * C];
      }
      let M = Math.hypot(T[0] - k[0], T[1] - k[1]);
      if (M > C) {
        T = [k[0] + ((T[0] - k[0]) / M) * C, k[1] + ((T[1] - k[1]) / M) * C];
      }
      r("castAt", {
        skill: i,
        x: T[0],
        y: T[1],
      });
      return;
    }
  }
  let w = +m?.msl > 0 || String(m?.type) === "20" || h;
  if (u || !w) {
    if (String(m?.type) === "20") {
      a("cast", {
        skill: i,
        target: u ? n : 0,
      });
    } else {
      r(
        "cast",
        {
          skill: i,
          target: u ? n : 0,
        },
        u ? n : 0,
      );
    }
    return;
  }
  let player = currentState.player,
    b = [player.fx ?? player.x, player.fy ?? player.y],
    v = t;
  if (!v) {
    let y = activeStage.player?.group?.rotation?.y || 0,
      k = -Math.sin(y),
      C = -2 * Math.cos(y),
      T = Math.hypot(k, C) || 1;
    v = [b[0] + (k / T) * 10, b[1] + (C / T) * 10];
  }
  if (String(m?.type) === "20") {
    a("castAt", {
      skill: i,
      x: v[0],
      y: v[1],
    });
  } else {
    r("castAt", {
      skill: i,
      x: v[0],
      y: v[1],
    });
  }
}
function Us(i) {
  castSkill(i);
}
var bi = null;
var Yc = 0;
var E0 = false;
addEventListener(
  "keydown",
  (i) => {
    if (i.key === "Shift") {
      E0 = true;
    }
  },
  true,
);
addEventListener(
  "keyup",
  (i) => {
    if (i.key === "Shift") {
      E0 = false;
    }
  },
  true,
);
var Gx = () => {
  E0 = false;
  if (!bi?.addon) {
    bi = null;
  }
};
addEventListener("blur", Gx);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    Gx();
  }
});
setInterval(() => {
  if (!bi || !currentState?.player || !activeStage) return;
  let player = currentState.player,
    { skill } = bi,
    t = activeGame.npcs.get(bi.target),
    e = currentState.skills?.find((s) => s.id === skill),
    o = activeGame.skillTable.get(skill),
    a = currentState.time + (performance.now() - j0),
    r = t ? M0(t) > tr(skill) : false,
    l =
      e &&
      activeStage.castAcceptance?.(skill, void 0, {
        followSkip: e.followSkip,
      }),
    d = resolveCastAction({
      target: bi.point
        ? bi.map === player.map
        : t &&
          t.map === player.map &&
          (bi.addon ? t.mon && !t.mon.dead : canAttackTarget(t, e, o)),
      dead: player.dead,
      known: !!e,
      barred: activeStage.mouseBlocked?.() || ax(currentState, skill, o),
      chasing: player.moving || !!activeStage.predict,
      shift: E0 || !!(bi.addon || bi.held),
      holds:
        Qp(player, o?.type, activeStage.serverNow?.()) ||
        activeStage.actHolds?.(player.act),
      ready:
        e &&
        s3(skill) &&
        (e.readyAt || 0) <= a + Math.max(30, H0() - 20) &&
        Vx(e, a),
      free: !l || l === He.RUN || l === He.NOW,
      far: r && (C0() || !t?.mon),
    });
  if (d === "stop") {
    bi = null;
    return;
  }
  if (!(d === "wait" || performance.now() - Yc < (r ? 400 : 120))) {
    Yc = performance.now();
    castSkill(skill, bi.target, bi.point || null, {
      keepSticky: true,
    });
  }
}, 50);
var Qs = null;
var Aa = {
  lock: 0,
  until: new Map(),
};
function r3(i, n) {
  if (!i) return;
  let t = Math.max(0, +i.cast || 0),
    e = Math.max(t, +i.cd || 0);
  Aa.lock = Math.max(Aa.lock, n + t);
  let o = [i.id];
  for (let a of activeGame.skillDeps?.cdShare || [])
    a.includes(i.id) && o.push(...a);
  for (let a of o) Aa.until.set(a, Math.max(Aa.until.get(a) || 0, n + e));
}
var s3 = (i) => performance.now() >= Math.max(Aa.lock, Aa.until.get(i) || 0);
function Vx(i, n) {
  let player = currentState.player,
    e = +activeGame.skillTable?.get(i.id)?.horse || 0;
  if (
    (e === 1 && player.mounted) ||
    (e === 2 && !player.mounted) ||
    (+i.mana || 0) > (player.mana ?? 1 / 0) ||
    ((+i.gasNeed || 0) > 0 && (player.gas || 0) < i.gasNeed) ||
    (i.gasLimit != null && (player.gas || 0) >= i.gasLimit)
  )
    return false;
  let formers = i.formers;
  if (formers?.length) {
    let [a, r] = currentState.lastCast || [];
    if (!(a > 0 && (a === i.id || formers.includes(a)) && n <= r)) return false;
  }
  return true;
}
function P7(i, n, t = 0, e) {
  let skill = n.skill,
    a = currentState?.skills?.find((u) => u.id === skill),
    r = t && activeGame.npcs.get(t),
    l = currentState ? currentState.time + (performance.now() - j0) : 0,
    d = Qs?.skill === skill && !Qs.interval && l >= Qs.at && l - Qs.at < 1e3,
    s = !!(
      activeStage &&
      a &&
      !currentState.player.dead &&
      (d || s3(skill) || (a.readyAt || 0) <= l + Math.max(30, H0() - 20)) &&
      Vx(a, l)
    );
  if (s && r) {
    let player = currentState.player,
      c = activeGame.skillTable.get(skill),
      m = Math.min(15, Math.max(2, (+(a?.range ?? c?.range) || 96) / 32 + 0.5));
    s =
      Math.hypot(
        (r.fx ?? r.x) - (player.fx ?? player.x),
        (r.fy ?? r.y) - (player.fy ?? player.y),
      ) <=
      m - 0.5;
  }
  let p = activeStage?.castAcceptance?.(skill, void 0, {
    followSkip: a?.followSkip,
  });
  {
    let u = currentState?.player?.act;
    if (
      p == null &&
      a?.followSkip &&
      activeStage?.actLive?.(u) &&
      u.d === 7 &&
      +u.p?.skill == +skill
    ) {
      p = He.SKIP;
    }
  }
  if (p === He.END || p === He.SKIP) {
    let u =
      p === He.SKIP ? Math.max(0, (+a?.cast || 0) - (+a?.burstMs || 0)) : 0;
    if (p === He.SKIP) {
      activeStage.skipBurst();
    } else {
      activeStage.cutSwing(true);
    }
    s = false;
    Qs = {
      skill,
      at: l + u,
      interval: +a?.interval || 0,
    };
    let c = (p === He.SKIP && +activeGame.skillDeps?.dep?.[skill]?.follow) || 0;
    if (c) {
      activeStage.predictCast(
        c,
        n.target || t,
        currentState?.skills?.find((m) => m.id === c) || null,
      );
    }
  } else (p === He.WAIT || p === He.DROP) && (s = false);
  if (activeStage?.actHolds?.(currentState.player.act)) {
    s = false;
  }
  let h = s && activeStage.predictCast(skill, t, a),
    g = {
      lock: Aa.lock,
      until: new Map(Aa.until),
    };
  if (h) {
    r3(a, performance.now());
  }
  return sendCommand(i, n, void 0, {
    onRefusal: e,
  }).then((u) => {
    if (
      h &&
      (!u || u.ended || u.skipped || (u.queued && !u.soon) || u.dropped)
    ) {
      activeStage.cancelCast(skill);
      Aa.lock = g.lock;
      Aa.until = g.until;
    }
    if (p === He.SKIP && !u?.skipped) {
      activeStage.skippedUnconfirmed = null;
    }
    if (u?.ended || u?.skipped) {
      let c = u.skipped ? Math.max(0, (+a?.cast || 0) - (+a?.burstMs || 0)) : 0,
        m =
          u.skipped &&
          +activeStage.ownAction?.skill ==
            (+activeGame.skillDeps?.dep?.[skill]?.follow || -1);
      if (u.skipped) {
        if (!m && !(performance.now() - (activeStage.skipAt || 0) < 1500)) {
          activeStage.skipBurst();
        }
      } else {
        activeStage.cutSwing(true);
      }
      Qs = {
        skill,
        at: l + c,
        interval: +a?.interval || 0,
      };
    }
    return u;
  });
}
function R7() {
  let i = currentState?.dialog?.id;
  Ye = null;
  rr.stop();
  queryElement("#dialog").hidden = true;
  Ri();
  if (i) {
    sendCommand("dismissDialog", {
      dialog: i,
    });
  }
}
function l3() {
  let i = currentState.npcs.filter((t) => !t.mon && t.talkable),
    n =
      i.find((t) => t.idx === activeStage.selected) ||
      i.sort(
        (t, e) =>
          Math.hypot(t.x - currentState.player.x, t.y - currentState.player.y) -
          Math.hypot(e.x - currentState.player.x, e.y - currentState.player.y),
      )[0];
  if (n) {
    Qc(n.idx);
  } else {
    Jn("Không có NPC để nói chuyện ở gần.");
  }
}
var si = lf({
  getName: () => currentState?.player?.name || "",
});
var _7 = (i) => si.get(i);
var D7 = {
  auto: "Tự động",
  semi: "Bán tự động",
  manual: "Thủ công",
};
var Br = () => si.get("mode");
function C0() {
  return Br() === "manual";
}
var d3 = () => `Mục tiêu: ${D7[Br()] || ""}`;
var Xx = () => !!il?.active;
var W7 = () => {
  let i = il?.active && il.vector;
  return i ? Id(i.x, i.y) : null;
};
var Wx = null;
var I7 = 0;
var Ya = "";
var c3 = () => {};
function F7() {
  let i = ["semi", "auto", "manual"],
    n = i[(i.indexOf(Br()) + 1) % i.length];
  si.set("mode", n);
  Jn(
    {
      auto: "Mục tiêu: Tự động — tự chọn quái gần nhất và đuổi theo",
      semi: "Mục tiêu: Bán tự động — chỉ tự chọn quanh tầm chiêu, không kéo về mục tiêu cũ",
      manual: "Mục tiêu: Thủ công — tự chọn mục tiêu, nhân vật đứng yên đánh",
    }[n],
  );
  if (currentState) {
    vo(currentState);
  }
}
var So = 0;
function Oc(i) {
  So = i || 0;
  if (activeStage) {
    activeStage.select(So);
  }
  f0?.lock?.(So);
  Qx?.update?.();
}
function v0() {
  let i = So && activeGame.npcs.get(So);
  return !i || i.mon?.dead || i.player?.dead ? ((So = 0), 0) : So;
}
var tr = (i) =>
  Math.max(
    1,
    (+(
      currentState?.skills?.find((n) => n.id === i)?.range ??
      activeGame.skillTable.get(i)?.range
    ) || 64) / 32,
  );
var M0 = (i) =>
  Math.hypot(
    (i.fx ?? i.x) - (currentState.player.fx ?? currentState.player.x),
    (i.fy ?? i.y) - (currentState.player.fy ?? currentState.player.y),
  );
var er = 0;
var Ix = () => matchMedia("(pointer:fine)").matches;
function S0(i, { standStill = C0(), chase = false } = {}) {
  let e = activeGame.npcs.get(i);
  if (chase) {
    standStill = false;
  }
  if (standStill && e && M0(e) > tr(currentState.basicSkill) + 0.3) {
    Jn(
      C0()
        ? "Mục tiêu ngoài tầm đánh (Mục tiêu: Thủ công) — đến gần rồi đánh."
        : "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh.",
    );
    return;
  }
  er = !chase && (standStill || !si.get("follow")) ? i : 0;
  return sendCommand("attack", {
    target: i,
  });
}
var Ja = null;
var O7 = 0;
function z7(i) {
  if (!Sx[i?.id]) {
    Jn("Không tìm thấy thư.");
    return;
  }
  if (!Ja) {
    Ja = $e.frame("jxlargemsg", "Thư");
    Ja.querySelector(".jxp-x").onclick = () => {
      Ja.hidden = true;
    };
    Ja.querySelector(".jxp-body").addEventListener("click", (n) => {
      let t = n.target.closest("[data-lm]");
      if (t) {
        Xy(Number(t.dataset.lm));
      }
    });
  }
  if (i.title) {
    Ja.querySelector(".jxp-head b").textContent = i.title;
  }
  Xy(i.id);
  Ja.hidden = false;
}
function Xy(i) {
  let n = Sx[i];
  if (!n) return;
  O7 = i;
  let [t, e, o] = n;
  Ja.querySelector(".jxp-body").innerHTML =
    `<div class="lm-text">${gr(o.replace(/<enter\s*\/>/gi, "<enter>"))}</div><div class="lm-nav"><button type="button" data-lm="${t}" ${t ? "" : "disabled"}>Trước</button><button type="button" data-lm="${e}" ${e ? "" : "disabled"}>Sau</button></div>`;
  Ja.querySelector(".lm-text").scrollTop = 0;
}
var Fx = 0;
var zc = 0;
function A0() {
  if (zc) {
    clearInterval(zc);
    zc = 0;
    Fx = 0;
  }
}
function K7(i, n) {
  A0();
  Fx = i;
  Jn(`Đang đi theo ${n}. Tự di chuyển để dừng.`);
  zc = setInterval(() => {
    let t = (currentState.players || []).find((r) => r.id === Fx),
      player = currentState.player;
    if (!t || t.map !== player.map || player.dead) {
      A0();
      Jn("Đã dừng đi theo.");
      return;
    }
    let o = Math.floor(t.fx ?? t.x),
      a = Math.floor(t.fy ?? t.y);
    if (
      Math.hypot(o - (player.fx ?? player.x), a - (player.fy ?? player.y)) > 2.5
    ) {
      activeStage.predictMove(o, a);
      sendCommand(
        "move",
        {
          x: o,
          y: a,
        },
        void 0,
        {
          quiet: true,
        },
      ).then((r) => {
        if (!r) {
          activeStage.cancelPrediction();
        }
      });
    }
  }, 600);
}
var B0 = null;
var p3 = (i) =>
  i ||
  ['#actions [data-action="pk"]', '#server-actions [data-command="pk"]']
    .map((n) => document.querySelector(n))
    .find((n) => n?.offsetParent);
function handleGameAction(i, n) {
  if (i === "fullscreen") {
    let t = document;
    (t.fullscreenElement
      ? t.exitFullscreen?.()
      : t.documentElement.requestFullscreen?.()
    )?.catch?.(() => {});
    return;
  }
  if (i === "turnLeft" || i === "turnRight") {
    let t = activeStage?.player?.group;
    if (!t || currentState?.player?.dead) return;
    let e = W0(t.rotation.y),
      a =
        (Math.round((Math.atan2(e.y, e.x) * 32) / Math.PI / 8) * 8 +
          (i === "turnLeft" ? -8 : 8) +
          64) %
        64,
      r = (a * Math.PI) / 32;
    sendCommand(
      "face",
      {
        dir: a,
      },
      void 0,
      {
        quiet: true,
      },
    ).then((l) => {
      if (l) {
        activeStage.face(t, Math.cos(r), Math.sin(r) / 2);
      }
    });
    return;
  }
  if (i === "holdCursor") {
    let t = activeStage?.toggleHoldCursor?.();
    Jn(
      t
        ? "Đi theo con trỏ: bật (bấm chuột hoặc L để tắt)"
        : "Đi theo con trỏ: tắt",
    );
    return;
  }
  if (i === "boxlock") {
    $e?.boxLock(n);
    return;
  }
  if (i === "buff") {
    sendCommand("buffGift");
    Jn("Nhận buff Nga My: Lưu Thủy, Bất Diệt, Liên Hoa, Phật Quang, Phật Âm");
    return;
  }
  if (i === "target" || i === "controls") {
    Wx?.open();
    return;
  }
  if (i === "levelUp") {
    sendCommand("levelUp");
    return;
  }
  if (i === "pk") {
    B0?.toggle(p3(n));
    return;
  }
  if (i === "pkToggle") {
    B0?.quickToggle();
    return;
  }
  if (i === "fast") {
    sendCommand("run", {
      enabled: !currentState.player.run,
    });
    return;
  }
  if (i === "uudai") {
    $e?.openUuDai();
    return;
  }
  if (i === "shop" || i === "mobile-shop") {
    $e?.openNguCac();
    return;
  }
  if (i === "cycleTarget") {
    n$();
    return;
  }
  if (i === "tradeSwitch") {
    T0?.tradeSwitch();
    return;
  }
  if (i === "whisperMode") {
    T0?.whisperMode();
    return;
  }
  if (i === "names" || i === "lifebars") {
    let t = activeStage.toggleOthers(i);
    Jn(
      `${i === "names" ? "Tên" : "Thanh máu"} người chơi khác: ${t ? "hiện" : "ẩn"}`,
    );
    return;
  }
  if (i === "zoomIn" || i === "zoomOut") {
    activeStage.zoomStep(i === "zoomIn" ? 1 : -1);
    return;
  }
  if (i === "clearChat") {
    Xo?.clear();
    return;
  }
  if (i === "chatTabNext" || i === "chatTabPrev") {
    Xo?.tabStep(i === "chatTabNext" ? 1 : -1);
    return;
  }
  if (i === "chanNext" || i === "chanPrev") {
    Xo?.channelStep(i === "chanNext" ? 1 : -1);
    return;
  }
  if (/^phrase\d$/.test(i)) {
    Xo?.say(x1[+i.slice(6)]);
    return;
  }
  if (i === "dashLoot") {
    e$();
    return;
  }
  if (i === "auto") {
    fi?.openAuto();
    return;
  }
  if (["autoBuff", "autoCombat", "autoDungeon", "autoSumon"].includes(i)) {
    fi?.toggleShortcut(i);
    return;
  }
  if (/^gear\d+$/.test(i)) {
    fi?.runSet(+i.slice(4));
    return;
  }
  if (i === "pickup") {
    let t = currentState.player.fx ?? currentState.player.x,
      e = currentState.player.fy ?? currentState.player.y,
      o = (currentState.ground || [])
        .filter((a) => Math.hypot(a.x - t, a.y - e) <= 4)
        .sort(
          (a, r) => Math.hypot(a.x - t, a.y - e) - Math.hypot(r.x - t, r.y - e),
        )[0];
    if (o) {
      sendCommand("pickup", {
        item: o.id,
      });
    }
    return;
  }
  rr.stop();
  if (i === "talk") {
    l3();
    return;
  }
  if (i === "lifeskill") {
    $e?.openLifeSkills();
    return;
  }
  if (i === "pet") {
    $e?.openPets();
    return;
  }
  if (i === "daily") {
    Wc?.open();
    return;
  }
  if (i === "battle") {
    $e?.battleInfo.open();
    return;
  }
  if (i === "tyvo") {
    Kc?.open();
    return;
  }
  if (["meridian", "pearl", "fair", "seal"].includes(i)) {
    let t = $e?.page3[i];
    if (t) {
      if (t.isOpen()) {
        t.close();
      } else {
        t.open();
      }
    }
    return;
  }
  if (i === "master") {
    Zy?.open();
    return;
  }
  if (i === "rank") {
    $e?.ladder.open();
    return;
  }
  if (
    [
      "inv",
      "equip",
      "skills",
      "quest",
      "gm",
      "chars",
      "wardrobe",
      "team",
    ].includes(i)
  )
    el(i);
  else if (i === "bigmap" && Sa?.isOpen()) Sa.close();
  else if (i === "bigmap" || (i === "npc" && Sa)) Sa?.open();
  else if (i === "worldmap") {
    let t = queryElement("#worldmap");
    if (t && !t.hidden) {
      t.hidden = true;
    } else {
      Px?.open();
    }
  } else if (i === "mapCycle") {
    let t = [queryElement("#worldmap"), queryElement("#bigmap")].filter(
      (e) => e && !e.hidden,
    );
    for (let e of t) e.hidden = true;
    if (!Lr?.minimapCycle?.(t.length > 0) && !t.length) {
      Sa?.open();
    }
  } else if (i === "addon") fi?.openAuto();
  else if (i === "npc")
    (document.body.classList.add("dock-open"),
      queryElement("#npc-list").parentElement.classList.add("open"),
      queryElement("#npc-filter").focus());
  else if (i === "settings") (N0(), document.body.classList.add("nav-open"));
  else if (i === "share") u3(location.origin + "/");
  else if (i === "save")
    sendCommand("save").then((t) => {
      if (t) {
        Jn("Đã lưu nhân vật trên server.");
      }
    });
  else if (i === "friends") ir?.openFriends();
  else if (i === "guild") ir?.openTong();
  else if (i === "interact") ir?.interactMenu(c3);
  else if (i === "trade") {
    let t = activeGame.npcs.get(activeStage.selected)?.player;
    if (t) {
      $e?.tradeStall?.apply(t.id);
    } else {
      Jn("Chọn một người chơi rồi bấm Giao dịch");
    }
  } else
    sendCommand(i, {
      enabled: !currentState.player[i === "mount" ? "mounted" : i],
    });
  Ri();
}
var G7 = {
  cap: "Nón",
  cloth: "Áo",
  shoe: "Quần / giày",
};
function V7() {
  let showFashion = currentState.player.showFashion,
    n =
      currentState.wardrobe
        .map(
          (
            e,
          ) => `<p class="char-row"><b>${escapeUiHtml(plainUiText(e.name))}</b> · ${G7[e.slot] || e.slot}
    ${e.worn ? `<em>(đang mặc)</em><button data-wd-unwear="${e.slot}">Tháo</button>` : e.fits ? `<button data-wd-wear="${escapeUiHtml(e.key)}">Mặc</button>` : "<small>(không hợp hình thể)</small>"}</p>`,
        )
        .join("") ||
      "<p>Tủ còn trống. Cất đồ thời trang từ hành trang vào đây.</p>",
    t = currentState.inventory
      .filter((e) => e.fashion && !(e.expire > 0))
      .map(
        (e) => `<p class="char-row">${escapeUiHtml(plainUiText(e.name))}
    <button data-wd-store="${e.idx}">Cất vào tủ</button></p>`,
      )
      .join("");
  return `<div class="gm-form"><p class="char-row">Hiển thị ngoại trang: <b>${showFashion ? "Bật" : "Tắt"}</b>
    <button data-wd-show="${showFashion ? 0 : 1}">${showFashion ? "Tắt" : "Bật"}</button></p>${n}
    ${t ? `<fieldset><legend>Đồ thời trang trong hành trang</legend>${t}</fieldset>` : ""}</div>`;
}
var characters = [];
var maxCharacters = 3;
var h3 = [];
var es = {
  accounts: false,
  username: null,
};
var Jc = {
  ACCOUNT_ELSEWHERE:
    "Tài khoản vừa được đăng nhập ở nơi khác. Hãy đăng nhập lại.",
  LOGIN_REQUIRED: "Phiên chơi đã kết thúc. Hãy đăng nhập lại.",
  ACCOUNT_ONLINE:
    "Tài khoản đang trực tuyến ở nơi khác. Đăng nhập lại sẽ thoát phiên đó.",
};
var Ox = {
  INVALID_USERNAME: "Tên đăng nhập 3–32 ký tự: chữ thường, số, dấu _ hoặc .",
  WEAK_PASSWORD: "Mật khẩu cần 8–128 ký tự.",
  USERNAME_TAKEN: "Tên đăng nhập đã có người dùng.",
  ALREADY_REGISTERED: "Tài khoản này đã có tên đăng nhập.",
  LOGIN_FAILED: "Sai tên đăng nhập hoặc mật khẩu.",
  RATE_LIMIT: "Thử quá nhiều lần, hãy đợi vài phút.",
  ACCOUNT_LOCKED: "Tài khoản đang bị khoá.",
  NAME_TAKEN: "Tên nhân vật đã có người dùng.",
  NOT_REGISTERED: "Hãy đặt tên đăng nhập trước khi đăng xuất.",
  ACCOUNT_ONLINE:
    "Tài khoản đang trực tuyến ở nơi khác. Hãy thoát ở đó hoặc đợi một phút rồi thử lại.",
};
function Ux() {
  try {
    sessionStorage.setItem("jx2_enter", "1");
  } catch {}
  location.reload();
}
function L0() {
  let i = false;
  try {
    i = rl;
  } catch {}
  if (i) {
    Ux();
  } else {
    location.reload();
  }
}
async function applyServerState(i) {
  try {
    let n = await apiRequest("/api/characters", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-JX2-CSRF": csrfToken,
      },
      body: JSON.stringify(i),
    });
    if (i.action === "select" || i.action === "create") {
      Ux();
      return;
    }
    characters = n.characters;
    maxCharacters = n.maxChars;
    N0();
    w0 = "";
    tp();
  } catch (error) {
    Jn(
      {
        CHAR_LIMIT: `Tối đa ${maxCharacters} nhân vật.`,
        CHAR_ACTIVE: "Hãy chuyển sang nhân vật khác trước khi xoá.",
        INVALID_NAME: "Tên không hợp lệ.",
        NAME_TAKEN: Ox.NAME_TAKEN,
      }[error.message] || error.message,
    );
    N0();
  }
}
function N0() {
  let i = queryElement("#user-select");
  i.title = "Nhân vật của trình duyệt này";
  i.innerHTML =
    characters
      .map(
        (t) =>
          `<option value="${t.index}">${escapeUiHtml(t.name)} · Cấp ${t.active && activeGame?.player?.level ? activeGame.player.level : t.level}</option>`,
      )
      .join("") + '<option value="manage">⚙ Quản lý / tạo nhân vật…</option>';
  let n = characters.find((t) => t.active);
  if (n) {
    i.value = String(n.index);
  }
}
function X7() {
  let i = characters
      .map(
        (t) =>
          `<p class="char-row"><b>${escapeUiHtml(t.name)}</b> · Cấp ${t.level} · ${escapeUiHtml(t.look)} ${t.active ? "<em>(đang chơi)</em>" : `<button data-char-select="${t.index}">Chọn</button><button data-char-delete="${t.index}">Xoá</button>`}</p>`,
      )
      .join(""),
    n =
      characters.length < maxCharacters
        ? `<form id="char-create" class="gm-form"><fieldset><legend>Tạo nhân vật mới (${characters.length}/${maxCharacters})</legend>
    <label>Tên<input id="char-name" maxlength="24" autocomplete="off"></label>
    <label>Hình thể<select id="char-look">${h3.map((t, e) => `<option value="${e}">${escapeUiHtml(t)}</option>`).join("")}</select></label>
    <button type="submit">Tạo và chơi</button></fieldset></form>`
        : `<p>Đã đủ ${maxCharacters} nhân vật. Xoá một nhân vật để tạo mới.</p>`;
  return `<div class="gm-form">${U7()}${i}${n}</div>`;
}
function U7() {
  return es.accounts
    ? es.username
      ? `<p class="char-row">Tài khoản: <b>${escapeUiHtml(es.username)}</b> <button data-account-logout="1">Đăng xuất</button></p>`
      : `<form id="account-register" class="gm-form"><fieldset><legend>Đặt tên đăng nhập</legend>
    <p>Nhân vật đang gắn với trình duyệt này. Đặt tên đăng nhập và mật khẩu để vào lại từ máy khác.</p>
    <label>Tên đăng nhập<input id="acc-user" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="32"></label>
    <label>Mật khẩu<input id="acc-pass" type="password" autocomplete="new-password" minlength="8" maxlength="128"></label>
    <button type="submit">Lưu tài khoản</button></fieldset></form>`
    : "";
}
function Q7() {
  return currentState.gm
    ? "<p>Đã có quyền GM.</p>"
    : `<form id="gm-login" class="gm-form"><p>Phiên này chưa có quyền GM. Trên máy chủ (localhost) GM tự bật; trong LAN cần mật khẩu GM của server.</p>
    <input id="gm-pass" type="password" autocomplete="current-password" placeholder="Mật khẩu GM"><button type="submit">Mở GM</button></form>`;
}
var Uy = "";
function x3(i) {
  Uy ||= Object.entries(nr || {})
    .sort((n, t) => n[0] - t[0])
    .map(
      ([n, t]) =>
        `<option value="${n}">${n} · ${escapeUiHtml(plainUiText(t.name || ""))}</option>`,
    )
    .join("");
  return Uy.replace(`value="${i}"`, `value="${i}" selected`);
}
var Qy = "";
function Y7() {
  let i = queryElement("#map-select"),
    n = currentState.gm
      ? "gm|" + currentState.player.map
      : "view|" + currentState.mapName;
  if (n !== Qy) {
    Qy = n;
    i.disabled = !currentState.gm;
    i.title = currentState.gm
      ? "GM: chọn bản đồ để dịch chuyển"
      : "Chuyển bản đồ qua cổng hoặc NPC";
    i.innerHTML = currentState.gm
      ? x3(currentState.player.map)
      : `<option>${escapeUiHtml(readableText(currentState.mapName))}</option>`;
  }
}
var Zr = [];
var g0 = false;
var $a = null;
var H0 = () => {
  let i = [...Zr].sort((n, t) => n - t);
  return i.length ? i[i.length >> 1] : 0;
};
var Hx = null;
var Zc = false;
async function al(i = false) {
  if (!Zc)
    try {
      let { build } = await fetch("/api/health", {
        cache: "no-store",
        signal: AbortSignal.timeout?.(1e4),
      }).then((t) => t.json());
      if (!build) return;
      if (Hx === null) {
        Hx = build;
        return;
      }
      if (build === Hx) return;
      if (i) {
        J7();
        return;
      }
      Zc = true;
      Jn("Đã có bản cập nhật mới — đang tải lại…");
      L0();
    } catch {}
}
function J7() {
  if (document.getElementById("jx-update-bar")) return;
  let i = document.createElement("div");
  i.id = "jx-update-bar";
  i.style.cssText =
    "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:100000;display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:12px;background:rgba(20,22,28,.92);border:1px solid rgba(230,194,122,.75);color:#F2D9A6;font:600 13px/1.3 system-ui,sans-serif";
  i.innerHTML =
    '<span>Đã có bản cập nhật mới</span><button type="button" style="padding:5px 12px;border-radius:9px;border:1px solid #E6C27A;background:rgba(230,194,122,.18);color:#F2D9A6;font:inherit;cursor:pointer">Tải lại</button>';
  i.querySelector("button").onclick = () => {
    Zc = true;
    L0();
  };
  document.body.appendChild(i);
}
al();
setInterval(() => al(true), 18e4);
function qx(i, n = false) {
  if (!$a) {
    let o =
      document.querySelector("#minimap") || document.querySelector("#stage");
    if (!o) return;
    $a = document.createElement("span");
    $a.id = "net-ping";
    $a.title = "Độ trễ mạng tới server (thời gian khứ hồi, trung bình)";
    o.appendChild($a);
  }
  if (i == null) {
    Zr = [];
    g0 = false;
    $a.textContent = "Mất kết nối";
    $a.dataset.level = "bad";
    return;
  }
  if (n && !g0) ((g0 = true), (Zr = []));
  else if (!n && g0) return;
  Zr.push(i);
  if (Zr.length > 5) {
    Zr.shift();
  }
  let t = [...Zr].sort((o, a) => o - a),
    e = Math.round(t[t.length >> 1]);
  $a.textContent = `${e} ms`;
  $a.title = `Ping ${e} ms (độ trễ khứ hồi tới server)`;
  $a.dataset.level = e < 80 ? "good" : e < 200 ? "ok" : "bad";
}
async function u3(i) {
  try {
    await navigator.clipboard.writeText(i);
    Jn("Đã sao chép liên kết: " + i);
    return;
  } catch {}
  let n = document.createElement("textarea");
  n.value = i;
  n.setAttribute("readonly", "");
  n.style.cssText = "position:fixed;opacity:0;left:0;top:0";
  document.body.appendChild(n);
  n.select();
  let t = false;
  try {
    t = document.execCommand("copy");
  } catch {}
  n.remove();
  Jn(t ? "Đã sao chép liên kết: " + i : "Mở trên máy khác cùng Wi‑Fi: " + i);
}
function Z7() {
  let i = (window.gameAudio = new GameAudio());
  ym(i, {
    speedOf: () => activeStage?.castSpeedPct || 100,
    gameSpeed: () => activeStage?.gameSpeed || 1,
    missileTimes: (n) => {
      let t = activeStage?.missileRules?.get(n);
      return t && performance.now() - (t.at || 0) < 2e3 && t.count > 1
        ? activeStage.missileTimes(n)
        : null;
    },
    vanishOf: (n) => activeStage?.vanishNames?.get(n) || null,
  });
  i.ui(1);
  for (let [n, t, e] of [
    ["a-mv", "music", "a-mus"],
    ["a-sv", "sfx", "a-sfx"],
  ]) {
    let o = queryElement("#" + n),
      a = queryElement("#" + e),
      r = () => {
        a.style.opacity = i.set[t === "music" ? "mm" : "sm"] ? 0.4 : 1;
      };
    o.value = i.set[t];
    r();
    o.addEventListener("input", () => i.setVolume(t, +o.value));
    a.addEventListener("click", () => {
      i.toggle(t);
      r();
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && i.ctx?.state === "running") {
      i.ctx.suspend().catch(() => {});
    }
  });
  activeGame.on("levelup", () => i.game(9));
  activeGame.on("snd", (n) =>
    n?.f ? i.play(n.f, 0.9, 80) : n?.g != null ? i.game(n.g) : i.ui(n?.u),
  );
  document.addEventListener(
    "click",
    (n) => {
      if (n.target.closest?.("button, .jx-slot, .slot, [data-win], .tabs *")) {
        i.ui(2);
      }
    },
    true,
  );
}
function installHudEvents() {
  renderNpcDialog(queryElement("#dialog"), R7, document, {
    through: '#ibdock .ib-buff, #mdock [data-action="buff"]',
  });
  let i = (c) => {
    if (currentState?.dialog) {
      sendCommand("choose", {
        dialog: currentState.dialog.id,
        option: c,
      });
    }
  };
  Qu(queryElement("#dialog"), (c) => {
    let m = queryElement("#dlg-opts").querySelectorAll("[data-option]")[c];
    if (m) {
      i(Number(m.dataset.option));
    }
  });
  queryElement("#dialog .npc-dlg").addEventListener("click", (c) => {
    if (currentState?.dialog?.kind === "talk" && !c.target.closest("button")) {
      i(0);
    }
  });
  queryElement("#user-select").onchange = () => {
    let c = queryElement("#user-select").value;
    if (c === "manage") {
      characterHub?.show({
        characters,
        maxChars: maxCharacters,
        username: es.username,
        csrf: csrfToken,
      });
      N0();
    } else {
      applyServerState({
        action: "select",
        index: Number(c),
      });
    }
  };
  queryElement("#btn-switch-char")?.addEventListener("click", () => {
    characterHub?.show({
      characters,
      maxChars: maxCharacters,
      username: es.username,
      csrf: csrfToken,
    });
  });
  queryElement("#btn-logout")?.addEventListener("click", async () => {
    if (confirm("Đại hiệp có muốn rời khỏi giang hồ và đăng xuất tài khoản?")) {
      try {
        await apiRequest("/api/account/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": csrfToken,
          },
          body: JSON.stringify({}),
        });
      } catch {}
      location.reload();
    }
  });
  queryElement("#btn-share").onclick = () => u3(location.origin + "/");
  queryElement("#map-select").disabled = true;
  let n = document.createElement("select");
  n.id = "fps-select";
  n.title = "Giới hạn khung hình";
  let t = {
    120: "Cao — chỉ cho màn hình 120 Hz",
    60: "Mượt",
    30: "Tiết kiệm pin",
  };
  n.innerHTML = Ad.map(
    (c) => `<option value="${c}">${t[c] || ""} (${c} FPS)</option>`,
  ).join("");
  n.value = String(Md());
  n.onchange = () => activeStage?.setFpsTarget(Number(n.value));
  queryElement("header nav").prepend(n);
  {
    let c = "jx2web.showFps",
      m = () => {
        try {
          return localStorage.getItem(c) === "1";
        } catch {
          return false;
        }
      },
      f = document.createElement("button");
    f.type = "button";
    f.id = "fps-show";
    let w = (x) => {
      document.documentElement.classList.toggle("show-fps", x);
      f.textContent = x ? "Ẩn FPS và ping" : "Hiện FPS và ping";
      f.setAttribute("aria-pressed", String(x));
    };
    w(m());
    f.onclick = () => {
      let x = !document.documentElement.classList.contains("show-fps");
      try {
        localStorage.setItem(c, x ? "1" : "0");
      } catch {}
      w(x);
    };
    n.after(f);
  }
  let e = document.createElement("select");
  e.id = "gfx-select";
  e.title = "Chất lượng đồ họa (máy yếu: Thấp)";
  let o = {
    high: "Đồ họa: Cao",
    mid: "Đồ họa: Trung bình",
    low: "Đồ họa: Thấp (máy yếu)",
  };
  e.innerHTML = _l.map((c) => `<option value="${c}">${o[c]}</option>`).join("");
  e.value = Wa();
  e.onchange = () => {
    let c = Wa(),
      m = e.value;
    activeStage?.setGfx(m);
    if ((c === "low") != (m === "low")) {
      Jn("Đang tải lại để áp dụng khử răng cưa…");
      setTimeout(L0, 600);
    }
  };
  queryElement("header nav").prepend(e);
  {
    let c = document.createElement("button");
    c.type = "button";
    c.id = "nav-controls";
    c.textContent = "Phím tắt và điều khiển";
    c.onclick = () => {
      document.body.classList.remove("nav-open");
      Wx?.open();
    };
    queryElement("header nav").prepend(c);
  }
  {
    let c = document.createElement("button");
    c.type = "button";
    c.id = "nav-trustee";
    c.textContent = "Ủy thác rời mạng";
    c.onclick = () => {
      document.body.classList.remove("nav-open");
      $e?.openTrustee();
    };
    queryElement("header nav").prepend(c);
  }
  for (let [c, m] of [
    ["nav-cap-char", "Nhân vật"],
    ["nav-cap-show", "Hiển thị"],
    ["nav-cap-audio", "Âm thanh"],
    ["nav-cap-ctl", "Điều khiển"],
    ["nav-cap-win", "Cửa sổ"],
  ]) {
    let f = document.createElement("div");
    f.id = c;
    f.className = "nav-cap";
    f.textContent = m;
    queryElement("header nav").append(f);
  }
  let a = document.createElement("div");
  a.id = "server-actions";
  a.className = "row";
  a.innerHTML =
    '<button data-command="run">Chạy</button><button data-command="sit">Ngồi</button><button data-command="mount">Lên ngựa</button><button data-command="pk" title="Chế độ chiến đấu: Luyện công · Chiến đấu 1/2/3 · Đồ sát · Mô hình bang chiến (F9) — đánh nhau ngoài thành">Luyện công</button><button data-command="targetMode" title="Tự động: bấm chiêu tự chọn quái gần nhất và đuổi theo mục tiêu. Thủ công: tự chọn mục tiêu, không đuổi theo">Mục tiêu: Tự động</button><button data-command="stop">Dừng</button><button data-command="save">Lưu</button><button data-win="gm" hidden style="display:none!important">GM</button>';
  queryElement("#dock").appendChild(a);
  let r = document.createElement("div");
  r.id = "hotbar";
  queryElement("#stage").appendChild(r);
  let l = A1({
    send: (c, m) =>
      sendCommand(c, m, void 0, {
        quiet: true,
      }),
    getLevel: (c) =>
      findAvailableSkill(currentState, c)?.level ??
      currentState?.skills?.find((m) => m.id === c)?.lv ??
      0,
    getIdentity: () => currentState?.player?.name || "",
    onChange: () => {
      d.refresh();
      fi?.refresh();
      $e?.refresh();
    },
  });
  Gc = (c, m = 0) => {
    let f = l.read(c, m);
    return describeSkill({
      id: c,
      row: activeGame.skillTable?.get(c),
      state: currentState,
      logic: _x?.[c],
      text: readableText,
      words: activeStage?.words?.table,
      orig: f.tip,
      previewLevel: m,
      previewError: f.error,
    });
  };
  let d = installSkillTooltips({
    touchOk: () => matchMedia(yh).matches,
    describe: Gc,
  });
  Lr = createHud({
    root: queryElement("#stage"),
    getStage: () => activeStage,
    targetManual: C0,
    targetLabel: d3,
    skillTip: d,
    mmGo: {
      mapIndex: () => nr,
      text: plainUiText,
      toast: Jn,
      travel: (c, m) => {
        Ye = null;
        sendCommand("travel", {
          x: c,
          y: m,
        });
      },
      navigate: (c, m, f, w) =>
        Vo?.go({
          map: c,
          x: f,
          y: w,
          label: m,
        }),
    },
    onAttack: () => Yy(),
    onInteract: l3,
    onAction: handleGameAction,
    onSkill: (c) => {
      Us(c);
    },
    onLeftSkill: (c) =>
      sendCommand("mouseSkill", {
        button: "left",
        skill: c || currentState.basicSkill,
      }).then((m) => {
        if (m) {
          Jn(
            c
              ? "Đã gán kỹ năng chuột trái."
              : "Chuột trái: đánh thường theo vũ khí.",
          );
        }
      }),
    onSlot: (c) => {
      activateHotbarSlot(currentState, c, {
        cast: Us,
        send: sendCommand,
        toast: Jn,
      });
    },
  });
  let s = (c) =>
    c.classList.contains("mw-atk") ? null : u() * 8 + Number(c.dataset.k);
  f0 = createSkillAim({
    wheel: queryElement("#mwheel"),
    root: queryElement("#stage"),
    getStage: () => activeStage,
    getGame: () => activeGame,
    getState: () => currentState,
    onCast: (c, m, f, w) => {
      castSkill(c, m, f, w);
    },
    onAttack: (c) => {
      Ye = null;
      Oc(c);
      S0(c);
    },
    onDash: (c) => {
      Ye = null;
      sendCommand("dash", {
        x: c.x,
        y: c.y,
      });
    },
    onQuick: (c) => {
      if (c.classList.contains("mw-atk")) Yy();
      else {
        let m = s(c);
        if (resolveHotbarSlot(currentState, m)) {
          activateHotbarSlot(currentState, m, {
            cast: Us,
            send: sendCommand,
            toast: Jn,
          });
        }
      }
    },
    getControls: () => si.all(),
    createDecals: pf,
    pressOf: (c) => si.pressOf(s(c)),
    stickVector: W7,
    text: plainUiText,
  });
  ao = document.createElement("button");
  ao.type = "button";
  ao.id = "ctx-btn";
  ao.hidden = true;
  queryElement("#stage").appendChild(ao);
  for (let c of [
    "pointerdown",
    "pointerup",
    "touchstart",
    "mousedown",
    "dblclick",
  ])
    ao.addEventListener(c, (m) => m.stopPropagation());
  ao.addEventListener("click", (c) => {
    c.stopPropagation();
    if (ao.dataset.what === "pickup") {
      handleGameAction("pickup");
    } else {
      if (ao.dataset.id) {
        Qc(Number(ao.dataset.id));
      }
    }
  });
  Wx = createControlSettings({
    controls: si,
    onOpenChange: Ri,
    getSlots: () =>
      [...Array(8).keys()]
        .map((c) => {
          let m = u() * 8 + c,
            f = resolveHotbarSlot(currentState, m);
          return f?.kind === "skill"
            ? {
                slot: m,
                name: plainUiText(f.skill.s?.name || ""),
                icon: to(f.skill),
              }
            : null;
        })
        .filter(Boolean),
  });
  createActionMenu({
    onAction: handleGameAction,
    onOpenChange: Ri,
    canGm: () => !!(currentState?.gm || currentState?.tester),
  });
  T0 = createSystemSettings({
    getStage: () => activeStage,
    getState: () => currentState,
    getLogic: () => _x,
    send: sendCommand,
    hudAction: handleGameAction,
    toast: Jn,
    openTrustee: () => $e?.openTrustee(),
    chat: () => Xo,
    recentPlayer: () => {
      let c = activeGame.npcs.get(activeStage?.selected)?.player;
      return c ? readableText(c.name) : "";
    },
  });
  for (let c of ["nav-toggle", "dock-toggle"]) {
    let m = document.createElement("button");
    m.id = c;
    m.textContent = c === "nav-toggle" ? "☰" : "NPC";
    m.onclick = () => {
      if (c === "nav-toggle") {
        N0();
      }
      document.body.classList.toggle(
        c === "nav-toggle" ? "nav-open" : "dock-open",
      );
      Ri();
    };
    queryElement("#stage").appendChild(m);
  }
  for (let [c, m] of [
    ["header nav", "nav-open"],
    ["#dock", "dock-open"],
  ]) {
    let f = document.createElement("button");
    f.className = "pop-close";
    f.textContent = "Đóng";
    f.onclick = () => {
      document.body.classList.remove(m);
      Ri();
    };
    queryElement(c).appendChild(f);
    if (m === "nav-open") {
      f.title = "Đóng (Esc)";
      f.setAttribute("aria-label", "Đóng");
    }
  }
  document.addEventListener(
    "pointerdown",
    (c) => {
      if (document.body.classList.contains("nav-open")) {
        if (
          !c.target.closest(
            'header nav, #nav-toggle, [data-action="settings"], #mobile-menu-panel, #mobile-menu-toggle, #prompt, #dialog',
          )
        ) {
          document.body.classList.remove("nav-open");
          Ri();
          if (!c.target.closest("button, input, select, textarea, a, label")) {
            c.preventDefault();
            c.stopPropagation();
          }
        }
      }
    },
    true,
  );
  {
    let c = null,
      m = (f) =>
        f?.closest?.("#hotbar") &&
        (f.dataset.mpick
          ? `m${f.dataset.mpick}`
          : f.dataset.hbI !== void 0
            ? `i${f.dataset.hbI}`
            : f.dataset.hb
              ? `p${f.dataset.hb}`
              : "");
    document.addEventListener(
      "pointerdown",
      (f) => {
        let w = f.button === 0 && f.target.closest?.("#hotbar button");
        c = w
          ? {
              b: w,
              at: m(w),
              x: f.clientX,
              y: f.clientY,
            }
          : null;
      },
      true,
    );
    document.addEventListener(
      "pointerup",
      (f) => {
        let w = c;
        c = null;
        if (
          !w?.at ||
          f.button !== 0 ||
          w.b.isConnected ||
          Math.hypot(f.clientX - w.x, f.clientY - w.y) > 6
        )
          return;
        let x = document
          .elementFromPoint(f.clientX, f.clientY)
          ?.closest?.("#hotbar button");
        if (x && m(x) === w.at) {
          setTimeout(() => x.click());
        }
      },
      true,
    );
  }
  document.addEventListener("click", (c) => {
    let m = c.target.closest("button");
    if (!m) return;
    let dataset = m.dataset;
    if (dataset.win) {
      el(dataset.win);
    }
    if (dataset.addon) {
      fi?.openAuto();
    }
    if (dataset.hslot) {
      activateHotbarSlot(currentState, +dataset.hslot, {
        cast: Us,
        send: sendCommand,
        toast: Jn,
      });
    }
    if (dataset.kslot) {
      Za?.useSlot(+dataset.kslot, c.shiftKey);
    }
    if (dataset.keymap) {
      Za?.open();
    }
    if (dataset.mpick) {
      Za?.openPicker(dataset.mpick);
    }
    if (dataset.skill) {
      Us(+dataset.skill);
    }
    if (dataset.command === "targetMode") {
      F7();
      return;
    }
    if (dataset.command === "pk") {
      B0?.toggle(p3(c.target.closest('[data-command="pk"]')));
      return;
    }
    if (dataset.command) {
      sendCommand(
        dataset.command,
        ["run", "sit", "mount"].includes(dataset.command)
          ? {
              enabled:
                !currentState.player[
                  dataset.command === "mount" ? "mounted" : dataset.command
                ],
            }
          : {},
      ).then((w) => {
        if (w && dataset.command === "save") {
          Jn("Đã lưu nhân vật trên server.");
        }
      });
    }
    if (dataset.option !== void 0 && currentState.dialog) {
      sendCommand("choose", {
        dialog: currentState.dialog.id,
        option: +dataset.option,
      });
    }
    if (dataset.point) {
      sendCommand("point", {
        stat: dataset.point,
      });
    }
    if (dataset.item) {
      sendCommand("item", {
        item: +dataset.item,
      });
    }
    if (dataset.sell) {
      sendCommand("sell", {
        item: +dataset.sell,
      });
    }
    if (dataset.unequip) {
      sendCommand("unequip", {
        slot: dataset.unequip,
      });
    }
    if (dataset.learn) {
      sendCommand("learn", {
        skill: +dataset.learn,
      });
    }
    if (dataset.mouseRight) {
      sendCommand("mouseSkill", {
        button: "right",
        skill: +dataset.mouseRight,
      }).then((w) => {
        if (w) {
          Jn("Đã gán chiêu vào chuột phải.");
        }
      });
    }
    if (dataset.mouseClear) {
      sendCommand("mouseSkill", {
        button: dataset.mouseClear,
        skill: 0,
      });
    }
    if (dataset.gtaskCancel) {
      sendCommand("gtask", {
        call: 42,
        task: +dataset.gtaskCancel,
      });
    }
    if (dataset.team) {
      let w = {
        create: "teamCreate",
        leave: "teamLeave",
        disband: "teamDisband",
        kick: "teamKick",
        leader: "teamLeader",
      }[dataset.team];
      if (w) {
        sendCommand(
          w,
          dataset.zid !== void 0
            ? {
                target: Number(dataset.zid),
              }
            : {},
        );
      }
    }
    if (dataset.hb) {
      Zs.step(Number(dataset.hb));
      ts = "";
      vo(currentState);
    }
    if (dataset.hblock) {
      Zs.toggle(Number(dataset.hblock));
      ts = "";
      vo(currentState);
    }
    if (dataset.hball) {
      Js = !Js;
      ts = "";
      vo(currentState);
    }
    if (dataset.wdStore) {
      sendCommand("wardrobeStore", {
        item: Number(dataset.wdStore),
      });
    }
    if (dataset.wdWear) {
      sendCommand("wardrobeWear", {
        key: dataset.wdWear,
      });
    }
    if (dataset.wdUnwear) {
      sendCommand("wardrobeUnwear", {
        slot: dataset.wdUnwear,
      });
    }
    if (dataset.wdShow !== void 0) {
      sendCommand("fashionShow", {
        enabled: dataset.wdShow === "1",
      });
    }
    if (dataset.accountLogout) {
      apiRequest("/api/account/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": csrfToken,
        },
        body: "{}",
      }).then(
        () => location.reload(),
        (w) => Jn(Ox[w.message] || w.message),
      );
    }
    if (dataset.charSelect) {
      applyServerState({
        action: "select",
        index: Number(dataset.charSelect),
      });
    }
    if (
      dataset.charDelete &&
      confirm("Xoá nhân vật này? Không thể hoàn tác.")
    ) {
      applyServerState({
        action: "delete",
        index: Number(dataset.charDelete),
      });
    }
    if (dataset.buy !== void 0 && currentState.shop) {
      sendCommand("buy", {
        shop: currentState.shop.id,
        item: +dataset.buy,
        count: 1,
      });
    }
    Ri();
  });
  let p = () => {
    queryElement("#win").hidden = true;
    oo = "";
    Ri();
  };
  queryElement("#win-close").onclick = p;
  queryElement("#win").addEventListener("click", (c) => {
    if (c.target === queryElement("#win")) {
      p();
    }
  });
  queryElement("#shop-close").onclick = () => {
    queryElement("#shop").hidden = true;
  };
  queryElement("#prompt-cancel").onclick = () => {
    queryElement("#prompt").hidden = true;
  };
  queryElement("#win-body").addEventListener("submit", async (c) => {
    if (c.target.id === "account-register") {
      c.preventDefault();
      try {
        let m = await apiRequest("/api/account/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": csrfToken,
          },
          body: JSON.stringify({
            username: queryElement("#acc-user").value.trim().toLowerCase(),
            password: queryElement("#acc-pass").value,
          }),
        });
        es.username = m.username;
        Jn("Đã lưu tài khoản " + m.username + ".");
        w0 = "";
        tp();
      } catch (error) {
        Jn(Ox[error.message] || error.message);
      }
      return;
    }
    if (c.target.id === "char-create") {
      c.preventDefault();
      let m = queryElement("#char-name").value.trim();
      if (!m) {
        Jn("Hãy nhập tên nhân vật.");
        return;
      }
      applyServerState({
        action: "create",
        name: m,
        look: Number(queryElement("#char-look").value),
      });
      return;
    }
    if (c.target.id === "gm-login") {
      c.preventDefault();
      try {
        let m = await apiRequest("/api/gm/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": csrfToken,
          },
          body: JSON.stringify({
            password: queryElement("#gm-pass").value,
          }),
        });
        vo(m.state);
        Jn("Đã mở quyền GM cho phiên này.");
        if (oo === "gm") {
          p();
          el("gm");
        }
      } catch (error) {
        Jn(
          error.message === "GM_LAN_DISABLED"
            ? "Server chưa đặt JX2_GM_PASSWORD nên GM qua LAN bị tắt."
            : "Sai mật khẩu GM.",
        );
      }
    }
  });
  queryElement("#map-select").onchange = () => {
    if (currentState.gm) {
      sendCommand("gm", {
        action: "teleport",
        args: [Number(queryElement("#map-select").value)],
      });
    }
  };
  let h = false;
  queryElement("#prompt-input").oninput = () => {
    queryElement("#prompt-error").hidden = true;
    queryElement("#prompt-input").removeAttribute("aria-invalid");
  };
  queryElement("#prompt-form").onsubmit = async (c) => {
    c.preventDefault();
    if (!currentState.prompt || h) return;
    let prompt = currentState.prompt,
      f = queryElement("#prompt-input"),
      w = Yu(prompt, f.value),
      x = (b) => {
        queryElement("#prompt-error").textContent = b;
        queryElement("#prompt-error").hidden = false;
        f.setAttribute("aria-invalid", "true");
        f.focus({
          preventScroll: true,
        });
      };
    if (w.error) {
      x(w.error);
      return;
    }
    h = true;
    try {
      await sendCommand(
        "prompt",
        {
          prompt: prompt.id,
          value: w.value,
        },
        void 0,
        {
          raw: true,
          quiet: true,
        },
      );
    } catch (error) {
      if (currentState.prompt?.id === prompt.id) {
        x(
          String(error.message).includes("INVALID_VALUE")
            ? "Số lượng không còn hợp lệ. Hãy kiểm tra số vật phẩm hiện có."
            : "Chưa thực hiện được. Vui lòng thử lại.",
        );
      }
    } finally {
      h = false;
    }
  };
  Xo = createChat({
    send: sendCommand,
    readable: plainUiText,
    toast: Jn,
    game: activeGame,
    state: () => currentState,
    recentPlayer: () => {
      let c = activeGame.npcs.get(activeStage?.selected)?.player;
      return c ? readableText(c.name) : "";
    },
  });
  queryElement("#npc-toggle").onclick = () =>
    queryElement("#npc-list").parentElement.classList.toggle("open");
  queryElement("#npc-list").onclick = (c) => {
    let m = c.target.closest("[data-id]");
    if (m) {
      Qc(+m.dataset.id);
    }
  };
  queryElement("#npc-filter").oninput = () => vo(currentState);
  queryElement("#chat-toggle").onclick = () =>
    document.body.classList.toggle("chat-min");
  document.addEventListener("keydown", (c) => {
    let m = c.key === "Escape" && c.target.closest("header nav");
    if (
      !(c.target.closest("input,textarea,select") && !m) &&
      (m && c.target.blur(), c.key === "Escape")
    ) {
      let f = [
          ...document.querySelectorAll(
            ".fwin, .jxp, #bigmap, #rpick, #lvpick, #win, #dialog",
          ),
        ].filter((x) => !x.hidden),
        w =
          document.body.classList.contains("nav-open") ||
          document.body.classList.contains("dock-open");
      for (let x of f) x.hidden = true;
      document.body.classList.remove("nav-open", "dock-open");
      if (!f.length && !w) {
        T0?.escMenu();
      }
      sendCommand("stop");
    }
  });
  Za = createKeymap({
    getState: () => currentState,
    getPage: () => Zs.page(),
    hudAction: handleGameAction,
    cast: Us,
    send: sendCommand,
    toast: Jn,
    setPage: (c) => {
      Zs.step(c);
      ts = "";
      vo(currentState);
    },
    castNow: (c) => castSkill(c),
    label: (c) => readableText(c ?? ""),
    onChange: () => {
      ts = "";
      if (currentState) {
        vo(currentState);
      }
    },
  });
  document.addEventListener("contextmenu", (c) => {
    if (!c.target.closest?.("input,textarea,[contenteditable]")) {
      c.preventDefault();
    }
  });
  document.addEventListener("dragstart", (c) => {
    if (!c.target.closest?.("input,textarea,[contenteditable]")) {
      c.preventDefault();
    }
  });
  Sr = createHudShell({
    root: queryElement("#stage"),
    getState: () => currentState,
    onAction: handleGameAction,
  });
  let g = (c, m) => (si.get("zone") === "corner" ? Q1(c, m) : Mh(c, m));
  il = createPhoneCombatControls({
    root: queryElement("#stage"),
    joy: queryElement("#joy"),
    getLayout: () => Sr.layout,
    zone: g,
    getMode: () => si.get("stick"),
    onMove: (c) => {
      Ye = null;
      rr.move(c);
    },
    onStop: () => rr.stop(),
  });
  let u = () => {
    let c = queryElement("#mwheel .mw-pages button.on");
    return (c && Number(c.dataset.pg)) || 0;
  };
  i3 = createMobileTargetLock({
    zone: Sr.zones.br,
    wheel: queryElement("#mwheel"),
    dash: queryElement("#dash-btn"),
    mdock: queryElement("#mdock"),
    getLayout: () => Sr.layout,
    getState: () => currentState,
    getLocked: () => f0?.locked || activeStage?.selected || 0,
    text: plainUiText,
    radialLayouts: [],
    onLock: () => handleGameAction("cycleTarget"),
    onLockHold: () => handleGameAction("target"),
    onPage: (c) =>
      queryElement(
        `#mwheel .mw-pages [data-pg="${(u() + c + 4) % 4}"]`,
      )?.click(),
  });
  Z1({
    root: queryElement("#stage"),
    getStage: () => activeStage,
    back: () => si.get("back"),
    canMouse: (c) =>
      J1(c, {
        mac: /Mac|iPhone|iPad/.test(navigator.platform),
      }) && !Ya,
    canPan: () => si.get("pan") !== "off" && $0() && !f0?.aiming,
    inZone: (c, m) => {
      let f = queryElement("#stage").getBoundingClientRect(),
        w = g(Sr.layout, f);
      return !(c >= w.left && c <= w.right && m >= w.top && m <= w.bottom);
    },
  });
  createTouchMovement();
  Qx = createTargetFrame({
    getState: () => currentState,
    getStage: () => activeStage,
    text: plainUiText,
    onPick: (c) => Oc(So === c ? 0 : c),
    onClear: () => Oc(0),
    getLocked: () => So,
    onFrameTap: () => {
      let c = activeStage && activeGame.npcs.get(activeStage.selected);
      if (c?.player) {
        Uc(c);
      }
    },
    railOn: () => si.get("rail") !== "off",
    order: (c) => {
      let player = currentState.player;
      return $h(
        Fa(
          c.map((f) => f.n),
          {
            x: player.fx ?? player.x,
            y: player.fy ?? player.y,
          },
          99,
        ),
        {
          prio: si.get("prio"),
          kindOrder: si.get("kindOrder"),
        },
      ).map((f) => ({
        n: f.n,
        d: f.d,
      }));
    },
  });
  Ar = createSkillProgress({
    infoOf: (c, m) => {
      try {
        return ol?.combat.skillInfo(c, m);
      } catch {
        return null;
      }
    },
    nameOf: (c) => plainUiText(activeGame.skillTable?.get(c)?.name || ""),
    gasOf: () => currentState?.player?.gas || 0,
    gameSpeed: () => currentState?.gameSpeed || 1,
  });
  activeGame.onHeadBars = (c, m) => Ar?.drawHeads(c, m);
  installGameCursors();
  $7 = Ru({
    root: queryElement("#stage"),
    hudRoot: Sr.root,
    getStage: () => activeStage,
    getState: () => currentState,
    keymap: Za,
    hudAction: handleGameAction,
    shell: Sr,
  });
}
function Yy() {
  Ye = null;
  let player = currentState.player,
    n = Br(),
    t = currentState.skills?.find((s) => s.id === currentState.basicSkill),
    e = Math.max(2, (+t?.range || 64) / 32 + 0.5),
    o = n === "manual" || (Xx() && si.get("moving") === "stand"),
    a = Fa(
      currentState.npcs,
      {
        x: player.fx ?? player.x,
        y: player.fy ?? player.y,
      },
      20,
    ),
    r = v0(),
    l = r && a.find((s) => s.idx === r),
    d = l && (!o || l.d <= e + 0.3) ? l : null;
  if (!d && !l) {
    d = Th(a, {
      reach: o ? e : n === "auto" ? 20 : Math.max(8, e + 3),
      prio: si.get("prio"),
      kindOrder: si.get("kindOrder"),
      prefer: activeStage.selected,
    });
  }
  if (d) {
    activeStage.select(d.idx);
    S0(d.idx, {
      standStill: o,
    });
  } else {
    Jn(
      l
        ? "Mục tiêu ngoài tầm — thả cần hoặc đến gần rồi đánh."
        : o
          ? "Không có quái trong tầm đánh — đến gần quái rồi đánh."
          : "Không có quái ở gần. Hãy đến gần hoặc chọn một quái.",
    );
  }
}
function n$() {
  if (!currentState || !activeStage) return;
  let player = currentState.player,
    n = {
      x: player.fx ?? player.x,
      y: player.fy ?? player.y,
    },
    t = bp(
      currentState.npcs.filter((e) => e.mon && !e.mon.dead && M0(e) <= 25),
      activeStage.selected,
      n,
    );
  if (!t) {
    Jn("Không có mục tiêu ở gần.");
    return;
  }
  Oc(t.idx);
}
function e$() {
  if (!currentState || !activeStage) return;
  let player = currentState.player,
    n = player.fx ?? player.x,
    t = player.fy ?? player.y,
    e = (currentState.ground || [])
      .filter((o) => Math.hypot(o.x - n, o.y - t) <= 4)
      .sort(
        (o, a) => Math.hypot(o.x - n, o.y - t) - Math.hypot(a.x - n, a.y - t),
      )[0];
  if (e) {
    sendCommand("pickup", {
      item: e.id,
    });
    return;
  }
  g3();
}
function g3(i = null) {
  if (!currentState || !activeStage) return;
  let player = currentState.player,
    t = player.fx ?? player.x,
    e = player.fy ?? player.y;
  if ((currentState.dash?.readyAt || 0) > currentState.time) {
    Jn("Khinh công chưa hồi.");
    return;
  }
  if (player.mounted) {
    Jn("Không thể dùng khinh công khi cưỡi ngựa.");
    return;
  }
  let o = i || Dx(),
    a =
      yp(
        {
          x: t,
          y: e,
        },
        o,
      ) || W0(activeStage.player?.group?.rotation?.y || 0),
    r = o ? Math.max(1.5, Math.hypot(o[0] - t, o[1] - e)) : 1;
  Ye = null;
  sendCommand("dash", {
    x: a.x * r,
    y: a.y * r,
  });
}
var Xo = null;
var ir = null;
var Qx = null;
var Ar = null;
var rl = false;
var ns = null;
var Jy = "";
var i$ = createWakeLock();
var o$ = createLoginMusic({
  worldStarted: () => rl,
});
async function startWorld(i) {
  try {
    requireSkillWasm();
    fs();
  } catch (error) {
    loadingScreen.fail(error.message, [
      {
        label: "Tải lại trang",
        run: () => location.reload(),
      },
    ]);
    return;
  }
  o$.stop();
  i$.setEnabled(true);
  if (rl) {
    applyServerState({
      action: "list",
    });
    if (!ns) {
      loadingScreen.hide(400);
    }
    return;
  }
  rl = true;
  installHudEvents();
  loadingScreen.show({
    mapName: i.state?.mapName || "Hiệp Khách Truyền Kỳ",
    subtitle: "Đang nạp mô hình & dữ liệu võ công...",
  });
  loadingScreen.setProgress(30);
  let [n, t] = await Promise.all([
      Ta
        ? loadWorldPack(Ta)
        : Promise.all([
            c0("/assets/models/index.json"),
            c0("/assets/maps/index.json"),
          ]).then(([x, b]) => ({
            models: x,
            maps: b,
          })),
      Ta
        ? loadSkillPack(Ta)
        : Promise.all(
            ["skillanims.json", "skills.json", "skilldeps.json"].map((x) =>
              c0("/assets/" + x),
            ),
          ).then(async ([x, b, v]) => ({
            skillAnims: x,
            skills: b,
            skillDeps: v,
            horseAnims: await c0("/assets/horse-skillanims.json", {
              tries: 1,
            }).catch(() => ({})),
          })),
    ]),
    models = n.models,
    maps = n.maps,
    a = t.skillAnims || {},
    r = t.skills || [],
    l = t.skillDeps || {};
  loadingScreen.setProgress(85, "Đang chuẩn bị cảnh giới...");
  activeGame.setCatalog(r);
  activeGame.skillDeps = l;
  if (t.horseAnims && models?.horse?.anims) {
    Object.assign(models.horse.anims, t.horseAnims);
  }
  models.skillAnims = a;
  nr = maps;
  queryElement("#loader").hidden = true;
  queryElement("#app").hidden = false;
  queryElement("#map").hidden = true;
  queryElement("#stage").hidden = false;
  Z7();
  window.gameAudio.deps = () => l.dep;
  activeStage = new GameStage(queryElement("#stage"), activeGame, models, maps);
  window.stage = activeStage;
  activeStage.getAssetKey = () => Ta;
  activeStage.sendCommand = (x, b) => sendCommand(x, b);
  window.statusEffects ||= createStatusBar({
    getState: () => currentState,
    getStage: () => activeStage,
    skillName: (x) => plainUiText(activeGame.skillTable?.get(x)?.name || ""),
    skillIcon: (x) => {
      let b = activeGame.skillTable?.get(x);
      return `/assets/skill/${encodeURIComponent(b?.icon || x)}.webp`;
    },
    skillView: (x) =>
      !activeGame.skillTable?.size || !!activeGame.skillTable.get(x)?.view,
  });
  _y = createTesterCharacterPanel({
    send: (x, b) =>
      sendCommand(
        x === "gm" && currentState?.tester && !currentState?.gm ? "tester" : x,
        b,
      ),
    escape: escapeUiHtml,
    getState: () => currentState,
  });
  let d = false,
    s = (x, b, v) =>
      d
        ? (fi?.setRetreatPoint({
            map: x,
            x: b,
            y: v,
          }) && ((d = false), Sa?.close()),
          true)
        : false;
  document.addEventListener(
    "click",
    (x) => {
      if (x.target.closest?.("#bigmap .bgm-x")) {
        d = false;
      }
    },
    true,
  );
  document.addEventListener(
    "keydown",
    (x) => {
      if (x.key === "Escape") {
        d = false;
      }
    },
    true,
  );
  fi = createAutomationPanel({
    pickRetreatPoint: () => {
      d = true;
      Sa?.open();
      Jn("Chọn một điểm trên bản đồ hiện tại để rút lui");
    },
    cancelPath: () => {
      Vo?.cancel();
      Ye = null;
    },
    notifyStopped: Vy,
    getStage: () => activeStage,
    api: (x, b, v) =>
      apiRequest(b, {
        method: x,
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": csrfToken,
        },
        body: JSON.stringify(v ?? {}),
      }),
    send: z0((x, b) => sendCommand(x, b)),
    getState: () => currentState,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: Jn,
    cast: (x, b = {}) =>
      castSkill(x, void 0, null, {
        keepSticky: true,
        ...b,
      }),
    keys: () => Za,
    skillModel: (x) => Gc(x),
    castOn: (x, b, { player = false, onRefusal } = {}) => {
      activeStage?.select(b);
      let k = reflectedTargetPoint(
        x,
        currentState?.player,
        activeGame.npcs.get(b),
      );
      castSkill(x, k ? 0 : b, k, {
        keepSticky: true,
        addonPlayerAuto: player,
        onRefusal,
      });
    },
    castFor: (x, b) =>
      castSkill(x, b, null, {
        keepSticky: true,
      }),
    view: () => activeStage,
    attack: (x, { player = false } = {}) => {
      activeStage?.select(x);
      er = 0;
      return sendCommand(
        "attack",
        {
          target: x,
          ...(player
            ? {
                addonPlayerAuto: true,
              }
            : {}),
        },
        void 0,
        {
          quiet: true,
          raw: true,
        },
      );
    },
    quiet: z0((x, b, v) =>
      sendCommand(x, b, void 0, {
        ...v,
        quiet: true,
      }),
    ),
    paused: Xx,
    questRunning: () => !!Ma?.isRunning(),
    editQuest: () => nl?.open(false),
    onActivityStart: () => {
      if (Ma?.isRunning()) {
        Ma.stop("Đã chuyển sang Auto Add-on");
      } else {
        Ex();
      }
    },
    prefs: si,
    reviveOffer: () =>
      Vc > Date.now() ? "here" : Xc > Date.now() ? "charm" : "",
    goNpc: u0,
    goTo: (x) => Vo?.go(x) ?? false,
    pathBusy: () => !!Vo?.active(),
    reach: tr,
    skillReady: (x) => {
      let b = currentState?.skills?.find((y) => y.id === x);
      if (!b || !currentState?.player) return false;
      let v = currentState.time + (performance.now() - j0);
      return (b.cdAt || 0) <= v && Vx(b, v);
    },
  });
  Sa = createAreaMap({
    getState: () => currentState,
    getStage: () => activeStage,
    mapIndex: () => nr,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: Jn,
    travel: (x, b, v) => {
      if (!s(currentState?.player?.map, x, b)) {
        fi?.interruptRetreat();
        Ye = v || null;
        sendCommand("travel", {
          x,
          y: b,
        }).then((y) => {
          if (!y) {
            Ye = null;
          }
        });
      }
    },
    teleport: (x, b, v) => {
      if (!s(x, b, v))
        return sendCommand("gm", {
          action: "teleport",
          args: b ? [x, b, v] : [x],
        });
    },
    navigate: (x, b, v, y) => {
      if (!s(x, v, y))
        return (
          fi?.interruptRetreat(),
          Vo?.go(
            v
              ? {
                  map: x,
                  x: v,
                  y,
                  label: b,
                }
              : {
                  map: x,
                  label: b,
                },
          )
        );
    },
    teleBook: (x) =>
      d
        ? Promise.resolve(false)
        : sendCommand(
            "teleBook",
            {
              path: x,
            },
            void 0,
            {
              quiet: true,
            },
          ),
  });
  Px = createWorldMap({
    getState: () => currentState,
    mapIndex: () => nr,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: Jn,
    teleport: (x, b, v) =>
      sendCommand("gm", {
        action: "teleport",
        args: b ? [x, b, v] : [x],
      }),
    navigate: (x, b, v, y) =>
      Vo?.go(
        v
          ? {
              map: x,
              x: v,
              y,
              label: b,
            }
          : {
              map: x,
              label: b,
            },
      ),
    teleBook: (x) =>
      sendCommand(
        "teleBook",
        {
          path: x,
        },
        void 0,
        {
          raw: true,
        },
      ),
    openLocal: () => Sa?.open(),
  });
  Vo = window.jx2PathFinder = createNavigationIndicator({
    getState: () => currentState,
    getNpcs: () => activeGame.npcs.values(),
    readable: plainUiText,
    toast: Jn,
    send: (x, b) =>
      sendCommand(x, b, void 0, {
        quiet: true,
      }),
    travel: (x, b, v) => {
      Ye = v || null;
      sendCommand(
        "travel",
        {
          x,
          y: b,
        },
        void 0,
        {
          quiet: true,
        },
      ).then((y) => {
        if (!y) {
          Ye = null;
        }
      });
    },
  });
  Ma = createNewbieGuide({
    recoverPotions: fi.recoverQuestPotions,
    recoveryStatus: fi.recoveryStatus,
    hasPaidAuto: ri,
    openSubscription: () => fi?.openSubscription(),
    notifyStopped: Vy,
    onPaidRequired: () => fi?.openPaid(),
    onAutoStop: Ex,
    onAutoStart: () => {
      let x = false;
      try {
        x = sessionStorage.getItem("jx2_newbie_run") === "1";
      } catch {}
      fi?.suspendForQuest(x);
      Ex();
    },
    getState: () => currentState,
    getStage: () => activeStage,
    send: z0((x, b) =>
      sendCommand(x, b, void 0, {
        quiet: true,
      }),
    ),
    readable: plainUiText,
    escape: escapeUiHtml,
    toast: Jn,
    fightAutoQuest: (x, b, v) => {
      let y = fi.fightQuestTarget(x, b, v);
      if (y) {
        Ye = null;
      }
      return y;
    },
    travelTalk: (x, b, v) => {
      Ye = v || null;
      sendCommand(
        "travel",
        {
          x,
          y: b,
        },
        void 0,
        {
          quiet: true,
        },
      ).then((y) => {
        if (!y) {
          Ye = null;
        }
      });
    },
  });
  B0 = createCombatModeMenu({
    send: (x, b) => sendCommand(x, b),
    getState: () => currentState,
    toast: Jn,
  });
  $e = createItemPanels({
    send: (x, b) => sendCommand(x, b),
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    sendRaw: (x, b) =>
      sendCommand(x, b, void 0, {
        raw: true,
      }),
    openBag: () => ca?.openBag(false),
    openLooks: () => el("wardrobe"),
    skillInfo: (x) => activeGame.skillTable?.get(x),
    skillModel: (x) => Gc(x),
    openAddonSkill: (x) => fi?.openSkill(x),
    itemTip: (x, b, v, y) => ca?.itemTip(x, b, v, y),
    hideTip: (x) => ca?.hideTip(x),
    api: (x, b, v) =>
      apiRequest(
        b,
        x === "GET"
          ? {}
          : {
              method: x,
              headers: {
                "Content-Type": "application/json",
                "X-JX2-CSRF": csrfToken,
              },
              body: JSON.stringify(v ?? {}),
            },
      ),
  });
  createChatWindow({
    frame: $e.frame,
  });
  Wc = createDailyActivities({
    frame: $e.frame,
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    goTo: (x) => {
      let b = x.trim().toLowerCase(),
        v = [...activeGame.npcs.values()].find(
          (y) =>
            !y.player &&
            !y.mon &&
            plainUiText(y.name || "")
              .trim()
              .toLowerCase() === b,
        );
      return v ? (Dc(v.x, v.y, v.idx), true) : (u0(x), true);
    },
  });
  setTimeout(() => Wc.autoShow(), 4e3);
  Kc = createTournamentPanel({
    frame: $e.frame,
    send: (x, b) => sendCommand(x, b),
    ask: (x, b) =>
      sendCommand(x, b, void 0, {
        quiet: true,
      }),
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    goTo: (x) => {
      let b = x.trim().toLowerCase(),
        v = [...activeGame.npcs.values()].find(
          (y) =>
            !y.player &&
            !y.mon &&
            plainUiText(y.name || "")
              .trim()
              .toLowerCase() === b,
        );
      if (v) {
        Dc(v.x, v.y, v.idx);
      } else {
        u0(x);
      }
    },
  });
  Wc.onJoin("tyvo", () => Kc.open(false));
  Zy = createMasterApprenticePanel({
    frame: $e.frame,
    send: (x, b) => sendCommand(x, b),
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    whisper: (x) => Xo?.whisperTo(x),
  });
  {
    let x = () => document.querySelector("#vitals .rankbtn"),
      b = () => {
        let v = x();
        if (v) {
          let y = $e.ladder.place();
          v.textContent = y > 0 ? String(y) : "–";
          v.title = y > 0 ? `Xếp hạng: hạng ${y}` : "Xếp hạng: chưa có hạng";
        }
      };
    $e.ladder.onPlace(b);
    setTimeout(() => $e.ladder.refresh(), 5e3);
    setInterval(() => $e.ladder.refresh(), 6e5);
  }
  nl = createQuestJournal({
    frame: $e.frame,
    send: (x, b) => sendCommand(x, b),
    query: (x, b) =>
      sendCommand(x, b, void 0, {
        quiet: true,
      }),
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    travelTalk: Dc,
    findNpc: u0,
    guide: {
      part: (x) => Ly(x),
      gtask: (x) => Ny(x),
      run: (x, b) => Ma?.run(x, b),
    },
  });
  e3 = createQuestTracker({
    getState: () => currentState,
    query: (x, b) =>
      sendCommand(x, b, void 0, {
        quiet: true,
      }),
    text: readableText,
    escape: escapeUiHtml,
    openTaskPage: () => nl?.open(false),
    getGuide: () => Ma?.el,
  });
  m0 = createTesterTools({
    report: (x) =>
      apiRequest("/api/bug-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": csrfToken,
        },
        body: JSON.stringify(x),
      }),
    frame: $e.frame,
    send: (x, b) =>
      sendCommand(
        x === "gm" && currentState?.tester && !currentState?.gm ? "tester" : x,
        b,
      ),
    getState: () => currentState,
    escape: escapeUiHtml,
    readable: plainUiText,
    mapOptions: x3,
    api: (x, b, v) =>
      apiRequest(
        b,
        x === "GET"
          ? {}
          : {
              method: x,
              headers: {
                "Content-Type": "application/json",
                "X-JX2-CSRF": csrfToken,
              },
              body: JSON.stringify(v ?? {}),
            },
      ),
    toast: Jn,
    mapName: (x) => plainUiText(nr?.[x]?.name || ""),
    picker: _y,
    refreshWardrobe: () => $e.collection.refresh(),
  });
  ca = createCharacterInventory({
    $: queryElement,
    send: (x, b) => sendCommand(x, b),
    sendRaw: (x, b) =>
      sendCommand(x, b, void 0, {
        raw: true,
      }),
    getState: () => currentState,
    getStage: () => activeStage,
    readable: plainUiText,
    escape: escapeUiHtml,
    openPanel: el,
    toast: Jn,
    enhance: $e,
  });
  ir = createSocialPanels({
    send: (x, b) => sendCommand(x, b),
    getState: () => currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: Jn,
    chat: () => Xo,
    itemTip: (x, b, v) => ca?.itemTip(x, b, v),
    hideTip: (x) => ca?.hideTip(x),
    tradeWith: (x) => $e?.tradeStall?.apply(x),
    follow: K7,
    browseStall: (x) => $e?.tradeStall?.browse(x),
    openLadder: () => $e?.ladder.open(false),
  });
  c2();
  createAudioSettings({
    stage: activeStage,
    game: activeGame,
  });
  activeStage.onPick = (x, b) => {
    if (!(performance.now() < I7)) {
      Qc(x, {
        chase: b?.pointerType === "mouse" || Ix(),
      });
    }
  };
  activeStage.onGround = (x, b, v) => {
    if (
      v === void 0 &&
      !si.get("tapWalk") &&
      matchMedia("(pointer:coarse)").matches
    )
      return;
    let y = performance.now(),
      k = activeStage.swingLocked > y || activeStage.walkWaits(y);
    if (activeStage.gallopUntil > y) {
      Ye = null;
      A0();
      sendCommand(
        "move",
        {
          x: Math.floor(x),
          y: Math.floor(b),
        },
        void 0,
        {
          quiet: v,
        },
      );
      return;
    }
    if (!(v && (k || activeStage.swingUntil > y))) {
      Ye = null;
      A0();
      if (!k) {
        activeStage.cutSwing();
        activeStage.predictMove(Math.floor(x), Math.floor(b));
      }
      sendCommand(
        "move",
        {
          x: Math.floor(x),
          y: Math.floor(b),
        },
        void 0,
        {
          quiet: v,
        },
      ).then((C) => {
        if (!C) {
          activeStage.cancelPrediction();
        }
      });
    }
  };
  activeStage.enableMouseWalk();
  activeStage.orientFlyingEffects();
  activeStage.renderer.domElement.addEventListener(
    "pointerup",
    (x) => {
      if (x.button === 2) {
        Ur = activeStage.groundAt(x);
        Qr = x;
      }
    },
    true,
  );
  {
    let domElement = activeStage.renderer.domElement,
      b = null,
      v = false,
      y = () => {
        v = false;
        let k = b;
        if (!k || !currentState) return;
        let C = currentState.mouseSkills?.right,
          T = C && currentState.skills?.find((q) => q.id === C),
          $ = T?.valid || 0,
          M = activeStage.pick?.(k, false, 30) || null,
          E = $ & 48 && !M && activeStage.groundAt(k),
          S =
            !!E &&
            [...activeGame.npcs.values()].some(
              (q) =>
                (q.mon?.dead ? $ & 32 : q.player?.dead && $ & 16) &&
                q.map === currentState.player.map &&
                Math.hypot((q.fx ?? q.x) - E[0], (q.fy ?? q.y) - E[1]) <= 1.5,
            ),
          P = Ya
            ? fl(ir.interactCursor(Ya))
            : fl(
                qu({
                  npc: M,
                  drop: !!activeStage.pickDrop?.(k),
                  right: $,
                  body: S,
                  ctrl: k.ctrlKey,
                  selling: !!currentState.stall?.selling,
                  avatar: Fr(M),
                }),
              );
        if (domElement.style.getPropertyValue("--jxcur") !== P) {
          domElement.style.setProperty("--jxcur", P);
        }
      };
    domElement.addEventListener("pointermove", (k) => {
      if (k.pointerType === "mouse") {
        b = k;
        if (!v) {
          v = true;
          requestAnimationFrame(y);
        }
      }
    });
    domElement.addEventListener("pointerleave", () => {
      b = null;
      domElement.style.removeProperty("--jxcur");
    });
  }
  {
    let domElement = activeStage.renderer.domElement,
      b = domElement.parentElement || domElement,
      v = () => {
        Ya = "";
        document.body.style.removeProperty("cursor");
        domElement.style.removeProperty("--jxcur");
      };
    c3 = (k) => {
      Ya = k;
      let C = fl(ir.interactCursor(k));
      document.body.style.cursor = C;
      domElement.style.setProperty("--jxcur", C);
    };
    let y = (k) => Ya && k.target === domElement && k.pointerType === "mouse";
    b.addEventListener(
      "pointerdown",
      (k) => {
        if (y(k)) {
          k.preventDefault();
          k.stopImmediatePropagation();
          if (k.button === 2) {
            v();
          }
        }
      },
      true,
    );
    b.addEventListener(
      "pointerup",
      (k) => {
        if (!y(k) || k.button !== 0) return;
        k.preventDefault();
        k.stopImmediatePropagation();
        let C = Ya;
        v();
        let T = h(activeStage.pick(k, false, 44));
        if (T) {
          ir.interact(C, T);
        }
      },
      true,
    );
    b.addEventListener(
      "contextmenu",
      (k) => {
        if (Ya) {
          k.preventDefault();
          v();
        }
      },
      true,
    );
    addEventListener("keydown", (k) => {
      if (k.key === "Escape" && Ya) {
        v();
      }
    });
  }
  let p = /Mac|iPhone|iPad/.test(navigator.platform);
  activeStage.mouseBlocked = () => !!currentState?.stall?.selling;
  let h = (x) => {
    if (x?.player) return x;
    let b =
      x &&
      Fr(x) &&
      (currentState?.players || []).find((v) => -(1e6 + v.id) === x.idx);
    return b
      ? {
          ...x,
          player: b,
        }
      : null;
  };
  activeStage.renderer.domElement.addEventListener(
    "pointerdown",
    (x) => {
      if (
        x.pointerType !== "mouse" ||
        (x.button !== 0 && x.button !== 2) ||
        !activeStage.player?.group ||
        !activeStage.pos ||
        currentState?.player?.dead
      )
        return;
      let b = resolveMouseAction(x, {
        mac: p,
      });
      if (
        activeStage.mouseBlocked() ||
        (b !== "Mouse_Action" && b !== "Mouse_Force1")
      )
        return;
      let v = activeStage.pick?.(x, true, 44),
        y = v ? [v.fx ?? v.x, v.fy ?? v.y] : activeStage.groundAt(x);
      if (y) {
        activeStage.face(
          activeStage.player.group,
          y[0] * MAP_CELL_SIZE - activeStage.pos.x,
          (y[1] * MAP_CELL_SIZE - activeStage.pos.y) / 2,
        );
      }
    },
    true,
  );
  {
    let domElement = activeStage.renderer.domElement,
      v = installSecondaryPointer({
        element: domElement,
        mac: p,
        fire: (y, k, C) => {
          let T = activeStage.groundAt(y);
          Ur = T;
          Qr = y;
          if (
            k === "Mouse_Force1" &&
            Number(currentState.mouseSkills?.right) === 120
          ) {
            let $ = activeStage.pick(y, false, 44);
            if (Dd(120, $)) {
              g($, k, y.shiftKey, C);
              return;
            }
          }
          g(
            activeStage.pick(y, true, 44) ||
              (T ? activeStage.monsterNear(T[0], T[1], 4) : null),
            k,
            y.shiftKey,
            C,
          );
        },
        release: () => {
          if (bi?.held) {
            bi = null;
          }
        },
        cancel: Gx,
      });
    activeStage.onRightClick = (y) => {
      if (!v.suppressesRelease()) {
        g(y);
      }
    };
  }
  if (!p) {
    let domElement = activeStage.renderer.domElement,
      b = null;
    domElement.addEventListener(
      "pointerdown",
      (v) => {
        b =
          v.pointerType === "mouse" &&
          resolveMouseAction(v) === "Mouse_Say" &&
          !activeStage.mouseBlocked()
            ? {
                x: v.clientX,
                y: v.clientY,
              }
            : null;
      },
      true,
    );
    domElement.addEventListener(
      "pointerup",
      (v) => {
        let y = b;
        b = null;
        if (
          !y ||
          v.button !== 0 ||
          Math.hypot(v.clientX - y.x, v.clientY - y.y) >= 12
        )
          return;
        let k = h(activeStage.pick(v, false, 44))?.player;
        if (k) {
          if (k.stall && !currentState?.stall?.selling) {
            $e?.tradeStall?.browse(k.id);
          } else {
            Xo?.whisperTo(readableText(k.name));
          }
        }
      },
      true,
    );
  }
  function g(x, b = "Mouse_Force1", v = false, y = false) {
    if (activeStage.mouseBlocked() && b !== "Mouse_Menu") return;
    if (!x && Qr) {
      let M = activeStage.pick(Qr, false, 44);
      if (M?.player) {
        x = M;
      }
    }
    if (b === "Mouse_Emote_Menu") {
      Xo?.emoteMenu(
        Qr.clientX,
        Qr.clientY,
        h(x) ? readableText(h(x).player.name) : "",
      );
      return;
    }
    if (b === "Mouse_Menu") {
      let M = h(x);
      if (M) {
        activeStage.select(M.idx);
        Uc(M, Qr);
      }
      return;
    }
    if (b !== "Mouse_Force1") return;
    bi = null;
    let k = (M, E) => {
      let S = currentState.skills?.find((D) => D.id === M),
        P = activeGame.skillTable.get(M),
        q = canAttackTarget(E, S, P),
        N =
          !E &&
          y &&
          !v &&
          S?.attack !== false &&
          +P?.msl > 0 &&
          !["8", "20"].includes(String(P?.type)) &&
          Ur;
      if ((v || y) && (q || N)) {
        bi = {
          skill: M,
          target: q ? E.idx : 0,
          ...(N
            ? {
                point: [...N],
                map: currentState.player.map,
              }
            : {}),
          held: !v,
        };
        Yc = performance.now();
      }
    };
    if (isReflectedTargetSkill(currentState.mouseSkills?.right) && Ur) {
      er = 0;
      Ye = null;
      castSkill(currentState.mouseSkills.right, 0, Ur);
      k(currentState.mouseSkills.right, null);
      return;
    }
    if (x?.player && !(x.mon && !x.mon.dead)) {
      let M = currentState.mouseSkills?.right,
        E = M && currentState.skills?.find((S) => S.id === M);
      if (E) {
        if (x.player.dead && E.valid === 16) {
          castSkill(M, x.idx);
          return;
        }
        if (Dd(M, x) || (!x.player.dead && E.attack === false && E.valid & 4)) {
          activeStage.select(x.idx);
          castSkill(M, x.idx);
          k(M, x);
          return;
        }
      }
      activeStage.select(x.idx);
      if (!matchMedia("(pointer:fine)").matches) {
        Uc(x);
      }
      return;
    }
    let C = currentState.mouseSkills?.right;
    if (!C) {
      Jn("Chưa chọn chiêu chuột phải — gán trong bảng Võ công.");
      return;
    }
    let T = currentState.skills?.find((M) => M.id === C),
      $ = Ur;
    if (T?.attack === false && T.valid & 32 && !x?.mon?.dead && $) {
      let M = (S) => Math.hypot((S.fx ?? S.x) - $[0], (S.fy ?? S.y) - $[1]),
        E = [...activeGame.npcs.values()]
          .filter(
            (S) =>
              S.mon?.dead &&
              !S.player &&
              S.map === currentState.player.map &&
              M(S) <= 3,
          )
          .sort((S, P) => M(S) - M(P))[0];
      if (E) {
        x = E;
      }
    }
    if (x?.idx) {
      activeStage.select(x.idx);
    }
    castSkill(C, x?.idx || 0, x ? null : Ur);
    k(C, x);
  }
  activeStage.onPickDrop = (x) =>
    sendCommand("pickup", {
      item: x.id ?? x,
    });
  activeStage.onLeftAttack = (x) =>
    S0(x, {
      chase: Ix(),
    });
  activeGame.on("chat", (x) => {
    if (ry(x, readableText)) return;
    if (x.kind === "gain") {
      hy(X0(gr(readableText(x.text))));
      return;
    }
    let b = cy(x, {
        text: readableText,
        markup: (y) => X0(gr(y)),
      }),
      v = queryElement("#chat");
    for (v.appendChild(b); v.children.length > maxLines;) v.firstChild.remove();
    v.scrollTop = v.scrollHeight;
  });
  activeGame.on("pdie", (x) => {
    Ar?.cut();
    Jr(x);
  });
  activeGame.on("revive", Jr);
  activeGame.on("reviveOffer", (x) => {
    Vc = Date.now() + (+x.ms || 0);
    Jr();
    setTimeout(Jr, (+x.ms || 0) + 100);
  });
  activeGame.on("reviveCharm", (x) => {
    Xc = Date.now() + (+x.ms || 0);
    a3 = !!x.spent;
    Jr();
    setTimeout(Jr, (+x.ms || 0) + 100);
  });
  activeGame.on("learnSkill", () => el("skills"));
  activeGame.on("taskFace", (x) =>
    Z2(x, {
      send: sendCommand,
      text: readableText,
      escape: escapeUiHtml,
      getState: () => currentState,
      travelTalk: Dc,
      findNpc: u0,
      toast: Jn,
    }),
  );
  activeGame.on("equipShop", (x) => $e?.openEquipShop(x));
  activeGame.on("chat", (x) => {
    if (x.kind === "news") {
      Xo?.news(plainUiText(x.text), x.count || 1);
    }
  });
  {
    let x = createDiceWindow({
      send: sendCommand,
      escape: escapeUiHtml,
      text: plainUiText,
      icon: Ti,
      toast: Jn,
    });
    activeGame.on("dice", (b) => x.open(b));
    activeGame.on("diceEnd", (b) => x.close(b?.id));
  }
  activeGame.on("largeMsg", (x) => z7(x));
  for (let x of ["meridian", "pearl", "fair", "seal"])
    activeGame.on(x, (b) => $e?.page3[x].onEvent(b));
  activeGame.on("collection", () => $e?.collection.open());
  activeGame.on("say", (x) => activeStage?.say(x));
  activeGame.on("msl", (x) => activeStage?.onServerMissile(x));
  activeGame.on("teleBookMap", (x) =>
    Px?.open({
      book: true,
      recent: x.recent,
    }),
  );
  activeGame.on("openLadder", () => $e?.ladder.open());
  activeGame.on("noWindow", () => Jn("Chức năng này chưa có trên bản web."));
  activeGame.on("mounting", (x) => {
    let mountBarElement = document.getElementById("mount-bar");
    if (!mountBarElement) {
      mountBarElement = document.createElement("div");
      mountBarElement.id = "mount-bar";
      mountBarElement.innerHTML = "<span>Lên ngựa</span><i></i>";
      document.body.appendChild(mountBarElement);
    }
    clearTimeout(mountBarElement.timer);
    let v = mountBarElement.querySelector("i"),
      y = Math.max(0, x.ms || 0);
    if (!y) {
      mountBarElement.hidden = true;
      return;
    }
    mountBarElement.hidden = false;
    v.style.transition = "none";
    v.style.width = "0%";
    requestAnimationFrame(() => {
      v.style.transition = `width ${y}ms linear`;
      v.style.width = "100%";
    });
    mountBarElement.timer = setTimeout(() => {
      mountBarElement.hidden = true;
    }, y + 150);
  });
  activeGame.on("cast", (x) => {
    let b = x.channel > 0 ? x.channel : 0,
      v = Ar?.cast(x);
    if (b && !v) {
      Qx?.cast(plainUiText(activeGame.skillTable?.get(x.skill)?.name || ""), b);
    }
    activeStage.noteMissile(
      x.skill,
      x.pierce,
      x.reach,
      x.flightMs,
      x.missiles,
      x.form,
      x.params,
      x.waits,
      Number.isFinite(x.delay) ? x.delay : null,
      !!x.streamed,
    );
    let y = activeStage.missileRules?.get(x.skill);
    if (y) {
      y.origin = Array.isArray(x.origin)
        ? [
            x.origin[0] * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
            (x.origin[1] * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
          ]
        : null;
    }
    let target = x.target;
    if (!target && Number.isFinite(x.x)) {
      target = -++k7;
      activeStage.addPoint(
        target,
        x.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        (x.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
      );
      setTimeout(() => activeStage.removePoint(target), 2500);
    }
    if (y?.origin) {
      activeStage.castFx(x.skill, target, activeStage.castSerial);
      return;
    }
    if (em(activeStage.skippedUnconfirmed, x.skill, performance.now())) {
      activeStage.skippedUnconfirmed = null;
      return;
    }
    activeStage.castSpeedPct = x.speed ?? null;
    activeStage.castSp1 = x.sp1 || 0;
    activeStage.castBurstMs = x.burst || 0;
    (activeStage.castSpeeds ||= new Map()).set(+x.skill, {
      speed: x.speed ?? null,
      sp1: x.sp1 || 0,
      burst: x.burst || 0,
      cast: x.cast || 0,
    });
    let C = activeStage.confirmCast(x.skill);
    if (!C) {
      r3(
        currentState?.skills?.find((M) => M.id === x.skill),
        performance.now() - H0() / 2,
      );
    }
    if (C && !activeStage.castRetimed(C, x)) {
      activeStage.castFx(x.skill, target, activeStage.castSerial);
    } else {
      activeStage.attackAnim(x.skill, 0, target, x.cast).catch(() => {});
    }
    if (x.words?.length) {
      activeStage.showSkillWords(null, x);
    }
    activeStage.showSubSkillName({
      skill: x.chieu || x.skill,
    });
    let T =
        !x.target &&
        Number.isFinite(x.x) &&
        !activeStage.spawnsMissiles(x.skill) &&
        activeStage.fxOf(x.skill),
      $ =
        T &&
        ((T.hit || []).length
          ? T.hit
          : T.m?.speed === 0 && !T.m.auto
            ? T.vanish || []
            : []);
    if (T && !(T.fly || []).length && $.length) {
      let M = x.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        E = (x.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      for (let S of activeStage.missileTimes(x.skill))
        setTimeout(
          () => {
            for (let P of $)
              activeStage.playSfx(P, M, E, 40, {
                actor: true,
                cast: x.cast,
              });
          },
          (x.delay || 0) + S,
        );
    }
  });
  activeGame.on("gain", (x) => {
    if (activeStage && x?.exp > 0) {
      activeStage.blood.add("self", ga.EXP, x.exp);
    }
  });
  activeGame.on("pkKill", (x) => activeStage?.pkTally.kill(x));
  activeGame.on("dash", (x) => activeStage.playDash(x));
  activeGame.on("charge", (x) => {
    activeStage.startCharge(x);
    let b = performance.now() + Math.min(4e3, x.ms || 0),
      v = activeStage.skillClips(
        activeGame.combat.skillInfo(x.skill)?.s ||
          activeGame.skillTable.get(x.skill),
        "burst",
      )[0];
    if (v) {
      activeStage.chargeLoop = {
        file: v.file,
        horseFile: activeStage.index.horse?.anims?.[v.name],
        until: b,
        t0: performance.now(),
        ver: null,
      };
    }
  });
  activeGame.on("interrupt", (x) => {
    Ar?.cut();
    if (!(
      activeStage.castGuess &&
      performance.now() - activeStage.castGuess.at < 1e3
    )) {
      activeStage.cutShots();
      if ((!x?.fired && !x?.launched) || x?.song) {
        activeStage.castSerial = (activeStage.castSerial || 0) + 1;
        activeStage.seq = [];
      }
      activeStage.channelUntil = 0;
      if (!x?.skip) {
        activeStage.cutSwing(true);
      }
    }
  });
  activeGame.on("rinterrupt", (x) => {
    Ar?.remoteCut(x);
    activeStage.remoteInterrupt(x);
  });
  activeGame.on("npcAttack", (x) => {
    let b = activeStage.npcs.get(x.target);
    if (b?.ready) {
      activeStage.npcPlay(b, "attack", true);
    }
  });
  activeGame.on("ncast", (x) => activeStage.npcCast(x));
  activeGame.on("rcast", (x) => {
    Ar?.remoteCast(x);
    activeStage.remoteCast(x);
  });
  activeGame.on("trapEnd", (x) => activeStage.endTrapAt?.(x));
  activeGame.on("rmissile", (x) => activeStage.remoteMissile?.(x));
  vo(i.state);
  applyServerState({
    action: "list",
  });
  if (!ns) {
    loadingScreen.hide(400);
  }
  let u = false;
  document.addEventListener("visibilitychange", () => {
    ui.setHidden(document.hidden);
    if (document.hidden) {
      Ys.hidden();
    }
    if (document.hidden) {
      u = true;
      rr.stop();
      Lr?.stop();
    } else {
      if (activeStage && currentState && zx) {
        Kx();
      }
      clearTimeout(w.timer);
      w();
      al();
    }
  });
  let c = () => {
    if (or) {
      b0(false);
    }
  };
  queryElement("#net-lock-reload").onclick = () => L0();
  window.addEventListener(
    "keydown",
    (x) => {
      if (or) {
        x.stopImmediatePropagation();
      }
    },
    true,
  );
  ui = new GameTransport({
    onState: (x) => {
      Ys.state();
      c();
      let b = document.hidden || u;
      if (!document.hidden) {
        u = false;
      }
      vo(x, {
        quiet: b,
      });
    },
    onPing: (x) => {
      Ys.ping(x);
      qx(x, true);
    },
    onOpen: () => {
      clearTimeout(w.timer);
      w.timer = setTimeout(w, 250);
      c();
      al();
    },
    onClose: () => {
      clearTimeout(w.timer);
      g0 = false;
      w();
    },
  });
  ui.start(() => ({
    csrf: csrfToken,
    since: Qe.tag,
    wsOrigin: Ic,
  }));
  (async () => {
    try {
      let x = await loadSkillData(new Map(r.map((T) => [T.id, T])), Ta);
      _x = x.logic;
      let b = N2(x),
        v = currentState?.skills;
      if (!currentState || !v) return;
      let y = new Map(
          b
            .list(JSON.parse(JSON.stringify(Qe.raw || currentState)))
            .map((T) => [T.id, T]),
        ),
        k = (T) =>
          T &&
          JSON.stringify(
            Object.entries({
              ...T,
              delay: 0,
              readyAt: 0,
              cdAt: 0,
            }).sort(),
          ),
        C = v.filter(
          (T) => k(T) !== k(JSON.parse(JSON.stringify(y.get(T.id) ?? null))),
        );
      if (C.length || y.size !== v.length) {
        console.warn(
          "skill calc differs from the server, keeping the server list",
          C.map((T) => T.id),
        );
        return;
      }
      ol = b;
      ui.skillCalc = true;
      if (ui.ready) {
        ui.drop();
        ui.schedule();
      }
    } catch (error) {
      console.warn("skill calc unavailable:", error?.message || error);
    }
  })();
  activeStage.lagReport = Ys;
  setInterval(() => {
    if (document.hidden || !ui.ready) return;
    let x = Ys.take({
        delay: Math.round(activeStage.motion?.lag || 0),
        mobile: !!Lr,
        pr:
          Math.round(
            (activeStage.sceneRatio || activeStage.renderer.getPixelRatio()) *
              100,
          ) / 100,
        gfx: Wa(),
        raf: Math.round(activeStage.rafHzLast || 0),
        draw: Math.round((activeStage.drawLast || 0) * 10) / 10,
        ua:
          (navigator.userAgent.match(
            /(iPhone|iPad|Android [\d.]+|Windows NT [\d.]+|Mac OS X [\d_]+|CrOS)/,
          )?.[0] || "other") +
          " " +
          (navigator.userAgent.match(
            /(CriOS|FxiOS|EdgiOS|Edg|OPR|SamsungBrowser|Firefox|Chrome|Safari)\/[\d.]+/,
          )?.[0] || ""),
      }),
      mapView = activeStage.mapView,
      v = mapView?.sheetStats,
      y = 0;
    for (let k of mapView?.ground?.tiles?.values() || [])
      k.partial && !k.baked && y++;
    if (x && (v?.failed || v?.retried || y)) {
      x.worst =
        (x.worst ? x.worst + " | " : "") +
        `map ${activeStage.mapId} sheets failed ${v?.failed || 0} retried ${v?.retried || 0} holes ${y}`;
    }
    if (x) {
      ui.post({
        lag: x,
      });
    }
  }, 6e4);
  let m = null;
  function f() {
    return (m ||= (async () => {
      try {
        let x = await apiRequest("/api/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });
        csrfToken = x.csrf;
        Ic = x.wsOrigin || "";
        if (x.assetKey) {
          Ta = x.assetKey;
          setAssetKey(Ta);
        }
        if (x.wm) {
          globalThis.__JX2_WM = x.wm;
        }
        startAssetHeartbeat();
        Qe.tag = "";
        Qe.raw = null;
        activeGame.state = null;
        activeGame.lastEvent = 0;
        vo(x.state, {
          quiet: true,
        });
        ui.stop();
        ui.start(() => ({
          csrf: csrfToken,
          since: Qe.tag,
          wsOrigin: Ic,
        }));
        b0(false);
        Jn("Đã kết nối lại server.");
        return true;
      } catch (error) {
        if (
          [
            "SESSION_LIMIT",
            "Mất kết nối server",
            "Máy chủ không trả lời",
            "SERVER_STARTING",
          ].includes(error.message) ||
          /^HTTP 5/.test(error.message)
        )
          return false;
        if (Jc[error.message]) {
          try {
            sessionStorage.setItem("jx2_notice", Jc[error.message]);
          } catch {}
          location.reload();
          return false;
        }
        L0();
        return false;
      } finally {
        m = null;
      }
    })());
  }
  async function w() {
    clearTimeout(w.timer);
    let hidden = document.hidden,
      b = performance.now();
    if (ui.ready) {
      ui.check();
      w.timer = setTimeout(w, 250);
      return;
    }
    try {
      let v = await apiRequest(
        "/api/state?since=" + encodeURIComponent(Qe.tag),
        hidden
          ? {
              headers: {
                "X-JX2-Hidden": "1",
              },
            }
          : void 0,
      );
      c();
      if (!hidden) {
        qx(performance.now() - b);
      }
      let y = hidden || u;
      if (!hidden) {
        u = false;
      }
      vo(v, {
        quiet: y,
        http: true,
      });
    } catch (error) {
      qx(null);
      if (error.message === "SESSION_REQUIRED" && (await f())) {
        w.timer = setTimeout(w, 50);
        return;
      }
      b0(true);
    }
    w.timer = setTimeout(
      w,
      or ? 1500 : hidden ? 1e3 : Math.max(0, 50 - (performance.now() - b)),
    );
  }
  w();
}
try {
  let i = (l, d, s) => {
    let p = document.querySelector(`#boot-steps [data-step="${l}"]`);
    if (p) {
      p.className = d;
      p.querySelector("b").textContent = s;
    }
  };
  i("version", "active", "Đang kiểm tra");
  let [n] = await Promise.all([
    (globalThis.jx2Boot?.known
      ? Promise.resolve(globalThis.jx2Boot.known)
      : apiRequest("/api/session")
    ).catch((l) => {
      i("connect", "fail", "Không kết nối được");
      throw l;
    }),
    al().then(() =>
      i("version", "done", Zc ? "Có bản mới" : "Là bản mới nhất"),
    ),
  ]);
  i("connect", "done", "Xong");
  i("portal", "active", "Đang mở");
  queryElement("#loader").hidden = true;
  h3 = n.looks || [];
  maxCharacters = n.maxChars || 3;
  let t = {
    request: apiRequest,
    onAuthenticated: () => r(),
    onGuestPlay: async () => {
      if (!e) {
        e = true;
        try {
          for (let l = 1; ; l++) {
            let d = "LãngTử_" + Math.floor(1e3 + Math.random() * 9e3);
            try {
              await apiRequest("/api/session", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  name: d,
                  look: 0,
                }),
              });
              break;
            } catch (error) {
              if (error.message !== "NAME_TAKEN" || l >= 12) throw error;
            }
          }
        } catch (error) {
          e = false;
          authPortal.showAlert(error.message);
          return;
        }
        await r();
      }
    },
  };
  authPortal = globalThis.jx2Boot?.portal || new AuthPortal(t);
  Object.assign(authPortal, t);
  delete globalThis.jx2Boot;
  let e = false,
    o = "";
  try {
    o = sessionStorage.getItem("jx2_notice") || "";
    sessionStorage.removeItem("jx2_notice");
  } catch {}
  let a = false;
  try {
    a = sessionStorage.getItem("jx2_enter") === "1";
    sessionStorage.removeItem("jx2_enter");
  } catch {}
  if (
    !n.exists ||
    !(await r({
      first: true,
    }))
  ) {
    authPortal.show();
    if (o) {
      authPortal.showAlert(o);
    }
  }
  async function r({ first = false } = {}) {
    if (!first && characterHub) return (location.reload(), true);
    let d;
    try {
      d = await apiRequest("/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
    } catch (error) {
      if (!first) return (location.reload(), true);
      if (!Jc[error.message]) throw error;
      o = Jc[error.message];
      return false;
    }
    authPortal.hide();
    es = {
      accounts: !!n.accounts,
      username: d.username ?? null,
    };
    csrfToken = d.csrf;
    Ic = d.wsOrigin || "";
    Ta = d.assetKey || "";
    setAssetKey(Ta);
    if (d.wm) {
      globalThis.__JX2_WM = d.wm;
    }
    startAssetHeartbeat();
    activeGame = new GameState(d.state);
    window.game = activeGame;
    try {
      characters =
        (
          await apiRequest("/api/characters", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-JX2-CSRF": csrfToken,
            },
            body: JSON.stringify({
              action: "list",
            }),
          })
        ).characters || [];
    } catch {
      characters = [
        {
          index: 0,
          active: true,
          level: d.state?.player?.level || 1,
          name: d.state?.player?.name || "Hiệp Khách",
          look: "Nam tiêu chuẩn",
        },
      ];
    }
    characterHub = new CharacterHub({
      request: apiRequest,
      onEnterWorld: async (s, p) => {
        if (rl && p) {
          Ux();
          return;
        }
        characterHub.hide();
        if (p) {
          d.state = p;
          activeGame = new GameState(p);
          window.game = activeGame;
        }
        await startWorld(d);
      },
      onLogout: () => {
        characterHub.hide();
        authPortal.show();
      },
    });
    window.charHub = characterHub;
    installWorldEntryRecovery({
      hub: characterHub,
      worldStarted: () => rl,
      getStage: () => activeStage,
      getState: () => currentState,
    });
    characterHub.show({
      characters,
      maxChars: maxCharacters,
      username: d.username,
      csrf: csrfToken,
    });
    if (a) {
      characterHub.enterGame(characters.find((s) => s.active)?.index);
    }
    return true;
  }
} catch (error) {
  queryElement("#loader").hidden = false;
  queryElement("#loader-msg").textContent =
    "Không thể khởi động: " + error.message;
  let n = queryElement("#boot-fail");
  if (n) {
    n.hidden = false;
    n.querySelector("p").textContent =
      "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
    queryElement("#boot-retry").onclick = () => location.reload();
  }
  console.error(error);
}
