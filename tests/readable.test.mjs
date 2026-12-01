import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { parse } from "@babel/parser";
import generateModule from "@babel/generator";
import traverseModule from "@babel/traverse";
import { simplifySyntax, batchRename } from "../tools/readable-ast.mjs";
import { extractModule, closedBindings } from "../tools/split-readable.mjs";
const generate = generateModule.default ?? generateModule,
  traverse = traverseModule.default ?? traverseModule;
function transform(code) {
  const ast = parse(code, {
    sourceType: "module",
    allowReturnOutsideFunction: true,
  });
  simplifySyntax(ast);
  return generate(ast).code;
}
function run(code) {
  return JSON.stringify(vm.runInNewContext(`(()=>{"use strict";${code}})()`));
}
test("Control recovery preserves evaluation order, short circuit and return/throw values", () => {
  const code = `let log=[];const push=x=>(log.push(x),x);function f(a){if((push('before'),a))return(push('first'),push('last'));throw(push('throw'),new Error('x'));} for(const value of [0,1])try{push(f(value));}catch(e){push(e.message);} const result=(push(1),0&&push(2),1||push(3),true?push(4):push(5),false?push(6):push(7));true?push(8):push(9);return [log,result];`;
  const recovered = transform(code);
  assert.equal(run(recovered), run(code));
  assert.match(recovered, /if \(true\)/);
});
test("Wrapper recovery preserves unbound calls and refuses mutated, escaping, duplicate-key objects", () => {
  for (const code of [
    `let o={x:3,f(){return this?.x??null}};let p={run:function(f,a){return f(a)},add:function(a,b){return a+b},name:'prefix'};return [p.run(o.f,2),p.add(1,2),p.name];`,
    `let p={f:function(a,b){return a+b}};p.f=(a,b)=>a-b;return p.f(5,2);`,
    `let p={f:function(a,b){return a+b},f:function(a,b){return a-b}};return p.f(5,2);`,
    `let p={f:function(a,b){return a+b}};function change(x){x.f=(a,b)=>a-b;}change(p);return p.f(5,2);`,
    `let p={f:function(a,b){return a+b},g:function(){this.f=(a,b)=>a-b;}};p.g();return p.f(5,2);`,
  ])
    assert.equal(run(transform(code)), run(code));
});
test("Batch rename preserves shorthand property names, exported API and shadowed bindings", () => {
  const ast = parse(
    `const x=3;function f(x){return {x};}const obj={x};export {x as a};`,
    { sourceType: "module" },
  );
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  batchRename(ast, new Map([[program.scope.getBinding("x"), "count"]]));
  const code = generate(ast).code;
  assert.match(code, /x: count/);
  assert.match(code, /return \{\s*x\s*\}/);
  assert.match(code, /count as a/);
});
test("Extraction preserves owning initializers and rejects undeclared closure dependencies", () => {
  const ast = parse(
    `let outside=null;try{outside=1}catch{};let part={};part.ready=true;function read(){return part.ready}function other(){return outside}`,
    { sourceType: "module" },
  );
  const result = extractModule(ast, ["part", "read"], "./part.js");
  const code = generate(result.ast).code;
  assert.match(code, /part.ready = true/);
  assert.doesNotMatch(code, /outside/);
  const dependent = parse(`const a=2;function b(){return a}`, {
    sourceType: "module",
  });
  assert.throws(
    () => extractModule(dependent, ["b"], "./b.js"),
    /depends on retained a/,
  );
});

test("Renaming locals never renames labels or object-pattern keys", () => {
  const code = `function f(obj){let t=3;const {value:v}=obj;t:{for(let x=0;x<2;x++){if(x)break t;}}return {t,v};}`;
  const ast = parse(code, { sourceType: "module" });
  let scope;
  traverse(ast, {
    FunctionDeclaration(p) {
      scope = p.scope;
    },
  });
  batchRename(
    ast,
    new Map([
      [scope.getBinding("t"), "count"],
      [scope.getBinding("v"), "value"],
    ]),
  );
  const result = generate(ast).code;
  assert.doesNotThrow(() => parse(result, { sourceType: "module" }));
  assert.match(result, /break t/);
  assert.match(result, /t:/);
  assert.equal(
    run(code + "return f({value:9})"),
    run(result + "return f({value:9})"),
  );
});

test("Dependency closure includes logical assignment caches and write-only state", () => {
  const ast = parse(
    "let cache=null;const load=()=>cache||=Promise.resolve(1);",
    { sourceType: "module" },
  );
  const names = closedBindings(ast, ["load"]);
  assert.deepEqual(names, ["cache", "load"]);
  const result = extractModule(ast, names, "./loader.js");
  assert.match(generate(result.ast).code, /let cache/);
});

test("Mutable module state moves with its external writer functions", () => {
  const ast = parse(
    "let state=[];function setState(value){state=value}function reset(){state=[]}function getState(){return state}",
    { sourceType: "module" },
  );
  const names = closedBindings(ast, ["setState"]);
  assert.deepEqual(names, ["state", "setState", "reset"]);
  const result = extractModule(ast, names, "./state.js");
  assert.match(generate(result.ast).code, /function reset/);
  assert.match(generate(ast).code, /import \{ state \}/);
});
