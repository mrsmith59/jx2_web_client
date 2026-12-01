/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var TCVN3_CHARACTERS = {
  128: "À",
  129: "Ả",
  130: "Ã",
  131: "Á",
  132: "Ạ",
  133: "Ặ",
  134: "Ậ",
  135: "È",
  136: "Ẻ",
  137: "Ẽ",
  138: "É",
  139: "Ẹ",
  140: "Ệ",
  141: "Ì",
  142: "Ỉ",
  143: "Ĩ",
  144: "Í",
  145: "Ị",
  146: "Ò",
  147: "Ỏ",
  148: "Õ",
  149: "Ó",
  150: "Ọ",
  151: "Ộ",
  152: "Ờ",
  153: "Ở",
  154: "Ỡ",
  155: "Ớ",
  156: "Ợ",
  157: "Ù",
  158: "Ủ",
  159: "Ũ",
  160: " ",
  161: "Ă",
  162: "Â",
  163: "Ê",
  164: "Ô",
  165: "Ơ",
  166: "Ư",
  167: "Đ",
  168: "ă",
  169: "â",
  170: "ê",
  171: "ô",
  172: "ơ",
  173: "ư",
  174: "đ",
  175: "Ằ",
  181: "à",
  182: "ả",
  183: "ã",
  184: "á",
  185: "ạ",
  186: "Ẳ",
  187: "ằ",
  188: "ẳ",
  189: "ẵ",
  190: "ắ",
  191: "Ẵ",
  192: "Ắ",
  193: "Ầ",
  194: "Ẩ",
  195: "Ẫ",
  196: "Ấ",
  197: "Ề",
  198: "ặ",
  199: "ầ",
  200: "ẩ",
  201: "ẫ",
  202: "ấ",
  203: "ậ",
  204: "è",
  205: "Ể",
  206: "ẻ",
  207: "ẽ",
  208: "é",
  209: "ẹ",
  210: "ề",
  211: "ể",
  212: "ễ",
  213: "ế",
  214: "ệ",
  215: "ì",
  216: "ỉ",
  217: "Ễ",
  218: "Ế",
  219: "Ồ",
  220: "ĩ",
  221: "í",
  222: "ị",
  223: "ò",
  224: "Ổ",
  225: "ỏ",
  226: "õ",
  227: "ó",
  228: "ọ",
  229: "ồ",
  230: "ổ",
  231: "ỗ",
  232: "ố",
  233: "ộ",
  234: "ờ",
  235: "ở",
  236: "ỡ",
  237: "ớ",
  238: "ợ",
  239: "ù",
  240: "Ỗ",
  241: "ủ",
  242: "ũ",
  243: "ú",
  244: "ụ",
  245: "ừ",
  246: "ử",
  247: "ữ",
  248: "ứ",
  249: "ự",
  250: "ỳ",
  251: "ỷ",
  252: "ỹ",
  253: "ý",
  254: "ỵ",
  255: "Ố",
};
var WINDOWS_PUNCTUATION = {
  133: "…",
  145: "‘",
  146: "’",
  147: "“",
  148: "”",
  149: "•",
  150: "–",
  151: "—",
};
var isLegacyLowercase = function (e) {
  return (
    (e >= 97 && e <= 122) ||
    (e >= 168 && e <= 174) ||
    (e >= 181 &&
      e <= 254 &&
      TCVN3_CHARACTERS[e] &&
      TCVN3_CHARACTERS[e] === TCVN3_CHARACTERS[e].toLowerCase())
  );
};
var isLegacyLetter = function (e) {
  return (
    (e >= 65 && e <= 90) ||
    (e >= 97 && e <= 122) ||
    (e >= 128 && !!TCVN3_CHARACTERS[e] && e !== 160)
  );
};
var strictUtf8Decoder =
  typeof TextDecoder == "function"
    ? new TextDecoder("utf-8", {
        fatal: true,
      })
    : null;
var strictGbkDecoder = null;
try {
  strictGbkDecoder = new TextDecoder("gbk", {
    fatal: true,
  });
} catch {}
function legacyBytes(e, t, i) {
  let r = new Uint8Array(i - t);
  for (let a = t; a < i; a++) r[a - t] = e.charCodeAt(a) & 255;
  return r;
}
function tryDecodeUtf8(e) {
  if (!strictUtf8Decoder) return null;
  let t = false;
  for (let r = 0; r < e.length; r++) {
    let a = e.charCodeAt(r);
    if (a < 128) continue;
    let s =
      a >= 194 && a <= 223
        ? 1
        : a >= 224 && a <= 239
          ? 2
          : a >= 240 && a <= 244
            ? 3
            : -1;
    if (s < 0) return null;
    for (let n = 1; n <= s; n++) {
      let o = e.charCodeAt(r + n);
      if (!(o >= 128 && o <= 191)) return null;
    }
    r += s;
    t = true;
  }
  if (!t) return null;
  let i;
  try {
    i = strictUtf8Decoder.decode(legacyBytes(e, 0, e.length));
  } catch {
    return null;
  }
  return /^[\x00-\x7f\xa0-\u017f\u01a0-\u01b0\u0300-\u0323\u1ea0-\u1ef9\u2000-\u206f\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]*$/.test(
    i,
  )
    ? i
    : null;
}
function qc(e, t, i) {
  if (!strictGbkDecoder || i - t < 4 || (i - t) & 1) return null;
  let r;
  try {
    r = strictGbkDecoder.decode(legacyBytes(e, t, i));
  } catch {
    return null;
  }
  return /^[　-〿一-鿿＀-￯]+$/.test(r) ? r : null;
}
var hm =
  /^[ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯư\u1ea0-\u1ef9\u2010-\u2026]$/;
function Yc(e, t) {
  let i = e.charCodeAt(t),
    r = i >= 195 && i <= 198 ? 2 : i === 225 || i === 226 ? 3 : 0;
  if (!r || t + r > e.length) return null;
  let a =
    r === 2
      ? ((i & 31) << 6) | (e.charCodeAt(t + 1) & 63)
      : ((i & 15) << 12) |
        ((e.charCodeAt(t + 1) & 63) << 6) |
        (e.charCodeAt(t + 2) & 63);
  for (let n = 1; n < r; n++) {
    let o = e.charCodeAt(t + n);
    if (o < 128 || o > 191) return null;
  }
  let s = String.fromCharCode(a);
  return hm.test(s) ? [s, r] : null;
}
function decodeLegacyText(e) {
  if (typeof e != "string") return String(e ?? "");
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) < 128; t++);
  if (t === e.length) return e;
  for (let o = t; o < e.length; o++) if (e.charCodeAt(o) > 255) return e;
  let i = tryDecodeUtf8(e);
  if (i != null) return i;
  let r = false,
    a = false;
  for (let o = t; o < e.length; o++) {
    let l = e.charCodeAt(o);
    if (l < 161) continue;
    let h = l >= 195 && Yc(e, o);
    if (h && l === 225) {
      r = true;
      continue;
    }
    let c = o;
    for (; c < e.length && e.charCodeAt(c) >= 161;) c++;
    if (c - o >= 4 && qc(e, o, c) != null) {
      o = c - 1;
      continue;
    }
    if (h) {
      a = true;
    }
  }
  let s = r || a,
    n = e.slice(0, t);
  for (; t < e.length; t++) {
    let o = e.charCodeAt(t);
    if (o < 128) {
      n += e[t];
      continue;
    }
    let l = t;
    for (; l < e.length && e.charCodeAt(l) >= 161;) l++;
    let h = l - t >= 4 ? qc(e, t, l) : null,
      c = s && (o === 225 || h == null) ? Yc(e, t) : null;
    if (c) {
      n += c[0];
      t += c[1] - 1;
      continue;
    }
    if (h != null) {
      n += h;
      t = l - 1;
      continue;
    }
    let u = WINDOWS_PUNCTUATION[o];
    if (u) {
      let d = t > 0 ? e.charCodeAt(t - 1) : 32,
        p = t + 1 < e.length ? e.charCodeAt(t + 1) : 32;
      if (isLegacyLetter(d) || !isLegacyLowercase(p)) {
        n += u;
        continue;
      }
    }
    n += TCVN3_CHARACTERS[o] ?? "";
  }
  return n;
}
var TCVN3_REVERSE = Object.fromEntries(
  Object.entries(TCVN3_CHARACTERS).map(([e, t]) => [
    t,
    String.fromCharCode(+e),
  ]),
);
Object.assign(TCVN3_REVERSE, {
  "…": "",
  "‘": "",
  "’": "",
  "“": "",
  "”": "",
  "•": "",
  "–": "",
  "—": "",
});
function encodeLegacyText(e) {
  let t = "";
  for (let i of String(e).normalize("NFC"))
    t += i.charCodeAt(0) < 128 ? i : (TCVN3_REVERSE[i] ?? "?");
  return t;
}
function decodeGbk(e) {
  let t = false;
  for (let r = 0; r < e.length; r++) {
    let a = e.charCodeAt(r);
    if (a > 255) return e;
    if (a >= 128) {
      t = true;
    }
  }
  if (!t) return e;
  let i = Uint8Array.from(e, (r) => r.charCodeAt(0) & 255);
  return new TextDecoder("gbk").decode(i);
}
export { decodeLegacyText, encodeLegacyText, decodeGbk };
