import tailwind from "@tailwindcss/vite";

// The editorial site is local only. Never use the SPA as a production fallback.
const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
export default ({ command, mode }) => {
  if (command === "build" && mode !== "editorial")
    throw new Error("Üretim için npm run build kullanın.");
  return {
    plugins: [tailwind(), {
      name: "local-only",
      configResolved(config) {
        for (const host of [config.server.host, config.preview.host]) {
          if (host !== "127.0.0.1") throw new Error("Önizleme yalnız yerel erişime açıktır.");
        }
      },
    }],
    appType: mode === "development" ? "spa" : "mpa",
    server: { host: "127.0.0.1", headers },
    preview: { host: "127.0.0.1", headers },
    build: { outDir: mode === "editorial" ? "dist-preview" : "dist" },
  };
};
