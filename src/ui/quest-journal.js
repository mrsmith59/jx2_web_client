import {
  Y2,
  UI_HUD_REDRAW_NHIEMVU_BASE,
  S9,
  Ec,
  la,
  V2,
  K2,
  A9,
  fx,
  C9,
  bx,
  P9,
  Gs,
  q9,
  mx,
  H9,
  ka,
  E9,
  w9,
  J2,
  Hc,
  X2,
} from "/src/quests/chapters/mingjiao.js";
function createQuestJournal({
  frame,
  send,
  query = send,
  getState,
  text,
  escape: a,
  toast,
  travelTalk,
  findNpc,
  guide = null,
}) {
  Y2();
  let p = frame("jxtask", "Trang nhiệm vụ"),
    h = p.querySelector(".jxp-body");
  p.querySelector(".jxp-head>b").innerHTML =
    `<img src="${UI_HUD_REDRAW_NHIEMVU_BASE}scroll.webp" alt="" draggable="false"><i class="qw-br"></i><span class="qw-ttl">Nhiệm Vụ</span>`;
  p.insertAdjacentHTML(
    "beforeend",
    '<i class="qw-cn"></i><i class="qw-cn r"></i>',
  );
  h.innerHTML =
    '<div class="qj-col qj-well qj-left lg-well"><b class="qj-h"></b><div class="qj-pane qj-tree" role="tree"></div></div><div class="qj-col qj-right"><div class="qj-well lg-well"><div class="qj-top"><b class="qj-h"></b><span class="qj-stepn"></span></div><div class="qj-pane qj-msg"></div></div><div class="qj-bar" hidden></div></div>';
  let [g, u] = h.querySelectorAll(".qj-h"),
    c = h.querySelector(".qj-tree"),
    m = h.querySelector(".qj-msg"),
    f = h.querySelector(".qj-right"),
    w = h.querySelector(".qj-bar"),
    x = h.querySelector(".qj-stepn"),
    b = null,
    v = null,
    y = {
      vars: {},
      can: [],
    },
    k = "n:1",
    C = [],
    T = false,
    $ = 0,
    M = "",
    E = "",
    S = "",
    P = "",
    q = 0,
    N = {
      key: "",
      system: [],
      chains: [],
      items: [],
    },
    D = new Set(),
    V = () => {
      p.hidden = true;
    };
  p.querySelector(".jxp-x").onclick = V;
  let ft = () => {
    let I = getState();
    if (!I || !b) return null;
    let A = I.gtasks || [],
      B = A.map((F) => F.id),
      j = B.join(",");
    if (N.key !== j || N.data !== y) {
      let F = S9(y.vars),
        J = new Set([
          ...Ec,
          ...la
            .filter((O) => F.some((ct) => ct.guidePart === O.name))
            .flatMap((O) => O.stages.map((ct) => ct.t)),
        ]),
        _ = [...F, ...V2(b, y.vars).filter((O) => !J.has(O.v))],
        et = K2(b, y.vars);
      N = {
        key: j,
        data: y,
        system: _,
        chains: et,
        items: A9(b, B, _, et),
      };
    }
    return {
      s: I,
      gtasks: A,
      system: N.system,
      chains: N.chains,
      items: N.items,
    };
  };
  async function Q(I) {
    let A = getState();
    if (!A || !b || T) return;
    let B = JSON.stringify([
        (A.gtasks || []).map((F) => F.id),
        A.player?.level,
        A.player?.map,
        A.player?.taskNotes?.[0]?.t,
      ]),
      j = Date.now();
    if (!(!I && B === M && j - $ < 5e3) && !(!I && j - $ < 1e3)) {
      T = true;
      M = B;
      $ = j;
      try {
        let F = await fx(query, b);
        if (F?.vars) {
          y = {
            vars: F.vars,
            can: F.can || [],
          };
        }
      } catch {}
      T = false;
      if (K2(b, y.vars).length && !v) {
        C9()
          .then((F) => {
            v = F;
            st();
          })
          .catch(() => {});
      }
      st();
    }
  }
  function X(I, A) {
    let labels = b.labels,
      j = {
        body: "",
        bar: "",
        step: "",
      };
    if (!A) return j;
    if (A.type === -1 && A.id === 1) {
      let F = bx(b, y.can, I.s.player?.level || 0, text);
      return {
        body: `<div class="qj-title">${a(A.name)}</div>` + P9(F, labels, a),
        bar: "",
        step: "",
      };
    }
    if (A.type === -1) {
      let F = A.leaf && I.gtasks.find((et) => b.gtask[et.id]?.[0] === A.id);
      if (!F) return j;
      let J = String(labels.cancel || "").replace(/^\[|\]$/g, ""),
        _ =
          q === F.id
            ? `<span class="qj-ask">${a(Gs(labels.cancelAsk, text(F.name)))}</span><span class="qj-sp"></span><button type="button" data-cancel-no>${a(labels.cancelNo)}</button><button type="button" data-cancel-yes="${F.id}" class="qj-danger">${a(labels.cancelYes)}</button>`
            : `<button type="button" data-cancel="${F.id}" class="qj-danger">${a(J)}</button><span class="qj-sp"></span>` +
              lt(guide?.gtask(F.id));
      return {
        body: q9(b, F, {
          text,
          escape: a,
        }),
        bar: _,
        step: "",
      };
    }
    if (A.type === 1) {
      let F = I.system[A.idx],
        J = mx(F),
        _ = F.finished ? "" : lt(F.guidePart || guide?.part(F.v));
      return {
        body: H9(F, a),
        bar: _ ? '<span class="qj-sp"></span>' + _ : "",
        step: J ? `Bước ${J.n} / ${J.total}` : "",
      };
    }
    if (A.type === 2) {
      let F = I.chains[A.idx],
        J = v?.[F.chain.id]?.[F.node];
      return {
        body:
          `<div class="qj-title">${a(F.chain.name)}</div>` +
          (F.chain.brief ? `<p class="qj-p">${ka(F.chain.brief, a)}</p>` : "") +
          (J
            ? `<div><div class="qj-sec">Bước hiện tại</div><div class="qj-st now"><i></i><span>${ka(J, a)}</span></div></div>`
            : ""),
        bar: "",
        step: "",
      };
    }
    return j;
  }
  let lt = (I) =>
      I
        ? `<button type="button" data-guide="${a(I)}" data-auto>Tự động</button><button type="button" data-guide="${a(I)}" class="go">Dẫn đường</button>`
        : "",
    jt = (I) => I.type === 0 || (I.type === -1 && !I.leaf);
  function _t(I, A) {
    let B = jt(I),
      j = B && !D.has(I.key),
      F = I.depth === 0,
      J = I.type === 1 ? mx(A.system[I.idx]) : null,
      _ =
        (I.type === 0 ? "" : ` data-k="${a(I.key)}"`) +
        (B ? ` data-fold="${a(I.key)}" aria-expanded="${j}"` : "") +
        (I.key === k ? ' aria-selected="true"' : "");
    return (
      `<div class="qj-row${F ? " root" : ""}${I.type === 0 ? " hd" : I.type === -1 && !I.leaf ? " br" : ""}${I.key === k ? " on" : ""}" role="treeitem"${_} tabindex="0" style="--d:${I.depth}" title="${a(I.name)}">${F || B ? E9(j) : ""}${F ? `<span class="qj-ti" style="--ti:url(${UI_HUD_REDRAW_NHIEMVU_BASE}${w9[I.key] || "q-scroll"}.webp)"></span>` : ""}<span class="qj-nm">${a(I.name)}</span>` +
      (J ? `<span class="qj-cnt">${J.n} / ${J.total}</span>` : "") +
      "</div>"
    );
  }
  function st() {
    if (p.hidden || !b) return;
    let I = ft();
    if (!I) return;
    C = I.items;
    if (!C.some((_) => _.key === k && _.type !== 0)) {
      k = C.find((_) => _.type !== 0)?.key || "";
    }
    let A = [],
      B = 1 / 0;
    for (let _ of C)
      _.depth > B ||
        ((B = 1 / 0), A.push(_), jt(_) && D.has(_.key) && (B = _.depth));
    let j = A.map((_) => _t(_, I)).join("");
    if (j !== E) {
      E = j;
      c.innerHTML = j;
    }
    let F = X(
        I,
        C.find((_) => _.key === k),
      ),
      J =
        F.body +
        (F.body.includes('class="qj-ap"')
          ? '<p class="qj-more">Chữ vàng gạch chân là NPC: bấm để dẫn đường.</p>'
          : "");
    if (x.textContent !== F.step) {
      x.textContent = F.step;
    }
    if (J !== S) {
      let _ = S && J.slice(0, 200) === S.slice(0, 200) ? m.scrollTop : 0;
      S = J;
      m.innerHTML = J;
      m.scrollTop = _;
    }
    if (F.bar !== P) {
      P = F.bar;
      w.innerHTML = F.bar;
      w.hidden = !F.bar;
    }
  }
  let ot = (I, A) => {
    let { k: B, fold } = I.dataset;
    if (fold) {
      if (D.has(fold)) {
        D.delete(fold);
      } else {
        D.add(fold);
      }
    } else {
      k = B;
      q = 0;
    }
    st();
    if (A) {
      [...c.querySelectorAll(".qj-row")]
        .find((F) => F.dataset.k === B && F.dataset.fold === fold)
        ?.focus({
          preventScroll: true,
        });
    }
  };
  c.addEventListener("click", (I) => {
    let A = I.target.closest("[data-k],[data-fold]");
    if (A) {
      ot(A, false);
    }
  });
  c.addEventListener("keydown", (I) => {
    if (I.key === "Enter" || I.key === " ") {
      let A = I.target.closest("[data-k],[data-fold]");
      if (A) {
        I.preventDefault();
        ot(A, true);
      }
    }
  });
  f.addEventListener("click", (I) => {
    let A = I.target.closest("a.qj-ap");
    if (A) {
      I.preventDefault();
      J2(A.dataset.npc, {
        getState,
        travelTalk,
        toast,
        findNpc,
      });
      return;
    }
    let B = I.target.closest("[data-guide]");
    if (B) {
      guide?.run(B.dataset.guide, B.dataset.auto !== void 0);
      if (B.dataset.auto !== void 0) {
        V();
      }
      return;
    }
    let j = I.target.closest("[data-cancel]");
    if (j) {
      q = Number(j.dataset.cancel);
      st();
      return;
    }
    if (I.target.closest("[data-cancel-no]")) {
      q = 0;
      st();
      return;
    }
    let F = I.target.closest("[data-cancel-yes]");
    if (F) {
      let J = Number(F.dataset.cancelYes);
      q = 0;
      send("gtask", {
        call: 42,
        task: J,
      });
      setTimeout(() => Q(true), 300);
    }
  });
  async function xt(I = true) {
    if (I && !p.hidden) {
      V();
      return;
    }
    p.hidden = false;
    if (!b) {
      m.textContent = "Đang tải…";
      try {
        b = await Hc();
      } catch {
        m.textContent = "Không tải được dữ liệu nhiệm vụ.";
        return;
      }
      g.textContent = b.labels.list;
      u.textContent = b.labels.content;
    }
    E = S = "";
    st();
    Q(true);
  }
  return {
    open: xt,
    close: V,
    isOpen: () => !p.hidden,
    sync() {
      if (!p.hidden && b) {
        Q(false);
        st();
      }
    },
  };
}
var _9 = () => matchMedia("(max-width: 900px), (max-height: 500px)").matches;
var ey = () => matchMedia("(max-width: 600px), (max-height: 500px)").matches;
var yx = ey() ? "jx2.qtrack.fold.phone" : "jx2.qtrack.fold";
var ny = `${yx}.battle`;
function createQuestTracker({
  getState,
  query,
  text,
  escape: e,
  openTaskPage,
  getGuide = () => null,
}) {
  D9();
  let r = document.createElement("div");
  r.id = "qtrack";
  r.className = "lg-glass";
  r.hidden = true;
  r.setAttribute("aria-label", "Theo dõi nhiệm vụ");
  r.innerHTML =
    '<div class="qt-h"><strong class="qt-battle-title" hidden>Chiến trường</strong><button type="button" class="lg-btn lg-sm" data-tab="n" aria-label="Tân thủ" title="Tân thủ" hidden><img class="qt-i" src="/assets/ui/hud-redraw/quest/newbie.webp" alt="">Tân thủ</button><button type="button" class="lg-btn lg-sm on" data-tab="t" aria-label="Theo dõi" title="Theo dõi"><img class="qt-i" src="/assets/ui/hud-redraw/quest/track.webp" alt="">Theo dõi</button><button type="button" class="lg-btn lg-sm" data-tab="c" aria-label="Đề cử" title="Đề cử"><img class="qt-i" src="/assets/ui/hud-redraw/quest/recommend.webp" alt="">Đề cử</button><span></span><button type="button" class="lg-btn lg-sm qt-fold" aria-label="Thu gọn">−</button></div><div class="qt-ng" hidden></div><div class="qt-b"></div><div class="qt-battle" hidden></div>';
  document.body.appendChild(r);
  let l = "",
    d = -1000000000,
    s = document.createElement("div");
  s.id = "qtrack-inset";
  s.style.cssText =
    "position:fixed;left:0;top:0;width:env(safe-area-inset-left,0px);height:0;visibility:hidden;pointer-events:none";
  document.body.appendChild(s);
  let p = r.querySelector(".qt-b"),
    h = r.querySelector(".qt-fold"),
    g = r.querySelector(".qt-ng"),
    u = r.querySelector('[data-tab="n"]'),
    c = r.querySelector(".qt-battle"),
    m = r.querySelector(".qt-battle-title"),
    f = null,
    w = "t",
    x = null,
    b = false,
    v = {
      vars: {},
      can: [],
    },
    y = false,
    k = 0,
    C = "",
    T = "",
    $ = false,
    M = (st) => {
      w = st;
      r.querySelectorAll("[data-tab]").forEach((ot) =>
        ot.classList.toggle("on", ot.dataset.tab === st),
      );
      T = "";
    };
  function E() {
    let st = getGuide();
    if (!st) return;
    if (st.parentElement !== g) {
      g.appendChild(st);
    }
    let ot = !st.hidden;
    u.hidden = !ot;
    if (ot && !$) {
      $ = true;
      M("n");
    }
    if (!ot && w === "n") {
      M("t");
    }
    g.hidden = w !== "n";
    p.hidden = w === "n";
  }
  let S = _9() && !ey();
  try {
    let st = localStorage.getItem(yx);
    if (st != null) {
      S = st === "1";
    }
  } catch {}
  let P = S,
    q = false;
  try {
    q = localStorage.getItem(ny) === "1";
  } catch {}
  let N = (st) => {
    S = st;
    r.classList.toggle("fold", st);
    h.textContent = st ? "☰" : "−";
    h.setAttribute("aria-expanded", String(!st));
    let ot = f ? "điểm chiến trường" : "theo dõi nhiệm vụ";
    h.setAttribute("aria-label", `${st ? "Hiện" : "Ẩn"} ${ot}`);
    h.title = h.getAttribute("aria-label");
    if (f) {
      q = st;
    } else {
      P = st;
    }
    try {
      localStorage.setItem(f ? ny : yx, st ? "1" : "0");
    } catch {}
    l = "";
    d = -1000000000;
    if (!r.hidden) {
      _t();
    }
  };
  N(S);
  r.addEventListener("click", (st) => {
    let ot = st.target.closest("button");
    if (ot?.dataset.tab) {
      M(ot.dataset.tab);
      E();
      jt();
      if (S) {
        N(false);
      }
      return;
    }
    if (ot === h) {
      N(!S);
      jt();
      return;
    }
    if (st.target.closest(".qt-n")) {
      openTaskPage?.();
    }
  });
  async function D() {
    let st = getState();
    if (!st?.player || !x || y || f) return;
    let ot = JSON.stringify([
        (st.gtasks || []).map((I) => I.id),
        st.player.level,
        st.player.map,
        (st.chainTrack || []).map((I) => I.id),
        st.player.tasks,
      ]),
      xt = Date.now();
    if (!(ot === C && xt - k < 15e3) && !(xt - k < 2e3)) {
      y = true;
      C = ot;
      k = xt;
      try {
        let I = await fx(query, x);
        if (I?.vars) {
          v = {
            vars: I.vars,
            can: I.can || [],
          };
        }
      } catch {}
      y = false;
      T = "";
      jt();
    }
  }
  let V = (st, ot) => `<div class="${st}">${e(ot)}</div>`,
    ft = (st, ot) =>
      ot ? V("qt-g", ` - ${st} (Hoàn thành)`) : V("qt-w", ` - ${st}`),
    Q = (st) =>
      x?.chains.find((ot) => ot.id === (st.chain === 11 ? 341 : 337))?.name ||
      (st.chain === 11 ? "Nhiệm vụ Thương hội" : "Nhiệm vụ sư môn");
  function X(st) {
    let ot = "";
    for (let xt of st.gtasks || []) {
      ot += V("qt-n", text(xt.name).replace(/\|/g, " "));
      for (let I of xt.conditions || []) {
        let A = text(I.text ?? "").replace(/\|/g, " "),
          j = /%d/.test(A)
            ? A.replace("%d", I.have ?? 0)
            : I.need
              ? `${A} ${I.have ?? 0}/${I.need}`
              : A;
        ot += ft(j, I.have != null && I.need != null && I.have >= I.need);
      }
    }
    for (let xt of st.chainTrack || []) {
      ot += V("qt-n", Q(xt));
      let I =
        xt.kind === 2
          ? `Truy sát ${text(xt.npc)} ${xt.have}/${xt.need}`
          : xt.kind === 1 || xt.kind === 4
            ? `${text(xt.itemName || xt.npc)} ${xt.have}/${xt.need}`
            : text(xt.npc) || "Đang làm";
      ot += ft(I, xt.done);
    }
    if (x)
      for (let xt of X2(
        x,
        Array.isArray(st.player?.tasks)
          ? Object.fromEntries(st.player.tasks)
          : v.vars,
      )) {
        if (xt.finished) continue;
        ot += V("qt-n", xt.task.name);
        let I = String(xt.task.steps?.[xt.step] ?? "")
          .replace(/^\s*\*\s*/, "")
          .replace(/<[^>]*>/g, "");
        if (I) {
          ot += ft(I, false);
        }
      }
    return ot || V("qt-d", "Chưa nhận nhiệm vụ nào.");
  }
  function lt(st) {
    if (!x) return V("qt-d", "Đang tải…");
    let ot = bx(x, v.can, st.player?.level || 0, text)[1];
    return ot.length
      ? ot
          .slice(0, 12)
          .map(
            (xt) =>
              V("qt-n", xt.name) + V("qt-w", ` - Cấp ${xt.level} · ${xt.npc}`),
          )
          .join("")
      : V("qt-d", x.labels.TaskCommendListNothing || "Không có");
  }
  function jt() {
    let st = getState();
    if (!st?.player) {
      r.hidden = true;
      return;
    }
    r.hidden = false;
    if (f || S || w === "n") return;
    let ot = w === "t" ? X(st) : lt(st);
    if (ot !== T) {
      T = ot;
      p.innerHTML = ot;
    }
  }
  function _t() {
    let st = performance.now();
    if (st - d < 250) return;
    d = st;
    let ot = (at) => {
        let tt = document.getElementById(at),
          Y = tt && !tt.hidden ? tt.getBoundingClientRect() : null;
        return Y && Y.height ? Y : null;
      },
      xt = ot("vitals"),
      documentElement = document.documentElement,
      A = documentElement.dataset.layout || "",
      B =
        parseFloat(
          getComputedStyle(documentElement).getPropertyValue("--sl"),
        ) || 0,
      j = Math.max(s.offsetWidth, B),
      F = Math.max(8 + j, Math.round(xt ? xt.left : 8)),
      J = xt ? xt.bottom : 62,
      _ = ot("status-bar");
    if (_ && _.left < F + 220 && _.right > F && _.bottom > J) {
      J = _.bottom;
    }
    let et = A === "phone-landscape" && j >= 30 && !f;
    r.classList.toggle("qt-island", et);
    let O = Math.max(4, Math.round(j / 2 - 20)),
      ct = Math.max(6, Math.round(xt ? xt.top : 6));
    if (et) {
      r.style.setProperty("--qt-fold-l", `${O}px`);
      r.style.setProperty("--qt-fold-t", `${ct}px`);
      if (S) {
        F = O;
        J = ct - 6;
      }
    } else {
      r.style.removeProperty("--qt-fold-l");
      r.style.removeProperty("--qt-fold-t");
    }
    let yt = `${Math.round(J)}:${F}:${et ? 1 : 0}:${S ? 1 : 0}`;
    if (yt !== l) {
      l = yt;
      r.style.top = `${Math.round(J) + 6}px`;
      r.style.left = `${F}px`;
      documentElement.style.setProperty("--qt-top", r.style.top);
    }
  }
  return {
    sync(st = null) {
      if (f !== st) {
        f = st;
        r.classList.toggle("in-battle", !!st);
        m.hidden = !st;
        r.setAttribute("aria-label", st ? "Chiến trường" : "Theo dõi nhiệm vụ");
        c.hidden = !st;
        if (st) {
          c.replaceChildren(st);
        } else {
          c.replaceChildren();
        }
        N(st ? q : P);
      }
      if (!x && !b) {
        b = true;
        Hc()
          .then((ot) => {
            x = ot;
            T = "";
            D();
            jt();
          })
          .catch(() => {
            b = false;
          });
      }
      E();
      jt();
      if (!r.hidden) {
        _t();
        D();
      }
    },
  };
}
function D9() {
  if (document.getElementById("qtrack-css")) return;
  let i = document.createElement("style");
  i.id = "qtrack-css";
  i.textContent = `
#qtrack { position:fixed; z-index:29; width:224px; max-height:min(42vh, 260px); display:flex; flex-direction:column; padding:4px 5px 5px;
  border-radius:8px; pointer-events:auto; font:12px/1.35 system-ui, sans-serif; color:#f0f2f4; box-sizing:border-box; }
#qtrack[hidden] { display:none; }
#qtrack .qt-h { display:flex; align-items:center; gap:3px; }
#qtrack .qt-h span { flex:1; }
#qtrack .qt-h button { min-height:22px; padding:0 7px; font-size:11.5px; white-space:nowrap; }
#qtrack .qt-fold { width:24px; padding:0; font-weight:700; }
#qtrack .qt-i { display:none; }
#qtrack .qt-battle-title[hidden] { display:none; }
#qtrack .qt-b { overflow:auto; margin-top:4px; overscroll-behavior:contain; }
#qtrack.fold { width:fit-content; padding:0; border:0; background:none; box-shadow:none; overflow:visible; }
#qtrack.fold .qt-b, #qtrack.fold .qt-ng, #qtrack.fold [data-tab], #qtrack.fold .qt-h span { display:none; }
#qtrack.fold .qt-fold { display:grid; place-items:center; width:40px; height:40px; min-height:40px; margin:0; border-radius:50%; font-weight:400; line-height:1; touch-action:manipulation; }
#qtrack.in-battle { pointer-events:none; }
#qtrack.in-battle > :is(.qt-ng, .qt-b), #qtrack.in-battle .qt-h [data-tab] { display:none; }
#qtrack.in-battle .qt-fold { pointer-events:auto; }
#qtrack.fold .qt-battle { display:none; }
#qtrack .qt-battle[hidden] { display:none; }
#qtrack .qt-battle { padding:4px 5px; }
#qtrack .qt-n { color:#ffd84a; cursor:pointer; margin-top:3px; }
#qtrack .qt-n:first-child { margin-top:0; }
#qtrack .qt-w { color:#f4f4f4; padding-left:2px; }
#qtrack .qt-g { color:#7ee08a; padding-left:2px; }
#qtrack .qt-d { color:#b9bec5; }
#qtrack .qt-ng[hidden], #qtrack .qt-b[hidden] { display:none; }
#qtrack .qt-ng { margin-top:4px; }
#qtrack#qtrack #questtrack#questtrack#questtrack.ng { position:static !important; left:auto !important; right:auto !important; top:auto !important; width:auto !important;
  max-width:none !important; max-height:none !important; margin:0 !important; padding:0 !important; background:none !important; border:0 !important; box-shadow:none !important;
  -webkit-backdrop-filter:none !important; backdrop-filter:none !important; border-radius:0 !important; overflow:visible !important; z-index:auto !important; }
#qtrack#qtrack #questtrack#questtrack#questtrack.ng .ng-c { display:none !important; }
#qtrack#qtrack #questtrack#questtrack#questtrack.ng.fold > .ng-t { display:flex !important; }
#qtrack#qtrack #questtrack#questtrack#questtrack.ng.fold > :is(.ng-m, .ng-f) { display:flex !important; }
#qtrack#qtrack #questtrack#questtrack#questtrack.ng .ng-h b { font-size:12px !important; }
@media (max-width: 900px), (max-height: 500px) {
  #qtrack { width:204px; font-size:11px; max-height:min(52vh, 240px); }
  #qtrack .qt-h button { min-height:24px; padding:0 6px; font-size:11px; }
}
html[data-layout="phone-portrait"] #qtrack.in-battle { width:min(224px, calc(100vw - 142px)); margin-top:44px; }`;
  document.head.appendChild(i);
}
export { createQuestJournal, createQuestTracker };
