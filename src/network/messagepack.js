/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var utf8Decoder = new TextDecoder();
var utf8Encoder = new TextEncoder();
function decodeMessagePack(buffer) {
  let n = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer),
    t = new DataView(n.buffer, n.byteOffset, n.byteLength),
    e = 0,
    o = (p) => {
      let h = utf8Decoder.decode(n.subarray(e, e + p));
      e += p;
      return h;
    },
    a = (p) => {
      let h = new Array(p);
      for (let g = 0; g < p; g++) h[g] = s();
      return h;
    },
    r = (p) => {
      let h = {};
      for (let g = 0; g < p; g++) {
        let u = s();
        h[u] = s();
      }
      return h;
    },
    l = () => {
      let p = t.getInt32(e),
        h = t.getUint32(e + 4);
      e += 8;
      return p * 4294967296 + h;
    },
    d = () => {
      let p = t.getUint32(e),
        h = t.getUint32(e + 4);
      e += 8;
      return p * 4294967296 + h;
    };
  function s() {
    let p = n[e++];
    if (p <= 127) return p;
    if (p >= 224) return p - 256;
    if ((p & 240) === 128) return r(p & 15);
    if ((p & 240) === 144) return a(p & 15);
    if ((p & 224) === 160) return o(p & 31);
    switch (p) {
      case 192:
        return null;
      case 194:
        return false;
      case 195:
        return true;
      case 196: {
        let h = n[e++],
          g = n.slice(e, e + h);
        e += h;
        return g;
      }
      case 197: {
        let h = t.getUint16(e);
        e += 2;
        let g = n.slice(e, e + h);
        e += h;
        return g;
      }
      case 198: {
        let h = t.getUint32(e);
        e += 4;
        let g = n.slice(e, e + h);
        e += h;
        return g;
      }
      case 202: {
        let h = t.getFloat32(e);
        e += 4;
        return h;
      }
      case 203: {
        let h = t.getFloat64(e);
        e += 8;
        return h;
      }
      case 204:
        return n[e++];
      case 205: {
        let h = t.getUint16(e);
        e += 2;
        return h;
      }
      case 206: {
        let h = t.getUint32(e);
        e += 4;
        return h;
      }
      case 207:
        return d();
      case 208:
        return t.getInt8(e++);
      case 209: {
        let h = t.getInt16(e);
        e += 2;
        return h;
      }
      case 210: {
        let h = t.getInt32(e);
        e += 4;
        return h;
      }
      case 211:
        return l();
      case 217:
        return o(n[e++]);
      case 218: {
        let h = t.getUint16(e);
        e += 2;
        return o(h);
      }
      case 219: {
        let h = t.getUint32(e);
        e += 4;
        return o(h);
      }
      case 220: {
        let h = t.getUint16(e);
        e += 2;
        return a(h);
      }
      case 221: {
        let h = t.getUint32(e);
        e += 4;
        return a(h);
      }
      case 222: {
        let h = t.getUint16(e);
        e += 2;
        return r(h);
      }
      case 223: {
        let h = t.getUint32(e);
        e += 4;
        return r(h);
      }
      default:
        throw new Error("msgpack: unsupported type 0x" + p.toString(16));
    }
  }
  return s();
}
function encodeMessagePack(value) {
  let n = [],
    t = 0,
    e = (s) => {
      n.push(s);
      t += s.length;
    },
    o = (...s) => e(Uint8Array.from(s)),
    a = (s, p, h) => {
      let g = new Uint8Array(1 + p);
      g[0] = s;
      h(new DataView(g.buffer, 1));
      e(g);
    },
    r = (s) => {
      if (s == null) return o(192);
      if (s === true || s === false) return o(s ? 195 : 194);
      if (typeof s == "number")
        return Number.isInteger(s) && Math.abs(s) < 2147483648
          ? s >= 0 && s <= 127
            ? o(s)
            : s < 0 && s >= -32
              ? o(s + 256)
              : s >= 0 && s <= 255
                ? o(204, s)
                : s >= 0 && s <= 65535
                  ? a(205, 2, (g) => g.setUint16(0, s))
                  : s >= 0
                    ? a(206, 4, (g) => g.setUint32(0, s))
                    : s >= -128
                      ? a(208, 1, (g) => g.setInt8(0, s))
                      : s >= -32768
                        ? a(209, 2, (g) => g.setInt16(0, s))
                        : a(210, 4, (g) => g.setInt32(0, s))
          : a(203, 8, (g) => g.setFloat64(0, s));
      if (typeof s == "string") {
        let g = utf8Encoder.encode(s),
          u = g.length;
        if (u < 32) {
          o(160 | u);
        } else {
          if (u < 256) {
            o(217, u);
          } else {
            if (u < 65536) {
              a(218, 2, (c) => c.setUint16(0, u));
            } else {
              a(219, 4, (c) => c.setUint32(0, u));
            }
          }
        }
        return e(g);
      }
      if (Array.isArray(s)) {
        let g = s.length;
        if (g < 16) {
          o(144 | g);
        } else {
          if (g < 65536) {
            a(220, 2, (u) => u.setUint16(0, g));
          } else {
            a(221, 4, (u) => u.setUint32(0, g));
          }
        }
        for (let u of s) r(u);
        return;
      }
      if (s instanceof Uint8Array) {
        let g = s.length;
        if (g < 256) {
          o(196, g);
        } else {
          if (g < 65536) {
            a(197, 2, (u) => u.setUint16(0, g));
          } else {
            a(198, 4, (u) => u.setUint32(0, g));
          }
        }
        return e(s);
      }
      let p = Object.keys(s).filter((g) => s[g] !== void 0),
        h = p.length;
      if (h < 16) {
        o(128 | h);
      } else {
        if (h < 65536) {
          a(222, 2, (g) => g.setUint16(0, h));
        } else {
          a(223, 4, (g) => g.setUint32(0, h));
        }
      }
      for (let g of p) (r(g), r(s[g]));
    };
  r(value);
  let l = new Uint8Array(t),
    d = 0;
  for (let s of n) (l.set(s, d), (d += s.length));
  return l;
}
export { decodeMessagePack, encodeMessagePack };
