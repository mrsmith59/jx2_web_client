import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import prettier from "prettier";
import * as t from "@babel/types";
import { recoverSymbols } from "./readable-symbols.mjs";
const traverse = traverseModule.default ?? traverseModule,
  generate = generateModule.default ?? generateModule;
export async function relinkSource(root) {
  const files = new Map();
  async function visit(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      let full = path.join(dir, entry.name);
      if (entry.isDirectory()) await visit(full);
      else if (full.endsWith(".js")) {
        try {
          files.set(
            "/" + path.relative(root, full).split(path.sep).join("/"),
            parse(await fs.readFile(full, "utf8"), { sourceType: "module" }),
          );
        } catch (error) {
          throw new Error(full + ": " + error.message);
        }
      }
    }
  }
  await visit(path.join(root, "src"));
  // Retain descriptive public APIs already present in the shipped modules.
  for (const [file, ast] of files) {
    const publicNames = {};
    for (const node of ast.program.body)
      if (t.isExportNamedDeclaration(node) && !node.source)
        for (const spec of node.specifiers)
          if (
            t.isExportSpecifier(spec) &&
            spec.exported.name.length > 3 &&
            spec.local.name.length <= 3
          )
            publicNames[spec.local.name] = spec.exported.name;
    recoverSymbols(ast, "public-exports", publicNames);
  }
  const exports = new Map();
  for (const [file, ast] of files) {
    const map = new Map();
    for (const node of ast.program.body)
      if (t.isExportNamedDeclaration(node) && !node.source)
        for (const spec of node.specifiers)
          if (t.isExportSpecifier(spec))
            map.set(spec.exported.name, spec.local.name);
    exports.set(file, map);
  }
  const records = [];
  for (const [file, ast] of files) {
    const names = {};
    traverse(ast, {
      ImportDeclaration(p) {
        const source = p.node.source.value;
        const resolved = source.startsWith(".")
          ? path.posix.resolve(path.posix.dirname(file), source)
          : source;
        const map = exports.get(resolved);
        if (!map) return;
        for (const spec of p.node.specifiers) {
          if (!t.isImportSpecifier(spec)) continue;
          const canonical = map.get(spec.imported.name);
          if (!canonical)
            throw Error(
              `Unresolved import ${file}: ${spec.imported.name} from ${source}`,
            );
          names[spec.local.name] = canonical;
          spec.imported = t.identifier(canonical);
        }
      },
    });
    const renames = recoverSymbols(ast, "relinked", names);
    records.push({ file, renames });
    for (const node of ast.program.body)
      if (t.isExportNamedDeclaration(node) && !node.source) {
        const seen = new Set();
        node.specifiers = node.specifiers.filter((spec) => {
          if (!t.isExportSpecifier(spec)) return true;
          spec.exported = t.identifier(spec.local.name);
          if (seen.has(spec.local.name)) return false;
          seen.add(spec.local.name);
          return true;
        });
      }
    traverse(ast, {
      ObjectProperty(p) {
        if (p.node.computed || !t.isIdentifier(p.node.key)) return;
        const value = t.isAssignmentPattern(p.node.value)
          ? p.node.value.left
          : p.node.value;
        if (t.isIdentifier(value, { name: p.node.key.name }))
          p.node.shorthand = true;
      },
    });
    await fs.writeFile(
      path.join(root, file),
      await prettier.format(
        generate(ast, { comments: true, jsescOption: { minimal: true } }).code,
        { parser: "babel" },
      ),
    );
  }
  return records;
}
