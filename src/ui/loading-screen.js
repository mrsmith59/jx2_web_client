/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var LOADING_SCENE_STYLE = [
  {
    id: "misty-mountains",
    name: "Vân Sơn Cổ Tự",
  },
  {
    id: "riverside-town",
    name: "Giang Trấn Đăng Hoa",
  },
  {
    id: "bamboo-path",
    name: "Trúc Lâm U Cảnh",
  },
  {
    id: "snowy-pass",
    name: "Tuyết Ải Biên Thành",
  },
];
var chooseLoadingScene = "jx2.loading-background.v1";
var loadingImageUrl = "";
try {
  loadingImageUrl = sessionStorage.getItem(chooseLoadingScene) || "";
} catch {}
function LOADING_SCENES(i, n = Math.random) {
  let t = LOADING_SCENE_STYLE.filter((e) => e.id !== i);
  return t[Math.floor(n() * t.length)];
}
function renderLoadingScene(i, n = LOADING_SCENES(loadingImageUrl)) {
  i.style.setProperty(
    "--loading-art",
    `url("/assets/ui/loading/${n.id}.webp")`,
  );
  i.setAttribute("data-loading-scene", n.id);
  loadingImageUrl = n.id;
  try {
    sessionStorage.setItem(chooseLoadingScene, n.id);
  } catch {}
  return n;
}
var LOADING_TIPS = [
  "Nhấn phím M hoặc bấm vào bản đồ nhỏ để mở bản đồ toàn cảnh của khu vực.",
  "Sử dụng Thần Hành Phù để di chuyển nhanh chóng giữa các đại thành thị và môn phái.",
  "Gia nhập môn phái giúp hiệp khách tu luyện võ công trấn phái uy lực vô song.",
  "Mỗi ngày hoàn thành nhiệm vụ Dã Tẩu để nhận lượng lớn kinh nghiệm và ngân lượng.",
  "Chiến trường Tống Kim mở vào các khung giờ cố định, là nơi tranh tài đỉnh cao của quần hùng.",
  "Luyện mật tịch và phụ mật tịch để gia tăng chỉ số tiềm năng và đột phá võ công.",
  "Khi bị trọng thương, tìm Chủ Dược Điếm hoặc dùng Hồi Thiên Đan để nhanh chóng phục hồi sinh lực.",
  "Trang bị cùng bộ (Set) sẽ kích hoạt các dòng ẩn thuộc tính cực kỳ mạnh mẽ.",
  "Tham gia Lãnh Địa để khai hoang, trồng trọt và hoàn thành các đơn hàng thương hội.",
  "Có thể gán kỹ năng đánh thường vào chuột trái và võ công môn phái vào chuột phải.",
  "Ngồi thiền (Phím Ngồi) giúp hồi phục sinh lực và nội lực nhanh hơn khi ở nơi an toàn.",
  "Trên điện thoại, bạn có thể vuốt bánh xe kỹ năng để chọn nhanh các chiêu thức đã học.",
  "Trang phục ngoại trang giúp hiệp khách đổi mới diện mạo mà không ảnh hưởng chỉ số chiến đấu.",
  "Kết giao hảo hữu và lập tổ đội giúp tăng thêm kinh nghiệm khi cùng nhau tiêu diệt quái vật.",
];
var LOADING_MAP_NAMES = {
  100: "Tuyền Châu Phủ",
  101: "Thành Đô Phủ",
  102: "Tương Dương Phủ",
  108: "Biện Kinh Hoàng Thành",
  109: "Phượng Tường Phủ",
  110: "Đại Lý Phủ",
  111: "Lâm An Phủ",
  112: "Dương Châu Phủ",
  200: "Thiếu Lâm Tự",
  201: "Võ Đang Sơn",
  202: "Nga My Phái",
  203: "Cái Bang Tổng Đà",
  204: "Đường Môn Gia Tộc",
  205: "Dương Gia Tướng",
  206: "Ngũ Độc Giáo",
  300: "Chiến Trường Tống Kim",
  400: "Thái Hư Ảo Cảnh",
  500: "Tàng Kiếm Sơn Trang",
};
var LoadingScreen = class i {
  constructor() {
    this.container = null;
    this.barFill = null;
    this.pctLabel = null;
    this.titleLabel = null;
    this.subtitleLabel = null;
    this.tipLabel = null;
    this.currentPct = 0;
    this.targetPct = 0;
    this.errorBox = null;
    this.failed = false;
    this.onStall = null;
    this.stallTimer = null;
    this.animTimer = null;
    this.isVisible = false;
    this.init();
    let loaderElement = document.getElementById("loader");
    if (loaderElement) {
      this.scene = renderLoadingScene(loaderElement);
    }
  }
  init() {
    if (document.getElementById("loading-screen")) {
      this.container = document.getElementById("loading-screen");
      return;
    }
    let n = document.createElement("div");
    n.id = "loading-screen";
    n.className = "ls-screen";
    n.hidden = true;
    n.innerHTML = `
      <div class="ls-backdrop"></div>
      <div class="ls-ornament top-left"></div>
      <div class="ls-ornament top-right"></div>
      <div class="ls-ornament bottom-left"></div>
      <div class="ls-ornament bottom-right"></div>
      <div class="ls-masthead"><img class="ls-brand-image" src="/assets/ui/brand/hiep-khach-truyen-ky-small.webp" width="480" height="208" alt="Hiệp Khách Truyền Kỳ" draggable="false"><small>Một bước giang hồ · Vạn dặm kỳ duyên</small></div>
      
      <div class="ls-content">
        <div class="ls-logo-badge">GIANG HỒ KỲ CẢNH</div>
        <p class="ls-scene-name"></p>
        <div class="ls-dest" hidden><img alt="" draggable="false"><span>Điểm đến</span></div>
        <p class="ls-route" hidden></p>
        <h2 class="ls-map-title">✦ ĐANG TIẾN VÀO GIANG HỒ ✦</h2>
        <p class="ls-map-sub">Đang đồng bộ dữ liệu thế giới võ lâm...</p>
        
        <div class="ls-progress-box">
          <div class="ls-bar-track" role="progressbar" aria-label="Tiến độ tải bản đồ" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="ls-bar-fill"></div>
            <div class="ls-bar-shimmer"></div>
          </div>
          <span class="ls-pct">0%</span>
        </div>
        
        <div class="ls-tip-card">
          <span class="ls-tip-icon">📜</span>
          <span class="ls-tip-text">Bí kíp bôn tẩu đang được nạp...</span>
        </div>
      </div>
    `;
    document.body.appendChild(n);
    this.container = n;
    this.barFill = n.querySelector(".ls-bar-fill");
    this.progressTrack = n.querySelector(".ls-bar-track");
    this.sceneLabel = n.querySelector(".ls-scene-name");
    this.pctLabel = n.querySelector(".ls-pct");
    this.titleLabel = n.querySelector(".ls-map-title");
    this.subtitleLabel = n.querySelector(".ls-map-sub");
    this.tipLabel = n.querySelector(".ls-tip-text");
    let t = document.createElement("style");
    t.textContent = `.ls-failed .ls-bar-fill{background:linear-gradient(90deg,#6a2418,#c4523a);box-shadow:none}
.ls-failed .ls-bar-shimmer{display:none}
.ls-error{margin:0 0 18px;padding:12px 16px;max-width:100%;border:1px solid rgba(214,96,70,.55);border-radius:10px;
  background:rgba(40,14,10,.82);color:#ffd9cc;font-size:14px;line-height:1.45}
.ls-error[hidden]{display:none}
.ls-error-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px}
.ls-error-actions button{min-height:40px;padding:8px 18px;border-radius:8px;border:1px solid #8e7339;background:rgba(20,16,12,.9);
  color:#ffe7b0;font:inherit;font-weight:700;cursor:pointer;pointer-events:auto}
.ls-error-actions button:first-child{background:linear-gradient(180deg,#c99a3c,#8a651f);color:#1a1209}`;
    n.appendChild(t);
    this.errorBox = document.createElement("div");
    this.errorBox.className = "ls-error";
    this.errorBox.hidden = true;
    this.errorBox.setAttribute("role", "alert");
    n.querySelector(".ls-progress-box").after(this.errorBox);
  }
  randomTip() {
    return LOADING_TIPS[Math.floor(Math.random() * LOADING_TIPS.length)];
  }
  show({
    mapName = "",
    mapId = null,
    fromName = "",
    tip = null,
    subtitle = "Đang đồng bộ dữ liệu cảnh vật...",
  } = {}) {
    if (!this.container) {
      this.init();
    }
    let r =
      this.scene && (this.isVisible || !this.painted)
        ? renderLoadingScene(this.container, this.scene)
        : renderLoadingScene(this.container);
    this.scene = r;
    this.painted = true;
    if (this.sceneLabel) {
      this.sceneLabel.textContent = r.name;
    }
    let l =
      mapName || (mapId && LOADING_MAP_NAMES[mapId]) || "GIANG HỒ KIẾM HIỆP";
    this.titleLabel.textContent = `✦ TIẾN VÀO ${l.toUpperCase()} ✦`;
    this.subtitleLabel.textContent = subtitle;
    this.tipLabel.textContent = tip || this.randomTip();
    let d = this.container.querySelector(".ls-dest"),
      s = this.container.querySelector(".ls-route");
    if (d && s) {
      let h = d.querySelector("img");
      h.onload = () => {
        d.hidden = false;
      };
      h.onerror = () => {
        d.hidden = true;
      };
      d.hidden = true;
      if (mapId) {
        h.src = `/assets/maps/${mapId}_mm.jpg`;
      } else {
        h.removeAttribute("src");
      }
      s.hidden = !(fromName && mapName && fromName !== mapName);
      s.textContent = s.hidden ? "" : `${fromName} → ${mapName}`;
    }
    let p = this.isVisible && !this.failed ? this.targetPct : 0;
    this.container.classList.remove("ls-fade-out", "ls-done");
    this.container.hidden = false;
    this.isVisible = true;
    this.clearError();
    this.floor = Math.min(p, 75);
    this.setProgress(15);
    this.watchDownloads();
    this.watchStall();
    return (this.gen = (this.gen || 0) + 1);
  }
  watchDownloads() {
    this.loaded = 0;
    if (!(this.observer || typeof PerformanceObserver === "undefined"))
      try {
        this.observer = new PerformanceObserver((n) => {
          if (!this.isVisible) return;
          for (let e of n.getEntries())
            /\/assets\//.test(e.name) && this.loaded++;
          let t = 15 + 60 * (1 - Math.exp(-this.loaded / 30));
          if (t > (this.targetPct || 0)) {
            this.setProgress(t, `Đang tải cảnh vật… (${this.loaded} tệp)`);
          }
        });
        this.observer.observe({
          type: "resource",
          buffered: false,
        });
      } catch {
        this.observer = null;
      }
  }
  setProgress(targetPct, t = null) {
    if (!this.failed) {
      targetPct = Math.min(
        100,
        Math.max(this.floor || 0, Math.round(targetPct)),
      );
      if (
        targetPct !== this.targetPct ||
        (t && t !== this.subtitleLabel?.textContent)
      ) {
        this.movedAt = performance.now();
      }
      this.targetPct = targetPct;
      this.progressTrack?.setAttribute("aria-valuenow", String(targetPct));
      if (this.barFill) {
        this.barFill.style.width = `${targetPct}%`;
      }
      if (this.pctLabel) {
        this.pctLabel.textContent = `${targetPct}%`;
      }
      if (t && this.subtitleLabel) {
        this.subtitleLabel.textContent = t;
      }
    }
  }
  watchStall() {
    this.movedAt = performance.now();
    clearInterval(this.stallTimer);
    this.stallTimer = setInterval(() => {
      if (!this.isVisible) {
        clearInterval(this.stallTimer);
        this.stallTimer = null;
        return;
      }
      if (this.failed || document.hidden) {
        this.movedAt = performance.now();
        return;
      }
      if (!(performance.now() - this.movedAt < i.STALL_MS)) {
        this.movedAt = performance.now();
        if (this.onStall) {
          this.onStall(this.gen);
        } else {
          this.fail("Tải quá lâu, mạng có thể đang chậm.", [
            {
              label: "Tải lại trang",
              run: () => location.reload(),
            },
          ]);
        }
      }
    }, 1e3);
  }
  fail(n, t = [], { soft = false } = {}) {
    if (!this.container) {
      this.init();
    }
    if (!this.isVisible) {
      this.container.classList.remove("ls-fade-out", "ls-done");
      this.container.hidden = false;
      this.isVisible = true;
      this.gen = (this.gen || 0) + 1;
    }
    this.failed = true;
    this.soft = soft;
    this.container.classList.remove("ls-done");
    this.container.classList.add("ls-failed");
    this.subtitleLabel.textContent = "Không vào được thế giới";
    this.errorBox.innerHTML =
      '<div class="ls-error-msg"></div><div class="ls-error-actions"></div>';
    this.errorBox.firstChild.textContent = n;
    for (let { label, run } of t) {
      let r = document.createElement("button");
      r.type = "button";
      r.textContent = label;
      r.onclick = () => {
        this.clearError();
        run();
      };
      this.errorBox.lastChild.appendChild(r);
    }
    this.errorBox.hidden = false;
    this.errorBox.querySelector("button")?.focus();
  }
  clearError() {
    this.failed = false;
    this.soft = false;
    this.movedAt = performance.now();
    this.container?.classList.remove("ls-failed");
    if (this.errorBox) {
      this.errorBox.hidden = true;
      this.errorBox.textContent = "";
    }
  }
  close() {
    this.gen = (this.gen || 0) + 1;
    this.clearError();
    if (this.container) {
      this.container.classList.remove("ls-fade-out", "ls-done");
      this.container.hidden = true;
    }
    this.isVisible = false;
  }
  async hide(n = 300, t = this.gen) {
    if (
      !(!this.isVisible || t !== this.gen || (this.failed && !this.soft)) &&
      (this.failed && this.clearError(),
      this.setProgress(100, "Đã hoàn tất tải cảnh quan!"),
      this.container?.classList.add("ls-done"),
      await new Promise((e) => setTimeout(e, n)),
      t === this.gen)
    ) {
      if (this.container) {
        this.container.classList.add("ls-fade-out");
        await new Promise((e) => setTimeout(e, 350));
        this.container.classList.remove("ls-fade-out");
        if (t !== this.gen) return;
        this.container.classList.remove("ls-done");
        this.container.hidden = true;
      }
      this.isVisible = false;
    }
  }
};
export { LoadingScreen };
