import {
  dd,
  pd,
  SkillEffectRenderer,
  Fn,
  Ll,
  ni,
  He,
  Dp,
  Mm,
} from "/src/engine/combat-effects.js";
import { loadMapChunk, MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { Ep, kg } from "/src/engine/texture-frames.js";
export function createPredictionMethods(StageClass, basePrototype) {
  const methods = {
    receiveMotion(n) {
      this.gameSpeed = n.gameSpeed || 1;
      if (n.time) {
        this.serverSkew = n.time - Date.now();
      }
      this.loadBlades();
      this.motion ??= new dd();
      let e = performance.now();
      if (this.motion.epoch !== void 0 && this.motion.epoch !== n.motionEpoch) {
        this.predict = this.correction = this.charge = null;
      }
      this.motion.push(n, e);
      (this.frames ??= new pd()).push(n.frame, e, n.tickHz, n.zid);
      this.snapshotHz = n.snapshotHz === 18 ? 18 : this.frames.hz;
      if (this.gridFor !== n.player.map) {
        this.loadGrid(n.player.map);
      }
      if (
        this.getAssetKey?.() &&
        this.mapView?.data?.__aoi &&
        this.mapId === n.player.map
      ) {
        let o = Math.floor(n.player.x / 16),
          a = Math.floor(n.player.y / 32),
          r = n.player.map + ":" + o + "," + a;
        if (this._aoiLast !== r) {
          this._aoiLast = r;
          this.streamMapAoi(n.player.map, o, a);
        }
      }
    },
    async streamMapAoi(n, t, e) {
      let a = this.getAssetKey?.();
      if (!a || !this.mapView || this.mapId !== n) return;
      if (this._aoiFetching) {
        this._aoiQueued = [n, t, e];
        return;
      }
      let r = 4,
        l = false;
      for (let d = -r; d <= r && !l; d++)
        for (let s = -r; s <= r && !l; s++) {
          let p = t + d + "," + (e + s);
          if (!this._aoiLoaded?.has(p)) {
            l = true;
          }
        }
      if (l) {
        this._aoiFetching = true;
        try {
          let d = await loadMapChunk(n, t, e, a, r);
          if (this.mapId !== n || !this.mapView) return;
          for (let p = -r; p <= r; p++)
            for (let h = -r; h <= r; h++)
              this._aoiLoaded?.add(t + p + "," + (e + h));
          let s = this.mapView.mergeRegions?.(d.regions) || 0;
          this.grid?.mergeRegions?.(d.regions);
          if (s > 0) {
            this.mapView.update(
              this.cam.x,
              this.cam.y,
              this.vw / 2 / this.cam.zoom,
              this.vh / 2 / this.cam.zoom,
            );
          }
        } catch {
        } finally {
          this._aoiFetching = false;
          let _aoiQueued = this._aoiQueued;
          this._aoiQueued = null;
          if (_aoiQueued && _aoiQueued[0] === this.mapId) {
            this.streamMapAoi(_aoiQueued[0], _aoiQueued[1], _aoiQueued[2]);
          }
        }
      }
    },
    async loadGrid(gridFor) {
      if (
        !(this.getAssetKey?.() && this.gridFor === gridFor && this.grid) &&
        ((this.gridFor = gridFor),
        (this.grid = null),
        (this.predict = null),
        !this.getAssetKey?.())
      )
        try {
          let e = await (
            await fetch("assets/maps/" + gridFor + ".json")
          ).json();
          if (this.gridFor === gridFor) {
            this.grid = new SkillEffectRenderer(e);
          }
        } catch {}
    },
    walkWaits(n = performance.now()) {
      let ownAction = this.ownAction;
      if (!ownAction || n >= ownAction.end || this.curAnim !== "attack")
        return false;
      let o = ownAction.type,
        a = o < 0 ? 0 : o % 100,
        r = n < ownAction.burstEnd ? Fn.BURST : Fn.ANKYLOSE,
        l = Ll(r, ni.RUN, {
          skillType: a,
          skillRawType: o < 0 ? 0 : o,
          skillExtra: ownAction.es || 0,
        });
      return l === He.WAIT || l === He.END || l === He.DROP;
    },
    castAcceptance(n, t = performance.now(), { followSkip = false } = {}) {
      let ownAction = this.ownAction;
      if (!ownAction || t >= ownAction.end || this.curAnim !== "attack")
        return null;
      let r = ownAction.type,
        l = r < 0 ? 0 : r % 100,
        d = t < ownAction.burstEnd ? Fn.BURST : Fn.ANKYLOSE,
        s = this.game.skillTable?.get(+n),
        p = Number(s?.type),
        h = Number.isFinite(p) && p >= 0 ? p : -1,
        g = Ll(d, ni.SKILL, {
          skillType: l,
          skillRawType: r < 0 ? 0 : r,
          skillExtra: ownAction.es || 0,
          sameSkill: +n === ownAction.skill,
          castNow: h >= 0 && ((+s?.es || 0) & 4) !== 0,
          newType: h >= 0 ? h % 100 : -1,
          followSkip: !!followSkip,
        });
      return g === He.WAIT && +n === ownAction.skill ? He.DROP : g;
    },
    predictMove(n, t) {
      if (this.gallopUntil > performance.now() || this.walkWaits())
        return false;
      let o = this.P,
        grid = this.grid;
      if (
        !grid ||
        this.gridFor !== o.map ||
        o.map !== this.mapId ||
        o.dead ||
        o.blocked ||
        !(o.speed > 0) ||
        this.actHolds(o.act)
      )
        return false;
      let r = this.predict
          ? [this.predict.x, this.predict.y]
          : [
              this.pos.x / MAP_CELL_SIZE - 0.5,
              this.pos.y / MAP_CELL_SIZE - 0.5,
            ],
        l = grid.approachTrap(r[0], r[1], n, t),
        d = grid.route(r[0], r[1], ...(l?.point || [n, t]));
      if (!d) return false;
      let s = [
        ...(this.predict?.trail || []).slice(-40),
        [r[0], r[1], performance.now()],
      ];
      this.predict = {
        x: r[0],
        y: r[1],
        path: d.map((p) => [p[0], p[1]]),
        speed: o.speed,
        epoch: this.motion?.epoch,
        done: 0,
        trail: s,
        walkSeen: o.walk?.id,
        cmd: null,
        answered: false,
      };
      return true;
    },
    stopPrediction() {
      let predict = this.predict;
      if (predict) {
        predict.path = [];
        predict.done = 0;
      }
    },
    cutShots() {
      Ep(this);
    },
    cutSwing(n = false) {
      if (!(!n && this.curAnim !== "attack")) {
        this.swingUntil = 0;
        this.swingLocked = 0;
        this.attackHoldUntil = 0;
        this.ownAction = null;
        this.animVer = (this.animVer || 0) + 1;
        this.chargeLoop = null;
        this.blade = null;
        if (this.curAnim === "attack") {
          this.curAnim = null;
        }
      }
    },
    skipBurst() {
      let player = this.player,
        ownAction = this.ownAction,
        o = player?.anim,
        a = performance.now();
      this.skipAt = a;
      let castGuess = this.castGuess;
      this.skippedUnconfirmed =
        castGuess && ownAction && castGuess.skill === +ownAction.skill
          ? {
              skill: castGuess.skill,
              at: a,
            }
          : null;
      this.cutShots();
      kg(this.sfxList, (d) => !d.actor && d.serial === this.castSerial, a);
      if (this.curAnim !== "attack" || !o || !player.once) {
        this.cutSwing(true);
        return;
      }
      let l = ownAction ? Math.max(0, ownAction.end - ownAction.burstEnd) : 0;
      player.t = o.ms * (o.nf - 1);
      this.seq = [];
      this.chargeLoop = null;
      this.blade = null;
      this.swingUntil = 0;
      this.swingLocked = 0;
      this.attackHoldUntil = a + l;
      this.ownAction = ownAction
        ? {
            ...ownAction,
            burstEnd: a,
            end: a + l,
          }
        : null;
      this.animVer = (this.animVer || 0) + 1;
      if (!(l > 0)) {
        this.cutSwing(true);
      }
    },
    cancelPrediction() {
      let predict = this.predict;
      if (!predict) return;
      this.predict = null;
      let lastBuffered = this.lastBuffered;
      if (lastBuffered) {
        this.correction = {
          x: predict.x - lastBuffered.x,
          y: predict.y - lastBuffered.y,
          t: performance.now(),
        };
      }
      if (
        lastBuffered &&
        Math.hypot(predict.x - lastBuffered.x, predict.y - lastBuffered.y) > 0.5
      ) {
        this.lagReport?.correction();
      }
    },
    walkedOwn(n) {
      let e = this.P,
        walk = e.walk,
        a = this.frames?.now(n);
      return !walk || a === null || a === void 0
        ? null
        : Dp(walk, e.speed, a - walk.frame, this.frames.hz);
    },
    predicted(n, t, e) {
      let predict = this.predict;
      if (!predict) return null;
      if (this.P.dead || this.P.map !== this.mapId)
        return ((this.predict = null), null);
      let walk = this.P.walk;
      if (
        walk &&
        walk.id !== predict.walkSeen &&
        (walk.cmd === predict.cmd || (walk.cmd == null && predict.answered))
      ) {
        predict.walkSeen = walk.id;
        let p = walk.path.at(-1) || [walk.x, walk.y],
          h = predict.path.at(-1) || [predict.x, predict.y];
        if (walk.cmd === predict.cmd) {
          predict.answered = true;
        }
        if (Math.hypot(p[0] - h[0], p[1] - h[1]) > 0.75)
          return (this.cancelPrediction(), null);
      }
      if (this.motion?.epoch !== predict.epoch)
        return (
          (this.predict = null),
          e &&
            Math.hypot(predict.x - e.x, predict.y - e.y) <= 12 &&
            (this.correction = {
              x: predict.x - e.x,
              y: predict.y - e.y,
              t: performance.now(),
            }),
          null
        );
      predict.speed = this.P.speed || predict.speed;
      let l = (predict.speed * t) / 1e3;
      for (; l > 0 && predict.path.length;) {
        let [p, h] = predict.path[0],
          g = Math.hypot(p - predict.x, h - predict.y);
        if (g <= l) {
          predict.x = p;
          predict.y = h;
          predict.path.shift();
          l -= g;
        } else {
          predict.x += ((p - predict.x) / g) * l;
          predict.y += ((h - predict.y) / g) * l;
          l = 0;
        }
      }
      let d = predict.trail.at(-1);
      if (!d || Math.hypot(predict.x - d[0], predict.y - d[1]) >= 0.5) {
        predict.trail.push([predict.x, predict.y, n]);
        if (predict.trail.length > 80) {
          predict.trail.shift();
        }
      }
      let s = predict.path.length > 0;
      if (!s && !predict.done) {
        predict.done = n;
      }
      if (e) {
        let p = Math.hypot(e.x - predict.x, e.y - predict.y),
          h = Mm(e, predict.trail, predict, n),
          g = e.moving ? 0 : n - h.t;
        if (
          (h.d > 2.5
            ? Math.min(
                h.d,
                Mm(
                  e,
                  [
                    [predict.x, predict.y, n],
                    ...predict.path.map((c) => [c[0], c[1], n]),
                  ],
                  predict.path.at(-1)
                    ? {
                        x: predict.path.at(-1)[0],
                        y: predict.path.at(-1)[1],
                      }
                    : predict,
                  n,
                ).d,
              )
            : h.d) > 2.5 ||
          g > (this.motion?.lag ?? 150) + 500 ||
          p > 4 + predict.speed
        )
          return (this.cancelPrediction(), null);
        if (!s && !e.moving) {
          if (p < 0.2 || n - predict.done > 1500)
            return (this.cancelPrediction(), null);
          predict.x += (e.x - predict.x) * 0.15;
          predict.y += (e.y - predict.y) * 0.15;
        }
      }
      return {
        x: predict.x,
        y: predict.y,
        moving: s,
      };
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
