import {
  o0,
  qs,
  $r,
  oc,
  Wb,
  Wk,
  i0,
  Ib,
} from "/src/automation/entitlements.js";
function createTreeFarming({
  send,
  text = String,
  toast = () => {},
  onLimit = () => {},
  now = Date.now,
}) {
  let a = "",
    r = false,
    l = null,
    d = false,
    s = "",
    p = 0,
    h = "",
    g = 0,
    u = [],
    c = new Map(),
    m = new Set(),
    f = (C) => o0(C, text);
  function w(C) {
    s = C;
    if (!m.has(C)) {
      m.add(C);
      toast(C);
    }
  }
  function x() {
    l = null;
    u = [];
    c.clear();
    m.clear();
    h = "";
    g = 0;
    d = false;
    p = 0;
    s = "";
  }
  function b(C, T, $ = l) {
    try {
      Promise.resolve(send(C, T)).catch(() => {
        if ($ && l === $) {
          c.set($.kind, now() + 1e4);
          l = null;
          w("Chưa thực hiện được thao tác trồng cây, sẽ thử lại");
        }
      });
    } catch {
      if ($) {
        c.set($.kind, now() + 1e4);
      }
      l = null;
      w("Chưa thực hiện được thao tác trồng cây, sẽ thử lại");
    }
  }
  function v(C, T, $, M) {
    l = {
      kind: T,
      action: $,
      target: M,
      loot: $ === "loot",
      until: now() + 1e4,
      oldDialog: C.dialog?.id,
      lastDialog: "",
      beforeWater: qs(C, [2, 0, 351]),
      beforeItem: qs(C, $r[T].item),
      position: (C.npcs || []).find((E) => E.idx === M),
      beforeFruit: new Set(
        (C.npcs || [])
          .filter((E) => f(E.name) === "Túi trái cây")
          .map((E) => E.idx),
      ),
    };
    if ($ === "plant" || $ === "fire") {
      b("item", {
        item: M,
      });
    } else {
      b("talk", {
        target: M,
      });
    }
  }
  function y(C = 1500) {
    if (l) {
      c.set(l.kind, Math.max(c.get(l.kind) || 0, now() + C));
    }
    l = null;
  }
  function k(C) {
    let dialog = C.dialog,
      $ = l;
    if (!dialog || !$ || dialog.id === $.oldDialog) return false;
    if (dialog.id === $.lastDialog) return true;
    let M = f(dialog.npc),
      E = f(dialog.msg),
      S = dialog.options || [];
    if (
      (M &&
        oc(
          {
            name: dialog.npc,
            map: C.player.map,
          },
          C.player,
          text,
        ) !== $.kind &&
        !($.loot && M === "Túi trái cây")) ||
      (!M &&
        !/trồng|tưới|nhổ|hái|Bát Nhã|Lộ Thủy|giới hạn|cấp|hành trang|linh khí|môn phái/i.test(
          E,
        ) &&
        Wb(
          S,
          $.action === "fire"
            ? "fire"
            : $.action === "plant"
              ? "plant"
              : "tree",
          text,
        ) < 0)
    )
      return (y(5e3), false);
    $.lastDialog = dialog.id;
    $.until = now() + 1e4;
    if (dialog.kind === "talk" || !S.length) {
      if ($.action === "plant" && /ngày mai|ngay mai|giới hạn hôm nay/i.test(E))
        return (
          b(
            dialog.kind === "talk" ? "choose" : "dismissDialog",
            dialog.kind === "talk"
              ? {
                  dialog: dialog.id,
                  option: 0,
                }
              : {
                  dialog: dialog.id,
                },
          ),
          y(3e5),
          onLimit(`${$r[$.kind].label}: ${E}`),
          true
        );
      let V = Wk(E);
      if (V > 0) {
        c.set($.kind, now() + Math.min(V, 86400) * 1e3 + 250);
      } else {
        if (
          /không đủ|không có Lộ Thủy|không thể|đã trồng.*cây rồi|ngày mai|ngay mai|giới hạn hôm nay/i.test(
            E,
          )
        ) {
          c.set($.kind, now() + 3e5);
          w(`${$r[$.kind].label}: ${E}`);
        }
      }
      $.action = "ack";
      if (dialog.kind === "talk") {
        b("choose", {
          dialog: dialog.id,
          option: 0,
        });
      } else {
        b("dismissDialog", {
          dialog: dialog.id,
        });
      }
      return true;
    }
    let P =
        $.action === "plant" ? "plant" : $.action === "fire" ? "fire" : "tree",
      q = Wb(S, P, text);
    if (q < 0)
      return (
        y(3e4),
        w("Menu trồng cây chưa nhận diện được; hãy kiểm tra đối thoại"),
        false
      );
    let N = f(S[q]),
      D = /cần\s*(\d+)\s*phần Lộ Thủy/i.exec(N);
    if (D && qs(C, [2, 0, 351]) < Number(D[1])) {
      w(`Thiếu Lộ Thủy để tưới ${$r[$.kind].label}`);
      let V = S.findIndex((ft) => /^Sau này/i.test(f(ft)));
      if (V >= 0) {
        b("choose", {
          dialog: dialog.id,
          option: V,
        });
      }
      y(1e4);
      return true;
    }
    $.action = /^Tưới nước/i.test(N) ? "water" : P === "tree" ? "harvest" : P;
    $.harvesting = $.action === "harvest";
    b("choose", {
      dialog: dialog.id,
      option: q,
    });
    return true;
  }
  return {
    busy: () => d,
    status: () => s,
    tick(C, T, { paused = false, blocked = false, allowPlant = true } = {}) {
      d = false;
      let S = C?.player,
        P = S ? `${f(S.name)}|${S.map}` : "";
      if (P !== a || !!T.on !== r) {
        x();
        a = P;
        r = !!T.on;
      }
      if (!S || S.dead || !T.on) return ((l = null), false);
      if (l && (!T[l.kind] || (l.loot && T.fruit === false))) {
        l = null;
      }
      if (paused || blocked) return false;
      let q = (C.npcs || [])
        .map((V) => ({
          n: V,
          kind: oc(V, S, text),
        }))
        .filter((V) => V.kind && T[V.kind]);
      if (!T.big || T.fruit === false) {
        u = [];
      }
      d = !!(l || q.length || u.length);
      let N = (S.guages || []).filter((V) =>
          /^(?:Tưới cây|Thu hoạch)$/i.test(f(V.title)),
        ),
        D = JSON.stringify([C.time, N]);
      if (D !== h) {
        h = D;
        g = N.length
          ? now() + Math.max(...N.map((V) => Number(V.left) || 0)) * 1e3
          : 0;
      }
      if (l) {
        if (now() >= l.until)
          return (
            y(5e3),
            w("Đang chờ xác nhận cây; sẽ kiểm tra lại trạng thái"),
            true
          );
        if (C.dialog) return k(C);
        let V = l,
          ft = V.action === "water" && !q.some((X) => X.n.idx === V.target);
        if (
          V.action === "ack" ||
          (V.action === "plant" && q.some((X) => X.kind === V.kind)) ||
          (V.action === "water" &&
            (ft || qs(C, [2, 0, 351]) < V.beforeWater)) ||
          (V.action === "harvest" && !q.some((X) => X.n.idx === V.target)) ||
          (V.action === "loot" &&
            !(C.npcs || []).some(
              (X) => X.idx === V.target && X.talkable !== false,
            )) ||
          (V.action === "fire" && qs(C, $r.fire.item) < V.beforeItem)
        ) {
          if (
            V.harvesting &&
            V.kind === "big" &&
            T.fruit !== false &&
            S.level >= 73 &&
            V.position
          ) {
            u = (C.npcs || [])
              .filter(
                (X) =>
                  !V.beforeFruit.has(X.idx) &&
                  f(X.name) === "Túi trái cây" &&
                  X.talkable !== false &&
                  !X.mon &&
                  (X.map == null || X.map === S.map) &&
                  i0(V.position, X) <= 8,
              )
              .map((X) => X.idx);
          }
          y(V.kind === "fire" ? 61e3 : 1500);
        }
        return true;
      }
      if (C.dialog || C.shop) return false;
      for (; u.length;) {
        let V = (C.npcs || []).find(
          (ft) => ft.idx === u[0] && ft.talkable !== false,
        );
        if (!V) {
          u.shift();
          continue;
        }
        return i0(S, V) > 3
          ? T.move === false
            ? ((s = "Đến gần túi trái cây để nhận thưởng"), true)
            : (now() >= p &&
                ((p = now() + 2e3),
                b(
                  "travel",
                  {
                    x: Math.round(V.x),
                    y: Math.round(V.y),
                  },
                  null,
                )),
              true)
          : (u.shift(),
            (s = "Đang nhặt túi trái cây"),
            v(C, "big", "loot", V.idx),
            true);
      }
      if (now() < g) return ((s = "Đang tưới / thu hoạch cây"), true);
      if (q.length) {
        let V = q
          .filter((ft) => now() >= (c.get(ft.kind) || 0))
          .sort((ft, Q) => i0(S, ft.n) - i0(S, Q.n));
        if (V.length) {
          let { n, kind } = V[0];
          return i0(S, n) > 3
            ? T.move === false
              ? ((s = "Đến gần cây hoặc bật Tự đến gần cây"), true)
              : (now() >= p &&
                  ((p = now() + 2e3),
                  b(
                    "travel",
                    {
                      x: Math.round(n.x),
                      y: Math.round(n.y),
                    },
                    null,
                  )),
                (s = `Đang đến gần ${$r[kind].label}`),
                true)
            : ((s = `Kiểm tra ${$r[kind].label}`),
              v(C, kind, "inspect", n.idx),
              true);
        }
        s = "Đang chờ cây đến lượt tưới / thu hoạch";
        d = false;
      }
      if (!allowPlant) return false;
      for (let [V, ft] of Object.entries($r)) {
        if (!T[V] || q.some((X) => X.kind === V) || now() < (c.get(V) || 0))
          continue;
        let Q = (C.inventory || []).find((X) => Ib(X, ft.item));
        if (Q) {
          if (S.level < 10 && V !== "fire") {
            w("Cần cấp 10 để trồng cây");
            continue;
          }
          if (qs(C, [2, 0, 351]) < ft.water) {
            w(`Cần ${ft.water} Lộ Thủy để chăm trọn một cây ${ft.label}`);
            continue;
          }
          s = `Đang dùng ${ft.label}`;
          d = true;
          v(C, V, V === "fire" ? "fire" : "plant", Q.idx);
          return true;
        }
      }
      if (!s) {
        s = "Chọn loại cây và chuẩn bị hạt giống, Lộ Thủy trong hành trang";
      }
      return false;
    },
  };
}
var Ob = "Sứ giả môn phái";
var zr = {
  1: 204,
  2: 312,
  3: 303,
  4: 209,
  5: 305,
  6: 219,
  7: 407,
  8: 509,
  9: 152,
  10: 404,
};
var Gh = {
  mons: ["Lưu Manh"],
  maps: [301, 201, 203, 308, 108],
};
var Ik = {
  mons: ["Sói xám"],
  maps: [304, 205, 108],
};
var Tr = (i) => [`Ta muốn gia nhập ${i}`, `Tại hạ muốn gia nhập ${i}`];
export { Tr, Gh, Ik, createTreeFarming, zr, Ob };
