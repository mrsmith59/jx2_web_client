import { runtime } from "/src/app/runtime-context.js";
import { renderNpcDialog, Qu, Yu } from "/src/ui/npc-dialog.js";
import {
  queryElement,
  readableText,
  plainUiText,
} from "/src/app/text-helpers.js";
import { Ad, Md, _l, Wa } from "/src/engine/combat-effects.js";
import {
  A1,
  describeSkill,
  installSkillTooltips,
  $h,
  Fa,
} from "/src/ui/skill-tooltips.js";
import {
  findAvailableSkill,
  activateHotbarSlot,
  resolveHotbarSlot,
} from "/src/game/hotbar.js";
import { yh, createHud } from "/src/ui/hud.js";
import { createSkillAim } from "/src/ui/skill-aim.js";
import { pf, createControlSettings } from "/src/ui/control-settings.js";
import { to } from "/src/ui/minimap.js";
import { createActionMenu } from "/src/ui/action-menu.js";
import { createSystemSettings } from "/src/ui/system-settings.js";
import { createChat } from "/src/ui/chat.js";
import { createKeymap } from "/src/input/keymap.js";
import { createHudShell } from "/src/ui/hud-shell.js";
import {
  Q1,
  Mh,
  createPhoneCombatControls,
  createMobileTargetLock,
  Z1,
  J1,
  createTouchMovement,
} from "/src/input/touch-controls.js";
import { createTargetFrame } from "/src/ui/target-frame.js";
import { createSkillProgress } from "/src/ui/skill-progress.js";
import { installGameCursors, Ru } from "/src/input/combat-input.js";
function installHudEvents() {
  renderNpcDialog(queryElement("#dialog"), runtime.R7, document, {
    through: '#ibdock .ib-buff, #mdock [data-action="buff"]',
  });
  let i = (c) => {
    if (runtime.currentState?.dialog) {
      (0, runtime.sendCommand)("choose", {
        dialog: runtime.currentState.dialog.id,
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
    if (
      runtime.currentState?.dialog?.kind === "talk" &&
      !c.target.closest("button")
    ) {
      i(0);
    }
  });
  queryElement("#user-select").onchange = () => {
    let c = queryElement("#user-select").value;
    if (c === "manage") {
      runtime.characterHub?.show({
        characters: runtime.characters,
        maxChars: runtime.maxCharacters,
        username: runtime.es.username,
        csrf: runtime.csrfToken,
      });
      (0, runtime.N0)();
    } else {
      (0, runtime.applyServerState)({
        action: "select",
        index: Number(c),
      });
    }
  };
  queryElement("#btn-switch-char")?.addEventListener("click", () => {
    runtime.characterHub?.show({
      characters: runtime.characters,
      maxChars: runtime.maxCharacters,
      username: runtime.es.username,
      csrf: runtime.csrfToken,
    });
  });
  queryElement("#btn-logout")?.addEventListener("click", async () => {
    if (confirm("Đại hiệp có muốn rời khỏi giang hồ và đăng xuất tài khoản?")) {
      try {
        await (0, runtime.apiRequest)("/api/account/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": runtime.csrfToken,
          },
          body: JSON.stringify({}),
        });
      } catch {}
      location.reload();
    }
  });
  queryElement("#btn-share").onclick = () =>
    (0, runtime.u3)(location.origin + "/");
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
  n.onchange = () => runtime.activeStage?.setFpsTarget(Number(n.value));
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
    runtime.activeStage?.setGfx(m);
    if ((c === "low") != (m === "low")) {
      (0, runtime.Jn)("Đang tải lại để áp dụng khử răng cưa…");
      setTimeout(runtime.L0, 600);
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
      runtime.Wx?.open();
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
      runtime.$e?.openTrustee();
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
      (0, runtime.sendCommand)(c, m, void 0, {
        quiet: true,
      }),
    getLevel: (c) =>
      findAvailableSkill(runtime.currentState, c)?.level ??
      runtime.currentState?.skills?.find((m) => m.id === c)?.lv ??
      0,
    getIdentity: () => runtime.currentState?.player?.name || "",
    onChange: () => {
      d.refresh();
      runtime.fi?.refresh();
      runtime.$e?.refresh();
    },
  });
  runtime.Gc = (c, m = 0) => {
    let f = l.read(c, m);
    return describeSkill({
      id: c,
      row: runtime.activeGame.skillTable?.get(c),
      state: runtime.currentState,
      logic: runtime._x?.[c],
      text: readableText,
      words: runtime.activeStage?.words?.table,
      orig: f.tip,
      previewLevel: m,
      previewError: f.error,
    });
  };
  let d = installSkillTooltips({
    touchOk: () => matchMedia(yh).matches,
    describe: runtime.Gc,
  });
  runtime.Lr = createHud({
    root: queryElement("#stage"),
    getStage: () => runtime.activeStage,
    targetManual: runtime.C0,
    targetLabel: runtime.d3,
    skillTip: d,
    mmGo: {
      mapIndex: () => runtime.nr,
      text: plainUiText,
      toast: runtime.Jn,
      travel: (c, m) => {
        runtime.Ye = null;
        (0, runtime.sendCommand)("travel", {
          x: c,
          y: m,
        });
      },
      navigate: (c, m, f, w) =>
        runtime.Vo?.go({
          map: c,
          x: f,
          y: w,
          label: m,
        }),
    },
    onAttack: () => (0, runtime.Yy)(),
    onInteract: runtime.l3,
    onAction: runtime.handleGameAction,
    onSkill: (c) => {
      (0, runtime.Us)(c);
    },
    onLeftSkill: (c) =>
      (0, runtime.sendCommand)("mouseSkill", {
        button: "left",
        skill: c || runtime.currentState.basicSkill,
      }).then((m) => {
        if (m) {
          (0, runtime.Jn)(
            c
              ? "Đã gán kỹ năng chuột trái."
              : "Chuột trái: đánh thường theo vũ khí.",
          );
        }
      }),
    onSlot: (c) => {
      activateHotbarSlot(runtime.currentState, c, {
        cast: runtime.Us,
        send: runtime.sendCommand,
        toast: runtime.Jn,
      });
    },
  });
  let s = (c) =>
    c.classList.contains("mw-atk") ? null : u() * 8 + Number(c.dataset.k);
  runtime.f0 = createSkillAim({
    wheel: queryElement("#mwheel"),
    root: queryElement("#stage"),
    getStage: () => runtime.activeStage,
    getGame: () => runtime.activeGame,
    getState: () => runtime.currentState,
    onCast: (c, m, f, w) => {
      (0, runtime.castSkill)(c, m, f, w);
    },
    onAttack: (c) => {
      runtime.Ye = null;
      (0, runtime.Oc)(c);
      (0, runtime.S0)(c);
    },
    onDash: (c) => {
      runtime.Ye = null;
      (0, runtime.sendCommand)("dash", {
        x: c.x,
        y: c.y,
      });
    },
    onQuick: (c) => {
      if (c.classList.contains("mw-atk")) (0, runtime.Yy)();
      else {
        let m = s(c);
        if (resolveHotbarSlot(runtime.currentState, m)) {
          activateHotbarSlot(runtime.currentState, m, {
            cast: runtime.Us,
            send: runtime.sendCommand,
            toast: runtime.Jn,
          });
        }
      }
    },
    getControls: () => runtime.si.all(),
    createDecals: pf,
    pressOf: (c) => runtime.si.pressOf(s(c)),
    stickVector: runtime.W7,
    text: plainUiText,
  });
  runtime.ao = document.createElement("button");
  runtime.ao.type = "button";
  runtime.ao.id = "ctx-btn";
  runtime.ao.hidden = true;
  queryElement("#stage").appendChild(runtime.ao);
  for (let c of [
    "pointerdown",
    "pointerup",
    "touchstart",
    "mousedown",
    "dblclick",
  ])
    runtime.ao.addEventListener(c, (m) => m.stopPropagation());
  runtime.ao.addEventListener("click", (c) => {
    c.stopPropagation();
    if (runtime.ao.dataset.what === "pickup") {
      (0, runtime.handleGameAction)("pickup");
    } else {
      if (runtime.ao.dataset.id) {
        (0, runtime.Qc)(Number(runtime.ao.dataset.id));
      }
    }
  });
  runtime.Wx = createControlSettings({
    controls: runtime.si,
    onOpenChange: runtime.Ri,
    getSlots: () =>
      [...Array(8).keys()]
        .map((c) => {
          let m = u() * 8 + c,
            f = resolveHotbarSlot(runtime.currentState, m);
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
    onAction: runtime.handleGameAction,
    onOpenChange: runtime.Ri,
    canGm: () => !!(runtime.currentState?.gm || runtime.currentState?.tester),
  });
  runtime.T0 = createSystemSettings({
    getStage: () => runtime.activeStage,
    getState: () => runtime.currentState,
    getLogic: () => runtime._x,
    send: runtime.sendCommand,
    hudAction: runtime.handleGameAction,
    toast: runtime.Jn,
    openTrustee: () => runtime.$e?.openTrustee(),
    chat: () => runtime.Xo,
    recentPlayer: () => {
      let c = runtime.activeGame.npcs.get(
        runtime.activeStage?.selected,
      )?.player;
      return c ? readableText(c.name) : "";
    },
  });
  for (let c of ["nav-toggle", "dock-toggle"]) {
    let m = document.createElement("button");
    m.id = c;
    m.textContent = c === "nav-toggle" ? "☰" : "NPC";
    m.onclick = () => {
      if (c === "nav-toggle") {
        (0, runtime.N0)();
      }
      document.body.classList.toggle(
        c === "nav-toggle" ? "nav-open" : "dock-open",
      );
      (0, runtime.Ri)();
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
      (0, runtime.Ri)();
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
          (0, runtime.Ri)();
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
      (0, runtime.el)(dataset.win);
    }
    if (dataset.addon) {
      runtime.fi?.openAuto();
    }
    if (dataset.hslot) {
      activateHotbarSlot(runtime.currentState, +dataset.hslot, {
        cast: runtime.Us,
        send: runtime.sendCommand,
        toast: runtime.Jn,
      });
    }
    if (dataset.kslot) {
      runtime.Za?.useSlot(+dataset.kslot, c.shiftKey);
    }
    if (dataset.keymap) {
      runtime.Za?.open();
    }
    if (dataset.mpick) {
      runtime.Za?.openPicker(dataset.mpick);
    }
    if (dataset.skill) {
      (0, runtime.Us)(+dataset.skill);
    }
    if (dataset.command === "targetMode") {
      (0, runtime.F7)();
      return;
    }
    if (dataset.command === "pk") {
      runtime.B0?.toggle(
        (0, runtime.p3)(c.target.closest('[data-command="pk"]')),
      );
      return;
    }
    if (dataset.command) {
      (0, runtime.sendCommand)(
        dataset.command,
        ["run", "sit", "mount"].includes(dataset.command)
          ? {
              enabled:
                !runtime.currentState.player[
                  dataset.command === "mount" ? "mounted" : dataset.command
                ],
            }
          : {},
      ).then((w) => {
        if (w && dataset.command === "save") {
          (0, runtime.Jn)("Đã lưu nhân vật trên server.");
        }
      });
    }
    if (dataset.option !== void 0 && runtime.currentState.dialog) {
      (0, runtime.sendCommand)("choose", {
        dialog: runtime.currentState.dialog.id,
        option: +dataset.option,
      });
    }
    if (dataset.point) {
      (0, runtime.sendCommand)("point", {
        stat: dataset.point,
      });
    }
    if (dataset.item) {
      (0, runtime.sendCommand)("item", {
        item: +dataset.item,
      });
    }
    if (dataset.sell) {
      (0, runtime.sendCommand)("sell", {
        item: +dataset.sell,
      });
    }
    if (dataset.unequip) {
      (0, runtime.sendCommand)("unequip", {
        slot: dataset.unequip,
      });
    }
    if (dataset.learn) {
      (0, runtime.sendCommand)("learn", {
        skill: +dataset.learn,
      });
    }
    if (dataset.mouseRight) {
      (0, runtime.sendCommand)("mouseSkill", {
        button: "right",
        skill: +dataset.mouseRight,
      }).then((w) => {
        if (w) {
          (0, runtime.Jn)("Đã gán chiêu vào chuột phải.");
        }
      });
    }
    if (dataset.mouseClear) {
      (0, runtime.sendCommand)("mouseSkill", {
        button: dataset.mouseClear,
        skill: 0,
      });
    }
    if (dataset.gtaskCancel) {
      (0, runtime.sendCommand)("gtask", {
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
        (0, runtime.sendCommand)(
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
      runtime.Zs.step(Number(dataset.hb));
      runtime.ts = "";
      (0, runtime.vo)(runtime.currentState);
    }
    if (dataset.hblock) {
      runtime.Zs.toggle(Number(dataset.hblock));
      runtime.ts = "";
      (0, runtime.vo)(runtime.currentState);
    }
    if (dataset.hball) {
      runtime.Js = !runtime.Js;
      runtime.ts = "";
      (0, runtime.vo)(runtime.currentState);
    }
    if (dataset.wdStore) {
      (0, runtime.sendCommand)("wardrobeStore", {
        item: Number(dataset.wdStore),
      });
    }
    if (dataset.wdWear) {
      (0, runtime.sendCommand)("wardrobeWear", {
        key: dataset.wdWear,
      });
    }
    if (dataset.wdUnwear) {
      (0, runtime.sendCommand)("wardrobeUnwear", {
        slot: dataset.wdUnwear,
      });
    }
    if (dataset.wdShow !== void 0) {
      (0, runtime.sendCommand)("fashionShow", {
        enabled: dataset.wdShow === "1",
      });
    }
    if (dataset.accountLogout) {
      (0, runtime.apiRequest)("/api/account/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-JX2-CSRF": runtime.csrfToken,
        },
        body: "{}",
      }).then(
        () => location.reload(),
        (w) => (0, runtime.Jn)(runtime.Ox[w.message] || w.message),
      );
    }
    if (dataset.charSelect) {
      (0, runtime.applyServerState)({
        action: "select",
        index: Number(dataset.charSelect),
      });
    }
    if (
      dataset.charDelete &&
      confirm("Xoá nhân vật này? Không thể hoàn tác.")
    ) {
      (0, runtime.applyServerState)({
        action: "delete",
        index: Number(dataset.charDelete),
      });
    }
    if (dataset.buy !== void 0 && runtime.currentState.shop) {
      (0, runtime.sendCommand)("buy", {
        shop: runtime.currentState.shop.id,
        item: +dataset.buy,
        count: 1,
      });
    }
    (0, runtime.Ri)();
  });
  let p = () => {
    queryElement("#win").hidden = true;
    runtime.oo = "";
    (0, runtime.Ri)();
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
        let m = await (0, runtime.apiRequest)("/api/account/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": runtime.csrfToken,
          },
          body: JSON.stringify({
            username: queryElement("#acc-user").value.trim().toLowerCase(),
            password: queryElement("#acc-pass").value,
          }),
        });
        runtime.es.username = m.username;
        (0, runtime.Jn)("Đã lưu tài khoản " + m.username + ".");
        runtime.w0 = "";
        (0, runtime.tp)();
      } catch (error) {
        (0, runtime.Jn)(runtime.Ox[error.message] || error.message);
      }
      return;
    }
    if (c.target.id === "char-create") {
      c.preventDefault();
      let m = queryElement("#char-name").value.trim();
      if (!m) {
        (0, runtime.Jn)("Hãy nhập tên nhân vật.");
        return;
      }
      (0, runtime.applyServerState)({
        action: "create",
        name: m,
        look: Number(queryElement("#char-look").value),
      });
      return;
    }
    if (c.target.id === "gm-login") {
      c.preventDefault();
      try {
        let m = await (0, runtime.apiRequest)("/api/gm/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-JX2-CSRF": runtime.csrfToken,
          },
          body: JSON.stringify({
            password: queryElement("#gm-pass").value,
          }),
        });
        (0, runtime.vo)(m.state);
        (0, runtime.Jn)("Đã mở quyền GM cho phiên này.");
        if (runtime.oo === "gm") {
          p();
          (0, runtime.el)("gm");
        }
      } catch (error) {
        (0, runtime.Jn)(
          error.message === "GM_LAN_DISABLED"
            ? "Server chưa đặt JX2_GM_PASSWORD nên GM qua LAN bị tắt."
            : "Sai mật khẩu GM.",
        );
      }
    }
  });
  queryElement("#map-select").onchange = () => {
    if (runtime.currentState.gm) {
      (0, runtime.sendCommand)("gm", {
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
    if (!runtime.currentState.prompt || h) return;
    let prompt = runtime.currentState.prompt,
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
      await (0, runtime.sendCommand)(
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
      if (runtime.currentState.prompt?.id === prompt.id) {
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
  runtime.Xo = createChat({
    send: runtime.sendCommand,
    readable: plainUiText,
    toast: runtime.Jn,
    game: runtime.activeGame,
    state: () => runtime.currentState,
    recentPlayer: () => {
      let c = runtime.activeGame.npcs.get(
        runtime.activeStage?.selected,
      )?.player;
      return c ? readableText(c.name) : "";
    },
  });
  queryElement("#npc-toggle").onclick = () =>
    queryElement("#npc-list").parentElement.classList.toggle("open");
  queryElement("#npc-list").onclick = (c) => {
    let m = c.target.closest("[data-id]");
    if (m) {
      (0, runtime.Qc)(+m.dataset.id);
    }
  };
  queryElement("#npc-filter").oninput = () =>
    (0, runtime.vo)(runtime.currentState);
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
        runtime.T0?.escMenu();
      }
      (0, runtime.sendCommand)("stop");
    }
  });
  runtime.Za = createKeymap({
    getState: () => runtime.currentState,
    getPage: () => runtime.Zs.page(),
    hudAction: runtime.handleGameAction,
    cast: runtime.Us,
    send: runtime.sendCommand,
    toast: runtime.Jn,
    setPage: (c) => {
      runtime.Zs.step(c);
      runtime.ts = "";
      (0, runtime.vo)(runtime.currentState);
    },
    castNow: (c) => (0, runtime.castSkill)(c),
    label: (c) => readableText(c ?? ""),
    onChange: () => {
      runtime.ts = "";
      if (runtime.currentState) {
        (0, runtime.vo)(runtime.currentState);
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
  runtime.Sr = createHudShell({
    root: queryElement("#stage"),
    getState: () => runtime.currentState,
    onAction: runtime.handleGameAction,
  });
  let g = (c, m) => (runtime.si.get("zone") === "corner" ? Q1(c, m) : Mh(c, m));
  runtime.il = createPhoneCombatControls({
    root: queryElement("#stage"),
    joy: queryElement("#joy"),
    getLayout: () => runtime.Sr.layout,
    zone: g,
    getMode: () => runtime.si.get("stick"),
    onMove: (c) => {
      runtime.Ye = null;
      runtime.rr.move(c);
    },
    onStop: () => runtime.rr.stop(),
  });
  let u = () => {
    let c = queryElement("#mwheel .mw-pages button.on");
    return (c && Number(c.dataset.pg)) || 0;
  };
  runtime.i3 = createMobileTargetLock({
    zone: runtime.Sr.zones.br,
    wheel: queryElement("#mwheel"),
    dash: queryElement("#dash-btn"),
    mdock: queryElement("#mdock"),
    getLayout: () => runtime.Sr.layout,
    getState: () => runtime.currentState,
    getLocked: () => runtime.f0?.locked || runtime.activeStage?.selected || 0,
    text: plainUiText,
    radialLayouts: [],
    onLock: () => (0, runtime.handleGameAction)("cycleTarget"),
    onLockHold: () => (0, runtime.handleGameAction)("target"),
    onPage: (c) =>
      queryElement(
        `#mwheel .mw-pages [data-pg="${(u() + c + 4) % 4}"]`,
      )?.click(),
  });
  Z1({
    root: queryElement("#stage"),
    getStage: () => runtime.activeStage,
    back: () => runtime.si.get("back"),
    canMouse: (c) =>
      J1(c, {
        mac: /Mac|iPhone|iPad/.test(navigator.platform),
      }) && !runtime.Ya,
    canPan: () =>
      runtime.si.get("pan") !== "off" &&
      (0, runtime.$0)() &&
      !runtime.f0?.aiming,
    inZone: (c, m) => {
      let f = queryElement("#stage").getBoundingClientRect(),
        w = g(runtime.Sr.layout, f);
      return !(c >= w.left && c <= w.right && m >= w.top && m <= w.bottom);
    },
  });
  createTouchMovement();
  runtime.Qx = createTargetFrame({
    getState: () => runtime.currentState,
    getStage: () => runtime.activeStage,
    text: plainUiText,
    onPick: (c) => (0, runtime.Oc)(runtime.So === c ? 0 : c),
    onClear: () => (0, runtime.Oc)(0),
    getLocked: () => runtime.So,
    onFrameTap: () => {
      let c =
        runtime.activeStage &&
        runtime.activeGame.npcs.get(runtime.activeStage.selected);
      if (c?.player) {
        (0, runtime.Uc)(c);
      }
    },
    railOn: () => runtime.si.get("rail") !== "off",
    order: (c) => {
      let player = runtime.currentState.player;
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
          prio: runtime.si.get("prio"),
          kindOrder: runtime.si.get("kindOrder"),
        },
      ).map((f) => ({
        n: f.n,
        d: f.d,
      }));
    },
  });
  runtime.Ar = createSkillProgress({
    infoOf: (c, m) => {
      try {
        return runtime.ol?.combat.skillInfo(c, m);
      } catch {
        return null;
      }
    },
    nameOf: (c) =>
      plainUiText(runtime.activeGame.skillTable?.get(c)?.name || ""),
    gasOf: () => runtime.currentState?.player?.gas || 0,
    gameSpeed: () => runtime.currentState?.gameSpeed || 1,
  });
  runtime.activeGame.onHeadBars = (c, m) => runtime.Ar?.drawHeads(c, m);
  installGameCursors();
  runtime.$7 = Ru({
    root: queryElement("#stage"),
    hudRoot: runtime.Sr.root,
    getStage: () => runtime.activeStage,
    getState: () => runtime.currentState,
    keymap: runtime.Za,
    hudAction: runtime.handleGameAction,
    shell: runtime.Sr,
  });
}
export { installHudEvents };
