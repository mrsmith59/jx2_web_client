import { decodeLegacyText } from "/src/engine/assets-renderer.js";
var queryElement = (i) => document.querySelector(i);
var readableText = (i) =>
  typeof i == "string" && [...i].some((n) => n.charCodeAt(0) > 255)
    ? i
    : decodeLegacyText(i ?? "");
var escapeUiHtml = (i) =>
  String(i ?? "").replace(
    /[&<>"']/g,
    (n) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[n],
  );
var plainUiText = (i) =>
  readableText(i)
    .replace(/<[^>]*>/g, "")
    .replace(
      /\|/g,
      `
`,
    );
export { queryElement, plainUiText, escapeUiHtml, readableText };
