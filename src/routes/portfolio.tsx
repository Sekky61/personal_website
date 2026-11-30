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
      <header className="portfolio-intro">
        <p className="portfolio-eyebrow">Portfolio</p>
        <h1 className="display-medium">
          Software for everyday life.
          <br />
          And a look under the hood.
        </h1>
        <p className="portfolio-lede">
          I build personal tools and explore how computers work. Here are a few
          projects in depth, followed by more of my work.
        </p>
      </header>
      <section aria-labelledby="selected-projects">
        <div className="portfolio-section-heading">
          <h2 id="selected-projects" className="headline-medium">
            Selected work
          </h2>
          <p>Personal projects and thesis work</p>
        </div>
        {featured && <RepositoryCard repo={featured} heading="h3" featured />}
        {selected.length > 0 && (
          <ul className="portfolio-grid portfolio-grid-selected">
            {selected.map((repo) => (
              <li key={repo.link ?? repo.name}>
                <RepositoryCard repo={repo} />
              </li>
            ))}
          </ul>
        )}
      </section>
      {otherProjects.length > 0 && (
        <section className="portfolio-more" aria-labelledby="more-projects">
          <div className="portfolio-section-heading">
            <h2 id="more-projects" className="headline-medium">
              More projects
            </h2>
            <p>Tools, experiments, and the site you are reading</p>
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
