import { Pi, Fo, d1, Cs } from "/src/ui/item-panels.js";
import {
  UI_ORIG_MINIMAP_BASE,
  Ld,
  o1,
  Sv,
  xh,
  Bd,
  Nd,
} from "/src/ui/area-map.js";
import { Wr } from "/src/engine/bow-animation.js";
function createMinimap({
  canvas,
  root,
  getState,
  redraw,
  mapIndex = () => null,
  text = (p) => p,
  toast = () => {},
  travel = () => {},
  navigate = () => {},
  zoomBy = () => {},
}) {
  let h = (j) => {
      let image = new Image();
      image.src = UI_ORIG_MINIMAP_BASE + j + ".png";
      return image;
    },
    g = null,
    u = null,
    c = 0,
    m = 0,
    f = 0,
    w = null,
    x = false,
    b = null,
    v = null,
    y = null,
    k = null,
    C = 0,
    T = null,
    $ = false,
    M = () =>
      root.classList.contains("mm-rect") || root.classList.contains("mm-round"),
    E = 0,
    S = (j) => mapIndex()?.[j]?.mm,
    P = (j) => mapIndex()?.[j]?.marks || null,
    q = () => k?.map ?? getState()?.player.map,
    N = (j) => {
      let F = canvas.getBoundingClientRect(),
        J = canvas.width / F.width,
        _ = ((j.clientX - F.left) * J - y.ox) / y.scale,
        et = ((j.clientY - F.top) * J - y.oy) / y.scale;
      return {
        x: Math.round((_ - 16) / 32),
        y: Math.round((et - 8) / 16),
        sx: _,
        sy: et,
      };
    },
    D = (j) => `${Math.floor(j.x / 8)}/${Math.floor(j.y / 16)}`,
    V = () => root.querySelector(".mm-flagpos");
  function ft() {
    let j = x ? v : b,
      F = V();
    if (F) {
      F.textContent = j ? D(j) : x ? "-/-" : "";
      F.hidden = !j && !x;
    }
  }
  function Q(j) {
    x = j;
    root.querySelector('[data-mm="locate"]')?.classList.toggle("on", j);
    if (!j) {
      v = null;
    }
    ft();
  }
  function X(j) {
    let F = S(q()),
      J = P(q());
    if (!F || !J) return null;
    let _ = (j.sx - F.x0) / 16,
      et = (j.sy - F.y0) / 16;
    return (
      J.g.find(
        (O) =>
          Math.abs(O[0] - _) < Ld &&
          Math.abs(O[1] - et) < Ld &&
          mapIndex()?.[O[2]],
      ) || null
    );
  }
  function lt(j) {
    let F = S(q()),
      J = P(q());
    if (!F || !J) return null;
    let _ = (j.sx - F.x0) / 16,
      et = (j.sy - F.y0) / 16;
    return (
      J.t.find((O) => Math.abs(O[0] - _) < Ld && Math.abs(O[1] - et) < Ld) ||
      null
    );
  }
  let jt = () => {
    if (k) {
      k = null;
      c = m = f = 0;
      redraw();
    }
  };
  function _t(j) {
    let [, , F, J, _] = j,
      et = mapIndex()?.[F],
      O = et?.hd,
      ct = et?.mm;
    if (!et) return;
    if (F === getState()?.player.map) {
      jt();
      return;
    }
    let yt = Wr(F, O),
      image = new Image(),
      tt = O
        ? {
            x0: O.x0,
            y0: O.y0,
            scale: yt.at(-1).scale,
          }
        : ct
          ? {
              x0: ct.x0,
              y0: ct.y0,
              scale: ct.scale,
            }
          : null;
    if (tt) {
      image.onload = () => {
        k = {
          map: F,
          name: text(et.name || ""),
          image,
          layer: tt,
          cx: (ct?.x0 ?? tt.x0) + J * 16,
          cy: (ct?.y0 ?? tt.y0) + _ * 16,
        };
        c = m = f = 0;
        Q(false);
        redraw();
      };
      image.src = O ? yt.at(-1).src : `/assets/maps/${F}_mm.jpg`;
    }
  }
  function st() {
    if ($) return;
    $ = true;
    g = h("flag-0");
    u = h("arrow-0");
    let j = root.querySelector(".mm-wrap");
    j.insertAdjacentHTML(
      "beforeend",
      '<div class="mm-flagpos" hidden></div>' +
        [
          ["up", 0, -1, "Kéo bản đồ lên"],
          ["right", 1, 0, "Kéo bản đồ qua phải"],
          ["down", 0, 1, "Kéo bản đồ xuống"],
          ["left", -1, 0, "Kéo bản đồ qua trái"],
        ]
          .map(
            ([L, K, kt, Bt]) =>
              `<button type="button" class="mm-arrow mm-a-${L}" data-dx="${K}" data-dy="${kt}" title="${Bt}" aria-label="${Bt}" style="--a:url(${UI_ORIG_MINIMAP_BASE}${L}-0.png);--h:url(${UI_ORIG_MINIMAP_BASE}${L}-1.png);--d:url(${UI_ORIG_MINIMAP_BASE}${L}-2.png)"></button>`,
          )
          .join(""),
    );
    j.addEventListener("pointerdown", (L) => {
      let K = L.target.closest(".mm-arrow");
      if (!K) return;
      L.stopPropagation();
      clearInterval(C);
      f = 0;
      let kt = Number(K.dataset.dx),
        Bt = Number(K.dataset.dy),
        Nt = () => {
          c += kt * o1 * 16;
          m += Bt * o1 * 16;
          redraw();
        };
      Nt();
      C = setInterval(Nt, Sv);
      let ht = () => {
        clearInterval(C);
        removeEventListener("pointerup", ht);
        removeEventListener("pointercancel", ht);
        if (!k) {
          f = performance.now() + xh;
        }
      };
      addEventListener("pointerup", ht);
      addEventListener("pointercancel", ht);
    });
    canvas.addEventListener("contextmenu", (L) => {
      if (M()) {
        L.preventDefault();
      }
    });
    canvas.style.touchAction = "none";
    let F = new Map(),
      J = null,
      _ = () => {
        let [L, K] = [...F.values()];
        return L && K ? Math.hypot(L.x - K.x, L.y - K.y) : 0;
      };
    canvas.addEventListener("pointerdown", (L) => {
      if (!M() || !y) return;
      let K = L.pointerType === "touch" || L.pointerType === "pen";
      if (!(!K && L.button !== 2)) {
        L.stopPropagation();
        f = 0;
        if (!K) {
          L.preventDefault();
        }
        try {
          canvas.setPointerCapture(L.pointerId);
        } catch {}
        if (
          K &&
          (F.size || (E = 0),
          F.set(L.pointerId, {
            x: L.clientX,
            y: L.clientY,
          }),
          F.size >= 2)
        ) {
          J = {
            distance: _(),
          };
          w = null;
          E = performance.now() + 700;
          return;
        }
        w = {
          x: L.clientX,
          y: L.clientY,
          sx: L.clientX,
          sy: L.clientY,
          k: canvas.width / canvas.getBoundingClientRect().width / y.scale,
          touch: K,
          moved: false,
          id: L.pointerId,
        };
      }
    });
    canvas.addEventListener("pointermove", (L) => {
      if (!M() || !y) return;
      if (F.has(L.pointerId)) {
        F.set(L.pointerId, {
          x: L.clientX,
          y: L.clientY,
        });
      }
      if (J) {
        if (F.size < 2) return;
        let ht = _(),
          Kt = ht / Math.max(1, J.distance);
        if (Kt >= 1.2 || Kt <= 0.8333333333333334) {
          zoomBy(Kt > 1 ? 1 : -1);
          J.distance = ht;
        }
        E = performance.now() + 700;
        if (L.cancelable) {
          L.preventDefault();
        }
        L.stopPropagation();
        return;
      }
      if (w && w.id === L.pointerId) {
        if (
          w.touch &&
          !w.moved &&
          Math.hypot(L.clientX - w.sx, L.clientY - w.sy) < 6
        )
          return;
        w.moved = true;
        c -= (L.clientX - w.x) * w.k;
        m -= (L.clientY - w.y) * w.k;
        w.x = L.clientX;
        w.y = L.clientY;
        if (w.touch) {
          E = performance.now() + 700;
        }
        if (L.cancelable) {
          L.preventDefault();
        }
        L.stopPropagation();
        redraw();
        return;
      }
      let K = N(L);
      if (x) {
        v = K;
        ft();
        redraw();
      }
      let kt = X(K),
        Bt = !kt && lt(K),
        Nt = Bt
          ? text(Bt[2])
          : kt
            ? `Xem bản đồ ${text(mapIndex()?.[kt[2]]?.name || "")}`
            : ot;
      canvas.style.cursor = kt ? "pointer" : x ? "crosshair" : "";
      if (canvas.title !== Nt) {
        canvas.title = Nt;
      }
    });
    canvas.addEventListener("pointerleave", () => {
      if (x && v && !w && !J) {
        v = null;
        ft();
        redraw();
      }
    });
    let et = (L) => {
      if (F.has(L.pointerId)) {
        F.delete(L.pointerId);
        if (F.size) return;
        let K = J || w?.moved || L.type === "pointercancel";
        J = null;
        w = null;
        if (K) {
          E = performance.now() + 700;
          if (!k) {
            f = performance.now() + xh;
          }
          redraw();
        }
        return;
      }
      if (!(!w || w.id !== L.pointerId)) {
        w = null;
        if (!k) {
          if (L.ctrlKey) {
            f = performance.now() + xh;
          } else {
            c = m = 0;
            redraw();
          }
        }
      }
    };
    canvas.addEventListener("pointerup", et);
    canvas.addEventListener("pointercancel", et);
    document.addEventListener(
      "pointerdown",
      (L) => {
        if (!root.contains(L.target)) {
          root.classList.remove("mm-tools-open", "mm-coords-open");
          root
            .querySelector(".mm-tools-toggle")
            ?.setAttribute("aria-expanded", "false");
          if (
            document.documentElement.dataset.layout !== "desktop" &&
            root.classList.contains("mm-large")
          ) {
            A(false, root.querySelector('[data-mm="large"]'));
          }
          if (T && !T.hidden) {
            T.hidden = true;
            b = null;
            ft();
            redraw();
          }
          jt();
        }
      },
      true,
    );
    addEventListener(
      "keydown",
      (L) => {
        if (L.key === "Escape") {
          if (T && !T.hidden) {
            T.hidden = true;
            root.classList.remove("mm-coords-open");
          } else {
            jt();
          }
        }
      },
      true,
    );
    root
      .querySelector(".mm-side")
      .insertAdjacentHTML(
        "beforeend",
        '<button type="button" class="mm-touch-only" data-mm="home" aria-label="Về vị trí nhân vật" title="Về vị trí nhân vật">◎</button><button type="button" class="mm-touch-only" data-mm="zoom-out" aria-label="Thu nhỏ bản đồ" title="Thu nhỏ bản đồ">−</button><button type="button" class="mm-touch-only" data-mm="zoom-in" aria-label="Phóng to bản đồ" title="Phóng to bản đồ">+</button><button type="button" class="mm-touch-only" data-mm="npc" aria-label="Danh sách NPC" title="Danh sách NPC">☰</button>',
      );
    root.insertAdjacentHTML(
      "beforeend",
      '<button type="button" class="mm-tools-toggle" aria-label="Điều khiển bản đồ" aria-expanded="false" title="Điều khiển bản đồ">⋯</button>',
    );
    let O = root.querySelector(".mm-tools-toggle"),
      ct = null,
      yt = 0,
      at = null,
      tt = () => {
        let K =
          document.documentElement.dataset.layout !== "desktop" &&
          (root.classList.contains("mm-tools-open") ||
            root.classList.contains("mm-coords-open") ||
            (root.classList.contains("mm-large") &&
              !root.classList.contains("mm-folded")));
        if (K && !at) {
          root.dataset.hudPortal = "minimap";
          root.__hudHome ||= root.parentNode;
          at = document.createComment("minimap-home");
          root.before(at);
          document.body.append(root);
        } else {
          if (K && at && root.parentNode !== document.body) {
            document.body.append(root);
          } else {
            if (!K && at) {
              delete root.dataset.hudPortal;
              if (root.parentNode === document.body) {
                at.replaceWith(root);
              } else {
                at.remove();
              }
              at = null;
            }
          }
        }
      };
    new MutationObserver(tt).observe(document.body, {
      childList: true,
    });
    new MutationObserver(tt).observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });
    new MutationObserver(tt).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-layout"],
    });
    let Y = () => {
      let L = root.classList.toggle("mm-tools-open");
      O.setAttribute("aria-expanded", String(L));
    };
    addEventListener(
      "pointerdown",
      () => {
        yt = 0;
      },
      true,
    );
    addEventListener(
      "click",
      (L) => {
        if (L.detail !== 0 && performance.now() < yt) {
          yt = 0;
          L.preventDefault();
          L.stopImmediatePropagation();
        }
      },
      true,
    );
    O.addEventListener("pointerdown", (L) => {
      if (L.pointerType === "touch") {
        ct = {
          id: L.pointerId,
          x: L.clientX,
          y: L.clientY,
        };
        try {
          O.setPointerCapture(L.pointerId);
        } catch {}
      }
    });
    O.addEventListener("pointerup", (L) => {
      if (!ct || ct.id !== L.pointerId) return;
      let K = Math.hypot(L.clientX - ct.x, L.clientY - ct.y) < 8;
      ct = null;
      yt = performance.now() + 700;
      L.preventDefault();
      L.stopPropagation();
      if (K) {
        Y();
      }
    });
    O.addEventListener("pointercancel", () => {
      ct = null;
      yt = performance.now() + 700;
    });
    O.addEventListener("click", (L) => {
      L.stopPropagation();
      if (performance.now() < yt) {
        L.preventDefault();
        return;
      }
      Y();
    });
    root.querySelector(".mm-bar")?.addEventListener("click", (L) => {
      if (!L.target.closest("button") && B()) {
        L.preventDefault();
        L.stopPropagation();
      }
    });
    canvas.title =
      document.documentElement.dataset.layout === "desktop"
        ? ot
        : "Chạm để mở rộng bản đồ";
  }
  let ot =
    "Nhấp: đi đến điểm đó · Alt + nhấp: cắm cờ · Giữ chuột phải kéo: xem chỗ khác · Lăn chuột: phóng to / thu nhỏ";
  function xt() {
    if (!T) {
      T = document.createElement("form");
      T.className = "mm-des";
      T.hidden = true;
      T.innerHTML =
        '<label>X <input data-x type="number" inputmode="numeric"></label><label>Y <input data-y type="number" inputmode="numeric"></label><button type="submit">Đi</button>';
      for (let j of [
        "pointerdown",
        "pointerup",
        "mousedown",
        "dblclick",
        "wheel",
        "keydown",
        "keyup",
      ])
        T.addEventListener(j, (F) => F.stopPropagation());
      T.addEventListener("submit", (j) => {
        j.preventDefault();
        let F = Math.round(Number(T.querySelector("[data-x]").value)),
          J = Math.round(Number(T.querySelector("[data-y]").value));
        if (!(F > 0 && J > 0)) {
          toast("Nhập tọa độ X, Y");
          return;
        }
        let _ = {
            x: F * 8 + 4,
            y: J * 16 + 8,
          },
          et = _.x * 32 + 16,
          O = _.y * 16 + 8,
          ct = getState()?.player.map,
          yt = mapIndex()?.[ct]?.hd || mapIndex()?.[ct]?.mm;
        if (
          yt &&
          (et < yt.x0 ||
            O < yt.y0 ||
            et > yt.x0 + yt.w * yt.scale ||
            O > yt.y0 + yt.h * yt.scale)
        ) {
          toast("Tọa độ nằm ngoài bản đồ");
          return;
        }
        T.hidden = true;
        root.classList.remove("mm-coords-open");
        b = _;
        Q(false);
        ft();
        travel(_.x, _.y);
        redraw();
      });
      root.querySelector(".mm-wrap").append(T);
    }
    T.hidden = !T.hidden;
    root.classList.toggle("mm-coords-open", !T.hidden);
    if (!T.hidden) {
      let j = b || getState()?.player,
        F = T.querySelector("[data-x]");
      if (j) {
        F.value = Math.floor(j.x / 8);
        T.querySelector("[data-y]").value = Math.floor(j.y / 16);
      }
      F.focus();
      F.select();
    }
  }
  function I() {
    if (!root.classList.contains("mm-folded")) return;
    root.classList.remove("mm-folded");
    let j = root.querySelector('[data-mm="fold"]');
    j.title = "Ẩn bản đồ nhỏ";
    j.setAttribute("aria-label", j.title);
    try {
      localStorage.setItem("jx2web.mm.folded", "");
    } catch {}
  }
  function A(j, F) {
    if (j && document.documentElement.dataset.layout !== "desktop") {
      I();
    }
    root.classList.toggle("mm-large", j);
    if (document.documentElement.dataset.layout !== "desktop") {
      canvas.title = j
        ? "Chạm: đi đến điểm đó · Kéo: xem bản đồ · Chụm hai ngón: thu/phóng"
        : "Chạm để mở rộng bản đồ";
    }
    if (j ? "small" : null)
      for (let [_, et] of [
        ["--a", 0],
        ["--h", 2],
        ["--d", 1],
      ])
        ((F.dataset[_.slice(2)] ||= F.style.getPropertyValue(_)),
          F.style.setProperty(
            _,
            `url(${UI_ORIG_MINIMAP_BASE}small-${et}.png)`,
          ));
    else
      for (let _ of ["--a", "--h", "--d"])
        F.dataset[_.slice(2)] && F.style.setProperty(_, F.dataset[_.slice(2)]);
    F.title = j ? "Thu nhỏ bản đồ" : "Phóng lớn bản đồ";
    F.setAttribute("aria-label", F.title);
    try {
      localStorage.setItem("jx2web.mm.large", j ? "1" : "");
    } catch {}
    c = m = f = 0;
    redraw();
  }
  function B() {
    return document.documentElement.dataset.layout === "desktop" ||
      (root.classList.contains("mm-large") &&
        !root.classList.contains("mm-folded"))
      ? false
      : (A(true, root.querySelector('[data-mm="large"]')), true);
  }
  return {
    on() {
      let j = M();
      if (j && !$) {
        st();
        try {
          if (localStorage.getItem("jx2web.mm.large")) {
            A(true, root.querySelector('[data-mm="large"]'));
          }
        } catch {}
      }
      return j;
    },
    previewed: () => k,
    mapChanged() {
      b = null;
      k = null;
      c = m = f = 0;
      if ($) {
        Q(false);
        ft();
      }
    },
    center(j, F, J, _, et) {
      if (f && performance.now() > f) {
        c = m = f = 0;
      }
      let O = canvas.width / 2 / J,
        ct = canvas.height / 2 / J,
        yt = et.x0 + _.naturalWidth * et.scale,
        at = et.y0 + _.naturalHeight * et.scale,
        tt = k ? k.cx : j,
        Y = k ? k.cy : F,
        L = Bd(tt + c, O, et.x0, yt),
        K = Bd(Y + m, ct, et.y0, at);
      c = L - Bd(tt, O, et.x0, yt);
      m = K - Bd(Y, ct, et.y0, at);
      return [L, K];
    },
    drawDots(j, F, J, _) {
      y = {
        ox: F,
        oy: J,
        scale: _,
      };
      let et = S(q()),
        O = P(q());
      if (!(!et || !O))
        for (let [ct, yt, at] of O.p)
          Nd(
            j,
            at ? "yellow" : "red",
            F + (et.x0 + ct * 16) * _,
            J + (et.y0 + yt * 16) * _,
            3,
          );
    },
    drawLabels(j, F, J, _) {
      let et = S(q()),
        O = P(q());
      if (!et || !O?.t.length) return false;
      j.font =
        '600 21px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
      j.textAlign = "center";
      j.textBaseline = "middle";
      j.lineWidth = 4;
      j.strokeStyle = "rgba(0,0,0,.85)";
      j.fillStyle = "#ffe14d";
      let width = canvas.width,
        height = canvas.height,
        at = [],
        tt = [];
      for (let [Y, L, K] of O.t) {
        let kt = F + (et.x0 + Y * 16) * _,
          Bt = J + (et.y0 + L * 16) * _;
        if (!(kt < 0 || Bt < 0 || kt > width || Bt > height)) {
          at.push([
            (kt - width / 2) ** 2 + (Bt - height / 2) ** 2,
            text(K),
            kt,
            Bt,
          ]);
        }
      }
      at.sort((Y, L) => Y[0] - L[0]);
      for (let [, Y, L, K] of at) {
        let kt = j.measureText(Y).width / 2 + 3,
          Bt = Math.min(width - kt, Math.max(kt, L)),
          Nt = Math.min(height - 12, Math.max(12, K)),
          ht = [Bt - kt, Nt - 12, Bt + kt, Nt + 12];
        if (
          !tt.some(
            (Kt) =>
              ht[0] < Kt[2] && ht[2] > Kt[0] && ht[1] < Kt[3] && ht[3] > Kt[1],
          )
        ) {
          tt.push(ht);
          j.strokeText(Y, Bt, Nt);
          j.fillText(Y, Bt, Nt);
        }
      }
      return true;
    },
    drawFlag(j, F, J, _, et, O) {
      let ct = (ht) => [F + ht.sx * _, J + ht.sy * _],
        yt = (ht) =>
          ht.sx === void 0
            ? {
                ...ht,
                sx: ht.x * 32 + 16,
                sy: ht.y * 16 + 8,
              }
            : ht,
        at = (ht) => {
          if (!g?.naturalWidth) return;
          let [Kt, $t] = ct(yt(ht));
          j.drawImage(
            g,
            Kt - 2,
            $t - g.naturalHeight * 2,
            g.naturalWidth * 2,
            g.naturalHeight * 2,
          );
        };
      if (b) {
        at(b);
      }
      if (x && v) {
        at(v);
      }
      if (!b || !u?.naturalWidth) return;
      let tt = getState()?.player;
      if (
        !tt ||
        Math.hypot((b.x - (tt.fx ?? tt.x)) / 8, (b.y - (tt.fy ?? tt.y)) / 16) <=
          1
      )
        return;
      let Y = yt(b),
        L = Math.atan2(Y.sy - O, Y.sx - et),
        [K, kt] = [F + et * _, J + O * _],
        Bt = 44,
        Nt = 56;
      j.save();
      j.translate(K + Math.cos(L) * Bt, kt + Math.sin(L) * Bt);
      j.rotate(L + Math.PI / 2);
      j.drawImage(u, -Nt / 2, -Nt / 2, Nt, Nt);
      j.restore();
    },
    cycle(j) {
      if (!this.on()) return false;
      let F = root.classList.contains("mm-large"),
        J = root.classList.contains("mm-folded"),
        _ = (O) => {
          if (J !== O) {
            root.querySelector('[data-mm="fold"]').click();
          }
        },
        et = root.querySelector('[data-mm="large"]');
      if (j || J) {
        _(false);
        if (F) {
          A(false, et);
        }
      } else {
        if (F) {
          _(true);
        } else {
          A(true, et);
        }
      }
      return true;
    },
    button(j, F) {
      if (j === "home") (I(), (k = null), (c = m = f = 0), Q(false), redraw());
      else if (j === "zoom-in" || j === "zoom-out")
        zoomBy(j === "zoom-in" ? 1 : -1);
      else if (j === "locate") {
        let J = !x;
        b = null;
        Q(J);
        redraw();
      } else
        j === "coords"
          ? xt()
          : j === "large" && A(!root.classList.contains("mm-large"), F);
    },
    click(j) {
      j.stopPropagation();
      if (performance.now() < E) {
        j.preventDefault();
        return;
      }
      if (B() || !y) return;
      let F = N(j);
      if (!k && (x || j.altKey)) {
        b = {
          x: F.x,
          y: F.y,
        };
        Q(false);
        ft();
        travel(F.x, F.y);
        redraw();
        return;
      }
      let J = X(F);
      if (J) {
        _t(J);
        return;
      }
      if (k) {
        let { map, name } = k;
        jt();
        navigate(map, name, F.x, F.y);
        return;
      }
      travel(F.x, F.y);
    },
  };
}
var Ti = (i, n, t) => {
  let e = Pi[`${i},${n},${t}`];
  return e ? Fo(e) : "";
};
if (typeof document !== "undefined") {
  document.addEventListener(
    "error",
    (i) => {
      let target = i.target,
        t =
          target?.tagName === "IMG" &&
          /\/assets\/icons\/hd\/(\w+)\.webp$/.exec(target.src);
      if (t) {
        target.src = `/assets/icons/${t[1]}.png`;
      }
    },
    true,
  );
}
var s1 = 0;
function c1(i, n = performance.now()) {
  if (!(!d1 || n - s1 < 2e3)) {
    s1 = n;
    Cs(
      [...(i?.inventory || []), ...Object.values(i?.equipment || {})].map(
        (t) => (t && typeof t == "object" ? Ti(t.g, t.d, t.p) : ""),
      ),
    );
  }
}
var to = (i) =>
  `/assets/skill/${encodeURIComponent(i?.s?.icon || i?.icon || i?.id)}.webp`;
var escapeHtml = (i) =>
  String(i).replace(
    /[&<>"']/g,
    (n) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[n],
  );
var AUTO_ACTIONS = [
  ["autoBuff", "Auto buff · Bật / tắt", ""],
  ["autoCombat", "Auto chiến đấu · Bật / tắt", ""],
  ["autoDungeon", "Auto vượt ải · Bật / tắt", ""],
  ["autoSumon", "Auto sư môn · Bật / tắt", ""],
];
export { AUTO_ACTIONS, escapeHtml, to, Ti, createMinimap, c1 };
