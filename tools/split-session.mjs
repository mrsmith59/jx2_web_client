import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { formatSource } from "./source-format.mjs";
const traverse = traverseModule.default ?? traverseModule;
const groups = [
  ["startAssetHeartbeat", "session-lifecycle"],
  ["sendCommand", "command-actions"],
  ["renderHud", "hud-render"],
  ["castSkill", "combat-actions"],
  ["handleGameAction", "world-actions"],
  ["V7", "session-transport"],
  ["installHudEvents", "hud-events"],
  ["Yy", "movement-controls"],
  ["startWorld", "world-entry"],
];
export function splitSessionAst(ast, boundaries = groups) {
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  if (program.scope.hasBinding("runtime"))
    throw Error("Runtime context name collision");
  const owned = new Map(
    Object.entries(program.scope.bindings).filter(
      ([, b]) => b.kind !== "module",
    ),
  );
  traverse(ast, {
    Scope(p) {
      if (p.scope.hasOwnBinding("runtime"))
        throw Error("Nested runtime name collision");
    },
  });
  // Preserve identifier-call semantics: a function read from the context must
  // still receive undefined as this for an ordinary call in an ESM module.
  const properties = new Set();
  traverse(ast, {
    Identifier(p) {
      if (
        p.key === "label" ||
        (!p.isReferencedIdentifier() && !p.isBindingIdentifier())
      )
        return;
      const binding = p.scope.getBinding(p.node.name);
      if (!binding || owned.get(p.node.name) !== binding) return;
      if (
        (p.parentPath.isVariableDeclarator() ||
          p.parentPath.isFunctionDeclaration()) &&
        p.key === "id"
      )
        return;
      if (p.parentPath.isExportSpecifier()) return;
      const name = p.node.name;
      if (
        p.parentPath.isObjectProperty() &&
        p.parent.shorthand &&
        p.key === "value"
      ) {
        p.parent.key = t.cloneNode(p.parent.key);
        p.parent.shorthand = false;
      }
      let replacement = t.memberExpression(
        t.identifier("runtime"),
        t.identifier(name),
      );
      if (
        ((p.parentPath.isCallExpression() ||
          p.parentPath.isOptionalCallExpression()) &&
          p.key === "callee") ||
        (p.parentPath.isTaggedTemplateExpression() && p.key === "tag")
      )
        replacement = t.sequenceExpression([t.numericLiteral(0), replacement]);
      p.replaceWith(replacement);
      p.skip();
      properties.add(name);
    },
  });
  const functions = new Map(),
    initializers = [],
    imports = ast.program.body.filter((n) => t.isImportDeclaration(n)),
    originalImports = new Map();
  for (const node of imports)
    for (const spec of node.specifiers)
      originalImports.set(spec.local.name, { source: node.source.value, spec });
  let current = boundaries[0][1];
  const anchors = new Map(boundaries),
    seen = new Set();
  for (const node of ast.program.body) {
    if (t.isImportDeclaration(node)) continue;
    if (t.isFunctionDeclaration(node)) {
      if (anchors.has(node.id.name)) {
        current = anchors.get(node.id.name);
        seen.add(node.id.name);
      }
      if (!functions.has(current)) functions.set(current, []);
      functions.get(current).push(node);
    } else if (t.isVariableDeclaration(node)) {
      if (
        node.kind !== "var" ||
        node.declarations.some((d) => !t.isIdentifier(d.id))
      )
        throw Error("Session split requires plain var bindings");
      for (const decl of node.declarations)
        initializers.push(
          t.expressionStatement(
            t.assignmentExpression(
              "=",
              t.memberExpression(
                t.identifier("runtime"),
                t.identifier(decl.id.name),
              ),
              decl.init ?? t.unaryExpression("void", t.numericLiteral(0)),
            ),
          ),
        );
    } else initializers.push(node);
  }
  for (const [name] of boundaries)
    if (!seen.has(name)) throw Error("Missing session boundary " + name);
  function selectImports(body) {
    const file = t.file(t.program(body)),
      used = new Set();
    traverse(file, {
      ReferencedIdentifier(p) {
        if (
          !p.scope.getBinding(p.node.name) &&
          originalImports.has(p.node.name)
        )
          used.add(p.node.name);
      },
    });
    const groups = new Map();
    for (const name of used) {
      const { source, spec } = originalImports.get(name);
      if (!groups.has(source)) groups.set(source, []);
      groups.get(source).push(t.cloneNode(spec));
    }
    return [...groups].map(([source, specs]) =>
      t.importDeclaration(specs, t.stringLiteral(source)),
    );
  }
  const contextImport = () =>
    t.importDeclaration(
      [t.importSpecifier(t.identifier("runtime"), t.identifier("runtime"))],
      t.stringLiteral("/src/app/runtime-context.js"),
    );
  const modules = [...functions].map(([name, body]) => ({
    name,
    exports: body.map((n) => n.id.name),
    ast: t.file(
      t.program([
        contextImport(),
        ...selectImports(body),
        ...body,
        t.exportNamedDeclaration(
          null,
          body.map((n) =>
            t.exportSpecifier(t.identifier(n.id.name), t.identifier(n.id.name)),
          ),
        ),
      ]),
    ),
  }));
  const actionImports = modules.map((m) =>
    t.importDeclaration(
      m.exports.map((name) =>
        t.importSpecifier(t.identifier(name), t.identifier(name)),
      ),
      t.stringLiteral("/src/app/" + m.name + ".js"),
    ),
  );
  const register = t.expressionStatement(
    t.callExpression(
      t.memberExpression(t.identifier("Object"), t.identifier("assign")),
      [
        t.identifier("runtime"),
        t.objectExpression(
          modules
            .flatMap((m) => m.exports)
            .map((name) =>
              t.objectProperty(
                t.identifier(name),
                t.identifier(name),
                false,
                true,
              ),
            ),
        ),
      ],
    ),
  );
  const boot = t.functionDeclaration(
    t.identifier("bootSession"),
    [],
    t.blockStatement(initializers),
    false,
    true,
  );
  const core = t.file(
    t.program([
      contextImport(),
      ...selectImports([boot]),
      ...actionImports,
      register,
      boot,
      t.expressionStatement(
        t.awaitExpression(t.callExpression(t.identifier("bootSession"), [])),
      ),
    ]),
  );
  return { modules, core, properties: [...properties] };
}
export async function splitSession(root) {
  const file = path.join(root, "src/app/session.js"),
    result = splitSessionAst(
      parse(await fs.readFile(file, "utf8"), { sourceType: "module" }),
    ),
    written = [];
  for (const m of result.modules) {
    const name = "/src/app/" + m.name + ".js";
    await fs.writeFile(path.join(root, name), (await formatSource(m.ast)).code);
    written.push(name);
  }
  const context = "/src/app/runtime-context.js";
  await fs.writeFile(
    path.join(root, context),
    "// Shared state for the current game session. Controllers are registered before boot.\nexport const runtime = Object.create(null);\n",
  );
  written.push(context);
  await fs.writeFile(file, (await formatSource(result.core)).code);
  return {
    generatedFiles: written,
    controllers: result.modules.map((m) => ({
      name: m.name,
      exports: m.exports,
    })),
    properties: result.properties,
  };
}
if (process.argv[1] === import.meta.filename)
  console.log(
    JSON.stringify(
      await splitSession(path.resolve(import.meta.dirname, "..")),
      null,
      2,
    ),
  );
