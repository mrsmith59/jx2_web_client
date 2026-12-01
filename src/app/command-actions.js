import { runtime } from "/src/app/runtime-context.js";
import { Jm } from "/src/engine/bow-animation.js";
import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { readableText } from "/src/app/text-helpers.js";
import { loadingScreen } from "/src/ui/desktop-layout.js";
function sendCommand(
  i,
  n = {},
  t = () => true,
  { quiet = false, raw = false, onRefusal } = {},
) {
  let r =
    n?.addonAuto || runtime.Ma?.autoScope?.() || runtime.fi?.autoScope?.();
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
    let h = runtime.activeStage?.npcs.get(n.target);
    if (h) {
      h.talkAt = performance.now();
    }
  }
  if (
    runtime.Fy.has(i) &&
    runtime.activeStage?.pos &&
    (runtime.currentState?.player?.moving || runtime.activeStage.predict)
  ) {
    l.stopX = runtime.activeStage.pos.x / MAP_CELL_SIZE - 0.5;
    l.stopY = runtime.activeStage.pos.y / MAP_CELL_SIZE - 0.5;
  }
  if (
    i === "move" &&
    runtime.activeStage?.predict &&
    !runtime.activeStage.predict.cmd
  ) {
    runtime.activeStage.predict.cmd = l.id;
  }
  if (i !== "attack" && (i === "move" || runtime.Nx.has(i))) {
    runtime.er = 0;
  }
  if (
    i !== "cast" &&
    i !== "castAt" &&
    (i === "move" || i === "dash" || runtime.Nx.has(i))
  ) {
    runtime.bi = null;
  }
  if (i === "move" || i === "dash") {
    runtime.fi?.interruptRetreat();
    runtime.Ma?.interrupt();
  }
  if (i === "move" || i === "dash") {
    runtime.Vo?.cancel("Đã dừng tìm đường");
  }
  if (runtime.L7.has(i)) {
    runtime.rr.supersede();
    runtime.rr.hold(Math.min(500, (0, runtime.H0)() + 150));
  }
  if (runtime.Nx.has(i)) {
    (runtime.Fy.has(i)
      ? runtime.activeStage?.stopPrediction
      : runtime.activeStage?.cancelPrediction
    )?.call(runtime.activeStage);
    runtime.jx++;
  }
  if (i === "move") {
    let h = runtime.jx,
      g = t;
    t = () => h === runtime.jx && g();
  }
  let d = i === "mouseSkill" && (0, runtime.B7)(l),
    s = runtime.Ey.then(() =>
      t()
        ? runtime.ui?.open
          ? {
              reply: runtime.ui.command(l),
            }
          : {
              reply: (0, runtime.apiRequest)("/api/commands", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "X-JX2-CSRF": runtime.csrfToken,
                  "X-JX2-Since": runtime.Qe.tag,
                },
                body: JSON.stringify(l),
              }),
              http: true,
            }
        : {
            reply: void 0,
          },
    );
  runtime.Ey = s.then(
    (h) => (h.http ? h.reply.catch(() => {}) : void 0),
    () => {},
  );
  let p = s.then((h) =>
    Promise.resolve(h.reply).then((g) => {
      if (d) {
        d(true);
      }
      if (g) {
        (0, runtime.vo)(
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
      if (runtime.bi && (i === "cast" || i === "castAt")) {
        if (/^(COOLDOWN|Đang hồi chiêu)$/.test(h.message)) return;
        if (!/^NO_MANA$|nội lực|tụ khí/.test(h.message)) {
          runtime.bi = null;
        }
      }
      if (!quiet) {
        (0, runtime.Jn)((0, runtime.j7)(h.message));
      }
    }
  });
}
function B7(i) {
  let { button, skill } = i;
  if (!runtime.currentState || !["left", "right"].includes(button)) return null;
  let e =
      !skill || (button === "left" && skill === runtime.currentState.basicSkill)
        ? null
        : skill,
    o = runtime.currentState.mouseSkills?.[button] ?? null,
    a = (runtime.Fc[button] = {
      id: e,
    });
  runtime.currentState.mouseSkills = {
    ...runtime.currentState.mouseSkills,
    [button]: e,
  };
  (0, runtime.vo)(runtime.currentState);
  return (r) => {
    if (runtime.Fc[button] === a) {
      delete runtime.Fc[button];
      if (!r && runtime.currentState) {
        runtime.currentState.mouseSkills = {
          ...runtime.currentState.mouseSkills,
          [button]: o,
        };
        (0, runtime.vo)(runtime.currentState);
      }
    }
  };
}
function q7() {
  if (!runtime.activeStage || !runtime.currentState || runtime.or) return;
  let i = Math.min(
    70,
    Math.max(
      32,
      Math.ceil(runtime.activeStage.viewCells()) + 5,
      runtime.fi?.hunting() || runtime.Ma?.isRunning() ? 45 : 0,
    ),
  );
  if (!(
    Math.abs(i - (runtime.currentState.viewIn ?? 0)) < 2 ||
    performance.now() - runtime.Ky < 2e3
  )) {
    runtime.Ky = performance.now();
    (0, runtime.sendCommand)(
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
  runtime.zx = false;
  if (
    runtime.currentState.mapModels &&
    runtime.currentState.mapModels !== runtime.zy
  ) {
    runtime.zy = runtime.currentState.mapModels;
    runtime.activeStage.preloadModels?.(
      runtime.currentState.mapModels,
      runtime.currentState.player.map,
    );
  }
  let player = runtime.currentState.player,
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
  if (e !== runtime.Dy) {
    runtime.Dy = e;
    runtime.activeStage.refreshLook?.();
  }
  let o = (runtime.currentState.skills || []).map((a) => a.id).join(",");
  if (o !== runtime.Oy) {
    runtime.Oy = o;
    runtime.activeStage.preloadSkills?.(
      (runtime.currentState.skills || []).map((a) => a.id),
    );
  }
  if (i || runtime.activeStage.mapId !== runtime.currentState.player.map) {
    let a = runtime.currentState.player.map,
      r = readableText(runtime.currentState.mapName) || "",
      l = loadingScreen.show({
        mapId: a,
        mapName: r,
        fromName: runtime.Jy,
        subtitle: "Đang dịch chuyển qua bản đồ mới...",
      });
    runtime.Jy = r;
    (0, runtime.al)();
    let d = (runtime.ns = runtime.activeStage
      .setMap(a)
      .then(() => loadingScreen.hide(350, l))
      .catch((s) => {
        if (!(runtime.ns !== d || runtime.currentState.player.map !== a)) {
          loadingScreen.fail(s.message || "Chưa tải được bản đồ mới.", [
            {
              label: "Thử lại",
              run: () => (0, runtime.Kx)(true),
            },
            {
              label: "Tải lại trang",
              run: () => location.reload(),
            },
          ]);
        }
      })
      .finally(() => {
        if (runtime.ns === d) {
          runtime.ns = null;
        }
      }));
  } else (runtime.activeStage.syncNpcs(), runtime.activeStage.syncBuilds());
}
function vo(i, n) {
  i = (0, runtime.A7)(i, n?.http);
  if (i) {
    runtime.j0 = performance.now();
  }
  if (!(!i || !runtime.activeGame.apply(i, n))) {
    if (
      runtime.currentState &&
      (runtime.currentState.player.map !== i.player.map ||
        runtime.currentState.motionEpoch !== i.motionEpoch)
    ) {
      runtime.Lr?.stop();
      runtime.il?.stop();
      runtime.rr.stop();
    }
    runtime.currentState = runtime.activeGame.state;
    for (let [t, e] of Object.entries(runtime.Fc))
      (runtime.currentState.mouseSkills?.[t] ?? null) !== e.id &&
        (runtime.currentState.mouseSkills = {
          ...runtime.currentState.mouseSkills,
          [t]: e.id,
        });
    runtime.Xo?.sync();
    if (runtime.activeStage) {
      runtime.activeStage.receiveMotion(runtime.currentState);
      if (document.hidden) {
        runtime.zx = true;
      } else {
        (0, runtime.Kx)();
      }
    }
    if (runtime.activeStage?.crowd) {
      let t = runtime.o3 + 120 - performance.now();
      if (t > 0) {
        runtime.y0 ??= setTimeout(() => {
          runtime.y0 = null;
          (0, runtime.renderHud)();
        }, t);
        return;
      }
    }
    (0, runtime.renderHud)();
  }
}
export { sendCommand, B7, q7, Kx, vo };
