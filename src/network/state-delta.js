/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var DELTA_KEYS = {
  players: "id",
  npcs: "idx",
  inventory: "idx",
};
function mergeEntityDelta(i, { u, rm }, e) {
  let o = new Map((i || []).map((a) => [a[e], a]));
  for (let a of rm) o.delete(a);
  for (let a of u)
    o.set(
      a[e],
      o.has(a[e])
        ? {
            ...o.get(a[e]),
            ...a,
          }
        : a,
    );
  return [...o.values()];
}
function mergeTupleDelta(i, { u, rm }) {
  let e = new Map((i || []).map((o) => [o[0], o]));
  for (let o of rm) e.delete(o);
  for (let o of u) e.set(o[0], o);
  return [...e.values()];
}
export { DELTA_KEYS, mergeEntityDelta, mergeTupleDelta };
