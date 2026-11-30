import { getRepositoriesByTiers, RepositoryCard } from "@modules/portfolio";
import { createFileRoute } from "@tanstack/react-router";
import { pageTitle } from "../lib/metadata/page-title";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      {
        title: pageTitle("Portfolio"),
      },
    ],
  }),
  loader: () => {
    const projectsResult = getRepositoriesByTiers();

    if (projectsResult.isErr()) {
      throw new Error(projectsResult.error.message, {
        cause: projectsResult.error,
      });
    }

    return projectsResult.value;
  },
  component: Portfolio,
});

function Portfolio() {
  const projectsByTiers = Route.useLoaderData();
  const [featured, ...selected] = projectsByTiers.S ?? [];
  const otherProjects = projectsByTiers.A ?? [];

  return (
    <div className="portfolio">
      <h1 className="display-medium mb-6">My portfolio</h1>
      {featured && <RepositoryCard repo={featured} heading="h2" featured />}
      {selected.length > 0 && (
        <ul className="portfolio-grid portfolio-grid-selected">
          {selected.map((repo) => (
            <li key={repo.link ?? repo.name}>
              <RepositoryCard repo={repo} heading="h2" />
            </li>
          ))}
        </ul>
      )}
      {otherProjects.length > 0 && (
        <section className="portfolio-more" aria-labelledby="more-projects">
          <h2 id="more-projects" className="headline-medium mb-4">
            More projects
          </h2>
          <ul className="portfolio-grid">
            {otherProjects.map((repo) => (
              <li key={repo.link ?? repo.name}>
                <RepositoryCard repo={repo} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
