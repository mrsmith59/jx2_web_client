import { runtime } from "/src/app/runtime-context.js";
import { W0 } from "/src/input/combat-input.js";
import { x1 } from "/src/input/keymap.js";
import { queryElement } from "/src/app/text-helpers.js";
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
    let t = runtime.activeStage?.player?.group;
    if (!t || runtime.currentState?.player?.dead) return;
    let e = W0(t.rotation.y),
      a =
        (Math.round((Math.atan2(e.y, e.x) * 32) / Math.PI / 8) * 8 +
          (i === "turnLeft" ? -8 : 8) +
          64) %
        64,
      r = (a * Math.PI) / 32;
    (0, runtime.sendCommand)(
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
        runtime.activeStage.face(t, Math.cos(r), Math.sin(r) / 2);
      }
    });
    return;
  }
  if (i === "holdCursor") {
    let t = runtime.activeStage?.toggleHoldCursor?.();
    (0, runtime.Jn)(
      t
        ? "Đi theo con trỏ: bật (bấm chuột hoặc L để tắt)"
        : "Đi theo con trỏ: tắt",
    );
    return;
  }
  if (i === "boxlock") {
    runtime.$e?.boxLock(n);
    return;
  }
  if (i === "buff") {
    (0, runtime.sendCommand)("buffGift");
    (0, runtime.Jn)(
      "Nhận buff Nga My: Lưu Thủy, Bất Diệt, Liên Hoa, Phật Quang, Phật Âm",
    );
    return;
  }
  if (i === "target" || i === "controls") {
    runtime.Wx?.open();
    return;
  }
  if (i === "levelUp") {
    (0, runtime.sendCommand)("levelUp");
    return;
  }
  if (i === "pk") {
    runtime.B0?.toggle((0, runtime.p3)(n));
    return;
  }
  if (i === "pkToggle") {
    runtime.B0?.quickToggle();
    return;
  }
  if (i === "fast") {
    (0, runtime.sendCommand)("run", {
      enabled: !runtime.currentState.player.run,
    });
    return;
  }
  if (i === "uudai") {
    runtime.$e?.openUuDai();
    return;
  }
  if (i === "shop" || i === "mobile-shop") {
    runtime.$e?.openNguCac();
    return;
  }
  if (i === "cycleTarget") {
    (0, runtime.n$)();
    return;
  }
  if (i === "tradeSwitch") {
    runtime.T0?.tradeSwitch();
    return;
  }
  if (i === "whisperMode") {
    runtime.T0?.whisperMode();
    return;
  }
  if (i === "names" || i === "lifebars") {
    let t = runtime.activeStage.toggleOthers(i);
    (0, runtime.Jn)(
      `${i === "names" ? "Tên" : "Thanh máu"} người chơi khác: ${t ? "hiện" : "ẩn"}`,
    );
    return;
  }
  if (i === "zoomIn" || i === "zoomOut") {
    runtime.activeStage.zoomStep(i === "zoomIn" ? 1 : -1);
    return;
  }
  if (i === "clearChat") {
    runtime.Xo?.clear();
    return;
  }
  if (i === "chatTabNext" || i === "chatTabPrev") {
    runtime.Xo?.tabStep(i === "chatTabNext" ? 1 : -1);
    return;
  }
  if (i === "chanNext" || i === "chanPrev") {
    runtime.Xo?.channelStep(i === "chanNext" ? 1 : -1);
    return;
  }
  if (/^phrase\d$/.test(i)) {
    runtime.Xo?.say(x1[+i.slice(6)]);
    return;
  }
  if (i === "dashLoot") {
    (0, runtime.e$)();
    return;
  }
  if (i === "auto") {
    runtime.fi?.openAuto();
    return;
  }
  if (["autoBuff", "autoCombat", "autoDungeon", "autoSumon"].includes(i)) {
    runtime.fi?.toggleShortcut(i);
    return;
  }
  if (/^gear\d+$/.test(i)) {
    runtime.fi?.runSet(+i.slice(4));
    return;
  }
  if (i === "pickup") {
    let t = runtime.currentState.player.fx ?? runtime.currentState.player.x,
      e = runtime.currentState.player.fy ?? runtime.currentState.player.y,
      o = (runtime.currentState.ground || [])
        .filter((a) => Math.hypot(a.x - t, a.y - e) <= 4)
        .sort(
          (a, r) => Math.hypot(a.x - t, a.y - e) - Math.hypot(r.x - t, r.y - e),
        )[0];
    if (o) {
      (0, runtime.sendCommand)("pickup", {
        item: o.id,
      });
    }
    return;
  }
  runtime.rr.stop();
  if (i === "talk") {
    (0, runtime.l3)();
    return;
  }
  if (i === "lifeskill") {
    runtime.$e?.openLifeSkills();
    return;
  }
  if (i === "pet") {
    runtime.$e?.openPets();
    return;
  }
  if (i === "daily") {
    runtime.Wc?.open();
    return;
  }
  if (i === "battle") {
    runtime.$e?.battleInfo.open();
    return;
  }
  if (i === "tyvo") {
    runtime.Kc?.open();
    return;
  }
  if (["meridian", "pearl", "fair", "seal"].includes(i)) {
    let t = runtime.$e?.page3[i];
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
    runtime.Zy?.open();
    return;
  }
  if (i === "rank") {
    runtime.$e?.ladder.open();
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
    (0, runtime.el)(i);
  else if (i === "bigmap" && runtime.Sa?.isOpen()) runtime.Sa.close();
  else if (i === "bigmap" || (i === "npc" && runtime.Sa)) runtime.Sa?.open();
  else if (i === "worldmap") {
    let t = queryElement("#worldmap");
    if (t && !t.hidden) {
      t.hidden = true;
    } else {
      runtime.Px?.open();
    }
  } else if (i === "mapCycle") {
    let t = [queryElement("#worldmap"), queryElement("#bigmap")].filter(
      (e) => e && !e.hidden,
    );
    for (let e of t) e.hidden = true;
    if (!runtime.Lr?.minimapCycle?.(t.length > 0) && !t.length) {
      runtime.Sa?.open();
    }
  } else if (i === "addon") runtime.fi?.openAuto();
  else if (i === "npc")
    (document.body.classList.add("dock-open"),
      queryElement("#npc-list").parentElement.classList.add("open"),
      queryElement("#npc-filter").focus());
  else if (i === "settings")
    ((0, runtime.N0)(), document.body.classList.add("nav-open"));
  else if (i === "share") (0, runtime.u3)(location.origin + "/");
  else if (i === "save")
    (0, runtime.sendCommand)("save").then((t) => {
      if (t) {
        (0, runtime.Jn)("Đã lưu nhân vật trên server.");
      }
    });
  else if (i === "friends") runtime.ir?.openFriends();
  else if (i === "guild") runtime.ir?.openTong();
  else if (i === "interact") runtime.ir?.interactMenu(runtime.c3);
  else if (i === "trade") {
    let t = runtime.activeGame.npcs.get(runtime.activeStage.selected)?.player;
    if (t) {
      runtime.$e?.tradeStall?.apply(t.id);
    } else {
      (0, runtime.Jn)("Chọn một người chơi rồi bấm Giao dịch");
    }
  } else
    (0, runtime.sendCommand)(i, {
      enabled: !runtime.currentState.player[i === "mount" ? "mounted" : i],
    });
  (0, runtime.Ri)();
}
export { handleGameAction };
