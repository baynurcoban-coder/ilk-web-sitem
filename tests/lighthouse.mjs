import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { preview } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import pages from "../src/pages.json" with { type: "json" };
const server = await preview({
  mode: "editorial",
  preview: { host: "127.0.0.1", port: 4291, strictPort: true },
});
const results = {};
await mkdir("reports", { recursive: true });
try {
  for (const [route] of pages) {
    const path = "/" + route;
    const browser = await chromium.launch({
      executablePath: process.env.CHROME_PATH || chromium.executablePath(),
      args: [
        "--remote-debugging-port=9293",
        "--remote-debugging-address=127.0.0.1",
      ],
    });
    try {
      const { lhr } = await lighthouse("http://127.0.0.1:4291" + path, {
        port: 9293,
        logLevel: "silent",
        onlyCategories: [
          "performance",
          "accessibility",
          "seo",
          "best-practices",
        ],
      });
      if (lhr.runtimeError) throw Error(lhr.runtimeError.code);
      const scores = Object.fromEntries(
        Object.entries(lhr.categories).map(([id, c]) => [
          id,
          c.score === null ? null : Math.round(c.score * 100),
        ]),
      );
      const audits = Object.values(lhr.audits);
      const errors = audits
        .filter((a) => a.scoreDisplayMode === "error")
        .map((a) => a.id);
      if (errors.length || Object.values(scores).includes(null))
        process.exitCode = 1;
      results[path] = {
        scores,
        errors,
        improve: audits
          .filter((a) => a.score !== null && a.score < 1)
          .map((a) => a.id),
      };
      console.log(path, scores, errors);
    } catch (error) {
      results[path] = { error: error.name, code: error.code || "AUDIT_FAILED" };
      console.error(path, error.message.split("\n")[0].slice(0, 140));
      process.exitCode = 1;
    } finally {
      await browser.close();
      await writeFile(
        "reports/lighthouse.json",
        JSON.stringify(results, null, 2),
      );
    }
  }
} finally {
  await server.close();
}
