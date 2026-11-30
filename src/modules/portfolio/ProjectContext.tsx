import { PreAiTag } from "./PreAiTag";
import type { Repo } from "./repo";

export function ProjectContext({ repo }: { repo: Repo }) {
  if (!repo.story) return null;

  return (
    <div className="portfolio-project-context">
      <p className="portfolio-project-label portfolio-project-meta">
        <span>{repo.story.context}</span>
        {repo.preAi && <PreAiTag />}
      </p>
      <h2 className="headline-large">{repo.story.headline}</h2>
      <p>{repo.story.contribution}</p>
      <p className="portfolio-project-purpose">{repo.story.purpose}</p>
      {!repo.link && <p className="portfolio-project-label">Private project</p>}
    </div>
  );
}
