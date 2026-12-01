import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "@babel/parser";
import generateModule from "@babel/generator";
import { decodeStrings } from "../tools/decode-strings.mjs";
const generate = generateModule.default ?? generateModule;
test("Static decoder resolves rotated arrays and aliases, respecting lexical scope", () => {
  const ast = parse(
    `
    function table(){let a=['map','111abc'];return(table=function(){return a},table());}
    function decode(i,n){let a=table();return(decode=function(e,o){return(e=e-10,a[e])},decode(i,n));}
    var alias=decode;
    (function(i,n){let t=decode,e=i();for(;;)try{if(parseInt(t(10))/1===n)break;e.push(e.shift());}catch{e.push(e.shift());}})(table,111);
    const direct=alias(11);
    function nested(){let local=alias;return object[local(11)];}
    function shadow(alias){return alias(11);}
  `,
    { sourceType: "module" },
  );
  const result = decodeStrings(ast),
    code = generate(ast).code;
  assert.equal(result.replaced, 2);
  assert.equal(result.tables[0].solved, true);
  assert.match(code, /const direct = "map"/);
  assert.match(code, /return object\.map/);
  assert.match(code, /return alias\(11\)/);
});
test("Unknown checksum leaves the obfuscation untouched", () => {
  const ast = parse(
    `function a(){let x=['test'];return x;}function b(i){let x=a();return(b=function(i){return(i=i-10,x[i])},b(i));}let value=b(10);`,
    { sourceType: "module" },
  );
  assert.equal(decodeStrings(ast).replaced, 0);
});

test("Every recovered RC4 string matches the shipped decoder, with no decoder/rotation left", async () => {
  const { readFile } = await import("node:fs/promises");
  const vm = await import("node:vm");
  const source = await readFile(
    new URL("../public/dist/c-H7GKB7JN.js", import.meta.url),
    "utf8",
  );
  const original = parse(source, { sourceType: "module" });
  const t = await import("@babel/types");
  const traverseModule = await import("@babel/traverse");
  const traverse = traverseModule.default.default ?? traverseModule.default;
  const declarations = original.program.body.filter(
    (n) => t.isFunctionDeclaration(n) && ["Fd", "Gi"].includes(n.id.name),
  );
  const rotation = original.program.body.find(
    (n) =>
      t.isExpressionStatement(n) &&
      t.isCallExpression(n.expression) &&
      t.isIdentifier(n.expression.arguments[0], { name: "Fd" }),
  );
  assert.equal(declarations.length, 2);
  assert.ok(rotation);
  const decoder = vm.runInNewContext(
    `(()=>{${declarations.map((n) => generate(n).code).join("\n")}\n${generate(rotation).code};return Gi})()`,
    {},
    { timeout: 2000 },
  );
  const decoded = [];
  const ast = parse(source, { sourceType: "module" }),
    result = decodeStrings(ast, {
      onDecoded: (item) => {
        if (item.decoder === "Gi") decoded.push(item);
      },
    });
  const rc4 = result.tables.find((x) => x.decoder === "Gi");
  assert.equal(rc4.solved, true);
  assert.equal(rc4.replaced, 537);
  for (const item of decoded)
    assert.equal(item.value, decoder(item.index, item.key));
  assert.equal(decoded.length, 537);
  assert.equal(result.tables.length, 6);
  assert.ok(result.tables.every((x) => x.solved));
  assert.equal(result.removed.length, 6);
});
