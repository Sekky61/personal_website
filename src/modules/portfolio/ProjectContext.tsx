import type { Repo } from "./repo";

export function ProjectContext({ repo }: { repo: Repo }) {
  if (!repo.story) return null;

  return (
    <div className="portfolio-project-context">
      <p className="portfolio-project-label portfolio-project-meta">
        {repo.story.context}
      </p>
      <p className="portfolio-project-description">{repo.description}</p>
      {repo.story.detail && (
        <p className="portfolio-project-purpose">{repo.story.detail}</p>
      )}
      {!repo.link && <p className="portfolio-project-label">Private project</p>}
    </div>
  );
}
