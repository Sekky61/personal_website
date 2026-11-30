import { useId } from "react";
import { ElevatedCard } from "../../components/Card";
import { Pills } from "../../components/Pill";
import type { Repo } from "./repo";

export function RepositoryCard({
  repo,
  heading: Heading = "h3",
}: {
  repo: Repo;
  heading?: "h2" | "h3";
}) {
  const titleId = useId();

  return (
    <a
      href={repo.link}
      target="_blank"
      rel="noreferrer noopener"
      className="block h-full no-underline"
      aria-labelledby={titleId}
    >
      <ElevatedCard className="image-card flex h-full flex-col">
        <div className="secondary-container m-4 mb-0 flex h-48 w-auto items-center justify-center overflow-hidden rounded-xl">
          {repo.img ? (
            <img
              src={repo.img}
              alt=""
              className="h-full w-full object-cover rounded-xl"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              aria-hidden="true"
              className="headline-small px-4 text-center font-semibold"
            >
              {repo.githubData.name}
            </div>
          )}
        </div>

        <div className="grow p-4 pt-1">
          <Heading id={titleId} className="headline-small m-0 mb-2">
            {repo.name}
          </Heading>
          <p className="three-line-text-ellipsis grow body-small mb-4">
            {repo.description}
          </p>
          <Pills texts={repo.technologies} />
        </div>
      </ElevatedCard>
    </a>
  );
}
