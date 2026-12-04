import { execFileSync, spawnSync } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const articleDirectory = new URL("../src/content/articles/", import.meta.url);
const outputFile = new URL(
  "../src/content/article-metadata.json",
  import.meta.url,
);
const filenames = (await readdir(articleDirectory)).filter((name) =>
  name.endsWith(".mdx"),
);
const metadata = [];
const imageMagickCommand =
  spawnSync("magick", ["-version"], { stdio: "ignore" }).status === 0
    ? "magick"
    : "convert";

function generateTitlePlaceholder(titleImage) {
  if (!titleImage.startsWith("/")) {
    throw new Error(`Article titleImage must be a public path: ${titleImage}`);
  }

  const source = fileURLToPath(
    new URL(`../public${titleImage}`, import.meta.url),
  );
  const placeholderPath = titleImage.replace(/\.webp$/, "-placeholder.webp");
  const output = fileURLToPath(
    new URL(`../public${placeholderPath}`, import.meta.url),
  );

  execFileSync(
    imageMagickCommand,
    [
      source,
      "-resize",
      "32x18^",
      "-gravity",
      "center",
      "-extent",
      "32x18",
      "-blur",
      "0x2",
      "-quality",
      "35",
      output,
    ],
    { stdio: "inherit" },
  );

  return placeholderPath;
}

for (const filename of filenames) {
  const source = await readFile(new URL(filename, articleDirectory), "utf8");
  const normalizedSource = source.replace(/\r\n/g, "\n").trim();
  const match = normalizedSource.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const frontmatter = match ? (parse(match[1]) ?? {}) : {};
  const body = match
    ? normalizedSource.slice(match[0].length).trim()
    : normalizedSource;
  const slug = filename.replace(/\.mdx$/, "");
  const sanitized = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s+/gm, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "");
  const excerpt = sanitized
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .find(Boolean);
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const headings = [...body.matchAll(/^(#{1,6})\s+(.+)$/gm)].map(
    ([, marks, value]) => ({
      value: value.replace(/[`*_~]/g, ""),
      depth: marks.length,
      slug: value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    }),
  );

  metadata.push({
    slug,
    socialImage: `/open-graph/${slug}.png`,
    title: frontmatter.title ?? slug,
    published: frontmatter.published ?? false,
    releaseDate: String(frontmatter.releaseDate ?? "1970-01-01"),
    readingTime: `${Math.max(1, Math.round(words / 200))} min read`,
    headings,
    ...(frontmatter.titleBreakAfter
      ? { titleBreakAfter: frontmatter.titleBreakAfter }
      : {}),
    ...((frontmatter.summary ??
    (excerpt
      ? excerpt.length > 180
        ? `${excerpt.slice(0, 177).trimEnd()}...`
        : excerpt
      : undefined))
      ? {
          summary:
            frontmatter.summary ??
            (excerpt.length > 180
              ? `${excerpt.slice(0, 177).trimEnd()}...`
              : excerpt),
        }
      : {}),
    ...(frontmatter.titleBreakAfter
      ? { titleBreakAfter: frontmatter.titleBreakAfter }
      : {}),
    ...(frontmatter.titleImage
      ? {
          titleImage: frontmatter.titleImage,
          titleImagePlaceholder: generateTitlePlaceholder(
            frontmatter.titleImage,
          ),
        }
      : {}),
    ...(frontmatter.tags ? { tags: frontmatter.tags } : {}),
  });
}

metadata.sort((a, b) => Date.parse(b.releaseDate) - Date.parse(a.releaseDate));
await writeFile(outputFile, `${JSON.stringify(metadata, null, 2)}\n`);
