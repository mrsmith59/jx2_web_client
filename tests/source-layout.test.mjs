import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFile } from "node:fs/promises";
import { parse } from "@babel/parser";
import generateModule from "@babel/generator";
import { formatSource, readableTemplateRaw } from "../tools/source-format.mjs";
import { splitStageAst } from "../tools/split-stage.mjs";
import { splitSessionAst } from "../tools/split-session.mjs";
const generate = generateModule.default ?? generateModule;
function executable(ast) {
  return generate({
    ...ast,
    program: {
      ...ast.program,
      body: ast.program.body
        .filter((n) => n.type !== "ImportDeclaration")
        .flatMap((n) =>
          n.type === "ExportNamedDeclaration"
            ? n.declaration
              ? [n.declaration]
              : []
            : [n],
        ),
    },
  }).code;
}
test("Vietnamese string/template literals print as Unicode without changing cooked values or tagged raw", async () => {
  const source =
    String.raw`const town='Giang T\xE2n';const text=\`c\u1ED5ng \${town} ch\u01B0a m\u1EDF\`;const raw=String.raw\`\u1ED5\`;const literal=\`\\u1ED5\`;globalThis.output={text,raw,literal};`
      .replaceAll("\\`", "`")
      .replaceAll("\\${", "${");
  const ast = parse(source, { sourceType: "module" }),
    { code } = await formatSource(ast);
  const a = {},
    b = {};
  vm.runInNewContext(source, a);
  vm.runInNewContext(code, b);
  assert.equal(JSON.stringify(a.output), JSON.stringify(b.output));
  assert.match(code, /cổng/);
  assert.match(code, /chưa mở/);
  assert.match(code, /Giang Tân/);
  assert.equal(readableTemplateRaw(String.raw`\\u1ED5`), String.raw`\\u1ED5`);
});
test("Stage method modules preserve super, self references, getters, async methods and descriptors", async () => {
  const source = `class Parent { constructor(x){this.x=x;} value(){return this.x;} get doubled(){return this.x*2;} } var GameStage=class Self extends Parent {constructor(x){super(x)} read(){return super.value()+1} get extra(){return super.doubled+1} async other(){return [this.read(),Self===this.constructor]} };`;
  const ast = parse(source, { sourceType: "module" }),
    modules = splitStageAst(ast, [
      ["read", "camera"],
      ["other", "movement"],
    ]);
  const helper = await readFile(
    new URL("../src/engine/stage/install-methods.js", import.meta.url),
    "utf8",
  );
  const generated =
    helper.replace("export function", "function") +
    "\n" +
    modules.map((m) => executable(m.ast)).join("\n") +
    "\n" +
    executable(ast);
  const probe = `(async()=>{let instance=new GameStage(7);return [await instance.other(),instance.extra,Object.keys(GameStage.prototype),Object.getOwnPropertyDescriptor(GameStage.prototype,'read').enumerable]})()`;
  const a = await vm.runInNewContext(source + probe),
    b = await vm.runInNewContext(generated + probe);
  assert.equal(JSON.stringify(a), JSON.stringify(b));
});
test("Session controllers share state, keep ordinary-call this and original initialization order", async () => {
  const source = `var events=[];var count=0;var left=1;var right=2;function inc(step){[left,right]=[right,left];count+=step;events.push(count);return this}function run(){const receiver=inc(2);return {count,left,right,unbound:receiver===undefined,events}}var output=run();globalThis.result=output;`;
  const ast = parse(source, { sourceType: "module" }),
    split = splitSessionAst(ast, [
      ["inc", "commands"],
      ["run", "world-entry"],
    ]);
  const generated =
    "const runtime=Object.create(null);\n" +
    split.modules.map((m) => executable(m.ast)).join("\n") +
    "\n" +
    executable(split.core);
  const a = {},
    b = {};
  vm.runInNewContext('"use strict";' + source, a);
  await vm.runInNewContext('(async()=>{"use strict";' + generated + "})()", b);
  assert.equal(JSON.stringify(a.result), JSON.stringify(b.result));
});
