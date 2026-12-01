import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
const traverse = traverseModule.default ?? traverseModule;
export function stronglyConnected(nodes, edges) {
  let index = 0;
  const indices = new Map(),
    low = new Map(),
    stack = [],
    active = new Set(),
    components = [];
  function visit(v) {
    indices.set(v, index);
    low.set(v, index++);
    stack.push(v);
    active.add(v);
    for (const w of edges(v)) {
      if (!indices.has(w)) {
        visit(w);
        low.set(v, Math.min(low.get(v), low.get(w)));
      } else if (active.has(w))
        low.set(v, Math.min(low.get(v), indices.get(w)));
    }
    if (low.get(v) === indices.get(v)) {
      let w;
      const group = [];
      do {
        w = stack.pop();
        active.delete(w);
        group.push(w);
      } while (w !== v);
      components.push(group);
    }
  }
  for (const v of nodes) if (!indices.has(v)) visit(v);
  return components;
}
export function moduleGraph(ast) {
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  program.scope.crawl();
  const paths = program.get("body").filter((p) => !p.isImportDeclaration()),
    owners = new Map();
  const rows = paths.map((p, id) => {
    const names = p.isVariableDeclaration()
      ? p.node.declarations.flatMap((d) =>
          Object.keys(t.getBindingIdentifiers(d.id)),
        )
      : p.isFunctionDeclaration() || p.isClassDeclaration()
        ? [p.node.id.name]
        : [];
    names.forEach((name) => owners.set(name, id));
    return {
      id,
      path: p,
      node: p.node,
      names,
      lines: p.node.loc.end.line - p.node.loc.start.line + 1,
      deps: new Set(),
      writes: new Set(),
      uses: new Set(),
    };
  });
  for (const row of rows)
    row.path.traverse({
      Identifier(p) {
        if (
          p.key === "label" ||
          (!p.isReferencedIdentifier() && !p.isBindingIdentifier())
        )
          return;
        const binding = p.scope.getBinding(p.node.name),
          target = owners.get(p.node.name);
        if (binding?.scope === program.scope) {
          row.uses.add(p.node.name);
          if (target !== undefined && target !== row.id) row.deps.add(target);
        }
      },
    });
  for (const [name, id] of owners) {
    const binding = program.scope.getBinding(name);
    for (const write of binding?.constantViolations ?? []) {
      let owner = write;
      while (owner.parentPath && !owner.parentPath.isProgram())
        owner = owner.parentPath;
      const writer = paths.indexOf(owner);
      if (writer >= 0 && writer !== id) {
        rows[id].deps.add(writer);
        rows[writer].deps.add(id);
        rows[writer].writes.add(name);
      }
    }
  }
  const components = stronglyConnected(
    rows.map((r) => r.id),
    (id) => rows[id].deps,
  );
  return { program, rows, owners, components };
}
