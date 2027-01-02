import { cpSync, mkdirSync, writeFileSync, mkdtempSync, rmSync, renameSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build, createServer } from "vite";
import tailwind from "@tailwindcss/vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { select, source, seo } from "./publication.mjs";
import policy from "./publication.json" with { type: "json" };

const robots = '<meta name="robots" content="noindex,nofollow">';
const escape = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const page = (head, body) => '<!doctype html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
  head + '</head><body>' + body + '</body></html>';

// Only a fresh directory can receive release files. Never copy the preview, public/ or source tree.
export async function generate(data, decisions, out) {
  const { result, paths, shortage } = select(data, decisions);
  const urls = seo(paths, decisions);
  const put = (path, body) => {
    const dest = join(out, path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, body);
  };
  mkdirSync(out);
  put("404.html", page(robots + "<title>Sayfa bulunamadı</title>", "<main><h1>Sayfa bulunamadı</h1></main>"));
  put("robots.txt", urls.size ? "User-agent: *\nAllow: /\nSitemap: " + decisions.origin + "/sitemap.xml\n" : "User-agent: *\nDisallow: /\n");
  if (!paths.size) return { paths, shortage };

  // Vite's browser entry is deliberately independent of the React content graph.
  await build({
    configFile: false, publicDir: false, plugins: [tailwind()], logLevel: "error",
    build: {
      outDir: out, emptyOutDir: false, sourcemap: false, cssCodeSplit: false,
      rollupOptions: { input: "src/interactions.ts", output: {
        entryFileNames: "assets/site.js", assetFileNames: "assets/[name][extname]",
      }},
    },
  });
  const assets = ["imza.png", "vadi.webp", "favicon.svg"];
  if (paths.has("") || paths.has("hakkimda")) assets.push("aynur-480.webp","aynur-960.webp");
  for (const name of assets) cpSync("public/" + name, join(out, name));

  // Server-side components and their imports never become browser artifacts.
  const server = await createServer({
    configFile: false, publicDir: false, logLevel: "error",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { createSite } = await server.ssrLoadModule("/src/main.tsx");
    for (const [path, title, description] of result.pages) {
      const body = renderToStaticMarkup(createElement(createSite(result, path)));
      const head = [
        "<title>" + escape(title) + " | Psikolog Aynur Çoban</title>",
        '<meta name="description" content="' + escape(description) + '">',
        urls.has(path) ? '<link rel="canonical" href="' + urls.get(path) + '">' : robots,
        '<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/assets/style.css">',
        '<script type="module" src="/assets/site.js"></script>',
      ].join("");
      put((path || "index") + ".html", page(head, body));
    }
  } finally {
    await server.close();
  }
  if (urls.size) put("sitemap.xml", '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    [...urls.values()].map(url => "<url><loc>" + url + "</loc></url>").join("") + "</urlset>");
  return { paths, shortage };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const temp = mkdtempSync(resolve(".release-"));
  try {
    const output = join(temp, "site");
    const { paths, shortage } = await generate(source(), policy, output);
    if (existsSync("dist")) renameSync("dist", join(temp, "previous"));
    renameSync(output, "dist");
    console.log("Yayımlanabilir rota:", paths.size, "Eksik ilgili okumalar:", shortage);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
