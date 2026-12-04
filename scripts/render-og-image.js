import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createServer } from "vite";

const project = new URL("../", import.meta.url);
const publicDirectory = new URL("public/", project);
const outputDirectory = new URL("open-graph/", publicDirectory);
const manifestPath = new URL("./open-graph-manifest.json", import.meta.url);
const manifestTemporaryPath = new URL(
  "./open-graph-manifest.json.tmp",
  import.meta.url,
);
const articles = JSON.parse(
  await readFile(new URL("src/content/article-metadata.json", project), "utf8"),
);
const sharedFiles = [
  "src/routes/og-card.tsx",
  "src/modules/open-graph/components/ArticleOgCard.tsx",
  "src/styles.css",
  "public/assets/mm_small.svg",
  "scripts/render-og-image.js",
  ...(await readdir(new URL("src/styles/", project), { recursive: true }))
    .filter((name) => name.endsWith(".css"))
    .sort()
    .map((name) => `src/styles/${name}`),
];
const sharedHash = createHash("sha256");
for (const name of sharedFiles) {
  sharedHash.update(name).update(await readFile(new URL(name, project)));
}
const templateHash = sharedHash.digest("hex");
await mkdir(outputDirectory, { recursive: true });
let previous = {};
try {
  previous = JSON.parse(await readFile(manifestPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const jobs = [
  {
    key: "default",
    path: "/og-card",
    output: "og-default.png",
    source: { image: "/img/michal-eos.webp" },
  },
  ...articles.map((article) => ({
    key: article.slug,
    path: `/og-card?article=${encodeURIComponent(article.slug)}`,
    output: `open-graph/${article.slug}.png`,
    source: {
      title: article.title,
      summary: article.summary,
      image: article.titleImage,
    },
  })),
];
const manifest = {};
const pending = [];
for (const job of jobs) {
  if (!/^(?:default|[a-z0-9][a-z0-9-]*)$/.test(job.key)) {
    throw new Error(`Invalid Open Graph slug: ${job.key}`);
  }
  const hash = createHash("sha256")
    .update(templateHash)
    .update(JSON.stringify(job.source));
  if (job.source.image) {
    if (!job.source.image.startsWith("/") || job.source.image.includes("..")) {
      throw new Error(
        `Open Graph artwork must use a local public path: ${job.source.image}`,
      );
    }
    hash.update(
      await readFile(new URL(`.${job.source.image}`, publicDirectory)),
    );
  }
  const inputHash = hash.digest("hex");
  let outputHash;
  try {
    outputHash = createHash("sha256")
      .update(await readFile(new URL(job.output, publicDirectory)))
      .digest("hex");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (
    previous[job.key]?.inputHash === inputHash &&
    previous[job.key]?.outputHash === outputHash
  ) {
    manifest[job.key] = previous[job.key];
    console.log(`OG cached: ${job.key}`);
  } else {
    pending.push({ ...job, inputHash });
  }
}
if (pending.length) {
  const server = await createServer({
    mode: "og-render",
    server: { host: "127.0.0.1", port: 0 },
  });
  let browser;
  try {
    await server.listen();
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    for (const job of pending) {
      await page.goto(new URL(job.path, server.resolvedUrls.local[0]).href, {
        waitUntil: "networkidle",
      });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.querySelectorAll(".og-card img"), (image) =>
            image.decode(),
          ),
        );
      });
      const output = new URL(job.output, publicDirectory);
      const temporary = `${fileURLToPath(output)}.tmp`;
      await page
        .locator(".og-card")
        .screenshot({ path: temporary, type: "png" });
      await rename(temporary, output);
      manifest[job.key] = {
        inputHash: job.inputHash,
        outputHash: createHash("sha256")
          .update(await readFile(output))
          .digest("hex"),
      };
      console.log(`OG rendered: ${job.key}`);
    }
  } finally {
    await browser?.close();
    await server.close();
  }
}
const serialized = `${JSON.stringify(manifest, Object.keys(manifest).sort().concat(["inputHash", "outputHash"]), 2)}\n`;
let existing;
try {
  existing = await readFile(manifestPath, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (serialized !== existing) {
  await writeFile(manifestTemporaryPath, serialized);
  await rename(manifestTemporaryPath, manifestPath);
}
