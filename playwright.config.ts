import { defineConfig } from "@playwright/test";
process.env.PLAYWRIGHT_NO_COPY_PROMPT = "1";

const screens = {
  desktop: [1440, 900],
  tablet: [768, 1024],
  mobile: [390, 844],
};
const baseURL = "http://127.0.0.1:4289";
export default defineConfig({
  testDir: "./tests",
  timeout: 120000,
  expect: { timeout: 15000, toHaveScreenshot: { timeout: 45000 } },
  workers: 2,
  retries: 0,
  forbidOnly: true,
  updateSnapshots: "none",
  reporter: [["line"], ["html", { open: "never" }]],
  use: {
    baseURL,
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
    trace: "off",
    video: "off",
    screenshot: "off",
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4289 --strictPort --bypass-lock",
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: (["chromium", "firefox", "webkit"] as const).flatMap(
    (browserName) =>
      Object.entries(screens).map(([size, [width, height]]) => ({
        name: browserName + "-" + size,
        testIgnore:
          browserName === "chromium" ? [] : [/visual\.spec/, /axe\.spec/],
        use: {
          browserName,
          viewport: { width, height },
          channel: browserName === "chromium" ? "chromium" : undefined,
          hasTouch: size !== "desktop",
          launchOptions:
            browserName === "chromium" && process.env.CHROME_PATH
              ? { executablePath: process.env.CHROME_PATH }
              : {},
        },
      })),
  ),
});
