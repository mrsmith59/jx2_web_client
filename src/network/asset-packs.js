/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var SEALED_PAYLOAD_WASM =
  "AGFzbQEAAAABCQFgBX9/f39/AAMCAQAFAwEAAQYPAn8BQYCAAQt/AEGQgAELBx4DBm1lbW9yeQIAA3hvcgAAC19faGVhcF9iYXNlAwEK3wgB3AgDAn8IfhJ/QQAhBSOAgICAAEGAAWsiBkEAKQKIgIGAADcDCCAGQQApAoCAgYAANwMAIAYgACkAADcDECAGIAApAAg3AxggBiAAKQAQNwMgIAYgACkAGDcDKCAGIAEpAAA3AjQgBiABKAAINgI8AkAgBEUNAANAIAYgAjYCMCAGIAYpAygiBzcDaCAGIAYpAzgiCDcDeCAGIAYpAxgiCTcDWCAGIAYpAwgiCjcDSCAGIAYpAyAiCzcDYCAGIAYpAzAiDDcDcCAGIAYpAxAiDTcDUCAGIAYpAwAiDjcDQCAHpyEPIAinIRAgCachACAKpyERIAunIRIgDachASAOpyETIAynIRRBCiEVIAYoAmwhFiAGKAJ8IRcgBigCXCEYIAYoAkwhGSAGKAJkIRogBigCdCEbIAYoAlQhHCAGKAJEIR0DQCAWIBcgGCAZaiIZc0EQdyIXaiIWIBhzQQx3IhggGWoiHiASIBQgASATaiITc0EQdyIUaiISIAFzQQx3IgEgE2oiEyAUc0EIdyIUIBJqIhIgAXNBB3ciAWoiGSAPIBAgACARaiIRc0EQdyIQaiIPIABzQQx3IgAgEWoiESAQc0EIdyIfc0EQdyIQIBogGyAcIB1qIh1zQRB3IhtqIhogHHNBDHciHCAdaiIdIBtzQQh3IhsgGmoiIGoiGiABc0EMdyIBIBlqIhkgEHNBCHciECAaaiIaIAFzQQd3IQEgHiAXc0EIdyIXIBZqIhYgGHNBB3ciGCARaiIRIBtzQRB3IhsgEmoiEiAYc0EMdyIYIBFqIhEgG3NBCHciGyASaiISIBhzQQd3IRggFiAfIA9qIg8gAHNBB3ciACAdaiIdIBRzQRB3IhRqIhYgAHNBDHciACAdaiIdIBRzQQh3IhQgFmoiFiAAc0EHdyEAIBcgICAcc0EHdyIcIBNqIhNzQRB3IhcgD2oiDyAcc0EMdyIcIBNqIhMgF3NBCHciFyAPaiIPIBxzQQd3IRwgFUF/aiIVDQALIAYgFDYCcCAGIAE2AlAgBiATNgJAIAYgEjYCYCAGIBs2AnQgBiAcNgJUIAYgHTYCRCAGIBo2AmQgBiAQNgJ4IAYgADYCWCAGIBE2AkggBiAPNgJoIAYgFzYCfCAGIBg2AlwgBiAZNgJMIAYgFjYCbCAEIAVrIgFBwAAgAUHAAEkbIRECQCAEIAVGDQAgAyAFaiEPQQAhAAJAIAFBAUYNACARQQFxIRIgEUH+AHEhEEEAIQBBCCEBA0AgDyAAaiIYIBgtAAAgBiAAQXxxIhxqKAIAIAZBwABqIBxqKAIAaiIcIAFBeGpBEHF2czoAACAYQQFqIhggGC0AACAcIAFBGHF2czoAACABQRBqIQEgECAAQQJqIgBHDQALIBJFDQELIA8gAGoiASABLQAAIAYgAEF8cSIBaigCACAGQcAAaiABaigCAGogAEEDdHZzOgAACyACQQFqIQIgESAFaiIFIARJDQALCwsLGAEAQYCAAQsQZXhwYW5kIDMyLWJ5dGUgaw==";
var sealedPayloadWasm;
var sealedPayloadWasmError;
try {
  sealedPayloadWasm = new WebAssembly.Instance(
    new WebAssembly.Module(
      Uint8Array.from(atob(SEALED_PAYLOAD_WASM), (e) => e.charCodeAt(0)),
    ),
  ).exports;
} catch (error) {
  sealedPayloadWasmError = error;
}
var sealedPayloadMemory;
function xorSealedPayload(key, nonce, counter, bytes) {
  if (
    key?.length !== 32 ||
    nonce?.length !== 12 ||
    !(bytes instanceof Uint8Array)
  )
    throw new TypeError("Invalid sealed payload buffer");
  if (!bytes.length) return bytes;
  if (!sealedPayloadWasm)
    throw new Error(
      "Không thể khởi tạo WebAssembly dữ liệu. Hãy tải lại trang.",
      {
        cause: sealedPayloadWasmError,
      },
    );
  let a = (Number(sealedPayloadWasm.__heap_base.value) + 63) & -64,
    s = a + 64,
    n = s + bytes.length - sealedPayloadWasm.memory.buffer.byteLength;
  if (n > 0) {
    sealedPayloadWasm.memory.grow(Math.ceil(n / 65536));
  }
  if (sealedPayloadMemory?.buffer !== sealedPayloadWasm.memory.buffer) {
    sealedPayloadMemory = new Uint8Array(sealedPayloadWasm.memory.buffer);
  }
  sealedPayloadMemory.set(key, a);
  sealedPayloadMemory.set(nonce, a + 32);
  sealedPayloadMemory.set(bytes, s);
  sealedPayloadWasm.xor(a, a + 32, counter >>> 0, s, bytes.length);
  bytes.set(sealedPayloadMemory.subarray(s, s + bytes.length));
  sealedPayloadMemory.fill(0, a, a + 44);
  return bytes;
}
var packTimingEnabled =
  new URLSearchParams(globalThis.location?.search || "").get("perf") === "1";
var SKILL_WASM =
  "AGFzbQEAAAABHANgA39/fAF8YAJ/fwBgC3x8fHx8fHx8fHx8AXwDBAMAAQIEBQFwAQEBBQMBABAGCQF/AEGAgMAACwcyBQZtZW1vcnkCAAVjdXJ2ZQAABmRlY29kZQABBmZyYW1lcwACC19faGVhcF9iYXNlAwAKqAUDrAECA38EfAJAIAENAEQAAAAAAAAAAA8LAkACQCACIAArAwBlDQACQCABQQFGDQAgAUF/aiEDIAAhBANAAkAgAiAEQRBqIgUrAwAiBmVFDQAgBEEYaisDACEHIAYgBCsDACIIYQ0EIARBCGorAwAiCSACIAihIAcgCaGiIAYgCKGjoA8LIAUhBCADQX9qIgMNAAsLIAAgAUEEdGpBeGorAwAPCyAAKwMIIQcLIAcL0QEBBH8CQCABRQ0AAkACQCABQQFHDQBBACECQb3Y7NMGIQEMAQsgAUEBcSEDIAFBfnEhBEEAIQJBvdjs0wYhAQNAIAAgAmoiBSAFLQAAIAFBDXQgAXMiAUERdiABcyIBQQV0IAFzIgFzOgAAIAVBAWoiBSAFLQAAIAFBDXQgAXMiAUERdiABcyIBQQV0IAFzIgFzOgAAIAQgAkECaiICRw0ACyADRQ0BCyAAIAJqIgIgAi0AACABQQ10IAFzIgFBEXYgAXMiAUEFdCABc3M6AAALC6QCAAJAAkAgAUQAAAAAAAAAAGENAAJAIAVEAAAAAAAAAABmDQAgB5pEAAAAAAAAAAAgB0QAAAAAAAAAAGMbRAAAAAAAAAAAIAkgA0QAAAAAAAAAAGIboEQAAAAAAAAAACABRAAAAAAAACBAYRsgBaEhAQwCCyAIIAUgBppEAAAAAAAAAAAgBkQAAAAAAAAAAGMboKAhAQwBCyAARAAAAAAAADJAoyAEoiEBCyABRAAAAAAAAFlAoyEBAkAgA0QAAAAAAAAAAGINACAKRAAAAAAAAFlAoyABoCEBCyAARAAAAAAAAPA/RAAAAAAAAPA/RJqZmZmZmak/IAEgAUSamZmZmZmpP2MbIAJEAAAAAAAAHEBhGyACRAAAAAAAAAhAYRujto27Cw==";
var skillWasm = null;
var skillWasmError = null;
try {
  let e = Uint8Array.from(atob(SKILL_WASM), (o) => o.charCodeAt(0)),
    t = new WebAssembly.Module(e),
    { memory, decode, curve, frames, __heap_base } = new WebAssembly.Instance(t)
      .exports;
  skillWasm = {
    memory,
    decode,
    curve,
    frames,
    base: (Number(__heap_base.value) + 7) & -8,
  };
} catch (error) {
  skillWasmError = error;
}
function requireSkillWasm() {
  if (!skillWasm)
    throw new Error(
      "Không thể khởi tạo WebAssembly kỹ năng. Hãy tải lại trang.",
      {
        cause: skillWasmError,
      },
    );
}
function growSkillMemory(e) {
  let i = skillWasm.base + e - skillWasm.memory.buffer.byteLength;
  if (i > 0) {
    skillWasm.memory.grow(Math.ceil(i / 65536));
  }
  return skillWasm.memory.buffer;
}
function evaluateSkillCurve(points, position) {
  if (!points?.length) return 0;
  requireSkillWasm();
  let { base, curve } = skillWasm,
    s = growSkillMemory(points.length * 16),
    n =
      skillWasm.curveInput?.buffer === s
        ? skillWasm.curveInput
        : (skillWasm.curveInput = new Float64Array(s, base));
  for (let o = 0; o < points.length; o++)
    ((n[o * 2] = points[o][0]), (n[o * 2 + 1] = points[o][1]));
  return curve(base, points.length, position);
}
function calculateSkillFrames(skillId, skill, speeds, anky, stats, baseFrames) {
  requireSkillWasm();
  let o = anky ? speeds.ankySpeed : speeds.burstSpeed,
    l = anky ? stats.ankyRate : stats.burstRate,
    h = 0;
  if (!anky) {
    for (let p of stats.spec || [])
      if (((p >>> 16) & 65535) === skillId) {
        h = (p << 16) >> 16;
        break;
      }
  }
  let c = typeof skill.type === "number" ? skill.type : NaN,
    u = typeof skill.style1 === "number" ? skill.style1 : NaN,
    d = [
      baseFrames,
      c,
      u,
      anky,
      stats.attackSpeed || 100,
      o,
      stats.nextAcc,
      stats.nextAcc2,
      l,
      stats.burstRate2,
      h,
    ];
  return skillWasm.frames(...d);
}
function parseSessionAssetKey(hexKey) {
  if (
    typeof hexKey != "string" ||
    hexKey.length !== 64 ||
    !/^[0-9a-f]{64}$/i.test(hexKey)
  )
    throw new Error("invalid session asset key");
  let keyBytes = new Uint8Array(32);
  for (let r = 0; r < 32; r++)
    keyBytes[r] = parseInt(hexKey.slice(r * 2, r * 2 + 2), 16);
  return keyBytes;
}
async function inflatePackText(bytes) {
  let i = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(i).text();
}
async function decodeSealedPack(buffer, assetKey) {
  if (typeof DecompressionStream === "undefined")
    throw new Error("no DecompressionStream");
  let bytes = new Uint8Array(buffer);
  if (
    bytes.length < 17 ||
    bytes[0] !== 74 ||
    bytes[1] !== 88 ||
    bytes[2] !== 50 ||
    bytes[3] !== 1
  )
    throw new Error("invalid sealed payload");
  let key = parseSessionAssetKey(assetKey),
    nonce = bytes.subarray(4, 16),
    ciphertext = bytes.slice(16),
    cipherStarted = packTimingEnabled ? performance.now() : 0;
  xorSealedPayload(key, nonce, 1, ciphertext);
  let inflateStarted = packTimingEnabled ? performance.now() : 0,
    jsonText = await inflatePackText(ciphertext),
    parseStarted = packTimingEnabled ? performance.now() : 0,
    data = JSON.parse(jsonText);
  if (packTimingEnabled) {
    console.info(
      "JX2_PACK " +
        JSON.stringify({
          bytes: ciphertext.length,
          chars: jsonText.length,
          cipherMs: inflateStarted - cipherStarted,
          inflateWallMs: parseStarted - inflateStarted,
          parseMs: performance.now() - parseStarted,
        }),
    );
  }
  return data;
}
async function loadSkillData(skillTable, assetKey) {
  let r = await fetch("/api/skilldata", {
    cache: "no-store",
  }).then((s) => {
    if (!s.ok) throw new Error("skilldata " + s.status);
    return s.arrayBuffer();
  });
  requireSkillWasm();
  let a = await decodeSealedPack(r, assetKey);
  a.skillTable = skillTable;
  return a;
}
async function loadSkillPack(assetKey) {
  let response = await fetch("/api/skill-pack", {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("skillpack " + response.status);
  return decodeSealedPack(await response.arrayBuffer(), assetKey);
}
var sessionAssetKey = "";
var worldPackPromise = null;
function setAssetKey(assetKey) {
  if (assetKey && assetKey !== sessionAssetKey) {
    sessionAssetKey = assetKey;
    worldPackPromise = null;
  }
}
function getAssetKey() {
  return sessionAssetKey;
}
async function loadWorldPack(assetKey = sessionAssetKey) {
  let key = assetKey || sessionAssetKey;
  if (!key) throw new Error("missing session key");
  return (worldPackPromise ||= fetch("/api/world-pack", {
    cache: "no-store",
  })
    .then((r) => {
      if (!r.ok) throw new Error("worldpack " + r.status);
      return r.arrayBuffer();
    })
    .then((r) => decodeSealedPack(r, key))
    .catch((r) => {
      worldPackPromise = null;
      throw r;
    }));
}
async function loadMapMeta(mapId, assetKey, signal) {
  let response = await fetch("/api/map-meta?m=" + encodeURIComponent(mapId), {
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return decodeSealedPack(await response.arrayBuffer(), assetKey);
}
async function loadMapChunk(
  mapId,
  regionX,
  regionY,
  assetKey,
  radius = 3,
  signal,
) {
  let response = await fetch(
    "/api/map-chunk?m=" +
      encodeURIComponent(mapId) +
      "&rx=" +
      regionX +
      "&ry=" +
      regionY +
      "&r=" +
      radius,
    {
      cache: "no-store",
      signal,
    },
  );
  if (!response.ok) throw new Error("HTTP " + response.status);
  return decodeSealedPack(await response.arrayBuffer(), assetKey);
}
export {
  requireSkillWasm,
  evaluateSkillCurve,
  calculateSkillFrames,
  loadSkillData,
  loadSkillPack,
  setAssetKey,
  getAssetKey,
  loadWorldPack,
  loadMapMeta,
  loadMapChunk,
};
