import { createFileRoute } from "@tanstack/react-router";
import { ArticlePreviewCard } from "../components/ArticlePreviewCard";
import { getLatestArticles } from "../lib/content";
import { APP_DATA } from "../lib/metadata/app-data";
import { pageMetadata } from "../lib/metadata/page-metadata";
import { ProfileIntroCard } from "../modules/profile/components/ProfileIntroCard";
import { ProfilePortraitCard } from "../modules/profile/components/ProfilePortraitCard";

export const Route = createFileRoute("/")({
  head: () =>
    pageMetadata({
      title: "Michal Majer — Software and Web Development",
      description: APP_DATA.appDescription,
      path: "/",
    }),
  loader: () => getLatestArticles(2),
  component: HomePage,
});

function HomePage() {
  const posts = Route.useLoaderData();

  return (
    <>
      <section className="home-hero mb-16" aria-labelledby="home-greeting">
        <ProfileIntroCard />
        <ProfilePortraitCard />
      </section>

      <section className="latest-posts">
        <h2 className="display-medium mb-5 font-semibold">Latest posts</h2>
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <ArticlePreviewCard post={post} heading="h3" imageLoading="eager" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
