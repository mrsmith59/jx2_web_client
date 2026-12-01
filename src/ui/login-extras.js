import { LoadingScreen } from "/src/ui/loading-screen.js";
import { x2, A8, loadingScreen } from "/src/ui/desktop-layout.js";
function createBetaNotice() {
  let i = null,
    n = null,
    t = false;
  try {
    t = localStorage.getItem(x2) === "1";
  } catch {}
  let e = () => {
    if (!(!i || i.hidden)) {
      i.hidden = true;
      try {
        localStorage.setItem(x2, "1");
      } catch {}
      if (n?.isConnected && n.getClientRects().length) {
        n.focus();
      }
    }
  };
  function o() {
    if (t) return;
    t = true;
    n = document.activeElement;
    let a = document.createElement("style");
    a.id = "closed-beta-notice-style";
    a.textContent = A8;
    document.head.append(a);
    i = document.createElement("div");
    i.id = "closed-beta-notice";
    i.innerHTML = `<section class="cb2-dialog" role="dialog" aria-modal="true" aria-labelledby="cb2-title" aria-describedby="cb2-intro">
      <div class="cb2-head"><div><span class="cb2-kicker">HIỆP KHÁCH TRUYỀN KỲ · THÔNG BÁO</span><h2 id="cb2-title">Test Closed Beta 2</h2></div><button type="button" class="cb2-close" aria-label="Đóng thông báo">×</button></div>
      <div class="cb2-body" tabindex="0"><p id="cb2-intro">Game hiện đang ở phiên bản <b>Test Closed Beta 2</b>. Mời các bạn cùng kiểm thử tính năng, độ ổn định và giao diện trên PC, iPad và điện thoại.</p>
        <h3>Dùng GM để kiểm thử những gì?</h3><p>Nếu tài khoản được cấp quyền GM, bạn có thể dùng menu GM để chuẩn bị nhân vật và thử các nội dung sau:</p>
        <ul><li><b>Nhân vật & võ công:</b> chỉnh cấp, chọn môn phái và học kỹ năng để kiểm tra sát thương, tầm đánh, hồi chiêu, buff và chiến đấu PvE/PvP.</li>
        <li><b>Trang bị & vật phẩm:</b> nhận đồ test, dược phẩm, mật tịch và ngân lượng; thử mặc/tháo, cường hóa, tách đồ, hành trang và kho.</li>
        <li><b>Bản đồ & hoạt động:</b> dịch chuyển đến khu vực cần thử; kiểm tra tải map, NPC, nhiệm vụ, Auto và chiến trường.</li></ul>
        <h3>Các tính năng cần kiểm tra thêm</h3><p>Giao dịch, bày bán và mua hàng; kéo thả vật phẩm; lưu thiết lập, kết nối lại; bố cục và thao tác trên PC/mobile.</p>
        <div class="cb2-note"><b>Khi gặp lỗi</b><p>Vui lòng gửi ảnh/video, tên nhân vật, bản game đang chơi, map/tọa độ, thiết bị/trình duyệt và các bước tái hiện để nhóm phát triển kiểm tra.</p></div>
      </div><footer class="cb2-foot"><button type="button" class="cb2-confirm">Đã hiểu · Vào game</button></footer>
    </section>`;
    i.querySelector(".cb2-close").onclick = e;
    i.querySelector(".cb2-confirm").onclick = e;
    for (let r of [
      "pointerdown",
      "pointerup",
      "pointermove",
      "click",
      "touchstart",
      "touchend",
      "mousedown",
      "wheel",
    ])
      i.addEventListener(r, (l) => l.stopPropagation());
    document.body.append(i);
    i.querySelector(".cb2-confirm").focus();
  }
  document.addEventListener(
    "keydown",
    (a) => {
      if (!(!i || i.hidden)) {
        a.stopImmediatePropagation();
        if (a.key === "Escape") {
          a.preventDefault();
          e();
          return;
        }
        if (a.key === "Tab") {
          let r = [...i.querySelectorAll('button,[tabindex="0"]')],
            l = r.indexOf(document.activeElement),
            d = a.shiftKey
              ? l <= 0
                ? r.length - 1
                : l - 1
              : (l + 1) % r.length;
          a.preventDefault();
          r[d].focus();
        }
      }
    },
    true,
  );
  return {
    open: o,
  };
}
async function c0(i, { timeout = 3e4, tries = 2 } = {}) {
  for (let e = 1; ; e++)
    try {
      let response = await fetch(i, {
        signal: AbortSignal.timeout ? AbortSignal.timeout(timeout) : void 0,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (e >= tries)
        throw new Error(
          `Không tải được ${i.split("/").pop()} (${error?.name === "TimeoutError" ? "quá thời gian" : error?.message || error})`,
        );
    }
}
function installWorldEntryRecovery({ hub, worldStarted, getStage, getState }) {
  let o = hub.enterGame.bind(hub),
    a = hub.showAlert.bind(hub),
    r = false,
    l = createBetaNotice(),
    d = false;
  hub.enterGame = async (s) => {
    let p = hub.characters?.find((u) => u.index === s);
    if (r || !p) return;
    r = true;
    let h = null;
    hub.showAlert = (u, c = "error") => {
      if (c === "error") {
        h = u;
      }
      a(u, c);
    };
    loadingScreen.show({
      subtitle: `Đang đưa ${p.name || "nhân vật"} vào thế giới…`,
    });
    loadingScreen.setProgress(8);
    try {
      await o(s);
    } catch (error) {
      h = error?.message || String(error);
    } finally {
      hub.showAlert = a;
      r = false;
    }
    if (!h) return;
    console.warn("Vào game thất bại:", h);
    let g = () => {
      if (worldStarted()) {
        location.reload();
      } else {
        loadingScreen.close();
      }
    };
    loadingScreen.fail(
      h,
      worldStarted()
        ? [
            {
              label: "Tải lại trang",
              run: g,
            },
          ]
        : [
            {
              label: "Thử lại",
              run: () => hub.enterGame(s),
            },
            {
              label: "Về chọn nhân vật",
              run: g,
            },
          ],
    );
  };
  loadingScreen.onStall = (s) => {
    let p = getStage(),
      h = getState();
    if (p?.mapLoaded && h && p.mapId === h.player?.map) {
      console.warn(
        `Loading screen: no progress for ${LoadingScreen.STALL_MS / 1e3} s, starting with the map still loading`,
      );
      loadingScreen.hide(0, s);
      return;
    }
    loadingScreen.fail(
      "Tải dữ liệu quá lâu: mạng đang chậm hoặc máy chủ chưa trả lời.",
      [
        {
          label: "Chờ thêm",
          run: () =>
            loadingScreen.setProgress(
              loadingScreen.targetPct,
              "Đang chờ thêm…",
            ),
        },
        {
          label: "Tải lại trang",
          run: () => location.reload(),
        },
      ],
      {
        soft: true,
      },
    );
  };
  setInterval(() => {
    let s = getState(),
      p = getStage();
    if (
      !d &&
      worldStarted() &&
      s?.player?.fight === 0 &&
      !s.player.dead &&
      p?.mapLoaded &&
      p.mapId === s.player.map &&
      !loadingScreen.isVisible &&
      !loadingScreen.failed
    ) {
      d = true;
      l.open();
    }
    if (
      !loadingScreen.isVisible ||
      loadingScreen.failed ||
      loadingScreen.targetPct >= 100
    )
      return;
    let h = getStage()?.mapView;
    if (!h?.mats?.size) return;
    let ready = 0,
      total = 0;
    if (h.screenWait?.total) ({ ready, total } = h.screenWait);
    else
      for (let m of h.mats.values())
        (total++, m.map?.userData?.ready && ready++);
    let c = 75 + (20 * ready) / total;
    if (Math.round(c) > loadingScreen.targetPct || ready === total) {
      loadingScreen.setProgress(
        Math.max(c, loadingScreen.targetPct),
        `Đang tải cảnh vật… ${ready}/${total}`,
      );
    }
  }, 250);
}
var m2 = "jx2web.login-music";
var AUDIO_LOGIN_CB2_BAMBOO_GUZHENG_PATH =
  "/assets/audio/login-cb2-bamboo-guzheng.mp3";
function createLoginMusic({ worldStarted }) {
  let n = false,
    t = false,
    e = true;
  try {
    e = localStorage.getItem(m2) !== "off";
  } catch {}
  let audio = new Audio();
  audio.src = AUDIO_LOGIN_CB2_BAMBOO_GUZHENG_PATH;
  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0.18;
  let a = document.createElement("button");
  a.id = "login-music-toggle";
  a.type = "button";
  a.setAttribute("aria-label", "Bật nhạc đăng nhập");
  a.title = "Chinese Bamboo Flute & Guzheng — ChineseZenMusic";
  let r = document.createElement("style");
  r.textContent =
    "#login-music-toggle#login-music-toggle#login-music-toggle{position:fixed;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:11000;display:block;min-height:40px;padding:8px 14px;border:1px solid #b99a61;border-radius:20px;background:#252321e8;color:#f0d7a1;font:600 13px/1.2 system-ui;cursor:pointer}#login-music-toggle#login-music-toggle#login-music-toggle[hidden]{display:none}";
  document.head.append(r);
  document.body.append(a);
  let l = () => {
      a.textContent = t ? "♫ Nhạc: Bật" : "♫ Bật nhạc";
      a.setAttribute("aria-pressed", String(t));
      a.setAttribute(
        "aria-label",
        t ? "Tắt nhạc đăng nhập" : "Bật nhạc đăng nhập",
      );
    },
    d = () => {
      if (!n) {
        n = true;
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        a.remove();
        r.remove();
        document.removeEventListener("pointerdown", p, true);
        document.removeEventListener("keydown", p, true);
        document.removeEventListener("visibilitychange", h);
      }
    },
    s = async () => {
      if (!(n || !e || document.hidden)) {
        if (worldStarted()) {
          d();
          return;
        }
        try {
          await audio.play();
          if (n) {
            audio.pause();
            return;
          }
          t = true;
        } catch {
          t = false;
        }
        l();
      }
    },
    p = (g) => {
      if (!g.target?.closest?.("#login-music-toggle")) {
        s();
      }
    },
    h = () => {
      if (document.hidden) {
        audio.pause();
        t = false;
        l();
      } else {
        s();
      }
    };
  a.onclick = () => {
    e = !t;
    if (e) {
      s();
    } else {
      audio.pause();
      t = false;
      l();
    }
    try {
      localStorage.setItem(m2, e ? "on" : "off");
    } catch {}
  };
  audio.addEventListener("error", () => {
    t = false;
    l();
  });
  document.addEventListener("pointerdown", p, true);
  document.addEventListener("keydown", p, true);
  document.addEventListener("visibilitychange", h);
  l();
  return {
    stop: d,
  };
}
function S2() {
  if (
    new URLSearchParams(globalThis.location?.search || "").get("perf") !== "1"
  )
    return;
  let PerformanceObserver = globalThis.PerformanceObserver;
  if (
    !PerformanceObserver?.supportedEntryTypes?.includes("long-animation-frame")
  )
    return;
  let n = 0,
    performanceObserver = new PerformanceObserver((e) => {
      for (let o of e.getEntries()) {
        if (++n > 100) {
          performanceObserver.disconnect();
          return;
        }
        let a = [...(o.scripts || [])]
          .sort((r, l) => l.duration - r.duration)
          .slice(0, 5)
          .map((r) => {
            let l = "";
            try {
              l = new URL(r.sourceURL).pathname;
            } catch {}
            return {
              source: l,
              fn: r.sourceFunctionName || "",
              position: r.sourceCharPosition,
              duration: r.duration,
              forcedLayout: r.forcedStyleAndLayoutDuration,
            };
          });
        console.info(
          "JX2_LONG_FRAME " +
            JSON.stringify({
              start: o.startTime,
              duration: o.duration,
              blocking: o.blockingDuration,
              renderStart: o.renderStart,
              layoutStart: o.styleAndLayoutStart,
              scripts: a,
            }),
        );
      }
    });
  performanceObserver.observe({
    type: "long-animation-frame",
    buffered: true,
  });
  return performanceObserver;
}
var Ds = (i, n) => {
  if (!i.length) return 0;
  let t = [...i].sort((e, o) => e - o);
  return Math.round(t[Math.min(t.length - 1, Math.floor(t.length * n))]);
};
export { S2, Ds, createLoginMusic, c0, installWorldEntryRecovery };
