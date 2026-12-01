import { Wa, Md } from "/src/engine/combat-effects.js";
import { FrameRateLimiter } from "/src/game/frame-rate.js";
export function createGraphicsMethods(StageClass, basePrototype) {
  const methods = {
    setQuality(n, t = false) {
      super.setQuality("high", t);
    },
    applyScale(n = this.vw, t = this.vh) {
      if (!n || !t) return;
      let o = Wa(),
        a = o === "low" ? 1 : o === "mid" ? 1.5 : 2,
        r = Math.min(globalThis.devicePixelRatio || 1, a),
        l = r;
      this.labelRatio = r;
      if (!this.realPixelRatio) {
        this.realPixelRatio = this.renderer.getPixelRatio.bind(this.renderer);
        this.renderer.getPixelRatio = () =>
          this.labelRatio ?? this.realPixelRatio();
      }
      this.sceneRatio = l;
      if (l !== this.realPixelRatio()) {
        this.renderer.setPixelRatio(l);
        this.applyCamera();
      }
    },
    applyCamera() {
      let t = this.cam,
        e = this.renderer?.domElement,
        o = e?.width && this.vw ? e.width / this.vw : 0;
      if (!o || !t?.zoom) return super.applyCamera();
      let a = 1 / (t.zoom * o),
        r = this.vw / 2 / t.zoom,
        l = this.vh / 2 / t.zoom,
        d = t.x,
        s = t.y;
      t.x = Math.round((d - r) / a) * a + r;
      t.y = Math.round((s - l) / a) * a + l;
      try {
        return super.applyCamera();
      } finally {
        t.x = d;
        t.y = s;
      }
    },
    isPhone() {
      let t = globalThis.matchMedia?.("(pointer:coarse)").matches,
        screen = globalThis.screen;
      return (
        !!(t && screen && Math.min(screen.width, screen.height) < 900) ||
        /iPhone|Android.+Mobile/i.test(globalThis.navigator?.userAgent || "")
      );
    },
    tooSoon(lastT) {
      if (!this.frameMeter) {
        this.frameMeter = new FrameRateLimiter(this.fpsFor(Md()));
        document.addEventListener("visibilitychange", () => {
          this.frameMeter.reset();
          this.lastT = performance.now();
          if (this.fpsLabel) {
            this.fpsLabel.textContent = "FPS: đang đo…";
          }
        });
      }
      if (document.hidden) {
        this.lastT = lastT;
        if (this.fpsLabel) {
          this.fpsLabel.textContent =
            "FPS: — · " +
            Math.round(1e3 / this.frameMeter.interval) +
            " mục tiêu";
        }
      }
      return !this.frameMeter.shouldRender(lastT, document.hidden) ||
        ((this.idle = this.frameMeter.interval < 30 && this.isIdle(lastT)),
        this.idle && lastT - (this.lastFrame || 0) < 32.333333333333336)
        ? true
        : ((this.lastFrame = lastT), false);
    },
    isIdle(n) {
      if (!this.inputWatch) {
        this.inputWatch = true;
        for (let e of [
          "pointerdown",
          "pointermove",
          "wheel",
          "keydown",
          "touchstart",
        ])
          addEventListener(
            e,
            () => {
              this.lastInput = performance.now();
            },
            {
              passive: true,
              capture: true,
            },
          );
      }
      return n - (this.lastInput || 0) < 1500 ||
        this.visualMoving ||
        this.P.moving ||
        this.P.dead ||
        ["attack", "react", "emote"].includes(this.curAnim) ||
        this.mark?.visible ||
        this.floats?.length ||
        this.sfxList?.length ||
        n - (this.othersAt || -1000000000) < 500
        ? false
        : Math.abs(this.pos.x - this.cam.x) < 1 &&
            Math.abs(this.pos.y / 2 - this.cam.y) < 1;
    },
    recordFrame() {
      if (!this.fpsLabel) {
        this.fpsLabel = document.createElement("span");
        this.fpsLabel.id = "render-fps";
        this.fpsLabel.textContent = "FPS: đang đo…";
        this.fpsLabel.title =
          "Số khung hình thực tế mỗi giây / mục tiêu đã chọn. AA: khử răng cưa WebGL.";
        (this.host.querySelector("#minimap") || this.host).appendChild(
          this.fpsLabel,
        );
      }
      let t = this.frameMeter.record(performance.now());
      if (t !== null) {
        this.fpsNow = Math.round(t);
        let e = this.renderer.getContext().getContextAttributes()?.antialias,
          o = Math.round(1e3 / this.frameMeter.interval),
          a = this.rafTicks || 0,
          r = this.drawN ? this.drawMs / this.drawN : 0;
        this.rafHzLast = a;
        this.drawLast = r;
        this.lateSecs =
          t < (this.idle ? 30 : o) * 0.75 ? (this.lateSecs || 0) + 1 : 0;
        this.rafTicks = 0;
        this.drawMs = 0;
        this.drawN = 0;
        this.loopSum = 0;
        this.loopN = 0;
        let l = this.idle
          ? ""
          : a < o * 0.9
            ? " · trình duyệt cấp " + a + "/s"
            : r > (1e3 / o) * 0.8
              ? " · vẽ " + r.toFixed(1) + " ms"
              : "";
        this.fpsLabel.textContent =
          "FPS: " +
          Math.round(t) +
          " / " +
          (this.idle ? "30 (nghỉ)" : o) +
          l +
          " · AA " +
          (e ? "bật" : "không hỗ trợ");
      }
    },
    loadBlades() {
      this.bladeLoad ||= fetch("assets/blades.json")
        .then((t) => t.json())
        .then((bladeData) => {
          this.bladeData = bladeData;
        })
        .catch(() => {});
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
