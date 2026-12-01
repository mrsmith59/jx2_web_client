import { showMapLoading } from "/src/engine/stage-overlays.js";
import {
  WorldMap,
  loadMapMeta,
  MAP_CELL_SIZE,
  WORLD_SCALE,
  decodeLegacyText,
} from "/src/engine/assets-renderer.js";
import {
  SkillEffectRenderer,
  Dp,
  Fn,
  br,
  ch,
  xm,
  ia,
  Em,
  Hm,
  Y4,
  Z4,
  Pm,
  yr,
} from "/src/engine/combat-effects.js";
import { resolveMouseAction } from "/src/input/mouse-bindings.js";
export function createMapActorsMethods(StageClass, basePrototype) {
  const methods = {
    setMap(n) {
      this.loadMapScene ||= showMapLoading(this, WorldMap, {
        beforeLoad: () =>
          Promise.race([
            this.installMapGpu(),
            new Promise((e) => setTimeout(e, 5e3)),
          ]),
        fetchMap: async (gridFor, o) => {
          let r = this.getAssetKey?.();
          if (!r) {
            let response = await fetch("assets/maps/" + gridFor + ".json", {
              signal: o,
            });
            if (!response.ok) throw new Error("HTTP " + response.status);
            let d = await response.json();
            if (!d || !d.regions || !Array.isArray(d.sprites))
              throw new Error("Dữ liệu bản đồ không hợp lệ");
            return d;
          }
          this._aoiLoaded = new Set();
          this._aoiLast = null;
          this._aoiFetching = false;
          this._aoiQueued = null;
          for (let l = 0; l < 2; l++) {
            let abortController = new AbortController(),
              s = () => abortController.abort();
            o?.addEventListener("abort", s, {
              once: true,
            });
            if (o?.aborted) {
              s();
            }
            let p = setTimeout(s, 15e3);
            try {
              let h = await loadMapMeta(gridFor, r, abortController.signal);
              if (!h || !h.regions || !Array.isArray(h.sprites))
                throw new Error("Dữ liệu bản đồ không hợp lệ");
              h.__aoi = true;
              this.gridFor = gridFor;
              this.grid = new SkillEffectRenderer(h);
              this.predict = null;
              for (let g of Object.keys(h.regions)) this._aoiLoaded.add(g);
              return h;
            } catch (error) {
              if (o?.aborted) throw error;
              if (l === 1)
                throw new Error(
                  "Không tải được bản đồ " +
                    gridFor +
                    ": " +
                    (error?.message || error),
                );
            } finally {
              clearTimeout(p);
              o?.removeEventListener("abort", s);
            }
          }
        },
        afterLoad: async (e) => {
          let a = performance.now() + 8e3;
          for (
            ;
            e() &&
            performance.now() < a &&
            [...this.npcs.values()].some(
              (r) => !r.ready && !r.failed && (r.info || r.remote),
            );
          )
            await new Promise((r) => setTimeout(r, 100));
        },
      });
      return this.loadMapScene(n);
    },
    async spawnPlayer(n) {
      if (this.npcs.has(n.idx)) return;
      let constructor = this.player.constructor,
        o = {
          n,
          ch: null,
          info: null,
          ready: false,
          phase: 0,
          face: 0,
          remote: true,
          h: this.ph || 88,
        };
      this.npcs.set(n.idx, o);
      try {
        let a = this.remoteLook(n.player),
          r = Object.assign(new constructor(), {
            castShadow: true,
            iso: true,
          });
        await r.setParts(a.parts);
        if (this.npcs.get(n.idx) !== o) {
          this.dropBody(r);
          return;
        }
        await r.setAttachments(a.att);
        let l = this.player.group.scale.x;
        r.group.scale.set(l, l, l);
        this.scene.add(r.group);
        await this.warmGpu(r.group);
        if (this.npcs.get(n.idx) !== o) {
          this.dropBody(r);
          return;
        }
        o.ch = r;
        o.lookKey = a.key;
        o.animKey = this.remoteAnimKey(n.player);
        o.info = {
          anims: this.remoteAnims(n.player),
        };
        o.ridingKey = !!n.player?.mounted + ":" + (n.player?.horse || "");
        await this.syncRemoteHorse(o);
        o.shadow = this.makeShadow(this.index.chars[a.type]?.shadow ?? 2);
        o.ready = true;
        this.place(o);
      } catch (error) {
        o.failed = true;
        console.warn("Không dựng được nhân vật khác:", error?.message || error);
      }
    },
    async refreshRemote(n) {
      let player = n.n.player,
        lookMemo = n.lookMemo,
        a =
          lookMemo &&
          lookMemo.look === player?.look &&
          lookMemo.gear === player?.gear
            ? lookMemo.value
            : this.remoteLook(player);
      n.lookMemo = {
        look: player?.look,
        gear: player?.gear,
        value: a,
      };
      let r = !!n.n.player?.mounted + ":" + (n.n.player?.horse || "");
      if (r !== n.ridingKey && !n.refreshing) {
        n.ridingKey = r;
        n.info = {
          anims: this.remoteAnims(n.n.player),
        };
        n.curAnim = null;
        await this.syncRemoteHorse(n);
      }
      let l = this.remoteAnimKey(n.n.player);
      if (a.key === n.lookKey && l !== n.animKey && !n.refreshing) {
        n.animKey = l;
        n.info = {
          anims: this.remoteAnims(n.n.player),
        };
        n.curAnim = null;
      }
      if (!(a.key === n.lookKey || n.refreshing)) {
        n.refreshing = true;
        try {
          await n.ch.setParts(a.parts);
          await n.ch.setAttachments(a.att);
          n.lookKey = a.key;
          n.animKey = this.remoteAnimKey(n.n.player);
          n.info = {
            anims: this.remoteAnims(n.n.player),
          };
          n.curAnim = null;
        } finally {
          n.refreshing = false;
        }
      }
    },
    walkedRemote(n, t) {
      let o = n?.walk,
        a = this.frames?.now(t);
      if (!o || a === null || a === void 0) return null;
      let r = this.frames.hz,
        l = Dp(o, n.speed, a - r / this.snapshotHz - o.frame, r);
      return [l.x, l.y];
    },
    actorAt(n, t) {
      let track = n.track,
        motion = this.motion;
      if (!track?.length || !motion || motion.offset === void 0) return null;
      let r = t - motion.offset - motion.lag,
        l = track.length - 1;
      for (; l > 0 && track[l - 1].t > r;) l--;
      let d = track[l],
        s = track[l - 1];
      if (r >= d.t) return [d.x, d.y];
      if (!s) return [d.x, d.y];
      let p = (r - s.t) / (d.t - s.t);
      return [s.x + (d.x - s.x) * p, s.y + (d.y - s.y) * p];
    },
    syncOwnLatent() {
      let t =
          !!this.game.state?.latent ||
          this.game.state?.player?.desalt !== void 0,
        e = this.player?.group;
      if (!(!e || this.ownLatent === t)) {
        this.ownLatent = t;
        e.traverse((o) => {
          let r = o.material ? [].concat(o.material) : [];
          for (let l of r) {
            if (t)
              ((l.userData.latent ??= {
                t: l.transparent,
                o: l.opacity,
                d: l.depthWrite,
              }),
                (l.transparent = true),
                (l.opacity = 0.35 * l.userData.latent.o),
                (l.depthWrite = false));
            else if (l.userData.latent) {
              let latent = l.userData.latent;
              l.transparent = latent.t;
              l.opacity = latent.o;
              l.depthWrite = latent.d;
              delete l.userData.latent;
            }
            l.needsUpdate = true;
          }
        });
      }
    },
    place(n) {
      if (!n.remote) return this.placeMonster(n);
      if (!n.ch?.group) return;
      let e = !!n.n.player?.latent || this.nearHidden(n.n);
      n.unseen = e;
      if (e && n.horse?.group?.visible) {
        n.horse.group.visible = false;
      }
      if (n.latentShown !== e) {
        n.latentShown = e;
        n.ch.group.visible = !e;
        if (n.shadow) {
          n.shadow.visible = !e;
        }
        if (n.horse?.group) {
          n.horse.group.visible = !e;
        }
      }
      let o = !!n.n.player?.desalt;
      if (n.fadedShown !== o) {
        n.fadedShown = o;
        for (let y of [n.ch.group, n.horse?.group])
          y?.traverse((k) => {
            if (k.material) {
              if (o)
                ((k.userData.desaltMat ??= k.material),
                  (k.material = [].concat(k.userData.desaltMat).map((T) => {
                    let M = T.clone();
                    M.transparent = true;
                    M.opacity = 0.4 * T.opacity;
                    M.depthWrite = false;
                    return M;
                  })),
                  Array.isArray(k.userData.desaltMat) ||
                    (k.material = k.material[0]));
              else if (k.userData.desaltMat) {
                for (let T of [].concat(k.material)) T.dispose?.();
                k.material = k.userData.desaltMat;
                delete k.userData.desaltMat;
              }
            }
          });
      }
      let a = n.n,
        r = performance.now(),
        l = this.jumpAt(a.player),
        d = this.pushedMotion(a.player, n, r),
        s = l || d?.at,
        p = s
          ? [s.x, s.y]
          : this.walkedRemote(a.player, r) || this.actorAt(n, r),
        h = p ? p[0] : (a.fx ?? a.x),
        g = p ? p[1] : (a.fy ?? a.y);
      if (l && !l.done) {
        n.leap ||= {
          plan: true,
        };
        n.leap.jump = l;
        n.dashUntil = r + 200;
      } else {
        if (n.leap?.plan) {
          n.leap = null;
          n.curAnim = null;
          n.dashUntil = 0;
        }
      }
      if (n.vx === void 0 || Math.hypot(h - n.vx, g - n.vy) > 8) {
        n.vx = h;
        n.vy = g;
      }
      let u = Math.min(100, r - (n.vt ?? r));
      n.vt = r;
      let c = p ? Math.min(1, u / 30) : Math.min(1, u / 120),
        m = !d && this.dashing(n, h, g, r, u);
      if (d || l || m)
        ((n.vx = h), (n.vy = g), (n.catchUp = false), (n.drawnMoveUntil = 0));
      else if (this.swinging(n))
        Math.hypot(h - n.vx, g - n.vy) > 0.1 && (n.catchUp = true);
      else {
        let y = n.vx,
          k = n.vy,
          C = Math.hypot(h - y, g - k);
        if (n.catchUp && C > 0.05) {
          let T = Math.min(1, Math.max((14 * u) / 1e3, 0.02) / C);
          n.vx += (h - y) * T;
          n.vy += (g - k) * T;
        } else
          ((n.catchUp = false), (n.vx += (h - y) * c), (n.vy += (g - k) * c));
        if (Math.hypot(n.vx - y, n.vy - k) > (u / 1e3) * 0.5) {
          n.drawnMoveUntil = r + 120;
        }
      }
      let f = n.vx * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        w = (n.vy * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      if (d?.act.d === Fn.KNOCKBACK && d.act.p) {
        this.face(n.ch.group, -d.act.p.ux, -d.act.p.uy / 2);
      } else {
        if (l) {
          this.face(n.ch.group, l.ux, l.uy / 2);
        } else {
          if (
            !d &&
            n.sx !== void 0 &&
            a.animation !== "stand" &&
            !(n.attackHoldUntil > r) &&
            Math.hypot(f - n.sx, w - n.sy) > 0.05
          ) {
            this.face(n.ch.group, f - n.sx, w - n.sy);
          }
        }
      }
      let x = a.player?.dir;
      if (
        d ||
        l ||
        x == null ||
        a.player.moving ||
        !["stand", "sit"].includes(a.animation)
      )
        n.dirShown = null;
      else if (
        n.dirShown !== x &&
        !(n.attackHoldUntil > r) &&
        n.curAnim !== "attack"
      ) {
        n.dirShown = x;
        let y = (x * Math.PI) / 32;
        this.face(n.ch.group, Math.cos(y), Math.sin(y) / 2);
      }
      n.sx = f;
      n.sy = w;
      let leap = n.leap,
        v =
          !leap || leap.plan
            ? 0
            : br.hop *
              Math.max(
                0,
                leap.end
                  ? 1 - (r - leap.end) / 120
                  : Math.min(1, (r - leap.t0) / 120),
              );
      n.ch.group.position.set(f, -w + v, w * WORLD_SCALE);
      if (n.shadow) {
        n.shadow.position.set(f + 6, -w - 2, w * WORLD_SCALE - 0.5);
      }
    },
    drawSummonNames() {
      let lctx = this.lctx,
        e = this.renderer.getPixelRatio(),
        zoom = this.cam.zoom;
      lctx.font = 12 * e + "px system-ui,sans-serif";
      lctx.textBaseline = "middle";
      lctx.textAlign = "center";
      for (let a of this.here || []) {
        if (!a.summon || a.map !== this.mapId) continue;
        let r = this.npcs.get(a.idx);
        if (!r || r.sx === void 0) continue;
        let l = ((r.sx - this.cam.x) * zoom + this.vw / 2) * e,
          d =
            ((r.sy - this.labelLift(r) - this.cam.y) * zoom + this.vh / 2) * e;
        this.nameText(lctx, this.text(a.name).trim() + " (Thi)", l, d, ch);
        if (a.summon.ownerName) {
          this.nameText(lctx, this.text(a.summon.ownerName), l, d - 15 * e, ch);
        }
      }
    },
    nameIcon(n, t, e, o = false) {
      if (!this.tagIcons) {
        this.tagIcons = {};
        fetch("/assets/ui/orig/nametag/index.json")
          .then((f) => f.json())
          .then((tagIndex) => {
            this.tagIndex = tagIndex;
          })
          .catch(() => {});
      }
      let r =
        this.tagIndex?.[
          String(n || "").replace(/[A-Z]/g, (f) => f.toLowerCase())
        ];
      if (!r) return 0;
      let [l, d, s, p, h] = r,
        g = (this.tagIcons[l] ||= Object.assign(new Image(), {
          src: "/assets/ui/orig/nametag/" + l,
        }));
      if (!g.complete || !g.naturalWidth) return 0;
      let u = this.renderer.getPixelRatio(),
        c = p > 1 ? Math.floor(performance.now() / Math.max(30, h)) % p : 0,
        m = o ? t - (d * u) / 2 : t - 6 * u - d * u;
      this.lctx.drawImage(
        g,
        c * d,
        0,
        d,
        s,
        m,
        o ? e - s * u : e - (s * u) / 2,
        d * u,
        s * u,
      );
      return s;
    },
    refreshLook() {
      let t = this.game?.player,
        e = t?.equip;
      if (
        !e ||
        !t.showFashion ||
        !(e.outfitCap || e.outfitCloth || e.outfitShoe)
      )
        return super.refreshLook();
      t.equip = {
        ...e,
        cap: e.outfitCap || e.cap,
        cloth: e.outfitCloth || e.cloth,
        shoe: e.outfitShoe || e.shoe,
      };
      try {
        return super.refreshLook();
      } finally {
        t.equip = e;
      }
    },
    nearHidden(n) {
      let e = n?.player;
      if (!e || !this.othersHidden("near") || n.idx === this.selected)
        return false;
      let state = this.game.state;
      return (
        state?.duel?.duel?.opponent !== e.id &&
        !state?.team?.team?.members?.some((a) => a.zid === e.id)
      );
    },
    pick(...n) {
      let e =
        !n[1] &&
        n[0]?.pointerType &&
        n[0].pointerType !== "mouse" &&
        xm(this, n[0]);
      if (e) return e;
      let here = this.here,
        a = (r) => this.nearHidden(r) || this.npcHidden(r);
      if (!here?.some(a)) return super.pick(...n);
      this.here = here.filter((r) => !a(r));
      try {
        return super.pick(...n);
      } finally {
        this.here = here;
      }
    },
    npcHidden(n) {
      return !n || n.player || n.summon || n.idx === this.selected
        ? false
        : n.mon
          ? this.othersHidden("mon")
          : !n.wall && this.othersHidden("npc");
    },
    othersHidden(n) {
      if (!this.hideOthers)
        try {
          this.hideOthers = JSON.parse(
            localStorage.getItem("jx2web.hideOthers") || "{}",
          );
        } catch {
          this.hideOthers = {};
        }
      return !!this.hideOthers[n];
    },
    toggleOthers(n) {
      let e = !this.othersHidden(n);
      this.hideOthers[n] = e;
      try {
        localStorage.setItem(
          "jx2web.hideOthers",
          JSON.stringify(this.hideOthers),
        );
      } catch {}
      return !e;
    },
    drawPkNames() {
      let lctx = this.lctx,
        e = this.renderer.getPixelRatio(),
        zoom = this.cam.zoom,
        a = new Set(
          (this.game.state?.team?.team?.members || []).map((p) => p.zid),
        ),
        r = (p, h, g) => [
          ((p - this.cam.x) * zoom + this.vw / 2) * e,
          ((h - g - this.cam.y) * zoom + this.vh / 2) * e,
        ],
        l = (p, h, g, u) => this.nameText(lctx, p, h, g, u),
        d = (p, h, g) => {
          if (p.teamRole !== "captain") return;
          let c = (this.teamFlag ||= Object.assign(new Image(), {
            src: "/assets/ui/orig/team/flag.png",
          }));
          if (c.complete && c.naturalWidth) {
            lctx.drawImage(c, h - 6.5 * e, g - 20 * e, 13 * e, 17 * e);
          }
        },
        s = (p, h, g, u) => {
          let m = g;
          if (p.tong) {
            m -= 15 * e;
            let v = this.text(p.tong) + (p.tongDuty ? "-" + p.tongDuty : "");
            l(v, h, m, u);
            this.nameIcon("tong", h - lctx.measureText(v).width / 2, m);
          }
          let [f, w, x] = Array.isArray(p.title) ? p.title : [];
          if (f === void 0) return m - ia.half * e;
          if (x & 4) {
            let v = this.nameIcon(w, h, m - 8 * e, true);
            if (v) return m - (8 + v) * e;
          }
          m -= 15 * e;
          let b = this.text(f).replace(/<[^>]*>/g, "");
          l(b, h, m, u);
          this.nameIcon(w || "title", h - lctx.measureText(b).width / 2, m);
          return m - ia.half * e;
        };
      lctx.font = 12 * e + "px system-ui,sans-serif";
      lctx.textBaseline = "middle";
      lctx.textAlign = "center";
      for (let p of this.npcs.values()) {
        let h = p.n?.player,
          g =
            h &&
            (Em(this.game.state?.campRel, h.camp, a.has(h.id), false) ||
              Hm(
                Number(h.pk?.[0]) || 0,
                Number(h.pk?.[1]) || 0,
                h.faction,
                a.has(h.id),
              ));
        if (
          !g ||
          !p.ready ||
          p.sx === void 0 ||
          !p.ch?.group?.visible ||
          this.othersHidden("names") ||
          this.chatting(p.n.idx)
        )
          continue;
        let [u, c] = r(p.sx, p.sy, this.labelLift(p));
        l(this.text(p.n.name) + (p.n.mon ? " Lv." + p.n.mon.lvl : ""), u, c, g);
        p.tagTop = s(h, u, c, g);
        d(h, u, p.tagTop);
        if (h.teamRole === "captain") {
          p.tagTop -= 20 * e;
        }
        p.tagAt = this.labelFrame;
      }
      if (this.P.map === this.mapId && !this.chatting("self")) {
        let [p, h] = r(this.pos.x, this.pos.y / 2, this.labelLift(null)),
          g =
            Em(this.game.state?.campRel, "", a.size > 0, true) ||
            Hm(
              Number(this.P.pk) || 0,
              Number(this.P.pkCamp) || 0,
              this.P.faction,
              false,
            );
        l(this.text(this.P.name), p, h, g);
        d(this.P, p, s(this.P, p, h, g));
      }
    },
    text(n) {
      if (typeof n != "string") return decodeLegacyText(n);
      let e = (this._textCache ||= new Map()),
        o = e.get(n);
      if (o === void 0) {
        if (e.size > 4e3) {
          e.clear();
        }
        o = decodeLegacyText(n);
        e.set(n, o);
      }
      return o;
    },
    swinging(n) {
      return (
        ["attack", "hit"].includes(n.curAnim) &&
        n.ch &&
        !n.ch.finished &&
        !n.n.mon?.dead
      );
    },
    dashing(n, t, e, o, a) {
      let l =
        n.ptx === void 0 || !a
          ? 0
          : (Math.hypot(t - n.ptx, e - n.pty) / a) * 1e3;
      n.ptx = t;
      n.pty = e;
      if (l > Y4 && l < 400) {
        if (!(n.dashUntil > o) && n.n?.player && n.n.player.act === void 0) {
          n.leap = {
            t0: o,
          };
        }
        n.dashUntil = o + 200;
      }
      if (n.leap && !(n.dashUntil > o) && !n.leap.end) {
        n.leap.end = o;
      }
      return n.dashUntil > o;
    },
    stepRemoteLeap(n) {
      let leap = n.leap,
        o = n.info?.anims,
        a = n.ch,
        r = n.n.player?.act,
        l = () => {
          n.leap = null;
          a.rate = 1;
          n.curAnim = null;
        };
      if (!o?.leap || n.n.player?.mounted) return l();
      if (leap.plan) {
        let jump = leap.jump;
        if (!jump || jump.done) return l();
        let h = jump.d === Fn.JUMP_LAND,
          g = h ? "land" : "leap",
          u = o[g];
        if (!u) return l();
        if (
          n.curAnim !== g ||
          !Number.isFinite(leap.start) ||
          Math.abs(leap.start - jump.start) > 1
        ) {
          leap.start = jump.start;
          n.curAnim = g;
          a.rate = 1;
          a.play(u, true)
            .then(() => {
              if (n.leap === leap && n.curAnim === g) {
                this.seekLeap(a, this.jumpAt(n.n.player));
              }
            })
            .catch(() => {
              if (n.leap === leap) {
                l();
              }
            });
        }
        this.seekLeap(a, jump);
        return;
      }
      let d = this.actLive(r) && Z4.has(r.d);
      if (d ? r.d === Fn.JUMP_LAND : !!leap.end) {
        if (o.land) {
          if (n.curAnim !== "land") {
            n.curAnim = "land";
            a.rate = 1;
            a.play(o.land, true).catch(l);
          } else {
            if (r ? !d : performance.now() - leap.end > 1e3) {
              l();
            }
          }
        } else {
          l();
        }
      } else {
        if (n.curAnim !== "leap") {
          n.curAnim = "leap";
          a.rate = 1;
          a.play(o.leap, true).catch(() => {});
        }
      }
    },
    placeMonster(n) {
      let e = n.n,
        o = performance.now(),
        a = this.actorAt(n, o),
        r = a ? a[0] : (e.fx ?? e.x),
        l = a ? a[1] : (e.fy ?? e.y),
        d = e.animation === "knockback" || e.animation === "knockdown";
      if (d) {
        n.pushDrawUntil = o + (this.motion?.lag || 85);
        n.pushPose = e.animation;
      }
      let s = d || n.pushDrawUntil > o;
      if (n.kx === void 0) {
        n.kx = r;
        n.ky = l;
      }
      let p = Math.hypot(r - n.kx, l - n.ky);
      if (!s && p > 0.75 && p <= 8) {
        let f = n.kb ? this.knockPos(n.kb, o) : [n.kx, n.ky];
        n.kb = {
          fx: f[0],
          fy: f[1],
          tx: r,
          ty: l,
          t0: o,
        };
      } else (s || p > 8) && (n.kb = null);
      n.kx = r;
      n.ky = l;
      let [h, g] = [r, l];
      if (s)
        (n.mx !== void 0 &&
          n.pushPose === "knockback" &&
          Math.hypot(h - n.mx, g - n.my) > 0.001 &&
          this.face(n.ch.group, n.mx - h, (n.my - g) / 2),
          (n.mx = h),
          (n.my = g),
          (n.catchUp = false),
          (n.drawnMoveUntil = 0));
      else if (n.kb)
        (([h, g] = this.knockPos(n.kb, o)), o - n.kb.t0 >= Pm && (n.kb = null));
      else {
        let f = Math.min(100, o - (n.mt ?? o)),
          w = n.mx === void 0 ? 1 / 0 : Math.hypot(h - n.mx, g - n.my);
        if (w > 8 || this.dashing(n, h, g, o, f))
          ((n.mx = h), (n.my = g), (n.catchUp = false));
        else if (this.swinging(n))
          (w > 0.1 && (n.catchUp = true), (h = n.mx), (g = n.my));
        else {
          if (n.catchUp && w > 0.05) {
            let x = Math.min(1, Math.max((14 * f) / 1e3, 0.02) / w);
            h = n.mx + (h - n.mx) * x;
            g = n.my + (g - n.my) * x;
          } else n.catchUp = false;
          if (Math.hypot(h - n.mx, g - n.my) > (f / 1e3) * 0.5) {
            n.drawnMoveUntil = o + 120;
          }
          n.mx = h;
          n.my = g;
        }
      }
      n.mt = o;
      if (n.kb) {
        n.mx = h;
        n.my = g;
      }
      let u = h * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        c = (g * MAP_CELL_SIZE + MAP_CELL_SIZE / 2) / 2;
      n.sx = u;
      n.sy = c;
      if (n.ch) {
        n.ch.group.position.set(u, -c, c * WORLD_SCALE);
      }
      if (n.shadow) {
        n.shadow.position.set(u + 6, -c - 2, c * WORLD_SCALE - 0.5);
      }
      let m = this.npcHidden(e);
      if (m || n.npcHid) {
        n.npcHid = m;
        if (n.ch) {
          n.ch.group.visible = !m;
        }
        if (n.shadow) {
          n.shadow.visible = !m;
        }
      }
    },
    knockPos(n, t) {
      let e = Math.min(1, (t - n.t0) / Pm),
        o = 1 - (1 - e) * (1 - e);
      return [n.fx + (n.tx - n.fx) * o, n.fy + (n.ty - n.fy) * o];
    },
    enableMouseWalk() {
      let domElement = this.renderer.domElement,
        e = () => this.onGround,
        o = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform || ""),
        a = null,
        r = null,
        l = false,
        d = (u) => {
          let m = this.groundAt(u);
          return m ? [Math.floor(m[0]), Math.floor(m[1])] : null;
        },
        s = (u, c) => {
          let f = this.groundAt(u);
          if (!f) return false;
          let w = [Math.floor(f[0]), Math.floor(f[1])];
          if (!(
            c &&
            (performance.now() - a.at < 180 ||
              (w[0] === a.cell[0] && w[1] === a.cell[1]))
          )) {
            if (a) {
              a.cell = w;
              a.at = performance.now();
            }
            this.face(
              this.player.group,
              f[0] * MAP_CELL_SIZE - this.pos.x,
              (f[1] * MAP_CELL_SIZE - this.pos.y) / 2,
            );
            this.showDestination(w[0], w[1]);
            e()(f[0], f[1], c);
          }
          return true;
        };
      domElement.addEventListener("pointermove", (u) => {
        if (u.pointerType === "mouse") {
          let m = this.groundAt(u);
          if (m) {
            this.mouse = {
              cell: m,
              at: performance.now(),
              clientX: u.clientX,
              clientY: u.clientY,
            };
          }
        }
      });
      domElement.addEventListener("pointerleave", (u) => {
        if (u.pointerType === "mouse") {
          this.mouse = null;
        }
      });
      domElement.addEventListener("pointerdown", (u) => {
        if (
          u.pointerType !== "mouse" ||
          u.button !== 0 ||
          ((r = u.pointerId),
          (a = null),
          this.mouseBlocked?.() ||
            resolveMouseAction(u, {
              mac: o,
            }) !== "Mouse_Action")
        )
          return;
        let m = this.pickDrop(u),
          f = !m && this.pick(u);
        if (m || f) {
          a = {
            id: u.pointerId,
            cell: d(u) || [NaN, NaN],
            at: 0,
            armed: false,
          };
          if (m) {
            this.onPickDrop?.(m);
          } else {
            this.selected = f.idx;
            this.onPick(f.idx, {
              pointerType: u.pointerType,
            });
          }
          return;
        }
        a = {
          id: u.pointerId,
          cell: [NaN, NaN],
          at: 0,
          armed: true,
        };
        if (!s(u, false)) {
          a = null;
          return;
        }
        this.selected = 0;
        this.onPick(0);
      });
      let p = null;
      this.toggleHoldCursor = () => {
        if (p) return ((p = null), false);
        p = {
          id: "hold",
          cell: [NaN, NaN],
          at: 0,
          armed: true,
        };
        if (this.mouse && !this.mouseBlocked?.()) {
          let c = a;
          a = p;
          s(this.mouse, false);
          a = c;
        }
        return true;
      };
      domElement.addEventListener(
        "pointerdown",
        (u) => {
          p = null;
          if (u.pointerType === "mouse" && u.button !== 0) {
            a = null;
          }
        },
        true,
      );
      domElement.addEventListener("pointermove", (u) => {
        if (
          !p ||
          u.pointerType !== "mouse" ||
          u.buttons ||
          this.mouseBlocked?.()
        )
          return;
        let m = a;
        a = p;
        s(u, true);
        a = m;
      });
      domElement.addEventListener("pointermove", (u) => {
        if (!(a?.id !== u.pointerId || !(u.buttons & 1))) {
          if (!a.armed) {
            let m = d(u);
            if (!m || (m[0] === a.cell[0] && m[1] === a.cell[1])) return;
            a.armed = true;
            a.cell = [NaN, NaN];
          }
          s(u, true);
        }
      });
      let h = (u) => {
        if (!(u.type === "pointerup" && u.button !== 0)) {
          if (r === u.pointerId) {
            r = null;
            a = null;
            l = true;
            setTimeout(() => {
              l = false;
            });
          }
        }
      };
      domElement.addEventListener("pointerup", h, true);
      domElement.addEventListener("pointercancel", h, true);
      let onGround = this.onGround;
      this.onGround = (u, c, m) => {
        if (!(l && m === void 0)) {
          onGround(u, c, m);
        }
      };
      for (let u of ["onPick", "onPickDrop"]) {
        let c = this[u];
        Object.defineProperty(this, u, {
          configurable: true,
          set: (m) => {
            c = m;
          },
          get:
            () =>
            (...m) =>
              l ? void 0 : c?.(...m),
        });
      }
    },
    riseOffset(n, t) {
      let o = Math.min(n.life, Math.floor(t / n.frame)),
        a = n.h0,
        r = n.vz;
      for (let l = 0; l < o; l++) ((a = Math.max(0, a + r)), (r -= n.az));
      return (a - n.h0) * 0.5 * 0.866 * yr;
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
