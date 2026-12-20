import tailwind from "tailwindcss";
import { defineConfig, loadEnv } from "vite";
import fs from "node:fs";
import { base,page, route, path, topics } from "./src/pages.ts";
import { languages } from "./src/lang.ts";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const origin = new URL(env.SITE_URL || "https://anderolivos.es").origin;
  const paths = languages.flatMap((l) => topics.map((_, i) => path(l, i)));
  const files = {
    "/sitemap.xml":
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => "<url><loc>" + origin + p + "</loc></url>").join("") +
      "</urlset>",
  };
  function render(html, url) {
    const { lang, topic } = route(url);
    const { dir, head, content } = page(lang, topic, origin);
    return html
      .replace('lang="es"', 'lang="' + lang + '" dir="' + dir + '"')
      .replace('<meta name="site-data">', head)
      .replace(
        '<div id="guide"></div>',
        '<div id="guide">' + content + "</div>",
      );
  }
  return {
    base,
    css: { postcss: { plugins: [tailwind({ content: ["./src/*.tsx"] })] } },
    plugins: [
      {
        name: "localized-pages",
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url=req.url.split("?")[0]; if(!url.startsWith(base))return next(); const p=url.slice(base.length-1);
            if (Object.hasOwn(files, p)) {
              res.setHeader(
                "Content-Type",
                p.endsWith("xml") ? "application/xml" : "text/plain",
              );
              return res.end(files[p]);
            }
            if (paths.includes(url)) req.url = base+"index.html";
            next();
          });
        },
        transformIndexHtml(html, ctx) {
          return ctx.server
            ? render(html, (ctx.originalUrl || ctx.path).split("?")[0])
            : html;
        },
        closeBundle() {
          if (mode !== "production") return;
          const html = fs.readFileSync("dist/index.html", "utf8");
          for (const url of [base, ...paths]) {
 const p=url.slice(base.length-1);
            fs.mkdirSync("dist" + p, { recursive: true });
            fs.writeFileSync("dist" + p + "index.html", render(html, url));
          }
          for (const [p, data] of Object.entries(files))
            fs.writeFileSync("dist" + p, data);
        },
      },
    ],
  };
});
