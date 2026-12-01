/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
var MONEY_ICONS = {
  gold: "/assets/ui/orig/coin-gold.png",
  silver: "/assets/ui/orig/coin-silver.png",
  copper: "/assets/ui/orig/coin-copper.png",
};
function splitMoney(amount) {
  amount = Math.max(0, Math.trunc(Number(amount) || 0));
  return [
    Math.floor(amount / 1e4),
    Math.floor(amount / 100) % 100,
    amount % 100,
  ];
}
function formatMoneyText(amount) {
  let [e, t, i] = splitMoney(amount);
  return (
    [
      e && `${e.toLocaleString("vi-VN")} vàng`,
      t && `${t} bạc`,
      i && `${i} đồng`,
    ]
      .filter(Boolean)
      .join(" ") || "0 đồng"
  );
}
function renderMoneyTag(amount) {
  let [e, t, i] = splitMoney(amount),
    p = (l, s) =>
      s ? `${l},${String(s).padStart(2, "0").replace(/0$/, "")}` : String(l),
    [o, a, r] = e
      ? [
          e >= 1e4 ? `${Math.floor(e / 1e3)}k` : e >= 1e3 ? String(e) : p(e, t),
          "gold",
          "vàng",
        ]
      : t
        ? [p(t, i), "silver", "bạc"]
        : [String(i), "copper", "đồng"];
  return `<span class="mny-tag mny-${a}${o.length > 3 ? " long" : ""}" title="${formatMoneyText(amount)}">${o}<img src="${MONEY_ICONS[a]}" alt="${r}"></span>`;
}
function renderMoney(amount, { full = false } = {}) {
  let [t, i, p] = splitMoney(amount),
    o = (r, l, s) =>
      `<span class="mny-${l}" title="${s}">${r.toLocaleString("vi-VN")}<img src="${MONEY_ICONS[l]}" alt="${s}"></span>`,
    a = [];
  if (full || t) {
    a.push(o(t, "gold", "vàng"));
  }
  if (full || t || i) {
    a.push(o(i, "silver", "bạc"));
  }
  a.push(o(p, "copper", "đồng"));
  return `<span class="mny">${a.join("")}</span>`;
}
function renderMoneyInputs(prefix, amount = 0, { disabled = false } = {}) {
  let [gold, silver, copper] = splitMoney(amount),
    disabledAttribute = disabled ? "disabled" : "",
    renderInput = (l, s, g, d, u) =>
      `<label class="mny-in" title="${d}"><input name="${prefix}-${l}" type="number" min="0" ${g ? `max="${g}"` : ""} inputmode="numeric" value="${s}" aria-label="${d}" ${disabledAttribute}><img src="${MONEY_ICONS[u]}" alt=""></label>`;
  return `<span class="mny-ins">${renderInput("v", gold, 0, "vàng", "gold")}${renderInput("b", silver, 99, "bạc", "silver")}${renderInput("d", copper, 99, "đồng", "copper")}</span>`;
}
function readMoneyInputs(container, prefix) {
  let t = (i) =>
    Math.max(
      0,
      Math.trunc(
        Number(container.querySelector(`[name="${prefix}-${i}"]`)?.value) || 0,
      ),
    );
  return t("v") * 1e4 + Math.min(99, t("b")) * 100 + Math.min(99, t("d"));
}
function installMoneyStyles() {
  if (document.getElementById("money-style")) return;
  let n = document.createElement("style");
  n.id = "money-style";
  n.textContent = `.mny{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-variant-numeric:tabular-nums}
.mny>span{display:inline-flex;align-items:center;gap:2px}.mny img{height:12px;width:auto;image-rendering:pixelated}
.mny-gold{color:#ffbc00}.mny-silver{color:#fff}.mny-copper{color:#a7cb8c}
.mny-ins{display:inline-flex;align-items:center;gap:4px;min-width:0}.mny-in{display:inline-flex;align-items:center;gap:2px;min-width:0}
.mny-tag{display:inline-flex;align-items:center;justify-content:center;gap:1px;max-width:100%}.mny-tag img{height:9px;width:auto;flex:none;image-rendering:pixelated}
.mny-in input{width:4.2em;min-width:0}.mny-in:first-child input{width:6em}.mny-in img{height:12px;width:auto;image-rendering:pixelated}`;
  document.head.appendChild(n);
}
export {
  formatMoneyText,
  renderMoneyTag,
  renderMoney,
  renderMoneyInputs,
  readMoneyInputs,
  installMoneyStyles,
};
