/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var packCapabilities = {
  webp: false,
  gz: false,
};
try {
  let response = await fetch("assets/pack.json");
  if (response.ok) {
    let t = await response.json();
    packCapabilities.webp = !!t.webp;
    packCapabilities.gz = !!t.gz;
  }
} catch {}
var assetImageUrl = (url) =>
  packCapabilities.webp ? url.replace(/\.png(\?.*)?$/i, ".webp$1") : url;
async function fetchAssetBuffer(url) {
  if (!packCapabilities.gz) {
    let response = await fetch(url);
    if (!response.ok) throw new Error(url + " " + response.status);
    return response.arrayBuffer();
  }
  let response = await fetch(url + ".gz");
  if (!response.ok) throw new Error(url + ".gz " + response.status);
  return new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
}
var fetchAssetJson = async (url) =>
  JSON.parse(new TextDecoder().decode(await fetchAssetBuffer(url)));
export { assetImageUrl, fetchAssetBuffer, fetchAssetJson };
