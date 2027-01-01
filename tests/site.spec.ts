import { test, expect, pages } from "./shared";
for (const [path, title, description] of pages) {
  test(path || "home", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.name));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(String(r.status()));
    });
    const response = await page.goto("/" + path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).includes(title)).toBeTruthy();
    expect(
      (await page.locator("meta[name=description]").getAttribute("content")) ===
        description,
    ).toBeTruthy();
    await expect(page.locator("form,input,textarea")).toHaveCount(0);
    const state = await page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images];
      await Promise.all(images.map((i) => i.decode()));
      return {
        fit: document.documentElement.scrollWidth <= innerWidth,
        loaded: images.length > 0 && images.every((i) => i.naturalWidth > 0),
        links: [...document.links].map((a) => a.pathname + a.hash),
      };
    });
    expect(state.fit).toBeTruthy();
    expect(state.loaded).toBeTruthy();
    for (const href of new Set(state.links)) {
      const [route, fragment] = href.split("#");
      expect(pages.some(([p]) => "/" + p === route)).toBeTruthy();
      if (fragment && route === "/" + path)
        await expect(page.locator("#" + fragment)).toHaveCount(1);
    }
    await page.keyboard.press("Tab");
    await expect(page.locator('a[href="#icerik"]')).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#icerik$/);
    if (!path) {
      const toggle = page.locator("#toggle");
      if (await toggle.isVisible()) {
        await toggle.press("Enter");
        await expect(page.locator("nav")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(toggle).toBeFocused();
        await expect(page.locator("nav")).toBeHidden();
        await toggle.click();
      }
      await page.locator('nav a[href="/hakkimda"]').click();
      await expect(page.locator(".intro img")).toBeVisible();
      await page.goto("/");
      await page.locator(".reading").first().click();
      await expect(page.locator("details[open]")).toHaveCount(1);
      await page.goto("/");
      await page.locator(".hero .button").first().click();
      await expect(page).toHaveURL(/\/iletisim$/);
    }
    if (path === "sss" || path === "blog") {
      const first = page.locator("summary").first();
      await first.press("Enter");
      await expect(page.locator("details[open]")).toHaveCount(1);
      await first.press("Enter");
      await expect(page.locator("details[open]")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}
