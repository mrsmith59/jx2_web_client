import { runtime } from "/src/app/runtime-context.js";
import { queryElement, plainUiText } from "/src/app/text-helpers.js";
import { Ll, Fn, ni, He, _p } from "/src/engine/combat-effects.js";
import { Ys } from "/src/automation/newbie-guide.js";
import {
  mergeTupleDelta,
  mergeEntityDelta,
  DELTA_KEYS,
} from "/src/network/state-delta.js";
function startAssetHeartbeat() {
  if (runtime.Ax) {
    clearInterval(runtime.Ax);
  }
  runtime.Ax = setInterval(() => {
    if (!(!runtime.csrfToken || runtime.or || document.hidden)) {
      fetch("/api/asset-token", {
        method: "POST",
        headers: {
          "X-JX2-CSRF": runtime.csrfToken,
        },
      }).catch(() => {});
    }
  }, 25e3);
}
function $0() {
  return !!(
    runtime.activeStage &&
    runtime.currentState &&
    !runtime.currentState.player.dead &&
    !runtime.or &&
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
  if (!runtime.activeStage || !runtime.currentState) return 0;
  let i = performance.now(),
    player = runtime.currentState.player;
  if (runtime.activeStage.gallopUntil > i) return player.blocked ? 100 : 0;
  let t = Math.max(
    runtime.activeStage.swingUntil || 0,
    runtime.activeStage.swingLocked || 0,
  );
  if (runtime.activeStage.walkWaits?.(i)) {
    t = Math.max(t, runtime.activeStage.ownAction?.end || i + 100);
  }
  if (runtime.activeStage.actHolds?.(player.act) || player.blocked) {
    t = Math.max(t, i + 100);
  }
  return Math.max(0, Math.ceil(t - i));
}
function C7() {
  if (!runtime.activeStage || !runtime.currentState) return false;
  let i = performance.now(),
    player = runtime.currentState.player;
  if (player.blocked || runtime.activeStage.gallopUntil > i) return false;
  if (runtime.activeStage.actHolds?.(player.act)) return true;
  let ownAction = runtime.activeStage.ownAction;
  if (
    !ownAction ||
    i >= ownAction.end ||
    runtime.activeStage.curAnim !== "attack"
  )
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
function M7() {
  if (!runtime.ao || !runtime.currentState) return;
  let player = runtime.currentState.player,
    n = player.fx ?? player.x,
    t = player.fy ?? player.y,
    e = (l, d) => Math.hypot(l - n, d - t),
    o = (runtime.currentState.ground || []).some((l) => e(l.x, l.y) <= 4),
    a =
      !o &&
      runtime.currentState.npcs
        .filter((l) => !l.mon && l.talkable && e(l.x, l.y) <= 6)
        .sort((l, d) => e(l.x, l.y) - e(d.x, d.y))[0],
    r = o ? "pickup" : a ? "talk" : "";
  runtime.ao.hidden = !r || player.dead || !(0, runtime.$0)();
  if (runtime.ao.dataset.what !== r) {
    runtime.ao.dataset.what = r;
    runtime.ao.textContent = o ? "Nhặt" : a ? "Nói" : "";
    runtime.ao.setAttribute(
      "aria-label",
      o ? "Nhặt vật phẩm gần nhất" : "Nói chuyện với NPC gần nhất",
    );
  }
  runtime.ao.dataset.id = a ? String(a.idx) : "";
}
function b0(i) {
  let n = runtime.or;
  runtime.or = i;
  (0, runtime.Ri)();
  let t = queryElement("#net-lock");
  if (!(!t || n === i)) {
    t.hidden = !i;
    clearTimeout(runtime.b0.timer);
    if (i) {
      document.activeElement?.blur?.();
      queryElement("#net-lock-more").hidden = true;
      runtime.b0.timer = setTimeout(() => {
        queryElement("#net-lock-more").hidden = false;
      }, 2e4);
    }
  }
}
function Ri() {
  (0, runtime.M7)();
  if (!(!runtime.Lr || !runtime.currentState)) {
    runtime.Lr.setEnabled((0, runtime.$0)());
    runtime.il?.setEnabled((0, runtime.$0)());
    runtime.Sr?.update(runtime.currentState);
    runtime.i3?.update(runtime.currentState);
    if (runtime.currentState.canLevelUp && !runtime.Ri.levelReady) {
      (0, runtime.Jn)(
        `Đã đủ kinh nghiệm: bấm Lên cấp để lên cấp ${runtime.currentState.player.level + 1}`,
      );
    }
    runtime.Ri.levelReady = !!runtime.currentState.canLevelUp;
    runtime.Lr.update({
      ...runtime.currentState,
      player: {
        ...runtime.currentState.player,
        name: plainUiText(runtime.currentState.player.name),
      },
      mapName: plainUiText(runtime.currentState.mapName),
      mapMini: runtime.nr?.[runtime.currentState.player.map]?.mini,
      mapMm: runtime.nr?.[runtime.currentState.player.map]?.mm,
      mapHd: runtime.nr?.[runtime.currentState.player.map]?.hd,
      skills: runtime.currentState.skills.map((i) => ({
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
  clearTimeout(runtime.Jn.timer);
  runtime.Jn.timer = setTimeout(
    () => queryElement("#toast").classList.remove("on"),
    3500,
  );
}
function Iy(i) {
  if (!runtime.ol || !i?.player || !i.stats) return i;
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
  if (o !== runtime.Rx || !i.skills)
    try {
      i.skills = runtime.ol.list(i);
      runtime.Rx = o;
    } catch (error) {
      console.warn("skill calc failed, back to the server list", error);
      (0, runtime.S7)();
    }
  return i;
}
function S7() {
  runtime.ol = null;
  runtime.Rx = "";
  if (runtime.ui) {
    runtime.ui.skillCalc = false;
    if (runtime.ui.ready) {
      runtime.ui.drop();
      runtime.ui.schedule();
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
  if (!i || i._s === void 0)
    return (i && (runtime.Qe.raw = (0, runtime.Lx)((0, runtime.Iy)(i))), i);
  if (n && (runtime.ui?.ready || runtime.ui?.ws)) return null;
  let [t, e] = runtime.Qe.tag.split(".");
  if (i._e === t && i._v <= Number(e)) return null;
  if (!i._full && (i._e !== t || !runtime.Qe.raw))
    return (
      (runtime.Qe.tag = ""),
      (runtime.Qe.raw = null),
      Ys.resync(),
      runtime.ui?.ready && (runtime.ui.drop(), runtime.ui.schedule()),
      null
    );
  if (i._s.events) {
    i._s.events = _p(i._s.events, runtime.Wy);
  }
  if (i._s["events+"]) {
    i._s["events+"] = _p(i._s["events+"], runtime.Wy);
  }
  runtime.Qe.raw = i._full
    ? i._s
    : {
        ...runtime.Qe.raw,
        ...i._s,
      };
  for (let o of Object.keys(i._s))
    if (o.endsWith("~")) {
      let a = o.slice(0, -1),
        r = (runtime.Qe.raw[a] = {
          ...runtime.Qe.raw[a],
          ...i._s[o],
        });
      delete runtime.Qe.raw[o];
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
      runtime.Qe.raw[a] = mergeEntityDelta(
        runtime.Qe.raw[a],
        i._s[o],
        DELTA_KEYS[a],
      );
      delete runtime.Qe.raw[o];
    } else if (o.endsWith("+")) {
      let a = o.slice(0, -1);
      runtime.Qe.raw[a] = [...(runtime.Qe.raw[a] || []), ...i._s[o]].slice(-80);
      delete runtime.Qe.raw[o];
    }
  if (runtime.ol) {
    let skills = runtime.Qe.raw.skills;
    (0, runtime.Iy)(runtime.Qe.raw);
    if (runtime.Qe.raw.skills !== skills) {
      (0, runtime.Lx)(runtime.Qe.raw);
    }
  }
  if ("skills" in i._s || "cooldown" in i._s) {
    (0, runtime.Lx)(runtime.Qe.raw);
  }
  runtime.Qe.tag = `${i._e}.${i._v}`;
  return runtime.Qe.raw;
}
export { startAssetHeartbeat, $0, T7, C7, M7, b0, Ri, Jn, Iy, S7, Lx, A7 };
