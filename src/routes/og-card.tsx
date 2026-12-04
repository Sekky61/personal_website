import { createFileRoute } from "@tanstack/react-router";
import "../styles/og-card.css";
import { getArticlePreviewBySlug } from "../lib/content";
import { ArticleOgCard } from "../modules/open-graph/components/ArticleOgCard";

export const Route = createFileRoute("/og-card")({
  validateSearch: (search: Record<string, unknown>) => ({
    article: typeof search.article === "string" ? search.article : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Michal Majer | Share artwork" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OgCard,
});

function OgCard() {
  const { article: slug } = Route.useSearch();
  const article = slug ? getArticlePreviewBySlug(slug) : undefined;
  if (article) return <ArticleOgCard article={article} />;
  return (
    <main
      className="og-card light"
      aria-label="Michal Majer, software developer"
    >
      <div className="og-brand">
        <img src="/assets/mm_small.svg" alt="" width="44" height="44" />
        Michal Majer
      </div>
      <div className="og-composition">
        <section className="og-intro">
          <h1>
            Hi, I&apos;m
            <br />
            <span>Michal.</span>
          </h1>
          <p>
            I build websites and inspect the network tab like it owes me money.
          </p>
        </section>
        <div className="og-portrait">
          <img
            src="/img/michal-eos.webp"
            alt="Michal Majer"
            width="700"
            height="700"
          />
        </div>
      </div>
      <footer className="og-footer">
        <span>Software developer</span>
        <span>Projects &amp; notes from building software</span>
      </footer>
    </main>
  );
}
