import type { CSSProperties } from "react";
import type { Repo } from "./repo";

export function ProjectPreview({
  repo,
  featured = false,
}: {
  repo: Repo;
  featured?: boolean;
}) {
  const style: CSSProperties & { "--project-accent"?: string } =
    repo.imageAccent ? { "--project-accent": repo.imageAccent } : {};

  return (
    <div
      className="portfolio-project-preview"
      data-featured={featured || undefined}
      data-image-kind={repo.imageKind}
      style={style}
    >
      {repo.img && (
        <img
          src={repo.img}
          alt=""
          loading={featured ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </div>
  );
}
