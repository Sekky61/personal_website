import { getRepositoriesByTiers, RepositoryCard } from "@modules/portfolio";
import { createFileRoute } from "@tanstack/react-router";
import { pageTitle } from "../lib/metadata/page-title";
import { PreAiTag } from "../modules/portfolio/PreAiTag";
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
        <p className="portfolio-project-label">
          Personal projects & thesis work
        </p>
        <h1 className="display-large">My portfolio</h1>
      </header>
      {featured && (
        <section className="portfolio-lead" aria-label={featured.name}>
          {featured.preAi && (
            <div className="portfolio-project-tags">
              <PreAiTag />
            </div>
          )}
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
            <p>More experiments, and this website.</p>
          </div>
          <ul className="portfolio-grid">
            {otherProjects.map((repo) => (
              <li key={repo.link ?? repo.name}>
                <div className="portfolio-project-tags">
                  {repo.preAi && <PreAiTag />}
                </div>
                <RepositoryCard repo={repo} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
