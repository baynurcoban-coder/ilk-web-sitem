import { test, expect, protect } from "./shared";
test("home layout", async ({ page }) => {
  await page.goto("/");
  await page.locator(".intro img").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await protect(page);
  await expect(page).toHaveScreenshot("home.png", {
    fullPage: true,
    animations: "disabled",
    maxDiffPixelRatio: 0.001,
  });
});
