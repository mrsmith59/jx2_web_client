import { sh, ql, Pl, uv, gv, Gm, Km } from "/src/engine/combat-effects.js";
import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
export function createCameraMethods(StageClass, basePrototype) {
  const methods = {
    cameraZ() {
      return Math.min(sh(this.vw), Math.max(ql.min, this.camZ));
    },
    pcZoom() {
      return Pl(Math.min(ql.start, sh(this.vw)));
    },
    cameraLift() {
      return this.cameraByScreen === false ? 0 : uv;
    },
    phoneFarZoom() {
      return Math.sqrt((this.vw * this.vh) / gv) || 1;
    },
    fitCamera() {
      if (this.cameraByScreen === false) {
        if (this.phoneView > 0) {
          this.cam.zoom = this.phoneFarZoom() * this.phoneView;
          this.applyCamera();
        }
        return;
      }
      if (this.camZ !== void 0) {
        this.cam.zoom = Pl(this.cameraZ());
        this.applyCamera();
      }
    },
    resize() {
      this.applyScale(this.host.clientWidth, this.host.clientHeight);
      super.resize();
      this.fitCamera();
    },
    viewCells() {
      let t =
        this.cameraByScreen === false ? this.phoneFarZoom() : Pl(sh(this.vw));
      return Math.hypot(
        this.vw / 2 / t / MAP_CELL_SIZE,
        (this.vh / 2 / t + this.cameraLift()) / (MAP_CELL_SIZE / 2),
      );
    },
    desktopCamera() {
      this.cameraByScreen = true;
      this.fitCamera();
      this.syncSoon?.();
      this.onZoom?.(this.cam.zoom);
      return this.cam.zoom;
    },
    setZoom(n) {
      this.camZ = Math.round(+n > 0 && Number.isFinite(+n) ? Gm(+n) : ql.start);
      this.camZ = this.cameraZ();
      try {
        localStorage.setItem(Km, String(this.camZ));
      } catch {}
      return this.desktopCamera();
    },
    zoomStep(n) {
      return this.setZoom(Pl(Gm(this.cam.zoom) - n * ql.step));
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
