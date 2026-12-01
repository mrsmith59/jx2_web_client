import {
  evaluateSkillCurve,
  calculateSkillFrames,
} from "/src/engine/assets-renderer.js";
import { Fr } from "/src/ui/skill-tooltips.js";
import { cw } from "/src/ui/skill-aim.js";
function createTargetFrame({
  getState,
  getStage,
  text = (h) => h,
  onPick,
  onClear = null,
  onFrameTap = null,
  getLocked = () => 0,
  order = null,
  railOn = () => true,
  range = 25,
  max = 4,
}) {
  let h = document.createElement("div");
  h.id = "target-frame";
  h.hidden = true;
  h.innerHTML =
    '<div class="tf-face"><i></i><b></b></div><div class="tf-main"><div class="tf-row"><span class="tf-name"></span><em></em><u></u></div><div class="tf-hp"><i></i></div></div><span class="tf-more" aria-hidden="true" hidden>⋯</span><button type="button" class="tf-x" aria-label="Bỏ chọn mục tiêu">✕</button>';
  for (let D of ["pointerdown", "touchstart", "mousedown"])
    h.addEventListener(D, (V) => V.stopPropagation());
  h.addEventListener("click", (D) => {
    D.stopPropagation();
    if (D.target.closest(".tf-x")) {
      onClear?.();
      P();
    } else {
      onFrameTap?.();
    }
  });
  let g = document.createElement("div");
  g.id = "target-rail";
  g.hidden = true;
  g.setAttribute("role", "group");
  g.setAttribute("aria-label", "Mục tiêu gần");
  let u =
      document.getElementById("hud-root") ||
      document.getElementById("stage") ||
      document.body,
    c = document.createElement("div");
  c.id = "team-hud";
  c.hidden = true;
  c.setAttribute("aria-label", "Tổ đội");
  let m = document.createElement("div");
  m.id = "cast-bar";
  m.hidden = true;
  m.setAttribute("role", "progressbar");
  m.innerHTML = "<div><b></b><u></u></div><i><s></s></i>";
  u.append(h, g, c, m);
  let f = 0,
    w = 0;
  function x() {
    w = 0;
    if (
      !["tablet", "phone-landscape"].includes(
        document.documentElement.dataset.layout,
      ) ||
      h.hidden
    ) {
      h.classList.remove("tf-safe-layout");
      g.classList.remove("tf-safe-layout");
      return;
    }
    let V = (F) => {
        if (!F || F.hidden) return null;
        let J = F.getBoundingClientRect(),
          _ = getComputedStyle(F);
        return J.width &&
          J.height &&
          _.display !== "none" &&
          _.visibility !== "hidden"
          ? J
          : null;
      },
      ft = V(document.getElementById("vitals")),
      Q = V(document.getElementById("ibdock")),
      X = V(document.getElementById("minimap")),
      lt = u.getBoundingClientRect(),
      jt =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--st"),
        ) || 0,
      _t = Math.max(12, (ft?.right || 0) + 12),
      st = Math.min(innerWidth - 12, (Q?.left ?? X?.left ?? innerWidth) - 12),
      ot = st - _t >= 220,
      xt = document.documentElement.dataset.layout === "tablet" ? 280 : 240,
      I = Math.min(xt, ot ? st - _t : innerWidth - 24),
      A = ot
        ? Math.max(_t, Math.min((innerWidth - I) / 2, st - I))
        : (innerWidth - I) / 2,
      B = ot
        ? jt + 10
        : Math.max(jt + 10, ft?.bottom || 0, Q?.bottom || 0) + 12;
    h.style.setProperty("--tf-left", `${A - lt.left}px`);
    h.style.setProperty("--tf-top", `${B - lt.top}px`);
    h.style.setProperty("--tf-width", `${I}px`);
    h.classList.add("tf-safe-layout");
    let bottom = h.getBoundingClientRect().bottom;
    g.style.setProperty("--tf-rail-top", `${bottom + 12 - lt.top}px`);
    g.classList.add("tf-safe-layout");
  }
  function b() {
    if (!w) {
      w = requestAnimationFrame(x);
    }
  }
  let resizeObserver = new ResizeObserver(b);
  for (let D of [
    h,
    document.getElementById("vitals"),
    document.getElementById("ibdock"),
    document.getElementById("minimap"),
  ])
    D && resizeObserver.observe(D);
  addEventListener("resize", b);
  let y = (D, V) =>
      Math.hypot((V.fx ?? V.x) - (D.fx ?? D.x), (V.fy ?? V.y) - (D.fy ?? D.y)),
    k = (D) => (D.player || Fr(D) ? "player" : "monster"),
    C = (D) =>
      D.player ||
      (Fr(D) &&
        (getState()?.players || []).find((V) => -(1e6 + V.id) === D.idx)) ||
      null,
    T = new Map(),
    $ = (D, V) => {
      let ft = C(D),
        Q = ft?.look?.type,
        X = getStage();
      if (!(!ft || !Q || !X?.avatarImage)) {
        if (T.has(Q)) {
          V.style.backgroundImage = `url(${T.get(Q)})`;
          return;
        }
        X.avatarImage(Q)
          .then((lt) => {
            if (lt) {
              T.set(Q, lt);
              V.style.backgroundImage = `url(${lt})`;
            }
          })
          .catch(() => {});
      }
    },
    M = "",
    E = "";
  function S(D) {
    let V = D.team?.team,
      ft = V ? V.members.filter((lt) => lt.zid !== V.self) : [],
      Q = JSON.stringify([
        V?.captain,
        ft.map((lt) => [
          lt.zid,
          lt.hp,
          lt.mp,
          lt.dead,
          lt.level,
          lt.reborn,
          lt.route,
          lt.map,
          lt.name,
        ]),
      ]);
    if (Q === E) return;
    E = Q;
    c.hidden = ft.length === 0;
    let X = (lt) => Math.max(0, Math.min(100, Number(lt) || 0));
    c.replaceChildren(
      ...ft.slice(0, 7).map((lt) => {
        let jt = document.createElement("div");
        jt.className = "th-row" + (lt.dead ? " dead" : "");
        jt.style.setProperty("--hp", (lt.dead ? 0 : X(lt.hp)) / 100);
        jt.style.setProperty("--mp", (lt.dead ? 0 : X(lt.mp)) / 100);
        let _t = document.createElement("i");
        _t.className = "th-head";
        if (lt.route >= 0 && lt.route <= 32) {
          _t.style.backgroundImage = cw(lt.route);
        }
        let st = document.createElement("span");
        st.className = "th-name";
        st.textContent = text(lt.name || "");
        let ot = document.createElement("span");
        ot.className = "th-tip";
        for (let [xt, I] of [
          ["g", text(lt.name || "")],
          ["y", text(lt.mapName || "")],
          ["y", `${lt.reborn || 0} chuyển ${lt.level} cấp`],
        ])
          ot.append(
            Object.assign(document.createElement("b"), {
              className: xt,
              textContent: I,
            }),
          );
        jt.append(
          _t,
          st,
          Object.assign(document.createElement("u"), {
            className: "th-hp",
          }),
          Object.assign(document.createElement("u"), {
            className: "th-mp",
          }),
          ot,
        );
        if (lt.zid === V.captain) {
          jt.append(
            Object.assign(document.createElement("i"), {
              className: "th-flag",
            }),
          );
        }
        return jt;
      }),
    );
  }
  function P() {
    let D = getState(),
      V = getStage();
    if (!D || !V || !D.player) {
      h.hidden = g.hidden = c.hidden = true;
      return;
    }
    S(D);
    let player = D.player,
      Q = railOn()
        ? (D.npcs || []).filter(
            (A) => A.mon && !A.mon.dead && y(player, A) <= range,
          )
        : [],
      X = (D.npcs || []).find(
        (A) => A.idx === V.selected && A.mon && !A.mon.dead,
      ),
      lt = document.documentElement.dataset.layout !== "desktop",
      jt = globalThis.game?.npcs?.get(V.selected),
      _t = !X && lt && jt?.player ? jt : null;
    if (X) {
      h.hidden = false;
      let A = Math.max(
        0,
        Math.min(100, Math.round((100 * X.mon.hp) / Math.max(1, X.mon.max))),
      );
      h.dataset.kind = k(X);
      h.querySelector(".tf-name").textContent = text(X.name || "");
      h.querySelector("em").textContent = X.mon.lvl ? "Lv." + X.mon.lvl : "";
      h.querySelector("u").textContent = A + "%";
      h.querySelector(".tf-hp i").style.width = A + "%";
      h.querySelector(".tf-face b").textContent = X.mon.lvl || "";
      $(X, h.querySelector(".tf-face"));
    } else
      _t
        ? ((h.hidden = false),
          (h.dataset.kind = "player"),
          (h.querySelector(".tf-name").textContent = text(
            _t.player.name || "",
          )),
          (h.querySelector("em").textContent = _t.player.level
            ? "Lv." + _t.player.level
            : ""),
          (h.querySelector("u").textContent = ""),
          (h.querySelector(".tf-face b").textContent = _t.player.level || ""),
          $(_t, h.querySelector(".tf-face")))
        : (h.hidden = true);
    b();
    h.classList.toggle("tf-friend", !X && !!_t);
    h.querySelector(".tf-more").hidden = !lt || !(_t || C(X || {}));
    let st = Q.map((A) => ({
        n: A,
        d: y(player, A),
      })).sort((A, B) => A.d - B.d),
      ot = (order ? order(st) : st).slice(0, max),
      xt = getLocked();
    h.classList.toggle("locked", !!(X && X.idx === xt));
    let I = ot
      .map(({ n, d }) =>
        [
          n.idx,
          Math.round(d),
          n.mon.hp,
          n.idx === V.selected,
          n.idx === xt,
        ].join(":"),
      )
      .join("|");
    if (I !== M) {
      M = I;
      g.hidden = ot.length === 0;
      g.replaceChildren(
        ...ot.map(({ n, d }) => {
          let j = Math.max(
              0,
              Math.min(
                100,
                Math.round((100 * n.mon.hp) / Math.max(1, n.mon.max)),
              ),
            ),
            F = document.createElement("button");
          F.type = "button";
          F.className =
            "tr-chip" +
            (n.idx === V.selected ? " on" : "") +
            (n.idx === xt ? " locked" : "");
          F.dataset.kind = k(n);
          F.style.setProperty("--hp", j * 3.6 + "deg");
          F.setAttribute(
            "aria-label",
            `Chọn ${text(n.name || "")}, cấp ${n.mon.lvl || "?"}, cách ${Math.round(d)}m, máu ${j}%${n.idx === V.selected ? ", đang chọn" : ""}`,
          );
          F.innerHTML =
            '<span class="tr-face"></span><i class="tr-dot"></i><i class="tr-lv"></i><i class="tr-d"></i>';
          F.querySelector(".tr-lv").textContent = n.mon.lvl || "";
          F.querySelector(".tr-d").textContent = Math.round(d) + "m";
          $(n, F.querySelector(".tr-face"));
          F.onclick = (J) => {
            J.stopPropagation();
            onPick(n.idx);
            P();
          };
          for (let J of ["pointerdown", "touchstart", "mousedown"])
            F.addEventListener(J, (_) => _.stopPropagation());
          return F;
        }),
      );
    }
  }
  let q = setInterval(P, 200);
  function N(D, V) {
    clearTimeout(f);
    m.querySelector("b").textContent = D || "Đang xuất chiêu";
    let ft = m.querySelector("u"),
      Q = m.querySelector("s"),
      X = performance.now();
    Q.style.transition = "none";
    Q.style.width = "0%";
    m.hidden = false;
    Q.offsetWidth;
    Q.style.transition = `width ${V}ms linear`;
    Q.style.width = "100%";
    let lt = () => {
      let jt = Math.max(0, V - (performance.now() - X));
      ft.textContent = (jt / 1e3).toFixed(1) + " s";
      m.setAttribute("aria-valuenow", String(Math.round(100 - (100 * jt) / V)));
      if (jt > 0) {
        f = setTimeout(lt, 100);
      } else {
        m.hidden = true;
      }
    };
    lt();
  }
  return {
    cast: N,
    update: P,
    el: {
      frame: h,
      rail: g,
    },
    destroy() {
      cancelAnimationFrame(w);
      resizeObserver.disconnect();
      removeEventListener("resize", b);
      clearInterval(q);
      h.remove();
      g.remove();
      c.remove();
      m.remove();
    },
  };
}
var z1 = new Set([2, 4, 9, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 29, 30]);
function To(i, n, t, e, o) {
  let d = (Array.isArray(i?.[n]) ? i[n] : []).find((s) => s && s[0] === t)?.[1];
  return d?.["length"] ? Math.trunc(evaluateSkillCurve(d, e)) : o;
}
function pw(i, n, t) {
  let a = {
    nMZbo: function (r, l, d, s, p, h) {
      return r(l, d, s, p, h);
    },
    tofHY: function (r, l, d, s, p, h) {
      return r(l, d, s, p, h);
    },
    wGkjB: "base",
    ZtbRh: "skill_missle_waittime",
    LxhNq: "skill_missle_num",
  };
  return {
    burst: To(n, "base", "skill_burst_time", t, i.burst),
    burstSpeed: a.tofHY(
      To,
      n,
      "base",
      "skill_burst_speed_percent",
      t,
      i.burstSpeed,
    ),
    anky: To(n, "base", "skill_ankylose_time", t, i.anky),
    ankySpeed: To(n, a.wGkjB, "skill_ankylose_speed_percent", t, i.ankySpeed),
    nextWait: To(n, a.wGkjB, "skill_nextskill_wait_time", t, i.nextWait),
    castInterval: a.nMZbo(To, n, "base", "skill_cast_interval", t, 0),
    missileWait: To(n, "ms", a.ZtbRh, t, i.missileWait),
    genData: To(n, "ms", "missle_generate_data", t, i.genData),
    missiles: a.nMZbo(To, n, "ms", a.LxhNq, t, i.missiles),
  };
}
function zl(i, n, t, e, o, a = -1) {
  if (a < 0) {
    a = e ? t.anky : t.burst;
  }
  return a ? calculateSkillFrames(i, n, t, e, o, a) : 0;
}
var Ol = (i) => (i > 0 ? Math.floor(Math.random() * i) : 0);
export { Ol, pw, zl, z1, To, createTargetFrame };
