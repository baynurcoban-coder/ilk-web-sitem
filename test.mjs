import { chromium } from "playwright";
import assert from "node:assert/strict";
import pages from "./src/pages.json" with { type: "json" };
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const tab = await browser.newPage({ baseURL: "http://localhost:4173" });
  const errors = [];
  tab.on("pageerror", (e) => errors.push(e));
  for (const width of [1440, 768, 375, 320]) {
    await tab.setViewportSize({ width, height: 900 });
    for (const [path, title, desc] of pages) {
      await tab.goto("/" + path);
      await tab.locator("h1").waitFor({ timeout: 3000 });
      assert.ok((await tab.title()).includes(title));
      assert.equal(
        await tab.locator("meta[name=description]").getAttribute("content"),
        desc,
      );
      assert.equal(await tab.locator("input,form,textarea").count(), 0);
      await tab.evaluate(() => document.fonts.ready);
      assert.ok(
        await tab.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " " + width,
      );
      if (!path) {
        if (process.env.SHOTS)
          await tab.screenshot({ path: "/tmp/" + width + ".png" });
        if (width < 1280) {
          await tab.click("#toggle");
          await tab.keyboard.press("Escape");
          assert.ok(await tab.locator("nav").isHidden());
        }
        await tab.click(".hero .button");
        await tab.waitForURL("**/iletisim", { timeout: 3000 });
      }
      if (path === "sss") {
        await tab.locator("summary").first().press("Enter");
        assert.equal(await tab.locator("details[open]").count(), 1);
      }
    }
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
