import { promises as fs } from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { Readable, Transform, PassThrough } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";

export const MAX_ASSET_BYTES = 64 * 1024 * 1024;
export function assetPath(value) {
  if (value.includes("\\")) return null;
  const url = new URL(value, "http://localhost");
  if (url.search) return null; // Do not collapse signed or version-specific variants.
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }
  if (
    pathname.includes("\0") ||
    pathname.includes("\\") ||
    pathname.split("/").some((p) => p === ".." || p.startsWith("."))
  )
    return null;
  return /^\/assets\/.+\.[a-z0-9]+$/i.test(pathname) ||
    /^\/dist\/[^/]+\.json$/i.test(pathname)
    ? pathname
    : null;
}
export class AssetStore {
  constructor({ root, origin, maxBytes = MAX_ASSET_BYTES }) {
    this.root = root;
    this.origin = origin;
    this.maxBytes = maxBytes;
    this.directory = path.join(root, "recovered-assets");
    this.manifest = path.join(root, "evidence", "asset-cache.json");
    this.journal = path.join(root, "evidence", "asset-events.jsonl");
    this.journalOffset = 0;
    this.records = new Map();
    this.pending = new Set();
    this.queue = Promise.resolve();
    this.ready = fs
      .readFile(this.manifest, "utf8")
      .then((s) => {
        const data = JSON.parse(s);
        if (data.origin === origin)
          for (const item of data.files) this.records.set(item.path, item);
      })
      .catch((e) => {
        if (e.code !== "ENOENT") throw e;
      });
  }
  track(promise) {
    this.pending.add(promise);
    promise.finally(() => this.pending.delete(promise)).catch(() => {});
    return promise;
  }
  async persist(record) {
    await this.ready;
    const merged = {
      ...this.records.get(record.path),
      ...record,
    };
    if (record.status === 200) delete merged.error;
    this.records.set(record.path, merged);
    // One append per record lets the browser proxy and collector share updates.
    // The full JSON index is compacted only on flush, avoiding quadratic rewrites.
    this.queue = this.queue
      .catch(() => {})
      .then(async () => {
        await fs.mkdir(path.dirname(this.manifest), { recursive: true });
        await fs.appendFile(
          this.journal,
          JSON.stringify({ origin: this.origin, ...merged }) + "\n",
        );
      });
    await this.queue;
  }
  async reload() {
    await this.ready;
    if (this.loading) return this.loading;
    this.loading = (async () => {
      let file;
      try {
        file = await fs.open(this.journal, "r");
      } catch (error) {
        if (error.code === "ENOENT") return;
        throw error;
      }
      try {
        const size = (await file.stat()).size;
        if (size < this.journalOffset) this.journalOffset = 0;
        if (size === this.journalOffset) return;
        const buffer = Buffer.alloc(size - this.journalOffset);
        await file.read(buffer, 0, buffer.length, this.journalOffset);
        const end = buffer.lastIndexOf(10);
        if (end < 0) return;
        for (const line of buffer
          .subarray(0, end)
          .toString("utf8")
          .split("\n")) {
          if (!line) continue;
          const { origin, ...record } = JSON.parse(line);
          if (origin !== this.origin) continue;
          const previous = this.records.get(record.path);
          const time = (x) =>
            Math.max(
              Date.parse(x?.downloadedAt ?? 0) || 0,
              Date.parse(x?.checkedAt ?? 0) || 0,
            );
          if (!previous || time(record) >= time(previous)) {
            const merged = { ...previous, ...record };
            if (record.status === 200) delete merged.error;
            this.records.set(record.path, merged);
          }
        }
        this.journalOffset += end + 1;
      } finally {
        await file.close();
      }
    })().finally(() => {
      this.loading = null;
    });
    return this.loading;
  }
  async put(value, body, headers = {}) {
    const pathname = assetPath(value);
    if (!pathname) throw new Error("Not a cacheable asset path");
    if (
      headers["content-encoding"] &&
      headers["content-encoding"] !== "identity"
    )
      throw new Error(
        "Encoded response cannot be stored under an unencoded asset URL",
      );
    if (String(headers["content-type"] ?? "").includes("text/html"))
      throw new Error("HTML is not an asset");
    const target = path.join(this.directory, pathname),
      temporary = target + "." + randomUUID() + ".part";
    await fs.mkdir(path.dirname(target), { recursive: true });
    let bytes = 0;
    const digest = createHash("sha256");
    const check = new Transform({
      transform: (chunk, encoding, done) => {
        bytes += chunk.length;
        if (bytes > this.maxBytes)
          return done(new Error("Asset exceeds maximum file size"));
        digest.update(chunk);
        done(null, chunk);
      },
    });
    try {
      await pipeline(
        Buffer.isBuffer(body) || body instanceof Uint8Array
          ? Readable.from([body])
          : body,
        check,
        createWriteStream(temporary),
      );
      if (
        headers["content-length"] !== undefined &&
        Number(headers["content-length"]) !== bytes
      )
        throw new Error("Incomplete asset body");
      await fs.rename(temporary, target);
      const record = {
        path: pathname,
        status: 200,
        bytes,
        sha256: digest.digest("hex"),
        contentType: headers["content-type"] ?? "application/octet-stream",
        downloadedAt: new Date().toISOString(),
      };
      await this.persist(record);
      return record;
    } catch (error) {
      await fs.unlink(temporary).catch(() => {});
      throw error;
    }
  }
  observe(req, response) {
    const url = new URL(req.url, "http://localhost"),
      pathname = assetPath(req.url);
    const mapApi = /^\/api\/(?:map-meta|map-chunk)$/.test(url.pathname);
    if (!pathname && !mapApi) return;
    if (response.statusCode >= 400) {
      let errorBytes = 0,
        errorBody = [];
      response.on("data", (chunk) => {
        errorBytes += chunk.length;
        if (errorBytes <= 4096) errorBody.push(chunk);
      });
      response.on("end", () => {
        let error = "HTTP_" + response.statusCode;
        try {
          const parsed = JSON.parse(Buffer.concat(errorBody));
          if (
            typeof parsed.error === "string" &&
            /^[A-Z0-9_]{1,80}$/.test(parsed.error)
          )
            error = parsed.error;
        } catch {}
        const record = {
          path: pathname ?? url.pathname,
          status: response.statusCode,
          error,
          checkedAt: new Date().toISOString(),
          kind: mapApi ? "api-access" : "asset",
        };
        this.track(this.persist(record)).catch(() => {});
      });
      return;
    }
    if (
      !pathname ||
      req.method !== "GET" ||
      req.headers.range ||
      response.statusCode !== 200
    )
      return;
    // Backpressure from the disk stream is shared with the browser response.
    const copy = new PassThrough();
    copy.on("error", () => {});
    response.pipe(copy);
    response.on("aborted", () =>
      copy.destroy(new Error("Upstream asset aborted")),
    );
    response.on("error", (error) => copy.destroy(error));
    this.track(this.put(req.url, copy, response.headers)).catch((error) => {
      this.lastDiskError = error.message;
    });
  }
  async find(value) {
    const pathname = assetPath(value);
    if (!pathname) return null;
    await this.reload();
    const record = this.records.get(pathname);
    // A later denied request must never overwrite a downloaded file or pretend it succeeded.
    if (!record?.sha256) return null;
    const file = path.join(this.directory, pathname);
    let stat;
    try {
      stat = await fs.stat(file);
    } catch {
      return null;
    }
    if (!stat.isFile() || stat.size !== record.bytes) return null;
    return { file, record, stat };
  }
  async report() {
    await this.reload();
    const files = [...this.records.values()].sort((a, b) =>
      a.path.localeCompare(b.path),
    );
    return {
      origin: this.origin,
      downloaded: files.filter((x) => x.sha256).length,
      bytes: files.reduce((n, x) => n + (x.bytes ?? 0), 0),
      blocked: files.filter((x) => x.error === "ACCOUNT_FLAGGED").length,
      missing: files.filter((x) => x.status !== 200).length,
      diskError: this.lastDiskError ?? null,
      files,
    };
  }
  async flush() {
    while (this.pending.size) await Promise.allSettled([...this.pending]);
    await this.queue;
    await this.reload();
    await fs.mkdir(path.dirname(this.manifest), { recursive: true });
    const temporary = this.manifest + "." + randomUUID() + ".tmp";
    await fs.writeFile(
      temporary,
      JSON.stringify(
        {
          origin: this.origin,
          updatedAt: new Date().toISOString(),
          coverage:
            "Successful static assets only; journal retains cross-process updates. API/session data is never cached.",
          files: [...this.records.values()].sort((a, b) =>
            a.path.localeCompare(b.path),
          ),
        },
        null,
        2,
      ) + "\n",
    );
    await fs.rename(temporary, this.manifest);
  }
}
