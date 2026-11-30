import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { type CSSProperties, useId } from "react";
import { GithubMark } from "../../components/GithubMark";
import { Pills } from "../../components/Pill";
import type { Repo } from "./repo";

export function RepositoryCard({
  repo,
  heading: Heading = "h3",
  featured = false,
}: {
  repo: Repo;
  heading?: "h2" | "h3";
  featured?: boolean;
}) {
  const titleId = useId();
  const destinationId = useId();
  const isGithub = repo.link?.startsWith("https://github.com/");
  const Card = repo.link ? "a" : "article";
  const style: (CSSProperties & { "--repository-accent": string }) | undefined =
    repo.imageAccent ? { "--repository-accent": repo.imageAccent } : undefined;

  return (
    <Card
      {...(repo.link
        ? { href: repo.link, target: "_blank", rel: "noreferrer noopener" }
        : {})}
      className="repository-card"
      data-featured={featured || undefined}
      data-story={Boolean(repo.story) || undefined}
      style={style}
      aria-labelledby={repo.link ? `${titleId} ${destinationId}` : titleId}
    >
      <div className="repository-preview" data-image-kind={repo.imageKind}>
        {repo.img ? (
          <img
            src={repo.img}
            alt=""
            loading={featured ? "eager" : "lazy"}
            decoding="async"
          />
        ) : (
          <FolderGit2 aria-hidden="true" className="repository-placeholder" />
        )}
        {!featured && repo.img && (
          <div className="repository-preview-blur" aria-hidden="true">
            <span>
              <img src={repo.img} alt="" loading="lazy" decoding="async" />
            </span>
            <span>
              <img src={repo.img} alt="" loading="lazy" decoding="async" />
            </span>
          </div>
        )}
      </div>
      <div className="repository-details">
        {repo.story && (
          <p className="repository-context">{repo.story.context}</p>
        )}
        <Heading id={titleId} className="repository-title">
          {repo.name}
        </Heading>
        <p className="repository-description">{repo.description}</p>
        {repo.story && (
          <dl className="repository-story">
            <div>
              <dt>My contribution</dt>
              <dd>{repo.story.contribution}</dd>
            </div>
            <div>
              <dt>Why I built it</dt>
              <dd>{repo.story.purpose}</dd>
            </div>
          </dl>
        )}
        {repo.technologies.length > 0 && (
          <Pills
            texts={repo.technologies}
            variant={featured ? "contrast" : "default"}
          />
        )}
        {!repo.link && (
          <p className="repository-private">
            Private project · No public demo or source
          </p>
        )}
        {repo.link && (
          <div className="repository-destination">
            <span id={destinationId}>
              {isGithub && <GithubMark size={17} />}
              {isGithub ? "View repository" : "View project"}
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
            <span className="repository-arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
