import { formatMoneyText } from "/src/ui/item-helpers.js";
import { Mp, O3 } from "/src/engine/text-sprites.js";
function renderEquipmentSummary(i, n, t) {
  let e = (p) =>
      String(p ?? "").replace(
        /[&<>"']/g,
        (h) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[h],
      ),
    o = (p) => e(t(p)),
    player = i.player,
    stats = i.stats,
    l = (p, h) =>
      `<article class="gear-card"><b>${o(p.name)}</b><small>${e(Mp[h] || Mp[p.slot] || (p.slot === "jewel" ? "Trang sức" : p.slot === "book" ? "Mật tịch" : "Vật phẩm"))} · SL ${p.n || 1}${p.level ? ` · Cấp ${p.level}` : ""}</small><p>${o(p.description)}</p>${(p.options || []).map((g) => `<p class="gear-option">${o(g)}</p>`).join("")}${!h && p.requirement ? `<p class="gear-requirement">${o(p.requirement)}</p>` : ""}<div class="gear-buttons">${h ? `<button data-unequip="${e(h)}">Tháo</button>` : `<button data-item="${p.idx}">${p.slot ? "Trang bị / dùng" : "Sử dụng"}</button><button data-sell="${p.idx}">Bán 1</button>`}</div></article>`,
    d = `<nav class="character-tabs" aria-label="Nhân vật và hành trang"><button data-win="equip" aria-pressed="${n === "equip"}">Nhân vật</button><button data-win="inv" aria-pressed="${n === "inv"}">Hành trang (${i.inventory.length})</button></nav>`;
  if (n === "inv")
    return `${d}<p>${formatMoneyText(player.cash)} · ${i.inventory.length}/200 ô</p><section class="gear-grid">${i.inventory.map((p) => l(p)).join("") || "<p>Hành trang trống. Mua vật phẩm tại NPC cửa hàng hoặc nhặt đồ từ quái.</p>"}</section>`;
  let s = [
    [
      "Lực chiến",
      Number.isSafeInteger(stats.combatPower)
        ? stats.combatPower.toLocaleString("vi-VN")
        : "—",
    ],
    ["Sinh lực", `${player.life}/${stats.maxLife}`],
    ["Nội lực", `${player.mana}/${stats.maxMana}`],
    ["Ngoại công", stats.atk.join(" – ")],
    ["Nội công", stats.inner.join(" – ")],
    [
      "Ngoại phòng",
      stats.native
        ? `${stats.native.armorPct[0]}% · ${stats.native.defence[0]}`
        : stats.def[0],
    ],
    [
      "Nội phòng",
      stats.native
        ? `${stats.native.armorPct[1]}% · ${stats.native.defence[1]}`
        : stats.def[1],
    ],
    ["Chính xác", stats.hit],
    ["Né tránh", stats.dodge],
    ["Chí mạng", `${stats.crit}%`],
  ];
  return `${d}<h3>${o(player.name)} · Cấp ${player.level}</h3><div class="character-layout"><section><h4>Thuộc tính · Còn ${i.freePoints} điểm</h4>${Object.entries(
    O3,
  )
    .map(
      ([p, h]) =>
        `<div class="attribute-row"><span>${h}</span><strong>${stats.native?.potentials?.[p] ?? (stats.pot[p] || 0) + (stats.gear[p] || 0)}</strong><button data-point="${p}" aria-label="Tăng ${h}" ${i.freePoints && (stats.native?.potRoom?.[p] ?? 1) > 0 ? "" : "disabled"}>+1</button></div>`,
    )
    .join(
      "",
    )}<dl class="combat-stats">${s.map(([p, h]) => `<dt>${p}</dt><dd>${e(h)}</dd>`).join("")}</dl></section><section><h4>Trang bị đang mặc</h4><div class="gear-grid">${Object.entries(
    Mp,
  )
    .map(([p, h]) =>
      i.equipment[p]
        ? l(i.equipment[p], p)
        : `<article class="gear-card empty"><b>${h}</b><small>Chưa trang bị</small><button data-win="inv">Chọn trong hành trang</button></article>`,
    )
    .join("")}</div></section></div>`;
}
export { renderEquipmentSummary };
