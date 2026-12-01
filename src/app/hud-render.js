import { runtime } from "/src/app/runtime-context.js";
import { c1, Ti } from "/src/ui/minimap.js";
import {
  queryElement,
  readableText,
  plainUiText,
  escapeUiHtml,
} from "/src/app/text-helpers.js";
import { formatMoneyText } from "/src/ui/item-helpers.js";
import { fa } from "/src/ui/hud.js";
import { resolveHotbarSlot, hotbarSkillLevel } from "/src/game/hotbar.js";
import { gr } from "/src/ui/npc-dialog.js";
import { renderEquipmentSummary } from "/src/ui/equipment-summary.js";
import { Hb } from "/src/game/status-effects.js";
function renderHud() {
  runtime.o3 = performance.now();
  if (runtime.y0 != null) {
    clearTimeout(runtime.y0);
    runtime.y0 = null;
  }
  if (runtime.activeStage && !runtime.ns) {
    c1(runtime.currentState);
  }
  let player = runtime.currentState.player,
    stats = runtime.currentState.stats;
  (0, runtime.Jr)();
  runtime.E7.sync(runtime.currentState);
  runtime.T0?.sync(runtime.currentState);
  let t = runtime.H7.sync(runtime.currentState);
  runtime.Ar?.wait(
    player.channel,
    runtime.currentState.time + (performance.now() - runtime.j0),
  );
  runtime.Kc?.sync(runtime.currentState);
  queryElement("#hud").textContent =
    `${readableText(player.name)} · Cấp ${player.level} · HP ${Math.ceil(player.life)}/${stats.maxLife} · MP ${Math.ceil(player.mana)}/${stats.maxMana} · EXP ${player.exp} · ${formatMoneyText(player.cash)}`;
  queryElement("#map-info").textContent =
    `${readableText(runtime.currentState.mapName)} · ${Math.floor(player.x / 8)},${Math.floor(player.y / 16)}${runtime.or ? " · Mất kết nối" : ""}`;
  (0, runtime.Y7)();
  let e = queryElement("#npc-filter").value.toLowerCase(),
    o = runtime.currentState.npcs
      .filter((x) => plainUiText(x.name).toLowerCase().includes(e))
      .map(
        (x) =>
          `<li data-id="${x.idx}"><span>${escapeUiHtml(plainUiText(x.name))}</span><small>${x.mon ? "⚔" : "💬"} ${Math.floor(x.x / 8)},${Math.floor(x.y / 16)}</small></li>`,
      )
      .join("");
  if (o !== runtime.Ry) {
    queryElement("#npc-list").innerHTML = o;
    runtime.Ry = o;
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
  runtime.B0?.sync(runtime.currentState);
  queryElement("#server-actions").querySelector(
    '[data-command="targetMode"]',
  ).textContent = (0, runtime.d3)();
  if (runtime.So) {
    (0, runtime.v0)();
  }
  {
    let x = runtime.si.get("drop"),
      b = runtime.activeStage?.selected;
    if (x && b && b !== runtime.So) {
      let v = runtime.currentState.npcs.find((y) => y.idx === b);
      if (!v || (0, runtime.M0)(v) > x) {
        runtime.activeStage.select(0);
      }
    }
  }
  if (runtime.er) {
    let x = runtime.currentState.npcs.find((b) => b.idx === runtime.er);
    if (!x?.mon || x.mon.dead) {
      runtime.er = 0;
    } else {
      if (
        player.moving &&
        (0, runtime.M0)(x) >
          (0, runtime.tr)(runtime.currentState.basicSkill) + 0.5
      ) {
        runtime.er = 0;
        (0, runtime.sendCommand)("stop");
      }
    }
  }
  let a = runtime.Zs.page(),
    r = (x, b) => (runtime.Za?.keyFor(x) ?? b) || "·",
    l = runtime.currentState.mouseSkills?.right,
    d = (x) =>
      `<img src="assets/skill/${encodeURIComponent(x.s.icon || x.id)}.webp" alt="">`,
    s = (x) => (x ? Math.max(0, (x.cdAt || 0) - runtime.currentState.time) : 0),
    p = (x) => {
      let b = s(x);
      if (!(b > 0)) return (x && runtime.Bx.delete(x.id), 0);
      let v = Math.max(runtime.Bx.get(x.id) || 0, x.cd || 0, b);
      runtime.Bx.set(x.id, v);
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
      let v = resolveHotbarSlot(runtime.currentState, x),
        y = b ? `<span>${escapeUiHtml(b)}</span>` : "";
      if (!v)
        return `<button class="slot empty" data-addon="1" data-hb-i="${x}" aria-label="Ô ${(x % 8) + 1}">${y}</button>`;
      if (v.kind === "item") {
        let M = Ti(v.g, v.d, v.p),
          E = runtime.currentState.itemCd?.[v.key],
          S = E ? Math.max(0, E[0] - runtime.currentState.time) : 0,
          P =
            S > 0
              ? `<b class="cdsweep"></b><em class="cdov">${S >= 1e4 ? Math.ceil(S / 1e3) : (S / 1e3).toFixed(1)}</em>`
              : "";
        return `<button class="slot ${v.count ? "" : "empty"}${v.worn ? " worn" : ""}${S > 0 ? " cd" : ""}" data-hslot="${x}" data-hb-i="${x}" aria-label="${escapeUiHtml(readableText(v.named?.name || v.key))}"${S > 0 ? ` style="--cd:${Math.min(1, S / (E[1] || S)).toFixed(3)}"` : ""}>${y}${M ? `<img src="${M}" alt="">` : ""}<b class="cnt">${v.count}</b>${P}</button>`;
      }
      let skill = v.skill,
        C = escapeUiHtml(readableText(skill.s.name)),
        T = runtime.Za?.letterFor(skill.id),
        $ = hotbarSkillLevel(runtime.currentState, v);
      return `<button class="slot ${skill.id === l ? "rsel" : ""}${h(skill)}" data-kslot="${x}" data-hb-i="${x}" data-tip-skill="${skill.id}" data-tip-level="${$}" aria-label="${C} · cấp ${$}"${g(skill)}>${y}${d(skill)}${T ? `<b class="kl">${T}</b>` : ""}<small class="hb-skill-level">Cấp ${$}</small>${u(skill)}</button>`;
    },
    m = (x) =>
      `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${x ? "M4.5 7V5a3.5 3.5 0 0 1 7 0v2" : "M4.5 7V5a3.5 3.5 0 0 1 6.6-1.6"}" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="7" width="10" height="7" rx="1.2" fill="currentColor"/></svg>`,
    f = runtime.Js
      ? runtime.Zs.rows()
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
      `<button type="button" class="hb-all${runtime.Js ? " on" : ""}" data-hball="1" aria-label="${runtime.Js ? "Đóng các trang mở ra" : "Hiện tất cả trang"}">${runtime.Js ? "▼" : "▲"}</button>` +
      (() => {
        let x = runtime.currentState.skills.find(
            (v) =>
              v.id ===
              (runtime.currentState.mouseSkills?.left ||
                runtime.currentState.basicSkill),
          ),
          b = runtime.currentState.skills.find(
            (v) => v.id === runtime.currentState.mouseSkills?.right,
          );
        return `<div class="hb-mouse"><button class="slot${h(x)}" data-mpick="left"${g(x)} ${x ? `data-tip-skill="${x.id}" data-tip-level="${x.lv || 1}"` : 'aria-label="Chuột trái"'}>${x ? d(x) : ""}<i>🖱 T</i>${u(x)}</button><button class="slot ${b ? "" : "empty"}${h(b)}" data-mpick="right"${g(b)} ${b ? `data-tip-skill="${b.id}" data-tip-level="${b.lv || 1}"` : 'aria-label="Chuột phải"'}>${b ? d(b) : ""}<i>🖱 P</i>${u(b)}</button></div>`;
      })();
  runtime.Za?.refreshPicker();
  {
    let practice = runtime.currentState.player.practice,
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
  if (w !== runtime.ts) {
    queryElement("#hotbar").innerHTML = w;
    runtime.ts = w;
  }
  if (runtime.currentState.dialog?.id !== runtime.Hy) {
    let x = performance.now();
    runtime.Hy = runtime.currentState.dialog?.id;
    queryElement("#dialog").hidden = !runtime.currentState.dialog;
    if (runtime.currentState.dialog) {
      let dialog = runtime.currentState.dialog,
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
        [...runtime.activeGame.npcs.values()]
          .filter((M) => M.talkable && !M.mon && plainUiText(M.name) === v)
          .sort(
            (M, E) =>
              Math.hypot(M.x - player.x, M.y - player.y) -
              Math.hypot(E.x - player.x, E.y - player.y),
          )[0];
      if (C && $ && runtime.activeStage?.npcPortrait) {
        runtime.activeStage
          .npcPortrait($.idx)
          .then((M) => {
            if (!(!M || runtime.currentState?.dialog?.id !== T)) {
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
    runtime.currentState.prompt?.id !== runtime.qy &&
    ((runtime.qy = runtime.currentState.prompt?.id),
    (queryElement("#prompt").hidden = !runtime.currentState.prompt),
    runtime.currentState.prompt)
  ) {
    let prompt = runtime.currentState.prompt,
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
  if (runtime.$e) {
    runtime.$e.syncShop(runtime.currentState);
    runtime.$e.syncEnhance(runtime.currentState);
    queryElement("#shop").hidden = true;
  } else {
    if (runtime.currentState.shop?.id !== runtime.Py) {
      runtime.Py = runtime.currentState.shop?.id;
      queryElement("#shop").hidden = !runtime.currentState.shop;
      if (runtime.currentState.shop) {
        queryElement("#shop-title").textContent = "Cửa hàng";
        queryElement("#shop-list").innerHTML = runtime.currentState.shop.items
          .map(
            (x, b) =>
              `<p>${escapeUiHtml(readableText(x.name))} · ${formatMoneyText(x.price)} <button data-buy="${b}">Mua 1</button></p>`,
          )
          .join("");
      }
    }
  }
  queryElement("#shop-cash").textContent = formatMoneyText(player.cash);
  runtime.nl?.sync();
  runtime.e3?.sync(t);
  if (runtime.Ye && runtime.activeStage) {
    let x = runtime.activeGame.npcs.get(runtime.Ye);
    if (x && Math.hypot(x.x - player.x, x.y - player.y) < runtime.w7) {
      let b = runtime.Ye,
        v = runtime.k0;
      runtime.Ye = null;
      (0, runtime.sendCommand)("stop").then(
        (y) =>
          y &&
          v === runtime.k0 &&
          (0, runtime.sendCommand)("talk", {
            target: b,
          }),
      );
    }
  }
  (0, runtime.tp)();
  (0, runtime.q7)();
  runtime.ca?.refresh();
  runtime.$e?.refresh();
  runtime.m0?.sync();
  runtime.Sa?.refresh();
  runtime.fi?.observe();
  runtime.Ma?.sync();
  runtime.Vo?.tick();
  runtime.fi?.refresh();
  runtime.ir?.refresh();
  (0, runtime.Ri)();
}
function el(i) {
  if (
    i === "gm" &&
    !runtime.currentState?.gm &&
    !runtime.currentState?.tester
  ) {
    runtime.m0?.openReport();
    (0, runtime.Ri)();
    return;
  }
  if (runtime.ca && i === "equip") {
    runtime.ca.openChar(true);
    (0, runtime.Ri)();
    return;
  }
  if (runtime.ca && i === "inv") {
    runtime.ca.openBag(true);
    (0, runtime.Ri)();
    return;
  }
  if (runtime.$e && i === "skills") {
    runtime.$e.openSkills();
    (0, runtime.Ri)();
    return;
  }
  if (runtime.$e && i === "team") {
    runtime.$e.openTeam();
    (0, runtime.Ri)();
    return;
  }
  if (
    runtime.m0 &&
    i === "gm" &&
    (runtime.currentState.gm || runtime.currentState.tester)
  ) {
    runtime.m0.open();
    (0, runtime.Ri)();
    return;
  }
  if (runtime.nl && i === "quest") {
    runtime.nl.open();
    (0, runtime.Ri)();
    return;
  }
  runtime.Ye = null;
  runtime.rr.stop();
  document.body.classList.remove("nav-open", "dock-open");
  runtime.oo = i;
  runtime.w0 = "";
  queryElement("#win").hidden = false;
  (0, runtime.tp)();
  (0, runtime.Ri)();
}
function tp() {
  if (!runtime.oo || queryElement("#win").hidden) return;
  let i = JSON.stringify(
    runtime.oo === "gm"
      ? [
          runtime.oo,
          runtime.currentState.gm,
          runtime.currentState.player.map,
          runtime.currentState.player.level,
          runtime.currentState.player.cash,
          runtime.currentState.player.faction,
          runtime.currentState.player.route,
        ]
      : [
          runtime.oo,
          runtime.characters,
          runtime.currentState.wardrobe,
          runtime.currentState.player.showFashion,
          runtime.currentState.gm,
          runtime.currentState.player.map,
          runtime.currentState.inventory,
          runtime.currentState.equipment,
          runtime.currentState.player.level,
          runtime.currentState.player.pot,
          runtime.currentState.stats,
          runtime.currentState.player.life,
          runtime.currentState.player.mana,
          runtime.currentState.player.cash,
          runtime.currentState.player.tasks,
          runtime.currentState.player.skills,
          runtime.currentState.freePoints,
          runtime.currentState.mouseSkills,
          runtime.currentState.gtasks,
          runtime.currentState.player.taskNotes,
          runtime.currentState.team?.team,
        ],
  );
  if (i === runtime.w0) return;
  runtime.w0 = i;
  let player = runtime.currentState.player,
    t;
  if (runtime.oo === "inv" || runtime.oo === "equip")
    ((queryElement("#win-title").textContent =
      runtime.oo === "inv" ? "Hành trang" : "Nhân vật · Trang bị"),
      (t =
        (runtime.oo === "inv"
          ? '<p class="char-row"><button data-win="wardrobe">👘 Tủ ngoại trang</button></p>'
          : "") +
        renderEquipmentSummary(runtime.currentState, runtime.oo, plainUiText)));
  else if (runtime.oo === "wardrobe")
    ((queryElement("#win-title").textContent = "Tủ ngoại trang"),
      (t = (0, runtime.V7)()));
  else if (runtime.oo === "chars")
    ((queryElement("#win-title").textContent = "Nhân vật của tôi"),
      (t = (0, runtime.X7)()));
  else if (runtime.oo === "gm")
    ((queryElement("#win-title").textContent = "GM"), (t = (0, runtime.Q7)()));
  else if (runtime.oo === "skills") {
    queryElement("#win-title").textContent = "Võ công";
    let e = runtime.currentState.mouseSkills?.right,
      o = e && readableText(runtime.activeGame.skillTable.get(e)?.name || ""),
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
          let p = runtime.currentState.availableSkills.filter(
            (h) => (h.group || (h.passive ? "passive" : "active")) === d,
          );
          return p.length
            ? `<h4 class="sk-group">${s}</h4><div class="sk-grid">${p.map(r).join("")}</div>`
            : "";
        })
        .join("");
    t =
      a +
      (runtime.currentState.availableSkills.length
        ? l
        : "<p>Hãy đối thoại với NPC để gia nhập môn phái. Đánh thường đã có trên thanh kỹ năng.</p>");
  } else
    runtime.oo === "team"
      ? ((queryElement("#win-title").textContent = "Tổ đội"),
        (t = Hb(runtime.currentState, {
          escape: escapeUiHtml,
        })))
      : (t = "");
  queryElement("#win-body").innerHTML = t;
}
function Jr() {
  let i = !!runtime.currentState?.player?.dead,
    deadmsgElement = document.getElementById("deadmsg");
  if (!i) {
    runtime.Vc = 0;
    runtime.Xc = 0;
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
      (0, runtime.sendCommand)("revive");
    deadmsgElement.querySelector(".revive-here").onclick = () =>
      (0, runtime.sendCommand)("reviveHere");
    let e = document.createElement("button");
    e.className = "revive-charm";
    e.style.cssText = "padding:6px 14px;margin-left:8px";
    e.onclick = () => (0, runtime.sendCommand)("reviveCharm");
    deadmsgElement.appendChild(e);
    document.body.appendChild(deadmsgElement);
  }
  deadmsgElement.querySelector(".revive-here").hidden = !(
    runtime.Vc > Date.now()
  );
  let t = deadmsgElement.querySelector(".revive-charm");
  t.hidden = !(runtime.Xc > Date.now());
  t.textContent = runtime.a3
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
  runtime.k0++;
  runtime.Ye = null;
  runtime.bi = null;
  runtime.er = 0;
  runtime.Vo?.cancel();
  if (runtime.currentState?.player?.sit) {
    (0, runtime.sendCommand)(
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
  if (runtime.currentState?.dialog) {
    (0, runtime.sendCommand)(
      "dismissDialog",
      {
        dialog: runtime.currentState.dialog.id,
      },
      void 0,
      {
        quiet: true,
      },
    );
  }
  document.getElementById("task-face")?.remove();
  (0, runtime.sendCommand)(
    "autoMode",
    {
      kind: "",
    },
    void 0,
    {
      quiet: true,
    },
  );
  (0, runtime.sendCommand)("stop", {}, void 0, {
    quiet: true,
  });
}
function u0(i, n) {
  let t = runtime.k0;
  (0, runtime.sendCommand)(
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
    if (t !== runtime.k0) return;
    let o = n ? e?.found?.find((a) => a.map === n) : e?.found?.[0];
    if (o && runtime.Vo) {
      runtime.Vo.go({
        map: o.map,
        x: o.x,
        y: o.y,
        npc: i,
        label: i,
      });
    } else {
      (0, runtime.Jn)(`Không tìm thấy ${i}`);
    }
  });
}
function Dc(i, n, t) {
  runtime.Ye = t || null;
  (0, runtime.sendCommand)(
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
      runtime.Ye = null;
    }
  });
}
function Uc(i, n) {
  if (i.player.stall) {
    runtime.$e?.tradeStall?.browse(i.player.id);
    return;
  }
  runtime.ir?.playerMenu(i, n);
}
function Qc(i, { chase = (0, runtime.Ix)() } = {}) {
  if (!i) {
    runtime.So = 0;
    return;
  }
  let t = runtime.activeGame.npcs.get(i);
  if (t) {
    document.body.classList.remove("dock-open");
    runtime.activeStage.select(i);
    if (t.player) {
      runtime.So = runtime.si.get("oneTapLock") ? i : 0;
      if (t.mon && !t.mon.dead) {
        runtime.Ye = null;
        (0, runtime.S0)(i, {
          chase,
        });
      } else {
        if (
          !matchMedia("(pointer:fine)").matches &&
          t.player.stall &&
          !runtime.currentState?.stall?.selling
        ) {
          runtime.$e?.tradeStall?.browse(t.player.id);
        } else {
          if (
            !matchMedia("(pointer:fine)").matches &&
            runtime.si.get("tapPlayer") === "menu"
          ) {
            (0, runtime.Uc)(t);
          }
        }
      }
      return;
    }
    if (t.mon) {
      runtime.So = runtime.si.get("oneTapLock") ? i : 0;
      runtime.Ye = null;
      (0, runtime.S0)(i, {
        chase,
      });
    } else {
      if (t.wall || t.summon) {
        runtime.Ye = null;
      } else {
        if (
          Math.hypot(
            t.x - runtime.currentState.player.x,
            t.y - runtime.currentState.player.y,
          ) < runtime.n3
        ) {
          (0, runtime.sendCommand)("talk", {
            target: i,
          });
        } else {
          runtime.Ye = i;
          runtime.activeStage.predictMove(t.x, t.y);
          (0, runtime.sendCommand)("move", {
            x: t.x,
            y: t.y,
          }).then((e) => {
            if (!e) {
              runtime.activeStage.cancelPrediction();
            }
          });
        }
      }
    }
  }
}
function Dx() {
  let i = runtime.activeStage?.mouse;
  return i &&
    performance.now() - i.at < 1e4 &&
    matchMedia("(pointer:fine)").matches
    ? i.cell
    : null;
}
export { renderHud, el, tp, Jr, Vy, Ex, u0, Dc, Uc, Qc, Dx };
