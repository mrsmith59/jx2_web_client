import test from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { once } from "node:events";
import { AssetStore, assetPath } from "../tools/asset-store.mjs";
import { createDevServer } from "../tools/dev-server.mjs";
const listen = async (server) => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return "http://127.0.0.1:" + server.address().port;
};
test("Successful binary asset is saved byte-for-byte and served from disk after upstream closes", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-asset-test-"));
  const bytes = Buffer.alloc(128 * 1024);
  for (let i = 0; i < bytes.length; i++) bytes[i] = i % 251;
  let requests = 0;
  const upstream = http.createServer((req, res) => {
    requests++;
    assert.equal(req.headers["accept-encoding"], "identity");
    res.writeHead(200, {
      "content-type": "application/octet-stream",
      "content-length": bytes.length,
    });
    res.write(bytes.subarray(0, 65536));
    setTimeout(() => res.end(bytes.subarray(65536)), 5);
  });
  const remote = await listen(upstream);
  let proxy = createDevServer({ root, upstream: remote });
  const local = await listen(proxy);
  t.after(async () => {
    proxy.closeTunnels();
    await new Promise((r) => proxy.close(r));
    if (upstream.listening) await new Promise((r) => upstream.close(r));
    await fs.rm(root, { recursive: true, force: true });
  });
  assert.deepEqual(
    Buffer.from(
      await (await fetch(local + "/assets/models/test.jxm")).arrayBuffer(),
    ),
    bytes,
  );
  await proxy.flushAssets();
  assert.deepEqual(
    await fs.readFile(
      path.join(root, "recovered-assets/assets/models/test.jxm"),
    ),
    bytes,
  );
  await new Promise((r) => upstream.close(r));
  const cached = await fetch(local + "/assets/models/test.jxm");
  assert.equal(cached.headers.get("x-jx2-asset"), "disk");
  assert.deepEqual(Buffer.from(await cached.arrayBuffer()), bytes);
  assert.equal(requests, 1);
  const report = await (await fetch(local + "/__jx2/assets")).json();
  assert.equal(report.downloaded, 1);
  assert.equal(report.files[0].bytes, bytes.length);
});
test("Denied asset and map API responses remain denied and never become local files", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-asset-denied-"));
  const upstream = http.createServer((req, res) => {
    res.writeHead(403, { "content-type": "application/json" });
    res.end('{"error":"ACCOUNT_FLAGGED"}');
  });
  const remote = await listen(upstream),
    proxy = createDevServer({ root, upstream: remote }),
    local = await listen(proxy);
  t.after(async () => {
    await new Promise((r) => proxy.close(r));
    await new Promise((r) => upstream.close(r));
    await fs.rm(root, { recursive: true, force: true });
  });
  for (const target of ["/assets/actiontab.json", "/api/map-meta?m=100"]) {
    const response = await fetch(local + target);
    assert.equal(response.status, 403);
    assert.deepEqual(await response.json(), { error: "ACCOUNT_FLAGGED" });
  }
  await proxy.flushAssets();
  assert.equal(
    await fs
      .stat(path.join(root, "recovered-assets/assets/actiontab.json"))
      .catch(() => null),
    null,
  );
  const report = await proxy.assetStore.report();
  assert.equal(report.downloaded, 0);
  assert.equal(report.blocked, 2);
  assert.equal(report.files[1].path, "/assets/actiontab.json");
});
test("Interrupted and oversized files are not published; API and signed query paths are not cached", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-asset-size-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const store = new AssetStore({
    root,
    origin: "http://example.test",
    maxBytes: 4,
  });
  await assert.rejects(
    store.put("/assets/a.jxm", Buffer.from("12345")),
    /maximum/,
  );
  await assert.rejects(
    store.put("/assets/b.jxm", Buffer.from("123"), { "content-length": "4" }),
    /Incomplete/,
  );
  assert.equal(await store.find("/assets/a.jxm"), null);
  assert.equal(await store.find("/assets/b.jxm"), null);
  assert.equal((await store.report()).downloaded, 0);
  for (const p of [
    "/api/session",
    "/assets/x.jxm?token=secret",
    "/assets/%2e%2e%2fsecret.jxm",
    "/assets/x\\y.jxm",
  ])
    assert.equal(assetPath(p), null);
});

test("Independent proxy and collector instances see each other’s completed files", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-shared-assets-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const first = new AssetStore({ root, origin: "http://fixture.test" }),
    second = new AssetStore({ root, origin: "http://fixture.test" });
  await Promise.all([first.ready, second.ready]);
  await first.put("/assets/one.webp", Buffer.from([1, 2, 3]), {
    "content-type": "image/webp",
  });
  await second.put("/assets/two.webp", Buffer.from([4, 5, 6]), {
    "content-type": "image/webp",
  });
  assert.equal((await first.find("/assets/two.webp")).record.bytes, 3);
  assert.equal((await second.find("/assets/one.webp")).record.bytes, 3);
  await Promise.all([first.flush(), second.flush()]);
  const restarted = new AssetStore({ root, origin: "http://fixture.test" });
  assert.equal((await restarted.report()).downloaded, 2);
});

test("A successful authenticated download clears a prior denial across processes and restart", async (t) => {
  const root = await fs.mkdtemp(
    path.join(os.tmpdir(), "jx2-unblocked-assets-"),
  );
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const first = new AssetStore({ root, origin: "http://fixture.test" });
  await first.persist({
    path: "/assets/models/p0.jxm",
    status: 403,
    error: "ACCOUNT_FLAGGED",
    checkedAt: "2026-12-01T00:00:00Z",
  });
  await first.flush();
  const second = new AssetStore({ root, origin: "http://fixture.test" });
  assert.equal((await second.report()).blocked, 1);
  await first.put("/assets/models/p0.jxm", Buffer.from("JXM1"));
  const report = await second.report();
  assert.equal(report.blocked, 0);
  assert.equal(report.files[0].status, 200);
  assert.equal(report.files[0].error, undefined);
  assert.equal((await second.find("/assets/models/p0.jxm")).record.bytes, 4);
  await second.flush();
  assert.equal(
    (await new AssetStore({ root, origin: "http://fixture.test" }).report())
      .blocked,
    0,
  );
});

test("Build mode preserves a captured WebP MIME at a PNG URL", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-build-mime-"));
  const origin = "http://fixture.test";
  const store = new AssetStore({ root, origin });
  const bytes = Buffer.from("RIFFfixtureWEBP", "ascii");
  const url = "/assets/spr/123.png";
  await store.put(url, bytes, { "content-type": "image/webp" });
  await store.flush();
  await fs.mkdir(path.join(root, "build/assets/spr"), { recursive: true });
  await fs.writeFile(path.join(root, "build", url), bytes);
  const server = createDevServer({ root, mode: "build", upstream: origin });
  const local = await listen(server);
  t.after(async () => {
    server.closeTunnels();
    await new Promise((r) => server.close(r));
    await fs.rm(root, { recursive: true, force: true });
  });
  const response = await fetch(local + url);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "image/webp");
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
});
