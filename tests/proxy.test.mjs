import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import WebSocket, { WebSocketServer } from "ws";
import { createDevServer, localCookie } from "../tools/dev-server.mjs";
const listen = async (server) => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return "http://127.0.0.1:" + server.address().port;
};
test("Proxy preserves login data, cookies, tab/CSRF, statuses and original relay frames", async (t) => {
  const requests = [];
  const relay = http.createServer();
  const relayOrigin = await listen(relay);
  const wss = new WebSocketServer({ server: relay });
  let wsRequest;
  wss.on("connection", (peer, req) => {
    wsRequest = req;
    peer.on("message", (data, binary) => peer.send(data, { binary }));
  });
  const upstream = http.createServer(async (req, res) => {
    let body = "";
    for await (const data of req) body += data;
    requests.push({
      url: req.url,
      headers: req.headers,
      method: req.method,
      body,
    });
    if (req.url === "/api/session") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          exists: true,
          wsOrigin: relayOrigin.replace("http:", "ws:"),
        }),
      );
    } else if (req.url === "/api/account/login") {
      res.writeHead(200, {
        "content-type": "application/json",
        "set-cookie":
          "session=test; Domain=example.com; Path=/; HttpOnly; Secure; SameSite=Lax",
      });
      res.end('{"ok":true}');
    } else {
      res.writeHead(401, { "content-type": "application/json" });
      res.end('{"error":"LOGIN_REQUIRED"}');
    }
  });
  const remote = await listen(upstream);
  const proxy = createDevServer({ upstream: remote });
  const local = await listen(proxy);
  t.after(async () => {
    proxy.closeTunnels();
    for (const peer of wss.clients) peer.terminate();
    await Promise.all(
      [proxy, upstream, relay].map((s) => new Promise((r) => s.close(r))),
    );
    wss.close();
  });
  const response = await fetch(local + "/api/account/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: local,
      Referer: local + "/",
      "X-JX2-Tab": "test-tab",
      "X-JX2-CSRF": "test-csrf",
    },
    body: JSON.stringify({ username: "fixture", password: "fixture-only" }),
  });
  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("set-cookie"),
    /^session=test; Path=\/; HttpOnly; SameSite=Lax$/,
  );
  const req = requests[0];
  assert.equal(req.headers.origin, remote);
  assert.equal(req.headers.referer, remote + "/");
  assert.equal(req.headers["x-jx2-tab"], "test-tab");
  assert.equal(req.headers["x-jx2-csrf"], "test-csrf");
  assert.deepEqual(JSON.parse(req.body), {
    username: "fixture",
    password: "fixture-only",
  });
  assert.equal((await fetch(local + "/api/state")).status, 401);
  assert.equal(
    (
      await fetch(local + "/api/state", {
        headers: { Origin: "https://external.example" },
      })
    ).status,
    403,
  );
  await fetch(local + "/api/session");
  const url = new URL(
    local.replace("http:", "ws:") +
      "/__jx2/ws?csrf=fixture&tab=test-tab&since=3&d=2&k=2",
  );
  url.searchParams.set("__origin", relayOrigin.replace("http:", "ws:"));
  const ws = new WebSocket(url, {
    headers: { Origin: local, Cookie: "session=test" },
  });
  await once(ws, "open");
  const incoming = once(ws, "message");
  ws.send(new Uint8Array([0x81, 0xa1, 0x61, 1]));
  const [data, binary] = await incoming;
  assert.equal(binary, true);
  assert.deepEqual([...data], [0x81, 0xa1, 0x61, 1]);
  assert.equal(wsRequest.headers.origin, remote);
  assert.equal(wsRequest.headers.cookie, "session=test");
  assert.equal(
    wsRequest.url,
    "/api/ws?csrf=fixture&tab=test-tab&since=3&d=2&k=2",
  );
  ws.close();
  await once(ws, "close");
  const bad = new WebSocket(
    local.replace("http:", "ws:") +
      "/__jx2/ws?__origin=wss://untrusted.example",
  );
  const [err] = await once(bad, "error");
  assert.match(err.message, /403/);
});
test("Local cookie scoping preserves security-prefixed cookie requirements", () => {
  assert.equal(
    localCookie("__Host-session=x; Path=/; Secure; HttpOnly"),
    "__Host-session=x; Path=/; Secure; HttpOnly",
  );
});
