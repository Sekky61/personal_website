import { getRepositoriesByTiers, RepositoryCard } from "@modules/portfolio";
import { createFileRoute } from "@tanstack/react-router";
import { pageTitle } from "../lib/metadata/page-title";
import { ProjectContext } from "../modules/portfolio/ProjectContext";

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
      <header className="portfolio-page-intro">
        <div>
          <p className="portfolio-project-label">
            Personal projects & thesis work
          </p>
          <h1 className="display-large">My portfolio</h1>
        </div>
        <p>
          Tools I use in everyday life, and projects that explore how computers
          work. A closer look at three of them, then more to browse.
        </p>
      </header>
      {featured && (
        <section className="portfolio-lead">
          <RepositoryCard repo={featured} heading="h2" featured />
          <ProjectContext repo={featured} />
        </section>
      )}
      {selected.length > 0 && (
        <div className="portfolio-stories">
          {selected.map((repo) => (
            <section className="portfolio-project" key={repo.link ?? repo.name}>
              <div className="portfolio-project-card">
                <RepositoryCard repo={repo} heading="h2" />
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
            <p>Configurations, experiments, and this website.</p>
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
