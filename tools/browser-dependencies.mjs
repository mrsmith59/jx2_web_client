import { promises as fs } from "node:fs";
import path from "node:path";

// Serve only the browser entry, its relative dependency, and the license.
// This is deliberately not a general node_modules static mount.
export const browserDependencyFiles = new Map([
  ["/dependencies/three/three.module.js", "three/build/three.module.js"],
  ["/dependencies/three/three.core.js", "three/build/three.core.js"],
  ["/dependencies/three/LICENSE", "three/LICENSE"],
]);

export function withBrowserImports(html) {
  if (html.includes('type="importmap"')) return html;
  return html.replace(
    "<head>",
    '<head>\n<script type="importmap">' +
      JSON.stringify({
        imports: { three: "/dependencies/three/three.module.js" },
      }) +
      "</script>",
  );
}

export async function copyBrowserDependencies(root, destination) {
  for (const [url, source] of browserDependencyFiles) {
    const target = path.join(destination, url);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(path.join(root, "node_modules", source), target);
  }
}
