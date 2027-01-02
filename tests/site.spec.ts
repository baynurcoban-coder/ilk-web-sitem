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
    await expect(page.locator("form,textarea")).toHaveCount(0);
    await expect(page.locator("input")).toHaveCount(path === "sss" ? 1 : 0);
    const state = await page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images];
      await Promise.all(images.map((i) => i.decode()));
      return {
        fit: document.documentElement.scrollWidth <= innerWidth,
        loaded: images.length > 0 && images.every((i) => i.naturalWidth > 0),
        links: [...document.links].map((a) => ({
          href: a.href,
          blank: a.target === "_blank",
          safe: a.relList.contains("noopener") && a.relList.contains("noreferrer"),
        })),
      };
    });
    expect(state.fit).toBeTruthy();
    expect(state.loaded).toBeTruthy();
    const current = new URL(page.url());
    for (const { href, blank, safe } of state.links) {
      const url = new URL(href);
      if (blank) expect(safe).toBe(true);
      if (url.protocol === "mailto:") {
        expect(/^mailto:[^@?\s]+@[^@?\s]+\.[a-z]+$/i.test(href)).toBe(true);
      } else if (url.protocol === "tel:") {
        expect(/^tel:\+[1-9]\d{7,14}$/.test(href)).toBe(true);
      } else if (url.origin === current.origin && url.protocol === current.protocol) {
        expect(pages.some(([p]) => "/" + p === url.pathname)).toBe(true);
        if (url.hash && url.pathname === "/" + path)
          await expect(page.locator("#" + url.hash.slice(1))).toHaveCount(1);
      } else {
        expect(url.protocol).toBe("https:");
        expect(blank && safe && !url.username && !url.password).toBe(true);
        if (url.host === "doi.org")
          expect(url.pathname).toMatch(/^\/10\.\d{4,9}\/\S+$/);
        else if (url.host === "wa.me")
          expect(/^\/[1-9]\d{7,14}$/.test(url.pathname)).toBe(true);
        else
          expect(["www.apa.org", "www.nimh.nih.gov", "www.nhs.uk", "www.who.int", "www.cdc.gov"]).toContain(url.host);
      }
    }
    await page.keyboard.press("Tab");
    await expect(page.locator('a[href="#icerik"]')).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#icerik$/);
    await expect(page.locator("#icerik")).toBeFocused();
    for (const nav of await page.locator("main nav").all()) {
      await expect(nav).toBeVisible();
      await expect(nav).toHaveCSS("position", "static");
    }
    const toc = page.locator(".article-toc a");
    if (/^(psikoloji-yazilari|arastirmalar-literatur)\/|^psikoloji-konulari\/[^/]+\//.test(path)) {
      await expect(page.locator(".article-breadcrumbs")).toBeVisible();
      await expect(toc.first()).toBeVisible();
      const hash = await toc.last().getAttribute("href");
      const heading = page.locator("h2" + hash);
      await toc.last().press("Enter");
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      await page.goto("about:blank");
      await page.goto("/" + path + hash);
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
    }
    if (!path) {
      const toggle = page.locator("#toggle");
      if (await toggle.isVisible()) {
        await toggle.press("Enter");
        await expect(page.locator("#nav")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(toggle).toBeFocused();
        await expect(page.locator("#nav")).toBeHidden();
        await toggle.click();
      }
      await page.locator('nav a[href="/hakkimda"]').click();
      await expect(page.locator(".intro img")).toBeVisible();
      await page.goto("/");
      for (const link of await page.locator('a[href*="#alan-"]').all()) {
        const href = await link.getAttribute("href");
        await link.press("Enter");
        const target = page.locator("article#" + href?.split("#")[1]);
        await expect(target).toBeFocused();
        await expect(target).toBeInViewport();
        await page.goto("/");
      }
      await page.locator(".reading").first().click();
      await expect(page).toHaveURL(/\/psikoloji-yazilari\/[^/]+$/);
      await expect(page.locator(".psychology-post .article-toc")).toBeVisible();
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
    if (path === "sss") {
      const search = page.getByRole("searchbox", { name: "Sorular arasında ara" });
      const items = page.locator(".faq-item");
      await expect(items).toHaveCount(24);
      await search.fill("ucret");
      await expect(items.first()).toBeVisible();
      expect(await items.count()).toBeLessThan(24);
      await expect(page.getByRole("status")).toHaveText(await items.count() + " soru bulundu.");
      await search.fill("zzzyok");
      await expect(items).toHaveCount(0);
      await expect(page.locator(".faq-no-results")).toBeVisible();
      await search.clear();
      await expect(items).toHaveCount(24);
    }
    expect(errors).toEqual([]);
  });
}
