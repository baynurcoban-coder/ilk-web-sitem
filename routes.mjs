import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import pages from "./src/pages.json" with { type: "json" };
const html = readFileSync("dist-preview/index.html", "utf8");
for (const [path, title, description] of pages) {
  if (path.includes("/")) mkdirSync("dist-preview/" + path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(
    "dist-preview/" + (path || "index") + ".html",
    html
      .replace("Psikolog Aynur Çoban", title + " | Psikolog Aynur Çoban")
      .replace('content="Psikoloji yazıları ve araştırma incelemeleri"', 'content="' + description + '"'),
  );
}
writeFileSync(
  "dist-preview/404.html",
  '<!doctype html><html lang="tr"><meta name="robots" content="noindex,nofollow"><title>Sayfa bulunamadı</title><h1>Sayfa bulunamadı</h1><a href="/">Ana sayfaya dön</a></html>',
);
writeFileSync("dist-preview/robots.txt", "User-agent: *\nDisallow: /\n");
