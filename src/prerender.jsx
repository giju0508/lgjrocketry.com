import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { isKoreanPath } from "./lib/locale";

export { origin, pages } from "./content/pages";

export async function renderPage(path) {
  const { prelude } = await prerender(
    <div id="root">
      <StaticRouter location={path} basename={isKoreanPath(path) ? "/ko" : "/"}>
        <App />
      </StaticRouter>
    </div>,
  );
  // React hoists metadata and preload links ahead of the root container.
  const markup = await new Response(prelude).text();
  const start = markup.indexOf('<div id="root">');
  if (start < 0 || !markup.includes("<h1")) throw new Error("Missing page content for " + path);
  return { head: markup.slice(0, start), body: markup.slice(start) };
}
