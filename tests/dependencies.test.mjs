import test from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { once } from "node:events";
import { parse } from "@babel/parser";
import { createDevServer } from "../tools/dev-server.mjs";
import {
  browserDependencyFiles,
  copyBrowserDependencies,
  withBrowserImports,
} from "../tools/browser-dependencies.mjs";
import {
  externalizeThree,
  rewriteThreeImports,
} from "../tools/three-dependency.mjs";

const project = path.resolve(import.meta.dirname, "..");

test("Three npm modules are served from an allowlist; a build runs without node_modules", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "jx2-three-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, "node_modules"));
  await fs.symlink(
    path.join(project, "node_modules/three"),
    path.join(root, "node_modules/three"),
  );
  const html = withBrowserImports(
    "<!doctype html><html><head></head><body></body></html>",
  );
  assert.equal(withBrowserImports(html), html);
  await fs.mkdir(path.join(root, "src"));
  await fs.writeFile(path.join(root, "src/index.html"), html);
  await copyBrowserDependencies(project, path.join(root, "build"));
  await fs.writeFile(path.join(root, "build/index.html"), html);
  for (const mode of ["source", "build"]) {
    if (mode === "build")
      await fs.rm(path.join(root, "node_modules"), { recursive: true });
    const server = createDevServer({
      root,
      mode,
      upstream: "http://127.0.0.1:1",
    });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    try {
      assert.match(
        await (await fetch(base)).text(),
        /"three":"\/dependencies\/three\/three.module.js"/,
      );
      for (const [url, source] of browserDependencyFiles) {
        const response = await fetch(base + url);
        assert.equal(response.status, 200, mode + " " + url);
        if (url.endsWith(".js"))
          assert.match(response.headers.get("content-type"), /javascript/);
        assert.deepEqual(
          Buffer.from(await response.arrayBuffer()),
          await fs.readFile(path.join(project, "node_modules", source)),
        );
      }
      for (const url of [
        "/node_modules/three/package.json",
        "/dependencies/three/package.json",
      ])
        assert.equal((await fetch(base + url)).status, 404);
    } finally {
      server.closeTunnels();
      await new Promise((resolve) => server.close(resolve));
    }
  }
});

test("Recovery replaces embedded Three with namespace and named package imports", () => {
  const ast = parse(
    "var defineProperty=Object.defineProperty;var defineExports=()=>{};var THREE={};var Vector3=class{};var WebGLRenderer=class{};globalThis.result=[THREE,Vector3,WebGLRenderer];",
    { sourceType: "module" },
  );
  const result = externalizeThree(ast);
  assert.equal(result.version, "0.186.0");
  assert.deepEqual(result.exports, ["THREE", "Vector3", "WebGLRenderer"]);
  assert.equal(
    ast.program.body[0].specifiers[0].type,
    "ImportNamespaceSpecifier",
  );
  assert.deepEqual(
    ast.program.body[1].specifiers.map((s) => s.imported.name),
    ["Vector3", "WebGLRenderer"],
  );
  assert.ok(
    ast.program.body.slice(0, 2).every((n) => n.source.value === "three"),
  );
  assert.ok(!ast.program.body.some((n) => n.type === "VariableDeclaration"));
  assert.throws(
    () =>
      rewriteThreeImports(
        parse('import { privateEngineHelper } from "old-three";', {
          sourceType: "module",
        }),
        "old-three",
      ),
    /has no export/,
  );
});
