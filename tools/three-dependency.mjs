import * as three from "three";
import * as t from "@babel/types";
import { extractModule, topLevelNames } from "./split-readable.mjs";

export function rewriteThreeImports(ast, source) {
  const result = [];
  for (const node of ast.program.body) {
    if (!t.isImportDeclaration(node) || node.source.value !== source) {
      result.push(node);
      continue;
    }
    const named = [];
    for (const spec of node.specifiers) {
      if (!t.isImportSpecifier(spec)) throw Error("Unexpected Three import");
      if (spec.imported.name === "THREE") {
        result.push(
          t.importDeclaration(
            [t.importNamespaceSpecifier(t.cloneNode(spec.local))],
            t.stringLiteral("three"),
          ),
        );
      } else {
        if (!Object.hasOwn(three, spec.imported.name))
          throw Error("Three package has no export " + spec.imported.name);
        named.push(spec);
      }
    }
    if (named.length)
      result.push(t.importDeclaration(named, t.stringLiteral("three")));
  }
  ast.program.body = result;
}

export function externalizeThree(ast) {
  const all = topLevelNames(ast),
    start = all.indexOf("THREE"),
    end = all.indexOf("WebGLRenderer");
  if (start < 0 || end < start) throw Error("Three.js boundary missing");
  const result = extractModule(
    ast,
    ["defineProperty", "defineExports", ...all.slice(start, end + 1)],
    "three",
  );
  rewriteThreeImports(ast, "three");
  return {
    package: "three",
    version: "0." + three.REVISION + ".0",
    exports: result.exports,
  };
}
