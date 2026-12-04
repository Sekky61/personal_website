import { createFileRoute } from "@tanstack/react-router";
import { ArticlePreviewCard } from "../components/ArticlePreviewCard";
import { getArticlePreviews } from "../lib/content";
import { pageTitle } from "../lib/metadata/page-title";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      {
        title: pageTitle("Blog"),
      },
    ],
  }),
  loader: () => getArticlePreviews(),
  component: BlogListing,
});

function BlogListing() {
  const posts = Route.useLoaderData();

  return (
    <>
      <h1 className="display-medium mb-8">The Blog</h1>
      <ul className="article-preview-list">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <ArticlePreviewCard post={post} featured={index === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}
