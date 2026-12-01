import { promises as fs } from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { formatSource } from "./source-format.mjs";
import { stageGroups } from "./layout/stage-methods.mjs";
const traverse = traverseModule.default ?? traverseModule;
export function splitStageAst(ast, groups) {
  let program, klass;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    VariableDeclarator(p) {
      if (t.isIdentifier(p.node.id, { name: "GameStage" }))
        klass = p.get("init");
    },
  });
  if (!klass?.isClassExpression()) throw Error("GameStage class not found");
  if (klass.node.body.body.some((m) => !t.isClassMethod(m)))
    throw Error("Stage split refuses private fields and class fields");
  const self = klass.node.id?.name;
  if (self) klass.scope.rename(self, "StageClass");
  const anchors = new Map(groups),
    selected = new Map(),
    retained = [],
    used = new Set();
  let current;
  for (const method of klass.get("body.body")) {
    const key = method.node.key.name ?? method.node.key.value;
    if (method.node.kind === "constructor" || method.node.static) {
      retained.push(method.node);
      continue;
    }
    if (anchors.has(key)) {
      current = anchors.get(key);
      used.add(key);
    }
    if (!current) throw Error("No stage method group for " + key);
    if (!selected.has(current)) selected.set(current, []);
    selected.get(current).push(method);
  }
  for (const [key] of groups)
    if (!used.has(key)) throw Error("Missing stage anchor " + key);
  const modules = [];
  for (const [name, methods] of selected) {
    const imports = new Map();
    for (const method of methods)
      method.traverse({
        ReferencedIdentifier(p) {
          const binding = p.scope.getBinding(p.node.name);
          if (!binding || binding.scope !== program.scope) return;
          if (binding.kind !== "module")
            throw Error("Stage method depends on core state " + p.node.name);
          const declaration = binding.path.parent;
          if (!imports.has(declaration.source.value))
            imports.set(declaration.source.value, new Map());
          imports
            .get(declaration.source.value)
            .set(binding.identifier.name, t.cloneNode(binding.path.node));
        },
      });
    const objectMethods = methods.map((p) => {
      const m = p.node;
      let key = t.cloneNode(m.key),
        computed = m.computed;
      if (
        t.isStringLiteral(key) &&
        t.isValidIdentifier(key.value, false) &&
        !["constructor", "__proto__"].includes(key.value)
      ) {
        key = t.identifier(key.value);
        computed = false;
      }
      const method = t.objectMethod(
        m.kind === "method" ? "method" : m.kind,
        key,
        m.params,
        m.body,
        computed,
        m.generator,
        m.async,
      );
      method.leadingComments = m.leadingComments;
      return method;
    });
    const factory =
      "create" +
      name
        .split("-")
        .map((s) => s[0].toUpperCase() + s.slice(1))
        .join("") +
      "Methods";
    const module = t.file(
      t.program([
        ...[...imports].map(([source, specs]) =>
          t.importDeclaration([...specs.values()], t.stringLiteral(source)),
        ),
        t.exportNamedDeclaration(
          t.functionDeclaration(
            t.identifier(factory),
            [t.identifier("StageClass"), t.identifier("basePrototype")],
            t.blockStatement([
              t.variableDeclaration("const", [
                t.variableDeclarator(
                  t.identifier("methods"),
                  t.objectExpression(objectMethods),
                ),
              ]),
              t.expressionStatement(
                t.callExpression(
                  t.memberExpression(
                    t.identifier("Object"),
                    t.identifier("setPrototypeOf"),
                  ),
                  [t.identifier("methods"), t.identifier("basePrototype")],
                ),
              ),
              t.returnStatement(t.identifier("methods")),
            ]),
          ),
        ),
      ]),
    );
    modules.push({
      name,
      factory,
      ast: module,
      methods: methods.map((p) => p.node.key.name ?? p.node.key.value),
    });
  }
  klass.node.body.body = retained;
  // Moved methods retain their HomeObject through an object whose prototype is
  // the original superclass prototype. super calls therefore keep their target.
  const declaration = klass.parentPath.parentPath;
  const index = ast.program.body.indexOf(declaration.node);
  const installs = modules.map((m) =>
    t.expressionStatement(
      t.callExpression(t.identifier("installStageMethods"), [
        t.identifier("GameStage"),
        t.callExpression(t.identifier(m.factory), [
          t.identifier("GameStage"),
          t.callExpression(
            t.memberExpression(
              t.identifier("Object"),
              t.identifier("getPrototypeOf"),
            ),
            [
              t.memberExpression(
                t.identifier("GameStage"),
                t.identifier("prototype"),
              ),
            ],
          ),
        ]),
      ]),
    ),
  );
  ast.program.body.splice(index + 1, 0, ...installs);
  ast.program.body.unshift(
    ...modules.map((m) =>
      t.importDeclaration(
        [t.importSpecifier(t.identifier(m.factory), t.identifier(m.factory))],
        t.stringLiteral("/src/engine/stage/" + m.name + ".js"),
      ),
    ),
  );
  ast.program.body.unshift(
    t.importDeclaration(
      [
        t.importSpecifier(
          t.identifier("installStageMethods"),
          t.identifier("installStageMethods"),
        ),
      ],
      t.stringLiteral("/src/engine/stage/install-methods.js"),
    ),
  );
  // Drop core imports used only by the moved methods.
  program.scope.crawl();
  for (const p of program.get("body"))
    if (p.isImportDeclaration() && p.node.specifiers.length) {
      p.node.specifiers = p.node.specifiers.filter(
        (s) => program.scope.getBinding(s.local.name)?.referenced,
      );
      if (!p.node.specifiers.length) p.remove();
    }
  return modules;
}
export async function splitStage(root) {
  const filename = path.join(root, "src/engine/game-stage.js"),
    ast = parse(await fs.readFile(filename, "utf8"), { sourceType: "module" });
  const modules = splitStageAst(ast, stageGroups),
    written = [];
  for (const module of modules) {
    const file = "src/engine/stage/" + module.name + ".js";
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await fs.writeFile(
      path.join(root, file),
      (await formatSource(module.ast)).code,
    );
    written.push("/" + file);
  }
  const helper = "src/engine/stage/install-methods.js";
  await fs.writeFile(
    path.join(root, helper),
    `// Preserve class-method descriptors while composing the stage subsystems.\nexport function installStageMethods(StageClass, methods) {\n  const descriptors = Object.getOwnPropertyDescriptors(methods);\n  for (const descriptor of Object.values(descriptors)) descriptor.enumerable = false;\n  Object.defineProperties(StageClass.prototype, descriptors);\n}\n`,
  );
  written.push("/" + helper);
  await fs.writeFile(filename, (await formatSource(ast)).code);
  return {
    generatedFiles: written,
    groups: modules.map(({ name, methods }) => ({ name, methods })),
  };
}
if (process.argv[1] === import.meta.filename)
  console.log(
    JSON.stringify(
      await splitStage(path.resolve(import.meta.dirname, "..")),
      null,
      2,
    ),
  );
