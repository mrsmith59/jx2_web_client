import { MAP_CELL_SIZE, WORLD_SCALE } from "/src/engine/assets-renderer.js";
import { Fn, Rm, Zp, J4, pv } from "/src/engine/combat-effects.js";
import { Dg } from "/src/engine/stage-overlays.js";
export function createFrameLoopMethods(StageClass, basePrototype) {
  const methods = {
    frameCauses(n) {
      let e = this.renderer?.info,
        o = {
          tex: e?.memory.textures || 0,
          geo: e?.memory.geometries || 0,
          prog: e?.programs?.length || 0,
          region: this.mapView?.built?.size || 0,
          spawn: this.spawnCount || 0,
          sheet: this.sheetCount || 0,
        },
        a = this.causeWas || o;
      this.causeWas = o;
      if (n <= 100) return "";
      let r = [];
      for (let l of ["spawn", "region", "sheet", "tex", "geo", "prog"])
        o[l] - a[l] &&
          r.push("" + l + (o[l] - a[l] > 0 ? "+" : "") + (o[l] - a[l]));
      r.push("npcs" + (this.npcs?.size || 0));
      if (this.lastWorkMs != null) {
        r.push(
          "work" +
            Math.round(this.lastWorkMs) +
            " map/upload" +
            Math.round(this.lastMapMs),
        );
      }
      if (this.mapLoading || this.mapId !== this.P?.map) {
        r.push("mapload");
      }
      if (globalThis.__dlgOpenMs != null) {
        r.push("dlgopen" + globalThis.__dlgOpenMs);
        globalThis.__dlgOpenMs = null;
      } else {
        if (document.getElementById("dialog")?.hidden === false) {
          r.push("dlg");
        }
      }
      if (performance.memory) {
        r.push(
          "heap" +
            Math.round(performance.memory.usedJSHeapSize / 1048576) +
            "M",
        );
      }
      return r.join(" ");
    },
    stepOwnPosition(n, t, e, o) {
      let r = this.P,
        l = !!(e || o);
      if (l) {
        this.predict = null;
        this.correction = null;
        this.charge = null;
      }
      let d = {
          x: r.fx ?? r.x,
          y: r.fy ?? r.y,
          moving: r.moving,
        },
        s = e || (o ? o.at || d : this.walkedOwn(n) || this.motion?.at(n) || d);
      this.lastBuffered = s;
      let p = l ? s : this.chargeVisual(n, s) || this.predicted(n, t, s) || s,
        h = p,
        correction = this.correction;
      if (correction) {
        let x = 1 - (n - correction.t) / 250;
        if (x <= 0) {
          this.correction = null;
        } else {
          p = {
            ...p,
            x: p.x + correction.x * x,
            y: p.y + correction.y * x,
          };
        }
      }
      let u = p.x * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        c = p.y * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        m = Math.hypot(u - this.pos.x, c - this.pos.y) / MAP_CELL_SIZE,
        f = !!(this.charge || this.chargeLoop || this.gallopUntil > n),
        w =
          ["attack", "react", "emote"].includes(this.curAnim) &&
          !f &&
          !l &&
          !r.dead;
      if (m > 6 || f || l || !(this.pos.x || this.pos.y))
        ((this.pos.x = u),
          (this.pos.y = c),
          (this.catchUp = false),
          l && (this.drawnMoveUntil = 0));
      else if (w) m > 0.1 && (this.catchUp = true);
      else if (m > 0) {
        let x =
          this.catchUp && m > 0.05
            ? Math.min(1, Math.max(0.02, ((r.speed || 10) * 1.5 * t) / 1e3) / m)
            : 1;
        if (x === 1) {
          this.catchUp = false;
        }
        this.pos.x += (u - this.pos.x) * x;
        this.pos.y += (c - this.pos.y) * x;
        if (m * x > (t / 1e3) * 0.5) {
          this.drawnMoveUntil = n + 120;
        }
      }
      p = {
        ...p,
        moving: !!(p.moving || (!f && this.drawnMoveUntil > n)) && !w && !l,
      };
      this.visualMoving = p.moving;
      if (o?.act.d === Fn.KNOCKBACK && o.act.p) {
        this.face(this.player.group, -o.act.p.ux, -o.act.p.uy / 2);
      } else {
        if (e) {
          this.face(this.player.group, e.ux, e.uy / 2);
        }
      }
      this.faceAlong(n, p.moving, h);
      this.visMoving = p.moving;
      return p;
    },
    loop(lastT) {
      this.installSheetDecoder();
      this.rafTicks = (this.rafTicks || 0) + 1;
      this.lagReport?.offer();
      let e = performance.now();
      if (document.hidden) {
        this.rafPaused = true;
        return;
      }
      if (this.tooSoon(lastT)) {
        requestAnimationFrame(this.loop);
        return;
      }
      this.lagReport?.frame(
        lastT - this.lastT,
        this.frameCauses(lastT - this.lastT),
      );
      let o = Math.min(100, lastT - this.lastT);
      this.lastT = lastT;
      this.frame++;
      let a = this.P;
      this.syncOwnLatent();
      this.ownCastStops(a);
      let r = !a.dead && a.map === this.mapId ? this.jumpAt(a) : null,
        l = this.pushedMotion(a, this, lastT, true);
      this.stepLeap(lastT, r);
      let d = this.stepOwnPosition(lastT, o, r, l),
        s = l?.act || a.act,
        p = !!l || this.actLive(s),
        h = p && Rm[s.d];
      if (h && !a.dead) {
        if (this.predict) {
          this.cancelPrediction();
        }
        if (this.actShown !== s.n) {
          this.actShown = s.n;
          this.reactAnim(h, true).catch(() => {});
        }
      } else {
        if (a.blocked && !a.dead) {
          if (this.predict) {
            this.cancelPrediction();
          }
          if (!this.hurtShown && this.blockedHurts(a)) {
            this.hurtShown = true;
            this.reactAnim("被击", true).catch(() => {});
          }
        } else {
          this.hurtShown = false;
          if (!p) {
            this.actShown = null;
          }
        }
      }
      let g =
        p && s.d === Fn.GATHER && !a.dead && !a.mounted && !d.moving
          ? this.index.skillAnims?.[this.pc?.skeleton]?.[Zp[+s.p?.skill]]
          : null;
      if (g) {
        if (this.gatherShown !== s.n) {
          this.gatherShown = s.n;
          this.curAnim = "gather";
          this.animVer = (this.animVer || 0) + 1;
          this.seq = [];
          this.player.rate = 1;
          window.gameAudio?.stepsTo?.(a.look?.type, null);
          this.player.play(g).catch(() => {});
        }
      } else {
        if (this.gatherShown != null) {
          this.gatherShown = null;
          if (this.curAnim === "gather" && !a.dead) {
            this.playerAnim(
              a.sit ? "sit" : d.moving ? this.moveKind() : "stand",
              true,
            );
          }
        }
      }
      if (d.moving) {
        this.combatStance = false;
      }
      if (!a.dead && !["attack", "react", "gather"].includes(this.curAnim)) {
        this.playerAnim(a.sit ? "sit" : d.moving ? this.moveKind() : "stand");
      }
      if (a.map === this.mapId) {
        this.player.group.visible = true;
        this.player.group.position.set(
          this.pos.x,
          -this.pos.y / 2 + (d.hop || 0),
          (this.pos.y / 2) * WORLD_SCALE,
        );
        if (this.shadow) {
          this.shadow.visible = !this.ringFeet?.has(this.player);
          this.shadow.position.set(
            this.pos.x + 6,
            -this.pos.y / 2 - 2,
            (this.pos.y / 2) * WORLD_SCALE - 0.5,
          );
        }
      } else {
        this.player.group.visible = false;
      }
      if (this.cam.follow) {
        let aimOffset = this.aimOffset,
          panOffset = this.panOffset,
          C = {
            x: (aimOffset?.x || 0) + (panOffset?.x || 0),
            y: (aimOffset?.y || 0) + (panOffset?.y || 0),
          },
          T = 1 - Math.pow(0.85, o / 16.666666666666668);
        this.cam.x += (this.pos.x + C.x - this.cam.x) * T;
        this.cam.y +=
          (this.pos.y / 2 - this.cameraLift() + C.y - this.cam.y) * T;
      }
      this.applyCamera();
      this.tickDestination(lastT);
      if (this.mapView) {
        this.mapView.renderer ||= this.renderer;
        this.mapView.zoom = this.cam.zoom;
      }
      let u = this.lagReport ? performance.now() : 0;
      this.gpuUploadBudget ||= Dg([
        () => this.actorGpuJobs?.shift()?.(),
        (y) => this.sheetUploader?.frame(y),
        (y) => this.stepFxUploads(y),
      ]);
      this.gpuUploadBudget.frame(
        this.mapLoading || this.mapId !== a.map ? 6 : 3,
      );
      this.mapView?.tick(lastT);
      this.mapView?.update(
        this.cam.x,
        this.cam.y,
        this.vw / 2 / this.cam.zoom,
        this.vh / 2 / this.cam.zoom,
      );
      if (this.lagReport) {
        this.lastMapMs = performance.now() - u;
      }
      let c = o * (this.gameSpeed || 1);
      this.stepSfx(lastT);
      this.stepBlur(lastT);
      this.handSockets(this.player);
      if (this.leap?.plan && this.leap.loaded) {
        this.seekLeap(this.player, r);
      }
      this.player.update(this.leap?.plan && this.leap.loaded ? 0 : c);
      this.mountLook(
        this.player,
        a.mounted && this.horse?.group.visible ? this.ownMountLabel : "",
      );
      if (this.horse?.group.visible) {
        this.horse.update(c);
      }
      this.stepBlade(lastT);
      let chargeLoop = this.chargeLoop;
      if (
        chargeLoop &&
        (lastT > chargeLoop.until ||
          a.dead ||
          (chargeLoop.ver != null && this.animVer !== chargeLoop.ver))
      ) {
        this.chargeLoop = null;
      } else {
        if (
          chargeLoop &&
          chargeLoop.ver == null &&
          this.curAnim === "attack" &&
          lastT - chargeLoop.t0 > 30
        ) {
          chargeLoop.ver = this.animVer;
        }
      }
      if (
        this.chargeLoop?.ver != null &&
        this.curAnim === "attack" &&
        this.player.finished &&
        !a.dead
      ) {
        this.player.play(chargeLoop.file, true).catch(() => {});
        if (a.mounted && this.horse && chargeLoop.horseFile) {
          this.horse.play(chargeLoop.horseFile).catch(() => {});
        }
      } else {
        if (!(
          this.curAnim === "attack" &&
          this.player.finished &&
          !a.dead &&
          !this.seq?.length &&
          this.attackHoldUntil > lastT
        )) {
          if (
            ["attack", "react", "emote"].includes(this.curAnim) &&
            this.player.finished &&
            !a.dead &&
            !this.leap
          ) {
            if (!(
              this.curAnim === "react" &&
              (l || (this.actLive(a.act) && Rm[a.act.d]))
            )) {
              if (
                this.curAnim === "react" &&
                a.blocked &&
                this.blockedHurts(a)
              ) {
                this.reactAnim("被击", true).catch(() => {});
              } else {
                if (this.seq?.length) {
                  this.player.play(this.seq.shift().file, true);
                } else {
                  this.playerAnim(
                    a.moving ? this.moveKind() : a.sit ? "sit" : "stand",
                    true,
                  );
                }
              }
            }
          }
        }
      }
      let f = this.serverNow(),
        w = false,
        x = 0;
      for (let [y, k] of this.npcs) {
        if (!k.ready || !k.ch?.group) continue;
        this.place(k);
        let C = k.n.mon?.dead ? "die" : k.n.animation || "stand";
        this.actorCastStops(k, C === "die", f);
        if (
          C !== "die" &&
          C !== "sit" &&
          !k.kb &&
          !(k.dashUntil > performance.now())
        ) {
          let ft = k.drawnMoveUntil > performance.now();
          if (C === "run" || C === "walk") {
            k.moveAnim = C;
            if (!ft) {
              C = "stand";
            }
          } else {
            if (ft) {
              C = k.moveAnim || "run";
            }
          }
        }
        if (k.leap) {
          this.stepRemoteLeap(k);
        }
        if (k.leap) {
          C = k.curAnim;
        }
        let T = k.remote && C !== "die" ? k.pushAct || k.n.player?.act : null,
          $ = T && (k.pushAct || this.actLive(T)),
          M =
            $ && T.d === Fn.GATHER && !k.n.player?.mounted
              ? "gather" + (+T.p?.skill || 0)
              : null,
          E = $ && (J4[T.d] || M);
        if (E && k.info?.anims?.[E])
          k.actShown !== T.n &&
            ((k.actShown = T.n),
            (k.curAnim = "knock"),
            (k.knock = E),
            (k.ch.rate = 1),
            k.ch.play(k.info.anims[E], E !== M).catch?.(() => {}));
        else {
          if (!$) {
            k.actShown = null;
          }
          if (k.curAnim === "knock") {
            k.curAnim = null;
            k.knock = null;
          }
          if (k.remote && (C === "run" || C === "walk")) {
            k.combatStance = false;
          }
          if (C === "stand" && k.remote) {
            if (k.combatStance && k.info?.anims?.fight) {
              C = "fight";
            } else {
              if (Number(k.n.player?.fight) > 0 && k.info?.anims?.alert) {
                C = "alert";
              }
            }
          }
          let ft =
            k.curAnim === "attack" &&
            k.ch.finished &&
            k.attackHoldUntil > lastT;
          if (
            !["attack", "hit"].includes(k.curAnim) ||
            (k.ch.finished && !ft)
          ) {
            this.npcPlay(k, C, ["hit", "die", "sit", "getup"].includes(C));
          }
          if (!["attack", "hit", "knock"].includes(k.curAnim) && !k.leap) {
            k.ch.rate = this.remoteClipRate(k, k.curAnim);
            if (k.horse?.group.visible) {
              k.horse.rate = k.ch.rate;
            }
          }
        }
        if (k.horse?.group.visible) {
          let ft =
              (k.curAnim === "attack" && k.attackName) ||
              k.info?.anims?.names?.[k.curAnim],
            Q = ft && this.index.horse?.anims?.[ft];
          if (Q && k.horseAnim !== Q) {
            k.horseAnim = Q;
            k.horse.play(Q).catch?.(() => {});
          }
        }
        let S = (k.h || 100) * 1.6 + 60,
          P = this.vw / 2 / this.cam.zoom + S,
          q = this.vh / 2 / this.cam.zoom,
          N =
            Math.abs(k.sx - this.cam.x) < P &&
            k.sy - this.cam.y > -q - 60 &&
            k.sy - this.cam.y < q + S,
          group = k.ch.group;
        group.visible = N && !k.unseen;
        if (k.shadow) {
          k.shadow.visible = N && !k.unseen && !this.ringFeet?.has(k);
        }
        if (group.matrixWorldAutoUpdate !== N) {
          group.matrixWorldAutoUpdate = N;
          if (N) {
            group.matrixWorldNeedsUpdate = true;
          }
        }
        if (!N) {
          k.offDt = Math.min(2e3, (k.offDt || 0) + c);
          continue;
        }
        x++;
        let V = c + (k.offDt || 0);
        k.offDt = 0;
        this.handSockets(k.ch);
        k.ch.update(V);
        if (k.horse?.group.visible) {
          k.horse.update(V);
        }
        this.mountLook(k.ch, k.horse?.group.visible ? k.mountLabel : "");
        if (pv.has(k.curAnim)) {
          w = true;
        }
      }
      if (w) {
        this.othersAt = lastT;
      }
      this.crowdMode(x);
      let b = this.npcs.get(this.selected);
      this.ring.visible = b?.sx !== void 0;
      if (this.ring.visible) {
        this.ring.position.set(b.sx, -b.sy, b.sy * WORLD_SCALE - 0.05);
      }
      this.prefetchRegions(lastT);
      this.warmSheets();
      let v = performance.now();
      if (this._portraitAsks?.length) {
        this.drawPortraits();
      }
      this.characterPreview?.draw();
      if (this.mirror) {
        this.drawMirror();
      }
      this.renderer.render(this.scene, this.camera);
      this.drawLabels();
      this.drawMs = (this.drawMs || 0) + (performance.now() - v);
      this.drawN = (this.drawN || 0) + 1;
      this.loopSum = (this.loopSum || 0) + (performance.now() - e);
      this.loopN = (this.loopN || 0) + 1;
      this.recordFrame();
      if (this.lagReport) {
        this.lastWorkMs = performance.now() - e;
        this.lagReport.work(
          this.lastWorkMs,
          this.renderer.info.render.calls,
          this.sfxList?.length || 0,
          this.idle,
        );
      }
      requestAnimationFrame(this.loop);
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
