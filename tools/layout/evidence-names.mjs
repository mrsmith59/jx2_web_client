// Names derived from the constant a binding holds, not from unpublished source.
// A CSS rule block names its selector; an asset path names its file. Both are
// facts inside the artifact, so the spelling is evidence rather than a guess.
import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { batchRename } from "../readable-ast.mjs";
import { formatSource } from "../source-format.mjs";
const traverse = traverseModule.default ?? traverseModule;
const SHORT = /^[a-zA-Z_$][a-zA-Z0-9_$]?$/;
const scream = (value) =>
  value
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();

function constantText(node) {
  if (t.isStringLiteral(node)) return node.value;
  if (t.isTemplateLiteral(node) && !node.expressions.length)
    return node.quasis[0].value.cooked;
  return null;
}

// A style sheet keyed on one element id is that element's style.
function styleName(text) {
  if (!/[;{]/.test(text) || !/\{[\s\S]*:/.test(text)) return null;
  if (!/position|display|z-index|padding|background|!important/.test(text))
    return null;
  const id = /(?:^|[\n}\s])#([a-z][\w-]*)/i.exec(text);
  return id ? scream(id[1]) + "_STYLE" : null;
}

// An asset path names its own leaf: ui/orig/minimap/ -> UI_ORIG_MINIMAP_BASE.
function assetName(text) {
  if (/\s/.test(text) || !/^\/?assets\/[\w./-]+$/.test(text)) return null;
  const segments = text
    .replace(/^\/?assets\//, "")
    .replace(/\/+$/, "")
    .split("/")
    .filter(Boolean);
  const leaf = segments.pop();
  if (!leaf) return null;
  const hasExtension = /\.[a-z0-9]+$/i.test(leaf);
  const stem = hasExtension ? leaf.replace(/\.[a-z0-9]+$/i, "") : leaf;
  if (!stem) return null;
  const name = scream([...segments, stem].join("_"));
  return name + (hasExtension ? "_PATH" : "_BASE");
}

export function constantName(value) {
  const text = value.trim();
  if (!text || text.length > 4000) return null;
  const name = styleName(text) ?? assetName(text);
  if (!name || !t.isValidIdentifier(name, false)) return null;
  return name;
}

export function planNames(ast) {
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  program.scope.crawl();
  const bindings = program.scope.bindings,
    planned = new Map(),
    used = new Set();
  for (const [name, binding] of Object.entries(bindings)) {
    if (binding.kind === "module" || !SHORT.test(name)) continue;
    if (!binding.path.isVariableDeclarator()) continue;
    const value = constantText(binding.path.node.init);
    if (value === null) continue;
    const target = constantName(value);
    if (!target || bindings[target] || used.has(target)) continue;
    used.add(target);
    planned.set(binding, target);
  }
  return planned;
}

async function sourceFiles(directory) {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await sourceFiles(file)));
    else if (file.endsWith(".js")) files.push(file);
  }
  return files.sort();
}

export async function deriveNames(root) {
  const entries = new Map();
  for (const file of await sourceFiles(path.join(root, "src"))) {
    const url = "/" + path.relative(root, file).split(path.sep).join("/");
    entries.set(url, {
      file,
      ast: parse(await fs.readFile(file, "utf8"), { sourceType: "module" }),
    });
  }
  const renamed = [],
    published = new Map(),
    dirty = new Set();
  for (const [url, entry] of entries) {
    const planned = planNames(entry.ast);
    if (!planned.size) continue;
    const local = new Map();
    for (const [binding, target] of planned)
      local.set(binding.identifier.name, target);
    batchRename(entry.ast, planned);
    // batchRename leaves an export's public spelling alone, so publish the
    // readable local name explicitly and remember it for importers.
    const publishedBy = new Map(
      [...local].map(([before, after]) => [after, before]),
    );
    const exports = new Map();
    for (const node of entry.ast.program.body) {
      if (!t.isExportNamedDeclaration(node) || node.source) continue;
      for (const spec of node.specifiers) {
        if (!t.isExportSpecifier(spec)) continue;
        const before = publishedBy.get(spec.local.name);
        if (!before) continue;
        spec.exported = t.identifier(spec.local.name);
        exports.set(before, spec.local.name);
      }
    }
    if (exports.size) published.set(url, exports);
    for (const [before, after] of local)
      renamed.push({ file: url, before, after });
    dirty.add(url);
  }
  // Consumers of a republished export follow the new public spelling. This runs
  // after every module declares its publishes so a file that both publishes and
  // imports is updated too.
  for (const [url, entry] of entries) {
    let touched = false;
    traverse(entry.ast, {
      ImportDeclaration(p) {
        const source = p.node.source.value;
        const exports = published.get(source);
        if (!exports) return;
        for (const spec of [...p.node.specifiers]) {
          if (!t.isImportSpecifier(spec)) continue;
          const imported = spec.imported.name;
          const after = exports.get(imported);
          if (!after) continue;
          // An aliased specifier keeps its local spelling and only retargets.
          if (spec.local.name !== imported) {
            spec.imported = t.identifier(after);
            touched = true;
            continue;
          }
          // Rename through the scope so every reference in this module follows.
          if (p.scope.hasBinding(after) || p.scope.hasGlobal(after)) continue;
          p.scope.rename(imported, after);
          if (spec.local.name === after) {
            spec.imported = t.identifier(after);
            touched = true;
          }
        }
      },
    });
    if (touched || dirty.has(url)) dirty.add(url);
  }
  let written = 0;
  for (const url of dirty) {
    const entry = entries.get(url);
    const { code } = await formatSource(entry.ast);
    await fs.writeFile(entry.file, code);
    written++;
  }
  return {
    renamed,
    published: [...published].map(([file, exports]) => ({
      file,
      exports: Object.fromEntries(exports),
    })),
    written,
  };
}

if (process.argv[1] === import.meta.filename) {
  const report = await deriveNames(
    path.resolve(import.meta.dirname, "..", ".."),
  );
  console.log(JSON.stringify(report, null, 2));
}
