import { JXBATTLE_STYLE, r7, s7 } from "/src/ui/master-apprentice.js";
function createBattleScore({ readable }) {
  if (!document.getElementById("jxbattle-css")) {
    let g = document.createElement("style");
    g.id = "jxbattle-css";
    g.textContent = JXBATTLE_STYLE;
    document.head.appendChild(g);
  }
  let jxbattleElement = document.getElementById("jxbattle");
  if (!jxbattleElement) {
    jxbattleElement = document.createElement("div");
    jxbattleElement.id = "jxbattle";
    jxbattleElement.setAttribute("aria-live", "off");
    document.body.appendChild(jxbattleElement);
  }
  jxbattleElement.classList.add("jx-gauges");
  let t = document.createElement("section");
  t.id = "jxbattle-score";
  t.setAttribute("aria-label", "Điểm chiến trường");
  t.innerHTML = '<div class="jx-gauges"></div>';
  let lastElementChild = t.lastElementChild,
    o = [
      {
        el: jxbattleElement,
        bars: [],
        key: "",
      },
      {
        el: lastElementChild,
        bars: [],
        key: "",
      },
    ],
    a = 0,
    r = null,
    l = (g) => {
      g = Math.max(0, Math.round(g));
      let u = Math.floor(g / 3600),
        c = Math.floor(g / 60) % 60,
        m = String(g % 60).padStart(2, "0");
      return u
        ? `${u}:${String(c).padStart(2, "0")}:${m}`
        : `${String(c).padStart(2, "0")}:${m}`;
    },
    d = (g) => {
      let u = document.querySelector(g);
      if (!u) return null;
      let c = u.getBoundingClientRect();
      return c.width > 0 && c.height > 0 ? c : null;
    },
    s = () => {
      let g = d("#minimap"),
        u = innerWidth,
        layout = document.documentElement.dataset.layout,
        m = layout === "desktop" || (g && g.width >= 180);
      jxbattleElement.classList.toggle("small", !m);
      jxbattleElement.style.left = jxbattleElement.style.width = "";
      if (!g) {
        jxbattleElement.style.top = "250px";
        jxbattleElement.style.right = "8px";
        return;
      }
      if (m) {
        jxbattleElement.style.top = `${Math.round(g.bottom + 8)}px`;
        jxbattleElement.style.right = `${Math.max(4, Math.round(u - g.right))}px`;
        return;
      }
      let f = d("#vitals"),
        w = d('#actions [data-action="pk"]');
      if (layout === "phone-landscape" && f && w) {
        let y = Math.ceil(f.right + 8),
          k = Math.floor(w.left - 8),
          C = k - y;
        if (C >= 150) {
          let T = Math.min(200, C);
          jxbattleElement.style.width = `${T}px`;
          jxbattleElement.style.left = `${Math.round(y + (C - T) / 2)}px`;
          jxbattleElement.style.top = `${Math.max(4, Math.round(Math.min(f.top, w.top) + 4))}px`;
          jxbattleElement.style.right = "auto";
          return;
        }
      }
      let left = g.left;
      for (let y of document.querySelectorAll(
        "#hud-root .hz-tr > *, #mdock button",
      )) {
        let k = y.getBoundingClientRect();
        if (
          k.width > 0 &&
          k.top < g.bottom &&
          k.bottom > g.top &&
          k.right <= g.left + 2 &&
          k.left > u * 0.55
        ) {
          left = Math.min(left, k.left);
        }
      }
      let b = d("#ibdock"),
        v =
          b && b.bottom < g.bottom && b.right > u * 0.4 ? b.bottom + 6 : g.top;
      jxbattleElement.style.top = `${Math.round(v)}px`;
      jxbattleElement.style.right = `${Math.max(4, Math.round(u - left + 8))}px`;
    },
    p = (g, u) => {
      g.bars = u;
      let c = u.map((m) => `${m.slot}|${m.title}|${m.secs}`).join(`
`);
      if (c !== g.key) {
        g.key = c;
        g.el.innerHTML = u
          .map(
            (m) =>
              `<div class="tg s${m.slot}"><span></span><em></em><b><i></i></b></div>`,
          )
          .join("");
        u.forEach((m, f) => {
          g.el.children[f].firstElementChild.textContent = m.title;
        });
      }
    },
    h = () => {
      let g = (Date.now() - a) / 1e3;
      for (let u of o) {
        if (u.bars.every((c) => c.left - g <= 0)) {
          p(u, []);
          continue;
        }
        u.bars.forEach((c, m) => {
          let f = Math.max(0, c.left - g),
            w = u.el.children[m];
          w.querySelector("em").textContent = l(f);
          w.querySelector("i").style.transform =
            `scaleX(${c.secs > 0 ? Math.min(1, f / c.secs) : 0})`;
        });
      }
      if (o[0].bars.length) {
        s();
      }
      if (!o.some((u) => u.bars.length)) {
        clearInterval(r);
        r = null;
      }
    };
  return {
    sync(g) {
      let u = g?.player?.guages,
        c = r7.has(Number(g?.player?.map)),
        m = [],
        f = [];
      for (let w of (Array.isArray(u) ? u : [])
        .slice()
        .sort((x, b) => x.slot - b.slot)) {
        let x = readable(w.title).trim(),
          b = s7[w.slot];
        if (!b || !x.startsWith(b)) {
          m.push({
            ...w,
            title: x,
          });
        } else {
          if (c) {
            f.push({
              ...w,
              title: x,
            });
          }
        }
      }
      a = Date.now();
      p(o[0], m);
      p(o[1], f);
      if ((m.length || f.length) && !r) {
        r = setInterval(h, 1e3);
      }
      h();
      return c ? t : null;
    },
  };
}
export { createBattleScore };
