import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import { formatSource } from "./source-format.mjs";
export async function normalizeSourceTree(root) {
  const results = [];
  async function visit(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) await visit(file);
      else if (file.endsWith(".js")) {
        const source = await fs.readFile(file, "utf8"),
          ast = parse(source, { sourceType: "module" });
        const { code, normalized } = await formatSource(ast);
        if (code !== source) await fs.writeFile(file, code);
        results.push({ file: path.relative(root, file), ...normalized });
      }
    }
  }
  await visit(path.join(root, "src"));
  return results;
}
if (process.argv[1] === import.meta.filename) {
  const results = await normalizeSourceTree(
    path.resolve(import.meta.dirname, ".."),
  );
  console.log(
    JSON.stringify(
      results.filter((r) => r.strings || r.templates),
      null,
      2,
    ),
  );
}
