import { ArrowUpRight } from "lucide-react";
import { Pills } from "../../components/Pill";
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
      <h2 className="headline-large">{repo.name}</h2>
      <p>{repo.description}</p>
      {repo.story.detail && (
        <p className="portfolio-project-purpose">{repo.story.detail}</p>
      )}
      {repo.technologies.length > 0 && <Pills texts={repo.technologies} />}
      {repo.link ? (
        <a
          className="portfolio-project-link"
          href={repo.link}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${repo.name}: View repository (opens in a new tab)`}
        >
          View repository <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      ) : (
        <p className="portfolio-project-label">Private project</p>
      )}
    </div>
  );
}
