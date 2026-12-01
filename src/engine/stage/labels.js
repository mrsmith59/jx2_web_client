import {
  MeshBasicMaterial,
  Scene,
  OrthographicCamera,
  MAP_CELL_SIZE,
} from "/src/engine/assets-renderer.js";
import { renderCharacterPreviewCanvas } from "/src/engine/stage-overlays.js";
import { I4, F4, ia, oh, qm, hm } from "/src/engine/combat-effects.js";
import { TextSpriteCache } from "/src/engine/text-sprites.js";
import { wl, CHAT_FACES } from "/src/ui/chat-faces.js";
export function createLabelsMethods(StageClass, basePrototype) {
  const methods = {
    npcPortrait(n, t = 112) {
      let o = this.npcs?.get(n);
      if (!o?.ch?.group || !o.ready || o.sx === void 0)
        return Promise.resolve("");
      let a = (this._portraits ||= new Map()),
        r = n + ":" + (o.lookKey || o.n?.type || "");
      if (a.has(r)) return a.get(r);
      let l = new Promise((d) =>
        (this._portraitAsks ||= []).push({
          actor: o,
          size: t,
          resolve: d,
        }),
      );
      a.set(r, l);
      l.then((d) => {
        if (!d) {
          a.delete(r);
        }
      });
      return l;
    },
    drawPortraits() {
      let _portraitAsks = this._portraitAsks;
      this._portraitAsks = [];
      let renderer = this.renderer,
        domElement = renderer.domElement,
        a = 7,
        r = domElement.width / Math.max(1, this.vw),
        l = [];
      this.scene.traverse((h) => {
        if (h.isLight) {
          h.layers.enable(a);
          l.push(h);
        }
      });
      let color = new MeshBasicMaterial().color,
        s = renderer.getClearAlpha(),
        background = this.scene.background;
      renderer.getClearColor(color);
      this.scene.background = null;
      for (let { actor, size, resolve } of _portraitAsks) {
        let c = actor.ch?.group;
        if (!c) {
          resolve("");
          continue;
        }
        let m = actor.h || 70,
          f = this.camera.clone(),
          w = m * 0.32;
        Object.assign(f, {
          left: -w,
          right: w,
          top: w,
          bottom: -w,
          zoom: 1,
        });
        f.position.x = actor.sx;
        f.position.y = -actor.sy + m * 0.8;
        f.updateProjectionMatrix();
        f.updateMatrixWorld();
        f.layers.set(a);
        c.traverse((b) => b.layers.enable(a));
        let x = Math.round(size * r);
        try {
          renderer.setScissorTest(true);
          renderer.setScissor(0, 0, size, size);
          renderer.setViewport(0, 0, size, size);
          renderer.setClearColor(3026996, 1);
          renderer.clear();
          renderer.render(this.scene, f);
          let b = document.createElement("canvas");
          b.width = b.height = size * 2;
          b.getContext("2d").drawImage(
            domElement,
            0,
            domElement.height - x,
            x,
            x,
            0,
            0,
            b.width,
            b.height,
          );
          resolve(b.toDataURL("image/png"));
        } catch {
          resolve("");
        }
        c.traverse((b) => b.layers.disable(a));
      }
      for (let h of l) h.layers.disable(a);
      this.scene.background = background;
      renderer.setClearColor(color, s);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, this.vw, this.vh);
    },
    drawMirror() {
      let mirror = this.mirror,
        clientWidth = mirror.clientWidth,
        clientHeight = mirror.clientHeight;
      if (!mirror.isConnected) {
        this.mirror = null;
        return;
      }
      this._mirrorTick = !this._mirrorTick;
      if (!clientWidth || !clientHeight || !this._mirrorTick) return;
      let renderer = this.renderer,
        domElement = renderer.domElement,
        l = domElement.width / Math.max(1, this.vw),
        d = this.ph || 88,
        s = d * 0.8,
        p = (this._mirrorCam ||= this.camera.clone());
      p.copy(this.camera);
      Object.assign(p, {
        left: (-s * clientWidth) / clientHeight,
        right: (s * clientWidth) / clientHeight,
        top: s,
        bottom: -s,
        zoom: 1,
      });
      p.position.x = this.pos.x;
      p.position.y = -this.pos.y / 2 + d * 0.55;
      p.updateProjectionMatrix();
      p.updateMatrixWorld();
      let h = Math.round(clientWidth * l),
        g = Math.round(clientHeight * l),
        u = 6;
      if (mirror.width !== h || mirror.height !== g) {
        mirror.width = h;
        mirror.height = g;
      }
      p.layers.set(u);
      let c = [];
      this.scene.traverse((x) => {
        if (x.isLight) {
          x.layers.enable(u);
          c.push(x);
        }
      });
      this.player?.group?.traverse((x) => {
        x.layers.enable(u);
        c.push(x);
      });
      for (let x of this.sfxList)
        if (x.opt?.stateKey?.startsWith("orn:self:"))
          for (let { m } of x.meshes) (m.layers.enable(u), c.push(m));
      let color = new MeshBasicMaterial().color,
        f = renderer.getClearAlpha(),
        background = this.scene.background;
      renderer.getClearColor(color);
      this.scene.background = null;
      try {
        renderer.setScissorTest(true);
        renderer.setScissor(0, 0, clientWidth, clientHeight);
        renderer.setViewport(0, 0, clientWidth, clientHeight);
        if (this.fxBatch) {
          this.fxBatch.on = false;
        }
        renderer.setClearColor(2105893, 1);
        renderer.clear();
        renderer.render(this.scene, p);
        mirror
          .getContext("2d")
          .drawImage(domElement, 0, domElement.height - g, h, g, 0, 0, h, g);
      } catch {}
      if (this.fxBatch) {
        this.fxBatch.on = true;
      }
      for (let x of c) x.layers.disable(u);
      this.scene.background = background;
      renderer.setClearColor(color, f);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, this.vw, this.vh);
    },
    previewImage(n = 220, t = 320) {
      this.characterPreview ||= renderCharacterPreviewCanvas(this, {
        Scene,
        OrthographicCamera,
      });
      return this.characterPreview.picture(n, t);
    },
    previewStep(n) {
      return this.characterPreview?.step(n) || null;
    },
    headTop(n) {
      let e = !n,
        o = e ? this.ph : n.h,
        a = Number.isFinite(o) && o > 0 ? o : e ? 88 : 70;
      if (!e && !n.remote) return a;
      let r = n || this;
      if (r.headFrame === this.labelFrame && Number.isFinite(r.headTopY))
        return r.headTopY;
      let l =
          this.player?.group &&
          (this.headVec ||= this.player.group.position.clone()),
        d = l
          ? this.boneWorld(
              e
                ? {
                    player: true,
                  }
                : {
                    npc: n.n.idx,
                  },
              I4,
              l,
            )
          : null,
        s = d == null ? NaN : (l.y + d) * F4,
        p = Number.isFinite(s) && s > 0 ? s : a;
      r.headTopY =
        !Number.isFinite(r.headTopY) || Math.abs(p - r.headTopY) > 60
          ? p
          : r.headTopY + (p - r.headTopY) * 0.3;
      r.headFrame = this.labelFrame;
      return r.headTopY;
    },
    labelLift(n) {
      return (
        this.headTop(n) +
        (ia.gap + ia.barH + ia.space + ia.half + (n?.bossBar ? 4 : 0)) /
          this.cam.zoom
      );
    },
    nameText(n, t, e, o, a) {
      let l = this.renderer.getPixelRatio();
      if (
        !(this.textSprites ||= new TextSpriteCache()).draw(n, t, e, o, a, l)
      ) {
        n.lineJoin = "round";
        n.lineWidth = 3 * l;
        n.strokeStyle = "rgba(0,0,0,.9)";
        n.strokeText(t, e, o);
        n.fillStyle = a;
        n.fillText(t, e, o);
      }
    },
    say(n) {
      let e = String(n?.text || "")
        .replace(/<(?!pic=\d{1,3}>)[^>]*>/g, "")
        .trim();
      if (!e) return;
      let o =
        n.npc !== void 0
          ? n.npc
          : n.self
            ? "self"
            : n.from !== void 0
              ? -(1e6 + n.from)
              : null;
      if (o !== null) {
        (this.bubbles ||= new Map()).set(o, {
          text: e,
          until: performance.now() + 2e4,
        });
      }
    },
    chatting(n) {
      let e = this.bubbles?.get(n);
      return !!(e && e.until > performance.now());
    },
    faceImage(n) {
      let e = (this.faceImgs ??= new Map()),
        o = e.get(n);
      if (!o) {
        o = new Image();
        o.src = wl(n);
        e.set(n, o);
      }
      return o;
    },
    drawBubbles() {
      if (!this.bubbles?.size) return;
      let lctx = this.lctx,
        e = this.renderer.getPixelRatio(),
        zoom = this.cam.zoom,
        a = performance.now(),
        width = this.labels.width;
      lctx.save();
      lctx.font = 12 * e + "px system-ui,sans-serif";
      lctx.textAlign = "left";
      lctx.textBaseline = "middle";
      for (let [l, d] of this.bubbles) {
        if (d.until < a) {
          this.bubbles.delete(l);
          continue;
        }
        let s, p, h;
        if (l === "self") {
          if (this.P.map !== this.mapId) continue;
          s = this.pos.x;
          p = this.pos.y / 2;
          h = this.labelLift(null);
        } else {
          let P = this.npcs.get(l);
          if (!P?.ready || P.sx === void 0 || !P.ch?.group?.visible) continue;
          s = P.sx;
          p = P.sy;
          h = this.labelLift(P);
        }
        let g =
            l === "self"
              ? this.P.name
              : (() => {
                  let q = this.npcs.get(l);
                  return q?.n?.player?.name || q?.n?.name || "";
                })(),
          u = 180 * e,
          c = lctx.measureText(" ").width,
          m = [],
          f = [],
          w = 0,
          x = false,
          b = (P) =>
            P.pic === void 0
              ? lctx.measureText(P.txt).width
              : (CHAT_FACES.faces[P.pic]?.[2] || 0) * e,
          v = g ? this.text(g) + ":" : "";
        for (let P of (v ? v + " " + d.text : d.text)
          .split(/\s+/)
          .filter(Boolean)) {
          let q = P.split(/<pic=(\d{1,3})>/)
            .map((D, V) =>
              V % 2
                ? {
                    pic: +D,
                  }
                : {
                    txt: D,
                  },
            )
            .filter((D) =>
              D.pic !== void 0 ? CHAT_FACES.faces[D.pic]?.[2] : D.txt,
            );
          if (!q.length) continue;
          x ||= q.some((D) => D.pic !== void 0);
          let N = q.reduce((D, V) => D + b(V), 0);
          if (f.length && w + c + N > u) {
            m.push([f, w]);
            f = [];
            w = 0;
          }
          if (f.length) {
            f.push({
              txt: " ",
            });
            w += c;
          }
          f.push(...q);
          w += N;
        }
        if (f.length) {
          m.push([f, w]);
        }
        if (m.length > 3) {
          m.length = 3;
          m[2][0].push({
            txt: "…",
          });
          m[2][1] += lctx.measureText("…").width;
        }
        let y = (x ? 21 : 15) * e,
          k = Math.min(u, Math.max(...m.map((P) => P[1]))) + 12 * e,
          C = m.length * y + 8 * e,
          T = ((s - this.cam.x) * zoom + this.vw / 2) * e,
          $ = ((p - h - this.cam.y) * zoom + this.vh / 2) * e + 11 * e;
        if (T < -k || T > width + k || $ < 0) continue;
        let M = $ - C,
          E = Math.min(1, (d.until - a) / 400);
        if (l !== "self") {
          let P = this.npcs.get(l);
          P.tagTop = M;
          P.tagAt = this.labelFrame;
        }
        lctx.globalAlpha = E;
        let S =
          l === "self" || (typeof l === "number" && l <= -1000000)
            ? "#f0f2f4"
            : "#ffe680";
        m.forEach(([P, q], N) => {
          let V = T - Math.min(u, q) / 2,
            ft = M + 4 * e + y * (N + 0.5);
          for (let Q of P) {
            if (Q.pic === void 0) {
              this.nameText(lctx, Q.txt, V, ft, S);
              V += lctx.measureText(Q.txt).width;
              continue;
            }
            let [, , X, lt, jt, _t] = CHAT_FACES.faces[Q.pic],
              st = this.faceImage(Q.pic);
            if (st.complete && st.naturalWidth) {
              lctx.drawImage(
                st,
                (Math.floor(a / _t) % jt) * X,
                0,
                X,
                lt,
                V,
                ft - (lt * e) / 2,
                X * e,
                lt * e,
              );
            }
            V += X * e;
          }
        });
        lctx.globalAlpha = 1;
      }
      lctx.restore();
    },
    drawLabels() {
      this.labelFrame = (this.labelFrame || 0) + 1;
      let here = this.here,
        e = (o) => o.player?.latent || this.nearHidden(o) || this.npcHidden(o);
      if (here?.some(e)) {
        this.here = here.filter((o) => !e(o));
      }
      try {
        this.drawLabelsSeen();
      } finally {
        this.here = here;
      }
    },
    drawLabelsSeen() {
      for (let s of this.here || []) {
        let p = this.npcs.get(s.idx);
        if (p) {
          p.bossBar = !!(s.mon?.boss && !s.mon.dead);
        }
      }
      {
        let here = this.here,
          name = this.P.name,
          h = (u) => this.chatting(u.idx),
          g = (u) =>
            u.player &&
            this.npcs.get(u.idx)?.ch?.group?.visible &&
            this.npcs.get(u.idx).ready;
        if (here?.some((u) => u.summon || u.player || h(u))) {
          this.here = here.filter((u) => !u.summon && !h(u) && !g(u));
        }
        if (this.P.map === this.mapId) {
          this.P.name = "";
        }
        try {
          super.drawLabels();
        } finally {
          this.here = here;
          this.P.name = name;
        }
      }
      this.drawPkNames();
      this.drawSummonNames();
      this._words?.draw(
        this.lctx,
        this.cam,
        this.vw,
        this.vh,
        this.renderer.getPixelRatio(),
        (s) =>
          s
            ? s.ready && s.sx !== void 0
              ? [s.sx, s.sy, this.labelLift(s), this.headTop(s) * 0.75]
              : null
            : [
                this.pos.x,
                this.pos.y / 2,
                this.labelLift(null),
                this.headTop(null) * 0.75,
              ],
      );
      this._blood?.draw(this.lctx, this.renderer.getPixelRatio(), (s) =>
        this.floatBase(s),
      );
      this._pk?.draw(this.lctx, this.renderer.getPixelRatio(), (s) =>
        this.floatBase(s),
      );
      let lctx = this.lctx,
        e = this.renderer.getPixelRatio(),
        zoom = this.cam.zoom,
        width = this.labels.width,
        height = this.labels.height,
        l = (s, p, h, g, u, c, m = null) => {
          if (!(u > 0)) return;
          let w = ((s - this.cam.x) * zoom + this.vw / 2) * e,
            x =
              ((p - h - this.cam.y) * zoom + this.vh / 2) * e +
              (ia.half + ia.space) * e;
          if (w < -50 || x < -50 || w > width + 50 || x > height + 50) return;
          let b = (c === "boss" ? oh.w : ia.barW) * e,
            v = (c === "boss" ? oh.h : ia.barH) * e,
            y = Math.max(0, Math.min(1, g / u));
          if (c === "boss") {
            lctx.fillStyle = "#a0a0a0";
            lctx.fillRect(w - b / 2, x, b, v);
            lctx.fillStyle = qm(y, 0, 0);
            lctx.fillRect(w - b / 2, x, b * y, v);
            return;
          }
          if (m) {
            lctx.fillStyle = "#a0a0a0";
            lctx.fillRect(w - b / 2, x, b, v);
            lctx.fillStyle = qm(y, Number(m.mode) || 0, Number(m.pkValue) || 0);
            lctx.fillRect(w - b / 2, x, b * y, v);
            return;
          }
          lctx.fillStyle = "rgba(0,0,0,.75)";
          lctx.fillRect(w - b / 2 - e, x - e, b + 2 * e, v + 2 * e);
          lctx.fillStyle =
            c === "self" ? "#3ddc5a" : c === "boss" ? "#ff9f1a" : "#ff4d4d";
          lctx.fillRect(w - b / 2, x, b * y, v);
        };
      for (let s of this.here || []) {
        if (s.wall?.max > 0 && s.map === this.mapId) {
          let g = (s.fx ?? s.x) * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
            u = ((s.fy ?? s.y) * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
          l(g, u, this.labelLift({}), s.wall.hp, s.wall.max, "mon");
          continue;
        }
        let p = this.npcs.get(s.idx);
        if (!p || p.sx === void 0) continue;
        if (s.summon?.max > 0) {
          l(
            p.sx,
            p.sy,
            this.labelLift(p),
            s.summon.hp,
            s.summon.max,
            s.summon.ownerName === this.P.name ? "self" : "mon",
          );
          continue;
        }
        let h = s.mon;
        if (s.player && !s.player.dead && s.player.hpMax) {
          if (!this.othersHidden("lifebars")) {
            l(
              p.sx,
              p.sy,
              this.labelLift(p),
              s.player.hp,
              s.player.hpMax,
              "player",
              {
                mode: s.player.pk?.[0],
                pkValue: s.player.pkValue,
              },
            );
          }
        } else {
          if (
            h &&
            !h.dead &&
            (h.boss || h.aggroed || h.hp < h.max || s.idx === this.selected)
          ) {
            l(
              p.sx,
              p.sy,
              this.labelLift(p),
              h.hp,
              h.max,
              h.boss ? "boss" : "mon",
            );
          }
        }
      }
      let state = this.game.state;
      if (this.P.map === this.mapId && !this.P.dead && state?.stats?.maxLife) {
        l(
          this.pos.x,
          this.pos.y / 2,
          this.labelLift(null),
          this.P.life,
          state.stats.maxLife,
          "self",
          {
            mode: this.P.pk,
            pkValue: this.P.pkValue,
          },
        );
      }
      this.game.onHeadBars?.(this, lctx);
      this.drawBubbles();
      hm(this);
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
