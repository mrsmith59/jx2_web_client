var {
  seedNmk,
  normalizeNmkBuff,
  nmkBuffAllowed,
  startQuota,
  observeQuota,
  quotaLimit,
  LowHealthRetreat,
  v5Glyph,
  addonEntitlement,
  auto9yinCondition,
  resolveAuto9yinSkill,
  Auto9yinSequence,
} = (() => {
  let i = [83, 85, 86, 87, 81],
    n = [84, 76];
  function t(v, y) {
    return Number(y?.player?.route) !== 8 ||
      !v.buff.on ||
      v.buff.userSet === true
      ? false
      : ((v.buff.on = false), true);
  }
  let e = (v, y, k) =>
    Number(y?.player?.route) !== 8 ||
    !i.includes(Number(k)) ||
    (v.buff.on === true && v.buff.userSet === true);
  function o(v, y, k = false) {
    if (Number(y?.player?.route) !== 8) return false;
    let C = new Set(
        (y.availableSkills || y.skills || [])
          .filter(($) => ($.level ?? $.lv ?? 1) > 0)
          .map(($) => $.id),
      ),
      T = [...C]
        .filter(($) => [...i, ...n].includes($))
        .sort()
        .join(",");
    return !T || (!k && (v.nmkCustom || v.nmkPreset === T))
      ? false
      : !k &&
          !v.nmkPreset &&
          (v.rec.heal || v.rec.healAlt || v.buff.list.some(Boolean))
        ? ((v.nmkCustom = true), false)
        : ((v.buff.list = Array.from(
            {
              length: 6,
            },
            ($, M) => (C.has(i[M]) ? i[M] : 0),
          )),
          (v.buff.team = Array(6).fill(false)),
          (v.buff.enabled = Array(6).fill(true)),
          (v.rec.healOn = true),
          (v.rec.healAltOn = true),
          (v.rec.heal = C.has(84) ? 84 : 0),
          (v.rec.healAlt = C.has(76) ? 76 : 0),
          (v.nmkPreset = T),
          (v.nmkCustom = false),
          true);
  }
  let a = (v) => Object.fromEntries(v?.player?.tasks || []),
    r = (v) => Math.max(1, Math.min(9999, Math.floor(Number(v) || 10)));
  function l(v, y, k = {}) {
    return {
      kind: v,
      startedAt: Date.now(),
      completed: 0,
      limit: r(k.limit),
      unlimited: k.unlimited === true,
      cursor: a(y),
    };
  }
  function d(v, y, k) {
    let C = 0;
    for (let E = 3008; E <= 3047; E++) {
      let S = (y[E] || 0) & ~(v[E] || 0) & 2147483647;
      for (; S;) ((S &= S - 1), C++);
    }
    if (!k) return C;
    let T = 0,
      $ = new Map(k.tasks.map((E) => [E.id, E.finish])),
      M = new Map(k.steps.map((E) => [`${E[0]}:${E[1]}`, E]));
    for (let E of k.vars) {
      if (!y[E] || v[E] === y[E]) continue;
      let S = M.get(`${E}:${y[E]}`),
        P = M.get(`${E}:${v[E]}`);
      if (S && S[3] === $.get(S[2]) && (!P || P[2] !== S[2] || P[3] !== S[3])) {
        T++;
      }
    }
    return Math.max(C, T);
  }
  function s(v, y, k) {
    if (!v || !y?.player) return false;
    let C = a(y),
      T = v.cursor || C,
      $ = 0;
    if (v.kind === "sumon" || v.kind === "thuong") {
      let M = v.kind === "sumon" ? 337 : 341,
        E = Number(C[M + 3]) >>> 0;
      if (
        E >>> 24 === 2 &&
        (E !== Number(T[M + 3]) >>> 0 || C[M + 1] !== T[M + 1])
      ) {
        $ = 1;
      }
    } else v.kind === "quest" && ($ = d(T, C, k));
    v.cursor = C;
    v.completed += $;
    return $ > 0;
  }
  class p {
    constructor({ stop, go, cancel, notify, now = Date.now }) {
      Object.assign(this, {
        stop,
        go,
        cancel,
        notify,
        now,
      });
      this.active = false;
      this.latched = false;
      this.status = "Chưa kích hoạt";
    }
    interrupt(status = "Đã dừng rút lui theo thao tác của bạn") {
      if (this.active) {
        this.active = false;
        this.cancel();
        this.status = status;
        this.notify(status);
      }
    }
    tick(y, k, C = false) {
      let T = y?.player,
        $ = y?.stats?.maxLife;
      if (!T || !$) return this.active;
      let M = (T.life / $) * 100;
      if (this.active)
        return !k?.on || T.dead || T.life <= 0 || T.map !== this.target.map
          ? (this.interrupt(
              "Rút lui đã dừng: trạng thái nhân vật hoặc bản đồ thay đổi",
            ),
            false)
          : Math.hypot(
                (T.fx ?? T.x) - this.target.x,
                (T.fy ?? T.y) - this.target.y,
              ) <= 2
            ? (this.interrupt("Đã tới điểm rút lui · Auto vẫn tắt"), false)
            : this.now() - this.started > 3e4 ||
                (!C && this.tries >= 3 && this.now() - this.last > 5e3)
              ? (this.interrupt("Không tới được điểm rút lui · Auto đã tắt"),
                false)
              : (!C &&
                  this.now() - this.last > 5e3 &&
                  ((this.last = this.now()),
                  this.tries++,
                  this.go(this.target)),
                true);
      if (M >= 15) {
        this.latched = false;
      }
      if (!k?.on || T.dead || T.life <= 0 || M >= 10 || this.latched)
        return false;
      this.latched = true;
      this.stop();
      let point = k.point;
      return !point ||
        point.map !== T.map ||
        !Number.isFinite(point.x) ||
        !Number.isFinite(point.y)
        ? ((this.status = "Chưa có điểm rút lui trên bản đồ này · Auto đã tắt"),
          this.notify(this.status),
          false)
        : ((this.target = {
            ...point,
            label: "điểm rút lui",
          }),
          (this.started = this.last = this.now()),
          (this.tries = 1),
          (this.active = !!this.go(this.target)),
          (this.status = this.active
            ? "Đang chạy tới điểm rút lui · Auto đã tắt"
            : "Không tìm được đường · Auto đã tắt"),
          this.notify(this.status),
          this.active);
    }
  }
  function h(v) {
    let y = {
      auto: '<path d="m5 19 12-12 2-5-5 2L2 16l3 3Zm-2-5 7 7M13 4l7 7"/>',
      keys: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m3 0h2m3 0h2m2 0h1M5 12h2m3 0h2m3 0h2m2 0h1M6 16h12"/>',
      combo:
        '<path d="M6 3h13v17H5a3 3 0 0 1-3-3V6a3 3 0 0 1 4-3Zm0 0v14H3m5-10h8M8 10h8m-8 3h5"/>',
      swap: '<path d="m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4c-1 4-7 4-8 0Z"/>',
      rec: '<path d="M9 2h6m-5 0v6L5 15c-2 4 1 7 7 7s9-3 7-7l-5-7V2M7 14h10"/>',
      skillset:
        '<path d="m3 3 8 5-1 3-3 1-5-8Zm18 0-8 5 1 3 3 1 5-8ZM8 10l12 12m-4-3 3-3M16 10 4 22m4-3-3-3"/>',
      show: '<path d="m2 9 10-5 10 5M3 11h18M5 11v8m5-8v8m4-8v8m5-8v8M2 21h20M12 2v2"/>',
      trade:
        '<path d="m2 8 5-4 5 2 5-2 5 4-3 7-5 5-4-1-5-4Zm5-4 5 2-4 4 2 2 4-3 6 5M3 13l4-5m14 5-4-5M9 17l3 3m0-5 3 3"/>',
      quest: '<path d="M5 3h14v18H5zM8 7h8m-8 4h8m-8 4h5"/>',
      plant:
        '<path d="M12 20V9M12 12C4 12 3 7 3 3c7 0 9 4 9 9Zm0-4c1-4 4-6 9-6 0 6-3 9-9 9M7 22h10l2-6H5Z"/>',
      battle: '<path d="M4 2v20m0-18h15l-3 5 3 5H4m5-7 5 5m0-5-5 5"/>',
      heal: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>',
      shield:
        '<path d="m12 2 9 4v6c0 5-6 8-9 10-3-2-9-5-9-10V6Zm-5 10 3 3 7-7"/>',
      retreat: '<path d="M14 3h7v18h-7M15 12H2m5-5-5 5 5 5"/>',
    };
    return `<svg class="av5-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${y[v] || y.quest}</svg>`;
  }
  function g(v, y = Date.now()) {
    if (!v?.player)
      return {
        kind: "loading",
        until: 0,
        days: 0,
      };
    let k = Number(v.player.addonPaid ?? 0),
      C = Number(v.time),
      T = Number.isFinite(C) && C > 0 ? C : y;
    return !Number.isFinite(k) || k < 0 || k > 864e13
      ? {
          kind: "unknown",
          until: 0,
          days: 0,
        }
      : {
          kind: k > T ? "paid" : k > 0 ? "expired" : "free",
          until: k,
          days: Math.max(0, Math.ceil((k - T) / 864e5)),
        };
  }
  let u = Object.freeze({
    26: 9,
    66: 8,
    37: 10,
    40: 11,
    48: 12,
    50: 14,
    53: 15,
    60: 17,
    68: 18,
    71: 19,
    79: 21,
    80: 22,
    81: 23,
    83: 24,
    85: 25,
    86: 26,
    87: 27,
    105: 28,
    111: 32,
    118: 34,
    122: 35,
    132: 36,
    149: 37,
    155: 38,
    405: 50,
    417: 50,
    424: 50,
    986: 50,
    1434: 50,
    30231: 50,
    742: 57,
    743: 59,
    728: 60,
    725: 61,
    362: 64,
    436: 65,
    1015: 65,
    1452: 65,
    30249: 65,
    357: 68,
    359: 71,
    1018: 73,
    1019: 74,
    1028: 79,
    1031: 78,
    1084: 89,
    1095: 98,
    1174: 119,
    1875: 137,
    1888: 139,
    1889: 140,
    1890: 141,
    1166: 113,
  });
  function c(v, y) {
    let k = y?.player;
    if (!k || k.dead) return false;
    let C = Number(y.time) || 0,
      T = u[v];
    for (let M of k.buffs || []) {
      let E = Number(Array.isArray(M) ? M[0] : M.id),
        S = Number(Array.isArray(M) ? M[1] : M.until);
      if ((S < 0 || S > C) && (E === v || (T && u[E] === T))) return false;
    }
    let $ = (M, E) => (Number(E) > 0 ? (Number(M) / Number(E)) * 100 : 1 / 0);
    return v === 76
      ? $(k.life, y.stats?.maxLife) <= 70
      : v === 84
        ? $(k.life, y.stats?.maxLife) <= 85
        : v === 79
          ? $(k.mana, y.stats?.maxMana) <= 50
          : true;
  }
  function m(v, y, k, C = 0) {
    return v < 35 || v > 42 || v === 40
      ? v
      : k === 0 && y === 0
        ? 34
        : v === 37
          ? y < 2
            ? 34
            : v
          : C === 0 && y < k
            ? 34
            : v === 35 || v === 36
              ? y === 0 || (C !== v && y < k)
                ? 34
                : v
              : v === 38 || v === 39
                ? C === 36 || C === v
                  ? y < 2
                    ? 34
                    : v
                  : y < 3
                    ? 34
                    : 36
                : C === 38 || C === v
                  ? y < 3
                    ? 34
                    : v
                  : v === 42 && [5042, 2225, 2200].includes(C)
                    ? y < 2
                      ? 34
                      : v
                    : C === 36
                      ? y < 5
                        ? 34
                        : 38
                      : y < 6
                        ? 34
                        : 36;
  }
  function f(v, y, k = 0) {
    return c(v, y)
      ? m(v, Number(y.player.gas) || 0, Number(y.gasMax) || 0, k)
      : 0;
  }
  let w = (v) => (Array.isArray(v?.lastCast) ? v.lastCast.join(":") : ""),
    x = (v) =>
      [7, 8, 9, 10, 11, 14, 15, 16, 25].includes(Number(v?.player?.act?.d)) &&
      Number(v.player.act.t1) > Number(v.time);
  class b {
    constructor() {
      this.reset();
    }
    reset() {
      this.pending = null;
      this.finish = null;
      this.completed = 0;
      this.retryAt = 0;
      this.actor = "";
    }
    observe(y, k = Date.now()) {
      let C = y?.player ? `${y.player.name}:${y.player.map}` : "";
      if (C !== this.actor) {
        this.reset();
        this.actor = C;
      }
      if (!y?.player || y.player.dead) {
        this.pending = null;
        this.finish = null;
        this.completed = 0;
        return;
      }
      let pending = this.pending;
      if (pending)
        if (Number(y.lastCast?.[0]) === pending.id && w(y) !== pending.before) {
          this.pending = null;
          pending.confirm?.(k);
          let $ = y.player.act;
          this.finish =
            $ && [7, 8].includes(Number($.d))
              ? {
                  id: pending.id,
                  until: Number($.t1),
                }
              : null;
          if (!x(y) && !y.player.moving) {
            this.completed = pending.id;
          }
        } else
          k - pending.at >= 2500 &&
            !x(y) &&
            ((this.pending = null), (this.retryAt = k + 400));
      if (this.finish) {
        if (Number(y.lastCast?.[0]) !== this.finish.id) {
          this.finish = null;
        } else {
          if (x(y)) {
            this.finish.until = Math.max(
              this.finish.until,
              Number(y.player.act.t1) || 0,
            );
          } else {
            if (Number(y.time) >= this.finish.until && !y.player.moving) {
              this.completed = this.finish.id;
            }
            this.finish = null;
          }
        }
      }
    }
    ready(y, k = Date.now()) {
      this.observe(y, k);
      return !!(
        y?.player &&
        !y.player.dead &&
        !this.pending &&
        k >= this.retryAt &&
        !x(y) &&
        !y.player.channel
      );
    }
    refused(y) {
      if (this.pending?.id === y) {
        this.pending = null;
      }
    }
    send(y, k, C, T, $ = Date.now()) {
      if (!y || !this.ready(k, $)) return false;
      let M = (this.pending = {
        id: y,
        at: $,
        before: w(k),
        confirm: T,
      });
      try {
        let E = C();
        if (E?.then) {
          E.catch(() => {
            if (this.pending === M) {
              this.pending = null;
              this.retryAt = $ + 400;
            }
          });
        }
      } catch {
        if (this.pending === M) {
          this.pending = null;
          this.retryAt = $ + 400;
        }
        return false;
      }
      return true;
    }
  }
  return {
    seedNmk: o,
    normalizeNmkBuff: t,
    nmkBuffAllowed: e,
    startQuota: l,
    observeQuota: s,
    quotaLimit: r,
    LowHealthRetreat: p,
    v5Glyph: h,
    addonEntitlement: g,
    auto9yinCondition: c,
    resolveAuto9yinSkill: f,
    Auto9yinSequence: b,
  };
})();
export {
  Auto9yinSequence,
  nmkBuffAllowed,
  seedNmk,
  normalizeNmkBuff,
  LowHealthRetreat,
  observeQuota,
  startQuota,
  addonEntitlement,
  v5Glyph,
  quotaLimit,
  auto9yinCondition,
  resolveAuto9yinSkill,
};
