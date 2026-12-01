import { FACTION_NPC_ROUTES } from "/src/data/faction-npc-routes.js";
import { NAV_CHIP_STYLE, p5 } from "/src/ui/tournament.js";
function ag(i, n, t = FACTION_NPC_ROUTES) {
  if (i === n) return [];
  let e = new Map([[i, null]]),
    o = [i];
  for (; o.length;) {
    let a = o.shift();
    for (let r of t)
      if (!(r[0] !== a || e.has(r[1]))) {
        e.set(r[1], r);
        if (r[1] === n) {
          let l = [];
          for (let d = r; d; d = e.get(d[0])) l.unshift(d);
          return l;
        }
        o.push(r[1]);
      }
  }
  return null;
}
var x5 = (i, n) => (i[2] === 1 && i[4][n]) || i[4][0] || [];
function createNavigationIndicator({
  getState,
  getNpcs,
  send,
  travel,
  toast,
  readable,
}) {
  let r = document.createElement("style");
  r.textContent = NAV_CHIP_STYLE;
  document.head.appendChild(r);
  let l = document.createElement("div");
  l.id = "nav-chip";
  l.hidden = true;
  l.setAttribute("role", "status");
  l.innerHTML = '<span></span><button type="button">Hủy</button>';
  document.body.appendChild(l);
  l.querySelector("button").onclick = () => v("Đã hủy tìm đường");
  for (let $ of ["pointerdown", "pointerup", "touchstart", "touchend"])
    l.addEventListener($, (M) => M.stopPropagation());
  let d = null,
    s = null,
    p = 0,
    h = [],
    g = 0,
    u = 0,
    c = null,
    m = 0,
    f = 0,
    w = 0,
    x = ($) => {
      l.querySelector("span").textContent = $;
      l.hidden = !d;
    },
    b = ($) =>
      String($ || "")
        .normalize("NFC")
        .trim()
        .toLowerCase();
  function v($) {
    d = null;
    s = null;
    h = [];
    l.hidden = true;
    if ($) {
      toast?.($);
    }
  }
  function y($) {
    let M = getState();
    return M
      ? ag(M.player.map, $.map)
        ? ((d = $),
          (s = null),
          (p = 0),
          (h = []),
          (u = 0),
          (w = 0),
          (f = Date.now()),
          x(`Tìm đường tới ${$.label || ""}`),
          T(),
          true)
        : (toast?.(`Không tìm được đường tới ${$.label || "bản đồ đó"}`), false)
      : false;
  }
  function k($, M, E) {
    let S = null,
      P = 1 / 0;
    for (let q of getNpcs()) {
      if (q.player || q.mon || b(readable(q.name)) !== b($)) continue;
      let N = Math.hypot(q.x - M, q.y - E);
      if (N < P) {
        P = N;
        S = q;
      }
    }
    if (S && P < 40) return S;
    for (let q of getNpcs()) {
      if (q.player || q.mon) continue;
      let N = Math.hypot(q.x - M, q.y - E);
      if (N < P) {
        P = N;
        S = q;
      }
    }
    return S && P < 4 ? S : null;
  }
  function C($, M, E, S) {
    if (!((u && S - u < 1500) || (u && S - m < 4e3))) {
      u = S;
      travel($, M, E);
    }
  }
  function T() {
    let $ = getState();
    if (!d || !$) return;
    let player = $.player,
      E = Date.now();
    if (player.dead) {
      v("Trọng thương: dừng tìm đường");
      return;
    }
    if (E - f > 600000) {
      v("Tìm đường quá lâu, đã dừng");
      return;
    }
    if (!c || Math.hypot(c[0] - player.x, c[1] - player.y) > 0.5) {
      c = [player.x, player.y];
      m = E;
    }
    if ($.dialog) {
      let dialog = $.dialog;
      if (g === dialog.id) return;
      g = dialog.id;
      if (dialog.kind === "talk") {
        send("choose", {
          dialog: dialog.id,
          option: 0,
        });
        return;
      }
      if (!h.length) return;
      let X = h.shift() - 1;
      if (X < 0 || X >= (dialog.options?.length || 0)) {
        v("Không chọn được đường đi trong hội thoại");
        return;
      }
      send("choose", {
        dialog: dialog.id,
        option: X,
      });
      return;
    }
    if (player.map !== p)
      if (((p = player.map), (u = 0), (h = []), (w = 0), player.map === d.map))
        s = null;
      else {
        let Q = ag(player.map, d.map);
        if (!Q?.length) {
          v(`Không tìm được đường từ đây tới ${d.label || ""}`);
          return;
        }
        s = Q[0];
      }
    if (!s) {
      if (d.x == null) {
        let label = d.label;
        v();
        toast?.(`Đã tới ${label || "nơi cần đến"}`);
        return;
      }
      let Q = d.npc ? k(d.npc, d.x, d.y) : null;
      x(`Đi tới ${d.label || d.npc || ""}`);
      if (d.npc && !Q) {
        if (Math.hypot(d.x - player.x, d.y - player.y) > 12) {
          w = 0;
          C(d.x, d.y, null, E);
        } else {
          w ||= E;
          if (E - w >= 1e4) {
            v(`Không tìm thấy ${d.npc} tại điểm đến`);
          }
        }
        return;
      }
      travel(d.x, d.y, Q?.idx);
      v();
      return;
    }
    let [, S, P, q] = s,
      [N, D, V] = q.reduce((Q, X) =>
        Math.hypot(X[1] - player.x, X[2] - player.y) <
        Math.hypot(Q[1] - player.x, Q[2] - player.y)
          ? X
          : Q,
      );
    if (P === 3) {
      x(`Đi qua cổng tới bản đồ ${S}`);
      C(D, V, null, E);
      return;
    }
    let ft = k(N, D, V);
    x(`Gặp ${N}`);
    if (!ft) {
      C(D, V, null, E);
      return;
    }
    if (!h.length || E - u > 8e3) {
      h = [...x5(s, player.faction || 0)];
    }
    if (Math.hypot(ft.x - player.x, ft.y - player.y) < p5) {
      if (E - u > 3e3) {
        u = E;
        send("talk", {
          target: ft.idx,
        });
      }
    } else {
      C(ft.x, ft.y, ft.idx, E);
    }
  }
  return {
    go: y,
    cancel: ($) => d && v($),
    tick: T,
    active: () => !!d,
  };
}
export { createNavigationIndicator };
