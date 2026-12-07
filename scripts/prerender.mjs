import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { origin, pages, renderPage } from "../dist-ssr/prerender.js";
import { writeSocialImages } from "./social-images.mjs";

const outDir = fileURLToPath(new URL("../dist/", import.meta.url));
const template = await readFile(path.join(outDir, "index.html"), "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error("Missing app root in Vite template");

for (const page of pages) {
  const { head, body } = await renderPage(page.path);
  if (!head.includes('rel="canonical" href="' + origin + page.path + '"')) {
    throw new Error("Missing canonical URL for " + page.path);
  }
  const html = template
    .replace('<html lang="en">', page.locale === "ko_KR" ? '<html lang="ko">' : '<html lang="en">')
    .replace("</head>", () => head + "</head>")
    .replace(root, () => body);
  const file = path.join(outDir, page.path === "/" ? "index.html" : page.path + ".html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Keep the router available for unknown URLs and old client-side aliases.
await writeFile(path.join(outDir, "404.html"), template);
const urls = pages.map(({ path }) => "  <url><loc>" + origin + path + "</loc></url>");
await writeFile(path.join(outDir, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n"));
await writeFile(path.join(outDir, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + origin + "/sitemap.xml\n");
// Both locales share the same project photography and English product names.
const cards = pages.filter((page) => !page.locale);
await writeSocialImages(cards, outDir);
console.log(`Generated ${pages.length} pages, ${cards.length} social cards, sitemap.xml and robots.txt.`);
