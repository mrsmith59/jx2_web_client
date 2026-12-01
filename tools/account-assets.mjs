import { chromium } from "playwright";
import { promises as fs } from "node:fs";
import path from "node:path";
import { AssetStore, assetPath } from "./asset-store.mjs";

// Credentials arrive through stdin, never through argv, a saved config or reports.
const root = path.resolve(import.meta.dirname, "..");
const origin = "https://webgame.volam2us.com";
const base = process.env.CLIENT_URL || "http://127.0.0.1:5173";
const catalog = process.argv.includes("--catalog");
const supplement = process.argv.includes("--supplement");
const reportFile = supplement
  ? "account-assets-supplement.json"
  : "account-assets.json";
const store = new AssetStore({ root, origin });
console.log(
  "Waiting for one JSON credential object on stdin (input is hidden).",
);
if (process.stdin.isTTY) process.stdin.setRawMode(true);
let input = "";
const credentials = await new Promise((resolve, reject) => {
  const read = (chunk) => {
    input += chunk.toString();
    if (!input.includes("\n")) return;
    process.stdin.off("data", read);
    process.stdin.pause();
    if (process.stdin.isTTY) process.stdin.setRawMode(false);
    try {
      resolve(JSON.parse(input.trim()));
    } catch {
      reject(new Error("Invalid credential input"));
    }
    input = "";
  };
  process.stdin.on("data", read);
});
if (!credentials.username || !credentials.password)
  throw new Error("Credentials required");
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  serviceWorkers: "block",
});
const page = await context.newPage();
const report = {
  testedAt: new Date().toISOString(),
  origin,
  client: base,
  account: credentials.username,
  catalog,
  api: [],
  assets: [],
  errors: [],
  websocket: { connections: 0, received: 0 },
  complete: false,
};
const observed = new Set();
page.on("response", (r) => {
  const u = new URL(r.url());
  if (u.pathname.startsWith("/api/"))
    report.api.push({ path: u.pathname, status: r.status() });
  if (assetPath(u.pathname)) {
    observed.add(u.pathname);
    report.assets.push({ path: u.pathname, status: r.status() });
  }
});
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("websocket", (ws) => {
  report.websocket.connections++;
  ws.on("framereceived", () => report.websocket.received++);
});
const queue = [],
  seen = new Set(),
  results = [];
let stopped = null,
  downloaded = 0,
  existing = 0,
  bytes = 0;
let nextRequestAt = 0;
process.on("SIGINT", () => {
  stopped = "INTERRUPTED";
});
process.on("SIGTERM", () => {
  stopped = "INTERRUPTED";
});
function add(value) {
  if (typeof value !== "string") return;
  const p = assetPath(value.startsWith("/") ? value : "/" + value);
  if (p && !seen.has(p)) {
    seen.add(p);
    queue.push(p);
  }
}
function walk(value, fn) {
  if (typeof value === "string") fn(value);
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => walk(v, fn));
}
function safeError(error) {
  if (error.name === "TimeoutError") return "TIMEOUT";
  // Playwright request errors can include request headers. Keep only a code/name.
  return /^[A-Z0-9_]+$/.test(error.code || "")
    ? error.code
    : error.name || "REQUEST_FAILED";
}
function modelIds(world) {
  const ids = new Set();
  const addId = (v) => {
    if (typeof v === "string")
      for (const id of v.split("+"))
        if (/^[A-Za-z0-9_-]+$/.test(id)) ids.add(id);
  };
  for (const c of Object.values(world.chars || {}))
    for (const parts of Object.values(c.parts || {}))
      for (const p of parts) addId(p.file);
  for (const w of Object.values(world.weapons || {}))
    Object.values(w).forEach(addId);
  Object.values(world.horse?.models || {}).forEach(addId);
  for (const n of Object.values(world.npcs || {})) {
    addId(n?.mesh);
    (n?.meshes || []).forEach(addId);
  }
  return ids;
}
function dependencies(p, buffer) {
  if (/\.jxm$/.test(p) && buffer.toString("ascii", 0, 4) === "JXM1") {
    const size = buffer.readUInt32LE(4);
    const meta = JSON.parse(
      buffer.toString("utf8", 8, 8 + size).replace(/\0+$/, ""),
    );
    if (meta.tex) add("/assets/tex/" + meta.tex.replace(/\.png$/i, ".webp"));
  }
  if (/\.json$/.test(p)) {
    const data = JSON.parse(buffer);
    walk(data, (v) => {
      if (/^\/?assets\//.test(v)) add(v);
    });
    if (p === "/assets/audio.json")
      walk(data, (v) => {
        if (/\.(?:mp3|ogg|wav)$/.test(v))
          add(v.startsWith("assets/") ? v : "/assets/audio/" + v);
      });
    if (catalog && p === "/assets/sfx.json")
      for (const id of Object.keys(data.spr || {}))
        if (/^\d+$/.test(id)) add(`/assets/spr/${id}.webp`);
    if (catalog && p === "/assets/effects/index.json")
      for (const id of Object.values(data))
        if (/^[a-f0-9]+$/.test(id)) add(`/assets/effects/${id}.json`);
    if (catalog && p === "/assets/map-gpu/index.json")
      for (const id of Object.keys(data))
        if (/^\d+$/.test(id)) {
          add(`/assets/map-gpu/${id}.astc`);
          add(`/assets/spr/${id}.webp`);
        }
    if (catalog && p === "/assets/spr-gpu/index.json")
      for (const id of Object.keys(data))
        if (/^\d+$/.test(id)) {
          add(`/assets/spr/${id}.webp`);
          for (const format of ["astc", "bc7", "etc2"])
            add(`/assets/spr-gpu/${id}.${format}.ktx`);
        }
  }
}
async function collectOne(p) {
  const local = await store.find(p);
  const original = path.join(root, "public", p);
  let buffer;
  if (local || (await fs.stat(original).catch(() => null))) {
    existing++;
    buffer = await fs.readFile(local?.file || original);
  } else {
    const disk = await fs.statfs(root);
    if (disk.bavail * disk.bsize < 5 * 1024 ** 3) {
      stopped = "DISK_RESERVE_5_GIB";
      return;
    }
    const startAt = Math.max(Date.now(), nextRequestAt);
    nextRequestAt = startAt + 40;
    await new Promise((resolve) => setTimeout(resolve, startAt - Date.now()));
    const response = await context.request.get(base + p, {
      timeout: 30000,
      failOnStatusCode: false,
    });
    buffer = await response.body();
    const status = response.status();
    if (status !== 200) {
      const error = (() => {
        try {
          return JSON.parse(buffer).error || "HTTP_" + status;
        } catch {
          return "HTTP_" + status;
        }
      })();
      results.push({
        path: p,
        status,
        error,
        checkedAt: new Date().toISOString(),
        retryAfter: response.headers()["retry-after"] || null,
      });
      if (
        ["ACCOUNT_FLAGGED", "SESSION_REQUIRED", "LOGIN_REQUIRED"].includes(
          error,
        ) ||
        status === 429
      )
        stopped = error;
      await response.dispose();
      return;
    }
    const record = await store.put(p, buffer, {
      "content-type": response.headers()["content-type"],
    });
    results.push(record);
    downloaded++;
    bytes += buffer.length;
    await response.dispose();
  }
  try {
    dependencies(p, buffer);
  } catch (e) {
    results.push({ path: p, dependencyError: e.message });
  }
}
try {
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page
    .getByRole("button", { name: "Vào giang hồ", exact: true })
    .waitFor({ timeout: 30000 });
  report.login = await page.evaluate(async (c) => {
    const r = await fetch("/api/account/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c),
    });
    const j = await r.json();
    return { status: r.status, ok: r.ok, error: j.error || null };
  }, credentials);
  credentials.password = "";
  console.log(JSON.stringify({ login: report.login }));
  if (!report.login.ok)
    throw new Error("Account login failed: " + report.login.error);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page
    .getByRole("button", { name: "Vào game", exact: true })
    .waitFor({ timeout: 45000 });
  report.model = await page.evaluate(async () => {
    const r = await fetch("/assets/models/p0.jxm");
    const b = await r.arrayBuffer();
    return {
      status: r.status,
      bytes: b.byteLength,
      magic: new TextDecoder().decode(b.slice(0, 4)),
      cache: r.headers.get("X-JX2-Asset"),
    };
  });
  await page.getByRole("button", { name: "Vào game", exact: true }).click();
  await page.waitForFunction(
    () =>
      globalThis.stage?.mapLoaded ||
      document.body.innerText.includes("Không vào được thế giới"),
    null,
    { timeout: 90000 },
  );
  // Allow textures and the first state frames to finish after terrain initialization.
  await page.waitForTimeout(10000);
  const notice = page.getByRole("button", {
    name: "Đã hiểu · Vào game",
    exact: true,
  });
  if (await notice.isVisible()) await notice.click();
  report.game = await page.evaluate(() => {
    const g = globalThis.game,
      s = globalThis.stage;
    return {
      present: !!g,
      stage: !!s,
      mapId: s?.mapId,
      mapLoaded: !!s?.mapLoaded,
      loadingHosts: document.querySelectorAll(".map-loading").length,
      loaderError:
        document.body.innerText.match(/Không tải được bản đồ[^\n]*/)?.[0] ||
        null,
      character: document.body.innerText.slice(0, 100),
    };
  });
  await fs.mkdir(path.join(root, "test-results"), { recursive: true });
  await page.screenshot({
    path: path.join(root, "test-results/account-local-game.png"),
  });
  console.log(
    JSON.stringify({
      model: report.model,
      game: report.game,
      websocket: report.websocket,
    }),
  );
  for (const p of observed) add(p);
  for (const p of [
    "/assets/models/p0.jxm",
    "/assets/actiontab.json",
    "/assets/audio.json",
    "/assets/effects/index.json",
    "/assets/map-gpu/index.json",
    "/assets/spr-gpu/index.json",
    "/assets/models/flex.json",
  ])
    add(p);
  if (catalog) {
    add("/assets/sfx.json");
    const prior = JSON.parse(
      await fs
        .readFile(path.join(root, "evidence/asset-collection.json"))
        .catch(() => "{}"),
    );
    for (const item of prior.results || []) add(item.path);
    const world = JSON.parse(
      await fs.readFile(path.join(root, "recovered-data/world-catalog.json")),
    );
    walk(world, (v) => {
      if (/^[\w/-]+\.jxa$/.test(v)) add("/assets/anims/" + v);
    });
    for (const id of modelIds(world)) add(`/assets/models/${id}.jxm`);
    const icons = JSON.parse(
      await fs.readFile(path.join(root, "public/assets/icons.json")),
    );
    for (const id of new Set(Object.values(icons)))
      if (/^[a-f0-9]{1,16}$/i.test(id))
        for (const folder of ["", "hd/", "large/"])
          add(`/assets/icons/${folder}${id}.webp`);
    const maps = JSON.parse(
      await fs.readFile(path.join(root, "recovered-data/map-catalog.json")),
    );
    for (const [id, m] of Object.entries(maps)) {
      if (m.mini) add(`/assets/maps/${id}_mini.webp`);
      if (m.mini?.hi) add(`/assets/maps/${id}_hi.webp`);
      if (m.mm) add(`/assets/maps/${id}_mm.jpg`);
      if (m.hd) {
        add(`/assets/maps/${id}_hd8.webp`);
        add(`/assets/maps/${id}_hd.webp`);
      }
    }
  }
  if (catalog || supplement) {
    const world = JSON.parse(
      await fs.readFile(path.join(root, "recovered-data/world-catalog.json")),
    );
    for (const id of modelIds(world))
      if (!(await store.find(`/assets/models/${id}.jxm`)))
        add(`/assets/models/${id}.jxm`);
    const source = await fs.readFile(
      path.join(root, "src/engine/assets-renderer.js"),
      "utf8",
    );
    const gloveTable = /var (?:GLOVE_MODELS|Jf) = \{([\s\S]*?)\n\};/.exec(source)?.[1];
    if (!gloveTable)
      throw new Error(
        "Client glove table changed; inspect its URL mapping before collecting",
      );
    for (const suffix of new Set(
      [...gloveTable.matchAll(/\d+:\s*"([a-z0-9_]+)"/g)].map((m) => m[1]),
    )) {
      const prefix = ["han001", "han002"].includes(suffix) ? "bd" : "gl";
      for (let body = 0; body < 4; body++)
        add(`/assets/models/${prefix}${body}_${suffix}.jxm`);
    }
    const prior = JSON.parse(
      await fs
        .readFile(path.join(root, "evidence/account-assets.json"))
        .catch(() => "{}"),
    );
    for (const r of prior.collection?.results || [])
      if (r.error && r.status !== 404) add(r.path);
    // The active SFX fallback uses .png directly, even when pack.webp is true.
    const sfx = JSON.parse(
      await fs.readFile(path.join(root, "recovered-assets/assets/sfx.json")),
    );
    for (const id of Object.keys(sfx.spr || {}))
      if (/^\d+$/.test(id)) add(`/assets/spr/${id}.png`);
  }
  console.log(JSON.stringify({ phase: "collect", candidates: seen.size }));
  report.playable =
    report.game.mapLoaded &&
    !report.game.loaderError &&
    report.websocket.received > 0;
  async function checkpoint() {
    report.collection = {
      candidates: seen.size,
      downloaded,
      existing,
      bytes,
      remaining: queue.length,
      stopped,
      results,
    };
    await store.flush();
    await fs.writeFile(
      path.join(root, "evidence", reportFile),
      JSON.stringify(report, null, 2) + "\n",
    );
  }
  await checkpoint();
  // A slow response does not stall the other workers. Respect upstream denials.
  const concurrency = Math.max(
    1,
    Math.min(24, Number(process.env.ASSET_CONCURRENCY) || 4),
  );
  let completed = 0,
    checkpointTask = Promise.resolve();
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (queue.length && !stopped) {
        const p = queue.shift();
        try {
          await collectOne(p);
        } catch (e) {
          results.push({
            path: p,
            error: safeError(e),
          });
        }
        if (++completed % 200 === 0) {
          console.log(
            JSON.stringify({
              completed,
              downloaded,
              existing,
              bytes,
              pending: queue.length,
              stopped,
            }),
          );
          checkpointTask = checkpointTask.then(checkpoint);
          await checkpointTask;
        }
      }
    }),
  );
  await checkpointTask;
  report.collection = {
    candidates: seen.size,
    downloaded,
    existing,
    bytes,
    remaining: queue.length,
    stopped,
    results,
  };
} catch (e) {
  report.error = e.message;
  process.exitCode = 1;
} finally {
  credentials.password = "";
  await store.flush();
  await fs.writeFile(
    path.join(root, "evidence", reportFile),
    JSON.stringify(report, null, 2) + "\n",
  );
  await browser.close();
}
console.log(
  JSON.stringify({
    playable: report.playable,
    downloaded,
    existing,
    bytes,
    stopped,
    error: report.error,
    report: "evidence/" + reportFile,
  }),
);
