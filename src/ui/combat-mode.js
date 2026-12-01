import { PKMENU_STYLE, Ia, ma, fa, Wv } from "/src/ui/hud.js";
function createCombatModeMenu({ send, getState, toast }) {
  let e = document.createElement("style");
  e.textContent = PKMENU_STYLE;
  document.head.appendChild(e);
  let o = document.createElement("div");
  o.id = "pkmenu";
  o.hidden = true;
  o.setAttribute("role", "menu");
  o.setAttribute("aria-label", "Chế độ chiến đấu");
  o.innerHTML = Ia.map(
    (d, s) =>
      `<button type="button" role="menuitemradio" class="${d.cls}" data-pk="${s}">${ma(d.redraw)}${d.label}${d.key ? `<kbd>[${d.key}]</kbd>` : ""}</button>`,
  ).join("");
  for (let d of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "dblclick",
  ])
    o.addEventListener(d, (s) => s.stopPropagation());
  document.body.appendChild(o);
  let a = 1,
    r = () => {
      o.hidden = true;
    };
  function l(d) {
    r();
    let s = getState()?.player;
    if (fa(s) !== d) {
      send("pk", {
        mode: d.mode,
        camp: d.camp,
      }).then((h) => {
        if (h) {
          toast(Wv[d.mode]);
        }
      });
    }
  }
  o.addEventListener("click", (d) => {
    let s = d.target.closest("[data-pk]");
    if (s) {
      l(Ia[Number(s.dataset.pk)]);
    }
  });
  document.addEventListener(
    "pointerdown",
    (d) => {
      if (
        !o.hidden &&
        !o.contains(d.target) &&
        !d.target.closest?.('[data-action="pk"],[data-command="pk"]')
      ) {
        r();
      }
    },
    true,
  );
  return {
    toggle(d) {
      if (!o.hidden) {
        r();
        return;
      }
      let s = fa(getState()?.player);
      for (let c of o.children) {
        let m = Ia[Number(c.dataset.pk)] === s;
        c.classList.toggle("on", m);
        c.setAttribute("aria-checked", String(m));
      }
      o.hidden = false;
      let p = o.getBoundingClientRect(),
        h = d?.getBoundingClientRect?.(),
        g = h ? h.left + h.width / 2 - p.width / 2 : (innerWidth - p.width) / 2,
        u = h ? h.top - p.height - 6 : (innerHeight - p.height) / 2;
      if (h && u < 6) {
        u = h.bottom + 6;
      }
      g = Math.max(6, Math.min(innerWidth - p.width - 6, g));
      u = Math.max(6, Math.min(innerHeight - p.height - 6, u));
      o.style.left = `${g}px`;
      o.style.top = `${u}px`;
    },
    quickToggle() {
      if (document.documentElement.dataset.layout === "desktop") {
        l(Ia[1]);
        return;
      }
      let d = fa(getState()?.player);
      l(d.mode ? Ia[0] : Ia[a]);
    },
    sync(d) {
      let s = Ia.indexOf(fa(d?.player));
      if (s > 0) {
        a = s;
      }
    },
    close: r,
    isOpen: () => !o.hidden,
  };
}
var C1 = (i, n) =>
  Array.isArray(i) ? i.find((t) => t && t[0] === n)?.[1] : void 0;
var Rd = (i) => `${+(i / 1e3).toFixed(i >= 1e4 ? 0 : 2)} giây`;
export { C1, Rd, createCombatModeMenu };
