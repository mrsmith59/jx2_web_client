import { chromium } from "playwright";
import { promises as fs } from "node:fs";
import { once } from "node:events";
import { createDevServer } from "./dev-server.mjs";
const executablePath =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath, headless: true });
const results = [];
await fs.mkdir("test-results", { recursive: true });
try {
  for (const mode of ["snapshot", "source", "build"]) {
    const server = createDevServer({ mode });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      serviceWorkers: "block",
    });
    const page = await context.newPage();
    const errors = [],
      failed = [],
      api = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) =>
      failed.push({
        path: new URL(r.url()).pathname,
        error: r.failure()?.errorText,
      }),
    );
    page.on("response", (r) => {
      if (new URL(r.url()).pathname.startsWith("/api/"))
        api.push({ path: new URL(r.url()).pathname, status: r.status() });
    });
    try {
      await page.goto(base, { waitUntil: "domcontentloaded" });
      await page
        .getByRole("button", { name: "Vào giang hồ", exact: true })
        .waitFor({ state: "visible", timeout: 30000 });
      const form = await page
        .locator("input")
        .evaluateAll((inputs) =>
          inputs
            .filter((i) => i.offsetParent !== null)
            .map((i) => ({
              type: i.type,
              name: i.name,
              placeholder: i.placeholder,
            })),
        );
      const health = await page.evaluate(async () => {
        const r = await fetch("/api/health");
        const j = await r.json();
        return { status: r.status, build: j.build };
      });
      const session = await page.evaluate(async () => {
        const r = await fetch("/api/session");
        const j = await r.json();
        return {
          status: r.status,
          exists: j.exists,
          accounts: j.accounts,
          maxChars: j.maxChars,
        };
      });
      const tabHeader = await page.evaluate(() =>
        /^[a-f0-9]{16}$/.test(sessionStorage.getItem("jx2_tab") ?? ""),
      );
      // Exercise parsing and top-level initialization of the lazy game graph,
      // without logging in, registering or creating a guest character.
      const module =
        mode === "snapshot" ? "/dist/c-H7GKB7JN.js" : "/src/game/main.js";
      const gameGraphImported = await page.evaluate(async (path) => {
        await import(path);
        return true;
      }, module);
      await page
        .getByRole("button", { name: "Vào giang hồ", exact: true })
        .waitFor({ state: "visible", timeout: 10000 });
      await page.screenshot({
        path: `test-results/${mode}-login.png`,
        fullPage: true,
      });
      results.push({
        mode,
        loginVisible: true,
        gameGraphImported,
        form,
        health,
        session,
        tabIdentityPresent: tabHeader,
        errors,
        failed,
        api,
      });
      if (
        errors.length ||
        failed.length ||
        session.status !== 200 ||
        !tabHeader
      )
        process.exitCode = 1;
    } catch (error) {
      results.push({ mode, error: error.message, errors, failed, api });
      process.exitCode = 1;
    } finally {
      await context.close();
      server.closeTunnels();
      await new Promise((r) => server.close(r));
    }
  }
} finally {
  await browser.close();
}
await fs.writeFile(
  "evidence/browser-check.json",
  JSON.stringify(
    {
      testedAt: new Date().toISOString(),
      credentialsUsed: false,
      accountOrCharacterCreated: false,
      results,
    },
    null,
    2,
  ) + "\n",
);
console.log(JSON.stringify(results, null, 2));
