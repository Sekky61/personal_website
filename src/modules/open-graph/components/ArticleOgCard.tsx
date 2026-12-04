import type { ArticlePreview } from "../../../lib/content";

export function ArticleOgCard({ article }: { article: ArticlePreview }) {
  return (
    <main className="og-card og-article light" aria-label={article.title}>
      <div className="og-brand">
        <img src="/assets/mm_small.svg" alt="" width="44" height="44" />
        Michal Majer
      </div>
      <div className="og-composition">
        <section className="og-intro">
          <h1>{article.title}</h1>
          {article.summary && <p>{article.summary}</p>}
        </section>
        <div className="og-portrait">
          {article.titleImage ? (
            <img src={article.titleImage} alt="" width="700" height="700" />
          ) : (
            <span className="og-article-monogram">MM</span>
          )}
        </div>
      </div>
      <footer className="og-footer">
        <span>dev.majer.cz</span>
      </footer>
    </main>
  );
}
