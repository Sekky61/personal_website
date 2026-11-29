import { Suspense, use } from "react";
import { MDXProvider } from "@mdx-js/react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Pill } from "#/components/Pill";
import { mdxComponents } from "../components/post/blockRendering";
import {
  formatDate,
  getArticlePreviewBySlug,
  loadArticleBySlug,
} from "../lib/content";
import { pageTitle } from "../lib/metadata/page-title";
import { postPanelViewTransitionName } from "../modules/view-transitions/helpers/post-panel-view-transition-name";
import { postTitleImageViewTransitionName } from "../modules/view-transitions/helpers/post-title-image-view-transition-name";
import { postTitleViewTransitionName } from "../modules/view-transitions/helpers/post-title-view-transition-name";

export const Route = createFileRoute("/post/$slug")({
  loader: ({ params }) => {
    const article = getArticlePreviewBySlug(params.slug);

    if (!article) {
      throw notFound();
    }

    return {
      slug: article.slug,
      title: article.title,
      titleBreakAfter: article.titleBreakAfter,
      published: article.published,
      releaseDate: article.releaseDate,
      summary: article.summary,
      titleImage: article.titleImage,
      readingTime: article.readingTime,
      headings: article.headings,
    };
  },
  head: ({ loaderData }) => {
    const title = pageTitle(loaderData?.title ?? "Post");
    const description = loaderData?.summary ?? "A blog post by Majer.";

    return {
      meta: [
        {
          title,
        },
        {
          name: "description",
          content: description,
        },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const articlePreview = Route.useLoaderData();
  const title = articlePreview.title;
  const titleLead = articlePreview.titleBreakAfter;
  const titleSuffix =
    titleLead && title.startsWith(`${titleLead} `)
      ? title.slice(titleLead.length + 1)
      : undefined;

  return (
    <article className="article-layout">
      <header className="article-masthead">
        <div
          className="article-transition-panel article-hero primary-container"
          style={{
            viewTransitionName: postPanelViewTransitionName(
              articlePreview.slug,
            ),
          }}
        >
          <div className="article-hero-meta">
            <span>
              <time dateTime={articlePreview.releaseDate}>
                {formatDate(articlePreview.releaseDate)}
              </time>
              <span aria-hidden="true"> · </span>
              {articlePreview.readingTime}
            </span>
            {!articlePreview.published ? (
              <Pill className="article-hero-draft">Draft</Pill>
            ) : null}
          </div>

          <h1
            className="article-transition-title text-article-title font-sans"
            style={{
              viewTransitionName: postTitleViewTransitionName(
                articlePreview.slug,
              ),
            }}
          >
            {titleSuffix ? (
              <>
                {titleLead}{" "}
                <span className="article-title-secondary">{titleSuffix}</span>
              </>
            ) : (
              title
            )}
          </h1>

          {articlePreview.summary ? (
            <p className="article-hero-summary">{articlePreview.summary}</p>
          ) : null}
        </div>

        {articlePreview.titleImage ? (
          <div
            className="article-transition-image article-cover relative overflow-hidden"
            style={{
              viewTransitionName: postTitleImageViewTransitionName(
                articlePreview.slug,
              ),
            }}
          >
            <img
              alt={articlePreview.title}
              src={articlePreview.titleImage}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : null}
      </header>

      <div className="article-content">
        <Suspense fallback={<p>Loading article…</p>}>
          <LoadedArticle slug={articlePreview.slug} />
        </Suspense>
      </div>
    </article>
  );
}

function LoadedArticle({ slug }: { slug: string }) {
  const article = use(loadArticleBySlug(slug));

  if (!article) throw notFound();

  const Content = article.Content;
  return (
    <MDXProvider components={mdxComponents}>
      <Content />
    </MDXProvider>
  );
}
