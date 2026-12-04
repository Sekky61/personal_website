import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createServer } from "vite";

const server = await createServer({
  mode: "og-render",
  server: { host: "127.0.0.1", port: 0 },
});
await server.listen();
const origin = server.resolvedUrls.local[0];
const outputPath = fileURLToPath(
  new URL("../public/og-default.png", import.meta.url),
);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});

try {
  await page.goto(new URL("/og-card", origin).href, {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".og-card").screenshot({ path: outputPath, type: "png" });
} finally {
  await browser.close();
  await server.close();
}
