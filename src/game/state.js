/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var FallbackMap = class extends Map {
  constructor(entries, fallback) {
    super(entries);
    this.fallback = fallback;
  }
  get(key) {
    return super.has(key) ? super.get(key) : this.fallback?.get(key);
  }
  has(key) {
    return super.has(key) || !!this.fallback?.has(key);
  }
};
var GameState = class {
  constructor(snapshot) {
    this.player = {};
    this.npcs = new Map();
    this.ground = new Map();
    this.listeners = new Map();
    this.skillTable = new Map();
    this.npcTable = new Map();
    this.lastEvent = 0;
    this.catalog = new Map();
    this.castInfo = new Map();
    this.skillDeps = null;
    this.combat = {
      mon: (t) => t.mon,
      isMonster: (t) => !!t?.mon,
      basicSkillId: () => this.state.basicSkill,
      skillInfo: (t) =>
        this.state.skills.find((e) => e.id === t) ||
        (this.catalog.has(t)
          ? {
              id: t,
              s: this.catalog.get(t),
              ...this.castInfo.get(t),
            }
          : void 0),
    };
    this.apply(snapshot);
  }
  on(event, listener) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(listener);
  }
  emit(event, payload) {
    for (let e of this.listeners.get(event) || []) e(payload);
  }
  apply(snapshot, { quiet = false } = {}) {
    if (
      !snapshot?.player ||
      (this.state && snapshot.revision < this.state.revision)
    )
      return false;
    for (let a of ["npcs", "players", "ground", "skills"])
      Array.isArray(snapshot[a]) || (snapshot[a] = this.state?.[a] ?? []);
    if (!Array.isArray(snapshot.events)) {
      snapshot.events = [];
    }
    this.state = snapshot;
    Object.assign(this.player, snapshot.player);
    let e = (this._maps ||= {});
    if (e.pSkills !== snapshot.player.skills) {
      e.pSkills = snapshot.player.skills;
      e.pSkillsMap = new Map(snapshot.player.skills);
    }
    if (e.pTasks !== snapshot.player.tasks) {
      e.pTasks = snapshot.player.tasks;
      e.pTasksMap = new Map(snapshot.player.tasks);
    }
    this.player.skills = e.pSkillsMap;
    this.player.tasks = e.pTasksMap;
    let o = new Set();
    for (let a of snapshot.npcs) {
      o.add(a.idx);
      if (this.npcs.has(a.idx)) {
        Object.assign(this.npcs.get(a.idx), a);
      } else {
        this.npcs.set(a.idx, a);
      }
      let r = this.npcTable.get(a.template);
      if (!r || r.cols[10] !== a.model) {
        this.npcTable.set(a.template, {
          cols: {
            10: a.model,
          },
        });
      }
    }
    for (let a of snapshot.players || []) {
      let r = -(1e6 + a.id),
        l = {
          idx: r,
          template: "__player",
          name: a.name,
          map: a.map,
          x: a.x,
          y: a.y,
          fx: a.fx,
          fy: a.fy,
          animation: a.dead
            ? "die"
            : a.moving
              ? a.run || a.mounted
                ? "run"
                : "walk"
              : a.sit
                ? "sit"
                : "stand",
          script: "player",
          player: a,
          mon: o.has(r) ? this.npcs.get(r)?.mon : void 0,
        };
      o.add(r);
      if (this.npcs.has(r)) {
        Object.assign(this.npcs.get(r), l);
      } else {
        this.npcs.set(r, l);
      }
    }
    for (let a of this.npcs.keys()) o.has(a) || this.npcs.delete(a);
    if (e.ground !== snapshot.ground) {
      e.ground = snapshot.ground;
      e.groundMap = new Map(snapshot.ground.map((a) => [a.id, a]));
    }
    this.ground = e.groundMap;
    if (e.skills !== snapshot.skills || !this.skillTable?.fallback) {
      e.skills = snapshot.skills;
      e.skillTable = new FallbackMap(
        snapshot.skills.map((a) => [a.id, a.s]),
        this.catalog,
      );
    }
    this.skillTable = e.skillTable;
    this.equipDB = snapshot.fashionDB || {};
    for (let a of snapshot.events)
      a.id > this.lastEvent &&
        (a.kind === "cast" &&
          a.data?.skill &&
          this.castInfo.set(a.data.skill, a.data),
        (!quiet || a.kind === "chat") && this.emit(a.kind, a.data),
        (this.lastEvent = a.id));
    return true;
  }
  setCatalog(n) {
    this.catalog = new Map(n.map((t) => [t.id, t]));
    this.skillTable.fallback = this.catalog;
  }
  stats() {
    return this.state.stats;
  }
  equipInfo(n) {
    return n ? this.state.appearance[n.idx] : null;
  }
  horseLabel() {
    return this.state.horseLabel || "";
  }
  chat(n, t) {
    this.emit("chat", {
      kind: n,
      text: t,
    });
  }
  setSit() {}
};
export { GameState };
