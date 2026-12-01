import http from "node:http";
import https from "node:https";
import { promises as fs, createReadStream } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { AssetStore, assetPath } from "./asset-store.mjs";
import { browserDependencyFiles } from "./browser-dependencies.mjs";

export const ORIGINAL_ORIGIN = "https://webgame.volam2us.com";
const project = path.resolve(import.meta.dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".gz": "application/octet-stream",
};
const hop = [
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
];
function withoutHop(headers) {
  const result = { ...headers };
  const dynamic = String(headers.connection ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase());
  for (const key of [...hop, ...dynamic]) delete result[key];
  return result;
}
export function localCookie(cookie) {
  // localhost carries the same session values; only browser scoping changes.
  const scoped = cookie.replace(/;\s*Domain=[^;]*/gi, "");
  return /^__(?:Host|Secure)-/i.test(scoped)
    ? scoped
    : scoped.replace(/;\s*Secure(?=;|$)/gi, "");
}
const runtime = `// Development transport adapter. API payloads and game frames are unchanged.
(() => {
  const NativeWebSocket = window.WebSocket;
  window.WebSocket = class extends NativeWebSocket {
    constructor(value, protocols) {
      let url = new URL(value, location.href);
      if (url.pathname === '/api/ws' && url.host !== location.host) {
        const relay = new URL('/__jx2/ws', location.href);
        relay.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
        relay.search = url.search;
        relay.searchParams.set('__origin', url.origin);
        url = relay;
      }
      protocols === undefined ? super(url.href) : super(url.href, protocols);
    }
  };
})();\n`;

export function createDevServer({
  upstream = ORIGINAL_ORIGIN,
  mode = "source",
  root = project,
} = {}) {
  const origin = new URL(upstream);
  if (
    !["http:", "https:"].includes(origin.protocol) ||
    origin.pathname !== "/" ||
    origin.search ||
    origin.hash ||
    origin.username ||
    origin.password
  )
    throw new Error("UPSTREAM_ORIGIN must be a plain HTTP(S) origin");
  const wsOrigins = new Set([origin.origin.replace(/^http/, "ws")]);
  const assets = new AssetStore({ root, origin: origin.origin });
  const sendError = (res, code, message) => {
    if (res.headersSent) return res.destroy();
    res.writeHead(code, {
      "content-type": "application/json",
      "cache-control": "no-store",
    });
    res.end(JSON.stringify({ error: message }));
  };
  function requestHeaders(req, target = origin, websocket = false) {
    const headers = withoutHop(req.headers);
    headers.host = target.host;
    // These are the headers the original site sends to its own server.
    if (headers.origin) headers.origin = origin.origin;
    if (headers.referer) {
      try {
        const ref = new URL(headers.referer);
        headers.referer = origin.origin + ref.pathname + ref.search;
      } catch {
        delete headers.referer;
      }
    }
    if (websocket) {
      headers.connection = "Upgrade";
      headers.upgrade = "websocket";
    }
    return headers;
  }
  function responseHeaders(headers) {
    const result = withoutHop(headers);
    for (const key of [
      "content-security-policy",
      "content-security-policy-report-only",
      "strict-transport-security",
      "alt-svc",
      "report-to",
      "nel",
    ])
      delete result[key];
    if (result["set-cookie"])
      result["set-cookie"] = result["set-cookie"].map(localCookie);
    if (result.location?.startsWith(origin.origin + "/"))
      result.location = result.location.slice(origin.origin.length);
    return result;
  }
  function proxy(req, res) {
    const target = new URL(req.url, origin);
    target.protocol = origin.protocol;
    target.host = origin.host;
    const observeSession =
      target.pathname === "/api/session" ||
      target.pathname === "/api/account/login";
    const headers = requestHeaders(req);
    if (observeSession) headers["accept-encoding"] = "identity";
    if (assetPath(req.url)) headers["accept-encoding"] = "identity";
    const remote = (origin.protocol === "https:" ? https : http).request(
      target,
      { method: req.method, headers },
      (response) => {
        assets.observe(req, response);
        const headers = responseHeaders(response.headers);
        if (
          observeSession &&
          response.headers["content-type"]?.includes("application/json") &&
          !response.headers["content-encoding"]
        ) {
          const chunks = [];
          let bytes = 0;
          response.on("data", (chunk) => {
            bytes += chunk.length;
            if (bytes > 16 * 1024 * 1024) {
              remote.destroy();
              sendError(res, 502, "UPSTREAM_RESPONSE_TOO_LARGE");
            } else chunks.push(chunk);
          });
          response.on("end", () => {
            if (res.destroyed) return;
            const body = Buffer.concat(chunks);
            try {
              const data = JSON.parse(body);
              if (data.wsOrigin) {
                const relay = new URL(data.wsOrigin);
                if (
                  ["ws:", "wss:"].includes(relay.protocol) &&
                  relay.pathname === "/" &&
                  !relay.username &&
                  !relay.password &&
                  !relay.search &&
                  !relay.hash
                )
                  wsOrigins.add(relay.origin);
              }
            } catch {
              /* Preserve the upstream response, including error responses. */
            }
            res.writeHead(response.statusCode, headers);
            res.end(body);
          });
          response.on("error", () =>
            sendError(res, 502, "UPSTREAM_DISCONNECTED"),
          );
        } else {
          res.writeHead(response.statusCode, headers);
          response.on("error", () => res.destroy());
          response.pipe(res);
        }
      },
    );
    remote.setTimeout(45000, () => remote.destroy(new Error("timeout")));
    remote.on("error", () => sendError(res, 502, "UPSTREAM_UNAVAILABLE"));
    req.on("aborted", () => remote.destroy());
    res.on("close", () => {
      if (!res.writableEnded) remote.destroy();
    });
    req.pipe(remote);
  }
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      if (
        url.pathname.startsWith("/api/") &&
        req.headers.origin &&
        new URL(req.headers.origin).host !== req.headers.host
      )
        return sendError(res, 403, "LOCAL_ORIGIN_REQUIRED");
      if (url.pathname === "/__jx2/runtime.js") {
        res.writeHead(200, {
          "content-type": mime[".js"],
          "cache-control": "no-store",
        });
        return res.end(runtime);
      }
      if (url.pathname === "/__jx2/status") {
        res.writeHead(200, {
          "content-type": mime[".json"],
          "cache-control": "no-store",
        });
        return res.end(
          JSON.stringify({
            mode,
            upstream: origin.origin,
            websocketOrigins: [...wsOrigins],
          }),
        );
      }
      if (url.pathname === "/__jx2/assets") {
        res.writeHead(200, {
          "content-type": mime[".json"],
          "cache-control": "no-store",
        });
        return res.end(JSON.stringify(await assets.report()));
      }
      if (url.pathname.startsWith("/api/")) return proxy(req, res);
      let pathname;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        return sendError(res, 400, "INVALID_PATH");
      }
      if (
        pathname.includes("\0") ||
        pathname.split("/").some((x) => x === "..") ||
        pathname.includes("\\")
      )
        return sendError(res, 400, "INVALID_PATH");
      let file;
      if (mode === "build")
        file = path.join(
          root,
          "build",
          pathname === "/" ? "index.html" : pathname,
        );
      else if (mode === "source" && browserDependencyFiles.has(pathname))
        file = path.join(
          root,
          "node_modules",
          browserDependencyFiles.get(pathname),
        );
      else if (pathname === "/")
        file = path.join(
          root,
          mode === "snapshot" ? "public" : "src",
          "index.html",
        );
      else if (pathname.startsWith("/src/")) file = path.join(root, pathname);
      else file = path.join(root, "public", pathname);
      let stat;
      try {
        stat = await fs.stat(file);
      } catch {}
      if (!stat?.isFile()) {
        const cached = await assets.find(req.url);
        if (cached) {
          res.writeHead(200, {
            "content-type": cached.record.contentType,
            "content-length": cached.stat.size,
            "cache-control": "no-store",
            "x-jx2-asset": "disk",
          });
          if (req.method === "HEAD") return res.end();
          const stream = createReadStream(cached.file);
          stream.on("error", () => res.destroy());
          stream.pipe(res);
          return;
        }
        if (/^\/(assets|dist|client|pwa)\//.test(pathname))
          return proxy(req, res);
        return sendError(res, 404, "NOT_FOUND");
      }
      // The origin can serve WebP bytes at a .png URL. Keep its recorded MIME
      // when the same captured bytes are copied into the build directory.
      const captured =
        mode === "build" && assetPath(req.url)
          ? await assets.find(req.url)
          : null;
      const headers = {
        "content-type":
          captured?.record.contentType ??
          mime[path.extname(file)] ??
          "application/octet-stream",
        "cache-control": "no-store",
      };
      if (pathname === "/") {
        let html = await fs.readFile(file, "utf8");
        html = html
          .replace(
            "<head>",
            '<head>\n<script src="/__jx2/runtime.js"></script>',
          )
          .replace(
            /<script src="pwa\.js" defer><\/script>/,
            "<!-- Service worker disabled in local development to keep edited code fresh. -->",
          );
        res.writeHead(200, headers);
        return res.end(req.method === "HEAD" ? undefined : html);
      }
      res.writeHead(200, { ...headers, "content-length": stat.size });
      if (req.method === "HEAD") return res.end();
      const stream = createReadStream(file);
      stream.on("error", () => res.destroy());
      stream.pipe(res);
    } catch {
      sendError(res, 500, "LOCAL_SERVER_ERROR");
    }
  });
  const tunnels = new Set();
  server.on("upgrade", (req, socket, head) => {
    let target;
    try {
      const url = new URL(req.url, "http://localhost");
      if (
        req.headers.origin &&
        new URL(req.headers.origin).host !== req.headers.host
      )
        throw new Error("origin");
      if (url.pathname === "/api/ws")
        target = new URL(
          origin.origin.replace(/^http/, "ws") + url.pathname + url.search,
        );
      else if (url.pathname === "/__jx2/ws") {
        const relay = url.searchParams.get("__origin");
        if (!wsOrigins.has(relay)) throw new Error("relay");
        url.searchParams.delete("__origin");
        target = new URL(relay + "/api/ws" + url.search);
      } else throw new Error("path");
    } catch {
      socket.end("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
      return;
    }
    const url = new URL(target);
    url.protocol = target.protocol === "wss:" ? "https:" : "http:";
    const remote = (url.protocol === "https:" ? https : http).request(url, {
      headers: requestHeaders(req, url, true),
    });
    remote.setTimeout(15000, () => remote.destroy());
    remote.on("upgrade", (response, peer, remoteHead) => {
      remote.setTimeout(0);
      socket.setTimeout(0);
      peer.setTimeout(0);
      const headers = [];
      for (let i = 0; i < response.rawHeaders.length; i += 2) {
        const key = response.rawHeaders[i],
          value = response.rawHeaders[i + 1];
        headers.push(
          key +
            ": " +
            (key.toLowerCase() === "set-cookie" ? localCookie(value) : value),
        );
      }
      socket.write(
        `HTTP/1.1 101 Switching Protocols\r\n${headers.join("\r\n")}\r\n\r\n`,
      );
      if (remoteHead.length) socket.write(remoteHead);
      if (head.length) peer.write(head);
      tunnels.add(peer);
      tunnels.add(socket);
      peer.on("close", () => {
        tunnels.delete(peer);
        socket.destroy();
      });
      socket.on("close", () => {
        tunnels.delete(socket);
        peer.destroy();
      });
      peer.on("error", () => socket.destroy());
      socket.on("error", () => peer.destroy());
      socket.pipe(peer).pipe(socket);
    });
    remote.on("response", (response) => {
      socket.write(
        `HTTP/1.1 ${response.statusCode} ${response.statusMessage}\r\nConnection: close\r\n\r\n`,
      );
      response.pipe(socket);
    });
    remote.on("error", () => socket.destroy());
    socket.on("error", () => remote.destroy());
    socket.on("close", () => remote.destroy());
    remote.end();
  });
  server.closeTunnels = () => {
    for (const socket of tunnels) socket.destroy();
  };
  server.flushAssets = () => assets.flush();
  server.assetStore = assets;
  return server;
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const mode = process.env.CLIENT_MODE ?? "source";
  if (!["source", "snapshot", "build"].includes(mode))
    throw new Error("CLIENT_MODE must be source, snapshot or build");
  const server = createDevServer({
    mode,
    upstream: process.env.UPSTREAM_ORIGIN ?? ORIGINAL_ORIGIN,
  });
  server.listen(Number(process.env.PORT ?? 5173), "127.0.0.1", () =>
    console.log(
      `Client (${mode}): http://127.0.0.1:${server.address().port}\nAPI/login: ${process.env.UPSTREAM_ORIGIN ?? ORIGINAL_ORIGIN}\nWebSocket: original server/relay via local tunnel`,
    ),
  );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.on(signal, () => {
      server.closeTunnels();
      server.close(async () => {
        await server.flushAssets();
        process.exit(0);
      });
    });
}
