/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var m = new Set(["+", "=", "-", "_", "0", "Add", "Subtract"]);
var f = new Set([
  "Equal",
  "Minus",
  "Digit0",
  "NumpadAdd",
  "NumpadSubtract",
  "Numpad0",
]);
function isZoomKey(e) {
  return (
    (e.ctrlKey || e.metaKey) && !e.altKey && (m.has(e.key) || f.has(e.code))
  );
}
function installNoZoom(e = globalThis.window) {
  if (!e?.addEventListener || e.__noZoom) return;
  e.__noZoom = true;
  let document = e.document,
    s = (t) => {
      if (t.cancelable) {
        t.preventDefault();
      }
    },
    l = {
      passive: false,
      capture: true,
    };
  e.addEventListener(
    "wheel",
    (t) => {
      if (t.ctrlKey || t.metaKey) {
        s(t);
      }
    },
    l,
  );
  e.addEventListener(
    "keydown",
    (t) => {
      if (isZoomKey(t)) {
        s(t);
      }
    },
    l,
  );
  for (let t of ["gesturestart", "gesturechange", "gestureend"])
    document.addEventListener(t, s, l);
  document.addEventListener(
    "touchmove",
    (t) => {
      if (t.touches.length > 1 || (t.scale ?? 1) !== 1) {
        s(t);
      }
    },
    l,
  );
  let r = -1000000000,
    i = null,
    u = null;
  document.addEventListener(
    "touchstart",
    (t) => {
      if (t.touches.length > 1) {
        s(t);
      }
      let a = t.touches[0];
      u =
        t.touches.length === 1 && a
          ? {
              x: a.clientX,
              y: a.clientY,
            }
          : null;
    },
    l,
  );
  document.addEventListener(
    "touchend",
    (t) => {
      let a = t.timeStamp - r < 350,
        n = t.changedTouches[0],
        h = i;
      r = t.timeStamp;
      i = n ? document.elementFromPoint(n.clientX, n.clientY) : null;
      if (
        !a ||
        !n ||
        t.touches.length ||
        t.changedTouches.length !== 1 ||
        !t.cancelable ||
        !u ||
        Math.hypot(n.clientX - u.x, n.clientY - u.y) > 10
      )
        return;
      let o = i || t.target;
      if (
        o.closest?.("input,textarea,select,[contenteditable]") ||
        e.getComputedStyle?.(o).touchAction === "none"
      )
        return;
      s(t);
      let p = {
        bubbles: true,
        cancelable: true,
        view: e,
        clientX: n.clientX,
        clientY: n.clientY,
        screenX: n.screenX,
        screenY: n.screenY,
      };
      o.dispatchEvent(
        new e.MouseEvent("click", {
          ...p,
          detail: h === o ? 2 : 1,
        }),
      );
      if (h === o) {
        o.dispatchEvent(
          new e.MouseEvent("dblclick", {
            ...p,
            detail: 2,
          }),
        );
      }
    },
    l,
  );
  let d = document.createElement("style");
  d.textContent =
    "html,body{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%;text-size-adjust:100%}";
  document.head.append(d);
}
installNoZoom();
export { isZoomKey, installNoZoom };
