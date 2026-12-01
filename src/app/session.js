import { runtime } from "/src/app/runtime-context.js";
import { u1 } from "/src/input/keymap.js";
import { of, ff, lf } from "/src/ui/control-settings.js";
import { MAP_CELL_SIZE, setAssetKey } from "/src/engine/assets-renderer.js";
import { ef } from "/src/input/touch-controls.js";
import {
  apiRequest as portalApiRequest,
  AuthPortal,
} from "/src/auth/portal.js";
import {
  plainUiText,
  escapeUiHtml,
  queryElement,
} from "/src/app/text-helpers.js";
import { createBattleScore } from "/src/ui/battle-score.js";
import { resolveCastAction, canAttackTarget } from "/src/input/combat-input.js";
import { ax } from "/src/quests/pack-reader.js";
import { Qp, He } from "/src/engine/combat-effects.js";
import { Id } from "/src/ui/skill-tooltips.js";
import { createWakeLock } from "/src/runtime/wake-lock.js";
import {
  createLoginMusic,
  installWorldEntryRecovery,
} from "/src/ui/login-extras.js";
import { GameState } from "/src/game/state.js";
import { CharacterHub } from "/src/ui/character-hub.js";
import {
  startAssetHeartbeat,
  $0,
  T7,
  C7,
  M7,
  b0,
  Ri,
  Jn,
  Iy,
  S7,
  Lx,
  A7,
} from "/src/app/session-lifecycle.js";
import { sendCommand, B7, q7, Kx, vo } from "/src/app/command-actions.js";
import {
  renderHud,
  el,
  tp,
  Jr,
  Vy,
  Ex,
  u0,
  Dc,
  Uc,
  Qc,
  Dx,
} from "/src/app/hud-render.js";
import {
  castSkill,
  Us,
  r3,
  Vx,
  P7,
  R7,
  l3,
  C0,
  F7,
  Oc,
  v0,
  S0,
  z7,
  Xy,
  A0,
  K7,
} from "/src/app/combat-actions.js";
import { handleGameAction } from "/src/app/world-actions.js";
import {
  V7,
  Ux,
  L0,
  applyServerState,
  N0,
  X7,
  U7,
  Q7,
  x3,
  Y7,
  al,
  J7,
  qx,
  u3,
  Z7,
} from "/src/app/session-transport.js";
import { installHudEvents } from "/src/app/hud-events.js";
import { Yy, n$, e$, g3 } from "/src/app/movement-controls.js";
import { startWorld } from "/src/app/world-entry.js";
Object.assign(runtime, {
  startAssetHeartbeat,
  $0,
  T7,
  C7,
  M7,
  b0,
  Ri,
  Jn,
  Iy,
  S7,
  Lx,
  A7,
  sendCommand,
  B7,
  q7,
  Kx,
  vo,
  renderHud,
  el,
  tp,
  Jr,
  Vy,
  Ex,
  u0,
  Dc,
  Uc,
  Qc,
  Dx,
  castSkill,
  Us,
  r3,
  Vx,
  P7,
  R7,
  l3,
  C0,
  F7,
  Oc,
  v0,
  S0,
  z7,
  Xy,
  A0,
  K7,
  handleGameAction,
  V7,
  Ux,
  L0,
  applyServerState,
  N0,
  X7,
  U7,
  Q7,
  x3,
  Y7,
  al,
  J7,
  qx,
  u3,
  Z7,
  installHudEvents,
  Yy,
  n$,
  e$,
  g3,
  startWorld,
});
async function bootSession() {
  runtime.Wc = null;
  runtime.Vo = null;
  runtime.Kc = null;
  runtime.Zy = null;
  runtime.csrfToken = void 0;
  runtime.Ic = "";
  runtime.Ta = "";
  runtime.Ax = null;
  runtime.activeGame = void 0;
  runtime.activeStage = void 0;
  runtime.currentState = void 0;
  runtime.Ey = Promise.resolve();
  runtime.Ye = null;
  runtime.oo = "";
  runtime.w0 = "";
  runtime.n3 = 32;
  runtime.w7 = runtime.n3 - 4;
  runtime.Hy = null;
  runtime.qy = null;
  runtime.Py = null;
  runtime.or = false;
  runtime.Ry = "";
  runtime.ts = "";
  runtime.Js = false;
  runtime.Za = void 0;
  runtime.Lr = void 0;
  runtime.nr = void 0;
  runtime.ca = void 0;
  runtime.$e = void 0;
  runtime.Sa = void 0;
  runtime.Px = void 0;
  runtime.fi = void 0;
  runtime.Gc = () => null;
  runtime._y = void 0;
  runtime.m0 = void 0;
  runtime.Dy = "";
  runtime.Ur = null;
  runtime.Qr = null;
  runtime.k7 = 0;
  runtime.Zs = u1({
    getName: () => runtime.currentState?.player?.name || "",
  });
  runtime.Bx = new Map();
  runtime.k0 = 0;
  runtime.authPortal = void 0;
  runtime.characterHub = void 0;
  runtime.Ma = null;
  runtime.nl = null;
  runtime.e3 = null;
  runtime.Sr = null;
  runtime.il = null;
  runtime.i3 = null;
  runtime.f0 = null;
  runtime.$7 = null;
  runtime.rr = of({
    getPlayer: () => runtime.currentState.player,
    canMove: runtime.$0,
    send: (i, n, t) => {
      if (!(
        i === "stop" && runtime.activeStage?.gallopUntil > performance.now()
      ))
        return (
          (0, runtime.A0)(),
          (0, runtime.sendCommand)(i, n, t, {
            quiet: true,
          })
        );
    },
    gate: runtime.T7,
    queues: runtime.C7,
    origin: () =>
      runtime.activeStage?.pos &&
      (runtime.activeStage.pos.x || runtime.activeStage.pos.y)
        ? {
            x: runtime.activeStage.pos.x / MAP_CELL_SIZE - 0.5,
            y: runtime.activeStage.pos.y / MAP_CELL_SIZE - 0.5,
          }
        : null,
    ahead: (i) =>
      runtime.activeStage?.gallopUntil > performance.now()
        ? 40
        : Math.min(
            14,
            Math.max(3, (i.speed || 0) * ((0, runtime.H0)() / 1e3 + 0.45)),
          ),
    ordered: () => !!runtime.ui?.ready,
    onWalk: (i, n, t) => {
      let e = performance.now();
      if (!(
        !runtime.activeStage ||
        runtime.activeStage.gallopUntil > e ||
        (t &&
          (runtime.activeStage.swingLocked > e ||
            runtime.activeStage.walkWaits?.(e) ||
            runtime.activeStage.actHolds?.(runtime.currentState?.player?.act)))
      )) {
        runtime.activeStage.cutSwing();
        runtime.activeStage.predictMove(i, n);
      }
    },
    aim: (i, n, t) =>
      !(runtime.activeStage?.gallopUntil > performance.now()) &&
      (0, runtime._7)("wall") &&
      runtime.activeStage?.grid &&
      runtime.activeStage.gridFor === runtime.currentState?.player?.map
        ? ef(runtime.activeStage.grid, i, n, t)
        : {
            x: n.x + i.x * t,
            y: n.y + i.y * t,
          },
    resendMs: 250,
  });
  runtime.ao = null;
  runtime.apiRequest = portalApiRequest;
  runtime.Qe = {
    tag: "",
    raw: null,
  };
  runtime.ol = null;
  runtime.Rx = "";
  runtime._x = null;
  runtime.Wy = new Map();
  runtime.Nx = new Set([
    "attack",
    "cast",
    "castAt",
    "stop",
    "pickup",
    "talk",
    "sit",
  ]);
  runtime.Fy = new Set(["cast", "castAt", "stop", "sit"]);
  runtime.jx = 0;
  runtime.Fc = {};
  runtime.L7 = new Set([
    "attack",
    "cast",
    "castAt",
    "dash",
    "pickup",
    "talk",
    "sit",
    "mount",
  ]);
  runtime.N7 = {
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
  runtime.j7 = (i) => runtime.N7[i] || i;
  runtime.ui = null;
  runtime.E7 = ff({
    readable: plainUiText,
    escape: escapeUiHtml,
  });
  runtime.T0 = null;
  runtime.H7 = createBattleScore({
    readable: plainUiText,
  });
  runtime.Oy = "";
  runtime.j0 = 0;
  runtime.zx = false;
  runtime.zy = null;
  runtime.Ky = 0;
  runtime.o3 = 0;
  runtime.y0 = null;
  runtime.Vc = 0;
  runtime.Xc = 0;
  runtime.a3 = false;
  runtime.bi = null;
  runtime.Yc = 0;
  runtime.E0 = false;
  addEventListener(
    "keydown",
    (i) => {
      if (i.key === "Shift") {
        runtime.E0 = true;
      }
    },
    true,
  );
  addEventListener(
    "keyup",
    (i) => {
      if (i.key === "Shift") {
        runtime.E0 = false;
      }
    },
    true,
  );
  runtime.Gx = () => {
    runtime.E0 = false;
    if (!runtime.bi?.addon) {
      runtime.bi = null;
    }
  };
  addEventListener("blur", runtime.Gx);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      (0, runtime.Gx)();
    }
  });
  setInterval(() => {
    if (!runtime.bi || !runtime.currentState?.player || !runtime.activeStage)
      return;
    let player = runtime.currentState.player,
      { skill } = runtime.bi,
      t = runtime.activeGame.npcs.get(runtime.bi.target),
      e = runtime.currentState.skills?.find((s) => s.id === skill),
      o = runtime.activeGame.skillTable.get(skill),
      a = runtime.currentState.time + (performance.now() - runtime.j0),
      r = t ? (0, runtime.M0)(t) > (0, runtime.tr)(skill) : false,
      l =
        e &&
        runtime.activeStage.castAcceptance?.(skill, void 0, {
          followSkip: e.followSkip,
        }),
      d = resolveCastAction({
        target: runtime.bi.point
          ? runtime.bi.map === player.map
          : t &&
            t.map === player.map &&
            (runtime.bi.addon
              ? t.mon && !t.mon.dead
              : canAttackTarget(t, e, o)),
        dead: player.dead,
        known: !!e,
        barred:
          runtime.activeStage.mouseBlocked?.() ||
          ax(runtime.currentState, skill, o),
        chasing: player.moving || !!runtime.activeStage.predict,
        shift: runtime.E0 || !!(runtime.bi.addon || runtime.bi.held),
        holds:
          Qp(player, o?.type, runtime.activeStage.serverNow?.()) ||
          runtime.activeStage.actHolds?.(player.act),
        ready:
          e &&
          (0, runtime.s3)(skill) &&
          (e.readyAt || 0) <= a + Math.max(30, (0, runtime.H0)() - 20) &&
          (0, runtime.Vx)(e, a),
        free: !l || l === He.RUN || l === He.NOW,
        far: r && ((0, runtime.C0)() || !t?.mon),
      });
    if (d === "stop") {
      runtime.bi = null;
      return;
    }
    if (!(d === "wait" || performance.now() - runtime.Yc < (r ? 400 : 120))) {
      runtime.Yc = performance.now();
      (0, runtime.castSkill)(
        skill,
        runtime.bi.target,
        runtime.bi.point || null,
        {
          keepSticky: true,
        },
      );
    }
  }, 50);
  runtime.Qs = null;
  runtime.Aa = {
    lock: 0,
    until: new Map(),
  };
  runtime.s3 = (i) =>
    performance.now() >=
    Math.max(runtime.Aa.lock, runtime.Aa.until.get(i) || 0);
  runtime.si = lf({
    getName: () => runtime.currentState?.player?.name || "",
  });
  runtime._7 = (i) => runtime.si.get(i);
  runtime.D7 = {
    auto: "Tự động",
    semi: "Bán tự động",
    manual: "Thủ công",
  };
  runtime.Br = () => runtime.si.get("mode");
  runtime.d3 = () => `Mục tiêu: ${runtime.D7[(0, runtime.Br)()] || ""}`;
  runtime.Xx = () => !!runtime.il?.active;
  runtime.W7 = () => {
    let i = runtime.il?.active && runtime.il.vector;
    return i ? Id(i.x, i.y) : null;
  };
  runtime.Wx = null;
  runtime.I7 = 0;
  runtime.Ya = "";
  runtime.c3 = () => {};
  runtime.So = 0;
  runtime.tr = (i) =>
    Math.max(
      1,
      (+(
        runtime.currentState?.skills?.find((n) => n.id === i)?.range ??
        runtime.activeGame.skillTable.get(i)?.range
      ) || 64) / 32,
    );
  runtime.M0 = (i) =>
    Math.hypot(
      (i.fx ?? i.x) -
        (runtime.currentState.player.fx ?? runtime.currentState.player.x),
      (i.fy ?? i.y) -
        (runtime.currentState.player.fy ?? runtime.currentState.player.y),
    );
  runtime.er = 0;
  runtime.Ix = () => matchMedia("(pointer:fine)").matches;
  runtime.Ja = null;
  runtime.O7 = 0;
  runtime.Fx = 0;
  runtime.zc = 0;
  runtime.B0 = null;
  runtime.p3 = (i) =>
    i ||
    ['#actions [data-action="pk"]', '#server-actions [data-command="pk"]']
      .map((n) => document.querySelector(n))
      .find((n) => n?.offsetParent);
  runtime.G7 = {
    cap: "Nón",
    cloth: "Áo",
    shoe: "Quần / giày",
  };
  runtime.characters = [];
  runtime.maxCharacters = 3;
  runtime.h3 = [];
  runtime.es = {
    accounts: false,
    username: null,
  };
  runtime.Jc = {
    ACCOUNT_ELSEWHERE:
      "Tài khoản vừa được đăng nhập ở nơi khác. Hãy đăng nhập lại.",
    LOGIN_REQUIRED: "Phiên chơi đã kết thúc. Hãy đăng nhập lại.",
    ACCOUNT_ONLINE:
      "Tài khoản đang trực tuyến ở nơi khác. Đăng nhập lại sẽ thoát phiên đó.",
  };
  runtime.Ox = {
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
  runtime.Uy = "";
  runtime.Qy = "";
  runtime.Zr = [];
  runtime.g0 = false;
  runtime.$a = null;
  runtime.H0 = () => {
    let i = [...runtime.Zr].sort((n, t) => n - t);
    return i.length ? i[i.length >> 1] : 0;
  };
  runtime.Hx = null;
  runtime.Zc = false;
  (0, runtime.al)();
  setInterval(() => (0, runtime.al)(true), 18e4);
  runtime.Xo = null;
  runtime.ir = null;
  runtime.Qx = null;
  runtime.Ar = null;
  runtime.rl = false;
  runtime.ns = null;
  runtime.Jy = "";
  runtime.i$ = createWakeLock();
  runtime.o$ = createLoginMusic({
    worldStarted: () => runtime.rl,
  });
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
        : (0, runtime.apiRequest)("/api/session")
      ).catch((l) => {
        i("connect", "fail", "Không kết nối được");
        throw l;
      }),
      (0, runtime.al)().then(() =>
        i("version", "done", runtime.Zc ? "Có bản mới" : "Là bản mới nhất"),
      ),
    ]);
    i("connect", "done", "Xong");
    i("portal", "active", "Đang mở");
    queryElement("#loader").hidden = true;
    runtime.h3 = n.looks || [];
    runtime.maxCharacters = n.maxChars || 3;
    let t = {
      request: runtime.apiRequest,
      onAuthenticated: () => r(),
      onGuestPlay: async () => {
        if (!e) {
          e = true;
          try {
            for (let l = 1; ; l++) {
              let d = "LãngTử_" + Math.floor(1e3 + Math.random() * 9e3);
              try {
                await (0, runtime.apiRequest)("/api/session", {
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
            runtime.authPortal.showAlert(error.message);
            return;
          }
          await r();
        }
      },
    };
    runtime.authPortal = globalThis.jx2Boot?.portal || new AuthPortal(t);
    Object.assign(runtime.authPortal, t);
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
      runtime.authPortal.show();
      if (o) {
        runtime.authPortal.showAlert(o);
      }
    }
    async function r({ first = false } = {}) {
      if (!first && runtime.characterHub) return (location.reload(), true);
      let d;
      try {
        d = await (0, runtime.apiRequest)("/api/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });
      } catch (error) {
        if (!first) return (location.reload(), true);
        if (!runtime.Jc[error.message]) throw error;
        o = runtime.Jc[error.message];
        return false;
      }
      runtime.authPortal.hide();
      runtime.es = {
        accounts: !!n.accounts,
        username: d.username ?? null,
      };
      runtime.csrfToken = d.csrf;
      runtime.Ic = d.wsOrigin || "";
      runtime.Ta = d.assetKey || "";
      setAssetKey(runtime.Ta);
      if (d.wm) {
        globalThis.__JX2_WM = d.wm;
      }
      (0, runtime.startAssetHeartbeat)();
      runtime.activeGame = new GameState(d.state);
      window.game = runtime.activeGame;
      try {
        runtime.characters =
          (
            await (0, runtime.apiRequest)("/api/characters", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-JX2-CSRF": runtime.csrfToken,
              },
              body: JSON.stringify({
                action: "list",
              }),
            })
          ).characters || [];
      } catch {
        runtime.characters = [
          {
            index: 0,
            active: true,
            level: d.state?.player?.level || 1,
            name: d.state?.player?.name || "Hiệp Khách",
            look: "Nam tiêu chuẩn",
          },
        ];
      }
      runtime.characterHub = new CharacterHub({
        request: runtime.apiRequest,
        onEnterWorld: async (s, p) => {
          if (runtime.rl && p) {
            (0, runtime.Ux)();
            return;
          }
          runtime.characterHub.hide();
          if (p) {
            d.state = p;
            runtime.activeGame = new GameState(p);
            window.game = runtime.activeGame;
          }
          await (0, runtime.startWorld)(d);
        },
        onLogout: () => {
          runtime.characterHub.hide();
          runtime.authPortal.show();
        },
      });
      window.charHub = runtime.characterHub;
      installWorldEntryRecovery({
        hub: runtime.characterHub,
        worldStarted: () => runtime.rl,
        getStage: () => runtime.activeStage,
        getState: () => runtime.currentState,
      });
      runtime.characterHub.show({
        characters: runtime.characters,
        maxChars: runtime.maxCharacters,
        username: d.username,
        csrf: runtime.csrfToken,
      });
      if (a) {
        runtime.characterHub.enterGame(
          runtime.characters.find((s) => s.active)?.index,
        );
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
}
await bootSession();
