import { promises as fs } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import * as t from "@babel/types";
import prettier from "prettier";
import { modules, names, extractions } from "./recovery-config.mjs";
import { decodeStrings } from "./decode-strings.mjs";
import { simplifySyntax } from "./readable-ast.mjs";
import { recoverSymbols } from "./readable-symbols.mjs";
import {
  extractModule,
  splitDeclarations,
  topLevelNames,
  closedBindings,
} from "./split-readable.mjs";
import { relinkSource } from "./relink-source.mjs";
import { auditSource } from "./audit-source.mjs";
import { cleanupSourceLayout, finalizeSource } from "./finalize-source.mjs";

const traverse = traverseModule.default ?? traverseModule;
const generate = generateModule.default ?? generateModule;
const root = path.resolve(import.meta.dirname, "..");
const banner =
  "/*! Copyright (c) VoLam2US. All rights reserved. */\n// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.\n";
await cleanupSourceLayout(root);
const manifest = [];
const subsystems = [];
async function write(relative, code) {
  const target = path.join(root, "src", relative);
  await fs.mkdir(path.dirname(target), { recursive: true });
  const formatted = await prettier.format(code, {
    parser: relative.endsWith(".html") ? "html" : "babel",
  });
  await fs.writeFile(target, formatted);
}
for (const [file, output] of Object.entries(modules)) {
  const source = await fs.readFile(
    path.join(root, "public/dist", file),
    "utf8",
  );
  const ast = parse(source, { sourceType: "module" });
  const strings = decodeStrings(ast);
  traverse(ast, {
    Program(p) {
      for (const [before, after] of Object.entries(names[file] ?? {})) {
        if (!p.scope.hasOwnBinding(before))
          throw new Error(`Missing binding ${file}:${before}`);
        if (p.scope.hasOwnBinding(after))
          throw new Error(`Name collision ${file}:${after}`);
        p.scope.rename(before, after);
      }
    },
    StringLiteral(p) {
      delete p.node.extra;
      if (!p.node.value.startsWith("./")) return;
      const original = path.posix.basename(p.node.value);
      if (modules[original]) p.node.value = "/src/" + modules[original];
    },
  });
  console.log(`Recovering ${output}`);
  const syntax = simplifySyntax(ast);
  const recoveredSymbols = recoverSymbols(ast, output);
  splitDeclarations(ast);
  async function extract(relative, selected) {
    const result = extractModule(ast, selected, "/src/" + relative);
    await write(
      relative,
      banner +
        generate(result.ast, { comments: true, jsescOption: { minimal: true } })
          .code,
    );
    subsystems.push({
      path: "src/" + relative,
      bindings: selected,
      exports: result.exports,
    });
  }
  if (output === "engine/assets-renderer.js") {
    const all = topLevelNames(ast),
      start = all.indexOf("THREE"),
      end = all.indexOf("WebGLRenderer");
    if (start < 0 || end < start) throw Error("Three.js boundary missing");
    await extract("vendor/three-r186.js", [
      "defineProperty",
      "defineExports",
      ...all.slice(start, end + 1),
    ]);
    const textNames = topLevelNames(ast),
      textStart = textNames.indexOf("TCVN3_CHARACTERS"),
      textEnd = textNames.indexOf("decodeGbk");
    await extract(
      "engine/text-codec.js",
      textNames.slice(textStart, textEnd + 1),
    );
    const loaderNames = topLevelNames(ast),
      loaderStart = loaderNames.indexOf("packCapabilities"),
      loaderEnd = loaderNames.indexOf("fetchAssetJson");
    await extract(
      "engine/asset-loader.js",
      loaderNames.slice(loaderStart, loaderEnd + 1),
    );
    const packNames = topLevelNames(ast),
      packStart = packNames.indexOf("SEALED_PAYLOAD_WASM"),
      packEnd = packNames.indexOf("loadMapChunk");
    await extract(
      "network/asset-packs.js",
      packNames.slice(packStart, packEnd + 1),
    );
    await extract(
      "engine/model-loader.js",
      closedBindings(ast, [
        "CharacterModel",
        "loadJxmModel",
        "loadJxaAnimation",
        "setCharacterPitch",
        "setAttachmentScale",
        "setAttachmentTransform",
        "setClawTransform",
      ]),
    );
    await extract(
      "engine/audio.js",
      closedBindings(ast, ["GameAudio", "createAudioSettings"]),
    );
  }
  if (output === "game/main.js") {
    await extract("game/teleport-destinations.js", ["TELEPORT_DESTINATIONS"]);
    await extract("game/state.js", ["FallbackMap", "GameState"]);
    await extract("game/frame-rate.js", ["FrameRateLimiter"]);
    await extract("game/auto-combat.js", [
      "AutoCombatController",
      "AttackRecovery",
      "hasClearShot",
      "reflectedTargetPoint",
      "isReflectedTargetSkill",
      "findAttackPosition",
      "mountActionForRoute",
    ]);
    await extract("data/npc-attachments.js", ["NPC_WEAPON_ATTACHMENTS"]);
    await extract("data/daily-activities.js", ["DAILY_ACTIVITIES"]);
    await extract("data/faction-npc-routes.js", ["FACTION_NPC_ROUTES"]);
    await extract("ui/character-hub.js", [
      "CharacterHub",
      "RESTORE_CHARACTER_ICON",
      "escapeCharacterHtml",
      "characterRouteId",
      "FACTION_ROUTES",
      "normalizeFactionName",
      "renderCharacterSchoolIcon",
      "formatCharacterTimestamp",
      "CHARACTER_ERRORS",
    ]);
    await extract("ui/loading-screen.js", [
      "LoadingScreen",
      "renderLoadingScene",
      "LOADING_SCENES",
      "LOADING_SCENE_STYLE",
      "loadingImageUrl",
      "chooseLoadingScene",
      "LOADING_TIPS",
      "LOADING_MAP_NAMES",
    ]);
    await extract("ui/action-menu.js", ["createActionMenu"]);
    await extract(
      "game/hotbar.js",
      closedBindings(ast, [
        "itemHotbarKey",
        "availableBookSkills",
        "findAvailableSkill",
        "hotbarSkillLevel",
        "resolveHotbarSlot",
        "activateHotbarSlot",
      ]),
    );
    await extract(
      "ui/item-panels.js",
      closedBindings(ast, ["createCharacterInventory", "createItemPanels"]),
    );
    await extract("input/mouse-bindings.js", [
      "MOUSE_BINDINGS",
      "resolveMouseAction",
    ]);
  }
  if (output === "game/main.js") {
    for (const extraction of extractions) {
      const declarations = [],
        remaining = [];
      for (const node of ast.program.body) {
        if (
          t.isFunctionDeclaration(node) &&
          extraction.names.includes(node.id?.name)
        )
          declarations.push(node);
        else if (t.isVariableDeclaration(node)) {
          const selected = node.declarations.filter(
            (d) => t.isIdentifier(d.id) && extraction.names.includes(d.id.name),
          );
          const kept = node.declarations.filter((d) => !selected.includes(d));
          if (selected.length)
            declarations.push(t.variableDeclaration(node.kind, selected));
          if (kept.length)
            remaining.push(t.variableDeclaration(node.kind, kept));
        } else remaining.push(node);
      }
      const selectedNames = declarations.flatMap((n) =>
        t.isFunctionDeclaration(n)
          ? [n.id.name]
          : n.declarations.map((d) => d.id.name),
      );
      if (selectedNames.length !== extraction.names.length)
        throw new Error(`Incomplete extraction ${extraction.path}`);
      const imports = (extraction.imports ?? []).map(([from, ids]) =>
        t.importDeclaration(
          ids.map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))),
          t.stringLiteral(from),
        ),
      );
      const moduleAst = t.file(
        t.program([
          ...imports,
          ...declarations,
          t.exportNamedDeclaration(
            null,
            extraction.exports.map((n) =>
              t.exportSpecifier(t.identifier(n), t.identifier(n)),
            ),
          ),
        ]),
      );
      await write(
        extraction.path,
        banner + generate(moduleAst, { jsescOption: { minimal: true } }).code,
      );
      ast.program.body = [
        t.importDeclaration(
          extraction.exports.map((n) =>
            t.importSpecifier(t.identifier(n), t.identifier(n)),
          ),
          t.stringLiteral("/src/" + extraction.path),
        ),
        ...remaining,
      ];
    }
  }
  await write(
    output,
    banner +
      generate(ast, { comments: true, jsescOption: { minimal: true } }).code,
  );
  manifest.push({
    original: "/dist/" + file,
    recovered: "src/" + output,
    sha256: createHash("sha256").update(source).digest("hex"),
    renamedBindings: names[file] ?? {},
    strings,
    syntax,
    recoveredSymbols,
    sourceMapDeclared: /sourceMappingURL\s*=/.test(source),
  });
}
const relinked = await relinkSource(root);
const layout = await finalizeSource(root);
const audit = await auditSource(root);
if (audit.newUnboundIdentifiers.length)
  throw new Error(
    "Recovered source introduced unresolved bindings: " +
      JSON.stringify(audit.newUnboundIdentifiers),
  );
let html = await fs.readFile(path.join(root, "public/index.html"), "utf8");
for (const [file, output] of Object.entries(modules))
  html = html.replaceAll("/dist/" + file, "/src/" + output);
await write("index.html", html);
await fs.writeFile(
  path.join(root, "evidence/recovery.json"),
  JSON.stringify(
    {
      mode: "Static plain/RC4 string decoding, scope-aware symbol recovery, syntax normalization, named ESM links and subsystem extraction",
      modules: manifest,
      subsystems,
      relinked,
      audit,
      layout: {
        manifest: "evidence/source-layout.json",
        entry: layout.entry,
        featureModules: layout.modules.length,
        stageGroups: layout.stage.groups.length,
        controllers: layout.session.controllers.length,
      },
      extracted: extractions,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `Recovered ${manifest.length} release modules, ${extractions.length} network modules and ${subsystems.length} subsystems into src/.`,
);
