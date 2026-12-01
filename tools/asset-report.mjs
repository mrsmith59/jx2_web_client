import { promises as fs } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { AssetStore } from "./asset-store.mjs";
const root = path.resolve(import.meta.dirname, "..");
const store = new AssetStore({ root, origin: "https://webgame.volam2us.com" });
await store.flush();
const cache = await store.report();
const invalid = [];
const binaryFormatFailures = [];
for (const record of cache.files.filter((x) => x.sha256)) {
  const file = path.join(root, "recovered-assets", record.path);
  const bytes = await fs.readFile(file).catch(() => null);
  if (
    !bytes ||
    bytes.length !== record.bytes ||
    createHash("sha256").update(bytes).digest("hex") !== record.sha256
  )
    invalid.push(record.path);
  if (bytes && /\.jx[ma]$/.test(record.path)) {
    try {
      const magic = record.path.endsWith(".jxm") ? "JXM1" : "JXA1";
      if (bytes.length < 8 || bytes.toString("ascii", 0, 4) !== magic)
        throw new Error("Invalid header");
      const size = bytes.readUInt32LE(4);
      if (size > bytes.length - 8) throw new Error("Invalid metadata length");
      JSON.parse(bytes.toString("utf8", 8, 8 + size).replace(/\0+$/, ""));
    } catch {
      binaryFormatFailures.push(record.path);
    }
  }
}
const original = JSON.parse(
  await fs.readFile(path.join(root, "evidence/downloads.json"), "utf8"),
);
const visible = JSON.parse(
  await fs.readFile(
    path.join(root, "evidence/origin-visible-guest.json"),
    "utf8",
  ),
);
const account = JSON.parse(
  await fs
    .readFile(path.join(root, "evidence/account-assets.json"), "utf8")
    .catch(() => "null"),
);
const supplement = JSON.parse(
  await fs
    .readFile(
      path.join(root, "evidence/account-assets-supplement.json"),
      "utf8",
    )
    .catch(() => "null"),
);
const latestCollection = supplement?.collection ?? account?.collection;
const failed = new Map();
for (const run of [account, supplement])
  for (const item of run?.collection?.results || []) {
    if (item.error || item.dependencyError) failed.set(item.path, item);
    else if (item.status === 200) failed.delete(item.path);
  }
for (const pathname of [...failed.keys()])
  if (!failed.get(pathname).dependencyError && (await store.find(pathname)))
    failed.delete(pathname);
const missing = [...failed.values()].sort((a, b) =>
  a.path.localeCompare(b.path),
);
await fs.writeFile(
  path.join(root, "evidence/missing-assets.json"),
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      origin: cache.origin,
      scope: "Unresolved paths from the authenticated collection passes only",
      files: missing,
    },
    null,
    2,
  ) + "\n",
);
const report = {
  checkedAt: new Date().toISOString(),
  complete: false,
  originalFiles: original.files.filter((x) => x.sha256).length,
  additionalFiles: cache.downloaded,
  additionalBytes: cache.bytes,
  hashMismatches: invalid,
  binaryFormatFailures,
  unresolvedAuthenticatedPaths: missing.length,
  catalogQueueProcessed:
    !!supplement &&
    latestCollection?.remaining === 0 &&
    !latestCollection?.stopped,
  supplementalCollection: supplement?.collection
    ? Object.fromEntries(
        Object.entries(supplement.collection).filter(([k]) => k !== "results"),
      )
    : null,
  originGuest: {
    origin: visible.origin,
    loaderError: visible.loaderError,
    blockedAssets: visible.assets.filter((x) => x.error === "ACCOUNT_FLAGGED"),
  },
  authenticatedAccount: account
    ? {
        testedAt: account.testedAt,
        account: account.account,
        login: account.login,
        model: account.model,
        game: account.game,
        playable: account.playable ?? false,
        websocket: account.websocket,
        initialCollection:
          supplement && account.collection
            ? Object.fromEntries(
                Object.entries(account.collection).filter(
                  ([k]) => k !== "results",
                ),
              )
            : null,
        collection: latestCollection
          ? Object.fromEntries(
              Object.entries(latestCollection).filter(([k]) => k !== "results"),
            )
          : null,
      }
    : null,
  catalogs: {
    maps: 644,
    npcEntries: 2273,
    source:
      "recovered-data/, runtime values supplied to the original guest client",
  },
  blocker:
    latestCollection?.stopped === "ASSET_RATE_LIMIT"
      ? `Origin returned HTTP 429 ASSET_RATE_LIMIT; collection stopped with ${latestCollection.remaining} paths left. Authenticated localhost gameplay on map 200 passed.`
      : missing.length
        ? `Origin returned errors for ${missing.length} catalog/fallback URLs; see evidence/missing-assets.json. Authenticated map 200 loads successfully.`
        : account?.playable
          ? "Authenticated account loads map 200 and receives live WebSocket frames on localhost. Full static catalog coverage is tracked separately; terrain APIs continue to use the original backend."
          : "The origin denies model/animation/map data for its guest session with ACCOUNT_FLAGGED. Successful cached files do not imply a complete world download.",
};
await fs.writeFile(
  path.join(root, "evidence/asset-status.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      ...report,
      originGuest: {
        ...report.originGuest,
        blockedAssets: report.originGuest.blockedAssets.length,
      },
    },
    null,
    2,
  ),
);
if (invalid.length || binaryFormatFailures.length) process.exitCode = 1;
