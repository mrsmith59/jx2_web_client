import { installStageMethods } from "/src/engine/stage/install-methods.js";
import { createCameraMethods } from "/src/engine/stage/camera.js";
import { createAnimationMethods } from "/src/engine/stage/animation.js";
import { createLabelsMethods } from "/src/engine/stage/labels.js";
import { createRemoteAppearanceMethods } from "/src/engine/stage/remote-appearance.js";
import { createCastingMethods } from "/src/engine/stage/casting.js";
import { createMapActorsMethods } from "/src/engine/stage/map-actors.js";
import { createEffectTexturesMethods } from "/src/engine/stage/effect-textures.js";
import { createEffectTransformsMethods } from "/src/engine/stage/effect-transforms.js";
import { createCombatImpactMethods } from "/src/engine/stage/combat-impact.js";
import { createSkillEffectsMethods } from "/src/engine/stage/skill-effects.js";
import { createAurasMethods } from "/src/engine/stage/auras.js";
import { createMissilesMethods } from "/src/engine/stage/missiles.js";
import { createEffectPlaybackMethods } from "/src/engine/stage/effect-playback.js";
import { createHitEffectsMethods } from "/src/engine/stage/hit-effects.js";
import { createPlacedEffectsMethods } from "/src/engine/stage/placed-effects.js";
import { createActorSyncMethods } from "/src/engine/stage/actor-sync.js";
import { createPredictionMethods } from "/src/engine/stage/prediction.js";
import { createGraphicsMethods } from "/src/engine/stage/graphics.js";
import { createAttackAnimationMethods } from "/src/engine/stage/attack-animation.js";
import { createMovementMethods } from "/src/engine/stage/movement.js";
import { createMapStreamingMethods } from "/src/engine/stage/map-streaming.js";
import { createFrameLoopMethods } from "/src/engine/stage/frame-loop.js";
import {
  WorldRenderer,
  Mesh,
  BufferGeometry,
  BufferAttribute,
  MeshBasicMaterial,
  DataTexture,
  Texture,
} from "/src/engine/assets-renderer.js";
import { createEffectBatchRenderer } from "/src/engine/effect-batching.js";
import { sg } from "/src/engine/texture-frames.js";
import { createCharacterBatchRenderer } from "/src/engine/character-batching.js";
import { mv, Km, textDecoder } from "/src/engine/combat-effects.js";
var GameStage = class StageClass extends WorldRenderer {
  constructor(...n) {
    super(...n);
    this.game?.on?.("hitfx", (r) => this.onHitFx(r));
    let e = this.player?.constructor;
    if (
      e?.prototype &&
      !Object.getOwnPropertyDescriptor(e.prototype, "castShadow")
    ) {
      Object.defineProperty(e.prototype, "castShadow", {
        get: () => false,
        set() {},
        configurable: true,
      });
    }
    for (let r of [this.player, this.horse])
      if (r) {
        delete r.castShadow;
        for (let l of r.shadows || []) r.group.remove(l);
        r.shadows = [];
      }
    this.fxBatch = createEffectBatchRenderer(
      this.renderer,
      this.scene,
      {
        Mesh,
        BufferGeometry,
        BufferAttribute,
        MeshBasicMaterial,
        DataTexture,
      },
      {
        enqueue: (r) => this.queueActorGpu(r),
        gpuAnimation: sg(),
      },
    );
    this.charBatch = createCharacterBatchRenderer(this.renderer, this.scene, {
      Mesh,
      BufferGeometry,
      BufferAttribute,
      DataTexture,
      Texture,
    });
    this.fxGpuFormat();
    this.installMapGpu();
    let lctx = this.lctx;
    if (lctx?.measureText) {
      let measureText = lctx.measureText,
        l = new Map();
      lctx.measureText = function (d) {
        let p = this.font + "\0" + d,
          h = l.get(p);
        if (!h) {
          if (l.size > 4e3) {
            l.clear();
          }
          h = measureText.call(this, d);
          l.set(p, h);
        }
        return h;
      };
    }
    this.camZ = mv(Km) ?? 6000;
    this.fitCamera();
    let domElement = this.renderer.domElement;
    this.host?.addEventListener(
      "wheel",
      (r) => {
        if (!(r.target !== domElement || !r.deltaY)) {
          r.preventDefault();
          r.stopPropagation();
          this.zoomStep(r.deltaY < 0 ? 1 : -1);
        }
      },
      {
        capture: true,
        passive: false,
      },
    );
    document.addEventListener("visibilitychange", () => {
      if (!(document.hidden || !this.rafPaused)) {
        this.rafPaused = false;
        this.lastT = performance.now();
        requestAnimationFrame(this.loop);
      }
    });
  }
  static ["decode"](n) {
    return n
      ? textDecoder.decode(Uint8Array.from(n, (e) => e.charCodeAt(0)))
      : "";
  }
  static weaponKeyClass(n) {
    return n
      ? StageClass.decode(n)
          .replace(/\d+[a-z]*$/, "")
          .trim()
      : "";
  }
};
installStageMethods(
  GameStage,
  createCameraMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createAnimationMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createLabelsMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createRemoteAppearanceMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createCastingMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createMapActorsMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createEffectTexturesMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createEffectTransformsMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createCombatImpactMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createSkillEffectsMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createAurasMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createMissilesMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createEffectPlaybackMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createHitEffectsMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createPlacedEffectsMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createActorSyncMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createPredictionMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createGraphicsMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createAttackAnimationMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createMovementMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
installStageMethods(
  GameStage,
  createMapStreamingMethods(
    GameStage,
    Object.getPrototypeOf(GameStage.prototype),
  ),
);
installStageMethods(
  GameStage,
  createFrameLoopMethods(GameStage, Object.getPrototypeOf(GameStage.prototype)),
);
export { GameStage };
