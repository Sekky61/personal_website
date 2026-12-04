import articleMetadata from "../content/article-metadata.json";
import type { Heading } from "../modules/markdown/types";
import type { MdxComponent } from "./mdx";

export type ArticlePreview = {
  slug: string;
  title: string;
  published: boolean;
  releaseDate: string;
  summary?: string;
  titleBreakAfter?: string;
  titleImage?: string;
  titleImagePlaceholder?: string;
  socialImage?: string;
  readingTime: string;
  tags?: string[];
  headings: Heading[];
};

export type Article = ArticlePreview & {
  titleBreakAfter?: string;
  body: string;
  source: string;
  Content: MdxComponent;
};

export type AboutContent = {
  source: string;
  Content: MdxComponent;
};

const articlePreviews = articleMetadata as ArticlePreview[];
const rawArticleLoaders = import.meta.glob<string>(
  "../content/articles/*.mdx",
  {
    import: "default",
    query: "?raw",
  },
);
const articlePromises = new Map<string, Promise<Article | undefined>>();
const aboutSourceLoader = import.meta.glob<string>("../content/about_me.mdx", {
  import: "default",
  query: "?raw",
})["../content/about_me.mdx"];
let aboutPromise: Promise<AboutContent> | undefined;

export function formatDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function getVisibleArticles() {
  return import.meta.env.PROD
    ? articlePreviews.filter((article) => article.published)
    : articlePreviews;
}

export function getLatestArticles(count: number) {
  return getVisibleArticles().slice(0, count);
}

export function getArticlePreviews() {
  return getVisibleArticles();
}

export function getArticlePreviewBySlug(slug: string) {
  return articlePreviews.find((article) => article.slug === slug);
}

export function getAboutContent() {
  if (!aboutSourceLoader) throw new Error("Missing about page content");
  aboutPromise ??= aboutSourceLoader().then(async (source) => {
    const [markdown, mdx] = await Promise.all([
      import("../modules/markdown/helpers/parse-markdown-document"),
      import("./mdx"),
    ]);
    const { source: normalizedSource } = markdown.parseMarkdownDocument(source);
    return {
      source: normalizedSource,
      Content: await mdx.compileMdx(normalizedSource),
    };
  });

  return aboutPromise;
}

export function loadArticleBySlug(slug: string) {
  const cachedPromise = articlePromises.get(slug);
  if (cachedPromise) return cachedPromise;

  const filePath = `../content/articles/${slug}.mdx`;
  const loadSource = rawArticleLoaders[filePath];
  if (!loadSource) return Promise.resolve(undefined);

  const articlePromise = loadSource().then(async (source) => {
    const [markdown, mdx] = await Promise.all([
      import("../modules/markdown/helpers/parse-markdown-document"),
      import("./mdx"),
    ]);
    const document = markdown.parseMarkdownDocument(source);
    const Content = await mdx.compileMdx(document.body);
    const preview = getArticlePreviewBySlug(slug);

    if (!preview) return undefined;

    const frontmatter = document.frontmatter;
    return {
      ...preview,
      ...(frontmatter.titleBreakAfter === undefined
        ? {}
        : { titleBreakAfter: frontmatter.titleBreakAfter }),
      body: document.body,
      source: document.source,
      Content,
    };
  });

  articlePromises.set(slug, articlePromise);
  return articlePromise;
}
