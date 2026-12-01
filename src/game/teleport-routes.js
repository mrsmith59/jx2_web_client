import { TELEPORT_DESTINATIONS } from "/src/game/teleport-destinations.js";
var I3 = (function i(n, t) {
  return n.flatMap((e, o) =>
    e.groups
      ? i(e.groups, [...t, o + 1])
      : e.items.map(([a, r, l, d], s) => ({
          name: a,
          map: r,
          x: l,
          y: d,
          at: [...t, o + 1, s + 1],
        })),
  );
})(TELEPORT_DESTINATIONS.groups, []);
function O0(i, n, t = null) {
  if (
    i.player.map === n ||
    !i.inventory?.some(
      (a) =>
        !a.slot &&
        !a.equipped &&
        a.g === 0 &&
        a.d === 200 &&
        (a.p === 39 || a.p === 40) &&
        (a.durability?.[0] ?? a.dur ?? a.facts?.dur?.[0] ?? 1) > 0,
    )
  )
    return null;
  let o = I3.filter((a) => a.map === n);
  if (t) {
    o.sort(
      (a, r) =>
        Math.hypot(a.x - t[0], a.y - t[1]) - Math.hypot(r.x - t[0], r.y - t[1]),
    );
  }
  return o[0] || null;
}
var us = {
  204: [1688, 3270],
  404: [1494, 2809],
  407: [1637, 3272],
};
var Ra = (i) =>
  String(i ?? "")
    .normalize("NFC")
    .replace(/<[^>]*>/g, "")
    .trim()
    .toLowerCase();
function z0(i) {
  return (n, t, e) =>
    n === "botMode"
      ? Promise.reject(new Error("CLIENT_AUTO_ONLY"))
      : i(n, t, e);
}
function _u(i, n, t, e, o, a = []) {
  if (!(e >= 2)) return null;
  let r = Math.min(28, e),
    l = Math.hypot(n.x - t.x, n.y - t.y),
    d = l > e ? Math.atan2(t.y - n.y, t.x - n.x) : null,
    s;
  for (let p of new Set([r, Math.min(r, 14), Math.min(r, 6), Math.min(r, 3)]))
    for (let h = 0; h < 8; h++) {
      let g = (d ?? (o * Math.PI) / 8) + (h * Math.PI) / 4,
        u = Math.round(n.x + Math.cos(g) * p),
        c = Math.round(n.y + Math.sin(g) * p),
        m = Math.hypot(u - t.x, c - t.y);
      if (
        (m > e && !(l > e && m < l - 1)) ||
        u < 0 ||
        c < 0 ||
        Math.hypot(u - n.x, c - n.y) < 2 ||
        a.some(([b, v]) => Math.hypot(u - b, c - v) < 3) ||
        i?.traps?.has(`${u},${c}`)
      )
        continue;
      let f = Math.floor(u / 16),
        w = Math.floor(c / 32),
        x = f >= i?.rx0 && f <= i?.rx1 && w >= i?.ry0 && w <= i?.ry1;
      if (!i?.route || (x && i.regions && !i.regions.has(`${f},${w}`))) {
        s ||= [u, c];
        continue;
      }
      if (!i.blocked(u, c) && i.route(n.x, n.y, u, c, 4e3)?.length)
        return [u, c];
    }
  return s || null;
}
export { Ra, _u, O0, us, z0 };
