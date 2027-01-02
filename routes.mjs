import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import pages from "./src/pages.json" with { type: "json" };
const html = readFileSync("dist/index.html", "utf8");
for (const [path, title, description] of pages) {
  if (path.includes("/")) mkdirSync("dist/" + path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(
    "dist/" + (path || "index") + ".html",
    html
      .replace("Psikolog Aynur Çoban", title + " | Psikolog Aynur Çoban")
      .replace('content="Psikoloji yazıları ve araştırma incelemeleri"', 'content="' + description + '"'),
  );
}
writeFileSync(
  "dist/404.html",
  '<!doctype html><html lang="tr"><title>Sayfa bulunamadı</title><h1>Sayfa bulunamadı</h1><a href="/">Ana sayfaya dön</a></html>',
);
