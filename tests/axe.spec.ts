import AxeBuilder from "@axe-core/playwright";
import { test, expect, pages } from "./shared";
for (const [path] of pages) {
  test("axe " + (path || "home"), async ({ page }) => {
    await page.goto("/" + path);
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    const { violations, incomplete } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const summary = violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      count: nodes.length,
    }));
    await test
      .info()
      .attach("audit", {
        body: JSON.stringify({ summary, review: incomplete.map((i) => i.id) }),
        contentType: "application/json",
      });
    expect(summary).toEqual([]);
  });
}
