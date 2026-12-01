import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
const traverse = traverseModule.default ?? traverseModule;
export function splitDeclarations(ast) {
  const result = [];
  for (const node of ast.program.body) {
    if (t.isVariableDeclaration(node) && node.declarations.length > 1)
      for (const decl of node.declarations)
        result.push(t.variableDeclaration(node.kind, [decl]));
    else result.push(node);
  }
  ast.program.body = result;
}
export function topLevelNames(ast) {
  return [
    ...new Set(
      ast.program.body.flatMap((node) =>
        t.isVariableDeclaration(node)
          ? node.declarations.flatMap((d) =>
              Object.keys(t.getBindingIdentifiers(d.id)),
            )
          : t.isFunctionDeclaration(node) || t.isClassDeclaration(node)
            ? [node.id.name]
            : [],
      ),
    ),
  ];
}
export function extractModule(ast, names, from) {
  splitDeclarations(ast);
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  program.scope.crawl();
  const requested = new Set(names),
    selected = [],
    remaining = [];
  for (const node of ast.program.body) {
    const bound = t.isVariableDeclaration(node)
      ? node.declarations.flatMap((d) =>
          Object.keys(t.getBindingIdentifiers(d.id)),
        )
      : t.isFunctionDeclaration(node) || t.isClassDeclaration(node)
        ? [node.id.name]
        : [];
    if (bound.some((n) => requested.has(n))) selected.push(node);
    else remaining.push(node);
  }
  const found = new Set(
    selected.flatMap((node) =>
      t.isVariableDeclaration(node)
        ? node.declarations.flatMap((d) =>
            Object.keys(t.getBindingIdentifiers(d.id)),
          )
        : [node.id.name],
    ),
  );
  const missing = names.filter((n) => !found.has(n));
  if (missing.length)
    throw Error(`Incomplete extraction ${from}: ${missing.join(", ")}`);
  if ([...found].some((n) => !requested.has(n)))
    throw Error(
      `Extraction includes an unselected destructured binding ${from}`,
    );
  const selectedSet = new Set(selected);
  const within = (p) =>
    !!p.findParent((q) => selectedSet.has(q.node)) || selectedSet.has(p.node);
  const dependencies = new Map(),
    exports = [];
  // Preserve top-level effects between selected declarations (e.g. the namespace getters).
  const min = Math.min(...selected.map((n) => ast.program.body.indexOf(n))),
    max = Math.max(...selected.map((n) => ast.program.body.indexOf(n)));
  for (let i = min; i <= max; i++) {
    const node = ast.program.body[i];
    if (selectedSet.has(node) || t.isImportDeclaration(node)) continue;
    if (
      t.isVariableDeclaration(node) ||
      t.isFunctionDeclaration(node) ||
      t.isClassDeclaration(node)
    )
      continue;
    // Caller must select a contiguous subsystem; include its own initialization only.
    if (!t.isExportNamedDeclaration(node)) {
      let owned = false;
      const statement = program.get("body")[i];
      statement.traverse({
        Identifier(p) {
          if (
            (p.isReferencedIdentifier() || p.isBindingIdentifier()) &&
            requested.has(p.node.name) &&
            p.scope.getBinding(p.node.name)?.scope === program.scope
          )
            owned = true;
        },
      });
      if (owned) {
        selectedSet.add(node);
        selected.push(node);
      }
    }
  }
  for (const name of names) {
    const binding = program.scope.getBinding(name);
    if (!binding) throw Error("Missing selected binding " + name);
    if (binding.constantViolations.some((p) => !within(p)))
      throw Error("External binding write " + name);
    if (binding.referencePaths.some((p) => !within(p))) exports.push(name);
  }
  for (const node of selected) {
    const nodePath = program.get("body").find((p) => p.node === node);
    nodePath.traverse({
      Identifier(p) {
        if (!p.isReferencedIdentifier() && !p.isBindingIdentifier()) return;
        if (p.key === "label") return;
        const binding = p.scope.getBinding(p.node.name);
        if (
          !binding ||
          binding.scope !== program.scope ||
          requested.has(p.node.name)
        )
          return;
        if (
          !binding.path.isImportSpecifier() &&
          !binding.path.isImportDefaultSpecifier() &&
          !binding.path.isImportNamespaceSpecifier()
        )
          throw Error(`Extraction ${from} depends on retained ${p.node.name}`);
        const parent = binding.path.parent;
        let group = dependencies.get(parent.source.value);
        if (!group) dependencies.set(parent.source.value, (group = []));
        if (!group.some((s) => s.local.name === binding.identifier.name))
          group.push(t.cloneNode(binding.path.node));
      },
    });
  }
  const body = ast.program.body.filter((n) => selectedSet.has(n));
  const result = t.file(
    t.program([
      ...[...dependencies].map(([source, specifiers]) =>
        t.importDeclaration(specifiers, t.stringLiteral(source)),
      ),
      ...body,
      t.exportNamedDeclaration(
        null,
        exports.map((n) => t.exportSpecifier(t.identifier(n), t.identifier(n))),
      ),
    ]),
  );
  ast.program.body = [
    t.importDeclaration(
      exports.map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))),
      t.stringLiteral(from),
    ),
    ...ast.program.body.filter((n) => !selectedSet.has(n)),
  ];
  return { ast: result, exports, names };
}
export function closedBindings(ast, seeds) {
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  program.scope.crawl();
  const selected = new Set();
  function add(name) {
    if (selected.has(name)) return;
    const binding = program.scope.getBinding(name);
    if (!binding || binding.kind === "module") return;
    selected.add(name);
    // ESM import bindings cannot be assigned. Move all top-level writers along
    // with mutable state, then expose functions and live read bindings.
    for (const write of binding.constantViolations) {
      const owner = write.findParent(
        (p) =>
          (p.isFunctionDeclaration() && p.parentPath.isProgram()) ||
          (p.isVariableDeclarator() && p.parentPath.parentPath.isProgram()),
      );
      if (owner?.node.id?.name) add(owner.node.id.name);
    }
    binding.path.traverse({
      Identifier(p) {
        if (
          (!p.isReferencedIdentifier() && !p.isBindingIdentifier()) ||
          p.key === "label"
        )
          return;
        const b = p.scope.getBinding(p.node.name);
        if (b?.scope === program.scope && b.kind !== "module") add(p.node.name);
      },
    });
  }
  seeds.forEach(add);
  return topLevelNames(ast).filter((n) => selected.has(n));
}
