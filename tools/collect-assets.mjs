import { promises as fs } from "node:fs";
import path from "node:path";
import { AssetStore, assetPath, MAX_ASSET_BYTES } from "./asset-store.mjs";
const root = path.resolve(import.meta.dirname, "..");
const origin = "https://webgame.volam2us.com";
const store = new AssetStore({ root, origin });
const candidates = new Set(),
  sources = [];
const extensions =
  "(?:png|webp|jpe?g|svg|gif|ico|json|woff2?|ttf|wasm|ogg|mp3|jxm|jxa|gz)";
const pattern = new RegExp(
  "(?:/)?assets/[A-Za-z0-9_@%./-]+\\." + extensions + '(?=["\x27`\\s)<>;,]|$)',
  "g",
);
async function visit(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await visit(file);
    else if (/\.(?:js|css|html|json)$/.test(entry.name)) {
      sources.push(path.relative(root, file));
      const text = await fs.readFile(file, "utf8");
      for (const match of text.matchAll(pattern)) {
        const value = match[0].startsWith("/") ? match[0] : "/" + match[0];
        if (assetPath(value)) candidates.add(value);
      }
    }
  }
}
await visit(path.join(root, "src"));
for (const entry of await fs.readdir(path.join(root, "public"), {
  withFileTypes: true,
}))
  if (entry.isFile() && /\.(css|html|js)$/.test(entry.name)) {
    const text = await fs.readFile(
      path.join(root, "public", entry.name),
      "utf8",
    );
    for (const match of text.matchAll(pattern))
      candidates.add(match[0].startsWith("/") ? match[0] : "/" + match[0]);
  }
// Include concrete asset paths observed during actual gameplay, including constructed URLs.
for (const name of [
  "origin-game-control.json",
  "guest-smoke.json",
  "origin-visible-guest.json",
]) {
  const evidence = JSON.parse(
    await fs
      .readFile(path.join(root, "evidence", name), "utf8")
      .catch(() => "{}"),
  );
  for (const record of [
    ...(evidence.responses ?? []),
    ...(evidence.http ?? []),
    ...(evidence.assets ?? []),
    ...(evidence.resourcePaths ?? []).map((path) => ({ path })),
  ])
    if (assetPath(record.path)) candidates.add(record.path);
}
// Expand only the documented client URL patterns over catalogue IDs actually
// supplied by the origin. No filename guessing or protected model enumeration.
if (process.argv.includes("--catalog")) {
  const icons = JSON.parse(
    await fs.readFile(path.join(root, "public/assets/icons.json"), "utf8"),
  );
  for (const hash of new Set(Object.values(icons))) {
    if (typeof hash !== "string" || !/^[a-f0-9]{1,16}$/i.test(hash)) continue;
    for (const prefix of ["", "hd/", "large/"])
      candidates.add(`/assets/icons/${prefix}${hash}.webp`);
  }
  const maps = JSON.parse(
    await fs.readFile(
      path.join(root, "recovered-data/map-catalog.json"),
      "utf8",
    ),
  );
  for (const [id, metadata] of Object.entries(maps)) {
    if (!/^\d+$/.test(id)) continue;
    if (metadata.mini) candidates.add(`/assets/maps/${id}_mini.webp`);
    if (metadata.mini?.hi) candidates.add(`/assets/maps/${id}_hi.webp`);
    if (metadata.mm) candidates.add(`/assets/maps/${id}_mm.jpg`);
    if (metadata.hd) {
      candidates.add(`/assets/maps/${id}_hd8.webp`);
      candidates.add(`/assets/maps/${id}_hd.webp`);
    }
  }
}
let completed = 0,
  downloaded = 0,
  existing = 0,
  denied = 0,
  notFound = 0;
const results = [];
const queue = [...candidates].sort();
let stopped = null;
console.log(
  JSON.stringify({
    total: queue.length,
    catalog: process.argv.includes("--catalog"),
  }),
);
async function worker() {
  while (queue.length) {
    const pathname = queue.shift();
    const local = path.join(root, "public", pathname);
    if (
      (await fs.stat(local).catch(() => null)) ||
      (await store.find(pathname))
    ) {
      existing++;
      completed++;
      continue;
    }
    // Do not retry files that this run has already observed being denied.
    try {
      const response = await fetch(origin + pathname, {
        redirect: "error",
        signal: AbortSignal.timeout(30000),
        headers: { "Accept-Encoding": "identity" },
      });
      if (!response.ok) {
        let error = "HTTP_" + response.status;
        try {
          const body = await response.json();
          if (
            typeof body.error === "string" &&
            /^[A-Z0-9_]{1,80}$/.test(body.error)
          )
            error = body.error;
        } catch {}
        const item = {
          path: pathname,
          status: response.status,
          error,
          checkedAt: new Date().toISOString(),
        };
        await store.persist(item);
        results.push(item);
        if (
          process.argv.includes("--catalog") &&
          ["SESSION_REQUIRED", "ACCOUNT_FLAGGED"].includes(error)
        ) {
          stopped = error;
          queue.length = 0;
        }
        if (response.status === 429) {
          stopped = "UPSTREAM_RATE_LIMIT";
          queue.length = 0;
        }
        if (response.status === 401 || response.status === 403) denied++;
        if (response.status === 404) notFound++;
      } else if (
        Number(response.headers.get("content-length") ?? 0) > MAX_ASSET_BYTES
      ) {
        await response.body.cancel();
        results.push({ path: pathname, error: "FILE_SIZE_LIMIT" });
      } else {
        const headers = {
          "content-type":
            response.headers.get("content-type") ?? "application/octet-stream",
        };
        // Fetch returns decoded bytes. Do not copy a compressed transfer length/encoding.
        const record = await store.put(pathname, response.body, headers);
        results.push(record);
        downloaded++;
      }
    } catch (error) {
      results.push({
        path: pathname,
        error: error.name === "TimeoutError" ? "TIMEOUT" : error.message,
      });
    }
    completed++;
    if (completed % 100 === 0)
      console.log(
        JSON.stringify({
          completed,
          total: candidates.size,
          downloaded,
          existing,
          denied,
          notFound,
        }),
      );
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
await store.flush();
const summary = {
  collectedAt: new Date().toISOString(),
  origin,
  scope:
    "Concrete static references and observed runtime asset paths; no guessed filename enumeration, no authentication bypass.",
  candidates: candidates.size,
  completed,
  stopped,
  downloaded,
  existing,
  denied,
  notFound,
  sources,
  results,
};
await fs.writeFile(
  path.join(
    root,
    "evidence",
    process.argv.includes("--catalog")
      ? "asset-catalog-collection.json"
      : "asset-collection.json",
  ),
  JSON.stringify(summary, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      candidates: candidates.size,
      downloaded,
      existing,
      denied,
      notFound,
      report: process.argv.includes("--catalog")
        ? "evidence/asset-catalog-collection.json"
        : "evidence/asset-collection.json",
    },
    null,
    2,
  ),
);
