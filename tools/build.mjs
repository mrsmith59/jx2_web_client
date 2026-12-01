import { promises as fs } from "node:fs";
import path from "node:path";
import { transform } from "esbuild";
import { copyBrowserDependencies } from "./browser-dependencies.mjs";
const root = path.resolve(import.meta.dirname, "..");
const destination = path.join(root, "build");
await fs.mkdir(destination, { recursive: true });
const codeOnly = process.argv.includes("--code-only");
if (
  codeOnly &&
  !(await fs.stat(path.join(destination, "assets")).catch(() => null))
)
  throw new Error(
    "--code-only needs an existing full build; run npm run build first",
  );
if (!codeOnly)
  await fs.cp(path.join(root, "public"), destination, { recursive: true });
// Keep collected assets separate from the immutable release snapshot.
const recovered = path.join(root, "recovered-assets");
if (!codeOnly && (await fs.stat(recovered).catch(() => null)))
  await fs.cp(recovered, destination, {
    recursive: true,
    force: true,
    errorOnExist: false,
    filter: (source) => !source.endsWith(".part"),
  });
await fs.rm(path.join(destination, "src"), { recursive: true, force: true });
await fs.cp(path.join(root, "src"), path.join(destination, "src"), {
  recursive: true,
});
const html = await fs.readFile(path.join(root, "src/index.html"), "utf8");
await fs.writeFile(path.join(destination, "index.html"), html);
await copyBrowserDependencies(root, destination);
let count = 0;
async function visit(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await visit(file);
    else if (file.endsWith(".js")) {
      const source = await fs.readFile(file, "utf8");
      // Keep module boundaries and top-level await, including worker-relative URLs.
      const result = await transform(source, {
        loader: "js",
        format: "esm",
        target: "es2022",
        minify: false,
        sourcemap: "external",
        sourcefile: path.relative(destination, file),
      });
      await fs.writeFile(
        file,
        result.code +
          "\n//# sourceMappingURL=" +
          path.basename(file) +
          ".map\n",
      );
      await fs.writeFile(file + ".map", result.map);
      count++;
    }
  }
}
await visit(path.join(destination, "src"));
console.log(
  `Built ${count} modules with source maps. Run CLIENT_MODE=build npm start.`,
);
