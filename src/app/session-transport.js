import { runtime } from "/src/app/runtime-context.js";
import {
  escapeUiHtml,
  plainUiText,
  queryElement,
  readableText,
} from "/src/app/text-helpers.js";
import { GameAudio } from "/src/engine/assets-renderer.js";
import { ym } from "/src/engine/combat-effects.js";
function V7() {
  let showFashion = runtime.currentState.player.showFashion,
    n =
      runtime.currentState.wardrobe
        .map(
          (
            e,
          ) => `<p class="char-row"><b>${escapeUiHtml(plainUiText(e.name))}</b> · ${runtime.G7[e.slot] || e.slot}
    ${e.worn ? `<em>(đang mặc)</em><button data-wd-unwear="${e.slot}">Tháo</button>` : e.fits ? `<button data-wd-wear="${escapeUiHtml(e.key)}">Mặc</button>` : "<small>(không hợp hình thể)</small>"}</p>`,
        )
        .join("") ||
      "<p>Tủ còn trống. Cất đồ thời trang từ hành trang vào đây.</p>",
    t = runtime.currentState.inventory
      .filter((e) => e.fashion && !(e.expire > 0))
      .map(
        (e) => `<p class="char-row">${escapeUiHtml(plainUiText(e.name))}
    <button data-wd-store="${e.idx}">Cất vào tủ</button></p>`,
      )
      .join("");
  return `<div class="gm-form"><p class="char-row">Hiển thị ngoại trang: <b>${showFashion ? "Bật" : "Tắt"}</b>
    <button data-wd-show="${showFashion ? 0 : 1}">${showFashion ? "Tắt" : "Bật"}</button></p>${n}
    ${t ? `<fieldset><legend>Đồ thời trang trong hành trang</legend>${t}</fieldset>` : ""}</div>`;
}
function Ux() {
  try {
    sessionStorage.setItem("jx2_enter", "1");
  } catch {}
  location.reload();
}
function L0() {
  let i = false;
  try {
    i = runtime.rl;
  } catch {}
  if (i) {
    (0, runtime.Ux)();
  } else {
    location.reload();
  }
}
async function applyServerState(i) {
  try {
    let n = await (0, runtime.apiRequest)("/api/characters", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-JX2-CSRF": runtime.csrfToken,
      },
      body: JSON.stringify(i),
    });
    if (i.action === "select" || i.action === "create") {
      (0, runtime.Ux)();
      return;
    }
    runtime.characters = n.characters;
    runtime.maxCharacters = n.maxChars;
    (0, runtime.N0)();
    runtime.w0 = "";
    (0, runtime.tp)();
  } catch (error) {
    (0, runtime.Jn)(
      {
        CHAR_LIMIT: `Tối đa ${runtime.maxCharacters} nhân vật.`,
        CHAR_ACTIVE: "Hãy chuyển sang nhân vật khác trước khi xoá.",
        INVALID_NAME: "Tên không hợp lệ.",
        NAME_TAKEN: runtime.Ox.NAME_TAKEN,
      }[error.message] || error.message,
    );
    (0, runtime.N0)();
  }
}
function N0() {
  let i = queryElement("#user-select");
  i.title = "Nhân vật của trình duyệt này";
  i.innerHTML =
    runtime.characters
      .map(
        (t) =>
          `<option value="${t.index}">${escapeUiHtml(t.name)} · Cấp ${t.active && runtime.activeGame?.player?.level ? runtime.activeGame.player.level : t.level}</option>`,
      )
      .join("") + '<option value="manage">⚙ Quản lý / tạo nhân vật…</option>';
  let n = runtime.characters.find((t) => t.active);
  if (n) {
    i.value = String(n.index);
  }
}
function X7() {
  let i = runtime.characters
      .map(
        (t) =>
          `<p class="char-row"><b>${escapeUiHtml(t.name)}</b> · Cấp ${t.level} · ${escapeUiHtml(t.look)} ${t.active ? "<em>(đang chơi)</em>" : `<button data-char-select="${t.index}">Chọn</button><button data-char-delete="${t.index}">Xoá</button>`}</p>`,
      )
      .join(""),
    n =
      runtime.characters.length < runtime.maxCharacters
        ? `<form id="char-create" class="gm-form"><fieldset><legend>Tạo nhân vật mới (${runtime.characters.length}/${runtime.maxCharacters})</legend>
    <label>Tên<input id="char-name" maxlength="24" autocomplete="off"></label>
    <label>Hình thể<select id="char-look">${runtime.h3.map((t, e) => `<option value="${e}">${escapeUiHtml(t)}</option>`).join("")}</select></label>
    <button type="submit">Tạo và chơi</button></fieldset></form>`
        : `<p>Đã đủ ${runtime.maxCharacters} nhân vật. Xoá một nhân vật để tạo mới.</p>`;
  return `<div class="gm-form">${(0, runtime.U7)()}${i}${n}</div>`;
}
function U7() {
  return runtime.es.accounts
    ? runtime.es.username
      ? `<p class="char-row">Tài khoản: <b>${escapeUiHtml(runtime.es.username)}</b> <button data-account-logout="1">Đăng xuất</button></p>`
      : `<form id="account-register" class="gm-form"><fieldset><legend>Đặt tên đăng nhập</legend>
    <p>Nhân vật đang gắn với trình duyệt này. Đặt tên đăng nhập và mật khẩu để vào lại từ máy khác.</p>
    <label>Tên đăng nhập<input id="acc-user" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="32"></label>
    <label>Mật khẩu<input id="acc-pass" type="password" autocomplete="new-password" minlength="8" maxlength="128"></label>
    <button type="submit">Lưu tài khoản</button></fieldset></form>`
    : "";
}
function Q7() {
  return runtime.currentState.gm
    ? "<p>Đã có quyền GM.</p>"
    : `<form id="gm-login" class="gm-form"><p>Phiên này chưa có quyền GM. Trên máy chủ (localhost) GM tự bật; trong LAN cần mật khẩu GM của server.</p>
    <input id="gm-pass" type="password" autocomplete="current-password" placeholder="Mật khẩu GM"><button type="submit">Mở GM</button></form>`;
}
function x3(i) {
  runtime.Uy ||= Object.entries(runtime.nr || {})
    .sort((n, t) => n[0] - t[0])
    .map(
      ([n, t]) =>
        `<option value="${n}">${n} · ${escapeUiHtml(plainUiText(t.name || ""))}</option>`,
    )
    .join("");
  return runtime.Uy.replace(`value="${i}"`, `value="${i}" selected`);
}
function Y7() {
  let i = queryElement("#map-select"),
    n = runtime.currentState.gm
      ? "gm|" + runtime.currentState.player.map
      : "view|" + runtime.currentState.mapName;
  if (n !== runtime.Qy) {
    runtime.Qy = n;
    i.disabled = !runtime.currentState.gm;
    i.title = runtime.currentState.gm
      ? "GM: chọn bản đồ để dịch chuyển"
      : "Chuyển bản đồ qua cổng hoặc NPC";
    i.innerHTML = runtime.currentState.gm
      ? (0, runtime.x3)(runtime.currentState.player.map)
      : `<option>${escapeUiHtml(readableText(runtime.currentState.mapName))}</option>`;
  }
}
async function al(i = false) {
  if (!runtime.Zc)
    try {
      let { build } = await fetch("/api/health", {
        cache: "no-store",
        signal: AbortSignal.timeout?.(1e4),
      }).then((t) => t.json());
      if (!build) return;
      if (runtime.Hx === null) {
        runtime.Hx = build;
        return;
      }
      if (build === runtime.Hx) return;
      if (i) {
        (0, runtime.J7)();
        return;
      }
      runtime.Zc = true;
      (0, runtime.Jn)("Đã có bản cập nhật mới — đang tải lại…");
      (0, runtime.L0)();
    } catch {}
}
function J7() {
  if (document.getElementById("jx-update-bar")) return;
  let i = document.createElement("div");
  i.id = "jx-update-bar";
  i.style.cssText =
    "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:100000;display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:12px;background:rgba(20,22,28,.92);border:1px solid rgba(230,194,122,.75);color:#F2D9A6;font:600 13px/1.3 system-ui,sans-serif";
  i.innerHTML =
    '<span>Đã có bản cập nhật mới</span><button type="button" style="padding:5px 12px;border-radius:9px;border:1px solid #E6C27A;background:rgba(230,194,122,.18);color:#F2D9A6;font:inherit;cursor:pointer">Tải lại</button>';
  i.querySelector("button").onclick = () => {
    runtime.Zc = true;
    (0, runtime.L0)();
  };
  document.body.appendChild(i);
}
function qx(i, n = false) {
  if (!runtime.$a) {
    let o =
      document.querySelector("#minimap") || document.querySelector("#stage");
    if (!o) return;
    runtime.$a = document.createElement("span");
    runtime.$a.id = "net-ping";
    runtime.$a.title = "Độ trễ mạng tới server (thời gian khứ hồi, trung bình)";
    o.appendChild(runtime.$a);
  }
  if (i == null) {
    runtime.Zr = [];
    runtime.g0 = false;
    runtime.$a.textContent = "Mất kết nối";
    runtime.$a.dataset.level = "bad";
    return;
  }
  if (n && !runtime.g0) ((runtime.g0 = true), (runtime.Zr = []));
  else if (!n && runtime.g0) return;
  runtime.Zr.push(i);
  if (runtime.Zr.length > 5) {
    runtime.Zr.shift();
  }
  let t = [...runtime.Zr].sort((o, a) => o - a),
    e = Math.round(t[t.length >> 1]);
  runtime.$a.textContent = `${e} ms`;
  runtime.$a.title = `Ping ${e} ms (độ trễ khứ hồi tới server)`;
  runtime.$a.dataset.level = e < 80 ? "good" : e < 200 ? "ok" : "bad";
}
async function u3(i) {
  try {
    await navigator.clipboard.writeText(i);
    (0, runtime.Jn)("Đã sao chép liên kết: " + i);
    return;
  } catch {}
  let n = document.createElement("textarea");
  n.value = i;
  n.setAttribute("readonly", "");
  n.style.cssText = "position:fixed;opacity:0;left:0;top:0";
  document.body.appendChild(n);
  n.select();
  let t = false;
  try {
    t = document.execCommand("copy");
  } catch {}
  n.remove();
  (0, runtime.Jn)(
    t ? "Đã sao chép liên kết: " + i : "Mở trên máy khác cùng Wi‑Fi: " + i,
  );
}
function Z7() {
  let i = (window.gameAudio = new GameAudio());
  ym(i, {
    speedOf: () => runtime.activeStage?.castSpeedPct || 100,
    gameSpeed: () => runtime.activeStage?.gameSpeed || 1,
    missileTimes: (n) => {
      let t = runtime.activeStage?.missileRules?.get(n);
      return t && performance.now() - (t.at || 0) < 2e3 && t.count > 1
        ? runtime.activeStage.missileTimes(n)
        : null;
    },
    vanishOf: (n) => runtime.activeStage?.vanishNames?.get(n) || null,
  });
  i.ui(1);
  for (let [n, t, e] of [
    ["a-mv", "music", "a-mus"],
    ["a-sv", "sfx", "a-sfx"],
  ]) {
    let o = queryElement("#" + n),
      a = queryElement("#" + e),
      r = () => {
        a.style.opacity = i.set[t === "music" ? "mm" : "sm"] ? 0.4 : 1;
      };
    o.value = i.set[t];
    r();
    o.addEventListener("input", () => i.setVolume(t, +o.value));
    a.addEventListener("click", () => {
      i.toggle(t);
      r();
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && i.ctx?.state === "running") {
      i.ctx.suspend().catch(() => {});
    }
  });
  runtime.activeGame.on("levelup", () => i.game(9));
  runtime.activeGame.on("snd", (n) =>
    n?.f ? i.play(n.f, 0.9, 80) : n?.g != null ? i.game(n.g) : i.ui(n?.u),
  );
  document.addEventListener(
    "click",
    (n) => {
      if (n.target.closest?.("button, .jx-slot, .slot, [data-win], .tabs *")) {
        i.ui(2);
      }
    },
    true,
  );
}
export {
  V7,
  Ux,
  L0,
  applyServerState,
  N0,
  X7,
  U7,
  Q7,
  x3,
  Y7,
  al,
  J7,
  qx,
  u3,
  Z7,
};
