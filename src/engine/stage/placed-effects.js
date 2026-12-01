import { MAP_CELL_SIZE, WORLD_SCALE } from "/src/engine/assets-renderer.js";
export function createPlacedEffectsMethods(StageClass, basePrototype) {
  const methods = {
    showDestination(n, t) {
      let o = n * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        a = t * MAP_CELL_SIZE + MAP_CELL_SIZE / 2;
      this.mark.material.color.set(16765498);
      this.mark.position.set(o, -a / 2, (a / 2) * WORLD_SCALE - 0.05);
      this.mark.visible = true;
      this.markAt = performance.now();
      this.markCell = [o, a];
    },
    tickDestination(n) {
      if (!this.markAt || !this.mark.visible) return;
      let e = n - this.markAt,
        o =
          Math.hypot(
            this.pos.x - this.markCell[0],
            this.pos.y - this.markCell[1],
          ) < MAP_CELL_SIZE;
      if (e > 2e3 || (e > 300 && o)) {
        this.mark.visible = false;
        this.markAt = 0;
        return;
      }
      let a = 1 + 0.35 * Math.sin(e / 90);
      this.mark.scale.set(1.6 * a, 0.8 * a, 1);
      this.mark.material.opacity = Math.max(0.25, 0.95 - e / 2600);
    },
    cursorFor(n) {
      let e = (StageClass.cursors ||= (() => {
        let r = (l, d) =>
          'url("data:image/svg+xml;utf8,' +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
              l +
              "</svg>",
          ) +
          '") ' +
          d;
        return {
          walk: r(
            '<path d="M3 2 L3 25 L9 19 L13.5 29 L17.5 27.2 L13 17.5 L21.5 17.5 Z" fill="#f7d36b" stroke="#3a2406" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.5 7 L5.5 19.5 L9.6 15.6" fill="none" stroke="#fff6d0" stroke-width="1.2" stroke-linecap="round"/>',
            "3 2, default",
          ),
          sword: r(
            '<path d="M3 3 L19 19" stroke="#3a2406" stroke-width="5" stroke-linecap="round"/><path d="M3 3 L19 19" stroke="#e8eef5" stroke-width="2.6" stroke-linecap="round"/><path d="M15 23 L23 15" stroke="#3a2406" stroke-width="4.5" stroke-linecap="round"/><path d="M15 23 L23 15" stroke="#f7d36b" stroke-width="2.4" stroke-linecap="round"/><path d="M21 21 L28 28" stroke="#3a2406" stroke-width="4.5" stroke-linecap="round"/><path d="M21 21 L28 28" stroke="#a8741f" stroke-width="2.4" stroke-linecap="round"/>',
            "3 3, crosshair",
          ),
          talk: r(
            '<path d="M4 5 H27 a2 2 0 0 1 2 2 V19 a2 2 0 0 1 -2 2 H14 L8 27 V21 H4 a2 2 0 0 1 -2 -2 V7 a2 2 0 0 1 2 -2 Z" fill="#f7d36b" stroke="#3a2406" stroke-width="1.6"/><circle cx="10" cy="13" r="1.8" fill="#3a2406"/><circle cx="15.5" cy="13" r="1.8" fill="#3a2406"/><circle cx="21" cy="13" r="1.8" fill="#3a2406"/>',
            "4 5, pointer",
          ),
        };
      })());
      if (!n) return e.walk;
      let o = this.game.npcs.get(n);
      return o
        ? this.game.combat.isMonster(o)
          ? o.mon?.dead
            ? e.walk
            : e.sword
          : e.talk
        : e.walk;
    },
    addPlaced(n, t, e) {
      return !this.mapView || !n?.id
        ? null
        : (this.sendCommand?.("build", {
            res: n.id,
            x: Math.round(t),
            y: Math.round(e),
          }),
          {
            pending: true,
          });
    },
    addPlacedCombo(n, t, e, o) {
      return !this.mapView || !n?.length || !o
        ? null
        : (this.sendCommand?.("build", {
            res: o,
            x: Math.round(t),
            y: Math.round(e),
          }),
          o);
    },
    removePlaced(n) {
      this.sendCommand?.("unbuild", {
        id: n,
      });
      return true;
    },
    removeCombo(n) {
      this.sendCommand?.("unbuild", {
        id: n,
      });
      return 1;
    },
    syncBuilds() {
      let mapView = this.mapView;
      if (!mapView) return;
      let e = new Map(
        (this.P.mapBuilds || [])
          .filter((o) => o.map === this.mapId)
          .map((o) => [o.uid, o]),
      );
      for (let o of [...mapView.custom.keys()])
        e.has(o) || mapView.removeCustom(o);
      for (let [o, a] of e) mapView.custom.has(o) || mapView.placeCustom(a);
    },
    addPoint(n, t, e) {
      (this.points ||= new Map()).set(n, {
        n: {
          idx: n,
        },
        ready: false,
        sx: t,
        sy: e,
      });
      this.npcs.set(n, this.points.get(n));
    },
    removePoint(n) {
      this.points?.delete(n);
      if (this.npcs.get(n)?.n?.idx === n && !this.npcs.get(n).ch) {
        this.npcs.delete(n);
      }
    },
    dropBody(n, t) {
      this.scene.remove(n.group);
      for (let a of [n, t]) {
        for (let r of a?.parts || []) r.geo.dispose();
        for (let r of a?.attach || []) r.part?.geo?.dispose();
      }
      let o = new Set();
      n.group.traverse((a) => {
        if (a.skeleton) {
          o.add(a.skeleton);
        }
      });
      for (let a of o) a.dispose();
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
