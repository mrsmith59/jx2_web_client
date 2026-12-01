// Conservative syntax recovery. Never executes application expressions.
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
const traverse = traverseModule.default ?? traverseModule;
export const UNKNOWN = Symbol("unknown");
export function constantValue(node) {
  if (t.isTemplateLiteral(node) && !node.expressions.length)
    return node.quasis[0].value.cooked;
  if (
    t.isNumericLiteral(node) ||
    t.isStringLiteral(node) ||
    t.isBooleanLiteral(node) ||
    t.isNullLiteral(node)
  )
    return node.value ?? null;
  if (t.isUnaryExpression(node)) {
    const value = constantValue(node.argument);
    if (value === UNKNOWN) return UNKNOWN;
    if (node.operator === "-") return -value;
    if (node.operator === "+") return +value;
    if (node.operator === "!") return !value;
    if (node.operator === "~") return ~value;
  }
  if (t.isBinaryExpression(node)) {
    const a = constantValue(node.left),
      b = constantValue(node.right);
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
      case "**":
        return a ** b;
      case "<<":
        return a << b;
      case ">>":
        return a >> b;
      case ">>>":
        return a >>> b;
      case "&":
        return a & b;
      case "|":
        return a | b;
      case "^":
        return a ^ b;
    }
  }
  return UNKNOWN;
}
export function batchRename(ast, entries) {
  // Bindings are resolved before any spelling changes, including shadowed bindings.
  const changes = [],
    shorthand = new Set();
  traverse(ast, {
    Identifier(p) {
      if (
        p.key === "label" &&
        (p.parentPath.isLabeledStatement() ||
          p.parentPath.isBreakStatement() ||
          p.parentPath.isContinueStatement())
      )
        return;
      if (!p.isReferencedIdentifier() && !p.isBindingIdentifier()) return;
      if (p.parentPath.isExportSpecifier() && p.key === "exported") return;
      if (p.parentPath.isImportSpecifier() && p.key === "imported") return;
      const name = entries.get(p.scope.getBinding(p.node.name));
      if (!name) return;
      if (
        p.parentPath.isObjectProperty() &&
        p.parent.shorthand &&
        p.key === "value"
      )
        shorthand.add(p.parent);
      changes.push([p.node, name]);
    },
  });
  for (const property of shorthand) {
    property.key = t.cloneNode(property.key);
    property.shorthand = false;
  }
  for (const [node, name] of changes) node.name = name;
}
function proxyProperties(binding) {
  if (
    !binding?.constant ||
    !binding.path.isVariableDeclarator() ||
    !t.isObjectExpression(binding.path.node.init)
  )
    return null;
  if (
    !binding.referencePaths.every(
      (r) =>
        r.parentPath.isMemberExpression() &&
        r.key === "object" &&
        !r.parentPath.parentPath.isAssignmentExpression() &&
        !r.parentPath.parentPath.isUpdateExpression() &&
        !r.parentPath.parentPath.isUnaryExpression({ operator: "delete" }),
    )
  )
    return null;
  const props = binding.path.node.init.properties,
    seen = new Set();
  for (const prop of props) {
    if (!t.isObjectProperty(prop) || prop.computed || prop.method) return null;
    const key = prop.key.name ?? prop.key.value;
    if (key === "__proto__" || seen.has(key)) return null;
    seen.add(key);
    if (constantValue(prop.value) !== UNKNOWN) continue;
    const fn = prop.value;
    if (
      !t.isFunctionExpression(fn) ||
      fn.async ||
      fn.generator ||
      !fn.params.every((p) => t.isIdentifier(p)) ||
      fn.body.body.length !== 1 ||
      !t.isReturnStatement(fn.body.body[0])
    )
      return null;
    const result = fn.body.body[0].argument,
      params = fn.params.map((p) => p.name);
    if (
      t.isBinaryExpression(result) &&
      params.length === 2 &&
      t.isIdentifier(result.left, { name: params[0] }) &&
      t.isIdentifier(result.right, { name: params[1] })
    )
      continue;
    if (
      t.isCallExpression(result) &&
      params.length &&
      t.isIdentifier(result.callee, { name: params[0] }) &&
      result.arguments.length === params.length - 1 &&
      result.arguments.every((a, i) =>
        t.isIdentifier(a, { name: params[i + 1] }),
      )
    )
      continue;
    return null;
  }
  if (
    !binding.referencePaths.every((r) => {
      const member = r.parent;
      const key = member.computed
        ? t.isStringLiteral(member.property) ||
          t.isNumericLiteral(member.property)
          ? String(member.property.value)
          : null
        : member.property.name;
      return key !== null && seen.has(key);
    })
  )
    return null;
  return props;
}
export function simplifySyntax(ast) {
  const counts = {
    constants: 0,
    properties: 0,
    statements: 0,
    conditionals: 0,
    wrappers: 0,
  };
  // Fold arithmetic/string fragments only when every operand is a literal.
  traverse(ast, {
    "BinaryExpression|UnaryExpression": {
      exit(p) {
        if (
          t.isBinaryExpression(p.node) &&
          ["<", ">"].includes(p.node.operator) &&
          t.isUnaryExpression(p.node.left, { operator: "typeof" }) &&
          t.isStringLiteral(p.node.right, { value: "u" })
        ) {
          p.node.operator = p.node.operator === "<" ? "!==" : "===";
          p.node.right = t.stringLiteral("undefined");
          counts.constants++;
          return;
        }
        const value = constantValue(p.node);
        if (
          value === UNKNOWN ||
          (typeof value === "number" &&
            (!Number.isFinite(value) || Object.is(value, -0)))
        )
          return;
        const replacement = t.valueToNode(value);
        // Negative numeric literals are printed as unary expressions; don't revisit.
        p.replaceWith(replacement);
        p.skip();
        counts.constants++;
      },
    },
  });
  // Inline proven constant object-property indirections and eager operator/call wrappers.
  traverse(ast, {
    CallExpression: {
      exit(p) {
        const callee = p.get("callee");
        if (
          !callee.isMemberExpression() ||
          !callee.get("object").isIdentifier()
        )
          return;
        const binding = callee.scope.getBinding(callee.node.object.name);
        const key = callee.node.computed
          ? callee.node.property.value
          : callee.node.property.name;
        if (typeof key !== "string") return;
        const props = proxyProperties(binding);
        if (!props) return;
        const property = props.find((x) => (x.key.name ?? x.key.value) === key);
        const fn = property?.value;
        if (
          !t.isFunctionExpression(fn) ||
          fn.async ||
          fn.generator ||
          !fn.params.every((x) => t.isIdentifier(x)) ||
          fn.body.body.length !== 1 ||
          !t.isReturnStatement(fn.body.body[0]) ||
          p.node.arguments.length !== fn.params.length ||
          p.node.arguments.some((x) => t.isSpreadElement(x))
        )
          return;
        const result = fn.body.body[0].argument;
        const ordered = fn.params.map((x) => x.name);
        if (
          t.isBinaryExpression(result) &&
          ordered.length === 2 &&
          t.isIdentifier(result.left, { name: ordered[0] }) &&
          t.isIdentifier(result.right, { name: ordered[1] })
        ) {
          p.replaceWith(
            t.binaryExpression(result.operator, ...p.node.arguments),
          );
          counts.wrappers++;
          return;
        }
        if (
          t.isCallExpression(result) &&
          ordered.length &&
          t.isIdentifier(result.callee, { name: ordered[0] }) &&
          result.arguments.length === ordered.length - 1 &&
          result.arguments.every((x, i) =>
            t.isIdentifier(x, { name: ordered[i + 1] }),
          )
        ) {
          let [fnArg, ...args] = p.node.arguments;
          if (
            t.isMemberExpression(fnArg) ||
            t.isOptionalMemberExpression(fnArg) ||
            t.isIdentifier(fnArg, { name: "eval" })
          )
            fnArg = t.sequenceExpression([t.numericLiteral(0), fnArg]);
          p.replaceWith(t.callExpression(fnArg, args));
          counts.wrappers++;
        }
      },
    },
    MemberExpression: {
      exit(p) {
        if (t.isIdentifier(p.node.object)) {
          const props = proxyProperties(p.scope.getBinding(p.node.object.name));
          const key = p.node.computed
            ? p.node.property.value
            : p.node.property.name;
          const prop = props?.find((x) => (x.key.name ?? x.key.value) === key);
          const value = prop && constantValue(prop.value);
          if (
            prop &&
            value !== UNKNOWN &&
            !(p.parentPath.isCallExpression() && p.key === "callee")
          ) {
            p.replaceWith(t.valueToNode(value));
            counts.properties++;
            return;
          }
        }
        if (
          p.node.computed &&
          t.isStringLiteral(p.node.property) &&
          t.isValidIdentifier(p.node.property.value, false)
        ) {
          p.node.computed = false;
          p.node.property = t.identifier(p.node.property.value);
          counts.properties++;
        }
      },
    },
  });
  function effectStatements(node) {
    if (t.isSequenceExpression(node))
      return node.expressions.flatMap(effectStatements);
    if (t.isConditionalExpression(node)) {
      counts.conditionals++;
      return [
        t.ifStatement(
          node.test,
          t.blockStatement(effectStatements(node.consequent)),
          t.blockStatement(effectStatements(node.alternate)),
        ),
      ];
    }
    if (t.isLogicalExpression(node) && ["&&", "||"].includes(node.operator)) {
      counts.conditionals++;
      return [
        t.ifStatement(
          node.operator === "&&"
            ? node.left
            : t.unaryExpression("!", node.left),
          t.blockStatement(effectStatements(node.right)),
        ),
      ];
    }
    return [t.expressionStatement(node)];
  }
  traverse(ast, {
    ExpressionStatement: {
      exit(p) {
        if (!(
          p.parentPath.isProgram() ||
          p.parentPath.isBlockStatement() ||
          p.parentPath.isSwitchCase()
        ))
          return;
        if (
          !t.isSequenceExpression(p.node.expression) &&
          !t.isConditionalExpression(p.node.expression) &&
          !t.isLogicalExpression(p.node.expression)
        )
          return;
        const nodes = effectStatements(p.node.expression);
        counts.statements += nodes.length;
        // String expression at program/function start can become a directive after printing.
        if (
          nodes.some(
            (n) =>
              t.isExpressionStatement(n) && t.isStringLiteral(n.expression),
          )
        )
          return;
        p.replaceWithMultiple(nodes);
        p.skip();
      },
    },
    "ReturnStatement|ThrowStatement": {
      exit(p) {
        const arg = p.node.argument;
        if (
          !t.isSequenceExpression(arg) ||
          !(p.parentPath.isBlockStatement() || p.parentPath.isSwitchCase())
        )
          return;
        const prefix = arg.expressions.slice(0, -1).flatMap(effectStatements);
        p.node.argument = arg.expressions.at(-1);
        p.insertBefore(prefix);
        counts.statements += prefix.length;
      },
    },
    IfStatement: {
      exit(p) {
        if (
          !t.isSequenceExpression(p.node.test) ||
          !(p.parentPath.isBlockStatement() || p.parentPath.isProgram())
        )
          return;
        const expressions = p.node.test.expressions;
        p.node.test = expressions.at(-1);
        const prefix = expressions.slice(0, -1).flatMap(effectStatements);
        p.insertBefore(prefix);
        counts.statements += prefix.length;
      },
    },
    ArrowFunctionExpression: {
      exit(p) {
        if (!t.isSequenceExpression(p.node.body)) return;
        const expressions = p.node.body.expressions;
        p.node.body = t.blockStatement([
          ...expressions.slice(0, -1).flatMap(effectStatements),
          t.returnStatement(expressions.at(-1)),
        ]);
        counts.statements += expressions.length;
      },
    },
  });
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
    },
  });
  traverse(ast, {
    VariableDeclarator(p) {
      if (!t.isIdentifier(p.node.id) || !t.isObjectExpression(p.node.init))
        return;
      const binding = p.scope.getBinding(p.node.id.name);
      if (binding?.constant && !binding.referenced && proxyProperties(binding))
        p.remove();
    },
  });
  return counts;
}
