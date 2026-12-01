import {
  BufferGeometry,
  BufferAttribute,
  ShaderMaterial,
  DoubleSide,
  Mesh,
  evaluateSkillCurve,
} from "/src/engine/assets-renderer.js";
function of({
  send,
  getPlayer,
  canMove,
  now = () => performance.now(),
  setTimer = setTimeout,
  clearTimer = clearTimeout,
  gate = () => 0,
  origin = null,
  ahead = null,
  ordered = () => false,
  onWalk = null,
  aim = null,
  resendMs = 0,
  queues = () => false,
}) {
  let c = false,
    m = false,
    f = 0,
    w = null,
    x = null,
    b = -1 / 0,
    v = 0,
    y = false,
    k = false,
    C = false,
    T = null,
    $ = null,
    M = false,
    E = null,
    S = () => {
      if (x !== null) {
        clearTimer(x);
      }
      x = null;
    };
  function P() {
    k = false;
    C = false;
    $ = null;
    if (c) {
      c = false;
      f++;
      w = null;
      b = -1 / 0;
      E = null;
      y = false;
      S();
      if (M) {
        send("stop");
      }
      M = false;
    }
  }
  function q() {
    $ = k ? T : null;
    C = false;
    c = false;
    f++;
    w = null;
    E = null;
    M = false;
    y = false;
    S();
  }
  function N() {
    if (!c || m || !w || x !== null) return;
    if (!canMove() || w.map !== getPlayer().map) {
      P();
      return;
    }
    let D = Math.max(100 - (now() - b), v - now()),
      V = gate() || 0,
      ft = V > 0 && D <= 0 && (C || (!y && queues()));
    if (!ft && Math.max(D, V) > 0) {
      x = setTimer(
        () => {
          x = null;
          N();
        },
        Math.max(D, V),
      );
      return;
    }
    let { x: Q, y: X, map } = w;
    w = null;
    let jt = getPlayer(),
      _t = f,
      st = ahead ? ahead(jt) : Math.min(12, Math.max(3, (jt.speed || 0) * 0.6)),
      ot = origin?.() || {
        x: jt.fx ?? jt.x,
        y: jt.fy ?? jt.y,
      },
      xt = aim
        ? aim(
            {
              x: Q,
              y: X,
            },
            ot,
            st,
          )
        : {
            x: ot.x + Q * st,
            y: ot.y + X * st,
          };
    b = now();
    E = {
      x: Q,
      y: X,
      at: b,
    };
    if (!xt) return;
    m = !ordered();
    M = true;
    y = ft;
    C = false;
    onWalk?.(xt.x, xt.y, ft);
    let I = () => {
      m = false;
      N();
    };
    Promise.resolve(
      send(
        "move",
        {
          x: xt.x,
          y: xt.y,
        },
        () => c && f === _t && canMove() && getPlayer().map === map,
      ),
    ).then(I, I);
  }
  return {
    stop: P,
    supersede: q,
    get active() {
      return c;
    },
    hold(D) {
      v = Math.max(v, now() + D);
    },
    move(D) {
      if (!canMove()) {
        P();
        return;
      }
      if (!Number.isFinite(D.x) || !Number.isFinite(D.y)) return;
      let V = Math.hypot(D.x, D.y * 2);
      if (V < 0.01) {
        P();
        return;
      }
      let ft = {
        x: D.x / V,
        y: (D.y * 2) / V,
      };
      if (!k || ($ && ft.x * $.x + ft.y * $.y < 0.5)) {
        C = true;
        $ = null;
        S();
      }
      k = true;
      T = ft;
      if (!(
        resendMs &&
        c &&
        !w &&
        E &&
        Math.hypot(ft.x - E.x, ft.y - E.y) < 0.1 &&
        now() - E.at < resendMs
      )) {
        c = true;
        w = {
          ...ft,
          map: getPlayer().map,
        };
        N();
      }
    },
  };
}
var Ah = Object.freeze({
  mode: "manual",
  prio: "hp",
  kindOrder: true,
  rail: "arc",
  drop: 12,
  tapPlayer: "select",
  ally: "lowhp",
  press: "tap",
  pressSlots: {},
  cancel: "both",
  cancelAt: "cluster",
  ring: true,
  moving: "stand",
  charge: "point",
  stick: "float",
  zone: "left",
  wall: true,
  jump: "distance",
  jumpTap: "stick",
  follow: true,
  tapWalk: true,
  aimCam: true,
  pan: "zone",
  back: "smooth",
  aimLine: true,
  oneTapLock: true,
});
var Bh = {
  mode: ["auto", "semi", "manual"],
  prio: ["hp", "hpPct", "near"],
  rail: ["arc", "off"],
  drop: [12, 20, 0],
  tapPlayer: ["select", "menu"],
  ally: ["lowhp", "selected", "self"],
  press: ["tap", "release", "instant"],
  cancel: ["both", "spot", "centre"],
  cancelAt: ["cluster", "top"],
  moving: ["stand", "run"],
  charge: ["point", "hold"],
  stick: ["float", "fixed"],
  zone: ["left", "corner"],
  jump: ["distance", "max"],
  jumpTap: ["stick", "facing", "back"],
  pan: ["zone", "off"],
  back: ["smooth", "snap"],
  aimLine: [true, false],
  oneTapLock: [true, false],
  kindOrder: [true, false],
  ring: [true, false],
  wall: [true, false],
  follow: [true, false],
  tapWalk: [true, false],
  aimCam: [true, false],
};
var rf = 1;
var sf = (i) => `jx2.controls.${i || ""}`;
var Nw = (i) => `jx2.targetMode.${i || ""}`;
function Kd(i) {
  let n = {
    ...Ah,
    pressSlots: {},
  };
  if (!i || typeof i != "object") return n;
  for (let [t, e] of Object.entries(Bh))
    t in i && e.includes(i[t]) && (n[t] = i[t]);
  if (i.pressSlots && typeof i.pressSlots == "object")
    for (let [t, e] of Object.entries(i.pressSlots))
      /^\d{1,2}$/.test(t) &&
        +t < 32 &&
        Bh.press.includes(e) &&
        (n.pressSlots[t] = e);
  return n;
}
function jw(i, n = globalThis.localStorage) {
  let t = null;
  try {
    t = JSON.parse(n?.getItem(sf(i)) || "null");
  } catch {
    t = null;
  }
  if (t && t.v === rf) return Kd(t);
  let e = Kd(t),
    o = null;
  try {
    o = n?.getItem(Nw(i));
  } catch {}
  if (o === "manual") {
    e.mode = "manual";
  }
  return e;
}
function af(i, n, t = globalThis.localStorage) {
  try {
    t?.setItem(
      sf(i),
      JSON.stringify({
        ...Kd(n),
        v: rf,
      }),
    );
    return true;
  } catch {
    return false;
  }
}
function lf({ getName, storage = globalThis.localStorage }) {
  let t = null,
    e = {
      ...Ah,
      pressSlots: {},
    },
    o = new Set(),
    a = () => {
      let r = getName() || "";
      if (r !== t) {
        t = r;
        e = jw(r, storage);
      }
      return e;
    };
  return {
    get(r) {
      return a()[r];
    },
    all() {
      return {
        ...a(),
        pressSlots: {
          ...a().pressSlots,
        },
      };
    },
    set(r, l) {
      a();
      if (r === "pressSlots")
        e = Kd({
          ...e,
          pressSlots: l,
        });
      else if (Bh[r]?.includes(l))
        e = {
          ...e,
          [r]: l,
        };
      else return false;
      af(t, e, storage);
      for (let d of o) d(r, e[r], e);
      return true;
    },
    reset() {
      a();
      e = {
        ...Ah,
        pressSlots: {},
      };
      af(t, e, storage);
      for (let r of o) r("*", null, e);
    },
    onChange(r) {
      o.add(r);
      return () => o.delete(r);
    },
    pressOf(r) {
      let l = a();
      return (r != null && l.pressSlots[String(r)]) || l.press;
    },
  };
}
var Gd = [
  {
    id: "target",
    name: "Mục tiêu",
    rows: [
      {
        k: "mode",
        label: "Chế độ mục tiêu",
        opts: [
          ["auto", "Tự động"],
          ["semi", "Bán tự động"],
          ["manual", "Thủ công"],
        ],
        hint: "Tự động: chạm chiêu tự chọn và chạy tới. Bán tự động: chỉ tự chọn quanh tầm chiêu, không kéo về mục tiêu cũ. Thủ công: chỉ đánh mục tiêu đã chọn, đứng yên; chiêu đặt tại điểm (Bất Động Minh Vương Chú…) rơi xa nhất ngay trước mặt.",
      },
      {
        k: "prio",
        label: "Ưu tiên khi tự chọn",
        opts: [
          ["hp", "Máu thấp nhất"],
          ["hpPct", "Máu thấp nhất %"],
          ["near", "Gần nhất"],
        ],
      },
      {
        k: "kindOrder",
        label: "Người chơi › Triệu hồi › Quái",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
      {
        k: "rail",
        label: "Chân dung kẻ địch",
        opts: [
          ["arc", "Quanh nút đánh"],
          ["off", "Tắt"],
        ],
        hint: "Chạm chân dung để khoá cứng; ✕ trên khung mục tiêu để bỏ.",
      },
      {
        k: "drop",
        label: "Bỏ tự chọn khi cách xa",
        opts: [
          [12, "12 ô"],
          [20, "20 ô"],
          [0, "Không"],
        ],
      },
      {
        k: "tapPlayer",
        label: "Chạm vào người chơi",
        opts: [
          ["select", "Chọn"],
          ["menu", "Mở menu"],
        ],
        hint: "Chọn: chạm người chơi rồi chạm khung mục tiêu để mở menu (Xem thông tin, Tỉ võ, Giao dịch).",
      },
      {
        k: "ally",
        label: "Chiêu hỗ trợ tổ đội",
        opts: [
          ["lowhp", "Đồng đội ít máu"],
          ["selected", "Người đang chọn"],
          ["self", "Bản thân"],
        ],
      },
    ],
  },
  {
    id: "cast",
    name: "Xuất chiêu",
    rows: [
      {
        k: "press",
        label: "Cách bấm chiêu",
        opts: [
          ["tap", "Chạm tự nhắm, kéo ngắm"],
          ["release", "Luôn ngắm, thả để xuất"],
          ["instant", "Xuất ngay khi chạm"],
        ],
        slots: true,
      },
      {
        k: "cancel",
        label: "Cách huỷ chiêu",
        opts: [
          ["both", "Nút Huỷ hoặc kéo xa"],
          ["spot", "Chỉ nút Huỷ"],
          ["centre", "Kéo về tâm nút"],
        ],
      },
      {
        k: "cancelAt",
        label: "Vị trí nút Huỷ",
        opts: [
          ["cluster", "Góc trên cụm chiêu"],
          ["top", "Giữa mép trên"],
        ],
      },
      {
        k: "ring",
        label: "Hiện tầm khi chạm",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
      {
        k: "moving",
        label: "Đang giữ cần, ngoài tầm",
        opts: [
          ["stand", "Không chạy tới"],
          ["run", "Chạy tới"],
        ],
      },
      {
        k: "charge",
        label: "Chiêu lao tới",
        opts: [
          ["point", "Kéo chọn điểm"],
          ["hold", "Giữ để tụ lực"],
        ],
      },
    ],
  },
  {
    id: "move",
    name: "Di chuyển",
    rows: [
      {
        k: "stick",
        label: "Cần di chuyển",
        opts: [
          ["float", "Nổi"],
          ["fixed", "Cố định"],
        ],
      },
      {
        k: "zone",
        label: "Vùng đặt cần",
        opts: [
          ["left", "Nửa trái"],
          ["corner", "Góc trái dưới"],
        ],
      },
      {
        k: "wall",
        label: "Trượt dọc tường",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
      {
        k: "jump",
        label: "Kéo nút khinh công",
        opts: [
          ["distance", "Chọn hướng và khoảng cách"],
          ["max", "Luôn xa nhất"],
        ],
      },
      {
        k: "jumpTap",
        label: "Chạm nhanh khinh công",
        opts: [
          ["stick", "Theo hướng cần"],
          ["facing", "Hướng quay mặt"],
          ["back", "Nhảy lùi"],
        ],
      },
      {
        k: "follow",
        label: "Đánh thường đuổi theo",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
      {
        k: "tapWalk",
        label: "Chạm đất để đi",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
    ],
  },
  {
    id: "camera",
    name: "Camera",
    rows: [
      {
        k: "aimCam",
        label: "Camera theo hướng ngắm",
        opts: [
          [true, "Bật"],
          [false, "Tắt"],
        ],
      },
      {
        k: "pan",
        label: "Vuốt xem xung quanh",
        opts: [
          ["zone", "Nửa trên bên phải"],
          ["off", "Tắt"],
        ],
        hint: "Vuốt ở vùng trống phía trên bên phải; chạm nhanh vẫn chọn hay đi như cũ.",
      },
      {
        k: "back",
        label: "Khi thả tay",
        opts: [
          ["smooth", "Trượt về nhân vật"],
          ["snap", "Về ngay"],
        ],
      },
    ],
  },
];
var Ew = {
  "": "Chung",
  tap: "Chạm",
  release: "Thả",
  instant: "Ngay",
};
function createControlSettings({
  controls,
  getSlots = () => [],
  extra = null,
  onOpenChange = null,
  doc = globalThis.document,
}) {
  let a = doc.createElement("div");
  a.id = "controls-shade";
  a.hidden = true;
  let r = doc.createElement("section");
  r.id = "controls-menu";
  r.className = "lg-glass";
  r.hidden = true;
  r.setAttribute("role", "dialog");
  r.setAttribute("aria-modal", "true");
  r.setAttribute("aria-labelledby", "controls-title");
  r.innerHTML =
    '<div class="lg-head"><span class="lg-title" id="controls-title">Điều khiển</span><button type="button" class="lg-close" aria-label="Đóng">✕</button></div><div class="cm-tabs lg-seg" role="tablist" aria-label="Nhóm cài đặt"></div><div class="cm-rows"></div><div class="cm-foot"><span>Lưu theo nhân vật trên máy này</span><button type="button" class="lg-btn cm-reset">Về mặc định</button></div>';
  doc.body.append(a, r);
  for (let g of [a, r])
    for (let u of [
      "pointerdown",
      "pointerup",
      "touchstart",
      "touchend",
      "mousedown",
      "dblclick",
    ])
      g.addEventListener(u, (c) => c.stopPropagation());
  let l = Gd[0].id,
    d = false,
    s = (g) =>
      String(g).replace(
        /[&<>"]/g,
        (u) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
          })[u],
      );
  function p() {
    let g = controls.all();
    r.querySelector(".cm-tabs").innerHTML = Gd.map(
      (c) =>
        `<button type="button" role="tab" data-tab="${c.id}" class="${c.id === l ? "on" : ""}" aria-selected="${c.id === l}">${s(c.name)}</button>`,
    ).join("");
    let u = Gd.find((c) => c.id === l);
    r.querySelector(".cm-rows").innerHTML =
      u.rows
        .map((c) => {
          let m = `<div class="lg-seg cm-seg" role="group" aria-label="${s(c.label)}">${c.opts.map(([w, x], b) => `<button type="button" data-k="${c.k}" data-i="${b}" class="${g[c.k] === w ? "on" : ""}" aria-pressed="${g[c.k] === w}">${s(x)}</button>`).join("")}</div>`,
            f = "";
          if (c.slots) {
            f = `<button type="button" class="lg-btn cm-slots-toggle" aria-expanded="${d}">Tuỳ từng ô…</button>`;
            if (d) {
              f += `<div class="cm-slots">${
                getSlots()
                  .map(
                    (w) =>
                      `<div class="cm-slot"><span>${w.icon ? `<img src="${s(w.icon)}" alt="">` : ""}${s(w.name || `Ô ${w.slot + 1}`)}</span><div class="lg-seg">${["", "tap", "release", "instant"].map((x) => `<button type="button" data-slot="${w.slot}" data-m="${x}" class="${(g.pressSlots[w.slot] || "") === x ? "on" : ""}">${Ew[x]}</button>`).join("")}</div></div>`,
                  )
                  .join("") ||
                '<p class="cm-hint">Trang phím tắt này chưa có chiêu nào.</p>'
              }</div>`;
            }
          }
          return `<div class="cm-row"><div class="cm-label">${s(c.label)}${c.hint ? `<small>${s(c.hint)}</small>` : ""}</div><div class="cm-ctl">${m}${f}</div></div>`;
        })
        .join("") +
      (l === "camera" && extra ? '<div class="cm-row cm-extra"></div>' : "");
    if (l === "camera" && extra) {
      extra(r.querySelector(".cm-extra"));
    }
  }
  r.addEventListener("click", (g) => {
    g.stopPropagation();
    if (g.target.closest(".lg-close")) return h(false);
    if (g.target.closest(".cm-reset")) {
      controls.reset();
      p();
      return;
    }
    let u = g.target.closest("[data-tab]");
    if (u) {
      l = u.dataset.tab;
      p();
      return;
    }
    if (g.target.closest(".cm-slots-toggle")) {
      d = !d;
      p();
      return;
    }
    let c = g.target.closest("[data-slot]");
    if (c) {
      let w = {
        ...controls.get("pressSlots"),
      };
      if (c.dataset.m) {
        w[c.dataset.slot] = c.dataset.m;
      } else {
        delete w[c.dataset.slot];
      }
      controls.set("pressSlots", w);
      p();
      return;
    }
    let m = g.target.closest("[data-k]");
    if (!m) return;
    let f = Gd.flatMap((w) => w.rows).find((w) => w.k === m.dataset.k);
    controls.set(f.k, f.opts[+m.dataset.i][0]);
    p();
  });
  a.addEventListener("click", (g) => {
    g.stopPropagation();
    h(false);
  });
  doc.addEventListener(
    "keydown",
    (g) => {
      if (!r.hidden && g.key === "Escape") {
        g.stopPropagation();
        h(false);
      }
    },
    true,
  );
  function h(g) {
    r.hidden = a.hidden = !g;
    doc.body.classList.toggle("controls-open", g);
    if (g) {
      p();
      r.querySelector(".lg-close").focus();
    }
    onOpenChange?.(g);
  }
  return {
    open: () => h(true),
    close: () => h(false),
    toggle: () => h(r.hidden),
    get isOpen() {
      return !r.hidden;
    },
    render: p,
  };
}
var Vd = {
  gold: [
    [1, 0.86, 0.48],
    [0.98, 0.7, 0.25],
  ],
  red: [
    [1, 0.6, 0.52],
    [0.95, 0.3, 0.25],
  ],
  cyan: [
    [0.62, 0.95, 1],
    [0.3, 0.8, 0.95],
  ],
  blue: [
    [0.66, 0.88, 1],
    [0.42, 0.7, 0.9],
  ],
};
var Ls = {
  ring: 0,
  band: 1,
  fan: 2,
  lock: 3,
};
var cf = 0.7;
var Hw = `
uniform vec2 uCenter;   // world px: x, ground y
uniform vec2 uExtent;   // half size of the quad, ground px
uniform float uDepth;
varying vec2 vG;        // ground px from the centre
void main() {
  vG = position.xy * uExtent;
  vec2 g = uCenter + vG;
  gl_Position = projectionMatrix * viewMatrix * vec4(g.x, -g.y * 0.5, g.y * 0.5 * uDepth - 0.6, 1.0);
}`;
var qw = `
uniform int uShape;
uniform float uR, uRim, uGlow, uFill, uStrength, uTime;   // radius / length, rim and glow widths (ground px), fill alpha
uniform vec2 uDir;                                         // ground unit direction (band, fan)
uniform float uHalfW, uHalfA, uHead;                       // band half width, fan half angle (rad), arrow head length
uniform vec3 uRimCol, uGlowCol;
varying vec2 vG;
void main() {
  vec3 col = vec3(0.0); float a = 0.0;
  if (uShape == 0 || uShape == 3) {                        // ring / area / lock: thin soft rim, glow fading inward, faint fill
    float r = length(vG) / uR, aa = fwidth(r) * 1.5;
    float rimW = uRim / uR, glowW = uGlow / uR;
    float rim = smoothstep(1.0 + aa, 1.0 - aa * 0.5, r) * smoothstep(1.0 - rimW - aa * 1.5, 1.0 - rimW + aa * 0.5, r);
    float glow = r < 1.0 ? pow(clamp((r - (1.0 - glowW)) / glowW, 0.0, 1.0), 1.8) : 0.0;
    float inside = smoothstep(1.0 + aa, 1.0 - aa, r);
    float halo = r > 1.0 ? exp(-(r - 1.0) / (aa * 3.0 + 0.004)) * 0.25 : 0.0;
    float seg = 1.0;
    if (uShape == 3) { float t = fract((atan(vG.y, vG.x) + uTime * 2.2) * 3.0 / 6.2831853); seg = smoothstep(0.0, 0.08, t) * smoothstep(0.72, 0.64, t); }
    col = uGlowCol * (glow * 0.5 + uFill * inside) + uRimCol * (rim * 0.75 * seg + halo);
    a = glow * 0.5 + uFill * inside + rim * 0.75 * seg + halo;
  } else if (uShape == 1) {                                 // skillshot band: gradient toward the tip, light edges, running chevrons, head
    vec2 q = vec2(dot(vG, uDir), uDir.x * vG.y - uDir.y * vG.x);
    float L = uR, H = uHead, w = uHalfW;
    float ax = fwidth(q.x) * 1.5, ay = fwidth(q.y) * 1.5;
    float body = smoothstep(4.0 - ax, 4.0 + ax, q.x) * smoothstep(L - H + ax, L - H - ax, q.x) * smoothstep(w + ay, w - ay, abs(q.y));
    float t = (q.x - (L - H)) / H, hw = 2.0 * w * (1.0 - t);
    float head = smoothstep(-ax / H, ax / H, t) * smoothstep(1.0 + ax / H, 1.0 - ax / H, t) * smoothstep(hw + ay, hw - ay, abs(q.y));
    float grad = clamp(q.x / L, 0.0, 1.0);
    float edge = body * smoothstep(w - 3.0 - ay, w - ay * 0.5, abs(q.y));
    float c = fract((q.x - abs(q.y) * 0.9 - uTime * 70.0) / 24.0);
    float chev = body * (1.0 - smoothstep(0.0, 0.2, c)) * smoothstep(0.0, 0.02, c);
    col = uGlowCol * body * (0.08 + 0.34 * grad) + uRimCol * (edge * 0.5 + head * 0.7 + chev * (0.3 + 0.45 * grad));
    a = body * (0.08 + 0.34 * grad) + edge * 0.5 + head * 0.7 + chev * (0.3 + 0.45 * grad);
  } else {                                                   // fan: sector fill growing toward the rim, rim arc and side edges
    float len = length(vG), r = len / uR, aa = fwidth(r) * 1.5;
    float ang = abs(atan(uDir.x * vG.y - uDir.y * vG.x, dot(vG, uDir))), aA = fwidth(ang) * 1.5;
    float inA = smoothstep(uHalfA + aA, uHalfA - aA, ang), inR = smoothstep(1.0 + aa, 1.0 - aa, r);
    float rimW = uRim / uR;
    float rim = inA * smoothstep(1.0 + aa, 1.0 - aa * 0.5, r) * smoothstep(1.0 - rimW - aa * 1.5, 1.0 - rimW + aa * 0.5, r);
    float side = len * sin(clamp(abs(ang - uHalfA), 0.0, 1.5)), ps = fwidth(side) * 1.5;
    float edge = inR * smoothstep(uRim + ps, uRim * 0.3, side) * step(ang, uHalfA + aA);
    float fill = inA * inR * (0.04 + 0.30 * r);
    col = uGlowCol * fill + uRimCol * (rim * 0.75 + edge * 0.5);
    a = fill + rim * 0.75 + edge * 0.5;
  }
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0)) * uStrength;   // premultiplied alpha
}`;
var Bs = null;
function Pw() {
  return (
    Bs ||
    ((Bs = new BufferGeometry()),
    Bs.setAttribute(
      "position",
      new BufferAttribute(
        new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]),
        3,
      ),
    ),
    Bs.setIndex([0, 1, 2, 0, 2, 3]),
    Bs)
  );
}
function Rw(i, { R = 0, len = 0, halfW = 0, rim = 0, glow = 0 } = {}) {
  if (i === 1) {
    let l = len + 2 * halfW + 24;
    return [l, l];
  }
  if (i === Ls.fan) {
    let l = R + rim + 24;
    return [l, l];
  }
  let r = R + Math.max(rim, 4) + 24 + glow * 0;
  return [r, r];
}
function pf({ scene, depthScale = 1, strength = () => cf }) {
  let e = new Map();
  function o(r) {
    let l = e.get(r);
    if (l) return l;
    let shaderMaterial = new ShaderMaterial({
      vertexShader: Hw,
      fragmentShader: qw,
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      depthTest: true,
      side: DoubleSide,
      extensions: {
        derivatives: true,
      },
      uniforms: {
        uCenter: {
          value: [0, 0],
        },
        uExtent: {
          value: [1, 1],
        },
        uDepth: {
          value: depthScale,
        },
        uShape: {
          value: 0,
        },
        uR: {
          value: 1,
        },
        uRim: {
          value: 2.5,
        },
        uGlow: {
          value: 20,
        },
        uFill: {
          value: 0,
        },
        uStrength: {
          value: cf,
        },
        uTime: {
          value: 0,
        },
        uDir: {
          value: [1, 0],
        },
        uHalfW: {
          value: 10,
        },
        uHalfA: {
          value: 0.3,
        },
        uHead: {
          value: 18,
        },
        uRimCol: {
          value: Vd.gold[0],
        },
        uGlowCol: {
          value: Vd.gold[1],
        },
      },
    });
    l = new Mesh(Pw(), shaderMaterial);
    l.frustumCulled = false;
    l.renderOrder = -4;
    l.visible = false;
    scene.add(l);
    e.set(r, l);
    return l;
  }
  function a(r, l, d, s, p = {}) {
    let h = o(r),
      uniforms = h.material.uniforms,
      u = Vd[p.color || "gold"] || Vd.gold;
    uniforms.uCenter.value = [d, s];
    uniforms.uShape.value = l;
    uniforms.uR.value = Math.max(1, p.R ?? p.len ?? 1);
    uniforms.uRim.value = p.rim ?? 2.5;
    uniforms.uGlow.value = p.glow ?? 20;
    uniforms.uFill.value = p.fill ?? 0;
    uniforms.uDir.value = p.dir ? [p.dir.x, p.dir.y] : [1, 0];
    uniforms.uHalfW.value = p.halfW ?? 10;
    uniforms.uHalfA.value = p.halfA ?? 0.3;
    uniforms.uHead.value = p.head ?? 18;
    uniforms.uRimCol.value = u[0];
    uniforms.uGlowCol.value = u[1];
    uniforms.uStrength.value = (p.strength ?? 1) * strength();
    uniforms.uExtent.value = Rw(l, {
      R: p.R,
      len: p.len,
      halfW: p.halfW,
      rim: p.rim,
      glow: p.glow,
    });
    h.visible = true;
    return h;
  }
  return {
    ring: (r, l, d, s, p = {}) =>
      a(r, Ls.ring, l, d, {
        ...p,
        R: s,
      }),
    lock: (r, l, d, s, p = {}) =>
      a(r, Ls.lock, l, d, {
        rim: 3,
        glow: 8,
        fill: 0.12,
        ...p,
        R: s,
      }),
    band: (r, l, d, s, p, h = {}) =>
      a(r, Ls.band, l, d, {
        ...h,
        dir: s,
        len: p,
        halfW: h.halfW ?? 10,
        head: Math.min(h.head ?? 22, p * 0.4),
      }),
    fan: (r, l, d, s, p, h, g = {}) =>
      a(r, Ls.fan, l, d, {
        rim: 2.5,
        ...g,
        dir: s,
        R: p,
        halfA: h,
      }),
    hide(r) {
      let l = e.get(r);
      if (l) {
        l.visible = false;
      }
    },
    hideAll() {
      for (let r of e.values()) r.visible = false;
    },
    tick(r) {
      for (let l of e.values())
        l.visible && (l.material.uniforms.uTime.value = r / 1e3);
    },
    get visible() {
      return [...e.entries()].filter(([, r]) => r.visible).map(([r]) => r);
    },
    dispose() {
      for (let r of e.values()) (scene.remove(r), r.material.dispose());
      e.clear();
    },
  };
}
var mf = {
  low: "Trang bị bị trầy xước, cần được sửa chữa!",
  mid: "Trang bị đã bị hỏng, cần được sửa chữa!",
  high: "Trang bị hư hỏng quá nặng, cần được sửa chữa!",
};
var JXWEAR_STYLE = `
#jxwear{position:fixed;top:3px;left:calc(50% + 41px);z-index:13;width:24px;height:24px;border-radius:6px;cursor:default;
  background:rgba(20,16,10,.72);border:1px solid rgba(255,214,120,.45);box-shadow:0 1px 4px rgba(0,0,0,.5);display:none;place-items:center}
#jxwear.on{display:grid}
#jxwear svg{width:16px;height:16px;fill:#ffd23a;filter:drop-shadow(0 0 2px rgba(0,0,0,.8))}
#jxwear.red{border-color:rgba(255,107,91,.7);animation:jxwear-blink 1s steps(2,start) infinite}
#jxwear.red svg{fill:#ff6b5b}
@keyframes jxwear-blink{to{visibility:hidden}}
#jxwear .tip{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);min-width:190px;padding:6px 9px;border:1px solid #c9a24a;border-radius:4px;
  background:rgba(20,16,10,.92);color:#f3e7c4;font:12px/1.4 system-ui;text-align:left;white-space:nowrap;display:none}
#jxwear:hover .tip,#jxwear.open .tip{display:block}
#jxwear .tip b{display:block;color:#ffe066;margin-bottom:2px}
#jxwear .tip .red{color:#ff6b5b}`;
var Fw =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h3l1 2-1 1 2 2 1-1 2 1 3 3-1 1-3-3-1 2-2-2-1 1-1-2-2 1-1-1 2-2L2 3zM9 9l1-1 5 5-1 1z"/></svg>';
function Ow(i) {
  let n = [];
  for (let [t, e] of Object.entries(i || {})) {
    let o = e?.facts?.dur;
    if (!o || !(o[1] > 0)) continue;
    let a = Math.trunc((o[0] * 100) / o[1]);
    if (a <= 15) {
      n.push({
        slot: t,
        name: e.name,
        pct: a,
        cur: o[0],
        max: o[1],
        level: o[0] === 0 ? "high" : a <= 5 ? "mid" : "low",
      });
    }
  }
  return n;
}
function ff({ readable, escape: n }) {
  if (typeof document === "undefined")
    return {
      sync() {},
    };
  let t = document.createElement("style");
  t.textContent = JXWEAR_STYLE;
  document.head.appendChild(t);
  let e = document.createElement("div");
  e.id = "jxwear";
  e.innerHTML = Fw + '<div class="tip"></div>';
  e.addEventListener("click", () => e.classList.toggle("open"));
  document.body.appendChild(e);
  let o = "";
  return {
    sync(a) {
      let r = Ow(a?.equipment),
        l = JSON.stringify(r);
      if (l === o) return;
      o = l;
      e.classList.toggle("on", r.length > 0);
      if (!r.length) {
        e.classList.remove("open");
        return;
      }
      let d = r.some((s) => s.level === "high")
        ? "high"
        : r.some((s) => s.level === "mid")
          ? "mid"
          : "low";
      e.classList.toggle("red", d !== "low");
      e.title = mf[d];
      e.querySelector(".tip").innerHTML =
        `<b>${mf[d]}</b>` +
        r
          .map(
            (s) =>
              `<div class="${s.level === "low" ? "" : "red"}">${n(readable(s.name))}: ${s.cur}/${s.max}</div>`,
          )
          .join("");
    },
  };
}
function yf(
  i = [globalThis.WebGLRenderingContext, globalThis.WebGL2RenderingContext],
) {
  let n = 0,
    weakMap = new WeakMap(),
    e = (c) => {
      let m = weakMap.get(c);
      if (!m) {
        m = {
          unit: 33984,
          units: new Map(),
          renderbuffer: null,
          allocations: new WeakMap(),
          bytes: 0,
        };
        weakMap.set(c, m);
        c.canvas?.addEventListener("webglcontextlost", () => {
          n -= m.bytes;
          m.bytes = 0;
          m.unit = 33984;
          m.units.clear();
          m.renderbuffer = null;
          m.allocations = new WeakMap();
        });
      }
      return m;
    },
    o = (c, m, f, w) => {
      if (!m || !(w >= 0)) return;
      let x = e(c),
        b = x.allocations.get(m);
      if (!b) {
        x.allocations.set(m, (b = new Map()));
      }
      let v = w - (b.get(f) || 0);
      n += v;
      x.bytes += v;
      b.set(f, w);
    },
    a = (c, m) => {
      let f = e(c),
        w = m && f.allocations.get(m);
      if (w) {
        for (let x of w.values()) ((n -= x), (f.bytes -= x));
        f.allocations.delete(m);
      }
      for (let x of f.units.values())
        for (let [b, v] of x) v === m && x.set(b, null);
      if (f.renderbuffer === m) {
        f.renderbuffer = null;
      }
    },
    r = (c) => (c >= 34069 && c <= 34074 ? 34067 : c),
    l = (c, m) => {
      let f = e(c);
      return f.units.get(f.unit)?.get(r(m));
    },
    d = {
      32856: 4,
      35907: 4,
      32849: 4,
      35905: 4,
      33321: 1,
      33323: 2,
      33325: 2,
      33326: 4,
      33327: 4,
      33328: 8,
      34842: 8,
      34843: 8,
      34836: 16,
      34837: 16,
      32854: 2,
      32855: 2,
      36194: 2,
      32857: 4,
      35898: 4,
      35901: 4,
      33189: 2,
      33190: 4,
      35056: 4,
      36012: 4,
      34041: 4,
      6402: 4,
      6409: 1,
      6406: 1,
      6410: 2,
    },
    s = (c, m) =>
      c === 6408 || c === 6407
        ? m === 5126
          ? 16
          : m === 5131 || m === 36193
            ? 8
            : m === 32819 || m === 32820 || m === 33635
              ? 2
              : 4
        : d[c] || 4,
    p = (c) =>
      c
        ? [
            c.videoWidth || c.naturalWidth || c.displayWidth || c.width || 0,
            c.videoHeight ||
              c.naturalHeight ||
              c.displayHeight ||
              c.height ||
              0,
          ]
        : [0, 0],
    h = (c) => (typeof c == "number" ? c : c?.byteLength || 0),
    g = (c, m, f, w, x) => {
      let b = 0;
      for (let v = 0; v < c; v++)
        b += Math.max(1, m >> v) * Math.max(1, f >> v) * w * x;
      return b;
    },
    u = {
      activeTexture(c, m) {
        e(c).unit = m[0];
      },
      bindTexture(c, m) {
        let f = e(c),
          w = f.units.get(f.unit);
        if (!w) {
          f.units.set(f.unit, (w = new Map()));
        }
        w.set(m[0], m[1]);
      },
      bindRenderbuffer(c, m) {
        if (m[0] === 36161) {
          e(c).renderbuffer = m[1];
        }
      },
      texImage2D(c, m) {
        let [f, w] = m.length >= 9 ? [m[3], m[4]] : p(m[5]);
        o(
          c,
          l(c, m[0]),
          `${m[0]}:${m[1]}`,
          f * w * s(m[2], m.length >= 9 ? m[7] : m[4]),
        );
      },
      texImage3D: (c, m) =>
        o(c, l(c, m[0]), `${m[0]}:${m[1]}`, m[3] * m[4] * m[5] * s(m[2], m[8])),
      compressedTexImage2D: (c, m) =>
        o(c, l(c, m[0]), `${m[0]}:${m[1]}`, h(m[6])),
      compressedTexImage3D: (c, m) =>
        o(c, l(c, m[0]), `${m[0]}:${m[1]}`, h(m[7])),
      texStorage2D: (c, m) =>
        o(
          c,
          l(c, m[0]),
          "store",
          g(m[1], m[3], m[4], m[0] === 34067 ? 6 : 1, s(m[2])),
        ),
      texStorage3D: (c, m) =>
        o(c, l(c, m[0]), "store", g(m[1], m[3], m[4], m[5], s(m[2]))),
      generateMipmap(c, m) {
        let f = l(c, m[0]),
          w = f && e(c).allocations.get(f),
          x = w?.get(`${m[0]}:0`);
        if (x) {
          o(c, f, "mips", x / 3);
        }
      },
      renderbufferStorage: (c, m) =>
        o(c, e(c).renderbuffer, "store", m[2] * m[3] * s(m[1])),
      renderbufferStorageMultisample: (c, m) =>
        o(
          c,
          e(c).renderbuffer,
          "store",
          m[3] * m[4] * s(m[2]) * Math.max(1, m[1]),
        ),
      deleteTexture: (c, m) => a(c, m[0]),
      deleteRenderbuffer: (c, m) => a(c, m[0]),
    };
  for (let c of i) {
    let m = c?.prototype;
    if (m)
      for (let [f, w] of Object.entries(u)) {
        let x = m[f];
        if (typeof x != "function" || x.hxWrapped) continue;
        let b = function (...v) {
          let y = x.apply(this, v);
          try {
            w(this, v);
          } catch {}
          return y;
        };
        b.hxWrapped = true;
        m[f] = b;
      }
  }
  return () => n;
}
var zw = `
#hx-col{position:fixed;z-index:13;display:flex;gap:6px;pointer-events:none;font-family:var(--lg-font)}
#hx-col[hidden],#hx-col [hidden]{display:none!important}
/* the Hệ thống sheet and the phone menu sit under this z-index */
body.nav-open #hx-col,body.nav-open #jxwear,body.nav-open #hx-mom,html.hx-menu #hx-col,html.hx-menu #jxwear,html.hx-menu #hx-mom{display:none!important}
#hx-mom{position:fixed;z-index:13}
#hx-mom[hidden],#hx-mom.hx-wait{display:none!important}
.hx-chip{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;gap:6px;height:28px;padding:0 10px;border:1px solid rgba(230,194,122,.45);border-radius:10px;
  background:#1F2124;color:#F2F3F5;font:500 12px/1 var(--lg-font);white-space:nowrap;cursor:default;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.hx-chip b{color:#E6C27A;font-weight:700}
.hx-chip small{color:#B9BDC4;font-size:11px;font-variant-numeric:tabular-nums}
.hx-tip{display:none;position:absolute;left:0;top:calc(100% + 6px);width:max-content;max-width:240px;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:#2B2D31;
  color:#F2F3F5;font:12px/1.45 var(--lg-font);white-space:normal;text-align:left;pointer-events:none}
.hx-tip b{display:block;color:#E6C27A;font-weight:600}
.hx-chip.open .hx-tip{display:block}
@media (hover:hover){.hx-chip:hover .hx-tip{display:block}}
#hx-ping{display:none;color:#7FE09A;font:500 11px/16px var(--lg-font);text-align:center;text-shadow:0 1px 2px #000,0 0 3px #000;white-space:nowrap}
#hx-ping[data-level="ok"]{color:#F2C94C}#hx-ping[data-level="bad"]{color:#FF7A66}
html[data-layout^="phone"] #hx-col{flex-direction:column;gap:4px}
html[data-layout^="phone"] #hx-ping{display:block}
#hx-perf{display:block;position:fixed;z-index:29;left:50%;top:calc(env(safe-area-inset-top, 0px) + 6px);transform:translateX(-50%);
  padding:4px 8px;border-radius:10px;border:1px solid #ffffff20;background:rgba(22,23,26,.88);pointer-events:none;color:#F2F3F5;
  font:600 11px/14px var(--lg-font);font-variant-numeric:tabular-nums;white-space:nowrap}
/* Keep the mobile readout in the lower-left safe area, below the movement controls. */
html:is([data-layout="tablet"],[data-layout^="phone"]) #hx-perf{
  left:calc(var(--sa-l, env(safe-area-inset-left, 0px)) + 6px);top:auto;
  bottom:calc(var(--sa-b, env(safe-area-inset-bottom, 0px)) + 4px);transform:none;
  max-width:calc(100vw - var(--sa-l, 0px) - var(--sa-r, 0px) - 12px);box-sizing:border-box;
}
html:is([data-layout="phone-portrait"],[data-layout="phone-landscape"]) #hx-perf{font-size:9.5px;line-height:12px;padding:3px 6px}
html[data-layout="phone-landscape"] #hx-perf{bottom:4px}
#hx-perf[hidden]{display:none}
#hx-perf [data-level="good"]{color:#7FE09A}#hx-perf [data-level="ok"]{color:#F2C94C}#hx-perf [data-level="bad"]{color:#FF7A66}
body:has(#hx-perf) #hx-ping,body:has(#hx-perf) #minimap :is(#render-fps,#net-ping){display:none!important}
body.nav-open #hx-perf,html.hx-menu #hx-perf,body.nav-open #hx-esc,html.hx-menu #hx-esc{display:none!important}
/* phones: a pill on the HP bar's line, "Sát khí 3"; upright there is room for the number only. An unseen ::after makes it 40 px high for a finger */
html[data-layout^="phone"] #hx-mom{gap:5px;height:22px;padding:0 9px 0 8px;border-radius:11px;background:rgb(22 23 26 / .86);box-shadow:0 1px 3px rgba(0,0,0,.5)}
html[data-layout^="phone"] #hx-mom::after{content:"";position:absolute;inset:-9px -3px}
html[data-layout^="phone"] #hx-mom .hx-l{color:#B9BDC4;font-size:11px}
html[data-layout^="phone"] #hx-mom b{font-size:14px}
html[data-layout^="phone"] #hx-mom .hx-c{display:none}
html[data-layout="phone-landscape"] #hx-mom.hx-at-target{width:28px;height:28px;padding:0;border-radius:50%;background:rgb(22 23 26 / .88)}
html[data-layout="phone-landscape"] #hx-mom.hx-at-target .hx-l{display:none}
html[data-layout="phone-landscape"] #hx-mom.hx-at-target::after{inset:-6px}
@keyframes hx-mom-alert{0%,100%{color:#FF8A78;opacity:1}50%{color:#FFD4CC;opacity:.35}}
#hx-mom.hx-high b{animation:hx-mom-alert .8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){#hx-mom.hx-high b{animation:none;color:#FF8A78}}
html[data-layout="phone-portrait"] #hx-mom{width:24px;height:24px;padding:0;border-radius:50%}
html[data-layout="phone-portrait"] #hx-mom .hx-l{display:none}
html[data-layout="phone-portrait"] #hx-mom::after{inset:-8px}
html[data-layout^="phone"] .hx-tip{left:0;top:calc(100% + 8px);max-width:min(240px,calc(100vw - 80px))}
/* the target frame sideways (placeFrame): after the pill (and Lên cấp), up to the icon row; with no room there, a line of its own under them */
html.hx-tf[data-layout="phone-landscape"] body #hud-root #target-frame { left: var(--hx-tf-l); top: var(--hx-tf-t, 8px); width: var(--hx-tf-w); }
html[data-layout="desktop"] .hx-c{display:none}
/* the alert of client/wear-expiry.js: same rule, the panel colours, and a 40 px target on phones */
#jxwear{background:#1F2124;border-color:rgba(230,194,122,.55);border-radius:8px}
/* the blink hid the whole box, and half of the taps went through it to the map and walked: only the picture blinks now */
#jxwear.red{animation:none}
#jxwear.red svg{animation:jxwear-blink 1s steps(2,start) infinite}
#jxwear.open{z-index:31}   /* its words over the quest tracker */
#hx-mom.open{z-index:31}
#jxwear .tip{min-width:0;width:max-content;max-width:min(280px,calc(100vw - 24px));padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:#2B2D31;color:#F2F3F5;font:12px/1.45 var(--lg-font);white-space:normal}
#jxwear .tip b{color:#E6C27A;font-weight:600}
#jxwear .tip .red{color:#FF8A78}
html[data-layout^="phone"] #jxwear{left:var(--hx-wear-l,calc(50% + 41px));top:var(--hx-wear-t,3px);width:40px;height:40px;border-radius:10px}
html[data-layout^="phone"] #jxwear svg{width:22px;height:22px}
html[data-layout="phone-portrait"] #jxwear .tip{left:auto;right:-40px;transform:none}
html[data-layout="phone-landscape"] #jxwear .tip{left:0;transform:none}
/* Hệ thống rows: a switch at the row's end */
header nav > .hx-opt{position:relative;padding-right:60px!important}
header nav > .hx-opt::after{content:'';position:absolute;right:14px;top:50%;width:34px;height:20px;margin-top:-10px;border-radius:10px;background:#34373C}
header nav > .hx-opt::before{content:'';position:absolute;z-index:1;right:30px;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:#B9BDC4}
header nav > .hx-opt[aria-pressed="true"]::after{background:#E6C27A}
header nav > .hx-opt[aria-pressed="true"]::before{right:16px;background:#26272A}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #fps-show{border-radius:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #hx-opt-near{order:24!important;border-top:0!important;border-radius:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #hx-opt-names{order:25!important;border-top:0!important;border-radius:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #hx-opt-lifebars{order:26!important;border-top:0!important;border-radius:0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #hx-opt-enh{order:27!important;border-top:0!important;border-radius:0 0 12px 12px!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #nav-controls{border-radius:12px 12px 0 0!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body.nav-open header nav > #hx-opt-trade{order:42!important;border-top:0!important;border-radius:0 0 12px 12px!important}
/* the "+N" of an item icon: off with Hiện cường hóa, else the original's colours (0x692715: up to 5 white, up to 10 purple, then gold) */
html.hx-no-enh .jx-slot .enh{display:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg .jx-slot .enh.enh-1,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body :is(#fchar,#fbag,#fbag-ext) .jx-slot .enh.enh-1{color:#FFFFFF!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg .jx-slot .enh.enh-2,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body :is(#fchar,#fbag,#fbag-ext) .jx-slot .enh.enh-2{color:#C266FF!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg .jx-slot .enh.enh-3,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body :is(#fchar,#fbag,#fbag-ext) .jx-slot .enh.enh-3{color:#FFD700!important}
#hx-esc{left:50%;top:50%;transform:translate(-50%,-50%);width:min(260px,calc(100vw - 24px))}
#hx-esc .jxp-body{display:flex;flex-direction:column;gap:8px;padding:10px 14px 14px}
#hx-esc .jxp-body button{min-height:40px;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:#34373C;color:#F2F3F5;font:500 13px var(--lg-font);cursor:pointer}
#hx-esc .jxp-body button:hover{border-color:#E6C27A;background:rgba(230,194,122,.14)}
#hx-esc .jxp-body button[data-a="back"]{margin-top:8px}
`;
var vf = "jx2web.hudExtras";
var Kw = (i, n) => {
  let t = Array.isArray(i?.cost)
    ? i.cost.find((e) => e && e[0] === "cost_momentum")
    : null;
  return t ? evaluateSkillCurve(t[1], n) : 0;
};
var Gw = (i, n) => (i || []).some((t) => t.lv > 0 && Kw(n?.[t.id], t.lv) > 0);
var Vw = yf();
function Xw(i) {
  let n = i?.renderer?.domElement,
    t = i?.renderer?.getContext?.()?.getContextAttributes?.()?.antialias,
    e = n ? n.width * n.height * (8 * (t ? 4 : 1) + 4) : 0;
  return Vw() + e + (performance.memory?.usedJSHeapSize || 0);
}
var Uw = `
#mobile-system-nav .ms-shell[hidden]{display:none!important}
html:is([data-layout="tablet"],[data-layout^="phone"]) body.nav-open nav#mobile-system-nav#mobile-system-nav{
 position:fixed!important;--ms-l:var(--sa-l,var(--sl,env(safe-area-inset-left,0px)))!important;--ms-r:var(--sa-r,var(--sr,env(safe-area-inset-right,0px)))!important;--ms-t:var(--sa-t,var(--st,env(safe-area-inset-top,0px)))!important;--ms-b:var(--sa-b,var(--sb,env(safe-area-inset-bottom,0px)))!important;left:calc(50% + (var(--ms-l) - var(--ms-r))/2)!important;top:calc(50% + (var(--ms-t) - var(--ms-b))/2)!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;zoom:1!important;
 display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;padding:0!important;box-sizing:border-box!important;
 width:min(660px,calc(100vw - var(--ms-l) - var(--ms-r) - 16px))!important;max-width:none!important;
 max-height:calc(100dvh - var(--ms-t) - var(--ms-b) - 16px)!important;overflow:hidden!important;
 background:#202428!important;border:1px solid #60666a!important;border-radius:12px!important;box-shadow:0 16px 48px #0009!important;z-index:60!important;color:#e8e9e5!important;
 font:13px/1.3 system-ui!important;
}
html:is([data-layout="tablet"],[data-layout^="phone"]) body.nav-open nav#mobile-system-nav#mobile-system-nav::before{display:none!important;content:none!important}
html:is([data-layout="tablet"],[data-layout^="phone"]) body.nav-open nav#mobile-system-nav#mobile-system-nav>:not(.ms-shell){display:none!important}
nav#mobile-system-nav#mobile-system-nav .ms-shell{background:#202428!important;color:#e8e9e5!important;border:0!important;border-radius:0!important;display:flex!important;flex-direction:column!important;min-height:0!important;max-height:inherit!important;width:100%!important;box-sizing:border-box!important}
nav#mobile-system-nav#mobile-system-nav .ms-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;flex:none!important;padding:9px 12px 8px 16px!important;border-bottom:1px solid #454b50!important}
nav#mobile-system-nav#mobile-system-nav .ms-head b{font:600 18px system-ui!important;color:#eee4c7!important}
nav#mobile-system-nav#mobile-system-nav .ms-close{flex:none!important;min-width:36px!important;max-width:36px!important;width:36px!important;height:36px!important;padding:0!important;border:1px solid #565d63!important;border-radius:8px!important;background:#2e3439!important;color:#eef0ed!important;font:24px/1 system-ui!important;cursor:pointer!important}
nav#mobile-system-nav#mobile-system-nav .ms-tabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important;flex:none!important;padding:8px 12px!important;background:#1b2024!important}
nav#mobile-system-nav#mobile-system-nav .ms-tabs button{min-width:0!important;min-height:36px!important;padding:5px 8px!important;border:1px solid #444c51!important;border-radius:7px!important;background:#292f34!important;color:#bfc6c8!important;font:600 13px system-ui!important;cursor:pointer!important}
nav#mobile-system-nav#mobile-system-nav .ms-tabs button[aria-selected="true"]{border-color:#bda76c!important;background:#48422e!important;color:#f2dfaa!important}
nav#mobile-system-nav#mobile-system-nav .ms-content{overflow:auto!important;overscroll-behavior:contain!important;min-height:0!important;flex:1!important;padding:12px!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:thin!important}
nav#mobile-system-nav#mobile-system-nav .ms-pane{background:transparent!important;color:#e8e9e5!important;border:0!important;border-radius:0!important;display:flex!important;flex-direction:column!important;gap:10px!important;min-width:0!important}
nav#mobile-system-nav#mobile-system-nav .ms-pane [hidden],nav#mobile-system-nav#mobile-system-nav .ms-pane[hidden]{display:none!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:10px 12px!important;border:1px solid #535c61!important;border-radius:9px!important;background:#181e22!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom strong{display:block!important;font-size:13px!important;font-weight:600!important;color:#ece3c8!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom small{display:block!important;margin-top:4px!important;color:#a8b0b5!important;font-size:10px!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom-buttons{display:flex!important;align-items:center!important;gap:5px!important;flex:none!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom-buttons button{height:40px!important;min-width:40px!important;padding:0 9px!important;border:1px solid #697174!important;border-radius:7px!important;background:#30383d!important;color:#f0e4bc!important;font:600 22px system-ui!important;cursor:pointer!important}
nav#mobile-system-nav#mobile-system-nav .ms-zoom-buttons [data-ms-zoom="reset"]{min-width:66px!important;font-size:14px!important;font-variant-numeric:tabular-nums!important}
nav#mobile-system-nav#mobile-system-nav button:disabled{opacity:.4!important;cursor:default!important}
nav#mobile-system-nav#mobile-system-nav .ms-fields,nav#mobile-system-nav#mobile-system-nav .ms-toggles,nav#mobile-system-nav#mobile-system-nav .ms-actions,nav#mobile-system-nav#mobile-system-nav .ms-shortcuts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important;min-width:0!important}
nav#mobile-system-nav#mobile-system-nav .ms-field{display:flex!important;flex-direction:column!important;gap:5px!important;min-width:0!important;font-size:11px!important;color:#aeb8bc!important}
nav#mobile-system-nav#mobile-system-nav .ms-field select{display:block!important;width:100%!important;min-width:0!important;min-height:38px!important;padding:6px 8px!important;border:1px solid #4c575e!important;border-radius:7px!important;background:#181f23!important;color:#e3e7e6!important;font:12px system-ui!important;appearance:none!important;-webkit-appearance:none!important;padding-right:28px!important;background-image:linear-gradient(45deg,transparent 50%,#b7c2c6 50%),linear-gradient(135deg,#b7c2c6 50%,transparent 50%)!important;background-position:calc(100% - 15px) 50%,calc(100% - 10px) 50%!important;background-size:5px 5px!important;background-repeat:no-repeat!important}
nav#mobile-system-nav#mobile-system-nav .ms-pane :is(.ms-toggles,.ms-actions,.ms-shortcuts)>button{position:relative!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;min-width:0!important;min-height:40px!important;box-sizing:border-box!important;width:100%!important;margin:0!important;padding:8px 10px!important;border:1px solid #424b51!important;border-radius:7px!important;background:#2a3237!important;color:#e0e5e4!important;font:12px/1.25 system-ui!important;text-align:left!important;cursor:pointer!important;white-space:normal!important}
nav#mobile-system-nav#mobile-system-nav .ms-toggles>button{padding-right:49px!important}
nav#mobile-system-nav#mobile-system-nav .ms-toggles>button::after{content:''!important;position:absolute!important;right:10px!important;top:50%!important;width:29px!important;height:16px!important;transform:translateY(-50%)!important;border-radius:10px!important;background:#141b20!important;border:1px solid #57616a!important}
nav#mobile-system-nav#mobile-system-nav .ms-toggles>button::before{content:''!important;position:absolute!important;z-index:1!important;right:25px!important;top:50%!important;width:12px!important;height:12px!important;transform:translateY(-50%)!important;border-radius:50%!important;background:#939fa5!important}
nav#mobile-system-nav#mobile-system-nav .ms-toggles>button[aria-pressed="true"]::after{background:#bc9e50!important;border-color:#d5bb78!important}
nav#mobile-system-nav#mobile-system-nav .ms-toggles>button[aria-pressed="true"]::before{right:12px!important;background:#f8e9bd!important}
nav#mobile-system-nav#mobile-system-nav .ms-audio #audio-ctl{display:grid!important;grid-template-columns:110px minmax(0,1fr)!important;gap:12px!important;padding:12px!important;margin:0!important;border:1px solid #454f56!important;border-radius:9px!important;background:#181f23!important}
nav#mobile-system-nav#mobile-system-nav .ms-audio #audio-ctl button{width:100%!important;min-width:0!important;min-height:40px!important;padding:7px!important;border:1px solid #55616a!important;border-radius:7px!important;background:#30383e!important;color:#e6e9e7!important;font:12px system-ui!important}
nav#mobile-system-nav#mobile-system-nav .ms-audio #audio-ctl input{width:100%!important;min-width:0!important;height:40px!important;accent-color:#d3b46b!important}
nav#mobile-system-nav#mobile-system-nav .ms-account{display:flex!important;flex-direction:column!important;gap:8px!important}
nav#mobile-system-nav#mobile-system-nav #btn-logout{color:#efb2aa!important;border-color:#6b4745!important}
nav#mobile-system-nav#mobile-system-nav .ms-links{border-top:1px solid #414a50!important;padding-top:10px!important}
nav#mobile-system-nav#mobile-system-nav .ms-links summary{cursor:pointer!important;padding:5px 0 10px!important;color:#aeb9bc!important;font-size:12px!important}
nav#mobile-system-nav#mobile-system-nav :is(button,select,input,summary):focus-visible{outline:2px solid #efcd7b!important;outline-offset:2px!important}
@media(max-width:480px){
 nav#mobile-system-nav#mobile-system-nav .ms-zoom{align-items:flex-start!important;flex-direction:column!important;gap:8px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-zoom-buttons{align-self:stretch!important;display:grid!important;grid-template-columns:1fr 1.3fr 1fr!important}
 nav#mobile-system-nav#mobile-system-nav .ms-toggles{grid-template-columns:1fr!important}
}
@media(orientation:landscape) and (max-height:560px){
 nav#mobile-system-nav#mobile-system-nav .ms-head{padding:5px 10px 5px 14px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-head b{font-size:16px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-tabs{padding:5px 10px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-tabs button{min-height:32px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-content{padding:10px!important}
 nav#mobile-system-nav#mobile-system-nav .ms-pane{gap:8px!important}
}
nav#mobile-system-nav#mobile-system-nav#mobile-system-nav [hidden]{display:none!important}

`;
export { Uw, zw, vf, Xw, Gw, of, ff, lf, pf, createControlSettings };
