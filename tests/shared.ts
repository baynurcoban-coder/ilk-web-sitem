import { test, expect, type Page } from "@playwright/test";
import pages from "../src/pages.json" with { type: "json" };
export { test, expect, pages };
// Never save raw screenshots, DOM snapshots or traces.
export async function protect(page: Page) {
  await page.addStyleTag({
    content:
      'img,input,textarea,form,[contenteditable],a[href^="tel:"],a[href^="mailto:"],iframe,video,canvas{visibility:hidden!important} body *{-webkit-text-fill-color:transparent!important;text-shadow:none!important}',
  });
}
test.afterEach(async ({ page }, info) => {
  if (info.status === info.expectedStatus || page.isClosed()) return;
  await protect(page);
  await info.attach("masked", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
});
