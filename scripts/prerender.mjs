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

// Vercel serves this file for both locales. The router selects the language when JS runs.
const fallback = `<noscript>
  <div class="site">
    <main class="wrap page not-found">
      <p class="kicker">LGJ Rocketry / 404</p>
      <h1>Page not found<span>.</span></h1>
      <p class="lead" lang="ko">페이지를 찾을 수 없습니다.</p>
      <div class="not-found-actions">
        <a class="primary" href="/">Return home</a>
        <a lang="ko" href="/ko">홈으로</a>
      </div>
    </main>
  </div>
</noscript>`;
await writeFile(path.join(outDir, "404.html"), template.replace(root, root + fallback));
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
