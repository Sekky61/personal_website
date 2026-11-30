import { PreAiTag } from "./PreAiTag";
import type { Repo } from "./repo";

export function ProjectContext({
  repo,
  includeDescription = true,
}: {
  repo: Repo;
  includeDescription?: boolean;
}) {
  if (!repo.story) return null;

  return (
    <div className="portfolio-project-context">
      <p className="portfolio-project-label portfolio-project-meta">
        <span>{repo.story.context}</span>
        {repo.preAi && <PreAiTag />}
      </p>
      {includeDescription && (
        <p className="portfolio-project-description">{repo.description}</p>
      )}
      {repo.story.detail && (
        <p className="portfolio-project-purpose">{repo.story.detail}</p>
      )}
      {!repo.link && <p className="portfolio-project-label">Private project</p>}
    </div>
  );
}
