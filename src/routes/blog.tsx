import { createFileRoute } from "@tanstack/react-router";
import { ArticlePreviewCard } from "../components/ArticlePreviewCard";
import { getArticlePreviews } from "../lib/content";
import { pageMetadata } from "../lib/metadata/page-metadata";

export const Route = createFileRoute("/blog")({
  head: () =>
    pageMetadata({
      title: "Programming and Web Development by Michal Majer",
      description:
        "Practical articles and notes by Michal Majer on programming, software engineering, web development, and tools for building better software.",
      path: "/blog",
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
