import { promises as fs } from "node:fs";
import path from "node:path";
import { organizeSource } from "./organize-source.mjs";
import { splitStage } from "./split-stage.mjs";
import { splitSession } from "./split-session.mjs";
import { normalizeSourceTree } from "./unicode-source.mjs";
import { deriveNames } from "./layout/evidence-names.mjs";
import { auditSource } from "./audit-source.mjs";
export async function cleanupSourceLayout(root) {
  const report = await fs
    .readFile(path.join(root, "evidence/source-layout.json"), "utf8")
    .then(JSON.parse)
    .catch((error) => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
  for (const file of report?.generatedFiles ?? []) {
    if (!file.startsWith("/src/") || file.includes(".."))
      throw Error("Invalid generated source path " + file);
    if (file === "/src/game/main.js") continue;
    await fs.rm(path.join(root, file), { force: true });
  }
}
export async function finalizeSource(root) {
  const layout = await organizeSource(root);
  layout.stage = await splitStage(root);
  layout.session = await splitSession(root);
  layout.generatedFiles = [
    ...new Set([
      ...layout.generatedFiles,
      ...layout.stage.generatedFiles,
      ...layout.session.generatedFiles,
    ]),
  ];
  layout.unicode = await normalizeSourceTree(root);
  layout.derivedNames = await deriveNames(root);
  layout.audit = await auditSource(root);
  if (layout.audit.newUnboundIdentifiers.length)
    throw Error(
      "Layout introduced unbound identifiers: " +
        JSON.stringify(layout.audit.newUnboundIdentifiers),
    );
  layout.checkedAt = new Date().toISOString();
  await fs.writeFile(
    path.join(root, "evidence/source-layout.json"),
    JSON.stringify(layout, null, 2) + "\n",
  );
  return layout;
}
