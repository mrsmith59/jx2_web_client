import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
const traverse = traverseModule.default ?? traverseModule;
export async function auditSource(root) {
  const known = new Set(),
    originals = await fs.readdir(path.join(root, "public/dist"));
  function globals(source) {
    const ast = parse(source, { sourceType: "module" });
    let result;
    traverse(ast, {
      Program(p) {
        result = Object.keys(p.scope.globals);
        p.stop();
      },
    });
    return result;
  }
  for (const file of originals)
    if (file.endsWith(".js"))
      for (const name of globals(
        await fs.readFile(path.join(root, "public/dist", file), "utf8"),
      ))
        known.add(name);
  const unexpected = [];
  async function visit(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) await visit(file);
      else if (file.endsWith(".js")) {
        const free = globals(await fs.readFile(file, "utf8")).filter(
          (name) => !known.has(name),
        );
        if (free.length)
          unexpected.push({ file: path.relative(root, file), names: free });
      }
    }
  }
  await visit(path.join(root, "src"));
  return { newUnboundIdentifiers: unexpected, originalGlobalNames: known.size };
}
if (process.argv[1] === import.meta.filename) {
  const result = await auditSource(path.resolve(import.meta.dirname, ".."));
  console.log(JSON.stringify(result, null, 2));
  if (result.newUnboundIdentifiers.length) process.exitCode = 1;
}
