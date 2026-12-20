// Prerenders every page into its own static HTML file with its own title, description and canonical URL,
// plus dist/404.html (noindex) and dist/sitemap.xml, then removes the temporary SSR build.
//   /              -> dist/index.html
//   /about         -> dist/about/index.html   (served at /about by .htaccess, Vercel and Netlify)
//   unknown paths  -> dist/404.html           (served with a real 404 status)
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, PAGES, NOT_FOUND } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = await readFile(path.join(dist, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("Root element not found in dist/index.html");

// Inline the stylesheet (about 10 kB gzipped) so first paint never waits on a second request.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error("Stylesheet link not found in dist/index.html");
const css = (await readFile(path.join(dist, cssLink[1]), "utf8")).replace(/<\/style/gi, "<\\/style");

const canonical = template.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical || canonical.includes("%")) throw new Error("Canonical URL missing: set VITE_SITE_URL");
const origin = canonical.replace(/\/$/, "");

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Swaps one tag in the head, failing loudly if the template changed and the tag is gone. */
function swap(html, re, replacement) {
  if (!re.test(html)) throw new Error(`Tag not found in index.html: ${re}`);
  return html.replace(re, replacement);
}

function page(meta, url, body) {
  let html = template.replace(cssLink[0], `<style>${css}</style>`);
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${attr(meta.title)}</title>`);
  html = swap(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${attr(meta.description)}" />`);
  html = swap(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${attr(meta.title)}" />`);
  html = swap(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${attr(meta.description)}" />`,
  );
  if (url) {
    html = swap(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
    html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  } else {
    html = swap(html, /\s*<link rel="canonical" href="[^"]*" \/>/, `\n    <meta name="robots" content="noindex" />`);
    html = swap(html, /\s*<meta property="og:url" content="[^"]*" \/>/, "");
  }
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

async function write(file, html) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

for (const [route, meta] of Object.entries(PAGES)) {
  const body = await render(route);
  const url = route === "/" ? `${origin}/` : `${origin}${route}`;
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  await write(file, page(meta, url, body));
  console.log(`✓ prerendered ${route.padEnd(14)} ${(body.length / 1024).toFixed(1)} kB`);
}

await write(path.join(dist, "404.html"), page(NOT_FOUND, null, await render("/404")));
console.log("✓ prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const priority = (r) => (r === "/" ? "1.0" : r === "/privacy" ? "0.3" : "0.8");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES)
  .map((r) => `  <url><loc>${r === "/" ? `${origin}/` : origin + r}</loc><lastmod>${today}</lastmod><priority>${priority(r)}</priority></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap);
console.log("✓ wrote sitemap.xml");

await rm(ssrDir, { recursive: true, force: true });
