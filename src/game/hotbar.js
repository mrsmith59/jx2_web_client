/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
function availableBookSkills(i) {
  let n = [...(i?.availableSkills || [])],
    t = i?.player?.skills,
    e;
  for (let o of ["book1", "book2"]) {
    let a = i?.books?.[o]?.skill,
      r = Number(a?.id);
    if (
      !r ||
      !(Number(a.level) > 0) ||
      n.some((c) => c.id === r && c.level > 0)
    )
      continue;
    let l = i?.skills?.find((c) => c.id === r),
      d = l?.s;
    if (!l || ["3", "7", "-1"].includes(String(d?.type))) continue;
    if (e === void 0) {
      e = t instanceof Map || Array.isArray(t) ? new Map(t) : null;
    }
    let s = Number(e ? e.get(r) : (a.level ?? l.level ?? l.lv)) || 0;
    if (!(s > 0)) continue;
    let p = n.findIndex((c) => c.id === r),
      h = p >= 0 ? n[p] : null,
      g = Number(i?.player?.skillUse?.[r] ?? l.lv) || 0,
      u = {
        ...h,
        id: r,
        name: h?.name || d?.name || l.name || a.name,
        icon: h?.icon || d?.icon || l.icon || r,
        max: h?.max ?? d?.max ?? 10,
        type: d?.type,
        level: s,
        use: g > 0 && g < s ? g : 0,
        passive: false,
        right: h?.right ?? true,
        left: h?.left ?? false,
        projectile: +d?.msl > 0,
      };
    if (p >= 0) {
      n[p] = u;
    } else {
      n.push(u);
    }
  }
  return n;
}
function findAvailableSkill(i, n) {
  n = Number(n);
  let t = i?.availableSkills?.find((e) => e.id === n);
  return t?.level > 0 ? t : availableBookSkills(i).find((e) => e.id === n);
}
var itemHotbarKey = (i) =>
  `${i.g},${i.d},${i.p}${i.slot === "book" ? `#${i.idx}` : ""}`;
function hotbarSkillLevel(i, n) {
  if (n?.kind !== "skill") return 0;
  let t =
      Number(
        findAvailableSkill(i, n.skill.id)?.level ?? n.skill.level ?? n.skill.lv,
      ) || 0,
    e = Number(n.lv) || 0;
  return e > 0 ? Math.min(e, t) : t;
}
function resolveHotbarSlot(i, n) {
  let t = i?.player?.hotbar?.[n];
  if (!t || t === -1) return null;
  if (typeof t == "number") {
    let u = i.skills?.find((c) => c.id === t);
    return u
      ? {
          kind: "skill",
          skill: u,
          lv: i.player.hotbarLv?.[n] || 0,
        }
      : null;
  }
  let e = /^i:(\d+),(\d+),(\d+)(?:#(\d+))?$/.exec(t);
  if (!e) return null;
  let [o, a, r, l] = e.slice(1).map(Number),
    d = `${o},${a},${r}`,
    s = l ? `${d}#${l}` : d,
    p = (u) => u && u.g === o && u.d === a && u.p === r && (!l || u.idx === l),
    h = (i.inventory || []).filter(p),
    g = p(i.equipment?.book1)
      ? i.equipment.book1
      : p(i.equipment?.book2)
        ? i.equipment.book2
        : null;
  return g
    ? {
        kind: "item",
        key: d,
        ref: s,
        g: o,
        d: a,
        p: r,
        item: null,
        count: 1,
        worn: true,
        named: g,
      }
    : {
        kind: "item",
        key: d,
        ref: s,
        g: o,
        d: a,
        p: r,
        item: h[0] || null,
        count: h.reduce((u, c) => u + (c.n || 1), 0),
        worn: false,
        named: h[0] || null,
      };
}
function activateHotbarSlot(i, n, { cast, send, toast }) {
  let a = resolveHotbarSlot(i, n);
  if (!a) return false;
  if (a.kind === "skill") {
    let r = findAvailableSkill(i, a.skill.id),
      l = a.lv > 0 && r && a.lv < r.level ? a.lv : 0;
    if (r && (r.use || 0) !== l) {
      send("skillLevel", {
        skill: a.skill.id,
        level: l,
      });
    }
    cast(a.skill.id);
    return true;
  }
  return a.worn
    ? true
    : a.item
      ? (send("item", {
          item: a.item.idx,
        }),
        true)
      : (toast?.("Hết vật phẩm này trong hành trang"), true);
}
export {
  availableBookSkills,
  findAvailableSkill,
  itemHotbarKey,
  hotbarSkillLevel,
  resolveHotbarSlot,
  activateHotbarSlot,
};
