import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import { constantName, planNames } from "../tools/layout/evidence-names.mjs";
const traverse = traverseModule.default ?? traverseModule;
const generate = generateModule.default ?? generateModule;

function renameSource(source, file) {
  const ast = parse(source, { sourceType: "module" });
  const planned = planNames(ast);
  for (const [binding, target] of planned) {
    for (const ref of binding.referencePaths) ref.node.name = target;
    binding.identifier.name = target;
  }
  const published = new Map(
    [...planned].map(([binding, target]) => [
      binding.identifier.name,
      target,
    ]),
  );
  for (const node of ast.program.body)
    if (node.type === "ExportNamedDeclaration" && !node.source)
      for (const spec of node.specifiers)
        if (published.has(spec.local.name)) {
          spec.exported = { type: "Identifier", name: spec.local.name };
          spec.local = { type: "Identifier", name: spec.local.name };
        }
  return { code: generate(ast).code, planned, file };
}

test("A CSS constant is named after the selector it styles", () => {
  assert.equal(
    constantName("\n#bigmap{position:fixed;z-index:31;display:none}"),
    "BIGMAP_STYLE",
  );
  assert.equal(
    constantName("#jxbattle{position:relative;top:0}"),
    "JXBATTLE_STYLE",
  );
});

test("An asset path is named after the directory or file it points at", () => {
  assert.equal(constantName("/assets/ui/orig/minimap/"), "UI_ORIG_MINIMAP_BASE");
  assert.equal(
    constantName("/assets/ui/page3/hc/starmap.webp"),
    "UI_PAGE3_HC_STARMAP_PATH",
  );
  assert.equal(constantName("assets/audio/"), "AUDIO_BASE");
});

test("Unrelated constants, selectors and text are left unnamed", () => {
  for (const value of [
    "Sứ giả môn phái",
    "",
    "#ffffff",
    "linear-gradient(180deg,#FFF4C6 0%,#F7D67E 100%)",
    '"Noto Serif", Georgia, serif',
    "button, input, select, textarea",
    "#ifdef USE_MAP\n\tvec4 sampled = texture(uJxMap);",
  ])
    assert.equal(constantName(value), null, value);
});

test("Only minified module bindings holding a nameable constant are planned", () => {
  const ast = parse(
    'var wl = "/assets/ui/orig/minimap/";var Y9 = "\\n#jxchat{position:fixed}";var already = "/assets/ui/orig/minimap/";var used = 1;function f(){}',
    { sourceType: "module" },
  );
  let program;
  traverse(ast, { Program(p) { program = p; } });
  const planned = [...planNames(ast)].map(([binding, target]) => [
    binding.identifier.name,
    target,
  ]);
  assert.deepEqual(planned.sort(), [
    ["Y9", "JXCHAT_STYLE"],
    ["wl", "UI_ORIG_MINIMAP_BASE"],
  ]);
  assert.ok(program.scope.hasBinding("already"));
});

test("A rename publishes the readable export name, not the minified alias", () => {
  const { code } = renameSource(
    'var Wl = "/assets/ui/orig/minimap/";function createAreaMap(){return Wl}export { Wl, createAreaMap };',
  );
  assert.match(code, /UI_ORIG_MINIMAP_BASE/);
  assert.doesNotMatch(code, /\bWl\b/);
  assert.match(code, /export \{ UI_ORIG_MINIMAP_BASE, createAreaMap \}/);
});

test("Two constants that would share a name are left alone", () => {
  const ast = parse(
    'var a1 = "/assets/ui/orig/minimap/";var b1 = "/assets/ui/orig/minimap/";',
    { sourceType: "module" },
  );
  const planned = [...planNames(ast)];
  assert.equal(planned.length, 1);
});
