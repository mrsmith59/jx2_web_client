import { runtime } from "/src/app/runtime-context.js";
import {
  requireSkillWasm,
  loadWorldPack,
  loadSkillPack,
  createAudioSettings,
  MAP_CELL_SIZE,
  loadSkillData,
  setAssetKey,
} from "/src/engine/assets-renderer.js";
import { fs } from "/src/engine/texture-frames.js";
import { loadingScreen, c2 } from "/src/ui/desktop-layout.js";
import { c0 } from "/src/ui/login-extras.js";
import {
  queryElement,
  plainUiText,
  escapeUiHtml,
  readableText,
} from "/src/app/text-helpers.js";
import { GameStage } from "/src/engine/game-stage.js";
import { createStatusBar } from "/src/game/status-effects.js";
import {
  createTesterCharacterPanel,
  createTesterTools,
} from "/src/ui/tester-tools.js";
import { createAutomationPanel, ri } from "/src/ui/automation-panel.js";
import { z0 } from "/src/game/teleport-routes.js";
import {
  reflectedTargetPoint,
  isReflectedTargetSkill,
} from "/src/game/auto-combat.js";
import { createAreaMap } from "/src/ui/area-map.js";
import { createWorldMap } from "/src/ui/world-map.js";
import { createNavigationIndicator } from "/src/game/navigation.js";
import { createNewbieGuide, Ly, Ny, Ys } from "/src/automation/newbie-guide.js";
import { createCombatModeMenu } from "/src/ui/combat-mode.js";
import {
  createItemPanels,
  createCharacterInventory,
} from "/src/ui/item-panels.js";
import {
  createChatWindow,
  ry,
  hy,
  cy,
  maxLines,
  createDiceWindow,
} from "/src/ui/chat.js";
import { createDailyActivities } from "/src/ui/daily-activities.js";
import { createTournamentPanel } from "/src/ui/tournament.js";
import { createMasterApprenticePanel } from "/src/ui/master-apprentice.js";
import {
  createQuestJournal,
  createQuestTracker,
} from "/src/ui/quest-journal.js";
import { createSocialPanels } from "/src/ui/social.js";
import {
  fl,
  qu,
  installSecondaryPointer,
  canAttackTarget,
} from "/src/input/combat-input.js";
import { Fr, Dd } from "/src/ui/skill-tooltips.js";
import { resolveMouseAction } from "/src/input/mouse-bindings.js";
import { X0 } from "/src/ui/chat-faces.js";
import { gr } from "/src/ui/npc-dialog.js";
import { Z2 } from "/src/quests/chapters/mingjiao.js";
import { Ti } from "/src/ui/minimap.js";
import { em, ga, Wa } from "/src/engine/combat-effects.js";
import { GameTransport } from "/src/network/transport.js";
import { N2 } from "/src/quests/pack-reader.js";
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
  runtime.o$.stop();
  runtime.i$.setEnabled(true);
  if (runtime.rl) {
    (0, runtime.applyServerState)({
      action: "list",
    });
    if (!runtime.ns) {
      loadingScreen.hide(400);
    }
    return;
  }
  runtime.rl = true;
  (0, runtime.installHudEvents)();
  loadingScreen.show({
    mapName: i.state?.mapName || "Hiệp Khách Truyền Kỳ",
    subtitle: "Đang nạp mô hình & dữ liệu võ công...",
  });
  loadingScreen.setProgress(30);
  let [n, t] = await Promise.all([
      runtime.Ta
        ? loadWorldPack(runtime.Ta)
        : Promise.all([
            c0("/assets/models/index.json"),
            c0("/assets/maps/index.json"),
          ]).then(([x, b]) => ({
            models: x,
            maps: b,
          })),
      runtime.Ta
        ? loadSkillPack(runtime.Ta)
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
  runtime.activeGame.setCatalog(r);
  runtime.activeGame.skillDeps = l;
  if (t.horseAnims && models?.horse?.anims) {
    Object.assign(models.horse.anims, t.horseAnims);
  }
  models.skillAnims = a;
  runtime.nr = maps;
  queryElement("#loader").hidden = true;
  queryElement("#app").hidden = false;
  queryElement("#map").hidden = true;
  queryElement("#stage").hidden = false;
  (0, runtime.Z7)();
  window.gameAudio.deps = () => l.dep;
  runtime.activeStage = new GameStage(
    queryElement("#stage"),
    runtime.activeGame,
    models,
    maps,
  );
  window.stage = runtime.activeStage;
  runtime.activeStage.getAssetKey = () => runtime.Ta;
  runtime.activeStage.sendCommand = (x, b) => (0, runtime.sendCommand)(x, b);
  window.statusEffects ||= createStatusBar({
    getState: () => runtime.currentState,
    getStage: () => runtime.activeStage,
    skillName: (x) =>
      plainUiText(runtime.activeGame.skillTable?.get(x)?.name || ""),
    skillIcon: (x) => {
      let b = runtime.activeGame.skillTable?.get(x);
      return `/assets/skill/${encodeURIComponent(b?.icon || x)}.webp`;
    },
    skillView: (x) =>
      !runtime.activeGame.skillTable?.size ||
      !!runtime.activeGame.skillTable.get(x)?.view,
  });
  runtime._y = createTesterCharacterPanel({
    send: (x, b) =>
      (0, runtime.sendCommand)(
        x === "gm" && runtime.currentState?.tester && !runtime.currentState?.gm
          ? "tester"
          : x,
        b,
      ),
    escape: escapeUiHtml,
    getState: () => runtime.currentState,
  });
  let d = false,
    s = (x, b, v) =>
      d
        ? (runtime.fi?.setRetreatPoint({
            map: x,
            x: b,
            y: v,
          }) && ((d = false), runtime.Sa?.close()),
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
  runtime.fi = createAutomationPanel({
    pickRetreatPoint: () => {
      d = true;
      runtime.Sa?.open();
      (0, runtime.Jn)("Chọn một điểm trên bản đồ hiện tại để rút lui");
    },
    cancelPath: () => {
      runtime.Vo?.cancel();
      runtime.Ye = null;
    },
    notifyStopped: runtime.Vy,
    getStage: () => runtime.activeStage,
    api: (x, b, v) =>
      (0, runtime.apiRequest)(b, {
        method: x,
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": runtime.csrfToken,
        },
        body: JSON.stringify(v ?? {}),
      }),
    send: z0((x, b) => (0, runtime.sendCommand)(x, b)),
    getState: () => runtime.currentState,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    cast: (x, b = {}) =>
      (0, runtime.castSkill)(x, void 0, null, {
        keepSticky: true,
        ...b,
      }),
    keys: () => runtime.Za,
    skillModel: (x) => (0, runtime.Gc)(x),
    castOn: (x, b, { player = false, onRefusal } = {}) => {
      runtime.activeStage?.select(b);
      let k = reflectedTargetPoint(
        x,
        runtime.currentState?.player,
        runtime.activeGame.npcs.get(b),
      );
      (0, runtime.castSkill)(x, k ? 0 : b, k, {
        keepSticky: true,
        addonPlayerAuto: player,
        onRefusal,
      });
    },
    castFor: (x, b) =>
      (0, runtime.castSkill)(x, b, null, {
        keepSticky: true,
      }),
    view: () => runtime.activeStage,
    attack: (x, { player = false } = {}) => {
      runtime.activeStage?.select(x);
      runtime.er = 0;
      return (0, runtime.sendCommand)(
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
      (0, runtime.sendCommand)(x, b, void 0, {
        ...v,
        quiet: true,
      }),
    ),
    paused: runtime.Xx,
    questRunning: () => !!runtime.Ma?.isRunning(),
    editQuest: () => runtime.nl?.open(false),
    onActivityStart: () => {
      if (runtime.Ma?.isRunning()) {
        runtime.Ma.stop("Đã chuyển sang Auto Add-on");
      } else {
        (0, runtime.Ex)();
      }
    },
    prefs: runtime.si,
    reviveOffer: () =>
      runtime.Vc > Date.now() ? "here" : runtime.Xc > Date.now() ? "charm" : "",
    goNpc: runtime.u0,
    goTo: (x) => runtime.Vo?.go(x) ?? false,
    pathBusy: () => !!runtime.Vo?.active(),
    reach: runtime.tr,
    skillReady: (x) => {
      let b = runtime.currentState?.skills?.find((y) => y.id === x);
      if (!b || !runtime.currentState?.player) return false;
      let v = runtime.currentState.time + (performance.now() - runtime.j0);
      return (b.cdAt || 0) <= v && (0, runtime.Vx)(b, v);
    },
  });
  runtime.Sa = createAreaMap({
    getState: () => runtime.currentState,
    getStage: () => runtime.activeStage,
    mapIndex: () => runtime.nr,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    travel: (x, b, v) => {
      if (!s(runtime.currentState?.player?.map, x, b)) {
        runtime.fi?.interruptRetreat();
        runtime.Ye = v || null;
        (0, runtime.sendCommand)("travel", {
          x,
          y: b,
        }).then((y) => {
          if (!y) {
            runtime.Ye = null;
          }
        });
      }
    },
    teleport: (x, b, v) => {
      if (!s(x, b, v))
        return (0, runtime.sendCommand)("gm", {
          action: "teleport",
          args: b ? [x, b, v] : [x],
        });
    },
    navigate: (x, b, v, y) => {
      if (!s(x, v, y))
        return (
          runtime.fi?.interruptRetreat(),
          runtime.Vo?.go(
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
        : (0, runtime.sendCommand)(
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
  runtime.Px = createWorldMap({
    getState: () => runtime.currentState,
    mapIndex: () => runtime.nr,
    text: plainUiText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    teleport: (x, b, v) =>
      (0, runtime.sendCommand)("gm", {
        action: "teleport",
        args: b ? [x, b, v] : [x],
      }),
    navigate: (x, b, v, y) =>
      runtime.Vo?.go(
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
      (0, runtime.sendCommand)(
        "teleBook",
        {
          path: x,
        },
        void 0,
        {
          raw: true,
        },
      ),
    openLocal: () => runtime.Sa?.open(),
  });
  runtime.Vo = window.jx2PathFinder = createNavigationIndicator({
    getState: () => runtime.currentState,
    getNpcs: () => runtime.activeGame.npcs.values(),
    readable: plainUiText,
    toast: runtime.Jn,
    send: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        quiet: true,
      }),
    travel: (x, b, v) => {
      runtime.Ye = v || null;
      (0, runtime.sendCommand)(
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
          runtime.Ye = null;
        }
      });
    },
  });
  runtime.Ma = createNewbieGuide({
    recoverPotions: runtime.fi.recoverQuestPotions,
    recoveryStatus: runtime.fi.recoveryStatus,
    hasPaidAuto: ri,
    openSubscription: () => runtime.fi?.openSubscription(),
    notifyStopped: runtime.Vy,
    onPaidRequired: () => runtime.fi?.openPaid(),
    onAutoStop: runtime.Ex,
    onAutoStart: () => {
      let x = false;
      try {
        x = sessionStorage.getItem("jx2_newbie_run") === "1";
      } catch {}
      runtime.fi?.suspendForQuest(x);
      (0, runtime.Ex)();
    },
    getState: () => runtime.currentState,
    getStage: () => runtime.activeStage,
    send: z0((x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        quiet: true,
      }),
    ),
    readable: plainUiText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    fightAutoQuest: (x, b, v) => {
      let y = runtime.fi.fightQuestTarget(x, b, v);
      if (y) {
        runtime.Ye = null;
      }
      return y;
    },
    travelTalk: (x, b, v) => {
      runtime.Ye = v || null;
      (0, runtime.sendCommand)(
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
          runtime.Ye = null;
        }
      });
    },
  });
  runtime.B0 = createCombatModeMenu({
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    getState: () => runtime.currentState,
    toast: runtime.Jn,
  });
  runtime.$e = createItemPanels({
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    sendRaw: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        raw: true,
      }),
    openBag: () => runtime.ca?.openBag(false),
    openLooks: () => (0, runtime.el)("wardrobe"),
    skillInfo: (x) => runtime.activeGame.skillTable?.get(x),
    skillModel: (x) => (0, runtime.Gc)(x),
    openAddonSkill: (x) => runtime.fi?.openSkill(x),
    itemTip: (x, b, v, y) => runtime.ca?.itemTip(x, b, v, y),
    hideTip: (x) => runtime.ca?.hideTip(x),
    api: (x, b, v) =>
      (0, runtime.apiRequest)(
        b,
        x === "GET"
          ? {}
          : {
              method: x,
              headers: {
                "Content-Type": "application/json",
                "X-JX2-CSRF": runtime.csrfToken,
              },
              body: JSON.stringify(v ?? {}),
            },
      ),
  });
  createChatWindow({
    frame: runtime.$e.frame,
  });
  runtime.Wc = createDailyActivities({
    frame: runtime.$e.frame,
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    goTo: (x) => {
      let b = x.trim().toLowerCase(),
        v = [...runtime.activeGame.npcs.values()].find(
          (y) =>
            !y.player &&
            !y.mon &&
            plainUiText(y.name || "")
              .trim()
              .toLowerCase() === b,
        );
      return v
        ? ((0, runtime.Dc)(v.x, v.y, v.idx), true)
        : ((0, runtime.u0)(x), true);
    },
  });
  setTimeout(() => runtime.Wc.autoShow(), 4e3);
  runtime.Kc = createTournamentPanel({
    frame: runtime.$e.frame,
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    ask: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        quiet: true,
      }),
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    goTo: (x) => {
      let b = x.trim().toLowerCase(),
        v = [...runtime.activeGame.npcs.values()].find(
          (y) =>
            !y.player &&
            !y.mon &&
            plainUiText(y.name || "")
              .trim()
              .toLowerCase() === b,
        );
      if (v) {
        (0, runtime.Dc)(v.x, v.y, v.idx);
      } else {
        (0, runtime.u0)(x);
      }
    },
  });
  runtime.Wc.onJoin("tyvo", () => runtime.Kc.open(false));
  runtime.Zy = createMasterApprenticePanel({
    frame: runtime.$e.frame,
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    whisper: (x) => runtime.Xo?.whisperTo(x),
  });
  {
    let x = () => document.querySelector("#vitals .rankbtn"),
      b = () => {
        let v = x();
        if (v) {
          let y = runtime.$e.ladder.place();
          v.textContent = y > 0 ? String(y) : "–";
          v.title = y > 0 ? `Xếp hạng: hạng ${y}` : "Xếp hạng: chưa có hạng";
        }
      };
    runtime.$e.ladder.onPlace(b);
    setTimeout(() => runtime.$e.ladder.refresh(), 5e3);
    setInterval(() => runtime.$e.ladder.refresh(), 6e5);
  }
  runtime.nl = createQuestJournal({
    frame: runtime.$e.frame,
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    query: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        quiet: true,
      }),
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    travelTalk: runtime.Dc,
    findNpc: runtime.u0,
    guide: {
      part: (x) => Ly(x),
      gtask: (x) => Ny(x),
      run: (x, b) => runtime.Ma?.run(x, b),
    },
  });
  runtime.e3 = createQuestTracker({
    getState: () => runtime.currentState,
    query: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        quiet: true,
      }),
    text: readableText,
    escape: escapeUiHtml,
    openTaskPage: () => runtime.nl?.open(false),
    getGuide: () => runtime.Ma?.el,
  });
  runtime.m0 = createTesterTools({
    report: (x) =>
      (0, runtime.apiRequest)("/api/bug-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": runtime.csrfToken,
        },
        body: JSON.stringify(x),
      }),
    frame: runtime.$e.frame,
    send: (x, b) =>
      (0, runtime.sendCommand)(
        x === "gm" && runtime.currentState?.tester && !runtime.currentState?.gm
          ? "tester"
          : x,
        b,
      ),
    getState: () => runtime.currentState,
    escape: escapeUiHtml,
    readable: plainUiText,
    mapOptions: runtime.x3,
    api: (x, b, v) =>
      (0, runtime.apiRequest)(
        b,
        x === "GET"
          ? {}
          : {
              method: x,
              headers: {
                "Content-Type": "application/json",
                "X-JX2-CSRF": runtime.csrfToken,
              },
              body: JSON.stringify(v ?? {}),
            },
      ),
    toast: runtime.Jn,
    mapName: (x) => plainUiText(runtime.nr?.[x]?.name || ""),
    picker: runtime._y,
    refreshWardrobe: () => runtime.$e.collection.refresh(),
  });
  runtime.ca = createCharacterInventory({
    $: queryElement,
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    sendRaw: (x, b) =>
      (0, runtime.sendCommand)(x, b, void 0, {
        raw: true,
      }),
    getState: () => runtime.currentState,
    getStage: () => runtime.activeStage,
    readable: plainUiText,
    escape: escapeUiHtml,
    openPanel: runtime.el,
    toast: runtime.Jn,
    enhance: runtime.$e,
  });
  runtime.ir = createSocialPanels({
    send: (x, b) => (0, runtime.sendCommand)(x, b),
    getState: () => runtime.currentState,
    text: readableText,
    escape: escapeUiHtml,
    toast: runtime.Jn,
    chat: () => runtime.Xo,
    itemTip: (x, b, v) => runtime.ca?.itemTip(x, b, v),
    hideTip: (x) => runtime.ca?.hideTip(x),
    tradeWith: (x) => runtime.$e?.tradeStall?.apply(x),
    follow: runtime.K7,
    browseStall: (x) => runtime.$e?.tradeStall?.browse(x),
    openLadder: () => runtime.$e?.ladder.open(false),
  });
  c2();
  createAudioSettings({
    stage: runtime.activeStage,
    game: runtime.activeGame,
  });
  runtime.activeStage.onPick = (x, b) => {
    if (!(performance.now() < runtime.I7)) {
      (0, runtime.Qc)(x, {
        chase: b?.pointerType === "mouse" || (0, runtime.Ix)(),
      });
    }
  };
  runtime.activeStage.onGround = (x, b, v) => {
    if (
      v === void 0 &&
      !runtime.si.get("tapWalk") &&
      matchMedia("(pointer:coarse)").matches
    )
      return;
    let y = performance.now(),
      k =
        runtime.activeStage.swingLocked > y || runtime.activeStage.walkWaits(y);
    if (runtime.activeStage.gallopUntil > y) {
      runtime.Ye = null;
      (0, runtime.A0)();
      (0, runtime.sendCommand)(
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
    if (!(v && (k || runtime.activeStage.swingUntil > y))) {
      runtime.Ye = null;
      (0, runtime.A0)();
      if (!k) {
        runtime.activeStage.cutSwing();
        runtime.activeStage.predictMove(Math.floor(x), Math.floor(b));
      }
      (0, runtime.sendCommand)(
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
          runtime.activeStage.cancelPrediction();
        }
      });
    }
  };
  runtime.activeStage.enableMouseWalk();
  runtime.activeStage.orientFlyingEffects();
  runtime.activeStage.renderer.domElement.addEventListener(
    "pointerup",
    (x) => {
      if (x.button === 2) {
        runtime.Ur = runtime.activeStage.groundAt(x);
        runtime.Qr = x;
      }
    },
    true,
  );
  {
    let domElement = runtime.activeStage.renderer.domElement,
      b = null,
      v = false,
      y = () => {
        v = false;
        let k = b;
        if (!k || !runtime.currentState) return;
        let C = runtime.currentState.mouseSkills?.right,
          T = C && runtime.currentState.skills?.find((q) => q.id === C),
          $ = T?.valid || 0,
          M = runtime.activeStage.pick?.(k, false, 30) || null,
          E = $ & 48 && !M && runtime.activeStage.groundAt(k),
          S =
            !!E &&
            [...runtime.activeGame.npcs.values()].some(
              (q) =>
                (q.mon?.dead ? $ & 32 : q.player?.dead && $ & 16) &&
                q.map === runtime.currentState.player.map &&
                Math.hypot((q.fx ?? q.x) - E[0], (q.fy ?? q.y) - E[1]) <= 1.5,
            ),
          P = runtime.Ya
            ? fl(runtime.ir.interactCursor(runtime.Ya))
            : fl(
                qu({
                  npc: M,
                  drop: !!runtime.activeStage.pickDrop?.(k),
                  right: $,
                  body: S,
                  ctrl: k.ctrlKey,
                  selling: !!runtime.currentState.stall?.selling,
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
    let domElement = runtime.activeStage.renderer.domElement,
      b = domElement.parentElement || domElement,
      v = () => {
        runtime.Ya = "";
        document.body.style.removeProperty("cursor");
        domElement.style.removeProperty("--jxcur");
      };
    runtime.c3 = (k) => {
      runtime.Ya = k;
      let C = fl(runtime.ir.interactCursor(k));
      document.body.style.cursor = C;
      domElement.style.setProperty("--jxcur", C);
    };
    let y = (k) =>
      runtime.Ya && k.target === domElement && k.pointerType === "mouse";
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
        let C = runtime.Ya;
        v();
        let T = h(runtime.activeStage.pick(k, false, 44));
        if (T) {
          runtime.ir.interact(C, T);
        }
      },
      true,
    );
    b.addEventListener(
      "contextmenu",
      (k) => {
        if (runtime.Ya) {
          k.preventDefault();
          v();
        }
      },
      true,
    );
    addEventListener("keydown", (k) => {
      if (k.key === "Escape" && runtime.Ya) {
        v();
      }
    });
  }
  let p = /Mac|iPhone|iPad/.test(navigator.platform);
  runtime.activeStage.mouseBlocked = () =>
    !!runtime.currentState?.stall?.selling;
  let h = (x) => {
    if (x?.player) return x;
    let b =
      x &&
      Fr(x) &&
      (runtime.currentState?.players || []).find(
        (v) => -(1e6 + v.id) === x.idx,
      );
    return b
      ? {
          ...x,
          player: b,
        }
      : null;
  };
  runtime.activeStage.renderer.domElement.addEventListener(
    "pointerdown",
    (x) => {
      if (
        x.pointerType !== "mouse" ||
        (x.button !== 0 && x.button !== 2) ||
        !runtime.activeStage.player?.group ||
        !runtime.activeStage.pos ||
        runtime.currentState?.player?.dead
      )
        return;
      let b = resolveMouseAction(x, {
        mac: p,
      });
      if (
        runtime.activeStage.mouseBlocked() ||
        (b !== "Mouse_Action" && b !== "Mouse_Force1")
      )
        return;
      let v = runtime.activeStage.pick?.(x, true, 44),
        y = v ? [v.fx ?? v.x, v.fy ?? v.y] : runtime.activeStage.groundAt(x);
      if (y) {
        runtime.activeStage.face(
          runtime.activeStage.player.group,
          y[0] * MAP_CELL_SIZE - runtime.activeStage.pos.x,
          (y[1] * MAP_CELL_SIZE - runtime.activeStage.pos.y) / 2,
        );
      }
    },
    true,
  );
  {
    let domElement = runtime.activeStage.renderer.domElement,
      v = installSecondaryPointer({
        element: domElement,
        mac: p,
        fire: (y, k, C) => {
          let T = runtime.activeStage.groundAt(y);
          runtime.Ur = T;
          runtime.Qr = y;
          if (
            k === "Mouse_Force1" &&
            Number(runtime.currentState.mouseSkills?.right) === 120
          ) {
            let $ = runtime.activeStage.pick(y, false, 44);
            if (Dd(120, $)) {
              g($, k, y.shiftKey, C);
              return;
            }
          }
          g(
            runtime.activeStage.pick(y, true, 44) ||
              (T ? runtime.activeStage.monsterNear(T[0], T[1], 4) : null),
            k,
            y.shiftKey,
            C,
          );
        },
        release: () => {
          if (runtime.bi?.held) {
            runtime.bi = null;
          }
        },
        cancel: runtime.Gx,
      });
    runtime.activeStage.onRightClick = (y) => {
      if (!v.suppressesRelease()) {
        g(y);
      }
    };
  }
  if (!p) {
    let domElement = runtime.activeStage.renderer.domElement,
      b = null;
    domElement.addEventListener(
      "pointerdown",
      (v) => {
        b =
          v.pointerType === "mouse" &&
          resolveMouseAction(v) === "Mouse_Say" &&
          !runtime.activeStage.mouseBlocked()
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
        let k = h(runtime.activeStage.pick(v, false, 44))?.player;
        if (k) {
          if (k.stall && !runtime.currentState?.stall?.selling) {
            runtime.$e?.tradeStall?.browse(k.id);
          } else {
            runtime.Xo?.whisperTo(readableText(k.name));
          }
        }
      },
      true,
    );
  }
  function g(x, b = "Mouse_Force1", v = false, y = false) {
    if (runtime.activeStage.mouseBlocked() && b !== "Mouse_Menu") return;
    if (!x && runtime.Qr) {
      let M = runtime.activeStage.pick(runtime.Qr, false, 44);
      if (M?.player) {
        x = M;
      }
    }
    if (b === "Mouse_Emote_Menu") {
      runtime.Xo?.emoteMenu(
        runtime.Qr.clientX,
        runtime.Qr.clientY,
        h(x) ? readableText(h(x).player.name) : "",
      );
      return;
    }
    if (b === "Mouse_Menu") {
      let M = h(x);
      if (M) {
        runtime.activeStage.select(M.idx);
        (0, runtime.Uc)(M, runtime.Qr);
      }
      return;
    }
    if (b !== "Mouse_Force1") return;
    runtime.bi = null;
    let k = (M, E) => {
      let S = runtime.currentState.skills?.find((D) => D.id === M),
        P = runtime.activeGame.skillTable.get(M),
        q = canAttackTarget(E, S, P),
        N =
          !E &&
          y &&
          !v &&
          S?.attack !== false &&
          +P?.msl > 0 &&
          !["8", "20"].includes(String(P?.type)) &&
          runtime.Ur;
      if ((v || y) && (q || N)) {
        runtime.bi = {
          skill: M,
          target: q ? E.idx : 0,
          ...(N
            ? {
                point: [...N],
                map: runtime.currentState.player.map,
              }
            : {}),
          held: !v,
        };
        runtime.Yc = performance.now();
      }
    };
    if (
      isReflectedTargetSkill(runtime.currentState.mouseSkills?.right) &&
      runtime.Ur
    ) {
      runtime.er = 0;
      runtime.Ye = null;
      (0, runtime.castSkill)(
        runtime.currentState.mouseSkills.right,
        0,
        runtime.Ur,
      );
      k(runtime.currentState.mouseSkills.right, null);
      return;
    }
    if (x?.player && !(x.mon && !x.mon.dead)) {
      let M = runtime.currentState.mouseSkills?.right,
        E = M && runtime.currentState.skills?.find((S) => S.id === M);
      if (E) {
        if (x.player.dead && E.valid === 16) {
          (0, runtime.castSkill)(M, x.idx);
          return;
        }
        if (Dd(M, x) || (!x.player.dead && E.attack === false && E.valid & 4)) {
          runtime.activeStage.select(x.idx);
          (0, runtime.castSkill)(M, x.idx);
          k(M, x);
          return;
        }
      }
      runtime.activeStage.select(x.idx);
      if (!matchMedia("(pointer:fine)").matches) {
        (0, runtime.Uc)(x);
      }
      return;
    }
    let C = runtime.currentState.mouseSkills?.right;
    if (!C) {
      (0, runtime.Jn)("Chưa chọn chiêu chuột phải — gán trong bảng Võ công.");
      return;
    }
    let T = runtime.currentState.skills?.find((M) => M.id === C),
      $ = runtime.Ur;
    if (T?.attack === false && T.valid & 32 && !x?.mon?.dead && $) {
      let M = (S) => Math.hypot((S.fx ?? S.x) - $[0], (S.fy ?? S.y) - $[1]),
        E = [...runtime.activeGame.npcs.values()]
          .filter(
            (S) =>
              S.mon?.dead &&
              !S.player &&
              S.map === runtime.currentState.player.map &&
              M(S) <= 3,
          )
          .sort((S, P) => M(S) - M(P))[0];
      if (E) {
        x = E;
      }
    }
    if (x?.idx) {
      runtime.activeStage.select(x.idx);
    }
    (0, runtime.castSkill)(C, x?.idx || 0, x ? null : runtime.Ur);
    k(C, x);
  }
  runtime.activeStage.onPickDrop = (x) =>
    (0, runtime.sendCommand)("pickup", {
      item: x.id ?? x,
    });
  runtime.activeStage.onLeftAttack = (x) =>
    (0, runtime.S0)(x, {
      chase: (0, runtime.Ix)(),
    });
  runtime.activeGame.on("chat", (x) => {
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
  runtime.activeGame.on("pdie", (x) => {
    runtime.Ar?.cut();
    (0, runtime.Jr)(x);
  });
  runtime.activeGame.on("revive", runtime.Jr);
  runtime.activeGame.on("reviveOffer", (x) => {
    runtime.Vc = Date.now() + (+x.ms || 0);
    (0, runtime.Jr)();
    setTimeout(runtime.Jr, (+x.ms || 0) + 100);
  });
  runtime.activeGame.on("reviveCharm", (x) => {
    runtime.Xc = Date.now() + (+x.ms || 0);
    runtime.a3 = !!x.spent;
    (0, runtime.Jr)();
    setTimeout(runtime.Jr, (+x.ms || 0) + 100);
  });
  runtime.activeGame.on("learnSkill", () => (0, runtime.el)("skills"));
  runtime.activeGame.on("taskFace", (x) =>
    Z2(x, {
      send: runtime.sendCommand,
      text: readableText,
      escape: escapeUiHtml,
      getState: () => runtime.currentState,
      travelTalk: runtime.Dc,
      findNpc: runtime.u0,
      toast: runtime.Jn,
    }),
  );
  runtime.activeGame.on("equipShop", (x) => runtime.$e?.openEquipShop(x));
  runtime.activeGame.on("chat", (x) => {
    if (x.kind === "news") {
      runtime.Xo?.news(plainUiText(x.text), x.count || 1);
    }
  });
  {
    let x = createDiceWindow({
      send: runtime.sendCommand,
      escape: escapeUiHtml,
      text: plainUiText,
      icon: Ti,
      toast: runtime.Jn,
    });
    runtime.activeGame.on("dice", (b) => x.open(b));
    runtime.activeGame.on("diceEnd", (b) => x.close(b?.id));
  }
  runtime.activeGame.on("largeMsg", (x) => (0, runtime.z7)(x));
  for (let x of ["meridian", "pearl", "fair", "seal"])
    runtime.activeGame.on(x, (b) => runtime.$e?.page3[x].onEvent(b));
  runtime.activeGame.on("collection", () => runtime.$e?.collection.open());
  runtime.activeGame.on("say", (x) => runtime.activeStage?.say(x));
  runtime.activeGame.on("msl", (x) => runtime.activeStage?.onServerMissile(x));
  runtime.activeGame.on("teleBookMap", (x) =>
    runtime.Px?.open({
      book: true,
      recent: x.recent,
    }),
  );
  runtime.activeGame.on("openLadder", () => runtime.$e?.ladder.open());
  runtime.activeGame.on("noWindow", () =>
    (0, runtime.Jn)("Chức năng này chưa có trên bản web."),
  );
  runtime.activeGame.on("mounting", (x) => {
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
  runtime.activeGame.on("cast", (x) => {
    let b = x.channel > 0 ? x.channel : 0,
      v = runtime.Ar?.cast(x);
    if (b && !v) {
      runtime.Qx?.cast(
        plainUiText(runtime.activeGame.skillTable?.get(x.skill)?.name || ""),
        b,
      );
    }
    runtime.activeStage.noteMissile(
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
    let y = runtime.activeStage.missileRules?.get(x.skill);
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
      target = -++runtime.k7;
      runtime.activeStage.addPoint(
        target,
        x.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        (x.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2,
      );
      setTimeout(() => runtime.activeStage.removePoint(target), 2500);
    }
    if (y?.origin) {
      runtime.activeStage.castFx(
        x.skill,
        target,
        runtime.activeStage.castSerial,
      );
      return;
    }
    if (
      em(runtime.activeStage.skippedUnconfirmed, x.skill, performance.now())
    ) {
      runtime.activeStage.skippedUnconfirmed = null;
      return;
    }
    runtime.activeStage.castSpeedPct = x.speed ?? null;
    runtime.activeStage.castSp1 = x.sp1 || 0;
    runtime.activeStage.castBurstMs = x.burst || 0;
    (runtime.activeStage.castSpeeds ||= new Map()).set(+x.skill, {
      speed: x.speed ?? null,
      sp1: x.sp1 || 0,
      burst: x.burst || 0,
      cast: x.cast || 0,
    });
    let C = runtime.activeStage.confirmCast(x.skill);
    if (!C) {
      (0, runtime.r3)(
        runtime.currentState?.skills?.find((M) => M.id === x.skill),
        performance.now() - (0, runtime.H0)() / 2,
      );
    }
    if (C && !runtime.activeStage.castRetimed(C, x)) {
      runtime.activeStage.castFx(
        x.skill,
        target,
        runtime.activeStage.castSerial,
      );
    } else {
      runtime.activeStage
        .attackAnim(x.skill, 0, target, x.cast)
        .catch(() => {});
    }
    if (x.words?.length) {
      runtime.activeStage.showSkillWords(null, x);
    }
    runtime.activeStage.showSubSkillName({
      skill: x.chieu || x.skill,
    });
    let T =
        !x.target &&
        Number.isFinite(x.x) &&
        !runtime.activeStage.spawnsMissiles(x.skill) &&
        runtime.activeStage.fxOf(x.skill),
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
      for (let S of runtime.activeStage.missileTimes(x.skill))
        setTimeout(
          () => {
            for (let P of $)
              runtime.activeStage.playSfx(P, M, E, 40, {
                actor: true,
                cast: x.cast,
              });
          },
          (x.delay || 0) + S,
        );
    }
  });
  runtime.activeGame.on("gain", (x) => {
    if (runtime.activeStage && x?.exp > 0) {
      runtime.activeStage.blood.add("self", ga.EXP, x.exp);
    }
  });
  runtime.activeGame.on("pkKill", (x) => runtime.activeStage?.pkTally.kill(x));
  runtime.activeGame.on("dash", (x) => runtime.activeStage.playDash(x));
  runtime.activeGame.on("charge", (x) => {
    runtime.activeStage.startCharge(x);
    let b = performance.now() + Math.min(4e3, x.ms || 0),
      v = runtime.activeStage.skillClips(
        runtime.activeGame.combat.skillInfo(x.skill)?.s ||
          runtime.activeGame.skillTable.get(x.skill),
        "burst",
      )[0];
    if (v) {
      runtime.activeStage.chargeLoop = {
        file: v.file,
        horseFile: runtime.activeStage.index.horse?.anims?.[v.name],
        until: b,
        t0: performance.now(),
        ver: null,
      };
    }
  });
  runtime.activeGame.on("interrupt", (x) => {
    runtime.Ar?.cut();
    if (!(
      runtime.activeStage.castGuess &&
      performance.now() - runtime.activeStage.castGuess.at < 1e3
    )) {
      runtime.activeStage.cutShots();
      if ((!x?.fired && !x?.launched) || x?.song) {
        runtime.activeStage.castSerial =
          (runtime.activeStage.castSerial || 0) + 1;
        runtime.activeStage.seq = [];
      }
      runtime.activeStage.channelUntil = 0;
      if (!x?.skip) {
        runtime.activeStage.cutSwing(true);
      }
    }
  });
  runtime.activeGame.on("rinterrupt", (x) => {
    runtime.Ar?.remoteCut(x);
    runtime.activeStage.remoteInterrupt(x);
  });
  runtime.activeGame.on("npcAttack", (x) => {
    let b = runtime.activeStage.npcs.get(x.target);
    if (b?.ready) {
      runtime.activeStage.npcPlay(b, "attack", true);
    }
  });
  runtime.activeGame.on("ncast", (x) => runtime.activeStage.npcCast(x));
  runtime.activeGame.on("rcast", (x) => {
    runtime.Ar?.remoteCast(x);
    runtime.activeStage.remoteCast(x);
  });
  runtime.activeGame.on("trapEnd", (x) => runtime.activeStage.endTrapAt?.(x));
  runtime.activeGame.on("rmissile", (x) =>
    runtime.activeStage.remoteMissile?.(x),
  );
  (0, runtime.vo)(i.state);
  (0, runtime.applyServerState)({
    action: "list",
  });
  if (!runtime.ns) {
    loadingScreen.hide(400);
  }
  let u = false;
  document.addEventListener("visibilitychange", () => {
    runtime.ui.setHidden(document.hidden);
    if (document.hidden) {
      Ys.hidden();
    }
    if (document.hidden) {
      u = true;
      runtime.rr.stop();
      runtime.Lr?.stop();
    } else {
      if (runtime.activeStage && runtime.currentState && runtime.zx) {
        (0, runtime.Kx)();
      }
      clearTimeout(w.timer);
      w();
      (0, runtime.al)();
    }
  });
  let c = () => {
    if (runtime.or) {
      (0, runtime.b0)(false);
    }
  };
  queryElement("#net-lock-reload").onclick = () => (0, runtime.L0)();
  window.addEventListener(
    "keydown",
    (x) => {
      if (runtime.or) {
        x.stopImmediatePropagation();
      }
    },
    true,
  );
  runtime.ui = new GameTransport({
    onState: (x) => {
      Ys.state();
      c();
      let b = document.hidden || u;
      if (!document.hidden) {
        u = false;
      }
      (0, runtime.vo)(x, {
        quiet: b,
      });
    },
    onPing: (x) => {
      Ys.ping(x);
      (0, runtime.qx)(x, true);
    },
    onOpen: () => {
      clearTimeout(w.timer);
      w.timer = setTimeout(w, 250);
      c();
      (0, runtime.al)();
    },
    onClose: () => {
      clearTimeout(w.timer);
      runtime.g0 = false;
      w();
    },
  });
  runtime.ui.start(() => ({
    csrf: runtime.csrfToken,
    since: runtime.Qe.tag,
    wsOrigin: runtime.Ic,
  }));
  (async () => {
    try {
      let x = await loadSkillData(new Map(r.map((T) => [T.id, T])), runtime.Ta);
      runtime._x = x.logic;
      let b = N2(x),
        v = runtime.currentState?.skills;
      if (!runtime.currentState || !v) return;
      let y = new Map(
          b
            .list(
              JSON.parse(
                JSON.stringify(runtime.Qe.raw || runtime.currentState),
              ),
            )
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
      runtime.ol = b;
      runtime.ui.skillCalc = true;
      if (runtime.ui.ready) {
        runtime.ui.drop();
        runtime.ui.schedule();
      }
    } catch (error) {
      console.warn("skill calc unavailable:", error?.message || error);
    }
  })();
  runtime.activeStage.lagReport = Ys;
  setInterval(() => {
    if (document.hidden || !runtime.ui.ready) return;
    let x = Ys.take({
        delay: Math.round(runtime.activeStage.motion?.lag || 0),
        mobile: !!runtime.Lr,
        pr:
          Math.round(
            (runtime.activeStage.sceneRatio ||
              runtime.activeStage.renderer.getPixelRatio()) * 100,
          ) / 100,
        gfx: Wa(),
        raf: Math.round(runtime.activeStage.rafHzLast || 0),
        draw: Math.round((runtime.activeStage.drawLast || 0) * 10) / 10,
        ua:
          (navigator.userAgent.match(
            /(iPhone|iPad|Android [\d.]+|Windows NT [\d.]+|Mac OS X [\d_]+|CrOS)/,
          )?.[0] || "other") +
          " " +
          (navigator.userAgent.match(
            /(CriOS|FxiOS|EdgiOS|Edg|OPR|SamsungBrowser|Firefox|Chrome|Safari)\/[\d.]+/,
          )?.[0] || ""),
      }),
      mapView = runtime.activeStage.mapView,
      v = mapView?.sheetStats,
      y = 0;
    for (let k of mapView?.ground?.tiles?.values() || [])
      k.partial && !k.baked && y++;
    if (x && (v?.failed || v?.retried || y)) {
      x.worst =
        (x.worst ? x.worst + " | " : "") +
        `map ${runtime.activeStage.mapId} sheets failed ${v?.failed || 0} retried ${v?.retried || 0} holes ${y}`;
    }
    if (x) {
      runtime.ui.post({
        lag: x,
      });
    }
  }, 6e4);
  let m = null;
  function f() {
    return (m ||= (async () => {
      try {
        let x = await (0, runtime.apiRequest)("/api/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });
        runtime.csrfToken = x.csrf;
        runtime.Ic = x.wsOrigin || "";
        if (x.assetKey) {
          runtime.Ta = x.assetKey;
          setAssetKey(runtime.Ta);
        }
        if (x.wm) {
          globalThis.__JX2_WM = x.wm;
        }
        (0, runtime.startAssetHeartbeat)();
        runtime.Qe.tag = "";
        runtime.Qe.raw = null;
        runtime.activeGame.state = null;
        runtime.activeGame.lastEvent = 0;
        (0, runtime.vo)(x.state, {
          quiet: true,
        });
        runtime.ui.stop();
        runtime.ui.start(() => ({
          csrf: runtime.csrfToken,
          since: runtime.Qe.tag,
          wsOrigin: runtime.Ic,
        }));
        (0, runtime.b0)(false);
        (0, runtime.Jn)("Đã kết nối lại server.");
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
        if (runtime.Jc[error.message]) {
          try {
            sessionStorage.setItem("jx2_notice", runtime.Jc[error.message]);
          } catch {}
          location.reload();
          return false;
        }
        (0, runtime.L0)();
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
    if (runtime.ui.ready) {
      runtime.ui.check();
      w.timer = setTimeout(w, 250);
      return;
    }
    try {
      let v = await (0, runtime.apiRequest)(
        "/api/state?since=" + encodeURIComponent(runtime.Qe.tag),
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
        (0, runtime.qx)(performance.now() - b);
      }
      let y = hidden || u;
      if (!hidden) {
        u = false;
      }
      (0, runtime.vo)(v, {
        quiet: y,
        http: true,
      });
    } catch (error) {
      (0, runtime.qx)(null);
      if (error.message === "SESSION_REQUIRED" && (await f())) {
        w.timer = setTimeout(w, 50);
        return;
      }
      (0, runtime.b0)(true);
    }
    w.timer = setTimeout(
      w,
      runtime.or
        ? 1500
        : hidden
          ? 1e3
          : Math.max(0, 50 - (performance.now() - b)),
    );
  }
  w();
}
export { startWorld };
