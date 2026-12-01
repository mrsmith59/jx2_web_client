import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import * as t from "@babel/types";
import { moduleGraph, stronglyConnected } from "./layout/graph.mjs";
import { features } from "./layout/features.mjs";
import { featureNames } from "./layout/names.mjs";
import { recoverSymbols } from "./readable-symbols.mjs";
import { formatSource } from "./source-format.mjs";
const root = path.resolve(import.meta.dirname, "..");
export async function organizeSource(root, { planOnly = false } = {}) {
  const filename = path.join(root, "src/game/main.js"),
    source = await fs.readFile(filename, "utf8");
  const ast = parse(source, { sourceType: "module" }),
    { program, rows, owners, components } = moduleGraph(ast);
  const missing = features.filter(([name]) => !owners.has(name));
  if (missing.length)
    throw Error("Missing layout anchors: " + JSON.stringify(missing));
  const starts = features
    .map(([name, file]) => ({ id: owners.get(name), file }))
    .sort((a, b) => a.id - b.id);
  for (const row of rows) {
    row.file =
      starts.findLast((start) => start.id <= row.id)?.file ?? starts[0].file;
  }
  // A mutable binding and all its writers are kept in the same module.
  for (const ids of components) {
    if (ids.length < 2) continue;
    const sizes = new Map();
    for (const id of ids)
      sizes.set(
        rows[id].file,
        (sizes.get(rows[id].file) ?? 0) + rows[id].lines,
      );
    const file = [...sizes].sort((a, b) => b[1] - a[1])[0][0];
    ids.forEach((id) => (rows[id].file = file));
  }
  const overrides = {
    Ag: "engine/astc-textures.js",
    Lg: "engine/astc-textures.js",
    qp: "engine/astc-textures.js",
    m5: "engine/astc-textures.js",
    Zg: "engine/character-batching.js",
    id: "engine/character-batching.js",
    K5: "engine/character-batching.js",
    F5: "engine/character-batching.js",
    O5: "engine/character-batching.js",
    Pp: "engine/character-batching.js",
    mc: "quests/pack-reader.js",
    B2: "quests/pack-reader.js",
  };
  for (const [name, file] of Object.entries(overrides)) {
    const owner = owners.get(name);
    if (owner === undefined) throw Error("Missing override " + name);
    rows[owner].file = file;
  }
  function grouped() {
    const groups = new Map();
    for (const row of rows) {
      if (!groups.has(row.file)) groups.set(row.file, []);
      groups.get(row.file).push(row);
    }
    return groups;
  }
  const groups = grouped(),
    cycles = stronglyConnected(
      [...groups.keys()],
      (file) =>
        new Set(
          groups
            .get(file)
            .flatMap((row) => [...row.deps].map((id) => rows[id].file))
            .filter((dep) => dep !== file),
        ),
    ).filter((group) => group.length > 1);
  const report = {
    cycleEdges: cycles.map((cycle) =>
      rows
        .filter((r) => cycle.includes(r.file))
        .flatMap((r) =>
          [...r.deps]
            .filter(
              (id) => rows[id].file !== r.file && cycle.includes(rows[id].file),
            )
            .map((id) => ({
              from: r.file,
              source: r.names,
              to: rows[id].file,
              target: rows[id].names,
            })),
        ),
    ),
    modules: [...groups].map(([file, items]) => ({
      file,
      lines: items.reduce((a, r) => a + r.lines, 0),
      bindings: items.flatMap((r) => r.names),
    })),
    cycles,
  };
  if (planOnly) return report;
  if (cycles.length)
    throw Error("Feature dependency cycles: " + JSON.stringify(cycles));
  // Scope-aware renames run after graph planning; dependencies retain binding
  // identity while source imports and exports adopt the descriptive spellings.
  const bindings = new Map(
    [...owners.keys()].map((name) => [name, program.scope.getBinding(name)]),
  );
  report.renames = recoverSymbols(ast, "module-layout", featureNames);
  const canonical = (name) => bindings.get(name)?.identifier.name ?? name;
  // Write below only after the complete dependency plan has passed.
  const imports = ast.program.body.filter((n) => t.isImportDeclaration(n)),
    written = [];
  for (const [file, items] of groups) {
    const dependencies = new Map(),
      originalImports = new Map(),
      exposed = new Set();
    const importName = (map, from, spec) => {
      if (!map.has(from)) map.set(from, new Map());
      map.get(from).set(spec.local.name, spec);
    };
    for (const row of items)
      for (const name of row.uses) {
        const binding = program.scope.getBinding(name),
          target = owners.get(name);
        if (target !== undefined) {
          if (rows[target].file !== file)
            importName(
              dependencies,
              "/src/" + rows[target].file,
              t.importSpecifier(
                t.identifier(canonical(name)),
                t.identifier(canonical(name)),
              ),
            );
        } else if (binding?.kind === "module")
          importName(
            originalImports,
            binding.path.parent.source.value,
            t.cloneNode(binding.path.node),
          );
      }
    for (const other of rows)
      if (other.file !== file)
        for (const name of other.uses) {
          const owner = owners.get(name);
          if (owner !== undefined && rows[owner].file === file)
            exposed.add(name);
        }
    const body = [
      ...[...originalImports, ...dependencies].map(([from, specs]) =>
        t.importDeclaration([...specs.values()], t.stringLiteral(from)),
      ),
      ...items.map((r) => r.node),
    ];
    if (exposed.size)
      body.push(
        t.exportNamedDeclaration(
          null,
          [...exposed].map((name) =>
            t.exportSpecifier(
              t.identifier(canonical(name)),
              t.identifier(canonical(name)),
            ),
          ),
        ),
      );
    const { code } = await formatSource(t.file(t.program(body)));
    const target = path.join(root, "src", file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, code);
    written.push("/src/" + file);
  }
  const reachable = new Set();
  function reach(file) {
    if (reachable.has(file)) return;
    reachable.add(file);
    for (const row of groups.get(file) ?? [])
      for (const id of row.deps) reach(rows[id].file);
  }
  reach("app/session.js");
  const orphans = [...groups.keys()].filter((file) => !reachable.has(file));
  const entryImports = [
    "/src/input/no-zoom.js",
    "/src/runtime/require-shim.js",
    ...orphans.map((file) => "/src/" + file),
    "/src/app/session.js",
  ];
  await fs.writeFile(
    filename,
    "// Application entry point. Feature logic lives in the imported modules.\n" +
      entryImports
        .map((from) => "import " + JSON.stringify(from) + ";")
        .join("\n") +
      "\n",
  );
  report.generatedFiles = written;
  report.entry = "src/game/main.js";
  await fs.writeFile(
    path.join(root, "evidence/source-layout.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  return report;
}
if (process.argv[1] === import.meta.filename) {
  const report = await organizeSource(root, {
    planOnly: process.argv.includes("--plan"),
  });
  console.log(
    JSON.stringify(
      {
        modules: report.modules.map(({ file, lines }) => ({ file, lines })),
        cycles: report.cycles,
        cycleEdges: report.cycleEdges,
      },
      null,
      2,
    ),
  );
}
