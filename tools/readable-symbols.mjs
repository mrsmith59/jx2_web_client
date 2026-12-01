// Names backed by shipped exports, member assignments and inspected call sites.
// These are descriptive reconstructions, not claims about unpublished symbols.
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { batchRename } from "./readable-ast.mjs";
const traverse = traverseModule.default ?? traverseModule;
const camel = (value) =>
  value
    .replace(/[^a-zA-Z0-9_$]+(.)?/g, (_, c) => c?.toUpperCase() ?? "")
    .replace(/^./, (c) => c.toLowerCase());
export const inspectedNames = {
  "auth/portal.js": { y: "MODULE_RELOAD_STORAGE_KEY" },
  "ui/item-helpers.js": {
    c: "MONEY_ICONS",
    m: "splitMoney",
    y: "formatMoneyText",
    $: "renderMoneyTag",
    h: "renderMoney",
    x: "renderMoneyInputs",
    f: "readMoneyInputs",
    b: "installMoneyStyles",
  },
  "game/main.js": {
    t0: "ornamentPreview",
    vb: "setOrnamentPreview",
    sk: "updateOrnamentEffects",
    am: "NPC_WEAPON_ATTACHMENTS",
    kl: "DAILY_ACTIVITIES",
    Q0: "FACTION_NPC_ROUTES",
    F1: "createActionMenu",
    Sf: "createCharacterInventory",
    Pb: "createItemPanels",
    y2: "RESTORE_CHARACTER_ICON",
    Gr: "escapeCharacterHtml",
    w2: "characterRouteId",
    b2: "FACTION_ROUTES",
    xc: "normalizeFactionName",
    L8: "renderCharacterSchoolIcon",
    v2: "formatCharacterTimestamp",
    N8: "CHARACTER_ERRORS",
    ix: "renderLoadingScene",
    M8: "LOADING_SCENES",
    C8: "LOADING_SCENE_STYLE",
    ox: "loadingImageUrl",
    h2: "chooseLoadingScene",
    p2: "LOADING_TIPS",
    S8: "LOADING_MAP_NAMES",
    wp: "hasClearShot",
    I0: "reflectedTargetPoint",
    vp: "isReflectedTargetSkill",
    F3: "findAttackPosition",
    yl: "mountActionForRoute",
    ua: "TELEPORT_DESTINATIONS",
    R3: "MOUSE_BINDINGS",
    qr: "resolveMouseAction",
    fp: "canAttackTarget",
    Lu: "resolveCastAction",
    Nu: "installSecondaryPointer",
    Pu: "installGameCursors",
    bl: "AttackRecovery",
    hs: "AutoCombatController",
    vl: "FrameRateLimiter",
    V0: "TextSpriteCache",
    Dl: "GameState",
    ph: "FallbackMap",
    _s: "LoadingScreen",
    gh: "itemHotbarKey",
    p1: "availableBookSkills",
    No: "findAvailableSkill",
    h1: "hotbarSkillLevel",
    Ii: "resolveHotbarSlot",
    Hd: "activateHotbarSlot",
    jd: "escapeHtml",
    Ts: "AUTO_ACTIONS",
    uh: "KEYBOARD_ACTIONS",
    Dr: "GameStage",
    Pt: "activeStage",
    vn: "activeGame",
    Yr: "authPortal",
    Ca: "characterHub",
    Tt: "currentState",
    zi: "csrfToken",
    Ho: "characters",
    ar: "maxCharacters",
  },
  "engine/assets-renderer.js": {
    Ca: "TCVN3_CHARACTERS",
    sm: "WINDOWS_PUNCTUATION",
    nm: "isLegacyLowercase",
    om: "isLegacyLetter",
    jc: "strictUtf8Decoder",
    fh: "strictGbkDecoder",
    zd: "legacyBytes",
    lm: "tryDecodeUtf8",
    Zs: "decodeLegacyText",
    Jc: "encodeLegacyText",
    ea: "decodeGbk",
    kd: "TCVN3_REVERSE",
    Qn: "packCapabilities",
    Hr: "assetImageUrl",
    Vd: "fetchAssetBuffer",
    mh: "fetchAssetJson",
    rm: "defineProperty",
    am: "defineExports",
    QS: "dynamicRequire",
    Te: "THREE",
    hS: "BLOB_ARRAY_TYPES",
    Bf: "readBinaryContainer",
    hh: "assetBufferCache",
    zf: "loadAssetBuffer",
    cS: "textureLoader",
    ch: "textureCache",
    kf: "loadModelTexture",
    uS: "collapseFingerWeights",
    dS: "flexCatalogPromise",
    pS: "loadFlexCatalog",
    fS: "IDENTITY_MATRIX",
    Vf: "invertBoneBasis",
    mS: "animateFlexBones",
    Cd: "loadJxmModel",
    xS: "loadJxaAnimation",
    gS: "multiplyBoneMatrices",
    pi: "WORLD_SCALE",
    Nt: "MAP_CELL_SIZE",
    ur: "mapCellToWorld",
    ES: "worldToMapCell",
    MS: "RigidModelPart",
    SS: "sampleAnimationMatrix",
    Zn: "attachmentScale",
    wS: "setAttachmentScale",
    Nh: "attachmentTransform",
    AS: "setAttachmentTransform",
    Uh: "weaponTransforms",
    TS: "setClawTransform",
    Pc: "characterPitch",
    vS: "setCharacterPitch",
    Rd: "characterPitchCosine",
    bS: "SkinnedModelPart",
    os: "CharacterModel",
    LS: "WorldMap",
    qs: "WorldRenderer",
    e2: "GameAudio",
    t2: "createAudioSettings",
    Xf: "xorSealedPayload",
    HS: "SEALED_PAYLOAD_WASM",
    Mr: "sealedPayloadWasm",
    Wf: "sealedPayloadWasmError",
    Kr: "sealedPayloadMemory",
    ml: "packTimingEnabled",
    WS: "SKILL_WASM",
    Ri: "skillWasm",
    jf: "skillWasmError",
    Nc: "requireSkillWasm",
    XS: "growSkillMemory",
    WT: "evaluateSkillCurve",
    XT: "calculateSkillFrames",
    jS: "parseSessionAssetKey",
    qS: "inflatePackText",
    Js: "decodeSealedPack",
    Ys: "sessionAssetKey",
    Dc: "worldPackPromise",
    qf: "getAssetKey",
    Jf: "GLOVE_MODELS",
    YS: "BAREHAND_GLOVE_MODELS",
    JS: "CHARACTER_BODY_TYPES",
    KS: "gloveModelKey",
    $r: "previewModelCatalog",
    Uc: "previewActionTable",
    vl: "characterPreviewCache",
    ki: "previewRenderer",
    Kf: "previewQueue",
    $S: "loadPreviewCatalog",
    ZS: "renderCharacterPreview",
  },
};
export function recoverSymbols(ast, file, additional = {}) {
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
  });
  const planned = new Map(),
    records = [];
  const isAncestor = (ancestor, scope) => {
    while (scope) {
      if (scope === ancestor) return true;
      scope = scope.parent;
    }
    return false;
  };
  function propose(binding, name, reason) {
    if (
      !binding ||
      !t.isValidIdentifier(name, false) ||
      name === binding.identifier.name ||
      planned.has(binding)
    )
      return;
    // Refuse captures, duplicate declarations and collisions with native globals.
    if (binding.scope.hasBinding(name) || program.scope.globals[name]) return;
    if (binding.referencePaths.some((p) => p.scope.getBinding(name))) return;
    for (const [other, otherName] of planned) {
      if (
        otherName === name &&
        (isAncestor(other.scope, binding.scope) ||
          isAncestor(binding.scope, other.scope))
      )
        return;
    }
    // No binding in a nested scope may intercept the renamed references.
    if (
      binding.referencePaths.some((p) => {
        let scope = p.scope;
        while (scope && scope !== binding.scope) {
          if (scope.hasOwnBinding(name)) return true;
          scope = scope.parent;
        }
        return false;
      })
    )
      return;
    planned.set(binding, name);
    records.push({
      before: binding.identifier.name,
      after: name,
      line: binding.identifier.loc?.start.line,
      reason,
    });
  }
  for (const [before, after] of Object.entries({
    ...inspectedNames[file],
    ...additional,
  }))
    propose(
      program.scope.getBinding(before),
      after,
      "inspected call sites / exported symbol",
    );
  // Recover the exact public Three.js names from its retained namespace getter map.
  if (file === "engine/assets-renderer.js")
    traverse(ast, {
      CallExpression(p) {
        if (
          !t.isIdentifier(p.node.callee, { name: "am" }) ||
          !t.isIdentifier(p.node.arguments[0], { name: "Te" }) ||
          !t.isObjectExpression(p.node.arguments[1])
        )
          return;
        for (const property of p.node.arguments[1].properties) {
          if (
            t.isObjectProperty(property) &&
            t.isArrowFunctionExpression(property.value) &&
            t.isIdentifier(property.value.body)
          )
            propose(
              program.scope.getBinding(property.value.body.name),
              property.key.name ?? property.key.value,
              "Three.js namespace export",
            );
        }
      },
    });
  const parameterNames = {
    apiRequest:
      file === "auth/portal.js" ? ["url", "options"] : ["url", "options"],
    claimModuleReload: ["storage", "now"],
    lookPicture: ["look"],
    readBinaryContainer: ["buffer", "expectedMagic"],
    loadJxmModel: ["modelId"],
    loadJxaAnimation: ["animationFile"],
    fetchAssetBuffer: ["url"],
    fetchAssetJson: ["url"],
    assetImageUrl: ["url"],
    loadAssetBuffer: ["url"],
    loadModelTexture: ["textureFile"],
    parseSessionAssetKey: ["hexKey"],
    inflatePackText: ["bytes"],
    decodeSealedPack: ["buffer", "assetKey"],
    xorSealedPayload: ["key", "nonce", "counter", "bytes"],
    loadWorldPack: ["assetKey"],
    loadMapMeta: ["mapId", "assetKey", "signal"],
    loadMapChunk: [
      "mapId",
      "regionX",
      "regionY",
      "assetKey",
      "radius",
      "signal",
    ],
    loadSkillData: ["skillTable", "assetKey"],
    loadSkillPack: ["assetKey"],
    setAssetKey: ["assetKey"],
    evaluateSkillCurve: ["points", "position"],
    calculateSkillFrames: [
      "skillId",
      "skill",
      "speeds",
      "anky",
      "stats",
      "baseFrames",
    ],
    characterPicture: ["character", "width", "height"],
    renderCharacterPreview: ["character", "width", "height"],
    gloveModelKey: ["bodyType", "item"],
    splitMoney: ["amount"],
    formatMoneyText: ["amount"],
    renderMoneyTag: ["amount"],
    renderMoney: ["amount"],
    renderMoneyInputs: ["prefix", "amount"],
    readMoneyInputs: ["container", "prefix"],
    websocketOrigins: ["origin", "pageLocation"],
    decodeMessagePack: ["buffer"],
    encodeMessagePack: ["value"],
  };
  const methodParameters = {
    GameState: {
      constructor: ["snapshot"],
      on: ["event", "listener"],
      emit: ["event", "payload"],
      apply: ["snapshot"],
    },
    FrameRateLimiter: {
      constructor: ["fps"],
      shouldRender: ["now", "hidden"],
      record: ["now"],
    },
    GameTransport: {
      start: ["parameters"],
      setHidden: ["hidden"],
      post: ["message"],
      command: ["command"],
    },
    FallbackMap: {
      constructor: ["entries", "fallback"],
      get: ["key"],
      has: ["key"],
    },
    AttackRecovery: {
      attacked: ["now"],
      noteObstruction: ["mapId", "targetId", "skillId"],
    },
    AuthPortal: { showAlert: ["message", "kind"], setLoading: ["loading"] },
    CharacterHub: {
      showAlert: ["message", "kind"],
      enterGame: ["characterIndex"],
    },
    CharacterModel: { setParts: ["parts"], setAttachments: ["attachments"] },
  };
  const locals = {
    apiRequest:
      file === "auth/portal.js"
        ? {
            s: "requestOptions",
            o: "retrySession",
            i: "attempt",
            c: "controller",
            n: "timeoutId",
            a: "response",
            l: "payload",
            p: "timedOut",
            b: "networkError",
          }
        : {},
    readBinaryContainer: { r: "view", a: "metadataLength" },
    loadJxmModel: {
      i: "buffer",
      r: "metadata",
      a: "dataOffset",
      s: "arrays",
      o: "name",
      l: "blob",
      h: "ArrayType",
      n: "modelData",
    },
    loadJxaAnimation: { i: "buffer", r: "metadata", a: "dataOffset" },
    parseSessionAssetKey: { i: "keyBytes", r: "index" },
    decodeSealedPack: {
      r: "bytes",
      a: "key",
      s: "nonce",
      n: "ciphertext",
      o: "cipherStarted",
      l: "inflateStarted",
      h: "jsonText",
      c: "parseStarted",
      u: "data",
    },
    loadMapMeta: { a: "response" },
    loadMapChunk: { o: "response" },
    loadWorldPack: { i: "key", r: "response" },
    renderMoneyInputs: {
      i: "gold",
      p: "silver",
      o: "copper",
      a: "disabledAttribute",
      r: "renderInput",
    },
  };
  traverse(ast, {
    Function(p) {
      const declared =
        p.node.id?.name ??
        (p.parentPath.isVariableDeclarator() ? p.parent.id.name : null);
      const canonical =
        planned.get(declared && program.scope.getBinding(declared)) ?? declared;
      for (const [before, after] of Object.entries(locals[canonical] ?? {}))
        propose(
          p.scope.getOwnBinding(before),
          after,
          "inspected local data flow",
        );
      let names = parameterNames[canonical];
      if (p.isClassMethod() || p.isClassPrivateMethod()) {
        const klass = p.parentPath.parentPath;
        const owner = klass.parentPath.isVariableDeclarator()
          ? klass.parentPath.node.id.name
          : klass.node.id?.name;
        const ownerName =
          planned.get(owner && program.scope.getBinding(owner)) ?? owner;
        names = methodParameters[ownerName]?.[p.node.key.name];
      }
      if (names)
        p.node.params.forEach((param, i) => {
          const id = t.isAssignmentPattern(param) ? param.left : param;
          if (names[i] && t.isIdentifier(id))
            propose(
              p.scope.getBinding(id.name),
              names[i],
              "inspected function parameter",
            );
        });
    },
  });
  traverse(ast, {
    ObjectProperty(p) {
      if (
        !p.parentPath.isObjectPattern() ||
        p.node.computed ||
        !t.isIdentifier(p.node.key)
      )
        return;
      const target = t.isAssignmentPattern(p.node.value)
        ? p.node.value.left
        : p.node.value;
      if (t.isIdentifier(target) && target.name.length <= 3)
        propose(
          p.scope.getBinding(target.name),
          p.node.key.name,
          "object destructuring key",
        );
    },
    VariableDeclarator(p) {
      if (!t.isIdentifier(p.node.id) || p.node.id.name.length > 3) return;
      let init = p.node.init;
      if (t.isAwaitExpression(init)) init = init.argument;
      if (
        t.isMemberExpression(init) &&
        !init.computed &&
        t.isIdentifier(init.property) &&
        init.property.name.length > 3 &&
        !["length", "value", "data", "type", "buffer", "result"].includes(
          init.property.name,
        )
      )
        propose(
          p.scope.getBinding(p.node.id.name),
          init.property.name,
          "member alias",
        );
      if (t.isNewExpression(init) && t.isIdentifier(init.callee)) {
        const ctor =
          planned.get(p.scope.getBinding(init.callee.name)) ?? init.callee.name;
        if (
          ctor.length > 4 &&
          ![
            "Array",
            "Object",
            "Promise",
            "Error",
            "Uint8Array",
            "Float32Array",
            "Float64Array",
            "Uint16Array",
            "Uint32Array",
            "DataView",
          ].includes(ctor)
        )
          propose(
            p.scope.getBinding(p.node.id.name),
            camel(ctor),
            "constructor result",
          );
      }
      if (
        t.isCallExpression(init) &&
        t.isIdentifier(init.callee, { name: "fetch" })
      )
        propose(p.scope.getBinding(p.node.id.name), "response", "fetch result");
      if (
        t.isCallExpression(init) &&
        t.isMemberExpression(init.callee) &&
        t.isIdentifier(init.callee.object, { name: "document" }) &&
        ["querySelector", "getElementById"].includes(
          init.callee.property.name,
        ) &&
        t.isStringLiteral(init.arguments[0])
      ) {
        const selector = init.arguments[0].value;
        if (/^#?[a-z][a-z0-9-]*$/i.test(selector))
          propose(
            p.scope.getBinding(p.node.id.name),
            camel(selector.replace(/^#/, "")) + "Element",
            "DOM selector",
          );
      }
    },
    AssignmentExpression(p) {
      if (
        !t.isMemberExpression(p.node.left) ||
        !t.isThisExpression(p.node.left.object) ||
        p.node.left.computed ||
        !t.isIdentifier(p.node.right) ||
        p.node.right.name.length > 3
      )
        return;
      const property = p.node.left.property.name,
        binding = p.scope.getBinding(p.node.right.name);
      if (
        binding?.kind === "param" &&
        property.length > 2 &&
        !["data", "type"].includes(property)
      )
        propose(binding, property, "constructor/member assignment");
    },
    CatchClause(p) {
      if (t.isIdentifier(p.node.param))
        propose(
          p.scope.getBinding(p.node.param.name),
          "error",
          "caught exception",
        );
    },
  });
  batchRename(ast, planned);
  return records;
}
