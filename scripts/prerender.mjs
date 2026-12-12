// Injects the server-rendered home page into dist/index.html, then removes the temporary SSR build.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const html = render();

const file = path.join(dist, "index.html");
const template = await readFile(file, "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("Root element not found in dist/index.html");
await writeFile(file, template.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
await rm(ssrDir, { recursive: true, force: true });

console.log(`✓ prerendered home page (${(html.length / 1024).toFixed(1)} kB of HTML)`);
