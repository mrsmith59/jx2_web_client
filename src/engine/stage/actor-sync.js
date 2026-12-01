import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { xv, hv, Wa, R4, Md, Ad } from "/src/engine/combat-effects.js";
import { Tg } from "/src/engine/texture-frames.js";
import { FrameRateLimiter } from "/src/game/frame-rate.js";
export function createActorSyncMethods(StageClass, basePrototype) {
  const methods = {
    syncNpcsPlain() {
      let t = [],
        e = this.cam.x,
        o = this.cam.y,
        mapId = this.mapId,
        r = MAP_CELL_SIZE / 2;
      for (let d of this.game.npcs.values())
        if (d.map === mapId) {
          let s = d.x * MAP_CELL_SIZE + r - e,
            p = (d.y * MAP_CELL_SIZE + r) / 2 - o;
          d._d2 = s * s + p * p;
          t.push(d);
        }
      if (t.length > 1) {
        t.sort(xv);
      }
      let l = Math.min(t.length, hv);
      for (let d = 0; d < l; d++) t[d]._keep = this.frame;
      for (let [d, s] of this.npcs)
        (s.n?._keep === this.frame && s.n.map === mapId) ||
          (s.ch && this.dropBody(s.ch, s.horse),
          s.shadow && this.scene.remove(s.shadow),
          this.npcs.delete(d));
      for (let d = 0; d < l; d++) {
        let s = t[d],
          p = this.npcs.get(s.idx);
        if (p) {
          this.place(p);
        } else {
          this.spawnNpc(s);
        }
      }
      this.here = t;
    },
    remoteLookStale(n) {
      if (n.refreshing) return false;
      let player = n.n.player,
        lookMemo = n.lookMemo;
      return !lookMemo ||
        lookMemo.look !== player?.look ||
        lookMemo.gear !== player?.gear ||
        !!player?.mounted + ":" + (player?.horse || "") !== n.ridingKey ||
        this.remoteAnimKey(player) !== n.animKey
        ? true
        : lookMemo.value.key !== n.lookKey;
    },
    syncNpcs() {
      this.syncNpcsPlain();
      for (let [e, o] of this.points || []) this.npcs.set(e, o);
      let t = this.game.state?.motionTime ?? this.game.state?.time;
      if (t !== void 0)
        for (let e of this.npcs.values()) {
          let o = e.n;
          if (!o || !e.ch) continue;
          let a = o.fx ?? o.x,
            r = o.fy ?? o.y,
            l = (e.track ||= []),
            d = o.player?.motionEpoch;
          if (d !== void 0 && e.motionEpoch !== void 0 && d !== e.motionEpoch) {
            l.length = 0;
            e.vx = e.ptx = a;
            e.vy = e.pty = r;
            e.catchUp = false;
            e.dashUntil = e.drawnMoveUntil = 0;
          }
          e.motionEpoch = d;
          let s = l.at(-1);
          if (s && (t < s.t || Math.hypot(a - s.x, r - s.y) > 8)) {
            l.length = 0;
          }
          if (l.length && s.t === t) {
            s.x = a;
            s.y = r;
            continue;
          }
          l.push({
            t,
            x: a,
            y: r,
          });
          if (l.length > 12) {
            l.shift();
          }
        }
      for (let e of this.npcs.values())
        e.remote &&
          e.ready &&
          this.remoteLookStale(e) &&
          this.refreshRemote(e).catch(() => {});
    },
    supportFeetFx() {
      if (this._supportFeet && this._supportFeetFor === this.sfxData)
        return this._supportFeet;
      let t = new Set(),
        e = this.sfxData?.skills || {};
      for (let [o, a] of Object.entries(e)) {
        let r = this.game.skillTable?.get(+o);
        if (!(!r || +r.faction != 7 || +r.target == 2))
          for (let l of ["b", "t", "p", "end", "vanish"])
            for (let d of a[l] || []) t.add(d);
      }
      this._supportFeetFor = this.sfxData;
      return (this._supportFeet = t);
    },
    fxOf(n) {
      let e = this.sfxData?.skills?.[n];
      if (!e && String(this.game.skillTable?.get(n)?.type) === "20")
        return null;
      let o = super.fxOf(n);
      return o === e && Tg(e, this.game.skillTable?.get(n))
        ? (this.selfFx ||= new Map()).get(n) ||
            this.selfFx
              .set(n, {
                ...e,
                m: {
                  ...e.m,
                  auto: 1,
                },
              })
              .get(n)
        : o;
    },
    fpsFor(n) {
      return Wa() === "low" ? Math.min(30, n) : n;
    },
    setGfx(n) {
      R4(n);
      this.resize();
      this.setFpsTarget(Md());
    },
    setFpsTarget(n) {
      if (Ad.includes(n)) {
        try {
          localStorage.setItem("jx2-client-fps", String(n));
        } catch {}
        if (this.frameMeter) {
          this.frameMeter = new FrameRateLimiter(this.fpsFor(n));
          this.lastT = performance.now();
          if (this.fpsLabel) {
            this.fpsLabel.textContent = "FPS: đang đo…";
          }
        }
      }
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
