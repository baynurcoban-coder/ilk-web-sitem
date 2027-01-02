import { preview } from "vite";
import { chromium, firefox } from "playwright";
import assert from "node:assert/strict";
import pages from "./src/pages.json" with { type: "json" };
const engine = process.env.BROWSER === "firefox" ? firefox : chromium;
const browser = await engine.launch({
  executablePath: engine === chromium ? process.env.CHROME_PATH : undefined,
});
let server;
try {
  server = await preview({ mode: "editorial", preview: { port: 0, strictPort: true } });
  const tab = await browser.newPage({ baseURL: server.resolvedUrls.local[0] });
  const errors = [];
  tab.on("pageerror", (e) => errors.push(e));
  for (const width of [1440, 1280, 768, 375, 320]) {
    await tab.setViewportSize({ width, height: 900 });
    for (const [path, title, desc] of pages) {
      await tab.goto("/" + path);
      await tab.locator("h1").waitFor({ timeout: 3000 });
      assert.ok((await tab.title()).includes(title));
      assert.equal(
        await tab.locator("meta[name=description]").getAttribute("content"),
        desc,
      );
      assert.equal(await tab.locator("form,textarea").count(), 0);
      assert.equal(await tab.locator("input").count(), path === "sss" ? 1 : 0);
      await tab.evaluate(() => document.fonts.ready);
      assert.ok(
        await tab.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " " + width,
      );
      assert.ok(await tab.evaluate(() =>
        [...document.querySelectorAll("main nav")].every((nav) =>
          getComputedStyle(nav).position === "static" &&
          nav.scrollWidth <= nav.clientWidth && nav.scrollHeight <= nav.clientHeight
        )
      ), path + " navigation " + width);
      if (!path) {
        assert.equal(await tab.locator(".hero + div .intro img").count(), 1);
        assert.ok(
          await tab.evaluate(async () => {
            await Promise.all([...document.images].map((img) => img.decode()));
            return [...document.images].every((img) => img.naturalWidth > 0);
          }),
        );
        assert.equal(await tab.locator(".reading").count(), 2);
        await tab.locator(".reading").first().click();
        await tab.waitForSelector(".psychology-post .article-toc");
        await tab.goto("/");
        if (process.env.SHOTS)
          await tab.screenshot({ path: "/tmp/" + width + ".png" });
        if (width < 1280) {
          await tab.click("#toggle");
          await tab.keyboard.press("Escape");
          assert.ok(await tab.locator("#nav").isHidden());
        }
        await tab.click(".hero .button");
        await tab.waitForURL("**/iletisim", { timeout: 3000 });
      }
      if (["gizlilik-kvkk", "kvkk-aydinlatma", "cerez-politikasi"].includes(path)) {
        assert.equal(await tab.locator(".legal-policy").count(), 1);
        assert.equal(await tab.locator(".legal-draft-status").count(), 1);
        assert.ok(await tab.locator(".legal-policy section").count() >= 4);
        assert.equal(await tab.locator(".legal-policy form").count(), 0);
        assert.equal(await tab.locator("footer a[href='/kvkk-aydinlatma']").count(), 1);
        assert.equal(await tab.locator("footer a[href='/cerez-politikasi']").count(), 1);
      }
      if (path === "iletisim") {
        assert.equal(await tab.locator(".contact-channel").count(), 3);
        assert.equal(await tab.locator("a[href='https://wa.me/905438561248']").count(), 1);
        assert.equal(await tab.locator("a[href='mailto:b.aynurcoban@gmail.com']").count(), 1);
        assert.equal(await tab.locator("a[href='tel:+905438561248']").count(), 1);
        assert.equal(await tab.locator(".contact-page form").count(), 0);
        assert.ok(await tab.locator(".contact-safety").isVisible());
      }
      if (path === "sss") {
        assert.equal(await tab.locator(".faq-results-list details").count(), 24);
        await tab.locator(".faq-item summary").first().press("Enter");
        assert.equal(await tab.locator(".faq-results-list details[open]").count(), 1);
        await tab.locator("#faq-query").fill("ucret");
        assert.ok(await tab.locator(".faq-results-list details").count() >= 1);
        await tab.locator("#faq-query").fill("psikoeğitim");
        assert.ok(await tab.locator(".faq-results-list details").count() >= 1);
        await tab.locator("#faq-query").fill("zzzyok");
        assert.equal(await tab.locator(".faq-results-list details").count(), 0);
        assert.ok(await tab.locator(".faq-no-results").isVisible());
        await tab.locator("#faq-query").fill("");
        assert.equal(await tab.locator(".faq-results-list details").count(), 24);
        assert.equal(await tab.locator(".faq-contact a[href='/iletisim']").count(), 1);
      }
    }
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await server?.close();
  await browser.close();
}
