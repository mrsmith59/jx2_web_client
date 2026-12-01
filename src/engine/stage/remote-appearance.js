import { gloveModelKey } from "/src/engine/assets-renderer.js";
import { _r, br, Zp } from "/src/engine/combat-effects.js";
export function createRemoteAppearanceMethods(StageClass, basePrototype) {
  const methods = {
    remoteLook(n) {
      let chars = this.index.chars,
        o = n.look?.type,
        a = chars[o] || Object.values(chars)[0],
        r = (this.remoteLookup ||= {});
      r[o] ||= Object.fromEntries(
        ["head", "body", "lower"].map(($) => [
          $,
          new Map(a.parts[$].map((M) => [M.label, M.file])),
        ]),
      );
      let l = r[o],
        d = n.look || {},
        s = ($) => a.parts[$][d[$] || 0]?.file,
        decode = StageClass.decode,
        h = decode(n.gear?.cap),
        g = decode(n.gear?.cloth),
        u = decode(n.gear?.shoe),
        c = l.head.get(h) || s("head"),
        m = l.body.get(g) || s("body"),
        f = l.lower.get(u) || s("lower"),
        w = n.gear?.weapon,
        x = w ? decode(w.w) : "",
        b = this.index.weapons || {},
        v =
          (w &&
            (b[x] ||
              b[
                Object.keys(b).find(
                  ($) => $.startsWith(x.slice(0, 2)) && /a$/.test($),
                ) || ""
              ])) ||
          null,
        y = [],
        k = w?.h || 0,
        C = w?.d === 10 ? "qin" : w?.d === 11 ? "claw" : void 0;
      if (k === 1) {
        let $ = v?.l || v?.r;
        if ($) {
          y.push({
            file: $,
            bone: "S_HL",
            adj: C,
          });
        }
      } else
        (v?.r &&
          y.push({
            file: v.r,
            bone: "S_HR",
            adj: C,
          }),
          v?.l &&
            (k === 2 || v.l !== v.r) &&
            y.push({
              file: v.l,
              bone: "S_HL",
              adj: C,
            }));
      let T = [c, m, f, gloveModelKey(o, w)].filter(Boolean);
      return {
        parts: T,
        att: y,
        type: o,
        key: JSON.stringify([o, T, y]),
      };
    },
    remoteClipRate(n, t) {
      let o = n.n?.player;
      if (!o && (t === "run" || t === "walk"))
        return Math.min(
          4,
          Math.max(0.05, this.moveSpeedOf() / (this.gameSpeed || 1)),
        );
      if (!o || (t !== "run" && t !== "walk") || !(o.speed > 0)) return 1;
      let a = this.gameSpeed || 1,
        r = _r.base || {
          walk: 5,
          run: 14,
        },
        l =
          o.speed /
          ((((t === "walk" && !o.mounted ? r.walk : r.run) * 18) / 32) * a),
        d = n.info?.anims,
        s = d?.names?.[t],
        p = (o.mounted ? _r.horse?.[s] : null) ?? _r[d?.skeleton]?.[s] ?? 100;
      return Math.min(4, Math.max(0.05, (p / 100) * l));
    },
    remoteAnimKey(n) {
      return (n?.look?.type ?? "") + ":" + (n?.gear?.weapon?.w || "");
    },
    remoteAnims(n) {
      let e =
          this.index.chars[n.look?.type] || Object.values(this.index.chars)[0],
        o = e.anims || {},
        a =
          !n.gear?.weapon ||
          (n.mounted && this.mountBareHands(StageClass.decode(n.horse || ""))),
        r = this.actTab?.u || {},
        l = a ? "空手" : StageClass.decode(n.gear.weapon.w),
        d = r[l];
      if (!d) {
        let b = l.replace(/\d+[a-z]*$/, ""),
          v = b && Object.keys(r).find((y) => y.startsWith(b));
        d = v ? r[v] : r.空手;
      }
      let s = (b) => b && o[b],
        p = {
          stand: s(d?.普通站立) || o.空手普通站立,
          walk: s(d?.行走) || o.空手行走,
          run: s(d?.奔跑) || o.空手奔跑,
          die: s(d?.死亡) || o.死亡,
          sit: e.emotes?.坐下,
          attack: s(d?.攻击1) || o.空手攻击00,
          hit: s(d?.被击) || o.空手被击,
          names: {},
        };
      p.fight = s(d?.战斗站立) || s(d?.警戒站立) || p.stand;
      p.alert = s(d?.警戒站立) || p.stand;
      p.knockback = p.hit;
      p.knockdown = s(d?.击倒) || p.die;
      p.getup = s(d?.爬起) || p.stand;
      let h = this.index.skillAnims?.[e.skeleton] || {};
      p.leap = h["轻功-跃起"];
      p.land = h[br.land];
      for (let [b, v] of Object.entries(Zp)) h[v] && (p["gather" + b] = h[v]);
      p.skeleton = e.skeleton;
      p.names.walk = d?.行走 || "空手行走";
      p.names.run = d?.奔跑 || "空手奔跑";
      if (!n.mounted) return p;
      let g = this.actTab?.m || {},
        u = g[l];
      if (!u) {
        let b = l.replace(/\d+[a-z]*$/, ""),
          v = b && Object.keys(g).find((y) => y.startsWith(b));
        u = v ? g[v] : g.空手;
      }
      let c = (...b) => b.map((v) => u?.[v]).find((v) => v && o[v]) || null,
        m = (b, v) => {
          let k = (b || "").replace(/(普通)?(站立|行走|奔跑|死亡)$/, "");
          return [
            "骑马" + (b || "").replace("普通", ""),
            "骑马" + k + v,
            "骑马空手" + v,
          ].find((C) => o[C]);
        },
        f = (b, v) => {
          p[b] = o[v];
          p.names[b] = v;
        };
      for (let [b, v, y, k] of [
        ["stand", ["普通站立", "警戒站立"], d?.普通站立, "站立"],
        ["walk", ["行走"], d?.行走, "行走"],
        ["run", ["奔跑"], d?.奔跑, "奔跑"],
      ]) {
        let C = c(...v) || m(y, k);
        if (C) {
          f(b, C);
        }
      }
      let w = c("死亡") || (o.骑马死亡 ? "骑马死亡" : null);
      if (w) {
        f("die", w);
      }
      for (let [b, v] of [
        ["fight", ["战斗站立", "警戒站立"]],
        ["alert", ["警戒站立"]],
        ["hit", ["被击"]],
        ["attack", ["攻击1"]],
      ]) {
        let y = c(...v);
        if (y) {
          f(b, y);
        } else {
          p[b] = p.stand;
          if (p.names.stand) {
            p.names[b] = p.names.stand;
          }
        }
      }
      let x = c("击倒");
      p.knockback = p.hit;
      if (p.names.hit) {
        p.names.knockback = p.names.hit;
      }
      if (x) {
        f("knockdown", x);
      } else {
        p.knockdown = p.stand;
        if (p.names.stand) {
          p.names.knockdown = p.names.stand;
        }
      }
      p.getup = p.stand;
      if (p.names.stand) {
        p.names.getup = p.names.stand;
      }
      p.leap = p.land = null;
      return p;
    },
    async syncRemoteHorse(n) {
      this.splitPartLists();
      let player = n.n.player,
        horse = this.index.horse,
        a =
          player?.mounted && player.horse
            ? StageClass.decode(player.horse)
            : "",
        r = a && horse ? horse.models[a] || horse.models.马01 : null;
      if (!r) {
        if (n.horse) {
          n.horse.group.visible = false;
        }
        this.bindRiderAnims(n.ch, null, "");
        n.mountLabel = "";
        return;
      }
      if (!n.horse) {
        n.horse = Object.assign(new this.player.constructor(), {
          castShadow: true,
        });
        n.ch.group.add(n.horse.group);
      }
      if (n.horseFile !== r) {
        n.horseFile = r;
        await n.horse.setParts([r]);
        n.horseAnim = null;
      }
      this.bindMountAnims(n.horse, a);
      this.bindRiderAnims(n.ch, n.info?.anims?.skeleton, a);
      n.mountLabel = a;
      n.horse.group.visible = true;
    },
    splitPartLists() {
      let t = this.player?.constructor;
      if (!t || t.prototype.partsSplit) return;
      t.prototype.partsSplit = true;
      let setParts = t.prototype.setParts;
      t.prototype.setParts = function (o) {
        return setParts.call(
          this,
          (o || []).flatMap((r) =>
            typeof r == "string" && r.includes("+") ? r.split("+") : [r],
          ),
        );
      };
    },
    async syncHorse() {
      this.splitPartLists();
      await super.syncHorse();
      let t = this.P?.mounted ? StageClass.decode(this.game.horseLabel()) : "";
      if (this.horse && t) {
        this.bindMountAnims(this.horse, t);
      }
      if (this.player) {
        this.bindRiderAnims(this.player, this.pc?.skeleton, t);
      }
      this.ownMountLabel = t;
    },
    bindRiderAnims(n, t, e) {
      if (!n) return;
      let horse = this.index.horse,
        r = e && horse?.models?.[e] ? horse.mountPath?.[e] : null,
        l = (r && t && horse?.riderAnims?.[t]?.[r]) || null;
      if (!n.riderPlay) {
        let d = n.play.bind(n);
        n.riderPlay = d;
        n.play = (s, ...p) => {
          n.riderReq = [s, ...p];
          return d(this.riderFile(n.riderClips, s), ...p);
        };
      }
      if (n.riderClips !== l) {
        n.riderClips = l;
        if (n.riderReq) {
          n.play(...n.riderReq)?.catch?.(() => {});
        }
      }
    },
    riderFile(n, t) {
      if (!n || !t) return t;
      if (!this._bodyClipNames) {
        let r = (this._bodyClipNames = new Map());
        for (let l of Object.values(this.index.chars || {}))
          for (let [d, s] of Object.entries(l.anims || {})) r.set(s, d);
        for (let l of Object.values(this.index.skillAnims || {}))
          for (let [d, s] of Object.entries(l || {})) r.set(s, d);
      }
      let o = this._bodyClipNames.get(t);
      if (n[o]) return n[o];
      let a = /站立$/.test(o || "")
        ? "站立"
        : /行走$/.test(o || "")
          ? "行走"
          : /奔跑$/.test(o || "")
            ? "奔跑"
            : "";
      return (a && n["骑马空手" + a]) || t;
    },
    mountBareHands(n) {
      let e =
        n && this.index.horse?.models?.[n] && this.index.horse.mountFlags?.[n];
      return !!(e && (e[0] || e[1]));
    },
    mountLook(n, t) {
      if (!n?.parts) return;
      let o =
          (t &&
            this.index.horse?.models?.[t] &&
            this.index.horse.mountFlags?.[t]) ||
          null,
        a = !!o?.[0],
        r = a || !!o?.[1],
        l = (a ? 2 : 0) | (r ? 1 : 0);
      if (!(!l && !n.mountHid)) {
        n.mountHid = l;
        for (let d of n.parts) d.mesh.visible = !a;
        for (let d of n.shadows || []) d.visible = !a;
        for (let d of n.attach || [])
          d.part?.mesh && (d.part.mesh.visible = !r);
      }
    },
    bindMountAnims(n, t) {
      let o =
        (this.index.horse?.models?.[t] && this.index.horse.mountPath?.[t]) ||
        null;
      if (!n.mountPlay) {
        let a = n.play.bind(n);
        n.mountPlay = a;
        n.play = (r, l = false) => {
          n.mountReq = [r, l];
          return a(this.mountFile(n.mountFolder, r), l);
        };
      }
      if (n.mountFolder !== o) {
        n.mountFolder = o;
        if (n.mountReq) {
          n.play(...n.mountReq).catch?.(() => {});
        }
      }
    },
    mountFile(n, t) {
      let horse = this.index.horse,
        a = n && horse?.mountAnims?.[n];
      if (!a || !t) return t;
      let r = (this._horseClipNames ||= new Map(
          Object.entries(horse.anims || {}).map(([s, p]) => [p, s]),
        )),
        l = r.get(t);
      if (l && a[l]) return a[l];
      let d = /行走$/.test(l || "")
        ? "行走"
        : /奔跑$/.test(l || "")
          ? "奔跑"
          : /死亡$/.test(l || "")
            ? "死亡"
            : "站立";
      return a["骑马空手" + d] || a.骑马空手站立 || Object.values(a)[0] || t;
    },
  };
  Object.setPrototypeOf(methods, basePrototype);
  return methods;
}
