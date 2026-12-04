import { getRepositoriesByTiers, RepositoryCard } from "@modules/portfolio";
import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "../lib/metadata/page-metadata";
import { ProjectContext } from "../modules/portfolio/ProjectContext";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageMetadata({
      title: "Selected Software Projects by Michal Majer",
      description:
        "Explore software projects by Michal Majer, including open-source tools, web applications, experiments, and selected engineering work.",
      path: "/portfolio",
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
      <header className="portfolio-page-intro">
        <h1 className="display-medium">My portfolio</h1>
      </header>
      {featured && (
        <section className="portfolio-lead" aria-label={featured.name}>
          <RepositoryCard repo={featured} heading="h2" featured />
        </section>
      )}
      {selected.length > 0 && (
        <div className="portfolio-stories">
          {selected.map((repo) => (
            <section
              className="portfolio-project"
              key={repo.link ?? repo.name}
              aria-label={repo.name}
            >
              <div className="portfolio-project-card">
                <RepositoryCard
                  repo={repo}
                  heading="h2"
                  showDescription={false}
                />
              </div>
              <ProjectContext repo={repo} />
            </section>
          ))}
        </div>
      )}
      {otherProjects.length > 0 && (
        <section
          className="portfolio-collection"
          aria-labelledby="more-projects"
        >
          <div className="portfolio-collection-heading">
            <h2 id="more-projects" className="headline-large">
              More projects
            </h2>
          </div>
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
