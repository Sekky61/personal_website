import { createFileRoute } from "@tanstack/react-router";
import { ArticlePreviewCard } from "../components/ArticlePreviewCard";
import { Catchphrase } from "../components/Catchphrase";
import { getLatestArticles } from "../lib/content";
import { APP_DATA } from "../lib/metadata/app-data";
import { pageTitle } from "../lib/metadata/page-title";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: pageTitle(null),
      },
      {
        name: "description",
        content: APP_DATA.appDescription,
      },
    ],
  }),
  loader: () => getLatestArticles(2),
  component: HomePage,
});

function HomePage() {
  const posts = Route.useLoaderData();

  return (
    <>
      <section className="home-hero mb-12" aria-labelledby="home-greeting">
        <div className="home-hero-intro primary-container">
          <h1 id="home-greeting">
            Hi, I&apos;m <span className="home-hero-name">Michal.</span>
          </h1>
          <Catchphrase />
        </div>
        <div className="home-hero-portrait tertiary-container">
          <img
            src="/img/michal-eos.webp"
            width={700}
            height={700}
            alt="Michal Majer"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="latest-posts">
        <h2 className="display-medium mb-5 font-semibold">Latest posts</h2>
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <ArticlePreviewCard post={post} heading="h3" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
