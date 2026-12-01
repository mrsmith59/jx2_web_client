// Run shipped engine and recovered engine side-by-side against synthetic data
// and the already-downloaded p0 model. No login, guest creation or saved tokens.
import { chromium } from "playwright";
import { promises as fs } from "node:fs";
import { once } from "node:events";
import { createCipheriv } from "node:crypto";
import { deflateRawSync } from "node:zlib";
import { createDevServer } from "./dev-server.mjs";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const server = createDevServer({ mode: "source" });
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
const key = Buffer.from(Array.from({ length: 32 }, (_, i) => i)),
  nonce = Buffer.from(Array.from({ length: 12 }, (_, i) => i + 17));
const plain = {
  test: "Khôi phục JavaScript",
  map: 200,
  entries: [1, 2, 3],
  nested: { ok: true },
};
const cipher = createCipheriv(
  "chacha20",
  key,
  Buffer.concat([Buffer.from([1, 0, 0, 0]), nonce]),
);
const sealed = Buffer.concat([
  Buffer.from([74, 88, 50, 1]),
  nonce,
  cipher.update(deflateRawSync(Buffer.from(JSON.stringify(plain)))),
  cipher.final(),
]);
const results = {
  testedAt: new Date().toISOString(),
  credentialsUsed: false,
  accountOrCharacterCreated: false,
  comparisons: [],
  errors: [],
};
try {
  const context = await browser.newContext({ serviceWorkers: "block" }),
    page = await context.newPage();
  page.on("pageerror", (e) => results.errors.push(e.message));
  const source = await fs.readFile("public/dist/c-EQ4BIASA.js", "utf8");
  await page.route("**/__recovery/original-engine.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body:
        source.replaceAll('"./c-KRBFJWXH.js"', '"/dist/c-KRBFJWXH.js"') +
        `\nexport {Te as THREE,Bf as readBinaryContainer,Cd as loadJxmModel,Js as decodeSealedPack,Xf as xorSealedPayload,WT as evaluateSkillCurve,XT as calculateSkillFrames,Zs as decodeLegacyText,Jc as encodeLegacyText,ea as decodeGbk};`,
    }),
  );
  for (const [file, exposed] of [
    ["/src/network/asset-packs.js", ["decodeSealedPack", "xorSealedPayload"]],
    ["/src/engine/model-loader.js", ["loadJxmModel"]],
  ]) {
    const text = await fs.readFile("." + file, "utf8");
    const finalExports = text.slice(text.lastIndexOf("export {"));
    const absent = exposed.filter(
      (name) => !finalExports.split(/[^a-zA-Z0-9_$]+/).includes(name),
    );
    await page.route("**/__recovery/" + file.split("/").at(-1), (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body:
          text + (absent.length ? "\nexport {" + absent.join(",") + "};" : ""),
      }),
    );
  }
  await page.goto(base, { waitUntil: "domcontentloaded" });
  const comparisons = await page.evaluate(
    async ({ keyHex, sealed, plain }) => {
      const original = await import("/__recovery/original-engine.js");
      const recoveredEngine = await import("/src/engine/assets-renderer.js");
      const packs = await import("/__recovery/asset-packs.js");
      const text = await import("/src/engine/text-codec.js");
      const models = await import("/__recovery/model-loader.js");
      const recovered = { ...recoveredEngine, ...packs, ...text, ...models };
      const comparisons = [];
      function normalize(x) {
        if (ArrayBuffer.isView(x)) return Array.from(x);
        if (Array.isArray(x)) return x.map(normalize);
        if (x && typeof x === "object")
          return Object.fromEntries(
            Object.keys(x)
              .sort()
              .map((k) => [k, normalize(x[k])]),
          );
        return x;
      }
      function compare(name, a, b) {
        const equal =
          JSON.stringify(normalize(a)) === JSON.stringify(normalize(b));
        comparisons.push({ name, equal });
        if (!equal) throw Error("Differential mismatch: " + name);
      }
      const corpus = [
        "ASCII",
        "Võ Lâm Truyền Kỳ",
        "BiÖn Kinh",
        "N÷ gîi c¶m",
        "ThiÕu L©m",
        "Đăng nhập",
        "中文",
        "",
      ];
      for (const name of ["decodeLegacyText", "encodeLegacyText", "decodeGbk"])
        for (const value of corpus)
          compare(
            `${name}: ${value}`,
            original[name](value),
            recovered[name](value),
          );
      const payload = Uint8Array.from(sealed).buffer;
      compare(
        "sealed pack: original / recovered",
        await original.decodeSealedPack(payload, keyHex),
        await recovered.decodeSealedPack(payload, keyHex),
      );
      compare(
        "sealed pack: ChaCha20 + raw deflate fixture",
        await recovered.decodeSealedPack(payload, keyHex),
        plain,
      );
      const key = Uint8Array.from({ length: 32 }, (_, i) => i),
        nonce = Uint8Array.from({ length: 12 }, (_, i) => i + 17);
      for (const size of [0, 1, 63, 64, 65, 4096, 80000]) {
        const data = Uint8Array.from(
          { length: size },
          (_, i) => (i * 17) & 255,
        );
        compare(
          `sealed xor ${size} bytes`,
          original.xorSealedPayload(key, nonce, 1, data.slice()),
          recovered.xorSealedPayload(key, nonce, 1, data.slice()),
        );
      }
      for (const points of [
        [],
        [[0, 3]],
        [
          [0, 0],
          [10, 100],
        ],
        [
          [0, 0],
          [3, 10],
          [10, 5],
        ],
      ])
        for (const x of [-1, 0, 1, 5, 10, 12])
          compare(
            `skill curve ${JSON.stringify(points)} @ ${x}`,
            original.evaluateSkillCurve(points, x),
            recovered.evaluateSkillCurve(points, x),
          );
      const speeds = { ankySpeed: 100, burstSpeed: 85 },
        stats = {
          ankyRate: 90,
          burstRate: 95,
          attackSpeed: 110,
          nextAcc: 1,
          nextAcc2: 2,
          burstRate2: 80,
          spec: [],
        };
      for (const anky of [true, false])
        for (const frames of [1, 12, 40, 100])
          for (const type of [0, 1, 3, 8])
            compare(
              `skill frames ${anky}/${frames}/${type}`,
              original.calculateSkillFrames(
                1,
                { type, style1: 0 },
                speeds,
                anky,
                stats,
                frames,
              ),
              recovered.calculateSkillFrames(
                1,
                { type, style1: 0 },
                speeds,
                anky,
                stats,
                frames,
              ),
            );
      if (models.loadJxmModel) {
        const oldModel = await original.loadJxmModel("p0"),
          newModel = await models.loadJxmModel("p0");
        compare("p0 JXM metadata and every typed array", oldModel, newModel);
      }
      // Check the pinned npm dependency against the library shipped with the game.
      const three = await import("three");
      compare("Three revision", three.REVISION, original.THREE.REVISION);
      compare(
        "Three shader chunks",
        three.ShaderChunk,
        original.THREE.ShaderChunk,
      );
      compare(
        "Three shader library source",
        Object.fromEntries(
          Object.entries(three.ShaderLib).map(([k, v]) => [
            k,
            [v.vertexShader, v.fragmentShader],
          ]),
        ),
        Object.fromEntries(
          Object.entries(original.THREE.ShaderLib).map(([k, v]) => [
            k,
            [v.vertexShader, v.fragmentShader],
          ]),
        ),
      );
      const v = new three.Vector3(2, 3, 4).applyMatrix4(
        new three.Matrix4().makeTranslation(5, -1, 7),
      );
      compare("Three Vector3 + Matrix4", [v.x, v.y, v.z], [7, 2, 11]);
      return comparisons;
    },
    { keyHex: key.toString("hex"), sealed: Array.from(sealed), plain },
  );
  results.comparisons = comparisons;
  await context.close();
} catch (error) {
  results.errors.push(error.stack ?? error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.closeTunnels();
  await new Promise((resolve) => server.close(resolve));
}
await fs.writeFile(
  "evidence/readability-check.json",
  JSON.stringify(results, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      comparisons: results.comparisons.length,
      failed: results.comparisons.filter((x) => !x.equal),
      errors: results.errors,
    },
    null,
    2,
  ),
);
if (results.errors.length) process.exitCode = 1;
