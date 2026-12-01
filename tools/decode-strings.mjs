// Static evaluation of the observed plain string-array + rotate/checksum scheme.
// Never evals source or runs the application's bootstrap / decoder functions.
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { constantValue, UNKNOWN } from "./readable-ast.mjs";
const traverse = traverseModule.default ?? traverseModule;
function literal(node) {
  return constantValue(node);
}
function number(node) {
  const value = constantValue(node);
  return typeof value === "number" ? value : UNKNOWN;
}
// Reimplementation of the observed RC4 + custom-alphabet Base64 decoder.
// This evaluates data only; no function from the release is executed.
function rc4Decode(encoded, key) {
  const alphabet =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
  let bytes = "",
    state = 0,
    bits = 0;
  for (const char of encoded) {
    const value = alphabet.indexOf(char);
    if (value < 0) continue;
    state = bits % 4 ? state * 64 + value : value;
    if (bits++ % 4)
      bytes += String.fromCharCode(255 & (state >> ((-2 * bits) & 6)));
  }
  const input = decodeURIComponent(
    Array.from(
      bytes,
      (char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"),
    ).join(""),
  );
  const table = Array.from({ length: 256 }, (_, i) => i);
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + table[i] + key.charCodeAt(i % key.length)) % 256;
    [table[i], table[j]] = [table[j], table[i]];
  }
  let i = 0,
    result = "";
  j = 0;
  for (const char of input) {
    i = (i + 1) % 256;
    j = (j + table[i]) % 256;
    [table[i], table[j]] = [table[j], table[i]];
    result += String.fromCharCode(
      char.charCodeAt(0) ^ table[(table[i] + table[j]) % 256],
    );
  }
  return result;
}
export function decodeStrings(ast, { onDecoded } = {}) {
  const factories = new Map(),
    decoders = new Map(),
    rotations = [];
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  for (const child of program.get("body")) {
    if (!child.isFunctionDeclaration()) continue;
    const first = child.node.body.body[0];
    const declaration =
      t.isVariableDeclaration(first) && first.declarations.length === 1
        ? first.declarations[0]
        : null;
    if (
      t.isArrayExpression(declaration?.init) &&
      declaration.init.elements.length &&
      declaration.init.elements.every((n) => typeof literal(n) === "string")
    ) {
      factories.set(child.node.id.name, {
        path: child,
        values: declaration.init.elements.map(literal),
      });
    }
  }
  for (const child of program.get("body")) {
    if (!child.isFunctionDeclaration()) continue;
    const declaration = child.node.body.body[0]?.declarations?.[0];
    const init = declaration?.init;
    if (
      !t.isCallExpression(init) ||
      !t.isIdentifier(init.callee) ||
      !factories.has(init.callee.name) ||
      init.arguments.length
    )
      continue;
    let subtraction;
    let rc4 = false;
    child.traverse({
      StringLiteral(p) {
        if (
          p.node.value ===
          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/="
        )
          rc4 = true;
      },
    });
    child.traverse({
      AssignmentExpression(p) {
        const right = p.node.right;
        if (
          t.isBinaryExpression(right, { operator: "-" }) &&
          t.isIdentifier(right.left) &&
          t.isNumericLiteral(right.right)
        )
          subtraction = right.right.value;
      },
    });
    if (subtraction !== undefined) {
      const binding = program.scope.getBinding(child.node.id.name);
      decoders.set(binding, {
        name: child.node.id.name,
        path: child,
        factory: init.callee.name,
        offset: subtraction,
        ready: false,
        rc4,
      });
    }
  }
  function resolve(binding, visited = new Set()) {
    if (!binding || visited.has(binding)) return null;
    if (decoders.has(binding)) return decoders.get(binding);
    visited.add(binding);
    if (
      binding.constant &&
      binding.path.isVariableDeclarator() &&
      t.isIdentifier(binding.path.node.init)
    )
      return resolve(
        binding.path.scope.getBinding(binding.path.node.init.name),
        visited,
      );
    return null;
  }
  function checksum(node, aliases, values, decoder) {
    const n = number(node);
    if (n !== UNKNOWN) return n;
    if (t.isUnaryExpression(node) && node.operator === "-") {
      const x = checksum(node.argument, aliases, values, decoder);
      return x === UNKNOWN ? UNKNOWN : -x;
    }
    if (t.isBinaryExpression(node)) {
      const a = checksum(node.left, aliases, values, decoder),
        b = checksum(node.right, aliases, values, decoder);
      if (a === UNKNOWN || b === UNKNOWN) return UNKNOWN;
      switch (node.operator) {
        case "+":
          return a + b;
        case "-":
          return a - b;
        case "*":
          return a * b;
        case "/":
          return a / b;
        case "%":
          return a % b;
      }
    }
    if (
      t.isCallExpression(node) &&
      t.isIdentifier(node.callee, { name: "parseInt" }) &&
      node.arguments.length === 1
    ) {
      const call = node.arguments[0];
      if (
        t.isCallExpression(call) &&
        t.isIdentifier(call.callee) &&
        aliases.has(call.callee.name) &&
        call.arguments.length >= 1
      ) {
        const index = number(call.arguments[0]);
        if (index !== UNKNOWN) {
          let value = values[index - decoder.offset];
          if (decoder.rc4) {
            const key = literal(call.arguments[1]);
            if (typeof key !== "string") return UNKNOWN;
            try {
              value = rc4Decode(value, key);
            } catch {
              return NaN;
            }
          }
          return parseInt(value);
        }
      }
    }
    return UNKNOWN;
  }
  for (const child of program.get("body")) {
    if (!child.isExpressionStatement()) continue;
    const call = child.node.expression;
    if (
      !t.isCallExpression(call) ||
      !t.isFunctionExpression(call.callee) ||
      call.arguments.length !== 2 ||
      !t.isIdentifier(call.arguments[0]) ||
      number(call.arguments[1]) === UNKNOWN
    )
      continue;
    const factory = factories.get(call.arguments[0].name);
    if (!factory) continue;
    const decoder = [...decoders.values()].find(
      (d) => d.factory === call.arguments[0].name,
    );
    if (!decoder) continue;
    const aliases = new Set([decoder.name]);
    let check;
    child.traverse({
      VariableDeclarator(p) {
        if (
          t.isIdentifier(p.node.id) &&
          t.isIdentifier(p.node.init) &&
          aliases.has(p.node.init.name)
        )
          aliases.add(p.node.id.name);
      },
      IfStatement(p) {
        if (
          t.isBinaryExpression(p.node.test, { operator: "===" }) &&
          t.isIdentifier(p.node.test.right, {
            name: call.callee.params[1]?.name,
          })
        )
          check = p.node.test.left;
      },
    });
    if (!check) continue;
    const values = [...factory.values];
    let found = -1;
    for (let turns = 0; turns < values.length; turns++) {
      const value = checksum(check, aliases, values, decoder);
      if (value === UNKNOWN) break;
      if (value === number(call.arguments[1])) {
        found = turns;
        break;
      }
      values.push(values.shift());
    }
    if (found >= 0) {
      decoder.values = values;
      decoder.ready = true;
      rotations.push(child.node);
    }
  }
  let replaced = 0;
  const counts = {};
  traverse(ast, {
    CallExpression(p) {
      if (!t.isIdentifier(p.node.callee) || p.node.arguments.length < 1) return;
      const decoder = resolve(p.scope.getBinding(p.node.callee.name));
      if (!decoder?.ready) return;
      if (
        p.findParent(
          (a) =>
            a.node === decoder.path.node ||
            a.node === factories.get(decoder.factory).path.node ||
            rotations.includes(a.node),
        )
      )
        return;
      const index = number(p.node.arguments[0]);
      if (index === UNKNOWN) {
        const arg = p.node.arguments[0];
        if (
          t.isConditionalExpression(arg) &&
          number(arg.consequent) !== UNKNOWN &&
          number(arg.alternate) !== UNKNOWN
        ) {
          const call = (branch) =>
            t.callExpression(t.cloneNode(p.node.callee), [
              branch,
              ...p.node.arguments.slice(1).map((x) => t.cloneNode(x, true)),
            ]);
          p.replaceWith(
            t.conditionalExpression(
              arg.test,
              call(arg.consequent),
              call(arg.alternate),
            ),
          );
        }
        return;
      }
      if (!Number.isInteger(index)) return;
      let value = decoder.values[index - decoder.offset];
      if (decoder.rc4) {
        const key = literal(p.node.arguments[1]);
        if (typeof key !== "string") return;
        try {
          value = rc4Decode(value, key);
        } catch {
          return;
        }
      }
      if (
        p.node.arguments
          .slice(decoder.rc4 ? 2 : 1)
          .some((a) => constantValue(a) === UNKNOWN)
      )
        return;
      if (typeof value !== "string") return;
      onDecoded?.({
        decoder: decoder.name,
        index,
        key: decoder.rc4 ? literal(p.node.arguments[1]) : null,
        value,
      });
      p.replaceWith(t.stringLiteral(value));
      replaced++;
      counts[decoder.name] = (counts[decoder.name] ?? 0) + 1;
    },
  });
  traverse(ast, {
    MemberExpression(p) {
      if (
        p.node.computed &&
        t.isStringLiteral(p.node.property) &&
        t.isValidIdentifier(p.node.property.value, false)
      ) {
        p.node.computed = false;
        p.node.property = t.identifier(p.node.property.value);
      }
    },
    OptionalMemberExpression(p) {
      if (
        p.node.computed &&
        t.isStringLiteral(p.node.property) &&
        t.isValidIdentifier(p.node.property.value, false)
      ) {
        p.node.computed = false;
        p.node.property = t.identifier(p.node.property.value);
      }
    },
  });
  // Delete a solved decoder only if every remaining use is within its own
  // factory/rotation or a constant alias. Unknown/dynamic uses keep the group.
  program.scope.crawl();
  const refreshed = [...decoders.values()];
  decoders.clear();
  for (const decoder of refreshed)
    decoders.set(program.scope.getBinding(decoder.name), decoder);
  const removed = [];
  for (const decoder of decoders.values()) {
    if (!decoder.ready) continue;
    const aliases = [];
    traverse(ast, {
      Scope(p) {
        for (const binding of Object.values(p.scope.bindings)) {
          if (
            resolve(binding) === decoder &&
            binding.path.isVariableDeclarator()
          )
            aliases.push(binding.path);
        }
      },
    });
    const roots = [
      decoder.path,
      factories.get(decoder.factory).path,
      ...rotations
        .map((node) => program.get("body").find((p) => p.node === node))
        .filter(Boolean),
      ...aliases,
    ];
    const inside = (p) =>
      roots.some((root) => p === root || p.findParent((a) => a === root));
    const bindings = [
      program.scope.getBinding(decoder.name),
      program.scope.getBinding(decoder.factory),
      ...aliases.map((p) => p.scope.getBinding(p.node.id.name)),
    ].filter(Boolean);
    // resolve() uses binding identities; crawl refreshes references in-place.
    if (bindings.some((b) => b.referencePaths.some((p) => !inside(p))))
      continue;
    for (const alias of aliases) if (!alias.removed) alias.remove();
    // Remove only this decoder's rotation, not other groups' rotations.
    for (const node of rotations) {
      const call = node.expression;
      if (call.arguments[0]?.name !== decoder.factory) continue;
      program
        .get("body")
        .find((p) => p.node === node)
        ?.remove();
    }
    if (!decoder.path.removed) decoder.path.remove();
    const factory = factories.get(decoder.factory).path;
    if (!factory.removed) factory.remove();
    removed.push({
      decoder: decoder.name,
      factory: decoder.factory,
      aliases: aliases.length,
    });
  }
  return {
    removed,
    scheme: "static string-table rotation/checksum",
    tables: [...decoders.values()].map((d) => ({
      decoder: d.name,
      factory: d.factory,
      offset: d.offset,
      solved: d.ready,
      encoding: d.rc4 ? "rc4-custom-base64" : "plain",
      replaced: counts[d.name] ?? 0,
    })),
    replaced,
  };
}
