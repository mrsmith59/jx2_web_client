import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import prettier from "prettier";
const traverse = traverseModule.default ?? traverseModule;
const generate = generateModule.default ?? generateModule;
// Work on complete escape tokens so a literal \\uXXXX stays a literal string.
export function readableTemplateRaw(raw) {
  return raw.replace(
    /\\(?:u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g,
    (token) => {
      const match =
        /^\\(?:u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2}))$/.exec(
          token,
        );
      if (!match) return token;
      const code = Number.parseInt(match[1] ?? match[2] ?? match[3], 16);
      // Keep control characters, line separators and lone surrogates explicit.
      if (
        code < 0xa0 ||
        code === 0x2028 ||
        code === 0x2029 ||
        code > 0x10ffff ||
        (code >= 0xd800 && code <= 0xdfff)
      )
        return token;
      return String.fromCodePoint(code);
    },
  );
}
export function normalizeSourceText(ast) {
  let strings = 0,
    templates = 0;
  traverse(ast, {
    StringLiteral(p) {
      if (p.node.extra?.raw && /\\[ux]/.test(p.node.extra.raw)) strings++;
      delete p.node.extra;
    },
    TemplateLiteral(p) {
      // Tagged templates can observe .raw; preserve their raw value byte for byte.
      if (p.parentPath.isTaggedTemplateExpression()) return;
      for (const quasi of p.node.quasis) {
        const before = quasi.value.raw;
        quasi.value.raw = readableTemplateRaw(before);
        if (before !== quasi.value.raw) templates++;
      }
    },
  });
  return { strings, templates };
}
export async function formatSource(ast) {
  const normalized = normalizeSourceText(ast);
  const code = await prettier.format(
    generate(ast, { comments: true, jsescOption: { minimal: true } }).code,
    { parser: "babel" },
  );
  return { code, normalized };
}
