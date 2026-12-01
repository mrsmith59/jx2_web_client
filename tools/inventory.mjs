import { promises as fs } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
const traverse = traverseModule.default ?? traverseModule;
const root = path.resolve(import.meta.dirname, "..");
const sourceRoot = path.join(root, "src");
const files = [];
async function visit(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name);
    if (entry.isDirectory()) await visit(name);
    else if (entry.name.endsWith(".js")) files.push(name);
  }
}
await visit(sourceRoot);
const modules = [],
  endpoints = new Map(),
  missingImports = [];
function text(node) {
  if (t.isStringLiteral(node)) return node.value;
  if (t.isTemplateLiteral(node))
    return node.quasis.map((q) => q.value.cooked).join("{expression}");
  if (t.isBinaryExpression(node, { operator: "+" }))
    return text(node.left) + "{expression}";
  return "";
}
function record(url, method, file, line) {
  if (!url.startsWith("/api/")) return;
  const key = url;
  const entry = endpoints.get(key) ?? { path: url, methods: [], locations: [] };
  if (!entry.methods.includes(method)) entry.methods.push(method);
  entry.locations.push({ file, line });
  endpoints.set(key, entry);
}
for (const file of files) {
  const relative = path.relative(root, file);
  const source = await fs.readFile(file, "utf8");
  const imports = [],
    exports = [];
  const ast = parse(source, { sourceType: "module" });
  traverse(ast, {
    ImportDeclaration(p) {
      imports.push(p.node.source.value);
    },
    Import(p) {
      const arg = p.parent.arguments?.[0];
      if (t.isStringLiteral(arg)) imports.push(arg.value);
    },
    ExportNamedDeclaration(p) {
      for (const n of p.node.specifiers) exports.push(n.exported.name);
    },
    CallExpression(p) {
      const args = p.node.arguments;
      if (
        t.isStringLiteral(args[0]) &&
        ["GET", "POST", "PUT", "PATCH", "DELETE"].includes(args[0].value)
      )
        record(text(args[1]), args[0].value, relative, p.node.loc.start.line);
      else if (text(args[0]).startsWith("/api/")) {
        const options = args[1];
        const property = t.isObjectExpression(options)
          ? options.properties.find(
              (n) =>
                t.isObjectProperty(n) &&
                (n.key.name ?? n.key.value) === "method",
            )
          : null;
        record(
          text(args[0]),
          property ? text(property.value) : "GET",
          relative,
          p.node.loc.start.line,
        );
      }
    },
  });
  for (const specifier of imports) {
    const target = specifier.startsWith("/src/")
      ? path.join(root, specifier)
      : specifier.startsWith(".")
        ? path.resolve(path.dirname(file), specifier)
        : null;
    if (target && !(await fs.stat(target).catch(() => null)))
      missingImports.push({ file: relative, specifier });
  }
  modules.push({
    file: relative,
    bytes: Buffer.byteLength(source),
    imports,
    exports,
  });
}
const download = JSON.parse(
  await fs.readFile(path.join(root, "evidence/downloads.json"), "utf8"),
);
const mismatches = [];
for (const entry of download.files.filter((f) => f.sha256)) {
  const bytes = await fs.readFile(path.join(root, "public", entry.path));
  const hash = createHash("sha256").update(bytes).digest("hex");
  if (hash !== entry.sha256) mismatches.push(entry.path);
}
const result = {
  generatedAt: new Date().toISOString(),
  evidenceType:
    "Static source observations; endpoint listings do not establish authorization or runtime reachability.",
  modules,
  endpoints: [...endpoints.values()].sort((a, b) =>
    a.path.localeCompare(b.path),
  ),
  missingImports,
  snapshotHashMismatches: mismatches,
  downloadedFiles: download.files.filter((f) => f.sha256).length,
  unavailableLiteralCandidates: download.files.filter((f) => f.error).length,
};
await fs.writeFile(
  path.join(root, "evidence/inventory.json"),
  JSON.stringify(result, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      modules: modules.length,
      endpoints: endpoints.size,
      downloadedFiles: result.downloadedFiles,
      missingImports,
      snapshotHashMismatches: mismatches,
    },
    null,
    2,
  ),
);
if (missingImports.length || mismatches.length) process.exitCode = 1;
