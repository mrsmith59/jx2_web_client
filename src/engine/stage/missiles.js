import { MAP_CELL_SIZE } from "/src/engine/assets-renderer.js";
import { yr } from "/src/engine/combat-effects.js";
import { jp, mr, Np, td, Wo, ms, hg, ug } from "/src/engine/texture-frames.js";
export function createMissilesMethods(StageClass, basePrototype) {
  const methods = {
    onServerMissile(n) {
      if (!n || !n.id) return;
      this.serverMissiles ||= new Map();
      let e = (l) => l * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        o = 55.55555555555556 / (this.gameSpeed || 1),
        a = performance.now();
      if (n.op === "s") {
        let l = this.fxOf(n.sk);
        if (!l) return;
        this.preloadSkillFx(n.sk);
        let d = l.m || {},
          s = Math.max(0, (d.height || 0) * 0.5 * 0.866 * yr),
          p =
            d.zspeed || d.zacc
              ? {
                  h0: d.height || 0,
                  vz: (d.zspeed << 24) >> 24,
                  az: (d.zacc << 24) >> 24,
                  frame: o,
                  life: n.life || d.life || 8,
                }
              : null,
          h = {
            id: n.id,
            skill: n.sk,
            fx: l,
            h: s,
            x: e(n.x),
            y: e(n.y),
            ux: +n.ux || 0,
            uy: +n.uy || 0,
            v: Math.abs(+n.v || 0),
            t0: a,
            endAt: a + Math.max(120, (n.life || 8) * o + 100),
            end: false,
            hit: false,
          };
        this.serverMissiles.set(n.id, h);
        if (this.serverMissiles.size > 512)
          for (let [f, w] of this.serverMissiles)
            (w.end || a > w.endAt) && this.serverMissiles.delete(f);
        let g = () => {
            let w = Math.max(0, (performance.now() - h.t0) / o),
              x = h.x + h.ux * h.v * w,
              b = h.y + h.uy * h.v * w,
              v = h.end || performance.now() >= h.endAt;
            return {
              sx: x,
              sy: b / 2,
              dir: [h.ux * 1024, h.uy * 1024],
              end: v,
              hit: h.hit,
            };
          },
          u = false,
          c = (f) => {
            this.serverMissiles.delete(n.id);
            if (!(u || f.hit)) {
              u = true;
              for (let x of l.vanish || [])
                this.playSfx(x, f.sx, f.sy, s, {
                  spawned: true,
                  actor: true,
                });
            }
          },
          m = Math.max(120, (n.life || 8) * o + 120);
        for (let f of l.fly || [])
          this.playSfx(f, h.x, h.y / 2, s, {
            path: g,
            onEnd: c,
            vanishes: (l.vanish || []).length > 0,
            ms: m,
            loop: true,
            spawned: true,
            actor: true,
            rise: p,
          });
        return;
      }
      let r = this.serverMissiles.get(n.id);
      if (r) {
        if (n.op === "t")
          ((r.x = e(n.x)),
            (r.y = e(n.y)),
            (r.ux = +n.ux || 0),
            (r.uy = +n.uy || 0),
            (r.v = Math.abs(+n.v || 0)),
            (r.t0 = a),
            n.life > 0 && (r.endAt = a + Math.max(120, n.life * o + 100)));
        else if (
          n.op === "e" &&
          ((r.x = e(n.x)),
          (r.y = e(n.y)),
          (r.v = 0),
          (r.t0 = a),
          (r.end = true),
          (r.hit = !n.exp),
          n.exp && (r.fx?.vanish || []).length)
        ) {
          for (let l of r.fx.vanish)
            this.playSfx(l, r.x, r.y / 2, r.h, {
              spawned: true,
              actor: true,
            });
          r.hit = true;
        }
      }
    },
    remoteMissile(n) {
      let e = this.fxOf(n.skill);
      if (!e || !(n.ms > 0)) return;
      this.preloadSkillFx(n.skill);
      let o = (s) => s * MAP_CELL_SIZE + MAP_CELL_SIZE / 2,
        a = o(n.x),
        r = o(n.y) / 2,
        l = o(n.tx),
        d = o(n.ty) / 2;
      for (let s of e.fly || [])
        this.playSfx(s, a, r, 40, {
          to: {
            sx: l,
            sy: d,
          },
          ms: n.ms,
          actor: true,
        });
      if ((e.vanish || []).length) {
        setTimeout(() => {
          for (let p of e.vanish)
            this.playSfx(p, l, d, 40, {
              actor: true,
            });
        }, n.ms);
      }
    },
    castFxMissiles(n, t, e = this.castSerial) {
      if (!this.spawnsMissiles(n)) return super.castFx(n, t, e);
      let a = this.fxOf(n),
        r = new Set([...(a.fly || []), ...(a.vanish || [])]);
      this.ownMissiles ||= new Map();
      for (let l of r) this.ownMissiles.set(l, performance.now() + 8e3);
      super.castFx(n, t, e);
      this.spawnMissiles(n, t, e);
    },
    spawnMissiles(n, t, e, o = null) {
      let r = jp(o || this),
        l = this.fxOf(n),
        d = this.missileRules.get(n),
        s = d.form || {};
      if (d?.streamed) return;
      let p = s.msl,
        h = p
          ? {
              ...l,
              m: {
                ...l.m,
                life: p.life,
                speed: p.speed,
                height: p.height,
                zspeed: p.zspeed,
                zacc: p.zacc,
                rangeW: p.collideW ?? l.m?.rangeW,
                rangeH: p.collideH ?? l.m?.rangeH,
              },
            }
          : l,
        g = h.m,
        u = this.game.combat.skillInfo(n),
        c = this.game.state?.gameSpeed || 1,
        m = 55.55555555555556 / c,
        f = d.origin || [this.pos.x, this.pos.y / 2],
        w = d.hitsSelf
          ? () => (this.pos ? [this.pos.x, this.pos.y] : null)
          : null,
        x = t && this.npcs.get(t),
        b = !!(x && x.sx !== void 0),
        v = b ? [x.sx, x.sy] : null;
      if (!v) {
        let Q = this.player.group.rotation.y;
        v = [f[0] - Math.sin(Q) * 220, f[1] - Math.cos(Q) * 110];
      }
      let y = mr(v[0] - f[0], (v[1] - f[1]) * 2);
      if (y < 0) {
        let Q = (o?.ch || this.player).group.rotation.y;
        y = mr(-Math.sin(Q) * 100, -Math.cos(Q) * 100);
      }
      let k = Np(s.ref, this.game.skillTable?.get(+n)?.type) ? v : f,
        C = d.count || 1,
        T = s.move || g.move,
        $ = d.params?.p1 || 0,
        M = d.params?.p2 || 0,
        E = td(s.form, C, $, M, y).map((Q) => ({
          pos: [k[0] + Q.x, k[1] + Q.y / 2],
          d: (Q.d + (T === 2 ? 32 : 0)) % 64,
          dir: Math.atan2(
            Wo[(Q.d + (T === 2 ? 32 : 0)) % 64],
            ms[(Q.d + (T === 2 ? 32 : 0)) % 64],
          ),
        })),
        S = (Q, X, lt) => [
          Q[0] + Math.cos(X) * lt,
          Q[1] + (Math.sin(X) * lt) / 2,
        ],
        P = d.delay ?? u?.delay ?? 0,
        q = this.missileTimes(n),
        N = Math.max(0, (g.height || 0) * 0.5 * 0.866 * yr),
        D = Math.max(120, (g.life || 8) * m),
        V = () => e === void 0 || (!this.P.dead && e === this.castSerial),
        ft =
          g.zspeed || g.zacc
            ? {
                h0: g.height || 0,
                vz: (g.zspeed << 24) >> 24,
                az: (g.zacc << 24) >> 24,
                frame: m,
                life: g.life || 8,
              }
            : null;
      E.forEach((Q, X) =>
        setTimeout(
          () => {
            if ((!V() && X === 0 && e !== this.castSerial) || r()) return;
            let jt = Q.pos[0],
              _t = Q.pos[1];
            if (T !== 0 && (T === 3 || g.speed < 0)) {
              if (X === 0) {
                Object.assign(d, {
                  flyAt: performance.now(),
                  from: Q.pos,
                  flyMs: 0,
                  toDist: 1,
                  speedPx: 0,
                });
                this.flushHits(d);
              }
              this.flyPath(h, {
                x: jt,
                y: _t,
                d: Q.d,
                m: g,
                h: N,
                frame: m,
                serial: e,
                pierce: !!d.pierce,
                track: T === 3 ? s.track || 9 : 0,
                target: b ? t : 0,
                self: !!w,
                rise: ft,
              });
              return;
            }
            if (g.speed > 0 && g.move !== 0) {
              let st = g.speed * (g.life || 8),
                ot = String(this.game.skillTable?.get(+n)?.route),
                xt = ot === "6";
              if (this.grid) {
                let j = (jt - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
                  F = (_t * 2 - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE,
                  J = Math.cos(Q.dir),
                  _ = Math.sin(Q.dir),
                  et = st / MAP_CELL_SIZE,
                  O = this.grid.firstBlocked(j, F, j + J * et, F + _ * et);
                if (O != null) {
                  st = Math.max(16, O * MAP_CELL_SIZE);
                }
              }
              let I = false;
              if (!d.pierce) {
                let j = Math.cos(Q.dir),
                  F = Math.sin(Q.dir),
                  J = Math.max(1, g.rangeW || 1),
                  _ = Math.max(1, g.rangeH || 1),
                  et = (Y, L) =>
                    Y >= -Math.trunc(L / 2) && Y < Math.ceil(L / 2),
                  O = (Y, L) => [
                    Math.round((Y - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE),
                    Math.round((L - MAP_CELL_SIZE / 2) / MAP_CELL_SIZE),
                  ],
                  ct = xt ? hg(J, _, j, F) : null,
                  yt = [];
                for (let [, Y] of this.npcs)
                  Y.n?.mon &&
                    !Y.n.mon.dead &&
                    Y.sx !== void 0 &&
                    yt.push(O(Y.sx, Y.sy * 2));
                let at = w?.();
                if (at && !this.P.dead) {
                  yt.push(O(at[0], at[1]));
                }
                let tt = "";
                for (let Y = 0; yt.length && Y <= st; Y += 8) {
                  let [L, K] = O(jt + j * Y, _t * 2 + F * Y),
                    kt = L + "," + K;
                  if (
                    kt !== tt &&
                    ((tt = kt),
                    yt.some(([Bt, Nt]) =>
                      ct
                        ? ct.some(([ht, Kt]) => Bt - L === ht && Nt - K === Kt)
                        : et(Bt - L, J) && et(Nt - K, _),
                    ))
                  ) {
                    st = Y;
                    I = true;
                    break;
                  }
                }
              }
              let A = S(Q.pos, Q.dir, st),
                B = Math.max(60, (st / g.speed) * m);
              for (let j of h.fly || [])
                this.playSfx(j, jt, _t, N, {
                  to: {
                    sx: A[0],
                    sy: A[1],
                  },
                  ms: B,
                  cast: e,
                  spawned: true,
                  actor: true,
                  speed: g.speed,
                  frame: m,
                  move: T,
                  rise: ft,
                });
              if (!I && (h.vanish || []).length) {
                setTimeout(() => {
                  for (let F of h.vanish)
                    this.playSfx(F, A[0], A[1], N, {
                      cast: e,
                      spawned: true,
                      actor: true,
                    });
                }, B);
              }
            } else {
              if (X === 0) {
                Object.assign(d, {
                  flyAt: performance.now(),
                  from: Q.pos,
                  flyMs: 0,
                  toDist: 1,
                  speedPx: 0,
                });
                this.flushHits(d);
              }
              for (let st of h.fly || []) {
                let ot = this.sfxData?.sfx?.[st]?.dur || 0,
                  xt =
                    (h.vanish || []).length || !ot ? D : Math.ceil(D / ot) * ot;
                this.playSfx(st, jt, _t, N, {
                  cast: e,
                  spawned: true,
                  actor: true,
                  loop: xt > ot,
                  ms: xt,
                  rise: ft,
                  missile: +n,
                  ...(g.type === 1
                    ? {
                        trap: +n,
                      }
                    : {}),
                  ...(T !== 0
                    ? {
                        dir: [ms[Q.d], Wo[Q.d]],
                      }
                    : {}),
                });
              }
              if ((h.vanish || []).length) {
                setTimeout(
                  () => {
                    for (let ot of h.vanish)
                      this.playSfx(ot, jt, _t, N, {
                        cast: e,
                        spawned: true,
                        actor: true,
                      });
                  },
                  (h.fly || []).length ? D : 0,
                );
              }
            }
          },
          P + (q[X] || 0),
        ),
      );
    },
    flyPath(n, t) {
      let o = t.m,
        a = Math.max(1, o.life || 8),
        frame = t.frame,
        l = () =>
          t.self && this.pos && !this.P.dead ? [this.pos.x, this.pos.y] : null,
        d = () => {
          let f = [];
          for (let [, x] of this.npcs)
            x.n?.mon &&
              !x.n.mon.dead &&
              x.sx !== void 0 &&
              f.push([x.sx, x.sy * 2]);
          let w = l();
          if (w) {
            f.push(w);
          }
          return f;
        },
        s = () => {
          let f = l();
          if (f) return f;
          let w = t.target && this.npcs.get(t.target);
          return w && w.sx !== void 0 && !w.n?.mon?.dead
            ? [w.sx, w.sy * 2]
            : null;
        },
        p = ug({
          x: t.x,
          y: t.y * 2,
          d: t.d,
          speed: Math.abs(o.speed || 0),
          life: a,
          halt: o.speed < 0,
          pierce: t.pierce,
          track: t.track || 0,
          box: [o.rangeW, o.rangeH],
          cell: MAP_CELL_SIZE,
          foes: d,
          target: s,
        }),
        h = (m) => {
          let w = p.at(m / frame);
          return {
            sx: w.x,
            sy: w.y / 2,
            dir: [ms[w.d], Wo[w.d]],
            end: w.end,
            hit: w.hit,
          };
        },
        g = false,
        u = (m) => {
          if (!(g || m.hit)) {
            g = true;
            for (let w of n.vanish || [])
              this.playSfx(w, m.sx, m.sy, t.h, {
                cast: t.serial,
                spawned: true,
                actor: true,
              });
          }
        },
        c = (n.vanish || []).length > 0;
      for (let m of n.fly || [])
        this.playSfx(m, t.x, t.y, t.h, {
          path: h,
          onEnd: u,
          vanishes: c,
          ms: a * frame + 50,
          loop: true,
          cast: t.serial,
          spawned: true,
          actor: true,
          rise: t.rise,
        });
    },
    missileTimes(n) {
      let e = this.missileRules?.get(n),
        o = e?.count || 1,
        a = e?.form,
        r = 55.55555555555556 / (this.gameSpeed || 1);
      return Array.isArray(e?.waits) && e.waits.length
        ? Array.from(
            {
              length: o,
            },
            (l, d) => Math.max(0, e.waits[d] ?? e.waits.at(-1)),
          )
        : Array.from(
            {
              length: o,
            },
            (l, d) => {
              let p = a?.step || 0,
                h =
                  a?.order === 2
                    ? d * p
                    : a?.order === 3
                      ? d * p + (Math.random() * p) / 2
                      : a?.order === 1 && d
                        ? p
                        : 0;
              return Math.round(h * r);
            },
          );
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
