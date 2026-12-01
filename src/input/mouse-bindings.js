/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var MOUSE_BINDINGS = {
  LButton: "Mouse_Action",
  RButton: "Mouse_Force1",
  "Shift+LButton": "Mouse_Force0",
  "Shift+RButton": "Mouse_Force1",
  "Ctrl+LButton": "Mouse_Say",
  "Ctrl+RButton": "Mouse_Menu",
  "Alt+RButton": "Mouse_Emote_Menu",
};
function resolveMouseAction(i, { mac = false } = {}) {
  let t = i.button === 0 ? "LButton" : i.button === 2 ? "RButton" : "",
    ctrlKey = i.ctrlKey;
  if (
    (mac && i.metaKey && t === "LButton") ||
    (mac && ctrlKey && t === "LButton" && ((t = "RButton"), (ctrlKey = false)),
    !t)
  )
    return "";
  let o = {
    0: "",
    1: "Shift+",
    2: "Ctrl+",
    4: "Alt+",
  }[(i.shiftKey ? 1 : 0) | (ctrlKey ? 2 : 0) | (i.altKey ? 4 : 0)];
  return o === void 0 ? "" : MOUSE_BINDINGS[o + t] || "";
}
export { resolveMouseAction };
